/**
 * functions/_middleware.js —— 全局响应兜底（配置缺失自诊断）
 *
 * 目的：新接管的 Pages 项目常常「一个 KV 都没绑、一个变量都没配」，
 * 各接口虽然都返回失败了，但提示五花八门（kv_missing / kv_unavailable / 存储未配置…），
 * 前台看不出到底缺什么，只能到处猜。
 *
 * 这里在出口统一做一次兜底注入：
 *   凡是 /api/* 的 4xx/5xx JSON 响应，且错误码属于「未配置 / 缺绑定」一类，
 *   若正文没有 hint，则自动补上中文提示 + 缺失清单 + /api/config-check 链接。
 * 业务代码不需要改动，也不会覆盖各接口自己写的更精确的 hint。
 */

import { configCheck } from './api/_lib/configcheck.js';

const MISSING_CODE = /(not_configured|notconfigured|kv_missing|kv_unavailable|no_storage|binding_missing|admin_not_configured|missing_binding|config_missing)/i;

function isApiPath(pathname) {
  return /^\/api\//.test(pathname || '');
}

export async function onRequest(context) {
  const { request, next } = context;
  const resp = await next();

  let url;
  try { url = new URL(request.url); } catch (e) { return resp; }
  if (!isApiPath(url.pathname)) return resp;
  if (request.method === 'OPTIONS') return resp;
  if (resp.status < 400) return resp;

  const ctype = (resp.headers.get('content-type') || '').toLowerCase();
  if (ctype.indexOf('application/json') < 0) return resp;

  let body;
  try { body = await resp.clone().json(); } catch (e) { return resp; }
  if (!body || typeof body !== 'object') return resp;

  const code = String(body.error || body.code || body.err || '');
  if (!MISSING_CODE.test(code)) return resp;
  if (body.hint && String(body.hint).length > 8) return resp;

  let report = null;
  try { report = configCheck(context.env || {}); } catch (e) { report = null; }
  if (!report) return resp;

  body.hint = report.hint;
  body.needBindings = report.missing || [];
  if (report.optional && report.optional.length) body.optionalBindings = report.optional;
  body.configCheckUrl = '/api/config-check';
  if (!body.message || /^(存储未配置|服务端未绑定存储|该能力尚未完成配置)$/.test(String(body.message))) {
    /* missing 里是对象（含 code / label / hint），必须取 label 拼，直接 join 会打印成 [object Object] */
    var missNames = (report.missing || []).map(function (m) {
      return (m && typeof m === 'object') ? (m.label || m.code || '') : String(m || '');
    }).filter(Boolean);
    body.message = '当前部署缺少必要配置，功能暂不可用：' + (missNames.length ? missNames.join('、') : '请查看 /api/config-check');
  }

  const headers = new Headers(resp.headers);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  headers.set('X-Config-Missing', String((report.missing || []).length));
  return new Response(JSON.stringify(body), { status: resp.status, headers });
}
