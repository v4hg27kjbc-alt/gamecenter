/**
 * 聊天记录云端保存接口（登录用户专用）
 *
 * 存储：KV（SMS_KV / NEWS_KV / AI_RATE_KV 兼容）
 *   chat:<uid>:<convId>   单条会话正文（JSON，带 TTL）
 *   chat:idx:<uid>        会话索引（活跃会话最多 10 个，超出按最久未使用回收）
 *
 * 鉴权：请求头 Authorization: Bearer <账号 token> 或 X-Acct-Token
 *   token 格式 v1.<payload>.<sig>，与 /api/account 登录下发的 token 一致
 *   归属校验：所有键都以 uid 为前缀，越权访问他人 convId 必然 not_found
 *
 * 动作（POST body.action）：
 *   save  {convId?, title, messages}      新建/覆盖保存，返回 convId
 *   list  {limit?}                         列出会话索引（不含正文）
 *   get   {convId}                         读取单条会话正文
 *   del   {convId}                         删除单条会话
 *   clear                                  清空该用户全部云端会话
 *
 * 兼容性说明：get 早期版本直接返回裸记录（没有 ok 字段），前端判断 d.ok 后
 * 会误报「该会话不存在或已删除」。现在统一返回 { ok:true, ...record }。
 */

import { bindingHint } from './_lib/configcheck.js';
import { checkAndConsume as consumeUserQuota } from './_lib/userquota.js';

const KV_NAMES = ['SMS_KV', 'NEWS_KV', 'AI_RATE_KV'];
const MAX_ACTIVE = 10;                 // 每个用户最多保留的活跃对话数
const MAX_MESSAGES = 200;
const MAX_BYTES = 900 * 1024;
const CHAT_TTL = 60 * 60 * 24 * 90;    // 90 天无写入自动过期
const IDX_TTL = 60 * 60 * 24 * 180;    // 索引保留更久，便于回收提示

export async function onRequest(context) {
  try {
    return await handle(context);
  } catch (e) {
    return json({ ok: false, error: 'internal_error', message: String((e && e.message) || e).slice(0, 200) }, 500, context && context.request);
  }
}

function corsHeaders(request) {
  const origin = (request && request.headers.get('origin')) || '*';
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Acct-Token',
    'Access-Control-Max-Age': '86400',
    'Cache-Control': 'no-store',
    Vary: 'Origin'
  };
}

function json(obj, status, request) {
  const h = request ? corsHeaders(request) : { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, h)
  });
}

function kvOf(env) {
  if (!env) return null;
  for (const n of KV_NAMES) {
    if (env[n] && typeof env[n].get === 'function') return env[n];
  }
  return null;
}

function b64uToStr(str) {
  const s = String(str).replace(/-/g, '+').replace(/_/g, '/');
  const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
  const bin = atob(s + pad);
  let out = '';
  for (let i = 0; i < bin.length; i++) out += '%' + ('00' + bin.charCodeAt(i).toString(16)).slice(-2);
  return decodeURIComponent(out);
}

async function uidOf(env, request) {
  const auth = request.headers.get('authorization') || '';
  const token = (request.headers.get('x-acct-token') || auth.replace(/^Bearer\s+/i, '') || '').trim();
  if (!token) return '';
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return '';
  const secret = (env && (env.TOKEN_SECRET || env.AI_HASH_SALT)) || 'gc-account-fallback-secret-v1';
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(parts[1]));
  const bytes = new Uint8Array(sigBuf);
  let str = '';
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
  const expect = btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  if (expect !== parts[2]) return '';
  let payload;
  try {
    payload = JSON.parse(b64uToStr(parts[1]));
  } catch (e) {
    return '';
  }
  if (!payload || !payload.u) return '';
  if (payload.e && payload.e < Math.floor(Date.now() / 1000)) return '';
  return String(payload.u);
}

function safeConvId(v) {
  const s = String(v || '').trim();
  if (!s) return '';
  if (!/^[A-Za-z0-9_-]{4,64}$/.test(s)) return '';
  return s;
}

function newConvId() {
  const t = Date.now().toString(36);
  const r = Math.random().toString(36).slice(2, 8);
  return 'c' + t + r;
}

