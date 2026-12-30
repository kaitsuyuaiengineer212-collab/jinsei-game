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
      else if (k === 'style' && typeof v === 'object') { for (var q in v) if (q.slice(0, 2) === '--') el.style.setProperty(q, v[q]); else el.style[q] = v[q]; }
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
  // 通貨は部屋の盤面で決まる（state.currency）。ドル盤面は $5,000 ／ −$500、旧盤面は従来の「万円」
  var cur = null;
  function setCurrency(code) { cur = code === 'USD' && window.JGMoney ? window.JGMoney.usd : null; if (window.JGIcons) window.JGIcons.setDollar(!!cur); }
  function money(n) {
    if (cur) return cur.fmt(n);
    n = Math.round(n);
    var sign = n < 0 ? '-' : '';
    var a = Math.abs(n);
    if (a >= 10000) {
      var oku = Math.floor(a / 10000), man = a % 10000;
      return sign + oku + '億' + (man ? man + '万円' : '円');
    }
    return sign + a + '万円';
  }
  function delta(n) { return cur ? cur.signed(n) : (n > 0 ? '+' : n < 0 ? '' : '±') + money(n); }
  function initial(name) { return Array.from(String(name || '?'))[0] || '?'; }
  function findPlayer(state, id) {
    if (!state || !id) return null;
    for (var i = 0; i < state.players.length; i++) if (state.players[i].id === id) return state.players[i];
    return null;
  }
  function jobText(p) {
    if (p && p.job && p.job.ability) { // ルール第2版：給料は固定額か3段階
      var v = p.job.salary;
      if (cur) return p.job.name + '／' + (v.type === 'fixed' ? cur.fmt(v.amount) : cur.fmt(v.bands[0]) + '〜' + cur.fmt(v.bands[2]));
      return p.job.name + '／' + (v.type === 'fixed' ? v.amount : v.bands.join('・')) + '万';
    }
    return p && p.job ? p.job.emoji + ' ' + p.job.name + '／' + p.job.salary + '万' : '無職';
  }
  function badges(p) { return (p.married ? '💍' : '') + (p.kids ? '👶'.repeat(Math.min(p.kids, 4)) : '') + (p.house && !p.house.sold ? '🏠' : ''); }

  // 大画面のバナー・スマホの状況テキスト
  function statusText(state, viewerId) {
    if (!state) return '';
    if (state.phase === 'lobby') return 'スマホでQRコードを読み込んで参加してね！';
    if (state.phase === 'over') return '結果発表！';
    var p = findPlayer(state, state.currentId);
    if (!p) return '';
    var me = viewerId && viewerId === p.id;
    var who = me ? 'あなた' : p.name + 'さん';
    var purpose = state.pending && state.pending.purpose;
    switch (state.stage) {
      case 'await_spin':
        if (purpose === 'job') return me ? 'ルーレットを回して職業を決めよう！' : who + 'の職業をルーレットで決めるよ！';
        if (purpose === 'allowance') { var ap = findPlayer(state, state.pending.actorId) || p; return viewerId === ap.id ? 'お小遣いルーレットを回そう！' : ap.name + 'さんのお小遣いルーレット'; }
        if (purpose === 'appraisal') return me ? '不動産を査定しよう！' : who + 'の不動産査定';
        if (purpose === 'gamble') return me ? '運命のルーレットを回そう！' : who + 'の運命のルーレット！';
        return me ? 'あなたの番！' : who + 'の番！スマホで回してね';
      case 'spinning': return 'ルーレット回転中…';
      case 'moving': return who + 'が移動中…';
      case 'mini': return state.mini ? state.mini.title : '';
      case 'choice':
        if (state.event && state.event.kind === 'career' && state.event.actorId && state.event.actorId !== p.id) return viewerId === state.event.actorId ? 'キャリアを見直そう' : (findPlayer(state, state.event.actorId) || p).name + 'さんがキャリアを見直しています';
        if (state.event && state.event.actorId && state.event.actorId !== p.id) { // 共同企画のおさそい
          var act = findPlayer(state, state.event.actorId);
          return viewerId && viewerId === state.event.actorId ? 'おさそいが届いています' : (act ? act.name : '相手') + 'さんの返事を待っています';
        }
        return me ? 'どうする？選んでね' : who + 'が選択中…';
      case 'event':
        if (state.event && state.event.auto) return who + 'が移動するよ…';
        if (state.event && state.event.autoMs) return who + '：' + state.event.title;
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
  // 確認ページ（/preview）の枠の中では、枠ごとに保存場所を分けて別々の端末として扱う
  var slot = window.parent !== window && /^jgpv-[a-z0-9]+$/.test(window.name) ? window.name + ':' : '';
  var store = {
    get: function (k) { try { return localStorage.getItem(slot + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(slot + k, v); } catch (e) { /* private mode */ } },
    del: function (k) { try { localStorage.removeItem(slot + k); } catch (e) { /* noop */ } }
  };

  // ---------- 画面を離れて戻ったとき（iPhoneでは、離れている間は通信も時計も止まる） ----------
  // 戻るたびに1回だけ fn(離れていたミリ秒) を呼ぶ
  function onReturn(fn) {
    var left = 0, last = 0;
    function out() { if (!left) left = Date.now(); }
    function back() {
      if (document.visibilityState !== 'visible') return;
      var t = Date.now();
      if (t - last < 400) return;
      last = t;
      var away = left ? t - left : 0;
      left = 0;
      fn(away);
    }
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') back(); else out(); });
    window.addEventListener('pagehide', out);
    window.addEventListener('pageshow', function (e) { if (e.persisted) back(); });
  }
  // つなぎ直す。切れた通信路を使い回して待たされないよう、まず新しい通信路（WebSocket）で試し、
  // つながらなければ通常の方式と交互に、少しずつ待ち時間を延ばして繰り返す
  function relink(socket) {
    var mgr = socket.io, usual = 'usual' in relink ? relink.usual : (relink.usual = mgr.opts.transports), i = 0;
    // 切断の知らせの途中で呼ばれることがある。その場でつなぎ直すと通信部品の後始末とぶつかり、
    // 次に切れたとき自動で戻らなくなるので、後始末が終わってから始める
    clearTimeout(relink.timer);
    relink.timer = setTimeout(go, 0);
    function go() {
      clearTimeout(relink.timer);
      mgr.opts.transports = i % 2 ? usual : ['websocket'];
      socket.disconnect(); socket.connect();
      relink.timer = setTimeout(function () {
        if (!socket.connected && document.visibilityState === 'visible' && navigator.onLine !== false && ++i < 8) return go();
        mgr.opts.transports = usual;
      }, 3000 + i * 1500);
    }
  }
  // 「つながっている」表示のまま実は切れていることがあるので、返事が来るかを確かめ、来なければすぐつなぎ直す
  function revive(socket, probe) {
    if (navigator.onLine === false) return;
    if (!socket.connected || !probe) return relink(socket);
    var ok = false;
    probe(function () { ok = true; });
    setTimeout(function () { if (!ok && document.visibilityState === 'visible') relink(socket); }, 2000);
  }
  // 変わったところだけ届く通信を、これまでどおりの「状態」に組み立てて渡す。番号が飛んだら全体を取り直す
  function wire(socket) {
    var have = {}, asked = false;
    ['state', 'me'].forEach(function (ch) {
      socket.on(ch + '+', function (m) {
        if ('f' in m) { have[ch] = { s: m.s, v: m.f }; asked = false; }
        else if (!have[ch] || have[ch].s !== m.b) { if (!asked) { asked = true; socket.emit('sync'); } return; }
        else have[ch] = { s: m.s, v: JGDelta.apply(have[ch].v, m.p) };
        var v = JSON.parse(JSON.stringify(have[ch].v)); // 画面側で書き換えても、次の組み立てに影響しないように
        socket.listeners(ch).forEach(function (fn) { fn(v); });
      });
    });
    socket.on('disconnect', function () { have = {}; asked = false; });
    socket.on('beat', function (ok) { if (typeof ok === 'function') ok(); }); // 大画面がつながっているかの確認への返事
    return socket;
  }
  // 参加用のアドレス。折り返すときは、ルームコードの途中ではなく「?room=」の前で改行する
  function putUrl(el, url) { var i = url.indexOf('?'); clear(el).appendChild(h('span', null, url.slice(0, i))); el.appendChild(document.createElement('wbr')); el.appendChild(h('span', null, url.slice(i))); }
  function remember(room, name) { store.set('jg_joined', room); store.set('jg_name', name); store.set('jg_joined_at', String(Date.now())); }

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
        fill: cs[k], stroke: '#fffdf7', 'stroke-width': '1.6'
      }));
      var label = s('text', {
        transform: 'rotate(' + ((k + 0.5) * 36) + ') translate(0 -68)',
        'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'wheel-num'
      });
      label.textContent = String(k + 1);
      this.g.appendChild(label);
    }
    this.g.appendChild(s('circle', { r: R, fill: 'none', stroke: '#fffdf7', 'stroke-width': '5' }));
    this.g.appendChild(s('circle', { r: R + 3.5, fill: 'none', stroke: '#20302a', 'stroke-width': '3' }));
    // 回る円盤と、動かない影・針を別の層に分ける。回転中は円盤の層を回すだけで、描き直さない
    var VB = '-112 -124 224 236', back = document.createElement('i');
    back.className = 'wheel-shadow';
    this.disc = s('svg', { viewBox: VB, class: 'wheel-disc' }, this.g);
    this.svg = document.createElement('div');
    this.svg.className = 'wheel-svg';
    this.svg.appendChild(back);
    this.svg.appendChild(this.disc);
    this.svg.appendChild(s('svg', { viewBox: VB, class: 'wheel-pin' },
      s('circle', { r: '17', fill: '#20302a', stroke: '#fffdf7', 'stroke-width': '4' }),
      s('circle', { r: '6', fill: '#f4bd38' }),
      s('path', { d: 'M-12 -121 L12 -121 L0 -90 Z', fill: '#cf412a', stroke: '#fffdf7', 'stroke-width': '3', 'stroke-linejoin': 'round', class: 'wheel-needle' })
    ));
    container.appendChild(this.svg);
    this.setRot(0);
  }
  Wheel.prototype.setRot = function (r) {
    this.rotation = r;
    this.disc.style.transform = 'rotate(' + r.toFixed(3) + 'deg)';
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
      if (this.ctx.state !== 'running') this.ctx.resume().catch(function () {});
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

  // ---------- 車のコマ（家族が乗る） ----------
  // 上から見た車を、厚み・ツヤ・影で立体っぽく描く。前の席に本人と配偶者、後ろの4席に子ども。
  function shade(hex, amt) {
    var n = parseInt(String(hex).replace('#', ''), 16);
    if (isNaN(n)) n = 0x888888;
    var c = [(n >> 16) & 255, (n >> 8) & 255, n & 255], t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    return 'rgb(' + c.map(function (v) { return Math.round((t - v) * p + v); }).join(',') + ')';
  }
  var carUid = 0;
  var KID_COLORS = ['#6ec6ff', '#ffd166', '#a0e77d', '#ff9ec7'];
  // p: {color, name, married, kids}  opt.flip: 左向き
  function car(p, opt) {
    opt = opt || {};
    var id = 'jgcar' + (++carUid), flip = !!opt.flip, W = 120, col = p.color || '#888';
    var X = function (x) { return flip ? W - x : x; };
    var R = function (x, y, w, hh, rx, fill, extra) {
      return s('rect', Object.assign({ x: flip ? W - x - w : x, y: y, width: w, height: hh, rx: rx, fill: fill }, extra || {}));
    };
    var poly = function (pts, attrs) {
      return s('polygon', Object.assign({ points: pts.map(function (q) { return X(q[0]) + ',' + q[1]; }).join(' ') }, attrs));
    };
    var grads = [];
    function lin(gid, stops) {
      var g = s('linearGradient', { id: gid, x1: '0', y1: '0', x2: '0', y2: '1' });
      stops.forEach(function (st) { g.appendChild(s('stop', { offset: st[0], 'stop-color': st[1] })); });
      grads.push(g);
      return 'url(#' + gid + ')';
    }
    function ball(c) {
      var gid = id + 'p' + grads.length;
      var g = s('radialGradient', { id: gid, cx: '0.36', cy: '0.3', r: '0.75' },
        s('stop', { offset: '0', 'stop-color': '#ffffff' }),
        s('stop', { offset: '0.3', 'stop-color': c }),
        s('stop', { offset: '1', 'stop-color': shade(c, -0.5) }));
      grads.push(g);
      return 'url(#' + gid + ')';
    }
    var bodyFill = lin(id + 'b', [['0', shade(col, 0.5)], ['0.4', col], ['1', shade(col, -0.25)]]);
    var sideFill = lin(id + 's', [['0', shade(col, -0.4)], ['1', shade(col, -0.62)]]);
    var glass = lin(id + 'g', [['0', '#effaff'], ['1', '#7db7e8']]);
    var edge = shade(col, -0.45);

    var parts = [
      s('ellipse', { cx: 60, cy: 66, rx: 58, ry: 5.5, fill: 'rgba(0,0,0,0.25)' }),
      s('ellipse', { cx: 60, cy: 65.5, rx: 50, ry: 3.5, fill: 'rgba(0,0,0,0.3)' })
    ];
    // タイヤ（奥の2本 → 手前の2本）
    [[20, 4], [82, 4]].forEach(function (w) { parts.push(R(w[0], w[1], 20, 10, 3.5, '#1f1b2e')); });
    // 車体の側面（厚み）
    parts.push(R(5, 14, 110, 50, 20, sideFill));
    [[20, 54], [82, 54]].forEach(function (w) {
      parts.push(R(w[0], w[1], 20, 12, 4, '#1f1b2e'));
      parts.push(R(w[0] + 4, w[1] + 7, 12, 3, 1.5, '#8a86a0'));
    });
    // 上面・ツヤ
    parts.push(R(5, 5, 110, 50, 20, bodyFill, { stroke: edge, 'stroke-width': '1.4' }));
    parts.push(R(9, 8, 102, 44, 16, 'none', { stroke: '#fff', 'stroke-width': '1', opacity: '0.35' }));
    parts.push(poly([[91, 10], [102, 15], [102, 45], [91, 50]], { fill: glass, stroke: edge, 'stroke-width': '1.2' }));
    parts.push(poly([[93, 13], [97, 15], [97, 22], [93, 21]], { fill: '#fff', opacity: '0.7' }));
    parts.push(poly([[12, 15], [19, 11], [19, 49], [12, 45]], { fill: glass, stroke: edge, 'stroke-width': '1.2', opacity: '0.85' }));
    parts.push(s('ellipse', { cx: X(111), cy: 14, rx: 2.8, ry: 4, fill: '#fff6b8', stroke: edge, 'stroke-width': '0.6' }));
    parts.push(s('ellipse', { cx: X(111), cy: 46, rx: 2.8, ry: 4, fill: '#fff6b8', stroke: edge, 'stroke-width': '0.6' }));
    parts.push(s('ellipse', { cx: X(8), cy: 15, rx: 2.2, ry: 4, fill: '#ff4d6d' }));
    parts.push(s('ellipse', { cx: X(8), cy: 45, rx: 2.2, ry: 4, fill: '#ff4d6d' }));
    parts.push(s('ellipse', { cx: X(52), cy: 9.5, rx: 34, ry: 2.4, fill: '#fff', opacity: '0.45' }));
    // 座席の穴（前2・後ろ4）
    var seats = [[77, 19], [77, 41], [56, 19], [56, 41], [35, 19], [35, 41]];
    seats.forEach(function (q) {
      parts.push(s('ellipse', { cx: X(q[0]), cy: q[1], rx: 6.2, ry: 5.4, fill: shade(col, -0.6) }));
      parts.push(s('ellipse', { cx: X(q[0]), cy: q[1] + 0.8, rx: 4.6, ry: 3.8, fill: 'rgba(0,0,0,0.55)' }));
    });
    // ピン（人）：穴に立った棒と丸い頭。少し上にずらして立っているように見せる
    var heads = {};
    function peg(i, r, c) {
      var q = seats[i], lift = r * 0.75, x = X(q[0]), hy = q[1] - lift;
      parts.push(s('ellipse', { cx: x + (flip ? -2 : 2), cy: q[1] + 1.5, rx: r * 0.8, ry: r * 0.5, fill: 'rgba(0,0,0,0.35)' }));
      parts.push(s('rect', { x: x - r * 0.42, y: hy, width: r * 0.84, height: lift + 1, rx: r * 0.3, fill: shade(c, -0.35) }));
      parts.push(s('circle', { cx: x, cy: hy, r: r, fill: ball(c), stroke: shade(c, -0.55), 'stroke-width': '0.8' }));
      heads[i] = { x: x, y: hy };
    }
    var kids = Math.max(0, p.kids || 0);
    for (var k = 0; k < Math.min(kids, 4); k++) peg(2 + k, 7, KID_COLORS[k % KID_COLORS.length]);
    if (rides(p)) peg(1, 8.6, '#ff7eb3');
    peg(0, 10.5, '#f7f5ff');
    var t = s('text', { x: heads[0].x, y: heads[0].y + 0.6, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'car-initial' });
    t.textContent = initial(p.name);
    parts.push(t);
    if (kids > 4) {
      parts.push(s('circle', { cx: X(20), cy: 30, r: 7.5, fill: '#fff', stroke: edge, 'stroke-width': '1' }));
      var more = s('text', { x: X(20), y: 30.5, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'car-more' });
      more.textContent = '+' + (kids - 4);
      parts.push(more);
    }
    var svg = s('svg', { viewBox: '0 0 120 72', class: 'car-svg', role: 'img' });
    svg.appendChild(s('defs', null, grads));
    parts.forEach(function (el) { svg.appendChild(el); });
    var label = s('title');
    label.textContent = (p.name || '') + 'の車' + (p.married ? '・配偶者' : rides(p) ? '・パートナー' : '') + (kids ? '・子ども' + kids + '人' : '');
    svg.insertBefore(label, svg.firstChild);
    return svg;
  }
  function rides(p) { return !!(p.married || (p.family && p.family.relationship === 'partner')); } // となりに乗る人がいるか
  function carKey(p, flip) { return [p.color, p.name, rides(p), p.kids || 0, !!flip].join('|'); }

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
    money: money, delta: delta, setCurrency: setCurrency, usd: function () { return !!cur; }, initial: initial, findPlayer: findPlayer, jobText: jobText, badges: badges,
    statusText: statusText, randomId: randomId, store: store, onReturn: onReturn, relink: relink, wire: wire, revive: revive, remember: remember, putUrl: putUrl,
    Wheel: Wheel, wheelTarget: wheelTarget, hashOffset: hashOffset, mod: mod,
    Sfx: Sfx, confetti: confetti, car: car, carKey: carKey, shade: shade
  };
})();
