/*
 * 大画面とスマホで共通の小物：DOM生成・ルーレット・効果音・状況テキストなど
 * 画面への文字の表示は必ず textContent で行う（innerHTML は使わない）
 */
(function () {
  'use strict';
  var B = window.JG_BOARD;
  var SVGNS = 'http://www.w3.org/2000/svg';

  // ---------- DOM ヘルパー ----------
  // h('div', {class:'x', onclick: fn, style:{...}, dataset:{...}}, 'テキスト', childNode, ...)
  function h(tag, attrs) {
    var el = document.createElement(tag);
    applyAttrs(el, attrs);
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function s(tag, attrs) {
    var el = document.createElementNS(SVGNS, tag);
    if (attrs) for (var k in attrs) el.setAttribute(k, attrs[k]);
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function applyAttrs(el, attrs) {
    if (!attrs) return;
    for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k === 'dataset') Object.assign(el.dataset, v);
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
  }
  function append(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { append(el, x); }); return; }
    if (typeof c === 'string' || typeof c === 'number') el.appendChild(document.createTextNode(String(c)));
    else el.appendChild(c);
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }
  function $(sel, root) { return (root || document).querySelector(sel); }

  // ---------- 表示用 ----------
  function money(n) {
    n = Math.round(n);
    var sign = n < 0 ? '-' : '';
    var a = Math.abs(n);
    if (a >= 10000) {
      var oku = Math.floor(a / 10000), man = a % 10000;
      return sign + oku + '億' + (man ? man + '万円' : '円');
    }
    return sign + a + '万円';
  }
  function delta(n) { return (n > 0 ? '+' : n < 0 ? '' : '±') + money(n); }
  function initial(name) { return Array.from(String(name || '?'))[0] || '?'; }
  function findPlayer(state, id) {
    if (!state || !id) return null;
    for (var i = 0; i < state.players.length; i++) if (state.players[i].id === id) return state.players[i];
    return null;
  }
  function jobText(p) { return p && p.job ? p.job.emoji + ' ' + p.job.name + '／' + p.job.salary + '万' : '無職'; }
  function badges(p) { return (p.married ? '💍' : '') + (p.kids ? '👶'.repeat(Math.min(p.kids, 4)) : '') + (p.house ? '🏠' : ''); }

  // 大画面のバナー・スマホの状況テキスト
  function statusText(state, viewerId) {
    if (!state) return '';
    if (state.phase === 'lobby') return 'スマホでQRコードを読み込んで参加してね！';
    if (state.phase === 'over') return '🏆 結果発表！';
    var p = findPlayer(state, state.currentId);
    if (!p) return '';
    var me = viewerId && viewerId === p.id;
    var who = me ? 'あなた' : p.name + 'さん';
    var purpose = state.pending && state.pending.purpose;
    switch (state.stage) {
      case 'await_spin':
        if (purpose === 'job') return me ? 'ルーレットを回して職業を決めよう！' : who + 'の職業をルーレットで決めるよ！';
        if (purpose === 'gamble') return me ? '運命のルーレットを回そう！' : who + 'の運命のルーレット！';
        return me ? 'あなたの番！ルーレットを回してね' : who + 'の番！スマホで回してね';
      case 'spinning': return 'ルーレット回転中…';
      case 'moving': return who + 'が移動中…';
      case 'choice': return me ? 'どうする？選んでね' : who + 'が選択中…';
      case 'event':
        if (state.event && state.event.auto) return who + 'が移動するよ…';
        return me ? 'OKを押して次の人へ' : p.name + 'さんのスマホでOKを押してね';
    }
    return '';
  }

  // ---------- 端末ごとのID ----------
  function randomId(len) {
    var a = new Uint8Array(len || 12);
    (window.crypto || window.msCrypto).getRandomValues(a);
    return Array.from(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) { /* noop */ } }
  };

  // ---------- ルーレット ----------
  function mod(a, n) { return ((a % n) + n) % n; }
  // spin.id から ±10° のずれを決める（全端末で同じ値になる）
  function hashOffset(id) {
    var str = String(id), h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    h = h >>> 0;
    return (h % 2001) / 100 - 10;
  }
  function wheelTarget(value, id) {
    var center = (value - 0.5) * 36;      // 出目の扇の中心（上から時計回り）
    return mod(-(center + hashOffset(id)), 360);
  }

  function Wheel(container) {
    var R = 100;
    this.rotation = 0;
    this.lastSpinId = null;
    this.value = null;
    this.spinning = false;
    this.onTick = null;
    this.g = s('g');
    var cs = B.CONFIG.wheelColors;
    function pt(a, r) { var rad = a * Math.PI / 180; return [(r * Math.sin(rad)).toFixed(3), (-r * Math.cos(rad)).toFixed(3)]; }
    for (var k = 0; k < 10; k++) {
      var p0 = pt(k * 36, R), p1 = pt((k + 1) * 36, R);
      this.g.appendChild(s('path', {
        d: 'M0 0 L' + p0[0] + ' ' + p0[1] + ' A' + R + ' ' + R + ' 0 0 1 ' + p1[0] + ' ' + p1[1] + ' Z',
        fill: cs[k], stroke: '#1b1440', 'stroke-width': '1.5'
      }));
      var label = s('text', {
        transform: 'rotate(' + ((k + 0.5) * 36) + ') translate(0 -68)',
        'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'wheel-num'
      });
      label.textContent = String(k + 1);
      this.g.appendChild(label);
    }
    this.g.appendChild(s('circle', { r: R, fill: 'none', stroke: '#fff', 'stroke-width': '4' }));
    this.svg = s('svg', { viewBox: '-112 -124 224 236', class: 'wheel-svg' },
      this.g,
      s('circle', { r: '17', fill: '#1b1440', stroke: '#fff', 'stroke-width': '4' }),
      s('circle', { r: '6', fill: '#ffd23f' }),
      s('path', { d: 'M-12 -121 L12 -121 L0 -90 Z', fill: '#fff', stroke: '#1b1440', 'stroke-width': '3', 'stroke-linejoin': 'round', class: 'wheel-needle' })
    );
    container.appendChild(this.svg);
    this.setRot(0);
  }
  Wheel.prototype.setRot = function (r) {
    this.rotation = r;
    this.g.setAttribute('transform', 'rotate(' + r.toFixed(3) + ')');
  };
  // 今の角度で針が指している数字
  Wheel.prototype.pointing = function () { return Math.floor(mod(-this.rotation, 360) / 36) + 1; };
  // animate=false のときは結果の位置に直接表示する
  Wheel.prototype.show = function (spin, animate, ms, onDone) {
    if (!spin || spin.id === this.lastSpinId) return false;
    this.lastSpinId = spin.id;
    var target = wheelTarget(spin.value, spin.id);
    var self = this;
    if (this._raf) cancelAnimationFrame(this._raf);
    this.svg.setAttribute('data-value', '');
    var finish = function () {
      self.spinning = false;
      self.value = spin.value;
      self.svg.setAttribute('data-value', String(spin.value));
      if (onDone) onDone(spin.value);
    };
    if (!animate) { this.setRot(target); finish(); return true; }
    var from = this.rotation;
    var to = from - mod(from, 360) + target + 360 * 8;
    if (to - from < 360 * 7) to += 360;
    var t0 = performance.now(), dur = Math.max(ms || 4200, 1);
    var lastSector = this.pointing();
    this.spinning = true;
    var frame = function (now) {
      var t = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - t, 4); // 最後にじわっと止まる
      self.setRot(from + (to - from) * e);
      var sec = self.pointing();
      if (sec !== lastSector) { lastSector = sec; if (self.onTick) self.onTick(); }
      if (t < 1) self._raf = requestAnimationFrame(frame);
      else { self._raf = null; self.setRot(to); finish(); }
    };
    this._raf = requestAnimationFrame(frame);
    return true;
  };

  // ---------- 効果音（WebAudio で生成） ----------
  var Sfx = {
    enabled: store.get('jg_sound') !== 'off',
    ctx: null,
    unlock: function () {
      if (!this.ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        try { this.ctx = new AC(); } catch (e) { return; }
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(function () {});
    },
    setEnabled: function (on) { this.enabled = on; store.set('jg_sound', on ? 'on' : 'off'); if (on) this.unlock(); },
    ready: function () { return this.enabled && this.ctx && this.ctx.state === 'running'; },
    tone: function (freq, dur, o) {
      if (!this.ready()) return;
      o = o || {};
      var c = this.ctx, t = c.currentTime + (o.when || 0);
      var osc = c.createOscillator(), g = c.createGain();
      osc.type = o.type || 'sine';
      osc.frequency.setValueAtTime(freq, t);
      if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
      var v = o.vol == null ? 0.18 : o.vol;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g); g.connect(c.destination);
      osc.start(t); osc.stop(t + dur + 0.02);
    },
    seq: function (notes, step, o) {
      for (var i = 0; i < notes.length; i++) {
        var opt = Object.assign({}, o || {}, { when: i * step });
        this.tone(notes[i], (o && o.dur) || step * 1.6, opt);
      }
    },
    tick: function () { this.tone(1700, 0.035, { type: 'square', vol: 0.05 }); },
    step: function () { this.tone(520, 0.08, { type: 'triangle', vol: 0.16, to: 780 }); },
    good: function () { this.seq([523, 659, 784, 1047], 0.09, { type: 'triangle', vol: 0.2 }); },
    bad: function () { this.seq([392, 330, 262], 0.16, { type: 'sawtooth', vol: 0.09, dur: 0.22 }); },
    party: function () { this.seq([784, 988, 784, 1175], 0.08, { type: 'square', vol: 0.08 }); },
    pay: function () { this.tone(988, 0.08, { type: 'square', vol: 0.1 }); this.tone(1319, 0.35, { type: 'square', vol: 0.1, when: 0.08 }); },
    turn: function () { this.seq([880, 1320], 0.14, { type: 'sine', vol: 0.25, dur: 0.3 }); },
    pop: function () { this.tone(600, 0.15, { type: 'sine', vol: 0.25, to: 1200 }); },
    fanfare: function () { this.seq([523, 523, 523, 659, 784, 659, 784, 1047], 0.12, { type: 'triangle', vol: 0.22, dur: 0.2 }); },
    forTone: function (tone) {
      if (tone === 'good') this.good(); else if (tone === 'bad') this.bad();
      else if (tone === 'party') this.party(); else this.pop();
    }
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, function () { Sfx.unlock(); }, { passive: true, capture: true });
  });

  // ---------- 紙吹雪 ----------
  function confetti(root, n) {
    var colors = B.CONFIG.wheelColors;
    for (var i = 0; i < (n || 120); i++) {
      var piece = h('i', {
        class: 'confetti', style: {
          left: (Math.random() * 100) + '%',
          background: colors[i % colors.length],
          animationDelay: (Math.random() * 3) + 's',
          animationDuration: (3 + Math.random() * 3) + 's',
          transform: 'rotate(' + Math.floor(Math.random() * 360) + 'deg)'
        }
      });
      root.appendChild(piece);
    }
  }

  window.JG = {
    B: B, h: h, s: s, clear: clear, $: $,
    money: money, delta: delta, initial: initial, findPlayer: findPlayer, jobText: jobText, badges: badges,
    statusText: statusText, randomId: randomId, store: store,
    Wheel: Wheel, wheelTarget: wheelTarget, hashOffset: hashOffset, mod: mod,
    Sfx: Sfx, confetti: confetti
  };
})();
