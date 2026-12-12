/**
 * 配置自检前台展示（/assets/js/config-check.js）
 *
 * 目标：新 Pages 项目没绑 KV、没配 Secret 时，前台不再只显示"读取失败"，
 *      而是在页面顶部给出可读的「缺了哪些绑定 / 变量 + 去哪里配置」说明。
 *
 * 特性：
 *   · 启动时请求 /api/config-check，缺失配置才出现横幅（正常时零打扰）；
 *   · 任意 /api/* 读取失败且响应带 hint 时，自动把 hint 追加到横幅；
 *   · 支持浅色 / 深色主题（自动跟随 prefers-color-scheme 与 html[data-theme]）；
 *   · 纯 DOM + 内联样式，不依赖任何框架，失败静默（绝不因自检脚本影响主流程）。
 */
(function () {
  'use strict';
  if (window.__gcConfigCheckLoaded) return;
  window.__gcConfigCheckLoaded = true;

  var BANNER_ID = 'gcCfgBanner';
  var hints = [];
  var report = null;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function isDark() {
    var attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark') return true;
    if (attr === 'light') return false;
    try { return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) { return false; }
  }

  function palette() {
    return isDark()
      ? { bg: '#2a1d1d', border: '#a94442', title: '#ffd9d5', text: '#f2dede', code: '#ffb4ad', btn: '#4a2a2a', btnText: '#ffd9d5' }
      : { bg: '#fff5f5', border: '#d9534f', title: '#8a1f1a', text: '#5a2320', code: '#a4262c', btn: '#ffe3e3', btnText: '#8a1f1a' };
  }

  function ensureBanner() {
    var el = document.getElementById(BANNER_ID);
    if (el) return el;
    el = document.createElement('div');
    el.id = BANNER_ID;
    el.setAttribute('role', 'status');
    document.body.insertBefore(el, document.body.firstChild);
    return el;
  }

  function render() {
    if (!document.body) return;
    if (!hints.length) {
      var old = document.getElementById(BANNER_ID);
      if (old) old.remove();
      return;
    }
    var p = palette();
    var el = ensureBanner();
    el.style.cssText = [
      'position:relative', 'z-index:2147483000', 'margin:0', 'padding:12px 44px 12px 16px',
      'background:' + p.bg, 'border-bottom:2px solid ' + p.border, 'color:' + p.text,
      'font:13px/1.7 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif',
      'text-align:left', 'box-sizing:border-box'
    ].join(';');

    var rows = hints.map(function (h) {
      return '<li style="margin:3px 0;color:' + p.text + '">' + esc(h) + '</li>';
    }).join('');

    el.innerHTML =
      '<div style="font-weight:700;color:' + p.title + ';margin-bottom:4px">当前部署缺少服务端配置，部分功能读取失败</div>' +
      '<ul style="margin:0 0 6px 18px;padding:0;list-style:disc">' + rows + '</ul>' +
      '<div style="color:' + p.text + ';opacity:.9">配置位置：Cloudflare Pages 项目 → Settings → Functions（KV / D1 bindings）与 Environment variables（Secret），改完需重新部署。' +
      '可直接访问 <a href="/api/config-check" target="_blank" rel="noopener" style="color:' + p.code + ';text-decoration:underline">/api/config-check</a> 查看完整诊断。</div>' +
      '<button type="button" id="gcCfgBannerClose" style="position:absolute;top:8px;right:10px;border:1px solid ' + p.border + ';background:' + p.btn + ';color:' + p.btnText + ';border-radius:6px;padding:2px 8px;cursor:pointer;font-size:12px">关闭</button>';

    var btn = document.getElementById('gcCfgBannerClose');
    if (btn) btn.onclick = function () { el.remove(); };
  }

  function addHints(list) {
    (list || []).forEach(function (h) {
      if (!h) return;
      var s = String(h).trim();
      if (s && hints.indexOf(s) < 0) hints.push(s);
    });
    render();
  }

  function applyReport(rep) {
    report = rep || null;
    if (!rep) return;
    if (rep.ok) {
      // 配置齐全：清理可能残留的横幅
      var old = document.getElementById(BANNER_ID);
      if (old && !hints.length) old.remove();
      return;
    }
    var lines = (rep.missing || []).map(function (m) {
      return '缺少 ' + (m.label || m.code) + '：' + (m.impact || '') + '。配置方法：' + (m.hint || '');
    });
    addHints(lines);
  }

  function boot() {
    try {
      fetch('/api/config-check', { cache: 'no-store', credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d) return;
          applyReport(d.config || d);
        })
        .catch(function () { /* 自检脚本失败静默 */ });
    } catch (e) { /* ignore */ }
  }

  /* 读取失败兜底：/api/* 返回 ok:false 且带 hint 时，把 hint 展示出来 */
  var rawFetch = window.fetch;
  if (typeof rawFetch === 'function') {
    window.fetch = function (input, init) {
      var p = rawFetch.apply(this, arguments);
      try {
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        if (url.indexOf('/api/') >= 0) {
          p.then(function (res) {
            try {
              var ct = (res.headers && res.headers.get('content-type')) || '';
              if (ct.indexOf('application/json') < 0) return res;
              var clone = res.clone();
              clone.json().then(function (d) {
                if (!d || typeof d !== 'object') return;
                var extra = [];
                if (d.hint) extra.push(d.hint);
                else if (d.message && /缺失|未配置|未绑定/.test(String(d.message))) extra.push(String(d.message));
                if (extra.length) addHints(extra);
              }).catch(function () {});
            } catch (e) { /* ignore */ }
            return res;
          }).catch(function () {});
        }
      } catch (e) { /* ignore */ }
      return p;
    };
  }

  window.gcConfigCheck = {
    run: boot,
    show: function (rep) { applyReport(rep); },
    hint: function (h) { addHints([h]); },
    get report() { return report; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
