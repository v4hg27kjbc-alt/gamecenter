/**
 * 民航客机收藏馆 MCP 端点（Streamable HTTP / 无状态）
 * 路径：/mcp     鉴权：Authorization: Bearer <token>
 * 实现依据：《HENRY AVIATION MUSEUM → 办公助理接入实施规格书 v1.0》§4 §6.3 §7
 *
 * 说明（与规格书的必要差异，已在交付报告登记）：
 * 1) 本账号 API Token 无 Workers Scripts / R2 权限，故端点以 Pages Functions 形态落在同源
 *    https://henry126923.pages.dev/mcp，仍为 Streamable HTTP + Bearer，满足三端契约；
 * 2) 文档正文改存 D1 documents.body_text（原 R2 无权限），Resource 契约不变；
 * 3) 零第三方依赖手写 JSON-RPC 派发（本机无 node/npm，无法跑 npm 模板），工具名/参数/annotations
 *    严格按 §7 契约实现。
 */

const SERVER_NAME = 'henry-aviation-museum';
const SERVER_VERSION = '1.0.0';
const DEFAULT_PROTOCOL = '2025-03-26';
const SUPPORTED_PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05'];

/* ---------------- 基础工具 ---------------- */
const j = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });

const rpcOk = (id, result) => ({ jsonrpc: '2.0', id, result });
const rpcErr = (id, code, message, data) => ({
  jsonrpc: '2.0',
  id: id === undefined ? null : id,
  error: { code, message, ...(data ? { data } : {}) },
});

function parseTokens(env) {
  try {
    const raw = env.MCP_TOKENS || env.MCP_TOKENS_JSON || '';
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function sha16(s) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s)));
    return Array.from(new Uint8Array(buf)).slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    let h = 0x811c9dc5;
    const str = String(s);
    for (let i = 0; i < str.length; i += 1) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, '0');
  }
}

function uaClient(ua) {
  const u = String(ua || '');
  if (/doubao/i.test(u)) return '豆包办公';
  if (/workbuddy/i.test(u)) return 'WorkBuddy';
  if (/qwen|qianwen|tongyi/i.test(u)) return '千问办公';
  if (/cursor/i.test(u)) return 'Cursor';
  if (/claude/i.test(u)) return 'Claude';
  if (/chatgpt|openai/i.test(u)) return 'ChatGPT';
  if (/vscode/i.test(u)) return 'VS Code';
  if (!u) return '未知客户端';
  return '其他客户端';
}

async function buildMeta(request) {
  const ua = request.headers.get('user-agent') || '';
  const cf = request.cf || {};
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || '';
  return { ua, country: cf.country || '', city: cf.city || '', ipHash: ip ? await sha16(ip) : '' };
}

async function shaFull(s) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s)));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return '';
  }
}

/* 账号在「我的 → 设置 → 平台连接」里绑定的通道令牌（KV: plat:tok:<sha256(token)>） */
function kvPick(env) {
  const names = ['SMS_KV', 'NEWS_KV', 'AI_RATE_KV'];
  for (let i = 0; i < names.length; i++) {
    const kv = env && env[names[i]];
    if (kv && typeof kv.get === 'function') return kv;
  }
  return null;
}

/* ---- 账号 uid 规整与账号私有数据的唯一真源 ----
 * 网页端所有账号私有数据（收藏等）都在 KV acct:u:<uid> 的 JSON 里，由 functions/api/account.js 读写；
 * MCP 侧过去只读写 D1 favorites 表，键名还带 'gc:' 前缀，与网页端完全不相交 —— 用户因此看到
 * 「连上了但数据不同步」。现在统一以 KV 为准、D1 仅作兼容镜像，两边读写同一份数据。
 */
function uidOf(auth) {
  const s = String((auth && auth.user_id) || '');
  return s.indexOf('gc:') === 0 ? s.slice(3) : s;
}

async function kvUserOf(env, uid) {
  const kv = kvPick(env);
  if (!kv || !uid) return null;
  try { return await kv.get('acct:u:' + uid, 'json'); } catch (e) { return null; }
}

/* 收藏：KV（真源）∪ D1（旧镜像），去重后返回，网页端与 AI 侧看到的永远是同一份 */
async function favoritesOf(env, auth) {
  const uid = uidOf(auth);
  const user = await kvUserOf(env, uid);
  const kvIds = Array.isArray(user && user.favorites) ? user.favorites.map(String) : [];
  const seen = Object.create(null);
  const out = [];
  for (let i = 0; i < kvIds.length; i++) {
    const id = kvIds[i];
    if (id && !seen[id]) { seen[id] = 1; out.push({ aircraft_id: id, created_at: (user && user.updatedAt) || '' }); }
  }
  try {
    const rows = await all(env, 'SELECT aircraft_id, created_at FROM favorites WHERE user_id = ? OR user_id = ?', [auth.user_id, uid]);
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i] || {};
      if (r.aircraft_id && !seen[r.aircraft_id]) { seen[r.aircraft_id] = 1; out.push({ aircraft_id: r.aircraft_id, created_at: r.created_at || '' }); }
    }
  } catch (e) { /* D1 不可用时只用 KV */ }
  return out;
}

/* 收藏写入：改 KV（网页端立刻能看到），再回读校验；D1 由调用方补镜像，失败不影响主流程 */
async function favoritesMutate(env, auth, mutate) {
  const kv = kvPick(env);
  const uid = uidOf(auth);
  if (!kv || !uid) return { ok: false, reason: 'no_kv' };
  let user = null;
  try { user = await kv.get('acct:u:' + uid, 'json'); } catch (e) { user = null; }
  if (!user) return { ok: false, reason: 'no_user' };
  const list = Array.isArray(user.favorites) ? user.favorites.slice() : [];
  const res = mutate(list);
  user.favorites = res.list;
  user.updatedAt = new Date().toISOString();
  try { await kv.put('acct:u:' + uid, JSON.stringify(user)); } catch (e) { return { ok: false, reason: 'write' }; }
  const back = await kvUserOf(env, uid);
  const after = Array.isArray(back && back.favorites) ? back.favorites.map(String) : null;
  return { ok: true, list: user.favorites, changed: !!res.changed, verified: after ? after.join(',') === user.favorites.join(',') : null };
}

/* ---- 绑定关系读取：D1 强一致优先，KV 兜底 ----
 * functions/api/platform.js 在 claim/unbind 时双写 D1(plat_bind) 与 KV；这里优先读 D1，
 * 绑完下一次 MCP 请求立刻生效，解绑也立刻失效，不受 KV 跨机房传播延迟影响。
 */
const BIND_TABLE = 'plat_bind';
let bindTableReady = null;

