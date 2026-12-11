/* ============================================================
   民航收藏馆后台 · 省流 / 流量管理分区（assets/js/gc-admin-data-saver.js）
   ------------------------------------------------------------
   定位：省流开关只存在于后台，前端页面不再提供任何可点击入口。
     1) 后台在这里读写全站省流配置（落主站 KV）；
     2) 前端启动时静默 GET 同一接口，只有 enabled=true 才执行省流逻辑；
     3) 鉴权沿用 /api/ai-entries 风格：POST 需请求头 X-Admin-Token。
   接口：GET /api/data-saver（公开只读）、POST /api/data-saver（需令牌）
   存储键：site:data-saver:v1
   挂载：window.GcDataSaverAdmin = { show, load, save, state }
   ============================================================ */
(function () {
  'use strict';
  if (window.GcDataSaverAdmin) return;

  var API = '/api/data-saver';
  var DEFAULTS = { enabled: false, batchMs: 600, scope: 'api-get', note: '' };

  var state = {
    config: { enabled: DEFAULTS.enabled, batchMs: DEFAULTS.batchMs, scope: DEFAULTS.scope, note: DEFAULTS.note },
    updatedAt: '',
    kvBound: null,
    key: 'site:data-saver:v1',
    loaded: false,
    dirty: false,
    saving: false
  };

  function $(id) { return document.getElementById(id); }

  function common() { return window.GcAdminCommon || null; }

  function esc(s) {
    var c = common();
    if (c && typeof c.esc === 'function') return c.esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  function fmtTime(t) {
    var c = common();
    if (c && typeof c.fmtTime === 'function') {
      try { return c.fmtTime(t) || '—'; } catch (e) { /* 走兜底 */ }
    }
    if (!t) return '—';
    var d = new Date(t);
    if (isNaN(d.getTime())) return String(t);
    function p(n) { return n < 10 ? '0' + n : '' + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }

  function toast(msg, type) {
    var c = common();
    if (c && typeof c.toast === 'function') c.toast(msg, type);
    else setStatus(msg);
  }

  function setStatus(msg) {
    var el = $('dsStatus');
    if (el) el.textContent = msg || '';
  }

  function clampMs(v) {
    var n = parseInt(v, 10);
    if (!isFinite(n)) return DEFAULTS.batchMs;
    if (n < 100) return 100;
    if (n > 3000) return 3000;
    return n;
  }

  function norm(raw) {
    var c = raw && typeof raw === 'object' ? raw : {};
    return {
      enabled: c.enabled === true,
      batchMs: clampMs(c.batchMs),
      scope: 'api-get',
      note: String(c.note == null ? '' : c.note).slice(0, 200)
    };
  }

  function setDirty(v) {
    state.dirty = !!v;
    var el = $('dsDirty');
    if (el) el.classList.toggle('hidden', !state.dirty);
  }

  function fillForm() {
    var c = state.config;
    var cb = $('dsEnabled');
    if (cb) cb.checked = !!c.enabled;
    var ms = $('dsBatchMs');
    if (ms && document.activeElement !== ms) ms.value = String(c.batchMs);
    var note = $('dsNote');
    if (note && document.activeElement !== note) note.value = c.note || '';
    renderState();
  }

  function renderState() {
    var on = !!state.config.enabled;
    var badge = $('dsState');
    if (badge) {
      badge.textContent = on ? '全站省流：已开启（前端静默生效）' : '全站省流：已关闭（前端不执行）';
      badge.classList.toggle('on', on);
      badge.classList.toggle('off', !on);
    }
    var kv = $('dsKv');
    if (kv) {
      var txt = 'KV：';
      if (state.kvBound === true) txt += '已绑定（键 ' + state.key + '）';
      else if (state.kvBound === false) txt += '未绑定（保存会失败，请检查主站 KV 绑定）';
      else txt += '待读取';
      kv.textContent = txt;
    }
    var up = $('dsUpdated');
    if (up) up.textContent = '最后保存：' + fmtTime(state.updatedAt);
  }

  function request(path, opts) {
    var c = common();
    if (c && typeof c.request === 'function') return c.request(path, opts || {});
    return fetch((c && typeof c.mainBase === 'function' ? c.mainBase() : '') + path, {
      method: (opts && opts.method) || 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      credentials: 'omit',
      body: opts && opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null;
        try { j = JSON.parse(t); } catch (e) { throw new Error('接口返回非 JSON（可能是接口尚未部署）'); }
        if (!r.ok || j.ok === false) throw new Error((j && j.error) || ('HTTP ' + r.status));
        return j;
      });
    });
  }

  function applyRemote(data) {
    var cfg = data && data.config ? data.config : data;
    state.config = norm(cfg);
    state.updatedAt = (data && (data.updatedAt || data.updated_at)) || '';
    state.kvBound = data && typeof data.kvBound === 'boolean' ? data.kvBound : null;
    if (data && data.key) state.key = data.key;
    state.loaded = true;
    fillForm();
  }

  function load(silent) {
    var btn = $('dsRefreshBtn');
    if (btn) btn.disabled = true;
    if (!silent) setStatus('正在读取后台配置…');
    return request(API, { method: 'GET' }).then(function (data) {
      applyRemote(data);
      setDirty(false);
      setStatus(silent ? '' : '已读取最新配置（' + fmtTime(state.updatedAt) + '）');
      return state.config;
    }).catch(function (err) {
      state.loaded = false;
      fillForm();
      setStatus('读取失败：' + (err && err.message ? err.message : err));
      return null;
    }).then(function (v) {
      if (btn) btn.disabled = false;
      return v;
    });
  }

  function collect() {
    var cb = $('dsEnabled');
    var ms = $('dsBatchMs');
    var note = $('dsNote');
    return norm({
      enabled: cb ? !!cb.checked : state.config.enabled,
      batchMs: ms ? ms.value : state.config.batchMs,
      note: note ? note.value : state.config.note
    });
  }

  function save() {
    if (state.saving) return Promise.resolve(false);
    var c = common();
    if (c && typeof c.hasToken === 'function' && !c.hasToken()) {
      setStatus('保存失败：请先在「系统设置 → 主站 API 配置」填写 ADMIN_TOKEN');
      toast('缺少 ADMIN_TOKEN', 'error');
      return Promise.resolve(false);
    }
    var body = collect();
    state.saving = true;
    var btn = $('dsSaveBtn');
    if (btn) { btn.disabled = true; btn.textContent = '保存中…'; }
    setStatus('正在保存到主站 KV…');

    return request(API, { method: 'POST', body: body }).then(function (data) {
      applyRemote(data && data.config ? data : { config: body, updatedAt: (data && data.updatedAt) || new Date().toISOString(), kvBound: data ? data.kvBound : state.kvBound, key: data ? data.key : state.key });
      setDirty(false);
      // 回读确认服务端结果
      return request(API, { method: 'GET' }).then(function (back) {
        applyRemote(back);
        var ok = state.config.enabled === body.enabled && state.config.batchMs === body.batchMs;
        setStatus(ok ? '已保存并回读确认：' + fmtTime(state.updatedAt) : '已保存，但回读结果与提交不一致，请点「刷新」核对');
        toast(ok ? '省流配置已保存' : '已保存，回读不一致', ok ? 'success' : 'warn');
        return ok;
      }).catch(function () {
        setStatus('已保存；回读失败，请点「刷新」确认');
        toast('已保存，回读失败', 'warn');
        return true;
      });
    }).catch(function (err) {
      var msg = err && err.message ? err.message : String(err);
      var hint = /401|令牌|token/i.test(msg) ? '（ADMIN_TOKEN 不匹配或未配置）' : (/非 JSON/.test(msg) ? '（/api/data-saver 可能尚未部署到主站）' : '');
      setStatus('保存失败：' + msg + hint);
      toast('保存失败：' + msg, 'error');
      return false;
    }).then(function (v) {
      state.saving = false;
      if (btn) { btn.disabled = false; btn.textContent = '保存配置'; }
      return v;
    });
  }

  function onChange() {
    state.config = collect();
    renderState();
    setDirty(true);
  }

  function bind() {
    function on(id, ev, fn) {
      var el = $(id);
      if (!el || el.getAttribute('data-bound') === '1') return;
      el.addEventListener(ev, fn);
      el.setAttribute('data-bound', '1');
    }
    on('dsEnabled', 'change', onChange);
    on('dsBatchMs', 'input', onChange);
    on('dsBatchMs', 'change', onChange);
    on('dsNote', 'input', onChange);
    on('dsRefreshBtn', 'click', function () {
      if (state.dirty && !window.confirm('有未保存修改，刷新会丢弃，继续？')) return;
      load(false);
    });
    on('dsSaveBtn', 'click', save);
  }

  function show() {
    bind();
    if (!state.loaded) load(true);
    else fillForm();
  }

  window.GcDataSaverAdmin = {
    show: show,
    load: load,
    save: save,
    state: state,
    API: API
  };
})();
