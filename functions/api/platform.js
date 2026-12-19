/**
 * 平台连接（每个账号只能绑定一个外部 AI 平台，可解绑）
 * 路径：/api/platform?action=get|bind|unbind|rotate
 *
 * 设计要点
 *  - 绑定关系落在 KV（与账号同一命名空间）：plat:u:<uid> 记录「这个账号绑了哪个平台」；
 *    plat:tok:<sha256(token)> 记录「这个平台通道令牌对应哪个账号」，供 /mcp 鉴权反查，KV 里不存明文令牌。
 *  - 一个账号同一时间只能 active 绑定一个平台；换平台必须先解绑。
 *  - 个人信息始终以民航科技收藏馆的账号资料为准，绑定平台只影响「资源/文档共享通道」。
 *  - 令牌只在 bind / rotate 的响应里明文返回一次，之后只回掩码，避免前端页面长期持有。
 */

const KV_NAMES = ['SMS_KV', 'NEWS_KV', 'AI_RATE_KV'];

const PLATFORMS = [
  {
    id: 'doubao',
    name: '豆包办公',
    desc: '在豆包办公里接入本馆 MCP，直接调取馆内机型资料与文档。',
    doc: '把下面的「服务地址 + 通道令牌」填到豆包办公的 MCP / 自定义工具设置里即可。'
  },
  {
    id: 'workbuddy',
    name: 'WorkBuddy',
    desc: '在 WorkBuddy 里接入本馆 MCP，聊天中直接引用馆内资料。',
    doc: '在 WorkBuddy 的 MCP 连接里新增一个 HTTP 服务，填入地址与 Authorization 头。'
  },
  {
    id: 'qwen',
    name: '千问办公',
    desc: '在千问办公里接入本馆 MCP，用自然语言检索馆藏与文档。',
    doc: '在千问办公的 MCP 设置里选择 Streamable HTTP，填入地址与令牌。'
  }
];
const PLATFORM_IDS = PLATFORMS.map((p) => p.id);
const MCP_ENDPOINT = 'https://henry126923.pages.dev/mcp';
const PLAT_SCOPES = ['read:public', 'read:private'];
const U_KEY = (uid) => 'plat:u:' + uid;
const T_KEY = (hash) => 'plat:tok:' + hash;

/* ---------------- 基础工具 ---------------- */
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type,Authorization,X-Account-Token'
};
function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, cors)
  });
}
const bad = (code, hint, status) => json({ ok: false, error: code, hint: hint }, status || 400);

function kvOf(env) {
  for (let i = 0; i < KV_NAMES.length; i++) {
    const kv = env && env[KV_NAMES[i]];
    if (kv && typeof kv.get === 'function' && typeof kv.put === 'function') return kv;
  }
  return null;
}

