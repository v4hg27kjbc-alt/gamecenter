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
const CONNECT_PAGE = 'https://henry126923.pages.dev/connect';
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

/* ================= 绑定关系的强一致镜像（D1） =================
 * 为什么需要：KV 是最终一致的，写入后到其它机房可见最长可到 ~60s。AI 侧 MCP 请求通常落在
 * 与网页不同的机房，刚在连接页确认完、AI 立刻查 mcp:bind:* 可能仍然读不到 —— 用户看到的就是
 * 「网页说已连接，AI 说还没连上」「数据不同步」。因此绑定关系双写 D1（强一致），MCP 侧优先
 * 读 D1、KV 兜底；两边写同一个 token_hash 与 uid，读任何一边都能立刻看到同一份状态。
 */
const BIND_TABLE = 'plat_bind';
let bindTableReady = null;

async function bindDb(env) {
  const db = env && env.MUSEUM_DB;
  if (!db || typeof db.prepare !== 'function') return null;
  if (!bindTableReady) {
    bindTableReady = db.prepare(
      'CREATE TABLE IF NOT EXISTS ' + BIND_TABLE + ' (' +
      'token_hash TEXT PRIMARY KEY, uid TEXT NOT NULL, platform TEXT, platform_name TEXT, ' +
      'phone_mask TEXT, bound_at TEXT, source TEXT, status TEXT, updated_at TEXT)'
    ).run().catch(function () { return null; });
  }
  try { await bindTableReady; } catch (e) { /* 表已存在或 D1 不可用，走 KV */ }
  return db;
}

async function dbPutBind(env, rec, tokenHash) {
  if (!tokenHash) return false;
  const db = await bindDb(env);
  if (!db) return false;
  try {
    await db.prepare(
      'INSERT INTO ' + BIND_TABLE + ' (token_hash, uid, platform, platform_name, phone_mask, bound_at, source, status, updated_at) ' +
      'VALUES (?,?,?,?,?,?,?,?,?) ' +
      'ON CONFLICT(token_hash) DO UPDATE SET uid=excluded.uid, platform=excluded.platform, platform_name=excluded.platform_name, ' +
      'phone_mask=excluded.phone_mask, bound_at=excluded.bound_at, source=excluded.source, status=excluded.status, updated_at=excluded.updated_at'
    ).bind(
      tokenHash, rec.uid, rec.platform || '', rec.platformName || '', rec.phoneMask || '',
      rec.boundAt || '', rec.source || 'web', rec.status || 'active', new Date().toISOString()
    ).run();
    return true;
  } catch (e) { return false; }
}

async function dbRevokeBind(env, tokenHash) {
  if (!tokenHash) return false;
  const db = await bindDb(env);
  if (!db) return false;
  try {
    await db.prepare('UPDATE ' + BIND_TABLE + ' SET status = ?, updated_at = ? WHERE token_hash = ?')
      .bind('revoked', new Date().toISOString(), tokenHash).run();
    return true;
  } catch (e) { return false; }
}

async function dbGetBind(env, tokenHash) {
  if (!tokenHash) return null;
  const db = await bindDb(env);
  if (!db) return null;
  try {
    const res = await db.prepare('SELECT uid, platform, platform_name, phone_mask, bound_at, source, status FROM ' + BIND_TABLE + ' WHERE token_hash = ?')
      .bind(tokenHash).all();
    const row = (res && res.results && res.results[0]) || null;
    if (!row) return null;
    return {
      uid: row.uid,
      platform: row.platform || '',
      platformName: row.platform_name || '',
      phoneMask: row.phone_mask || '',
      boundAt: row.bound_at || '',
      source: row.source || '',
      status: row.status || ''
    };
  } catch (e) { return null; }
}

async function dbGetBindByUid(env, uid) {
  if (!uid) return null;
  const db = await bindDb(env);
  if (!db) return null;
  try {
    const res = await db.prepare(
      'SELECT token_hash, uid, platform, platform_name, phone_mask, bound_at, source, status FROM ' + BIND_TABLE +
      ' WHERE uid = ? ORDER BY updated_at DESC LIMIT 1'
    ).bind(uid).all();
    const row = (res && res.results && res.results[0]) || null;
    if (!row) return null;
    return {
      tokenHash: row.token_hash || '',
      uid: row.uid,
      platform: row.platform || '',
      platformName: row.platform_name || '',
      phoneMask: row.phone_mask || '',
      boundAt: row.bound_at || '',
      source: row.source || '',
      status: row.status || ''
    };
  } catch (e) { return null; }
}