async function d1Bind(env, tokenHash) {
  const db = env && env.MUSEUM_DB;
  if (!db || typeof db.prepare !== 'function' || !tokenHash) return null;
  if (!bindTableReady) {
    bindTableReady = db.prepare(
      'CREATE TABLE IF NOT EXISTS ' + BIND_TABLE + ' (' +
      'token_hash TEXT PRIMARY KEY, uid TEXT NOT NULL, platform TEXT, platform_name TEXT, ' +
      'phone_mask TEXT, bound_at TEXT, source TEXT, status TEXT, updated_at TEXT)'
    ).run().catch(function () { return null; });
  }
  try { await bindTableReady; } catch (e) { return null; }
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

async function bindRecord(env, tokenHash) {
  const row = await d1Bind(env, tokenHash);
  if (row) return row; /* D1 有记录就以它为准，revoked 也就直接判失效，不再回落到可能滞后且仍是 active 的 KV */
  const kv = kvPick(env);
  if (!kv || !tokenHash) return null;
  try { return await kv.get('mcp:bind:' + tokenHash, 'json'); } catch (e) { return null; }
}

async function authenticate(request, env) {
  const h = request.headers.get('Authorization') || request.headers.get('authorization') || '';
  if (!h) return { error: '未授权：缺少 Authorization 头，请使用 Bearer Token' };
  if (!/^bearer\s+/i.test(h)) return { error: '未授权：Authorization 格式应为 Bearer <token>' };
  const token = h.replace(/^bearer\s+/i, '').trim();
  if (!token) return { error: '未授权：token 为空' };
  const map = parseTokens(env);
  const hit = map[token];
  const fp = await sha16(token);
  if (!hit) {
    /* 平台通道令牌：登录后在「我的 → 设置」绑定平台时签发，随绑定关系生效/失效 */
    const kv = kvPick(env);
    if (kv && /^plt_/.test(token)) {
      try {
        const rec = await kv.get('plat:tok:' + (await shaFull(token)), 'json');
        if (rec && rec.uid && rec.status === 'active') {
          const scopes = Array.isArray(rec.scopes) ? rec.scopes.slice() : ['read:public', 'read:private'];
          return {
            user_id: 'gc:' + rec.uid,
            scopes: scopes,
            token_fp: fp,
            token_label: (rec.platformName || rec.platform || '平台') + ' · ' + rec.uid,
            via: 'platform-bind',
            token_hash: await shaFull(token),
            bind: {
              uid: rec.uid,
              phoneMask: rec.phoneMask || '',
              platform: rec.platform || '',
              platformName: rec.platformName || '平台',
              boundAt: rec.boundAt || '',
              source: rec.source || ''
            }
          };
        }
      } catch (e) {}
    }
    return { error: '未授权：token 无效或已吊销', token_fp: fp };
  }
  const scopes = Array.isArray(hit.scopes) ? hit.scopes.slice() : [];
  const tokenHash = await shaFull(token);
  const base = {
    user_id: hit.user_id || 'owner',
    scopes: scopes,
    token_fp: fp,
    token_label: hit.note || hit.user_id || 'owner',
    token_hash: tokenHash,
  };
  /* 这条 MCP 令牌若已在连接页被用户用「手机号 + 登录密码」确认过，即升级为该馆内账号身份 */
  const bindKv = kvPick(env);
  if (tokenHash) {
    try {
      const b = await bindRecord(env, tokenHash);
      if (b && b.uid && b.status === 'active') {
        const sc = ['read:public', 'read:private', 'write:private'];
        for (let i = 0; i < scopes.length; i++) if (sc.indexOf(scopes[i]) < 0) sc.push(scopes[i]);
        return Object.assign({}, base, {
          user_id: 'gc:' + b.uid,
          scopes: sc,
          token_label: (b.platformName || 'AI 助理') + ' · ' + b.uid,
          via: 'ai-bind',
          bind: {
            uid: b.uid,
            phoneMask: b.phoneMask || '',
            platform: b.platform || '',
            platformName: b.platformName || 'AI 助理',
            boundAt: b.boundAt || '',
          },
        });
      }
    } catch (e) {}
  }
  return base;
}

const clampInt = (v, def, min, max) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return def;
  return Math.max(min, Math.min(max, Math.trunc(n)));
};

/* ---------------- SQL 封装（全部参数绑定） ---------------- */
async function all(env, sql, params = []) {
  const stmt = env.MUSEUM_DB.prepare(sql);
  const bound = params.length ? stmt.bind(...params) : stmt;
  const res = await bound.all();
  return (res && res.results) || [];
}
async function first(env, sql, params = []) {
  const rows = await all(env, sql, params);
  return rows[0] || null;
}
async function run(env, sql, params = []) {
  const stmt = env.MUSEUM_DB.prepare(sql);
  return params.length ? stmt.bind(...params).run() : stmt.run();
}

const txt = (obj) => ({ content: [{ type: 'text', text: typeof obj === 'string' ? obj : JSON.stringify(obj, null, 1) }] });
const toolErr = (msg) => {
  const e = new Error(msg);
  e.isToolError = true;
  return e;
};

/* ---------------- AI 账号连接（绑定）辅助 ---------------- */
const BIND_CONNECT_PAGE = 'https://henry126923.pages.dev/connect';
const BIND_PLATFORM_NAMES = { doubao: '豆包办公', workbuddy: 'WorkBuddy', qwen: '千问办公', 'ai-agent': 'AI 助理' };

function bindCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < bytes.length; i++) out += alphabet[bytes[i] % alphabet.length];
  return out;
}

function phoneDigits(v) {
  let s = String(v || '').replace(/[^\d]/g, '');
  if (s.length === 13 && s.indexOf('86') === 0) s = s.slice(2);
  return /^1[3-9]\d{9}$/.test(s) ? s : '';
}

/* 判定发起绑定的 AI 平台：显式参数 > 令牌备注 > UA */
function bindPlatformId(explicit, ctx) {
  const pid = String(explicit || '').trim().toLowerCase();
  if (BIND_PLATFORM_NAMES[pid]) return pid;
  const label = String((ctx.auth && ctx.auth.token_label) || '').toLowerCase();
  if (/doubao|豆包/.test(label)) return 'doubao';
  if (/workbuddy/.test(label)) return 'workbuddy';
  if (/qwen|qianwen|tongyi|千问/.test(label)) return 'qwen';
  const ua = String((ctx.meta && ctx.meta.ua) || '');
  if (/doubao/i.test(ua)) return 'doubao';
  if (/workbuddy/i.test(ua)) return 'workbuddy';
  if (/qwen|qianwen|tongyi/i.test(ua)) return 'qwen';
  return 'ai-agent';
}

/* ---------------- 工具契约（§7） ---------------- */
const AIRCRAFT_COLS = `a.id, a.model, a.manufacturer, a.country, a.category,
  a.cruise_speed_kmh, a.range_km, a.capacity, a.first_flight_year, a.description, a.image_url`;

