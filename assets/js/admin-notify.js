/*!
 * admin-notify.js —— 后台「消息通知」管理页脚本
 * 能力：单发 / 批量群发（多选、全选、搜索）、内置正式模板、自定义标题正文、
 *       通知类型与级别、奖励券关联（专属券码生成 / 已有券码）、立即 / 定时 / 每天循环、
 *       发送记录与撤销未投递任务。
 * 依赖：/api/notify（X-Admin-Token 鉴权）
 */
(function () {
  'use strict';

  var TOKEN_KEYS = ['gc_admin_token', 'gc_admin_notify_token', 'aa_admin_token'];
  var state = {
    token: '',
    templates: [],
    targets: [],
    sel: {},
    tasks: [],
    logs: [],
    stats: {},
    level: 'info',
    couponMode: 'none'
  };

  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function ls(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function lsset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function msg(text, type) {
    var box = $('#anMsg');
    if (!box) return;
    box.className = 'an-msg on ' + (type || 'info');
    box.textContent = text;
    if (type !== 'error') {
      clearTimeout(msg._t);
      msg._t = setTimeout(function () { box.classList.remove('on'); }, 6000);
    }
  }

  function api(path, opt) {
    opt = opt || {};
    var headers = { 'Accept': 'application/json' };
    if (state.token) headers['X-Admin-Token'] = state.token;
    var init = { method: opt.method || 'GET', headers: headers, credentials: 'same-origin', cache: 'no-store' };
    if (opt.body) {
      headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(opt.body);
    }
    if (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) init.signal = AbortSignal.timeout(20000);
    return fetch(path, init).then(function (r) {
      return r.text().then(function (t) {
        var d = null;
        try { d = t ? JSON.parse(t) : null; } catch (e) { d = null; }
        if (r.status === 401) {
          msg('管理员校验失败：请在页面顶部填入后台管理员令牌（X-Admin-Token），或先登录后台后台会话。', 'error');
          throw new Error('unauthorized');
        }
        if (!r.ok || !d) throw new Error((d && (d.message || d.error)) || ('HTTP ' + r.status));
        return d;
      });
    });
  }

  /* ── 令牌 ── */
  function initToken() {
    var t = '';
    for (var i = 0; i < TOKEN_KEYS.length; i++) { if (!t) t = ls(TOKEN_KEYS[i]); }
    state.token = t;
    var input = $('#anToken');
    if (input) input.value = t;
    var save = $('#anTokenSave');
    if (save) {
      save.addEventListener('click', function () {
        state.token = ($('#anToken').value || '').trim();
        lsset('gc_admin_notify_token', state.token);
        msg('令牌已保存到本机浏览器', 'ok');
        loadTemplates();
        loadTasks();
      });
    }
  }

  /* ── 模板 ── */
  function loadTemplates() {
    return api('/api/notify?action=templates').then(function (d) {
      state.templates = (d && d.templates) || [];
      renderTemplates();
    }).catch(function () {});
  }

  function renderTemplates() {
    var box = $('#anTplList');
    if (!box) return;
    if (!state.templates.length) {
      box.innerHTML = '<div class="an-empty">模板加载失败，可直接手写标题与正文</div>';
      return;
    }
    var h = '';
    state.templates.forEach(function (t, i) {
      h += '<button type="button" class="an-tpl" data-i="' + i + '">'
        + '<b>' + esc(t.name) + '</b>'
        + '<span>' + esc(t.title) + '</span>'
        + '<i>类型 ' + esc(t.type) + ' · 级别 ' + esc(t.level) + '</i>'
        + '</button>';
    });
    box.innerHTML = h;
    $$('#anTplList .an-tpl').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = state.templates[Number(b.getAttribute('data-i'))];
        if (!t) return;
        $('#anTitle').value = t.title || '';
        $('#anText').value = t.text || '';
        $('#anType').value = t.type || 'system';
        $('#anUrl').value = t.url || '';
        setLevel(t.level || 'info');
        $$('#anTplList .an-tpl').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        msg('已套用模板「' + t.name + '」，{username} 会自动替换为收件人名称', 'ok');
      });
    });
  }

  function setLevel(lv) {
    state.level = lv;
    $$('#anLevel button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-lv') === lv);
    });
  }

  /* ── 收件人 ── */
  function searchTargets(q) {
    var url = '/api/notify?action=admin/targets&q=' + encodeURIComponent(q || '');
    msg('正在搜索收件人…', 'info');
    return api(url).then(function (d) {
      state.targets = (d && d.targets) || [];
      renderTargets();
      msg('共找到 ' + state.targets.length + ' 个用户', 'ok');
    }).catch(function (e) { if (e.message !== 'unauthorized') msg('搜索失败：' + e.message, 'error'); });
  }

  function keyOf(t) { return String(t.uid || t.contact || t.label || ''); }

  function renderTargets() {
    var box = $('#anTargetList');
    if (!box) return;
    if (!state.targets.length) {
      box.innerHTML = '<div class="an-empty">未找到用户，试试输入完整手机号（如 13801009767）</div>';
    } else {
      var h = '';
      state.targets.forEach(function (t, i) {
        var k = keyOf(t);
        var checked = state.sel[k] ? ' checked' : '';
        h += '<label class="an-user"><input type="checkbox" data-k="' + esc(k) + '"' + checked + '>'
          + '<span class="u-name">' + esc(t.username || t.label || '未命名') + '</span>'
          + '<span class="u-phone">' + esc(t.contact || '无手机号') + '</span>'
          + (t.uid ? '<span class="u-uid">UID ' + esc(String(t.uid).slice(0, 10)) + '</span>' : '<span class="u-uid">未注册</span>')
          + '</label>';
      });
      box.innerHTML = h;
      $$('#anTargetList input[type=checkbox]').forEach(function (cb) {
        cb.addEventListener('change', function () {
          var k = cb.getAttribute('data-k');
          if (cb.checked) state.sel[k] = findTarget(k); else delete state.sel[k];
          renderSelected();
        });
      });
    }
    renderSelected();
  }

  function findTarget(k) {
    for (var i = 0; i < state.targets.length; i++) if (keyOf(state.targets[i]) === k) return state.targets[i];
    return { label: k, contact: /^1\d{10}$/.test(k) ? k : '', uid: '' };
  }

  function renderSelected() {
    var box = $('#anSelected');
    var keys = Object.keys(state.sel);
    $('#anSelCount').textContent = keys.length;
    if (!box) return;
    if (!keys.length) { box.innerHTML = '<span class="an-empty-inline">尚未选择收件人</span>'; return; }
    var h = '';
    keys.forEach(function (k) {
      var t = state.sel[k];
      h += '<span class="an-chip">' + esc(t.label || t.username || t.contact || k)
        + '<b data-del="' + esc(k) + '">×</b></span>';
    });
    box.innerHTML = h;
    $$('#anSelected b[data-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        delete state.sel[b.getAttribute('data-del')];
        renderTargets();
      });
    });
  }

  /* ── 提交发送 ── */
  function couponPayload() {
    if (state.couponMode === 'none') return { mode: 'none' };
    if (state.couponMode === 'existing') {
      return { mode: 'existing', code: ($('#anCouponCode').value || '').trim() };
    }
    return {
      mode: 'generate',
      type: ($('#anCouponType').value || '').trim() || '站内通知券',
      value: ($('#anCouponValue').value || '').trim(),
      note: ($('#anCouponNote').value || '').trim(),
      validDays: Number($('#anCouponDays').value || 30)
    };
  }

  function schedulePayload() {
    var mode = 'now';
    var r = $$('input[name=anWhen]').filter(function (x) { return x.checked; })[0];
    if (r) mode = r.value;
    if (mode === 'at') {
      var v = ($('#anAt').value || '').trim();
      if (!v) throw new Error('请填写定时发送时间');
      return { mode: 'at', at: v };
    }
    if (mode === 'daily') {
      var t = ($('#anDaily').value || '').trim();
      if (!t) throw new Error('请填写每天发送时间');
      return { mode: 'daily', time: t };
    }
    return { mode: 'now' };
  }

  function submitSend() {
    var title = ($('#anTitle').value || '').trim();
    var text = ($('#anText').value || '').trim();
    if (!title) return msg('请填写通知标题', 'error');
    if (!text) return msg('请填写通知正文', 'error');
    var audience = 'targets';
    var targets = Object.keys(state.sel).map(function (k) { return state.sel[k]; });
    var all = $('#anAll').checked;
    if (all) audience = 'all';
    if (!all && !targets.length) return msg('请先选择收件人（或勾选「全部用户」）', 'error');

    var payload = {
      action: 'admin/send',
      title: title,
      text: text,
      type: $('#anType').value || 'system',
      level: state.level || 'info',
      url: ($('#anUrl').value || '').trim(),
      audience: audience,
      targets: targets,
      coupon: couponPayload(),
      guestVisible: $('#anGuest').checked,
      createdBy: 'admin-notify'
    };
    try { payload.schedule = schedulePayload(); } catch (e) { return msg(e.message, 'error'); }

    var btn = $('#anSend');
    btn.disabled = true;
    btn.textContent = '提交中…';
    api('/api/notify', { method: 'POST', body: payload }).then(function (d) {
      btn.disabled = false;
      btn.textContent = '发送通知';
      if (d && d.ok) {
        msg(d.message || '已提交', 'ok');
        renderResult(d);
        loadTasks();
      } else {
        msg((d && (d.message || d.code)) || '发送失败', 'error');
      }
    }).catch(function (e) {
      btn.disabled = false;
      btn.textContent = '发送通知';
      if (e.message !== 'unauthorized') msg('发送失败：' + e.message, 'error');
    });
  }

  function renderResult(d) {
    var box = $('#anResult');
    if (!box) return;
    var t = d.task || {};
    var rows = '';
    (d.targets || []).forEach(function (x) {
      rows += '<tr><td>' + esc(x.label || x.username || '') + '</td><td>' + esc(x.contact || '-') + '</td>'
        + '<td>' + esc(x.uid || '-') + '</td><td>' + esc(x.couponCode || '-') + '</td></tr>';
    });
    box.innerHTML = '<div class="an-result on">'
      + '<div class="r-title">本次通知已受理</div>'
      + '<div class="r-line">任务 ID：<b>' + esc(t.id || '-') + '</b> · 标题：' + esc(t.title || '') + '</div>'
      + '<div class="r-line">发送方式：' + esc((t.schedule && t.schedule.mode) || 'now')
      + ((t.schedule && t.schedule.time) ? (' · 每天 ' + esc(t.schedule.time)) : '')
      + ((t.schedule && t.schedule.at) ? (' · 定时 ' + esc(String(t.schedule.at).replace('T', ' ').slice(0, 16))) : '')
      + ' · 立即投递数：' + esc(String(d.immediate || 0)) + '</div>'
      + '<table class="an-table"><thead><tr><th>收件人</th><th>手机号</th><th>UID</th><th>专属券码</th></tr></thead><tbody>'
      + rows + '</tbody></table></div>';
  }

  /* ── 任务与记录 ── */
  function loadTasks() {
    return api('/api/notify?action=admin/tasks').then(function (d) {
      state.tasks = (d && d.tasks) || [];
      state.logs = (d && d.logs) || [];
      state.stats = (d && d.stats) || {};
      renderTasks(d);
    }).catch(function () {});
  }

  var STATUS_TEXT = { pending: '待投递', scheduled: '已定时', active: '循环中', sent: '已投递', revoked: '已撤销' };
  var MODE_TEXT = { now: '立即', at: '定时', daily: '每天循环' };

  function renderTasks(d) {
    var box = $('#anTaskList');
    if (!box) return;
    var st = state.stats || {};
    $('#anStats').innerHTML = '<span>任务 <b>' + (d.total || 0) + '</b></span>'
      + '<span>待投递 <b>' + (st.pending || 0) + '</b></span>'
      + '<span>循环中 <b>' + (st.active || 0) + '</b></span>'
      + '<span>已投递 <b>' + (st.sent || 0) + '</b></span>'
      + '<span>累计送达 <b>' + (st.delivered || 0) + '</b> 人次</span>'
      + '<span class="an-time">服务器时间（UTC+8）：<b>' + esc(d.serverSh || '') + '</b></span>';

    if (!state.tasks.length) {
      box.innerHTML = '<div class="an-empty">暂无通知任务</div>';
    } else {
      var h = '<table class="an-table"><thead><tr><th>标题</th><th>类型</th><th>对象</th><th>方式</th><th>状态</th><th>累计送达</th><th>创建时间</th><th>操作</th></tr></thead><tbody>';
      state.tasks.forEach(function (t) {
        var sc = t.schedule || {};
        var when = MODE_TEXT[sc.mode] || sc.mode || '';
        if (sc.mode === 'daily') when += ' ' + (sc.time || '');
        if (sc.mode === 'at') when += ' ' + String(sc.at || '').replace('T', ' ').slice(0, 16);
        var canRevoke = (t.status === 'pending' || t.status === 'scheduled' || t.status === 'active');
        h += '<tr>'
          + '<td title="' + esc(t.title || '') + '">' + esc((t.title || '').slice(0, 22)) + '</td>'
          + '<td>' + esc(t.type || '') + '</td>'
          + '<td>' + ((t.targets || []).length) + ' 人' + (t.audience === 'all' ? '（全部）' : '') + '</td>'
          + '<td>' + esc(when) + '</td>'
          + '<td><span class="st-' + esc(t.status || '') + '">' + esc(STATUS_TEXT[t.status] || t.status || '') + '</span></td>'
          + '<td>' + esc(String(t.delivered || 0)) + '</td>'
          + '<td>' + esc(String(t.createdAt || '').replace('T', ' ').slice(0, 16)) + '</td>'
          + '<td>' + (canRevoke ? '<button class="an-link" data-revoke="' + esc(t.id) + '">撤销</button>' : '<span class="an-dim">-</span>') + '</td>'
          + '</tr>';
      });
      h += '</tbody></table>';
      box.innerHTML = h;
      $$('#anTaskList [data-revoke]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-revoke');
          if (!window.confirm('确认撤销该任务？撤销后未投递部分不会再发送。')) return;
          api('/api/notify', { method: 'POST', body: { action: 'admin/revoke', id: id } }).then(function (r) {
            msg((r && r.message) || '已撤销', 'ok');
            loadTasks();
          }).catch(function (e) { if (e.message !== 'unauthorized') msg('撤销失败：' + e.message, 'error'); });
        });
      });
    }
    renderLogs();
  }

  function renderLogs() {
    var box = $('#anLogList');
    if (!box) return;
    if (!state.logs.length) { box.innerHTML = '<div class="an-empty">暂无发送记录</div>'; return; }
    var h = '<table class="an-table"><thead><tr><th>时间</th><th>标题</th><th>方式</th><th>送达</th><th>券码</th></tr></thead><tbody>';
    state.logs.forEach(function (l) {
      h += '<tr><td>' + esc(String(l.at || '').replace('T', ' ').slice(0, 16)) + '</td>'
        + '<td>' + esc((l.title || '').slice(0, 24)) + '</td>'
        + '<td>' + esc(MODE_TEXT[l.mode] || l.mode || '') + '</td>'
        + '<td>' + esc(String(l.targets || 0)) + '</td>'
        + '<td>' + esc(((l.coupon || []).length) ? (l.coupon.length + ' 张') : '-') + '</td></tr>';
    });
    h += '</tbody></table>';
    box.innerHTML = h;
  }

  /* ── 券模式切换 ── */
  function bindCouponMode() {
    $$('#anCouponMode button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.couponMode = b.getAttribute('data-cm');
        $$('#anCouponMode button').forEach(function (x) { x.classList.toggle('on', x === b); });
        $('#anCouponGen').style.display = state.couponMode === 'generate' ? '' : 'none';
        $('#anCouponExist').style.display = state.couponMode === 'existing' ? '' : 'none';
      });
    });
  }

  function bindWhen() {
    $$('input[name=anWhen]').forEach(function (r) {
      r.addEventListener('change', function () {
        $('#anWhenAt').style.display = r.value === 'at' && r.checked ? '' : 'none';
        $('#anWhenDaily').style.display = r.value === 'daily' && r.checked ? '' : 'none';
      });
    });
  }

  /* ── URL 预填（用户管理页「发通知」按钮跳转过来） ── */
  function prefillFromUrl() {
    var q = new URLSearchParams(location.search);
    var phone = (q.get('phone') || '').replace(/\D/g, '');
    var uid = q.get('uid') || '';
    var name = q.get('name') || '';
    if (!phone && !uid && !name) return;
    var kw = phone || name || uid;
    var input = $('#anSearch');
    if (input) input.value = kw;
    searchTargets(kw).then(function () {
      var hit = state.targets.filter(function (t) {
        if (phone && String(t.contact || '').replace(/\D/g, '') === phone) return true;
        if (uid && String(t.uid || '') === String(uid)) return true;
        return false;
      })[0];
      if (hit) {
        state.sel[keyOf(hit)] = hit;
        renderTargets();
        msg('已预填收件人：' + (hit.label || hit.contact), 'ok');
      } else if (phone) {
        var stub = { uid: uid || '', contact: phone, username: name || '', label: name || phone };
        state.sel[keyOf(stub)] = stub;
        renderTargets();
        msg('该手机号尚未在后台用户列表中，仍可发送（按手机号投递）', 'info');
      }
      /* 眼睛落到编写区 */
      $('#anTitle').focus();
    });
  }

  /* ── 初始化 ── */
  function boot() {
    if (!$('#anSend')) return;
    initToken();
    bindCouponMode();
    bindWhen();
    setLevel('info');
    $('#anSend').addEventListener('click', submitSend);
    $('#anSearchBtn').addEventListener('click', function () { searchTargets(($('#anSearch').value || '').trim()); });
    $('#anSearch').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); searchTargets(($('#anSearch').value || '').trim()); }
    });
    $('#anSelAll').addEventListener('click', function () {
      state.targets.forEach(function (t) { state.sel[keyOf(t)] = t; });
      renderTargets();
    });
    $('#anSelNone').addEventListener('click', function () { state.sel = {}; renderTargets(); });
    $('#anAll').addEventListener('change', function () {
      if ($('#anAll').checked) msg('已选择「全部用户」群发，将发送给后台用户列表中的全部账号', 'info');
    });
    $('#anReload').addEventListener('click', function () { loadTasks(); msg('已刷新任务与记录', 'ok'); });
    $$('.an-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        var name = b.getAttribute('data-tab');
        $$('.an-tab').forEach(function (x) { x.classList.toggle('on', x === b); });
        $$('.an-pane').forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-pane') === name); });
        if (name === 'tasks') loadTasks();
      });
    });
    loadTemplates();
    loadTasks();
    prefillFromUrl();
    /* 默认时间：定时 = 明天 09:00，每天 = 09:00 */
    var d = new Date(Date.now() + 86400000);
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    $('#anAt').value = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T09:00';
    $('#anDaily').value = '09:00';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
