/* gc-lang-switch.js — 全站语言切换（中文 / English）
   依赖：
     - /assets/js/gc-lang-dict.js （window.GC_LANG_DICT，中→英映射；GC_ORDER 为长键优先顺序）
     - /assets/css/gc-lang-switch.css（按钮样式 + 光波水波扩散动画 + 英文排版防错位）
   特性：
     1. 点击按钮 → 从按钮位置扩散光波/水波涟漪覆盖整页，扩散过程中完成全站文案切换；
     2. DOM 文本节点 + placeholder/title/aria-label/alt 全覆盖；
     3. WeakMap 记录原文，切回中文时逐节点精确还原，不产生中英混排或语序错乱；
     4. MutationObserver 兜底翻译切换后 JS 动态渲染的新内容；
     5. 语言持久化（localStorage: gc-lang），刷新后保持。
*/
(function () {
  'use strict';

  var STORE_KEY = 'gc-lang';
  var ATTR_LANG = 'data-gc-lang';
  var DICT_ATTR = 'data-gc-orig-';

  /* 不参与翻译的标签 */
  var SKIP_TAGS = {
    SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1,
    SVG: 1, CANVAS: 1, IFRAME: 1, KBD: 1, SAMP: 1, MATH: 1, OBJECT: 1, VIDEO: 1, AUDIO: 1
  };

  /* 不参与翻译的属性 */
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  var DICT = {};          // 中 -> 英
  var ORDER = [];         // 长键优先
  var BUCKET = null;      // 首字符索引（长度 >= 2 的键）
  var ZH_RE = /[\u4e00-\u9fff]/;

  var origin = (typeof WeakMap === 'function') ? new WeakMap() : null;   // textNode -> 原始中文
  var containerOrigin = (typeof WeakMap === 'function') ? new WeakMap() : null; // element -> 原 innerHTML
  var attrOrigin = (typeof WeakMap === 'function') ? new WeakMap() : null; // element -> {attr: 原文}

  var lang = 'zh';
  var observer = null;
  var suppress = 0;

  /* ---------------- 字典 ---------------- */

  function buildIndex() {
    DICT = window.GC_LANG_DICT || {};
    var keys = Object.keys(DICT);
    ORDER = (window.GC_ORDER && window.GC_ORDER.length) ? window.GC_ORDER.slice() : keys.slice();
    ORDER = ORDER.filter(function (k) { return k && DICT[k]; })
                 .sort(function (a, b) { return b.length - a.length; });
    BUCKET = Object.create(null);
    for (var i = 0; i < ORDER.length; i++) {
      var k = ORDER[i];
      if (k.length < 2) continue;
      var c = k.charAt(0);
      if (!BUCKET[c]) BUCKET[c] = [];
      BUCKET[c].push(k);
    }
    // 桶内同样长键优先
    Object.keys(BUCKET).forEach(function (c) {
      BUCKET[c].sort(function (a, b) { return b.length - a.length; });
    });
  }

  function norm(s) {
    return s.replace(/[\s\u00a0\u3000]+/g, ' ').trim();
  }

  /* 整句精确匹配 */
  function exact(text) {
    var t = norm(text);
    if (!t) return null;
    if (DICT[t]) return DICT[t];
    if (DICT[text.trim()]) return DICT[text.trim()];
    return null;
  }

  /* 分段替换兜底：仅当整段中文被完整覆盖（零残留中文）时才应用，杜绝中英混排 */
  function segment(text) {
    if (!BUCKET) return null;
    var zhTotal = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    if (zhTotal < 4) return null;
    if (text.length > 40) return null;

    var out = '';
    var i = 0;
    var covered = 0;
    var hit = 0;
    var len = text.length;

    while (i < len) {
      var c = text.charAt(i);
      var bucket = (c >= '\u4e00' && c <= '\u9fff') ? BUCKET[c] : null;
      if (bucket) {
        var found = null;
        for (var b = 0; b < bucket.length; b++) {
          var key = bucket[b];
          if (text.substr(i, key.length) === key) { found = key; break; }
        }
        if (found) {
          out += DICT[found];
          i += found.length;
          hit++;
          var zc = (found.match(/[\u4e00-\u9fff]/g) || []).length;
          covered += zc;
          continue;
        }
      }
      out += c;
      i++;
    }

    if (!hit) return null;
    if (covered < zhTotal) return null;                       // 必须全覆盖
    if (/[\u4e00-\u9fff]/.test(out)) return null;             // 结果不得残留中文
    return out;
  }

  /* 装饰符号包裹匹配：如「✈️ 解锁徽章：首航纪念」，剥离首尾符号后整句命中，替换时保留符号 */
  var DECO_RE = /^([^\u4e00-\u9fffA-Za-z0-9]*)([\s\S]*?)([^\u4e00-\u9fffA-Za-z0-9]*)$/;

  function decorated(text) {
    var m = text.match(DECO_RE);
    if (!m) return null;
    var head = m[1] || '';
    var mid = m[2] || '';
    var tail = m[3] || '';
    if (!mid || mid === text) return null;
    if (!ZH_RE.test(mid)) return null;
    var tr = DICT[norm(mid)];
    if (!tr) return null;
    return { text: head + tr + tail, mid: mid };
  }

  /* 去掉结尾/开头的纯数字与标点后匹配，如「冻结 30 天」这类不成句短语 */
  function tailStrip(text) {
    var m = text.match(/^([\s\S]*?)([。，、；：！？.!?,;:]+)$/);
    if (!m) return null;
    var bodyPart = m[1];
    var punct = m[2];
    if (!ZH_RE.test(bodyPart)) return null;
    var tr = DICT[norm(bodyPart)] || DICT[bodyPart.trim()];
    if (!tr) return null;
    return { text: tr + punct, mid: bodyPart };
  }

  function translateBody(body) {
    var tr = exact(body);
    if (tr) return tr;
    var d = decorated(body);
    if (d) return d.text;
    var t = tailStrip(body);
    if (t) return t.text;
    // 再叠一层：先剥装饰再剥标点
    if (d && d.mid) {
      var t2 = tailStrip(d.mid);
      if (t2) return t2.text;
    }
    return segment(body);
  }


  /* ---------------- 文本节点翻译 ---------------- */

  /* ---------------- 容器级整段翻译（被行内标记切碎的段落） ---------------- */

  var BOX_TAGS = 'p,li,h1,h2,h3,h4,h5,h6,td,th,div,section,article,summary,figcaption,blockquote,dt,dd,label';
  var BLOCK_CHILD = {
    P: 1, LI: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1, TD: 1, TH: 1,
    DIV: 1, SECTION: 1, ARTICLE: 1, UL: 1, OL: 1, TABLE: 1, TR: 1,
    HEADER: 1, FOOTER: 1, NAV: 1, ASIDE: 1, MAIN: 1, DETAILS: 1, SUMMARY: 1,
    FORM: 1, FIELDSET: 1, DL: 1, HR: 1, BR: 0
  };
  var NOSAFE_CHILD = {
    A: 1, BUTTON: 1, IMG: 1, INPUT: 1, TEXTAREA: 1, SELECT: 1, VIDEO: 1,
    CANVAS: 1, SVG: 1, IFRAME: 1, OBJECT: 1, AUDIO: 1, SCRIPT: 1, STYLE: 1
  };

  function normBox(s) {
    return String(s || '').replace(/[\s\u00a0\u3000]+/g, ' ').trim();
  }

  function translateContainers(root) {
    if (!containerOrigin) return;
    var scope = (root && root.nodeType === 1) ? root : document.body;
    if (!scope || !scope.querySelectorAll) return;
    var els = scope.querySelectorAll(BOX_TAGS);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.isConnected) continue;
      if (containerOrigin.has(el)) continue;
      var tag = (el.tagName || '').toUpperCase();
      if (SKIP_TAGS[tag]) continue;
      if (el.hasAttribute('data-no-i18n') || el.isContentEditable) continue;
      if (el.getAttribute('translate') === 'no') continue;
      if (el.tagName === 'DIV' && el.children.length === 1 &&
          /^(INPUT|TEXTAREA|SELECT|BUTTON|IMG|VIDEO|CANVAS|IFRAME)$/.test(el.children[0].tagName)) continue;
      var ok = true;
      var kids = el.querySelectorAll('*');
      for (var j = 0; j < kids.length; j++) {
        var t = (kids[j].tagName || '').toUpperCase();
        if (BLOCK_CHILD[t] || NOSAFE_CHILD[t]) { ok = false; break; }
      }
      if (!ok) continue;
      var raw = el.textContent || '';
      if (!ZH_RE.test(raw)) continue;
      var txt = normBox(raw);
      var tr = DICT[txt];
      if (!tr && el.querySelector('br')) tr = DICT[normBox(el.innerText || '')];
      if (!tr) continue;
      containerOrigin.set(el, el.innerHTML);
      el.textContent = tr;
    }
  }

  function translateTextNode(node) {
    if (!node || !node.nodeValue) return;
    var parent = node.parentNode;
    if (!parent) return;
    var tag = parent.nodeType === 1 ? (parent.tagName || '').toUpperCase() : '';
    if (SKIP_TAGS[tag]) return;
    if (parent.nodeType === 1 && (parent.isContentEditable ||
        parent.hasAttribute('data-no-i18n') || parent.hasAttribute('translate') && parent.getAttribute('translate') === 'no')) return;

    var raw = node.nodeValue;
    if (!ZH_RE.test(raw)) return;

    var prev = origin && origin.get(node);
    var src = prev || raw;
    var m = src.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m) return;
    var head = m[1], body = m[2], tail = m[3];
    if (!body || !ZH_RE.test(body)) return;

    if (!prev && origin) origin.set(node, raw);

    var tr = translateBody(body);
    if (!tr) return;

    var next = head + tr + tail;
    if (next === raw) return;
    suppress++;
    node.nodeValue = next;
    suppress--;
  }

  function translateAttrs(el) {
    if (!attrOrigin) return;
    var store = attrOrigin.get(el);
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var cur = el.getAttribute(a);
      if (!store) { store = {}; attrOrigin.set(el, store); }
      var src = (store[a] !== undefined) ? store[a] : cur;
      if (!ZH_RE.test(src)) continue;
      if (store[a] === undefined) store[a] = src;
      var tr = translateBody(src);
      if (!tr) continue;
      suppress++;
      el.setAttribute(a, tr);
      suppress--;
    }
    // <input type=submit|button> 与 <button value>
    var tag = (el.tagName || '').toUpperCase();
    if ((tag === 'INPUT' || tag === 'BUTTON') && el.hasAttribute('value')) {
      var v = el.getAttribute('value');
      if (store && store.value === undefined && ZH_RE.test(v)) {
        store.value = v;
        var vt = translateBody(v);
        if (vt) { suppress++; el.setAttribute('value', vt); suppress--; }
      } else if (store && store.value !== undefined && ZH_RE.test(store.value)) {
        var vt2 = translateBody(store.value);
        if (vt2) { suppress++; el.setAttribute('value', vt2); suppress--; }
      }
    }
  }

  var titleOrigin = null;

  function translateTitle() {
    var t = document.title;
    if (!t || !ZH_RE.test(t)) return;
    if (titleOrigin === null) titleOrigin = t;
    var tr = translateBody(t);
    if (tr && tr !== t) document.title = tr;
  }

  function restoreTitle() {
    if (titleOrigin !== null && document.title !== titleOrigin) document.title = titleOrigin;
  }

  function walk(root) {
    suppress++;
    try { walkInner(root); } catch (e) {}
    finally {
      suppress--;
      if (observer) { try { observer.takeRecords(); } catch (e2) {} }
    }
  }

  function walkInner(root) {
    var node = root || document.body;
    if (!node) return;
    translateTitle();

    if (node.nodeType === 1) translateAttrs(node);

    if (node.nodeType === 3) { translateTextNode(node); return; }

    if (node.nodeType !== 1 && node.nodeType !== 9 && node.nodeType !== 11) return;

    translateContainers(node);

    var walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) {
          var tg = (n.tagName || '').toUpperCase();
          if (SKIP_TAGS[tg] && tg !== 'TEXTAREA') return NodeFilter.FILTER_REJECT;
          if (n.hasAttribute && (n.hasAttribute('data-no-i18n') ||
              (n.getAttribute('translate') === 'no'))) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    }, false);

    var list = [];
    var cur;
    while ((cur = walker.nextNode())) list.push(cur);
    for (var i = 0; i < list.length; i++) {
      if (list[i].nodeType === 3) translateTextNode(list[i]);
      else translateAttrs(list[i]);
    }
  }

  /* 中文还原：逐节点写回原文，保证零残留、零语序错乱 */
  function restore(root) {
    suppress++;
    try { restoreInner(root); } catch (e) {}
    finally {
      suppress--;
      if (observer) { try { observer.takeRecords(); } catch (e2) {} }
    }
  }

  function restoreInner(root) {
    var node = root || document.body;
    if (!node) return;
    restoreTitle();
    if (node.nodeType === 3) {
      var o = origin && origin.get(node);
      if (o !== undefined && node.nodeValue !== o) {
        suppress++;
        node.nodeValue = o;
        suppress--;
      }
      return;
    }
    if (node.nodeType !== 1 && node.nodeType !== 9 && node.nodeType !== 11) return;

    var walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null, false);
    var cur;
    var textNodes = [];
    while ((cur = walker.nextNode())) {
      if (cur.nodeType === 3) { textNodes.push(cur); continue; }
      // 容器整段还原
      var boxHtml = containerOrigin && containerOrigin.get(cur);
      if (boxHtml !== undefined && cur.innerHTML !== boxHtml) {
        suppress++;
        cur.innerHTML = boxHtml;
        suppress--;
        containerOrigin['delete'](cur);
      }
      // 属性还原
      var store = attrOrigin && attrOrigin.get(cur);
      if (store) {
        Object.keys(store).forEach(function (a) {
          if (cur.getAttribute(a) !== store[a]) {
            suppress++;
            cur.setAttribute(a, store[a]);
            suppress--;
          }
        });
      }
    }
    for (var i = 0; i < textNodes.length; i++) {
      var t = textNodes[i];
      var o2 = origin && origin.get(t);
      if (o2 !== undefined && t.nodeValue !== o2) {
        suppress++;
        t.nodeValue = o2;
        suppress--;
      }
    }
  }

  /* ---------------- 观察器：翻译切换后动态渲染的新内容 ---------------- */

  function startObserver() {
    if (observer || typeof MutationObserver !== 'function') return;
    observer = new MutationObserver(function (records) {
      if (lang !== 'en' || suppress > 0) return;
      var batch = [];
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'characterData') {
          batch.push(r.target);
        } else if (r.type === 'childList') {
          for (var j = 0; j < r.addedNodes.length; j++) {
            var n = r.addedNodes[j];
            if (n.nodeType === 3) batch.push(n);
            else if (n.nodeType === 1) batch.push(n);
          }
        } else if (r.type === 'attributes') {
          batch.push(r.target);
        }
      }
      if (!batch.length) return;
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(function () {
          suppress++;
          try { batch.forEach(function (n) { walk(n); }); } catch (e) {}
          suppress--;
        });
      } else {
        batch.forEach(function (n) { walk(n); });
      }
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  function stopObserver() {
    if (observer) { observer.disconnect(); observer = null; }
  }

  /* ---------------- 语言应用 ---------------- */

  function applyLang(next) {
    lang = next;
    var html = document.documentElement;
    html.setAttribute(ATTR_LANG, next);
    html.setAttribute('lang', next === 'en' ? 'en' : 'zh-CN');

    if (next === 'en') {
      walk(document.body);
      startObserver();
    } else {
      stopObserver();
      restore(document.body);
    }
    syncButton();
    try { localStorage.setItem(STORE_KEY, next); } catch (e) {}
    try {
      document.dispatchEvent(new CustomEvent('gc:langchange', { detail: { lang: next } }));
    } catch (e) {}
  }

  /* ---------------- 光波 / 水波扩散动画 ---------------- */

  function spawnWave(cx, cy) {
    if (typeof document === 'undefined') return;
    if (document.querySelector('.gc-lang-wave-layer')) {
      var old = document.querySelector('.gc-lang-wave-layer');
      if (old && old.parentNode) old.parentNode.removeChild(old);
    }

    var layer = document.createElement('div');
    layer.className = 'gc-lang-wave-layer';
    layer.setAttribute('aria-hidden', 'true');

    var vw = window.innerWidth || document.documentElement.clientWidth;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var maxR = Math.sqrt(Math.pow(Math.max(cx, vw - cx), 2) + Math.pow(Math.max(cy, vh - cy), 2));
    // 基础 40px 直径 → 覆盖最大半径所需倍数，多留 8% 余量
    var scale = Math.ceil((maxR * 2) / 40 * 1.08);

    ['gc-w1', 'gc-w2', 'gc-w3'].forEach(function (cls) {
      var w = document.createElement('div');
      w.className = 'gc-lang-wave ' + cls;
      w.style.left = cx + 'px';
      w.style.top = cy + 'px';
      w.style.setProperty('--gc-wave-scale', scale);
      layer.appendChild(w);
    });

    document.body.appendChild(layer);
    return layer;
  }

  function clearWave(layer) {
    if (layer && layer.parentNode) layer.parentNode.removeChild(layer);
  }

  function tapRipple(btn, ev) {
    var r = document.createElement('span');
    r.className = 'gc-lang-tap-ripple';
    var rect = btn.getBoundingClientRect();
    var x = (ev && ev.clientX) ? ev.clientX - rect.left : rect.width / 2;
    var y = (ev && ev.clientY) ? ev.clientY - rect.top : rect.height / 2;
    r.style.left = x + 'px';
    r.style.top = y + 'px';
    btn.appendChild(r);
    setTimeout(function () { if (r.parentNode) r.parentNode.removeChild(r); }, 620);
  }

  /* ---------------- 按钮 ---------------- */

  var btnEl = null;

  function syncButton() {
    if (!btnEl) return;
    var label = btnEl.querySelector('.gc-lang-label');
    if (!label) return;
    label.textContent = (lang === 'en') ? '中文' : 'EN';
    btnEl.setAttribute('title', lang === 'en' ? '切换为中文 / Switch to Chinese' : '切换为英文 / Switch to English');
    btnEl.setAttribute('aria-label', btnEl.getAttribute('title'));
    btnEl.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
  }

  function createButton() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'gcLangSwitch';
    btn.className = 'gc-lang-switch';
    btn.innerHTML = '<span class="gc-lang-globe" aria-hidden="true">🌐</span><span class="gc-lang-label">EN</span>';
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var rect = btn.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;

      tapRipple(btn, ev);
      var layer = spawnWave(cx, cy);
      document.documentElement.classList.add('gc-lang-swapping');

      var next = (lang === 'en') ? 'zh' : 'en';

      // 波形扩展到约 55% 时完成文案切换：视觉上"光波扫过 → 文字换语言"
      var swapDelay = 320;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) swapDelay = 90;

      setTimeout(function () {
        applyLang(next);
        setTimeout(function () {
          document.documentElement.classList.remove('gc-lang-swapping');
        }, 420);
      }, swapDelay);

      setTimeout(function () { clearWave(layer); }, 1800);
    });
    return btn;
  }

  function mountButton() {
    if (document.getElementById('gcLangSwitch')) {
      btnEl = document.getElementById('gcLangSwitch');
      syncButton();
      return;
    }
    btnEl = createButton();

    // 优先挂到既有 dock（主题按钮所在容器），保持与站点导航一致的视觉位置
    var dock = document.getElementById('gcAcctDock');
    if (dock) {
      var themeBtn = dock.querySelector('#themeToggleBtn');
      if (themeBtn && themeBtn.parentNode === dock) {
        dock.insertBefore(btnEl, themeBtn.nextSibling);
      } else {
        dock.appendChild(btnEl);
      }
      return;
    }
    // 兜底：其它页面无 dock 时，固定在右上角（与主题按钮同高）
    var host = document.querySelector('.header-actions, .gc-header-actions, header .actions, header');
    if (host) { host.appendChild(btnEl); return; }

    btnEl.style.position = 'fixed';
    btnEl.style.top = '16px';
    btnEl.style.right = '16px';
    btnEl.style.zIndex = '2147482000';
    btnEl.style.background = 'rgba(10,18,32,.72)';
    btnEl.style.backdropFilter = 'blur(10px)';
    btnEl.style.color = '#e7eefc';
    btnEl.style.border = '1px solid rgba(255,255,255,.18)';
    document.body.appendChild(btnEl);
  }

  /* ---------------- 初始化 ---------------- */

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }

  function init(attempt) {
    attempt = attempt || 0;
    if (!window.GC_LANG_DICT || !Object.keys(window.GC_LANG_DICT).length) {
      if (attempt < 30) { setTimeout(function () { init(attempt + 1); }, 100); }
      return;
    }
    buildIndex();

    var saved = 'zh';
    try { saved = localStorage.getItem(STORE_KEY) || 'zh'; } catch (e) {}
    if (saved !== 'en') saved = 'zh';

    mountButton();
    if (saved === 'en') applyLang('en');
    else {
      lang = 'zh';
      document.documentElement.setAttribute(ATTR_LANG, 'zh');
      syncButton();
    }
  }

  ready(function () { init(0); });

  /* 对外接口 */
  window.GCLangSwitch = {
    get: function () { return lang; },
    set: function (l) { applyLang(l === 'en' ? 'en' : 'zh'); },
    toggle: function () {
      if (btnEl) btnEl.click();
      else applyLang(lang === 'en' ? 'zh' : 'en');
    },
    refresh: function (root) {
      if (lang === 'en') walk(root || document.body);
      else restore(root || document.body);
    },
    dictSize: function () { return ORDER.length; }
  };
})();
