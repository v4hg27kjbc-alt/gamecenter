/*!
 * 民航客机收藏馆 · 元旦烟花秀引擎（站内组件版）
 * 引擎取自《2027 · 跨年烟花彩蛋》：canvas 星空 / 城市天际线 / 烟花绽放 / 金色传说彩蛋 / WebAudio 实时合成音效。
 * 站内改造点：
 *   1) 去掉独立页面的 @intro/@count/@wish 演出与 position:fixed 整页结构，改为挂载到调用方给的遮罩容器；
 *   2) 演出流程由内部 setTimeout 链驱动并统一登记，关闭时全部撤销；
 *   3) 对外只暴露 open / close / isOpen / setMuted / goldenLegend，可反复开合，关闭时停帧、释放 AudioContext、解绑监听。
 */
(function () {
  'use strict';

  var canvas = null;
  var ctx = null;
  var hostEl = null;
  var running = false;
  var bound = false;
  var raf = 0;
  var timers = [];
  var endAt = 0;
  var onEndCb = null;
  var onMuteCb = null;
  var allowGolden = true;

  function later(fn, ms) {
    var id = setTimeout(function () {
      var i = timers.indexOf(id);
      if (i >= 0) timers.splice(i, 1);
      if (!running) return;
      try { fn(); } catch (e) {}
    }, ms);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]);
    timers = [];
  }

  function resetParticles() {
    rockets.length = 0; sparks.length = 0; glyphs.length = 0;
    rings.length = 0; flashes.length = 0; meteors.length = 0; pending.length = 0;
    flashAlpha = 0; shake.p = 0;
  }

  function disposeAudio() {
    try {
      var c = AudioFX.ctx;
      AudioFX.ctx = null;
      if (c && c.close) c.close();
    } catch (e) {}
  }


/* ================= 基础 ================= */
  canvas = document.createElement('canvas');
  ctx = canvas.getContext('2d');
const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[(Math.random() * arr.length) | 0];

let W = 0, H = 0, HORIZON = 0, DPR = 1;
let stars = [], skyline = null, skylineH = 0;

function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  HORIZON = Math.round(H * 0.74);
  buildStars();
  buildSkyline();
}

function buildStars() {
  stars = [];
  const n = Math.round(W * H / 9000);
  for (let i = 0; i < n; i++) {
    stars.push({ x: Math.random() * W, y: Math.random() * HORIZON * 0.92, r: rand(0.4, 1.5), p: Math.random() * TAU, s: rand(0.6, 2.2) });
  }
}

function buildSkyline() {
  skylineH = Math.round(H * 0.16);
  skyline = document.createElement('canvas');
  skyline.width = Math.max(1, Math.round(W * DPR));
  skyline.height = Math.max(1, Math.round(skylineH * DPR));
  const g = skyline.getContext('2d');
  g.scale(DPR, DPR);
  g.fillStyle = '#070a18';
  let x = -10;
  const wins = [];
  while (x < W + 10) {
    const bw = rand(28, 86);
    const bh = rand(skylineH * 0.25, skylineH * 0.96);
    g.fillRect(x, skylineH - bh, bw, bh);
    if (Math.random() < 0.3) {
      const ah = rand(6, 18);
      g.fillRect(x + bw / 2 - 1, skylineH - bh - ah, 2, ah);
    }
    const cols = Math.max(1, (bw / 12) | 0);
    const rows = Math.max(1, (bh / 16) | 0);
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      if (Math.random() < 0.16) {
        wins.push({ x: x + 5 + c * ((bw - 8) / cols), y: skylineH - bh + 6 + r * ((bh - 10) / rows), h: pick([45, 200, 330]) });
      }
    }
    x += bw + rand(2, 14);
  }
  for (const wn of wins) {
    g.fillStyle = `hsla(${wn.h},90%,70%,${rand(0.25, 0.8)})`;
    g.fillRect(wn.x, wn.y, 2.4, 3.2);
  }
}

