/* =====================================================================
   GC · MCP 接入上线横幅（首页顶部）
   ---------------------------------------------------------------------
   数据源：GET /api/banners（KV: site:banners:v1，no-store，后台改动实时生效）
   匹配：id === 'builtin-mcpbanner' 或 key === 'mcpBanner'
   - enabled === false  → 不展示（后台关闭立即生效）
   - 关闭按钮           → localStorage 记录到期时间戳，7 天内不再展示
   - 主按钮             → /mcp-guide
   - 次按钮             → 复制 MCP 地址与三端配置示例（仅占位符，不含真实 token）
   ===================================================================== */
(function () {
  'use strict';

  var ENDPOINT = 'https://henry126923.pages.dev/mcp';
  var GUIDE = '/mcp-guide';
  var DISMISS_KEY = 'gc-mcp-bar-dismiss-until';
  var DISMISS_DAYS = 7;
  var DAY_MS = 24 * 60 * 60 * 1000;

  var FALLBACK = {
    id: 'builtin-mcpbanner',
    title: '民航客机收藏馆已接入 WorkBuddy / 千问办公 / 豆包办公',
    sub: 'MCP 端点 ' + ENDPOINT + ' 已上线 · 15 个只读工具，复制即用',
    href: GUIDE,
    enabled: true
  };

  var COPY_TEXT = [
    'MCP 端点：' + ENDPOINT,
    '鉴权方式：Bearer Token —— Authorization: Bearer <YOUR_TOKEN>',
    '传输协议：Streamable HTTP（JSON-RPC 2.0）',
    '',
    '【WorkBuddy 自定义连接器 JSON】',
    '{',
    '  "mcpServers": {',
    '    "airliner-collection": {',
    '      "type": "http",',
    '      "url": "' + ENDPOINT + '",',
    '      "headers": { "Authorization": "Bearer <YOUR_TOKEN>" }',
    '    }',
    '  }',
    '}',
    '',
    '【千问 Code】',
    'qwen mcp add airliner-collection --transport http ' + ENDPOINT + ' --header "Authorization: Bearer <YOUR_TOKEN>"',
    '',
    '【豆包办公 · 自定义连接器四栏】',
    '名称：airliner-collection',
    '类型：Streamable HTTP',
    'URL：' + ENDPOINT,
    '请求头：Authorization: Bearer <YOUR_TOKEN>',
    '',
    '完整步骤与排障：https://henry126923.pages.dev' + GUIDE
  ].join('\n');

  function isDismissed() {
    try {
      var until = parseInt(localStorage.getItem(DISMISS_KEY) || '0', 10);
      if (!until || isNaN(until)) return false;
      if (Date.now() >= until) {
        localStorage.removeItem(DISMISS_KEY);
        return false;
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function markDismissed() {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now() + DISMISS_DAYS * DAY_MS));
    } catch (e) {}
  }

  function ensureHost() {
    var host = document.getElementById('mcpLaunchBanner');
    if (host) return host;
    host = document.createElement('div');
    host.id = 'mcpLaunchBanner';
    host.className = 'mcp-bar';
    host.setAttribute('role', 'region');
    host.setAttribute('aria-label', 'MCP 接入上线公告');
    var anchor = document.querySelector('.app-container');
    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(host, anchor);
    } else {
      document.body.insertBefore(host, document.body.firstChild);
    }
    return host;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('COPY_FAILED'));
      } catch (e) {
        reject(e);
      }
    });
  }

  // 仅允许站内路径或 http(s) 绝对地址，避免后台文案被写入 javascript: 等危险协议
  function safeHref(raw) {
    var v = String(raw == null ? '' : raw).trim();
    if (!v) return GUIDE;
    if (v.charAt(0) === '/' && v.charAt(1) !== '/') return v;
    if (/^https?:\/\//i.test(v)) return v;
    return GUIDE;
  }

  function trackCopy(where) {
  try {
    fetch('/api/mcp-event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({ event: 'copy', where: where || 'banner', item: 'banner-all' })
    }).catch(function () {});
  } catch (e) {}
}

