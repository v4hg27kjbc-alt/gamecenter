/**
 * /api/notify —— 站内消息通知中心 v4.0（用户端 + 管理端 + 定时投递 + 奖励券）
 *
 * 用户端（无需登录，凭本地 contact / visitorId 即可读取）：
 *   GET  ?action=list&scope=user&contact=xxx&visitorId=yyy   → { total, unread, items, identity }
 *   POST { action:'read',    ids:[...], contact, visitorId, token }
 *   POST { action:'readall', contact, visitorId, token }
 *   POST { action:'claim',   code, contact, visitorId, token }  → 领取通知里的奖励券并自动绑定
 *
 * 管理端（X-Admin-Token 或后台会话 Cookie）：
 *   GET  ?action=templates                                  → 内置正式文案模板
 *   GET  ?action=admin/targets&q=关键词                      → 收件人搜索（手机号 / 用户名 / UID）
 *   GET  ?action=admin/tasks                                → 任务列表 + 发送记录 + 统计
 *   POST { action:'admin/send',   ... }                     → 单发 / 批量 / 定时 / 每天循环
 *   POST { action:'admin/revoke', id }                       → 撤销未投递任务
 *   GET  ?action=cron&key=ADMIN_TOKEN                       → 强制触发一次到期投递
 *
 * 兼容旧接口：action=list&scope=admin、push、settings、channels、read、readall
 *
 * 存储（SMS_KV / NEWS_KV）：
 *   notify:admin:v1            后台通知队列
 *   notify:uid:<uid>           按登录账号投递的通知
 *   notify:user:<contactKey>   按手机号 / contact 投递的通知（未登录也能读到）
 *   notify:visitor:<visitorId> 按访客标识投递的通知
 *   notify:guest:v1            未登录访客兜底提醒（仅在用户完全匿名时展示）
 *   notify:gread:<rid>         访客兜底通知的已读标记
 *   notify:tasks:v1            通知任务（含定时 / 每天循环）
 *   notify:sendlog:v1          发送记录
 *   notify:pcoupon:<contactKey> 未登录领取的待入账券
 *   coupon:code:<NORM> / coupon:index:v1  与 /api/coupon 共用券码存储
 */
import { contactKey } from './order.js';
import { isAdmin as adminSessionOk } from './_lib/admutils.js';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type,X-Visitor-Id,X-Admin-Token,Authorization'
};

const ADMIN_KEY = 'notify:admin:v1';
const SETTINGS_KEY = 'notify:settings:v1';
const TASKS_KEY = 'notify:tasks:v1';
const LOG_KEY = 'notify:sendlog:v1';
const GUEST_KEY = 'notify:guest:v1';
const TICK_PREFIX = 'notify:tick:';
const PENDING_COUPON_PREFIX = 'notify:pcoupon:';
const GREAD_PREFIX = 'notify:gread:';
const COUPON_INDEX_KEY = 'coupon:index:v1';

const MAX_ADMIN = 300;
const MAX_USER = 100;
const MAX_TASKS = 200;
const MAX_LOG = 200;
const MAX_GUEST = 60;

function json(data, status, extra) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, CORS, extra || {})
  });
}
const ok = (d, extra) => json(Object.assign({ ok: true }, d || {}), 200, extra);
const bad = (code, message, status, extra) => json(Object.assign({ ok: false, code: code, message: message || code }, extra || {}), status || 400);

function kvOf(env) {
  const kv = env && env.SMS_KV;
  if (kv && typeof kv.get === 'function') return kv;
  const alt = env && env.NEWS_KV;
  return (alt && typeof alt.get === 'function') ? alt : null;
}

async function isAdminReq(request, env) {
  const tok = request.headers.get('X-Admin-Token') || '';
  const want = (env && env.ADMIN_TOKEN) || '';
  if (want && tok === want) return true;
  try {
    if (await adminSessionOk(request, env)) return true;
  } catch (e) {}
  return false;
}

const userKey = (contact) => 'notify:user:' + contactKey(contact || 'anon');

/* 默认全部开启 */
const DEFAULT_SETTINGS = {
  order: true, refund: true, coupon: true, register: true, chat: true,
  feedback: true, ai: true, admin: true, wechat: true, board: true
};

async function readSettings(kv) {
  const s = await kv.get(SETTINGS_KEY, { type: 'json' });
  return Object.assign({}, DEFAULT_SETTINGS, s && typeof s === 'object' ? s : {});
}

/* ── 微信推送通道 ── */
function channelStatus(env) {
  const e = env || {};
  return {
    wechatWebhook: !!(e.WECHAT_WEBHOOK && String(e.WECHAT_WEBHOOK).length > 10),
    serverchan: !!(e.SERVERCHAN_KEY && String(e.SERVERCHAN_KEY).length > 5),
    pushplus: !!(e.PUSHPLUS_TOKEN && String(e.PUSHPLUS_TOKEN).length > 5),
    any: !!(e.WECHAT_WEBHOOK || e.SERVERCHAN_KEY || e.PUSHPLUS_TOKEN)
  };
}

