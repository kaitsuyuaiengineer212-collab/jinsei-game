/* 大画面（鎌倉72マス 3D） */
(function () {
  'use strict';
  var J = window.JG, h = J.h, $ = J.$;
  var BOARD_ID = 'kamakura-72-v1';
  var params = new URLSearchParams(location.search);
  var socket = io({ reconnectionDelayMax: 4000 });
  var code = params.get('room');
  code = code ? code.toUpperCase() : null;
  var state = null, prev = null, first = true;
  var joinUrl = '';
  var wheel = new J.Wheel($('#wheelBox'));
  wheel.onTick = function () { J.Sfx.tick(); };
  var lastEventKey = null, lastToastId = null, toastTimer = null, resultKey = null;
  var def = null, L = null, view = null, mini = null, bigMap = null, fallback = null;
  var ZONES = {};

  window.__jg = { get state() { return state; }, wheel: wheel, get view() { return view; } };

  // ---------- 盤面データと3D ----------
  var ready = fetch('/shared/boards/' + BOARD_ID + '.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    def = d;
    (def.zones || []).forEach(function (z) { ZONES[z.id] = z; });
    L = K3D.buildLayout(def);
    var use3d = params.get('mode') !== '2d' && K3D.webglAvailable();
    if (use3d) {
      try {
        view = new K3D.BoardView3D().init({ mount: $('#mount'), overlay: $('#overlay'), def: def, quality: params.get('q') === 'low' ? 'low' : 'high' });
        view.on('manual', function (on) { $('#btnFollow').hidden = !on; });
        view.on('contextlost', function () { switchTo2D('3D表示が止まったため、2D地図に切り替えました'); });
        view.on('frame', function (d) { window.__k3dDiag = d; drawMini(); });
      } catch (e) {
        console.error(e);
        view = null;
      }
    }
    if (!view) switchTo2D(use3d ? '3D表示を開始できなかったため、2D地図で表示しています' : null);
    mini = new K3D.MiniMap($('#miniMap'), L, {});
    bigMap = new K3D.MiniMap($('#bigMap'), L, { big: true });
    window.addEventListener('resize', function () { mini.resize(); if (fallback) fallback.resize(); if (!$('#mapPop').hidden) bigMap.resize(); drawMini(); });
    if (state) render();
  });

  function switchTo2D(msg) {
    if (view) { try { view.dispose(); } catch (e) { /* noop */ } view = null; }
    var cv = $('#fallback');
    cv.hidden = false;
    $('#miniWrap').hidden = true;
    fallback = new K3D.MiniMap(cv, L, { big: true, pad: 90 });
    fallback.resize();
    if (msg) { var el = $('#k3dError'); el.textContent = msg; el.hidden = false; }
    if (state) fallback.draw(state);
  }

  function drawMini() {
    if (!mini || !state || !view) return;
    mini.draw(state, view ? view.viewPolygon() : null);
  }

  // ---------- 接続 ----------
  function create() {
    socket.emit('host:create', { board: BOARD_ID }, function (res) {
      if (!res || !res.ok) return;
      code = res.code;
      J.store.set('jg_hostkey_' + code, res.hostKey);
      history.replaceState(null, '', '/host3d?room=' + code);
      setupJoin();
    });
  }
  socket.on('connect', function () {
    var key = code && J.store.get('jg_hostkey_' + code);
    if (code && key) {
      var snap = state;
      if (!snap) { try { snap = JSON.parse(J.store.get('jg_snap_' + code) || 'null'); } catch (e) { snap = null; } }
      socket.emit('host:attach', { code: code, hostKey: key, snapshot: snap, board: BOARD_ID }, function (res) {
        if (res && res.ok) {
          if (res.boardId && res.boardId !== BOARD_ID) { location.replace('/host?room=' + code); return; }
          setupJoin();
        } else create();
      });
    } else create();
  });
  socket.on('disconnect', function () { $('#banner').textContent = '再接続中…'; });
  var saveTimer = null;
  socket.on('state', function (st) {
    prev = state; state = st;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { if (code) J.store.set('jg_snap_' + code, JSON.stringify(state)); }, 300);
    if (!def) return;
    try { render(); } finally { first = false; }
  });
  setInterval(function () { fetch('/healthz', { cache: 'no-store' }).catch(function () {}); }, 4 * 60 * 1000);

  function setupJoin() {
    $('#roomCode').textContent = code;
    $('#lobbyCode').textContent = code;
    var base = location.origin;
    var isLocal = ['localhost', '127.0.0.1', '[::1]', '::1'].indexOf(location.hostname) >= 0;
    var done = function () {
      joinUrl = base + '/play?room=' + code;
      var qr = '/qr.svg?u=' + encodeURIComponent(joinUrl);
      $('#qrSmall').src = qr; $('#qrBig').src = qr; $('#qrPopImg').src = qr;
      $('#joinUrlBig').textContent = joinUrl; $('#joinUrlPop').textContent = joinUrl;
    };
    if (!isLocal) return done();
    fetch('/api/info').then(function (r) { return r.json(); }).then(function (info) {
      if (info && info.ips && info.ips[0]) base = location.protocol + '//' + info.ips[0] + ':' + (location.port || info.port);
    }).catch(function () {}).then(done);
  }

  // ---------- HUD ----------
  function renderHud() {
    var cur = J.findPlayer(state, state.currentId);
    var tileId = cur ? cur.tileId : 'T00';
    var t = L.byId.get(tileId);
    var z = ZONES[t.zone] || { label: '', season: '' };
    $('#areaName').textContent = z.label;
    $('#areaSeason').textContent = z.season;
    $('#hudArea').style.setProperty('--zc', zoneColor(t.zone));
    $('#turnNo').textContent = state.phase === 'playing' ? 'ターン ' + state.turnId : state.phase === 'over' ? '結果発表' : '参加受付中';
    var banner = $('#banner');
    banner.textContent = J.statusText(state);
    banner.classList.toggle('turn', state.phase === 'playing' && state.stage === 'await_spin');
    var me = $('#hudMe');
    me.hidden = !cur;
    if (cur) {
      me.style.setProperty('--pc', cur.color);
      var mc = $('#meCar'), key = J.carKey(cur, false);
      if (mc.dataset.key !== key) { mc.dataset.key = key; J.clear(mc).appendChild(J.car(cur)); }
      $('#meName').textContent = cur.name + 'さんの番';
      $('#meJob').textContent = J.jobText(cur) + (cur.house && !cur.house.sold ? ' 🏡' : '');
      $('#meTile').textContent = '📍 ' + cur.tileId.slice(1) + ' ' + cur.tileTitle + '（ゴールまで' + cur.left + 'マス）';
      var mm = $('#meMoney');
      mm.textContent = J.money(cur.money);
      mm.className = 'me-money' + (cur.money < 0 ? ' minus' : '');
    }
    $('#proxySpin').hidden = !(state.phase === 'playing' && state.stage === 'await_spin' && !state.event);
  }
  function zoneColor(z) {
    return { west: '#1f8a80', tebiro: '#3b73b0', ofuna: '#7660ad', kitakamakura: '#a8693f', yama: '#4d8f4f', coastwest: '#c4664a', shichiri: '#25809a', central: '#946238' }[z] || '#1f6b3a';
  }

  var playersOpen = false;
  function renderPlayers() {
    var box = J.clear($('#players'));
    $('#hudPlayers').classList.toggle('collapsed', !playersOpen);
    $('#log').hidden = !playersOpen;
    $('#btnPlayers').textContent = playersOpen ? '👥 全員・ログ ▴' : '👥 全員 ▾';
    state.players.forEach(function (p) {
      var name = h('div', { class: 'pname' }, p.name,
        p.goaled ? h('span', { class: 'tag goal' }, '🏁' + p.finishOrder + '着') : null,
        !p.connected ? h('span', { class: 'tag' }, 'オフライン') : null);
      box.appendChild(h('div', { class: 'prow' + (p.id === state.currentId ? ' turn' : '') + (p.connected ? '' : ' offline') },
        h('span', { class: 'pcar' }, J.car(p)),
        h('div', { class: 'pinfo' }, name, h('div', { class: 'pjob' }, J.jobText(p) + ' ・' + p.tileId.slice(1) + ' ' + (p.tileTitle || ''))),
        h('div', { class: 'pmoney ' + (p.money < 0 ? 'minus' : '') }, J.money(p.money))));
    });
    var log = J.clear($('#log'));
    state.log.forEach(function (l) { log.appendChild(h('div', null, l.text)); });
  }
  $('#btnPlayers').addEventListener('click', function () { playersOpen = !playersOpen; renderPlayers(); });

  function renderLobby() {
    var show = state.phase === 'lobby';
    $('#lobby').hidden = !show;
    if (!show) return;
    var chips = J.clear($('#chips'));
    if (!state.players.length) chips.appendChild(h('div', { class: 'empty' }, '参加を待っています…'));
    state.players.forEach(function (p) {
      chips.appendChild(h('div', { class: 'chip' + (p.connected ? '' : ' offline') },
        h('span', { class: 'pcar' }, J.car(p)),
        h('span', null, p.name),
        h('button', { title: '外す', onclick: function () { kick(p); } }, '✕')));
    });
    $('#btnStart').disabled = state.players.length === 0;
  }
  function kick(p) { if (confirm(p.name + 'さんを外しますか？')) socket.emit('host:kick', { pid: p.id }); }

  // ---------- ルーレット ----------
  var purposeLabel = { move: '進むマス数', job: '職業', gamble: 'チャンス' };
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
      } else wheel.show(sp, false);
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
    // カードが出ている間は3Dの見た目の中心を少し左へ寄せ、右側の経路が隠れないようにする
    if (view) view.setInsetRight(visible ? $('#eventLayer').getBoundingClientRect().width : 0);
    if (!visible) { lastEventKey = null; return; }
    var key = ev.id + ':' + state.stage;
    if (key === lastEventKey) return;
    var isNewEvent = !lastEventKey || lastEventKey.split(':')[0] !== String(ev.id);
    lastEventKey = key;
    var p = J.findPlayer(state, ev.playerId) || { name: '?', color: '#ccc' };
    var card = J.clear($('#eventCard'));
    card.className = 'event-card ' + (ev.tone || 'neutral');
    card.appendChild(h('div', { class: 'ev-who' }, h('span', { class: 'dot', style: { background: p.color } }, J.initial(p.name)), p.name + 'さん'));
    var t = ev.tileId && L.byId.get(ev.tileId);
    if (t) card.appendChild(h('div', { class: 'ev-tile' }, t.id.slice(1) + '・' + ((ZONES[t.zone] || {}).label || '')));
    card.appendChild(h('div', { class: 'ev-emoji' }, ev.emoji || '✨'));
    card.appendChild(h('div', { class: 'ev-title' }, ev.title));
    if (ev.text) card.appendChild(h('div', { class: 'ev-text' }, ev.text));
    if (ev.delta) card.appendChild(h('div', { class: 'ev-delta ' + (ev.delta > 0 ? 'plus' : 'minus') }, J.delta(ev.delta)));
    if (ev.note) card.appendChild(h('div', { class: 'ev-note' }, ev.note));
    if (state.stage === 'choice' && ev.options) {
      var opts = h('div', { class: 'ev-opts' });
      ev.options.forEach(function (o) { opts.appendChild(h('div', null, o.label)); });
      card.appendChild(opts);
    }
    if (ev.prompt) card.appendChild(h('div', { class: 'ev-prompt' }, '📱 ' + ev.prompt));
    var status;
    if (state.stage === 'await_spin') status = p.name + 'さんのスマホでルーレットを回してね';
    else if (state.stage === 'choice') status = p.name + 'さんのスマホで選んでね';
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
      if (ev.kind === 'pay' && ev.delta > 0) J.Sfx.pay(); else J.Sfx.forTone(ev.tone);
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
    box.appendChild(h('h1', null, '🏆 鎌倉駅に到着！ 結果発表 🏆'));
    var list = h('div', { class: 'rank-list' });
    state.ranking.forEach(function (r) {
      var delay = (n - r.rank) * step + 0.6;
      list.appendChild(h('div', { class: 'rank-row r' + r.rank, style: { animationDelay: delay + 's' } },
        h('div', { class: 'rk' }, r.rank + '位'),
        h('span', { class: 'pcar' }, J.car(J.findPlayer(state, r.id) || r)),
        h('div', { class: 'nm' }, r.name, h('small', null, r.job + (r.finishOrder ? '・' + r.finishOrder + '着' : ''))),
        h('div', { class: 'mn ' + (r.money < 0 ? 'minus' : '') }, J.money(r.money))));
    });
    box.appendChild(list);
    var total = (n - 1) * step + 0.6;
    box.appendChild(h('button', { class: 'pink again', style: { animationDelay: (total + 1) + 's' }, onclick: function () { socket.emit('host:reset'); } }, 'もう一回あそぶ'));
    setTimeout(function () { if (state.phase === 'over') { J.confetti(box, 140); J.Sfx.fanfare(); } }, total * 1000);
  }

  // ---------- 全体地図 ----------
  function openMap() {
    $('#mapPop').hidden = false;
    bigMap.resize();
    bigMap.draw(state, view ? view.viewPolygon() : null);
  }
  function closeMap() { $('#mapPop').hidden = true; }
  $('#miniWrap').addEventListener('click', openMap);
  $('#mapClose').addEventListener('click', closeMap);
  $('#mapPop').addEventListener('click', function (e) { if (e.target === $('#mapPop')) closeMap(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMap(); $('#qrPop').hidden = true; } });
  $('#qrMiniBtn').addEventListener('click', function () { $('#qrPop').hidden = false; });
  $('#qrPopClose').addEventListener('click', function () { $('#qrPop').hidden = true; });
  $('#btnFollow').addEventListener('click', function () { if (view) view.resetView(); });

  // ---------- 全体 ----------
  function render() {
    if (!L) return;
    var turnChanged = prev && (prev.turnId !== state.turnId || prev.currentId !== state.currentId);
    if (!$('#mapPop').hidden && (turnChanged || (prev && prev.stage !== state.stage && (state.stage === 'spinning' || state.stage === 'moving')))) closeMap();
    if (prev && !first && state.stage === 'moving') {
      var moved = state.players.some(function (p) { var o = J.findPlayer(prev, p.id); return o && o.tileId !== p.tileId; });
      if (moved) J.Sfx.step();
    }
    if (view) view.applySnapshot(state, { fast: state.timing && state.timing.stepMs < 40 });
    if (fallback) fallback.draw(state);
    if (!$('#mapPop').hidden) bigMap.draw(state, view ? view.viewPolygon() : null);
    renderHud();
    renderLobby();
    renderPlayers();
    renderSpin();
    renderEvent();
    renderToast();
    renderResult();
    drawMini();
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
  ready.catch(function (e) { console.error(e); var el = $('#k3dError'); el.textContent = '盤面データを読み込めませんでした'; el.hidden = false; });
})();
