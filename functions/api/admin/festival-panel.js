/**
 * /api/admin/festival-panel —— 后台「节日庆祝管理」+「内容统一上架」
 *
 * 设计原则：不另起一套体系，全部读写已有 KV，与各模块现有接口共用同一份数据。
 *   festival   → site:festival:v2（与 /api/festival 同一份，含 master / 定时窗口 / 物料开关）
 *   banners    → site:banners:v1     ads → site:ads:v1
 *   notices    → site:notices:v1     products → site:products:v1
 *   aientries  → ai:entries:v1
 *   上架记录   → site:publish-log:v1（最近 20 次，后台可复查）
 *
 * GET  /api/admin/festival-panel
 *   → { ok, serverNow, schedule, calendar, publish, log }
 *   schedule  当前生效窗口 + 下次自动上架 / 自动下架时刻（服务端按北京时间算好，前端只展示）
 *   calendar  未来 12 个月的推荐大节日与建议物料（公历固定节日；农历节日标注 lunar 需人工核对）
 *   publish   各内容模块的条目与上架状态（统一上架清单，可复查）
 *
 * POST /api/admin/festival-panel
 *   { action:'schedule', startAt, endAt, extendDays }  自定义起止时刻 / 延长上架
 *   { action:'publishAll', modules?:[] }               统一上架（不传 modules 即全部模块）
 *   { action:'preview', at }                           代入任意时刻验证上下架判定（自检用）
 *
 * 自动上架 / 自动下架的实现：主站每次请求 /api/festival 都按服务器当前时间判定窗口（接口 no-store），
 * 到点即生效、过点即失效，无需定时任务；本接口把「下次自动上架 / 下架」时刻算给后台展示，便于核对。
 */

import { isAdmin, json, fail, preflight, readBody, str, nowIso } from '../_lib/admutils.js';
import { normalizeConfig, windowState, toBeijingIso, atMs } from '../festival.js';

const FESTIVAL_KEY = 'site:festival:v2';
const LOG_KEY = 'site:publish-log:v1';
const LOG_MAX = 20;

/** 各内容模块：kind=list 表示条目数组里的 enabled 字段；kind=festival 表示节日总开关组 */
const MODULES = [
  { id: 'festival', name: '节日总控', key: FESTIVAL_KEY, kind: 'festival' },
  { id: 'banners', name: '横幅管理', key: 'site:banners:v1', kind: 'list' },
  { id: 'ads', name: '广告管理', key: 'site:ads:v1', kind: 'list' },
  { id: 'notices', name: '公告管理', key: 'site:notices:v1', kind: 'list' },
  { id: 'products', name: '商品管理', key: 'site:products:v1', kind: 'list' },
  { id: 'aientries', name: 'AI 入口', key: 'ai:entries:v1', kind: 'entries' }
];

/** 公历固定节日（日期准确）；农历节日只给规则与建议，日期标 lunar 由运营核对当年公历日 */
const FESTIVALS = [
  { md: '01-01', name: '元旦', level: 1, tone: 'newyear', mats: ['横幅', '弹窗', '头像框', '首屏换一批'] },
  { md: '02-14', name: '情人节', level: 2, tone: 'warm', mats: ['横幅', '弹窗'] },
  { md: '03-08', name: '妇女节', level: 2, tone: 'warm', mats: ['横幅'] },
  { md: '05-01', name: '劳动节', level: 1, tone: 'warm', mats: ['横幅', '弹窗', '首屏换一批'] },
  { md: '06-01', name: '儿童节', level: 2, tone: 'warm', mats: ['横幅', '弹窗'] },
  { md: '07-01', name: '建党节', level: 2, tone: 'red', mats: ['横幅'] },
  { md: '08-01', name: '建军节', level: 2, tone: 'red', mats: ['横幅'] },
  { md: '09-10', name: '教师节', level: 2, tone: 'warm', mats: ['横幅'] },
  { md: '10-01', name: '国庆节', level: 1, tone: 'red', mats: ['横幅', '弹窗', '首屏换一批', '机票优惠'] },
  { md: '11-11', name: '双十一', level: 2, tone: 'sale', mats: ['横幅', '广告', '商品角标'] },
  { md: '12-24', name: '平安夜', level: 2, tone: 'christmas', mats: ['横幅', '弹窗'] },
  { md: '12-25', name: '圣诞节', level: 1, tone: 'christmas', mats: ['横幅', '弹窗', '头像框', '开场涂装'] },
  { md: '12-31', name: '跨年夜', level: 1, tone: 'newyear', mats: ['横幅', '弹窗', '头像框'] }
];

