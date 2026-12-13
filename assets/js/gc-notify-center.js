/*!
 * gc-notify-center.js —— 全站站内消息通知中心（v4.0）
 *
 * 能力：
 *  1. 全站固定入口按钮 + 未读小红点（数字角标），未登录（仅有本地 contact / visitorId）同样可见；
 *  2. 打开后弹出「消息提醒」窗口，逐条展示未读通知，支持一键全部已读；
 *  3. 通知可携带奖励券，点击「立即领取」自动绑定到本人账号（未登录时绑定到手机号，登录后自动入账）；
 *  4. 与旧版 gc-v35.js 的 GCNotify 入口保持兼容（本文件会接管 window.GCNotify）。
 *
 * 依赖接口：/api/notify（GET action=list / POST action=read,readall,claim）
 */
(function () {
  'use strict';
  if (window.__GC_NOTIFY_CENTER_V4__) return;
  window.__GC_NOTIFY_CENTER_V4__ = true;

  var CFG = window.GC_NOTIFY_CFG || {};
  var API = String(CFG.api || '').replace(/\/+$/, '');
  var POLL_MS = Number(CFG.pollMs || 60000);
  var CONTACT_KEYS = ['gc_contact', 'gc_order_contact', 'gc_login_phone', 'gc_phone', 'gc_acct_contact', 'gc_user_phone', 'gc_last_contact'];
  var TOKEN_KEY = 'gc_acct_token';
  var VID_KEY = 'gc_visitor_id';

  var state = { items: [], unread: 0, open: false, loading: false, identity: {} };
  var els = {};

  function ls(k) {
    try { return window.localStorage.getItem(k) || ''; } catch (e) { return ''; }
  }
  function lsset(k, v) {
    try { window.localStorage.setItem(k, v); } catch (e) {}
  }
  function contact() {
    for (var i = 0; i < CONTACT_KEYS.length; i++) {
      var v = ls(CONTACT_KEYS[i]);
      if (v && String(v).replace(/\D/g, '').length >= 6) return String(v).trim();
    }
    return '';
  }
  function visitorId() {
    var v = ls(VID_KEY);
    if (v) return v;
    v = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    lsset(VID_KEY, v);
    return v;
  }
  function token() { return ls(TOKEN_KEY); }

  function req(path, opt) {
    opt = opt || {};
    var headers = { 'Accept': 'application/json' };
    var tk = token();
    if (tk) headers['Authorization'] = 'Bearer ' + tk;
    headers['X-Visitor-Id'] = visitorId();
    var init = { method: opt.method || 'GET', headers: headers, cache: 'no-store' };
    if (opt.body) {
      headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(opt.body);
    }
    if (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) init.signal = AbortSignal.timeout(15000);
    return fetch(API + path, init).then(function (r) {
      return r.text().then(function (t) {
        var d = null;
        try { d = t ? JSON.parse(t) : null; } catch (e) { d = null; }
        if (!r.ok || !d) throw new Error((d && (d.message || d.error)) || ('HTTP ' + r.status));
        return d;
      });
    });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function fmt(t) {
    var s = String(t || '');
    if (!s) return '';
    var d = new Date(s);
    if (isNaN(d.getTime())) return s.slice(0, 16).replace('T', ' ');
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  /* ── 样式 ── */
  function injectCss() {
    if (document.getElementById('gcNotifyCss')) return;
    var css = ''
      + '#gcNotifyBtn{position:fixed;right:18px;bottom:150px;z-index:2147482000;width:46px;height:46px;border-radius:50%;'
      + 'border:1px solid rgba(148,163,184,.35);background:linear-gradient(160deg,#1f2937,#0f172a);color:#e2e8f0;'
      + 'display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 8px 22px rgba(15,23,42,.32);'
      + 'transition:transform .16s ease,box-shadow .16s ease;padding:0;line-height:1}'
      + '#gcNotifyBtn:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(15,23,42,.42)}'
      + '#gcNotifyBtn svg{width:22px;height:22px;display:block}'
      + '#gcNotifyDot{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;'
      + 'background:#ef4444;color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center;'
      + 'box-shadow:0 0 0 2px rgba(255,255,255,.9);display:none}'
      + '#gcNotifyDot.on{display:block}'
      + '#gcNotifyWrap{position:fixed;inset:0;z-index:2147482500;display:none;background:rgba(15,23,42,.5);'
      + '-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}'
      + '#gcNotifyWrap.on{display:block}'
      + '#gcNotifyCenterPanel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100vw - 28px));'
      + 'max-height:min(76vh,720px);display:flex;flex-direction:column;background:#fff;color:#0f172a;border-radius:16px;'
      + 'box-shadow:0 24px 60px rgba(2,6,23,.34);overflow:hidden;font-size:14px}'
      + '@media (prefers-color-scheme:dark){#gcNotifyCenterPanel{background:#111827;color:#e5e7eb}}'
      + '#gcNotifyHead{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(148,163,184,.28)}'
      + '#gcNotifyHead b{font-size:15px}'
      + '#gcNotifyHead .gcn-sub{font-size:12px;opacity:.66;margin-left:auto}'
      + '.gcn-x{border:0;background:transparent;color:inherit;font-size:20px;line-height:1;cursor:pointer;opacity:.6;padding:2px 4px}'
      + '.gcn-x:hover{opacity:1}'
      + '#gcNotifyBody{overflow:auto;padding:12px 14px 16px}'
      + '.gcn-item{border:1px solid rgba(148,163,184,.32);border-radius:12px;padding:11px 12px;margin-bottom:10px;background:rgba(148,163,184,.06)}'
      + '.gcn-item.unread{border-color:rgba(59,130,246,.55);box-shadow:0 0 0 1px rgba(59,130,246,.18) inset}'
      + '.gcn-item .t{font-weight:700;font-size:14px;display:flex;align-items:center;gap:6px}'
      + '.gcn-tag{font-size:11px;font-weight:600;padding:1px 7px;border-radius:999px;background:rgba(59,130,246,.14);color:#2563eb;white-space:nowrap}'
      + '.gcn-item .m{font-size:11px;opacity:.6;margin:4px 0 6px}'
      + '.gcn-item .c{white-space:pre-wrap;line-height:1.62;font-size:13px;opacity:.94;word-break:break-word}'
      + '.gcn-item a{color:#2563eb;text-decoration:none;font-size:12px;display:inline-block;margin-top:7px}'
      + '.gcn-once{margin-top:9px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:rgba(16,185,129,.1);'
      + 'border:1px dashed rgba(16,185,129,.5);border-radius:10px;padding:8px 10px}'
      + '.gcn-once .code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:700;letter-spacing:.4px;font-size:12.5px}'
      + '.gcn-btn{border:0;border-radius:9px;padding:7px 13px;font-size:12.5px;font-weight:600;cursor:pointer;'
      + 'background:#2563eb;color:#fff}'
      + '.gcn-btn:disabled{opacity:.55;cursor:default}'
      + '.gcn-btn.ghost{background:rgba(148,163,184,.18);color:inherit}'
      + '.gcn-empty{text-align:center;padding:34px 10px;opacity:.66;font-size:13px}'
      + '#gcNotifyFoot{display:flex;gap:8px;padding:10px 14px;border-top:1px solid rgba(148,163,184,.28);justify-content:space-between;align-items:center}'
      + '#gcNotifyFoot .gcn-hint{font-size:11.5px;opacity:.62}'
      + '#gcNotifyToast{position:fixed;left:50%;bottom:80px;transform:translateX(-50%);z-index:2147483000;'
      + 'background:rgba(15,23,42,.92);color:#fff;padding:9px 15px;border-radius:10px;font-size:13px;display:none;max-width:80vw}'
      + '#gcNotifyToast.on{display:block}';
    var st = document.createElement('style');
    st.id = 'gcNotifyCss';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function toast(msg) {
    if (!els.toast) {
      els.toast = document.createElement('div');
      els.toast.id = 'gcNotifyToast';
      document.body.appendChild(els.toast);
    }
    els.toast.textContent = msg;
    els.toast.classList.add('on');
    clearTimeout(els.toastT);
    els.toastT = setTimeout(function () { els.toast.classList.remove('on'); }, 2600);
  }

  var NV_TAG = { system: '系统', coupon: '奖励券', order: '订单', account: '账号', activity: '活动', test: '测试', notice: '公告' };

  function levelColor(lv) {
    if (lv === 'important') return { bg: 'rgba(239,68,68,.14)', fg: '#dc2626' };
    if (lv === 'warning') return { bg: 'rgba(245,158,11,.16)', fg: '#b45309' };
    if (lv === 'success') return { bg: 'rgba(16,185,129,.16)', fg: '#059669' };
    return { bg: 'rgba(59,130,246,.14)', fg: '#2563eb' };
  }

  function itemHtml(it, unread) {
    var lv = levelColor(it.level);
    var tag = NV_TAG[it.type] || '通知';
    var h = '<div class="gcn-item' + (unread ? ' unread' : '') + '" data-id="' + esc(it.id) + '">';
    h += '<div class="t">' + esc(it.title || '站内通知');
    h += '<span class="gcn-tag" style="background:' + lv.bg + ';color:' + lv.fg + '">' + esc(tag) + '</span>';
    if (unread) h += '<span class="gcn-tag" style="background:rgba(239,68,68,.14);color:#dc2626">未读</span>';
    h += '</div>';
    h += '<div class="m">' + fmt(it.createdAt) + (it.guest ? ' · 未登录提醒' : '') + '</div>';
    h += '<div class="c">' + esc(it.text || '') + '</div>';
    if (it.url) {
      var u = String(it.url);
      h += '<a href="' + esc(u) + '" target="_blank" rel="noopener">查看详情 →</a>';
    }
    if (it.coupon && it.coupon.code) {
      h += '<div class="gcn-once"><span style="font-size:12px;opacity:.8">奖励券</span>'
        + '<span class="code">' + esc(it.coupon.display || it.coupon.code) + '</span>';
      if (it.coupon.claimed) {
        h += '<span style="font-size:11.5px;color:#059669;font-weight:600">已领取</span>';
      } else {
        h += '<button class="gcn-btn" data-claim="' + esc(it.coupon.code) + '">立即领取</button>';
      }
      h += '</div>';
    }
    h += '</div>';
    return h;
  }

  function render() {
    if (!els.body) return;
    if (!state.items.length) {
      els.body.innerHTML = '<div class="gcn-empty">暂无站内通知<br><span style="font-size:12px;opacity:.7">有新消息时会在这里提醒你</span></div>';
    } else {
      var html = '';
      for (var i = 0; i < state.items.length; i++) html += itemHtml(state.items[i], !state.items[i].read);
      els.body.innerHTML = html;
    }
    if (els.hint) {
      els.hint.textContent = state.identity && state.identity.loggedIn
        ? '已登录 · 未读 ' + state.unread
        : (state.identity && state.identity.contact ? '未登录（手机号 ' + state.identity.contact.slice(-4) + '****）· 未读 ' + state.unread : '未登录 · 未读 ' + state.unread);
    }
    updateBadge();
    bindClaimButtons();
  }

  /* v4.1：登录态判定（本地令牌优先，其次服务端 identity） */
  function loggedIn() {
    if (token()) return true;
    return !!(state.identity && state.identity.loggedIn);
  }

  /* v4.1：入口可见性 —— 未登录隐藏、无未读隐藏，杜绝空白入口 */
  function syncEntry() {
    if (!els.btn) return;
    var show = loggedIn() && state.unread > 0;
    els.btn.style.display = show ? '' : 'none';
    els.btn.setAttribute('aria-hidden', show ? 'false' : 'true');
    if (show) els.btn.removeAttribute('tabindex');
    else els.btn.setAttribute('tabindex', '-1');
    if (!show && state.open) closePanel();
  }

  function updateBadge() {
    syncEntry();
    if (!els.dot) return;
    els.dot.textContent = state.unread > 99 ? '99+' : String(state.unread);
    if (state.unread > 0) els.dot.classList.add('on'); else els.dot.classList.remove('on');
    if (els.btn) {
      els.btn.setAttribute('aria-label', state.unread > 0 ? ('站内消息通知，' + state.unread + ' 条未读') : '站内消息通知');
      els.btn.title = state.unread > 0 ? ('站内消息通知（' + state.unread + ' 条未读）') : '站内消息通知';
    }
  }

  function bindClaimButtons() {
    if (!els.body) return;
    var btns = els.body.querySelectorAll('[data-claim]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var code = this.getAttribute('data-claim');
        claim(code, this);
      });
    }
  }

  function claim(code, btn) {
    if (!code) return;
    if (btn) { btn.disabled = true; btn.textContent = '领取中…'; }
    req('/api/notify', {
      method: 'POST',
      body: { action: 'claim', code: code, contact: contact(), visitorId: visitorId(), token: token() }
    }).then(function (d) {
      if (d && d.ok) {
        toast(d.message || '领取成功，已自动绑定');
        for (var i = 0; i < state.items.length; i++) {
          var c = state.items[i].coupon;
          if (c && c.code === code) c.claimed = true;
        }
        render();
      } else {
        toast((d && (d.message || d.code)) || '领取失败');
        if (btn) { btn.disabled = false; btn.textContent = '立即领取'; }
      }
    }).catch(function (e) {
      toast('领取失败：' + (e && e.message ? e.message : '网络异常'));
      if (btn) { btn.disabled = false; btn.textContent = '立即领取'; }
    });
  }

  function load(silent) {
    if (!loggedIn()) {
      /* v4.1：未登录不请求、不渲染入口 */
      state.items = [];
      state.unread = 0;
      if (state.open) closePanel();
      updateBadge();
      return Promise.resolve();
    }
    if (state.loading) return Promise.resolve();
    state.loading = true;
    var qs = '?action=list&scope=user';
    var c = contact();
    if (c) qs += '&contact=' + encodeURIComponent(c);
    qs += '&visitorId=' + encodeURIComponent(visitorId());
    return req('/api/notify' + qs).then(function (d) {
      if (d && d.ok) {
        var prev = state.unread;
        state.items = Array.isArray(d.items) ? d.items : [];
        state.unread = Number(d.unread || 0);
        state.identity = d.identity || {};
        updateBadge();
        if (state.open) {
          /* v4.1：无消息时不留空白面板 */
          if (!state.unread && !state.items.length) closePanel();
          else render();
        }
        if (!prev && state.unread > 0 && !silent && state.open) render();
      }
      state.loading = false;
    }).catch(function () { state.loading = false; });
  }

  function markRead(ids) {
    if (!ids || !ids.length) return;
    req('/api/notify', {
      method: 'POST',
      body: { action: 'read', ids: ids, contact: contact(), visitorId: visitorId(), token: token() }
    }).then(function (d) {
      if (d && d.ok) {
        for (var i = 0; i < state.items.length; i++) {
          if (ids.indexOf(state.items[i].id) >= 0) state.items[i].read = true;
        }
        state.unread = Number(d.unread || 0);
        render();
      }
    }).catch(function () {});
  }

  function openPanel() {
    if (!els.wrap) return;
    /* v4.1：未登录不打开、无消息不打开空白面板 */
    if (!loggedIn()) { toast('请先登录后再查看站内消息'); return; }
    if (!state.items.length && !state.loading) { toast('暂无新消息'); load(); return; }
    state.open = true;
    els.wrap.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    load();
    render();
    /* 打开后自动弹「消息提醒」：把所有未读标为已读（用户已完成阅读入口） */
    var unreadIds = state.items.filter(function (x) { return !x.read; }).map(function (x) { return x.id; });
    if (unreadIds.length) setTimeout(function () { markRead(unreadIds); }, 800);
  }

  function closePanel() {
    state.open = false;
    if (els.wrap) els.wrap.classList.remove('on');
    document.documentElement.style.overflow = '';
  }

  function build() {
    injectCss();
    var btn = document.createElement('button');
    btn.id = 'gcNotifyBtn';
    btn.type = 'button';
    btn.title = '站内消息通知';
    btn.setAttribute('aria-label', '站内消息通知');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
      + '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/>'
      + '<path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>'
      + '<span id="gcNotifyDot"></span>';
    btn.style.display = 'none';   /* v4.1：登录且有未读前不展示入口 */
    document.body.appendChild(btn);
    els.btn = btn;
    els.dot = btn.querySelector('#gcNotifyDot');

    var wrap = document.createElement('div');
    wrap.id = 'gcNotifyWrap';
    wrap.innerHTML = '<div id="gcNotifyCenterPanel" role="dialog" aria-modal="true" aria-label="站内消息通知">'
      + '<div id="gcNotifyHead"><b>消息提醒</b><span class="gcn-sub" id="gcNotifySub"></span>'
      + '<button class="gcn-x" type="button" id="gcNotifyClose" aria-label="关闭">×</button></div>'
      + '<div id="gcNotifyBody"></div>'
      + '<div id="gcNotifyFoot"><span class="gcn-hint" id="gcNotifyHint"></span>'
      + '<span><button class="gcn-btn ghost" type="button" id="gcNotifyReadAll">全部已读</button></span></div>'
      + '</div>';
    document.body.appendChild(wrap);
    els.wrap = wrap;
    els.body = wrap.querySelector('#gcNotifyBody');
    els.hint = wrap.querySelector('#gcNotifyHint');
    els.sub = wrap.querySelector('#gcNotifySub');

    btn.addEventListener('click', openPanel);
    wrap.querySelector('#gcNotifyClose').addEventListener('click', closePanel);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closePanel(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && state.open) closePanel(); });
    wrap.querySelector('#gcNotifyReadAll').addEventListener('click', function () {
      req('/api/notify', {
        method: 'POST',
        body: { action: 'readall', contact: contact(), visitorId: visitorId(), token: token() }
      }).then(function (d) {
        if (d && d.ok) {
          state.items.forEach(function (x) { x.read = true; });
          state.unread = 0;
          render();
          toast('已全部标记为已读');
        }
      }).catch(function () {});
    });
  }

  function boot() {
    if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
    load(true);
    setInterval(function () { if (!document.hidden) load(true); }, POLL_MS);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) load(true); });
    /* v4.1：登录/退出后立即刷新入口可见性 */
    window.addEventListener('storage', function (e) { if (e.key === TOKEN_KEY) load(true); });
  }

  /* v4.1：对外暴露统一入口，供旧脚本/其他页面判定入口是否可见 */
  window.GCNotifyCenter = {
    open: openPanel,
    close: closePanel,
    reload: function () { return load(true); },
    isVisible: function () { return !!(els.btn && els.btn.style.display !== 'none' && loggedIn() && state.unread > 0); }
  };

  /* 兼容旧入口：把 gc-v35.js 的 GCNotify 接管为统一实现 */
  window.GCNotify = {
    open: openPanel,
    close: closePanel,
    refresh: function () { return load(true); },
    unread: function () { return state.unread; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