async function pushWechat(env, title, text) {
  const out = { tried: [], sent: false, error: '' };
  const e = env || {};
  try {
    if (e.WECHAT_WEBHOOK && String(e.WECHAT_WEBHOOK).indexOf('http') === 0) {
      out.tried.push('wechatWebhook');
      const r = await fetch(e.WECHAT_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          msgtype: 'markdown',
          markdown: { content: '### ' + title + '\n' + text + '\n> ' + new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }) }
        })
      });
      if (r.ok) out.sent = true; else out.error += 'wechat_' + r.status + ';';
    }
    if (e.SERVERCHAN_KEY && String(e.SERVERCHAN_KEY).length > 5) {
      out.tried.push('serverchan');
      const r = await fetch('https://sctapi.ftqq.com/' + e.SERVERCHAN_KEY + '.send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'title=' + encodeURIComponent(title.slice(0, 60)) + '&desp=' + encodeURIComponent(text)
      });
      if (r.ok) out.sent = true; else out.error += 'sc_' + r.status + ';';
    }
    if (e.PUSHPLUS_TOKEN && String(e.PUSHPLUS_TOKEN).length > 5) {
      out.tried.push('pushplus');
      const r = await fetch('https://www.pushplus.plus/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: e.PUSHPLUS_TOKEN, title: title.slice(0, 60), content: text, template: 'markdown' })
      });
      if (r.ok) out.sent = true; else out.error += 'pp_' + r.status + ';';
    }
    if (!out.tried.length) out.error = 'no_channel_configured';
  } catch (err) {
    out.error += 'exception:' + (err && err.message ? err.message : 'unknown');
  }
  return out;
}

/* ── KV 基础读写 ── */
async function readList(kv, key) {
  try {
    const v = await kv.get(key, { type: 'json' });
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
async function writeList(kv, key, arr, max) {
  const lim = max || MAX_USER;
  const list = Array.isArray(arr) ? arr.slice(0, lim) : [];
  try { await kv.put(key, JSON.stringify(list)); } catch (e) {}
  return list;
}
async function readObj(kv, key, fallback) {
  try {
    const v = await kv.get(key, { type: 'json' });
    return (v && typeof v === 'object' && !Array.isArray(v)) ? v : fallback;
  } catch (e) {
    return fallback;
  }
}

function randHex(n) {
  const b = new Uint8Array(n || 4);
  crypto.getRandomValues(b);
  let s = '';
  for (let i = 0; i < b.length; i++) s += ('0' + b[i].toString(16)).slice(-2);
  return s.toUpperCase();
}
function newId(prefix) {
  return (prefix || 'NT') + '-' + Date.now().toString(36).toUpperCase() + '-' + randHex(3);
}

function normPhone(v) {
  return String(v || '').replace(/[^0-9]/g, '');
}
function normCode(v) {
  return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}
function displayOf(codeOrRec) {
  const rec = (codeOrRec && typeof codeOrRec === 'object') ? codeOrRec : { code: codeOrRec };
  if (rec.couponCode) return String(rec.couponCode);
  const n = normCode(rec.code);
  if (n.length < 5) return n;
  const p = n.slice(0, 2);
  const rest = n.slice(2);
  return p + '-' + rest.slice(0, 4) + '-' + rest.slice(4, 8);
}

/* ── 上海时区辅助 ── */
function shParts(date) {
  const t = new Date((date ? date.getTime() : Date.now()) + 8 * 3600 * 1000);
  const hh = t.getUTCHours();
  const mm = t.getUTCMinutes();
  return {
    day: t.toISOString().slice(0, 10),
    hh: hh,
    mm: mm,
    minutes: hh * 60 + mm,
    text: t.toISOString().slice(0, 10) + ' ' + ('0' + hh).slice(-2) + ':' + ('0' + mm).slice(-2)
  };
}
/** 解析 'YYYY-MM-DD HH:mm' / 'YYYY-MM-DDTHH:mm' / ISO 为毫秒（无时区时按 +08:00） */
function parseAt(v) {
  let s = String(v || '').trim();
  if (!s) return NaN;
  s = s.replace(' ', 'T');
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s)) s += ':00+08:00';
  else if (/^\d{4}-\d{2}-\d{2}$/.test(s)) s += 'T00:00:00+08:00';
  return Date.parse(s);
}
function normHHMM(v) {
  const m = String(v || '').match(/(\d{1,2}):(\d{2})/);
  if (!m) return '';
  const h = Math.min(23, Math.max(0, parseInt(m[1], 10)));
  const mi = Math.min(59, Math.max(0, parseInt(m[2], 10)));
  return ('0' + h).slice(-2) + ':' + ('0' + mi).slice(-2);
}