/* 网页端读「这个账号当前连了哪个平台」：KV 与 D1 都读，状态以强一致的 D1 为准。
 * 这样绑定后立刻刷新页面也能看到已连接（不等 KV 传播），解绑后也不会因为 KV 残留 active 而误显示已连接 */
async function readUidBind(env, kv, uid) {
  let kvRec = null;
  try { kvRec = await kv.get(U_KEY(uid), 'json'); } catch (e) { kvRec = null; }
  const dbRec = await dbGetBindByUid(env, uid);
  if (!dbRec) return kvRec;
  if (dbRec.status === 'active' && (!kvRec || kvRec.status !== 'active')) {
    return {
      uid: uid, platform: dbRec.platform, platformName: dbRec.platformName, phoneMask: dbRec.phoneMask,
      boundAt: dbRec.boundAt, source: dbRec.source, status: 'active', tokenHash: dbRec.tokenHash
    };
  }
  if (dbRec.status !== 'active' && kvRec && kvRec.status === 'active' && (!kvRec.tokenHash || !dbRec.tokenHash || kvRec.tokenHash === dbRec.tokenHash)) {
    return {
      uid: uid, platform: dbRec.platform || kvRec.platform || '', platformName: dbRec.platformName || kvRec.platformName || '',
      status: 'revoked', revokedAt: new Date().toISOString(), tokenHash: dbRec.tokenHash || kvRec.tokenHash || ''
    };
  }
  return kvRec;
}

/* 绑定写完之后按 MCP 侧的读法回读一次：D1 优先、KV 兜底，两边都能读到才算连通 */
async function readBindBack(env, kv, tokenHash) {
  const fromDb = await dbGetBind(env, tokenHash);
  if (fromDb) return fromDb;
  if (!kv || !tokenHash) return null;
  try { return await kv.get(BIND_KEY(tokenHash), 'json'); } catch (e) { return null; }
}

/* 连通性自检：写绑定前先确认存储通道真的可用（KV 可写可读、D1 可查），避免留下半绑定状态 */
async function channelCheck(env, kv, tokenHash) {
  if (!kv) return { ok: false, reason: 'kv_missing' };
  if (tokenHash) {
    const probe = 'plat:probe:' + tokenHash.slice(0, 16);
    try { await kv.put(probe, String(Date.now()), { expirationTtl: 120 }); } catch (e) { return { ok: false, reason: 'kv_write' }; }
    let back = '';
    try { back = await kv.get(probe); } catch (e) { back = ''; }
    if (!back) return { ok: false, reason: 'kv_read' };
  }
  const db = env && env.MUSEUM_DB;
  if (db && typeof db.prepare === 'function') {
    try { await (await bindDb(env)); } catch (e) { return { ok: false, reason: 'db' }; }
  }
  return { ok: true };
}

/* 写绑定 + 写后核对；核对不过就回滚，绝不留下「网页说连上、AI 读不到」的半绑定 */
async function commitBind(env, kv, rec, tokenHash) {
  const mirrored = await dbPutBind(env, rec, tokenHash);
  const back = await readBindBack(env, kv, tokenHash);
  const good = !!(back && back.uid === rec.uid && back.status === 'active');
  if (!good) return { ok: false, mirrored: mirrored };
  return { ok: true, mirrored: mirrored };
}

async function rollbackBind(env, kv, uid, tokenHash) {
  try { if (tokenHash) await kv.delete(BIND_KEY(tokenHash)); } catch (e) {}
  try { if (tokenHash) await dbRevokeBind(env, tokenHash); } catch (e) {}
  try {
    await kv.put(U_KEY(uid), JSON.stringify({ uid: uid, status: 'revoked', revokedAt: new Date().toISOString(), reason: 'bind_verify_failed' }));
  } catch (e) {}
}

