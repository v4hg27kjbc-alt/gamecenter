/* =====================================================================
   民航客机收藏馆 · 人脸识别引擎（真实检测 / 关键点 / 128 维特征）
   ---------------------------------------------------------------------
   依赖本地 vendor（不依赖任何 CDN）：
     /assets/vendor/face-api/face-api.min.js
     /assets/vendor/face-api/models/{tiny_face_detector,face_landmark_68,face_recognition}
   对外接口（window.GCFaceEngine）：
     load()                 预加载脚本与模型，返回 Promise
     detect(video)          Promise<{descriptor:[128], pose:{yaw,pitch,ratio,box}} | null>
     descriptor(video)      Promise<[128] | null>（已做 L2 归一化，供余弦比对）
     poseOf(landmarks, box) 68 点 → 头姿分量
     TH                    阈值常量，可运行时覆盖用于现场微调
   说明：descriptor 为 128 维浮点，L2 归一化后与后端 cosine 直接可比。
   ===================================================================== */
(function (global) {
  'use strict';

  var SCRIPT_URL = '/assets/vendor/face-api/face-api.min.js';
  var MODEL_URL = '/assets/vendor/face-api/models';

  /* 头姿判定阈值（可运行时调试：GCFaceEngine.TH.yawLeft = 0.2 ...）
     yaw  = 鼻尖相对两眼中线的水平偏移 / 两眼角间距；>0 表示头转向用户自己的左侧
     ratio = (下巴Y - 嘴中线Y) / (嘴中线Y - 眼中线Y)；抬头变小、低头变大 */
  var TH = {
    yawCenter: 0.13,   // 正视容差
    yawTurn: 0.17,     // 左右转头触发
    ratioCenter: 0.55, // 正视纵向基准
    ratioUp: 0.42,     // 抬头触发（小于）
    ratioDown: 0.72,   // 低头触发（大于）
    ratioTol: 0.06,    // 正视纵向容差
    minScore: 0.42     // 检测置信度下限
  };

  var loadPromise = null;
  var ready = false;

  function injectScript() {
    if (global.faceapi) return Promise.resolve();
    var exist = document.querySelector('script[data-gc-face-engine]');
    if (exist) {
      return new Promise(function (resolve, reject) {
        exist.addEventListener('load', function () { resolve(); });
        exist.addEventListener('error', function () { reject(new Error('face-api 脚本加载失败')); });
      });
    }
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = SCRIPT_URL;
      s.async = true;
      s.setAttribute('data-gc-face-engine', '1');
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('face-api 脚本加载失败')); };
      document.head.appendChild(s);
    });
  }

  function loadModels() {
    if (!global.faceapi) return Promise.reject(new Error('face-api 未就绪'));
    var fa = global.faceapi;
    return Promise.all([
      fa.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
      fa.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
      fa.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
    ]);
  }

  function load() {
    if (ready) return Promise.resolve(true);
    if (loadPromise) return loadPromise;
    loadPromise = injectScript()
      .then(loadModels)
      .then(function () { ready = true; return true; })
      .catch(function (err) {
        loadPromise = null;
        throw err;
      });
    return loadPromise;
  }

  function isReady() { return ready && !!global.faceapi; }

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

  function normalizeVec(arr) {
    var sq = 0, i;
    for (i = 0; i < arr.length; i++) sq += arr[i] * arr[i];
    var n = Math.sqrt(sq);
    if (!n || !isFinite(n)) return null;
    var out = new Array(arr.length);
    for (i = 0; i < arr.length; i++) out[i] = arr[i] / n;
    return out;
  }

  /* 单帧检测：返回归一化描述子 + 头姿 */
  function detect(video) {
    if (!isReady() || !video || !video.videoWidth) return Promise.resolve(null);
    var fa = global.faceapi;
    return fa
      .detectSingleFace(video, detectOptions())
      .withFaceLandmarks()
      .withFaceDescriptor()
      .then(function (res) {
        if (!res || !res.descriptor) return null;
        var arr = Array.prototype.slice.call(res.descriptor);
        var vec = normalizeVec(arr);
        if (!vec) return null;
        return {
          descriptor: vec,
          pose: poseOf(res.landmarks, res.detection && res.detection.box),
          score: (res.detection && res.detection.score) || 0
        };
      })
      .catch(function () { return null; });
  }

  function descriptor(video) {
    return detect(video).then(function (r) { return r ? r.descriptor : null; });
  }

  /* 头姿 → 方向命中判定（dir: center|up|down|left|right） */
  function matchDir(dir, pose, th) {
    var t = th || TH;
    if (!pose) return false;
    if (dir === 'center') {
      return Math.abs(pose.yaw) <= t.yawCenter && Math.abs(pose.ratio - t.ratioCenter) <= t.ratioTol;
    }
    if (dir === 'left') return pose.yaw >= t.yawTurn;      // 用户自己的左侧
    if (dir === 'right') return pose.yaw <= -t.yawTurn;
    if (dir === 'up') return pose.ratio <= t.ratioUp;
    if (dir === 'down') return pose.ratio >= t.ratioDown;
    return false;
  }

  /* 余弦相似度（与后端算法一致） */
  function cosine(a, b) {
    if (!a || !b || a.length !== b.length) return -1;
    var dot = 0;
    for (var i = 0; i < a.length; i++) dot += a[i] * b[i];
    return dot;
  }

  /* 多帧平均 + 剔除离群（与后端模板一致） */
  function average(list) {
    if (!list || !list.length) return null;
    var n = list[0].length, i;
    var centroid = new Array(n).fill(0);
    for (var k = 0; k < list.length; k++) {
      for (i = 0; i < n; i++) centroid[i] += list[k][i] / list.length;
    }
    var keep = list.filter(function (v) { return cosine(v, centroid) >= 0.6; });
    if (!keep.length) keep = list;
    var avg = new Array(n).fill(0);
    for (k = 0; k < keep.length; k++) {
      for (i = 0; i < n; i++) avg[i] += list[k][i] / keep.length;
    }
    return normalizeVec(avg);
  }

  global.GCFaceEngine = {
    load: load,
    isReady: isReady,
    detect: detect,
    descriptor: descriptor,
    matchDir: matchDir,
    poseOf: poseOf,
    average: average,
    cosine: cosine,
    TH: TH
  };
})(typeof window !== 'undefined' ? window : this);