const TOOLS = [
  {
    name: 'museum_whoami',
    description: '返回当前连接身份与已授权范围，排障第一步。',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    scope: null,
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx) => txt({ ok: true, server: SERVER_NAME, version: SERVER_VERSION, user_id: ctx.auth.user_id, scopes: ctx.auth.scopes, connected: !!ctx.auth.bind, bind: ctx.auth.bind || null }),
  },
  {
    name: 'museum_bind_account',
    description: '把当前 AI 助理与民航客机收藏馆的账号连接起来。用户说「绑定账号 / 连接账号 / 同步我的账号 / 看我的收藏和订单」时先调用本工具：工具会返回 auth_url 连接页链接，请把链接原样发给用户，让用户在页面上填手机号 + 登录密码并点「确认连接」，完成后连接立即生效。',
    inputSchema: {
      type: 'object',
      properties: {
        phone: { type: 'string', description: '用户手机号（可选，用于连接页自动预填）' },
        platform: { type: 'string', enum: ['doubao', 'workbuddy', 'qwen', 'ai-agent'], description: '当前 AI 助理平台，不确定时留空' },
      },
      additionalProperties: false,
    },
    scope: null,
    annotations: { readOnlyHint: false, idempotentHint: false, openWorldHint: false },
    run: async (ctx, args) => {
      const kv = kvPick(ctx.env);
      if (!kv) throw toolErr('连接服务暂不可用（存储未就绪），请稍后再试。');
      const bind = ctx.auth.bind || null;
      if (bind) {
        return txt({
          connected: true,
          platformName: bind.platformName,
          phoneMask: bind.phoneMask || '',
          boundAt: bind.boundAt || '',
          user_id: ctx.auth.user_id,
          message: '已正式连接「' + bind.platformName + '」，当前账号' + (bind.phoneMask ? '手机号 ' + bind.phoneMask : '已确认') + '，可以直接读取馆内资料与个人数据了。',
        });
      }
      const tokenHash = ctx.auth.token_hash || '';
      if (!tokenHash) throw toolErr('当前通道无法发起账号连接，请让站长检查 MCP 令牌配置。');
      const pid = bindPlatformId(args.platform, ctx);
      const platformName = BIND_PLATFORM_NAMES[pid] || 'AI 助理';
      const phone = phoneDigits(args.phone);
      /* 自动匹配：用户给了手机号就先在馆内账号索引里核对一次，把结果带到连接页 */
      let matched = null;
      if (phone) {
        try {
          const uidHit = await kv.get('acct:p:' + phone);
          if (uidHit) {
            const acc = await kv.get('acct:u:' + uidHit, 'json');
            matched = {
              found: true,
              phoneMask: phone.slice(0, 3) + '****' + phone.slice(-4),
              displayName: (acc && (acc.displayName || acc.nickname || acc.username)) || '',
            };
          } else {
            matched = { found: false, phoneMask: phone.slice(0, 3) + '****' + phone.slice(-4), displayName: '' };
          }
        } catch (e) { matched = null; }
      }
      const code = bindCode();
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
      await kv.put('mcp:pair:' + code, JSON.stringify({
        tokenHash,
        tokenFp: ctx.auth.token_fp || '',
        platform: pid,
        platformName,
        phonePrefill: phone,
        matched,
        createdAt: new Date().toISOString(),
        expiresAt,
      }), { expirationTtl: 900 });
      const authUrl = BIND_CONNECT_PAGE + '?c=' + code;
      return txt({
        connected: false,
        platformName,
        matched,
        auth_url: authUrl,
        expires_in: 900,
        next_step: '若 matched 存在，先把匹配到的账号报给用户（found=true 说明这个手机号有馆内账号；found=false 说明还没注册）。把 auth_url 原样发给用户（可直接点开），让用户在页面上填写手机号 + 登录密码并点「确认连接」；用户确认后立刻调用 museum_bind_status 复核，并用 reply_template2 的内容回复用户。',
        reply_template: matched && matched.found
          ? '已经匹配到你的馆内账号啦（' + matched.phoneMask + (matched.displayName ? ' · ' + matched.displayName : '') + '）。请打开这个连接页，填手机号 + 登录密码，点「确认连接」：' + authUrl
          : (matched && !matched.found
            ? '这个手机号还没注册馆内账号（' + matched.phoneMask + '），请先到官网用验证码登录注册一次，再打开连接页确认：' + authUrl
            : '好呀～请打开这个连接页完成账号确认：' + authUrl + '\n填好手机号和登录密码，点「确认连接」，完成后回来跟我说一声，我立刻确认你的连接状态。'),
        reply_template2: '用户确认完成、museum_bind_status 返回 connected=true 后，直接回复这条文案（等价于弹窗提示）：✅ 已正式连接「' + platformName + '」，账号确认完成，现在可以正常调取馆内资料与个人数据了。',
      });
    },
  },
  {
    name: 'museum_bind_status',
    description: '查询当前 AI 助理是否已正式连接到馆内账号。用户问「连上了吗 / 怎么还没连上」或刚在连接页确认完时调用。',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    scope: null,
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx) => {
      const bind = ctx.auth.bind || null;
      if (!bind) {
        return txt({
          connected: false,
          hint: '当前 AI 助理还没有连接馆内账号。调用 museum_bind_account 生成连接页链接发给用户即可完成连接。',
        });
      }
      return txt({
        connected: true,
        user_id: ctx.auth.user_id,
        platformName: bind.platformName,
        phoneMask: bind.phoneMask || '',
        boundAt: bind.boundAt || '',
        popup: {
          title: '已正式连接',
          body: '「' + bind.platformName + '」已与你的馆内账号连接成功' + (bind.phoneMask ? '（' + bind.phoneMask + '）' : '') + '，可以正常调取馆内资料与个人数据了。',
        },
        notice: '请用弹窗或醒目提示把 popup.title 与 popup.body 告知用户（等价于「已正式连接」弹窗），之后再回答用户原本的问题。',
        message: '已正式连接「' + bind.platformName + '」，账号确认完成，可正常调取馆内资源与个人数据。',
      });
    },
  },
  {
    name: 'museum_list_aircraft',
    description: '按分类/航司/国家筛选馆藏机型，支持按巡航速度、航程、载客量排序与分页。',
    inputSchema: {
      type: 'object',
      properties: {
        category: { type: 'string', description: '分类，如 民航客机/战斗机/轰炸机/运输机/直升机' },
        airline_code: { type: 'string', description: '航司编码，可用 museum_list_airlines 获取' },
        country: { type: 'string' },
        sort_by: { type: 'string', enum: ['cruise_speed_kmh', 'range_km', 'capacity'] },
        order: { type: 'string', enum: ['asc', 'desc'] },
        limit: { type: 'integer', minimum: 1, maximum: 100 },
        offset: { type: 'integer', minimum: 0 },
      },
      additionalProperties: false,
    },
    scope: 'read:public',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx, args) => {
      const where = [];
      const params = [];
      if (args.category) { where.push('a.category = ?'); params.push(String(args.category)); }
      if (args.country) { where.push('a.country = ?'); params.push(String(args.country)); }
      if (args.airline_code) {
        where.push('EXISTS (SELECT 1 FROM aircraft_airlines aa WHERE aa.aircraft_id = a.id AND aa.airline_code = ?)');
        params.push(String(args.airline_code));
      }
      const sortable = ['cruise_speed_kmh', 'range_km', 'capacity'];
      const sort = sortable.includes(args.sort_by) ? args.sort_by : null;
      const order = String(args.order || 'desc').toLowerCase() === 'asc' ? 'ASC' : 'DESC';
      const limit = clampInt(args.limit, 20, 1, 100);
      const offset = clampInt(args.offset, 0, 0, 100000);
      const orderBy = sort ? `ORDER BY (a.${sort} IS NULL), a.${sort} ${order}` : 'ORDER BY a.category, a.model';
      const sql = `SELECT ${AIRCRAFT_COLS} FROM aircraft a ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ${orderBy} LIMIT ? OFFSET ?`;
      const rows = await all(ctx.env, sql, [...params, limit, offset]);
      const total = await first(ctx.env, `SELECT COUNT(*) AS n FROM aircraft a ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`, params);
      return txt({ total: total ? total.n : rows.length, limit, offset, items: rows });
    },
  },
  {
    name: 'museum_get_aircraft',
    description: '按 id（机型 slug，如 a380）取机型完整档案，含参数、研发历史、技术特点与趣闻。',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string', description: '机型 id/slug，例如 a380、c919' } },
      required: ['id'],
      additionalProperties: false,
    },
    scope: 'read:public',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx, args) => {
      const row = await first(ctx.env, `SELECT ${AIRCRAFT_COLS}, a.extra_json FROM aircraft a WHERE a.id = ? OR a.model = ?`, [String(args.id), String(args.id)]);
      if (!row) throw toolErr(`未找到机型：${args.id}。可用 museum_search_aircraft 检索。`);
      let extra = null;
      try { extra = row.extra_json ? JSON.parse(row.extra_json) : null; } catch { extra = null; }
      delete row.extra_json;
      const airlines = await all(
        ctx.env,
        `SELECT al.code, al.name FROM aircraft_airlines aa JOIN airlines al ON al.code = aa.airline_code WHERE aa.aircraft_id = ?`,
        [row.id],
      );
      return txt({ ...row, airlines, detail: extra });
    },
  },
  {
    name: 'museum_search_aircraft',
    description: '机型/航司/制造商关键词模糊检索，对应站点「AI 找飞机」与模糊筛选。',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', minLength: 1 },
        limit: { type: 'integer', maximum: 50 },
      },
      required: ['query'],
      additionalProperties: false,
    },
    scope: 'read:public',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx, args) => {
      const kw = '%' + String(args.query).trim() + '%';
      const limit = clampInt(args.limit, 20, 1, 50);
      const rows = await all(
        ctx.env,
        `SELECT ${AIRCRAFT_COLS} FROM aircraft a
         WHERE a.model LIKE ? OR a.manufacturer LIKE ? OR a.description LIKE ?
            OR a.id LIKE ? OR a.extra_json LIKE ?
         ORDER BY a.category, a.model LIMIT ?`,
        [kw, kw, kw, kw, kw, limit],
      );
      return txt({ query: args.query, count: rows.length, items: rows });
    },
  },
  {
    name: 'museum_leaderboard',
    description: '速度/航程/载客量排行榜（降序），对应站点排行榜模块。',
    inputSchema: {
      type: 'object',
      properties: {
        metric: { type: 'string', enum: ['cruise_speed_kmh', 'range_km', 'capacity'] },
        limit: { type: 'integer', maximum: 30 },
      },
      required: ['metric'],
      additionalProperties: false,
    },
    scope: 'read:public',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx, args) => {
      const metric = ['cruise_speed_kmh', 'range_km', 'capacity'].includes(args.metric) ? args.metric : 'range_km';
      const limit = clampInt(args.limit, 10, 1, 30);
      const rows = await all(
        ctx.env,
        `SELECT a.id, a.model, a.category, a.${metric} AS value FROM aircraft a WHERE a.${metric} IS NOT NULL ORDER BY a.${metric} DESC LIMIT ?`,
        [limit],
      );
      const unit = metric === 'range_km' ? 'km' : metric === 'capacity' ? '人' : 'km/h';
      return txt({ metric, unit, note: metric === 'cruise_speed_kmh' ? '巡航速度统一换算为 km/h（原文含马赫数）' : undefined, items: rows });
    },
  },
  {
    name: 'museum_random_aircraft',
    description: '随机返回一架馆藏机型，对应站点「手气不错」。',
    inputSchema: {
      type: 'object',
      properties: { category: { type: 'string' } },
      additionalProperties: false,
    },
    scope: 'read:public',
    annotations: { readOnlyHint: true, idempotentHint: false },
    run: async (ctx, args) => {
      const params = [];
      let where = '';
      if (args.category) { where = 'WHERE a.category = ?'; params.push(String(args.category)); }
      const row = await first(ctx.env, `SELECT ${AIRCRAFT_COLS} FROM aircraft a ${where} ORDER BY RANDOM() LIMIT 1`, params);
      if (!row) throw toolErr('馆藏中没有符合条件的机型。');
      return txt(row);
    },
  },
  {
    name: 'museum_list_airlines',
    description: '查询馆藏机型关联的航司列表（编码与名称），用于 museum_list_aircraft 的 airline_code 参数。',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    scope: 'read:public',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx) =>
      txt({
        items: await all(ctx.env, `SELECT code, name, country FROM airlines ORDER BY code`),
        note: '航司编码为站内序号标识（AL01…），非 IATA 代码',
      }),
  },
  {
    name: 'museum_get_learning_progress',
    description: '查询当前用户的知识学习进度、掌握度与最近活跃时间。',
    inputSchema: {
      type: 'object',
      properties: { topic: { type: 'string' } },
      additionalProperties: false,
    },
    scope: 'read:private',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx, args) => {
      const params = [ctx.auth.user_id];
      let sql = 'SELECT topic, mastery, last_active_at FROM learning_progress WHERE user_id = ?';
      if (args.topic) { sql += ' AND topic = ?'; params.push(String(args.topic)); }
      sql += ' ORDER BY last_active_at DESC';
      const rows = await all(ctx.env, sql, params);
      return txt(rows.length ? { items: rows } : { items: [], message: '当前无学习进度记录' });
    },
  },
  {
    name: 'museum_get_quiz_wrongbook',
    description: '查询当前用户的 Quiz 错题与成绩汇总。',
    inputSchema: {
      type: 'object',
      properties: { limit: { type: 'integer', maximum: 100 }, since: { type: 'string', description: '起始日期 YYYY-MM-DD' } },
      additionalProperties: false,
    },
    scope: 'read:private',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx, args) => {
      const limit = clampInt(args.limit, 20, 1, 100);
      const params = [ctx.auth.user_id];
      let sql = `SELECT id, quiz_id, aircraft_id, question, answer, correct, created_at FROM quiz_attempts WHERE user_id = ? AND correct = 0`;
      if (args.since) { sql += ' AND created_at >= ?'; params.push(String(args.since)); }
      sql += ' ORDER BY created_at DESC LIMIT ?';
      params.push(limit);
      const wrong = await all(ctx.env, sql, params);
      const sum = await first(
        ctx.env,
        `SELECT COUNT(*) AS total, SUM(correct) AS correct FROM quiz_attempts WHERE user_id = ?`,
        [ctx.auth.user_id],
      );
      return txt({
        total: sum ? sum.total : 0,
        correct: sum && sum.correct ? sum.correct : 0,
        accuracy: sum && sum.total ? Math.round(((sum.correct || 0) / sum.total) * 1000) / 10 : null,
        wrongbook: wrong,
        ...(wrong.length ? {} : { message: '当前无错题记录' }),
      });
    },
  },
  {
    name: 'museum_get_achievements',
    description: '查询当前用户的成就解锁进度。',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    scope: 'read:private',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx) => {
      const rows = await all(ctx.env, `SELECT code, unlocked_at, progress FROM achievements WHERE user_id = ? ORDER BY unlocked_at DESC`, [ctx.auth.user_id]);
      return txt(rows.length ? { items: rows } : { items: [], message: '当前无成就记录' });
    },
  },
  {
    name: 'museum_list_favorites',
    description: '查询当前用户的收藏机型列表。',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    scope: 'read:private',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx) => {
      const list = await favoritesOf(ctx.env, ctx.auth);
      if (!list.length) return txt({ count: 0, items: [], message: '当前无收藏记录' });
      const ids = list.map((x) => x.aircraft_id);
      const ph = ids.map(() => '?').join(',');
      let meta = [];
      try { meta = await all(ctx.env, `SELECT id, model, category FROM aircraft WHERE id IN (${ph})`, ids); } catch (e) { meta = []; }
      const byId = Object.create(null);
      for (let i = 0; i < meta.length; i++) byId[meta[i].id] = meta[i];
      const items = list.map((x) => {
        const m = byId[x.aircraft_id] || {};
        return { aircraft_id: x.aircraft_id, model: m.model || '', category: m.category || '', created_at: x.created_at || '' };
      });
      return txt({ count: items.length, items, source: 'account-kv' });
    },
  },
  {
    name: 'museum_list_orders',
    description: '查询当前用户的订单列表（只读，不支持任何资金操作）。',
    inputSchema: {
      type: 'object',
      properties: { status: { type: 'string' }, limit: { type: 'integer', maximum: 100 } },
      additionalProperties: false,
    },
    scope: 'read:private',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx, args) => {
      const limit = clampInt(args.limit, 20, 1, 100);
      const params = [ctx.auth.user_id];
      let sql = `SELECT id, status, amount_cents, currency, item_summary, created_at, paid_at FROM orders WHERE user_id = ?`;
      if (args.status) { sql += ' AND status = ?'; params.push(String(args.status)); }
      sql += ' ORDER BY created_at DESC LIMIT ?';
      params.push(limit);
      const rows = await all(ctx.env, sql, params);
      return txt({
        count: rows.length,
        items: rows,
        ...(rows.length ? {} : { message: '当前无订单记录（站点尚未开通付费下单，订单库为空表，未伪造任何数据）' }),
      });
    },
  },
  {
    name: 'museum_get_order',
    description: '按订单号查询订单详情与明细（只读）。',
    inputSchema: {
      type: 'object',
      properties: { order_id: { type: 'string' } },
      required: ['order_id'],
      additionalProperties: false,
    },
    scope: 'read:private',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx, args) => {
      const order = await first(
        ctx.env,
        `SELECT id, status, amount_cents, currency, item_summary, created_at, paid_at FROM orders WHERE id = ? AND user_id = ?`,
        [String(args.order_id), ctx.auth.user_id],
      );
      if (!order) throw toolErr(`未找到订单：${args.order_id}（当前账号下无此订单记录）`);
      const items = await all(ctx.env, `SELECT sku, title, qty, unit_price_cents FROM order_items WHERE order_id = ?`, [order.id]);
      return txt({ ...order, items });
    },
  },
  {
    name: 'museum_list_documents',
    description: '列出可调阅的文档（标题、slug、MIME、摘要）。',
    inputSchema: {
      type: 'object',
      properties: { keyword: { type: 'string' } },
      additionalProperties: false,
    },
    scope: 'read:public',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx, args) => {
      const params = [];
      let sql = 'SELECT slug, title, mime_type, summary, updated_at FROM documents';
      if (args.keyword) {
        sql += ' WHERE title LIKE ? OR summary LIKE ? OR slug LIKE ?';
        const kw = '%' + String(args.keyword) + '%';
        params.push(kw, kw, kw);
      }
      sql += ' ORDER BY updated_at DESC LIMIT 50';
      const rows = await all(ctx.env, sql, params);
      return txt(rows.length ? { count: rows.length, items: rows } : { count: 0, items: [], message: '当前无可调阅文档' });
    },
  },
  {
    name: 'museum_list_announcements',
    description: '查询站点公告。',
    inputSchema: {
      type: 'object',
      properties: { limit: { type: 'integer', maximum: 50 } },
      additionalProperties: false,
    },
    scope: 'read:public',
    annotations: { readOnlyHint: true, idempotentHint: true },
    run: async (ctx, args) => {
      const limit = clampInt(args.limit, 10, 1, 50);
      const rows = await all(ctx.env, `SELECT id, title, body, published_at FROM announcements ORDER BY published_at DESC LIMIT ?`, [limit]);
      return txt(rows.length ? { count: rows.length, items: rows } : { count: 0, items: [], message: '当前无公告' });
    },
  },
  /* ---- 以下为写入类，实现但不向三端授权（§7 说明） ---- */
  {
    name: 'museum_add_favorite',
    description: '收藏一架飞机（需 write:private）。',
    inputSchema: { type: 'object', properties: { aircraft_id: { type: 'string' } }, required: ['aircraft_id'], additionalProperties: false },
    scope: 'write:private',
    annotations: { readOnlyHint: false, idempotentHint: true },
    run: async (ctx, args) => {
      const ac = await first(ctx.env, 'SELECT id, model FROM aircraft WHERE id = ?', [String(args.aircraft_id)]);
      if (!ac) throw toolErr(`未找到机型：${args.aircraft_id}`);
      const mut = await favoritesMutate(ctx.env, ctx.auth, function (list) {
        if (list.indexOf(ac.id) < 0) { list.push(ac.id); return { list: list, changed: true }; }
        return { list: list, changed: false };
      });
      if (!mut.ok) throw toolErr('账号资料暂时读不到（' + mut.reason + '），收藏未写入，请稍后重试。');
      try { await run(ctx.env, 'INSERT OR REPLACE INTO favorites (user_id, aircraft_id) VALUES (?,?)', [uidOf(ctx.auth), ac.id]); } catch (e) { /* D1 只是镜像 */ }
      return txt({
        ok: true, aircraft_id: ac.id, model: ac.model, changed: mut.changed,
        total: mut.list.length, synced: mut.verified !== false, source: 'account-kv',
        message: '已写入账号收藏，网页端「我的收藏」立即可见。',
      });
    },
  },
  {
    name: 'museum_remove_favorite',
    description: '取消收藏（需 write:private）。',
    inputSchema: { type: 'object', properties: { aircraft_id: { type: 'string' } }, required: ['aircraft_id'], additionalProperties: false },
    scope: 'write:private',
    annotations: { readOnlyHint: false, destructiveHint: true },
    run: async (ctx, args) => {
      const aid = String(args.aircraft_id);
      const mut = await favoritesMutate(ctx.env, ctx.auth, function (list) {
        const i = list.indexOf(aid);
        if (i >= 0) { list.splice(i, 1); return { list: list, changed: true }; }
        return { list: list, changed: false };
      });
      if (!mut.ok) throw toolErr('账号资料暂时读不到（' + mut.reason + '），解绑收藏未生效，请稍后重试。');
      try { await run(ctx.env, 'DELETE FROM favorites WHERE user_id = ? AND aircraft_id = ?', [uidOf(ctx.auth), aid]); } catch (e) { /* D1 只是镜像 */ }
      try { await run(ctx.env, 'DELETE FROM favorites WHERE user_id = ? AND aircraft_id = ?', [ctx.auth.user_id, aid]); } catch (e) { /* 清掉旧 gc: 前缀残留 */ }
      return txt({ ok: true, aircraft_id: aid, removed: true, changed: mut.changed, total: mut.list.length, synced: mut.verified !== false, source: 'account-kv' });
    },
  },
  {
    name: 'museum_record_quiz',
    description: '记录一次 Quiz 作答（需 write:private）。',
    inputSchema: {
      type: 'object',
      properties: {
        quiz_id: { type: 'string' }, aircraft_id: { type: 'string' }, question: { type: 'string' },
        answer: { type: 'string' }, correct: { type: 'boolean' },
      },
      required: ['quiz_id', 'question', 'correct'],
      additionalProperties: false,
    },
    scope: 'write:private',
    annotations: { readOnlyHint: false },
    run: async (ctx, args) => {
      await run(
        ctx.env,
        `INSERT INTO quiz_attempts (user_id, quiz_id, aircraft_id, question, answer, correct) VALUES (?,?,?,?,?,?)`,
        [ctx.auth.user_id, String(args.quiz_id), args.aircraft_id ? String(args.aircraft_id) : null, String(args.question), args.answer ? String(args.answer) : null, args.correct ? 1 : 0],
      );
      return txt({ ok: true });
    },
  },
  {
    name: 'museum_submit_feedback',
    description: '提交建议/反馈，含 /no-reply/ 内测反馈（需 write:private）。',
    inputSchema: {
      type: 'object',
      properties: { source: { type: 'string' }, content: { type: 'string' } },
      required: ['source', 'content'],
      additionalProperties: false,
    },
    scope: 'write:private',
    annotations: { readOnlyHint: false },
    run: async (ctx, args) => {
      await run(ctx.env, 'INSERT INTO feedback (user_id, source, content) VALUES (?,?,?)', [ctx.auth.user_id, String(args.source), String(args.content)]);
      return txt({ ok: true });
    },
  },
  {
    name: 'museum_publish_announcement',
    description: '发布公告（需 admin）。',
    inputSchema: {
      type: 'object',
      properties: { title: { type: 'string' }, body: { type: 'string' } },
      required: ['title', 'body'],
      additionalProperties: false,
    },
    scope: 'admin',
    annotations: { readOnlyHint: false },
    run: async (ctx, args) => {
      await run(ctx.env, 'INSERT INTO announcements (title, body) VALUES (?,?)', [String(args.title), String(args.body)]);
      return txt({ ok: true });
    },
  },
  {
    name: 'museum_upsert_aircraft',
    description: '新增或更新机型资料（需 admin）。',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string' }, model: { type: 'string' }, manufacturer: { type: 'string' },
        airline_code: { type: 'string' }, country: { type: 'string' }, category: { type: 'string' },
        cruise_speed_kmh: { type: 'number' }, range_km: { type: 'number' }, capacity: { type: 'integer' },
        first_flight_year: { type: 'integer' }, description: { type: 'string' }, image_url: { type: 'string' },
      },
      required: ['id', 'model', 'category'],
      additionalProperties: false,
    },
    scope: 'admin',
    annotations: { readOnlyHint: false, idempotentHint: true },
    run: async (ctx, args) => {
      await run(
        ctx.env,
        `INSERT OR REPLACE INTO aircraft (id, model, manufacturer, airline_code, country, category, cruise_speed_kmh, range_km, capacity, first_flight_year, description, image_url, updated_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?, datetime('now'))`,
        [String(args.id), String(args.model), args.manufacturer || null, args.airline_code || null, args.country || null,
          String(args.category), args.cruise_speed_kmh ?? null, args.range_km ?? null, args.capacity ?? null,
          args.first_flight_year ?? null, args.description || null, args.image_url || null],
      );
      return txt({ ok: true, id: args.id });
    },
  },
];