/* ── 账号令牌（与 /api/coupon、/api/account 共用算法） ── */
function b64u(buf) {
  let s = '';
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64uDecode(str) {
  const s = String(str).replace(/-/g, '+').replace(/_/g, '/');
  const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
  return atob(s + pad);
}
function secretOf(env) {
  return (env && (env.TOKEN_SECRET || env.AI_HASH_SALT)) || 'gc-account-fallback-secret-v1';
}
async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return crypto.subtle.sign('HMAC', key, new TextEncoder().encode(msg));
}
async function verifyAcctToken(env, token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return null;
  const expect = b64u(await hmac(secretOf(env), parts[1]));
  if (expect !== parts[2]) return null;
  try {
    const payload = JSON.parse(b64uDecode(parts[1]));
    if (!payload || !payload.u) return null;
    if (payload.e && payload.e < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch (e) {
    return null;
  }
}
async function tokenOf(request, body) {
  const auth = request.headers.get('authorization') || '';
  return (auth.replace(/^Bearer\s+/i, '') || (body && body.token) || '').trim();
}
async function userOfToken(env, kv, request, body) {
  const payload = await verifyAcctToken(env, await tokenOf(request, body));
  if (!payload) return null;
  const u = await readObj(kv, 'acct:u:' + payload.u, null);
  if (!u || String(u.status || '') === 'banned') return null;
  return u;
}

/* ── 身份解析：登录 uid / 本地 contact / visitorId ── */
function identityOf(request, src) {
  const s = src || {};
  const url = new URL(request.url);
  const contact = String(s.contact || url.searchParams.get('contact') || '').trim();
  const visitorId = String(s.visitorId || url.searchParams.get('visitorId') || request.headers.get('X-Visitor-Id') || '').trim().slice(0, 96);
  return { contact: contact, visitorId: visitorId, ck: contactKey(contact || ''), uid: '' };
}

function keysOfIdentity(ident) {
  const keys = [];
  if (ident.uid) keys.push('notify:uid:' + ident.uid);
  if (ident.ck) keys.push('notify:user:' + ident.ck);
  if (ident.visitorId) keys.push('notify:visitor:' + ident.visitorId);
  return keys;
}

async function resolveUidByPhone(kv, phone) {
  const p = normPhone(phone);
  if (!p) return '';
  try {
    const uid = await kv.get('acct:p:' + p);
    return uid ? String(uid) : '';
  } catch (e) {
    return '';
  }
}

async function mergePendingCoupons(kv, user) {
  if (!user || !user.uid) return null;
  const p = normPhone(user.phone);
  if (!p) return null;
  const key = PENDING_COUPON_PREFIX + contactKey(p);
  const pending = await readList(kv, key);
  if (!pending.length) return null;
  const mine = Array.isArray(user.coupons) ? user.coupons.slice(0) : [];
  const have = {};
  mine.forEach(function (c) { if (c && c.code) have[normCode(c.code)] = 1; });
  let added = 0;
  pending.forEach(function (c) {
    if (!c || !c.code) return;
    if (have[normCode(c.code)]) return;
    have[normCode(c.code)] = 1;
    mine.unshift(c);
    added++;
  });
  if (added > 0) {
    user.coupons = mine.slice(0, 200);
    try { await kv.put('acct:u:' + user.uid, JSON.stringify(user)); } catch (e) {}
  }
  try { await kv.delete(key); } catch (e) {}
  return { merged: added };
}

/* ── 券码 ── */
async function createCoupon(kv, opt) {
  const o = opt || {};
  const code = normCode(o.code || ('GCN' + randHex(5)));
  const rec = {
    code: code,
    couponCode: displayOf({ code: code }),
    status: 'active',
    type: String(o.type || '站内通知券'),
    value: String(o.value || ''),
    note: String(o.note || ''),
    useLimit: Math.max(1, Number(o.useLimit || 1)),
    usedCount: 0,
    batch: 'notify',
    prefix: 'GCN',
    createdAt: new Date().toISOString(),
    createdBy: String(o.createdBy || 'notify-admin'),
    exp: String(o.exp || ''),
    notifyBound: true,
    autoBind: o.autoBind !== false,
    boundPhone: normPhone(o.boundPhone),
    boundName: String(o.boundName || ''),
    boundUid: String(o.boundUid || '')
  };
  try { await kv.put('coupon:code:' + code, JSON.stringify(rec)); } catch (e) {}
  try {
    const idx = await readList(kv, COUPON_INDEX_KEY);
    idx.unshift({
      code: code, couponCode: rec.couponCode, status: 'active', type: rec.type, value: rec.value,
      note: rec.note, useLimit: rec.useLimit, usedCount: 0, batch: 'notify', prefix: 'GCN',
      createdAt: rec.createdAt, createdBy: rec.createdBy, exp: rec.exp,
      boundPhone: rec.boundPhone, boundName: rec.boundName
    });
    await writeList(kv, COUPON_INDEX_KEY, idx, 2000);
  } catch (e) {}
  return rec;
}

async function syncCouponIndex(kv, code, patch) {
  try {
    const idx = await readList(kv, COUPON_INDEX_KEY);
    let hit = false;
    for (let i = 0; i < idx.length; i++) {
      if (normCode(idx[i] && idx[i].code) === normCode(code)) {
        Object.assign(idx[i], patch || {});
        hit = true;
        break;
      }
    }
    if (hit) await writeList(kv, COUPON_INDEX_KEY, idx, 2000);
  } catch (e) {}
}

const COUPON_TYPE_TEXT = {
  system: '系统通知', coupon: '券码奖励', order: '订单通知', account: '账号通知',
  activity: '活动通知', test: '功能测试', notice: '站内公告'
};
const LEVEL_TEXT = { info: '普通', success: '成功', warning: '提醒', important: '重要' };

/* ── 内置正式模板（{username} 可替换为收件人名称） ── */
const TEMPLATES = [
  {
    id: 'login-face-test',
    name: '登录与扫脸测试提醒',
    type: 'test',
    level: 'important',
    title: '【测试提醒】请完成今日登录与扫脸验证',
    url: 'https://henry126923.pages.dev/test-face',
    text: '{username} 你好：\n\n今日登录与扫脸（人脸识别）功能测试已开始，请按以下步骤完成验证：\n1. 打开后台 https://henry126923.pages.dev/admin 完成登录；\n2. 进入扫脸测试页 https://henry126923.pages.dev/test-face 完成人脸验证；\n3. 如遇识别失败，请重试一次并在站内反馈中说明现象。\n\n本条提醒每天 09:00 自动发送，无需回复。'
  },
  {
    id: 'daily-coupon',
    name: '专属券码到账提醒',
    type: 'coupon',
    level: 'success',
    title: '你的专属券码已到账',
    url: 'https://henry126923.pages.dev/',
    text: '{username} 你好：\n\n系统已为你发放一张专属券码，打开「消息通知」点击「立即领取」即可自动绑定到你的账号，无需手动输入。\n券码仅限本人使用，请在有效期内使用。'
  },
  {
    id: 'service-upgrade',
    name: '服务升级公告',
    type: 'system',
    level: 'info',
    title: '站点服务升级完成通知',
    url: 'https://henry126923.pages.dev/changelog.html',
    text: '{username} 你好：\n\n站点已完成本轮服务升级，主要包含：通知中心、账号安全与性能优化。\n升级期间不影响已保存的数据，如遇页面异常请刷新后重试。\n详细说明见更新日志。'
  },
  {
    id: 'account-security',
    name: '账号安全提示',
    type: 'account',
    level: 'warning',
    title: '账号安全提醒：请核对登录设备',
    url: 'https://henry126923.pages.dev/',
    text: '{username} 你好：\n\n系统检测到你近期在新设备上登录。若非本人操作，请立即在账号页修改密码，并联系站长处理。\n建议不要在公共设备上保存登录状态。'
  },
  {
    id: 'activity-invite',
    name: '活动参与邀请',
    type: 'activity',
    level: 'info',
    title: '邀你参加本期站内活动',
    url: 'https://henry126923.pages.dev/activity.html',
    text: '{username} 你好：\n\n本期站内活动已开启，参与即可获得专属奖励券，券码会自动绑定到你的账号。\n活动名额有限，欢迎前往活动页查看详情。'
  }
];

function renderText(src, target) {
  const name = String((target && (target.label || target.username || target.contact || target.uid)) || '用户');
  return String(src || '').replace(/\{username\}|\{name\}|\{user\}/g, name);
}

/* ── 通知条目 ── */
function itemOf(task, target, nowIso) {
  return {
    id: newId('NT'),
    taskId: task.id,
    title: renderText(task.title, target),
    text: renderText(task.text, target),
    type: String(task.type || 'system'),
    level: String(task.level || 'info'),
    url: String(task.url || ''),
    coupon: target && target.couponCode ? {
      code: target.couponCode,
      display: displayOf({ code: target.couponCode }),
      autoBind: true,
      type: String(task.couponType || '站内通知券'),
      value: String(task.couponValue || ''),
      note: String(task.couponNote || ''),
      claimed: false
    } : null,
    createdAt: nowIso,
    read: false
  };
}

async function deliverTask(kv, task) {
  const nowIso = new Date().toISOString();
  const targets = Array.isArray(task.targets) ? task.targets : [];
  let delivered = 0;
  for (let i = 0; i < targets.length; i++) {
    const t = targets[i] || {};
    const ident = { uid: String(t.uid || ''), ck: contactKey(t.contact || ''), visitorId: String(t.visitorId || '') };
    const keys = keysOfIdentity(ident);
    if (!keys.length) continue;
    const item = itemOf(task, t, nowIso);
    for (let k = 0; k < keys.length; k++) {
      const list = await readList(kv, keys[k]);
      list.unshift(item);
      await writeList(kv, keys[k], list, MAX_USER);
    }
    delivered++;
  }
  if (task.guestVisible) {
    const g = await readList(kv, GUEST_KEY);
    const gid = 'NT-TASK-' + String(task.id || '');
    const item = Object.assign(itemOf(task, { label: '用户' }, nowIso), { id: gid });
    g.unshift(item);
    await writeList(kv, GUEST_KEY, g, MAX_GUEST);
  }
  const sh = shParts(new Date());
  task.lastRunAt = nowIso;
  task.lastRunDay = sh.day;
  task.runs = Number(task.runs || 0) + 1;
  task.delivered = Number(task.delivered || 0) + delivered;
  task.status = (task.schedule && task.schedule.mode === 'daily') ? 'active' : 'sent';
  return delivered;
}

async function appendLog(kv, entry) {
  const logs = await readList(kv, LOG_KEY);
  logs.unshift(Object.assign({ at: new Date().toISOString() }, entry || {}));
  await writeList(kv, LOG_KEY, logs, MAX_LOG);
}

/* ── 惰性投递：任何接口访问都会触发到期任务 ── */
async function runDueTasks(env, kv, force) {
  const now = new Date();
  const sh = shParts(now);
  if (!force) {
    const tick = TICK_PREFIX + sh.day + 'T' + ('0' + sh.hh).slice(-2) + ('0' + sh.mm).slice(-2);
    try {
      const hit = await kv.get(tick);
      if (hit) return { ran: false, reason: 'throttled' };
      await kv.put(tick, '1', { expirationTtl: 180 });
    } catch (e) {}
  }
  const tasks = await readList(kv, TASKS_KEY);
  let changed = false;
  const done = [];
  for (let i = 0; i < tasks.length; i++) {
    const t = tasks[i];
    if (!t || !t.id) continue;
    if (t.status !== 'pending' && t.status !== 'active' && t.status !== 'scheduled') continue;
    const sc = t.schedule || {};
    let due = false;
    if (sc.mode === 'daily') {
      const at = normHHMM(sc.time) || '09:00';
      const parts = at.split(':');
      const wantMin = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
      if (t.lastRunDay !== sh.day && sh.minutes >= wantMin) due = true;
    } else {
      const at = parseAt(sc.at);
      if (Number.isFinite(at) && at <= now.getTime()) due = true;
    }
    if (!due) continue;
    const n = await deliverTask(kv, t);
    changed = true;
    done.push({ taskId: t.id, targets: n });
    await appendLog(kv, {
      id: newId('LG'), taskId: t.id, title: t.title, mode: sc.mode || 'now',
      targets: n, coupon: (t.targets || []).map(function (x) { return x && x.couponCode; }).filter(Boolean)
    });
  }
  if (changed) await writeList(kv, TASKS_KEY, tasks, MAX_TASKS);
  return { ran: true, delivered: done };
}

/* ── 用户侧读取 ── */
async function collectUserItems(kv, ident) {
  const keys = keysOfIdentity(ident);
  const seen = {};
  const items = [];
  for (let i = 0; i < keys.length; i++) {
    const list = await readList(kv, keys[i]);
    for (let j = 0; j < list.length; j++) {
      const it = list[j];
      if (!it || !it.id || seen[it.id]) continue;
      seen[it.id] = 1;
      items.push(it);
    }
  }
  /* 完全匿名的访客：兜底展示 guest 提醒，保证未登录也能看到红点 */
  if (!ident.uid && !ident.ck) {
    const rid = ident.visitorId ? ('vid:' + ident.visitorId) : 'anon';
    const gread = await readList(kv, GREAD_PREFIX + rid);
    const gset = {};
    gread.forEach(function (x) { if (x) gset[x] = 1; });
    const g = await readList(kv, GUEST_KEY);
    for (let j = 0; j < g.length; j++) {
      const it = g[j];
      if (!it || !it.id || seen[it.id]) continue;
      seen[it.id] = 1;
      items.push(Object.assign({}, it, { read: !!gset[it.id] || !!it.read, guest: true }));
    }
  }
  items.sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); });
  return items.slice(0, MAX_USER);
}