/* ================= 音效（WebAudio 合成） ================= */
const AudioFX = {
  ctx: null, muted: false,
  ensure() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },
  boom(power = 1, when = 0) {
    const ac = this.ensure(); if (!ac) return;
    const t0 = ac.currentTime + when;
    const dur = 0.7 * power + 0.3;
    const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.2);
    const src = ac.createBufferSource(); src.buffer = buf;
    const f = ac.createBiquadFilter(); f.type = 'lowpass';
    f.frequency.setValueAtTime(900 * power + 200, t0);
    f.frequency.exponentialRampToValueAtTime(60, t0 + dur);
    const g = ac.createGain();
    g.gain.setValueAtTime(Math.min(0.4, 0.2 * power), t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(ac.destination);
    src.start(t0);
  },
  rise(dur = 1) {
    const ac = this.ensure(); if (!ac) return;
    const t0 = ac.currentTime;
    const o = ac.createOscillator(); const g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(rand(280, 360), t0);
    o.frequency.exponentialRampToValueAtTime(rand(950, 1250), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.05, t0 + Math.min(0.15, dur * 0.2));
    g.gain.setValueAtTime(0.04, t0 + Math.max(0.16, dur - 0.1));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(ac.destination);
    o.start(t0); o.stop(t0 + dur + 0.05);
  },
  crackle() {
    const ac = this.ensure(); if (!ac) return;
    for (let i = 0; i < 12; i++) {
      const t = ac.currentTime + Math.random() * 0.5;
      const o = ac.createOscillator(); const g = ac.createGain();
      o.type = 'square'; o.frequency.value = rand(1800, 4200);
      g.gain.setValueAtTime(0.018, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      o.connect(g); g.connect(ac.destination);
      o.start(t); o.stop(t + 0.05);
    }
  }
};

/* ================= 粒子 ================= */
const rockets = [], sparks = [], glyphs = [], rings = [], flashes = [], meteors = [];
const shake = { p: 0 };
let flashAlpha = 0;
function addShake(p) { shake.p = Math.min(26, shake.p + p); }
function screenFlash(a) { flashAlpha = Math.min(0.85, flashAlpha + a); }

class Spark {
  constructor(o) {
    this.x = o.x; this.y = o.y;
    this.vx = o.vx || 0; this.vy = o.vy || 0;
    this.hue = o.hue; this.sat = o.sat != null ? o.sat : 95;
    this.lit = o.lit != null ? o.lit : 62;
    this.life = 1;
    this.decay = o.decay || rand(0.008, 0.016);
    this.size = o.size || rand(1.2, 2.4);
    this.grav = o.grav != null ? o.grav : 0.045;
    this.fric = o.fric != null ? o.fric : 0.985;
    this.flicker = o.flicker || 0;
    this.trail = o.trail || 0;
    this.crackle = o.crackle || false;
    this.crackled = false;
    this.white = o.white || 0;
    this.px = this.x; this.py = this.y;
  }
  update(dt) {
    this.px = this.x; this.py = this.y;
    this.vx *= this.fric;
    this.vy = this.vy * this.fric + this.grav * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.life -= this.decay * dt;
    if (this.trail && Math.random() < this.trail && sparks.length < 5200) {
      sparks.push(new Spark({
        x: this.x, y: this.y, vx: rand(-0.3, 0.3), vy: rand(-0.2, 0.4),
        hue: this.hue, sat: this.sat, lit: this.lit + 10,
        decay: rand(0.03, 0.06), size: this.size * 0.6, grav: 0.02
      }));
    }
    if (this.crackle && !this.crackled && this.life < 0.45) {
      this.crackled = true;
      if (sparks.length < 5200) {
        for (let i = 0; i < 5; i++) {
          sparks.push(new Spark({
            x: this.x, y: this.y, vx: rand(-1.6, 1.6), vy: rand(-1.6, 1.6),
            hue: 55, sat: 40, lit: 90, decay: rand(0.05, 0.12),
            size: rand(0.7, 1.3), grav: 0.05, flicker: 0.6
          }));
        }
      }
      if (Math.random() < 0.25) AudioFX.crackle();
    }
    return this.life > 0 && this.y < H + 40;
  }
  draw() {
    let a = this.life;
    if (this.flicker && Math.random() < this.flicker) a *= rand(0.15, 0.7);
    if (a <= 0.02) return;
    ctx.strokeStyle = (this.white && this.life > this.white)
      ? `rgba(255,255,245,${a})`
      : `hsla(${this.hue},${this.sat}%,${this.lit}%,${a})`;
    ctx.lineWidth = this.size * (0.6 + 0.4 * this.life);
    ctx.beginPath();
    ctx.moveTo(this.px, this.py);
    ctx.lineTo(this.x, this.y);
    ctx.stroke();
  }
}

