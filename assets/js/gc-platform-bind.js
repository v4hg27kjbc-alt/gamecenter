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
  var st = {
    loaded: false,
    platforms: [],
    bound: null,
    picked: '',
    phone: '',
    busy: false,
    msg: '',
    msgKind: ''
  };

  function $(id) { return document.getElementById(id); }
  function root() { return $('gcPlatRoot'); }
  function tok() {
    try { return localStorage.getItem(TK) || localStorage.getItem('gcAcctToken') || ''; } catch (e) { return ''; }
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
    box.innerHTML = ''
      + '<div class="gcplat-state">'
      + '  <span class="gcplat-dot"></span>'
      + '  <div><b>已正式连接 · ' + esc(b.platformName || '平台') + '</b>'
      + '  <small>AI 助理与网页端同步生效，可正常调取馆内资源</small></div>'
      + '</div>'
      + '<div class="gcplat-kv">'
      + '  <div><i>账号手机</i>' + esc(b.phoneMask || '—') + '</div>'
      + '  <div><i>连接方式</i>' + esc(src) + '</div>'
      + '  <div><i>连接时间</i>' + esc(fmt(b.boundAt)) + '</div>'
      + '</div>'
      + '<div class="gcplat-row">'
      + '  <button class="gcplat-btn danger" id="gcPlatUnbind">断开连接</button>'
      + '  <span style="font-size:11.5px;color:#7b8ba6">换平台需先断开，再重新连接</span>'
      + '</div>'
      + (b.phoneMask ? '' : '<div class="gcplat-mini">这条连接是早期版本建立的，建议断开后按新方式重新连接（手机号 + 登录密码），连接状态会更完整。</div>')
      + '<div class="gcplat-msg' + (st.msgKind ? ' ' + st.msgKind : '') + '" id="gcPlatMsg">' + esc(st.msg) + '</div>';
    bindBound();
  }

  function renderAll() {
    injectStyle();
    if (!tok()) { renderLogin(); return; }
    if (st.bound) renderBound();
    else renderPickers();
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
      var name = (st.bound && st.bound.platformName) || '平台';
      if (!confirm('确认断开与「' + name + '」的连接？断开后该 AI 助理将无法再读取你的馆内数据。')) return;
      st.busy = true;
      btn.disabled = true;
      btn.textContent = '断开中…';
      post('unbind').then(function (r) {
        st.busy = false;
        if (r && r.ok) {
          st.bound = null;
          st.picked = '';
          st.msg = '';
          st.msgKind = '';
          renderAll();
          toast(r.hint || '已断开连接');
        } else {
          btn.disabled = false;
          btn.textContent = '断开连接';
          setMsg((r && r.hint) || '断开失败，请稍后再试', 'err');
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
        renderAll();
        toast(r.hint || '已正式连接');
        try { document.dispatchEvent(new CustomEvent('gc:platform-bound', { detail: { bound: st.bound } })); } catch (e) {}
      } else {
        var keep = st.bound;
        st.bound = (r && r.bound) || null;
        if (st.bound) { renderAll(); setMsg((r && r.hint) || '连接失败', 'err'); }
        else { renderPickers(); setMsg((r && r.hint) || '连接失败，请稍后再试', 'err'); }
        if (keep && !st.bound) st.bound = keep;
      }
    });
  }

  /* ---------------- 数据 ---------------- */
  function load(force) {
    if (!tok()) { renderAll(); return Promise.resolve(); }
    if (st.loaded && !force) { renderAll(); return Promise.resolve(); }
    var box = root();
    if (box) box.innerHTML = '<div class="gcplat-kv">正在读取连接状态…</div>';
    return post('get').then(function (r) {
      st.loaded = true;
      if (r && r.ok) {
        st.platforms = r.platforms || [];
        st.bound = r.bound || null;
        if (st.bound) st.picked = st.bound.platform || st.picked;
      } else if (r && r.error === 'unauthorized') {
        st.platforms = [];
        st.bound = null;
      }
      renderAll();
    });
  }

  function init() {
    if (!$('gcPlatCard')) return;
    injectStyle();
    load();
    window.addEventListener('storage', function (e) { if (e && e.key === TK) { st.loaded = false; load(true); } });
    document.addEventListener('gc:login', function () { st.loaded = false; load(true); });
    document.addEventListener('gc:logout', function () {
      st.loaded = false; st.bound = null; st.picked = ''; st.phone = ''; st.msg = '';
      renderAll();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.GCPlatformBind = { reload: function () { st.loaded = false; return load(true); } };
})();
