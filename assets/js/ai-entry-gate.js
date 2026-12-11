/**
 * ai-entry-gate.js —— 全站 AI 入口开关闸门
 *
 * 行为：
 *   1. 拉取 /api/ai-entries 拿到后台登记的 AI 入口清单；
 *   2. 对 enabled === false 的入口，按 selector 命中后隐藏（display:none !important）；
 *   3. 用 MutationObserver + 定时巡检防止脚本再次把它显示出来；
 *   4. 暴露 window.gcAiEntryGate.refresh() / state() 便于调试与后台联动。
 *
 * 说明：全站 AI 统一模型 kimi-k2.6，本脚本只控制入口显隐，不改任何请求参数。
 */
(function () {
  'use strict';
  if (window.gcAiEntryGate && window.gcAiEntryGate.__ready) return;

  var API = '/api/ai-entries';
  var CLS = 'gc-ai-entry-off';
  var state = { entries: [], loaded: false, hidden: 0 };

  function injectStyle() {
    if (document.getElementById('gcAiEntryGateStyle')) return;
    var s = document.createElement('style');
    s.id = 'gcAiEntryGateStyle';
    s.textContent = '.' + CLS + '{display:none !important;visibility:hidden !important;pointer-events:none !important;}';
    (document.head || document.documentElement).appendChild(s);
  }

  function hideBySelector(sel) {
    if (!sel) return 0;
    var list;
    try { list = document.querySelectorAll(sel); } catch (e) { return 0; }
    var n = 0;
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (!el || el.classList.contains(CLS)) continue;
      el.classList.add(CLS);
      n++;
    }
    return n;
  }

  function apply() {
    if (!state.entries.length) return;
    var count = 0;
    for (var i = 0; i < state.entries.length; i++) {
      var e = state.entries[i];
      if (!e || e.enabled !== false) continue;
      count += hideBySelector(e.selector);
    }
    state.hidden = count;
  }

  function refresh() {
    return fetch(API + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok || !Array.isArray(d.entries)) return state;
        state.entries = d.entries;
        state.loaded = true;
        apply();
        return state;
      })
      .catch(function () { return state; });
  }

  function boot() {
    injectStyle();
    refresh();
    var timer = setInterval(function () {
      if (state.hidden) apply();
    }, 1500);
    try {
      var mo = new MutationObserver(function () { apply(); });
      mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    } catch (e) {}
    setTimeout(function () { if (!state.loaded) clearInterval(timer); }, 60000);
  }

  window.gcAiEntryGate = {
    __ready: true,
    refresh: refresh,
    state: function () { return { loaded: state.loaded, total: state.entries.length, hidden: state.hidden, entries: state.entries }; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
