#!/usr/bin/env node
/**
 * inject-unified-assets.js —— 为全站 HTML 注入统一主题层 / 人脸登录 / 语言切换资源。
 * 幂等：已注入过的文件不会重复注入。
 * 用法：node tools/inject-unified-assets.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

// 只注入主题层（不含人脸、语言）：登录/人脸模块按页面单独接线
const THEME_ASSETS = [
  '<link rel="stylesheet" href="/assets/css/gc-theme-unified.css">',
  '<script src="/assets/js/gc-theme-unified.js"></script>'
].join('\n');

// 全站通用：主题 + 语言切换（词典脚本必须先于切换脚本加载）
const GLOBAL_ASSETS = [
  '<link rel="stylesheet" href="/assets/css/gc-theme-unified.css">',
  '<script src="/assets/js/gc-theme-unified.js"></script>',
  '<link rel="stylesheet" href="/assets/css/gc-lang-switch.css">',
  '<script src="/assets/js/gc-lang-dict.js"></script>',
  '<script src="/assets/js/gc-lang-switch.js" defer></script>'
].join('\n');

// 账户/首页类页面：追加人脸登录（依赖账户体系）
const ACCOUNT_ASSETS = [
  '<link rel="stylesheet" href="/assets/css/gc-face-login.css">',
  '<script src="/assets/js/gc-face-login.js" defer></script>'
].join('\n');

const GLOBAL_PAGES = [
  'index.html',
  'aviation-collection.html',
  'production.html',
  'activity.html',
  'ads.html',
  'changelog.html',
  'privacy.html',
  'thanks.html',
  'trial.html',
  'alpha-beta-test.html',
  'migrate.html'
];
const ACCOUNT_PAGES = ['index.html'];

function injectOnce(src, block) {
  // 逐行判断，避免半注入
  const lines = block.split('\n').filter(Boolean);
  const missing = lines.filter(l => !src.includes(l.trim()));
  if (!missing.length) return { src, added: 0 };
  const payload = missing.join('\n');
  if (src.includes('</head>')) {
    return { src: src.replace('</head>', payload + '\n</head>'), added: missing.length };
  }
  return { src: payload + '\n' + src, added: missing.length };
}

const report = [];
for (const rel of GLOBAL_PAGES) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) { report.push({ rel, status: 'MISSING' }); continue; }
  let src = fs.readFileSync(abs, 'utf8');
  const before = src;
  let r = injectOnce(src, GLOBAL_ASSETS);
  src = r.src;
  let added = r.added;
  if (ACCOUNT_PAGES.includes(rel) && src.includes('/assets/js/gc-account.js')) {
    r = injectOnce(src, ACCOUNT_ASSETS);
    src = r.src;
    added += r.added;
  }
  if (src !== before) fs.writeFileSync(abs, src, 'utf8');
  report.push({ rel, status: src !== before ? 'UPDATED' : 'SKIP', added });
}
console.log(JSON.stringify(report, null, 2));
