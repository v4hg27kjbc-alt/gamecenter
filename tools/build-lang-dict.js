/* 从 assets/js/i18n.js 提取 zh/en 词条，生成 DOM 级中→英翻译词典 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'assets/js/i18n.js');
const OUT = path.join(ROOT, 'assets/js/gc-lang-dict.js');

const src = fs.readFileSync(SRC, 'utf8');
const start = src.indexOf('const i18n = {');
if (start < 0) throw new Error('未找到 i18n 字典');
const endMark = src.indexOf('var currentLang', start);
const snippet = src.slice(start, endMark < 0 ? src.length : endMark);

let dict;
try {
  dict = new Function(snippet + '\nreturn typeof i18n !== "undefined" ? i18n : null;')();
} catch (e) {
  console.error('直接求值失败，改用正则解析：', e.message);
  dict = null;
}

const zhMap = {};
const enMap = {};

if (dict && dict.zh && dict.en) {
  Object.keys(dict.zh).forEach((k) => { zhMap[k] = dict.zh[k]; });
  Object.keys(dict.en).forEach((k) => { enMap[k] = dict.en[k]; });
} else {
  // 回退：正则按 key: 'value' / key: "value" 提取两段
  const zhSec = src.slice(src.indexOf('zh: {'), src.indexOf('en: {'));
  const enSec = src.slice(src.indexOf('en: {'), endMark);
  const re = /([A-Za-z0-9_]+)\s*:\s*(['"])((?:\\.|(?!\2).)*)\2/g;
  let m;
  while ((m = re.exec(zhSec))) zhMap[m[1]] = m[3].replace(/\\'/g, "'").replace(/\\"/g, '"');
  while ((m = re.exec(enSec))) enMap[m[1]] = m[3].replace(/\\'/g, "'").replace(/\\"/g, '"');
}

// zh 文案 -> en 文案（仅保留含中文且中英不同的条目）
const zh2en = {};
let usable = 0;
Object.keys(zhMap).forEach((k) => {
  const zv = zhMap[k];
  const ev = enMap[k];
  if (typeof zv !== 'string' || typeof ev !== 'string') return;
  if (!/[\u4e00-\u9fa5]/.test(zv)) return;
  const a = zv.trim();
  const b = ev.trim();
  if (!a || !b || a === b) return;
  // 太短的（1 个字）容易误伤，跳过
  if (a.length < 2) return;
  if (zh2en[a]) {
    if (zh2en[a] !== b) return; // 同一中文多种译法时保留首个，避免抖动
    return;
  }
  zh2en[a] = b;
  usable++;
});

// 补充：站点高频 UI 短语（i18n 字典未覆盖的通用界面词）
const extra = {
  '登录': 'Sign in', '注册': 'Sign up', '退出登录': 'Sign out', '退出': 'Exit',
  '登录 / 注册': 'Sign in / Sign up', '个人中心': 'Account', '我的': 'My',
  '我的订单': 'My orders', '我的兑换记录': 'My redemptions', '订单': 'Orders',
  '搜索': 'Search', '确定': 'Confirm', '取消': 'Cancel', '关闭': 'Close',
  '保存': 'Save', '删除': 'Delete', '修改': 'Edit', '提交': 'Submit',
  '返回': 'Back', '下一页': 'Next', '上一页': 'Previous', '加载中': 'Loading',
  '加载更多': 'Load more', '暂无数据': 'No data yet', '重新加载': 'Reload',
  '手机号': 'Phone number', '验证码': 'Verification code', '密码': 'Password',
  '获取验证码': 'Get code', '绑定手机号': 'Bind phone', '修改用户名': 'Change username',
  '上传自定义头像': 'Upload avatar', '查询': 'Query', '立即兑换': 'Redeem now',
  '首页': 'Home', '活动': 'Events', '关于我们': 'About us', '帮助': 'Help',
  '隐私政策': 'Privacy policy', '用户协议': 'Terms of service', '联系我们': 'Contact us',
  '语言': 'Language', '主题': 'Theme', '深色': 'Dark', '浅色': 'Light',
  '跟随系统': 'Follow system', '付款': 'Payment', '支付': 'Pay', '订单详情': 'Order details',
  '立即购买': 'Buy now', '立即支付': 'Pay now', '已支付': 'Paid', '待支付': 'Unpaid',
  '阅读': 'Read', '收藏': 'Favorites', '我的收藏': 'My favorites',
  '扫脸登录': 'Face sign-in', '人脸': 'Face', '绑定人脸快速登录': 'Bind face for quick sign-in',
  '绑定人脸': 'Bind face', '人脸管理': 'Face management', '设备': 'Device',
  '欢迎继续使用': 'Welcome back',
  '还没有购买记录': 'No purchase records yet',
  '还没有兑换记录': 'No redemptions yet',
  '还没有云端会话': 'No cloud sessions yet',
  '未设置': 'Not set', '已设置': 'Set', '未绑定': 'Not bound', '已绑定': 'Bound',
  '清除已保存的 Key': 'Clear saved key', '保存当前对话到云端': 'Save chat to cloud',
  '刷新列表': 'Refresh list', '手机号 / 邮箱，或直接粘贴券码': 'Phone / email, or paste a code'
};

Object.keys(extra).forEach((k) => {
  if (!zh2en[k]) { zh2en[k] = extra[k]; usable++; }
});

const keys = Object.keys(zh2en).sort((a, b) => b.length - a.length); // 长词优先，避免被短词截断
const payload = {};
keys.forEach((k) => { payload[k] = zh2en[k]; });

const banner = `/* =====================================================================
   gc-lang-dict.js —— 中→英 DOM 翻译词典（feat-face-login）
   来源：assets/js/i18n.js 的 zh/en 词条自动配对 + 站点高频 UI 短语补充
   条目数：${keys.length}
   说明：仅用于「全站文案语言切换」的文本节点替换，长词优先匹配。
   由 tools/build-lang-dict.js 生成，请勿手工大改。
   ===================================================================== */
window.GC_LANG_DICT = ` + JSON.stringify(payload, null, 0) + ';\n';

fs.writeFileSync(OUT, banner, 'utf8');
console.log('生成完成：', OUT);
console.log('词条数：', keys.length);
console.log('样例：', keys.slice(0, 8).map((k) => k + ' => ' + payload[k]).join(' | '));
