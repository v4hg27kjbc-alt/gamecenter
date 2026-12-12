/**
 * 配置自检（缺失绑定 / 变量清单 + 中文提示）
 *
 * 背景：新建的 Pages 项目常常没有绑定 KV、没有配 Secret，前台只会笼统显示
 *      "读取失败"，无法定位。本模块把「哪个绑定 / 哪个变量缺了、缺了会怎样、
 *      去哪里配」一次性说清楚。
 *
 * 安全边界：
 *   · 只回答「有没有」，绝不回显任何密钥明文、前缀、长度；
 *   · 不读取、不落盘任何用户数据；
 *   · 可在无鉴权接口（/api/health、/api/config-check）中安全返回。
 */

/** KV 绑定：缺了直接导致对应功能读取失败 */
export const KV_BINDINGS = [
  {
    key: 'NEWS_KV',
    label: 'NEWS_KV（主数据 KV）',
    impact: '资讯 / 飞机 / 词库 / 账号 / 会话记录等主数据读写',
    hint: '在 Cloudflare Pages 项目 → Settings → Functions → KV namespace bindings 中新增绑定，变量名填 NEWS_KV，选择已创建的命名空间'
  },
  {
    key: 'AI_RATE_KV',
    label: 'AI_RATE_KV（AI 限流 / 配额 KV）',
    impact: 'AI 限流、每日配额、排队锁、额度统计',
    hint: '同上新增 KV 绑定，变量名填 AI_RATE_KV（可与 NEWS_KV 复用同一命名空间，但建议独立）'
  },
  {
    key: 'AI_CACHE_KV',
    label: 'AI_CACHE_KV（AI 缓存 KV）',
    impact: 'AI 结果缓存、预热问答、降级兜底缓存',
    hint: '同上新增 KV 绑定，变量名填 AI_CACHE_KV；未绑定时会退化为内存缓存（多实例不一致）'
  }
];

/** 必需 Secret：任一即可的一组用 anyOf 表示 */
export const REQUIRED_SECRETS = [
  {
    key: 'ADMIN_CRED',
    anyOf: ['ADMIN_PASSWORD', 'ADMIN_TOKEN'],
    label: '管理员凭据（ADMIN_PASSWORD 或 ADMIN_TOKEN）',
    impact: '后台登录、后台接口鉴权、配额配置下发',
    hint: '在 Pages 项目 → Settings → Environment variables（Secret）中配置 ADMIN_PASSWORD；未配置时后台接口一律返回 admin_not_configured'
  },
  {
    key: 'TOKEN_SECRET',
    anyOf: ['TOKEN_SECRET', 'AI_HASH_SALT'],
    label: '账号令牌签名密钥（TOKEN_SECRET 或 AI_HASH_SALT）',
    impact: '账号登录令牌签发与校验（会话记录归属校验依赖它）',
    hint: '配置 TOKEN_SECRET（建议 32 位以上随机串）；缺失时登录态无法校验，会话记录会被判为未登录'
  },
  {
    key: 'AI_UPSTREAM_KEY',
    anyOf: ['MOONSHOT_API_KEY', 'KIMI_API_KEY', 'AI_UPSTREAM_KEY', 'ZHIPU_API_KEY', 'ZHIPU_BIGMODEL_API_KEY', 'GLM_API_KEY'],
    label: 'AI 上游密钥（MOONSHOT_API_KEY / KIMI_API_KEY / AI_UPSTREAM_KEY / ZHIPU_API_KEY 任一）',
    impact: 'AI 问答、AI 解析、AI 摘要等所有模型调用',
    hint: '配置 MOONSHOT_API_KEY（kimi）或 ZHIPU_API_KEY（智谱）；只存服务端 Secret，切勿写进前端'
  }
];

/** 可选绑定（缺失只降级，不影响主体功能） */
export const OPTIONAL_BINDINGS = [
  {
    key: 'AI_LOG_DB',
    type: 'd1',
    label: 'AI_LOG_DB（D1 日志库）',
    impact: 'AI 调用日志持久化与统计报表（缺失时日志只在内存）',
    hint: '在 Pages 项目 → Settings → Functions → D1 database bindings 中绑定，变量名填 AI_LOG_DB'
  }
];

export function hasKv(env, name) {
  var kv = env && env[name];
  return !!(kv && typeof kv.get === 'function' && typeof kv.put === 'function');
}

export function isSet(env, name) {
  var v = env && env[name];
  return !!(v !== undefined && v !== null && String(v).trim() !== '');
}

export function anySet(env, names) {
  for (var i = 0; i < (names || []).length; i++) {
    if (isSet(env, names[i])) return names[i];
  }
  return '';
}

/**
 * 执行配置自检
 * @returns {{ok:boolean, missing:Array, optional:Array, present:Object, hint:string, checkedAt:string}}
 */
export function configCheck(env) {
  var missing = [];
  var present = {};

  KV_BINDINGS.forEach(function (item) {
    var hit = hasKv(env, item.key);
    present[item.key] = hit;
    if (!hit) {
      missing.push({
        code: item.key,
        type: 'kv',
        label: item.label,
        impact: item.impact,
        hint: item.hint
      });
    }
  });

  REQUIRED_SECRETS.forEach(function (item) {
    var hit = anySet(env, item.anyOf);
    present[item.key] = hit || false;
    if (!hit) {
      missing.push({
        code: item.key,
        type: 'secret',
        label: item.label,
        impact: item.impact,
        hint: item.hint
      });
    }
  });

  var optional = [];
  OPTIONAL_BINDINGS.forEach(function (item) {
    var hit = item.type === 'd1'
      ? !!(env && env[item.key] && typeof env[item.key].prepare === 'function')
      : hasKv(env, item.key);
    present[item.key] = hit;
    if (!hit) {
      optional.push({
        code: item.key,
        type: item.type || 'kv',
        label: item.label,
        impact: item.impact,
        hint: item.hint
      });
    }
  });

  var hint = missing.length
    ? ('检测到 ' + missing.length + ' 项配置缺失：' + missing.map(function (m) { return m.label; }).join('、') +
       '。请到 Cloudflare Pages 项目的 Settings 中补齐绑定 / 变量后重新部署。')
    : '配置自检通过：KV 绑定与关键密钥均已就绪';

  return {
    ok: missing.length === 0,
    missing: missing,
    optional: optional,
    present: present,
    hint: hint,
    checkedAt: new Date().toISOString()
  };
}

/** 给接口错误响应用的附加字段：hint + missing 清单 */
export function configFailExtra(env, code) {
  var r = configCheck(env);
  var hit = null;
  if (code) {
    for (var i = 0; i < r.missing.length; i++) {
      if (r.missing[i].code === code) { hit = r.missing[i]; break; }
    }
  }
  return {
    hint: hit ? hit.hint : r.hint,
    configMissing: r.missing.map(function (m) { return m.code; }),
    configOk: r.ok
  };
}

/** 绑定缺失时返回给前端的中文提示（用于替代笼统的"读取失败"） */
export function bindingHint(env, key) {
  var item = null;
  KV_BINDINGS.concat(OPTIONAL_BINDINGS).forEach(function (k) {
    if (!item && k.key === key) item = k;
  });
  if (!item) return '缺少绑定 ' + key + '，请在 Cloudflare Pages 项目 Settings → Functions 中补齐';
  return '缺少 ' + item.label + '，' + item.impact + ' 将不可用。配置方法：' + item.hint;
}
