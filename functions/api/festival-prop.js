/**
 * /api/festival-prop —— 节日限定头像道具接口（当前为圣诞花环）
 *
 * 存储：KV 绑定 SMS_KV（与账号体系同一 KV），键 prop:<propKey>:<uid>
 *   { uid, key, name, claimedAt, expiresAt, wear }
 * 登录校验：与 /api/account 同一套令牌（HMAC-SHA256，密钥 TOKEN_SECRET / AI_HASH_SALT）。
 *
 * GET  /api/festival-prop        需登录（请求头 x-gc-token 或 x-gc-acct-token）
 *   → { ok, active, prop, owned, wear, expiresAt }
 * POST /api/festival-prop        需登录，body: { action:'claim'|'wear'|'takeoff' }
 *   claim   在活动有效期内领取（重复领取幂等）
 *   wear    佩戴 / takeoff 取下
 *
 * 说明：道具是否出现完全由 /api/festival 的 prop 配置 + 有效期决定，后台关掉即整条链路失效。
 */

import { json, fail, preflight, readBody, str, nowIso } from './_lib/admutils.js';
import { normalizeConfig, windowState } from './festival.js';

const ACCOUNT_KV = 'SMS_KV';
const FESTIVAL_KEY = 'site:festival:v1';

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
async function verifyToken(env, token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return null;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secretOf(env)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(parts[1]));
  if (b64u(sig) !== parts[2]) return null;
  try {
    const payload = JSON.parse(b64uDecode(parts[1]));
    if (!payload || !payload.u) return null;
    if (payload.e && payload.e < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch (e) { return null; }
}

function tokenOf(request, body) {
  const h = request.headers;
  return str(
    (body && body.token) ||
    h.get('x-gc-token') ||
    h.get('x-gc-acct-token') ||
    (h.get('authorization') || '').replace(/^Bearer\s+/i, ''),
    4000
  );
}

function noStore(request) {
  return json({}, 200, request);
}

function out(data, status, request) {
  const res = json(data, status || 200, request, {
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'CDN-Cache-Control': 'no-store',
    Pragma: 'no-cache'
  });
  return res;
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

function propStorageKey(cfg, uid) {
  return 'prop:' + cfg.prop.key + ':' + uid;
}

function windowEndMs(cfg) {
  const w = windowState(cfg);
  if (!w.endMs) return 0;
  // 道具可用到活动窗口结束（后台配 days 少于窗口时以 days 为准）
  const daysMs = Math.max(1, cfg.prop.days) * 86400000;
  const byDays = w.startMs + daysMs - 1;
  return byDays < w.endMs ? byDays : w.endMs;
}

function publicProp(cfg, rec, active) {
  if (!rec) return { key: cfg.prop.key, name: cfg.prop.name, style: cfg.prop.style, owned: false, wear: false, expiresAt: '' };
  return {
    key: rec.key,
    name: rec.name,
    style: cfg.prop.style,
    owned: true,
    wear: !!rec.wear,
    claimedAt: rec.claimedAt || '',
    expiresAt: rec.expiresAt || '',
    active: !!active
  };
}

export async function onRequestOptions(context) {
  return preflight(context.request) || new Response(null, { status: 204 });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const pf = preflight(request);
  if (pf) return pf;
  const url = new URL(request.url);
  const tok = str(url.searchParams.get('token') || request.headers.get('x-gc-token') || request.headers.get('x-gc-acct-token') || '', 4000);
  const p = await verifyToken(env, tok);
  if (!p) return out({ ok: false, error: 'unauthorized', hint: '请先登录账号' }, 401, request);
  const kv = env && env[ACCOUNT_KV];
  if (!kv) return fail('服务端未绑定账号 KV', 503, request);
  const cfg = await readFestival(env);
  const w = windowState(cfg);
  const active = !!(cfg.master && w.active && cfg.prop.on);
  let rec = null;
  try {
    const raw = await kv.get(propStorageKey(cfg, p.u));
    rec = raw ? JSON.parse(raw) : null;
  } catch (e) { rec = null; }
  // 过期即视为未持有
  if (rec && rec.expiresAt) {
    const exp = new Date(rec.expiresAt).getTime();
    if (Number.isFinite(exp) && exp < Date.now()) rec = null;
  }
  return out({
    ok: true,
    active: active,
    reason: active ? 'in_window' : (cfg.master ? (cfg.prop.on ? w.reason : 'prop_off') : 'master_off'),
    prop: publicProp(cfg, rec, active),
    serverNow: nowIso()
  }, 200, request);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const pf = preflight(request);
  if (pf) return pf;
  const body = await readBody(request);
  const tok = tokenOf(request, body);
  const p = await verifyToken(env, tok);
  if (!p) return out({ ok: false, error: 'unauthorized', hint: '请先登录账号' }, 401, request);
  const kv = env && env[ACCOUNT_KV];
  if (!kv) return fail('服务端未绑定账号 KV', 503, request);

  const cfg = await readFestival(env);
  const w = windowState(cfg);
  const active = !!(cfg.master && w.active && cfg.prop.on);
  const wkey = propStorageKey(cfg, p.u);
  const action = str(body && body.action, 16) || 'claim';

  let rec = null;
  try {
    const raw = await kv.get(wkey);
    rec = raw ? JSON.parse(raw) : null;
  } catch (e) { rec = null; }

  if (action === 'claim') {
    if (!active) {
      return out({ ok: false, error: 'not_in_window', hint: '不在活动有效期内，暂时不能领取', prop: publicProp(cfg, rec, false) }, 400, request);
    }
    if (!rec) {
      const expMs = windowEndMs(cfg);
      rec = {
        uid: p.u,
        key: cfg.prop.key,
        name: cfg.prop.name,
        claimedAt: nowIso(),
        expiresAt: new Date(expMs).toISOString(),
        wear: !!cfg.prop.autoEquip
      };
      await kv.put(wkey, JSON.stringify(rec));
    } else if (cfg.prop.autoEquip && !rec.wear) {
      rec.wear = true;
      await kv.put(wkey, JSON.stringify(rec));
    }
    return out({ ok: true, active: true, claimed: true, prop: publicProp(cfg, rec, true) }, 200, request);
  }

  if (action === 'wear' || action === 'takeoff') {
    if (!rec) return out({ ok: false, error: 'not_owned', hint: '还没有领取该道具' }, 400, request);
    rec.wear = action === 'wear';
    await kv.put(wkey, JSON.stringify(rec));
    return out({ ok: true, active: active, prop: publicProp(cfg, rec, active) }, 200, request);
  }

  return fail('未知操作：' + action, 400, request);
}
