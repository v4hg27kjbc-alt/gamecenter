/* 平台连接：登录后每个账号可选一个外部 AI 平台接入馆内 MCP（可解绑）
 * 入口：「我的 → 设置 → 平台连接」
 * 依赖：localStorage 的账号令牌 gc_acct_token（与 gc-account.js 一致）
 */
(function () {
  'use strict';
  var API = '/api/platform';
  var TK = 'gc_acct_token';
  var st = { loaded: false, platforms: [], bound: null, picked: '', endpoint: 'https://henry126923.pages.dev/mcp', busy: false };

  function $(id) { return document.getElementById(id); }
  function tok() {
    try { return localStorage.getItem(TK) || localStorage.getItem('gcAcctToken') || ''; } catch (e) { return ''; }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      var p = function (n) { return n < 10 ? '0' + n : '' + n; };
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    } catch (e) { return ''; }
  }
  function toast(msg) {
    var t = $('gcPlatToast');
    if (!t) return;
    t.textContent = msg || '';
    t.style.opacity = msg ? '1' : '0';
    if (msg) setTimeout(function () { t.style.opacity = '0'; }, 2600);
  }
  function copy(text, tip) {
    var done = function () { toast(tip || '已复制'); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(); });
        return;
      }
    } catch (e) {}
    fallback();
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (e) { toast('复制失败，请手动选择文本'); }
    }
  }

  function post(action, extra) {
    var body = Object.assign({ action: action, token: tok() }, extra || {});
    return fetch(API + '?action=' + encodeURIComponent(action), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Account-Token': tok() },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json().catch(function () { return { ok: false, hint: '网络异常，请稍后重试' }; }); })
      .catch(function () { return { ok: false, hint: '网络连接失败，请检查网络' }; });
  }

  function injectStyle() {
    if (document.getElementById('gcPlatStyle')) return;
    var css = ''
      + '#gcPlatCard .gcplat-list{display:grid;gap:8px;margin:10px 0 6px}'
      + '#gcPlatCard .gcplat-item{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--gc-border,#e2e8f0);border-radius:12px;padding:10px 12px;cursor:pointer;background:var(--gc-surface-1,#fff);transition:border-color .18s,box-shadow .18s}'
      + '#gcPlatCard .gcplat-item.on{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.14)}'
      + '#gcPlatCard .gcplat-dot{flex:0 0 16px;width:16px;height:16px;border-radius:50%;border:2px solid #cbd5e1;margin-top:2px;position:relative}'
      + '#gcPlatCard .gcplat-item.on .gcplat-dot{border-color:#2563eb}'
      + '#gcPlatCard .gcplat-item.on .gcplat-dot::after{content:"";position:absolute;inset:3px;border-radius:50%;background:#2563eb}'
      + '#gcPlatCard .gcplat-name{font-weight:700;font-size:13.5px;color:#1e293b}'
      + '#gcPlatCard .gcplat-desc{font-size:12px;color:#64748b;line-height:1.55;margin-top:2px}'
      + '#gcPlatCard .gcplat-on{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}'
      + '#gcPlatCard .gcplat-badge{display:inline-block;font-size:12px;font-weight:700;color:#065f46;background:#d1fae5;border-radius:999px;padding:3px 10px}'
      + '#gcPlatCard .gcplat-kv{font-size:12px;color:#475569;margin-top:8px;line-height:1.7}'
      + '#gcPlatCard .gcplat-kv b{color:#1e293b}'
      + '#gcPlatCard .gcplat-code{display:block;margin-top:6px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;background:#0f172a;color:#e2e8f0;border-radius:10px;padding:9px 11px;word-break:break-all;line-height:1.6}'
      + '#gcPlatCard .gcplat-warn{font-size:12px;color:#b45309;background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:8px 11px;margin-top:8px;line-height:1.6}'
      + '#gcPlatToast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:rgba(15,23,42,.92);color:#fff;font-size:12.5px;padding:8px 14px;border-radius:999px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:9999}';
    var s = document.createElement('style');
    s.id = 'gcPlatStyle';
    s.textContent = css;
    document.head.appendChild(s);
    if (!$('gcPlatToast')) {
      var t = document.createElement('div');
      t.id = 'gcPlatToast';
      document.body.appendChild(t);
    }
  }

  function renderPickers() {
    var list = $('gcPlatList');
    if (!list) return;
    var html = '';
    st.platforms.forEach(function (p) {
      var on = st.picked === p.id ? ' on' : '';
      html += '<div class="gcplat-item' + on + '" data-plat="' + esc(p.id) + '">'
        + '<span class="gcplat-dot"></span>'
        + '<div><div class="gcplat-name">' + esc(p.name) + '</div><div class="gcplat-desc">' + esc(p.desc) + '</div></div>'
        + '</div>';
    });
    list.innerHTML = html || '<span class="gc-pf-empty">可选平台加载中…</span>';
    Array.prototype.forEach.call(list.querySelectorAll('[data-plat]'), function (n) {
      n.addEventListener('click', function () {
        st.picked = n.getAttribute('data-plat');
        renderPickers();
      });
    });
    var btn = $('gcPlatBind');
    if (btn) {
      btn.disabled = !st.picked || st.busy;
      btn.textContent = st.busy ? '连接中…' : (st.picked ? '连接这个平台' : '先选一个平台');
    }
  }

  function renderBound(result) {
    var box = $('gcPlatState');
    var picker = $('gcPlatPickWrap');
    if (!box) return;
    var b = st.bound;
    if (!b) {
      box.innerHTML = '<div class="gcplat-kv">还没有绑定平台。选一个平台连接后，就能在该平台里直接调取馆内资源与文档。</div>';
      if (picker) picker.style.display = '';
      return;
    }
    if (picker) picker.style.display = 'none';
    var ch = result && result.channel;
    var html = '';
    html += '<div class="gcplat-on"><span class="gcplat-badge">已连接 · ' + esc(b.platformName) + '</span>'
      + '<span style="font-size:12px;color:#64748b">绑定于 ' + esc(fmt(b.boundAt)) + '</span></div>';
    html += '<div class="gcplat-kv"><b>服务地址</b>：' + esc(b.endpoint || st.endpoint) + '<br>'
      + '<b>通道令牌</b>：' + esc(ch ? ch.token : (b.tokenMask || '（已隐藏）')) + '</div>';
    if (ch) {
      html += '<div class="gcplat-warn">令牌只显示这一次，关闭后无法再查看。请现在复制并填到「' + esc(b.platformName) + '」的 MCP 设置里；以后需要新令牌可点「重置令牌」。</div>';
      html += '<span class="gcplat-code">' + esc('URL: ' + (b.endpoint || st.endpoint) + '\n' + ch.header) + '</span>';
    }
    html += '<div class="gcplat-on" style="margin-top:10px">'
      + '<button class="gc-pf-btn primary" type="button" id="gcPlatCopy">复制连接配置</button>'
      + '<button class="gc-pf-btn" type="button" id="gcPlatRotate">重置令牌</button>'
      + '<button class="gc-pf-btn" type="button" id="gcPlatUnbind">解绑平台</button>'
      + '</div>';
    box.innerHTML = html;

    var cfg = 'URL: ' + (b.endpoint || st.endpoint) + '\nAuthorization: Bearer ' + (ch ? ch.token : (b.tokenMask || ''));
    var cp = $('gcPlatCopy');
    if (cp) cp.addEventListener('click', function () {
      if (!ch) { toast('令牌只在绑定时显示一次，请点「重置令牌」获取新令牌'); return; }
      copy(cfg, '连接配置已复制');
    });
    var rt = $('gcPlatRotate');
    if (rt) rt.addEventListener('click', function () {
      if (st.busy) return;
      st.busy = true;
      rt.disabled = true;
      rt.textContent = '重置中…';
      post('rotate').then(function (r) {
        st.busy = false;
        if (r && r.ok) {
          st.bound = r.bound || st.bound;
          renderBound(r);
          toast('令牌已重置，旧令牌立即失效');
        } else {
          toast((r && r.hint) || '重置失败，请稍后再试');
          renderBound();
        }
      });
    });
    var ub = $('gcPlatUnbind');
    if (ub) ub.addEventListener('click', function () {
      if (st.busy) return;
      st.busy = true;
      ub.disabled = true;
      ub.textContent = '解绑中…';
      post('unbind').then(function (r) {
        st.busy = false;
        st.bound = null;
        st.picked = '';
        toast((r && r.hint) || '已解绑');
        renderBound();
        renderPickers();
      });
    });
  }

  function renderAll(result) {
    var card = $('gcPlatCard');
    if (!card) return;
    if (!tok()) {
      var box0 = $('gcPlatState');
      if (box0) box0.innerHTML = '<div class="gcplat-kv">登录后才能绑定平台。请先登录账号，再回到「我的 → 设置 → 平台连接」。</div>';
      var p0 = $('gcPlatPickWrap');
      if (p0) p0.style.display = 'none';
      return;
    }
    renderBound(result);
    if (!st.bound) renderPickers();
    var tip = $('gcPlatTip');
    if (tip && !st.bound) {
      tip.textContent = '一个账号只能绑定一个平台；绑定后可在该平台里直接调取馆内资源与文档（个人信息仍以民航科技收藏馆的账号资料为准）。需要更换平台时先解绑。';
    }
  }

  function load(force) {
    if (!tok()) { renderAll(); return Promise.resolve(); }
    if (st.loaded && !force) { renderAll(); return Promise.resolve(); }
    var box = $('gcPlatState');
    if (box && !st.loaded) box.innerHTML = '<div class="gcplat-kv">正在读取绑定状态…</div>';
    return post('get').then(function (r) {
      if (r && r.ok) {
        st.loaded = true;
        st.platforms = r.platforms || [];
        st.endpoint = r.endpoint || st.endpoint;
        st.bound = r.bound || null;
        if (st.bound) st.picked = st.bound.platform;
      } else if (r && r.error === 'unauthorized') {
        st.loaded = true;
        st.platforms = [];
        st.bound = null;
      } else {
        st.loaded = true;
      }
      renderAll(r);
    });
  }

  function init() {
    var card = $('gcPlatCard');
    if (!card) return;
    injectStyle();
    var btn = $('gcPlatBind');
    if (btn) {
      btn.addEventListener('click', function () {
        if (st.busy || !st.picked) return;
        st.busy = true;
        renderPickers();
        post('bind', { platform: st.picked }).then(function (r) {
          st.busy = false;
          if (r && r.ok) {
            st.bound = r.bound || null;
            renderBound(r);
            toast(r.already ? (r.hint || '这个平台已经绑定好了') : '已连接 ' + ((r.bound && r.bound.platformName) || '平台'));
          } else {
            if (r && r.bound) { st.bound = r.bound; renderBound(); }
            else renderPickers();
            toast((r && r.hint) || '绑定失败，请稍后再试');
          }
        });
      });
    }
    load();
    /* 登录状态变化后自动刷新 */
    window.addEventListener('storage', function (e) { if (e && e.key === TK) { st.loaded = false; load(true); } });
    document.addEventListener('gc:login', function () { st.loaded = false; load(true); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.GCPlatformBind = { reload: function () { st.loaded = false; return load(true); } };
})();
