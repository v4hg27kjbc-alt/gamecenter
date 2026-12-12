/**
 * 每用户每日配额与流量分配（复用现有 KV 结构，不新增绑定）
 *
 * 三类硬上限（每用户 / 每天）：
 *   kv     当日 KV 读写次数（云端存储消耗）
 *   op     当日操作次数（AI 请求 / 保存等业务动作）
 *   quota  当日额度（问答、生成等计量单位）
 *
 * 配置层级（后者覆盖前者）：
 *   1) 代码内置默认值
 *   2) 环境变量 USER_DAILY_KV / USER_DAILY_OPS / USER_DAILY_QUOTA / DAILY_TRAFFIC_TOTAL / PAID_MULTIPLIER
 *   3) 后台写入的默认值（KV: uq:def）
 *   4) 单用户覆盖值（KV: uq:ovr:<uid>）
 *   5) 券加流量（KV: uq:bonus:<uid>:<day>，随当天有效）
 *
 * 存储键：
 *   uq:def                    默认值与流量池配置
 *   uq:ovr:<uid>              单用户覆盖 { kv, op, quota, paid }
 *   uq:use:<uid>:<yyyymmdd>   当日用量 { kv, op, quota }
 *   uq:act:<yyyymmdd>         当日活跃用户列表（用于流量平均分配）
 *   uq:bonus:<uid>:<yyyymmdd> 当日券加流量
 *   uq:cp:<code>              券核销记录 { uid, at, source, amount }（一次性）
 *
 * 设计约束：所有超限判断都在写入前完成（先查后写，禁止先写后判）。
 */

const KV_NAMES = ['AI_RATE_KV', 'NEWS_KV', 'SMS_KV'];
const PREFIX = 'uq:';
const DAY_TTL = 60 * 60 * 48;          // 当日计数保留 2 天
const ACTIVE_MAX = 2000;

const BUILTIN = {
  kv: 3000,
  op: 500,
  quota: 2000,
  trafficPool: 0,        // 0 = 不限制总量，仅按人数平均分配展示
  paidMultiplier: 3      // 付费用户倍数
};

export function kvOf(env) {
  if (!env) return null;
  for (const n of KV_NAMES) {
    if (env[n] && typeof env[n].get === 'function') return env[n];
  }
  return null;
}

export function dayKey(d) {
  const dt = d || new Date();
  const p = n => (n < 10 ? '0' + n : '' + n);
  return '' + dt.getUTCFullYear() + p(dt.getUTCMonth() + 1) + p(dt.getUTCDate());
}

function num(v, dflt) {
  const n = Number(v);
  return isFinite(n) && n >= 0 ? Math.floor(n) : dflt;
}

