/* =====================================================================
   民航客机收藏馆 · 人脸识别引擎 v2（Human 优先，face-api 静默回落）
   ---------------------------------------------------------------------
   引擎链路（全部本地 vendor，不依赖任何公网 CDN）：
     主引擎 @vladmandic/human 3.3.6（MIT）
       /assets/vendor/human/human.js
       /assets/vendor/human/models/{blazeface,facemesh,faceres}.json|.bin
       检测 blazeface → 关键点 facemesh → 特征 faceres（1024 维 embedding）
     回落引擎 face-api.js（原有链路，128 维）
       /assets/vendor/face-api/face-api.min.js
       /assets/vendor/face-api/models/{tiny_face_detector,face_landmark_68,face_recognition}

   对外接口（window.GCFaceEngine，保持与旧版兼容）：
     load()                 预加载引擎与模型，返回 Promise
     detect(video)          Promise<{descriptor:[N], pose, score, quality, engine} | null>
     descriptor(video)      Promise<[N] | null>（已 L2 归一化，供余弦比对）
     poseOf(landmarks, box) 68 点 → 头姿分量（face-api 链路）
     matchDir(dir, pose)    头姿方向命中判定
     average(list)          多帧平均模板（剔除离群）
     cosine(a, b)           余弦相似度
     pickTopFrames(list, n) 多帧取质量最优 n 帧（供采集侧写多模板）
     TH / QGATE             阈值常量，可运行时覆盖用于现场微调
     engine()               当前生效引擎名：human | faceapi | none

   回落原则：Human 任意环节（脚本、模型、检测、特征生成、维度异常）失败，
   一律静默切换到 face-api 链路，不向调用方抛错，保证扫脸流程始终可用。
   维度自适应：descriptor 维度随引擎变化（human=1024，face-api=128），
   后端按长度分支处理，前端无需关心。
   ===================================================================== */
