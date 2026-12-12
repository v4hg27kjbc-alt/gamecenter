/**
 * /api/user-quota —— 当前登录用户的每日配额与流量状态（只读）
 *
 * GET   /api/user-quota            返回今日配额上限、已用、剩余、人均流量份额
 * POST  /api/user-quota            动作 { action:'redeem', code, source } 用券增加今日流量
 *
 * 鉴权：Authorization: Bearer <账号 token> 或 X-Acct-Token
 * 数据：_lib/userquota.js（复用 AI_RATE_KV / NEWS_KV / SMS_KV）
 */

import { bindingHint } from './_lib/configcheck.js';
import { uidFromRequest, statusOf, redeemCouponTraffic, kvOf } from './_lib/userquota.js';

const KV_NAMES = ['AI_RATE_KV', 'NEWS_KV', 'SMS_KV'];

function cors(request) {
  const origin = (request && request.headers.get('origin')) || '*';
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Acct-Token',
    'Access-Control-Max-Age': '86400',
    'Cache-Control': 'no-store',
    Vary: 'Origin'
  };
}

function json(obj, status, request) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cors(request))
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(request) });

  if (!kvOf(env)) {
    return json({
      ok: false,
      error: 'not_configured',
      message: '配额存储未配置：需要 KV 绑定 ' + KV_NAMES.join(' / ') + ' 之一',
      hint: bindingHint(env, 'AI_RATE_KV'),
      needBindings: KV_NAMES
    }, 503, request);
  }

  const uid = await uidFromRequest(env, request);
  if (!uid) {
    return json({
      ok: false,
      error: 'login_required',
      message: '请先登录后查看个人配额',
      hint: '登录令牌无效或未携带；若服务端未配置 TOKEN_SECRET / AI_HASH_SALT，令牌无法校验'
    }, 401, request);
  }

  if (request.method === 'GET') {
    const st = await statusOf(env, uid);
    return json(Object.assign({ user: uid }, st), 200, request);
  }

  if (request.method === 'POST') {
    let body = {};
    try { body = await request.json(); } catch (e) { body = {}; }
    const action = String((body && body.action) || 'redeem');
    if (action !== 'redeem') {
      return json({ ok: false, error: 'unknown_action', message: '未知动作：' + action }, 400, request);
    }
    const r = await redeemCouponTraffic(env, uid, {
      code: body.code,
      kv: body.kv,
      op: body.op,
      quota: body.quota,
      source: body.source || 'user-redeem'
    });
    if (!r.ok) return json(r, 400, request);
    const st = await statusOf(env, uid);
    return json(Object.assign({ message: r.message }, st), 200, request);
  }

  return json({ ok: false, error: 'method_not_allowed', message: '仅支持 GET / POST' }, 405, request);
}
