/* ============================================================
   民航收藏馆后台 · 人脸管理分区（独立文件）
   对接主站：/api/face?action=admin-list | admin-face-photo | admin-face-ctl
   管理员令牌：请求头 X-Admin-Token（复用后台系统设置里的 ADMIN_TOKEN）
   挂载：window.GcFaceAdmin，由 index.html 的 switchPage('face') 调用 show()
   ============================================================ */
(function () {
  'use strict';

  var C = window.GcAdminCommon;
  var API_LIST = '/api/face?action=admin-list';
  var API_PHOTO = '/api/face?action=admin-face-photo';
  var API_CTL = '/api/face?action=admin-face-ctl';

  var state = {
    users: [],
    totalFaces: 0,
    updatedAt: null,
    loaded: false,
    loading: false,
    busy: false
  };

  function $(id) { return document.getElementById(id); }

  function setStatus(msg, isErr) {
    var el = $('faceStatus');
    if (!el) return;
    el.textContent = msg || '';
    el.style.color = isErr ? '#b91c1c' : '';
  }

  /* 照片地址归一化：data URL（base64 内联）与普通 URL（绝对/协议相对/根相对/相对）都要能显示 */
  function imgSrc(u) {
    if (!u) return '';
    var s = String(u).trim();
    if (!s) return '';
    // data URL / blob URL 原样使用（不拼接主站域名，否则必然 404）
    if (/^(data|blob):/i.test(s)) return s;
    if (/^https?:\/\//i.test(s)) return s;
    if (/^\/\//.test(s)) return 'https:' + s;
    if (s.charAt(0) === '/') return C.mainBase() + s;
    // 相对路径按主站根目录解析，避免被解析成后台站自身路径
    return C.mainBase() + '/' + s.replace(/^\.\//, '');
  }

  /* 缩略图加载失败兜底：隐藏坏图并显示占位，绝不显示系统碎图图标 */
  function thumbFail(img) {
    if (!img) return;
    img.style.display = 'none';
    var box = img.parentNode;
    var ph = box && box.querySelector ? box.querySelector('.face-thumb-empty') : null;
    if (ph) {
      ph.classList.remove('hidden');
      ph.textContent = '加载失败';
    }
  }

  function activeFaces(user) {
    var list = (user && user.faces) ? user.faces : [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].status !== 'deleted') out.push(list[i]);
    }
    return out;
  }

  function dayClass(f) {
    var d = Number(f.daysLeft);
    if (f.expired || (isFinite(d) && d <= 0)) return 'expired';
    if (!isFinite(d)) return '';
    if (d <= 15) return 'warn';
    return '';
  }

  function dayText(f) {
    var d = Number(f.daysLeft);
    if (f.expired) return '已过期';
    if (!isFinite(d)) return '—';
    if (d <= 0) return '已过期';
    return d + ' 天';
  }

  function stats() {
    var users = state.users || [];
    var faces = 0, expired = 0, force = 0;
    for (var i = 0; i < users.length; i++) {
      var fs = activeFaces(users[i]);
      faces += fs.length;
      for (var j = 0; j < fs.length; j++) {
        if (fs[j].expired || (Number(fs[j].daysLeft) <= 0)) expired++;
        if (fs[j].forceReface) force++;
      }
    }
    state.totalFaces = faces;
    return { users: users.length, faces: faces, expired: expired, force: force };
  }

  function renderStats() {
    var s = stats();
    if ($('faceStatUsers')) $('faceStatUsers').textContent = s.users;
    if ($('faceStatFaces')) $('faceStatFaces').textContent = s.faces;
    if ($('faceStatExpired')) $('faceStatExpired').textContent = s.expired;
    if ($('faceStatForce')) $('faceStatForce').textContent = s.force;
    var ce = $('faceStatExpiredCard'); if (ce) ce.classList.toggle('is-danger', s.expired > 0);
    var cf = $('faceStatForceCard'); if (cf) cf.classList.toggle('is-warn', s.force > 0);
  }

  function renderRows() {
    var tbody = $('faceTbody');
    if (!tbody) return;
    var users = state.users || [];
    var html = [];
    var rows = 0;

    for (var i = 0; i < users.length; i++) {
      var u = users[i] || {};
      var fs = activeFaces(u);
      var devices = u.devices;
      var deviceText = '';
      if (devices && devices.length) {
        var names = [];
        for (var k = 0; k < devices.length; k++) {
          var dv = devices[k];
          if (typeof dv === 'string') names.push(dv);
          else if (dv && (dv.name || dv.id)) names.push(dv.name || dv.id);
        }
        if (names.length) deviceText = '<div class="face-devices">设备：' + C.esc(names.join(' / ')) + '</div>';
      }

      if (!fs.length) {
        rows++;
        html.push(
          '<tr>' +
          '<td class="face-cell-user"><span class="face-user-name">' + C.esc(u.username || '—') + '</span>' +
          '<span class="face-user-uid">' + C.esc(u.uid || '') + '</span></td>' +
          '<td colspan="6" style="color:var(--text-dim);font-size:12.5px;">未采集人脸' + (deviceText ? '（' + deviceText.replace(/<[^>]+>/g, '') + '）' : '') + '</td>' +
          '<td class="face-cell-acts"><button type="button" class="btn btn-ghost" data-op="force-reface" data-uid="' + C.esc(u.uid || '') + '" data-face="" disabled>强制重提</button></td>' +
          '</tr>'
        );
        continue;
      }

      for (var j = 0; j < fs.length; j++) {
        var f = fs[j] || {};
        rows++;
        var cls = dayClass(f);
        var thumb = imgSrc(f.thumb || '');
        var thumbAct = ' data-op="photo" data-uid="' + C.esc(u.uid || '') + '" data-face="' + C.esc(f.faceId || '') + '"';
        var thumbCell;
        if (thumb) {
          thumbCell = '<span class="face-thumb-wrap"' + thumbAct + '>' +
            '<img class="face-thumb" src="' + C.esc(thumb) + '" alt="人脸缩略图" loading="lazy" decoding="async" onerror="window.GcFaceAdmin && window.GcFaceAdmin.thumbFail(this)">' +
            '<span class="face-thumb-empty hidden">加载失败</span>' +
            '</span>';
        } else if (f.hasPhoto) {
          // 有照片但接口未回传缩略图：给可点击占位，点开走接口取大图
          thumbCell = '<span class="face-thumb-wrap"' + thumbAct + '><span class="face-thumb-empty">点击加载</span></span>';
        } else {
          thumbCell = '<span class="face-thumb-wrap"><span class="face-thumb-empty">无照片</span></span>';
        }
        html.push(
          '<tr>' +
          '<td class="face-cell-user">' +
          (j === 0
            ? '<span class="face-user-name">' + C.esc(u.username || '—') + '</span><span class="face-user-uid">' + C.esc(u.uid || '') + '</span>' + deviceText
            : '<span class="face-user-repeat">同上</span>') +
          '</td>' +
          '<td><span class="face-label">' + C.esc(f.label || '人脸') + '</span>' +
          '<span class="face-fid">' + C.esc(f.faceId || '—') + '</span></td>' +
          '<td>' + thumbCell + '</td>' +
          '<td style="font-size:12.5px;white-space:nowrap;">' + C.esc(C.fmtTime(f.photoAt)) + '</td>' +
          '<td style="font-size:12.5px;white-space:nowrap;">' + C.esc(C.fmtTime(f.expireAt)) + '</td>' +
          '<td><span class="face-day-badge ' + cls + '">' + C.esc(dayText(f)) + '</span></td>' +
          '<td><span class="face-flag ' + (f.forceReface ? 'force' : 'normal') + '">' + (f.forceReface ? '待重提' : '正常') + '</span></td>' +
          '<td class="face-cell-acts"><div class="face-acts">' +
          '<button type="button" class="btn btn-ghost" data-op="photo" data-uid="' + C.esc(u.uid || '') + '" data-face="' + C.esc(f.faceId || '') + '"' + (f.hasPhoto ? '' : ' disabled') + '>查看大图</button>' +
          '<button type="button" class="btn btn-ghost" data-op="force-reface" data-uid="' + C.esc(u.uid || '') + '" data-face="' + C.esc(f.faceId || '') + '">强制重提</button>' +
          '<button type="button" class="btn btn-ghost" data-op="clear-force" data-uid="' + C.esc(u.uid || '') + '" data-face="' + C.esc(f.faceId || '') + '"' + (f.forceReface ? '' : ' disabled') + '>解除强制</button>' +
          '<button type="button" class="btn btn-ghost" data-op="renew" data-uid="' + C.esc(u.uid || '') + '" data-face="' + C.esc(f.faceId || '') + '">续期100天</button>' +
          '<button type="button" class="btn btn-ghost btn-danger" data-op="delete" data-uid="' + C.esc(u.uid || '') + '" data-face="' + C.esc(f.faceId || '') + '">删除</button>' +
          '</div></td>' +
          '</tr>'
        );
      }
    }

    tbody.innerHTML = html.join('');
    var empty = $('faceEmpty');
    if (empty) empty.classList.toggle('hidden', rows > 0);
    var wrap = $('faceTableWrap');
    if (wrap) wrap.classList.toggle('hidden', rows === 0);
  }

  function renderAll() {
    renderStats();
    renderRows();
  }

  function load(silent) {
    if (state.loading) return;
    /* 不再硬性要求管理员令牌：已用后台账号登录时走会话 Cookie 通道，token 仅作兼容 */
    state.loading = true;
    if (!silent) setStatus('加载中…');
    var btn = $('faceRefreshBtn');
    if (btn) btn.disabled = true;

    C.request(API_LIST, { method: 'GET' }).then(function (data) {
      state.users = (data && data.users) ? data.users : [];
      state.updatedAt = data ? data.updatedAt : null;
      state.totalFaces = Number(data && data.total) || 0;
      state.loaded = true;
      renderAll();
      var s = stats();
      setStatus('已加载 ' + s.users + ' 位用户 / ' + s.faces + ' 张人脸' +
        (state.updatedAt ? ' · 数据更新于 ' + C.fmtTime(state.updatedAt) : ''), false);
    }).catch(function (err) {
      var code = (err && err.code) || '';
      var msg = err && err.message ? err.message : '未知错误';
      if (code === 'admin_not_configured') {
        var miss = (err && err.missing && err.missing.length) ? err.missing.join('、') : 'ADMIN_TOKEN 或 ADMIN_PASSWORD';
        msg = '人脸管理缺少管理凭据（缺少：' + miss + '）：请在 Cloudflare Pages 项目 → Settings → Environment variables（Production）添加 ADMIN_TOKEN，保存后重新部署；或在「系统设置 → 主站 API 配置」填写令牌；或先登录后台以建立会话。';
      } else if (code === 'unauthorized') {
        msg = '管理凭据无效或已过期' + ((err && err.hint) ? '：' + err.hint : '') + ' 可到「系统设置 → 主站 API 配置」核对 ADMIN_TOKEN，或退出后重新登录后台。';
      } else if (code === 'KV_UNAVAILABLE') {
        msg = '人脸存储未就绪' + ((err && err.hint) ? '：' + err.hint : '：请绑定 KV 命名空间后重新部署。');
      } else if (code === 'not_deployed') {
        msg = '人脸接口尚未部署（' + ((err && err.url) || '/api/face') + '），请确认 functions/api/face.js 已随本次改动一并部署。';
      }
      setStatus('加载失败：' + msg, true);
      C.toast('人脸列表加载失败：' + msg, 'err');
    }).then(function () {
      state.loading = false;
      if (btn) btn.disabled = false;
    });
  }

  function openPhoto(uid, faceId) {
    Modal.show(uid, faceId, null);
    C.request(API_PHOTO, { method: 'POST', body: { uid: uid, faceId: faceId } }).then(function (data) {
      Modal.fill(data || {});
    }).catch(function (err) {
      Modal.close();
      C.toast('照片加载失败：' + (err && err.message ? err.message : '未知错误'), 'err');
    });
  }

  /* ---------- 大图弹窗 ---------- */
  var Modal = {
    /* 清空并预置占位（占位与图片互斥，避免空图框或残留碎图） */
    empty: function (box, text) {
      if (!box) return;
      var old = box.querySelector ? box.querySelector('.face-photo-empty') : null;
      if (old) old.parentNode.removeChild(old);
      var ph = document.createElement('div');
      ph.className = 'face-photo-empty';
      ph.textContent = text || '暂无照片';
      box.appendChild(ph);
    },
    show: function (uid, faceId) {
      var m = $('facePhotoModal');
      if (!m) return;
      m.classList.remove('hidden');
      var img = $('facePhotoImg');
      if (img) {
        img.onerror = null;
        img.onload = null;
        img.removeAttribute('src');
        img.style.display = 'none';
      }
      Modal.empty(img && img.parentNode, '加载中…');
      if ($('facePhotoMeta')) $('facePhotoMeta').innerHTML = '加载中…';
      m.setAttribute('data-uid', uid || '');
      m.setAttribute('data-face', faceId || '');
    },
    fill: function (d) {
      var img = $('facePhotoImg');
      var meta = $('facePhotoMeta');
      var box = img && img.parentNode;
      var data = d || {};
      var src = imgSrc(data.photo || data.thumb || '');
      // 先清掉旧占位，按加载结果决定显示图片还是占位
      Modal.empty(box, '加载中…');
      if (img) {
        img.onload = function () {
          var ph = box && box.querySelector ? box.querySelector('.face-photo-empty') : null;
          if (ph) ph.parentNode.removeChild(ph);
          // 按原始比例显示，完整可见、不裁切
          img.style.display = 'block';
          img.classList.remove('face-photo-failed');
        };
        img.onerror = function () {
          img.style.display = 'none';
          img.classList.add('face-photo-failed');
          Modal.empty(box, '照片加载失败');
        };
        if (src) {
          img.style.display = 'block';
          img.src = src;
        } else {
          img.style.display = 'none';
          Modal.empty(box, '暂无照片');
        }
      }
      if (meta) {
        meta.innerHTML =
          '<div>人脸：<b>' + C.esc(data.faceId || $('facePhotoModal').getAttribute('data-face') || '—') + '</b></div>' +
          '<div>采集时间：<b>' + C.esc(C.fmtTime(data.photoAt)) + '</b></div>' +
          '<div>到期时间：<b>' + C.esc(C.fmtTime(data.expireAt)) + '</b></div>' +
          '<div>剩余天数：<b>' + C.esc(data.daysLeft === undefined || data.daysLeft === null ? '—' : data.daysLeft + ' 天') + '</b></div>';
      }
    },
    close: function () {
      var m = $('facePhotoModal');
      if (m) m.classList.add('hidden');
      if ($('facePhotoImg')) $('facePhotoImg').src = '';
    }
  };

  var OP_TEXT = {
    'force-reface': '已标记强制重提，该用户下次扫脸将被要求重新采集',
    'clear-force': '已解除强制重提',
    'renew': '已续期 100 天',
    'delete': '人脸已删除'
  };

  function ctl(uid, faceId, op) {
    if (state.busy) return;
    if (!uid || !faceId) { C.toast('缺少 uid / faceId 参数', 'err'); return; }
    if (op === 'delete' && !window.confirm('确认删除该人脸？删除后该用户需要重新采集才能扫脸登录。')) return;
    state.busy = true;
    C.toast('正在提交操作…', 'info');
    C.request(API_CTL, { method: 'POST', body: { uid: uid, faceId: faceId, op: op } }).then(function () {
      C.toast(OP_TEXT[op] || '操作完成', 'ok');
      if (Modal && $('facePhotoModal') && !$('facePhotoModal').classList.contains('hidden')) Modal.close();
      load(true);
    }).catch(function (err) {
      C.toast('操作失败：' + (err && err.message ? err.message : '未知错误'), 'err');
    }).then(function () {
      state.busy = false;
    });
  }

  function onClick(e) {
    var el = e.target;
    while (el && el !== document && !(el.getAttribute && el.getAttribute('data-op'))) el = el.parentNode;
    if (!el || el === document || !el.getAttribute) return;
    var op = el.getAttribute('data-op');
    var uid = el.getAttribute('data-uid') || '';
    var face = el.getAttribute('data-face') || '';
    if (el.disabled) return;
    if (op === 'photo') { openPhoto(uid, face); return; }
    ctl(uid, face, op);
  }

  function bind() {
    var tbody = $('faceTbody');
    if (tbody && !tbody.getAttribute('data-bound')) {
      tbody.addEventListener('click', onClick);
      tbody.setAttribute('data-bound', '1');
    }
    var btn = $('faceRefreshBtn');
    if (btn && !btn.getAttribute('data-bound')) {
      btn.addEventListener('click', function () { load(false); });
      btn.setAttribute('data-bound', '1');
    }
    var closeBtn = $('facePhotoClose');
    if (closeBtn && !closeBtn.getAttribute('data-bound')) {
      closeBtn.addEventListener('click', Modal.close);
      closeBtn.setAttribute('data-bound', '1');
    }
    var mask = $('facePhotoMask');
    if (mask && !mask.getAttribute('data-bound')) {
      mask.addEventListener('click', Modal.close);
      mask.setAttribute('data-bound', '1');
    }
    var again = $('facePhotoForce');
    if (again && !again.getAttribute('data-bound')) {
      again.addEventListener('click', function () {
        var m = $('facePhotoModal');
        if (!m) return;
        ctl(m.getAttribute('data-uid'), m.getAttribute('data-face'), 'force-reface');
      });
      again.setAttribute('data-bound', '1');
    }
  }

  /* 定时轮询：前端扫脸产生的新数据自动反映到管理页，无需手动刷新 */
  var POLL_MS = 30000;
  var pollTimer = null;
  function startPoll() {
    if (pollTimer) return;
    pollTimer = setInterval(function () {
      if (document.hidden) return;
      if (state.loading) return;
      load(true);
    }, POLL_MS);
  }

  function show() {
    bind();
    load(true);
    startPoll();
  }

  window.GcFaceAdmin = {
    show: show,
    reload: function () { load(false); },
    closePhoto: function () { Modal.close(); },
    thumbFail: thumbFail,
    imgSrc: imgSrc
  };
})();