(function (global) {
  'use strict';

  var FACEAPI_SCRIPT = '/assets/vendor/face-api/face-api.min.js';
  var FACEAPI_MODELS = '/assets/vendor/face-api/models';
  var HUMAN_SCRIPT = '/assets/vendor/human/human.js';
  var HUMAN_MODELS = '/assets/vendor/human/models/';

  /* 头姿判定阈值（face-api 链路，可运行时调试：GCFaceEngine.TH.yawTurn = 0.2 ...） */
  var TH = {
    yawCenter: 0.13,
    yawTurn: 0.17,
    ratioCenter: 0.55,
    ratioUp: 0.42,
    ratioDown: 0.72,
    ratioTol: 0.06,
    minScore: 0.42,
    /* Human 链路：角度制阈值（度）+ 左右方向系数（若现场左右相反，置 -1） */
    degYawCenter: 13,
    degYawTurn: 17,
    degPitchCenter: 11,
    degPitchTurn: 13,
    yawSign: 1
  };

  /* 采集质量闸门：任一不达标即判定为废帧，由采集侧丢弃重采 */
  var QGATE = {
    enabled: true,
    minBoxW: 120,        // 人脸框宽度下限（原始画面像素，约 120px 即可稳定提特征）
    brightMin: 46,       // 平均亮度下限（0-255）
    brightMax: 212,      // 平均亮度上限
    sharpMin: 16,        // 拉普拉斯方差下限（清晰度）
    yawMax: 38,          // 偏航角上限（度），过大视为侧脸
    pitchMax: 32         // 俯仰角上限（度）
  };

  var mode = 'none';      // none | human | faceapi
  var human = null;
  var ready = false;
  var loadPromise = null;
  var humanBroken = false;
  var faceapiLoading = null;
  /* 分通道就绪状态：任一通道就绪即视为"可用"，全部通道失败才算"不可用" */
  var humanReady = false;
  var faceapiReady = false;
  var lastError = '';       // 最近一次失败原因（中文，前台可直接展示）
  var lastErrorCode = '';   // 机器可读的错误码
  var loadAttempts = 0;

  /* ---------------- 通用工具 ---------------- */

  function injectScript(url, flag) {
    var exist = document.querySelector('script[data-gc-face="' + flag + '"]');
    if (exist) {
      if (exist.getAttribute('data-loaded') === '1') return Promise.resolve();
      return new Promise(function (resolve, reject) {
        exist.addEventListener('load', function () { resolve(); });
        exist.addEventListener('error', function () { reject(new Error(flag + ' 脚本加载失败')); });
      });
    }
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = url;
      s.async = true;
      s.setAttribute('data-gc-face', flag);
      s.onload = function () { s.setAttribute('data-loaded', '1'); resolve(); };
      s.onerror = function () { reject(new Error(flag + ' 脚本加载失败')); };
      document.head.appendChild(s);
    });
  }

  function normalizeVec(arr) {
    var i, sq = 0, n = arr.length;
    for (i = 0; i < n; i++) sq += arr[i] * arr[i];
    var norm = Math.sqrt(sq);
    if (!norm || !isFinite(norm)) return null;
    var out = new Array(n);
    for (i = 0; i < n; i++) out[i] = arr[i] / norm;
    return out;
  }

  function cosine(a, b) {
    if (!a || !b || a.length !== b.length) return -1;
    var dot = 0;
    for (var i = 0; i < a.length; i++) dot += a[i] * b[i];
    return dot;
  }

  /* 多帧平均 + 剔除离群（与后端 meanDescriptor 一致） */
  function average(list) {
    if (!list || !list.length) return null;
    var n = list[0].length, i, k;
    var centroid = new Array(n);
    for (i = 0; i < n; i++) centroid[i] = 0;
    for (k = 0; k < list.length; k++) {
      for (i = 0; i < n; i++) centroid[i] += list[k][i] / list.length;
    }
    var keep = [];
    for (k = 0; k < list.length; k++) {
      if (cosine(list[k], centroid) >= 0.6) keep.push(list[k]);
    }
    if (!keep.length) keep = list;
    var avg = new Array(n);
    for (i = 0; i < n; i++) avg[i] = 0;
    for (k = 0; k < keep.length; k++) {
      for (i = 0; i < n; i++) avg[i] += keep[k][i] / keep.length;
    }
    return normalizeVec(avg);
  }

  /* 多帧取质量最优 n 帧：按质量分降序，且彼此不近似重复 */
  function pickTopFrames(list, n) {
    var want = n || 3;
    if (!list || !list.length) return [];
    var arr = list.slice().sort(function (a, b) {
      return (b && b.qScore ? b.qScore : 0) - (a && a.qScore ? a.qScore : 0);
    });
    var out = [];
    for (var i = 0; i < arr.length && out.length < want; i++) {
      var dup = false;
      for (var j = 0; j < out.length; j++) {
        if (cosine(arr[i].descriptor, out[j].descriptor) >= 0.995) { dup = true; break; }
      }
      if (!dup) out.push(arr[i]);
    }
    return out;
  }

  /* ---------------- 画布与质量指标 ---------------- */

  function makeCanvas(w, h) {
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }

  function drawRegion(src, sx, sy, sw, sh, outW) {
    var scale = outW / sw;
    var c = makeCanvas(sw * scale, sh * scale);
    var ctx = c.getContext('2d');
    ctx.drawImage(src, sx, sy, sw, sh, 0, 0, c.width, c.height);
    return c;
  }

  function drawVideoShrunk(video, outW) {
    var vw = video.videoWidth || 640;
    var vh = video.videoHeight || 480;
    var scale = Math.min(1, outW / vw);
    var c = makeCanvas(vw * scale, vh * scale);
    c.getContext('2d').drawImage(video, 0, 0, c.width, c.height);
    return c;
  }

  /* 人脸区域质量：灰度均值（亮度）+ 拉普拉斯方差（清晰度） */
  function qualityOf(canvas) {
    var out = { bright: 0, sharp: 0 };
    try {
      var w = canvas.width, h = canvas.height;
      if (w < 8 || h < 8) return out;
      var ctx = canvas.getContext('2d');
      var data = ctx.getImageData(0, 0, w, h).data;
      var gray = new Float32Array(w * h);
      var sum = 0, i, p;
      for (i = 0, p = 0; i < gray.length; i++, p += 4) {
        var g = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
        gray[i] = g;
        sum += g;
      }
      out.bright = sum / gray.length;
      var lapSum = 0, lapSq = 0, cnt = 0;
      for (var y = 1; y < h - 1; y++) {
        for (var x = 1; x < w - 1; x++) {
          var idx = y * w + x;
          var lap = gray[idx - 1] + gray[idx + 1] + gray[idx - w] + gray[idx + w] - 4 * gray[idx];
          lapSum += lap;
          lapSq += lap * lap;
          cnt++;
        }
      }
      if (cnt) {
        var mean = lapSum / cnt;
        out.sharp = Math.max(0, lapSq / cnt - mean * mean);
      }
    } catch (e) { /* 跨域/取像素失败时不阻断 */ }
    return out;
  }

  function gateCheck(q, boxW, yawDeg, pitchDeg) {
    var reasons = [];
    if (boxW < QGATE.minBoxW) reasons.push('人脸过小，请靠近镜头');
    if (q.bright < QGATE.brightMin) reasons.push('画面偏暗，请面向光源');
    if (q.bright > QGATE.brightMax) reasons.push('画面过曝，请避开强光');
    if (q.sharp < QGATE.sharpMin) reasons.push('画面模糊，请保持稳定');
    if (Math.abs(yawDeg) > QGATE.yawMax) reasons.push('头部偏转过大，请正对镜头');
    if (Math.abs(pitchDeg) > QGATE.pitchMax) reasons.push('俯仰角度过大，请平视镜头');
    return { pass: reasons.length === 0, reasons: reasons };
  }

  /* 质量综合分：范围大致 0-100，供多帧排序 */
  function scoreQuality(q, boxW) {
    var s = 0;
    s += Math.min(1, boxW / 260) * 35;
    s += Math.min(1, q.sharp / 90) * 35;
    var bMid = 130, bTol = 78;
    s += Math.max(0, 1 - Math.abs(q.bright - bMid) / bTol) * 30;
    return Math.round(s * 100) / 100;
  }

  /* ---------------- Human 链路 ---------------- */

  function humanConfig() {
    return {
      backend: 'webgl',
      modelBasePath: HUMAN_MODELS,
      cacheModels: true,
      filter: { enabled: true, flip: false, autoBrightness: false, return: false },
      face: {
        enabled: true,
        detector: {
          modelPath: 'blazeface.json',
          maxDetected: 1,
          minConfidence: 0.32,
          iouThreshold: 0.3,
          rotation: false,
          skipFrames: 0,
          skipTime: 0
        },
        mesh: { enabled: true, modelPath: 'facemesh.json', keepInvalid: false },
        iris: { enabled: false },
        emotion: { enabled: false },
        description: { enabled: true, modelPath: 'faceres.json', skipFrames: 0, skipTime: 0, minConfidence: 0.1 },
        antispoof: { enabled: false },
        liveness: { enabled: false },
        attention: { enabled: false }
      },
      body: { enabled: false },
      hand: { enabled: false },
      object: { enabled: false },
      gesture: { enabled: false },
      segmentation: { enabled: false }
    };
  }

  function loadHuman() {
    return injectScript(HUMAN_SCRIPT, 'human').then(function () {
      if (typeof global.Human !== 'function') throw new Error('Human 未就绪');
      human = new global.Human(humanConfig());
      return human.load();
    }).then(function () {
      if (human && typeof human.warmup === 'function') {
        return human.warmup().catch(function () { return null; });
      }
      return null;
    }).then(function () {
      mode = 'human';
      humanReady = true;
      lastError = '';
      lastErrorCode = '';
      return true;
    }).catch(function (err) {
      humanReady = false;
      lastError = 'Human 引擎加载失败：' + ((err && err.message) || '未知原因');
      lastErrorCode = 'human_load_failed';
      throw err;
    });
  }

  function humanPose(face) {
    var yaw = 0, pitch = 0, roll = 0;
    try {
      var ang = face && face.rotation && face.rotation.angle;
      if (ang) {
        yaw = Number(ang.yaw) || 0;
        pitch = Number(ang.pitch) || 0;
        roll = Number(ang.roll) || 0;
      }
    } catch (e) {}
    var yr = yaw * Math.PI / 180;
    var pr = pitch * Math.PI / 180;
    return {
      yaw: Math.sin(yr) * (TH.yawSign || 1),
      ratio: 0.55 - Math.sin(pr) * 0.5,
      angle: { yaw: yaw, pitch: pitch, roll: roll },
      box: face && face.box ? face.box : null
    };
  }

  /* 单帧 Human 检测：先小图快速定位，再对候选人脸区域精检取特征 */
  function humanDetect(video) {
    return Promise.resolve().then(function () {
      if (!human || mode !== 'human') return null;
      /* 第一段：小图快检（256px 长边） */
      var small = drawVideoShrunk(video, 256);
      return human.detect(small).then(function () {
        var f0 = human.result && human.result.face && human.result.face[0];
        if (!f0 || !f0.box || !f0.boxRaw) return null;
        var vw = video.videoWidth || 640;
        var vh = video.videoHeight || 480;
        /* 坐标换算：优先用 Human 的归一化 box（0~1），否则按小图到原图的缩放比换算 boxRaw */
        var bx, by, bw, bh, nb = f0.box;
        if (nb && nb.length >= 4 && nb[2] > 0 && nb[2] <= 1.001 && nb[3] > 0 && nb[3] <= 1.001) {
          bx = nb[0] * vw; by = nb[1] * vh; bw = nb[2] * vw; bh = nb[3] * vh;
        } else {
          var kx = (small && small.width) ? vw / small.width : vw;
          var ky = (small && small.height) ? vh / small.height : vh;
          bx = f0.boxRaw[0] * kx; by = f0.boxRaw[1] * ky;
          bw = f0.boxRaw[2] * kx; bh = f0.boxRaw[3] * ky;
        }
        if (!(bw > 0) || !(bh > 0)) return null;
        /* 第二段：按人脸框外扩 1.6 倍裁剪，重采样到 ~320px 精检 */
        var pad = 0.3;
        var cx = bx - bw * pad, cy = by - bh * pad;
        var cw = bw * (1 + pad * 2), ch = bh * (1 + pad * 2);
        cx = Math.max(0, cx); cy = Math.max(0, cy);
        cw = Math.min(vw - cx, cw); ch = Math.min(vh - cy, ch);
        if (cw < 24 || ch < 24) return null;
        var cropW = Math.max(96, Math.min(320, cw));
        var crop = drawRegion(video, cx, cy, cw, ch, cropW);
        var q = qualityOf(crop);
        var boxW = bw;      // 质量闸门按人脸在原视频中的真实宽度判定（≥140px）
        return human.detect(crop).then(function () {
          var f = human.result && human.result.face && human.result.face[0];
          if (!f) return null;
          /* 精检后仍未拿到 embedding：回落到第一段结果 */
          var src = (f.embedding && f.embedding.length) ? f : f0;
          if (!src || !src.embedding || !src.embedding.length) return null;
          var vec = normalizeVec(Array.prototype.slice.call(src.embedding));
          if (!vec) return null;
          var pose = humanPose(src === f ? f : f0);
          var gate = gateCheck(q, boxW, pose.angle.yaw, pose.angle.pitch);
          if (QGATE.enabled && !gate.pass) return null;
          return {
            descriptor: vec,
            pose: pose,
            score: (src.score === undefined ? (f0.score || 0) : src.score),
            boxW: Math.round(boxW),
            quality: { bright: Math.round(q.bright), sharp: Math.round(q.sharp), pass: gate.pass, reasons: gate.reasons },
            qScore: scoreQuality(q, boxW),
            engine: 'human'
          };
        });
      });
    }).catch(function (err) {
      /* Human 运行期任意环节失败：标记本通道失败并静默回落 face-api（不直接判为"不可用"） */
      humanBroken = true;
      humanReady = false;
      lastError = 'Human 引擎运行异常，已切换到备用引擎：' + ((err && err.message) || '未知原因');
      lastErrorCode = 'human_runtime_failed';
      return switchToFaceapi().then(function () { return faceapiDetect(video); });
    });
  }

  /* ---------------- face-api 链路（原有实现，保持兼容） ---------------- */

  function loadFaceapiModels() {
    if (!global.faceapi) return Promise.reject(new Error('face-api 未就绪'));
    var fa = global.faceapi;
    return Promise.all([
      fa.nets.tinyFaceDetector.loadFromUri(FACEAPI_MODELS),
      fa.nets.faceLandmark68Net.loadFromUri(FACEAPI_MODELS),
      fa.nets.faceRecognitionNet.loadFromUri(FACEAPI_MODELS)
    ]);
  }

  function loadFaceapi() {
    if (faceapiReady && global.faceapi) return Promise.resolve(true);
    if (global.faceapi) {
      return loadFaceapiModels().then(function () {
        mode = 'faceapi'; faceapiReady = true; lastError = ''; lastErrorCode = ''; return true;
      }).catch(function (err) {
        faceapiReady = false;
        lastError = 'face-api 引擎加载失败：' + ((err && err.message) || '未知原因');
        lastErrorCode = 'faceapi_load_failed';
        throw err;
      });
    }
    if (faceapiLoading) return faceapiLoading;
    faceapiLoading = injectScript(FACEAPI_SCRIPT, 'faceapi')
      .then(loadFaceapiModels)
      .then(function () { mode = 'faceapi'; faceapiReady = true; lastError = ''; lastErrorCode = ''; return true; })
      .catch(function (err) {
        faceapiLoading = null;
        faceapiReady = false;
        lastError = 'face-api 引擎加载失败：' + ((err && err.message) || '未知原因');
        lastErrorCode = 'faceapi_load_failed';
        throw err;
      });
    return faceapiLoading;
  }

  function switchToFaceapi() {
    if (mode === 'faceapi' && global.faceapi) return Promise.resolve(true);
    return loadFaceapi().catch(function () { return false; });
  }

  function detectOptions() {
    var fa = global.faceapi;
    return new fa.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: TH.minScore });
  }

  /* 68 点关键点 → 头姿分量 */
  function poseOf(landmarks, box) {
    var out = { yaw: 0, ratio: TH.ratioCenter, box: box || null };
    try {
      var pts = landmarks.positions || landmarks._positions || [];
      if (pts.length < 68) return out;
      var nose = pts[30] || pts[33];
      var le = pts[36], re = pts[45];
      var eyeMidX = (le.x + re.x) / 2;
      var eyeMidY = (le.y + re.y) / 2;
      var eyeSpan = Math.abs(re.x - le.x) || 1;
      out.yaw = (nose.x - eyeMidX) / eyeSpan;

      var mStart = 48, mEnd = 67, mSum = 0;
      for (var i = mStart; i <= mEnd; i++) mSum += pts[i].y;
      var mouthY = mSum / (mEnd - mStart + 1);
      var chinY = pts[8].y;
      var upper = mouthY - eyeMidY;
      if (upper < 1) upper = 1;
      out.ratio = (chinY - mouthY) / upper;
      out.eyeMidY = eyeMidY;
      out.mouthY = mouthY;
      out.chinY = chinY;
    } catch (e) {}
    return out;
  }

  /* 只装载 face-api 模型，不修改 mode 主标记（供 128 维兼容提取使用） */
  function ensureFaceapiNets() {
    if (faceapiReady && global.faceapi) return Promise.resolve(true);
    if (global.faceapi) {
      return loadFaceapiModels().then(function () { faceapiReady = true; return true; });
    }
    if (!faceapiLoading) {
      faceapiLoading = injectScript(FACEAPI_SCRIPT, 'faceapi')
        .then(loadFaceapiModels)
        .then(function () { faceapiReady = true; return true; })
        .catch(function (err) { faceapiLoading = null; throw err; });
    }
    return faceapiLoading;
  }

  function faceapiDetect(video, force) {
    if (!global.faceapi) return Promise.resolve(null);
    if (mode !== 'faceapi' && !force) return Promise.resolve(null);
    var fa = global.faceapi;
    return fa
      .detectSingleFace(video, detectOptions())
      .withFaceLandmarks()
      .withFaceDescriptor()
      .then(function (res) {
        if (!res || !res.descriptor) return null;
        var vec = normalizeVec(Array.prototype.slice.call(res.descriptor));
        if (!vec) return null;
        var box = res.detection && res.detection.box;
        var boxW = box ? box.width : 0;
        var pose = poseOf(res.landmarks, box);
        var gate = gateCheck({ bright: 128, sharp: 999 }, boxW, pose.yaw * 30, (pose.ratio - TH.ratioCenter) * 60);
        return {
          descriptor: vec,
          pose: pose,
          score: (res.detection && res.detection.score) || 0,
          boxW: Math.round(boxW),
          quality: { bright: -1, sharp: -1, pass: gate.pass, reasons: gate.reasons },
          qScore: scoreQuality({ bright: 130, sharp: 60 }, boxW),
          engine: 'faceapi'
        };
      })
      .catch(function () { return null; });
  }

  /* ---------------- 统一装配 ---------------- */

  /* 任一通道就绪即视为可用：Human v3 为主，face-api 为备用 */
  function anyReady() {
    if (humanReady && !humanBroken) return true;
    if (faceapiReady) return true;
    if (mode === 'faceapi' && global.faceapi && global.faceapi.nets) return true;
    return false;
  }

  /* 引擎状态：前台据此渲染"可用 / 不可用 + 原因"，不再只看单一标志位 */
  function status() {
    var avail = anyReady();
    var reason = '';
    if (!avail) {
      reason = lastError || '人脸识别引擎尚未就绪：请确认浏览器允许加载本地模型（assets/vendor/human），或刷新页面重试';
    }
    return {
      available: avail,
      engine: avail ? (humanReady && !humanBroken ? 'human' : 'faceapi') : 'none',
      humanReady: humanReady,
      faceapiReady: faceapiReady,
      humanBroken: humanBroken,
      code: avail ? '' : (lastErrorCode || 'engine_not_ready'),
      reason: reason,
      attempts: loadAttempts
    };
  }

  function load() {
    if (anyReady()) { ready = true; return Promise.resolve(true); }
    if (loadPromise && !loadPromise.__done) return loadPromise;
    loadAttempts++;
    var p = (humanBroken
        ? Promise.reject(new Error('Human 引擎已被标记为运行异常，改用备用引擎'))
        : loadHuman()
      )
      .then(function () {
        ready = anyReady();
        return ready;
      })
      .catch(function () {
        return loadFaceapi().then(function () {
          ready = anyReady();
          return ready;
        });
      })
      .catch(function (err) {
        ready = false;
        if (!lastError) {
          lastError = '两条人脸引擎均加载失败（Human / face-api）：' + ((err && err.message) || '未知原因') +
            '；请确认 assets/vendor/human 下的模型文件可访问';
          lastErrorCode = 'all_engines_failed';
        }
        var e = new Error(lastError);
        e.code = lastErrorCode || 'all_engines_failed';
        e.status = status();
        throw e;
      });
    loadPromise = p;
    var mark = function () { try { p.__done = true; } catch (e) {} };
    p.then(mark, mark);
    return p;
  }

  function isReady() {
    return anyReady();
  }

  function detect(video) {
    if (!video || !video.videoWidth) return Promise.resolve(null);
    if (!anyReady()) {
      /* 曾经失败过一次也能自动重试，避免"显示不可用但仍可导入"的状态割裂 */
      return load().then(function () { return detect(video); }).catch(function () { return null; });
    }
    if (mode === 'human' && !humanBroken) {
      return humanDetect(video).catch(function () {
        return switchToFaceapi().then(function () { return faceapiDetect(video); });
      });
    }
    /* Human 已失效：确保备用引擎装载完成后再检测，避免直接返回 null */
    if (!faceapiReady) {
      return switchToFaceapi().then(function (okk) {
        return okk ? faceapiDetect(video) : null;
      }).catch(function () { return null; });
    }
    return faceapiDetect(video);
  }

  function descriptor(video) {
    return detect(video).then(function (r) { return r ? r.descriptor : null; });
  }

  /* 按指定特征维度检测：128 走 face-api，1024 走 Human，其它取默认通道。
     用于和已绑定模板的维度对齐，避免"引擎换维 → 模板对不上 → 永远失败"。 */
  function detectDim(video, dim) {
    var d = Number(dim) || 0;
    if (d === 128) {
      if (faceapiReady && global.faceapi) return faceapiDetect(video, true);
      return ensureFaceapiNets().then(function () { return faceapiDetect(video, true); })
        .catch(function () { return null; });
    }
    if (d === 1024) {
      if (humanReady && !humanBroken) {
        return humanDetect(video).catch(function () { return null; });
      }
      return load().then(function () {
        return (humanReady && !humanBroken) ? humanDetect(video).catch(function () { return null; }) : null;
      }).catch(function () { return null; });
    }
    return detect(video);
  }

  /* 头姿 → 方向命中判定（dir: center|up|down|left|right） */
  function matchDir(dir, pose, th) {
    var t = th || TH;
    if (!pose) return false;
    if (pose.angle) {
      var yaw = pose.angle.yaw * (t.yawSign || 1);
      var pitch = pose.angle.pitch;
      if (dir === 'center') return Math.abs(yaw) <= t.degYawCenter && Math.abs(pitch) <= t.degPitchCenter;
      if (dir === 'left') return yaw >= t.degYawTurn;
      if (dir === 'right') return yaw <= -t.degYawTurn;
      if (dir === 'up') return pitch <= -t.degPitchTurn;
      if (dir === 'down') return pitch >= t.degPitchTurn;
      return false;
    }
    if (dir === 'center') {
      return Math.abs(pose.yaw) <= t.yawCenter && Math.abs(pose.ratio - t.ratioCenter) <= t.ratioTol;
    }
    if (dir === 'left') return pose.yaw >= t.yawTurn;
    if (dir === 'right') return pose.yaw <= -t.yawTurn;
    if (dir === 'up') return pose.ratio <= t.ratioUp;
    if (dir === 'down') return pose.ratio >= t.ratioDown;
    return false;
  }

  global.GCFaceEngine = {
    load: load,
    isReady: isReady,
    detect: detect,
    detectDim: detectDim,
    descriptor: descriptor,
    matchDir: matchDir,
    poseOf: poseOf,
    average: average,
    cosine: cosine,
    pickTopFrames: pickTopFrames,
    qualityOf: qualityOf,
    status: status,
    engine: function () { return anyReady() ? (humanReady && !humanBroken ? 'human' : 'faceapi') : 'none'; },
    TH: TH,
    QGATE: QGATE
  };
})(typeof window !== 'undefined' ? window : this);
