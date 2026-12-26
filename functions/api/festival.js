/**
 * /api/festival —— 节日主题总控接口（圣诞主题一次性上线）
 *
 * 数据：KV 绑定 NEWS_KV，键 site:festival:v1；后台 /admin-festival 面板读写同一份数据。
 * 设计原则：一个总开关 master 牵动全部节日逻辑（开场涂装 / 弹窗轮回 / 音乐 / 头像道具 / 首屏换一批 / 节日横幅）。
 *
 * GET  /api/festival              公开只读：返回生效配置 + active 判定（主站渲染用，绝不返回管理端字段）
 * GET  /api/festival?all=1        需管理员：连原始配置与存储状态一起返回
 * POST /api/festival              需管理员：
 *   { action:'save', config:{...} }      整表保存（后台面板提交）
 *   { action:'master', on:true|false }   一键上线 / 下线
 *   { action:'reset' }                   恢复默认（删除 KV，回退内置默认）
 *
 * 安全：管理端读写一律校验后台登录态（isAdmin）；前端只读接口不含任何密钥。
 */

import { isAdmin, json, fail, preflight, readBody, str, nowIso } from './_lib/admutils.js';
import { AIRCRAFT_LIST } from './_lib/data/aircraft-index.js';

const KV_KEY = 'site:festival:v1';

/** 内置默认：圣诞节 2026-12-25 ~ 12-27，默认上线即生效，后台可随时一键关闭 */
export const DEFAULT_CONFIG = {
  master: true,   // 2026 圣诞活动：上线即生效，后台可随时一键关闭
  festival: 'christmas',
  label: '圣诞主题',
  startDate: '2026-12-25',
  endDate: '2026-12-27',
  annually: true,
  intro: {
    on: true,
    plane: true,
    santaHat: true,
    snow: true,
    lights: true,
    durationMs: 4200,
    caption: '圣诞快乐 · 飞行季',
    livery: 'red'
  },
  popup: {
    on: true,
    title: '圣诞快乐',
    sub: '愿你的每一次起飞，都落在温暖的地方',
    tree: true,
    rotate: true,
    badge: 'MERRY CHRISTMAS',
    rotation: [
      { id: 'xmas-r1', title: '圣诞快乐', sub: '愿你的每一次起飞，都落在温暖的地方', badge: 'MERRY CHRISTMAS', ctaText: '去看看收藏馆', ctaHref: '', enabled: true },
      { id: 'xmas-r2', title: '圣诞花环已就位', sub: '登录账号即可领取限定头像道具，装饰你的头像', badge: 'LIMITED PROP', ctaText: '领取头像道具', ctaHref: '', enabled: true },
      { id: 'xmas-r3', title: '换一批飞机看看', sub: '首屏机型已开圣诞轮换，点「换一批」随机换一组', badge: 'SHUFFLE', ctaText: '马上换一批', ctaHref: '', enabled: true }
    ]
  },
  music: {
    on: true,
    source: 'synth',
    url: '',
    volume: 0.32,
    autoplay: true,
    remember: true,
    title: '平安夜飞行曲'
  },
  prop: {
    on: true,
    key: 'xmas-wreath-2026',
    name: '圣诞花环',
    style: 'wreath',
    autoEquip: true,
    days: 3
  },
  hero: {
    on: true,
    shuffle: true,
    shuffleLabel: '换一批',
    maxPool: 10,
    ids: [1, 2, 3, 5, 6, 7, 8, 26, 9, 10],
    /* 后台可为单个机型单独指定首屏封面图：{ 机型id: 'https://...' }，留空则用机型原图 */
    covers: {}
  },
  banner: {
    on: true,
    items: [
      {
        id: 'xmas-b1',
        title: '圣诞限定 · 首屏机型轮换中',
        sub: '收藏馆节日模式已开启，登录可领圣诞花环头像道具',
        href: '',
        image: '',
        enabled: true
      }
    ]
  }
};

function cloneDefault() {
  return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
}