async function markRead(kv, ident, ids, all) {
  const keys = keysOfIdentity(ident);
  const want = {};
  const arr = Array.isArray(ids) ? ids : (ids ? [ids] : []);
  arr.forEach(function (x) { if (x) want[String(x)] = 1; });
  const hit = {};
  for (let i = 0; i < keys.length; i++) {
    const list = await readList(kv, keys[i]);
    let dirty = false;
    for (let j = 0; j < list.length; j++) {
      const it = list[j];
      if (!it || !it.id) continue;
      if (all || want[it.id]) {
        if (!it.read) { it.read = true; dirty = true; }
        hit[it.id] = 1;
      }
    }
    if (dirty) await writeList(kv, keys[i], list, MAX_USER);
  }
  /* guest 兜底池的已读标记 */
  if (!ident.uid && !ident.ck) {
    const rid = ident.visitorId ? ('vid:' + ident.visitorId) : 'anon';
    const g = await readList(kv, GUEST_KEY);
    const gread = await readList(kv, GREAD_PREFIX + rid);
    const gset = {};
    gread.forEach(function (x) { if (x) gset[x] = 1; });
    let dirty = false;
    for (let j = 0; j < g.length; j++) {
      const it = g[j];
      if (!it || !it.id) continue;
      if ((all || want[it.id]) && !gset[it.id]) { gset[it.id] = 1; gread.unshift(it.id); dirty = true; hit[it.id] = 1; }
    }
    if (dirty) await writeList(kv, GREAD_PREFIX + rid, gread, 200);
  }
  return Object.keys(hit).length;
}

