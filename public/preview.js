/*
 * PCだけで大画面とスマホの画面を確認するページ（/preview）
 * 本物の /host3d と /play をそのまま並べる。各枠の名前（jgpv-…）ごとに保存場所が分かれる（shared/common.js の store）ので、
 * 1つのブラウザでも別々の端末として参加でき、ふだんの /host3d や /play の記録には触れない。
 */
(function () {
  'use strict';
  var NAMES = ['あおい', 'けんた', 'さくら', 'たろう'];
  var HOST = { w: 1920, h: 1080 }, CAP = 24, GAP = 16;
  var $ = function (id) { return document.getElementById(id); };
  var ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* noop */ } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) { /* noop */ } }
  };
  var pick = function (sel, v, d) { sel.value = v || d; if (!sel.value) sel.value = d; };
  pick($('count'), ls.get('jgpv:count'), '2');
  pick($('size'), ls.get('jgpv:size'), '390x844');
  var mode = ls.get('jgpv:layout');
  if (['both', 'host', 'phones'].indexOf(mode) < 0) mode = 'both';
  var stage = $('stage'), code = null, phones = [], startedAt = 0;

  function device(name, title) {
    var el = document.createElement('section'), cap = document.createElement('div'), t = document.createElement('span'), turn = document.createElement('span'), box = document.createElement('div'), f = document.createElement('iframe');
    el.className = 'dev'; cap.className = 'cap'; turn.className = 'turn'; box.className = 'box';
    t.textContent = title; turn.textContent = '番です'; turn.hidden = true;
    f.name = name; f.title = title; f.allow = 'autoplay; fullscreen; screen-wake-lock';
    cap.appendChild(t); cap.appendChild(turn); box.appendChild(f); el.appendChild(cap); el.appendChild(box); stage.appendChild(el);
    return { el: el, box: box, frame: f, turn: turn, name: name };
  }
  // 枠の中のゲームの状態（読み込み中は null）
  function game(d) { try { return d.frame.contentWindow.__jg || null; } catch (e) { return null; } }

  var host = device('jgpv-host', '大画面');
  function openHost(fresh) {
    startedAt = Date.now();
    var old = ls.get('jgpv:room');
    host.frame.src = '/host3d' + (fresh ? '?new=1' : /^[A-Z]{4}$/.test(old || '') ? '?room=' + old : '');
  }

  // ---------- スマホ ----------
  function openPhone(i) {
    var d = phones[i] || (phones[i] = device('jgpv-' + (i + 1), 'スマホ' + (i + 1) + '：' + NAMES[i])), p = d.name + ':';
    if (!ls.get(p + 'jg_name')) ls.set(p + 'jg_name', NAMES[i]);
    if (!ls.get(p + 'jg_sound')) ls.set(p + 'jg_sound', 'off'); // 同じ音が重なるので、はじめは大画面だけ鳴らす
    ls.set(p + 'jg_joined', code); // 参加済みの端末として開く＝名前の入力もQRもいらない
    d.frame.src = '/play?room=' + code;
  }
  function closePhone(i) {
    var d = phones[i], g = game(d), hg = game(host);
    if (g && g.myId && hg && hg.kick) hg.kick(g.myId); // 見えない端末の番で止まらないように、部屋からも外す
    d.el.remove();
    phones.length = i;
  }
  function syncPhones() {
    if (!code) return;
    var n = Number($('count').value);
    while (phones.length > n) closePhone(phones.length - 1);
    while (phones.length < n) openPhone(phones.length);
    layout();
  }

  // ---------- 並べ方（中の画面は実寸のまま、表示だけ縮める） ----------
  function place(d, x, y, w, h, s, on) {
    d.el.classList.toggle('off', !on);
    d.el.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
    d.el.style.width = d.box.style.width = Math.floor(w * s) + 'px';
    d.box.style.height = Math.floor(h * s) + 'px';
    d.el.style.height = Math.floor(h * s) + CAP + 'px';
    d.frame.style.width = w + 'px'; d.frame.style.height = h + 'px';
    d.frame.style.transform = 'scale(' + s + ')';
  }
  function layout() {
    var W = stage.clientWidth - GAP * 2, H = stage.clientHeight - GAP * 1.5, sz = $('size').value.split('x').map(Number), n = Math.max(1, phones.length);
    var showHost = mode !== 'phones', showPhones = mode !== 'host', narrow = mode === 'both' && W < 900;
    // スマホの列数を変えて、いちばん大きく見える並びを選ぶ
    var maxW = mode === 'both' && !narrow ? W * 0.45 : W, best = { s: 0, cols: 1 };
    for (var c = 1; c <= n; c++) {
      var r = Math.ceil(n / c), s = Math.min(1, (maxW - GAP * (c - 1)) / c / sz[0], narrow ? 1 : ((H - GAP * (r - 1)) / r - CAP) / sz[1]);
      if (narrow && c > 2) break;
      if (s > best.s) best = { s: s, cols: c };
    }
    if (narrow) best = { cols: Math.min(2, n), s: Math.min(1, (W - GAP * (Math.min(2, n) - 1)) / Math.min(2, n) / sz[0]) };
    var pw = sz[0] * best.s, ph = sz[1] * best.s + CAP, phonesW = best.cols * pw + (best.cols - 1) * GAP;
    var hw = mode === 'both' && !narrow ? W - phonesW - GAP : W;
    var hs = Math.max(0.05, Math.min(hw / HOST.w, narrow ? 1 : (H - CAP) / HOST.h));
    var total = mode === 'both' && !narrow ? HOST.w * hs + GAP + phonesW : mode === 'phones' ? phonesW : HOST.w * hs, x0 = GAP + Math.max(0, (W - total) / 2);
    place(host, showHost ? x0 : 0, GAP / 2, HOST.w, HOST.h, hs, showHost);
    var px = narrow || mode === 'phones' ? GAP + (W - phonesW) / 2 : x0 + HOST.w * hs + GAP, py = GAP / 2 + (narrow ? HOST.h * hs + CAP + GAP : 0);
    phones.forEach(function (d, i) {
      place(d, showPhones ? px + (i % best.cols) * (pw + GAP) : 0, showPhones ? py + Math.floor(i / best.cols) * (ph + GAP) : 0, sz[0], sz[1], best.s, showPhones);
    });
    Array.prototype.forEach.call($('layout').children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === mode)); });
  }

  // ---------- 状態の見張り ----------
  function tick() {
    var hg = game(host), st = hg && hg.state, el = $('room');
    if (st && st.code && st.code !== code) {
      code = st.code;
      ls.set('jgpv:room', code);
      phones.forEach(function (_, i) { openPhone(i); });
      syncPhones();
    }
    el.classList.toggle('err', !code && Date.now() - startedAt > 90000);
    el.textContent = code ? '部屋 ' + code + (st && st.phase === 'lobby' ? '：大画面の「ゲームスタート！」で始まります' : '')
      : Date.now() - startedAt > 90000 ? 'サーバーにつながりません。ページを読み込み直してください' : '部屋を準備しています…';
    phones.forEach(function (d) {
      var g = game(d), s = g && g.state, now = false;
      if (s && s.phase === 'playing' && g.myId) now = s.stage === 'mini' ? !!(d.frame.contentWindow.PartyUI && d.frame.contentWindow.PartyUI.needs(s, g.me, g.myId)) : s.stage === 'await_spin' ? (s.pending && s.pending.actorId || s.currentId) === g.myId : !!(s.event && !s.event.auto && s.event.actorId === g.myId && (s.stage === 'choice' || s.stage === 'event'));
      d.el.classList.toggle('now', now);
      d.turn.hidden = !now;
    });
  }

  $('count').addEventListener('change', function () { ls.set('jgpv:count', this.value); syncPhones(); });
  $('size').addEventListener('change', function () { ls.set('jgpv:size', this.value); layout(); });
  $('layout').addEventListener('click', function (e) { var v = e.target.dataset.v; if (!v) return; mode = v; ls.set('jgpv:layout', v); layout(); });
  $('fresh').addEventListener('click', function () {
    var g = game(host);
    if (g && g.state && g.state.phase === 'playing' && !confirm('今の確認用ゲームを終えて、新しい部屋で始めますか？')) return;
    if (code) ['hostkey', 'snap', 'vault'].forEach(function (k) { ls.del('jgpv-host:jg_' + k + '_' + code); });
    ls.del('jgpv:room');
    phones.forEach(function (d) { d.el.remove(); });
    phones = []; code = null;
    // 古い枠は捨てて作り直す（前の部屋の状態を拾わないため）
    host.el.remove();
    host = device('jgpv-host', '大画面');
    openHost(true); layout(); tick();
  });
  window.addEventListener('resize', layout);
  openHost(); layout();
  setInterval(tick, 300);
})();
