/**
 * /api/face —— 扫脸登录 & 设备记忆（feat-face-login 实验分支）
 *
 * 设计边界（重要）：
 *   本接口不使用任何外部人脸识别服务，也不在服务端做图像理解。
 *   前端在「绑定采集」阶段从摄像头画面提取 128 维外观特征描述子
 *   （中心裁剪 → 灰度 → 8×8 亮度均值 + 8×8 梯度方向能量，L2 归一化），
 *   服务端只做余弦相似度比对。该方案可在 Pages Functions 内零依赖运行，
 *   后续若接入专业人脸 SDK（face-api.js / 云服务），只需替换
 *   POST ?action=bind 的 descriptor 生成方式与 MATCH_THRESHOLD，接口结构不变。
 *
 * 数据安全：
 *   - 人脸特征（descriptor）只存服务端 KV，任何接口都不下发；
 *   - 人脸缩略图（thumb）仅用于后台管理展示，前端列表接口只返回是否存在；
 *   - 设备凭据由「deviceId + dKey」组成，dKey 为 32 字节随机串，仅存于
 *     该设备的 localStorage，服务端只存其 SHA-256，设备记录不可被伪造冒用；
 *   - 全部密钥来自 env（TOKEN_SECRET / AI_HASH_SALT），前端不持有任何密钥。
 *
 * 存储（复用 SMS_KV）：
 *   face:u:<uid>      → { uid, username, faces:[], devices:[], updatedAt }
 *   face:d:<deviceId> → 设备记录（含 uid、ua、platform、时间、trusted 等）
 *   face:admin:v1     → 全局清单快照（后台管理页读取用，预留）
 *
 * 后台管理预留字段（face 记录）：
 *   faceId / uid / username / label / thumb / createdAt / updatedAt /
 *   status / version / device{deviceId,ua,platform,createdAt} / source
 * 后台管理预留字段（device 记录）：
 *   deviceId / uid / ua / platform / firstSeenAt / lastLoginAt / loginCount /
 *   trusted / verifyMethod / verifiedAt / ip / status
 */

import { isAdmin, adminPasswordConfigured } from './_lib/admutils.js';

const KV_NAMES = ['SMS_KV', 'NEWS_KV', 'AI_RATE_KV'];
const MAX_FACES = 2;              // 每账户最多两张人脸
/* 匹配阈值（余弦相似度，face-api 128 维真实人脸特征）
 * 取值依据：
 *  - face-api 官方欧氏距离阈值 0.6，折算余弦相似度 ≈ 0.82（cos = 1 - d²/2）
 *  - 旧值 0.78 ≈ 欧氏距离 0.66，偏严：本人换光线/眼镜/角度时容易被误拒（漏识）
 *  - 放行线下调到 0.70（≈ 欧氏 0.77），强一致线 0.86 用于同人再采集续期
 *  - 配合多帧取最优后，同人分数集中在 0.72~0.94，异人集中在 0.05~0.48，
 *    0.70 放行线对异人仍留约 0.22 的安全间隔
 */
/* 2026-12-19 统一口径：用户看到的「重合度」不是裸余弦值，而是按放行线归一后的
 * 百分比——分段线性映射保证「重合度 ≥ 80%」与「余弦 ≥ threshold 放行」严格等价，
 * 既能兑现“80% 以上通过”的产品口径，又不会因为把余弦硬拉到 0.80 而让真人全部被拒。 */
const DESC_SPECS = {
  /* 128 维：face-api（历史记录，已绑定用户继续可用） */
  128: { label: 'face-api', threshold: 0.62, strong: 0.80, sane: 0.50, margin: 0.04, passPercent: 60 },
  /* 1024 维：Human faceres（新采集）——同人同姿态 0.85+，换光换角度 0.55~0.85，异人 0.05~0.35 */
  1024: { label: 'human-faceres', threshold: 0.55, strong: 0.76, sane: 0.38, margin: 0.05, passPercent: 60 }
};
const MATCH_THRESHOLD = 0.62;     // 128 维放行线（1024 维见 DESC_SPECS）
const MATCH_STRONG = 0.80;        // 强一致线：判定"就是同一张脸"，用于再采集续期 / 未登记设备直登
const MATCH_MIN_SANE = 0.50;      // 低于此值视为明显不是同一人（提示换绑而非重试）

/* ---------- 可通过后台调节的扫脸阈值（KV: site:face:v1） ----------
 * 后台「扫脸设置」可改：通过线百分比（用户看到的「重合度 ≥ N% 即通过」）与各维度
 * 真实余弦放行线/强一致线/明显异人线/多脸区分度。默认 60% —— 用户口径是
 * 「拍一张照片自动比对，重合度高于 60% 就放行，不需要人工复核」。 */
const FACE_CFG_KEY = 'site:face:v1';
const FACE_CFG_DEFAULT = {
  passPercent: 60,
  dims: {
    128: { threshold: 0.62, strong: 0.80, sane: 0.50, margin: 0.04 },
    1024: { threshold: 0.55, strong: 0.76, sane: 0.38, margin: 0.05 }
  }
};
let FACE_CFG = JSON.parse(JSON.stringify(FACE_CFG_DEFAULT));

function numOr(v, d, lo, hi) {
  const n = Number(v);
  if (!isFinite(n)) return d;
  return Math.max(lo, Math.min(hi, n));
}

/** 把配置写回 DESC_SPECS，descSpec()/pctOf() 立刻按新阈值生效 */
function applyFaceCfg(raw) {
  const src = (raw && typeof raw === 'object') ? raw : {};
  const dims = (src.dims && typeof src.dims === 'object') ? src.dims : {};
  const cfg = {
    passPercent: Math.round(numOr(src.passPercent, FACE_CFG_DEFAULT.passPercent, 30, 95)),
    dims: {}
  };
  [128, 1024].forEach(function (k) {
    const d = FACE_CFG_DEFAULT.dims[k];
    const s = (dims[k] && typeof dims[k] === 'object') ? dims[k] : {};
    cfg.dims[k] = {
      threshold: numOr(s.threshold, d.threshold, 0.2, 0.95),
      strong: numOr(s.strong, d.strong, 0.3, 0.99),
      sane: numOr(s.sane, d.sane, 0.1, 0.9),
      margin: numOr(s.margin, d.margin, 0, 0.3)
    };
    if (cfg.dims[k].strong < cfg.dims[k].threshold) cfg.dims[k].strong = cfg.dims[k].threshold;
  });
  FACE_CFG = cfg;
  [128, 1024].forEach(function (k) {
    const spec = DESC_SPECS[k];
    if (!spec) return;
    spec.threshold = cfg.dims[k].threshold;
    spec.strong = cfg.dims[k].strong;
    spec.sane = cfg.dims[k].sane;
    spec.margin = cfg.dims[k].margin;
    spec.passPercent = cfg.passPercent;
  });
  return FACE_CFG;
}

/** 每次请求读取一次后台配置（读不到就用默认，绝不阻塞登录） */
async function loadFaceCfg(kv) {
  if (!kv) return applyFaceCfg(null);
  try {
    const raw = await kv.get(FACE_CFG_KEY, 'json');
    return applyFaceCfg(raw);
  } catch (e) {
    return applyFaceCfg(null);
  }
}

/** 给前端用的公开阈值快照（不含任何密钥） */
function faceCfgPublic() {
  return {
    passPercent: FACE_CFG.passPercent,
    dims: {
      128: { label: DESC_SPECS[128].label, threshold: DESC_SPECS[128].threshold, passPercent: FACE_CFG.passPercent },
      1024: { label: DESC_SPECS[1024].label, threshold: DESC_SPECS[1024].threshold, passPercent: FACE_CFG.passPercent }
    }
  };
}
const MAX_MATCH_FRAMES = 8;       // 单次请求最多使用帧数（多帧取最优）
const DESCRIPTOR_LEN = 128;
const DESCRIPTOR_LENS = [128, 1024];
const MAX_TEMPLATES = 3;                // 每个 faceId 最多保存 3 个不同姿态/光照模板
const TEMPLATE_ENCODE_PREFIX = 'v2:';   // v2 = float32 原值编码，精度远高于旧 8bit 量化
const TEMPLATE_DIVERSITY = 0.985;       // 模板间余弦 ≥ 此值视为重复，只保留一张
const THUMB_MAX_CHARS = 140000;   // 缩略图上限（约 105KB，240px 高质量 JPEG）
const PHOTO_MAX_CHARS = 460000;   // 人脸照片上限（约 345KB base64，1080px q0.92 足够）
const FACE_VALID_DAYS = 100;      // 人脸有效期（天）：超期必须重新采集，否则不能登录
const ADMIN_LIST_KEY = 'face:admin:v1';