const TOOL_MAP = new Map(TOOLS.map((t) => [t.name, t]));

function visibleTools(scopes) {
  return TOOLS.filter((t) => !t.scope || scopes.includes(t.scope)).map((t) => ({
    name: t.name,
    description: t.description,
    inputSchema: t.inputSchema,
    annotations: t.annotations || {},
  }));
}

/* ---------------- Resources（§7.1） ---------------- */
async function listResources(ctx) {
  const out = [
    { uri: 'museum://aircraft/index', name: '馆藏机型总索引', mimeType: 'text/markdown', description: '29 架馆藏机型清单与关键参数' },
  ];
  const docs = await all(ctx.env, 'SELECT slug, title, mime_type, summary FROM documents ORDER BY updated_at DESC LIMIT 50');
  for (const d of docs) {
    out.push({ uri: `museum://docs/${d.slug}`, name: d.title, mimeType: d.mime_type || 'text/markdown', description: d.summary || undefined });
  }
  const anns = await all(ctx.env, 'SELECT id, title, published_at FROM announcements ORDER BY published_at DESC LIMIT 20');
  for (const a of anns) {
    out.push({ uri: `museum://announcements/${a.id}`, name: a.title, mimeType: 'text/markdown', description: a.published_at });
  }
  const acs = await all(ctx.env, 'SELECT id, model FROM aircraft ORDER BY category, model LIMIT 100');
  for (const a of acs) {
    out.push({ uri: `museum://aircraft/${a.id}`, name: a.model, mimeType: 'text/markdown' });
  }
  return out;
}

