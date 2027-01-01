/* 平台连接 v2：账号确认式连接（手机号 + 登录密码）
 * 入口：「我的 → 设置 → 平台连接」
 * 流程：选平台 → 输手机号 → 输登录密码 → 确认连接 → 页面显示「已正式连接」
 *      AI 助理侧：说「绑定民航收藏馆账号」→ MCP 返回连接页链接 → 同一套确认流程 → AI 端提示已正式连接
 * 依赖：localStorage 的账号令牌 gc_acct_token（与 gc-account.js 一致）
 */
(function () {
  'use strict';
  var API = '/api/platform';
  var TK = 'gc_acct_token';
  /* 连接状态变更广播键：连接页 / 其它标签页 / AI 端完成后写一个时间戳，站内据此重新拉状态 */
  var MARK = 'gc_plat_mark';
  var st = {
    loaded: false,
    platforms: [],
    bound: null,
    picked: '',
    phone: '',
    busy: false,
    msg: '',
    msgKind: '',
    stale: false
  };
  var loading = null;
  var refreshTimer = null;

  function $(id) { return document.getElementById(id); }
  function root() { return $('gcPlatRoot'); }

  /* 登录态来源与全站账号体系对齐：主键 → 兼容键 → sessionStorage → Cookie */
  function cookieTok() {
    try {
      var m = String(document.cookie || '').match(/(?:^|;\s*)gc_acct_token=([^;]+)/);
      return m ? decodeURIComponent(m[1]) : '';
    } catch (e) { return ''; }
  }
  function tok() {
    var v = '';
    try { v = localStorage.getItem(TK) || ''; } catch (e) { v = ''; }
    if (!v) { try { v = sessionStorage.getItem(TK) || ''; } catch (e) { v = ''; } }
    if (!v) { try { v = localStorage.getItem('gcAcctToken') || ''; } catch (e) { v = ''; } }
    if (!v) v = cookieTok();
    if (!v) { try { v = (window.gcAccount && window.gcAccount.state && window.gcAccount.state.token) || ''; } catch (e) { v = ''; } }
    return String(v || '').trim() === 'undefined' ? '' : String(v || '').trim();
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(iso) {
    if (!iso) return '—';
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '—';
      var p = function (n) { return n < 10 ? '0' + n : '' + n; };
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    } catch (e) { return '—'; }
  }

  function post(action, extra) {
    var body = Object.assign({ action: action, token: tok() }, extra || {});
    return fetch(API + '?action=' + encodeURIComponent(action), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Account-Token': tok() },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return { ok: false, hint: '服务返回异常，请稍后重试' }; });
    }).catch(function () {
      return { ok: false, hint: '网络连接失败，请检查网络后重试' };
    });
  }

  function injectStyle() {
    if ($('gcPlatStyle')) return;
    var css = ''
      + '.gcplat-box{border:1px solid #e2ebf8;border-radius:14px;padding:12px 13px;background:#fbfdff}'
      + '.gcplat-list{display:grid;gap:8px;margin:2px 0 10px}'
      + '.gcplat-item{display:flex;align-items:flex-start;gap:10px;border:1px solid #e2ebf8;background:#fff;border-radius:12px;padding:10px 12px;cursor:pointer;transition:.16s}'
      + '.gcplat-item:hover{border-color:#b9d4f6}'
      + '.gcplat-item.on{border-color:#0b62d6;background:linear-gradient(120deg,#f3f8ff,#eaf3ff);box-shadow:0 0 0 3px rgba(11,98,214,.08)}'
      + '.gcplat-radio{width:15px;height:15px;border-radius:50%;border:2px solid #c6d6ee;margin-top:2px;flex:0 0 auto}'
      + '.gcplat-item.on .gcplat-radio{border-color:#0b62d6;background:#0b62d6;box-shadow:inset 0 0 0 2.5px #fff}'
      + '.gcplat-name{font-size:13.5px;font-weight:700;color:#16233b;line-height:1.4}'
      + '.gcplat-desc{font-size:11.5px;color:#64748b;line-height:1.6;margin-top:2px}'
      + '.gcplat-field{width:100%;height:42px;border:1px solid #dde7f6;border-radius:11px;padding:0 12px;font-size:14px;background:#fff;color:#16233b;outline:none;box-sizing:border-box}'
      + '.gcplat-field:focus{border-color:#3b8ef0;box-shadow:0 0 0 3px rgba(59,142,240,.12)}'
      + '.gcplat-lab{font-size:12px;font-weight:700;color:#334155;margin:10px 0 6px;display:block}'
      + '.gcplat-row{display:flex;gap:8px;align-items:center;margin-top:12px;flex-wrap:wrap}'
      + '.gcplat-btn{height:38px;padding:0 16px;border-radius:11px;border:1px solid #cfe0f8;background:#fff;color:#0b62d6;font-size:13px;font-weight:700;cursor:pointer}'
      + '.gcplat-btn.primary{background:linear-gradient(120deg,#0b62d6,#3b8ef0);color:#fff;border:0;box-shadow:0 10px 20px -12px rgba(11,98,214,.9)}'
      + '.gcplat-btn.danger{color:#c0392b;border-color:#f2cfc9}'
      + '.gcplat-btn[disabled]{opacity:.5;cursor:not-allowed;box-shadow:none}'
      + '.gcplat-state{display:flex;align-items:center;gap:9px;border:1px solid #d6f0e3;background:linear-gradient(120deg,#f2fdf8,#eafaf2);border-radius:12px;padding:11px 13px;margin-bottom:10px}'
      + '.gcplat-dot{width:9px;height:9px;border-radius:50%;background:#0aa06e;box-shadow:0 0 0 4px rgba(10,160,110,.14);flex:0 0 auto}'
      + '.gcplat-state b{font-size:13.5px;color:#0b7a56}'
      + '.gcplat-state small{display:block;font-size:11.5px;color:#4b7c6b;margin-top:2px}'
      + '.gcplat-kv{font-size:12.5px;color:#40506b;line-height:1.95}'
      + '.gcplat-kv i{font-style:normal;color:#7b8ba6;display:inline-block;min-width:66px}'
      + '.gcplat-msg{font-size:12px;line-height:1.6;margin-top:9px;min-height:16px}'
      + '.gcplat-msg.err{color:#d64545}.gcplat-msg.ok{color:#0aa06e}'
      + '.gcplat-tip{font-size:11.5px;color:#7b8ba6;line-height:1.75;margin:10px 0 0}'
      + '.gcplat-hint{font-size:12.5px;color:#40506b;line-height:1.8;margin:0}'
      + '.gcplat-mini{font-size:11.5px;color:#0b62d6;background:#f2f8ff;border:1px dashed #cfe2fb;border-radius:10px;padding:9px 11px;margin-top:10px;line-height:1.7}'
      + '.gcplat-toast{position:fixed;left:50%;bottom:64px;transform:translateX(-50%);background:rgba(17,32,56,.92);color:#fff;font-size:12.5px;padding:9px 15px;border-radius:20px;opacity:0;transition:.24s;pointer-events:none;z-index:9999;max-width:80vw;text-align:center}';
    var s = document.createElement('style');
    s.id = 'gcPlatStyle';
    s.textContent = css;
    document.head.appendChild(s);

    if (!$('gcPlatToast')) {
      var t = document.createElement('div');
      t.id = 'gcPlatToast';
      t.className = 'gcplat-toast';
      document.body.appendChild(t);
    }
  }

  function toast(msg) {
    var t = $('gcPlatToast');
    if (!t) return;
    t.textContent = msg || '';
    t.style.opacity = msg ? '1' : '0';
    if (msg) setTimeout(function () { t.style.opacity = '0'; }, 2800);
  }

  function setMsg(text, kind) {
    st.msg = text || '';
    st.msgKind = kind || '';
    var el = $('gcPlatMsg');
    if (el) {
      el.className = 'gcplat-msg' + (st.msgKind ? ' ' + st.msgKind : '');
      el.textContent = st.msg;
    }
  }

  /* ---------------- 渲染 ---------------- */
  function renderLogin() {
    var box = root();
    if (!box) return;
    box.innerHTML = ''
      + '<div class="gcplat-box">'
      + '  <p class="gcplat-hint">登录后可以在这里直接连接平台，并查看连接状态。</p>'
      + '  <p class="gcplat-tip">也可以在 AI 助理里说「绑定民航收藏馆账号」，它会自动匹配你的账号并给你一个连接页。</p>'
      + '</div>';
  }

  function renderPickers() {
    var box = root();
    if (!box) return;
    var list = st.platforms.length ? st.platforms : [
      { id: 'doubao', name: '豆包办公', desc: '在豆包办公里调取馆内机型资料与文档。' },
      { id: 'workbuddy', name: 'WorkBuddy', desc: '在 WorkBuddy 里直接引用馆内资料。' },
      { id: 'qwen', name: '千问办公', desc: '在千问办公里用自然语言检索馆藏。' }
    ];
    var html = '<div class="gcplat-box">';
    html += '<div class="gcplat-list">';
    for (var i = 0; i < list.length; i++) {
      var p = list[i] || {};
      html += '<div class="gcplat-item' + (st.picked === p.id ? ' on' : '') + '" data-pid="' + esc(p.id) + '">'
        + '<span class="gcplat-radio"></span>'
        + '<div><div class="gcplat-name">' + esc(p.name || p.id) + '</div>'
        + '<div class="gcplat-desc">' + esc(p.desc || '') + '</div></div></div>';
    }
    html += '</div>';
    html += '<label class="gcplat-lab" for="gcPlatPhone">手机号</label>'
      + '<input class="gcplat-field" id="gcPlatPhone" type="tel" inputmode="numeric" maxlength="11" placeholder="请输入注册手机号" value="' + esc(st.phone) + '">'
      + '<label class="gcplat-lab" for="gcPlatPass">登录密码</label>'
      + '<input class="gcplat-field" id="gcPlatPass" type="password" placeholder="请输入馆内登录密码" autocomplete="current-password">'
      + '<div class="gcplat-row">'
      + '<button class="gcplat-btn primary" id="gcPlatSubmit"' + (st.busy ? ' disabled' : '') + '>' + (st.busy ? '连接中…' : '确认连接') + '</button>'
      + '<span style="font-size:11.5px;color:#7b8ba6">一个账号只能连接一个平台</span>'
      + '</div>'
      + '<div class="gcplat-msg' + (st.msgKind ? ' ' + st.msgKind : '') + '" id="gcPlatMsg">' + esc(st.msg) + '</div>'
      + '<div class="gcplat-mini">更省事的做法：在 AI 助理里说「绑定民航收藏馆账号」，它会自动匹配账号并给出连接页，填手机号和密码就能连上。</div>'
      + '</div>';
    box.innerHTML = html;
    bindPickers();
  }

  function renderBound() {
    var box = root();
    if (!box) return;
    var b = st.bound || {};
    var src = b.source === 'ai-agent' ? 'AI 助理发起' : '网页直接连接';
    var name = b.platformName || (b.platform === 'doubao' ? '豆包办公' : b.platform === 'workbuddy' ? 'WorkBuddy' : b.platform === 'qwen' ? '千问办公' : '平台');
    box.innerHTML = ''
      + '<div class="gcplat-state">'
      + '  <span class="gcplat-dot"></span>'
      + '  <div><b>已连接 · ' + esc(name) + '</b>'
      + '  <small>连接状态：已连接 · AI 助理与网页端同步生效</small></div>'
      + '</div>'
      + '<div class="gcplat-kv">'
      + '  <div><i>连接平台</i>' + esc(name) + '</div>'
      + '  <div><i>状态</i>已连接</div>'
      + '  <div><i>账号手机</i>' + esc(b.phoneMask || '—') + '</div>'
      + '  <div><i>连接方式</i>' + esc(src) + '</div>'
      + '  <div><i>连接时间</i>' + esc(fmt(b.boundAt)) + '</div>'
      + '</div>'
      + '<div class="gcplat-row">'
      + '  <button class="gcplat-btn danger" id="gcPlatUnbind"' + (st.busy ? ' disabled' : '') + '>' + (st.busy ? '解绑中…' : '解绑') + '</button>'
      + '  <span style="font-size:11.5px;color:#7b8ba6">换平台需先解绑，再连接新的平台</span>'
      + '</div>'
      + (b.phoneMask ? '' : '<div class="gcplat-mini">这条连接是早期版本建立的，建议解绑后按新方式重新连接（手机号 + 登录密码），连接状态会更完整。</div>')
      + (st.stale ? '<div class="gcplat-mini">暂时读不到最新状态，下面显示的是上次同步的结果；刷新或重新进入本页会自动同步，已连接不会被误清。</div>' : '')
      + '<div class="gcplat-msg' + (st.msgKind ? ' ' + st.msgKind : '') + '" id="gcPlatMsg">' + esc(st.msg) + '</div>';
    box.setAttribute('data-plat-state', 'bound');
    syncSection('bound', name);
    bindBound();
  }

  function renderAll() {
    injectStyle();
    if (!tok()) { st.bound = null; syncSection('login', ''); renderLogin(); return; }
    if (st.bound) { renderBound(); return; }
    syncSection('free', '');
    renderPickers();
  }

  /* 卡片标题右侧的小徽标：已连接时改成绿色「已连接 · 平台名」，未连接时保留原有提示 */
  function syncSection(state, name) {
    var card = $('gcPlatCard');
    if (!card) return;
    card.setAttribute('data-plat-state', state);
    var chip = card.querySelector('.gc-pf-sec-title span');
    if (!chip) return;
    if (state === 'bound') {
      chip.textContent = '已连接 · ' + (name || '平台');
      chip.style.color = '#0aa06e';
    } else {
      chip.textContent = '一个账号只能连一个平台';
      chip.style.color = '#2563eb';
    }
  }

  /* ---------------- 交互 ---------------- */
  function bindPickers() {
    var box = root();
    if (!box) return;
    var items = box.querySelectorAll('.gcplat-item');
    for (var i = 0; i < items.length; i++) {
      items[i].addEventListener('click', function () {
        st.picked = this.getAttribute('data-pid') || '';
        st.msg = '';
        st.msgKind = '';
        renderPickers();
      });
    }
    var phone = $('gcPlatPhone');
    if (phone) {
      phone.addEventListener('input', function () { st.phone = this.value.replace(/[^\d]/g, '').slice(0, 11); });
    }
    var pass = $('gcPlatPass');
    if (pass) pass.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitClaim(); });
    var btn = $('gcPlatSubmit');
    if (btn) btn.addEventListener('click', submitClaim);
  }

  function bindBound() {
    var btn = $('gcPlatUnbind');
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (st.busy) return;
      var name = (st.bound && (st.bound.platformName || st.bound.platform)) || '平台';
      if (!confirm('确认解绑与「' + name + '」的连接？解绑后该 AI 助理将无法再读取你的馆内数据，你随时可以重新连接。')) return;
      st.busy = true;
      btn.disabled = true;
      btn.textContent = '解绑中…';
      post('unbind').then(function (r) {
        st.busy = false;
        if (r && r.ok) {
          st.bound = null;
          st.picked = '';
          st.msg = '';
          st.msgKind = '';
          st.stale = false;
          renderAll();
          setMsg('已解绑，可以连接到新的平台了', 'ok');
          toast(r.hint || '已解绑「' + name + '」');
          markBound();
          broadcast('unbound', { platform: name });
          fire('gc:platform-unbound', { platform: name });
          /* 以服务端为准再对一次，避免本地与后端不一致 */
          load(true, true);
        } else if (r && r.error === 'unauthorized') {
          renderAll();
          setMsg('登录状态已失效，请重新登录后再解绑', 'err');
        } else {
          renderAll();
          setMsg((r && r.hint) || '解绑失败，请稍后再试（连接状态未改变）', 'err');
        }
      });
    });
  }

  function submitClaim() {
    if (st.busy) return;
    if (!st.picked) { setMsg('请先选择一个要连接的平台', 'err'); return; }
    var phoneEl = $('gcPlatPhone');
    var passEl = $('gcPlatPass');
    var phone = String((phoneEl && phoneEl.value) || st.phone || '').replace(/[^\d]/g, '');
    var password = String((passEl && passEl.value) || '');
    if (!/^1[3-9]\d{9}$/.test(phone)) { setMsg('请输入正确的 11 位手机号', 'err'); return; }
    if (password.length < 4) { setMsg('请输入馆内登录密码', 'err'); return; }

    st.phone = phone;
    st.busy = true;
    st.msg = '';
    st.msgKind = '';
    renderPickers();
    setMsg('正在确认账号…');

    post('claim', { platform: st.picked, phone: phone, password: password }).then(function (r) {
      st.busy = false;
      if (r && r.ok) {
        st.bound = r.bound || null;
        st.msg = '';
        st.msgKind = '';
        st.stale = false;
        renderAll();
        setMsg('已连接，连接状态已保存', 'ok');
        toast(r.hint || ('已连接「' + (st.bound && st.bound.platformName) + '」'));
        markBound();
        broadcast('bound', { bound: st.bound });
        fire('gc:platform-bound', { bound: st.bound });
      } else if (r && r.bound) {
        /* 已绑定其它平台（409）：展示已连接态 + 引导先解绑，不退回未连接 */
        st.bound = r.bound;
        renderAll();
        setMsg((r && r.hint) || '每个账号只能连接一个平台，请先解绑当前平台', 'err');
      } else if (r && r.error === 'unauthorized') {
        renderAll();
        setMsg('登录状态已失效，请重新登录后再连接', 'err');
      } else {
        var keep = st.bound;
        renderAll();
        setMsg((r && r.hint) || '连接失败，请稍后再试', 'err');
        if (keep && !st.bound) { st.bound = keep; renderAll(); }
      }
    });
  }

  /* ---------------- 数据 ---------------- */
  function markBound() {
    try { localStorage.setItem(MARK, String(Date.now())); } catch (e) {}
  }
  /* 同源其它标签页同步：storage 事件在部分浏览器/隐私模式下不可靠，这里再走一次广播通道 */
  function broadcast(type, extra) {
    try {
      if (!window.BroadcastChannel) return;
      var bc = new BroadcastChannel('gc_platform_sync');
      var payload = { type: type, at: Date.now() };
      var k;
      for (k in (extra || {})) payload[k] = extra[k];
      bc.postMessage(payload);
      bc.close();
    } catch (e) {}
  }
  function fire(name, detail) {
    try { window.dispatchEvent(new CustomEvent(name, { detail: detail || {} })); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent(name, { detail: detail || {} })); } catch (e) {}
  }
  /* 同一次操作 / 同一时刻只发一条 get，避免 focus、visibility、storage 连发重复请求 */
  function load(force, quiet) {
    if (!tok()) {
      st.loaded = true;
      st.bound = null;
      st.stale = false;
      renderAll();
      return Promise.resolve();
    }
    if (loading) return loading;
    if (!force && st.loaded) { renderAll(); return Promise.resolve(); }
    var box = root();
    if (box && !quiet && !st.bound) box.innerHTML = '<div class="gcplat-kv">正在读取连接状态…</div>';
    loading = post('get').then(function (r) {
      loading = null;
      st.loaded = true;
      st.lastTry = Date.now();
      if (r && r.ok) {
        st.platforms = r.platforms || st.platforms;
        st.bound = r.bound || null;
        st.stale = false;
        if (st.bound) st.picked = st.bound.platform || st.picked;
        else st.picked = '';
      } else if (r && r.error === 'unauthorized') {
        st.platforms = [];
        st.bound = null;
        st.stale = false;
      } else {
        /* 网络 / 服务异常：保留上次状态，绝不把「已连接」降级成「未连接」 */
        st.stale = true;
      }
      renderAll();
      return r;
    });
    return loading;
  }
  /* 页面重新可见 / 重新进入「我的」时静默对齐一次服务端状态，带最小间隔防抖；
     间隔内的请求不会被丢弃，而是延后到间隔结束时补发一次（保证最终一定对齐） */
  function refreshSoon(gap) {
    var wait = typeof gap === 'number' ? gap : 1500;
    var left = wait - (Date.now() - (st.lastTry || 0));
    if (left <= 0) {
      if (refreshTimer) { clearTimeout(refreshTimer); refreshTimer = null; }
      st.loaded = false;
      return load(true, true);
    }
    if (refreshTimer) return;
    refreshTimer = setTimeout(function () {
      refreshTimer = null;
      st.loaded = false;
      load(true, true);
    }, left);
  }

  function onLogin() { st.loaded = false; st.msg = ''; st.msgKind = ''; load(true, true); }
  function onLogout() {
    st.loaded = true; st.bound = null; st.picked = ''; st.phone = ''; st.msg = ''; st.msgKind = ''; st.stale = false;
    renderAll();
  }

  function init() {
    if (!$('gcPlatCard')) return;
    injectStyle();
    load();
    /* 登录/登出：全站事件在 window 上（gc-account.js），同时兼容旧的 document 事件 */
    window.addEventListener('gc:acct-login', onLogin);
    window.addEventListener('gc:acct-logout', onLogout);
    document.addEventListener('gc:login', onLogin);
    document.addEventListener('gc:logout', onLogout);
    /* 连接页 / 其它标签页连上或解绑后广播：立即重新拉状态 */
    window.addEventListener('storage', function (e) {
      if (!e || !e.key) { st.loaded = false; refreshSoon(300); return; }
      if (e.key === TK || e.key === MARK || e.key === 'gcAcctToken') { st.loaded = false; refreshSoon(300); }
    });
    /* 移动端从连接页返回、桌面端切回标签页、重新打开「我的」：都对齐一次 */
    document.addEventListener('gc:acct-shown', function () { refreshSoon(800); });
    /* 同源其它标签页（含连接页 connect.html）连上/解绑时的即时广播，不依赖 storage 事件的时序 */
    try {
      if (window.BroadcastChannel) {
        var bc = new BroadcastChannel('gc_platform_sync');
        bc.onmessage = function (ev) {
          var d = (ev && ev.data) || {};
          if (!d.type) return;
          st.loaded = false;
          if (d.type === 'bound') refreshSoon(0); else refreshSoon(300);
        };
      }
    } catch (e) {}
    document.addEventListener('visibilitychange', function () { if (!document.hidden) refreshSoon(); });
    window.addEventListener('focus', function () { refreshSoon(); });
    window.addEventListener('pageshow', function (e) { if (e && e.persisted) refreshSoon(300); });
    window.addEventListener('hashchange', function () { refreshSoon(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.GCPlatformBind = {
    reload: function () { st.loaded = false; return load(true); },
    refresh: function () { st.loaded = false; return load(true, true); },
    state: function () { return { bound: st.bound, loaded: st.loaded, stale: st.stale }; }
  };
})();
