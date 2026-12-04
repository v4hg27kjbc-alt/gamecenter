#!/usr/bin/env node
/**
 * themify-pay-read.js —— 把 pay / read 静态页 <style> 内的硬编码颜色变量化，
 * 并注入全站统一主题层（CSS + JS），使其跟随系统深浅色。
 *
 * 原则：只做"字面量 → 语义变量"的等价替换（亮色值仍是变量默认值），
 *       白字 `color:#fff` 一律保留，不参与替换。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const FILES = ['pay/737.html', 'pay/a320.html', 'read/737.html', 'read/a320.html', 'read/c919.html'];

// 顺序敏感：先长后短 / 先具体后通用
const RULES = [
  // ---- 背景 ----
  [/background:#f6f8fc/g, 'background:var(--gc-page-bg)'],
  [/background:#fafbfe/g, 'background:var(--gc-surface-2)'],
  [/background:#f8fafc/g, 'background:var(--gc-surface-2)'],
  [/background:#f7fafd/g, 'background:var(--gc-surface-2)'],
  [/background:#f1f5f9/g, 'background:var(--gc-surface-3)'],
  [/background:#eef2f7/g, 'background:var(--gc-surface-3)'],
  [/background:#eef2f8/g, 'background:var(--gc-surface-3)'],
  [/background:#fff(?![0-9a-fA-F])/g, 'background:var(--gc-surface)'],
  [/background:#f0f7ff/g, 'background:var(--gc-info-bg)'],
  [/background:#fff7ed/g, 'background:var(--gc-warn-bg)'],
  [/background:#ecfdf5/g, 'background:var(--gc-ok-bg)'],
  [/background:#fef2f2/g, 'background:var(--gc-danger-bg)'],
  [/background:#eef2ff/g, 'background:var(--gc-chip-bg)'],
  [/background:linear-gradient\(135deg,#667eea,#764ba2\)/g, 'background:var(--gc-brand-grad)'],

  // ---- 文字 ----
  [/color:#1f2937/g, 'color:var(--gc-text-strong)'],
  [/color:#0f172a/g, 'color:var(--gc-text-strong)'],
  [/color:#1e293b/g, 'color:var(--gc-text-strong)'],
  [/color:#0f2c53/g, 'color:var(--gc-text-strong)'],
  [/color:#334155/g, 'color:var(--gc-text)'],
  [/color:#475569/g, 'color:var(--gc-text)'],
  [/color:#64748b/g, 'color:var(--gc-text-dim)'],
  [/color:#94a3b8/g, 'color:var(--gc-text-faint)'],
  [/color:#4f46e5/g, 'color:var(--gc-accent)'],
  [/color:#1e4fa3/g, 'color:var(--gc-accent)'],
  [/color:#2f6fd0/g, 'color:var(--gc-accent)'],
  [/color:#4338ca/g, 'color:var(--gc-chip-fg)'],
  [/color:#1e40af/g, 'color:var(--gc-chip-fg)'],
  [/color:#1d4ed8/g, 'color:var(--gc-chip-fg)'],
  [/color:#9a3412/g, 'color:var(--gc-warn-fg)'],
  [/color:#b45309/g, 'color:var(--gc-warn-fg)'],
  [/color:#047857/g, 'color:var(--gc-ok-fg)'],
  [/color:#0f766e/g, 'color:var(--gc-ok-fg)'],
  [/color:#b91c1c/g, 'color:var(--gc-danger-fg)'],

  // ---- 边框 / 分隔线 ----
  [/1px solid #e5eaf3/g, '1px solid var(--gc-border)'],
  [/1px solid #e8edf6/g, '1px solid var(--gc-divider)'],
  [/1px solid #d7dfec/g, '1px solid var(--gc-border-2)'],
  [/1px solid #e2e8f0/g, '1px solid var(--gc-border-2)'],
  [/1px solid #dfe8f3/g, '1px solid var(--gc-border-2)'],
  [/1px solid #dbeafe/g, '1px solid var(--gc-accent-line)'],
  [/1px solid #fed7aa/g, '1px solid var(--gc-warn-line)'],
  [/1px solid #fecaca/g, '1px solid var(--gc-danger-line)'],
  [/1\.5px dashed #c7d2fe/g, '1.5px dashed var(--gc-accent-line)'],
  [/border-bottom:1px dashed #e8edf6/g, 'border-bottom:1px dashed var(--gc-divider)'],
  [/border-color:#667eea/g, 'border-color:var(--gc-accent)'],
  [/box-shadow:0 0 0 3px rgba\(102,126,234,\.14\)/g, 'box-shadow:0 0 0 3px var(--gc-accent-soft)'],
  [/accent-color:#667eea/g, 'accent-color:var(--gc-accent)'],

  // ---- 增补：暗色下浮层遮罩 / 卡片 ----
  [/background:rgba\(15,23,42,\.55\)/g, 'background:var(--gc-overlay)']
];

const HEAD_INJECT = [
  '<link rel="stylesheet" href="/assets/css/gc-theme-unified.css">',
  '<script src="/assets/js/gc-theme-unified.js"></script>'
].join('\n');

let report = [];
for (const rel of FILES) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) { report.push([rel, 'MISSING', 0]); continue; }
  let src = fs.readFileSync(abs, 'utf8');
  const before = src;
  let n = 0;

  // 1) style 块内做变量化
  src = src.replace(/<style>([\s\S]*?)<\/style>/g, (m, css) => {
    let out = css;
    for (const [re, to] of RULES) {
      out = out.replace(re, () => { n++; return to; });
    }
    return '<style>' + out + '</style>';
  });

  // 2) 注入统一主题层（仅一次）
  if (!src.includes('gc-theme-unified.css')) {
    if (src.includes('</head>')) {
      src = src.replace('</head>', HEAD_INJECT + '\n</head>');
    } else {
      src = HEAD_INJECT + '\n' + src;
    }
  }

  // 3) body 加统一页 class
  if (!/class="[^"]*gc-unified-page/.test(src)) {
    if (/<body[^>]*class="/.test(src)) {
      src = src.replace(/<body([^>]*class=")/, '<body$1gc-unified-page ');
    } else {
      src = src.replace(/<body([^>]*)>/, '<body$1 class="gc-unified-page">');
    }
  }

  if (src !== before) fs.writeFileSync(abs, src, 'utf8');
  report.push([rel, 'OK', n]);
}
console.log(JSON.stringify({ report }, null, 2));