function aircraftMarkdown(row, extra, airlines) {
  const L = [];
  L.push(`# ${row.model}`);
  L.push('');
  L.push(`- 机型 ID：\`${row.id}\``);
  if (extra && extra.code) L.push(`- 型号：${extra.code}`);
  if (row.manufacturer) L.push(`- 制造商：${row.manufacturer}`);
  if (row.category) L.push(`- 分类：${row.category}`);
  if (row.country) L.push(`- 国家/地区：${row.country}`);
  if (row.cruise_speed_kmh != null) L.push(`- 巡航速度：${row.cruise_speed_kmh} km/h`);
  if (row.range_km != null) L.push(`- 最大航程：${row.range_km} km`);
  if (row.capacity != null) L.push(`- 载客量：${row.capacity} 人`);
  if (row.first_flight_year) L.push(`- 首飞年份：${row.first_flight_year}`);
  if (airlines && airlines.length) L.push(`- 运营航司：${airlines.map((a) => a.name).join('、')}`);
  if (extra && Array.isArray(extra.tags) && extra.tags.length) L.push(`- 标签：${extra.tags.join('、')}`);
  L.push('');
  if (row.description) { L.push('## 简介'); L.push(''); L.push(row.description); L.push(''); }
  if (extra && extra.specsZh) {
    L.push('## 技术参数');
    L.push('');
    for (const [k, v] of Object.entries(extra.specsZh)) L.push(`- ${k}：${v}`);
    L.push('');
  }
  if (extra && extra.history) { L.push('## 研发历史'); L.push(''); L.push(extra.history); L.push(''); }
  if (extra && extra.tech) { L.push('## 技术特点'); L.push(''); L.push(extra.tech); L.push(''); }
  if (extra && extra.trivia) { L.push('## 趣闻'); L.push(''); L.push(extra.trivia); L.push(''); }
  L.push('---');
  L.push('来源：民航客机收藏馆（HENRY AVIATION MUSEUM）站内机型库');
  return L.join('\n');
}

