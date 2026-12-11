/* ===================================================================
 * fab-page-gate.js —— 悬浮入口「只属于主页面」闸门（v4.0）
 *
 * 背景：多端互联悬浮按钮（#gcLinkFab, z-index 99995）挂在固定层，
 *       任何全屏窗口 / 浮层 / 后台面板打开时仍盖在最上层，属于界面污染。
 *
 * 策略：不修改 link-fab.js / prod-features.js 任何既有逻辑，
 *       只在其外层做「显隐闸门」——任一页面级窗口可见时，把悬浮按钮
 *       与其它按钮一样自动过滤掉；回到主页面后原样恢复。
 *
 * 判定：页面级窗口 = 全屏遮罩 / 弹层 / 面板容器（*Overlay、*Mask、*Panel、
 *       .livery-overlay、body 上的 gc-modal-open 一类开关类名）。
 *       自身弹层（gcLinkPanel / gcLinkMask）不参与判定，避免自锁。
 * =================================================================== */
(function () {
  'use strict';

  var FAB_ID = 'gcLinkFab';
  var GATE_CLASS = 'gc-fab-gated';
  var SELF = { gcLinkPanel: 1, gcLinkMask: 1, gcLinkFab: 1 };
  var INTERVAL = 220;

  /* ---------- 1. 只在首页生效：非首页路径一律隐藏 ---------- */
  function isHomePage() {
    var p = String(location.pathname || '/').replace(/\/+$/, '');
    if (p === '' || p === '/index.html' || p === '/index' || p === '/home') return true;
    return false;
  }

  /* ---------- 2. 元素是否真实可见 ---------- */
  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    if (r.width <= 2 || r.height <= 2) return false;
    var s;
    try { s = getComputedStyle(el); } catch (e) { return false; }
    if (!s) return false;
    if (s.display === 'none' || s.visibility === 'hidden' || s.visibility === 'collapse') return false;
    if (s.opacity !== '' && parseFloat(s.opacity) <= 0.02) return false;
    if (el.getAttribute('aria-hidden') === 'true') return false;
    return true;
  }

  /* ---------- 3. 采集页面级窗口容器 ---------- */
  var cached = null, cacheAt = 0;
  function windows() {
    var now = Date.now();
    if (cached && now - cacheAt < 4000) return cached;
    var list = [];
    var nodes = document.querySelectorAll('[id$="Overlay"],[id$="overlay"],[id$="Mask"],[id$="mask"],[id$="Panel"],[id$="panel"],.livery-overlay,.gc-modal');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || !el.id || SELF[el.id]) continue;
      // 排除只做背景装饰 / 内联小块的容器
      if (el.getAttribute('data-fab-ignore') === '1') continue;
      list.push(el);
    }
    cached = list; cacheAt = now;
    return list;
  }

  /* ---------- 4. 是否存在已打开的页面级窗口 ---------- */
  function anyWindowOpen() {
    var list = windows();
    for (var i = 0; i < list.length; i++) {
      if (isVisible(list[i])) return true;
    }
    var b = document.body;
    if (b && b.classList && (b.classList.contains('gc-window-open') || b.classList.contains('modal-open'))) return true;
    return false;
  }

  /* ---------- 5. 闸门 ---------- */
  var fab = null, lastState = null;

  function apply() {
    if (!fab) fab = document.getElementById(FAB_ID);
    if (!fab) return;

    var shouldHide = !isHomePage() || anyWindowOpen();
    if (shouldHide === lastState) return;
    lastState = shouldHide;

    if (shouldHide) {
      fab.classList.add(GATE_CLASS);
      fab.setAttribute('aria-hidden', 'true');
      fab.setAttribute('tabindex', '-1');
      // 若自身面板处于展开态，一并收起，避免按钮消失但浮层残留
      var panel = document.getElementById('gcLinkPanel');
      var mask = document.getElementById('gcLinkMask');
      if (panel && panel.classList.contains('on')) panel.classList.remove('on');
      if (mask && mask.classList.contains('on')) mask.classList.remove('on');
    } else {
      fab.classList.remove(GATE_CLASS);
      fab.removeAttribute('aria-hidden');
      fab.removeAttribute('tabindex');
    }
  }

  function tick() { try { apply(); } catch (e) {} }

  /* ---------- 6. 注入样式 ---------- */
  function injectStyle() {
    if (document.getElementById('gcFabGateStyle')) return;
    var st = document.createElement('style');
    st.id = 'gcFabGateStyle';
    st.textContent =
      '#' + FAB_ID + '.' + GATE_CLASS + '{display:none!important;visibility:hidden!important;pointer-events:none!important;}';
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- 7. 启动 ---------- */
  function boot() {
    injectStyle();
    fab = document.getElementById(FAB_ID);
    tick();

    // 7.1 定时兜底（窗口开关往往只改 class / style，无统一事件）
    setInterval(tick, INTERVAL);

    // 7.2 DOM 变化即时响应
    try {
      var mo = new MutationObserver(function () { tick(); });
      mo.observe(document.body || document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'style', 'aria-hidden', 'hidden'],
        subtree: true,
        childList: false
      });
    } catch (e) {}

    // 7.3 路由变化 / 返回首页
    window.addEventListener('hashchange', tick);
    window.addEventListener('popstate', tick);
    window.addEventListener('pageshow', tick);

    // 7.4 点击、键盘后补一次（打开窗口多半由点击触发）
    document.addEventListener('click', function () { setTimeout(tick, 60); }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setTimeout(tick, 80);
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // 对外可查询当前闸门状态，便于后台诊断
  window.gcFabGate = {
    refresh: tick,
    state: function () { return { hide: !!lastState, home: isHomePage(), windowOpen: anyWindowOpen() }; },
    reset: function () { cached = null; cacheAt = 0; tick(); }
  };
})();
