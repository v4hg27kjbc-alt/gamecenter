/* ============================================================
   kv-saver.js —— 全站省流执行器（只执行，不提供任何前端入口）
   ------------------------------------------------------------
   归属变更：省流开关已从访客页面彻底移除，改由主站后台「省流管理」分区统一配置。
     · 本文件不再渲染任何按钮、面板、浮层或开关；
     · 启动时静默 GET /api/data-saver 读取后台配置；
     · 仅当后台 enabled === true 时才接管 fetch 做只读请求合并，
       否则完全不执行，页面行为与未上线该功能时一致；
     · 访客无法通过 localStorage/URL 参数自行开启。

   省流范围：仅已登录态下同源 GET /api/* 的重复请求合并（相同 URL 在时间窗内只发一次，
   并发调用共享同一响应）。写请求（POST/PUT/PATCH/DELETE）永远原样透传，不缓存、不合并，
   避免影响数据一致性与顺序。

   对外只暴露只读状态：window.gcKvSaver = { ready, enabled, config, stats, reload }
   ============================================================ */
(function () {
  'use strict';

  var API = '/api/data-saver';
  var DEFAULTS = { enabled: false, batchMs: 600, scope: 'api-get' };
  var MIN_MS = 100;
  var MAX_MS = 3000;
  // 这些接口本身不参与合并（配置读取、鉴权、人脸写操作等）
  var SKIP = ['/api/data-saver'];

  var nativeFetch = typeof window.fetch === 'function' ? window.fetch.bind(window) : null;
  var state = {
    ready: false,
    enabled: false,
    config: { enabled: DEFAULTS.enabled, batchMs: DEFAULTS.batchMs, scope: DEFAULTS.scope },
    stats: { merged: 0, requests: 0 }
  };
  var pending = Object.create(null);   // url+headersKey -> { at, promise }
  var installed = false;

  function clampMs(v) {
    var n = parseInt(v, 10);
    if (!isFinite(n)) return DEFAULTS.batchMs;
    if (n < MIN_MS) return MIN_MS;
    if (n > MAX_MS) return MAX_MS;
    return n;
  }

  function norm(raw) {
    var c = raw && typeof raw === 'object' ? raw : {};
    return {
      enabled: c.enabled === true,
      batchMs: clampMs(c.batchMs),
      scope: 'api-get'
    };
  }

  function isBatchable(input, init) {
    if (!state.enabled) return false;
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    if (method !== 'GET') return false;                 // 写请求一律透传
    if (!/^\/api\//.test(url)) return false;            // 只管主站只读接口
    for (var i = 0; i < SKIP.length; i++) {
      if (url.indexOf(SKIP[i]) === 0) return false;
    }
    if (init && (init.cache === 'no-store' || init.signal)) return false; // 明确要求新鲜/可取消的请求不合并
    return true;
  }

  function fetchWrapped(input, init) {
    if (!nativeFetch || !isBatchable(input, init)) return nativeFetch ? nativeFetch(input, init) : Promise.reject(new Error('fetch unavailable'));
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var key = url + '|' + ((init && init.headers && JSON.stringify(init.headers)) || '');
    var now = Date.now();
    var rec = pending[key];
    state.stats.requests++;
    if (rec && (now - rec.at) < state.config.batchMs) {
      state.stats.merged++;
      return rec.promise.then(function (resp) { return resp.clone ? resp.clone() : resp; });
    }
    var p = nativeFetch(input, init).then(function (resp) {
      return resp;
    }, function (err) {
      delete pending[key];
      throw err;
    });
    pending[key] = { at: now, promise: p };
    setTimeout(function () {
      if (pending[key] && pending[key].promise === p) delete pending[key];
    }, state.config.batchMs + 50);
    return p.then(function (resp) { return resp.clone ? resp.clone() : resp; });
  }

  function install() {
    if (installed || !nativeFetch) return;
    installed = true;
    window.fetch = fetchWrapped;
    window.gcKvSaver.installed = true;
  }

  function uninstall() {
    if (!installed || !nativeFetch) return;
    window.fetch = nativeFetch;
    installed = false;
    window.gcKvSaver.installed = false;
    pending = Object.create(null);
  }

  function apply(cfg) {
    state.config = cfg;
    state.enabled = cfg.enabled === true;
    if (state.enabled) install(); else uninstall();
    window.gcKvSaver.enabled = state.enabled;
    window.gcKvSaver.config = cfg;
  }

  function load() {
    if (!nativeFetch) { state.ready = true; return Promise.resolve(state.config); }
    return nativeFetch(API, { method: 'GET', cache: 'no-store', credentials: 'omit' })
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var j = null;
        try { j = JSON.parse(t); } catch (e) { j = null; }
        var cfg = norm(j && j.config ? j.config : j);
        apply(cfg);
        state.ready = true;
        window.gcKvSaver.ready = true;
        return cfg;
      })
      .catch(function () {
        // 读取失败：保持关闭，绝不猜测开启
        apply(norm(null));
        state.ready = true;
        window.gcKvSaver.ready = true;
        return state.config;
      });
  }

  window.gcKvSaver = {
    ready: false,
    enabled: false,
    installed: false,
    config: state.config,
    stats: state.stats,
    api: API,
    reload: load
  };

  // 启动即静默读取；配置变了（后台开启/关闭）在回到页面时复核一次
  load();
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      var last = Number(window.gcKvSaver.lastCheck || 0);
      if (Date.now() - last > 300000) {
        window.gcKvSaver.lastCheck = Date.now();
        load();
      }
    }
  });
})();
