/**
 * /api/ai-entries —— 全站 AI 入口登记与开关（后台可管理，前端按开关隐藏/显示）
 *
 * 设计要点：
 *   - 全站 AI 统一使用 kimi-k2.6，本接口只管「入口显隐」，不涉及模型选择。
 *   - GET  公开：返回合并内置默认项后的完整清单（real 生效值）。
 *   - POST 需要 X-Admin-Token（与后台共用 ADMIN_TOKEN）：全量覆盖保存。
 *   - 存储：优先 NEWS_KV，回落 AI_CACHE_KV / SMS_KV；KV 缺失时退化为内置默认值。
 *   - 内置项不可被彻底删除：远端只存「覆盖值」，未出现的 id 仍以内置默认返回。
 */

const KEY = 'ai:entries:v1';

const DEFAULT_ENTRIES = [
  { id: 'chat', name: 'AI 对话框', selector: '#gcChatFab, #gcChatBtn, [data-ai-entry="chat"]', enabled: true, model: 'kimi-k2.6', note: '首页右下角 AI 对话框入口' },
  { id: 'byok', name: '自带 Key 对话', selector: '[data-ai-entry="byok"], #byokEntry', enabled: true, model: 'kimi-k2.6', note: '用户自带 Key 的对话入口' },
  { id: 'photo-ai', name: '拍照识机', selector: '[data-ai-entry="photo"], #photoAiBtn', enabled: true, model: 'kimi-k2.6', note: '图片识别 / 拍照识机入口' },
  { id: 'multimodal', name: '多模态识别', selector: '[data-ai-entry="multimodal"]', enabled: true, model: 'kimi-k2.6', note: '图片多模态分析入口' },
  { id: 'model-health', name: '模型体检', selector: '[data-ai-entry="health"], #modelHealthBtn', enabled: true, model: 'kimi-k2.6', note: '模型可用性体检入口' },
  { id: 'guide', name: 'AI 引导条', selector: '[data-ai-entry="guide"]', enabled: true, model: 'kimi-k2.6', note: '页面内 AI 引导提示条' }
];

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

function normEntry(e, base) {
  const src = Object.assign({}, base || {}, e || {});
  return {
    id: String(src.id || '').trim().slice(0, 48),
    name: String(src.name || '').trim().slice(0, 60),
    selector: String(src.selector || '').trim().slice(0, 300),
    enabled: src.enabled !== false,
    model: 'kimi-k2.6',
    note: String(src.note || '').slice(0, 200)
  };
}

/** 内置默认 + 远端覆盖 => 生效清单 */
function merged(remote, removedIds) {
  const map = {};
  DEFAULT_ENTRIES.forEach(function (d) { map[d.id] = normEntry(d); });
  const byId = {};
  (remote || []).forEach(function (e) { if (e && e.id) byId[e.id] = e; });
  Object.keys(byId).forEach(function (id) { map[id] = normEntry(byId[id], map[id]); });
  (removedIds || []).forEach(function (id) { delete map[id]; });
  return Object.keys(map).map(function (id) { return map[id]; });
}

async function readState(env) {
  const kv = kvOf(env);
  if (!kv) return { entries: merged([], []), updatedAt: '' };
  let st = null;
  try { st = await kv.get(KEY, 'json'); } catch (e) { st = null; }
  const remote = (st && st.entries) || [];
  const removed = (st && st.removed) || [];
  return { entries: merged(remote, removed), updatedAt: (st && st.updatedAt) || '' };
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: cors() });
}

export async function onRequestGet(context) {
  const state = await readState(context.env);
  return json({ ok: true, entries: state.entries, updatedAt: state.updatedAt, model: 'kimi-k2.6' });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const expect = (env && env.ADMIN_TOKEN) || '';
  const token = (request.headers.get('X-Admin-Token') || '').trim();
  if (!expect || token !== expect) return json({ ok: false, error: 'unauthorized', hint: '无后台访问权限' }, 401);

  let body = null;
  try { body = await request.json(); } catch (e) { body = null; }
  if (!body || !Array.isArray(body.entries)) return json({ ok: false, error: 'bad_body', hint: '需要 entries 数组' }, 400);
  if (body.entries.length > 200) return json({ ok: false, error: 'too_many', hint: '入口数量过多' }, 400);

  const kv = kvOf(env);
  if (!kv) return json({ ok: false, error: 'kv_missing', hint: '未绑定可用的 KV，无法保存' }, 503);

  const seen = {};
  const entries = [];
  for (const raw of body.entries) {
    const e = normEntry(raw);
    if (!e.id || seen[e.id]) continue;
    seen[e.id] = 1;
    entries.push(e);
  }

  const builtinIds = DEFAULT_ENTRIES.map(function (d) { return d.id; });
  const removed = builtinIds.filter(function (id) { return !seen[id]; });
  const now = new Date().toISOString();

  try {
    await kv.put(KEY, JSON.stringify({ entries: entries, removed: removed, updatedAt: now }));
  } catch (e) {
    return json({ ok: false, error: 'kv_write_failed', hint: 'KV 写入失败，请稍后重试' }, 503);
  }

  const state = await readState(env);
  return json({ ok: true, entries: state.entries, updatedAt: state.updatedAt });
}