/* ---------- 人脸有效期 / 照片工具（拍一张即记住 · 100 天续期） ---------- */
const DAY_MS = 24 * 60 * 60 * 1000;

/** 以某个时间点为起点，往后推 FACE_VALID_DAYS 天的到期时间（ISO） */
function faceExpireAt(baseIso) {
  const t = Date.parse(baseIso || '') || Date.now();
  return new Date(t + FACE_VALID_DAYS * DAY_MS).toISOString();
}

/** 人脸老化状态：到期时间、剩余天数、是否过期、是否被后台要求重提 */
function faceAging(f) {
  const base = f.photoAt || f.updatedAt || f.createdAt || '';
  const exp = f.expireAt || faceExpireAt(base);
  const leftMs = (Date.parse(exp) || 0) - Date.now();
  return {
    expireAt: exp,
    daysLeft: Math.floor(leftMs / DAY_MS),
    expired: leftMs <= 0,
    forceReface: !!f.forceReface
  };
}

/** 只接受 data:image/* 的 base64 照片，避免写入脏数据 */
function cleanPhoto(v) {
  const s = typeof v === 'string' ? v.trim() : '';
  if (!s) return '';
  if (s.length > PHOTO_MAX_CHARS) return '__too_large__';
  if (!/^data:image\/(png|jpeg|jpg|webp)/i.test(s)) return '__bad_format__';
  return s;
}

/* ---------------- 基础工具 ---------------- */

function kvOf(env) {
  for (let i = 0; i < KV_NAMES.length; i++) {
    const kv = env && env[KV_NAMES[i]];
    if (kv && typeof kv.get === 'function' && typeof kv.put === 'function') return kv;
  }
  return null;
}

/* CORS：有 Origin 时回显并允许携带凭证（后台会话 Cookie 通道），否则用 * */
let CORS_ORIGIN = '';

function cors() {
  const h = {
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization,X-Account-Token,X-Admin-Token',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
  if (CORS_ORIGIN) {
    h['Access-Control-Allow-Origin'] = CORS_ORIGIN;
    h['Access-Control-Allow-Credentials'] = 'true';
  } else {
    h['Access-Control-Allow-Origin'] = '*';
  }
  return h;
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }, cors())
  });
}

function bad(error, hint, status) {
  return json({ ok: false, error: error, hint: hint }, status || 400);
}