function obj(v) {
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}
function bool(v, dflt) {
  if (v === undefined || v === null || v === '') return !!dflt;
  return v === true || v === 'true' || v === 1 || v === '1';
}
function num(v, dflt, min, max) {
  const n = Number(v);
  if (!Number.isFinite(n)) return dflt;
  return Math.min(max, Math.max(min, n));
}
function dateStr(v, dflt) {
  const s = String(v || '').trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  if (/^\d{2}-\d{2}$/.test(s)) return s;
  return dflt;
}

/** 归一化配置：只接受白名单字段，任何非法输入回退默认，避免前端被脏配置带崩 */
export function normalizeConfig(raw) {
  const d = cloneDefault();
  const r = obj(raw);
  const out = {
    master: bool(r.master, d.master),
    festival: str(r.festival, 24) || d.festival,
    label: str(r.label, 32) || d.label,
    startDate: dateStr(r.startDate, d.startDate),
    endDate: dateStr(r.endDate, d.endDate),
    annually: bool(r.annually, d.annually),
    updatedAt: str(r.updatedAt, 40) || ''
  };

  const ri = obj(r.intro);
  out.intro = {
    on: bool(ri.on, d.intro.on),
    plane: bool(ri.plane, d.intro.plane),
    santaHat: bool(ri.santaHat, d.intro.santaHat),
    snow: bool(ri.snow, d.intro.snow),
    lights: bool(ri.lights, d.intro.lights),
    durationMs: num(ri.durationMs, d.intro.durationMs, 1500, 15000),
    caption: str(ri.caption, 60),
    livery: ['red', 'green', 'gold'].indexOf(str(ri.livery, 10)) >= 0 ? str(ri.livery, 10) : d.intro.livery
  };

  const rp = obj(r.popup);
  const rot = Array.isArray(rp.rotation) ? rp.rotation : d.popup.rotation;
  out.popup = {
    on: bool(rp.on, d.popup.on),
    title: str(rp.title, 40) || d.popup.title,
    sub: str(rp.sub, 120),
    badge: str(rp.badge, 40),
    tree: bool(rp.tree, d.popup.tree),
    rotate: bool(rp.rotate, d.popup.rotate),
    rotation: rot.slice(0, 10).map(function (it, i) {
      const x = obj(it);
      return {
        id: str(x.id, 40) || 'xmas-r' + (i + 1),
        title: str(x.title, 40) || d.popup.title,
        sub: str(x.sub, 120),
        badge: str(x.badge, 40),
        ctaText: str(x.ctaText, 24),
        ctaHref: str(x.ctaHref, 300),
        enabled: bool(x.enabled, true)
      };
    })
  };
  if (!out.popup.rotation.length) out.popup.rotation = cloneDefault().popup.rotation;

  const rm = obj(r.music);
  out.music = {
    on: bool(rm.on, d.music.on),
    source: str(rm.source, 12) === 'url' ? 'url' : 'synth',
    url: str(rm.url, 500),
    volume: num(rm.volume, d.music.volume, 0, 1),
    autoplay: bool(rm.autoplay, d.music.autoplay),
    remember: bool(rm.remember, d.music.remember),
    title: str(rm.title, 40) || d.music.title
  };

  const rr = obj(r.prop);
  out.prop = {
    on: bool(rr.on, d.prop.on),
    key: str(rr.key, 48) || d.prop.key,
    name: str(rr.name, 24) || d.prop.name,
    style: ['wreath', 'santa', 'star'].indexOf(str(rr.style, 12)) >= 0 ? str(rr.style, 12) : d.prop.style,
    autoEquip: bool(rr.autoEquip, d.prop.autoEquip),
    days: num(rr.days, d.prop.days, 1, 31)
  };

  const rh = obj(r.hero);
  const ids = Array.isArray(rh.ids) ? rh.ids : d.hero.ids;
  const cleanIds = [];
  ids.forEach(function (v) {
    const n = Number(v);
    if (Number.isFinite(n) && n > 0 && cleanIds.indexOf(n) < 0 && cleanIds.length < d.hero.maxPool) cleanIds.push(n);
  });
  /* 首屏封面自定义：只接受 http(s) 绝对地址，键必须是机型 id */
  const rawCovers = (rh && typeof rh.covers === 'object' && rh.covers) ? rh.covers : {};
  const covers = {};
  Object.keys(rawCovers).forEach(function (k) {
    const id = Number(k);
    const u = str(rawCovers[k], 400);
    if (Number.isFinite(id) && id > 0 && u && /^https?:\/\//i.test(u)) covers[id] = u;
  });
  out.hero = {
    on: bool(rh.on, d.hero.on),
    shuffle: bool(rh.shuffle, d.hero.shuffle),
    shuffleLabel: str(rh.shuffleLabel, 12) || d.hero.shuffleLabel,
    maxPool: d.hero.maxPool,
    ids: cleanIds.length ? cleanIds : d.hero.ids.slice(),
    covers: covers
  };

  const rb = obj(r.banner);
  const bitems = Array.isArray(rb.items) ? rb.items : d.banner.items;
  out.banner = {
    on: bool(rb.on, d.banner.on),
    items: bitems.slice(0, 6).map(function (it, i) {
      const x = obj(it);
      return {
        id: str(x.id, 40) || 'xmas-b' + (i + 1),
        title: str(x.title, 60),
        sub: str(x.sub, 120),
        href: str(x.href, 300),
        image: str(x.image, 2000),
        enabled: bool(x.enabled, true)
      };
    })
  };
  return out;
}

function pad(n) { return String(n).padStart(2, '0'); }

/** 计算某个「MM-DD 或 YYYY-MM-DD」在本年度的毫秒边界 */
function boundMs(s, year, isEnd) {
  const str0 = String(s || '');
  let y = year, m = 0, d = 0;
  if (/^\d{4}-\d{2}-\d{2}$/.test(str0)) {
    y = Number(str0.slice(0, 4)); m = Number(str0.slice(5, 7)); d = Number(str0.slice(8, 10));
  } else if (/^\d{2}-\d{2}$/.test(str0)) {
    m = Number(str0.slice(0, 2)); d = Number(str0.slice(3, 5));
  } else {
    return null;
  }
  const base = Date.UTC(y, m - 1, d, 0, 0, 0);
  return isEnd ? base + 86399999 : base;
}

/**
 * 有效期判定：返回 { active, reason, startMs, endMs }
 * annually=true 时忽略配置里的年份，按当前年份的 MM-DD 计算（适合每年圣诞节复用）。
 */
export function windowState(cfg, nowMs) {
  const now = typeof nowMs === 'number' ? nowMs : Date.now();
  const year = new Date(now).getUTCFullYear();
  let startMs = boundMs(cfg.startDate, year, false);
  let endMs = boundMs(cfg.endDate, year, true);
  if (startMs === null || endMs === null) return { active: false, reason: 'bad_window', startMs: 0, endMs: 0 };
  if (cfg.annually) {
    startMs = boundMs(cfg.startDate.slice(-5), year, false);
    endMs = boundMs(cfg.endDate.slice(-5), year, true);
    if (startMs !== null && endMs !== null && endMs < startMs) endMs = boundMs(cfg.endDate.slice(-5), year + 1, true);
  }
  if (now < startMs) return { active: false, reason: 'not_started', startMs: startMs, endMs: endMs };
  if (now > endMs) return { active: false, reason: 'expired', startMs: startMs, endMs: endMs };
  return { active: true, reason: 'in_window', startMs: startMs, endMs: endMs };
}

function isoOf(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
}

function noStore(request) {
  return {
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'CDN-Cache-Control': 'no-store',
    Pragma: 'no-cache'
  };
}

function out(data, status, request) {
  const res = json(data, status || 200, request, noStore(request));
  return res;
}

async function kvGet(env) {
  if (!env || !env.NEWS_KV) return { available: false, config: cloneDefault(), stored: false };
  try {
    const raw = await env.NEWS_KV.get(KV_KEY);
    if (!raw) return { available: true, config: cloneDefault(), stored: false };
    let parsed = null;
    try { parsed = JSON.parse(raw); } catch (e) { parsed = null; }
    if (!parsed || typeof parsed !== 'object') return { available: true, config: cloneDefault(), stored: false };
    return { available: true, config: normalizeConfig(parsed), stored: true };
  } catch (e) {
    return { available: false, config: cloneDefault(), stored: false };
  }
}

export async function onRequestOptions(context) {
  return preflight(context.request) || new Response(null, { status: 204 });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const pf = preflight(request);
  if (pf) return pf;
  const url = new URL(request.url);
  const wantAll = url.searchParams.get('all') === '1';
  const action = url.searchParams.get('action') || '';
  if (action === 'pool') {
    if (!(await isAdmin(request, env))) return fail('未授权：请先登录后台', 401, request);
    const list = (AIRCRAFT_LIST || []).map(function (a) {
      return { id: a.id, code: a.code, nameZh: a.nameZh || a.nameEn || a.code, country: a.country || '', category: a.category || '' };
    });
    return out({ ok: true, action: 'pool', count: list.length, items: list }, 200, request);
  }
  const store = await kvGet(env);
  const cfg = store.config;
  const win = windowState(cfg);
  if (wantAll) {
    if (!(await isAdmin(request, env))) return fail('未授权：请先登录后台', 401, request);
    return out({
      ok: true,
      kind: 'festival',
      config: cfg,
      active: win.active,
      reason: win.reason,
      windowStart: isoOf(win.startMs),
      windowEnd: isoOf(win.endMs),
      stored: store.stored,
      kvAvailable: store.available,
      serverNow: nowIso()
    }, 200, request);
  }
  // 公开只读：master 关闭或不在有效期内 → 前端拿到 active:false，什么也不做
  return out({
    ok: true,
    kind: 'festival',
    active: !!(cfg.master && win.active),
    master: !!cfg.master,
    reason: cfg.master ? win.reason : 'master_off',
    festival: cfg.festival,
    label: cfg.label,
    startDate: isoOf(win.startMs) || cfg.startDate,
    endDate: isoOf(win.endMs) || cfg.endDate,
    intro: cfg.intro,
    popup: cfg.popup,
    music: cfg.music,
    prop: cfg.prop,
    hero: cfg.hero,
    banner: cfg.banner,
    serverNow: nowIso()
  }, 200, request);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const pf = preflight(request);
  if (pf) return pf;
  if (!(await isAdmin(request, env))) return fail('未授权：请先登录后台', 401, request);
  if (!env || !env.NEWS_KV) return fail('服务端未绑定 NEWS_KV，无法保存节日配置', 503, request);
  const body = await readBody(request);
  const action = str(body && body.action, 24) || 'save';

  if (action === 'reset') {
    await env.NEWS_KV.delete(KV_KEY);
    const cfg = cloneDefault();
    const win = windowState(cfg);
    return out({ ok: true, kind: 'festival', config: cfg, active: !!(cfg.master && win.active), reason: win.reason, stored: false }, 200, request);
  }

  const store = await kvGet(env);
  let cfg = store.config;

  if (action === 'master') {
    cfg.master = bool(body.on, !cfg.master);
  } else if (action === 'save') {
    const incoming = body && body.config && typeof body.config === 'object' ? body.config : body;
    cfg = normalizeConfig(incoming);
    // 保存时保留 master，除非显式传入
    if (incoming && incoming.master === undefined) cfg.master = store.config.master;
  } else {
    return fail('未知操作：' + action, 400, request);
  }

  cfg.updatedAt = nowIso();
  await env.NEWS_KV.put(KV_KEY, JSON.stringify(cfg));
  const win = windowState(cfg);
  return out({
    ok: true,
    kind: 'festival',
    config: cfg,
    active: !!(cfg.master && win.active),
    reason: cfg.master ? win.reason : 'master_off',
    windowStart: isoOf(win.startMs),
    windowEnd: isoOf(win.endMs),
    stored: true
  }, 200, request);
}
