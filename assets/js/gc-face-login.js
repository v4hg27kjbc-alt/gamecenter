/* =====================================================================
   gc-face-login.js —— 扫脸登录体系（feat-face-login 实验分支）
   能力：
     1. 「我的」面板新增「绑定人脸快速登录」入口 + 绑定向导（连贯动画 +
        语音式提示，引导看向摄像头并上下转头两次，每账户最多两张人脸）；
     2. 登录页提供「扫脸登录」：已登记设备直接扫脸；未登记设备走手机号
        验证码验证，通过后该设备记入可直登列表；
     3. 识别成功播放「从上往下」的验证扫描动画 → 欢迎文案 → 飞机划过 →
        结束弹窗；识别失败直接登出。
   依赖：/api/face（functions/api/face.js）、/api/sms-verify、/api/sms-check
   说明：人脸特征在前端本地提取（128 维），只上传向量 + 缩略图，
         不上传原始视频流；特征与缩略图均只存服务端 KV。
   ===================================================================== */
(function () {
  'use strict';

  /* ---------------- 常量 ---------------- */
  var API_FACE = '/api/face';
  var API_SMS = '/api/sms-verify';
  var TK = 'gc_acct_token';          // 与 gc-account.js 共用的登录令牌键
  var K_DID = 'gc_face_device_id';
  var K_DKEY = 'gc_face_device_key';
  var MAX_FACES = 2;
  var WELCOME_TEXT = '登录成功，继续探索民航科技收藏馆吧';

  /* 绑定向导阶段：看向摄像头 + 上下转头两次 */
  /* 头姿学习序列：上下各两次、左右各两次，每次之间回正校验。
     每个动作需连续命中 need 帧才算完成（由 GCFaceEngine.matchDir 判定）。 */
  var STAGES = [
    { dir: 'center', tip: '请正视摄像头，把脸放进圆圈里', need: 2 },
    { dir: 'up', tip: '第 1 次抬头，看向上方', need: 2 },
    { dir: 'center', tip: '很好，回到正中', need: 1 },
    { dir: 'down', tip: '第 1 次低头，看向下方', need: 2 },
    { dir: 'center', tip: '很好，回到正中', need: 1 },
    { dir: 'up', tip: '第 2 次抬头，看向上方', need: 2 },
    { dir: 'center', tip: '很好，回到正中', need: 1 },
    { dir: 'down', tip: '第 2 次低头，看向下方', need: 2 },
    { dir: 'center', tip: '上下完成，回到正中', need: 1 },
    { dir: 'left', tip: '第 1 次向你的左手方向转头', need: 2 },
    { dir: 'center', tip: '很好，回到正中', need: 1 },
    { dir: 'right', tip: '第 1 次向你的右手方向转头', need: 2 },
    { dir: 'center', tip: '很好，回到正中', need: 1 },
    { dir: 'left', tip: '第 2 次向你的左手方向转头', need: 2 },
    { dir: 'center', tip: '很好，回到正中', need: 1 },
    { dir: 'right', tip: '第 2 次向你的右手方向转头', need: 2 },
    { dir: 'center', tip: '采集完成，正在生成人脸模板', need: 1 }
  ];

  /* ---------------- 小工具 ---------------- */
  function ls(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function ldel(k) { try { localStorage.removeItem(k); } catch (e) {} }

  function token() { return ls(TK); }
  function setToken(t) { if (t) lset(TK, t); else ldel(TK); }

  function randHex(n) {
    var s = '';
    var arr = new Uint8Array(n);
    (window.crypto || window.msCrypto).getRandomValues(arr);
    for (var i = 0; i < n; i++) s += arr[i].toString(16).padStart(2, '0');
    return s;
  }

  /* 设备唯一标识（localStorage 持久化，清除浏览器数据后视为新设备） */
  function deviceId() {
    var id = ls(K_DID);
    if (!id || !/^[A-Za-z0-9_\-]{8,64}$/.test(id)) {
      id = 'D' + Date.now().toString(36) + randHex(6);
      lset(K_DID, id);
    }
    return id;
  }
  function deviceKey() { return ls(K_DKEY); }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function maskPhone(p) {
    p = String(p || '');
    return p.length >= 7 ? p.slice(0, 3) + '****' + p.slice(-4) : p;
  }

  function fmtTime(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      var p = function (n) { return n < 10 ? '0' + n : '' + n; };
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) +
        ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    } catch (e) { return ''; }
  }

  /* ---------------- 后端调用 ---------------- */
  function api(action, payload, withToken) {
    var body = Object.assign({ action: action, deviceId: deviceId() }, payload || {});
    if (withToken && token() && !body.token) body.token = token();
    return fetch(API_FACE + '?action=' + encodeURIComponent(action), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return { ok: false, error: 'bad_response', hint: '网络异常，请稍后重试' }; });
    }).catch(function () {
      return { ok: false, error: 'network', hint: '网络连接失败，请检查网络后重试' };
    });
  }

  /* ---------------- 扫脸通过线（后台可调，默认 60%） ----------------
   * 口径：拍一张照片即自动比对，重合度 ≥ 通过线直接放行，不需要人工复核。
   * 通过线由后台「扫脸设置」写入 KV site:face:v1，前端只读。 */
  var FACE_PASS = 60;
  var faceCfgPromise = null;
  function loadFaceConfig() {
    if (faceCfgPromise) return faceCfgPromise;
    faceCfgPromise = fetch(API_FACE + '?action=config', { method: 'GET' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.ok && j.config && j.config.passPercent) {
          var v = Number(j.config.passPercent);
          if (isFinite(v) && v >= 30 && v <= 99) FACE_PASS = Math.round(v);
        }
        return FACE_PASS;
      })
      .catch(function () { return FACE_PASS; });
    return faceCfgPromise;
  }

  /* ---------------- 语音式提示 ---------------- */
  var voiceOn = true;
  var lastSpoken = '';
  function speak(text) {
    if (!voiceOn || !text || text === lastSpoken) return;
    if (!('speechSynthesis' in window)) return;
    lastSpoken = text;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      u.rate = 1.05;
      u.pitch = 1.0;
      u.volume = 1;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function stopSpeak() {
    lastSpoken = '';
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }

  /* ---------------- 人脸特征提取（128 维） ----------------
     步骤：取画面中心偏上的方形人脸区域 → 缩放 64×64 → 灰度
           → 亮度均值/方差归一（抗曝光差异）
           → 8×8 网格亮度均值（64 维）
           → 8×8 网格梯度能量（64 维）
           → 去均值 + L2 归一化 → 余弦相似度可比较          */
  var workCanvas = null, workCtx = null;
  function ensureCanvas() {
    if (!workCanvas) {
      workCanvas = document.createElement('canvas');
      workCanvas.width = 64;
      workCanvas.height = 64;
      workCtx = workCanvas.getContext('2d', { willReadFrequently: true });
    }
    return workCtx;
  }

  function extractDescriptor(video, mirror) {
    /* 已由 gc-face-engine 接管真实识别；此实现仅作旧接口兼容保留 */
    if (window.GCFaceEngine && window.GCFaceEngine.isReady()) {
      return window.GCFaceEngine.descriptor(video);
    }
    var vw = video.videoWidth, vh = video.videoHeight;
    if (!vw || !vh) return null;
    var ctx = ensureCanvas();
    if (!ctx) return null;

    var side = Math.min(vw, vh);
    var box = Math.round(side * 0.62);
    var sx = Math.round((vw - box) / 2);
    var sy = Math.round((vh - box) / 2 - side * 0.06);
    if (sy < 0) sy = 0;
    if (sx + box > vw) sx = vw - box;
    if (sy + box > vh) sy = vh - box;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (mirror) { ctx.translate(64, 0); ctx.scale(-1, 1); }
    ctx.drawImage(video, sx, sy, box, box, 0, 0, 64, 64);
    ctx.restore();

    var data;
    try { data = ctx.getImageData(0, 0, 64, 64).data; } catch (e) { return null; }

    var N = 64 * 64;
    var gray = new Float64Array(N);
    var sum = 0;
    for (var i = 0, p = 0; i < N; i++, p += 4) {
      var g = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
      gray[i] = g;
      sum += g;
    }
    var mean = sum / N;
    var varSum = 0;
    for (i = 0; i < N; i++) { var d = gray[i] - mean; varSum += d * d; }
    var std = Math.sqrt(varSum / N) || 1;

    // 归一化后落在 0..1
    var norm = new Float64Array(N);
    for (i = 0; i < N; i++) {
      var v = (gray[i] - mean) / std;
      norm[i] = Math.max(0, Math.min(1, (v + 2) / 4));
    }

    var CELL = 8, GRID = 8;
    var feat = new Float64Array(128);

    // 1) 网格亮度均值
    for (var gy = 0; gy < GRID; gy++) {
      for (var gx = 0; gx < GRID; gx++) {
        var acc = 0;
        for (var yy = 0; yy < CELL; yy++) {
          var rowBase = (gy * CELL + yy) * 64 + gx * CELL;
          for (var xx = 0; xx < CELL; xx++) acc += norm[rowBase + xx];
        }
        feat[gy * GRID + gx] = acc / (CELL * CELL);
      }
    }

    // 2) 网格梯度能量
    var gradTotal = 0;
    var grads = new Float64Array(GRID * GRID);
    for (gy = 0; gy < GRID; gy++) {
      for (gx = 0; gx < GRID; gx++) {
        var e = 0;
        for (yy = 0; yy < CELL; yy++) {
          for (xx = 0; xx < CELL; xx++) {
            var cy = gy * CELL + yy, cx = gx * CELL + xx;
            var idx = cy * 64 + cx;
            var gl = cx > 0 ? norm[idx - 1] : norm[idx];
            var gr = cx < 63 ? norm[idx + 1] : norm[idx];
            var gu = cy > 0 ? norm[idx - 64] : norm[idx];
            var gd = cy < 63 ? norm[idx + 64] : norm[idx];
            e += Math.abs(gr - gl) + Math.abs(gd - gu);
          }
        }
        grads[gy * GRID + gx] = e / (CELL * CELL);
        gradTotal += e;
      }
    }
    var gMax = (gradTotal / (GRID * GRID)) || 1;
    for (i = 0; i < 64; i++) feat[64 + i] = Math.min(1, grads[i] / (gMax * 3));

    // 去均值 + L2 归一化
    var m2 = 0;
    for (i = 0; i < 128; i++) m2 += feat[i];
    m2 /= 128;
    var sq = 0;
    for (i = 0; i < 128; i++) { feat[i] -= m2; sq += feat[i] * feat[i]; }
    var n2 = Math.sqrt(sq);
    if (!n2 || !isFinite(n2)) return null;
    var out = new Array(128);
    for (i = 0; i < 128; i++) out[i] = feat[i] / n2;
    return out;
  }

  /* 多帧平均：维度必须跟随引擎（face-api=128 / human=1024）。
   * 旧实现把维度写死 128，human 链路下 1024 维特征被裁成前 128 维，
   * 与服务端模板维度对不上，扫脸必然失败——2026-12-19 修复为自适应。 */
  function avgDescriptor(list) {
    if (!list || !list.length) return null;
    var dim = list[0] ? list[0].length : 0;
    if (!dim) return null;
    /* 只保留与首帧同维度且长度一致的向量，跨维混采直接丢弃 */
    var same = list.filter(function (v) { return v && v.length === dim; });
    if (!same.length) return null;
    var i, k;
    var centroid = new Array(dim);
    for (i = 0; i < dim; i++) centroid[i] = 0;
    for (k = 0; k < same.length; k++) {
      for (i = 0; i < dim; i++) centroid[i] += same[k][i] / same.length;
    }
    /* 剔除离群帧（闭眼、回头、糊帧），门槛随维度自适应 */
    var gate = dim >= 512 ? 0.72 : 0.45;
    var keep = same.filter(function (v) { return cosine(v, centroid) >= gate; });
    if (!keep.length) keep = same;
    var avg = new Array(dim);
    for (i = 0; i < dim; i++) avg[i] = 0;
    for (k = 0; k < keep.length; k++) {
      for (i = 0; i < dim; i++) avg[i] += keep[k][i] / keep.length;
    }
    var sq = 0;
    for (i = 0; i < dim; i++) sq += avg[i] * avg[i];
    var n = Math.sqrt(sq) || 1;
    for (i = 0; i < dim; i++) avg[i] /= n;
    return avg;
  }

  function cosine(a, b) {
    if (!a || !b || a.length !== b.length) return -1;
    var dot = 0;
    for (var i = 0; i < a.length; i++) dot += a[i] * b[i];
    return dot;
  }

  /* ---------------- 摄像头 ---------------- */
  var camStream = null;

  function openCamera(videoEl) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return Promise.reject(new Error('当前浏览器不支持摄像头调用'));
    }
    return navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 720 } },
      audio: false
    }).then(function (stream) {
      camStream = stream;
      videoEl.srcObject = stream;
      videoEl.setAttribute('playsinline', '');
      videoEl.muted = true;
      return videoEl.play().then(function () { return stream; }).catch(function () { return stream; });
    });
  }

  function closeCamera() {
    stopSpeak();
    if (camStream) {
      try { camStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
      camStream = null;
    }
  }

  function waitVideoReady(videoEl) {
    return new Promise(function (resolve) {
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (videoEl.videoWidth > 0 || tries > 40) { clearInterval(timer); resolve(); }
      }, 100);
    });
  }

  function captureThumb(videoEl) {
    try {
      var vw = videoEl.videoWidth, vh = videoEl.videoHeight;
      if (!vw || !vh) return '';
      var side = Math.min(vw, vh);
      var box = Math.round(side * 0.72);
      var sx = Math.round((vw - box) / 2);
      var sy = Math.round((vh - box) / 2 - side * 0.05);
      if (sy < 0) sy = 0;
      var c = document.createElement('canvas');
      c.width = 220; c.height = 220;
      var ctx = c.getContext('2d');
      ctx.translate(220, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(videoEl, sx, sy, box, box, 0, 0, 220, 220);
      return c.toDataURL('image/jpeg', 0.72);
    } catch (e) { return ''; }
  }

  /* ---------------- 录制画面质量评估 ---------------- */
  /* 只做「画面是否看得清」的粗判：亮度均值 + 相邻像素梯度方差（近似锐度）。
     目的是给用户「清晰/偏暗/偏糊」的提示，不作为硬性拦截，用户可以坚持使用当前录制。 */
  var _qCanvas = null;
  function frameQuality(videoEl) {
    try {
      var vw = videoEl.videoWidth, vh = videoEl.videoHeight;
      if (!vw || !vh) return null;
      if (!_qCanvas) { _qCanvas = document.createElement('canvas'); _qCanvas.width = 96; _qCanvas.height = 96; }
      var ctx = _qCanvas.getContext('2d', { willReadFrequently: true });
      // 取画面中心方形区域（人脸所在位置）
      var side = Math.min(vw, vh);
      var sx = Math.round((vw - side) / 2);
      var sy = Math.round((vh - side) / 2);
      ctx.drawImage(videoEl, sx, sy, side, side, 0, 0, 96, 96);
      var data = ctx.getImageData(0, 0, 96, 96).data;
      var gray = new Float32Array(96 * 96);
      var sum = 0;
      for (var i = 0, p = 0; i < data.length; i += 4, p++) {
        var g = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
        gray[p] = g;
        sum += g;
      }
      var bright = sum / (96 * 96);
      var lapSum = 0, cnt = 0;
      for (var y = 1; y < 95; y++) {
        for (var x = 1; x < 95; x++) {
          var idx = y * 96 + x;
          var lap = 4 * gray[idx] - gray[idx - 1] - gray[idx + 1] - gray[idx - 96] - gray[idx + 96];
          lapSum += lap * lap;
          cnt++;
        }
      }
      var sharp = cnt ? Math.sqrt(lapSum / cnt) : 0;
      var level = 'ok';
      if (bright < 42) level = 'dark';
      else if (bright > 226) level = 'bright';
      else if (sharp < 9) level = 'blur';
      return { bright: Math.round(bright), sharp: Math.round(sharp * 10) / 10, level: level };
    } catch (e) { return null; }
  }

  function recMime() {
    try {
      var cands = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
      for (var i = 0; i < cands.length; i++) {
        if (window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(cands[i])) return cands[i];
      }
    } catch (e) {}
    return '';
  }

  /* 识别完成后的模糊过渡：画面虚化 + 白色柔光收敛，再进入后续成功动画 */
  function playBlurTransition(stageEl, done) {
    if (!stageEl) { if (done) done(); return; }
    stageEl.classList.add('gcf-blurring');
    setTimeout(function () {
      if (done) done();
    }, 620);
  }

  /* ---------------- 通用遮罩 ---------------- */
  var activeMask = null;

  function makeMask(panelCls) {
    var mask = el('div', 'gcf-mask' + (panelCls ? ' ' + panelCls : ''));
    var panel = el('div', 'gcf-panel');
    mask.appendChild(panel);
    document.body.appendChild(mask);
    requestAnimationFrame(function () { mask.classList.add('show'); });
    return { mask: mask, panel: panel };
  }

  function closeMask(mask) {
    if (!mask || !mask.parentNode) return;
    mask.classList.remove('show');
    setTimeout(function () { if (mask.parentNode) mask.parentNode.removeChild(mask); }, 220);
    closeCamera();
    if (activeMask === mask) activeMask = null;
  }

  function head(panel, title, sub) {
    var h = el('div', 'gcf-head');
    h.appendChild(el('div', 'gcf-title', '<span class="gcf-ico">◈</span>' + title));
    var btn = el('button', 'gcf-close', '&#10005;');
    btn.type = 'button';
    h.appendChild(btn);
    panel.appendChild(h);
    if (sub) panel.appendChild(el('p', 'gcf-sub', sub));
    return btn;
  }

  function toast(msg, kind) {
    var t = document.getElementById('gcf-toast');
    if (!t) {
      t = el('div', 'gcf-bubble');
      t.id = 'gcf-toast';
      t.style.cssText = 'position:fixed;left:50%;bottom:34px;transform:translateX(-50%);z-index:9999;max-width:86vw;';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.color = kind === 'err' ? 'var(--gc-danger-fg)' : (kind === 'ok' ? 'var(--gc-ok-fg)' : '');
    t.style.opacity = '1';
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.style.opacity = '0'; }, 2600);
  }

  /* =====================================================================
     一、绑定向导
     ===================================================================== */
  function openBindWizard() {
    if (!token()) { toast('请先登录后再绑定人脸', 'err'); return; }
    stopSpeak();
    closeMask(activeMask);

    var got = makeMask();
    activeMask = got.mask;
    var panel = got.panel;

    var closeBtn = head(panel, '绑定人脸快速登录',
      '先录制一段点头参考画面（不满意可重录两次），再用动画引导您上下左右转头，全程约 15 秒。' +
      '录制的画面只在本机校验清晰度，不会上传；人脸特征仅存于本账号。');

    var stage = el('div', 'gcf-stage');
    stage.setAttribute('data-dir', 'center');
    stage.innerHTML =
      '<video class="gcf-video" playsinline muted autoplay></video>' +
      '<div class="gcf-vignette"></div>' +
      '<div class="gcf-ring"></div>' +
      '<div class="gcf-arrow up">▲</div>' +
      '<div class="gcf-arrow down">▼</div>' +
      '<div class="gcf-arrow left">◀</div>' +
      '<div class="gcf-arrow right">▶</div>' +
      '<div class="gcf-whiteout"></div>' +
      '<div class="gcf-progress"><i></i></div>' +
      '<div class="gcf-bubble">正在启动摄像头…</div>' +
      '<div class="gcf-scanlayer"><div class="gcf-scanline"></div></div>' +
      '<div class="gcf-stamp">✓</div>';
    panel.appendChild(stage);

    var steps = el('div', 'gcf-steps');
    for (var i = 0; i < 5; i++) steps.appendChild(el('i'));
    panel.appendChild(steps);

    var bubble = stage.querySelector('.gcf-bubble');
    var bar = stage.querySelector('.gcf-progress i');
    var dots = steps.querySelectorAll('i');
    var video = stage.querySelector('video');

    var voiceRow = el('div', 'gcf-row');
    var cancelBtn = el('button', 'gcf-btn ghost', '取消绑定');
    cancelBtn.type = 'button';
    cancelBtn.style.fontSize = '13px';
    voiceRow.appendChild(cancelBtn);
    panel.appendChild(voiceRow);

    var aborted = false;
    function abort(msg) {
      aborted = true;
      closeMask(got.mask);
      if (msg) toast(msg, 'err');
    }
    closeBtn.onclick = function () { abort(''); };
    cancelBtn.onclick = function () { abort(''); };
    got.mask.addEventListener('click', function (e) { if (e.target === got.mask) abort(''); });

    function setStage(idx) {
      var s = STAGES[idx] || STAGES[STAGES.length - 1];
      stage.setAttribute('data-dir', s.dir);
      bubble.textContent = s.tip;
      bar.style.width = Math.round((idx / (STAGES.length - 1)) * 100) + '%';
      var filled = Math.round((idx / (STAGES.length - 1)) * dots.length);
      for (var k = 0; k < dots.length; k++) {
        dots[k].className = k < filled ? 'done' : (k === filled ? 'on' : '');
      }
    }

    /* ---------- 阶段一：录制点头参考画面（最多重录 2 次） ---------- */
    var recRow = el('div', 'gcf-row gcf-rec-row');
    recRow.style.display = 'none';
    var recAgainBtn = el('button', 'gcf-btn ghost', '重录');
    recAgainBtn.type = 'button';
    recAgainBtn.style.fontSize = '13px';
    var recUseBtn = el('button', 'gcf-btn primary', '使用这段画面');
    recUseBtn.type = 'button';
    recUseBtn.style.fontSize = '13px';
    recRow.appendChild(recAgainBtn);
    recRow.appendChild(recUseBtn);
    panel.appendChild(recRow);

    var MAX_RETRY = 2;      // 允许重录两遍
    var recTries = 0;
    var recBlob = null;     // 录制到的原始视频（仅存内存，不上传）
    var recQuality = null;

    function recordOnce() {
      return new Promise(function (resolve) {
        if (aborted) { resolve(null); return; }
        var stream = video.srcObject;
        if (!window.MediaRecorder || !stream) { resolve(null); return; }
        var mime = recMime();
        var recorder = null;
        try {
          recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
        } catch (e) { resolve(null); return; }

        var chunks = [];
        var qSamples = [];
        var finished = false;
        var qTimer = setInterval(function () {
          if (aborted) return;
          var q = frameQuality(video);
          if (q) qSamples.push(q);
        }, 220);

        function finish() {
          if (finished) return;
          finished = true;
          clearInterval(qTimer);
          var blob = null;
          try { blob = new Blob(chunks, { type: recorder.mimeType || mime || 'video/webm' }); } catch (e) { blob = null; }
          var last = qSamples.length ? qSamples[qSamples.length - 1] : null;
          var okCount = 0;
          qSamples.forEach(function (q) { if (q.level === 'ok') okCount++; });
          resolve({ blob: blob, quality: last, okRate: qSamples.length ? okCount / qSamples.length : 0 });
        }

        recorder.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        recorder.onstop = finish;
        recorder.onerror = finish;
        try { recorder.start(); } catch (e) { clearInterval(qTimer); resolve(null); return; }
        setTimeout(function () {
          try {
            if (recorder.state !== 'inactive') recorder.stop();
            else finish();
          } catch (e) { finish(); }
        }, 3000);
      });
    }

    function qualityHint(q) {
      if (!q) return '已录制完成，画面可用';
      if (q.level === 'dark') return '画面偏暗（亮度 ' + q.bright + '），建议到亮一点的地方重录';
      if (q.level === 'bright') return '画面偏亮有反光（亮度 ' + q.bright + '），建议调整角度重录';
      if (q.level === 'blur') return '画面偏糊（锐度 ' + q.sharp + '），建议靠近一点或擦一下镜头后重录';
      return '画面清晰（亮度 ' + q.bright + '，锐度 ' + q.sharp + '），可以使用';
    }

    function runRecordStage() {
      return new Promise(function (resolve) {
        if (aborted) { resolve(false); return; }
        recRow.style.display = 'none';
        recUseBtn.disabled = true;
        recAgainBtn.disabled = true;
        stage.setAttribute('data-dir', 'nod');
        bar.style.width = '6%';
        var left = MAX_RETRY - recTries;
        bubble.innerHTML = '<i class="gcf-rec-dot"></i>正在录制：请对准镜头，缓慢点一次头' +
          (left > 0 ? '（本次后可重录 ' + left + ' 次）' : '');
        recordOnce().then(function (res) {
          if (aborted) { resolve(false); return; }
          bar.style.width = '16%';
          stage.setAttribute('data-dir', 'center');
          if (!res) {
            bubble.textContent = '当前浏览器不支持录制画面，跳过录制，直接用动画引导您转头采集';
            setTimeout(function () { resolve(true); }, 1200);
            return;
          }
          recBlob = res.blob;
          recQuality = res.quality;
          var left2 = MAX_RETRY - recTries;
          bubble.textContent = qualityHint(res.quality) + '。' +
            (left2 > 0 ? '不满意可以重录（还剩 ' + left2 + ' 次）。' : '重录次数已用完。');
          recUseBtn.disabled = false;
          recAgainBtn.disabled = left2 <= 0;
          recAgainBtn.textContent = left2 > 0 ? '重录（还剩 ' + left2 + ' 次）' : '重录次数已用完';
          recUseBtn.textContent = recTries > 0 ? '就用这段画面' : '使用这段画面';
          recRow.style.display = '';
          recAgainBtn.onclick = function () {
            if (aborted || recTries >= MAX_RETRY) return;
            recTries++;
            runRecordStage().then(resolve);
          };
          recUseBtn.onclick = function () {
            if (aborted) return;
            recRow.style.display = 'none';
            resolve(true);
          };
        });
      });
    }

    var samples = [];

    openCamera(video).then(function () {
      return waitVideoReady(video);
    }).then(function () {
      if (aborted) return null;
      bubble.textContent = '摄像头已就绪，正在加载人脸模型…';
      var E = window.GCFaceEngine;
      if (!E) throw new Error('人脸识别引擎未加载，请刷新页面重试');
      return E.load().then(function () { return E; });
    }).then(function (E) {
      if (aborted || !E) return null;
      bubble.textContent = '人脸模型已就绪，先录制一段点头参考画面';
      return runRecordStage().then(function (ready) {
        if (aborted || !ready) return null;
        var idx = 0, hits = 0;
        return new Promise(function (resolve) {
        function schedule(ms) { setTimeout(step, ms || 160); }
        function step() {
          if (aborted) { resolve(null); return; }
          if (idx >= STAGES.length) { resolve('done'); return; }
          var cur = STAGES[idx];
          E.detect(video).then(function (r) {
            if (aborted) { resolve(null); return; }
            if (!r) {
              hits = 0;
              bubble.textContent = '没有检测到人脸，请把脸放进圆圈并靠近一些';
              return schedule(320);
            }
            if (r.descriptor && samples.length < 120) samples.push(r.descriptor);
            if (E.matchDir(cur.dir, r.pose, E.TH)) {
              hits++;
              if (hits >= (cur.need || 1)) {
                hits = 0;
                idx++;
                if (idx >= STAGES.length) { resolve('done'); return; }
                setStage(idx);
                return schedule(240);
              }
              bubble.textContent = cur.tip + '（' + hits + '/' + (cur.need || 1) + '）';
            } else {
              hits = 0;
              bubble.textContent = cur.tip;
            }
            schedule(150);
          }).catch(function () { schedule(360); });
        }
          setStage(0);
          schedule(420);
        });
      });
    }).then(function (res) {
      if (aborted || res !== 'done') { if (!aborted) closeMask(got.mask); return null; }
      bar.style.width = '100%';
      bubble.textContent = '识别完成，正在生成人脸模板…';
      try { stage.setAttribute('data-dir', 'done'); } catch (e) {}

      if (samples.length < 5) {
        closeMask(got.mask);
        toast('采集到的画面太少，请确认光线充足后重试', 'err');
        return null;
      }
      var desc = avgDescriptor(samples);
      if (!desc) {
        closeMask(got.mask);
        toast('人脸特征生成失败，请重试', 'err');
        return null;
      }
      var thumb = captureThumb(video);

      return api('bind', {
        descriptor: desc,
        thumb: thumb,
        label: '人脸 ' + ((bindState.count || 0) + 1),
        source: 'web-camera',
        ua: navigator.userAgent
      }, true).then(function (r) {
        if (r && r.ok) {
          if (r.dKey) lset(K_DKEY, r.dKey);
          playBlurTransition(stage, function () {
            playScanSuccess(stage, function () {});
          });
          setTimeout(function () {
            closeCamera();
            closeMask(got.mask);
            toast('绑定成功，下次可直接扫脸登录', 'ok');
            refreshEntry();
            openFaceManager();
          }, 960);
        } else {
          closeCamera();
          closeMask(got.mask);
          toast((r && r.hint) || '绑定失败，请重试', 'err');
        }
      });
    }).catch(function (err) {
      if (aborted) return;
      var msg = '摄像头启动失败';
      var name = err && err.name;
      if (name === 'NotAllowedError') msg = '您拒绝了摄像头权限，请在浏览器设置中允许后重试';
      else if (name === 'NotFoundError') msg = '未检测到摄像头设备';
      else if (err && err.message) msg = err.message;
      closeMask(got.mask);
      toast(msg, 'err');
    });
  }

  /* =====================================================================
     一·B、单张拍照绑定（正对镜头拍一张照片即可记住这张脸）
     ===================================================================== */
  /* 生成最长边受限的 JPEG dataURL：质量按需递减、必要时缩小边长，
     直到字符串长度不超过 maxLen；失败返回空串。 */
  function shotDataUrl(videoEl, maxEdge, quality, maxLen) {
    try {
      var vw = videoEl.videoWidth, vh = videoEl.videoHeight;
      if (!vw || !vh) return '';
      var side = Math.min(vw, vh);
      var box = Math.round(side * 0.72);
      var sx = Math.round((vw - box) / 2);
      var sy = Math.round((vh - box) / 2 - side * 0.05);
      if (sy < 0) sy = 0;
      var edge = maxEdge;
      var q = quality;
      for (var round = 0; round < 7; round++) {
        var c = document.createElement('canvas');
        c.width = edge;
        c.height = edge;
        var ctx = c.getContext('2d');
        /* 前置摄像头做水平镜像，保证存下的照片与用户所见一致 */
        ctx.translate(edge, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(videoEl, sx, sy, box, box, 0, 0, edge, edge);
        var url = c.toDataURL('image/jpeg', q);
        if (!url || url.indexOf('data:image/jpeg;base64,') !== 0) return '';
        if (!maxLen || url.length <= maxLen) return url;
        q = Math.max(0.34, q - 0.12);
        if (round >= 2) edge = Math.max(160, Math.round(edge * 0.8));
      }
      return '';
    } catch (e) { return ''; }
  }

  /* 人脸框占画面的比例（引擎未就绪或结构未知时返回 -1，表示无法判断） */
  function faceBoxRatio(face, vw, vh) {
    if (!face || !vw || !vh) return -1;
    var w = (face.box && (face.box.w || face.box.width)) || face.fw || 0;
    var h = (face.box && (face.box.h || face.box.height)) || face.fh || 0;
    if (!w || !h) return -1;
    return (w * h) / (vw * vh);
  }

  /* 绑定成功后刷新已绑定状态：优先调用页面提供的刷新钩子，再用 list 校准本地缓存 */
  function refreshFaceStatus() {
    try { if (typeof window.loadFaceStatus === 'function') window.loadFaceStatus(); } catch (e) {}
    try { if (typeof window.refreshFaceStatus === 'function') window.refreshFaceStatus(); } catch (e) {}
    api('list', {}, true).then(function (r) {
      if (r && r.ok) {
        bindState.count = (typeof r.count === 'number') ? r.count : ((r.faces || []).length);
        bindState.faces = r.faces || [];
      }
    }).catch(function () {});
  }

  /* 单张拍照绑定主流程：打开摄像头 → 提示把脸放进框内 → 拍照/倒计时自动拍
     → extractDescriptor 生成 128 维特征 + 640/160 两档 JPEG → bind 提交 */
  function openSnapBind() {
    if (!token()) { toast('请先登录后再绑定人脸', 'err'); return; }
    stopSpeak();
    closeMask(activeMask);

    var got = makeMask();
    activeMask = got.mask;
    var panel = got.panel;

    var closeBtn = head(panel, '扫脸登录 · 拍一张照片',
      '正对镜头拍一张清晰照片即可记住你的人脸，照片只存于你的账号；' +
      '超过 100 天需要重新拍一次。');

    var stage = el('div', 'gcf-stage');
    stage.setAttribute('data-dir', 'center');
    stage.innerHTML =
      '<video class="gcf-video" playsinline muted autoplay></video>' +
      '<div class="gcf-vignette"></div>' +
      '<div class="gcf-ring"></div>' +
      '<div class="gcf-progress"><i></i></div>' +
      '<div class="gcf-bubble">正在启动摄像头…</div>' +
      '<div class="gcf-stamp">✓</div>';
    panel.appendChild(stage);

    var bubble = stage.querySelector('.gcf-bubble');
    var bar = stage.querySelector('.gcf-progress i');
    var video = stage.querySelector('video');

    var row = el('div', 'gcf-row');
    var snapBtn = el('button', 'gcf-btn primary', '拍照');
    snapBtn.type = 'button';
    snapBtn.disabled = true;
    var cancelBtn = el('button', 'gcf-btn ghost', '稍后再说');
    cancelBtn.type = 'button';
    cancelBtn.style.fontSize = '13px';
    row.appendChild(snapBtn);
    row.appendChild(cancelBtn);
    panel.appendChild(row);

    var aborted = false; var picking = false;
    var busy = false;
    var watchTimer = null;
    var stableTicks = 0;
    var autoSnap = true;   /* 自动倒计时拍照开关：失败或用户手动拍照后关闭，交由用户手动重拍 */

    function stopWatch() {
      if (watchTimer) { clearInterval(watchTimer); watchTimer = null; }
      stopSpeak();
    }

    function abort(msg) {
      aborted = true;
      stopWatch();
      closeMask(got.mask);
      if (msg) toast(msg, 'err');
    }
    closeBtn.onclick = function () { abort(''); };
    cancelBtn.onclick = function () { abort(''); };
    got.mask.addEventListener('click', function (e) { if (e.target === got.mask) abort(''); });

    /* 质量闸门：过暗 / 过亮 / 偏糊 / 未检出人脸都拦下，允许重拍 */
    function qualityIssue(q, desc) {
      if (!q) return '摄像头画面还没准备好，请稍等一秒再拍';
      if (!desc) return '没有检测到人脸，请把脸放进圆圈并靠近一些';
      if (q.level === 'dark') return '光线有点暗，请面对光源或开灯后重拍';
      if (q.level === 'bright') return '画面过亮，请避开强光后重拍';
      if (q.level === 'blur') return '画面有点糊，请正对镜头、拿稳设备后重拍';
      return '';
    }

    /* 绑定失败的 error 到中文提示 */
    function bindErrorText(r) {
      var code = (r && r.error) || '';
      if (code === 'bad_descriptor') return '这张照片没能提取到清晰的人脸特征，请正对镜头后重拍';
      if (code === 'photo_too_large') return '照片体积超出限制，请靠近镜头一点后重拍';
      if (code === 'face_limit') return '这个账号已经绑定了 ' + MAX_FACES + ' 张人脸，请先删除一张再拍';
      if (code === 'unauthorized') return '登录状态已过期，请重新登录后再绑定';
      return (r && r.hint) || '绑定失败，请重试';
    }

    /* 引擎可用时取一次检测结果（用于判断人脸是否太小），不可用返回 null */
    function detectOnce() {
      var E = window.GCFaceEngine;
      if (E && typeof E.detect === 'function' && (!E.isReady || E.isReady())) {
        return E.detect(video).then(function (r) { return r || null; }).catch(function () { return null; });
      }
      return Promise.resolve(null);
    }

    function frameScore(q, desc) {
      if (!desc) return -1;
      if (!q) return 0.2;
      var sc = 1;
      if (q.level === 'dark' || q.level === 'bright') sc -= 0.5;
      if (q.level === 'blur') sc -= 0.35;
      if (q.sharp > 0) sc += Math.min(0.3, q.sharp / 40);
      if (q.bright >= 90 && q.bright <= 190) sc += 0.15;
      return sc;
    }

    // 多帧采样：连取多帧，挑「曝光+清晰度+可检出人脸」综合最优的一帧，并按质量取最优若干帧特征
    // 低质帧（人脸过小/偏暗/过曝/模糊/歪头）由引擎 QGATE 直接丢弃，不会进入模板
    function pickBestFrame(videoEl, tries, gap) {
      return new Promise(function (resolve) {
        var best = null, n = 0, all = [];
        function step() {
          var q = frameQuality(videoEl);
          var d = extractDescriptor(videoEl, true);
          var sc = frameScore(q, d);
          if (d) all.push({ d: d, sc: sc });
          if (d && (!best || sc > best.score)) best = { q: q, desc: d, score: sc };
          n++;
          if (n >= (tries || 3)) {
            /* 质量降序 + 余弦去重：最多送 6 帧，后端再挑 3 个不同姿态/光照模板 */
            all.sort(function (a, b) { return b.sc - a.sc; });
            var E0 = window.GCFaceEngine, picked = [];
            for (var i = 0; i < all.length && picked.length < 6; i++) {
              var dup = false;
              for (var j = 0; j < picked.length; j++) {
                var c = (E0 && typeof E0.cosine === 'function') ? E0.cosine(picked[j], all[i].d) : -1;
                if (c >= 0.995) { dup = true; break; }
              }
              if (!dup) picked.push(all[i].d);
            }
            if (!best && E0) {
              /* 一帧都没采到：临时放宽引擎质量闸门补采一帧，避免光线偏差导致完全无法注册 */
              var g = E0.QGATE, prev = g ? g.enabled : null;
              if (g) g.enabled = false;
              var q2 = frameQuality(videoEl);
              var d2 = extractDescriptor(videoEl, true);
              if (g) g.enabled = prev;
              if (d2) { resolve({ q: q2, desc: d2, score: frameScore(q2, d2), frames: [d2] }); return; }
            }
            resolve(best ? { q: best.q, desc: best.desc, score: best.score, frames: picked } : null);
            return;
          }
          setTimeout(step, gap || 140);
        }
        step();
      });
    }

    function shot() {
      if (aborted || busy || picking) return;
      picking = true;
      snapBtn.disabled = true;
      bubble.textContent = '正在挑最清晰的一帧…';
      pickBestFrame(video, 5, 130).then(function (best) {
        picking = false;
        if (aborted) { snapBtn.disabled = false; return; }
        finishShot(best ? best.q : null, best ? best.desc : null, best && best.frames ? best.frames : []);
      });
    }

    function finishShot(q, desc, frames) {
      if (aborted || busy) return;
      busy = true;
      snapBtn.disabled = true;
      detectOnce().then(function (face) {
        if (aborted) return;
        var ratio = faceBoxRatio(face, video.videoWidth, video.videoHeight);
        if (ratio > 0 && ratio < 0.05) {
          busy = false;
          snapBtn.disabled = false;
          bubble.textContent = '人脸有点小，请靠近镜头一些再拍';
          toast('人脸有点小，请靠近镜头一些再拍', 'err');
          return;
        }
        // q / desc / frames 由 shot() 的多帧采样给出（质量最优帧）
        var issue = qualityIssue(q, desc);
        if (issue) {
          busy = false;
          snapBtn.disabled = false;
          bubble.textContent = issue;
          toast(issue, 'err');
          return;
        }
        var photo = shotDataUrl(video, 1080, 0.92, 420000);   // 采集边 1080px / q0.92，保留五官细节
        if (!photo) {
          busy = false;
          snapBtn.disabled = false;
          bubble.textContent = '照片生成失败，请重拍';
          toast('照片生成失败，请重拍', 'err');
          return;
        }
        var thumb = shotDataUrl(video, 240, 0.86, 130000) || captureThumb(video);   // 缩略图 240px / q0.86，后台预览更清晰

        bar.style.width = '100%';
        bubble.textContent = '正在记住这张脸…';

        api('bind', {
          descriptor: desc,
          descriptors: frames && frames.length ? frames : [desc],
          thumb: thumb,
          photo: photo,
          label: '人脸 ' + ((bindState.count || 0) + 1),
          source: 'web-camera-snap',
          ua: navigator.userAgent
        }, true).then(function (r) {
          if (r && r.ok) {
            if (r.dKey) lset(K_DKEY, r.dKey);
            stopWatch();
            bubble.textContent = '已记住这张脸';
            try { stage.setAttribute('data-dir', 'done'); } catch (e) {}
            playBlurTransition(stage, function () {});
            setTimeout(function () {
              closeCamera();
              closeMask(got.mask);
              toast('已记住这张脸，下次可直接扫脸登录', 'ok');
              refreshEntry();
              refreshFaceStatus();
            }, 560);
          } else {
            autoSnap = false;
            stableTicks = 0;
            busy = false;
            snapBtn.disabled = false;
            snapBtn.textContent = '重拍';
            bubble.textContent = '这次没成功，可以调整姿势再拍一次';
            toast(bindErrorText(r), 'err');
          }
        }).catch(function () {
          autoSnap = false;
          stableTicks = 0;
          busy = false;
          snapBtn.disabled = false;
          snapBtn.textContent = '重拍';
          toast('网络异常，请重试', 'err');
        });
      });
    }

    /* 实时监测：脸进框内且画面合格后，1.2 秒倒计时自动拍（也可随时手动点拍照） */
    function tick() {
      if (aborted || busy || !autoSnap) return;
      var q = frameQuality(video);
      var desc = extractDescriptor(video, true);
      var issue = qualityIssue(q, desc);
      if (issue) {
        stableTicks = 0;
        bubble.textContent = issue;
        bar.style.width = '30%';
        return;
      }
      stableTicks++;
      if (stableTicks < 3) {
        bubble.textContent = '很好，保持不动…';
        return;
      }
      var left = 3 - (stableTicks - 3);
      if (left > 0) {
        bubble.textContent = '保持不动，马上自动拍照（' + left + '）';
        bar.style.width = (30 + (3 - left) * 20) + '%';
        return;
      }
      shot();
    }

    snapBtn.onclick = function () { autoSnap = false; stableTicks = 0; shot(); };

    bar.style.width = '8%';
    bubble.textContent = '正在启动摄像头…';
    openCamera(video).then(function () {
      return waitVideoReady(video);
    }).then(function () {
      if (aborted) return;
      bar.style.width = '30%';
      bubble.textContent = '请把脸放进圆圈，正对镜头';
      snapBtn.disabled = false;
      watchTimer = setInterval(tick, 400);
    }).catch(function (err) {
      if (aborted) return;
      var msg = '摄像头启动失败';
      var name = err && err.name;
      if (name === 'NotAllowedError') msg = '您拒绝了摄像头权限，请在浏览器设置中允许后重试';
      else if (name === 'NotFoundError') msg = '未检测到摄像头设备';
      else if (err && err.message) msg = err.message;
      closeMask(got.mask);
      toast(msg, 'err');
    });
  }

  /* =====================================================================
     二、人脸管理面板（列表 / 删除）
     ===================================================================== */
  var bindState = { count: 0, faces: [] };

  function openFaceManager() {
    if (!token()) { toast('请先登录', 'err'); return; }
    closeMask(activeMask);
    var got = makeMask();
    activeMask = got.mask;
    var panel = got.panel;
    var closeBtn = head(panel, '人脸快捷登录管理',
      '每个账户最多绑定 ' + MAX_FACES + ' 张人脸。删除后对应人脸将无法用于登录。');
    closeBtn.onclick = function () { closeMask(got.mask); };

    var body = el('div', '', '<div class="gcf-loading"><span class="gcf-spinner"></span>正在读取…</div>');
    panel.appendChild(body);

    /* 人脸引擎状态行：Human / face-api 任一通道就绪即显示「可用」，全部失败才显示「不可用」并附原因。
     * 之前状态被错误置为不可用但仍能导入人脸，用户看到的提示与真实能力不一致。 */
    function engineStatusLine() {
      var box = el('p', 'gcf-tip gcf-engine-state', '人脸引擎：检测中…');
      function paint() {
        var E = window.GCFaceEngine;
        if (!E || typeof E.status !== 'function') {
          box.className = 'gcf-tip err';
          box.textContent = '人脸引擎脚本未加载：请刷新页面；若仍失败，说明 assets/js/gc-face-engine.js 未成功部署。';
          return;
        }
        var st = E.status() || {};
        if (st.available) {
          box.className = 'gcf-tip gcf-engine-state';
          box.textContent = '人脸引擎：可用（' + (st.engine === 'human' ? 'Human 本地引擎' : 'face-api 备用引擎') + '）';
        } else {
          box.className = 'gcf-tip err gcf-engine-state';
          box.textContent = '人脸引擎：不可用 — ' + (st.reason || '模型加载失败，请刷新页面重试');
        }
      }
      try {
        var E0 = window.GCFaceEngine;
        if (E0 && typeof E0.load === 'function') {
          E0.load().then(paint, paint);
        } else paint();
      } catch (e) { paint(); }
      return box;
    }

    function render(r) {
      body.innerHTML = '';
      try { body.appendChild(engineStatusLine()); } catch (e0) { /* 状态行失败不影响主流程 */ }
      var faces = (r && r.faces) || [];
      bindState.count = faces.length;
      bindState.faces = faces;

      if (!faces.length) {
        body.appendChild(el('div', 'gcf-tip', '还没有绑定人脸。绑定后，在已登录过的设备上可以直接扫脸登录，无需密码或验证码。'));
      } else {
        var list = el('div', 'gcf-faces');
        faces.forEach(function (f) {
          var row = el('div', 'gcf-face-row');
          var ico = el('div', 'gcf-face-thumb');
          ico.style.cssText = 'display:flex;align-items:center;justify-content:center;font-size:19px;color:var(--gc-accent)';
          ico.innerHTML = '<span class="gcf-face-svg-wrap"><svg class="gcf-face-svg" viewBox="0 0 32 32" width="19" height="19" aria-hidden="true"><defs><radialGradient id="gcfFaceBg" cx="34%" cy="26%" r="78%"><stop offset="0%" stop-color="currentColor" stop-opacity=".30"/><stop offset="60%" stop-color="currentColor" stop-opacity=".12"/><stop offset="100%" stop-color="currentColor" stop-opacity=".04"/></radialGradient></defs><circle cx="16" cy="16" r="13.1" fill="url(#gcfFaceBg)" stroke="currentColor" stroke-opacity=".55" stroke-width="1.15"/><circle cx="11.5" cy="13.7" r="1.4" fill="currentColor"/><circle cx="20.5" cy="13.7" r="1.4" fill="currentColor"/><path d="M11.2 19.5c1.25 1.95 3 2.95 4.8 2.95s3.55-1 4.8-2.95" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"/><path d="M7.7 11.6c.55-3.05 2.85-5.1 6.15-5.5" fill="none" stroke="#ffffff" stroke-opacity=".6" stroke-width="1.35" stroke-linecap="round"/><path d="M10.8 26.6c1.55-1.4 3.3-2.1 5.2-2.1s3.65.7 5.2 2.1" fill="none" stroke="currentColor" stroke-opacity=".32" stroke-width="1.1" stroke-linecap="round"/></svg></span>';
          row.appendChild(ico);
          var meta = el('div', 'gcf-face-meta');
          meta.appendChild(el('div', 'gcf-face-name', f.label || '人脸'));
          meta.appendChild(el('div', 'gcf-face-time',
            '录入于 ' + fmtTime(f.createdAt) + (f.device && f.device.platform ? ' · ' + f.device.platform : '')));
          row.appendChild(meta);
          var del = el('button', 'gcf-face-del', '删除');
          del.type = 'button';
          del.onclick = function () {
            del.disabled = true;
            api('unbind', { faceId: f.faceId }, true).then(function (res) {
              if (res && res.ok) {
                toast('已删除该人脸', 'ok');
                load();
                refreshEntry();
              } else {
                del.disabled = false;
                toast((res && res.hint) || '删除失败', 'err');
              }
            });
          };
          row.appendChild(del);
          list.appendChild(row);
        });
        body.appendChild(list);
      }

      var addBtn = el('button', 'gcf-btn primary', faces.length >= MAX_FACES
        ? '已达上限（' + MAX_FACES + '/' + MAX_FACES + '），如需换绑请先删除'
        : '＋ 绑定新的人脸（' + faces.length + '/' + MAX_FACES + '）');
      addBtn.type = 'button';
      addBtn.disabled = faces.length >= MAX_FACES;
      addBtn.onclick = function () { closeMask(got.mask); openSnapBind(); };
      body.appendChild(addBtn);

      var devBtn = el('button', 'gcf-btn ghost', '查看可直登设备');
      devBtn.type = 'button';
      devBtn.style.marginTop = '10px';
      devBtn.style.fontSize = '13px';
      devBtn.onclick = function () { closeMask(got.mask); openDeviceList(); };
      body.appendChild(devBtn);

      body.appendChild(el('p', 'gcf-tip',
        '安全说明：人脸特征以加密向量形式保存在服务端，仅用于比对，不保存原始视频；' +
        '如果有人捡到您已登记的设备，仍可在「我的」中撤销该设备的直登权限。'));
    }

    function load() {
      api('list', {}, true).then(function (r) {
        if (r && r.ok) render(r);
        else body.innerHTML = '<p class="gcf-tip err">' + ((r && r.hint) || '读取失败，请稍后重试') + '</p>';
      });
    }
    load();
  }

  /* =====================================================================
     三、设备列表（可直登设备管理）
     ===================================================================== */
  function openDeviceList() {
    if (!token()) { toast('请先登录', 'err'); return; }
    closeMask(activeMask);
    var got = makeMask();
    activeMask = got.mask;
    var panel = got.panel;
    var closeBtn = head(panel, '已登记设备', '这些设备可以免验证码直接扫脸登录。撤销后该设备需重新用手机号验证码验证。');
    closeBtn.onclick = function () { closeMask(got.mask); };

    var body = el('div', '', '<div class="gcf-loading"><span class="gcf-spinner"></span>正在读取…</div>');
    panel.appendChild(body);

    api('devices', {}, true).then(function (r) {
      body.innerHTML = '';
      var list = (r && r.devices) || [];
      if (!list.length) {
        body.appendChild(el('p', 'gcf-tip', '还没有登记的设备。在未登记设备上通过手机号验证码登录后，该设备会自动记入可直登列表。'));
        return;
      }
      var cur = deviceId();
      list.forEach(function (d) {
        var row = el('div', 'gcf-face-row');
        var ico = el('div', 'gcf-face-thumb');
        ico.style.cssText = 'display:flex;align-items:center;justify-content:center;font-size:18px;color:var(--gc-accent)';
        ico.textContent = d.platform === 'iOS' ? '📱' : (d.platform === 'macOS' ? '💻' : '🖥');
        row.appendChild(ico);
        var meta = el('div', 'gcf-face-meta');
        meta.appendChild(el('div', 'gcf-face-name',
          (d.platform || '未知设备') + (d.deviceId === cur ? '（当前设备）' : '')));
        meta.appendChild(el('div', 'gcf-face-time',
          '最近登录 ' + (fmtTime(d.lastLoginAt) || '—') + ' · 共 ' + (d.loginCount || 0) + ' 次'));
        row.appendChild(meta);
        if (d.status !== 'revoked') {
          var btn = el('button', 'gcf-face-del', '撤销');
          btn.type = 'button';
          btn.onclick = function () {
            btn.disabled = true;
            api('revoke-device', { deviceId: d.deviceId }, true).then(function (res) {
              if (res && res.ok) { toast('已撤销该设备直登权限', 'ok'); openDeviceList(); }
              else { btn.disabled = false; toast((res && res.hint) || '操作失败', 'err'); }
            });
          };
          row.appendChild(btn);
        } else {
          row.appendChild(el('span', 'gcf-face-time', '已撤销'));
        }
        body.appendChild(row);
      });
    });
  }

  /* =====================================================================
     四、识别成功的验证动画 → 欢迎文案 → 飞机划过 → 结束弹窗
     ===================================================================== */
  function playScanSuccess(stageEl, done) {
    if (!stageEl) { done && done(); return; }
    var layer = stageEl.querySelector('.gcf-scanlayer');
    var line = stageEl.querySelector('.gcf-scanline');
    var stamp = stageEl.querySelector('.gcf-stamp');
    if (layer) layer.classList.add('show');
    if (line) { line.style.animation = 'none'; void line.offsetWidth; line.style.animation = ''; }
    setTimeout(function () {
      if (stamp) stamp.classList.add('show');
      if (done) done();
    }, 1150);
  }

  function flyPlane(cb) {
    var layer = el('div', 'gcf-plane-layer');
    var plane = el('div', 'gcf-plane', '✈');
    layer.appendChild(plane);
    document.body.appendChild(layer);
    requestAnimationFrame(function () { layer.classList.add('show'); });
    setTimeout(function () {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
      cb && cb();
    }, 1900);
  }

  function showWelcomeDialog(meta) {
    closeMask(activeMask);
    var got = makeMask();
    activeMask = got.mask;
    var panel = got.panel;
    panel.style.maxWidth = '400px';
    panel.innerHTML = '';
    var card = el('div', 'gcf-done-card');
    card.innerHTML =
      '<div class="gcf-done-ico">✈</div>' +
      '<div class="gcf-done-title">登录成功</div>' +
      '<p class="gcf-done-text">' + WELCOME_TEXT + '</p>';
    if (meta) {
      var m = el('div', 'gcf-done-meta');
      m.innerHTML =
        '账号：' + (meta.username || meta.uid || '—') + '<br>' +
        '登录方式：扫脸登录 · 已登记设备<br>' +
        '比对相似度：' + (meta.score != null ? (meta.score * 100).toFixed(2) + '%' : '—');
      card.appendChild(m);
    }
    panel.appendChild(card);

    var go = el('button', 'gcf-btn primary', '开始探索');
    go.type = 'button';
    go.onclick = function () {
      closeMask(got.mask);
      refreshEntry();
    };
    panel.appendChild(go);
  }

  /* =====================================================================
     五、扫脸登录主流程
     ===================================================================== */
  function openScanLogin(prefill) {
    stopSpeak();
    closeMask(activeMask);
    var got = makeMask();
    activeMask = got.mask;
    var panel = got.panel;
    var closeBtn = head(panel, '扫脸登录',
      '已登记的设备可以直接扫脸登录；如果这是第一次在这台设备上登录，需要先用手机号验证码验证一次。');
    closeBtn.onclick = function () { closeMask(got.mask); };

    var body = el('div', '', '<div class="gcf-loading"><span class="gcf-spinner"></span>正在检查设备状态…</div>');
    panel.appendChild(body);

    api('status', {}).then(function (st) {
      body.innerHTML = '';
      /* 2026-12-19：任何设备都先给「拍一张照片」的入口。
         已登记设备走 1:1 比对；未登记设备自动走全库 1:N 比对，命中后本设备
         自动登记。验证码登录降级为面板里的次要入口，不再强制先走验证码。 */
      renderScan(body, panel, got, st || {}, prefill);
    });
  }

  /* 未登记设备：手机号验证码验证 */
  function renderVerify(body, panel, got, st, prefill) {
    var tip = el('p', 'gcf-tip');
    tip.innerHTML = st && st.known && !st.hasFace
      ? '这台设备已登记，但该账号还没有绑定人脸。请先用手机号验证码登录，然后在「我的 → 绑定人脸快速登录」中录入人脸。'
      : '这台设备是第一次登录，需要先验证手机号。验证通过后，本次设备会记入「可直登设备」，下次就可以直接扫脸了。';
    body.appendChild(tip);

    var f1 = el('div', 'gcf-field');
    f1.innerHTML = '<label>手机号</label>';
    var phoneInput = el('input', 'gcf-input');
    phoneInput.type = 'tel';
    phoneInput.maxLength = 11;
    phoneInput.placeholder = '11 位手机号';
    if (prefill) phoneInput.value = prefill;
    f1.appendChild(phoneInput);
    body.appendChild(f1);

    var f2 = el('div', 'gcf-field');
    f2.innerHTML = '<label>短信验证码</label>';
    var row = el('div', 'gcf-code-row');
    var codeInput = el('input', 'gcf-input');
    codeInput.type = 'text';
    codeInput.maxLength = 6;
    codeInput.placeholder = '6 位验证码';
    var sendBtn = el('button', 'gcf-btn', '获取验证码');
    sendBtn.type = 'button';
    row.appendChild(codeInput);
    row.appendChild(sendBtn);
    f2.appendChild(row);
    body.appendChild(f2);

    var confirmBtn = el('button', 'gcf-btn primary', '验证并登录');
    confirmBtn.type = 'button';
    body.appendChild(confirmBtn);

    var msg = el('p', 'gcf-tip');
    body.appendChild(msg);

    var countdown = 0, timer = null;
    sendBtn.onclick = function () {
      var phone = phoneInput.value.trim();
      if (!/^1[3-9]\d{9}$/.test(phone)) { msg.className = 'gcf-tip err'; msg.textContent = '请输入正确的手机号'; return; }
      sendBtn.disabled = true;
      sendBtn.textContent = '发送中…';
      fetch(API_SMS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: phone })
      }).then(function (r) { return r.json().catch(function () { return {}; }); })
        .then(function (r) {
          if (r && (r.ok || r.success)) {
            msg.className = 'gcf-tip ok';
            msg.textContent = '验证码已发送，请查看短信';
            countdown = 60;
            timer = setInterval(function () {
              countdown--;
              if (countdown <= 0) {
                clearInterval(timer);
                sendBtn.disabled = false;
                sendBtn.textContent = '重新获取';
              } else {
                sendBtn.textContent = countdown + 's';
              }
            }, 1000);
          } else {
            sendBtn.disabled = false;
            sendBtn.textContent = '重新获取';
            msg.className = 'gcf-tip err';
            msg.textContent = (r && (r.message || r.hint)) || '发送失败，请稍后重试';
          }
        }).catch(function () {
          sendBtn.disabled = false;
          sendBtn.textContent = '重新获取';
          msg.className = 'gcf-tip err';
          msg.textContent = '网络异常，请稍后重试';
        });
    };

    confirmBtn.onclick = function () {
      var phone = phoneInput.value.trim();
      var code = codeInput.value.trim();
      if (!/^1[3-9]\d{9}$/.test(phone)) { msg.className = 'gcf-tip err'; msg.textContent = '请输入正确的手机号'; return; }
      if (!/^\d{4,8}$/.test(code)) { msg.className = 'gcf-tip err'; msg.textContent = '请输入短信验证码'; return; }
      confirmBtn.disabled = true;
      confirmBtn.textContent = '验证中…';
      api('verify-device', { phone: phone, code: code, ua: navigator.userAgent }).then(function (r) {
        confirmBtn.disabled = false;
        confirmBtn.textContent = '验证并登录';
        if (r && r.ok) {
          setToken(r.token);
          if (r.dKey) lset(K_DKEY, r.dKey);
          if (r.hasFace) {
            msg.className = 'gcf-tip ok';
            msg.textContent = '验证通过，正在进入扫脸登录…';
            setTimeout(function () {
              closeMask(got.mask);
              openScanLogin();
            }, 500);
          } else {
            closeMask(got.mask);
            toast('验证通过，已登录。建议现在绑定人脸，下次可直接扫脸', 'ok');
            setTimeout(function () { window.location.reload(); }, 900);
          }
        } else {
          msg.className = 'gcf-tip err';
          msg.textContent = (r && (r.hint || r.error)) || '验证失败';
        }
      });
    };
  }

  /* 已登记设备：直接扫脸 */
  /* ---------------- 扫脸验证：手动「拍一张照片」+ 双图重合比对 ----------------
     交互（2026-12-19 改版）：
       · 摄像头开着，人脸放进框里，点「拍一张照片」；
       · 系统把刚拍的照片与「录入时的人脸照片」左右并排、并做半透明叠加动画，
         同时给出实时重合度百分比；
       · 重合度 ≥ 80% 判通过，播放原验证动画并进入站点；< 80% 提示重拍一张。 */
  function renderScan(body, panel, got, st, prefill) {
    var stage = el('div', 'gcf-stage');
    stage.setAttribute('data-dir', 'center');
    stage.innerHTML =
      '<video class="gcf-video" playsinline muted autoplay></video>' +
      '<div class="gcf-vignette"></div>' +
      '<div class="gcf-whiteout"></div>' +
      '<div class="gcf-ring"></div>' +
      '<div class="gcf-guide"></div>' +
      '<div class="gcf-progress"><i></i></div>' +
      '<div class="gcf-bubble">把脸放进框里，然后点下面的按钮拍一张照片</div>' +
      '<div class="gcf-scanlayer"><div class="gcf-scanline"></div></div>' +
      '<div class="gcf-stamp">\u2713</div>' +
      '<div class="gcf-shutter"></div>';
    body.appendChild(stage);

    /* 比对面板：左＝录入时照片，右＝刚拍照片（带录入照片的叠加层），中间＝重合度 */
    var cmp = el('div', 'gcf-cmp');
    cmp.style.display = 'none';
    cmp.innerHTML =
      '<div class="gcf-cmp-row">' +
        '<figure class="gcf-cmp-cell gcf-cmp-ref"><img alt="录入时的照片"><figcaption>录入时的照片</figcaption></figure>' +
        '<div class="gcf-cmp-mid">' +
          '<span class="gcf-cmp-pct">--%</span>' +
          '<span class="gcf-cmp-pass">通过线 ' + FACE_PASS + '%</span>' +
        '</div>' +
        '<figure class="gcf-cmp-cell gcf-cmp-shot">' +
          '<span class="gcf-cmp-ghost"></span>' +
          '<img alt="刚拍的照片"><figcaption>刚拍的照片</figcaption>' +
        '</figure>' +
      '</div>' +
      '<div class="gcf-cmp-bar"><i></i><b></b></div>' +
      '<div class="gcf-cmp-note"></div>';
    body.appendChild(cmp);

    var refFig = cmp.querySelector('.gcf-cmp-ref');
    var shotFig = cmp.querySelector('.gcf-cmp-shot');
    var refImg = refFig.querySelector('img');
    var shotImg = shotFig.querySelector('img');
    var ghost = cmp.querySelector('.gcf-cmp-ghost');
    var pctEl = cmp.querySelector('.gcf-cmp-pct');
    var passEl = cmp.querySelector('.gcf-cmp-pass');
    var barFill = cmp.querySelector('.gcf-cmp-bar i');
    var barMark = cmp.querySelector('.gcf-cmp-bar b');
    var noteEl = cmp.querySelector('.gcf-cmp-note');
    barMark.style.left = FACE_PASS + '%';
    refFig.style.display = 'none';

    var info = el('p', 'gcf-tip', (st && st.known
      ? '本设备已登记' + (st.phoneMasked ? '（账号 ' + st.phoneMasked + '）' : '') + '，'
      : '') + '点「拍一张照片」，系统会自动和你录入时的人脸照片比对，重合度达到 ' + FACE_PASS + '% 即通过。');
    body.appendChild(info);

    var shootBtn = el('button', 'gcf-btn primary', '拍一张照片');
    shootBtn.type = 'button';
    shootBtn.style.marginTop = '10px';
    body.appendChild(shootBtn);

    var tipRow = el('p', 'gcf-tip');
    body.appendChild(tipRow);

    /* 次要入口：扫不了脸时仍可走手机号验证码，并顺带登记本设备 */
    var altBtn = el('button', 'gcf-btn ghost', '用手机号验证码登录');
    altBtn.type = 'button';
    altBtn.style.marginTop = '8px';
    altBtn.style.fontSize = '13px';
    altBtn.onclick = function () {
      closeCamera();
      body.innerHTML = '';
      renderVerify(body, panel, got, st || {}, prefill);
    };
    body.appendChild(altBtn);

    var video = stage.querySelector('video');
    var bubble = stage.querySelector('.gcf-bubble');
    var bar = stage.querySelector('.gcf-progress i');
    var busy = false;
    var camReady = false;
    var PASS = FACE_PASS;
    loadFaceConfig().then(function (p) {
      PASS = p;
      passEl.textContent = '通过线 ' + p + '%';
      barMark.style.left = p + '%';
    });

    /* 拉取「录入时的人脸照片」（设备凭据校验后返回，未登记则返回空） */
    var refCache = null;
    /* 拉取「录入时的人脸照片」+ 模板维度（设备凭据校验后返回，未登记则返回空） */
    function loadRef() {
      if (refCache) return Promise.resolve(refCache);
      if (!deviceKey()) { refCache = { thumb: '', dims: [], dim: 0 }; return Promise.resolve(refCache); }
      return api('template-photo', { dKey: deviceKey() }).then(function (r) {
        refCache = {
          thumb: (r && r.ok && r.thumb) ? r.thumb : '',
          dims: (r && r.ok && r.dims) ? r.dims : [],
          dim: (r && r.ok && r.dim) ? r.dim : 0
        };
        return refCache;
      }).catch(function () {
        refCache = { thumb: '', dims: [], dim: 0 };
        return refCache;
      });
    }

    function showPair(shot) {
      cmp.style.display = 'block';
      cmp.className = 'gcf-cmp';
      pctEl.textContent = '--%';
      barFill.style.width = '0%';
      if (shot) shotImg.src = shot;
      noteEl.textContent = '正在调取你录入时的人脸照片…';
      loadRef().then(function (rf) {
        var ref = rf.thumb;
        if (ref) {
          refImg.src = ref;
          refFig.style.display = '';
          ghost.style.backgroundImage = 'url("' + ref + '")';
          ghost.style.display = '';
          noteEl.textContent = '左边是录入时的照片，右边是刚拍的照片（叠加的是录入照片），正在比对重合度…';
        } else {
          refFig.style.display = 'none';
          ghost.style.display = 'none';
          noteEl.textContent = '这台设备还没有录入照片，正在用全库已绑定人脸比对，只认 90% 以上的强一致…';
        }
      });
    }

    function showScore(pct, ok) {
      pct = Math.max(0, Math.min(100, Number(pct) || 0));
      var t0 = Date.now();
      function tick() {
        var k = Math.min(1, (Date.now() - t0) / 700);
        var cur = Math.round(pct * k);
        pctEl.textContent = cur + '%';
        barFill.style.width = cur + '%';
        if (k < 1) { requestAnimationFrame(tick); return; }
        pctEl.textContent = pct + '%';
        barFill.style.width = pct + '%';
        cmp.className = 'gcf-cmp ' + (ok ? 'is-pass' : 'is-fail');
        noteEl.textContent = ok
          ? '重合度 ' + pct + '%，已达到通过线 ' + PASS + '%'
          : '重合度 ' + pct + '%，还没到通过线 ' + PASS + '%，请正对镜头、光线亮一点再拍一张';
      }
      tick();
    }

    function ensureCam() {
      if (camReady) return Promise.resolve();
      return openCamera(video).then(function () {
        return waitVideoReady(video);
      }).then(function () { camReady = true; });
    }


    /* 多帧优选：先按引擎质量分挑前 6 帧，凑不够就用全部帧 */
    function pickDescs(frames) {
      var E = window.GCFaceEngine;
      var picked = (E && typeof E.pickTopFrames === 'function') ? E.pickTopFrames(frames, 6) : frames;
      var out = [];
      var i;
      for (i = 0; i < picked.length; i++) {
        if (picked[i] && picked[i].descriptor) out.push(picked[i].descriptor);
      }
      if (!out.length) {
        for (i = 0; i < frames.length; i++) {
          if (frames[i] && frames[i].descriptor) out.push(frames[i].descriptor);
        }
      }
      return out;
    }

    /* 按模板维度采集一帧帧特征：dim=128 用 face-api，dim=1024 用 Human，0 用默认通道 */
    function collect(dim) {
      var E = window.GCFaceEngine;
      /* 预热：先把目标维度的模型跑一帧（128 走 face-api，1024 走 Human），
         避免模型下载/初始化吃掉采集窗口，导致以为「没拍到脸」 */
      var warm = (E && typeof E.detectDim === 'function' && (dim === 128 || dim === 1024))
        ? E.detectDim(video, dim).catch(function () { return null; })
        : Promise.resolve(null);
      return warm.then(function (first) {
      return new Promise(function (resolve) {
        var frames = [];
        if (first && first.descriptor) frames.push(first);
        var t0 = Date.now();
        function step() {
          var el2 = Date.now() - t0;
          if (el2 >= 4200 || (el2 >= 1200 && frames.length >= 6)) { resolve(frames); return; }
          var task = (E && typeof E.detectDim === 'function') ? E.detectDim(video, dim) : E.detect(video);
          task.then(function (r) {
            if (r && r.descriptor) frames.push(r);
            bar.style.width = Math.min(90, 30 + (Date.now() - t0) / 16) + '%';
            bubble.textContent = r ? '已锁定人脸，正在采集…' : '把脸放进框里，保持不动';
            setTimeout(step, 110);
          }).catch(function () { setTimeout(step, 220); });
        }
        step();
      });
      });
    }

    /* 换一个特征维度重试（模板 128 ↔ 1024 互为兜底） */
    function altDim(dim) {
      var E = window.GCFaceEngine;
      if (dim === 128) return 1024;
      if (dim === 1024) return 128;
      var now = (E && typeof E.engine === 'function') ? E.engine() : 'none';
      return now === 'faceapi' ? 1024 : 128;
    }

    /* 用一批特征去比对：先当已登记设备走 1:1，凭据不通再走全库 1:N */
    function compare(descs) {
      var avg = avgDescriptor(descs) || descs[0];
      var payload = {
        descriptor: avg,
        descriptors: descs.slice(0, 5),
        dKey: deviceKey(),
        ua: navigator.userAgent
      };
      return api('login', payload).then(function (r) {
        if (r && !r.ok && (r.error === 'device_unknown' || r.error === 'device_mismatch' || r.error === 'face_empty')) {
          return api('login-faceid', {
            descriptor: avg,
            descriptors: descs.slice(0, 5),
            ua: navigator.userAgent
          }).then(function (r2) {
            if (r2 && r2.ok && r2.dKey) lset(K_DKEY, r2.dKey);
            return r2;
          });
        }
        return r;
      });
    }

    function shoot() {
      if (busy) return;
      busy = true;
      shootBtn.disabled = true;
      shootBtn.textContent = '正在比对…';
      tipRow.className = 'gcf-tip';
      tipRow.textContent = '';
      var E = window.GCFaceEngine;

      ensureCam().then(function () {
        bubble.textContent = '正在加载识别引擎…';
        if (!E) throw new Error('人脸识别引擎未加载，请刷新页面重试');
        return E.load();
      }).then(function () {
        var didShot = false;
        function takeShot() {
          if (didShot) return;
          didShot = true;
          var s = '';
          try { s = shotDataUrl(video, 480, 0.82, 240000) || ''; } catch (e) { s = ''; }
          stage.classList.add('gcf-flash');
          var gd = stage.querySelector('.gcf-guide');
          if (gd) gd.style.opacity = '0';
          setTimeout(function () { stage.classList.remove('gcf-flash'); }, 480);
          bar.style.width = '100%';
          bubble.textContent = '正在比对两张照片…';
          showPair(s);
        }

        /* 采一帧特征 → 比对；一帧都没采到或模板维度不符时，换另一种引擎重来（最多两跳） */
        function runShoot(dim, depth) {
          bubble.textContent = depth === 0 ? '保持不动，正在拍这一张…' : '正在用兼容引擎再拍一次…';
          bar.style.width = depth === 0 ? '30%' : '24%';
          return collect(dim).then(function (frames) {
            var descs = pickDescs(frames);
            if (!descs.length) {
              if (depth >= 1) throw new Error('没有拍到清晰的人脸，请正对镜头、光线亮一点再拍一张');
              return runShoot(altDim(dim), depth + 1);
            }
            takeShot();
            return compare(descs).then(function (r) {
              if (r && !r.ok && r.error === 'face_dim_mismatch' && depth < 1) {
                /* 后台告知了库里模板真实维度时按它重拍，省掉盲试 */
                var want = (r.dims && r.dims.length) ? r.dims[0] : altDim(dim);
                return runShoot(want, depth + 1);
              }
              return r;
            });
          });
        }

        /* 已登记设备取模板维度；未登记设备问后台库里模板是几维，首拍就用对引擎 */
        return loadRef().then(function (rf) {
          if (rf && rf.dim) return rf.dim;
          return api('engine-hint', {}).then(function (h) {
            return (h && h.ok && h.dims && h.dims.length) ? h.dims[0] : 0;
          }).catch(function () { return 0; });
        }).then(function (dim0) { return runShoot(dim0, 0); });
      }).then(function (r) {
        var pct = (r && typeof r.percent === 'number')
          ? r.percent
          : (r && typeof r.score === 'number' ? Math.round(r.score * 100) : 0);
        if (r && r.passPercent) PASS = r.passPercent;
        passEl.textContent = '通过线 ' + PASS + '%';
        barMark.style.left = PASS + '%';
        showScore(pct, !!(r && r.ok));
        busy = false;

        if (r && r.ok) {
          setToken(r.token);
          bubble.textContent = '重合度 ' + pct + '%，验证通过';
          shootBtn.textContent = '验证通过';
          playBlurTransition(stage, function () {
            playScanSuccess(stage, function () {
              setTimeout(function () {
                closeCamera();
                flyPlane(function () { showWelcomeDialog(r.profile || {}); });
              }, 620);
            });
          });
          return;
        }

        shootBtn.disabled = false;
        shootBtn.textContent = '重拍一张';
        tipRow.className = 'gcf-tip err';
        tipRow.textContent = (r && r.hint) || ('重合度 ' + pct + '%，低于 ' + PASS + '%，请正对镜头重拍一张');
        if (r && r.error === 'no_face') {
          bubble.textContent = '还没有绑定人脸，先登录一次绑一下';
          if (altBtn) { altBtn.textContent = '去用手机号验证码登录并绑定人脸'; altBtn.classList.add('is-em'); }
        } else {
          bubble.textContent = '这张没通过，请重拍一张';
        }
      }).catch(function (err) {
        busy = false;
        shootBtn.disabled = false;
        shootBtn.textContent = '重拍一张';
        tipRow.className = 'gcf-tip err';
        tipRow.textContent = (err && err.message) || '拍照比对失败，请重试';
        bubble.textContent = '请调整后重试';
      });
    }

    shootBtn.onclick = shoot;

    /* 若用户已登录则无需扫脸 */
    if (token()) {
      info.textContent = '您当前已登录。如需测试扫脸登录，请先在「我的」中退出登录。';
      shootBtn.disabled = true;
      shootBtn.textContent = '已登录状态';
    }
  }

  /* 识别失败：直接登出 */
  function doLogout(reason) {
    closeCamera();
    setToken('');
    try { ldel('gc_acct_profile'); } catch (e) {}

    closeMask(activeMask);
    var got = makeMask();
    activeMask = got.mask;
    var panel = got.panel;
    panel.innerHTML = '';
    var card = el('div', 'gcf-done-card');
    card.innerHTML =
      '<div class="gcf-done-ico" style="background:var(--gc-danger-bg);color:var(--gc-danger-fg)">!</div>' +
      '<div class="gcf-done-title">验证未通过</div>' +
      '<p class="gcf-done-text">' + (reason || '人脸比对未通过，已为您退出登录。') + '</p>';
    panel.appendChild(card);
    var again = el('button', 'gcf-btn primary', '重新登录');
    again.type = 'button';
    again.onclick = function () { window.location.reload(); };
    panel.appendChild(again);
    var back = el('button', 'gcf-btn ghost', '留在此页（未登录状态）');
    back.type = 'button';
    back.style.marginTop = '8px';
    back.style.fontSize = '13px';
    back.onclick = function () { closeMask(got.mask); };
    panel.appendChild(back);
  }

  /* =====================================================================
     六、页面挂载：「我的」入口 + 登录页扫脸选项
     ===================================================================== */
  function loggedIn() { return !!token(); }

  function refreshEntry() {
    var entry = document.getElementById('gcfMyEntry');
    if (!entry) return;
    if (!loggedIn()) { entry.style.display = 'none'; return; }
    entry.style.display = '';
    api('list', {}, true).then(function (r) {
      var n = (r && r.ok && r.count) || 0;
      var d = entry.querySelector('.gcf-entry-d');
      var go = entry.querySelector('.gcf-entry-go');
      if (d) {
        d.textContent = n > 0
          ? '已绑定 ' + n + '/' + MAX_FACES + ' 张人脸 · 在已登记设备上可直接扫脸登录'
          : '还未绑定人脸 · 绑定后可在本设备直接扫脸登录';
      }
      if (go) go.textContent = n > 0 ? '管理' : '去绑定';
    });
  }

  function mountMyEntry() {
    var sec = document.getElementById('gcMySec');
    if (!sec) return;
    if (document.getElementById('gcfMyEntry')) return;

    var entry = el('div', 'gcf-entry');
    entry.id = 'gcfMyEntry';
    entry.style.display = loggedIn() ? '' : 'none';
    entry.innerHTML =
      '<div class="gcf-entry-ico"><span class="gcf-face-svg-wrap"><svg class="gcf-face-svg" viewBox="0 0 32 32" width="19" height="19" aria-hidden="true"><defs><radialGradient id="gcfFaceBg" cx="34%" cy="26%" r="78%"><stop offset="0%" stop-color="currentColor" stop-opacity=".30"/><stop offset="60%" stop-color="currentColor" stop-opacity=".12"/><stop offset="100%" stop-color="currentColor" stop-opacity=".04"/></radialGradient></defs><circle cx="16" cy="16" r="13.1" fill="url(#gcfFaceBg)" stroke="currentColor" stroke-opacity=".55" stroke-width="1.15"/><circle cx="11.5" cy="13.7" r="1.4" fill="currentColor"/><circle cx="20.5" cy="13.7" r="1.4" fill="currentColor"/><path d="M11.2 19.5c1.25 1.95 3 2.95 4.8 2.95s3.55-1 4.8-2.95" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"/><path d="M7.7 11.6c.55-3.05 2.85-5.1 6.15-5.5" fill="none" stroke="#ffffff" stroke-opacity=".6" stroke-width="1.35" stroke-linecap="round"/><path d="M10.8 26.6c1.55-1.4 3.3-2.1 5.2-2.1s3.65.7 5.2 2.1" fill="none" stroke="currentColor" stroke-opacity=".32" stroke-width="1.1" stroke-linecap="round"/></svg></span></div>' +
      '<div class="gcf-entry-main">' +
      '  <div class="gcf-entry-t">绑定人脸快速登录</div>' +
      '  <div class="gcf-entry-d">还未绑定人脸 · 绑定后可在本设备直接扫脸登录</div>' +
      '</div>' +
      '<div class="gcf-entry-go">去绑定</div>';

    entry.onclick = function () {
      if (!loggedIn()) { toast('请先登录', 'err'); return; }
      api('list', {}, true).then(function (r) {
        var n = (r && r.ok && r.count) || 0;
        if (n > 0) openFaceManager(); else openSnapBind();
      });
    };

    sec.appendChild(entry);
    refreshEntry();
  }

  function mountLoginButton() {
    var auth = document.getElementById('gcAcctAuth');
    if (!auth) return;
    if (document.getElementById('gcfScanBtn')) return;

    var btn = el('button', 'gcf-scan-btn');
    btn.id = 'gcfScanBtn';
    btn.type = 'button';
    btn.innerHTML = '<span class="gcf-face-glyph"><span class="gcf-face-svg-wrap"><svg class="gcf-face-svg" viewBox="0 0 32 32" width="19" height="19" aria-hidden="true"><defs><radialGradient id="gcfFaceBg" cx="34%" cy="26%" r="78%"><stop offset="0%" stop-color="currentColor" stop-opacity=".30"/><stop offset="60%" stop-color="currentColor" stop-opacity=".12"/><stop offset="100%" stop-color="currentColor" stop-opacity=".04"/></radialGradient></defs><circle cx="16" cy="16" r="13.1" fill="url(#gcfFaceBg)" stroke="currentColor" stroke-opacity=".55" stroke-width="1.15"/><circle cx="11.5" cy="13.7" r="1.4" fill="currentColor"/><circle cx="20.5" cy="13.7" r="1.4" fill="currentColor"/><path d="M11.2 19.5c1.25 1.95 3 2.95 4.8 2.95s3.55-1 4.8-2.95" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"/><path d="M7.7 11.6c.55-3.05 2.85-5.1 6.15-5.5" fill="none" stroke="#ffffff" stroke-opacity=".6" stroke-width="1.35" stroke-linecap="round"/><path d="M10.8 26.6c1.55-1.4 3.3-2.1 5.2-2.1s3.65.7 5.2 2.1" fill="none" stroke="currentColor" stroke-opacity=".32" stroke-width="1.1" stroke-linecap="round"/></svg></span></span> 扫脸登录（已登记设备免验证码）';
    btn.onclick = function () {
      // 关闭账户弹窗，进入扫脸流程
      var mask = document.getElementById('gcAcctMask');
      if (mask) mask.setAttribute('aria-hidden', 'true');
      var closeBtn = document.getElementById('gcAcctClose');
      if (closeBtn) { try { closeBtn.click(); } catch (e) {} }
      openScanLogin();
    };
    auth.appendChild(btn);
  }

  var mountTimer = null;
  function mountAll() {
    clearTimeout(mountTimer);
    mountTimer = setTimeout(function () {
      mountMyEntry();
      mountLoginButton();
    }, 120);
  }

  function boot() {
    mountAll();
    try {
      var mo = new MutationObserver(function () { mountAll(); });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    // 登录状态变化时刷新入口文案
    setInterval(refreshEntry, 6000);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) closeCamera();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* 对外暴露（便于调试与后台联动） */
  window.GCFaceLogin = {
    openBind: openSnapBind,
    openBindLegacy: openBindWizard,
    openManager: openFaceManager,
    openScan: openScanLogin,
    openDevices: openDeviceList,
    deviceId: deviceId,
    hasToken: loggedIn
  };
})();