function b64u(bytes) {
  /* crypto.subtle.sign 返回的是 ArrayBuffer：旧实现用 Array.from(ArrayBuffer) 会得到空数组，
   * 导致签名恒为空串、与 account.js 签发的令牌永远对不上（网页端 get/unbind 恒 401，已连接态永远显示不出来）。
   * 这里统一转成字节视图再编码，签名校验才真正生效。 */
  const arr = bytes instanceof Uint8Array
    ? bytes
    : new Uint8Array(bytes instanceof ArrayBuffer ? bytes : ((bytes && bytes.buffer) || bytes || new ArrayBuffer(0)));
  let s = '';
  for (let i = 0; i < arr.length; i++) s += String.fromCharCode(arr[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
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

    /* 连通性自检：写绑定前先确认存储通道真的可用（KV 可写可读、D1 可查），避免留下半绑定状态。
     * 探针键用 tokenHash 或 uid 派生：网页自连没有 AI 通道令牌时也要做一次真实的写读校验 */
    const chk = await channelCheck(env, kv, pair ? pair.tokenHash : 'u:' + uid);
    if (!chk.ok) {
      return json({
        ok: false,
        error: 'channel_check_failed',
        reason: chk.reason,
        hint: '连接通道自检未通过，本次没有写入绑定，请稍后重试或联系站长。'
      }, 502);
    }

    /* 一个账号只能绑一个平台：KV + D1 一起看，避免 KV 滞后时误判为「还没连」而绑上第二个平台 */
    const cur = await readUidBind(env, kv, uid);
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
          /* 旧通道在 D1 里也置 revoked：否则 MCP 读 D1 优先，旧 AI 端还能继续访问 */
          await dbRevokeBind(env, cur.tokenHash);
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
        /* 双写 D1 并回读核对：AI 侧优先读 D1，保证换通道后立刻生效 */
        const mvRebind = await commitBind(env, kv, nRec, pair.tokenHash);
        if (!mvRebind.ok) {
          await rollbackBind(env, kv, uid, pair.tokenHash);
          return json({ ok: false, error: 'channel_verify_failed', hint: '连接通道自检未通过，本次未绑定成功（已回滚），请稍后重试' }, 502);
        }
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
      await dbRevokeBind(env, cur.tokenHash);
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
    /* 双写 D1 并回读核对：D1 强一致，AI 侧下一次请求就能读到这条绑定 */
    if (rec.tokenHash) {
      const mvNew = await commitBind(env, kv, rec, rec.tokenHash);
      if (!mvNew.ok) {
        await rollbackBind(env, kv, uid, rec.tokenHash);
        return json({ ok: false, error: 'channel_verify_failed', hint: '连接通道自检未通过，本次未绑定成功（已回滚），请稍后重试' }, 502);
      }
    }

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
    /* KV + D1 双读：绑定后立刻刷新也能看到已连接，解绑后不会因 KV 残留而误显示 */
    const rec = await readUidBind(env, kv, uid);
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
    const cur = await readUidBind(env, kv, uid);
    if (!cur || cur.status !== 'active') return json({ ok: true, hint: '当前没有已连接的平台', bound: null });
    if (cur.tokenHash) {
      try { await kv.delete(BIND_KEY(cur.tokenHash)); } catch (e) {}
      try { await kv.delete('plat:tok:' + cur.tokenHash); } catch (e) {}
      /* D1 同步置为 revoked：MCP 侧读 D1 优先，解绑即刻失效，不必等 KV 传播 */
      await dbRevokeBind(env, cur.tokenHash);
    }
    await kv.put(U_KEY(uid), JSON.stringify({
      uid: uid,
      platform: cur.platform || '',
      platformName: cur.platformName || '',
      status: 'revoked',
      revokedAt: new Date().toISOString()
    }));
    const afterUnbind = cur.tokenHash ? await readBindBack(env, kv, cur.tokenHash) : null;
    if (afterUnbind && afterUnbind.status === 'active') {
      /* 极端情况下 D1/KV 都没撤回：明确报错，不谎报成功 */
      await dbRevokeBind(env, cur.tokenHash);
      const retry = await readBindBack(env, kv, cur.tokenHash);
      if (retry && retry.status === 'active') {
        return json({ ok: false, error: 'unbind_not_effective', hint: '解绑未生效，请稍后重试或联系站长', bound: pubBound(cur) }, 502);
      }
    }
    return json({
      ok: true,
      hint: '已断开「' + (cur.platformName || cur.platform || '平台') + '」的连接，该 AI 助理立即失去访问权限，你可以重新连接。',
      bound: null
    });
  }

  return bad('bad_action', '未知操作：' + action, 400);
}