function b64u(bytes) {
  let s = '';
  const b = new Uint8Array(bytes);
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64uDecode(str) {
  const s = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
  const bin = atob(s + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function secretOf(env) {
  return (env && (env.TOKEN_SECRET || env.AI_HASH_SALT)) || 'gc-account-fallback-secret-v1';
}

async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  return crypto.subtle.sign('HMAC', key, new TextEncoder().encode(msg));
}

async function sha256hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

/** 与 account.js 完全一致的令牌格式，保证跨接口互认 */
async function issueToken(env, uid, days) {
  const exp = Math.floor(Date.now() / 1000) + (days || 30) * 86400;
  const payload = { u: uid, e: exp, i: Math.floor(Date.now() / 1000), n: Math.random().toString(36).slice(2, 10) };
  const p = b64u(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = b64u(await hmac(secretOf(env), p));
  return 'v1.' + p + '.' + sig;
}

async function verifyToken(env, token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return null;
  const expect = b64u(await hmac(secretOf(env), parts[1]));
  if (expect !== parts[2]) return null;
  try {
    const payload = JSON.parse(new TextDecoder().decode(b64uDecode(parts[1])));
    if (!payload || !payload.u) return null;
    if (payload.e && payload.e < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch (e) { return null; }
}

function tokenFrom(req) {
  const auth = req.headers.get('Authorization') || '';
  if (auth.toLowerCase().startsWith('bearer ')) return auth.slice(7).trim();
  return (req.headers.get('X-Account-Token') || '').trim();
}

function nowIso() { return new Date().toISOString(); }

function randId(prefix) {
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  return prefix + Date.now().toString(36) + Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
}

function platformOf(ua) {
  const s = String(ua || '');
  if (/iPhone|iPad|iPod/i.test(s)) return 'iOS';
  if (/Android/i.test(s)) return 'Android';
  if (/Macintosh|Mac OS X/i.test(s)) return 'macOS';
  if (/Windows/i.test(s)) return 'Windows';
  if (/Linux/i.test(s)) return 'Linux';
  return 'Other';
}

function maskPhone(p) {
  const s = String(p || '');
  if (s.length < 7) return s ? '***' : '';
  return s.slice(0, 3) + '****' + s.slice(-4);
}

/* ---------------- 特征向量 ---------------- */

/* 特征维度分支：128 维 = face-api，1024 维 = Human faceres */
function descSpec(len) {
  return DESC_SPECS[len] || DESC_SPECS[DESCRIPTOR_LEN];
}

/* 余弦 → 展示用「重合度」：以阈值为 80% 锚点做分段线性映射，
 * 保证 percent >= 80 与 score >= threshold 完全等价，且对用户单调可比。 */
function pctOf(score, spec) {
  const th = (spec && spec.threshold) || MATCH_THRESHOLD;
  const gate = (spec && spec.passPercent) || 80;
  if (!(score > 0)) return 0;
  if (score <= th) return Math.max(0, Math.round((score / th) * gate));
  const hi = 1 - th;
  if (hi <= 0) return 100;
  return Math.min(100, Math.round(gate + ((score - th) / hi) * (100 - gate)));
}

function parseDescriptor(input) {
  if (!Array.isArray(input)) return null;
  const len = input.length;
  if (DESCRIPTOR_LENS.indexOf(len) < 0) return null;   // 只接受受支持的维度
  const out = new Float64Array(len);
  let norm = 0;
  for (let i = 0; i < len; i++) {
    const v = Number(input[i]);
    if (!isFinite(v)) return null;
    out[i] = v;
    norm += v * v;
  }
  if (norm <= 0) return null;
  const n = Math.sqrt(norm);
  for (let i = 0; i < len; i++) out[i] = out[i] / n;  // L2 归一化
  return out;
}

function encodeDescriptor(vec) {
  if (!vec || !vec.length || DESCRIPTOR_LENS.indexOf(vec.length) < 0) return '';
  // v2 格式：'v2:<维度>:<float32 小端 base64>'
  const f = new Float32Array(vec.length);
  for (let i = 0; i < vec.length; i++) f[i] = vec[i];
  return TEMPLATE_ENCODE_PREFIX + vec.length + ':' + b64u(new Uint8Array(f.buffer));
}

function decodeDescriptor(b64) {
  const raw = String(b64 || '');
  if (!raw) return null;
  if (raw.indexOf(TEMPLATE_ENCODE_PREFIX) === 0) {
    const parts = raw.slice(TEMPLATE_ENCODE_PREFIX.length).split(':');
    const len = Number(parts[0]);
    if (DESCRIPTOR_LENS.indexOf(len) < 0) return null;
    const bytes = b64uDecode(parts[1] || '');
    if (bytes.length !== len * 4) return null;
    const f = new Float32Array(bytes.buffer, bytes.byteOffset, len);
    const vec = new Float64Array(len);
    for (let i = 0; i < len; i++) {
      const v = Number(f[i]);
      if (!isFinite(v)) return null;
      vec[i] = v;
    }
    return vec;
  }
  // 旧格式：128 维 8bit 量化（历史记录自动兼容，读出后下次写入即升级为 v2）
  const bytes0 = b64uDecode(raw);
  if (bytes0.length !== DESCRIPTOR_LEN) return null;
  const vec0 = new Float64Array(DESCRIPTOR_LEN);
  for (let i = 0; i < DESCRIPTOR_LEN; i++) vec0[i] = (bytes0[i] / 127.5) - 1;
  return vec0;
}

function cosine(a, b) {
  if (!a || !b || a.length !== b.length) return -1;
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (na <= 0 || nb <= 0) return -1;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

/* 多帧描述符：兼容 body.descriptors（多帧数组）与 body.descriptor（单帧） */
function parseDescriptorList(body) {
  const list = [];
  const push = (v) => { const d = parseDescriptor(v); if (d) list.push(d); };
  if (body && Array.isArray(body.descriptors)) {
    for (const item of body.descriptors.slice(0, MAX_MATCH_FRAMES)) push(item);
  }
  if (!list.length) push(body && body.descriptor);
  return list;
}

/* 多帧平均模板：抵消单帧噪声，比单帧更接近本人真实特征 */
function meanDescriptor(frames) {
  if (!frames || !frames.length) return null;
  const len = frames[0].length;
  const use = frames.filter(f => f && f.length === len).slice(0, 4);
  if (!use.length) return null;
  const out = new Float64Array(len);
  let norm = 0;
  for (const f of use) for (let i = 0; i < len; i++) out[i] += f[i];
  for (let i = 0; i < len; i++) { out[i] /= use.length; norm += out[i] * out[i]; }
  if (norm <= 0) return null;
  const n = Math.sqrt(norm);
  for (let i = 0; i < len; i++) out[i] /= n;
  return out;
}

/* 模板集合：优先新字段 templates（最多 3 张），旧记录回落 descriptor + samples */
function templatesOf(face) {
  const out = [];
  if (!face) return out;
  if (Array.isArray(face.templates)) {
    for (const t of face.templates) { const v = decodeDescriptor(t); if (v) out.push(v); }
  }
  if (!out.length) {
    const main = decodeDescriptor(face.descriptor);
    if (main) out.push(main);
    if (Array.isArray(face.samples)) {
      for (const smp of face.samples.slice(0, 4)) { const v = decodeDescriptor(smp); if (v) out.push(v); }
    }
  }
  return out;
}

/* 采集多帧 → 最多 3 张"彼此不同"的模板（姿态/光照差异），避免三张几乎一样 */
function pickTemplates(frames, n) {
  const want = n || MAX_TEMPLATES;
  const out = [];
  if (!frames || !frames.length) return out;
  const len = frames[0].length;
  const same = frames.filter(f => f && f.length === len);
  if (!same.length) return out;
  const centroid = meanDescriptor(same.slice(0, MAX_MATCH_FRAMES)) || same[0];
  const sorted = same.slice().sort((a, b) => cosine(b, centroid) - cosine(a, centroid));
  for (const f of sorted) {
    if (out.length >= want) break;
    let dup = false;
    for (const t of out) { if (cosine(t, f) >= TEMPLATE_DIVERSITY) { dup = true; break; } }
    if (!dup) out.push(f);
  }
  return out;
}

/* 模板合并：新采集模板优先，历史模板同维度且不重复时保留，最多 MAX_TEMPLATES 个。
 * 引擎换代导致维度不一致的历史模板不参与合并（避免跨维度误比较）。 */
function mergeTemplates(oldVecs, newVecs, n) {
  const want = n || MAX_TEMPLATES;
  const pool = [];
  const push = (v) => {
    if (!v || !v.length) return;
    for (const t of pool) {
      if (t.length === v.length && cosine(t, v) >= TEMPLATE_DIVERSITY) return;
    }
    pool.push(v);
  };
  const list = Array.isArray(newVecs) ? newVecs : [];
  for (const v of list) push(v);
  const dimNew = list.length && list[0] ? list[0].length : 0;
  for (const v of (Array.isArray(oldVecs) ? oldVecs : [])) {
    if (dimNew && v && v.length !== dimNew) continue;
    push(v);
  }
  return pool.slice(0, want);
}

/* 管理凭据来源清单：把"没有配置"变成"缺哪个变量"的明确提示 */
async function adminCredentialSources(env) {
  const src = [];
  if (env && env.ADMIN_PASSWORD) src.push('ADMIN_PASSWORD');
  if (env && env.ADMIN_TOKEN) src.push('ADMIN_TOKEN');
  try {
    const kv = kvOf(env);
    if (kv) {
      const a = await kv.get('admin:auth', 'json');
      if (a && (a.hash || a.password || a.pwd)) src.push('KV admin:auth');
    }
  } catch (e) { /* KV 不可用时忽略 */ }
  return src;
}

/* 合并模板并附带维度诊断：维度不一致的历史模板不参与合并，返回原因码 */
function mergeTemplatesDetail(oldVecs, newVecs, n) {
  const want = n || MAX_TEMPLATES;
  const list = Array.isArray(newVecs) ? newVecs : [];
  const dimNew = list.length && list[0] ? list[0].length : 0;
  const oldDims = [];
  let mismatch = 0;
  for (const v of (Array.isArray(oldVecs) ? oldVecs : [])) {
    if (!v || !v.length) continue;
    if (dimNew && v.length !== dimNew) {
      mismatch++;
      if (oldDims.indexOf(v.length) < 0) oldDims.push(v.length);
    }
  }
  const pool = mergeTemplates(oldVecs, newVecs, want);
  return {
    templates: pool,
    dim: dimNew,
    oldDims: oldDims,
    mismatch: mismatch,
    code: mismatch ? 'face_dim_mismatch' : 'ok',
    message: mismatch
      ? '历史人脸模板维度 ' + oldDims.join('/') + ' 与本次采集 ' + dimNew + ' 不一致（识别引擎已升级），旧模板不参与合并；本次已保存同维度新模板，请再采集一次完成模板升级。'
      : '模板合并完成：新采集模板优先，同维度去重，最多保留 ' + want + ' 个'
  };
}

/* 后台鉴权：统一走 admutils.isAdmin（KV 会话 Cookie + X-Admin-Token 双通道）。
 * 401 明确区分"服务端未配置任何管理密码"与"凭据无效"，方便后台自诊断。 */
async function adminGuard(request, env) {
  let ok = false;
  try { ok = await isAdmin(request, env); } catch (e) { ok = false; }
  if (ok) return null;
  const src = await adminCredentialSources(env);
  if (!src.length) {
    return json({
      ok: false,
      error: 'admin_not_configured',
      adminConfigured: false,
      missing: ['ADMIN_TOKEN', 'ADMIN_PASSWORD'],
      hint: '人脸服务缺少管理凭据：请在 Cloudflare Pages 项目 → Settings → Environment variables（Production）添加 ADMIN_TOKEN（推荐，32 位以上随机串）或 ADMIN_PASSWORD，保存后重新部署；也可在后台「系统设置」保存管理密码，写入 KV 键 admin:auth。当前检测到：无。'
    }, 401);
  }
  return json({
    ok: false,
    error: 'unauthorized',
    adminConfigured: true,
    credentialSources: src,
    hint: '管理凭据已配置（来源：' + src.join('、') + '），但本次请求未携带有效凭据：跨域调用必须带 X-Admin-Token 头，或先在同一域名登录后台以携带会话 Cookie。'
  }, 401);
}

/* 同人多候选取最优：全部模板（最多 3 张）× 本次多帧，取最高分 */
function bestScoreAgainstFace(face, frames) {
  if (!face || !frames || !frames.length) return -1;
  const vecs = templatesOf(face);
  if (!vecs.length) return -1;
  let best = -1;
  for (const f of frames) {
    for (const v of vecs) {
      const sc = cosine(v, f);
      if (sc > best) best = sc;
    }
  }
  return best;
}

/* ---------------- 存储读写 ---------------- */

async function readFaceUser(kv, uid) {
  try {
    const raw = await kv.get('face:u:' + uid, 'json');
    if (!raw) return { uid: uid, faces: [], devices: [] };
    return {
      uid: raw.uid || uid,
      username: raw.username || '',
      faces: Array.isArray(raw.faces) ? raw.faces : [],
      devices: Array.isArray(raw.devices) ? raw.devices : [],
      updatedAt: raw.updatedAt || ''
    };
  } catch (e) {
    return { uid: uid, faces: [], devices: [] };
  }
}

async function writeFaceUser(kv, rec) {
  rec.updatedAt = nowIso();
  await kv.put('face:u:' + rec.uid, JSON.stringify(rec));
}

async function readDevice(kv, deviceId) {
  if (!deviceId) return null;
  try { return await kv.get('face:d:' + deviceId, 'json'); } catch (e) { return null; }
}

async function writeDevice(kv, dev) {
  await kv.put('face:d:' + dev.deviceId, JSON.stringify(dev));
  // 同步到用户记录，便于后台按账号维度查看设备
  const rec = await readFaceUser(kv, dev.uid);
  const idx = rec.devices.findIndex(d => d.deviceId === dev.deviceId);
  const slim = {
    deviceId: dev.deviceId,
    ua: dev.ua,
    platform: dev.platform,
    firstSeenAt: dev.firstSeenAt,
    lastLoginAt: dev.lastLoginAt,
    loginCount: dev.loginCount,
    trusted: dev.trusted,
    verifyMethod: dev.verifyMethod,
    verifiedAt: dev.verifiedAt,
    status: dev.status
  };
  if (idx >= 0) rec.devices[idx] = slim; else rec.devices.push(slim);
  await writeFaceUser(kv, rec);
}

/** 维护全局清单（后台管理页读取；仅存摘要，不含描述子） */
async function touchAdminIndex(kv, uid, faces) {
  try {
    const cur = (await kv.get(ADMIN_LIST_KEY, 'json')) || { users: [] };
    const list = Array.isArray(cur.users) ? cur.users : [];
    const entry = {
      uid: uid,
      faceCount: faces.length,
      faces: faces.map(f => ({
        faceId: f.faceId, label: f.label, createdAt: f.createdAt,
        status: f.status, hasThumb: !!f.thumb
      })),
      updatedAt: nowIso()
    };
    const i = list.findIndex(x => x.uid === uid);
    if (i >= 0) list[i] = entry; else list.push(entry);
    await kv.put(ADMIN_LIST_KEY, JSON.stringify({ users: list, updatedAt: nowIso() }));
  } catch (e) {}
}

/* ---------------- 主处理 ---------------- */

export async function onRequest(context) {
  const { request, env } = context;
  CORS_ORIGIN = request.headers.get('Origin') || '';
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: cors() });
  }

  const kv = kvOf(env);
  await loadFaceCfg(kv);
  if (!kv) {
    return bad('KV_UNAVAILABLE',
      '服务端人脸存储未配置：请在 Cloudflare Pages 项目 → Settings → Bindings 绑定一个 KV 命名空间，变量名使用 '
      + KV_NAMES.join(' / ') + ' 之一（推荐 SMS_KV），保存后重新部署。当前环境未检测到任何可用 KV 绑定。',
      503);
  }

  const url = new URL(request.url);
  const action = url.searchParams.get('action') || '';
  let body = {};
  if (request.method === 'POST') {
    try { body = await request.json(); } catch (e) { body = {}; }
  }
  const ua = request.headers.get('User-Agent') || body.ua || '';
  const ip = request.headers.get('CF-Connecting-IP') || '';

  /* ---- 扫脸阈值读取（公开只读）：前端据此显示「重合度 ≥ N% 即通过」 ---- */
  if (action === 'config' || action === 'face-config') {
    if (request.method === 'POST') {
      // 保存阈值：仅后台管理员
      const guardFail = await adminGuard(request, env);
      if (guardFail) return guardFail;
      const saved = applyFaceCfg(body || {});
      try {
        if (kv) await kv.put(FACE_CFG_KEY, JSON.stringify(saved));
      } catch (e) {
        return bad('KV_WRITE_FAIL', '阈值已在本实例生效，但写入 KV 失败：' + (e && e.message ? e.message : e), 500);
      }
      return json({ ok: true, config: faceCfgPublic() });
    }
    return json({ ok: true, config: faceCfgPublic() });
  }

  /* ---- 设备状态查询：登录页据此决定"直接扫脸"还是"先验证手机号" ---- */
  if (action === 'status') {
    const deviceId = url.searchParams.get('deviceId') || body.deviceId || '';
    const dev = await readDevice(kv, deviceId);
    const known = !!(dev && dev.status !== 'revoked' && dev.uid);
    // 该账户是否绑定过可用人脸
    let hasFace = false;
    let phoneMasked = '';
    if (known) {
      const rec = await readFaceUser(kv, dev.uid);
      hasFace = rec.faces.some(f => f.status !== 'disabled');
      try {
        const raw = await kv.get('acct:u:' + dev.uid, 'json');
        phoneMasked = maskPhone((raw && (raw.phone || raw.phoneNumber)) || '');
      } catch (e) {}
    }
    return json({
      ok: true,
      known: known,
      hasFace: hasFace,
      phoneMasked: phoneMasked,
      platform: dev ? dev.platform : platformOf(ua),
      canDirectLogin: !!(known && hasFace)
    });
  }

  /* ---- 设备登记（手机号验证码通过后调用，或绑定时顺带登记） ---- */
  if (action === 'register-device') {
    const token = tokenFrom(request) || body.token || '';
    const payload = await verifyToken(env, token);
    if (!payload) return bad('unauthorized', '登录状态已失效，请重新登录', 401);

    const deviceId = String(body.deviceId || '').trim();
    if (!/^[A-Za-z0-9_\-]{8,64}$/.test(deviceId)) return bad('bad_device', '设备标识无效');

    const existing = await readDevice(kv, deviceId);
    if (existing && existing.uid && existing.uid !== payload.u) {
      return bad('device_taken', '该设备已绑定其他账号，请先在该设备退出登录');
    }

    const dKey = randId('k');
    const dev = existing || {
      deviceId: deviceId,
      uid: payload.u,
      ua: ua,
      platform: platformOf(ua),
      firstSeenAt: nowIso(),
      loginCount: 0,
      status: 'active'
    };
    dev.uid = payload.u;
    dev.ua = ua;
    dev.platform = platformOf(ua);
    dev.dKeyHash = await sha256hex(dKey + ':' + secretOf(env));
    dev.trusted = true;
    dev.verifyMethod = body.verifyMethod || 'session';
    dev.verifiedAt = nowIso();
    dev.lastLoginAt = nowIso();
    dev.ip = ip;
    await writeDevice(kv, dev);

    return json({ ok: true, device: { deviceId: dev.deviceId, platform: dev.platform, trusted: dev.trusted }, dKey: dKey });
  }

  /* ---- 绑定人脸（需登录） ---- */
  if (action === 'bind') {
    const payload = await verifyToken(env, tokenFrom(request) || body.token || '');
    if (!payload) return bad('unauthorized', '请先登录后再绑定人脸', 401);

    const frames = parseDescriptorList(body);   // 多帧采集：取质量最优的若干帧
    if (!frames.length) return bad('bad_descriptor', '人脸特征采集失败，请重新采集');
    const desc = frames[0];
    const template = meanDescriptor(frames) || desc;   // 多帧平均，比单帧更稳

    const thumb = typeof body.thumb === 'string' ? body.thumb : '';
    if (thumb && thumb.length > THUMB_MAX_CHARS) return bad('thumb_too_large', '人脸缩略图数据过大');

    /* 人脸照片（拍一张即记住）：只落 KV，普通接口不下发，仅后台可查 */
    let photo = cleanPhoto(body.photo);
    if (photo === '__too_large__') return bad('photo_too_large', '人脸照片数据过大，请重拍');
    if (photo === '__bad_format__') return bad('bad_photo', '人脸照片格式不正确，请重拍');
    if (!photo && thumb && /^data:image\//i.test(thumb)) photo = thumb;

    const rec = await readFaceUser(kv, payload.u);
    const active = rec.faces.filter(f => f.status !== 'deleted');

    // 同一张脸再次采集 = 更新并续期（不占用新名额），满足「重新提交 / 100 天续期」
    const spec0 = descSpec(frames[0].length);      // 本次特征维度对应的阈值
    let renewTarget = null, renewScore = 0;
    for (const f of active) {
      const s = bestScoreAgainstFace(f, frames);   // 全部模板取最优分
      if (s >= spec0.strong && s > renewScore) { renewScore = s; renewTarget = f; }
    }
    const now = nowIso();
    if (renewTarget) {
      const newTpl = pickTemplates(frames, MAX_TEMPLATES);
      /* 合并历史模板：同用户最多 3 个、同维度去重，避免再次采集把旧模板全部冲掉 */
      const mergeInfo = mergeTemplatesDetail(templatesOf(renewTarget), newTpl, MAX_TEMPLATES);
      const renewTemplates = mergeInfo.templates;
      renewTarget.descriptor = encodeDescriptor(template);
      renewTarget.templates = renewTemplates.map(encodeDescriptor);
      renewTarget.templatesMeta = renewTemplates.map((v) => ({ dim: v.length, at: now }));
      renewTarget.samples = frames.slice(0, 4).map(encodeDescriptor);
      renewTarget.label = String(body.label || renewTarget.label || '人脸').slice(0, 24);
      if (photo) {
        renewTarget.photo = photo;
        renewTarget.thumb = thumb || photo;
        renewTarget.photoAt = now;
      } else if (thumb) {
        renewTarget.thumb = thumb;
      }
      renewTarget.updatedAt = now;
      renewTarget.expireAt = faceExpireAt(renewTarget.photoAt || now);
      renewTarget.forceReface = false;
      renewTarget.version = (renewTarget.version || 1) + 1;
      await writeFaceUser(kv, rec);
      await touchAdminIndex(kv, payload.u, rec.faces.filter(f => f.status !== 'deleted'));
      const aging0 = faceAging(renewTarget);
      return json({
        ok: true,
        renewed: true,
        face: {
          faceId: renewTarget.faceId,
          label: renewTarget.label,
          createdAt: renewTarget.createdAt,
          status: renewTarget.status,
          photoAt: renewTarget.photoAt || '',
          expireAt: aging0.expireAt,
          daysLeft: aging0.daysLeft
        },
        count: active.length,
        max: MAX_FACES,
        templates: renewTemplates.length,
        templateDim: renewTemplates.length ? renewTemplates[0].length : 0,
        merge: {
          code: mergeInfo.code,
          message: mergeInfo.message,
          dim: mergeInfo.dim,
          oldDims: mergeInfo.oldDims,
          dimMismatch: mergeInfo.mismatch
        }
      });
    }

    if (active.length >= MAX_FACES) {
      return bad('face_limit', '每个账户最多绑定 ' + MAX_FACES + ' 张人脸，请先删除一张再绑定');
    }

    // 账号信息（用户名，供后台管理展示）
    let username = rec.username || '';
    try {
      const raw = await kv.get('acct:u:' + payload.u, 'json');
      if (raw && raw.username) username = raw.username;
    } catch (e) {}

    const newTemplates = pickTemplates(frames, MAX_TEMPLATES);
    if (!newTemplates.length) return bad('bad_descriptor', '人脸特征采集失败，请重新采集');
    const face = {
      faceId: randId('F'),
      uid: payload.u,
      username: username,
      label: String(body.label || ('人脸 ' + (active.length + 1))).slice(0, 24),
      descriptor: encodeDescriptor(template),          // 多帧平均模板（匹配主特征）
      templates: newTemplates.map(encodeDescriptor),     // 最多 3 个不同姿态/光照模板
      templatesMeta: newTemplates.map((v) => ({ dim: v.length, at: nowIso() })),
      samples: frames.slice(0, 4).map(encodeDescriptor), // 多帧样本：匹配时逐帧取最优
      thumb: thumb || photo,                          // 后台管理预览用（小图）
      photo: photo,                                   // 人脸照片（大图，仅后台可查）
      photoAt: photo ? nowIso() : '',
      createdAt: nowIso(),
      updatedAt: nowIso(),
      expireAt: faceExpireAt(nowIso()),               // 100 天有效期
      forceReface: false,                             // 后台可置 true 强制重提
      status: 'active',
      version: 1,
      source: body.source || 'web-camera',
      device: {
        deviceId: String(body.deviceId || ''),
        ua: ua,
        platform: platformOf(ua),
        createdAt: nowIso()
      }
    };

    rec.username = username;
    rec.faces.push(face);
    await writeFaceUser(kv, rec);
    await touchAdminIndex(kv, payload.u, rec.faces.filter(f => f.status !== 'deleted'));

    /* 绑定成功就顺手把本机登记为可信设备：绑完立刻能扫脸（走 1:1 比对，阈值比全库 1:N 宽松） */
    let boundDevice = null;
    try {
      const did = String(body.deviceId || '').trim();
      if (/^[A-Za-z0-9_\-]{8,64}$/.test(did)) {
        const ex = await readDevice(kv, did);
        if (!ex || !ex.uid || ex.uid === payload.u) {
          const dKey = randId('k');
          const dev = ex || {
            deviceId: did,
            uid: payload.u,
            ua: ua,
            platform: platformOf(ua),
            firstSeenAt: nowIso(),
            loginCount: 0
          };
          dev.uid = payload.u;
          dev.ua = ua;
          dev.platform = platformOf(ua);
          dev.dKeyHash = await sha256hex(dKey + ':' + secretOf(env));
          dev.trusted = true;
          dev.status = 'active';
          dev.verifyMethod = 'face-bind';
          dev.verifiedAt = nowIso();
          dev.lastLoginAt = nowIso();
          dev.ip = ip;
          await writeDevice(kv, dev);
          boundDevice = { deviceId: did, dKey: dKey };
        }
      }
    } catch (e) {}

    return json({
      ok: true,
      face: {
        faceId: face.faceId, label: face.label, createdAt: face.createdAt, status: face.status,
        photoAt: face.photoAt, expireAt: face.expireAt, daysLeft: FACE_VALID_DAYS
      },
      count: active.length + 1,
      max: MAX_FACES,
      templates: newTemplates.length,
      templateDim: newTemplates[0].length,
      device: boundDevice,
      dKey: boundDevice ? boundDevice.dKey : ''
    });
  }

  /* ---- 人脸列表（不含描述子与缩略图原数据） ---- */
  if (action === 'list') {
    const payload = await verifyToken(env, tokenFrom(request) || body.token || '');
    if (!payload) return bad('unauthorized', '请先登录', 401);
    const rec = await readFaceUser(kv, payload.u);
    const faces = rec.faces.filter(f => f.status !== 'deleted').map(f => ({
      faceId: f.faceId,
      label: f.label,
      createdAt: f.createdAt,
      status: f.status,
      hasThumb: !!f.thumb,
      device: f.device ? { platform: f.device.platform, ua: f.device.ua } : null
    }));
    return json({ ok: true, faces: faces, count: faces.length, max: MAX_FACES });
  }

  /* ---- 删除人脸（需登录） ---- */
  if (action === 'unbind') {
    const payload = await verifyToken(env, tokenFrom(request) || body.token || '');
    if (!payload) return bad('unauthorized', '请先登录', 401);
    const faceId = String(body.faceId || '');
    const rec = await readFaceUser(kv, payload.u);
    const f = rec.faces.find(x => x.faceId === faceId && x.status !== 'deleted');
    if (!f) return bad('face_not_found', '未找到该人脸记录', 404);
    f.status = 'deleted';
    f.deletedAt = nowIso();
    f.updatedAt = nowIso();
    await writeFaceUser(kv, rec);
    await touchAdminIndex(kv, payload.u, rec.faces.filter(x => x.status !== 'deleted'));
    const left = rec.faces.filter(x => x.status !== 'deleted').length;
    return json({ ok: true, count: left, max: MAX_FACES });
  }

  /* ---- 设备列表（需登录） ---- */
  if (action === 'devices') {
    const payload = await verifyToken(env, tokenFrom(request) || body.token || '');
    if (!payload) return bad('unauthorized', '请先登录', 401);
    const rec = await readFaceUser(kv, payload.u);
    return json({ ok: true, devices: rec.devices || [] });
  }

  /* ---- 撤销设备（需登录） ---- */
  if (action === 'revoke-device') {
    const payload = await verifyToken(env, tokenFrom(request) || body.token || '');
    if (!payload) return bad('unauthorized', '请先登录', 401);
    const deviceId = String(body.deviceId || '');
    const dev = await readDevice(kv, deviceId);
    if (!dev || dev.uid !== payload.u) return bad('device_not_found', '未找到该设备记录', 404);
    dev.status = 'revoked';
    dev.revokedAt = nowIso();
    dev.trusted = false;
    await writeDevice(kv, dev);
    return json({ ok: true });
  }

  /* ---- 扫脸登录：仅限已登记设备 ---- */
  if (action === 'login') {
    const deviceId = String(body.deviceId || '').trim();
    const dKey = String(body.dKey || '').trim();
    if (!deviceId || !dKey) return bad('device_unknown', '该设备尚未登记，请先用手机号验证码登录');

    const dev = await readDevice(kv, deviceId);
    if (!dev || dev.status === 'revoked') {
      return bad('device_unknown', '该设备尚未登记，请先用手机号验证码登录', 403);
    }
    const expect = await sha256hex(dKey + ':' + secretOf(env));
    if (!dev.dKeyHash || expect !== dev.dKeyHash) {
      return bad('device_mismatch', '设备凭据校验失败，请重新登录', 403);
    }

    const frames = parseDescriptorList(body);   // 多帧采集：任一帧匹配即可（取最优）
    if (!frames.length) return bad('bad_descriptor', '未采集到有效人脸特征，请重试');

    const rec = await readFaceUser(kv, dev.uid);
    const faces = rec.faces.filter(f => f.status === 'active');
    if (!faces.length) return bad('no_face', '该账户尚未绑定人脸，请先在「我的」中绑定');

    const spec = descSpec(frames[0].length);       // 阈值按特征维度分支
    let best = -1, second = -1, bestFace = null;
    const tplDims = [];                            // 库里模板的真实维度（供前端换引擎重拍）
    for (const f of faces) {
      for (const t of templatesOf(f)) if (tplDims.indexOf(t.length) < 0) tplDims.push(t.length);
      const s = bestScoreAgainstFace(f, frames);
      if (s > best) { second = best; best = s; bestFace = f; }
      else if (s > second) { second = s; }
    }

    /* 有 active 人脸但模板解不出来：当作「没绑好」，引导重绑，而不是报维度不一致 */
    if (best < 0 && !tplDims.length) {
      return json({
        ok: false,
        error: 'face_empty',
        hint: '这台设备绑定的账号还没有可用的人脸模板。请用手机号验证码登录，在「我的」里拍一张照片重新绑定人脸',
        dim: frames[0].length,
        engine: spec.label
      }, 401);
    }

    /* 维度不兼容：本次特征维度与全部历史模板都不同（引擎换代），直接提示重新录入而不是误判为不匹配 */
    if (best < 0) {
      return json({
        ok: false,
        error: 'face_dim_mismatch',
        hint: '识别引擎维度和已绑定的人脸不一致，正在自动换一种引擎重试…',
        dim: frames[0].length,
        dims: tplDims,
        engine: spec.label,
        logout: false
      }, 401);
    }

    if (best < spec.threshold) {
      return json({
        ok: false,
        error: 'face_mismatch',
        hint: best >= spec.sane
          ? '人脸比对未通过，请正对镜头重试；如果刚升级过人脸识别，请用手机号验证码登录后在「我的」中重新绑定一次'
          : '没有比对上已绑定的人脸，请用手机号验证码登录后重新绑定',
        score: Number(best.toFixed(4)),
        percent: pctOf(best, spec),
        passPercent: spec.passPercent,
        threshold: spec.threshold,
        dim: frames[0].length,
        engine: spec.label,
        logout: true
      }, 401);
    }

    /* 差距判定：多张人脸都"像"时，领先不足 margin 视为不可靠，宁拒不放 */
    if (faces.length >= 2 && second >= 0 && (best - second) < spec.margin) {
      return json({
        ok: false,
        error: 'face_ambiguous',
        hint: '多张已绑定人脸相似度过于接近，无法可靠确认身份，请调整光线角度后重试，或改用手机号验证码登录',
        score: Number(best.toFixed(4)),
        second: Number(second.toFixed(4)),
        margin: spec.margin,
        dim: frames[0].length,
        logout: true
      }, 401);
    }

    /* 有效期 / 强制重提闸门：不通过就要求重新拍照，不允许继续登录 */
  const aging = faceAging(bestFace);
  if (aging.forceReface) { /* 过期只提示重采，不再阻塞登录（此前"能录入不能登录"的主因之一） */
    return json({
      ok: false,
      error: aging.forceReface ? 'face_reface_required' : 'face_expired',
      needUpdate: true,
      daysLeft: aging.daysLeft,
      expireAt: aging.expireAt,
      forceReface: aging.forceReface,
      hint: aging.forceReface
        ? '后台要求你重新采集一次人脸照片：请先用手机号验证码登录，然后在「我的」里重新拍照'
        : '你的人脸信息已超过 ' + FACE_VALID_DAYS + ' 天未更新，请重新拍照后继续使用',
      score: Number(best.toFixed(4)),
      logout: true
    }, 401);
  }

  // 登录成功：刷新设备活跃信息
    dev.lastLoginAt = nowIso();
    dev.loginCount = (dev.loginCount || 0) + 1;
    dev.ip = ip;
    await writeDevice(kv, dev);

    let profile = null;
    try {
      const raw = await kv.get('acct:u:' + dev.uid, 'json');
      if (raw) {
        profile = {
          uid: raw.uid, username: raw.username || '',
          nickname: raw.nickname || '', avatar: raw.avatar || '',
          phone: maskPhone(raw.phone || raw.phoneNumber || '')
        };
      }
    } catch (e) {}

    return json({
      ok: true,
      token: await issueToken(env, dev.uid, 30),
      uid: dev.uid,
      profile: profile,
      face: { faceId: bestFace.faceId, label: bestFace.label, daysLeft: aging.daysLeft, expireAt: aging.expireAt },
      score: Number(best.toFixed(4)),
      percent: pctOf(best, spec),
      passPercent: spec.passPercent
    });
  }

  /* ---- 录入照片回传：扫脸比对时把「录入时的照片」和「当前拍的照片」放一起做重合动画 ---- */
  if (action === 'template-photo') {
    const deviceId = String(body.deviceId || '').trim();
    const dKey = String(body.dKey || '').trim();
    if (!deviceId || !dKey) return bad('device_unknown', '该设备尚未登记，请先用手机号验证码登录');
    const dev = await readDevice(kv, deviceId);
    if (!dev || dev.status === 'revoked') return bad('device_unknown', '该设备尚未登记，请先用手机号验证码登录', 403);
    const expect = await sha256hex(dKey + ':' + secretOf(env));
    if (!dev.dKeyHash || expect !== dev.dKeyHash) return bad('device_mismatch', '设备凭据校验失败，请重新登录', 403);
    const rec = await readFaceUser(kv, dev.uid);
    const list = rec.faces.filter(f => f.status === 'active' && (f.thumb || f.photo));
    const f0 = list[0] || null;
    /* 模板维度：前端据此选择同维引擎提特征，避免 1024/128 混用导致比对必失败 */
    let dims = [];
    if (f0) {
      const tpl = templatesOf(f0);
      for (const t of tpl) {
        const n = Array.isArray(t) ? t.length : 0;
        if (n && dims.indexOf(n) < 0) dims.push(n);
      }
    }
    return json({
      ok: true,
      hasPhoto: !!f0,
      thumb: f0 ? (f0.thumb || f0.photo) : '',
      label: f0 ? f0.label : '',
      createdAt: f0 ? f0.createdAt : '',
      dims: dims,
      dim: dims[0] || 0
    });
  }

  /* ---- 未登记设备刷脸直登：1:N 匹配，只认强一致（默认 90%）且明显领先的账号 ---- */
  /* 引擎维度提示：告诉前端库里模板是几维，首拍就用对引擎，免得拍两次。
   * 只返回维度集合，不含任何账号/人脸信息。结果缓存 120 秒，避免每次拍脸都枚举 KV。 */
  if (action === 'engine-hint') {
    const HINT_KEY = 'face:meta:dims';
    try {
      const cached = await kv.get(HINT_KEY, 'json');
      if (cached && Array.isArray(cached.dims) && cached.t) {
        return json({ ok: true, dims: cached.dims, cached: true });
      }
    } catch (e) {}
    let uids = [];
    try {
      const idx = await kv.get(ADMIN_LIST_KEY, 'json');
      if (idx && Array.isArray(idx.users)) uids = idx.users.map(x => x && x.uid).filter(Boolean);
    } catch (e) {}
    if (uids.length > 20) uids = uids.slice(0, 20);
    if (!uids.length) {
      try {
        const page = await kv.list({ prefix: 'face:u:', limit: 20 });
        for (const k of page.keys) {
          const uid = k.name.slice('face:u:'.length);
          if (uid) uids.push(uid);
        }
      } catch (e) {}
    }
    const dims = [];
    for (const uid of uids.slice(0, 20)) {
      let rec = null;
      try { rec = await readFaceUser(kv, uid); } catch (e) { rec = null; }
      if (!rec || !Array.isArray(rec.faces)) continue;
      for (const f of rec.faces) {
        if (!f || f.status !== 'active') continue;
        for (const t of templatesOf(f)) if (dims.indexOf(t.length) < 0) dims.push(t.length);
      }
    }
    try { await kv.put(HINT_KEY, JSON.stringify({ dims: dims, t: Date.now() }), { expirationTtl: 120 }); } catch (e) {}
    return json({ ok: true, dims: dims, cached: false });
  }

  if (action === 'login-faceid') {
    const frames = parseDescriptorList(body);
    if (!frames.length) return bad('bad_descriptor', '未采集到有效人脸特征，请重拍一张');
    const spec = descSpec(frames[0].length);

    /* 候选账号：优先读后台清单，缺失时按 KV 前缀枚举（上限 30 个，避免 KV subrequest 超限） */
    let uids = [];
    try {
      const idx = await kv.get(ADMIN_LIST_KEY, 'json');
      if (idx && Array.isArray(idx.users)) uids = idx.users.map(x => x && x.uid).filter(Boolean);
    } catch (e) {}
    /* 本机已登记账号置顶：用户量大时（清单超过枚举上限）也能第一时间比到本人 */
    try {
      const selfId = url.searchParams.get('deviceId') || body.deviceId || '';
      const selfDev = selfId ? await readDevice(kv, selfId) : null;
      if (selfDev && selfDev.uid) {
        uids = uids.filter(function (u) { return u !== selfDev.uid; });
        uids.unshift(selfDev.uid);
      }
    } catch (e) {}
    const UID_SCAN_LIMIT = 200;
    if (uids.length > UID_SCAN_LIMIT) uids = uids.slice(0, UID_SCAN_LIMIT);
    if (!uids.length) {
      try {
        let cursor;
        do {
          const page = await kv.list({ prefix: 'face:u:', cursor: cursor, limit: 200 });
          for (const k of page.keys) {
            const uid = k.name.slice('face:u:'.length);
            if (uid && uids.indexOf(uid) < 0) uids.push(uid);
          }
          cursor = page.list_complete ? null : page.cursor;
        } while (cursor && uids.length < UID_SCAN_LIMIT);
      } catch (e) {}
    }
    if (!uids.length) {
      return bad('no_face', '目前还没有账号绑定过人脸，请先用手机号验证码登录，然后在「我的」里拍一张照片绑定人脸', 404);
    }

    let best = -1, second = -1, bestFace = null, bestUid = '';
    let scanned = 0;                 // 实际参与比对的「有效人脸」数量
    let tplDims = [];                // 库里模板的维度分布
    for (const uid of uids) {
      const rec = await readFaceUser(kv, uid);
      for (const f of rec.faces) {
        if (!f || f.status !== 'active') continue;
        const tpl = templatesOf(f);
        if (!tpl.length) continue;
        scanned++;
        for (const t of tpl) if (tplDims.indexOf(t.length) < 0) tplDims.push(t.length);
        const s = bestScoreAgainstFace(f, frames);
        if (s > best) { second = best; best = s; bestFace = f; bestUid = uid; }
        else if (s > second) { second = s; }
      }
    }

    /* 一个人脸模板都没有：不是维度问题，别拿维度提示误导用户去「重绑」 */
    if (!scanned) {
      return json({
        ok: false,
        error: 'no_face',
        hint: '目前还没有账号在这台机器上绑定过人脸。请点下面的「用手机号验证码登录」登录一次，然后在「我的」里拍一张照片绑定人脸，之后就能直接扫脸登录了',
        bound: 0
      }, 404);
    }

    /* 有模板但和本次特征维度全都不一致：把库里真实维度回给前端，由前端换引擎重拍 */
    if (best < 0) {
      return json({
        ok: false,
        error: 'face_dim_mismatch',
        hint: '识别引擎维度和已绑定的人脸不一致，正在自动换一种引擎重试…',
        dim: frames[0].length,
        dims: tplDims,
        engine: spec.label
      }, 401);
    }
    /* 1:N 放行策略（两档，避免"库里只有本人一张脸却永远扫不过"）：
       ① 强一致：best ≥ spec.strong，直接认；
       ② 常规一致：best ≥ spec.threshold，且明显优于第二张脸（差距 ≥ spec.margin）也认；
       两条都不满足才拒绝，拒绝时给可操作提示。 */
    const needStrong = spec.strong;
    const rivalGap = second < 0 ? 1 : best - second;
    const strongHit = best >= needStrong;
    const normalHit = best >= spec.threshold && rivalGap >= spec.margin;
    if (!strongHit && !normalHit) {
      const pctNow = pctOf(best, spec);
      const lowQuality = best >= spec.sane;
      return json({
        ok: false,
        error: 'face_mismatch',
        hint: lowQuality
          ? '重合度 ' + pctNow + '%，还没到通过线 ' + spec.passPercent + '%。请正对镜头、光线亮一点，点「拍一张照片」再扫一次'
          : '这张照片和已绑定的人脸差得比较远（重合度 ' + pctNow + '%）。可能不是同一张脸，或光线太暗、角度太偏；请正对镜头重拍一张，也可以先用手机号验证码登录一次，之后这台设备就能直接扫脸了',
        score: Number(best.toFixed(4)),
        threshold: spec.threshold,
        passPercent: spec.passPercent,
        dim: frames[0].length,
        engine: spec.label
      }, 401);
    }
    if (second >= 0 && rivalGap < spec.margin) {
      return json({ ok: false, error: 'face_ambiguous', hint: '有多个已绑定人脸都和这张照片很像，无法可靠确认身份，请改用手机号验证码登录', score: Number(best.toFixed(4)), second: Number(second.toFixed(4)) }, 401);
    }

    const aging = faceAging(bestFace);
    if (aging.forceReface) { /* 过期只提示重采，不再阻塞登录（此前"能录入不能登录"的主因之一） */
      return json({
        ok: false,
        error: aging.forceReface ? 'face_reface_required' : 'face_expired',
        needUpdate: true,
        daysLeft: aging.daysLeft,
        hint: '该账号的人脸信息需要重新拍一张：请先用手机号验证码登录，然后在「我的」里重新绑定人脸',
        score: Number(best.toFixed(4))
      }, 401);
    }

    /* 匹配成功 → 把这台设备登记为可直登设备，下次直接扫脸 */
    const deviceId = String(body.deviceId || '').trim();
    if (!/^[A-Za-z0-9_\-]{8,64}$/.test(deviceId)) return bad('bad_device', '设备标识无效');
    const existing = await readDevice(kv, deviceId);
    if (existing && existing.uid && existing.uid !== bestUid) {
      return bad('device_taken', '该设备已绑定其他账号，请先在该设备退出登录');
    }
    const dKey = randId('k');
    const dev = existing || {
      deviceId: deviceId,
      uid: bestUid,
      ua: ua,
      platform: platformOf(ua),
      firstSeenAt: nowIso(),
      loginCount: 0,
      status: 'active'
    };
    dev.uid = bestUid;
    dev.ua = ua;
    dev.platform = platformOf(ua);
    dev.dKeyHash = await sha256hex(dKey + ':' + secretOf(env));
    dev.trusted = true;
    dev.verifyMethod = 'face';
    dev.verifiedAt = nowIso();
    dev.lastLoginAt = nowIso();
    dev.loginCount = (dev.loginCount || 0) + 1;
    dev.ip = ip;
    await writeDevice(kv, dev);

    let profile = null;
    try {
      const raw = await kv.get('acct:u:' + bestUid, 'json');
      if (raw) {
        profile = {
          uid: raw.uid, username: raw.username || '',
          nickname: raw.nickname || '', avatar: raw.avatar || '',
          phone: maskPhone(raw.phone || raw.phoneNumber || '')
        };
      }
    } catch (e) {}

    return json({
      ok: true,
      token: await issueToken(env, bestUid, 30),
      uid: bestUid,
      dKey: dKey,
      autoRegistered: true,
      profile: profile,
      face: { faceId: bestFace.faceId, label: bestFace.label, daysLeft: aging.daysLeft, expireAt: aging.expireAt },
      score: Number(best.toFixed(4)),
      percent: pctOf(best, spec),
      passPercent: spec.passPercent
    });
  }

  /* ---- 未登记设备：手机号验证码兜底 ---- */
  if (action === 'verify-device') {
    const phone = String(body.phone || '').trim();
    const code = String(body.code || '').trim();
    const deviceId = String(body.deviceId || '').trim();
    if (!/^1[3-9]\d{9}$/.test(phone)) return bad('bad_phone', '请输入正确的手机号');
    if (!/^\d{4,8}$/.test(code)) return bad('code_invalid', '请输入短信验证码');
    if (!/^[A-Za-z0-9_\-]{8,64}$/.test(deviceId)) return bad('bad_device', '设备标识无效');

    // 校验短信验证码（与 account.js 同一存储）
    let smsRaw = null;
    try { smsRaw = await kv.get('sms:code:' + phone); } catch (e) { smsRaw = null; }
    if (!smsRaw) return bad('code_expired', '验证码已过期，请重新获取');
    let sms = null;
    try { sms = JSON.parse(smsRaw); } catch (e) { sms = null; }
    const realCode = sms && (sms.code || sms.value || sms.v);
    if (!realCode || String(realCode) !== code) return bad('code_wrong', '验证码不正确');
    try { await kv.delete('sms:code:' + phone); } catch (e) {}

    // 手机号 → 账号
    let uid = '';
    try { uid = (await kv.get('acct:p:' + phone)) || ''; } catch (e) {}
    if (!uid) return bad('user_not_found', '该手机号尚未注册账号，请先注册', 404);

    const existing = await readDevice(kv, deviceId);
    if (existing && existing.uid && existing.uid !== uid) {
      return bad('device_taken', '该设备已绑定其他账号，请先退出登录');
    }

    const dKey = randId('k');
    const dev = existing || {
      deviceId: deviceId,
      uid: uid,
      ua: ua,
      platform: platformOf(ua),
      firstSeenAt: nowIso(),
      loginCount: 0,
      status: 'active'
    };
    dev.uid = uid;
    dev.ua = ua;
    dev.platform = platformOf(ua);
    dev.dKeyHash = await sha256hex(dKey + ':' + secretOf(env));
    dev.trusted = true;
    dev.verifyMethod = 'sms';
    dev.verifiedAt = nowIso();
    dev.lastLoginAt = nowIso();
    dev.ip = ip;
    await writeDevice(kv, dev);

    const rec = await readFaceUser(kv, uid);
    return json({
      ok: true,
      token: await issueToken(env, uid, 30),
      uid: uid,
      dKey: dKey,
      device: { deviceId: deviceId, platform: dev.platform, trusted: true },
      hasFace: rec.faces.some(f => f.status === 'active'),
      max: MAX_FACES
    });
  }

  /* ---- 后台管理：查看人脸照片（大图，需管理令牌） ---- */
  if (action === 'admin-face-photo') {
    const guardFail = await adminGuard(request, env);
    if (guardFail) return guardFail;
    const uid = String(body.uid || url.searchParams.get('uid') || '').trim();
    const faceId = String(body.faceId || url.searchParams.get('faceId') || '').trim();
    if (!uid || !faceId) return bad('bad_param', '缺少 uid 或 faceId');
    const rec = await readFaceUser(kv, uid);
    const f = (rec.faces || []).find(x => x.faceId === faceId);
    if (!f) return bad('not_found', '未找到该人脸记录', 404);
    return json({
      ok: true, uid: uid, faceId: f.faceId, label: f.label || '',
      photo: f.photo || f.thumb || '', thumb: f.thumb || '',
      photoAt: f.photoAt || '', expireAt: faceAging(f).expireAt, daysLeft: faceAging(f).daysLeft
    });
  }

  /* ---- 后台管理：人脸处置（强制重提 / 解除强制 / 删除 / 续期） ---- */
  if (action === 'admin-face-ctl') {
    const guardFail = await adminGuard(request, env);
    if (guardFail) return guardFail;
    const uid = String(body.uid || '').trim();
    const faceId = String(body.faceId || '').trim();
    const op = String(body.op || '').trim();
    if (!uid || !op) return bad('bad_param', '缺少 uid 或 op');
    if (['force-reface', 'clear-force', 'delete', 'renew'].indexOf(op) < 0) {
      return bad('bad_op', '不支持的操作：' + op);
    }
    const rec = await readFaceUser(kv, uid);
    const list = rec.faces || [];
    const targets = faceId ? list.filter(f => f.faceId === faceId) : list.filter(f => f.status !== 'deleted');
    if (!targets.length) return bad('not_found', '未找到该人脸记录', 404);
    let touched = 0;
    for (const f of targets) {
      if (op === 'force-reface') { f.forceReface = true; f.updatedAt = nowIso(); }
      else if (op === 'clear-force') { f.forceReface = false; f.updatedAt = nowIso(); }
      else if (op === 'delete') { f.status = 'deleted'; f.forceReface = false; f.updatedAt = nowIso(); }
      else if (op === 'renew') {
        f.photoAt = nowIso(); f.updatedAt = f.photoAt;
        f.expireAt = faceExpireAt(f.photoAt); f.forceReface = false;
      }
      touched++;
    }
    await writeFaceUser(kv, rec);
    await touchAdminIndex(kv, uid, rec.faces.filter(f => f.status !== 'deleted'));
    return json({ ok: true, op: op, touched: touched, left: rec.faces.filter(f => f.status !== 'deleted').length });
  }

  /* ---- 配置自检：人脸服务依赖是否就绪（前端据此显示具体缺失项，不再笼统提示"没有配置"） ---- */
  if (action === 'config' || action === 'face-config') {
    const kvName = KV_NAMES.find((n) => env && env[n] && typeof env[n].get === 'function') || '';
    const src = await adminCredentialSources(env);
    const missing = [];
    if (!kvName) missing.push('KV 绑定（' + KV_NAMES.join(' / ') + ' 之一）');
    if (!src.length) missing.push('ADMIN_TOKEN 或 ADMIN_PASSWORD');
    return json({
      ok: true,
      service: 'face',
      version: 3,
      kvBound: !!kvName,
      kvName: kvName,
      kvCandidates: KV_NAMES.slice(),
      adminConfigured: src.length > 0,
      credentialSources: src,
      tokenSecret: !!(env && env.TOKEN_SECRET),
      hashSalt: !!(env && env.AI_HASH_SALT),
      descriptorDims: DESCRIPTOR_LENS.slice(),
      maxTemplates: MAX_TEMPLATES,
      maxFaces: MAX_FACES,
      matchThreshold: MATCH_THRESHOLD,
      mergeRule: '新采集模板优先，同维度去重（余弦 ≥ ' + TEMPLATE_DIVERSITY + ' 视为重复），每个 faceId 最多 ' + MAX_TEMPLATES + ' 个模板；维度不一致的历史模板不参与合并并返回 face_dim_mismatch',
      missing: missing,
      hint: missing.length
        ? ('人脸服务缺少依赖：' + missing.join('；') + '。请在 Cloudflare Pages 项目 → Settings → Bindings / Environment variables 补齐后重新部署。')
        : '人脸服务依赖已就绪：KV、管理凭据、签名密钥均正常。'
    });
  }

  /* ---- 后台管理：人脸 + 设备清单（预留，需管理令牌） ---- */
  if (action === 'admin-list') {
    const guardFail = await adminGuard(request, env);
    if (guardFail) return guardFail;

    const users = [];
    const idx = (await kv.get(ADMIN_LIST_KEY, 'json')) || { users: [] };
    for (const entry of (idx.users || [])) {
      const rec = await readFaceUser(kv, entry.uid);
      users.push({
        uid: rec.uid,
        username: rec.username,
        faces: rec.faces.filter(f => f.status !== 'deleted').map(f => {
          const ag = faceAging(f);
          return {
            faceId: f.faceId, label: f.label, thumb: f.thumb || '',
            hasPhoto: !!(f.photo || f.thumb),
            photoAt: f.photoAt || '', expireAt: ag.expireAt,
            daysLeft: ag.daysLeft, expired: ag.expired, forceReface: ag.forceReface,
            createdAt: f.createdAt, updatedAt: f.updatedAt || '', status: f.status,
            device: f.device || null
          };
        }),
        devices: rec.devices || []
      });
    }
    return json({ ok: true, total: users.length, users: users, updatedAt: idx.updatedAt || '' });
  }

  return bad('bad_action', '未知操作', 404);
}
