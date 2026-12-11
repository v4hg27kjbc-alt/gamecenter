/**
 * /api/data-saver —— 全站省流（流量管理）全局开关，只在后台配置，前端静默执行
 *
 * 设计要点：
 *   - 归属：省流开关从「前端用户可点」改为「主站后台统一配置」，访客无入口、不可自行开启。
 *   - GET  公开：返回当前生效配置，前端页面启动时静默读取（不渲染任何 UI）。
 *   - POST 需要 X-Admin-Token（与后台共用 ADMIN_TOKEN），沿用 /api/ai-entries 的鉴权风格。
 *   - 存储：优先 NEWS_KV，回落 AI_CACHE_KV / SMS_KV；KV 缺失时 GET 返回默认值并标记 kvBound=false。
 *   - 配置语义：
 *       enabled  是否全站启用省流
 *       batchMs  只读 /api/* 请求的批量合并窗口（100–3000 毫秒）
 *       scope    固定 api-get：只合并只读 GET，不改写任何写操作
 *       note     后台备注
 */

const KEY = 'site:data-saver:v1';

const DEFAULTS = {
  enabled: false,
  batchMs: 600,
  scope: 'api-get',
  note: ''
};

function cors() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Token',
    'Access-Control-Max-Age': '86400'
  };
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, cors())
  });
}

function kvOf(env) {
  return (env && (env.NEWS_KV || env.AI_CACHE_KV || env.SMS_KV)) || null;
}

function normConfig(src) {
  const s = Object.assign({}, DEFAULTS, src || {});
  let ms = parseInt(s.batchMs, 10);
  if (!isFinite(ms)) ms = DEFAULTS.batchMs;
  ms = Math.min(3000, Math.max(100, ms));
  return {
    enabled: s.enabled === true || s.enabled === 'true' || s.enabled === 1,
    batchMs: ms,
    scope: 'api-get',
    note: String(s.note || '').slice(0, 200),
    updatedAt: String(s.updatedAt || ''),
    updatedBy: String(s.updatedBy || '')
  };
}

async function readState(env) {
  const kv = kvOf(env);
  if (!kv) return { config: normConfig(DEFAULTS), updatedAt: '', kvBound: false };
  let st = null;
  try { st = await kv.get(KEY, 'json'); } catch (e) { st = null; }
  const config = normConfig(st || DEFAULTS);
  return { config: config, updatedAt: config.updatedAt, kvBound: true };
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: cors() });
}

export async function onRequestGet(context) {
  const state = await readState(context.env);
  return json({
    ok: true,
    config: state.config,
    updatedAt: state.updatedAt,
    kvBound: state.kvBound,
    key: KEY
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const expect = (env && env.ADMIN_TOKEN) || '';
  const token = (request.headers.get('X-Admin-Token') || '').trim();
  if (!expect || token !== expect) return json({ ok: false, error: 'unauthorized', hint: '无后台访问权限' }, 401);

  let body = null;
  try { body = await request.json(); } catch (e) { body = null; }
  if (!body || typeof body !== 'object') return json({ ok: false, error: 'bad_body', hint: '需要 JSON 配置对象' }, 400);
  if (body.enabled === undefined) return json({ ok: false, error: 'bad_body', hint: '需要 enabled 字段' }, 400);

  const kv = kvOf(env);
  if (!kv) return json({ ok: false, error: 'kv_missing', hint: '未绑定可用的 KV，无法保存' }, 503);

  const now = new Date().toISOString();
  const saved = normConfig({
    enabled: body.enabled,
    batchMs: body.batchMs,
    note: body.note,
    updatedAt: now,
    updatedBy: 'admin'
  });

  try {
    await kv.put(KEY, JSON.stringify(saved));
  } catch (e) {
    return json({ ok: false, error: 'kv_write_failed', hint: 'KV 写入失败，请稍后重试' }, 503);
  }

  const state = await readState(env);
  return json({ ok: true, config: state.config, updatedAt: state.updatedAt, kvBound: state.kvBound, key: KEY });
}
