/* 大画面 */
(function () {
  'use strict';
  var J = window.JG, B = J.B, h = J.h, $ = J.$;
  var BOARD = B.BOARD, COLS = 9, ROWS = Math.ceil(BOARD.length / COLS);

  // 通信方式は Socket.IO の既定（まずHTTPでつなぎ、使えればWebSocketに切り替える）。
  // モバイル回線やテザリングでWebSocketが通りにくい環境でもつながる。
  var socket = J.wire(io({ reconnectionDelayMax: 4000, auth: { delta: 1 } }));
  var code = new URLSearchParams(location.search).get('room');
  code = code ? code.toUpperCase() : null;
  var state = null, prev = null, first = true;
  var joinUrl = '';
  var wheel = new J.Wheel($('#wheelBox'));
  wheel.onTick = function () { J.Sfx.tick(); };
  var tiles = [], tokens = {};
  var lastEventKey = null, lastToastId = null, toastTimer = null, resultKey = null;

  window.__jg = { get state() { return state; }, wheel: wheel };

  // ---------- 接続 ----------
  function create() {
    socket.emit('host:create', {}, function (res) {
      if (!res || !res.ok) { if (res && res.error) alert(res.error); return; }
      code = res.code;
      J.store.set('jg_hostkey_' + code, res.hostKey);
      history.replaceState(null, '', '/host?room=' + code);
      setupJoin();
    });
  }
  socket.on('connect', function () {
    var key = code && J.store.get('jg_hostkey_' + code);
    if (code && key) {
      // サーバーが再起動していたら、この画面が持っている最後の状態から復元してもらう
      var snap = state;
      if (!snap) { try { snap = JSON.parse(J.store.get('jg_snap_' + code) || 'null'); } catch (e) { snap = null; } }
      var ask = { code: code, hostKey: key }, attached = function (res) {
        if (res && res.ok && res.boardId && res.boardId !== 'classic-45') { location.replace('/host3d?room=' + code); return; }
        if (res && res.ok) setupJoin(); else create();
      };
      // ふだんは名乗るだけ。サーバーが再起動していたときだけ、続きから始めるための状態を送る
      socket.emit('host:attach', Object.assign({ light: 1 }, ask), function (res) { if (res && res.need) socket.emit('host:attach', Object.assign({ snapshot: snap }, ask), attached); else attached(res); });
    } else create();
  });
  socket.on('disconnect', function () { $('#banner').textContent = '再接続中…'; });
  var saveTimer = null;
  socket.on('state', function (st) {
    prev = state; state = st;
    // 最新の状態を端末にも保存しておく（大画面のリロードとサーバー再起動が重なっても復元できるように）
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { if (code) J.store.set('jg_snap_' + code, JSON.stringify(state)); }, 300);
    try { render(); } finally { first = false; }
  });

  // 無料サーバーは15分アクセスがないとスリープするので、大画面を開いている間は定期的にアクセスする
  setInterval(function () { fetch('/healthz', { cache: 'no-store' }).catch(function () {}); }, 4 * 60 * 1000);

  function setupJoin() {
    $('#roomCode').textContent = code;
    $('#lobbyCode').textContent = code;
    var base = location.origin;
    var isLocal = ['localhost', '127.0.0.1', '[::1]', '::1'].indexOf(location.hostname) >= 0;
    var done = function () {
      joinUrl = base + '/play?room=' + code;
      var qr = '/qr.svg?u=' + encodeURIComponent(joinUrl);
      $('#qrSmall').src = qr; $('#qrBig').src = qr;
      J.putUrl($('#joinUrlSmall'), joinUrl); J.putUrl($('#joinUrlBig'), joinUrl);
    };
    if (!isLocal) return done();
    fetch('/api/info').then(function (r) { return r.json(); }).then(function (info) {
      if (info && info.ips && info.ips[0]) base = location.protocol + '//' + info.ips[0] + ':' + (location.port || info.port);
    }).catch(function () {}).then(done);
  }

  // ---------- ボード ----------
  function cellXY(i) {
    var row = Math.floor(i / COLS), c = i % COLS;
    var col = row % 2 === 0 ? c : COLS - 1 - c;
    return { x: (col + 0.5) / COLS * 100, y: (row + 0.5) / ROWS * 100 };
  }
  function buildBoard() {
    var board = $('#board');
    var pts = BOARD.map(function (_, i) { var p = cellXY(i); return (p.x * 9).toFixed(1) + ',' + (p.y * 5).toFixed(1); }).join(' ');
    board.appendChild(J.s('svg', { class: 'road', viewBox: '0 0 900 500', preserveAspectRatio: 'none' },
      J.s('polyline', { class: 'r1', points: pts, 'vector-effect': 'non-scaling-stroke' }),
      J.s('polyline', { class: 'r2', points: pts, 'vector-effect': 'non-scaling-stroke' })));
    BOARD.forEach(function (sq, i) {
      var p = cellXY(i), amt = B.squareAmount(sq);
      var amCls = 'am' + (sq.type === 'money' ? (sq.value >= 0 ? ' plus' : ' minus') : '');
      var tile = h('div', {
        class: 'tile t-' + sq.type + (sq.type === 'start' || sq.type === 'goal' ? ' big' : ''),
        style: { left: p.x + '%', top: p.y + '%', '--tc': B.TYPES[sq.type].color },
        title: sq.text
      },
        sq.type !== 'start' && sq.type !== 'goal' ? h('span', { class: 'no' }, String(i)) : null,
        sq.stop ? h('span', { class: 'stop' }, 'STOP') : null,
        h('div', { class: 'em' }, sq.emoji),
        h('div', { class: 'lb' }, sq.label),
        amt ? h('div', { class: amCls }, amt) : null);
      tile.style.setProperty('--tc', B.TYPES[sq.type].color);
      board.appendChild(tile);
      tiles.push(tile);
    });
  }
  buildBoard();

  // 同じマスに何台いるかで、車の大きさと並べ方を変える
  var CAR_W = 7.4, CAR_H = 4.44; // cqw
  function carLayout(k, n) {
    var sc = n <= 1 ? 1 : n === 2 ? 0.64 : n <= 4 ? 0.6 : n <= 8 ? 0.47 : n <= 12 ? 0.33 : 0.25;
    var cols = n <= 1 ? 1 : n <= 8 ? 2 : n <= 12 ? 3 : 4, rows = Math.ceil(n / cols);
    var col = k % cols, row = Math.floor(k / cols);
    return {
      s: sc,
      dx: (col - (cols - 1) / 2) * CAR_W * sc * 1.04,
      dy: (row - (rows - 1) / 2) * CAR_H * sc * 1.08 + (n === 1 ? -1.6 : n === 2 ? -1.2 : 0) // 1〜2台のときはマスの文字が見えるよう少し上に
    };
  }
  function renderTokens() {
    var byPos = {};
    state.players.forEach(function (p) { (byPos[p.pos] = byPos[p.pos] || []).push(p); });
    var seen = {};
    state.players.forEach(function (p) {
      seen[p.id] = true;
      var t = tokens[p.id];
      if (!t) {
        t = h('div', { class: 'token' }, h('div', { class: 'tag' }), h('div', { class: 'car' }));
        tokens[p.id] = t;
        $('#board').appendChild(t);
      }
      // 偶数段は右向き、奇数段（右から左へ進む段）は左向き
      var flip = Math.floor(p.pos / COLS) % 2 === 1;
      var key = J.carKey(p, flip);
      if (t.dataset.key !== key) {
        t.dataset.key = key;
        J.clear(t.querySelector('.car')).appendChild(J.car(p, { flip: flip }));
      }
      t.querySelector('.tag').textContent = p.name;
      t.style.setProperty('--pc', p.color);
      var group = byPos[p.pos], lay = carLayout(group.indexOf(p), group.length);
      var c = cellXY(p.pos);
      t.style.setProperty('--s', lay.s);
      t.style.left = 'calc(' + c.x + '% + ' + lay.dx.toFixed(2) + 'cqw)';
      t.style.top = 'calc(' + c.y + '% + ' + lay.dy.toFixed(2) + 'cqw)';
      t.classList.toggle('active', state.phase === 'playing' && p.id === state.currentId);
      t.classList.toggle('offline', !p.connected);
    });
    Object.keys(tokens).forEach(function (id) {
      if (!seen[id]) { tokens[id].remove(); delete tokens[id]; }
    });
    var cur = J.findPlayer(state, state.currentId);
    tiles.forEach(function (tile, i) { tile.classList.toggle('current', !!cur && state.phase === 'playing' && cur.pos === i); });
  }

  // ---------- サイドバー ----------
  function renderPlayers() {
    var box = J.clear($('#players'));
    if (!state.players.length) box.appendChild(h('div', { class: 'muted' }, 'まだ誰もいません'));
    state.players.forEach(function (p) {
      var name = h('div', { class: 'pname' }, p.name,
        p.goaled ? h('span', { class: 'tag goal' }, '🏁 ' + p.finishOrder + '着') : null,
        !p.connected ? h('span', { class: 'tag' }, 'オフライン') : null);
      box.appendChild(h('div', { class: 'prow' + (p.id === state.currentId ? ' turn' : '') + (p.connected ? '' : ' offline') },
        h('span', { class: 'pcar' }, J.car(p)),
        h('div', { class: 'pinfo' }, name, h('div', { class: 'pjob' }, J.jobText(p) + ' ' + J.badges(p))),
        h('div', { class: 'pmoney ' + (p.money < 0 ? 'minus' : '') }, J.money(p.money))));
    });
    var log = J.clear($('#log'));
    state.log.forEach(function (l) { log.appendChild(h('div', null, l.text)); });
  }

  function renderLobby() {
    var show = state.phase === 'lobby';
    $('#lobby').hidden = !show;
    if (!show) return;
    var chips = J.clear($('#chips'));
    $('#lobby').classList.toggle('crowd', state.players.length > 10);
    if (!state.players.length) chips.appendChild(h('div', { class: 'empty' }, '参加を待っています…'));
    state.players.forEach(function (p) {
      chips.appendChild(h('div', { class: 'chip' + (p.connected ? '' : ' offline') },
        h('span', { class: 'pcar' }, J.car(p)),
        h('span', null, p.name),
        h('button', { title: '外す', onclick: function () { kick(p); } }, '✕')));
    });
    $('#btnStart').disabled = state.players.length === 0;
  }

  function kick(p) {
    if (confirm(p.name + 'さんを外しますか？')) socket.emit('host:kick', { pid: p.id });
  }

  // ---------- ルーレット ----------
  var purposeLabel = { move: '進むマス数', job: '職業', gamble: '運命' };
  function renderSpin() {
    var sp = state.spin;
    if (sp && sp.id !== wheel.lastSpinId) {
      if (!first && state.stage === 'spinning') {
        var p = J.findPlayer(state, sp.playerId);
        $('#rouletteTitle').textContent = (p ? p.name + 'さんの' : '') + 'ルーレット（' + (purposeLabel[sp.purpose] || '') + '）';
        $('#resultPop').hidden = true;
        $('#roulette').hidden = false;
        wheel.show(sp, true, state.timing.spinMs, function (v) {
          var pop = $('#resultPop');
          pop.textContent = String(v);
          pop.hidden = false;
          J.Sfx.pop();
          if (state.stage !== 'spinning') setTimeout(closeRoulette, 500);
        });
      } else {
        wheel.show(sp, false);
      }
    }
    if (state.stage !== 'spinning' && !wheel.spinning) closeRoulette();
  }
  function closeRoulette() {
    if (state && state.stage === 'spinning') return;
    $('#roulette').hidden = true;
    $('#resultPop').hidden = true;
  }

  // ---------- イベントカード ----------
  function renderEvent() {
    var ev = state.event;
    var visible = state.phase === 'playing' && ev && (state.stage === 'event' || state.stage === 'choice' || state.stage === 'await_spin');
    $('#eventLayer').hidden = !visible;
    $('#proxySpin').hidden = !(state.phase === 'playing' && state.stage === 'await_spin' && !ev);
    if (!visible) { lastEventKey = null; return; }
    var key = ev.id + ':' + state.stage;
    if (key === lastEventKey) return;
    var isNewEvent = !lastEventKey || lastEventKey.split(':')[0] !== String(ev.id);
    lastEventKey = key;
    var p = J.findPlayer(state, ev.playerId) || { name: '?', color: '#ccc' };
    var sq = BOARD[ev.square];
    var card = J.clear($('#eventCard'));
    card.className = 'event-card ' + (ev.tone || 'neutral');
    card.appendChild(h('div', { class: 'ev-who' }, h('span', { class: 'dot', style: { background: p.color } }, J.initial(p.name)), p.name + 'さん'));
    card.appendChild(h('div', { class: 'ev-emoji' }, ev.emoji || (sq && sq.emoji) || '✨'));
    card.appendChild(h('div', { class: 'ev-title' }, ev.title));
    if (ev.text) card.appendChild(h('div', { class: 'ev-text' }, ev.text));
    if (ev.delta) card.appendChild(h('div', { class: 'ev-delta ' + (ev.delta > 0 ? 'plus' : 'minus') }, J.delta(ev.delta)));
    if (ev.note) card.appendChild(h('div', { class: 'ev-note' }, ev.note));
    if (ev.prompt) card.appendChild(h('div', { class: 'ev-prompt' }, '📱 ' + ev.prompt));
    var status;
    if (state.stage === 'await_spin') status = p.name + 'さんのスマホでルーレットを回してね';
    else if (state.stage === 'choice') status = p.name + 'さんのスマホで選んでね';
    else if (ev.auto) status = 'まもなく移動します…';
    else status = p.name + 'さんのスマホでOKを押してね';
    card.appendChild(h('div', null, h('span', { class: 'ev-status' }, status)));
    var btns = h('div', { class: 'ev-btns' });
    if (state.stage === 'event' && !ev.auto) btns.appendChild(h('button', { class: 'ghost', onclick: function () { socket.emit('host:next', { eventId: ev.id }); } }, '次へ ▶'));
    if (state.stage === 'await_spin') btns.appendChild(h('button', { class: 'ghost', onclick: function () { socket.emit('host:spin'); } }, '代わりに回す'));
    if (state.stage === 'choice' && ev.options) ev.options.forEach(function (o) {
      btns.appendChild(h('button', { class: 'ghost', onclick: function () { socket.emit('host:choose', { key: o.key, eventId: ev.id }); } }, o.label + '（代理）'));
    });
    if (btns.childNodes.length) card.appendChild(btns);
    if (isNewEvent && !first) {
      if (sq && sq.type === 'pay' && ev.delta > 0) J.Sfx.pay(); else J.Sfx.forTone(ev.tone);
    }
  }

  // ---------- トースト ----------
  function renderToast() {
    var t = state.toast;
    if (!t || t.id === lastToastId) return;
    lastToastId = t.id;
    if (first) return;
    var el = $('#toast');
    el.textContent = t.text;
    el.hidden = false;
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    if (t.text.indexOf('給料') >= 0) J.Sfx.pay(); else J.Sfx.pop();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 3000);
  }

  // ---------- 結果発表 ----------
  function renderResult() {
    var box = $('#result');
    if (state.phase !== 'over' || !state.ranking) { box.hidden = true; resultKey = null; J.clear(box); return; }
    var key = state.ranking.map(function (r) { return r.id + r.money; }).join('|');
    if (key === resultKey) return;
    resultKey = key;
    J.clear(box);
    box.hidden = false;
    var n = state.ranking.length, step = 0.9;
    box.appendChild(h('h1', null, '🏆 結果発表 🏆'));
    var list = h('div', { class: 'rank-list' + (state.ranking.length > 5 ? ' many' : '') + (state.ranking.length > 8 ? ' two' : '') });
    state.ranking.forEach(function (r) {
      var delay = (n - r.rank) * step + 0.6;
      list.appendChild(h('div', { class: 'rank-row r' + r.rank, style: { animationDelay: delay + 's' } },
        h('div', { class: 'rk' }, r.rank + '位'),
        h('span', { class: 'pcar' }, J.car(J.findPlayer(state, r.id) || r)),
        h('div', { class: 'nm' }, r.name, h('small', null, r.job)),
        h('div', { class: 'mn ' + (r.money < 0 ? 'minus' : '') }, J.money(r.money))));
    });
    box.appendChild(list);
    var total = (n - 1) * step + 0.6;
    box.appendChild(h('button', { class: 'pink again', style: { animationDelay: (total + 1) + 's' }, onclick: function () { socket.emit('host:reset'); } }, 'もう一回あそぶ'));
    setTimeout(function () { if (state.phase === 'over') { J.confetti(box, 140); J.Sfx.fanfare(); } }, total * 1000);
  }

  // ---------- 全体 ----------
  function render() {
    var banner = $('#banner');
    banner.textContent = J.statusText(state);
    banner.classList.toggle('turn', state.phase === 'playing' && state.stage === 'await_spin');
    if (prev && !first) {
      var moved = state.players.some(function (p) { var o = J.findPlayer(prev, p.id); return o && o.pos !== p.pos; });
      if (moved) J.Sfx.step();
    }
    renderLobby();
    renderTokens();
    renderPlayers();
    renderSpin();
    renderEvent();
    renderToast();
    renderResult();
  }

  // ---------- ボタン ----------
  $('#btnStart').addEventListener('click', function () { J.Sfx.unlock(); socket.emit('host:start'); });
  $('#proxySpin').addEventListener('click', function () { socket.emit('host:spin'); });
  $('#btnReset').addEventListener('click', function () {
    if (confirm('最初からやり直しますか？（参加者はそのまま残ります）')) socket.emit('host:reset');
  });
  var btnSound = $('#btnSound');
  function soundIcon() { btnSound.textContent = J.Sfx.enabled ? '🔊' : '🔇'; }
  soundIcon();
  btnSound.addEventListener('click', function () { J.Sfx.setEnabled(!J.Sfx.enabled); soundIcon(); });
  $('#btnFull').addEventListener('click', function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {});
  });
})();