class Flash {
  constructor(x, y, hue, r) { this.x = x; this.y = y; this.hue = hue; this.r = r; this.life = 1; }
  update(dt) { this.life -= 0.09 * dt; return this.life > 0; }
  draw() {
    const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r);
    g.addColorStop(0, `hsla(${this.hue},100%,88%,${0.5 * this.life})`);
    g.addColorStop(0.5, `hsla(${this.hue},95%,65%,${0.18 * this.life})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, TAU); ctx.fill();
  }
}

class Ring {
  constructor(x, y, hue, maxR) { this.x = x; this.y = y; this.hue = hue; this.maxR = maxR; this.r = 4; this.life = 1; }
  update(dt) { this.r += (this.maxR - this.r) * 0.11 * dt + 1.2 * dt; this.life -= 0.05 * dt; return this.life > 0; }
  draw() {
    ctx.strokeStyle = `hsla(${this.hue},95%,72%,${0.5 * this.life})`;
    ctx.lineWidth = 2 * this.life + 0.5;
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, TAU); ctx.stroke();
  }
}

class Meteor {
  constructor() {
    this.x = rand(W * 0.15, W * 0.95);
    this.y = rand(-20, H * 0.1);
    this.vx = pick([-1, 1]) * rand(5, 10);
    this.vy = rand(2.5, 4.5);
    this.life = 1;
  }
  update(dt) {
    this.x += this.vx * dt; this.y += this.vy * dt;
    this.life -= 0.018 * dt;
    return this.life > 0 && this.y < HORIZON;
  }
  draw() {
    const tx = this.x - this.vx * 6, ty = this.y - this.vy * 6;
    const g = ctx.createLinearGradient(this.x, this.y, tx, ty);
    g.addColorStop(0, `rgba(255,255,255,${0.8 * this.life})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(tx, ty); ctx.stroke();
  }
}

/* ================= 文字粒子（拼出 2027） ================= */
class Glyph {
  constructor(tx, ty, x, y, hue) {
    this.tx = tx; this.ty = ty;
    this.x = x; this.y = y;
    const a = Math.random() * TAU, sp = rand(1.5, 6);
    this.vx = Math.cos(a) * sp; this.vy = Math.sin(a) * sp;
    this.hue = hue;
    this.state = 'burst';
    this.t = 0;
    this.seekAt = rand(18, 34);
    this.size = rand(1.4, 2.4);
    this.life = 1;
    this.holdUntil = Infinity;
    this.ph = Math.random() * TAU;
  }
  update(dt) {
    this.t += dt;
    if (this.state === 'burst') {
      this.vx *= 0.96; this.vy = this.vy * 0.96 + 0.03 * dt;
      this.x += this.vx * dt; this.y += this.vy * dt;
      if (this.t > this.seekAt) this.state = 'seek';
    } else if (this.state === 'seek') {
      const k = 0.09;
      this.vx = (this.vx + (this.tx - this.x) * k) * 0.72;
      this.vy = (this.vy + (this.ty - this.y) * k) * 0.72;
      this.x += this.vx * dt; this.y += this.vy * dt;
      const dx = this.tx - this.x, dy = this.ty - this.y;
      if (dx * dx + dy * dy < 2) { this.state = 'hold'; this.x = this.tx; this.y = this.ty; }
    } else if (this.state === 'hold') {
      this.x = this.tx + Math.sin(this.t * 0.08 + this.ph) * 0.6;
      this.y = this.ty + Math.cos(this.t * 0.06 + this.ph) * 0.6;
      if (this.t > this.holdUntil) { this.state = 'release'; this.vx = rand(-0.6, 0.6); this.vy = rand(-0.4, 0.2); }
    } else {
      this.vy += 0.05 * dt;
      this.vx *= 0.99;
      this.x += this.vx * dt; this.y += this.vy * dt;
      this.life -= 0.012 * dt;
    }
    return this.life > 0.02 && this.y < H + 40;
  }
  draw() {
    const hold = this.state === 'hold';
    const a = hold ? 0.65 + 0.35 * Math.sin(this.t * 0.25 + this.ph * 3) : this.life;
    if (a <= 0.02) return;
    ctx.fillStyle = `hsla(${this.hue},95%,${hold ? 68 : 62}%,${a})`;
    ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
  }
}

