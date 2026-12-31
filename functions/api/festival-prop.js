/**
 * /api/festival-prop —— 节日限定头像框道具接口（2027 元旦：烟花框 + 收藏栏）
 *
 * 存储：KV 绑定 SMS_KV（与账号体系同一 KV），键 prop:<propKey>:<uid>
 *   { uid, key, name, style, claimedAt, expiresAt, wear }
 * 登录校验：与 /api/account 同一套令牌（HMAC-SHA256，密钥 TOKEN_SECRET / AI_HASH_SALT）。
 *
 * GET  /api/festival-prop        需登录（请求头 x-gc-token 或 x-gc-acct-token）
 *   → { ok, active, prop, frames:[{key,name,style,festival,desc,available,owned,wear,expiresAt}] }
 * POST /api/festival-prop        需登录
 *   { action:'claim',    key? }   领取单个（默认主道具 key，重复领取幂等）
 *   { action:'claimAll' }         一次性领取收藏栏内全部已开放头像框
 *   { action:'wear'|'takeoff', key? }  佩戴 / 取下（同一时间只戴一个，戴上新的自动取下旧的）
 *
 * 说明：道具是否出现完全由 /api/festival 的 prop 配置 + 有效期决定，后台关掉即整条链路失效。
 */

import { json, fail, preflight, readBody, str, nowIso } from './_lib/admutils.js';
import { normalizeConfig, windowState, frameState } from './festival.js';

const ACCOUNT_KV = 'SMS_KV';
const FESTIVAL_KEY = 'site:festival:v2';

