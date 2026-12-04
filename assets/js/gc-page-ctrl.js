/**
 * gc-page-ctrl.js —— 全站横幅 / 广告 / 通知 通用纳管层（v1.0）
 *
 * 背景：gc-ctrl.js 只覆盖首页首开 8 项，其余 20 个页面的横幅、提示条、小窗口完全没有纳管。
 * 本层不重绘任何 UI，只做三件事，因此对任意页面都安全：
 *   1) 显隐：后台 enabled=false → 隐藏；=true → 恢复
 *   2) 删除：后台 deleted=true → 从 DOM 移除，并守护不被其它脚本复活
 *   3) 改文案：元素内有 [data-gc-title] / [data-gc-sub] 或 class 为 gc-ctrl-title/gc-ctrl-sub 的子节点时替换文本
 *
 * 未在后台登记的元素一律保持原状（不做误杀）。
 * 接口：/api/banners、/api/ads、/api/notices，返回形如 { ok, items:[{key,enabled,deleted,title,sub,slot,order,freq}] }
 */
(function () {
  'use strict';
  if (window.__gcPageCtrlLoaded) return;
  window.__gcPageCtrlLoaded = true;

  var API = ['/api/banners', '/api/ads', '/api/notices'];
  var POLL_MS = 30000;

  /* 全站需要纳管的横幅 / 提示 / 小窗口清单（key 与后台条目对齐，sel 为页面内选择器） */
  var SPEC = [
    /* 全站顶部轻量入口条（assets/js/c919-bar.js 注入） */
    { key: 'gcC919Bar', sel: '#gcC919Bar' },
    /* 首页首开 8 项（与 gc-ctrl.js 对齐，重复纳管无副作用） */
    { key: 'gcMhBar', sel: '#gcMhBar' },
    { key: 'gcLaunchBanner', sel: '#gcLaunchBanner' },
    { key: 'updateBanner', sel: '#updateBanner' },
    { key: 'gcV35Ad', sel: '#gcV35Ad' },
    { key: 'gcPromo5', sel: '#gcPromo5' },
    { key: 'announceToast', sel: '#announceToast' },
    { key: 'badgeToast', sel: '#badgeToast' },
    /* 首页工具栏 / 筛选栏 / 引导提示 */
    { key: 'viewSwitchBar', sel: '#viewSwitchBar' },
    { key: 'countryBar', sel: '#countryBar' },
    { key: 'airlineLogosBar', sel: '#airlineLogosBar' },
    { key: 'airlineGuideTip', sel: '#airlineGuideTip' },
    { key: 'airlineFilterBar', sel: '#airlineFilterBar' },
    { key: 'badgeToastWrap', sel: '#badgeToastWrap' },
    { key: 'badgeOverlay', sel: '#badgeOverlay' },
    /* no-reply/index.html */
    { key: 'npNotice', sel: '#npNotice' },
    /* test-admin.html */
    { key: 'visitorAdminTip', sel: '#visitorAdminTip' },
    /* pay/a320.html */
    { key: 'onceTip', sel: '#onceTip' },
    { key: 'maskedTip', sel: '#maskedTip' },
    /* trial.html */
    { key: 'trialToast', sel: '#toast' },
    { key: 'voteTip', sel: '#voteTip' },
    /* read/*.html 阅读页提示 */
    { key: 'readTopTip', sel: '.read-top-tip' },
    { key: 'payNotice', sel: '.pay-notice' }
  ];

  var MAP = {};       /* key -> 后台配置 */
  var HIDDEN = {};    /* key -> 原 display 值 */
  var ghostGuard = false;

  function esc(s) { return String(s == null ? '' : s); }

  function collectConfig() {
    return Promise.all(API.map(function (u) {
      return fetch(u, { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return null; });
    })).then(function (res) {
      var map = {};
      res.forEach(function (data) {
        if (!data || !data.ok || !Array.isArray(data.items)) return;
        data.items.forEach(function (it) {
          if (!it || !it.key) return;
          var prev = map[it.key] || {};
          map[it.key] = {
            key: it.key,
            enabled: it.enabled !== false,
            deleted: !!it.deleted,
            title: it.title != null ? it.title : prev.title,
            sub: it.sub != null ? it.sub : prev.sub
          };
        });
      });
      return map;
    });
  }

  function setText(el, val) {
    if (val == null || val === '') return;
    var t = el.querySelector('[data-gc-title]') || el.querySelector('.gc-ctrl-title');
    if (t) { t.textContent = esc(val); return; }
  }

  function setSub(el, val) {
    if (val == null || val === '') return;
    var t = el.querySelector('[data-gc-sub]') || el.querySelector('.gc-ctrl-sub');
    if (t) t.textContent = esc(val);
  }

  function applyOne(item) {
    var el = document.querySelector(item.sel);
    if (!el) return;
    var cfg = MAP[item.key];
    if (!cfg) return; /* 后台未登记 → 不动 */

    if (cfg.deleted) {
      el.setAttribute('data-gc-gone', '1');
      if (el.parentNode) el.parentNode.removeChild(el);
      return;
    }
    el.removeAttribute('data-gc-gone');

    if (!cfg.enabled) {
      if (!HIDDEN.hasOwnProperty(item.key)) HIDDEN[item.key] = el.style.display || '';
      el.style.display = 'none';
      el.setAttribute('data-gc-off', '1');
      return;
    }
    if (el.getAttribute('data-gc-off') === '1') {
      el.style.display = HIDDEN.hasOwnProperty(item.key) ? HIDDEN[item.key] : '';
      el.removeAttribute('data-gc-off');
    }
    setText(el, cfg.title);
    setSub(el, cfg.sub);
  }

  function applyAll() {
    SPEC.forEach(applyOne);
  }

  function refresh() {
    return collectConfig().then(function (map) {
      MAP = map;
      applyAll();
      return map;
    });
  }

  /* 守护：脚本晚注入 / 其它脚本重绘 DOM 时，被停用或被删除的元素不允许复活 */
  function startGuard() {
    if (ghostGuard) return;
    ghostGuard = true;
    var mo = new MutationObserver(function () {
      var need = false;
      SPEC.forEach(function (it) {
        var cfg = MAP[it.key];
        if (!cfg) return;
        if (cfg.deleted && document.querySelector(it.sel)) need = true;
        if (!cfg.enabled) {
          var el = document.querySelector(it.sel);
          if (el && el.style.display !== 'none') need = true;
        }
      });
      if (need) applyAll();
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  function boot() {
    refresh().then(function () {
      startGuard();
      setInterval(function () {
        if (document.visibilityState === 'visible') refresh();
      }, POLL_MS);
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') refresh();
      });
    });
    /* 后台在另一个标签页改了配置，回来立刻同步 */
    window.addEventListener('storage', function (e) {
      if (e && e.key === 'gc_ctrl_reload') refresh();
    });
  }

  window.gcPageCtrl = {
    refresh: refresh,
    spec: SPEC,
    /* 后台/调试用：列出当前页面实际存在且已纳管的条目 */
    list: function () {
      return SPEC.filter(function (it) { return !!document.querySelector(it.sel); }).map(function (it) {
        var cfg = MAP[it.key] || null;
        return { key: it.key, sel: it.sel, found: true, cfg: cfg };
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