function releaseGlyphs() {
  for (const g of glyphs) if (g.state === 'hold') g.holdUntil = g.t + rand(0, 50);
}

/* ================= 爆炸花样 ================= */
function starPoint(t, R) {
  const pts = [];
  for (let k = 0; k < 10; k++) {
    const r = k % 2 === 0 ? R : R * 0.45;
    const a = -Math.PI / 2 + k * Math.PI / 5;
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const seg = Math.floor(t * 10), f = t * 10 - seg;
  const [x1, y1] = pts[seg], [x2, y2] = pts[(seg + 1) % 10];
  return [x1 + (x2 - x1) * f, y1 + (y2 - y1) * f];
}

function explode(x, y, opt = {}) {
  const type = opt.type || pick(['peony', 'chrys', 'willow', 'ring', 'double', 'crackle', 'spiral', 'heart', 'star']);
  const baseHue = opt.hue != null ? opt.hue : pick([330, 190, 48, 275, 100, 25, 215, 350, 300]);
  const power = opt.power || 1;
  flashes.push(new Flash(x, y, baseHue, 90 * power));
  if (type !== 'willow') rings.push(new Ring(x, y, baseHue, 70 * power));
  const N = n => Math.round(n * power);

  switch (type) {
    case 'peony': {
      for (let i = 0; i < N(110); i++) {
        const a = Math.random() * TAU, sp = Math.pow(Math.random(), 0.5) * 5.6 * power;
        sparks.push(new Spark({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          hue: baseHue + rand(-14, 14), white: 0.8, decay: rand(0.008, 0.016), size: rand(1.3, 2.4) }));
      }
      break;
    }
    case 'chrys': {
      for (let i = 0; i < N(130); i++) {
        const a = Math.random() * TAU, sp = Math.pow(Math.random(), 0.4) * 6 * power;
        sparks.push(new Spark({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          hue: baseHue + rand(-16, 16), white: 0.82, trail: 0.5, decay: rand(0.007, 0.014), size: rand(1.2, 2.2) }));
      }
      break;
    }
    case 'willow': {
      for (let i = 0; i < N(90); i++) {
        const a = Math.random() * TAU, sp = Math.pow(Math.random(), 0.6) * 4.6 * power;
        sparks.push(new Spark({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.8 - 0.4,
          hue: 46 + rand(-8, 10), sat: 95, lit: 60, grav: 0.075, fric: 0.99,
          trail: 0.55, decay: rand(0.0045, 0.008), size: rand(1, 1.9), white: 0.85 }));
      }
      break;
    }
    case 'ring': {
      const n = N(72), v = 5.2 * power;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU;
        sparks.push(new Spark({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
          hue: baseHue + rand(-6, 6), decay: rand(0.008, 0.013), size: 1.8, white: 0.75 }));
      }
      break;
    }
    case 'double': {
      for (const [v, hue, n] of [[5.4 * power, baseHue, 64], [3.4 * power, (baseHue + 140) % 360, 48]]) {
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU;
          sparks.push(new Spark({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
            hue: hue + rand(-6, 6), decay: rand(0.008, 0.013), size: 1.7, white: 0.75 }));
        }
      }
      break;
    }
    case 'crackle': {
      for (let i = 0; i < N(100); i++) {
        const a = Math.random() * TAU, sp = Math.pow(Math.random(), 0.5) * 5 * power;
        sparks.push(new Spark({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          hue: baseHue + rand(-10, 10), crackle: true, flicker: 0.25,
          decay: rand(0.01, 0.018), size: rand(1.2, 2.1), white: 0.8 }));
      }
      break;
    }
    case 'spiral': {
      const n = N(120), ga = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < n; i++) {
        const a = i * ga, sp = 0.5 + 5 * (i / n) * power;
        sparks.push(new Spark({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          hue: (baseHue + i * 0.9) % 360, decay: rand(0.007, 0.013), size: rand(1.2, 2), white: 0.7 }));
      }
      break;
    }
    case 'heart': {
      const n = N(80), s = 0.32 * power;
      for (let i = 0; i < n; i++) {
        const t = (i / n) * TAU;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        sparks.push(new Spark({ x, y, vx: hx * s, vy: hy * s,
          hue: 330 + rand(-10, 14), decay: rand(0.007, 0.012), size: 1.8, white: 0.8, grav: 0.03 }));
      }
      break;
    }
    case 'star': {
      const n = N(90), R = 5.6 * power;
      for (let i = 0; i < n; i++) {
        const [px, py] = starPoint(i / n, R);
        sparks.push(new Spark({ x, y, vx: px, vy: py,
          hue: baseHue + rand(-8, 8), decay: rand(0.008, 0.013), size: 1.7, white: 0.78, grav: 0.035 }));
      }
      break;
    }
  }

  // 子母弹：主爆半拍后连串二次小爆，画面不断档
  if (!opt.noSub && type !== 'heart' && type !== 'ring' && Math.random() < 0.55) {
    const n = 2 + ((Math.random() * 2) | 0);
    for (let i = 0; i < n; i++) {
      delayedBurst(
        x + rand(-50, 50), y + rand(-36, 54),
        { type: pick(['peony', 'crackle', 'ring']), hue: (baseHue + rand(-40, 40) + 360) % 360, power: power * rand(0.35, 0.55), noSub: true },
        rand(300, 750)
      );
    }
  }
}

