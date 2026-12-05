// /api/news —— 航空快讯后端聚合代理
// 取代浏览器直连 rss2json.com（该服务已对公共匿名调用限流/拒服），由边缘节点直抓 RSS 并归一化。
// 返回结构与 rss2json 兼容：{ status:'ok', items:[{title,link,pubDate,description,...}] }
// 缓存：NEWS_KV 5 分钟；KV 不可用时退化为直抓。

const FEEDS = [
  // 活跃日更源（按更新频率排序，前四个每天均有新稿）
  { url: 'https://simpleflying.com/feed', lang: 'en' },
  { url: 'https://www.aerotime.aero/feed', lang: 'en' },
  { url: 'https://airlinegeeks.com/feed/', lang: 'en' },
  { url: 'https://www.aviation24.be/feed/', lang: 'en' },
  // 原有源保留为补充（更新不规律，陈旧条目由 MAX_AGE_DAYS 过滤）
  { url: 'https://aviationweek.com/rss.xml', lang: 'en' },
  { url: 'https://news.google.com/rss/search?q=%E8%88%AA%E7%A9%BA+OR+%E6%B0%91%E8%88%AA+OR+C919&hl=zh-CN&gl=CN&ceid=CN:zh-Hans', lang: 'zh' }
];

const CACHE_KEY = 'news:feed:v4';
const CACHE_TTL = 300;
// 陈旧条目过滤：超过该天数的旧闻不再进入航空快讯（历史源会返回数年前的文章）
const MAX_AGE_DAYS = 30;

function json(data, status, extraHeaders) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=240'
    }, extraHeaders || {})
  });
}

function stripTags(s) {
  return String(s || '')
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function pick(block, tags) {
  for (var i = 0; i < tags.length; i++) {
    var re = new RegExp('<' + tags[i] + '[^>]*>([\\s\\S]*?)</' + tags[i] + '>', 'i');
    var m = block.match(re);
    if (m && m[1]) return m[1];
  }
  return '';
}

function pickAttr(block, tag, attr) {
  var re = new RegExp('<' + tag + '[^>]*\\b' + attr + '\\s*=\\s*["\']([^"\']+)["\']', 'i');
  var m = block.match(re);
  return m ? m[1] : '';
}

function parseFeed(xml, lang) {
  var out = [];
  if (!xml) return out;
  var blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  for (var i = 0; i < blocks.length && out.length < 20; i++) {
    var b = blocks[i];
    var title = stripTags(pick(b, ['title']));
    var link = stripTags(pick(b, ['link']));
    if (!link) link = pickAttr(b, 'link', 'href');
    var desc = stripTags(pick(b, ['description', 'summary', 'content:encoded', 'content']));
    var date = stripTags(pick(b, ['pubDate', 'published', 'updated', 'dc:date']));
    if (!title || !link) continue;
    var ts = Date.parse(date);
    out.push({
      title: title,
      link: link,
      pubDate: isNaN(ts) ? new Date().toISOString() : new Date(ts).toISOString(),
      description: desc.slice(0, 400),
      lang: lang
    });
  }
  return out;
}

async function fetchFeed(feed) {
  try {
    var ctl = new AbortController();
    var timer = setTimeout(function () { ctl.abort(); }, 9000);
    var res = await fetch(feed.url, {
      signal: ctl.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; GCNewsBot/1.0; +https://henry126923.pages.dev)',
        'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*'
      },
      cf: { cacheTtl: 120, cacheEverything: true }
    });
    clearTimeout(timer);
    if (!res.ok) return { ok: false, source: feed.url, status: res.status, items: [] };
    var xml = await res.text();
    var items = parseFeed(xml, feed.lang);
    return { ok: items.length > 0, source: feed.url, status: res.status, items: items };
  } catch (e) {
    return { ok: false, source: feed.url, error: String((e && e.message) || e), items: [] };
  }
}

export async function onRequestGet(context) {
  const { env, request } = context;
  const url = new URL(request.url);
  const force = url.searchParams.get('refresh') === '1';

  var cache = null;
  try {
    if (env.NEWS_KV && !force) {
      var cached = await env.NEWS_KV.get(CACHE_KEY, { type: 'json' });
      if (cached && cached.items && cached.items.length) cache = cached;
    }
  } catch (e) {}

  if (cache) {
    return json({
      status: 'ok',
      source: 'kv-cache',
      cachedAt: cache.cachedAt,
      total: cache.items.length,
      items: cache.items
    }, 200, { 'X-GC-News': 'kv-cache' });
  }

  const results = await Promise.allSettled(FEEDS.map(fetchFeed));
  var all = [];
  var diag = [];
  results.forEach(function (r) {
    if (r.status === 'fulfilled') {
      diag.push({ source: r.value.source, ok: r.value.ok, count: (r.value.items || []).length, status: r.value.status || null, error: r.value.error || null });
      all = all.concat(r.value.items || []);
    } else {
      diag.push({ source: 'unknown', ok: false, error: String(r.reason || 'rejected') });
    }
  });

  // 陈旧条目过滤：超过 MAX_AGE_DAYS 的旧闻直接丢弃，避免快讯里混入数年前的文章
  var nowTs = Date.now();
  var maxAgeMs = MAX_AGE_DAYS * 86400000;
  all = all.filter(function (it) {
    var ts = Date.parse(it.pubDate);
    if (isNaN(ts)) return true;
    return (nowTs - ts) <= maxAgeMs;
  });

  // 去重（同标题或同链接）
  var seenTitle = {}, seenLink = {}, uniq = [];
  all.forEach(function (it) {
    var tk = it.title.replace(/\s+/g, '').slice(0, 60);
    if (seenTitle[tk] || seenLink[it.link]) return;
    seenTitle[tk] = 1; seenLink[it.link] = 1;
    uniq.push(it);
  });
  uniq.sort(function (a, b) { return new Date(b.pubDate) - new Date(a.pubDate); });
  uniq = uniq.slice(0, 20);

  if (uniq.length && env.NEWS_KV) {
    try {
      await env.NEWS_KV.put(CACHE_KEY, JSON.stringify({ cachedAt: new Date().toISOString(), items: uniq }), { expirationTtl: CACHE_TTL });
    } catch (e) {}
  }

  return json({
    status: uniq.length ? 'ok' : 'empty',
    source: 'live',
    fetchedAt: new Date().toISOString(),
    total: uniq.length,
    diag: diag,
    items: uniq
  }, uniq.length ? 200 : 503, { 'X-GC-News': 'live' });
}

export async function onRequest(context) {
  if (context.request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,OPTIONS' } });
  }
  if (context.request.method !== 'GET') return json({ status: 'error', message: '请使用 GET' }, 405);
  return onRequestGet(context);
}