/* ── 领取券 ── */
async function claimCoupon(env, kv, request, body) {
  const code = normCode(body.code);
  if (!code || code.length < 5) return bad('coupon_invalid', '券码格式不正确');
  const rec = await readObj(kv, 'coupon:code:' + code, null);
  if (!rec) return bad('coupon_not_found', '券码不存在');
  if (String(rec.status || '') === 'revoked') return bad('coupon_revoked', '该券码已被作废');
  const useLimit = Math.max(1, Number(rec.useLimit || 1));
  const usedCount = Math.max(0, Number(rec.usedCount || 0));
  if (usedCount >= useLimit || String(rec.status || '') === 'used') return bad('coupon_used', '该券码已被领取');
  if (rec.exp && Number.isFinite(Date.parse(rec.exp)) && Date.parse(rec.exp) < Date.now()) return bad('coupon_expired', '该券码已过期');

  const user = await userOfToken(env, kv, request, body);
  const phone = normPhone(user ? user.phone : (body.contact || ''));
  const boundPhone = normPhone(rec.boundPhone);
  if (boundPhone && phone && boundPhone !== phone) return bad('coupon_not_yours', '该券码为其他账号专属，无法领取');
  if (boundPhone && !phone && !user) return bad('need_identity', '请先登录或填写手机号后再领取');

  const now = new Date().toISOString();
  const brief = {
    code: code,
    couponCode: displayOf(rec),
    type: String(rec.type || '站内通知券'),
    value: String(rec.value || ''),
    note: String(rec.note || ''),
    at: now,
    useLimit: useLimit,
    usedCount: usedCount + 1,
    remaining: Math.max(0, useLimit - usedCount - 1)
  };

  let bound = '';
  if (user) {
    const mine = Array.isArray(user.coupons) ? user.coupons.slice(0) : [];
    if (mine.some(function (c) { return normCode(c && c.code) === code; })) {
      return ok({ already: true, bound: 'account', coupons: mine, coupon: brief });
    }
    mine.unshift(brief);
    user.coupons = mine.slice(0, 200);
    try { await kv.put('acct:u:' + user.uid, JSON.stringify(user)); } catch (e) {}
    bound = 'account';
  } else if (contactKey(body.contact || '')) {
    const key = PENDING_COUPON_PREFIX + contactKey(body.contact || '');
    const pending = await readList(kv, key);
    if (!pending.some(function (c) { return normCode(c && c.code) === code; })) {
      pending.unshift(brief);
      await writeList(kv, key, pending, 50);
    }
    bound = 'contact';
  } else {
    return bad('need_identity', '请先登录或填写手机号后再领取');
  }

  const nextCount = usedCount + 1;
  const claimed = Object.assign({}, rec, {
    status: nextCount >= useLimit ? 'used' : 'active',
    usedCount: nextCount,
    usedBy: user ? String(user.uid || '') : ('contact:' + contactKey(body.contact || '')),
    usedByName: user ? String(user.username || user.displayName || '') : String(body.contact || ''),
    usedAt: now,
    claimSource: 'notify'
  });
  try { await kv.put('coupon:code:' + code, JSON.stringify(claimed)); } catch (e) {}
  await syncCouponIndex(kv, code, {
    status: claimed.status, useLimit: useLimit, usedCount: nextCount,
    usedBy: claimed.usedBy, usedByName: claimed.usedByName, usedAt: now
  });
  return ok({ bound: bound, coupon: brief, message: bound === 'account' ? '已绑定到你的账号' : '已绑定到手机号，登录后自动入账' });
}