/* ================= 延迟爆点（子母弹） ================= */
const pending = [];
function delayedBurst(x, y, opt, delayMs) {
  pending.push({ at: performance.now() + delayMs, x, y, opt });
  AudioFX.boom(Math.max(0.3, opt.power || 0.5), delayMs / 1000);
}

/* ================= 火箭 ================= */
class Rocket {
  constructor(x, ty, opt = {}) {
    this.x = x != null ? x : rand(W * 0.1, W * 0.9);
    this.y = HORIZON + 8;
    this.ty = ty != null ? ty : rand(H * 0.12, HORIZON * 0.55);
    const dy = Math.max(60, this.y - this.ty);
    this.vy = -Math.sqrt(2 * 0.062 * dy);
    this.vx = rand(-0.3, 0.3);
    this.frames = Math.ceil(-this.vy / 0.062);
    this.age = 0;
    this.px = this.x; this.py = this.y;
    this.opt = opt;
    this.dead = false;
    // 用 WebAudio 时钟排程：呼啸声贯穿整段飞行，爆炸声精确落在爆点那一帧
    this.soundScheduled = false;
    const ac = AudioFX.ensure();
    if (ac) {
      const sec = this.frames / 60;
      AudioFX.rise(sec);
      AudioFX.boom(opt.onExplode ? 0.9 : (opt.power || 1), sec);
      this.soundScheduled = true;
    }
  }
  update(dt) {
    this.age += dt;
    this.px = this.x; this.py = this.y;
    this.vy += 0.062 * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (sparks.length < 5200) {
      const n = dt >= 1 ? Math.round(dt) : (Math.random() < dt ? 1 : 0);
      for (let i = 0; i < n; i++) {
        sparks.push(new Spark({
          x: this.x + rand(-1.5, 1.5), y: this.y + rand(0, 4),
          vx: rand(-0.4, 0.4), vy: rand(0.5, 1.6),
          hue: pick([32, 45, this.opt.hue != null ? this.opt.hue : 45]), sat: 90, lit: 65,
          decay: rand(0.04, 0.09), size: rand(0.8, 1.6), grav: 0.03
        }));
      }
    }
    if (this.age >= this.frames || this.y <= this.ty - 24) {
      this.dead = true;
      if (this.opt.onExplode) {
        this.opt.onExplode(this.x, this.y);
        if (!this.soundScheduled) AudioFX.boom(0.9);
      } else {
        explode(this.x, this.y, this.opt);
        if (!this.soundScheduled) AudioFX.boom(this.opt.power || 1);
        if ((this.opt.power || 1) > 1.2) addShake(6);
      }
    }
    return !this.dead;
  }
  draw() {
    ctx.strokeStyle = 'rgba(255,244,214,0.9)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(this.px, this.py);
    ctx.lineTo(this.x, this.y);
    ctx.stroke();
    ctx.fillStyle = 'hsla(40,100%,60%,0.55)';
    ctx.beginPath(); ctx.arc(this.x, this.y + 3, 3, 0, TAU); ctx.fill();
  }
}

function spawnRocket(x, ty, opt) { rockets.push(new Rocket(x, ty, opt)); }

