/**
 * 平台连接 v2 —— 账号确认式绑定
 * 路径：/api/platform?action=get|claim|unbind|code-info
 *
 * 交互模型
 *  1) 用户在 AI 助理里说「帮我绑定民航收藏馆账号」→ MCP 工具 museum_bind_account 生成一次性连接码
 *     （KV: mcp:pair:<code>，15 分钟有效），并给出连接页链接 /connect.html?c=<code>。
 *  2) 用户在连接页填写「手机号 + 登录密码」→ 本接口 claim 校验账号密码：
 *     通过后写 mcp:bind:<sha256(MCP令牌)>（该 AI 通道从此对应这个账号）
 *     以及 plat:u:<uid>（网页端「我的 → 设置 → 平台连接」展示已连接状态）。
 *  3) AI 助理再调 museum_bind_status 即可确认「已正式连接」。
 *
 * 设计约束
 *  - 一个账号同一时间只能 active 绑定一个平台，换平台必须先解绑。
 *  - 个人信息始终以民航科技收藏馆账号资料为准，绑平台只影响资源/文档共享通道。
 *  - KV 不存密码、不存明文令牌，只存 sha256 摘要与手机号掩码。
 */

const KV_NAMES = ['SMS_KV', 'NEWS_KV', 'AI_RATE_KV'];

