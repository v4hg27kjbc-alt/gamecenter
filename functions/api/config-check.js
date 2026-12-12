/**
 * GET /api/config-check —— 配置自检（无需鉴权）
 *
 * 用途：新建 Pages 项目未配 KV 绑定 / Secret 时，前台一站式看到「缺了什么、缺了会怎样、去哪里配」。
 * 安全：只返回布尔值与变量名，绝不返回密钥内容。
 *
 * 返回：
 *   { ok, config: { ok, missing[], optional[], present{}, hint, checkedAt }, hint }
 *   ok=false 表示存在必需配置缺失（HTTP 仍为 200，便于前端统一处理）
 */

import { ok, withSecurity, methodNotAllowed, resolveCors } from './_lib/http.js';
import { configCheck } from './_lib/configcheck.js';

function baseHeaders(context) {
  var h = Object.assign({ 'Cache-Control': 'no-store' }, withSecurity({}));
  return Object.assign(h, resolveCors(context.request, context.env));
}

export async function onRequestGet(context) {
  var report = configCheck(context.env);
  return ok({
    config: report,
    missing: report.missing.map(function (m) { return m.code; }),
    hint: report.hint
  }, baseHeaders(context));
}

export async function onRequestOptions(context) {
  return new Response(null, { status: 204, headers: baseHeaders(context) });
}

export async function onRequest(context) {
  var m = context.request.method;
  if (m === 'OPTIONS') return onRequestOptions(context);
  if (m === 'GET' || m === 'HEAD') return onRequestGet(context);
  return methodNotAllowed('GET, OPTIONS', baseHeaders(context));
}