function b64uDecode(s) {
  const t = String(s || '').replace(/-/g, '+').replace(/_/g, '/');
  const pad = t + '='.repeat((4 - (t.length % 4)) % 4);
  const bin = atob(pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function b64u(bytes) {
  let bin = '';
  const arr = new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function secretOf(env) {
  return (env && (env.TOKEN_SECRET || env.AI_HASH_SALT)) || 'gc-account-fallback-secret-v1';
}
/**
 * 令牌校验：区分「没带令牌 / 令牌格式或签名不对 / 令牌已过期」三种情况。
 * 原因必须区分——前端才能把「登录过期」和「未登录」显示成两种提示，而不是一律报「请先登录」。
 */
async function verifyTokenReason(env, token) {
  if (!token || typeof token !== 'string') return { ok: false, reason: 'missing' };
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1' || !parts[1] || !parts[2]) return { ok: false, reason: 'invalid' };
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secretOf(env)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(parts[1]));
  if (b64u(sig) !== parts[2]) return { ok: false, reason: 'invalid' };
  let payload = null;
  try { payload = JSON.parse(b64uDecode(parts[1])); } catch (e) { return { ok: false, reason: 'invalid' }; }
  if (!payload || !payload.u) return { ok: false, reason: 'invalid' };
  if (payload.e && payload.e < Math.floor(Date.now() / 1000)) return { ok: false, reason: 'expired' };
  return { ok: true, payload };
}

function cookieOf(request, name) {
  const raw = (request && request.headers && request.headers.get('cookie')) || '';
  if (!raw) return '';
  const hit = raw.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  if (!hit) return '';
  try { return decodeURIComponent(hit[1]); } catch (e) { return hit[1]; }
}

/**
 * 登录态来源与全站账号体系对齐：请求体 token、x-gc-token / x-gc-acct-token / x-acct-token、
 * Authorization: Bearer、以及 Cookie gc_acct_token（账号会话也可能只落在 Cookie）。
 */
function tokenOf(request, body) {
  const h = request.headers;
  return str(
    (body && body.token) ||
    h.get('x-gc-token') ||
    h.get('x-gc-acct-token') ||
    h.get('x-acct-token') ||
    (h.get('authorization') || '').replace(/^Bearer\s+/i, '') ||
    cookieOf(request, 'gc_acct_token'),
    4000
  );
}

/** 统一的 401：error 精确表达原因，hint 直接给出人话，前端据此区分「过期」与「未登录」 */
function unauthorized(reason, request) {
  if (reason === 'expired') {
    return out({ ok: false, error: 'token_expired', hint: '登录状态已过期，请重新登录', relogin: true }, 401, request);
  }
  if (reason === 'missing') {
    return out({ ok: false, error: 'token_missing', hint: '请先登录账号', relogin: true }, 401, request);
  }
  return out({ ok: false, error: 'token_invalid', hint: '登录凭证无效，请重新登录', relogin: true }, 401, request);
}

function out(data, status, request) {
  return json(data, status || 200, request, {
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'CDN-Cache-Control': 'no-store',
    Pragma: 'no-cache'
  });
}

async function readFestival(env) {
  if (!env || !env.NEWS_KV) return normalizeConfig(null);
  try {
    const raw = await env.NEWS_KV.get(FESTIVAL_KEY);
    if (!raw) return normalizeConfig(null);
    let parsed = null;
    try { parsed = JSON.parse(raw); } catch (e) { parsed = null; }
    return normalizeConfig(parsed || null);
  } catch (e) {
    return normalizeConfig(null);
  }
}

function propStorageKey(propKey, uid) {
  return 'prop:' + propKey + ':' + uid;
}

/** 收藏栏：配置里的 frames；若后台没配 frames，至少把主道具作为一个框返回 */
function frameList(cfg) {
  const list = (cfg.prop.frames || []).slice();
  if (!list.length) {
    list.push({
      key: cfg.prop.key,
      name: cfg.prop.name,
      style: cfg.prop.style,
      festival: cfg.label || '',
      startDate: '',
      endDate: '',
      desc: '',
      enabled: true
    });
  }
  return list;
}

function findFrame(cfg, key) {
  const k = str(key, 48) || cfg.prop.key;
  const list = frameList(cfg);
  for (let i = 0; i < list.length; i++) {
    if (list[i].key === k) return list[i];
  }
  // 配置里没有但请求了主道具 key
  if (k === cfg.prop.key) {
    return { key: cfg.prop.key, name: cfg.prop.name, style: cfg.prop.style, festival: cfg.label || '', startDate: '', endDate: '', desc: '', enabled: true };
  }
  return null;
}

/**
 * 记录有效期（只作展示与「新领窗口」判断，不再用于判定「是否已拥有」）。
 * 关键修复：该框自己的窗口已经过去时，绝不能把「过去时刻」写成 expiresAt ——
 * 否则写完即过期，收藏里永远是「未拥有」，佩戴/取下全部被拒（圣诞花环就是这样卡死的）。
 */
function expiryIso(cfg, frame) {
  const now = Date.now();
  const fw = frameState(frame);
  const w = windowState(cfg);
  const daysMs = Math.max(1, cfg.prop.days) * 86400000;
  // 该框自身窗口仍在生效 → 用它自己的结束时间
  if (fw && fw.endMs && fw.endMs > now) return new Date(fw.endMs).toISOString();
  // 窗口已过（跨节日补领 / 保留展示）→ 取「活动窗口结束」与「现在 + days」中较晚者，绝不会是过去
  const byDays = now + daysMs - 1;
  const winEnd = w && w.endMs && w.endMs > now ? w.endMs : 0;
  const endMs = Math.max(byDays, winEnd);
  return new Date(endMs).toISOString();
}

/**
 * 读取收藏记录：记录存在即「已拥有」，不因 expiresAt 过去而丢弃。
 * 已领取的框属于用户的收藏，不能因为有效期或登录态变化被回退成「未领取」。
 */
function readRec(raw) {
  if (!raw) return null;
  try {
    const rec = JSON.parse(raw);
    if (!rec || !rec.key) return null;
    return rec;
  } catch (e) { return null; }
}

function isPastIso(iso) {
  if (!iso) return false;
  const t = new Date(iso).getTime();
  return Number.isFinite(t) && t < Date.now();
}

function publicProp(cfg, rec, active) {
  if (!rec) return { key: cfg.prop.key, name: cfg.prop.name, style: cfg.prop.style, owned: false, wear: false, expiresAt: '' };
  return {
    key: rec.key,
    name: rec.name,
    style: (rec.style || cfg.prop.style),
    owned: true,
    wear: !!rec.wear,
    claimedAt: rec.claimedAt || '',
    expiresAt: rec.expiresAt || '',
    active: !!active
  };
}

function publicFrame(cfg, frame, rec, active) {
  const fs = frameState(frame);
  return {
    key: frame.key,
    name: frame.name,
    style: frame.style,
    festival: frame.festival || '',
    desc: frame.desc || '',
    period: frame.startDate && frame.endDate ? (frame.startDate + ' ~ ' + frame.endDate) : '',
    /* available：当前还能不能「新领」；owned：已拥有（永久，只看记录是否存在）；wear：正在佩戴 */
    available: !!(active && fs.available && frame.enabled !== false),
    owned: !!(rec && rec.owned !== false),
    wear: !!(rec && rec.wear === true),
    expired: !!(rec && isPastIso(rec.expiresAt)),
    claimedAt: rec && rec.claimedAt ? rec.claimedAt : '',
    expiresAt: rec && rec.expiresAt ? rec.expiresAt : ''
  };
}

function wornKeyOf(frames) {
  for (let i = 0; i < frames.length; i++) {
    if (frames[i] && frames[i].wear) return frames[i].key;
  }
  return '';
}

async function loadAll(kv, cfg, uid) {
  const list = frameList(cfg);
  const map = {};
  for (let i = 0; i < list.length; i++) {
    const f = list[i];
    let raw = null;
    try { raw = await kv.get(propStorageKey(f.key, uid)); } catch (e) { raw = null; }
    map[f.key] = readRec(raw);
  }
  return map;
}

export async function onRequestOptions(context) {
  return preflight(context.request) || new Response(null, { status: 204 });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const pf = preflight(request);
  if (pf) return pf;
  const url = new URL(request.url);
  const tok = str(url.searchParams.get('token') || tokenOf(request, null), 4000);
  const v = await verifyTokenReason(env, tok);
  if (!v.ok) return unauthorized(v.reason, request);
  const p = v.payload;
  const kv = env && env[ACCOUNT_KV];
  if (!kv) return fail('服务端未绑定账号 KV', 503, request);
  const cfg = await readFestival(env);
  const w = windowState(cfg);
  const active = !!(cfg.master && w.active && cfg.prop.on);
  const map = await loadAll(kv, cfg, p.u);
  const list = frameList(cfg);
  const frames = list.map(function (f) { return publicFrame(cfg, f, map[f.key], active); });
  const mainRec = map[cfg.prop.key] || null;
  return out({
    ok: true,
    active: active,
    reason: active ? 'in_window' : (cfg.master ? (cfg.prop.on ? w.reason : 'prop_off') : 'master_off'),
    prop: publicProp(cfg, mainRec, active),
    frames: frames,
    worn: wornKeyOf(frames),
    serverNow: nowIso()
  }, 200, request);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const pf = preflight(request);
  if (pf) return pf;
  const body = await readBody(request);
  const tok = tokenOf(request, body);
  const v = await verifyTokenReason(env, tok);
  if (!v.ok) return unauthorized(v.reason, request);
  const p = v.payload;
  const kv = env && env[ACCOUNT_KV];
  if (!kv) return fail('服务端未绑定账号 KV', 503, request);

  const cfg = await readFestival(env);
  const w = windowState(cfg);
  const active = !!(cfg.master && w.active && cfg.prop.on);
  const action = str(body && body.action, 16) || 'claim';

  async function grantOne(frame, wear) {
    const wkey = propStorageKey(frame.key, p.u);
    let raw = null;
    try { raw = await kv.get(wkey); } catch (e) { raw = null; }
    let rec = readRec(raw);
    if (!rec) {
      rec = {
        uid: p.u,
        key: frame.key,
        name: frame.name,
        style: frame.style,
        claimedAt: nowIso(),
        expiresAt: expiryIso(cfg, frame),
        wear: !!wear
      };
      await kv.put(wkey, JSON.stringify(rec));
    } else if (wear && !rec.wear) {
      rec.wear = true;
      await kv.put(wkey, JSON.stringify(rec));
    }
    return rec;
  }

  async function snapshot(activeFlag) {
    const map = await loadAll(kv, cfg, p.u);
    const list = frameList(cfg);
    const frames = list.map(function (f) { return publicFrame(cfg, f, map[f.key], activeFlag); });
    return { frames: frames, worn: wornKeyOf(frames), prop: publicProp(cfg, map[cfg.prop.key] || null, activeFlag) };
  }

  if (action === 'claim') {
    if (!active) {
      const snap = await snapshot(false);
      return out({ ok: false, error: 'not_in_window', hint: '不在活动有效期内，暂时不能领取', prop: snap.prop, frames: snap.frames }, 400, request);
    }
    const frame = findFrame(cfg, body && body.key);
    if (!frame) return fail('未知头像框：' + str(body && body.key, 48), 400, request);
    /* 只拦「已下架」的框：框自身的领取窗口过了仍可补领（否则跨节日的旧框永远领不到） */
    if (frame.enabled === false) {
      const snap = await snapshot(true);
      return out({ ok: false, error: 'frame_off', hint: '该头像框已下架', prop: snap.prop, frames: snap.frames }, 400, request);
    }
    const isMain = frame.key === cfg.prop.key;
    const rec = await grantOne(frame, isMain ? !!cfg.prop.autoEquip : false);
    const snap = await snapshot(true);
    return out({ ok: true, active: true, claimed: true, key: frame.key, prop: publicProp(cfg, rec, true), frames: snap.frames, worn: snap.worn }, 200, request);
  }

  if (action === 'claimAll') {
    if (!active) {
      const snap = await snapshot(false);
      return out({ ok: false, error: 'not_in_window', hint: '不在活动有效期内，暂时不能领取', prop: snap.prop, frames: snap.frames }, 400, request);
    }
    const list = frameList(cfg).filter(function (f) { return f.enabled !== false; });
    for (let i = 0; i < list.length; i++) {
      const isMain = list[i].key === cfg.prop.key;
      await grantOne(list[i], isMain ? !!cfg.prop.autoEquip : false);
    }
    const snap = await snapshot(true);
    return out({ ok: true, active: true, claimed: true, count: list.length, prop: snap.prop, frames: snap.frames, worn: snap.worn }, 200, request);
  }

  if (action === 'wear' || action === 'takeoff') {
    const frame = findFrame(cfg, body && body.key);
    if (!frame) return fail('未知头像框：' + str(body && body.key, 48), 400, request);
    const wkey = propStorageKey(frame.key, p.u);
    let raw = null;
    try { raw = await kv.get(wkey); } catch (e) { raw = null; }
    let rec = readRec(raw);
    /* 点了没领过的框：活动中就直接补领再佩戴，不把用户卡在「操作失败」上 */
    if (!rec && action === 'wear' && frame.enabled !== false) rec = await grantOne(frame, true);
    if (!rec) {
      const snap = await snapshot(active);
      return out({ ok: false, error: 'not_owned', hint: '还没有领取该头像框', prop: snap.prop, frames: snap.frames }, 400, request);
    }
    rec.wear = action === 'wear';
    await kv.put(wkey, JSON.stringify(rec));
    // 同一时间只戴一个：戴上新的自动取下其它
    if (action === 'wear') {
      const others = frameList(cfg).filter(function (f) { return f.key !== frame.key; });
      for (let i = 0; i < others.length; i++) {
        const ok2 = propStorageKey(others[i].key, p.u);
        let raw2 = null;
        try { raw2 = await kv.get(ok2); } catch (e) { raw2 = null; }
        const r2 = readRec(raw2);
        if (r2 && r2.wear) {
          r2.wear = false;
          await kv.put(ok2, JSON.stringify(r2));
        }
      }
    }
    const snap = await snapshot(active);
    return out({ ok: true, active: active, key: frame.key, prop: publicProp(cfg, rec, active), frames: snap.frames, worn: snap.worn }, 200, request);
  }

  return fail('未知操作：' + action, 400, request);
}
