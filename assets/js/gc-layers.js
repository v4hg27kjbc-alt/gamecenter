/* ============================================================
   gc-layers.js —— 浮层层级运行时兜底（配合 gc-layers.css）
   ------------------------------------------------------------
   职责（只做两件事，绝不改动业务逻辑与视觉样式）：
     1) raise(el, group)：把某个浮层容器提到对应层级（读 CSS 变量，兼容未生效场景）；
     2) sweep()：清理「已关闭但仍在拦截点击」的残留遮挡——
        浮层被隐藏（display:none / visibility:hidden / opacity:0 / aria-hidden=true）
        却还盖在页面上时，给它加 pointer-events:none；重新可见时自动还原原值。
   说明：
     - z-index 排序由 gc-layers.css 的变量 + !important 统一负责，本脚本不参与竞争；
     - 不做轮询（避免性能开销），只在 DOM 变更、过渡/动画结束、窗口尺寸变化时清理；
     - 对外仅暴露 window.GcLayers，业务代码无需调用。
   ============================================================ */
(function () {
  'use strict';
  if (window.GcLayers && window.GcLayers.__ready) return;

  var FALLBACK = {
    mask: 1000000,
    drawer: 1000100,
    modal: 1000200,
    image: 1000300,
    context: 1000400,
    toast: 1000500
  };

  var VAR_NAME = {
    mask: '--gc-z-mask',
    drawer: '--gc-z-drawer',
    modal: '--gc-z-modal',
    image: '--gc-z-image',
    context: '--gc-z-context',
    toast: '--gc-z-toast'
  };

  // 参与清理的浮层选择器（与 gc-layers.css 的命名约定保持一致）
  var LAYER_SELECTOR = [
    '[class*="overlay"]',
    '[class*="Overlay"]',
    '[class~="mask"]',
    '[class$="-mask"]',
    '[class*="modal"]',
    '[class*="Modal"]',
    '[class*="drawer"]',
    '[class*="sheet"]',
    '[class*="dialog"]',
    '[class*="lightbox"]',
    '[class*="image-viewer"]',
    '[class*="context-menu"]',
    '[class*="ctx-menu"]',
    '[class*="toast"]'
  ].join(',');

  function zOf(group) {
    var name = VAR_NAME[group];
    var v = FALLBACK[group] || FALLBACK.modal;
    if (!name) return String(v);
    try {
      var raw = getComputedStyle(document.documentElement).getPropertyValue(name);
      var n = parseInt(raw, 10);
      if (isFinite(n) && n > 0) return String(n);
    } catch (e) { /* 用兜底值 */ }
    return String(v);
  }

  /** 手动把浮层提到指定层级；group: mask|drawer|modal|image|context|toast */
  function raise(el, group) {
    if (!el || !el.style) return;
    var g = FALLBACK[group] ? group : 'modal';
    el.style.zIndex = zOf(g);
  }

  function hiddenByAttr(el) {
    if (el.hasAttribute('hidden')) return true;
    if (el.getAttribute('aria-hidden') === 'true') return true;
    var cls = el.classList;
    if (!cls) return false;
    return cls.contains('hidden') || cls.contains('is-hidden') || cls.contains('gc-layer-off');
  }

  /** 已关闭（不可见）却仍覆盖页面的浮层：禁止拦截点击 */
  function sweepOne(el) {
    var cs;
    try { cs = getComputedStyle(el); } catch (e) { return; }

    var closed = hiddenByAttr(el) ||
      cs.display === 'none' ||
      cs.visibility === 'hidden' ||
      cs.visibility === 'collapse' ||
      cs.opacity === '0';

    if (closed) {
      if (el.getAttribute('data-gc-pe') === '1') return; // 已收口
      el.setAttribute('data-gc-pe', '1');
      el.setAttribute('data-gc-pe-prev', el.style.pointerEvents || '');
      el.style.pointerEvents = 'none';
      return;
    }

    // 重新可见：还原此前保存的 pointer-events
    if (el.getAttribute('data-gc-pe') === '1') {
      var prev = el.getAttribute('data-gc-pe-prev') || '';
      el.style.pointerEvents = prev;
      el.removeAttribute('data-gc-pe');
      el.removeAttribute('data-gc-pe-prev');
    }
  }

  function sweep() {
    var nodes;
    try { nodes = document.querySelectorAll(LAYER_SELECTOR); } catch (e) { return; }
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'TEMPLATE') continue;
      sweepOne(el);
    }
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    var run = function () { scheduled = false; sweep(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    else setTimeout(run, 16);
  }

  function bind() {
    if (window.MutationObserver) {
      try {
        new MutationObserver(schedule).observe(document.documentElement, {
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'style', 'hidden', 'aria-hidden']
        });
      } catch (e) { /* 忽略 */ }
    }
    document.addEventListener('transitionend', schedule, true);
    document.addEventListener('animationend', schedule, true);
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
  }

  function boot() {
    sweep();
    bind();
  }

  window.GcLayers = {
    __ready: true,
    raise: raise,
    sweep: sweep,
    z: zOf
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
