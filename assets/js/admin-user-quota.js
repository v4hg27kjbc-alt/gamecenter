/**
 * admin-user-quota.js —— 后台「每日配额」配置面板（v1）
 *
 * 对应接口（functions/api/admin/user-quota.js）：
 *   GET  /api/admin/user-quota?action=defaults
 *   GET  /api/admin/user-quota?action=user&uid=<uid>
 *   POST /api/admin/user-quota  {action:'defaults', kv, op, quota, trafficPool, paidMultiplier}
 *   POST /api/admin/user-quota  {action:'override', uid, kv, op, quota, paid, note}
 *   POST /api/admin/user-quota  {action:'clear', uid}
 *
 * 鉴权：X-Admin-Token（与站内后台一致），令牌可在面板内填写并保存在本机 localStorage。
 * 说明：本面板只管理「默认值 / 单用户覆盖」，实际扣减在服务端写入前完成，超限直接拒绝。
 */
(function () {
  'use strict';
  if (window.gcAdminUserQuota) return;

  var TK = 'gc_admin_token';
  var BTN_ID = 'gcaqBtn';
  var MASK_ID = 'gcaqMask';
  var STYLE_ID = 'gcaqStyle';

  function adminToken() {
    try {
      var v = localStorage.getItem(TK);
      if (v) return String(v);
      var keys = ['gc_admin_token', 'gcAdminToken', 'admin_token', 'adminToken'];
      for (var i = 0; i < keys.length; i++) {
        var t = localStorage.getItem(keys[i]);
        if (t) { localStorage.setItem(TK, t); return String(t); }
      }
    } catch (e) {}
    return '';
  }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var css = ''
      + '#' + BTN_ID + '{position:fixed;right:18px;bottom:96px;z-index:9990;padding:10px 15px;border-radius:999px;cursor:pointer;'
      + '  font:600 13px/1 -apple-system,"PingFang SC",sans-serif;color:#fff;border:0;'
      + '  background:linear-gradient(135deg,#2f6fd0,#1b4b96);box-shadow:0 10px 24px rgba(47,111,208,.34)}'
      + '#' + MASK_ID + '{position:fixed;inset:0;z-index:99995;background:rgba(6,12,22,.55);display:none;align-items:center;justify-content:center;padding:18px}'
      + '#' + MASK_ID + '.on{display:flex}'
      + '.gcaq{width:min(520px,96vw);max-height:86vh;overflow:auto;border-radius:18px;padding:18px;'
      + '  background:var(--gc-surface-solid,#fff);color:var(--gc-text,#23303f);'
      + '  border:1px solid var(--gc-border-2,#adbccf);box-shadow:var(--gc-shadow-lg,0 18px 50px rgba(15,23,42,.3));'
      + '  font:13px/1.7 -apple-system,"PingFang SC",sans-serif}'
      + '.gcaq h3{margin:0 0 4px;font-size:15px;color:var(--gc-text-strong,#16202c)}'
      + '.gcaq .hint{font-size:12px;color:var(--gc-text-dim,#4d5d70);margin:0 0 12px}'
      + '.gcaq .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;margin-bottom:12px}'
      + '.gcaq label{display:block;font-size:12px;color:var(--gc-text-dim,#4d5d70);margin-bottom:4px}'
      + '.gcaq input{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;font-size:13px;'
      + '  background:var(--gc-input-bg,#f7f9fc);color:var(--gc-text-strong,#16202c);border:1px solid var(--gc-border-2,#adbccf)}'
      + '.gcaq .ops{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}'
      + '.gcaq button{padding:9px 14px;border-radius:10px;font-size:13px;cursor:pointer;'
      + '  background:var(--gc-surface-2,#f4f7fb);border:1px solid var(--gc-border-2,#adbccf);color:var(--gc-text,#23303f)}'
      + '.gcaq button.pri{background:var(--gc-accent,#3f3fbf);border-color:var(--gc-accent,#3f3fbf);color:#fff;font-weight:600}'
      + '.gcaq button:disabled{opacity:.55;cursor:default}'
      + '.gcaq .msg{font-size:12px;margin-top:10px;min-height:18px}'
      + '.gcaq .msg.err{color:var(--gc-danger-fg,#b91c1c)}'
      + '.gcaq .msg.ok{color:var(--gc-ok-fg,#047857)}'
      + '.gcaq .sep{height:1px;background:var(--gc-divider,#d3dde9);margin:14px 0}'
      + '.gcaq .cur{font-size:12px;color:var(--gc-text-dim,#4d5d70);white-space:pre-wrap}';
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = css;
    document.head.appendChild(st);
  }

  function api(method, query, body) {
    var url = '/api/admin/user-quota' + (query ? '?' + query : '');
    var opt = {
      method: method,
      credentials: 'include',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'X-Admin-Token': adminToken() }
    };
    if (body) opt.body = JSON.stringify(body);
    return fetch(url, opt).then(function (r) { return r.json().then(function (d) { return { status: r.status, d: d }; }); });
  }

  function num(el) {
    var v = (el && el.value || '').trim();
    if (!v) return null;
    var n = Number(v);
    return isFinite(n) && n >= 0 ? n : null;
  }

  function html() {
    return ''
      + '<h3>每日配额与流量分配</h3>'
      + '<p class="hint">每个用户每天在 KV 写入量、操作次数、AI 额度三项上有硬上限，超限写入会被直接拒绝并提示剩余额度。这里的默认值对所有用户生效，单用户覆盖优先。人均流量 = 流量池 ÷ 当日活跃用户数。</p>'
      + '<div class="grid">'
      + '  <div><label>KV 写入上限 / 天</label><input id="gcaqKv" type="number" min="0" placeholder="默认"></div>'
      + '  <div><label>操作次数上限 / 天</label><input id="gcaqOp" type="number" min="0" placeholder="默认"></div>'
      + '  <div><label>AI 额度上限 / 天</label><input id="gcaqQuota" type="number" min="0" placeholder="默认"></div>'
      + '  <div><label>每日流量池</label><input id="gcaqPool" type="number" min="0" placeholder="默认"></div>'
      + '  <div><label>付费用户倍数</label><input id="gcaqPaidMul" type="number" min="1" step="1" placeholder="默认"></div>'
      + '</div>'
      + '<div class="ops"><button class="pri" id="gcaqSaveDef">保存默认值</button><button id="gcaqLoadDef">读取当前默认值</button></div>'
      + '<div class="cur" id="gcaqDefView"></div>'
      + '<div class="sep"></div>'
      + '<h3>单用户覆盖</h3>'
      + '<div class="grid">'
      + '  <div><label>用户 UID</label><input id="gcaqUid" placeholder="用户 uid（账号标识）"></div>'
      + '  <div><label>付费标记</label><input id="gcaqPaid" placeholder="1 / 0 或 paid / free"></div>'
      + '  <div><label>KV 上限</label><input id="gcaqUKv" type="number" min="0" placeholder="不填则用默认"></div>'
      + '  <div><label>操作次数上限</label><input id="gcaqUOp" type="number" min="0" placeholder="不填则用默认"></div>'
      + '  <div><label>AI 额度上限</label><input id="gcaqUQuota" type="number" min="0" placeholder="不填则用默认"></div>'
      + '  <div><label>备注</label><input id="gcaqNote" placeholder="可选，如「年费会员」"></div>'
      + '</div>'
      + '<div class="ops"><button class="pri" id="gcaqSaveOvr">保存覆盖</button><button id="gcaqLoadUser">查询该用户</button><button id="gcaqClear">清除覆盖</button></div>'
      + '<div class="cur" id="gcaqUserView"></div>'
      + '<div class="ops"><button id="gcaqClose">关闭</button></div>'
      + '<div class="msg" id="gcaqMsg"></div>';
  }

  function bind(box) {
    var msg = box.querySelector('#gcaqMsg');
    function say(t, cls) { msg.className = 'msg ' + (cls || ''); msg.textContent = t || ''; }
    function busy(b, on) { if (b) b.disabled = !!on; }

    box.querySelector('#gcaqClose').onclick = close;

    box.querySelector('#gcaqLoadDef').onclick = function () {
      var b = this; busy(b, true); say('读取中…');
      api('GET', 'action=defaults').then(function (r) {
        busy(b, false);
        if (!r.d || r.d.ok === false) { say((r.d && (r.d.hint || r.d.message)) || '读取失败', 'err'); return; }
        var d = r.d.defaults || r.d.data || r.d;
        box.querySelector('#gcaqKv').value = d.kv == null ? '' : d.kv;
        box.querySelector('#gcaqOp').value = d.op == null ? '' : d.op;
        box.querySelector('#gcaqQuota').value = d.quota == null ? '' : d.quota;
        box.querySelector('#gcaqPool').value = d.trafficPool == null ? '' : d.trafficPool;
        box.querySelector('#gcaqPaidMul').value = d.paidMultiplier == null ? '' : d.paidMultiplier;
        box.querySelector('#gcaqDefView').textContent = '当前：KV ' + (d.kv == null ? '不限' : d.kv)
          + ' / 操作 ' + (d.op == null ? '不限' : d.op) + ' / 额度 ' + (d.quota == null ? '不限' : d.quota)
          + ' / 流量池 ' + (d.trafficPool == null ? 0 : d.trafficPool)
          + ' / 付费倍数 ' + (d.paidMultiplier == null ? 3 : d.paidMultiplier)
          + (d.updatedAt ? '（更新于 ' + d.updatedAt + '）' : '');
        say('已读取默认值', 'ok');
      }, function () { busy(b, false); say('网络异常', 'err'); });
    };

    box.querySelector('#gcaqSaveDef').onclick = function () {
      var b = this; busy(b, true); say('保存中…');
      var body = { action: 'defaults' };
      var kv = num(box.querySelector('#gcaqKv')); if (kv !== null) body.kv = kv;
      var op = num(box.querySelector('#gcaqOp')); if (op !== null) body.op = op;
      var qu = num(box.querySelector('#gcaqQuota')); if (qu !== null) body.quota = qu;
      var tp = num(box.querySelector('#gcaqPool')); if (tp !== null) body.trafficPool = tp;
      var pm = num(box.querySelector('#gcaqPaidMul')); if (pm !== null) body.paidMultiplier = pm;
      api('POST', '', body).then(function (r) {
        busy(b, false);
        if (r.d && r.d.ok) { say('默认值已保存，立即生效', 'ok'); box.querySelector('#gcaqLoadDef').click(); }
        else say((r.d && (r.d.hint || r.d.message)) || '保存失败', 'err');
      }, function () { busy(b, false); say('网络异常', 'err'); });
    };

    box.querySelector('#gcaqLoadUser').onclick = function () {
      var b = this; var uid = (box.querySelector('#gcaqUid').value || '').trim();
      if (!uid) { say('请先填写用户 UID', 'err'); return; }
      busy(b, true); say('查询中…');
      api('GET', 'action=user&uid=' + encodeURIComponent(uid)).then(function (r) {
        busy(b, false);
        if (!r.d || r.d.ok === false) { say((r.d && (r.d.hint || r.d.message)) || '查询失败', 'err'); return; }
        var s = r.d.status || r.d;
        var lim = s.limits || {}; var use = s.usage || {};
        box.querySelector('#gcaqUserView').textContent = '用户 ' + uid + '：\n'
          + '限额 KV ' + (lim.kv == null ? '默认' : lim.kv) + ' / 操作 ' + (lim.op == null ? '默认' : lim.op) + ' / 额度 ' + (lim.quota == null ? '默认' : lim.quota) + '\n'
          + '今日已用 KV ' + (use.kv || 0) + ' / 操作 ' + (use.op || 0) + ' / 额度 ' + (use.quota || 0) + '\n'
          + '券加成 +' + (s.bonus || 0) + (s.override ? '（存在单用户覆盖）' : '（使用默认值）');
        say('已读取用户状态', 'ok');
      }, function () { busy(b, false); say('网络异常', 'err'); });
    };

    box.querySelector('#gcaqSaveOvr').onclick = function () {
      var b = this; var uid = (box.querySelector('#gcaqUid').value || '').trim();
      if (!uid) { say('请先填写用户 UID', 'err'); return; }
      busy(b, true); say('保存中…');
      var body = { action: 'override', uid: uid };
      var kv = num(box.querySelector('#gcaqUKv')); if (kv !== null) body.kv = kv;
      var op = num(box.querySelector('#gcaqUOp')); if (op !== null) body.op = op;
      var qu = num(box.querySelector('#gcaqUQuota')); if (qu !== null) body.quota = qu;
      var pd = (box.querySelector('#gcaqPaid').value || '').trim();
      if (pd) body.paid = /^(1|true|yes|paid)$/i.test(pd);
      var nt = (box.querySelector('#gcaqNote').value || '').trim(); if (nt) body.note = nt;
      api('POST', '', body).then(function (r) {
        busy(b, false);
        if (r.d && r.d.ok) { say('单用户覆盖已保存', 'ok'); box.querySelector('#gcaqLoadUser').click(); }
        else say((r.d && (r.d.hint || r.d.message)) || '保存失败', 'err');
      }, function () { busy(b, false); say('网络异常', 'err'); });
    };

    box.querySelector('#gcaqClear').onclick = function () {
      var b = this; var uid = (box.querySelector('#gcaqUid').value || '').trim();
      if (!uid) { say('请先填写用户 UID', 'err'); return; }
      busy(b, true); say('清除中…');
      api('POST', '', { action: 'clear', uid: uid }).then(function (r) {
        busy(b, false);
        if (r.d && r.d.ok) { say('已清除该用户覆盖，回到默认值', 'ok'); box.querySelector('#gcaqLoadUser').click(); }
        else say((r.d && (r.d.hint || r.d.message)) || '清除失败', 'err');
      }, function () { busy(b, false); say('网络异常', 'err'); });
    };
  }

  function open() {
    ensureStyle();
    var m = document.getElementById(MASK_ID);
    if (!m) {
      m = document.createElement('div');
      m.id = MASK_ID;
      m.addEventListener('click', function (e) { if (e.target === m) close(); });
      document.body.appendChild(m);
    }
    m.innerHTML = '<div class="gcaq">' + html() + '</div>';
    m.className = 'on';
    bind(m.querySelector('.gcaq'));
    m.querySelector('#gcaqLoadDef').click();
  }

  function close() {
    var m = document.getElementById(MASK_ID);
    if (m) m.className = '';
  }

  function boot() {
    ensureStyle();
    if (document.getElementById(BTN_ID)) return;
    var b = document.createElement('button');
    b.id = BTN_ID;
    b.type = 'button';
    b.textContent = '配额设置';
    b.onclick = open;
    document.body.appendChild(b);
  }

  window.gcAdminUserQuota = { open: open, close: close };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