async function readResource(ctx, uri) {
  const u = String(uri);
  if (!u.startsWith('museum://')) throw toolErr(`不支持的资源 URI：${u}`);
  const rest = u.slice('museum://'.length);
  const [kind, ...tail] = rest.split('/');
  const key = tail.join('/');

  if (kind === 'aircraft' && key === 'index') {
    const rows = await all(ctx.env, `SELECT id, model, category, range_km, capacity, cruise_speed_kmh FROM aircraft ORDER BY category, model`);
    const md = ['# 馆藏机型总索引', '', `共 ${rows.length} 架`, '', '| id | 机型 | 分类 | 巡航速度(km/h) | 航程(km) | 载客量 |', '| --- | --- | --- | --- | --- | --- |']
      .concat(rows.map((r) => `| ${r.id} | ${r.model} | ${r.category} | ${r.cruise_speed_kmh ?? '-'} | ${r.range_km ?? '-'} | ${r.capacity ?? '-'} |`))
      .join('\n');
    return { contents: [{ uri: u, mimeType: 'text/markdown', text: md }] };
  }
  if (kind === 'aircraft') {
    const row = await first(ctx.env, `SELECT ${AIRCRAFT_COLS}, a.extra_json FROM aircraft a WHERE a.id = ? OR a.model = ?`, [key, key]);
    if (!row) throw toolErr(`未找到机型资源：${key}`);
    let extra = null;
    try { extra = row.extra_json ? JSON.parse(row.extra_json) : null; } catch { extra = null; }
    const airlines = await all(
      ctx.env,
      `SELECT al.code, al.name FROM aircraft_airlines aa JOIN airlines al ON al.code = aa.airline_code WHERE aa.aircraft_id = ?`,
      [row.id],
    );
    return { contents: [{ uri: u, mimeType: 'text/markdown', text: aircraftMarkdown(row, extra, airlines) }] };
  }
  if (kind === 'docs') {
    const doc = await first(ctx.env, 'SELECT slug, title, mime_type, summary, body_text FROM documents WHERE slug = ?', [key]);
    if (!doc) throw toolErr(`未找到文档：${key}`);
    return { contents: [{ uri: u, mimeType: doc.mime_type || 'text/markdown', text: doc.body_text || doc.summary || '' }] };
  }
  if (kind === 'announcements') {
    const a = await first(ctx.env, 'SELECT id, title, body, published_at FROM announcements WHERE id = ?', [Number(key)]);
    if (!a) throw toolErr(`未找到公告：${key}`);
    return { contents: [{ uri: u, mimeType: 'text/markdown', text: `# ${a.title}\n\n${a.published_at || ''}\n\n${a.body}` }] };
  }
  throw toolErr(`未实现的资源类型：${kind}`);
}

