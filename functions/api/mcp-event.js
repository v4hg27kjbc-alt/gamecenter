/**
 * 民航客机收藏馆 · MCP 接入行为上报
 * POST /api/mcp-event
 * body: { event: 'copy' | 'view', where: 'banner' | 'guide' | 'admin', item: '复制对象标识' }
 *
 * 用途：后台「MCP 接入」页统计——引导页被看过多少次、配置被复制多少次、从哪个入口复制。
 * 不采集任何身份信息；IP 只落 sha256 前 8 字节指纹。表：mcp_copy_log
 */

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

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

export async function onRequest(context) {
  const { request, env, waitUntil } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { Allow: 'POST, OPTIONS' } });
  }
  if (request.method !== 'POST') {
    return json({ ok: false, message: '仅支持 POST' }, 405);
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const ev = body && body.event;
  if (ev !== 'copy' && ev !== 'view') {
    return json({ ok: false, message: "event 只能是 copy 或 view" }, 400);
  }

  if (!env.MUSEUM_DB) {
    return json({ ok: true, stored: false, message: '未绑定 MUSEUM_DB，事件未落库' });
  }

  const where = String((body && body.where) || 'guide').slice(0, 16);
  const item = String((body && body.item) || '').slice(0, 80);
  const ua = request.headers.get('user-agent') || '';
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || '';
  const ipHash = ip ? await sha16(ip) : '';
  const country = (request.cf && request.cf.country) || '';

  const p = env.MUSEUM_DB
    .prepare('INSERT INTO mcp_copy_log (event, where_from, item, user_agent, ip_hash, country, session_key) VALUES (?,?,?,?,?,?,?)')
    .bind(ev, where, item, ua.slice(0, 300), ipHash, country, where + '@' + ipHash)
    .run();

  try {
    if (waitUntil) waitUntil(p); else await p;
  } catch {
    /* 统计失败不影响页面 */
  }

  return json({ ok: true, stored: true });
}
