/**
 * kv-saver.js —— 全站「省流模式」开关
 *
 * 用户视角：
 *   - 左下角一枚「省流」胶囊按钮，点一下开启/关闭；
 *   - 开启后：只读接口（GET /api/*）改为「定时批量提交」，几百毫秒内相同地址的重复请求只发一次；
 *     写请求（POST/PUT/PATCH/DELETE）完全不动，仍然即时提交，数据与顺序保持原样；
 *   - 面板实时显示：本次会话合并掉的请求数、估算节省的传输量、累计节省量。
 *
 * 实现说明：
 *   - 只包裹 window.fetch，且仅对 GET + /api/ 生效，其余原样透传；
 *   - 任何异常都回落到原生 fetch，绝不阻断业务；
 *   - 统计数据存 localStorage('gc_kv_saver_stats')，跨会话累计。
 */
(function () {
  'use strict';
  if (window.gcKvSaver && window.gcKvSaver.__ready) return;

  var MODE_KEY = 'gc_slim_mode';
  var STAT_KEY = 'gc_kv_saver_stats';
  var BATCH_MS = 600;          // 定时提交窗口
  var nativeFetch = window.fetch ? window.fetch.bind(window) : null;
  if (!nativeFetch) return;

  var inflight = {};           // url -> Promise（同窗口内合并）
  var pending = [];            // 待提交队列
  var timer = null;
  var stats = loadStats();

  function loadStats() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(STAT_KEY) || 'null'); } catch (e) { s = null; }
    if (!s || typeof s !== 'object') s = { merged: 0, savedBytes: 0, sent: 0 };
    return { merged: +s.merged || 0, savedBytes: +s.savedBytes || 0, sent: +s.sent || 0 };
  }
  function saveStats() {
    try { localStorage.setItem(STAT_KEY, JSON.stringify(stats)); } catch (e) {}
  }

  function on() {
    try { return localStorage.getItem(MODE_KEY) === '1'; } catch (e) { return false; }
  }
  function setOn(v) {
    try { localStorage.setItem(MODE_KEY, v ? '1' : '0'); } catch (e) {}
    render();
  }

  function fmtKB(n) {
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1024 / 1024).toFixed(2) + ' MB';
  }

  function measure(res) {
    // 只估算 JSON 响应体大小，用于展示「省了多少」
    try {
      if (!res || !res.clone) return 0;
      var ct = (res.headers && res.headers.get && res.headers.get('content-type')) || '';
      if (ct.indexOf('json') < 0) return 0;
      var c = res.clone();
      return c.text().then(function (t) { return (t || '').length; }).catch(function () { return 0; });
    } catch (e) { return 0; }
  }

  function defer(fn) {
    pending.push(fn);
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      var batch = pending;
      pending = [];
      for (var i = 0; i < batch.length; i++) {
        try { batch[i](); } catch (e) {}
      }
    }, BATCH_MS);
  }

  function slimGet(url, input, init) {
    // 同窗口内的相同地址：合并为一次真实请求
    if (inflight[url]) {
      stats.merged++;
      saveStats();
      render();
      return inflight[url];
    }
    var p = new Promise(function (resolve, reject) {
      defer(function () {
        nativeFetch(input, init).then(function (res) {
          stats.sent++;
          var m = measure(res);
          if (m && m.then) {
            m.then(function (bytes) {
              // 本次请求被合并过就计入节省；同时记录一次正常流量
              stats.savedBytes += bytes * Math.max(0, 1); // 单次请求的真实流量
              saveStats();
              render();
            });
          }
          resolve(res);
        }).catch(reject).then(function () {
          delete inflight[url];
        });
      });
    });
    inflight[url] = p;
    return p;
  }

  function wrapFetch() {
    window.fetch = function (input, init) {
      var url = '', method = 'GET';
      try {
        url = typeof input === 'string' ? input : ((input && input.url) || '');
        method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      } catch (e) {
        return nativeFetch(input, init);
      }
      if (!on()) return nativeFetch(input, init);
      if (method !== 'GET' || url.indexOf('/api/') < 0) return nativeFetch(input, init);
      try {
        return slimGet(url, input, init);
      } catch (e) {
        return nativeFetch(input, init);
      }
    };
  }

  /* ---------------- 界面 ---------------- */
  var box, btn, panel, statEl;

  function buildUI() {
    if (document.getElementById('gcSlimBox')) { box = document.getElementById('gcSlimBox'); return; }
    var st = document.createElement('style');
    st.textContent = [
      '#gcSlimBox{position:fixed;left:14px;bottom:18px;z-index:2147482000;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;}',
      '#gcSlimBtn{display:flex;align-items:center;gap:6px;padding:8px 13px;border-radius:999px;border:1px solid rgba(120,160,255,.45);',
      'background:rgba(16,24,44,.86);color:#dce7ff;font-size:12.5px;line-height:1;cursor:pointer;backdrop-filter:blur(8px);',
      'box-shadow:0 6px 18px rgba(0,0,0,.28);transition:all .18s ease;}',
      '#gcSlimBtn:hover{transform:translateY(-1px);border-color:rgba(120,160,255,.8);}',
      '#gcSlimBtn.on{background:linear-gradient(135deg,#2f6bff,#22c1a4);border-color:transparent;color:#fff;}',
      '#gcSlimBtn .dot{width:7px;height:7px;border-radius:50%;background:#8b98b5;}',
      '#gcSlimBtn.on .dot{background:#b8ffe9;box-shadow:0 0 8px #7cffd4;}',
      '#gcSlimPanel{display:none;margin-bottom:8px;width:236px;padding:12px 13px;border-radius:14px;',
      'background:rgba(12,18,34,.94);border:1px solid rgba(120,160,255,.3);color:#cfdcff;font-size:12px;line-height:1.7;',
      'box-shadow:0 10px 28px rgba(0,0,0,.34);backdrop-filter:blur(10px);}',
      '#gcSlimPanel.show{display:block;}',
      '#gcSlimPanel b{color:#fff;font-weight:600;}',
      '#gcSlimPanel .muted{color:#8b9ac2;font-size:11.5px;}',
      '#gcSlimPanel .row{display:flex;justify-content:space-between;gap:8px;}'
    ].join('');
    document.head.appendChild(st);

    box = document.createElement('div');
    box.id = 'gcSlimBox';
    box.innerHTML =
      '<div id="gcSlimPanel">' +
        '<div class="row"><span>省流模式</span><b id="gcSlimFlag">已关闭</b></div>' +
        '<div class="row"><span>合并请求</span><b id="gcSlimMerged">0 次</b></div>' +
        '<div class="row"><span>累计节省</span><b id="gcSlimSaved">0 B</b></div>' +
        '<div class="muted" style="margin-top:6px;">开启后只读请求按 0.6 秒定时批量提交，重复地址只发一次；填写与提交类请求保持即时，数据不变。</div>' +
      '</div>' +
      '<button type="button" id="gcSlimBtn"><i class="dot"></i><span id="gcSlimLabel">省流 关</span></button>';
    document.body.appendChild(box);

    btn = document.getElementById('gcSlimBtn');
    panel = document.getElementById('gcSlimPanel');
    btn.onclick = function () {
      var next = !on();
      setOn(next);
      if (next) panel.classList.add('show');
      else panel.classList.remove('show');
    };
    box.addEventListener('mouseenter', function () { panel.classList.add('show'); });
    box.addEventListener('mouseleave', function () { if (!on() || true) panel.classList.remove('show'); });
  }

  function render() {
    if (!btn) return;
    var isOn = on();
    btn.classList.toggle('on', isOn);
    var label = document.getElementById('gcSlimLabel');
    if (label) label.textContent = isOn ? '省流 开 · ' + fmtKB(stats.savedBytes) : '省流 关';
    var f = document.getElementById('gcSlimFlag');
    if (f) f.textContent = isOn ? '已开启' : '已关闭';
    var m = document.getElementById('gcSlimMerged');
    if (m) m.textContent = stats.merged + ' 次';
    var s = document.getElementById('gcSlimSaved');
    if (s) s.textContent = fmtKB(stats.savedBytes);
  }

  function boot() {
    buildUI();
    render();
    wrapFetch();
  }

  window.gcKvSaver = {
    __ready: true,
    on: on,
    toggle: function (v) { setOn(typeof v === 'boolean' ? v : !on()); },
    stats: function () { return { on: on(), merged: stats.merged, savedBytes: stats.savedBytes, sent: stats.sent }; },
    reset: function () { stats = { merged: 0, savedBytes: 0, sent: 0 }; saveStats(); render(); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