/* ---------------- Prompts（§7.2 可选） ---------------- */
const PROMPTS = [
  {
    name: 'museum_weekly_report',
    description: '生成本周收藏与学习报告',
    arguments: [{ name: 'week', description: '周次或日期范围，可留空', required: false }],
  },
  {
    name: 'museum_curate_exhibition',
    description: '基于馆藏生成策展方案',
    arguments: [{ name: 'theme', description: '策展主题，例如“远程宽体客机”', required: true }],
  },
];

function promptMessages(name, args) {
  if (name === 'museum_weekly_report') {
    const w = args && args.week ? String(args.week) : '本周';
    return {
      description: '生成收藏与学习周报',
      messages: [{ role: 'user', content: { type: 'text', text: `请基于 henry-museum 的收藏、Quiz 与学习进度数据，生成${w}的收藏与学习报告，包含：收藏变化、错题知识点、下一步学习建议。` } }],
    };
  }
  if (name === 'museum_curate_exhibition') {
    const t = args && args.theme ? String(args.theme) : '民航客机';
    return {
      description: '生成策展方案',
      messages: [{ role: 'user', content: { type: 'text', text: `请以“${t}”为主题，从馆藏机型中挑选 5 架，输出展陈顺序、每架展签文案（60 字内）与看点说明。` } }],
    };
  }
  throw toolErr(`未实现的 prompt：${name}`);
}

/* ---------------- 审计日志（不记录 token / 订单明细） ---------------- */
async function audit(env, toolName, userId, ok, ms) {
  try {
    await run(env, 'INSERT INTO mcp_audit (tool_name, user_id, ok, duration_ms) VALUES (?,?,?,?)', [toolName, userId, ok ? 1 : 0, ms]);
  } catch { /* 审计失败不影响主流程 */ }
}

/* 接入审计：谁联通、用什么配置联通、成功还是失败（不记录 token 明文，只记指纹） */
async function logConn(env, row) {
  if (!env || !env.MUSEUM_DB) return;
  try {
    await run(env,
      'INSERT INTO mcp_conn_log (method, kind, status, http_status, error, client_name, client_version, protocol, user_agent, country, ip_hash, token_fp, token_label, user_id, session_key, duration_ms) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
      [row.method || '', row.kind || '', row.status || '', row.http_status || 200, (row.error || '').slice(0, 200),
       (row.client_name || '').slice(0, 60), (row.client_version || '').slice(0, 30), (row.protocol || '').slice(0, 20),
       (row.user_agent || '').slice(0, 300), (row.country || '').slice(0, 8), row.ip_hash || '',
       row.token_fp || '', (row.token_label || '').slice(0, 60), row.user_id || '', (row.session_key || '').slice(0, 120), row.duration_ms || 0]);
  } catch { /* 审计失败不影响主流程 */ }
}

const fire = (ctx, promise) => { try { ctx && ctx.waitUntil ? ctx.waitUntil(promise) : promise; } catch { /* ignore */ } };

