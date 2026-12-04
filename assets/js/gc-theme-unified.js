/* =====================================================================
   gc-theme-unified.js —— 全站主题统一运行时（feat-face-login）
   职责：
     1. 读取系统深浅色偏好（prefers-color-scheme），写入
        <html data-gc-scheme="light|dark">，驱动 gc-theme-unified.css；
     2. 系统偏好变化时实时切换，并短暂开启全站颜色过渡类
        （html.gc-scheme-anim），保证所有窗口/页面同帧统一换色；
     3. 与既有主题体系兼容：
        localStorage['aviation-theme'] 用户显式选择优先；
        选 minimal（本为亮色主题）时强制 light 基线；
     4. 广播 gc:schemechange 事件，供付款页 / 弹窗 / 人脸模块监听。
   ===================================================================== */
(function () {
  'use strict';
  if (window.GCThemeUnified) return;

  var THEME_KEY = 'aviation-theme';
  var MODE_KEY = 'gc-scheme-mode'; // 'auto' | 'light' | 'dark'
  var LIGHT_FORCED_THEMES = { minimal: 1 };
  var DARK_FORCED_THEMES = { ink: 1, aviation: 1, silver: 1, midnight: 1 };

  var mql = null;
  try {
    mql = window.matchMedia('(prefers-color-scheme: dark)');
  } catch (e) { mql = null; }

  function readLS(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function writeLS(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }

  function systemScheme() {
    if (mql) return mql.matches ? 'dark' : 'light';
    return 'dark'; // 无法探测时沿用站点既有暗色基线
  }

  function userMode() {
    var m = readLS(MODE_KEY);
    return (m === 'light' || m === 'dark' || m === 'auto') ? m : 'auto';
  }

  function selectedTheme() {
    return readLS(THEME_KEY) || '';
  }

  function resolveScheme() {
    var mode = userMode();
    if (mode === 'light' || mode === 'dark') return mode;
    // auto 模式：一律跟随系统深浅偏好，主题只决定色相与品牌色，不锁定明暗，
    // 保证首页、弹窗、抽屉、卡片、表单与付款页/阅读页在同一系统偏好下配色一致。
    if (mql) return systemScheme();
    // 无法探测系统偏好时，才回落到主题自带的明暗基线
    var theme = selectedTheme();
    if (LIGHT_FORCED_THEMES[theme]) return 'light';
    if (DARK_FORCED_THEMES[theme]) return 'dark';
    return systemScheme();
  }

  function paint(scheme, animate) {
    var html = document.documentElement;
    var prev = html.getAttribute('data-gc-scheme');
    if (animate && prev && prev !== scheme) {
      html.classList.add('gc-scheme-anim');
      window.setTimeout(function () {
        html.classList.remove('gc-scheme-anim');
      }, 340);
    }
    html.setAttribute('data-gc-scheme', scheme);
    // 同步原生控件配色（表单、滚动条）
    html.style.colorScheme = scheme;
    // 供 CSS 精确匹配系统偏好
    html.setAttribute('data-gc-scheme-source', userMode() === 'auto' ? 'system' : 'manual');
    if (prev !== scheme) {
      try {
        document.dispatchEvent(new CustomEvent('gc:schemechange', {
          detail: { scheme: scheme, previous: prev, mode: userMode() }
        }));
      } catch (e) {}
    }
  }

  var current = resolveScheme();
  paint(current, false);

  function onChange() {
    var next = resolveScheme();
    if (next !== current) {
      current = next;
      paint(next, true);
    }
  }

  if (mql) {
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange);
    } else if (typeof mql.addListener === 'function') {
      mql.addListener(onChange);
    }
  }

  // 页面从 bfcache 恢复时重新校准
  window.addEventListener('pageshow', function (e) {
    if (e && e.persisted) onChange();
  });

  window.GCThemeUnified = {
    /** 当前生效的明暗：'light' | 'dark' */
    scheme: function () { return current; },
    /** 读取用户模式：'auto' | 'light' | 'dark' */
    mode: userMode,
    /** 设置用户模式；'auto' 表示重新跟随系统 */
    setMode: function (mode) {
      if (mode !== 'auto' && mode !== 'light' && mode !== 'dark') return current;
      writeLS(MODE_KEY, mode);
      current = resolveScheme();
      paint(current, true);
      return current;
    },
    /** 跟随系统（等价 setMode('auto')） */
    followSystem: function () { return this.setMode('auto'); },
    /** 手动指定明暗 */
    setScheme: function (s) { return this.setMode(s === 'light' ? 'light' : 'dark'); },
    /** 系统当前偏好（忽略用户覆盖） */
    systemScheme: systemScheme,
    refresh: onChange
  };
})();