function b64u(bytes) {
  let s = btoa(String.fromCharCode.apply(null, Array.from(bytes)));
  return s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64uDecode(str) {
  let s = String(str).replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function secretOf(env) {
  return (env && (env.TOKEN_SECRET || env.AI_HASH_SALT)) || 'gc-account-fallback-secret-v1';
}
async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return crypto.subtle.sign('HMAC', key, new TextEncoder().encode(msg));
}
async function sha256hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function verifyToken(env, token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return null;
  const expect = b64u(await hmac(secretOf(env), parts[1]));
  if (expect !== parts[2]) return null;
  try {
    const payload = JSON.parse(new TextDecoder().decode(b64uDecode(parts[1])));
    if (!payload || !payload.u) return null;
    if (payload.e && payload.e < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch (e) { return null; }
}
function tokenFrom(req, body) {
  const auth = req.headers.get('Authorization') || '';
  if (auth.toLowerCase().startsWith('bearer ')) return auth.slice(7).trim();
  const h = (req.headers.get('X-Account-Token') || '').trim();
  if (h) return h;
  return String((body && (body.token || body.at)) || '').trim();
}
function maskToken(t) {
  const s = String(t || '');
  if (s.length <= 12) return '****';
  return s.slice(0, 7) + '…' + s.slice(-4);
}
function newChannelToken() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return 'plt_' + Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}
function platInfo(id) {
  for (let i = 0; i < PLATFORMS.length; i++) if (PLATFORMS[i].id === id) return PLATFORMS[i];
  return null;
}
function pubBound(rec) {
  if (!rec || rec.status !== 'active') return null;
  return {
    platform: rec.platform,
    platformName: rec.platformName || (platInfo(rec.platform) || {}).name || rec.platform,
    boundAt: rec.boundAt || '',
    tokenMask: rec.tokenMask || '',
    endpoint: MCP_ENDPOINT,
    status: 'active'
  };
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (request.method !== 'POST' && request.method !== 'GET') return bad('method_not_allowed', '只支持 POST', 405);

  const kv = kvOf(env);
  if (!kv) return bad('kv_missing', '服务端存储未配置，请稍后重试', 500);

  let body = {};
  const url = new URL(request.url);
  if (request.method === 'POST') {
    try { body = await request.json(); } catch (e) { body = {}; }
  }
  const action = String(body.action || url.searchParams.get('action') || 'get').toLowerCase();

  const payload = await verifyToken(env, tokenFrom(request, body));
  if (!payload || !payload.u) return bad('unauthorized', '登录状态已失效，请重新登录后再试', 401);
  const uid = payload.u;

  if (action === 'get') {
    let rec = null;
    try { rec = await kv.get(U_KEY(uid), 'json'); } catch (e) { rec = null; }
    return json({ ok: true, uid: uid, platforms: PLATFORMS, endpoint: MCP_ENDPOINT, scopes: PLAT_SCOPES, bound: pubBound(rec) });
  }

  if (action === 'bind') {
    const pid = String(body.platform || '').trim().toLowerCase();
    const info = platInfo(pid);
    if (!info) return bad('bad_platform', '请从三个可选平台里选一个：豆包办公 / WorkBuddy / 千问办公');

    let cur = null;
    try { cur = await kv.get(U_KEY(uid), 'json'); } catch (e) { cur = null; }
    if (cur && cur.status === 'active') {
      if (cur.platform === pid) {
        return json({ ok: true, already: true, hint: '这个账号已经绑定了「' + (cur.platformName || info.name) + '」，如需更换请先解绑', bound: pubBound(cur) });
      }
      return json({
        ok: false,
        error: 'already_bound',
        hint: '每个账号只能绑定一个平台。当前已绑定「' + (cur.platformName || cur.platform) + '」，请先在设置里解绑，再绑定「' + info.name + '」',
        bound: pubBound(cur)
      }, 409);
    }

    /* 换绑 / 首次绑定：先清掉旧通道，保证「一个账号一条通道」 */
    if (cur && cur.tokenHash) {
      try { await kv.delete(T_KEY(cur.tokenHash)); } catch (e) {}
    }

    const token = newChannelToken();
    const tokenHash = await sha256hex(token);
    const boundAt = new Date().toISOString();
    const rec = {
      uid: uid,
      platform: pid,
      platformName: info.name,
      boundAt: boundAt,
      status: 'active',
      tokenHash: tokenHash,
      tokenMask: maskToken(token),
      scopes: PLAT_SCOPES.slice()
    };
    await kv.put(U_KEY(uid), JSON.stringify(rec));
    await kv.put(T_KEY(tokenHash), JSON.stringify({
      uid: uid,
      platform: pid,
      platformName: info.name,
      scopes: PLAT_SCOPES.slice(),
      boundAt: boundAt,
      status: 'active'
    }), { expirationTtl: 60 * 60 * 24 * 365 });

    return json({
      ok: true,
      hint: '已绑定「' + info.name + '」。把下面的服务地址和通道令牌填进该平台的 MCP 设置即可共享馆内资源；令牌只显示这一次。',
      bound: pubBound(rec),
      channel: { endpoint: MCP_ENDPOINT, token: token, header: 'Authorization: Bearer ' + token, scopes: PLAT_SCOPES },
      profileFrom: 'museum'
    });
  }

  if (action === 'rotate') {
    let cur = null;
    try { cur = await kv.get(U_KEY(uid), 'json'); } catch (e) { cur = null; }
    if (!cur || cur.status !== 'active') return bad('not_bound', '当前还没有绑定任何平台，请先选择一个平台连接');
    if (cur.tokenHash) {
      try { await kv.delete(T_KEY(cur.tokenHash)); } catch (e) {}
    }
    const token = newChannelToken();
    const tokenHash = await sha256hex(token);
    const rec = Object.assign({}, cur, { tokenHash: tokenHash, tokenMask: maskToken(token), rotatedAt: new Date().toISOString() });
    await kv.put(U_KEY(uid), JSON.stringify(rec));
    await kv.put(T_KEY(tokenHash), JSON.stringify({
      uid: uid,
      platform: rec.platform,
      platformName: rec.platformName,
      scopes: rec.scopes || PLAT_SCOPES,
      boundAt: rec.boundAt,
      status: 'active'
    }), { expirationTtl: 60 * 60 * 24 * 365 });
    return json({
      ok: true,
      hint: '通道令牌已重置，旧令牌立即失效。请把新令牌填回「' + (rec.platformName || rec.platform) + '」。',
      bound: pubBound(rec),
      channel: { endpoint: MCP_ENDPOINT, token: token, header: 'Authorization: Bearer ' + token, scopes: rec.scopes || PLAT_SCOPES }
    });
  }

  if (action === 'unbind') {
    let cur = null;
    try { cur = await kv.get(U_KEY(uid), 'json'); } catch (e) { cur = null; }
    if (!cur) return json({ ok: true, hint: '当前没有绑定平台', bound: null });
    if (cur.tokenHash) {
      try { await kv.delete(T_KEY(cur.tokenHash)); } catch (e) {}
    }
    await kv.put(U_KEY(uid), JSON.stringify({
      uid: uid,
      platform: cur.platform || '',
      platformName: cur.platformName || '',
      status: 'revoked',
      revokedAt: new Date().toISOString()
    }));
    return json({ ok: true, hint: '已解绑「' + (cur.platformName || cur.platform || '平台') + '」，该通道令牌已失效。你可以重新选择要连接的平台。', bound: null });
  }

  return bad('bad_action', '未知操作：' + action, 400);
}
