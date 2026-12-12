/**
 * user-quota-widget.js —— 用户侧「我的配额」面板（v1）
 *
 * 依赖接口：
 *   GET  /api/user-quota          → 今日限额 / 已用 / 剩余 / 券加成 / 人均流量份额
 *   POST /api/user-quota {action:'redeem', code}   → 凭券增加流量（服务端保证只核销一次）
 *
 * 设计要点：
 *   1. 只读展示 + 手动兑换，不参与聊天链路，不会阻塞主流程；
 *   2. 令牌复用站内既有账号令牌（X-Acct-Token / Bearer），未登录时给出明确提示；
 *   3. 颜色全部走 --gc-* 主题变量，浅色 / 深色下都能看清。
 */
(function () {
  'use strict';
  if (window.gcUserQuota) return;

  var STYLE_ID = 'gcUserQuotaStyle';
  var MASK_ID = 'gcUserQuotaMask';

  function token() {
    try {
      var t = localStorage.getItem('gc_acct_token') || localStorage.getItem('gcAcctToken') || '';
      if (t) return t;
      var m = document.cookie.match(/(?:^|;\s*)gc_acct_token=([^;]+)/);
      return m ? decodeURIComponent(m[1]) : '';
    } catch (e) { return ''; }
  }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var css = ''
      + '#' + MASK_ID + '{position:fixed;inset:0;z-index:99998;background:rgba(6,12,22,.55);display:none;align-items:center;justify-content:center;padding:18px}'
      + '#' + MASK_ID + '.on{display:flex}'
      + '.gcuq{width:min(420px,94vw);max-height:82vh;overflow:auto;border-radius:18px;padding:18px 18px 16px;'
      + '  background:var(--gc-surface-solid,#fff);color:var(--gc-text,#23303f);'
      + '  border:1px solid var(--gc-border-2,#adbccf);box-shadow:var(--gc-shadow-lg,0 18px 50px rgba(15,23,42,.28));'
      + '  font:13px/1.7 -apple-system,"PingFang SC",sans-serif}'
      + '.gcuq h3{margin:0 0 10px;font-size:15px;color:var(--gc-text-strong,#16202c)}'
      + '.gcuq .row{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px dashed var(--gc-divider,#d3dde9)}'
      + '.gcuq .row:last-of-type{border-bottom:0}'
      + '.gcuq .k{color:var(--gc-text-dim,#4d5d70)}'
      + '.gcuq .v{font-weight:600;color:var(--gc-text-strong,#16202c)}'
      + '.gcuq .bar{height:7px;border-radius:99px;background:var(--gc-surface-3,#e8eef7);margin:8px 0 12px;overflow:hidden}'
      + '.gcuq .bar i{display:block;height:100%;background:var(--gc-accent,#3f3fbf)}'
      + '.gcuq .tip{font-size:12px;color:var(--gc-text-dim,#4d5d70);margin:6px 0 10px}'
      + '.gcuq .err{font-size:12px;color:var(--gc-danger-fg,#b91c1c);margin:6px 0}'
      + '.gcuq input{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;font-size:13px;'
      + '  background:var(--gc-input-bg,#f7f9fc);color:var(--gc-text-strong,#16202c);border:1px solid var(--gc-border-2,#adbccf)}'
      + '.gcuq .ops{display:flex;gap:8px;margin-top:12px}'
      + '.gcuq button{flex:1;padding:9px;border-radius:10px;font-size:13px;cursor:pointer;'
      + '  background:var(--gc-surface-2,#f4f7fb);border:1px solid var(--gc-border-2,#adbccf);color:var(--gc-text,#23303f)}'
      + '.gcuq button.pri{background:var(--gc-accent,#3f3fbf);border-color:var(--gc-accent,#3f3fbf);color:#fff;font-weight:600}'
      + '.gcuq button:disabled{opacity:.55;cursor:default}';
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = css;
    document.head.appendChild(st);
  }

  function mask() {
    var m = document.getElementById(MASK_ID);
    if (m) return m;
    m = document.createElement('div');
    m.id = MASK_ID;
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    document.body.appendChild(m);
    return m;
  }

  function close() {
    var m = document.getElementById(MASK_ID);
    if (m) m.className = '';
  }

  function api(body) {
    var t = token();
    var opt = {
      method: body ? 'POST' : 'GET',
      credentials: 'include',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'X-Acct-Token': t }
    };
    if (t) opt.headers.Authorization = 'Bearer ' + t;
    if (body) opt.body = JSON.stringify(body);
    return fetch('/api/user-quota', opt).then(function (r) { return r.json(); });
  }

  function fmt(n) {
    if (n === null || n === undefined || n === '') return '不限';
    var v = Number(n);
    if (!isFinite(v)) return String(n);
    return v.toLocaleString('zh-CN');
  }

  function paint(el, d) {
    if (!d || d.ok === false) {
      var hint = (d && (d.hint || d.message)) || '读取配额失败，请稍后重试';
      el.innerHTML = '<h3>我的配额</h3><p class="err">' + hint + '</p>'
        + '<div class="ops"><button id="gcuqClose">关闭</button></div>';
      bindClose(el);
      return;
    }
    var q = d.quota || d.data || d;
    var lim = q.limits || {};
    var use = q.usage || {};
    var rem = q.remaining || {};
    var bonus = q.bonus || {};
    var tr = q.traffic || {};
    var bonusSum = (Number(bonus.kv || 0) + Number(bonus.op || 0) + Number(bonus.quota || 0));
    var kvPct = Number(lim.kv) > 0 ? Math.min(100, Math.round((Number(use.kv || 0) / Number(lim.kv)) * 100)) : 0;
    var share = tr.unlimited ? '不限量' : fmt(tr.share);
    el.innerHTML = ''
      + '<h3>我的配额（' + (q.day || '今日') + '）</h3>'
      + '<div class="row"><span class="k">KV 写入</span><span class="v">' + fmt(use.kv) + ' / ' + fmt(lim.kv) + '（剩余 ' + fmt(rem.kv) + '）</span></div>'
      + '<div class="bar"><i style="width:' + kvPct + '%"></i></div>'
      + '<div class="row"><span class="k">操作次数</span><span class="v">' + fmt(use.op) + ' / ' + fmt(lim.op) + '（剩余 ' + fmt(rem.op) + '）</span></div>'
      + '<div class="row"><span class="k">AI 额度</span><span class="v">' + fmt(use.quota) + ' / ' + fmt(lim.quota) + '（剩余 ' + fmt(rem.quota) + '）</span></div>'
      + '<div class="row"><span class="k">券加成</span><span class="v">' + (bonusSum > 0
        ? ('+KV ' + fmt(bonus.kv || 0) + ' / +操作 ' + fmt(bonus.op || 0) + ' / +额度 ' + fmt(bonus.quota || 0)
          + (bonus.coupons && bonus.coupons.length ? '（' + bonus.coupons.length + ' 张券）' : ''))
        : '无') + '</span></div>'
      + '<div class="row"><span class="k">今日人均流量份额</span><span class="v">' + share + '</span></div>'
      + '<div class="row"><span class="k">流量池 / 活跃用户</span><span class="v">' + (tr.unlimited ? '不限' : (fmt(tr.pool) + ' / ' + fmt(tr.active) + ' 人')) + '</span></div>'
      + (q.paid ? '<p class="tip">付费用户：已按付费档配额发放（高于默认值）。</p>' : '')
      + (Number(lim.kv) > 0 && Number(rem.kv) <= Math.max(1, Math.round(Number(lim.kv) * 0.1))
        ? '<p class="err">今日 KV 写入接近上限，超限后保存会被拒绝，明日 0 点恢复。</p>' : '')
      + '<p class="tip">兑换券可增加今日流量与额度，同一张券只能核销一次，服务端会记录来源。</p>'
      + '<input id="gcuqCode" placeholder="输入兑换券码，例如 GC-XXXX-XXXX" autocomplete="off">'
      + '<div class="ops"><button class="pri" id="gcuqRedeem">兑换</button><button id="gcuqClose">关闭</button></div>'
      + '<p class="tip" id="gcuqMsg"></p>';
    bindClose(el);
    var btn = el.querySelector('#gcuqRedeem');
    var msg = el.querySelector('#gcuqMsg');
    btn.onclick = function () {
      var code = (el.querySelector('#gcuqCode').value || '').trim();
      if (!code) { msg.className = 'err'; msg.textContent = '请先填写券码'; return; }
      btn.disabled = true;
      msg.className = 'tip'; msg.textContent = '正在核销…';
      api({ action: 'redeem', code: code, source: 'user-quota-widget' }).then(function (r) {
        btn.disabled = false;
        if (r && r.ok) {
          msg.className = 'tip';
          msg.textContent = (r.message || '兑换成功') + '，已刷新今日配额。';
          setTimeout(function () { load(el); }, 800);
        } else {
          msg.className = 'err';
          msg.textContent = (r && (r.hint || r.message)) || '兑换失败，请检查券码或稍后重试';
        }
      }, function () {
        btn.disabled = false;
        msg.className = 'err'; msg.textContent = '网络异常，兑换未完成';
      });
    };
  }

  function bindClose(el) {
    var b = el.querySelector('#gcuqClose');
    if (b) b.onclick = close;
  }

  function load(el) {
    el.innerHTML = '<h3>我的配额</h3><p class="tip">正在读取…</p>';
    api(null).then(function (d) { paint(el, d); }, function () {
      paint(el, { ok: false, message: '网络异常，未取到配额数据' });
    });
  }

  function open() {
    ensureStyle();
    var m = mask();
    var box = m.querySelector('.gcuq');
    if (!box) {
      box = document.createElement('div');
      box.className = 'gcuq';
      m.appendChild(box);
    }
    m.className = 'on';
    load(box);
  }

  window.gcUserQuota = { open: open, close: close, refresh: function () { var m = document.getElementById(MASK_ID); if (m) load(m.querySelector('.gcuq')); } };
})();