/* ── 管理端：收件人搜索 ── */
async function searchTargets(kv, q) {
  const kw = String(q || '').trim().toLowerCase();
  const users = await readList(kv, 'admin:users:v1');
  const out = [];
  for (let i = 0; i < users.length; i++) {
    const u = users[i] || {};
    const name = String(u.username || '');
    const phone = normPhone(u.phone);
    const id = String(u.id || '');
    const hay = (name + ' ' + phone + ' ' + id).toLowerCase();
    if (kw && hay.indexOf(kw) < 0) continue;
    out.push({
      uid: await resolveUidByPhone(kv, phone),
      contact: phone,
      username: name,
      label: name || phone || id,
      status: String(u.status || 'active'),
      phoneVerified: !!u.phoneVerified,
      siteUid: String(u.siteUid || '')
    });
    if (out.length >= 200) break;
  }
  if (kw && /^1\d{10}$/.test(kw) && !out.some(function (x) { return x.contact === kw; })) {
    out.unshift({ uid: await resolveUidByPhone(kv, kw), contact: kw, username: '', label: kw, status: 'unknown', phoneVerified: false, siteUid: '' });
  }
  return out;
}

/* ── 管理端：创建任务 ── */
async function adminSend(kv, body) {
  const title = String(body.title || '').trim().slice(0, 120);
  const text = String(body.text || '').trim().slice(0, 2000);
  if (!title) return bad('bad_title', '请填写通知标题');
  if (!text) return bad('bad_text', '请填写通知正文');

  const audience = String(body.audience || 'targets');
  let targets = Array.isArray(body.targets) ? body.targets.slice(0, 500) : [];
  if (audience === 'all') {
    const all = await searchTargets(kv, '');
    targets = all.filter(function (x) { return x.contact || x.uid; }).slice(0, 500);
  }
  if (!targets.length) return bad('bad_targets', '请至少选择 1 个收件人');

  const clean = [];
  for (let i = 0; i < targets.length; i++) {
    const t = targets[i] || {};
    const contact = normPhone(t.contact || '');
    let uid = String(t.uid || '');
    if (!uid && contact) uid = await resolveUidByPhone(kv, contact);
    if (!contact && !uid && !t.visitorId) continue;
    clean.push({
      uid: uid, contact: contact, username: String(t.username || ''),
      label: String(t.label || t.username || contact || uid || '用户'),
      visitorId: String(t.visitorId || ''),
      couponCode: ''
    });
  }
  if (!clean.length) return bad('bad_targets', '收件人信息不完整（需要手机号或 UID）');

  const couponIn = body.coupon || {};
  const couponMode = String(couponIn.mode || 'none');
  let couponMeta = { mode: couponMode, type: '', value: '', note: '' };
  if (couponMode === 'generate') {
    const days = Math.max(0, Math.min(3650, Number(couponIn.validDays || 30)));
    const exp = days > 0 ? new Date(Date.now() + days * 86400000).toISOString() : '';
    couponMeta = {
      mode: 'generate',
      type: String(couponIn.type || '站内通知券'),
      value: String(couponIn.value || ''),
      note: String(couponIn.note || ''),
      exp: exp
    };
    for (let i = 0; i < clean.length; i++) {
      const rec = await createCoupon(kv, {
        type: couponMeta.type, value: couponMeta.value, note: couponMeta.note, exp: exp,
        boundPhone: clean[i].contact, boundUid: clean[i].uid, boundName: clean[i].label
      });
      clean[i].couponCode = rec.code;
    }
  } else if (couponMode === 'existing') {
    const code = normCode(couponIn.code);
    if (!code) return bad('bad_coupon', '请填写要关联的券码');
    const rec = await readObj(kv, 'coupon:code:' + code, null);
    if (!rec) return bad('coupon_not_found', '券码不存在');
    couponMeta = {
      mode: 'existing', type: String(rec.type || ''), value: String(rec.value || ''),
      note: String(rec.note || ''), code: code
    };
    for (let i = 0; i < clean.length; i++) clean[i].couponCode = code;
  }

  const schedIn = body.schedule || {};
  let mode = String(schedIn.mode || 'now');
  if (mode !== 'now' && mode !== 'at' && mode !== 'daily') mode = 'now';
  const schedule = { mode: mode };
  if (mode === 'at') {
    const at = parseAt(schedIn.at);
    if (!Number.isFinite(at)) return bad('bad_schedule', '定时时间格式不正确');
    schedule.at = new Date(at).toISOString();
  }
  if (mode === 'daily') {
    schedule.time = normHHMM(schedIn.time) || '09:00';
  }

  const task = {
    id: newId('MT'),
    title: title,
    text: text,
    type: String(body.type || 'system'),
    level: String(body.level || 'info'),
    url: String(body.url || '').slice(0, 300),
    audience: audience,
    targets: clean,
    couponType: couponMeta.type,
    couponValue: couponMeta.value,
    couponNote: couponMeta.note,
    couponMode: couponMode,
    guestVisible: body.guestVisible !== false,
    schedule: schedule,
    status: mode === 'now' ? 'pending' : (mode === 'daily' ? 'active' : 'pending'),
    createdAt: new Date().toISOString(),
    createdBy: String(body.createdBy || 'admin'),
    runs: 0,
    delivered: 0,
    lastRunAt: '',
    lastRunDay: ''
  };

  const tasks = await readList(kv, TASKS_KEY);
  tasks.unshift(task);
  await writeList(kv, TASKS_KEY, tasks, MAX_TASKS);

  let immediate = 0;
  if (mode === 'now') {
    immediate = await deliverTask(kv, task);
    await writeList(kv, TASKS_KEY, tasks, MAX_TASKS);
    await appendLog(kv, {
      id: newId('LG'), taskId: task.id, title: task.title, mode: 'now',
      targets: immediate, coupon: clean.map(function (x) { return x.couponCode; }).filter(Boolean)
    });
  }
  return ok({
    task: task,
    immediate: immediate,
    targets: clean,
    schedule: schedule,
    message: mode === 'now'
      ? ('已立即发送给 ' + immediate + ' 位用户')
      : (mode === 'daily' ? ('已创建每天 ' + schedule.time + ' 自动发送任务') : ('已创建定时任务：' + schedule.at))
  });
}