const PLATFORMS = [
  {
    id: 'doubao',
    name: '豆包办公',
    desc: '在豆包办公里接入本馆 MCP，直接调取馆内机型资料与文档。',
    doc: '在豆包办公里说「绑定民航收藏馆账号」，按它给的连接页填手机号和密码即可。'
  },
  {
    id: 'workbuddy',
    name: 'WorkBuddy',
    desc: '在 WorkBuddy 里接入本馆 MCP，聊天中直接引用馆内资料。',
    doc: '在 WorkBuddy 的对话里说「绑定民航收藏馆账号」，打开连接页确认即可。'
  },
  {
    id: 'qwen',
    name: '千问办公',
    desc: '在千问办公里接入本馆 MCP，用自然语言检索馆藏与文档。',
    doc: '在千问办公里说「绑定民航收藏馆账号」，打开连接页确认即可。'
  }
];
const PLATFORM_IDS = PLATFORMS.map((p) => p.id);
const MCP_ENDPOINT = 'https://henry126923.pages.dev/mcp';
const CONNECT_PAGE = 'https://henry126923.pages.dev/connect.html';
const PLAT_SCOPES = ['read:public', 'read:private', 'write:private'];
const U_KEY = (uid) => 'plat:u:' + uid;
const BIND_KEY = (hash) => 'mcp:bind:' + hash;
const PAIR_KEY = (code) => 'mcp:pair:' + code;
const TRY_KEY = (phone) => 'plat:try:' + phone;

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
/* 与 functions/api/account.js 完全一致的密码摘要（两次加盐 SHA-256，s1$ 前缀） */
async function hashPassword(password, salt) {
  const first = await sha256hex('s1:' + String(password || '') + '::' + String(salt || ''));
  const second = await sha256hex(first + '::' + String(salt || '') + ':gc-acct');
  return 's1$' + second;
}
function normPhone(v) {
  let s = String(v || '').replace(/[^\d]/g, '');
  if (s.length === 13 && s.indexOf('86') === 0) s = s.slice(2);
  if (s.length === 15 && s.indexOf('0086') === 0) s = s.slice(4);
  if (!/^1[3-9]\d{9}$/.test(s)) return '';
  return s;
}
function maskPhone(p) {
  const s = String(p || '');
  if (s.length < 7) return '—';
  return s.slice(0, 3) + '****' + s.slice(-4);
}
function verifyToken(env, token) { return verify(env, token); }
async function verify(env, token) {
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
function platInfo(id) {
  for (let i = 0; i < PLATFORMS.length; i++) if (PLATFORMS[i].id === id) return PLATFORMS[i];
  return null;
}
function pubBound(rec) {
  if (!rec || rec.status !== 'active') return null;
  return {
    platform: rec.platform || '',
    platformName: rec.platformName || (platInfo(rec.platform) || {}).name || 'AI 助理',
    phoneMask: rec.phoneMask || '',
    source: rec.source || 'web',
    boundAt: rec.boundAt || '',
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

  /* 连接码信息：连接页打开时先展示「你要连接的是哪个平台」 */
  if (action === 'code-info') {
    const code = String(url.searchParams.get('code') || body.code || '').trim().toUpperCase();
    if (!code) return bad('bad_code', '缺少连接码');
    let pair = null;
    try { pair = await kv.get(PAIR_KEY(code), 'json'); } catch (e) { pair = null; }
    if (!pair) return json({ ok: false, error: 'code_expired', hint: '连接码已过期，请回到 AI 助理重新发起绑定' }, 410);
    return json({
      ok: true,
      platform: pair.platform || 'ai-agent',
      platformName: pair.platformName || 'AI 助理',
      phonePrefill: pair.phonePrefill || '',
      matched: pair.matched || null,
      expiresAt: pair.expiresAt || '',
      endpoint: MCP_ENDPOINT
    });
  }

  /* ================= claim：手机号 + 登录密码确认（AI 连接页 / 网页自连 共用） ================= */
  if (action === 'claim') {
    const phone = normPhone(body.phone);
    if (!phone) return bad('bad_phone', '请输入正确的 11 位手机号');
    const password = String(body.password || '');
    if (!password) return bad('bad_password_empty', '请输入登录密码');

    const code = String(body.code || '').trim().toUpperCase();
    let pair = null;
    if (code) {
      try { pair = await kv.get(PAIR_KEY(code), 'json'); } catch (e) { pair = null; }
      if (!pair || !pair.tokenHash) return json({ ok: false, error: 'code_expired', hint: '连接码已过期，请回到 AI 助理重新发起绑定' }, 410);
    }
    const pid = String((pair && pair.platform) || body.platform || '').trim().toLowerCase();
    const info = platInfo(pid);
    if (!pair && !info) return bad('bad_platform', '请从三个可选平台里选一个：豆包办公 / WorkBuddy / 千问办公');

    /* 密码错误节流：同一手机号 10 分钟内最多 8 次 */
    let tries = 0;
    try { tries = Number(await kv.get(TRY_KEY(phone))) || 0; } catch (e) { tries = 0; }
    if (tries >= 8) return json({ ok: false, error: 'too_many_tries', hint: '密码错误次数过多，请 10 分钟后再试' }, 429);

    let uid = '';
    try { uid = (await kv.get('acct:p:' + phone)) || ''; } catch (e) { uid = ''; }
    if (!uid) {
      return json({ ok: false, error: 'no_user', hint: '这个手机号还没有注册馆内账号，请先在官网注册或登录一次后再来绑定' }, 404);
    }
    let acc = null;
    try { acc = await kv.get('acct:u:' + uid, 'json'); } catch (e) { acc = null; }
    if (!acc || !acc.salt || !acc.pass) {
      return json({ ok: false, error: 'no_password', hint: '这个账号还没有设置登录密码，请先用手机验证码登录官网并设置密码' }, 409);
    }
    const digest = await hashPassword(password, acc.salt);
    if (digest !== acc.pass) {
      try { await kv.put(TRY_KEY(phone), String(tries + 1), { expirationTtl: 600 }); } catch (e) {}
      return json({ ok: false, error: 'bad_password', hint: '登录密码不正确，请再确认一下' }, 401);
    }
    try { await kv.delete(TRY_KEY(phone)); } catch (e) {}

    /* 一个账号只能绑一个平台 */
    let cur = null;
    try { cur = await kv.get(U_KEY(uid), 'json'); } catch (e) { cur = null; }
    if (cur && cur.status === 'active') {
      if (pair && cur.tokenHash === pair.tokenHash) {
        return json({ ok: true, already: true, hint: '这个账号已经和当前 AI 助理连接好了，可以直接使用。', bound: pubBound(cur) });
      }
      /* 同一平台换了一个 AI 端通道：把通道迁到新的一边，旧令牌立即失效 */
      if ((cur.platform || '') === (pid || '')) {
        const sameName = cur.platformName || (info && info.name) || 'AI 助理';
        if (!pair) {
          return json({ ok: true, already: true, hint: '这个账号已经连接「' + sameName + '」了，可以直接使用；换一个 AI 助理时，在那边说「绑定账号」就能把通道迁过去。', bound: pubBound(cur) });
        }
        if (cur.tokenHash) {
          try { await kv.delete(BIND_KEY(cur.tokenHash)); } catch (e) {}
          try { await kv.delete('plat:tok:' + cur.tokenHash); } catch (e) {}
        }
        const nAt = cur.boundAt || new Date().toISOString();
        const nRec = {
          uid: uid,
          platform: cur.platform || pid || 'ai-agent',
          platformName: sameName,
          phoneMask: maskPhone(phone),
          boundAt: nAt,
          source: 'ai-agent',
          status: 'active',
          tokenHash: pair.tokenHash,
          tokenFp: pair.tokenFp || ''
        };
        await kv.put(BIND_KEY(pair.tokenHash), JSON.stringify({
          uid: uid,
          phoneMask: maskPhone(phone),
          platform: nRec.platform,
          platformName: sameName,
          boundAt: nAt,
          status: 'active'
        }), { expirationTtl: 60 * 60 * 24 * 365 });
        try { await kv.delete(PAIR_KEY(code)); } catch (e) {}
        await kv.put(U_KEY(uid), JSON.stringify(nRec));
        return json({
          ok: true,
          rebind: true,
          hint: '「' + sameName + '」的连接通道已同步到当前 AI 助理，可以直接读取馆内资料了。',
          bound: pubBound(nRec)
        });
      }
      return json({
        ok: false,
        error: 'already_bound',
        hint: '每个账号只能绑定一个平台。当前已连接「' + (cur.platformName || cur.platform) + '」，请先在「我的 → 设置 → 平台连接」里解绑，再连接「' + ((info && info.name) || '新的平台') + '」',
        bound: pubBound(cur)
      }, 409);
    }

    /* 清理旧通道，保证「一个账号一条通道」 */
    if (cur && cur.tokenHash) {
      try { await kv.delete(BIND_KEY(cur.tokenHash)); } catch (e) {}
      try { await kv.delete('plat:tok:' + cur.tokenHash); } catch (e) {}
    }

    const boundAt = new Date().toISOString();
    const platformName = (info && info.name) || (pair && pair.platformName) || 'AI 助理';
    const rec = {
      uid: uid,
      platform: pid || 'ai-agent',
      platformName: platformName,
      phoneMask: maskPhone(phone),
      boundAt: boundAt,
      source: pair ? 'ai-agent' : 'web',
      status: 'active'
    };
    if (pair) {
      rec.tokenHash = pair.tokenHash;
      rec.tokenFp = pair.tokenFp || '';
      await kv.put(BIND_KEY(pair.tokenHash), JSON.stringify({
        uid: uid,
        phoneMask: maskPhone(phone),
        platform: rec.platform,
        platformName: platformName,
        boundAt: boundAt,
        status: 'active'
      }), { expirationTtl: 60 * 60 * 24 * 365 });
      try { await kv.delete(PAIR_KEY(code)); } catch (e) {}
    }
    await kv.put(U_KEY(uid), JSON.stringify(rec));

    return json({
      ok: true,
      hint: pair
        ? '连接完成，「' + platformName + '」现在可以读取你的馆内资料了。回到 AI 助理说一句「已经确认好了」，他就会提示你已正式连接。'
        : '已连接「' + platformName + '」，在 AI 助理里调取馆内资源时可以正常使用了。',
      bound: pubBound(rec),
      via: rec.source,
      profileFrom: 'museum'
    });
  }

  /* ================= 以下动作需要馆内登录态 ================= */
  const payload = await verify(env, tokenFrom(request, body));
  if (!payload || !payload.u) return bad('unauthorized', '登录状态已失效，请重新登录后再试', 401);
  const uid = payload.u;

  if (action === 'get') {
    let rec = null;
    try { rec = await kv.get(U_KEY(uid), 'json'); } catch (e) { rec = null; }
    return json({
      ok: true,
      uid: uid,
      platforms: PLATFORMS,
      endpoint: MCP_ENDPOINT,
      connectPage: CONNECT_PAGE,
      scopes: PLAT_SCOPES,
      phoneMask: (rec && rec.phoneMask) || '',
      bound: pubBound(rec)
    });
  }

  if (action === 'unbind') {
    let cur = null;
    try { cur = await kv.get(U_KEY(uid), 'json'); } catch (e) { cur = null; }
    if (!cur || cur.status !== 'active') return json({ ok: true, hint: '当前没有已连接的平台', bound: null });
    if (cur.tokenHash) {
      try { await kv.delete(BIND_KEY(cur.tokenHash)); } catch (e) {}
      try { await kv.delete('plat:tok:' + cur.tokenHash); } catch (e) {}
    }
    await kv.put(U_KEY(uid), JSON.stringify({
      uid: uid,
      platform: cur.platform || '',
      platformName: cur.platformName || '',
      status: 'revoked',
      revokedAt: new Date().toISOString()
    }));
    return json({
      ok: true,
      hint: '已断开「' + (cur.platformName || cur.platform || '平台') + '」的连接，该 AI 助理立即失去访问权限，你可以重新连接。',
      bound: null
    });
  }

  return bad('bad_action', '未知操作：' + action, 400);
}