/* ================= 2027 字样 ================= */
function charPoints(ch, size, cx, cy) {
  const c = document.createElement('canvas');
  c.width = c.height = Math.ceil(size * 1.5);
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.font = `900 ${size}px "Arial Black","PingFang SC",sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(ch, c.width / 2, c.height / 2);
  const img = g.getImageData(0, 0, c.width, c.height).data;
  let step = Math.max(3, Math.round(size / 36));
  let pts = [];
  for (let y = 0; y < c.height; y += step) {
    for (let x = 0; x < c.width; x += step) {
      if (img[(y * c.width + x) * 4 + 3] > 128) pts.push({ x: cx + x - c.width / 2, y: cy + y - c.height / 2 });
    }
  }
  while (pts.length > 520) pts = pts.filter((_, i) => i % 2 === 0);
  return pts;
}

function digitLayout() {
  const size = Math.min(W * 0.19, H * 0.26);
  const chars = ['2', '0', '2', '7'];
  const meas = document.createElement('canvas').getContext('2d');
  meas.font = `900 ${size}px "Arial Black","PingFang SC",sans-serif`;
  const gap = size * 0.12;
  const widths = chars.map(c => meas.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (chars.length - 1);
  let x = (W - total) / 2;
  const cy = H * 0.40;
  return chars.map((ch, i) => {
    const cx = x + widths[i] / 2;
    x += widths[i] + gap;
    return { ch, size, cx, cy };
  });
}

function launchDigit(d) {
  const pts = charPoints(d.ch, d.size, d.cx, d.cy);
  spawnRocket(d.cx, d.cy, {
    onExplode: (x, y) => {
      flashes.push(new Flash(x, y, 300, 130));
      rings.push(new Ring(x, y, 200, 100));
      for (const p of pts) {
        const hue = 320 - (p.x / W) * 180;
        glyphs.push(new Glyph(p.x, p.y, x, y, hue));
      }
    }
  });
}

  /* ================= 演出流程（改造：去掉独立页面的 intro/count/wish，改为回调驱动） ================= */
  function showBegin() {
    screenFlash(0.75);
    addShake(20);
    try { AudioFX.ensure(); AudioFX.boom(1.8); } catch (e) {}
    for (let i = 0; i < 7; i++) later(function () { spawnRocket(null, null, { power: rand(0.9, 1.5) }); }, i * 180);
    const layout = digitLayout();
    const t0 = 1300;
    layout.forEach(function (d, i) { later(function () { launchDigit(d); }, t0 + i * 800); });
    const lastDigit = t0 + (layout.length - 1) * 800;
    later(releaseGlyphs, lastDigit + 5200);
    later(showFinale, lastDigit + 6000);
  }

  function showFinale() {
    screenFlash(0.4);
    const times = [];
    let t = 0, gap = 620;
    while (t < 8000) { times.push(t); t += gap; gap = Math.max(150, gap * 0.86); }
    times.forEach(function (d, i) {
      later(function () {
        const p = 0.9 + (i / times.length) * 0.9;
        spawnRocket(null, null, { power: p });
        if (Math.random() < 0.35) addShake(4);
      }, d);
    });
    later(function () {
      for (let i = 0; i < 5; i++) spawnRocket(rand(W * 0.15, W * 0.85), rand(H * 0.14, H * 0.38), { power: 1.8 });
      screenFlash(0.6);
      addShake(16);
    }, 8300);
    later(showAmbient, 9800);
  }

  function showAmbient() {
    later(function () {
      spawnRocket(null, null, { power: rand(0.6, 1.1) });
      if (Math.random() < 0.3) later(function () { spawnRocket(null, null, { power: rand(0.6, 1) }); }, rand(200, 450));
      showAmbient();
    }, rand(1300, 2900));
  }

  /* 金色传说彩蛋：依次按 2 0 2 7 触发 */
  function goldenLegend() {
    const cx = W / 2, cy = H * 0.32;
    screenFlash(0.5);
    addShake(14);
    try { AudioFX.boom(1.8); } catch (e) {}
    rings.push(new Ring(cx, cy, 48, Math.min(W, H) * 0.45));
    for (let i = 0; i < 5; i++) {
      later(function () {
        explode(cx + rand(-W * 0.25, W * 0.25), cy + rand(-60, 100), {
          type: pick(['willow', 'chrys', 'ring', 'double']),
          hue: 48 + rand(-8, 20),
          power: rand(1.1, 1.6)
        });
        try { AudioFX.boom(1.2); } catch (e) {}
      }, i * 260);
    }
  }

  /* ================= 站内交互 ================= */
  var keyBuf = '';
  function onPointerDown(e) {
    if (!running || !canvas) return;
    if (e && e.target && e.target.closest && e.target.closest('.gcnf-ui')) return;
    try { AudioFX.ensure(); } catch (err) {}
    spawnRocket(e.clientX, Math.min(e.clientY, HORIZON * 0.7), { power: rand(0.6, 1.1) });
  }
  function onDblClick(e) {
    if (!running || !canvas) return;
    spawnRocket(e.clientX, Math.min(e.clientY, HORIZON * 0.7), { type: 'heart', hue: 335, power: 1.2 });
  }
  function onKeyDown(e) {
    if (!running) return;
    var k = String((e && e.key) || '').toLowerCase();
    if (k === 'm') { if (onMuteCb) { try { onMuteCb(); } catch (err) {} } return; }
    if (!allowGolden) return;
    keyBuf = (keyBuf + String((e && e.key) || '')).slice(-8);
    if (keyBuf.indexOf('2027') >= 0) { keyBuf = ''; goldenLegend(); }
  }
  function onWinResize() { if (canvas) { try { resize(); } catch (e) {} } }

  function meteorTick() {
    if (!running) return;
    meteors.push(new Meteor());
    later(meteorTick, rand(5000, 12000));
  }

/* ================= 主循环 ================= */
function drawStars(t) {
  for (const s of stars) {
    const a = 0.35 + 0.3 * Math.sin(t * 0.001 * s.s + s.p);
    ctx.fillStyle = `rgba(220,230,255,${a})`;
    ctx.fillRect(s.x, s.y, s.r, s.r);
  }
}

let lastT = performance.now();

function frame(now) {
  const dt = Math.min(3, (now - lastT) / 16.667) || 1;
  lastT = now;

  shake.p *= Math.pow(0.9, dt);
  const ox = (Math.random() * 2 - 1) * shake.p;
  const oy = (Math.random() * 2 - 1) * shake.p;

  ctx.save();
  ctx.translate(ox, oy);

  // 天空拖影
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(4,5,14,0.26)';
  ctx.fillRect(-40, -40, W + 80, HORIZON + 40);

  drawStars(now);
  if (skyline) ctx.drawImage(skyline, 0, HORIZON - skylineH, W, skylineH);

  ctx.globalCompositeOperation = 'lighter';

  // 子母弹延迟爆点
  for (let i = pending.length - 1; i >= 0; i--) {
    if (now >= pending[i].at) {
      const p = pending.splice(i, 1)[0];
      explode(p.x, p.y, p.opt);
    }
  }

  for (let i = rings.length - 1; i >= 0; i--) rings[i].update(dt) ? rings[i].draw() : rings.splice(i, 1);
  for (let i = flashes.length - 1; i >= 0; i--) flashes[i].update(dt) ? flashes[i].draw() : flashes.splice(i, 1);
  for (let i = rockets.length - 1; i >= 0; i--) rockets[i].update(dt) ? rockets[i].draw() : rockets.splice(i, 1);
  for (let i = meteors.length - 1; i >= 0; i--) meteors[i].update(dt) ? meteors[i].draw() : meteors.splice(i, 1);
  for (let i = sparks.length - 1; i >= 0; i--) sparks[i].update(dt) ? sparks[i].draw() : sparks.splice(i, 1);
  for (let i = glyphs.length - 1; i >= 0; i--) glyphs[i].update(dt) ? glyphs[i].draw() : glyphs.splice(i, 1);

  // 水面倒影
  ctx.globalCompositeOperation = 'source-over';
  ctx.save();
  ctx.translate(0, H);
  ctx.scale(1, -(H - HORIZON) / HORIZON);
  ctx.globalAlpha = 0.5;
  ctx.drawImage(canvas, 0, 0, canvas.width, Math.round(HORIZON * DPR), 0, 0, W, HORIZON);
  ctx.restore();
  ctx.globalAlpha = 1;

  const wg = ctx.createLinearGradient(0, HORIZON, 0, H);
  wg.addColorStop(0, 'rgba(10,14,34,0.30)');
  wg.addColorStop(1, 'rgba(3,4,12,0.92)');
  ctx.fillStyle = wg;
  ctx.fillRect(-40, HORIZON, W + 80, H - HORIZON + 40);

  // 水面波光
  ctx.fillStyle = 'rgba(170,195,255,0.05)';
  const wh = Math.max(1, H - HORIZON);
  for (let i = 0; i < 4; i++) {
    const yy = HORIZON + ((now * 0.02 + i * 173) % wh);
    ctx.fillRect(0, yy, W, 1);
  }

  // 全屏闪光
  if (flashAlpha > 0.01) {
    ctx.fillStyle = `rgba(255,250,238,${flashAlpha})`;
    ctx.fillRect(-40, -40, W + 80, H + 80);
    flashAlpha *= Math.pow(0.85, dt);
  }

  ctx.restore();
  if (endAt && Date.now() >= endAt) { endAt = 0; if (onEndCb) { var _cb = onEndCb; onEndCb = null; try { _cb(); } catch (e) {} } }
  if (running) raf = requestAnimationFrame(frame);
}

  /* ================= 对外接口 ================= */
  function bind() {
    if (bound) return;
    window.addEventListener('resize', onWinResize);
    window.addEventListener('keydown', onKeyDown);
    if (hostEl) {
      hostEl.addEventListener('pointerdown', onPointerDown);
      hostEl.addEventListener('dblclick', onDblClick);
    }
    bound = true;
  }

  function unbind() {
    if (!bound) return;
    window.removeEventListener('resize', onWinResize);
    window.removeEventListener('keydown', onKeyDown);
    if (hostEl) {
      hostEl.removeEventListener('pointerdown', onPointerDown);
      hostEl.removeEventListener('dblclick', onDblClick);
    }
    bound = false;
  }

  function open(container, opt) {
    opt = opt || {};
    if (!container) return null;
    if (hostEl !== container) close();
    hostEl = container;
    if (!canvas || canvas.parentNode !== hostEl) {
      canvas = document.createElement('canvas');
      canvas.className = 'gcnf-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      try { hostEl.insertBefore(canvas, hostEl.firstChild || null); } catch (e) { hostEl.appendChild(canvas); }
    }
    ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.lineCap = 'round';
    allowGolden = opt.allowGolden !== false;
    onEndCb = typeof opt.onEnd === 'function' ? opt.onEnd : null;
    onMuteCb = typeof opt.onMute === 'function' ? opt.onMute : null;
    AudioFX.muted = !!opt.muted;
    resetParticles();
    bind();
    resize();
    lastT = performance.now();
    if (running) return api;
    running = true;
    var dur = Math.max(6000, Math.min(180000, parseInt(opt.durationMs, 10) || 45000));
    endAt = Date.now() + dur;
    try { AudioFX.ensure(); } catch (e) {}
    showBegin();
    later(meteorTick, 6000);
    if (!raf) raf = requestAnimationFrame(frame);
    return api;
  }

  /** 停止动画与声音、清干净所有资源（不减 DOM，便于同一容器再次 open） */
  function stop() {
    running = false;
    endAt = 0;
    if (raf) { try { cancelAnimationFrame(raf); } catch (e) {} raf = 0; }
    clearTimers();
    unbind();
    resetParticles();
    disposeAudio();
    onEndCb = null;
    onMuteCb = null;
    return api;
  }

  /** 关闭并移除画布：可反复开合不残留节点与监听 */
  function close() {
    stop();
    if (canvas && canvas.parentNode) {
      try { canvas.parentNode.removeChild(canvas); } catch (e) {}
    }
    canvas = null;
    ctx = null;
    hostEl = null;
    return api;
  }

  function setMuted(m) {
    AudioFX.muted = !!m;
    if (!AudioFX.muted) { try { AudioFX.ensure(); } catch (e) {} }
    return AudioFX.muted;
  }

  var api = {
    open: open,
    close: close,
    stop: stop,
    setMuted: setMuted,
    isOpen: function () { return running; },
    isMuted: function () { return !!AudioFX.muted; },
    goldenLegend: function () { if (running) goldenLegend(); }
  };

  window.gcNewYearFireworks = api;
})();