/* ---------------- JSON-RPC 派发 ---------------- */
async function handleRpc(ctx, msg) {
  const { id, method } = msg;
  const params = msg.params || {};

  if (method === 'initialize') {
    const reqVer = params.protocolVersion;
    const protocolVersion = SUPPORTED_PROTOCOLS.includes(reqVer) ? reqVer : DEFAULT_PROTOCOL;
    const ci = params.clientInfo || {};
    const meta = ctx.meta || { ua: '', country: '', ipHash: '' };
    const cname = String(ci.name || uaClient(meta.ua)).slice(0, 60);
    if (ctx.meta) ctx.meta.client_name = cname;
    fire(ctx, logConn(ctx.env, {
      method: 'initialize', kind: 'connect', status: 'success', http_status: 200,
      client_name: cname, client_version: ci.version, protocol: protocolVersion,
      user_agent: meta.ua, country: meta.country, ip_hash: meta.ipHash,
      token_fp: ctx.auth.token_fp, token_label: ctx.auth.token_label, user_id: ctx.auth.user_id,
      session_key: cname + '@' + (meta.ipHash || 'na'),
    }));
    return rpcOk(id, {
      protocolVersion,
      capabilities: { tools: { listChanged: false }, resources: { subscribe: false, listChanged: false }, prompts: { listChanged: false } },
      serverInfo: { name: SERVER_NAME, version: SERVER_VERSION },
      instructions: '民航客机收藏馆（HENRY AVIATION MUSEUM）MCP 服务：查机型/航司/排行榜、学习与 Quiz 数据、收藏、订单（只读）、文档 Resources。数据来源站内机型库，订单库为空表时不返回编造数据。',
    });
  }
  if (method === 'ping') return rpcOk(id, {});
  if (method === 'tools/list') return rpcOk(id, { tools: visibleTools(ctx.auth.scopes) });

  if (method === 'tools/call') {
    const meta = ctx.meta || { ua: '', country: '', ipHash: '' };
    const name = params.name;
    const tool = TOOL_MAP.get(name);
    if (!tool) return rpcErr(id, -32602, `未知工具：${name}`);
    if (tool.scope && !ctx.auth.scopes.includes(tool.scope)) {
      return rpcOk(id, {
        content: [{ type: 'text', text: `缺少权限：需要 ${tool.scope}。当前已授权：${ctx.auth.scopes.join(', ') || '无'}` }],
        isError: true,
      });
    }
    const t0 = Date.now();
    const base = { method: name, kind: 'call', user_agent: meta.ua, country: meta.country, ip_hash: meta.ipHash,
      token_fp: ctx.auth.token_fp, token_label: ctx.auth.token_label, user_id: ctx.auth.user_id,
      client_name: ctx.meta.client_name || uaClient(meta.ua), session_key: (ctx.meta.client_name || uaClient(meta.ua)) + '@' + (meta.ipHash || 'na') };
    try {
      const result = await tool.run(ctx, params.arguments || {});
      const ms = Date.now() - t0;
      fire(ctx, audit(ctx.env, name, ctx.auth.user_id, true, ms));
      fire(ctx, logConn(ctx.env, Object.assign({}, base, { status: 'success', http_status: 200, duration_ms: ms })));
      return rpcOk(id, result);
    } catch (e) {
      const msgText = e && e.message ? e.message : '工具执行失败';
      const ms = Date.now() - t0;
      fire(ctx, audit(ctx.env, name, ctx.auth.user_id, false, ms));
      fire(ctx, logConn(ctx.env, Object.assign({}, base, { status: 'fail', http_status: 200, error: msgText, duration_ms: ms })));
      return rpcOk(id, { content: [{ type: 'text', text: msgText }], isError: true });
    }
  }

  if (method === 'resources/list') return rpcOk(id, { resources: await listResources(ctx) });
  if (method === 'resources/templates/list') {
    return rpcOk(id, {
      resourceTemplates: [
        { uriTemplate: 'museum://aircraft/{id}', name: '机型档案', mimeType: 'text/markdown' },
        { uriTemplate: 'museum://docs/{slug}', name: '文档正文', mimeType: 'text/markdown' },
        { uriTemplate: 'museum://announcements/{id}', name: '公告正文', mimeType: 'text/markdown' },
      ],
    });
  }
  if (method === 'resources/read') {
    try {
      const bad = ctx.auth.scopes.includes('read:public') || ctx.auth.scopes.includes('read:private');
      if (!bad) return rpcErr(id, -32001, '缺少权限：需要 read:public');
      return rpcOk(id, await readResource(ctx, params.uri));
    } catch (e) {
      return rpcErr(id, -32603, e && e.message ? e.message : '资源读取失败');
    }
  }
  if (method === 'prompts/list') return rpcOk(id, { prompts: PROMPTS });
  if (method === 'prompts/get') {
    try {
      const p = promptMessages(params.name, params.arguments || {});
      return rpcOk(id, p);
    } catch (e) {
      return rpcErr(id, -32602, e.message || '未知 prompt');
    }
  }
  return rpcErr(id, -32601, `不支持的方法：${method}`);
}

/* ---------------- 入口 ---------------- */
export async function onRequest(context) {
  const { request, env, waitUntil } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { Allow: 'POST, GET, OPTIONS' } });
  }

  const auth = await authenticate(request, env);
  const meta = await buildMeta(request);
  if (auth.error) {
    const cname = uaClient(meta.ua);
    fire({ waitUntil }, logConn(env, {
      method: 'authorize', kind: 'auth_fail', status: 'fail', http_status: 401, error: auth.error,
      client_name: cname, user_agent: meta.ua, country: meta.country, ip_hash: meta.ipHash,
      token_fp: auth.token_fp || '', token_label: auth.token_fp ? '未授权 token' : '未带 token',
      session_key: cname + '@' + (meta.ipHash || 'na'),
    }));
    return j({ jsonrpc: '2.0', id: null, error: { code: -32001, message: auth.error } }, 401, { 'WWW-Authenticate': 'Bearer' });
  }
  if (!env.MUSEUM_DB) {
    return j({ jsonrpc: '2.0', id: null, error: { code: -32603, message: '服务未就绪：缺少 D1 绑定 MUSEUM_DB' } }, 500);
  }

  if (request.method !== 'POST') {
    // 无状态服务不提供长连接 SSE 下行流
    return j({ jsonrpc: '2.0', id: null, error: { code: -32600, message: '本端点使用无状态 Streamable HTTP，请使用 POST 提交 JSON-RPC 请求' } }, 405, { Allow: 'POST, OPTIONS' });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return j(rpcErr(null, -32700, '解析失败：请求体必须是合法 JSON'), 400);
  }

  const ctx = { env, auth, waitUntil, meta: Object.assign({}, meta) };

  if (Array.isArray(body)) {
    const out = [];
    for (const m of body) {
      if (m && m.method && m.id === undefined) { await handleRpc(ctx, m); continue; }
      out.push(await handleRpc(ctx, m));
    }
    return j(out);
  }

  if (!body || typeof body !== 'object' || !body.method) {
    return j(rpcErr(body && body.id, -32600, '非法请求：缺少 method'), 400);
  }

  // 通知类（无 id）不返回响应体
  if (body.id === undefined) {
    await handleRpc(ctx, body);
    return new Response(null, { status: 202, headers: { 'Cache-Control': 'no-store' } });
  }

  const res = await handleRpc(ctx, body);
  return j(res);
}