/** 农历节日：不给写死日期，避免年份错位误导运营 */
const LUNAR_FESTIVALS = [
  { name: '春节', level: 1, note: '农历正月初一，需按当年公历日核对', tone: 'red' },
  { name: '元宵节', level: 2, note: '农历正月十五', tone: 'red' },
  { name: '清明节', level: 2, note: '公历 4 月 4-6 日之间', tone: 'calm' },
  { name: '端午节', level: 1, note: '农历五月初五', tone: 'red' },
  { name: '七夕', level: 3, note: '农历七月初七', tone: 'warm' },
  { name: '中秋节', level: 1, note: '农历八月十五', tone: 'warm' },
  { name: '重阳节', level: 3, note: '农历九月初九', tone: 'calm' }
];

function pad2(n) { return String(n).padStart(2, '0'); }
function kvOf(env) {
  return (env && env.NEWS_KV) || null;
}

async function readJson(kv, key) {
  if (!kv) return null;
  try {
    const raw = await kv.get(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (e) {
    return null;
  }
}

async function writeJson(kv, key, value) {
  await kv.put(key, JSON.stringify(value), { expirationTtl: 60 * 60 * 24 * 365 * 3 });
}

/** 从 KV 原始结构里取出条目数组（兼容裸数组与 { items } / { entries }） */
function itemsOf(module, raw) {
  if (!raw) return [];
  if (module.kind === 'entries') {
    const arr = Array.isArray(raw.entries) ? raw.entries : [];
    return arr;
  }
  if (Array.isArray(raw)) return raw;
  if (Array.isArray(raw.items)) return raw.items;
  return [];
}

function itemName(it) {
  return String((it && (it.name || it.title || it.short || it.id)) || '未命名').slice(0, 40);
}

/** 统一上架清单：逐模块列条目与状态 */
async function buildPublish(kv) {
  const modules = [];
  let totalOff = 0;
  for (let i = 0; i < MODULES.length; i++) {
    const m = MODULES[i];
    const raw = await readJson(kv, m.key);
    if (m.kind === 'festival') {
      const cfg = normalizeConfig(raw);
      const switches = [
        { id: 'master', name: '节日模式总开关', enabled: !!cfg.master },
        { id: 'banner', name: '节日横幅', enabled: !!(cfg.banner && cfg.banner.on) },
        { id: 'intro', name: '开场动画', enabled: !!(cfg.intro && cfg.intro.on) },
        { id: 'popup', name: '节日弹窗', enabled: !!(cfg.popup && cfg.popup.on) },
        { id: 'prop', name: '节日头像框', enabled: !!(cfg.prop && cfg.prop.on) },
        { id: 'hero', name: '首屏换一批', enabled: !!(cfg.hero && cfg.hero.on) },
        { id: 'fireworks', name: '元旦烟花秀', enabled: !!(cfg.fireworksShow && cfg.fireworksShow.on) }
      ];
      const off = switches.filter(function (x) { return !x.enabled; }).length;
      totalOff += off;
      modules.push({ id: m.id, name: m.name, kind: m.kind, total: switches.length, off: off, items: switches });
      continue;
    }
    const items = itemsOf(m, raw);
    const rows = items.map(function (it, idx) {
      return {
        id: String((it && it.id) || ('#' + (idx + 1))),
        name: itemName(it),
        enabled: !(it && it.enabled === false)
      };
    });
    const off = rows.filter(function (x) { return !x.enabled; }).length;
    totalOff += off;
    modules.push({ id: m.id, name: m.name, kind: m.kind, total: rows.length, off: off, items: rows });
  }
  return { modules: modules, totalOff: totalOff };
}

/** 上架：把所有 enabled=false 的条目置为 true，保留其余字段与结构 */
async function publishModule(kv, module) {
  const raw = await readJson(kv, module.key);
  const result = { id: module.id, name: module.name, changed: 0, total: 0, skipped: '' };

  if (module.kind === 'festival') {
    const cfg = normalizeConfig(raw);
    let changed = 0;
    if (!cfg.master) { cfg.master = true; changed++; }
    if (!cfg.banner.on) { cfg.banner.on = true; changed++; }
    if (!cfg.intro.on) { cfg.intro.on = true; changed++; }
    if (!cfg.popup.on) { cfg.popup.on = true; changed++; }
    if (!cfg.prop.on) { cfg.prop.on = true; changed++; }
    if (!cfg.hero.on) { cfg.hero.on = true; changed++; }
    if (cfg.fireworksShow && !cfg.fireworksShow.on) { cfg.fireworksShow.on = true; changed++; }
    if (changed) {
      cfg.updatedAt = nowIso();
      await writeJson(kv, module.key, cfg);
    }
    result.changed = changed;
    result.total = 7;
    return result;
  }

  if (!raw) {
    result.skipped = '尚无保存数据，主站按内置默认展示（默认已上架）';
    return result;
  }

  const items = itemsOf(module, raw);
  result.total = items.length;
  let changed = 0;
  items.forEach(function (it) {
    if (it && it.enabled === false) { it.enabled = true; changed++; }
  });
  if (!changed) {
    result.changed = 0;
    return result;
  }

  if (module.kind === 'entries') {
    raw.entries = items;
    raw.updatedAt = nowIso();
    await writeJson(kv, module.key, raw);
  } else if (Array.isArray(raw)) {
    await writeJson(kv, module.key, items);
  } else {
    raw.items = items;
    raw.updatedAt = Date.now();
    if (raw.v === undefined) raw.v = 1;
    await writeJson(kv, module.key, raw);
  }
  result.changed = changed;
  return result;
}

/** 日历：未来 12 个月的推荐大节日（公历） */
function buildCalendar(nowMs) {
  const now = new Date(nowMs + 8 * 3600000);
  const baseY = now.getUTCFullYear();
  const baseM = now.getUTCMonth() + 1;
  const months = [];
  for (let i = 0; i < 12; i++) {
    const m0 = baseM + i;
    const y = baseY + Math.floor((m0 - 1) / 12);
    const m = ((m0 - 1) % 12) + 1;
    months.push({
      key: y + '-' + pad2(m),
      year: y,
      month: m,
      label: y + ' 年 ' + m + ' 月',
      festivals: FESTIVALS.filter(function (f) { return Number(f.md.slice(0, 2)) === m; })
        .map(function (f) { return { date: y + '-' + f.md, md: f.md, name: f.name, level: f.level, tone: f.tone, mats: f.mats, lunar: false }; })
    });
  }
  return { months: months, lunar: LUNAR_FESTIVALS, generatedAt: toBeijingIso(nowMs) };
}

/** 窗口与下次自动上架 / 下架时刻 */
function buildSchedule(cfg, nowMs) {
  const w = windowState(cfg, nowMs);
  const active = !!(cfg.master && w.active);
  let nextStartAt = '';
  let nextEndAt = '';
  if (!cfg.master) {
    nextStartAt = '';
  } else if (w.reason === 'not_started') {
    nextStartAt = w.startMs ? toBeijingIso(w.startMs) : '';
  }
  if (w.endMs && nowMs <= w.endMs) nextEndAt = toBeijingIso(w.endMs);
  return {
    festival: cfg.festival,
    label: cfg.label,
    master: !!cfg.master,
    startDate: cfg.startDate,
    endDate: cfg.endDate,
    startAt: cfg.startAt || '',
    endAt: cfg.endAt || '',
    annually: !!cfg.annually,
    active: active,
    reason: cfg.master ? w.reason : 'master_off',
    windowStart: w.startMs ? toBeijingIso(w.startMs) : '',
    windowEnd: w.endMs ? toBeijingIso(w.endMs) : '',
    nextStartAt: nextStartAt,
    nextEndAt: nextEndAt,
    serverNow: toBeijingIso(nowMs)
  };
}

async function buildAll(env) {
  const kv = kvOf(env);
  const nowMs = Date.now();
  const raw = await readJson(kv, FESTIVAL_KEY);
  const cfg = normalizeConfig(raw);
  const publish = await buildPublish(kv);
  let log = null;
  try {
    const lg = await kv.get(LOG_KEY, 'json');
    log = Array.isArray(lg) ? lg : (lg && Array.isArray(lg.items) ? lg.items : []);
  } catch (e) { log = []; }
  return {
    ok: true,
    serverNow: nowIso(),
    serverNowLocal: toBeijingIso(nowMs),
    kvAvailable: !!kv,
    stored: !!raw,
    config: cfg,
    schedule: buildSchedule(cfg, nowMs),
    calendar: buildCalendar(nowMs),
    publish: publish,
    log: log || []
  };
}

async function reply(data, status, request) {
  return json(data, status || 200, request, {
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'CDN-Cache-Control': 'no-store',
    Pragma: 'no-cache'
  });
}

export async function onRequestOptions(context) {
  return preflight(context.request) || new Response(null, { status: 204 });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const pf = preflight(request);
  if (pf) return pf;
  if (!(await isAdmin(request, env))) return fail('未授权：请先登录后台', 401, request);
  const kv = kvOf(env);
  if (!kv) return fail('服务端未绑定 NEWS_KV，无法读取节日与上架状态', 503, request);
  const data = await buildAll(env);
  return reply(data, 200, request);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const pf = preflight(request);
  if (pf) return pf;
  if (!(await isAdmin(request, env))) return fail('未授权：请先登录后台', 401, request);
  const kv = kvOf(env);
  if (!kv) return fail('服务端未绑定 NEWS_KV，无法写入', 503, request);

  const body = await readBody(request);
  const action = str(body && body.action, 24) || '';

  /* ---- 自检：代入任意时刻验证上下架判定 ---- */
  if (action === 'preview') {
    const cfg = normalizeConfig(await readJson(kv, FESTIVAL_KEY));
    const at = str(body && body.at, 40);
    const ms = at ? Date.parse(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(at) ? at + ':00+08:00' : at) : Date.now();
    if (!Number.isFinite(ms)) return fail('时刻格式有误，应为 YYYY-MM-DDTHH:mm', 400, request);
    const w = windowState(cfg, ms);
    return reply({
      ok: true,
      action: 'preview',
      at: isoMs(ms),
      active: !!(cfg.master && w.active),
      reason: cfg.master ? w.reason : 'master_off',
      windowStart: w.startMs ? isoMs(w.startMs) : '',
      windowEnd: w.endMs ? isoMs(w.endMs) : ''
    }, 200, request);
  }

  /* ---- 元旦烟花秀：实时上架/撤下、起止时刻、播放时长、自动询问、音量提醒文案 ---- */
  if (action === 'fireworks') {
    const cfg = normalizeConfig(await readJson(kv, FESTIVAL_KEY));
    const src = (body && body.fireworks && typeof body.fireworks === 'object') ? body.fireworks : body;
    const next = Object.assign({}, cfg.fireworksShow);
    if (src.on !== undefined) next.on = !!src.on;
    if (src.ask !== undefined) next.ask = !!src.ask;
    if (src.allowGolden !== undefined) next.allowGolden = !!src.allowGolden;
    const stAt = str(src.startAt, 16);
    const enAt = str(src.endAt, 16);
    if (stAt) {
      const n = normAt(stAt);
      if (!n) return fail('烟花秀开始时刻格式有误，应为 YYYY-MM-DDTHH:mm', 400, request);
      next.startAt = n;
      next.startDate = n.slice(0, 10);
    }
    if (enAt) {
      const n = normAt(enAt);
      if (!n) return fail('烟花秀结束时刻格式有误，应为 YYYY-MM-DDTHH:mm', 400, request);
      next.endAt = n;
      next.endDate = n.slice(0, 10);
    }
    if (src.durationMs !== undefined) {
      const d = Number(src.durationMs);
      if (!Number.isFinite(d) || d < 8000 || d > 180000) return fail('播放时长请填 8000-180000 毫秒', 400, request);
      next.durationMs = Math.round(d);
    }
    if (src.title !== undefined) next.title = str(src.title, 40) || next.title;
    if (src.askText !== undefined) next.askText = str(src.askText, 160);
    if (src.volumeTip !== undefined) next.volumeTip = str(src.volumeTip, 120) || next.volumeTip;
    if (next.startAt && next.endAt && next.endAt < next.startAt) return fail('烟花秀结束时刻不能早于开始时刻', 400, request);
    cfg.fireworksShow = next;
    cfg.updatedAt = nowIso();
    await writeJson(kv, FESTIVAL_KEY, cfg);
    const all = await buildAll(env);
    all.action = 'fireworks';
    all.fireworks = next;
    return reply(all, 200, request);
  }

  /* ---- 定时窗口：自定义起止 / 延长上架 ---- */
  if (action === 'schedule') {
    const cfg = normalizeConfig(await readJson(kv, FESTIVAL_KEY));
    const startAt = str(body && body.startAt, 40);
    const endAt = str(body && body.endAt, 40);
    const extendDays = Number(body && body.extendDays);

    if (startAt) {
      const norm = normAt(startAt);
      if (!norm) return fail('开始时刻格式有误，应为 YYYY-MM-DDTHH:mm', 400, request);
      cfg.startAt = norm;
      cfg.startDate = norm.slice(0, 10);
    }
    if (endAt) {
      const norm = normAt(endAt);
      if (!norm) return fail('结束时刻格式有误，应为 YYYY-MM-DDTHH:mm', 400, request);
      cfg.endAt = norm;
      cfg.endDate = norm.slice(0, 10);
    }
    if (Number.isFinite(extendDays) && extendDays !== 0) {
      const baseMs = atMs(cfg.endAt, true) || Date.now();
      const nextMs = baseMs + Math.round(extendDays) * 86400000;
      if (nextMs <= Date.now() && extendDays < 0) return fail('延长后的结束时刻已早于当前时间', 400, request);
      cfg.endAt = toBeijingIso(nextMs);
      cfg.endDate = cfg.endAt.slice(0, 10);
    }
    const sMs = atMs(cfg.startAt, false);
    const eMs = atMs(cfg.endAt, true);
    if (sMs !== null && eMs !== null && eMs < sMs) return fail('结束时刻不能早于开始时刻', 400, request);
    if (body && typeof body.label === 'string' && body.label.trim()) cfg.label = str(body.label, 32);
    if (body && typeof body.festival === 'string' && body.festival.trim()) cfg.festival = str(body.festival, 24);

    cfg.updatedAt = nowIso();
    await writeJson(kv, FESTIVAL_KEY, cfg);
    const nowMs = Date.now();
    return reply({
      ok: true,
      action: 'schedule',
      schedule: buildSchedule(cfg, nowMs),
      config: cfg
    }, 200, request);
  }

  /* ---- 统一上架 ---- */
  if (action === 'publishAll') {
    const want = Array.isArray(body && body.modules) ? body.modules.map(function (x) { return String(x); }) : [];
    const targets = MODULES.filter(function (m) { return !want.length || want.indexOf(m.id) >= 0; });
    const results = [];
    for (let i = 0; i < targets.length; i++) {
      try {
        results.push(await publishModule(kv, targets[i]));
      } catch (e) {
        results.push({ id: targets[i].id, name: targets[i].name, changed: 0, total: 0, error: String((e && e.message) || e) });
      }
    }
    const changedTotal = results.reduce(function (a, r) { return a + (r.changed || 0); }, 0);
    const entry = {
      at: nowIso(),
      atLocal: toBeijingIso(Date.now()),
      changed: changedTotal,
      modules: results.map(function (r) { return { id: r.id, name: r.name, changed: r.changed || 0, total: r.total || 0, skipped: r.skipped || '', error: r.error || '' }; })
    };
    let log = [];
    try {
      const lg = await kv.get(LOG_KEY, 'json');
      log = Array.isArray(lg) ? lg : (lg && Array.isArray(lg.items) ? lg.items : []);
    } catch (e) { log = []; }
    log.unshift(entry);
    const trimmed = log.slice(0, LOG_MAX);
    await writeJson(kv, LOG_KEY, trimmed);

    const data = await buildAll(env);
    return reply({
      ok: true,
      action: 'publishAll',
      changed: changedTotal,
      modules: results,
      entry: entry,
      publish: data.publish,
      log: trimmed
    }, 200, request);
  }

  return fail('未知操作：' + (action || '(空)'), 400, request);
}

/** 北京时间 ISO（秒级，用于边界校验回显，避免同分钟内看不出差别） */
function isoMs(ms) {
  const d = new Date(ms + 8 * 3600000);
  return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate())
    + 'T' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes()) + ':' + pad2(d.getUTCSeconds());
}

/** 北京时间规范化（接受 YYYY-MM-DDTHH:mm 或完整 ISO） */
function normAt(v) {
  const s = String(v || '').trim();
  if (!s) return '';
  let t = s;
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s)) t = s + ':00+08:00';
  else if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(s)) t = s + '+08:00';
  const ms = Date.parse(t);
  if (!Number.isFinite(ms)) return '';
  return toBeijingIso(ms);
}