async function kvGetJson(kv, key) {
  if (!kv) return null;
  try {
    const raw = await kv.get(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

async function kvPutJson(kv, key, obj, ttl) {
  if (!kv) return false;
  const body = JSON.stringify(obj);
  try {
    if (ttl) await kv.put(key, body, { expirationTtl: ttl });
    else await kv.put(key, body);
    return true;
  } catch (e) {
    try {
      await kv.put(key, body);
      return true;
    } catch (e2) {
      return false;
    }
  }
}

/* ---------- 配置读取 ---------- */

export async function defaultsOf(env) {
  const envDefaults = {
    kv: num(env && env.USER_DAILY_KV, BUILTIN.kv),
    op: num(env && env.USER_DAILY_OPS, BUILTIN.op),
    quota: num(env && env.USER_DAILY_QUOTA, BUILTIN.quota),
    trafficPool: num(env && env.DAILY_TRAFFIC_TOTAL, BUILTIN.trafficPool),
    paidMultiplier: num(env && env.PAID_MULTIPLIER, BUILTIN.paidMultiplier) || BUILTIN.paidMultiplier
  };
  const stored = await kvGetJson(kvOf(env), PREFIX + 'def');
  const out = Object.assign({}, envDefaults);
  if (stored && typeof stored === 'object') {
    ['kv', 'op', 'quota', 'trafficPool', 'paidMultiplier'].forEach(function (k) {
      if (stored[k] !== undefined && stored[k] !== null && stored[k] !== '') out[k] = num(stored[k], out[k]);
    });
  }
  return out;
}

export async function overrideOf(env, uid) {
  if (!uid) return null;
  const o = await kvGetJson(kvOf(env), PREFIX + 'ovr:' + uid);
  if (!o || typeof o !== 'object') return null;
  const out = {};
  ['kv', 'op', 'quota'].forEach(function (k) {
    if (o[k] !== undefined && o[k] !== null && o[k] !== '') out[k] = num(o[k], 0);
  });
  out.paid = !!o.paid;
  if (o.note) out.note = String(o.note).slice(0, 200);
  return out;
}

export async function limitsOf(env, uid) {
  const base = await defaultsOf(env);
  const ovr = await overrideOf(env, uid);
  const limits = { kv: base.kv, op: base.op, quota: base.quota, paid: false, source: { default: base } };
  if (ovr) {
    ['kv', 'op', 'quota'].forEach(function (k) {
      if (ovr[k] !== undefined) limits[k] = ovr[k];
    });
    limits.paid = !!ovr.paid;
    limits.source.override = ovr;
  }
  if (limits.paid && base.paidMultiplier > 1) {
    limits.kv = Math.round(limits.kv * base.paidMultiplier);
    limits.op = Math.round(limits.op * base.paidMultiplier);
    limits.quota = Math.round(limits.quota * base.paidMultiplier);
  }
  return limits;
}

/* ---------- 券加流量 ---------- */

export async function bonusOf(env, uid, day) {
  const rec = await kvGetJson(kvOf(env), PREFIX + 'bonus:' + uid + ':' + (day || dayKey()));
  if (!rec) return { kv: 0, op: 0, quota: 0, coupons: [] };
  return {
    kv: num(rec.kv, 0),
    op: num(rec.op, 0),
    quota: num(rec.quota, 0),
    coupons: Array.isArray(rec.coupons) ? rec.coupons : []
  };
}

/**
 * 券核销 + 加流量（一次性）
 * @returns {{ok:boolean, code?:string, message?:string, bonus?:object}}
 */
export async function redeemCouponTraffic(env, uid, opts) {
  const o = opts || {};
  const code = String(o.code || '').trim().toUpperCase();
  if (!uid) return { ok: false, code: 'login_required', message: '请先登录后再使用券' };
  if (!code) return { ok: false, code: 'bad_coupon', message: '券码为空' };
  const kv = kvOf(env);
  if (!kv) return { ok: false, code: 'not_configured', message: '券核销未配置：需要 KV 绑定 ' + KV_NAMES.join(' / ') + ' 之一' };

  const cpKey = PREFIX + 'cp:' + code;
  const used = await kvGetJson(kv, cpKey);
  if (used) {
    return {
      ok: false,
      code: 'coupon_used',
      message: '该券已被使用（核销时间 ' + (used.at || '未知') + '），不能重复增加流量',
      usedBy: used.uid === uid ? 'self' : 'other'
    };
  }

  const day = dayKey();
  const amount = {
    kv: num(o.kv, 0),
    op: num(o.op, 0),
    quota: num(o.quota, 0)
  };
  if (!amount.kv && !amount.op && !amount.quota) {
    return { ok: false, code: 'bad_coupon', message: '券没有配置可兑换的流量额度' };
  }

  /* 先占位核销（保证一次性），再累加流量 */
  const record = {
    uid: uid,
    code: code,
    at: new Date().toISOString(),
    source: String(o.source || 'coupon').slice(0, 60),
    amount: amount
  };
  await kvPutJson(kv, cpKey, record, 60 * 60 * 24 * 365);

  const bKey = PREFIX + 'bonus:' + uid + ':' + day;
  const cur = await bonusOf(env, uid, day);
  const next = {
    kv: cur.kv + amount.kv,
    op: cur.op + amount.op,
    quota: cur.quota + amount.quota,
    coupons: cur.coupons.concat([{ code: code, at: record.at, source: record.source, amount: amount }]).slice(-50)
  };
  await kvPutJson(kv, bKey, next, DAY_TTL);
  return { ok: true, code: 'ok', bonus: next, message: '券已核销，今日流量已增加' };
}

/* ---------- 用量与校验 ---------- */

export async function usageOf(env, uid, day) {
  const rec = await kvGetJson(kvOf(env), PREFIX + 'use:' + uid + ':' + (day || dayKey()));
  return { kv: num(rec && rec.kv, 0), op: num(rec && rec.op, 0), quota: num(rec && rec.quota, 0) };
}

async function writeUsage(env, uid, day, usage) {
  return kvPutJson(kvOf(env), PREFIX + 'use:' + uid + ':' + day, usage, DAY_TTL);
}

/** 登记当日活跃用户（用于把每日流量按用户平均分配） */
export async function touchActive(env, uid, day) {
  const kv = kvOf(env);
  if (!kv || !uid) return 0;
  const d = day || dayKey();
  const key = PREFIX + 'act:' + d;
  const list = (await kvGetJson(kv, key)) || [];
  const arr = Array.isArray(list) ? list : [];
  if (arr.indexOf(uid) < 0) {
    arr.push(uid);
    await kvPutJson(kv, key, arr.slice(-ACTIVE_MAX), DAY_TTL);
    return arr.length;
  }
  return arr.length;
}

export async function activeCount(env, day) {
  const kv = kvOf(env);
  if (!kv) return 0;
  const list = await kvGetJson(kv, PREFIX + 'act:' + (day || dayKey()));
  return Array.isArray(list) ? list.length : 0;
}

/** 每日流量池按活跃用户平均分配后的单人份额 */
export async function shareOfTraffic(env, day) {
  const base = await defaultsOf(env);
  const active = await activeCount(env, day);
  const pool = base.trafficPool;
  if (!pool) return { pool: 0, active: active, share: 0, unlimited: true };
  const n = active > 0 ? active : 1;
  return { pool: pool, active: active, share: Math.floor(pool / n), unlimited: false };
}

export function exceededText(which, limits, usage, bonus) {
  const label = { kv: 'KV 使用量', op: '操作次数', quota: '额度' }[which] || '配额';
  const limit = (limits[which] || 0) + ((bonus && bonus[which]) || 0);
  const used = (usage && usage[which]) || 0;
  return '今日' + label + '已用完（' + used + ' / ' + limit + '），请明天再试；如需更高配额可购买套餐或使用券增加流量';
}

/**
 * 校验并扣减（先判后写）
 * @param {object} env
 * @param {string} uid
 * @param {{kv?:number, op?:number, quota?:number, action?:string}} cost
 */
export async function checkAndConsume(env, uid, cost) {
  const c = cost || {};
  const addKv = num(c.kv, 0);
  const addOp = num(c.op, 0);
  const addQuota = num(c.quota, 0);
  if (!uid) {
    return { ok: false, code: 'login_required', message: '请先登录后再使用云端配额功能' };
  }
  const kv = kvOf(env);
  if (!kv) {
    return {
      ok: false,
      code: 'not_configured',
      message: '配额存储未配置：需要 KV 绑定 ' + KV_NAMES.join(' / ') + ' 之一'
    };
  }

  const day = dayKey();
  const limits = await limitsOf(env, uid);
  const bonus = await bonusOf(env, uid, day);
  const usage = await usageOf(env, uid, day);

  const eff = {
    kv: limits.kv + bonus.kv,
    op: limits.op + bonus.op,
    quota: limits.quota + bonus.quota
  };

  /* 每日流量平均分配：配置了 DAILY_TRAFFIC_TOTAL（流量池）时，免费用户当日 KV 上限
   * 收敛为「流量池 / 当日活跃用户」的人均份额；付费用户按 PAID_MULTIPLIER 提额，不参与平均收敛。
   * 流量池为 0（默认）时 unlimited，保持原有单用户上限语义不变。 */
  const traffic = await shareOfTraffic(env, day);
  if (!traffic.unlimited && !limits.paid && traffic.share > 0 && traffic.share < eff.kv) {
    eff.kv = traffic.share;
  }

  const checks = [
    ['kv', usage.kv + addKv, eff.kv],
    ['op', usage.op + addOp, eff.op],
    ['quota', usage.quota + addQuota, eff.quota]
  ];
  for (const [name, willUse, limit] of checks) {
    if (limit > 0 && willUse > limit) {
      const msg = exceededText(name, limits, usage, bonus);
      return {
        ok: false,
        code: 'user_quota_exceeded',
        exceeded: name,
        message: msg,
        hint: '剩余 ' + Math.max(0, limit - usage[name]) + '（' + name + '），后台可调整默认值或为该用户单独提额',
        limits: eff,
        usage: usage,
        remaining: {
          kv: Math.max(0, eff.kv - usage.kv),
          op: Math.max(0, eff.op - usage.op),
          quota: Math.max(0, eff.quota - usage.quota)
        }
      };
    }
  }

  const next = { kv: usage.kv + addKv, op: usage.op + addOp, quota: usage.quota + addQuota, at: new Date().toISOString() };
  const written = await writeUsage(env, uid, day, next);
  await touchActive(env, uid, day);

  return {
    ok: true,
    code: 'ok',
    day: day,
    limits: eff,
    usage: next,
    remaining: {
      kv: Math.max(0, eff.kv - next.kv),
      op: Math.max(0, eff.op - next.op),
      quota: Math.max(0, eff.quota - next.quota)
    },
    written: !!written
  };
}

/** 供前端/后台展示的完整状态 */
export async function statusOf(env, uid) {
  const day = dayKey();
  const limits = await limitsOf(env, uid);
  const bonus = await bonusOf(env, uid, day);
  const usage = await usageOf(env, uid, day);
  const traffic = await shareOfTraffic(env, day);
  const eff = {
    kv: limits.kv + bonus.kv,
    op: limits.op + bonus.op,
    quota: limits.quota + bonus.quota
  };
  return {
    ok: true,
    day: day,
    uid: uid || '',
    paid: !!limits.paid,
    limits: eff,
    baseLimits: { kv: limits.kv, op: limits.op, quota: limits.quota },
    bonus: { kv: bonus.kv, op: bonus.op, quota: bonus.quota, coupons: bonus.coupons },
    usage: usage,
    remaining: {
      kv: Math.max(0, eff.kv - usage.kv),
      op: Math.max(0, eff.op - usage.op),
      quota: Math.max(0, eff.quota - usage.quota)
    },
    traffic: traffic,
    hint: '每日 ' + (traffic.unlimited ? '流量不设总量上限' : ('流量池 ' + traffic.pool + '，当前 ' + traffic.active + ' 位活跃用户，人均 ' + traffic.share))
  };
}

/* ---------- 后台配置 ---------- */

export async function setDefaults(env, patch) {
  const kv = kvOf(env);
  if (!kv) return { ok: false, code: 'not_configured', message: '配额存储未配置：需要 KV 绑定 ' + KV_NAMES.join(' / ') + ' 之一' };
  const cur = await defaultsOf(env);
  const next = Object.assign({}, cur);
  const p = patch || {};
  ['kv', 'op', 'quota', 'trafficPool', 'paidMultiplier'].forEach(function (k) {
    if (p[k] !== undefined && p[k] !== null && p[k] !== '') next[k] = num(p[k], cur[k]);
  });
  next.updatedAt = new Date().toISOString();
  const okk = await kvPutJson(kv, PREFIX + 'def', next);
  return { ok: !!okk, defaults: next, message: okk ? '默认配额已更新' : '默认配额写入失败' };
}

export async function setOverride(env, uid, patch) {
  const kv = kvOf(env);
  if (!kv) return { ok: false, code: 'not_configured', message: '配额存储未配置：需要 KV 绑定 ' + KV_NAMES.join(' / ') + ' 之一' };
  const id = String(uid || '').trim();
  if (!id) return { ok: false, code: 'bad_uid', message: '缺少用户标识' };
  const cur = (await overrideOf(env, id)) || {};
  const next = Object.assign({}, cur);
  const p = patch || {};
  ['kv', 'op', 'quota'].forEach(function (k) {
    if (p[k] !== undefined && p[k] !== null && p[k] !== '') next[k] = num(p[k], 0);
  });
  if (p.paid !== undefined) next.paid = !!p.paid;
  if (p.note !== undefined) next.note = String(p.note).slice(0, 200);
  next.updatedAt = new Date().toISOString();
  const okk = await kvPutJson(kv, PREFIX + 'ovr:' + id, next);
  return { ok: !!okk, uid: id, override: next, message: okk ? '该用户配额覆盖已更新' : '写入失败' };
}

export async function clearOverride(env, uid) {
  const kv = kvOf(env);
  if (!kv) return { ok: false, code: 'not_configured', message: '配额存储未配置' };
  const id = String(uid || '').trim();
  if (!id) return { ok: false, code: 'bad_uid', message: '缺少用户标识' };
  try {
    await kv.delete(PREFIX + 'ovr:' + id);
    return { ok: true, uid: id, message: '已恢复为默认配额' };
  } catch (e) {
    return { ok: false, code: 'kv_delete_failed', message: '覆盖值删除失败' };
  }
}

/* ---------- 令牌解析（与 /api/account 登录下发的 token 一致） ---------- */

function b64uToStr(str) {
  const x = String(str).replace(/-/g, '+').replace(/_/g, '/');
  const pad = x.length % 4 ? '='.repeat(4 - (x.length % 4)) : '';
  const bin = atob(x + pad);
  let out = '';
  for (let i = 0; i < bin.length; i++) out += '%' + ('00' + bin.charCodeAt(i).toString(16)).slice(-2);
  return decodeURIComponent(out);
}

export async function uidFromRequest(env, request) {
  const auth = (request && request.headers.get('authorization')) || '';
  const token = ((request && request.headers.get('x-acct-token')) || auth.replace(/^Bearer\s+/i, '') || '').trim();
  if (!token) return '';
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return '';
  const secret = (env && (env.TOKEN_SECRET || env.AI_HASH_SALT)) || 'gc-account-fallback-secret-v1';
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(parts[1]));
  const bytes = new Uint8Array(sig);
  let str = '';
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
  const expect = btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  if (expect !== parts[2]) return '';
  let payload;
  try {
    payload = JSON.parse(b64uToStr(parts[1]));
  } catch (e) {
    return '';
  }
  if (!payload || !payload.u) return '';
  if (payload.e && payload.e < Math.floor(Date.now() / 1000)) return '';
  return String(payload.u);
}
