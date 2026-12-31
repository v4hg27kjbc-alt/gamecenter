/* ===== 节日主题总控 · /assets/js/gc-festival.js =====
 * 2027 元旦沿用圣诞同一套总控开关与接口，只按 festival 字段切换皮肤（THEME: christmas | newyear）。
 * 一个后台开关牵动全部节日逻辑：
 *   ① 开场动画圣诞涂装飞机 + 雪花 + 彩带
 *   ② 开场结束后的「圣诞快乐」弹窗（可爱圣诞树动画 + 弹窗轮回）
 *   ③ 背景音乐（WebAudio 合成《平安夜飞行曲》，全程可开关、记忆状态）
 *   ④ 登录用户圣诞花环头像道具（期限内自动领取，可佩戴 / 取下）
 *   ⑤ 首屏轮播「换一批」（后台最多配置 10 个机型轮换池）
 *   ⑥ 顶部节日横幅
 *
 * 配置来源：GET /api/festival（公开只读）。master 关闭或不在有效期 → 本文件不产生任何视觉改动。
 * 所有文案、时长、音乐音量、机型池、横幅内容均由后台面板控制，配置保存即生效（前端 no-store 拉取）。
 */
(function () {
  'use strict';
  if (window.__gcFestivalLoaded) return;
  window.__gcFestivalLoaded = true;

  var CFG = null;
  var THEME = 'christmas';   // christmas | newyear —— 同一套总控开关下的两套皮肤
  var LS_MUSIC = 'gc_xmas_music_on';
  var LS_POPUP_IDX = 'gc_xmas_popup_idx';
  var SS_POPUP = 'gc_xmas_popup_shown';
  var SS_BANNER = 'gc_xmas_banner_off';
  var SS_BANNER_NY = 'gc_ny_banner_off';
  var TK = 'gc_acct_token';

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function ssSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  /* ---------- 登录态：与全站账号体系同一套来源 ----------
     历史 bug：这里只读 localStorage['gc_acct_token'] 判存在性，若登录态是落在 sessionStorage /
     Cookie / 旧键名 gcAcctToken（账号脚本与配额组件都支持这几处），前端就判成「未登录」，
     而接口按自己的来源校验，两边不一致 —— 用户已登录却提示「请先登录」就是这么来的。 */
  function cookieTok() {
    try {
      var m = String(document.cookie || '').match(/(?:^|;\s*)gc_acct_token=([^;]+)/);
      return m ? decodeURIComponent(m[1]) : '';
    } catch (e) { return ''; }
  }
  function acctToken() {
    var t = lsGet(TK) || ssGet(TK) || lsGet('gcAcctToken') || cookieTok() || '';
    if (!t) {
      try {
        if (window.gcAccount && window.gcAccount.state && window.gcAccount.state.token) t = window.gcAccount.state.token;
      } catch (e) {}
    }
    t = String(t || '').trim();
    if (!t || t === 'undefined' || t === 'null') return '';
    return t;
  }
  function hasToken() { return !!acctToken(); }

  /* 401 分流：本地有令牌 = 登录已过期；本地确实没令牌 = 还没登录。两种提示必须分开 */
  function isAuthErr(res) {
    var e = res && res.error;
    return e === 'token_missing' || e === 'token_expired' || e === 'token_invalid' || e === 'unauthorized';
  }
  /* 主题判定：festival 字段或横幅 tone 命中元旦即用元旦皮肤，其余沿用圣诞皮肤 */
  function themeOf(cfg) {
    var f = String((cfg && cfg.festival) || '').toLowerCase();
    if (/newyear|new-year|new_year|yuandan/.test(f)) return 'newyear';
    var b0 = cfg && cfg.banner && cfg.banner.items && cfg.banner.items[0];
    if (b0 && String(b0.tone || '') === 'newyear') return 'newyear';
    return 'christmas';
  }

  function el(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html !== undefined) d.innerHTML = html;
    return d;
  }
  function getJSON(url, opt) {
    return fetch(url, Object.assign({ credentials: 'same-origin', cache: 'no-store' }, opt || {}))
      .then(function (r) { return r.json(); })
      .catch(function () { return null; });
  }

  /* ---------- 轻提示 ---------- */
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!msg) return;
    if (!toastEl) {
      toastEl = el('div', 'gc-xmas-toast');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2400);
  }

  /* ---------- 雪花层 ---------- */
  var snowEl = null, snowTimer = null;
  function snowOn(count) {
    if (snowEl) { snowEl.classList.add('on'); return; }
    snowEl = el('div', 'gc-xmas-snow');
    var n = count || 26;
    for (var i = 0; i < n; i++) {
      var f = el('div', 'gc-xmas-flake' + (i % 4 === 0 ? ' sq' : ''));
      var size = 4 + Math.round(Math.random() * 6);
      f.style.width = size + 'px';
      f.style.height = size + 'px';
      f.style.left = Math.round(Math.random() * 100) + '%';
      f.style.animationDuration = (7 + Math.random() * 8).toFixed(1) + 's';
      f.style.animationDelay = (-Math.random() * 9).toFixed(1) + 's';
      f.style.setProperty('--gcx-drift', Math.round(-70 + Math.random() * 150) + 'px');
      f.style.opacity = (0.5 + Math.random() * 0.5).toFixed(2);
      snowEl.appendChild(f);
    }
    document.body.appendChild(snowEl);
    // 强制重排后开启淡入
    void snowEl.offsetWidth;
    snowEl.classList.add('on');
  }
  function snowOff(delay) {
    if (!snowEl) return;
    snowTimer = setTimeout(function () {
      if (!snowEl) return;
      snowEl.classList.remove('on');
    }, delay === undefined ? 1200 : delay);
  }

  /* ---------- 圣诞涂装飞机（内联 SVG） ---------- */
  function planeSVG(livery) {
    var body = livery === 'green' ? '#1f8f63' : (livery === 'gold' ? '#c9962f' : '#e2404f');
    var wing = livery === 'green' ? '#177552' : (livery === 'gold' ? '#a97b20' : '#c02f3f');
    return '' +
      '<svg viewBox="0 0 250 118" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '  <defs>' +
      '    <linearGradient id="gcxBody" x1="0" y1="0" x2="0" y2="1">' +
      '      <stop offset="0" stop-color="#ffffff" stop-opacity=".55"/>' +
      '      <stop offset=".28" stop-color="' + body + '"/>' +
      '      <stop offset="1" stop-color="' + wing + '"/>' +
      '    </linearGradient>' +
      '  </defs>' +
      // 拖尾雪线
      '  <path class="gcx-tail" d="M2 80 C 26 74, 40 86, 58 80" fill="none" stroke="#cfeaff" stroke-width="3" stroke-linecap="round" opacity=".85"/>' +
      // 尾翼
      '  <path d="M62 54 L 42 16 L 66 14 L 84 50 Z" fill="' + wing + '"/>' +
      // 机翼
      '  <path d="M104 72 L 74 104 L 96 104 L 134 74 Z" fill="' + wing + '" opacity=".95"/>' +
      // 机身
      '  <path d="M56 66 C 78 42, 154 34, 202 44 C 214 46.5, 218 54, 212 61 C 204 70, 152 79, 98 81 C 76 82, 60 76, 56 66 Z" fill="url(#gcxBody)"/>' +
      // 白色饰条 + 金线
      '  <path d="M64 60 C 96 46, 156 42, 202 50" fill="none" stroke="#fff6e2" stroke-width="3.4" opacity=".92" stroke-linecap="round"/>' +
      '  <path d="M62 69 C 96 60, 158 56, 206 60" fill="none" stroke="#ffd782" stroke-width="1.6" opacity=".85" stroke-linecap="round"/>' +
      // 舷窗
      '  <g fill="#0e2233" opacity=".55">' +
      '    <circle cx="104" cy="60" r="2.1"/><circle cx="116" cy="58.6" r="2.1"/><circle cx="128" cy="57.4" r="2.1"/>' +
      '    <circle cx="140" cy="56.4" r="2.1"/><circle cx="152" cy="55.6" r="2.1"/><circle cx="164" cy="55.2" r="2.1"/>' +
      '  </g>' +
      // 驾驶舱
      '  <path d="M196 47 C 205 47.5, 212 51, 214 56 L 200 57.5 C 196 55, 194 51, 196 47 Z" fill="#dcefff" opacity=".85"/>' +
      // 圣诞帽（戴在机头）
      '  <path d="M199 43 C 206 33, 220 27, 231 30 L 232 39 C 219 37, 208 40, 202 47 Z" fill="#e8354a"/>' +
      '  <path d="M228 28.5 C 233 27, 237 30, 236 34 C 235 38, 230 39, 228 36 Z" fill="#fff4e3"/>' +
      '  <rect x="196" y="41.5" width="10" height="4.6" rx="2.3" fill="#fff4e3"/>' +
      // 机身雪花装饰
      '  <g stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" opacity=".95">' +
      '    <g transform="translate(88,62)"><path d="M0 -5V5"/><path d="M-4.3 -2.5L4.3 2.5"/><path d="M-4.3 2.5L4.3 -2.5"/></g>' +
      '    <g transform="translate(78,70) scale(.8)"><path d="M0 -5V5"/><path d="M-4.3 -2.5L4.3 2.5"/><path d="M-4.3 2.5L4.3 -2.5"/></g>' +
      '    <g transform="translate(176,52) scale(.75)"><path d="M0 -5V5"/><path d="M-4.3 -2.5L4.3 2.5"/><path d="M-4.3 2.5L4.3 -2.5"/></g>' +
      '  </g>' +
      // 松枝 + 灯串
      '  <path d="M92 47 C 120 40, 158 38, 186 42" fill="none" stroke="#1f9e6b" stroke-width="2.4" stroke-linecap="round" opacity=".95"/>' +
      '  <g>' +
      '    <circle class="gcx-blink" cx="98" cy="46" r="2.2" fill="#ffe07a" style="animation-delay:0s"/>' +
      '    <circle class="gcx-blink" cx="116" cy="42.6" r="2.2" fill="#ff8f9c" style="animation-delay:.18s"/>' +
      '    <circle class="gcx-blink" cx="134" cy="40.6" r="2.2" fill="#9fe6ff" style="animation-delay:.36s"/>' +
      '    <circle class="gcx-blink" cx="152" cy="39.6" r="2.2" fill="#ffe07a" style="animation-delay:.54s"/>' +
      '    <circle class="gcx-blink" cx="170" cy="40.2" r="2.2" fill="#b5f0a8" style="animation-delay:.72s"/>' +
      '  </g>' +
      // 小礼物挂饰
      '  <rect x="150" y="76" width="10" height="9" rx="2" fill="#e8354a"/>' +
      '  <rect x="152.4" y="76" width="2.4" height="9" fill="#ffe9b0"/>' +
      '</svg>';
  }

  /* 元旦限定机头年份牌 + 金色光点，无圣诞帽 / 雪花 / 松枝 / 礼物 */
  function planeSVGNewYear(livery) {
    var body = livery === 'green' ? '#1f8f63' : (livery === 'gold' ? '#d8a12f' : '#e2404f');
    var wing = livery === 'green' ? '#177552' : (livery === 'gold' ? '#b3801c' : '#c02f3f');
    return '' +
      '<svg viewBox="0 0 250 118" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '  <defs>' +
      '    <linearGradient id="gcnyBody" x1="0" y1="0" x2="0" y2="1">' +
      '      <stop offset="0" stop-color="#fff6d8" stop-opacity=".7"/>' +
      '      <stop offset=".28" stop-color="' + body + '"/>' +
      '      <stop offset="1" stop-color="' + wing + '"/>' +
      '    </linearGradient>' +
      '  </defs>' +
      // 金色拖尾光带（替代雪线）
      '  <path class="gcx-tail" d="M2 80 C 26 74, 40 86, 58 80" fill="none" stroke="#ffd782" stroke-width="3" stroke-linecap="round" opacity=".9"/>' +
      '  <path d="M62 54 L 42 16 L 66 14 L 84 50 Z" fill="' + wing + '"/>' +
      '  <path d="M104 72 L 74 104 L 96 104 L 134 74 Z" fill="' + wing + '" opacity=".95"/>' +
      '  <path d="M56 66 C 78 42, 154 34, 202 44 C 214 46.5, 218 54, 212 61 C 204 70, 152 79, 98 81 C 76 82, 60 76, 56 66 Z" fill="url(#gcnyBody)"/>' +
      '  <path d="M64 60 C 96 46, 156 42, 202 50" fill="none" stroke="#fff6e2" stroke-width="3.4" opacity=".92" stroke-linecap="round"/>' +
      '  <path d="M62 69 C 96 60, 158 56, 206 60" fill="none" stroke="#ffd782" stroke-width="1.6" opacity=".85" stroke-linecap="round"/>' +
      '  <g fill="#0e2233" opacity=".55">' +
      '    <circle cx="104" cy="60" r="2.1"/><circle cx="116" cy="58.6" r="2.1"/><circle cx="128" cy="57.4" r="2.1"/>' +
      '    <circle cx="140" cy="56.4" r="2.1"/><circle cx="152" cy="55.6" r="2.1"/><circle cx="164" cy="55.2" r="2.1"/>' +
      '  </g>' +
      '  <path d="M196 47 C 205 47.5, 212 51, 214 56 L 200 57.5 C 196 55, 194 51, 196 47 Z" fill="#dcefff" opacity=".85"/>' +
      // 机头年份牌 2027
      '  <g class="gcny-yearplate">' +
      '    <rect x="176" y="40" width="34" height="14" rx="7" fill="#8c1d18" stroke="#ffd782" stroke-width="1"/>' +
      '    <text x="193" y="50.5" text-anchor="middle" font-size="8.6" font-family="ui-monospace,Menlo,monospace" fill="#ffe6a8" font-weight="700">2027</text>' +
      '  </g>' +
      // 机身金色光点（替代灯串）
      '  <g fill="#ffe07a">' +
      '    <circle class="gcx-blink" cx="92" cy="52" r="1.9" style="animation-delay:0s"/>' +
      '    <circle class="gcx-blink" cx="112" cy="47" r="1.9" style="animation-delay:.2s"/>' +
      '    <circle class="gcx-blink" cx="132" cy="44" r="1.9" style="animation-delay:.4s"/>' +
      '    <circle class="gcx-blink" cx="152" cy="43" r="1.9" style="animation-delay:.6s"/>' +
      '    <circle class="gcx-blink" cx="170" cy="44" r="1.9" style="animation-delay:.8s"/>' +
      '  </g>' +
      '</svg>';
  }

  function paintIntro(cfg) {
    if (!cfg.intro.plane) return null;
    var host = document.getElementById('gcLogoIntro');
    var selfMade = false;
    if (!host) {
      // 线上站点开场 logo 层往往已播放完并移除：自建全屏圣诞开场，保证一定能看到
      host = el('div', 'gc-xmas-intro-fs');
      (document.body || document.documentElement).appendChild(host);
      selfMade = true;
    }
    if (host.querySelector('.gc-xmas-sky')) return host;
    var sky = el('div', 'gc-xmas-sky');
    var plane = el('div', 'gc-xmas-plane');
    plane.style.animationDuration = Math.max(1.8, (cfg.intro.durationMs || 4200) / 1000 * 0.82).toFixed(2) + 's';
    plane.innerHTML = THEME === 'newyear' ? planeSVGNewYear(cfg.intro.livery) : planeSVG(cfg.intro.livery);
    sky.appendChild(plane);
    if (cfg.intro.caption) {
      var rb = el('div', 'gc-xmas-ribbon');
      var deco = THEME === 'newyear' ? '✦' : '❄';
      rb.innerHTML = '<span>' + deco + '</span><span>' + esc(cfg.intro.caption) + '</span><span>' + deco + '</span>';
      sky.appendChild(rb);
    }
    host.appendChild(sky);
    if (cfg.intro.snow) snowOn(18);
    if (selfMade) {
      var keep = Math.max(2200, cfg.intro.durationMs || 4200);
      setTimeout(function () {
        host.classList.add('gc-xmas-fs-out');
        setTimeout(function () { if (host.parentNode) host.parentNode.removeChild(host); }, 560);
      }, keep);
    }
    return host;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ================= 音乐引擎（WebAudio 合成，无需外部音频文件） ================= */
  var Music = (function () {
    var ctx = null, master = null, playing = false, timer = null, started = false;
    var NOTE = {
      'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
      'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'G5': 783.99
    };
    // 《Jingle Bells》主句（轻快版）
    var MELODY = [
      ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['G4', 1], ['C4', 1.5], ['D4', .5], ['E4', 4],
      ['F4', 1], ['F4', 1], ['F4', 1.5], ['F4', .5],
      ['F4', 1], ['E4', 1], ['E4', 1], ['E4', .5], ['E4', .5],
      ['E4', 1], ['D4', 1], ['D4', 1], ['E4', 1], ['D4', 2], ['G4', 2]
    ];
    var BPM = 108;

    function ensureCtx() {
      if (ctx) return ctx;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { ctx = new AC(); } catch (e) { ctx = null; }
      if (!ctx) return null;
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      return ctx;
    }

    function note(freq, at, dur) {
      if (!ctx) return;
      var g = ctx.createGain();
      g.connect(master);
      var o1 = ctx.createOscillator();
      o1.type = 'triangle';
      o1.frequency.value = freq;
      var o2 = ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.value = freq * 2;
      var g2 = ctx.createGain();
      g2.gain.value = 0.18;
      o2.connect(g2);
      g2.connect(g);
      o1.connect(g);
      var peak = 0.24;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(peak, at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, at + Math.max(0.12, dur));
      o1.start(at); o2.start(at);
      o1.stop(at + dur + 0.05); o2.stop(at + dur + 0.05);
    }

    function scheduleLoop() {
      if (!playing || !ctx) return;
      var beat = 60 / BPM;
      var t = ctx.currentTime + 0.08;
      for (var i = 0; i < MELODY.length; i++) {
        var name = MELODY[i][0];
        var len = MELODY[i][1] * beat;
        var f = NOTE[name] || 330;
        note(f, t, len * 0.94);
        t += len;
      }
      var waitMs = Math.max(400, (t - ctx.currentTime - 0.25) * 1000);
      timer = setTimeout(scheduleLoop, waitMs);
    }

    function fade(to, ms) {
      if (!master || !ctx) return;
      var now = ctx.currentTime;
      try {
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
        master.gain.linearRampToValueAtTime(Math.max(0.0001, to), now + ms / 1000);
      } catch (e) {}
    }

    function start(vol) {
      if (!window.__gcFestivalMusicUrl) {
        if (!ensureCtx()) return false;
        if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
        var v = typeof vol === 'number' ? vol : 0.32;
        v = Math.min(0.85, Math.max(0.02, v));
        playing = true;
        started = true;
        fade(v, 700);
        clearTimeout(timer);
        scheduleLoop();
        return true;
      }
      return false;
    }

    function stop() {
      playing = false;
      clearTimeout(timer);
      if (master && ctx) fade(0.0001, 400);
      return true;
    }

    return {
      start: start,
      stop: stop,
      isPlaying: function () { return playing; },
      ctxReady: function () { return !!ctx; },
      resume: function () { if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} } }
    };
  })();

  /* 外部音频源支持：后台把 source 设为 url 并填地址时，用 <audio> 播放 */
  var extAudio = null;
  function extPlay(cfg) {
    if (!cfg.music.url) return false;
    if (!extAudio) {
      extAudio = new Audio();
      extAudio.loop = true;
      extAudio.preload = 'auto';
      extAudio.crossOrigin = 'anonymous';
      extAudio.src = cfg.music.url;
      extAudio.volume = Math.min(1, Math.max(0, cfg.music.volume || 0.32));
    }
    try {
      var p = extAudio.play();
      if (p && p.catch) p.catch(function () {});
      return true;
    } catch (e) { return false; }
  }
  function extStop() {
    if (extAudio) { try { extAudio.pause(); } catch (e) {} }
  }

  var musicBtn = null;
  function paintMusic(cfg) {
    if (!cfg.music.on) return;
    if (musicBtn) return;
    musicBtn = el('button', 'gc-xmas-music');
    musicBtn.type = 'button';
    musicBtn.innerHTML = '<span class="gcx-eq"><i></i><i></i><i></i></span><span class="gcx-label">' + esc(cfg.music.title || (THEME === 'newyear' ? '元旦音乐' : '圣诞音乐')) + '</span>';
    musicBtn.setAttribute('aria-label', '开关背景音乐');
    document.body.appendChild(musicBtn);
    musicBtn.addEventListener('click', function () {
      if (Music.isPlaying() || (extAudio && !extAudio.paused)) {
        Music.stop(); extStop();
        setMusicUI(false);
        lsSet(LS_MUSIC, '0');
      } else {
        turnMusicOn(cfg);
        lsSet(LS_MUSIC, '1');
      }
    });
  }
  function setMusicUI(on) {
    if (!musicBtn) return;
    musicBtn.classList.toggle('playing', !!on);
    var label = musicBtn.querySelector('.gcx-label');
    if (label) label.textContent = (CFG && CFG.music && CFG.music.title) ? CFG.music.title : (THEME === 'newyear' ? '元旦音乐' : '圣诞音乐');
  }
  function turnMusicOn(cfg) {
    var useUrl = cfg.music.source === 'url' && cfg.music.url;
    var ok = useUrl ? extPlay(cfg) : Music.start(cfg.music.volume);
    setMusicUI(!!ok);
    return ok;
  }
  function turnMusicOff() {
    Music.stop(); extStop(); setMusicUI(false);
  }

  /* 浏览期间持续播放：首屏无手势时浏览器会拦截，绑定首次交互再启动 */
  function armMusicAutoStart(cfg) {
    if (!cfg.music.on || !cfg.music.autoplay) return;
    var remembered = lsGet(LS_MUSIC);
    if (remembered === '0') { setMusicUI(false); return; }
    var fired = false;
    function once() {
      if (fired) return;
      fired = true;
      if (lsGet(LS_MUSIC) === '0') return;
      turnMusicOn(cfg);
    }
    // 先尝试直接启动（部分浏览器允许）
    setTimeout(function () {
      if (!turnMusicOn(cfg)) {
        ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(function (ev) {
          document.addEventListener(ev, once, { once: true, passive: true });
        });
      }
    }, 600);
  }

  /* ---------- 弹窗 ---------- */
  function pickPopupItem(cfg) {
    var list = (cfg.popup.rotation || []).filter(function (x) { return x && x.enabled; });
    if (!list.length) return { title: cfg.popup.title, sub: cfg.popup.sub, badge: cfg.popup.badge, ctaText: '', ctaHref: '' };
    if (!cfg.popup.rotate) return list[0];
    var idx = parseInt(lsGet(LS_POPUP_IDX) || '0', 10);
    if (!isFinite(idx) || idx < 0) idx = 0;
    var item = list[idx % list.length];
    lsSet(LS_POPUP_IDX, String((idx + 1) % list.length));
    return item;
  }

  // 站内已有全屏遮罩（公告、研究报告等运营弹窗）时不抢占，等它关掉再弹
  function blockingOverlay() {
    var kids = (document.body && document.body.children) ? document.body.children : [];
    var vw = window.innerWidth || 0, vh = window.innerHeight || 0;
    for (var i = 0; i < kids.length; i++) {
      var n = kids[i];
      if (!n || !n.className || String(n.className).indexOf('gc-xmas') >= 0) continue;
      var cs = null;
      try { cs = window.getComputedStyle(n); } catch (e) { continue; }
      if (!cs || cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (cs.pointerEvents === 'none') continue;            // 纯装饰层不算遮挡
      var op = parseFloat(cs.opacity);
      if (isFinite(op) && op < 0.2) continue;               // 透明未激活的遮罩层不算遮挡
      if (cs.position !== 'fixed') continue;
      var z = parseInt(cs.zIndex, 10);
      if (!isFinite(z) || z < 5000) continue;
      var r = n.getBoundingClientRect ? n.getBoundingClientRect() : null;
      if (!r || r.width < vw * 0.9 || r.height < vh * 0.9) continue;
      return n;
    }
    return null;
  }

  function showPopup(cfg, tries) {
    tries = tries || 0;
    if (!cfg.popup.on) return;
    if (fwBusy()) { setTimeout(function () { showPopup(cfg, tries); }, 700); return; }  // 烟花询问/烟花场在前台时让位
    if (ssGet(SS_POPUP) === '1') return;   // 同一会话只弹一次
    if (blockingOverlay() && tries < 4) {  // 让位给站内其它运营弹窗，最多等 3.2 秒，随后照常弹出
      setTimeout(function () { showPopup(cfg, tries + 1); }, 800);
      return;
    }
    ssSet(SS_POPUP, '1');

    var item = pickPopupItem(cfg);
    var mask = el('div', 'gc-xmas-mask');
    var card = el('div', 'gc-xmas-card' + (THEME === 'newyear' ? ' gc-ny-card' : ''));
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', item.title || (THEME === 'newyear' ? '元旦快乐' : '圣诞快乐'));

    var html = '';
    if (THEME === 'newyear') {
      // 元旦：顶部年份牌 → 中部烟花绽放 → 主文案 → 副文案（无圣诞树 / 花环 / 雪花）
      html += '<div class="gc-ny-year">' + esc(item.badge || cfg.popup.yearBadge || 'HAPPY NEW YEAR 2027') + '</div>';
      if (cfg.popup.fireworks !== false) html += fireworksHTML();
      html += '<h2 class="gc-ny-title">' + esc(item.title || cfg.popup.title || '元旦快乐') + '</h2>';
      if (item.sub) html += '<p class="gc-ny-sub">' + esc(item.sub) + '</p>';
    } else {
      if (item.badge) html += '<div class="gc-xmas-badge">' + esc(item.badge) + '</div>';
      html += '<h2 class="gc-xmas-title">' + esc(item.title || '圣诞快乐') + '</h2>';
      if (item.sub) html += '<p class="gc-xmas-sub">' + esc(item.sub) + '</p>';

      if (cfg.popup.tree) {
        html += '' +
          '<div class="gc-xmas-tree" aria-hidden="true">' +
          '  <svg class="gcx-star" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.6l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 16.9 5.9 20.2l1.4-6.8L2.2 8.7l6.9-.8z"/></svg>' +
          '  <div class="gcx-tree-body">' +
          '    <div class="gcx-tier t3"></div>' +
          '    <div class="gcx-tier t2"></div>' +
          '    <div class="gcx-tier t1"></div>' +
          '  </div>' +
          '  <div class="gcx-trunk"></div>' +
          '  <div class="gcx-ground"></div>' +
          '  <div class="gcx-orn" style="left:52px;top:86px;background:#ff8f9c;box-shadow:0 0 8px #ff8f9c"></div>' +
          '  <div class="gcx-orn" style="right:54px;top:96px;background:#9fe6ff;box-shadow:0 0 8px #9fe6ff;animation-delay:.3s"></div>' +
          '  <div class="gcx-orn" style="left:50%;top:64px;background:#ffe07a;box-shadow:0 0 8px #ffe07a;animation-delay:.6s"></div>' +
          '  <div class="gcx-orn" style="left:64px;bottom:44px;background:#b5f0a8;box-shadow:0 0 8px #b5f0a8;animation-delay:.9s"></div>' +
          '  <div class="gcx-gift g1"></div>' +
          '  <div class="gcx-gift g2"></div>' +
          '</div>';
      }
    }

    html += '<div class="gc-xmas-actions">';
    html += '<button class="gc-xmas-btn primary" data-act="main">' + esc(item.ctaText || (THEME === 'newyear' ? '去收藏馆看看' : '圣诞快乐')) + '</button>';
    html += '<button class="gc-xmas-btn ghost" data-act="later">' + (THEME === 'newyear' ? '先随便逛逛' : '先随便逛逛') + '</button>';
    html += '</div>';
    html += '<div class="gc-xmas-foot">民航客机收藏馆 · ' + (THEME === 'newyear' ? '元旦限定' : '节日限定') + '</div>';
    card.innerHTML = html;

    var closeBtn = el('button', 'gc-xmas-close', '✕');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', '关闭');
    card.appendChild(closeBtn);

    mask.appendChild(card);
    document.body.appendChild(mask);
    if (THEME !== 'newyear' && cfg.intro.snow) snowOn(20);

    function close() {
      mask.classList.add('gc-xmas-out');
      setTimeout(function () { if (mask.parentNode) mask.parentNode.removeChild(mask); }, 320);
      document.removeEventListener('keydown', onKey);
      if (THEME !== 'newyear') snowOff(600);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    closeBtn.addEventListener('click', close);
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });

    card.querySelector('[data-act="later"]').addEventListener('click', close);
    card.querySelector('[data-act="main"]').addEventListener('click', function () {
      close();
      if (item.ctaHref) {
        var href = String(item.ctaHref);
        if (href === 'prop') claimPropAndShow();
        else if (/^https?:\/\//i.test(href)) window.open(href, '_blank', 'noopener');
        else if (href.charAt(0) === '#') {
          var t = document.querySelector(href);
          if (t && t.scrollIntoView) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else window.location.href = href;
      } else {
        claimPropAndShow();
      }
    });
  }

  /* ---------- 节日专属头像框（圣诞主题） ----------
   * 规则（老板口径）：
   *  · 已登录：直接「领取成功，你已获得」+ 预览展示动画，随后头像处显示圣诞头像框；
   *  · 未登录：头像处出现「领取」入口，点击弹窗引导去登录领取。 */
  var FRAME_CLS = 'gc-xmas-frame';
  var PREVIEWED = 'gc_xmas_frame_previewed';

  function avatarSrcNow() {
    var img = document.getElementById('gcPfAvatar');
    var src = img && (img.getAttribute('src') || img.src);
    if (src && src.indexOf('data:') !== 0) return src;
    var cover = document.querySelector('.gc-pf-avatar, .gc-avatar, #gcPfAvatar');
    if (cover && cover.getAttribute && cover.getAttribute('src')) return cover.getAttribute('src');
    return '';
  }

  /* 把头像包成紧贴头像尺寸的容器，头像框/花环才能精准套在头像上 */
  /* 头像统一正圆裁切：object-fit:cover + border-radius:50%，清掉内层描边（外圈由头像框自己画一圈） */
  function roundAvatar(img) {
    if (!img || !img.style) return;
    img.style.borderRadius = '50%';
    img.style.objectFit = 'cover';
    img.style.objectPosition = 'center';
    img.style.border = '0';
    img.style.boxShadow = 'none';
    img.style.background = 'transparent';
  }

  function avatarHost(img) {
    if (!img || !img.parentNode) return null;
    roundAvatar(img);
    var par = img.parentNode;
    var wrap = img.__gcAvaWrap;
    if (wrap && wrap.parentNode === par) return wrap;
    if (par.classList && par.classList.contains('gc-xmas-ava-wrap')) {
      img.__gcAvaWrap = par;
      return par;
    }
    wrap = document.createElement('span');
    wrap.className = 'gc-xmas-ava-wrap';
    par.insertBefore(wrap, img);
    wrap.appendChild(img);
    img.__gcAvaWrap = wrap;
    return wrap;
  }

  function paintFrame() {
    var img = document.getElementById('gcPfAvatar');
    var host = avatarHost(img);
    if (!host) return false;
    var isNY = (propState.style === 'fireworks' || propState.style === 'newyear');
    if (host.querySelector('.' + FRAME_CLS) || host.querySelector('.gc-ny-frame') || host.querySelector('.gc-xmas-ring')) {
      host.classList.add('gc-xmas-frame-host');
      return true;
    }
    try {
      var cs = window.getComputedStyle(host);
      if (cs.position === 'static') host.style.position = 'relative';
    } catch (e) {}
    host.classList.add('gc-xmas-frame-host');
    // 圣诞框的环由 paintRing() 单独画（画两套会变成「圈中圈」），这里只负责元旦烟花框
    if (!isNY) return true;
    var f = el('span', 'gc-ny-frame');
    // 元旦烟花框：只一圈外环 + 环上炸点 + 年份牌，头像内部不放任何装饰
    f.innerHTML =
      '<span class="gcnf-ring"></span>' +
      '<span class="gcnf-dot d1"></span><span class="gcnf-dot d2"></span>' +
      '<span class="gcnf-dot d3"></span><span class="gcnf-dot d4"></span>' +
      '<span class="gcnf-plate">' + esc(yearOf(CFG && CFG.popup)) + '</span>';
    host.appendChild(f);
    return true;
  }

  function clearFrame() {
    var fs = document.querySelectorAll('.' + FRAME_CLS + ', .gc-ny-frame');
    for (var i = 0; i < fs.length; i++) {
      if (fs[i].parentNode) fs[i].parentNode.removeChild(fs[i]);
    }
  }

  /* 已登录：领取成功预览动画 */
  function showFramePreview(name, after) {
    var mask = el('div', 'gc-xmas-mask gc-gift-mask');
    var card = el('div', 'gc-xmas-card gc-gift-card');
    var av = avatarSrcNow();
    card.innerHTML =
      '<div class="gcg-badge">' + (THEME === 'newyear' ? 'HAPPY NEW YEAR 2027' : 'MERRY CHRISTMAS') + '</div>' +
      '<div class="gcg-stage">' +
        '<span class="gcg-ring-a"></span><span class="gcg-ring-b"></span>' +
        (av ? '<img class="gcg-ava" src="' + esc(av) + '" alt="我的头像">' : '<span class="gcg-ava gcg-ava-ph">' + (THEME === 'newyear' ? '✦' : '🎅') + '</span>') +
        (THEME === 'newyear'
          ? '<span class="gcg-frame-demo"><span class="gcnf-ring"></span><span class="gcnf-dot d1"></span><span class="gcnf-dot d2"></span><span class="gcnf-dot d3"></span><span class="gcnf-dot d4"></span></span>'
          : '<span class="gcg-frame-demo"><span class="gcf-halo"></span><span class="gcf-star st1">✦</span><span class="gcf-star st2">✦</span></span>') +
        '<span class="gcg-flake f1">✦</span><span class="gcg-flake f2">✦</span><span class="gcg-flake f3">✦</span>' +
        '<span class="gcg-flake f4">✦</span>' +
      '</div>' +
      '<h3 class="gcg-title">领取成功，你已获得</h3>' +
      '<p class="gcg-sub">' + (THEME === 'newyear' ? '元旦限定头像框' : '圣诞限定头像框') + '「' + esc(name || (THEME === 'newyear' ? '元旦烟花' : '圣诞花环')) + '」<br>已经戴在你的头像上啦</p>' +
      '<div class="gc-xmas-actions">' +
        '<button type="button" class="gc-xmas-btn primary" data-act="go">看看我的头像</button>' +
        '<button type="button" class="gc-xmas-btn ghost" data-act="later">继续逛逛</button>' +
      '</div>';
    mask.appendChild(card);
    document.body.appendChild(mask);
    if (THEME !== 'newyear' && typeof snowOn === 'function') snowOn(18);

    function close() {
      mask.classList.add('gc-xmas-out');
      setTimeout(function () { if (mask.parentNode) mask.parentNode.removeChild(mask); }, 300);
      if (THEME !== 'newyear' && typeof snowOff === 'function') snowOff(500);
      if (typeof after === 'function') after();
    }
    card.querySelector('[data-act="later"]').addEventListener('click', close);
    card.querySelector('[data-act="go"]').addEventListener('click', function () {
      close();
      // 打开账号中心「个人中心」，让老板直接看到头像上的圣诞框
      try {
        if (window.gcAccount && typeof window.gcAccount.open === 'function') window.gcAccount.open('profile');
        else if (window.gcAccount && typeof window.gcAccount.open === 'function') window.gcAccount.open();
      } catch (e) {}
      var tries = 0;
      (function jump() {
        var img = document.getElementById('gcPfAvatar');
        if (img && img.offsetHeight) {
          if (img.scrollIntoView) img.scrollIntoView({ behavior: 'smooth', block: 'center' });
          var host = avatarHost(img) || img.parentNode;
          if (host) {
            host.classList.add('gc-xmas-pop');
            setTimeout(function () { host.classList.remove('gc-xmas-pop'); }, 1600);
          }
          return;
        }
        if (tries++ < 20) setTimeout(jump, 200);
      })();
    });
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });
  }

  /* 未登录：点击弹窗窗口 → 引导去领取（登录后自动领取） */
  function showGiftGate() {
    var mask = el('div', 'gc-xmas-mask gc-gift-mask');
    var card = el('div', 'gc-xmas-card gc-gift-card');
    card.innerHTML =
      '<div class="gcg-badge">' + (THEME === 'newyear' ? 'NEW YEAR GIFT' : 'CHRISTMAS GIFT') + '</div>' +
      '<div class="gcg-stage gcg-stage-lock">' +
        '<span class="gcg-ring-a"></span>' +
        '<span class="gcg-ava gcg-ava-ph">' + (THEME === 'newyear' ? '✦' : '🎄') + '</span>' +
        '<span class="gcg-lock">🔒</span>' +
      '</div>' +
      '<h3 class="gcg-title">登录后即可领取</h3>' +
      '<p class="gcg-sub">' + (THEME === 'newyear' ? '元旦限定头像框' : '圣诞限定头像框') + '「' + esc(propState.name || (THEME === 'newyear' ? '元旦烟花' : '圣诞花环')) + '」<br>登录成功会自动发到你的头像上，不用再点一次</p>' +
      '<div class="gc-xmas-actions">' +
        '<button type="button" class="gc-xmas-btn primary" data-act="login">去登录领取</button>' +
        '<button type="button" class="gc-xmas-btn ghost" data-act="later">先逛逛</button>' +
      '</div>';
    mask.appendChild(card);
    document.body.appendChild(mask);

    function close() {
      mask.classList.add('gc-xmas-out');
      setTimeout(function () { if (mask.parentNode) mask.parentNode.removeChild(mask); }, 300);
    }
    card.querySelector('[data-act="later"]').addEventListener('click', close);
    card.querySelector('[data-act="login"]').addEventListener('click', function () {
      close();
      if (window.gcAccount && typeof window.gcAccount.open === 'function') {
        window.gcAccount.open();
      } else {
        var btn = document.querySelector('[data-gc-login], .gc-login-entry, #gcLoginBtn');
        if (btn && btn.click) btn.click();
        else toast('请先在页面右上角登录，登录后会自动发放头像框');
      }
    });
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });
  }

  /* 未登录时在头像旁挂一个「领取」入口 */
  function paintGiftEntry(cfg) {
    var img = document.getElementById('gcPfAvatar');
    var host = avatarHost(img);
    // 未登录时个人中心在登录墙内，入口回退到右上角账号按钮旁
    if (!host || !host.offsetParent) {
      var acctBtn = document.getElementById('gcAcctBtn');
      if (!acctBtn || !acctBtn.parentNode) return;
      host = acctBtn.parentNode;
      if (host.querySelector('.gc-xmas-gift-entry')) return;
      var b2 = el('button', 'gc-xmas-gift-entry is-dock', THEME === 'newyear' ? '领取元旦框' : '领取圣诞框');
      b2.type = 'button';
      b2.title = '登录即可领取' + (THEME === 'newyear' ? '元旦' : '圣诞') + '限定头像框';
      b2.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        propState.name = (cfg && cfg.prop && cfg.prop.name) || propState.name;
        showGiftGate();
      });
      host.appendChild(b2);
      return;
    }
    if (host.querySelector('.gc-xmas-gift-entry')) return;
    try {
      var cs = window.getComputedStyle(host);
      if (cs.position === 'static') host.style.position = 'relative';
    } catch (e) {}
    var b = el('button', 'gc-xmas-gift-entry', '领取');
    b.type = 'button';
    b.title = '登录即可领取' + (THEME === 'newyear' ? '元旦' : '圣诞') + '限定头像框';
    b.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      propState.name = (cfg && cfg.prop && cfg.prop.name) || propState.name;
      showGiftGate();
    });
    host.appendChild(b);
  }

  /* ---------- 头像圣诞花环道具 ---------- */
  var propState = { active: false, owned: false, wear: false, name: '', style: 'wreath', frames: [], stale: false, authFail: '' };
  var propChip = null, propKeepTimer = null;
  var FRAMES_CACHE = 'gc_festival_frames_v1';

  /* 收藏本地快照：接口 401 / 网络失败时用它兜底渲染，绝不把「已领取」显示成「未领取」 */
  function cacheFrames(frames) {
    if (!Array.isArray(frames) || !frames.length) return;
    try { lsSet(FRAMES_CACHE, JSON.stringify({ at: Date.now(), frames: frames })); } catch (e) {}
  }
  function cachedFrames() {
    try {
      var o = JSON.parse(lsGet(FRAMES_CACHE) || 'null');
      if (o && Array.isArray(o.frames) && o.frames.length) return o.frames;
    } catch (e) {}
    return [];
  }
  function currentWorn() {
    var list = propState.frames || [];
    for (var i = 0; i < list.length; i++) if (list[i] && list[i].wear) return list[i];
    return null;
  }

  function paintRing() {
    var img = document.getElementById('gcPfAvatar');
    var host = avatarHost(img);
    if (!host) return false;
    if (host.querySelector('.gc-xmas-ring')) { host.classList.add('gc-xmas-ring-host'); return true; }
    try {
      var cs = window.getComputedStyle(host);
      if (cs.position === 'static') host.style.position = 'relative';
    } catch (e) {}
    host.classList.add('gc-xmas-ring-host');
    var ring = el('span', 'gc-xmas-ring');
    // 只保留外圈一圈：不再往环内侧挂铃铛等挂饰
    host.appendChild(ring);
    return true;
  }
  function clearRing() {
    var rings = document.querySelectorAll('.gc-xmas-ring');
    for (var i = 0; i < rings.length; i++) {
      if (rings[i].parentNode) rings[i].parentNode.removeChild(rings[i]);
    }
  }
  function paintChip() {
    if (!propState.owned) return;
    if (propChip && propChip.parentNode) return;
    var host = document.getElementById('gcAcctProfile') || document.querySelector('.gc-pf-head');
    if (!host) return;
    propChip = el('button', 'gc-xmas-shuffle');
    propChip.type = 'button';
    propChip.style.position = 'static';
    propChip.style.marginTop = '6px';
    propChip.title = (THEME === 'newyear' ? '元旦限定头像框' : '圣诞限定头像道具');
    propChip.addEventListener('click', function () {
      var next = !propState.wear;
      propApi({ action: next ? 'wear' : 'takeoff' }, function (res) {
        if (res && res.ok) {
          propState.wear = !!(res.prop && (res.prop.wear === true || res.prop.wearing === true));
          applyWear();
          toast(propState.wear ? '已佩戴「' + propState.name + '」花环' : '已取下花环');
        } else {
          toast((res && (res.hint || res.error)) || '操作失败，请稍后再试');
        }
      });
    });
    var anchor = document.getElementById('gcPfBadge');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(propChip, anchor.nextSibling);
    else host.appendChild(propChip);
    paintChipLabel();
  }
  function paintChipLabel() {
    if (!propChip) return;
    var ic = (propState.style === 'fireworks' || propState.style === 'newyear') ? '✦' : '🎄';
    propChip.innerHTML = '<span>' + ic + '</span><span>' + esc(propState.name || '节日头像框') + (propState.wear ? ' · 佩戴中' : ' · 已取下') + '</span>';
  }
  function applyWear() {
    var worn = currentWorn();
    /* wear 以「正在佩戴的那枚框」为准：旧代码取下后 propState.wear 不复位，画面永远摘不掉 */
    propState.wear = !!worn;
    if (worn) {
      propState.name = worn.name || propState.name;
      propState.style = worn.style || propState.style;
    }
    var isNY = (propState.style === 'fireworks' || propState.style === 'newyear');
    /* 先清干净再画：从元旦框切到圣诞框时不清 gc-ny-frame 会叠成两层，看起来像「切换失效」 */
    clearFrame();
    clearRing();
    if (propState.wear) {
      paintFrame();
      if (!isNY) paintRing();
    }
    paintChipLabel();
    renderCollect();
  }

  function propApi(body, cb) {
    var tok = acctToken();
    if (!tok) { if (cb) cb(null); return; }
    getJSON('/api/festival-prop', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-gc-token': tok },
      body: JSON.stringify(Object.assign({ token: tok }, body || {}))
    }).then(function (res) {
      if (res && res.ok) propState.authFail = '';
      else if (isAuthErr(res)) propState.authFail = res.error;
      if (cb) cb(res);
    });
  }

  /* 401 统一出口：登录过期 ≠ 未登录，提示与动作都分开 */
  function authFail(res) {
    if (!isAuthErr(res)) return false;
    propState.stale = true;
    if (hasToken() && (res.error === 'token_expired' || res.error === 'token_invalid' || res.error === 'unauthorized')) {
      toast('登录状态已过期，请重新登录后继续操作');
    } else {
      toast('请先登录后再领取头像框');
    }
    renderCollect();
    openLoginForFrame();
    return true;
  }

  function loadProp(cfg) {
    if (!cfg.prop.on) return;
    var tok = acctToken();
    if (!tok) {
      // 未登录：头像处给「领取」入口，点击弹窗引导登录（登录后自动同步收藏）
      propState.stale = cachedFrames().length > 0;
      watchAvatar(paintGiftEntry, cfg);
      renderCollect(cfg);
      return;
    }
    getJSON('/api/festival-prop', { headers: { 'x-gc-token': tok } }).then(function (res) {
      if (!res || !res.ok) {
        /* 登录过期 / 接口异常：保留上次同步的收藏快照，渲染成「待同步」而不是「未领取」 */
        if (isAuthErr(res)) propState.authFail = res.error;
        propState.stale = cachedFrames().length > 0;
        renderCollect(cfg);
        return;
      }
      propState.authFail = '';
      propState.stale = false;
      propState.active = !!res.active;
      propState.name = (res.prop && res.prop.name) || cfg.prop.name;
      propState.style = (res.prop && res.prop.style) || cfg.prop.style;
      propState.owned = !!(res.prop && res.prop.owned);
      propState.frames = Array.isArray(res.frames) ? res.frames : [];
      applyFrames(propState.frames);
      renderCollect(cfg);

      if (!propState.active) {
        // 活动关闭或过期：收掉花环，避免残留
        clearRing();
        return;
      }
      if (!propState.owned) {
        // 期限内首次进入自动发放
        propApi({ action: 'claim' }, function (r2) {
          if (r2 && r2.ok && r2.prop) {
            propState.owned = !!r2.prop.owned;
            propState.wear = !!(r2.prop.wear === true || r2.prop.wearing === true);
            applyWear();
            paintChip();
            if (ssGet(PREVIEWED) !== '1') {
              ssSet(PREVIEWED, '1');
              setTimeout(function () { showFramePreview(propState.name); }, 620);
            }
          }
        });
      } else {
        applyWear();
        paintChip();
      }
      // 个人中心可能异步渲染，兜底保持挂载
      if (propKeepTimer) clearInterval(propKeepTimer);
      var tries = 0;
      propKeepTimer = setInterval(function () {
        tries++;
        var isNY2 = (propState.style === 'fireworks' || propState.style === 'newyear');
        if (propState.owned && propState.wear && !isNY2) paintRing();
        if (propState.owned) paintChip();
        if (tries > 40) clearInterval(propKeepTimer);
      }, 1500);
    });
  }

  /* 个人中心是异步渲染的：等 #gcPfAvatar 出现再挂载 */
  function watchAvatar(fn, cfg) {
    if (!document.getElementById('gcPfAvatar')) {
      var tries = 0;
      var t = setInterval(function () {
        tries++;
        if (document.getElementById('gcPfAvatar')) {
          clearInterval(t);
          fn(cfg);
        } else if (tries > 60) {
          clearInterval(t);
        }
      }, 500);
      return;
    }
    fn(cfg);
  }

  function claimPropAndShow() {
    var tok = acctToken();
    // 未登录：点击弹窗窗口即可去领取（弹窗内引导登录，登录后自动发放）
    if (!tok) { showGiftGate(); return; }
    propApi({ action: 'claim' }, function (res) {
      if (res && res.ok && res.prop) {
        propState.owned = !!res.prop.owned;
        propState.active = true;
        if (Array.isArray(res.frames) && res.frames.length) applyFrames(res.frames);
        applyWear();
        paintChip();
        showFramePreview(propState.name);
      } else {
        if (authFail(res)) return;
        toast((res && (res.hint || res.error)) || '暂时无法领取');
      }
    });
  }

  /* ---------- 元旦可视化小组件 ---------- */
  function sparksHTML(count) {
    var h = '';
    for (var i = 0; i < (count || 10); i++) h += '<i style="--i:' + i + '"></i>';
    return h;
  }
  function yearOf(src) {
    var t = '';
    if (src && src.title) t = String(src.title);
    if (src && src.yearBadge) t += ' ' + String(src.yearBadge);
    var m = t.match(/20\d{2}/);
    if (m) return m[0];
    if (src && src.year) return String(src.year);
    return '2027';
  }
  /* 弹窗中部烟花绽放动画 */
  function fireworksHTML() {
    return '<div class="gc-ny-fw" aria-hidden="true">' +
      '<span class="gcnf-burst b1">' + sparksHTML(10) + '</span>' +
      '<span class="gcnf-burst b2">' + sparksHTML(10) + '</span>' +
      '<span class="gcnf-burst b3">' + sparksHTML(8) + '</span>' +
      '<span class="gcnf-core"></span>' +
      '</div>';
  }
  /* 元旦横幅：红金渐变底 +「元旦快乐」大字 + 年份牌 + 烟花点缀（无圣诞树/花环/雪花） */
  function newYearBannerHTML(it) {
    var y = yearOf(it) === '2027' ? yearOf(CFG && CFG.popup) : yearOf(it);
    return '<span class="gcnb-fw" aria-hidden="true">' +
        '<span class="gcnb-burst"></span><span class="gcnb-burst d2"></span><span class="gcnb-burst d3"></span>' +
      '</span>' +
      '<span class="gcnb-main">' +
        '<span class="gcnb-greet">元旦快乐</span>' +
        '<span class="gcnb-year">' + esc(y) + '</span>' +
      '</span>' +
      (it.sub ? '<span class="gcnb-sub">' + esc(it.sub) + '</span>' : '') +
      (it.href ? '<a class="gcnb-link" href="' + esc(it.href) + '">查看</a>' : '');
  }

  /* ---------- 顶部节日横幅 ---------- */
  function paintBanner(cfg) {
    if (!cfg.banner || !cfg.banner.on) return;
    var isNY = THEME === 'newyear';
    if (ssGet(isNY ? SS_BANNER_NY : SS_BANNER) === '1') return;
    var list = (cfg.banner.items || []).filter(function (x) { return x && x.enabled; });
    if (!list.length) return;
    var it = list[0];
    if (document.querySelector(isNY ? '.gc-ny-banner' : '.gc-xmas-banner')) return;

    var bar = el('div', isNY ? 'gc-ny-banner' : 'gc-xmas-banner');
    var inner;
    if (isNY) {
      inner = newYearBannerHTML(it);
    } else {
      inner = '<span class="gcx-bn-ic">🎄</span><span class="gcx-bn-t">' + esc(it.title) + '</span>';
      if (it.sub) inner += '<span class="gcx-bn-s">' + esc(it.sub) + '</span>';
      if (it.href) inner += '<a href="' + esc(it.href) + '">查看</a>';
    }
    bar.innerHTML = inner;
    var x = el('button', isNY ? 'gcnb-x' : 'gcx-bn-x', '✕');
    x.type = 'button';
    x.setAttribute('aria-label', '关闭横幅');
    x.addEventListener('click', function () {
      ssSet(isNY ? SS_BANNER_NY : SS_BANNER, '1');
      bar.style.display = 'none';
    });
    bar.appendChild(x);
    var host = document.querySelector('.app-container') || document.body;
    host.insertBefore(bar, host.firstChild);
  }

  /* ---------- 我的页 · 头像框收藏栏 ----------
   * 需求口径：我的页可见收藏栏并标注节日与有效期；右上角「全部领取」一次拿全，
   * 领取时逐个点亮 + 弹跳动画；已拥有可随时换上换下且不会被收回；未登录点击提示先登录。 */
  var collectEl = null;
  var COLLECT_TIP = '节日期间登录，头像框会自动送到你的收藏里；这里会显示每个框对应的节日与有效期。' +
    '想一次拿全？点右上角「全部领取」，当前开放的头像框会一次性归你所有，领取过程有逐个点亮的动画。' +
    '已经拥有的框可以随时换上或换下，换下的框不会被收回。未登录时点击头像框会提示先登录，登录后即可领取并自动佩戴。';

  function frameListForUI(cfg) {
    var live = propState.frames || [];
    if (live.length) return live;
    /* 接口没拿到（登录过期 / 离线）：用本地快照，宁可显示「待同步」也不把已领取的框显示成未领取 */
    var cached = cachedFrames();
    if (cached.length) {
      propState.frames = cached;
      propState.stale = true;
      return cached;
    }
    var src = (cfg && cfg.prop && cfg.prop.frames) || [];
    return src.map(function (f) {
      return {
        key: f.key,
        name: f.name,
        style: f.style,
        festival: f.festival || '',
        desc: f.desc || '',
        period: (f.startDate && f.endDate) ? (f.startDate + ' ~ ' + f.endDate) : '',
        available: f.enabled !== false,
        owned: false,
        wear: false
      };
    });
  }

  function frameStyleClass(style) {
    var st = String(style || '');
    if (st === 'fireworks' || st === 'newyear') return 'is-newyear';
    if (st === 'wreath') return 'is-wreath';
    if (st === 'santa') return 'is-santa';
    return 'is-star';
  }

  function collectItemHTML(f, av) {
    var state = f.wear ? '佩戴中 · 点击取下' : (f.owned ? '已拥有 · 点击佩戴' : '未拥有 · 点击领取');
    var cls = 'gcnc-item ' + frameStyleClass(f.style) + (f.owned ? ' owned' : '') + (f.wear ? ' worn' : '');
    return '<button type="button" class="' + cls + '" data-key="' + esc(f.key) + '">' +
      '<span class="gcnc-ava">' +
        (av ? '<img src="' + esc(av) + '" alt="">' : '<span class="gcnc-ava-ph">✦</span>') +
        '<span class="gcnc-ring"></span>' +
      '</span>' +
      '<span class="gcnc-name">' + esc(f.name) + '</span>' +
      '<span class="gcnc-meta">' + esc([f.festival, f.period].filter(Boolean).join(' · ') || '节日限定') + '</span>' +
      '<span class="gcnc-state">' + state + '</span>' +
      '</button>';
  }

  function renderCollect(cfg) {
    if (!collectEl) return;
    cfg = cfg || CFG;
    var list = frameListForUI(cfg);
    var av = avatarSrcNow();
    var owned = 0;
    list.forEach(function (f) { if (f.owned) owned++; });
    var html = '<div class="gcnc-head">' +
      '<span class="gcnc-title">头像框收藏<span class="gcnc-count">' + owned + '/' + list.length + '</span></span>' +
      '<button type="button" class="gcnc-all" data-act="all">全部领取</button>' +
      '</div><div class="gcnc-list">';
    list.forEach(function (f) { html += collectItemHTML(f, av); });
    html += '</div>';
    if (propState.stale) {
      html += '<p class="gcnc-tip gcnc-stale">' +
        (propState.authFail ? '登录状态已过期' : '暂时连不上服务端') +
        '，当前显示的是上次同步的收藏；重新登录或刷新后会自动同步，已领取的框不会丢。</p>';
    }
    html += '<p class="gcnc-tip">' + esc(COLLECT_TIP) + '</p>';
    collectEl.innerHTML = html;
  }

  function openLoginForFrame() {
    watchLoginThenSync();
    if (window.gcAccount && typeof window.gcAccount.open === 'function') {
      try { window.gcAccount.open(); return; } catch (e) {}
    }
    var btn = document.querySelector('[data-gc-login], .gc-login-entry, #gcLoginBtn');
    if (btn && btn.click) { btn.click(); return; }
    toast('请先在页面右上角登录，登录后即可领取头像框');
  }

  /* ---------- 登录成功后自动同步收藏 ----------
     登录成功前收藏栏是「未登录」分支，登录后必须重新拉接口，否则用户点了框仍看到旧状态。 */
  function onAcctLogin() {
    if (!CFG || !CFG.prop || !CFG.prop.on) return;
    propState.stale = false;
    propState.authFail = '';
    loadProp(CFG);
    renderCollect(CFG);
    setTimeout(function () { if (CFG) renderCollect(CFG); }, 1200);
  }

  var loginWatch = null;
  /* gc-account 版本较旧、没有广播事件时，靠轮询令牌出现来兜底同步 */
  function watchLoginThenSync() {
    if (loginWatch || !CFG) return;
    var before = acctToken();
    var ticks = 0;
    loginWatch = setInterval(function () {
      ticks++;
      var now = acctToken();
      if (now && now !== before) {
        clearInterval(loginWatch); loginWatch = null;
        onAcctLogin();
        return;
      }
      if (ticks > 120) { clearInterval(loginWatch); loginWatch = null; }
    }, 1000);
  }

  window.addEventListener('gc:acct-login', onAcctLogin);
  window.addEventListener('gc:acct-logout', function () {
    propState.stale = cachedFrames().length > 0;
    renderCollect(CFG);
  });
  window.addEventListener('storage', function (e) { if (e && e.key === TK) onAcctLogin(); });

  function applyFrames(frames) {
    if (!Array.isArray(frames) || !frames.length) return;
    propState.frames = frames;
    cacheFrames(frames);
    var worn = null;
    frames.forEach(function (f) { if (f && f.wear) worn = f; });
    /* 关键：没有佩戴中的框时要把 wear 复位。旧代码只在「有佩戴」时更新状态，
       取下后 propState.wear 仍是 true，头像上的框永远摘不掉，表现就是「无法切换」。 */
    propState.wear = !!worn;
    if (worn) {
      propState.owned = true;
      propState.name = worn.name || propState.name;
      propState.style = worn.style || propState.style;
    }
  }

  /* 逐个点亮：每次间隔 240ms，点亮时给卡片加 .lit 触发弹跳 */
  function lightUpSequentially(done) {
    if (!collectEl) { if (done) done(); return; }
    var items = collectEl.querySelectorAll('.gcnc-item');
    var i = 0;
    (function step() {
      if (i >= items.length) { if (done) done(); return; }
      var it = items[i];
      it.classList.add('lit');
      setTimeout(function () { it.classList.remove('lit'); }, 640);
      i++;
      setTimeout(step, 240);
    })();
  }

  function claimAllFrames() {
    if (!hasToken()) { toast('请先登录后再领取头像框'); openLoginForFrame(); return; }
    var btn = collectEl ? collectEl.querySelector('.gcnc-all') : null;
    if (btn) { btn.disabled = true; btn.textContent = '领取中…'; }
    propApi({ action: 'claimAll' }, function (res) {
      if (btn) { btn.disabled = false; btn.textContent = '全部领取'; }
      if (!res || !res.ok) {
        if (authFail(res)) return;
        toast((res && (res.hint || res.error)) || '领取失败，请稍后再试');
        return;
      }
      applyFrames(res.frames);
      renderCollect();
      lightUpSequentially(function () {
        applyWear();
        paintChip();
        renderCollect();
        toast('已获得全部 ' + ((res.frames || []).length) + ' 个头像框');
      });
    });
  }

  function onCollectClick(e) {
    var allBtn = e.target.closest ? e.target.closest('[data-act="all"]') : null;
    if (allBtn) { claimAllFrames(); return; }
    var item = e.target.closest ? e.target.closest('.gcnc-item') : null;
    if (!item) return;
    var key = item.getAttribute('data-key');
    if (!key) return;
    if (!hasToken()) { toast('请先登录后再领取头像框'); openLoginForFrame(); return; }
    var list = frameListForUI(CFG);
    var f = null;
    list.forEach(function (x) { if (x.key === key) f = x; });
    if (!f) return;
    if (!f.owned) {
      propApi({ action: 'claim', key: key }, function (res) {
        if (!res || !res.ok) {
          if (authFail(res)) return;
          toast((res && (res.hint || res.error)) || '暂时无法领取');
          return;
        }
        applyFrames(res.frames);
        renderCollect();
        var el2 = collectEl ? collectEl.querySelector('.gcnc-item[data-key="' + key + '"]') : null;
        if (el2) {
          el2.classList.add('lit');
          setTimeout(function () { el2.classList.remove('lit'); }, 640);
        }
        toast('已领取「' + f.name + '」');
      });
      return;
    }
    var next = !f.wear;
    propApi({ action: next ? 'wear' : 'takeoff', key: key }, function (res) {
      if (!res || !res.ok) {
        if (authFail(res)) return;
        toast((res && (res.hint || res.error)) || '操作失败，请稍后再试');
        return;
      }
      applyFrames(res.frames);
      applyWear();
      paintChip();
      renderCollect();
      toast(next ? '已佩戴「' + f.name + '」' : '已取下「' + f.name + '」');
    });
  }

  var collectKeep = null;
  function keepCollect(cfg) {
    if (collectKeep) clearInterval(collectKeep);
    var tries = 0;
    collectKeep = setInterval(function () {
      tries++;
      if (tries > 60) { clearInterval(collectKeep); collectKeep = null; return; }
      if (!collectEl) return;
      var host = document.getElementById('gcAcctProfile');
      if (!host) return;
      if (document.contains(collectEl)) return;
      var head = host.querySelector('.gc-pf-head');
      if (head && head.parentNode) head.parentNode.insertBefore(collectEl, head.nextSibling);
      else host.insertBefore(collectEl, host.firstChild);
      renderCollect(cfg);
    }, 2000);
  }

  function paintCollection(cfg) {
    if (!cfg || !cfg.prop || !cfg.prop.on) return;
    var host = document.getElementById('gcAcctProfile');
    if (!host) {
      var tries = 0;
      var t = setInterval(function () {
        tries++;
        var h = document.getElementById('gcAcctProfile');
        if (h) { clearInterval(t); paintCollection(cfg); }
        else if (tries > 120) { clearInterval(t); }
      }, 500);
      return;
    }
    if (collectEl && collectEl.parentNode) { renderCollect(cfg); return; }
    collectEl = el('div', 'gc-ny-collect');
    collectEl.addEventListener('click', onCollectClick);
    var head = host.querySelector('.gc-pf-head');
    if (head && head.parentNode) head.parentNode.insertBefore(collectEl, head.nextSibling);
    else host.insertBefore(collectEl, host.firstChild);
    renderCollect(cfg);
    keepCollect(cfg);
  }

  /* ---------- 首屏「换一批」 ---------- */
  function shufflePool(pool, n) {
    var arr = pool.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr.slice(0, Math.max(1, Math.min(n, arr.length)));
  }

  function paintShuffle(cfg) {
    if (!cfg.hero || !cfg.hero.on || !cfg.hero.shuffle) return;
    var host = document.getElementById('heroBanner');
    if (!host) return;
    if (host.querySelector('.gc-xmas-shuffle')) return;
    var btn = el('button', 'gc-xmas-shuffle');
    btn.type = 'button';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg><span>' + esc(cfg.hero.shuffleLabel || '换一批') + '</span>';
    btn.addEventListener('click', function () {
      if (typeof window.gcHeroApplyIds !== 'function') {
        toast('首屏还在加载，稍后再试一次');
        return;
      }
      var pool = (cfg.hero.ids || []).slice(0, cfg.hero.maxPool || 10);
      if (pool.length < 2) { toast('后台机型池不足，请再添加几个机型'); return; }
      var picked = shufflePool(pool, Math.min(4, pool.length));
      var ok = window.gcHeroApplyIds(picked);
      var tries = 0;
      while (ok === false && tries < 6 && pool.length > 4) {
        tries++;
        picked = shufflePool(pool, Math.min(4, pool.length));
        ok = window.gcHeroApplyIds(picked);
      }
      if (ok === false) { toast('机型池还不够多，去后台再加几个机型就有新一批啦'); return; }
      btn.classList.add('spin');
      setTimeout(function () { btn.classList.remove('spin'); }, 620);
      toast('已换一批 · ' + picked.length + ' 架机型');
    });
    host.appendChild(btn);
  }

  /* ---------- 元旦烟花秀：询问 → 遮罩展开 → 播放 → 收尾弹入 ---------- */
  var SS_FW_LATER = 'gc_nyfw_later';
  var SS_FW_SEEN = 'gc_nyfw_seen';
  var fwAsking = false;
  var fwLayer = null;
  var fwEngine = null;
  var fwTimers = [];
  var fwAfterPopup = null;

  function fwCfg() {
    return (CFG && CFG.fireworks && typeof CFG.fireworks === 'object') ? CFG.fireworks : null;
  }

  /* 询问卡或烟花场正在前台时，主弹窗必须让位：两条链路永远只出现一个 */
  function fwBusy() { return fwAsking || !!fwLayer; }

  /* 本次会话不再询问（关页面/换标签页后重新询问，符合「下次再说」语义） */
  function fwLater() { try { sessionStorage.setItem(SS_FW_LATER, '1'); } catch (e) {} }

  function fwDue() {
    var f = fwCfg();
    if (!f || !f.on) return false;
    if (f.active === false) return false;          // 服务端按北京时间算好的窗口（元旦当天）
    if (f.ask === false) return false;             // 只上架不自动询问
    if (ssGet(SS_FW_LATER) === '1' || ssGet(SS_FW_SEEN) === '1') return false;
    return true;
  }

  function fwAfter(ms, fn) {
    var id = setTimeout(function () {
      fwTimers = fwTimers.filter(function (x) { return x !== id; });
      fn();
    }, ms);
    fwTimers.push(id);
    return id;
  }

  function fwClearTimers() {
    for (var i = 0; i < fwTimers.length; i++) clearTimeout(fwTimers[i]);
    fwTimers = [];
  }

  function showFwAsk(after) {
    if (fwBusy()) return false;
    if (!fwDue()) return false;
    var f = fwCfg() || {};
    var mask = el('div', 'gc-xmas-mask gcnf-ask-mask');
    var card = el('div', 'gcnf-ask');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-label', f.title || '元旦烟花秀');
    card.innerHTML = '' +
      '<div class="gcnf-ask-glow" aria-hidden="true"></div>' +
      '<div class="gcnf-ask-badge">' + esc(f.year || '2027') + '</div>' +
      '<h2 class="gcnf-ask-title">' + esc(f.title || '元旦烟花秀') + '</h2>' +
      (f.askText ? '<p class="gcnf-ask-text">' + esc(f.askText) + '</p>' : '') +
      '<p class="gcnf-ask-tip"><span class="gcnf-ask-ico" aria-hidden="true">♪</span><span>' + esc(f.volumeTip || '音量可能比较大，建议先把设备音量调小一点') + '</span></p>' +
      '<div class="gcnf-ask-actions">' +
        '<button type="button" class="gc-xmas-btn primary" data-act="go">' + esc(f.cta || '是，放给我看') + '</button>' +
        '<button type="button" class="gc-xmas-btn ghost" data-act="later">' + esc(f.later || '下次再说') + '</button>' +
      '</div>' +
      '<div class="gcnf-ask-foot">民航客机收藏馆 · 元旦限定</div>';
    mask.appendChild(card);
    document.body.appendChild(mask);
    fwAsking = true;
    requestAnimationFrame(function () { card.classList.add('in'); });

    var closed = false;
    function closeAsk(go) {
      if (closed) return;
      closed = true;
      fwAsking = false;
      mask.classList.add('gc-xmas-out');
      setTimeout(function () { if (mask.parentNode) mask.parentNode.removeChild(mask); }, 320);
      document.removeEventListener('keydown', onAskKey);
      if (go) {
        openFwShow();
      } else {
        fwLater();
        if (typeof fwAfterPopup === 'function') { var fn = fwAfterPopup; fwAfterPopup = null; setTimeout(fn, 360); }
      }
    }
    function onAskKey(e) { if (e.key === 'Escape') closeAsk(false); }
    card.querySelector('[data-act="go"]').addEventListener('click', function () { closeAsk(true); });
    card.querySelector('[data-act="later"]').addEventListener('click', function () { closeAsk(false); });
    mask.addEventListener('click', function (e) { if (e.target === mask) closeAsk(false); });
    document.addEventListener('keydown', onAskKey);
    return true;
  }

  function openFwShow() {
    if (fwLayer) return;
    var f = fwCfg() || {};
    var layer = el('div', 'gcnf-mask');
    layer.setAttribute('role', 'dialog');
    layer.setAttribute('aria-modal', 'true');
    layer.setAttribute('aria-label', f.title || '元旦烟花秀');
    var ui = el('div', 'gcnf-ui');
    var muteBtn = el('button', 'gcnf-btn', '🔊 声音开');
    muteBtn.type = 'button';
    muteBtn.setAttribute('data-act', 'mute');
    var closeBtn = el('button', 'gcnf-btn gcnf-close', '✕ 关闭');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', '关闭烟花秀');
    ui.appendChild(muteBtn);
    ui.appendChild(closeBtn);
    layer.appendChild(ui);
    document.body.appendChild(layer);
    fwLayer = layer;
    var muted = false;
    fwEngine = window.gcNewYearFireworks || null;

    function syncMute() {
      muteBtn.textContent = muted ? '🔇 已静音' : '🔊 声音开';
      if (muted) muteBtn.classList.add('off'); else muteBtn.classList.remove('off');
    }
    muteBtn.addEventListener('click', function () {
      muted = !muted;
      if (fwEngine) fwEngine.setMuted(muted);
      syncMute();
    });
    closeBtn.addEventListener('click', function () { closeFwLayer(); });
    function onKey(e) { if (e.key === 'Escape') closeFwLayer(); }
    document.addEventListener('keydown', onKey);
    layer.__fwKey = onKey;

    /* 遮罩先「从中间弹开」再起引擎，避免缩放过程中量错画布尺寸 */
    requestAnimationFrame(function () { layer.classList.add('gcnf-in'); });
    fwAfter(480, function () {
      if (!fwLayer) return;
      if (!fwEngine) { toast('烟花引擎没加载出来，刷新一下再试'); closeFwLayer(); return; }
      fwEngine.open(layer, {
        durationMs: f.durationMs || 45000,
        allowGolden: f.allowGolden !== false,
        muted: muted,
        onEnd: showFwFinish,
        onMute: function () { muted = !muted; if (fwEngine) fwEngine.setMuted(muted); syncMute(); }
      });
    });
  }

  function showFwFinish() {
    if (!fwLayer || fwLayer.querySelector('.gcnf-finish')) return;
    var f = fwCfg() || {};
    var card = el('div', 'gcnf-finish');
    card.innerHTML = '' +
      '<div class="gcnf-fin-year">' + esc(f.year || '2027') + '</div>' +
      '<h3 class="gcnf-fin-title">' + esc(f.finishTitle || '新年快乐 2027') + '</h3>' +
      (f.finishText ? '<p class="gcnf-fin-text">' + esc(f.finishText) + '</p>' : '') +
      '<button type="button" class="gc-xmas-btn primary" data-act="done">回到收藏馆</button>';
    fwLayer.appendChild(card);
    requestAnimationFrame(function () { card.classList.add('in'); });
    var done = card.querySelector('[data-act="done"]');
    if (done) done.addEventListener('click', function () { closeFwLayer(); });
    fwAfter(7000, function () { closeFwLayer(); });
  }

  function closeFwLayer() {
    var layer = fwLayer;
    if (!layer && !fwEngine) return;
    fwClearTimers();
    if (fwEngine) { try { fwEngine.close(); } catch (e) {} }
    fwEngine = null;
    fwLayer = null;
    if (layer) {
      if (layer.__fwKey) document.removeEventListener('keydown', layer.__fwKey);
      layer.classList.remove('gcnf-in');
      layer.classList.add('gcnf-out');
      setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 380);
    }
    try { sessionStorage.setItem(SS_FW_SEEN, '1'); } catch (e) {}
    if (typeof fwAfterPopup === 'function') {
      var fn = fwAfterPopup;
      fwAfterPopup = null;
      setTimeout(fn, 460);
    }
  }

  /* 进站顺序：先问烟花（若有），问完/看完再弹既有元旦主弹窗，两者串行不打架 */
  function startFestivalFlow(cfg) {
    var popupNext = function () {
      if (cfg.popup && cfg.popup.on) setTimeout(function () { showPopup(cfg); }, 420);
    };
    fwAfterPopup = popupNext;
    if (showFwAsk(popupNext)) {
      fwAfterPopup = popupNext;
      return;
    }
    fwAfterPopup = null;
    popupNext();
  }

  /* ---------- 开场结束后启动弹窗 ---------- */
  function afterIntro(cfg) {
    var intro = document.getElementById('gcLogoIntro');
    var launched = false;
    function fire() {
      if (launched) return;
      launched = true;
      setTimeout(function () { startFestivalFlow(cfg); }, 420);
    }
    if (!intro) { fire(); return; }
    var mo = new MutationObserver(function () {
      if (!document.getElementById('gcLogoIntro')) {
        mo.disconnect();
        fire();
      }
    });
    try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    // 兜底：用户设置「不再显示开场」或动画异常时，按配置时长后也弹
    var wait = Math.max(1200, (cfg.intro.durationMs || 4200) + 1500);
    setTimeout(fire, wait);
  }

  /* ---------- 主流程 ---------- */
  var booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    getJSON('/api/festival').then(function (raw) {
      if (!raw || !raw.ok) return;
      if (!raw.active) return;         // 总开关关闭 / 不在有效期：不做任何改动
      // 兼容两种返回结构：顶层平铺，或 { ok, active, config: {...} } 嵌套
      var cfg = (raw.config && typeof raw.config === 'object') ? raw.config : raw;
      if (!cfg) return;
      if (cfg.master === false) return; // 双保险：总开关关闭时一律不动
      CFG = cfg;
      THEME = themeOf(cfg);
      try {
        document.documentElement.setAttribute('data-gc-festival', THEME);
        if (document.body) document.body.setAttribute('data-gc-festival', THEME);
      } catch (e) {}

      // ① 首屏机型池：尽早注入，并在轮播已初始化时重渲染
      if (cfg.hero && cfg.hero.on && cfg.hero.ids && cfg.hero.ids.length) {
        // 后台可为单个机型单独指定封面图（hero.covers = { 机型id: 图片地址 }），未配置用机型原图
        window.__gcHeroCovers = (cfg.hero && cfg.hero.covers) || {};
        window.__gcHeroIds = cfg.hero.ids.slice(0, cfg.hero.maxPool || 10);
        if (typeof window.gcHeroApplyIds === 'function') {
          try { window.gcHeroApplyIds(window.__gcHeroIds); } catch (e) {}
        }
      }

      // ② 开场涂装飞机
      if (cfg.intro && cfg.intro.on) paintIntro(cfg);
      else if (cfg.intro && cfg.intro.snow) snowOn(14);

      // ③ 音乐
      if (cfg.music && cfg.music.on) {
        paintMusic(cfg);
        armMusicAutoStart(cfg);
      }

      // ④ 横幅 + 换一批
      paintBanner(cfg);
      paintShuffle(cfg);

      // ⑤ 头像道具 + 我的页头像框收藏栏
      if (cfg.prop && cfg.prop.on) {
        loadProp(cfg);
        paintCollection(cfg);
      }

      // ⑥ 开场结束 → 弹窗
      if (cfg.popup && cfg.popup.on) afterIntro(cfg);
    });
  }

  // 立即启动：脚本以 async 抢先执行，body 未就绪时短暂轮询，避免被首屏慢资源拖到 DCL 之后
  if (document.body) {
    boot();
  } else {
    var bootTries = 0;
    var bootTimer = setInterval(function () {
      bootTries++;
      if (document.body || bootTries > 200) {
        clearInterval(bootTimer);
        if (document.body) boot();
      }
    }, 100);
    document.addEventListener('DOMContentLoaded', function () { clearInterval(bootTimer); boot(); });
  }

  // 供其它脚本（如个人中心重绘）调用
  window.gcFestival = {
    refreshProp: function () { if (CFG && CFG.prop) { loadProp(CFG); renderCollect(CFG); } },
    claimProp: claimPropAndShow,
    claimAll: claimAllFrames,
    refreshCollection: function () { if (CFG) paintCollection(CFG); },
    theme: function () { return THEME; },
    toast: toast,
    /* 烟花秀入口：后台/其它脚本可主动唤起，便于联调与实时上架验证 */
    openFireworks: openFwShow,
    askFireworks: function () { return showFwAsk(null); },
    isFireworksDue: fwDue
  };
})();
