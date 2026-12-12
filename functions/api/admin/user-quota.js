/**
 * /api/admin/user-quota —— 每用户每日配额的后台配置
 *
 * 需管理员口令：X-Admin-Token 或 Authorization: Bearer <ADMIN_TOKEN>
 *
 * GET  /api/admin/user-quota                        查看默认值 + 流量分配
 * GET  /api/admin/user-quota?action=user&uid=xxx    查看某用户当前配额与用量
 * POST /api/admin/user-quota?action=defaults        { kv, op, quota, trafficPool, paidMultiplier }
 * POST /api/admin/user-quota?action=override        { uid, kv, op, quota, paid, note }
 * POST /api/admin/user-quota?action=clear           { uid }
 *
 * 数据：_lib/userquota.js（复用 AI_RATE_KV / NEWS_KV / SMS_KV）
 */

import {
  ERR,
  ok,
  fail,
  methodNotAllowed,
  resolveCors,
  corsPreflight,
  readJsonBody,
  checkAdminToken
} from '../_lib/http.js';
import {
  defaultsOf,
  setDefaults,
  setOverride,
  clearOverride,
  statusOf,
  shareOfTraffic,
  kvOf
} from '../_lib/userquota.js';

const KV_NAMES = ['AI_RATE_KV', 'NEWS_KV', 'SMS_KV'];

function guard(context, methods) {
  const request = context.request;
  const env = context.env || {};
  const cors = resolveCors(request, env, { methods: methods || 'GET, POST, OPTIONS' });
  if (cors.hasOrigin && !cors.ok) {
    return { err: fail(ERR.FORBIDDEN_ORIGIN, '请求来源不在白名单内', 403, cors.headers) };
  }
  const auth = checkAdminToken(request, env);
  if (!auth.ok) return { err: fail(auth.reason, '需要管理员权限', 401, cors.headers) };
  if (!kvOf(env)) {
    return {
      err: fail(ERR.NOT_CONFIGURED, '配额存储未配置：需要 KV 绑定 ' + KV_NAMES.join(' / ') + ' 之一', 503, cors.headers, {
        hint: '请在 Pages 项目 Settings → Functions → KV namespace bindings 中绑定 ' + KV_NAMES.join(' 或 '),
        needBindings: KV_NAMES
      })
    };
  }
  return { env: env, headers: cors.headers };
}

export async function onRequestOptions(context) {
  return corsPreflight(context.request, context.env, { methods: 'GET, POST, OPTIONS' });
}

export async function onRequestGet(context) {
  const g = guard(context);
  if (g.err) return g.err;
  try {
    const url = new URL(context.request.url);
    const action = url.searchParams.get('action') || 'defaults';
    if (action === 'user') {
      const uid = (url.searchParams.get('uid') || '').trim();
      if (!uid) return fail('bad_uid', '缺少用户标识 uid', 400, g.headers);
      const st = await statusOf(g.env, uid);
      return ok(st, g.headers);
    }
    const d = await defaultsOf(g.env);
    const traffic = await shareOfTraffic(g.env);
    return ok({
      defaults: d,
      traffic: traffic,
      hint: '默认值可用 POST action=defaults 修改；单用户可用 action=override 覆盖（支持 paid 标记为付费用户，自动按倍数提额）'
    }, g.headers);
  } catch (e) {
    return fail('internal_error', String((e && e.message) || e).slice(0, 200), 500, g.headers);
  }
}

export async function onRequestPost(context) {
  const g = guard(context);
  if (g.err) return g.err;
  const url = new URL(context.request.url);
  let body = {};
  try {
    /* readJsonBody 返回的是 { ok, data, body } 信封，不是请求体本身，必须取 data */
    const rb = await readJsonBody(context.request);
    if (rb && rb.ok && rb.data && typeof rb.data === 'object') body = rb.data;
  } catch (e) {
    body = {};
  }
  body = body || {};
  /* action 兼容 query（GET 风格）与 body（后台面板 POST 风格） */
  const action = String(body.action || url.searchParams.get('action') || 'defaults');
  try {
    if (action === 'defaults') {
      const r = await setDefaults(g.env, body);
      if (!r.ok) return fail(r.code || 'kv_write_failed', r.message || '写入失败', 503, g.headers);
      return ok(r, g.headers);
    }
    if (action === 'override') {
      const r = await setOverride(g.env, body.uid, body);
      if (!r.ok) return fail(r.code || 'kv_write_failed', r.message || '写入失败', 400, g.headers);
      return ok(r, g.headers);
    }
    if (action === 'clear') {
      const r = await clearOverride(g.env, body.uid);
      if (!r.ok) return fail(r.code || 'kv_delete_failed', r.message || '删除失败', 400, g.headers);
      return ok(r, g.headers);
    }
    return fail('unknown_action', '未知动作：' + action, 400, g.headers);
  } catch (e) {
    return fail('internal_error', String((e && e.message) || e).slice(0, 200), 500, g.headers);
  }
}

export async function onRequest(context) {
  if (context.request.method === 'OPTIONS') return onRequestOptions(context);
  if (context.request.method === 'GET') return onRequestGet(context);
  if (context.request.method === 'POST') return onRequestPost(context);
  return methodNotAllowed(['GET', 'POST', 'OPTIONS'], resolveCors(context.request, context.env, { methods: 'GET, POST, OPTIONS' }).headers);
}
