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

/* v2：2027 元旦主题。v1 存的是圣诞配置，升级键名后旧数据自动失效并回退内置默认 */
const KV_KEY = 'site:festival:v2';

/** 内置默认：圣诞节 2026-12-25 ~ 12-27，默认上线即生效，后台可随时一键关闭 */
export const DEFAULT_CONFIG = {
  master: true,   // 2027 元旦活动：上线即生效，后台可随时一键关闭
  festival: 'newyear',
  label: '元旦主题',
  startDate: '2026-12-31',
  endDate: '2027-01-03',
  /* 精确到分钟的起止时刻（北京时间 YYYY-MM-DDTHH:mm）：填写后优先于日期，用于到点自动上架 / 超时自动下架 */
  startAt: '2026-12-31T00:00',
  endAt: '2027-01-03T23:59',
  annually: false,
  /* 统一上架版本号：低于当前值时才执行一次全量上架，写回后不再重复 */
  publishRev: 2,
  intro: {
    on: true,
    plane: true,
    santaHat: false,   // 元旦不用圣诞帽
    snow: false,       // 元旦不用雪花
    lights: true,      // 机身亮片（元旦渲染为金色年份光点）
    durationMs: 4200,
    caption: '元旦快乐 · 新年首飞',
    livery: 'gold'
  },
  popup: {
    on: true,
    title: '元旦快乐',
    sub: '新的一年，愿每一次起飞都飞向更好的地方',
    tree: false,
    fireworks: true,
    badge: 'HAPPY NEW YEAR 2027',
    yearBadge: 'HAPPY NEW YEAR 2027',
    rotate: false,
    rotation: [
      { id: 'ny-r1', title: '元旦快乐', sub: '新的一年，愿每一次起飞都飞向更好的地方', badge: 'HAPPY NEW YEAR 2027', ctaText: '去看看收藏馆', ctaHref: '', enabled: true },
      { id: 'ny-r2', title: '元旦烟花头像框已就位', sub: '登录账号即可领取限定头像框，装饰你的头像', badge: 'LIMITED PROP', ctaText: '领取头像框', ctaHref: 'prop', enabled: true },
      { id: 'ny-r3', title: '换一批飞机看看', sub: '首屏机型已开元旦轮换，点「换一批」随机换一组', badge: 'SHUFFLE', ctaText: '马上换一批', ctaHref: '', enabled: true }
    ]
  },
  music: {
    /* 内置 synth 曲调是圣诞旋律，元旦默认不自动播放；后台要开请改 source:'url' 并填新年代曲音频地址 */
    on: false,
    source: 'synth',
    url: '',
    volume: 0.32,
    autoplay: false,
    remember: true,
    title: '新年首飞序曲'
  },
  prop: {
    on: true,
    key: 'newyear-fireworks-2027',
    name: '元旦烟花',
    style: 'fireworks',
    autoEquip: true,
    days: 7,
    /* 头像框收藏栏：我的页展示的框全在这里，enabled=false 即下架，startDate/endDate 控制可领窗口（留空=常驻） */
    frames: [
      {
        key: 'xmas-wreath-2026',
        name: '圣诞花环',
        style: 'wreath',
        festival: '圣诞节',
        startDate: '2026-12-24',
        endDate: '2026-12-28',
        desc: '圣诞节限定 · 节日期间登录自动送达',
        enabled: true
      },
      {
        key: 'newyear-fireworks-2027',
        name: '元旦烟花',
        style: 'fireworks',
        festival: '元旦',
        startDate: '2026-12-31',
        endDate: '2027-01-03',
        desc: '元旦限定 · 节日期间登录自动送达',
        enabled: true
      }
    ]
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
  /* 元旦烟花秀（站内彩蛋）：默认元旦当天自动询问，其余时间一律不出现 */
  fireworksShow: {
    on: true,
    ask: true,                    // 进站自动询问「要不要看」
    startDate: '2027-01-01',
    endDate: '2027-01-01',
    startAt: '2027-01-01T00:00',
    endAt: '2027-01-01T23:59',
    durationMs: 45000,            // 播放时长（毫秒），到时进入收尾动画
    title: '元旦烟花秀',
    askText: '站内给你放一场新年烟花，全程约 45 秒。',
    volumeTip: '音量可能比较大，建议先把设备音量调小一点',
    cta: '是，放给我看',
    later: '下次再说',
    finishTitle: '新年快乐 2027',
    finishText: '愿每一次起飞，都飞向更好的地方',
    allowGolden: true             // 允许「依次按 2 0 2 7」触发金色传说彩蛋
  },
  banner: {
    on: true,
    items: [
      {
        id: 'ny-b1',
        title: '元旦快乐 · 2027',
        sub: '收藏馆元旦模式已开启，登录可领元旦烟花头像框',
        href: '',
        image: '',
        tone: 'newyear',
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
const FRAME_STYLES = ['wreath', 'santa', 'star', 'fireworks', 'newyear'];

function frameStyle(v, dflt) {
  const x = str(v, 12);
  if (FRAME_STYLES.indexOf(x) >= 0) return x;
  if (dflt === '') return '';
  return dflt || 'star';
}

/** 头像框收藏栏归一化：key 去重、白名单字段、最多 12 个 */
function normFrames(raw, dflt) {
  const arr = Array.isArray(raw) ? raw : dflt;
  const out = [];
  arr.slice(0, 12).forEach(function (it) {
    const x = obj(it);
    const key = str(x.key, 48);
    if (!key) return;
    if (out.some(function (f) { return f.key === key; })) return;
    out.push({
      key: key,
      name: str(x.name, 24) || key,
      style: frameStyle(x.style, 'star'),
      festival: str(x.festival, 24),
      startDate: dateStr(x.startDate, '') || '',
      endDate: dateStr(x.endDate, '') || '',
      desc: str(x.desc, 80),
      enabled: bool(x.enabled, true)
    });
  });
  if (!out.length) {
    return (dflt || []).map(function (f) { return JSON.parse(JSON.stringify(f)); });
  }
  return out;
}

/* 北京时间「YYYY-MM-DDTHH:mm」规范化：也接受带秒 / 带时区的完整 ISO */
function atStr(v) {
  const s0 = String(v || '').trim();
  if (!s0) return '';
  let t = s0;
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s0)) t = s0 + ':00+08:00';
  else if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(s0)) t = s0 + '+08:00';
  const ms = Date.parse(t);
  if (!Number.isFinite(ms)) return '';
  return toBeijingIso(ms);
}

function pad2(n) { return String(n).padStart(2, '0'); }

/** 绝对毫秒 → 北京时间 'YYYY-MM-DDTHH:mm' */
export function toBeijingIso(ms) {
  const d = new Date(ms + 8 * 3600000);
  return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()) +
    'T' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
}

/** 北京时间 'YYYY-MM-DDTHH:mm' → 绝对毫秒；非法返回 null。isEnd 时取该分钟最后一刻 */
export function atMs(v, isEnd) {
  const s0 = String(v || '');
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s0)) return null;
  let ms = Date.parse(s0 + ':00+08:00');
  if (!Number.isFinite(ms)) return null;
  if (isEnd) ms = ms + 59999;
  return ms;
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
    /* 未传时回落到内置默认（元旦窗口），避免空配置读出空时刻 */
    startAt: atStr(r.startAt) || atStr(d.startAt) || '',
    endAt: atStr(r.endAt) || atStr(d.endAt) || '',
    annually: bool(r.annually, d.annually),
    publishRev: num(r.publishRev, 0, 0, 999),
    updatedAt: str(r.updatedAt, 40) || ''
  };

  /* 精确时刻优先：填了 startAt / endAt，就以它的日期作为展示日期，避免日期字段与真实窗口打架 */
  if (out.startAt) out.startDate = out.startAt.slice(0, 10);
  if (out.endAt) out.endDate = out.endAt.slice(0, 10);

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
    yearBadge: str(rp.yearBadge, 40),
    tree: bool(rp.tree, d.popup.tree),
    fireworks: bool(rp.fireworks, d.popup.fireworks),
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
  const propFrames = normFrames(rr.frames, d.prop.frames);
  const propKey = str(rr.key, 48) || d.prop.key;
  /* style 兜底：后台面板若仍提交圣诞取值，用收藏栏里同 key 的框样式纠正，避免元旦框被存回 star */
  let propStyle = frameStyle(rr.style, '');
  /* 收藏栏同 key 的框样式是权威来源：旧面板只认 wreath/santa/star，提交上来会把元旦框存回 star */
  const hitFrame = propFrames.filter(function (f) { return f.key === propKey; })[0];
  if (hitFrame) propStyle = hitFrame.style;
  else if (!propStyle) propStyle = d.prop.style;
  out.prop = {
    on: bool(rr.on, d.prop.on),
    key: propKey,
    name: str(rr.name, 24) || d.prop.name,
    style: propStyle,
    autoEquip: bool(rr.autoEquip, d.prop.autoEquip),
    days: num(rr.days, d.prop.days, 1, 60),
    frames: propFrames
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

  const rf = obj(r.fireworksShow);
  out.fireworksShow = {
    on: bool(rf.on, d.fireworksShow.on),
    ask: bool(rf.ask, d.fireworksShow.ask),
    startDate: dateStr(rf.startDate, d.fireworksShow.startDate),
    endDate: dateStr(rf.endDate, d.fireworksShow.endDate),
    startAt: atStr(rf.startAt) || d.fireworksShow.startAt,
    endAt: atStr(rf.endAt) || d.fireworksShow.endAt,
    durationMs: num(rf.durationMs, d.fireworksShow.durationMs, 8000, 180000),
    title: str(rf.title, 40) || d.fireworksShow.title,
    askText: str(rf.askText, 160) || d.fireworksShow.askText,
    volumeTip: str(rf.volumeTip, 120) || d.fireworksShow.volumeTip,
    cta: str(rf.cta, 20) || d.fireworksShow.cta,
    later: str(rf.later, 20) || d.fireworksShow.later,
    finishTitle: str(rf.finishTitle, 40) || d.fireworksShow.finishTitle,
    finishText: str(rf.finishText, 80) || d.fireworksShow.finishText,
    allowGolden: bool(rf.allowGolden, d.fireworksShow.allowGolden)
  };

  if (out.fireworksShow.startAt) out.fireworksShow.startDate = out.fireworksShow.startAt.slice(0, 10);
  if (out.fireworksShow.endAt) out.fireworksShow.endDate = out.fireworksShow.endAt.slice(0, 10);

  const rb = obj(r.banner);
  const bitems = Array.isArray(rb.items) ? rb.items : d.banner.items;
  out.banner = {
    on: bool(rb.on, d.banner.on),
    items: bitems.slice(0, 6).map(function (it, i) {
      const x = obj(it);
      return {
        id: str(x.id, 40) || 'bn-' + (i + 1),
        title: str(x.title, 60),
        sub: str(x.sub, 120),
        href: str(x.href, 300),
        image: str(x.image, 2000),
        tone: str(x.tone, 16) === 'newyear' || str(x.tone, 16) === 'christmas' ? str(x.tone, 16) : '',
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
  /* 按北京时间当天零点换算（UTC+8 偏移），避免纯日期窗口错开 8 小时 */
  const base = Date.UTC(y, m - 1, d, 0, 0, 0) - 8 * 3600000;
  return isEnd ? base + 86399999 : base;
}

/**
 * 有效期判定：返回 { active, reason, startMs, endMs }
 * annually=true 时忽略配置里的年份，按当前年份的 MM-DD 计算（适合每年圣诞节复用）。
 */
export function windowState(cfg, nowMs) {
  const now = typeof nowMs === 'number' ? nowMs : Date.now();
  const year = new Date(now).getUTCFullYear();
  /* annually=true 时只取月-日（忽略年份）；否则按配置里的绝对日期 */
  const ann = cfg.annually === true;
  const sd = ann ? String(cfg.startDate || '').slice(-5) : cfg.startDate;
  const ed = ann ? String(cfg.endDate || '').slice(-5) : cfg.endDate;
  let startMs = boundMs(sd, year, false);
  let endMs = boundMs(ed, year, true);
  if (startMs === null || endMs === null) return { active: false, reason: 'bad_window', startMs: 0, endMs: 0 };

  /* 跨年窗口（如 12-31 ~ 01-03）：选出包含当前时刻的那一段，避免 1 月初被判成未开始 */
  if (endMs < startMs) {
    const sA = boundMs(sd, year, false), eA = boundMs(ed, year + 1, true);
    const sB = boundMs(sd, year - 1, false), eB = boundMs(ed, year, true);
    if (now >= sA && now <= eA) { startMs = sA; endMs = eA; }
    else if (now >= sB && now <= eB) { startMs = sB; endMs = eB; }
    else if (now < sA) { startMs = sA; endMs = eA; }
    else { startMs = sB; endMs = eB; }
  }

  /* 精确到分钟的起止时刻优先（每年复用时不生效，避免年份写死） */
  if (!ann) {
    const sAt = atMs(cfg.startAt, false);
    const eAt = atMs(cfg.endAt, true);
    if (sAt !== null) startMs = sAt;
    if (eAt !== null) endMs = eAt;
    if (endMs < startMs) return { active: false, reason: 'bad_window', startMs: startMs, endMs: endMs };
  }
  if (now < startMs) return { active: false, reason: 'not_started', startMs: startMs, endMs: endMs };
  if (now > endMs) return { active: false, reason: 'expired', startMs: startMs, endMs: endMs };
  return { active: true, reason: 'in_window', startMs: startMs, endMs: endMs };
}

/**
 * 单个头像框的可领窗口判定：startDate / endDate 留空视为常驻；
 * 后台 enabled=false 直接视为不可领，已拥有的仍然保留在收藏里。
 */
export function frameState(frame, nowMs) {
  const f = obj(frame);
  if (f.enabled === false) return { available: false, reason: 'disabled' };
  if (!f.startDate || !f.endDate) return { available: true, reason: 'always' };
  const w = windowState({ startDate: f.startDate, endDate: f.endDate, annually: false }, nowMs);
  return { available: !!w.active, reason: w.reason, startMs: w.startMs, endMs: w.endMs };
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


/* 统一上架：把五个内容模块里 enabled=false 的条目恢复上线（节日总控的开关由自身配置决定）。
   只在配置里的 publishRev 低于 CURRENT 时执行一次，避免每次访问都扫 KV。 */
const PUB_REV = 2;
const PUB_ONCE = [
  { key: 'site:banners:v1', name: '横幅' },
  { key: 'site:notices:v1', name: '公告' },
  { key: 'site:ads:v1', name: '广告' },
  { key: 'site:products:v1', name: '商品' },
  { key: 'ai:entries:v1', name: 'AI 入口', listKey: 'entries' }
];

async function publishOnce(env) {
  const kv = env && env.NEWS_KV;
  if (!kv) return [];
  const done = [];
  for (let i = 0; i < PUB_ONCE.length; i++) {
    const m = PUB_ONCE[i];
    try {
      const raw = await kv.get(m.key);
      if (!raw) { done.push({ name: m.name, count: 0, note: '未保存过，按内置默认展示' }); continue; }
      let parsed = null;
      try { parsed = JSON.parse(raw); } catch (e) { parsed = null; }
      if (!parsed) { done.push({ name: m.name, count: 0, note: '数据格式异常，跳过' }); continue; }
      const lk = m.listKey || 'items';
      const items = Array.isArray(parsed) ? parsed : (Array.isArray(parsed[lk]) ? parsed[lk] : null);
      if (!items || !items.length) { done.push({ name: m.name, count: 0, note: '无条目' }); continue; }
      let n = 0;
      items.forEach(function (it) { if (it && it.enabled === false) { it.enabled = true; n++; } });
      if (!n) { done.push({ name: m.name, count: 0 }); continue; }
      let val;
      if (Array.isArray(parsed)) val = items;
      else { parsed[lk] = items; parsed.updatedAt = m.listKey ? nowIso() : Date.now(); if (parsed.v === undefined && !m.listKey) parsed.v = 2; val = parsed; }
      await kv.put(m.key, JSON.stringify(val));
      done.push({ name: m.name, count: n });
    } catch (e) {
      done.push({ name: m.name, count: 0, error: String((e && e.message) || e) });
    }
  }
  return done;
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
  /* 首次读取执行一次统一上架（写标记后不再重复；KV 为空时只落标记，不改任何条目） */
  if ((cfg.publishRev || 0) < PUB_REV && store.available && env && env.NEWS_KV) {
    try {
      const done = await publishOnce(env);
      cfg.publishRev = PUB_REV;
      await env.NEWS_KV.put(KV_KEY, JSON.stringify(cfg));
      try {
        const prev = await env.NEWS_KV.get('site:publish-log:v1', 'json');
        const log = Array.isArray(prev) ? prev : [];
        log.unshift({
          at: nowIso(),
          atLocal: toBeijingIso(Date.now()),
          changed: done.reduce(function (a, x) { return a + (x.count || 0); }, 0),
          modules: done.map(function (x) { return { id: '', name: x.name, changed: x.count || 0, total: 0, skipped: x.note || '', error: x.error || '' }; })
        });
        await env.NEWS_KV.put('site:publish-log:v1', JSON.stringify(log.slice(0, 20)));
      } catch (e2) { /* 记录失败不影响主流程 */ }
    } catch (e) { /* 上架失败不影响节日渲染 */ }
  }
  const win = windowState(cfg);
  /* 烟花秀用自己的一套起止时刻，与节日总窗口解耦：节日在期但不在元旦当天时不打扰 */
  const fw = cfg.fireworksShow;
  const fwWin = windowState({ startDate: fw.startDate, endDate: fw.endDate, startAt: fw.startAt, endAt: fw.endAt, annually: false });
  const fireworksPayload = Object.assign({}, fw, {
    active: !!(cfg.master && fw.on && fwWin.active),
    reason: cfg.master && fw.on ? fwWin.reason : (cfg.master ? 'off' : 'master_off'),
    windowStart: isoOf(fwWin.startMs),
    windowEnd: isoOf(fwWin.endMs)
  });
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
    fireworks: fireworksPayload,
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