/* ── 入口 ── */
export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const kv = kvOf(env);
  if (!kv) return bad('kv_unavailable', 'KV 未就绪', 503);
  const url = new URL(request.url);
  const action = String(url.searchParams.get('action') || 'list');

  try { await runDueTasks(env, kv, false); } catch (e) {}

  if (action === 'channels') {
    return ok({ channels: channelStatus(env), settings: await readSettings(kv) });
  }

  if (action === 'templates') {
    return ok({ templates: TEMPLATES, couponTypes: COUPON_TYPE_TEXT, levels: LEVEL_TEXT });
  }

  if (action === 'list') {
    const scope = String(url.searchParams.get('scope') || 'user');
    if (scope === 'admin') {
      if (!(await isAdminReq(request, env))) return bad('unauthorized', '需要管理员令牌', 401);
      const items = await readList(kv, ADMIN_KEY);
      return ok({
        total: items.length,
        unread: items.filter(function (x) { return !x.read; }).length,
        items: items.slice(0, MAX_ADMIN),
        channels: channelStatus(env),
        settings: await readSettings(kv)
      });
    }
    const ident = identityOf(request);
    const user = await userOfToken(env, kv, request, null);
    if (user && user.uid) {
      ident.uid = String(user.uid);
      if (!ident.contact && user.phone) { ident.contact = normPhone(user.phone); ident.ck = contactKey(ident.contact); }
      try { await mergePendingCoupons(kv, user); } catch (e) {}
    }
    const items = await collectUserItems(kv, ident);
    return ok({
      total: items.length,
      unread: items.filter(function (x) { return !x.read; }).length,
      items: items,
      identity: { uid: ident.uid, contact: ident.contact, visitorId: ident.visitorId, loggedIn: !!ident.uid },
      serverTime: new Date().toISOString()
    });
  }

  if (action === 'admin/targets') {
    if (!(await isAdminReq(request, env))) return bad('unauthorized', '需要管理员令牌', 401);
    const q = String(url.searchParams.get('q') || '');
    const list = await searchTargets(kv, q);
    return ok({ q: q, total: list.length, targets: list });
  }

  if (action === 'admin/tasks') {
    if (!(await isAdminReq(request, env))) return bad('unauthorized', '需要管理员令牌', 401);
    const tasks = await readList(kv, TASKS_KEY);
    const logs = await readList(kv, LOG_KEY);
    return ok({
      total: tasks.length,
      tasks: tasks,
      logs: logs.slice(0, 100),
      stats: {
        pending: tasks.filter(function (t) { return t.status === 'pending' || t.status === 'scheduled'; }).length,
        active: tasks.filter(function (t) { return t.status === 'active'; }).length,
        sent: tasks.filter(function (t) { return t.status === 'sent'; }).length,
        revoked: tasks.filter(function (t) { return t.status === 'revoked'; }).length,
        delivered: tasks.reduce(function (n, t) { return n + Number(t.delivered || 0); }, 0)
      },
      serverTime: new Date().toISOString(),
      serverSh: shParts(new Date()).text
    });
  }

  if (action === 'cron') {
    const key = String(url.searchParams.get('key') || request.headers.get('X-Admin-Token') || '');
    const want = (env && env.ADMIN_TOKEN) || '';
    if (!((want && key === want) || (await isAdminReq(request, env)))) return bad('unauthorized', '需要管理员令牌', 401);
    const r = await runDueTasks(env, kv, true);
    return ok({ run: r, serverSh: shParts(new Date()).text });
  }

  return bad('unknown_action', '未知操作', 400);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const kv = kvOf(env);
  if (!kv) return bad('kv_unavailable', 'KV 未就绪', 503);
  let body = null;
  try { body = await request.json(); } catch (e) { body = null; }
  if (!body || !body.action) return bad('bad_request', '缺少 action');
  const action = String(body.action);

  try { await runDueTasks(env, kv, false); } catch (e) {}

  if (action === 'settings') {
    if (!(await isAdminReq(request, env))) return bad('unauthorized', '需要管理员令牌', 401);
    const next = Object.assign({}, await readSettings(kv));
    Object.keys(DEFAULT_SETTINGS).forEach(function (k) {
      if (typeof body[k] === 'boolean') next[k] = body[k];
    });
    try { await kv.put(SETTINGS_KEY, JSON.stringify(next)); } catch (e) {}
    return ok({ settings: next });
  }

  if (action === 'read') {
    const scope = String(body.scope || 'user');
    if (scope === 'admin') {
      if (!(await isAdminReq(request, env))) return bad('unauthorized', '需要管理员令牌', 401);
      const list = await readList(kv, ADMIN_KEY);
      let n = 0;
      list.forEach(function (x) { if (!body.id || x.id === body.id) { if (!x.read) { x.read = true; n++; } } });
      await writeList(kv, ADMIN_KEY, list, MAX_ADMIN);
      return ok({ updated: n });
    }
    const ident = identityOf(request, body);
    const user = await userOfToken(env, kv, request, body);
    if (user && user.uid) {
      ident.uid = String(user.uid);
      if (!ident.contact && user.phone) { ident.contact = normPhone(user.phone); ident.ck = contactKey(ident.contact); }
    }
    const n = await markRead(kv, ident, body.ids || body.id, false);
    const items = await collectUserItems(kv, ident);
    return ok({ updated: n, unread: items.filter(function (x) { return !x.read; }).length });
  }

  if (action === 'readall') {
    const scope = String(body.scope || 'user');
    if (scope === 'admin') {
      if (!(await isAdminReq(request, env))) return bad('unauthorized', '需要管理员令牌', 401);
      const list = await readList(kv, ADMIN_KEY);
      list.forEach(function (x) { x.read = true; });
      await writeList(kv, ADMIN_KEY, list, MAX_ADMIN);
      return ok({ unread: 0 });
    }
    const ident = identityOf(request, body);
    const user = await userOfToken(env, kv, request, body);
    if (user && user.uid) {
      ident.uid = String(user.uid);
      if (!ident.contact && user.phone) { ident.contact = normPhone(user.phone); ident.ck = contactKey(ident.contact); }
    }
    const n = await markRead(kv, ident, [], true);
    return ok({ updated: n, unread: 0 });
  }

  if (action === 'claim') {
    return claimCoupon(env, kv, request, body);
  }

  if (action === 'push') {
    const scope = String(body.scope || 'admin');
    const title = String(body.title || '').trim();
    const text = String(body.text || '').trim();
    if (!title) return bad('bad_title', '缺少标题');
    const item = {
      id: newId('NT'),
      type: String(body.type || 'system'),
      level: String(body.level || 'info'),
      title: title,
      text: text,
      orderId: String(body.orderId || ''),
      url: String(body.url || ''),
      createdAt: new Date().toISOString(),
      read: false
    };
    const settings = await readSettings(kv);
    let unread = 0;
    if (scope === 'user') {
      if (!contactKey(body.contact || '')) return bad('bad_contact', '缺少 contact');
      if (settings[item.type] === false) return ok({ skipped: true });
      const key = userKey(body.contact);
      const list = await readList(kv, key);
      list.unshift(item);
      unread = list.filter(function (x) { return !x.read; }).length;
      await writeList(kv, key, list, MAX_USER);
    } else {
      if (!(await isAdminReq(request, env))) return bad('unauthorized', '需要管理员令牌', 401);
      const list = await readList(kv, ADMIN_KEY);
      list.unshift(item);
      unread = list.filter(function (x) { return !x.read; }).length;
      await writeList(kv, ADMIN_KEY, list, MAX_ADMIN);
    }
    let wechat = null;
    if (settings.wechat !== false && settings[item.type] !== false) {
      wechat = await pushWechat(env, title, text);
    }
    return ok({ scope: scope, item: item, unread: unread, wechat: wechat });
  }

  if (action === 'admin/send') {
    if (!(await isAdminReq(request, env))) return bad('unauthorized', '需要管理员令牌', 401);
    return adminSend(kv, body);
  }

  if (action === 'admin/revoke') {
    if (!(await isAdminReq(request, env))) return bad('unauthorized', '需要管理员令牌', 401);
    const id = String(body.id || '');
    if (!id) return bad('bad_request', '缺少任务 ID');
    const tasks = await readList(kv, TASKS_KEY);
    let hit = null;
    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i] && tasks[i].id === id) { hit = tasks[i]; break; }
    }
    if (!hit) return bad('task_not_found', '任务不存在');
    if (hit.status === 'revoked') return ok({ task: hit, message: '该任务已撤销' });
    if (hit.status === 'sent' && (hit.schedule || {}).mode !== 'daily') {
      return bad('task_delivered', '该任务已投递完成，无法撤销（可发送一条新的更正通知）');
    }
    hit.status = 'revoked';
    hit.revokedAt = new Date().toISOString();
    await writeList(kv, TASKS_KEY, tasks, MAX_TASKS);
    await appendLog(kv, { id: newId('LG'), taskId: hit.id, title: hit.title, mode: 'revoke', targets: 0, coupon: [] });
    return ok({ task: hit, message: '已撤销，未投递部分不会再发送' });
  }

  return bad('unknown_action', '未知操作', 400);
}