async function readIndex(kv, uid) {
  try {
    const raw = await kv.get('chat:idx:' + uid);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function sortByRecent(list) {
  return list.slice().sort((a, b) => {
    const x = Date.parse((a && (a.lastUsedAt || a.updatedAt)) || '') || 0;
    const y = Date.parse((b && (b.lastUsedAt || b.updatedAt)) || '') || 0;
    return y - x;
  });
}

async function writeIndex(kv, uid, arr) {
  const list = sortByRecent(arr.filter(x => x && x.convId)).slice(0, MAX_ACTIVE);
  try {
    await kv.put('chat:idx:' + uid, JSON.stringify(list), { expirationTtl: IDX_TTL });
  } catch (e) {
    await kv.put('chat:idx:' + uid, JSON.stringify(list));
  }
  return list;
}

function trimMessages(messages) {
  if (!Array.isArray(messages)) return [];
  return messages.slice(-MAX_MESSAGES).map(function (m) {
    if (!m || typeof m !== 'object') return null;
    const role = String(m.role || 'user');
    let content = m.content;
    if (Array.isArray(content)) {
      content = content.map(function (part) {
        if (!part || typeof part !== 'object') return part;
        const out = { type: String(part.type || 'text') };
        if (part.text !== undefined) out.text = String(part.text).slice(0, 20000);
        if (part.image_url !== undefined) out.image_url = part.image_url;
        return out;
      }).slice(0, 20);
    } else {
      content = String(content == null ? '' : content).slice(0, 20000);
    }
    return { role: role, content: content };
  }).filter(Boolean);
}

/* 写入正文：带 TTL，失败时降级为不带 TTL 再写一次 */
async function putBody(kv, key, payload) {
  try {
    await kv.put(key, payload, { expirationTtl: CHAT_TTL });
    return true;
  } catch (e) {
    try {
      await kv.put(key, payload);
      return true;
    } catch (e2) {
      return false;
    }
  }
}

async function handle(context) {
  const { request, env } = context;
  const hd = corsHeaders(request);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: hd });
  if (request.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405, request);

  const kv = kvOf(env);
  if (!kv) {
    /* 明确告知缺的是哪个绑定，而不是笼统的"读取失败" */
    return json({
      ok: false,
      error: 'not_configured',
      message: '云端聊天记录未配置：需要 KV 绑定 ' + KV_NAMES.join(' / ') + ' 之一',
      hint: bindingHint(env, 'NEWS_KV'),
      needBindings: KV_NAMES
    }, 503, request);
  }

  const uid = await uidOf(env, request);
  if (!uid) {
    return json({
      ok: false,
      error: 'login_required',
      message: '请先登录后再使用云端聊天记录',
      hint: '登录令牌无效或未携带：请重新登录；若服务端未配置 TOKEN_SECRET / AI_HASH_SALT，登录令牌无法校验'
    }, 401, request);
  }

  let body = {};
  try {
    body = await request.json();
  } catch (e) {
    body = {};
  }
  const action = String((body && body.action) || 'list');

  if (action === 'list') {
    const idx = sortByRecent(await readIndex(kv, uid));
    const limit = Math.max(1, Math.min(MAX_ACTIVE, Number(body.limit) || MAX_ACTIVE));
    return json({
      ok: true,
      total: idx.length,
      max: MAX_ACTIVE,
      sessions: idx.slice(0, limit),
      hint: idx.length >= MAX_ACTIVE
        ? ('当前已保留 ' + MAX_ACTIVE + ' 个活跃对话（上限），继续新建对话时将自动回收最久未使用的一个')
        : ''
    }, 200, request);
  }

  if (action === 'save') {
    /* 每用户每日 KV / 操作次数配额：写入前判断，超限直接拒绝，不做先写后判 */
    const uq = await consumeUserQuota(env, uid, { kv: 6, op: 1, quota: 0, action: 'chat_save' });
    if (!uq.ok) {
      return json({
        ok: false,
        error: uq.code || 'user_quota_exceeded',
        message: uq.message || '今日配额已用完',
        hint: uq.hint || '',
        exceeded: uq.exceeded || '',
        remaining: uq.remaining || null,
        day: uq.day || ''
      }, uq.code === 'not_configured' ? 503 : 429, request);
    }
    const title = String((body && body.title) || '未命名对话').slice(0, 60);
    const messages = trimMessages(body && body.messages);
    if (!messages.length) return json({ ok: false, error: 'empty_messages', message: '没有可保存的消息' }, 400, request);

    let idx = sortByRecent(await readIndex(kv, uid));
    let convId = safeConvId(body && body.convId);
    let isNew = !convId || !idx.some(x => x && x.convId === convId);
    const evicted = [];

    if (isNew) {
      convId = convId || newConvId();
      /* 写入前先判断活跃会话上限，超限的按最久未使用顺序回收（避免先写后判） */
      while (idx.length >= MAX_ACTIVE) {
        const victim = idx[idx.length - 1];
        idx = idx.slice(0, -1);
        if (victim && victim.convId) {
          try { await kv.delete('chat:' + uid + ':' + victim.convId); } catch (e) { /* 忽略 */ }
          evicted.push({ convId: victim.convId, title: victim.title || '' });
        } else {
          break;
        }
      }
    }

    const nowIso = new Date().toISOString();
    const record = {
      convId: convId,
      title: title,
      messages: messages,
      count: messages.length,
      updatedAt: nowIso,
      lastUsedAt: nowIso,
      size: 0
    };
    const payload = JSON.stringify(record);
    if (payload.length > MAX_BYTES) {
      return json({ ok: false, error: 'too_large', message: '对话内容过长，建议新建会话后再保存' }, 413, request);
    }
    const written = await putBody(kv, 'chat:' + uid + ':' + convId, payload);
    if (!written) {
      return json({
        ok: false,
        error: 'kv_write_failed',
        message: '会话正文写入失败：KV 写入被拒绝',
        hint: bindingHint(env, 'NEWS_KV')
      }, 503, request);
    }

    const entry = { convId: convId, title: title, count: messages.length, updatedAt: nowIso, lastUsedAt: nowIso };
    idx = [entry].concat(idx.filter(x => x && x.convId !== convId));
    const list = await writeIndex(kv, uid, idx);

    return json({
      ok: true,
      convId: convId,
      title: title,
      count: messages.length,
      renewed: !isNew,
      total: list.length,
      max: MAX_ACTIVE,
      evicted: evicted,
      hint: evicted.length
        ? ('活跃对话已达上限 ' + MAX_ACTIVE + ' 个，已自动回收最久未使用的对话「' + (evicted[0].title || evicted[0].convId) + '」')
        : ''
    }, 200, request);
  }

  if (action === 'get') {
    const convId = safeConvId(body && body.convId);
    if (!convId) return json({ ok: false, error: 'bad_conv_id', message: '会话标识不合法' }, 400, request);
    const raw = await kv.get('chat:' + uid + ':' + convId);
    if (!raw) {
      return json({
        ok: false,
        error: 'not_found',
        message: '该会话不存在或已被回收',
        hint: '每个用户最多保留 ' + MAX_ACTIVE + ' 个活跃对话，超出上限或超过 90 天未使用会自动回收'
      }, 404, request);
    }
    let record;
    try {
      record = JSON.parse(raw);
    } catch (e) {
      record = null;
    }
    if (!record) {
      return json({ ok: false, error: 'bad_record', message: '会话数据损坏，无法读取' }, 500, request);
    }
    const messages = Array.isArray(record.messages) ? record.messages : [];
    /* 读取即更新"最近使用"，供 LRU 回收排序 */
    try {
      const idx = await readIndex(kv, uid);
      const next = idx.map(x => (x && x.convId === convId)
        ? Object.assign({}, x, { lastUsedAt: new Date().toISOString() })
        : x);
      await writeIndex(kv, uid, next);
    } catch (e) { /* 索引更新失败不影响读取 */ }

    return json({
      ok: true,
      convId: convId,
      title: record.title || '未命名对话',
      messages: messages,
      count: messages.length,
      updatedAt: record.updatedAt || '',
      lastUsedAt: record.lastUsedAt || record.updatedAt || ''
    }, 200, request);
  }

  if (action === 'del') {
    const convId = safeConvId(body && body.convId);
    if (!convId) return json({ ok: false, error: 'bad_conv_id' }, 400, request);
    try { await kv.delete('chat:' + uid + ':' + convId); } catch (e) { /* 忽略 */ }
    const idx = await readIndex(kv, uid);
    const list = await writeIndex(kv, uid, idx.filter(x => x && x.convId !== convId));
    return json({ ok: true, deleted: convId, total: list.length, max: MAX_ACTIVE }, 200, request);
  }

  if (action === 'clear') {
    const idx = await readIndex(kv, uid);
    for (const o of idx) {
      if (o && o.convId) {
        try { await kv.delete('chat:' + uid + ':' + o.convId); } catch (e) { /* 忽略 */ }
      }
    }
    await writeIndex(kv, uid, []);
    return json({ ok: true, cleared: idx.length }, 200, request);
  }

  return json({ ok: false, error: 'unknown_action', message: '未知动作：' + action }, 400, request);
}