function bindCopy(btn) {
    if (!btn || btn.getAttribute('data-mcp-bound') === '1') return;
    btn.setAttribute('data-mcp-bound', '1');
    btn.addEventListener('click', function () {
      var label = btn.textContent;
      copyText(COPY_TEXT).then(function () {
        btn.textContent = '已复制 ✓';
        btn.classList.add('is-copied');
        trackCopy('banner');
      }).catch(function () {
        btn.textContent = '复制失败，请手动选择';
      }).then(function () {
        setTimeout(function () {
          btn.textContent = label;
          btn.classList.remove('is-copied');
        }, 2200);
      });
    });
  }

  // 静态直出的横幅（index.html 内联）在脚本加载前即可见，这里只补交互绑定
  function bindStatic(host) {
    bindCopy(host.querySelector('[data-mcp-copy]'));
    var close = host.querySelector('[data-mcp-close]');
    if (close && close.getAttribute('data-mcp-bound') !== '1') {
      close.setAttribute('data-mcp-bound', '1');
      close.addEventListener('click', function () {
        markDismissed();
        host.hidden = true;
        host.innerHTML = '';
      });
    }
  }

  function render(host, item) {
    host.innerHTML = '';

    var inner = document.createElement('div');
    inner.className = 'mcp-bar-inner';

    var flag = document.createElement('span');
    flag.className = 'mcp-bar-flag';
    flag.textContent = 'MCP';
    inner.appendChild(flag);

    var text = document.createElement('div');
    text.className = 'mcp-bar-text';

    var title = document.createElement('b');
    title.textContent = item.title || FALLBACK.title;
    text.appendChild(title);

    var sub = document.createElement('span');
    if (item.sub) {
      sub.textContent = item.sub;
    } else {
      sub.appendChild(document.createTextNode('MCP 端点 '));
      var code = document.createElement('code');
      code.textContent = ENDPOINT;
      sub.appendChild(code);
      sub.appendChild(document.createTextNode(' 已上线 · 15 个只读工具，复制即用'));
    }
    text.appendChild(sub);
    inner.appendChild(text);

    var acts = document.createElement('div');
    acts.className = 'mcp-bar-acts';

    var go = document.createElement('a');
    go.className = 'mcp-bar-btn primary';
    go.href = safeHref(item.href);
    go.textContent = item.cta || '查看接入指南';
    acts.appendChild(go);

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'mcp-bar-btn ghost';
    copyBtn.textContent = item.cta2 || '复制接入信息';
    bindCopy(copyBtn);
    acts.appendChild(copyBtn);

    inner.appendChild(acts);

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'mcp-bar-close';
    close.setAttribute('aria-label', '关闭横幅（7 天内不再显示）');
    close.setAttribute('title', '关闭，7 天内不再显示');
    close.innerHTML = '&times;';
    close.addEventListener('click', function () {
      markDismissed();
      host.hidden = true;
      host.innerHTML = '';
    });
    inner.appendChild(close);

    host.appendChild(inner);
    host.hidden = false;
  }

  function findItem(items) {
    if (!Array.isArray(items)) return null;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (!it) continue;
      if (it.id === 'builtin-mcpbanner' || it.key === 'mcpBanner') return it;
    }
    return null;
  }

  function boot() {
    var host = ensureHost();

    if (isDismissed()) {
      host.hidden = true;
      host.innerHTML = '';
      return;
    }

    // 首页横幅已静态直出，首屏立即可见；若页面无静态结构则用内置文案补齐
    if (host.getAttribute('data-static') === '1' || host.querySelector('.mcp-bar-inner')) {
      bindStatic(host);
    } else {
      render(host, FALLBACK);
    }

    fetch('/api/banners', { headers: { Accept: 'application/json' }, cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var items = (d && d.ok && Array.isArray(d.items)) ? d.items : null;
        if (!items) return;
        var hit = findItem(items);
        if (hit && hit.enabled === false) {
          host.hidden = true;
          host.innerHTML = '';
          return;
        }
        if (host.hidden) return;
        render(host, hit || FALLBACK);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.gcMcpBannerReset = function () {
    try { localStorage.removeItem(DISMISS_KEY); } catch (e) {}
    boot();
  };
})();
