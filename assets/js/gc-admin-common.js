/* ============================================================
   民航收藏馆后台 · 公共前端能力（独立文件，全局挂载 window.GcAdminCommon）
   - 读取后台本地配置（ADMIN_TOKEN / 主站地址），复用系统设置里的输入
   - 统一请求主站接口（自动带 X-Admin-Token 请求头）
   - 统一 toast 提示
   ============================================================ */
(function () {
  'use strict';

  var DB_KEY = 'aa_standalone_db_v1';
  var MAIN_DEFAULT = 'https://henry126923.pages.dev';

  function readDB() {
    try {
      var raw = localStorage.getItem(DB_KEY);
      return raw ? (JSON.parse(raw) || {}) : {};
    } catch (e) {
      return {};
    }
  }

  function settings() {
    var d = readDB();
    return (d && d.settings) ? d.settings : {};
  }

  /** 主站地址：优先系统设置里的主站地址，缺省线上主站 */
  function mainBase() {
    var s = settings();
    var b = s.ucApiBase ? String(s.ucApiBase) : '';
    if (!b) b = MAIN_DEFAULT;
    return b.replace(/\/+$/, '');
  }

  /** 管理员令牌：复用后台已有的 ADMIN_TOKEN 配置（系统设置 → 主站管理令牌） */
  function adminToken() {
    var s = settings();
    return String(s.adminToken || s.ucMainToken || '');
  }

  function hasToken() {
    return !!adminToken();
  }

  function errText(data, status) {
    if (data && (data.error || data.message || data.msg)) return data.error || data.message || data.msg;
    return 'HTTP ' + status;
  }

  /**
   * 请求主站接口
   * @param {string} path 形如 /api/face?action=admin-list
   * @param {object} opts { method, body }
   */
  function request(path, opts) {
    opts = opts || {};
    var headers = { 'Accept': 'application/json' };
    var token = adminToken();
    if (token) headers['X-Admin-Token'] = token;
    if (opts.body) headers['Content-Type'] = 'application/json';
    var init = {
      method: opts.method || 'GET',
      headers: headers,
      credentials: 'include',        // 需携带后台会话 Cookie（KV 会话登录模式）
      cache: 'no-store'
    };
    if (opts.body) init.body = JSON.stringify(opts.body);
    if (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) init.signal = AbortSignal.timeout(20000);

    return fetch(mainBase() + path, init).then(function (res) {
      return res.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
        if (!res.ok) {
          var msg = errText(data, res.status);
          if (data && data.hint) msg = msg + '（' + data.hint + '）';
          var err = new Error(msg);
          err.status = res.status;
          err.code = (data && data.error) || '';
          throw err;
        }
        if (data === null) {
          var e2 = new Error('接口返回非 JSON（可能是接口尚未部署，HTTP ' + res.status + '）');
          e2.status = res.status;
          throw e2;
        }
        if (data.ok === false) throw new Error(errText(data, res.status) || '接口返回失败');
        return data;
      });
    });
  }

  function toastWrap() {
    var wrap = document.getElementById('gcToastWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'gcToastWrap';
      wrap.className = 'gc-toast-wrap';
      document.body.appendChild(wrap);
    }
    return wrap;
  }

  /** toast(msg, type) type: ok | err | warn | info */
  function toast(msg, type) {
    var wrap = toastWrap();
    var el = document.createElement('div');
    el.className = 'gc-toast ' + (type || 'info');
    el.textContent = String(msg == null ? '' : msg);
    wrap.appendChild(el);
    setTimeout(function () { el.classList.add('show'); }, 10);
    setTimeout(function () {
      el.classList.remove('show');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    }, type === 'err' ? 5200 : 3200);
  }

  function fmtTime(t) {
    if (t === null || t === undefined || t === '') return '—';
    var d;
    if (typeof t === 'number' && isFinite(t)) {
      d = new Date(t < 1e12 ? t * 1000 : t);
    } else {
      var s = String(t).trim();
      if (!s) return '—';
      if (/^\d+$/.test(s)) {
        var n = parseInt(s, 10);
        d = new Date(s.length <= 10 ? n * 1000 : n);
      } else {
        d = new Date(s.replace(' ', 'T'));
      }
    }
    if (!d || isNaN(d.getTime())) return String(t);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) +
      ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  window.GcAdminCommon = {
    DB_KEY: DB_KEY,
    MAIN_DEFAULT: MAIN_DEFAULT,
    readDB: readDB,
    settings: settings,
    mainBase: mainBase,
    adminToken: adminToken,
    hasToken: hasToken,
    request: request,
    toast: toast,
    fmtTime: fmtTime,
    esc: esc
  };
})();
