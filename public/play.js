/* スマホ */
(function () {
  'use strict';
  var J = window.JG, B = J.B, h = J.h, $ = J.$;
  var GOAL = B.BOARD.length - 1;
  // 残りマス数：72マス盤面はサーバーが left を配る（分岐があるので番号の差では求めない）
  function leftOf(p) { return p.left != null ? p.left : GOAL - p.pos; }

  var urlRoom = (new URLSearchParams(location.search).get('room') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  var pid = J.store.get('jg_pid');
  if (!pid || !/^[a-f0-9]{16,}$/.test(pid)) { pid = J.randomId(12); J.store.set('jg_pid', pid); }

  // 通信方式は Socket.IO の既定（HTTPで接続 → 使えればWebSocketへ）。モバイル回線でもつながりやすい
  var socket = J.wire(io({ reconnectionDelayMax: 4000, auth: { delta: 1 } }));
  var joined = null;    // 参加中のルームコード
  var state = null, first = true;
  var wheel = new J.Wheel($('#wheelBox'));
  var lastEventId = null, wasMyTurn = false, wakeLock = null;
  var retryTimer = null, retryCount = 0;

  window.__jg = { get state() { return state; }, wheel: wheel, pid: pid };

  // ---------- 参加 ----------
  if (urlRoom) {
    $('#roomField').hidden = true;
    $('#roomShow').hidden = false;
    $('#roomShowCode').textContent = urlRoom;
  }
  if (!$('#nameInput').value) $('#nameInput').value = J.store.get('jg_name') || ''; // 読み込み中に書いた名前は消さない

  function showError(msg) {
    var e = $('#joinError');
    e.textContent = msg || '';
    e.hidden = !msg;
  }
  function showScreen(name) {
    $('#join').hidden = name !== 'join';
    $('#game').hidden = name !== 'game';
    if (name !== 'game') { $('#result').hidden = true; hideSheet(); }
  }

  function askRoom() { $('#roomField').hidden = false; $('#roomShow').hidden = true; if (!$('#roomInput').value) $('#roomInput').value = urlRoom; }
  function join(roomCode, name, auto, onReply) {
    $('#joinBtn').disabled = true;
    socket.timeout(8000).emit('player:join', { code: roomCode, pid: pid, name: name }, function (err, res) {
      $('#joinBtn').disabled = false;
      if (err) { // 返事がない＝実は切れている
        if (onReply) return;
        if (!auto) showError('電波が不安定なようです。もう一度押してね');
        J.relink(socket);
        return;
      }
      if (onReply) onReply();
      if (!res || !res.ok) {
        // サーバー再起動の直後は、大画面がルームを復元するまで少し待って入り直す（最大2分）
        if (auto && res && res.reason === 'no_room' && retryCount < 40) {
          retryCount++;
          if (!joined) { showError('ルーム ' + roomCode + ' の大画面を待っています…別のルームに入るときは、コードを入れ直してね'); askRoom(); }
          $('#conn').textContent = '大画面の再接続を待っています…';
          $('#conn').hidden = false;
          clearTimeout(retryTimer);
          retryTimer = setTimeout(function () { join(roomCode, name, true); }, 3000);
          return;
        }
        if (auto) { joined = null; J.store.del('jg_joined'); showScreen('join'); }
        if (res && res.reason === 'no_room') askRoom();
        showError(res ? res.error : '参加できませんでした');
        return;
      }
      if (['kamakura-110-party-v3', 'kamakura-110-party-v2', 'kamakura-110-party-v1', 'kamakura-86-v4', 'kamakura-82-v3', 'kamakura-72-v2'].indexOf(res.boardId) >= 0) { J.remember(res.code, res.name); location.replace('/play?room=' + res.code); return; }
      showError('');
      retryCount = 0;
      $('#conn').hidden = true;
      $('#conn').textContent = '再接続中…';
      joined = res.code;
      J.remember(res.code, res.name);
      $('#roomTag').textContent = res.code;
      showScreen('game');
      requestWakeLock();
    });
  }

  $('#joinForm').addEventListener('submit', function (e) {
    e.preventDefault();
    J.Sfx.unlock();
    clearTimeout(retryTimer);
    var roomCode = $('#roomField').hidden ? urlRoom : $('#roomInput').value.trim().toUpperCase();
    var name = $('#nameInput').value.trim();
    if (!/^[A-Z]{4}$/.test(roomCode)) return showError('ルームコード（英字4文字）を入れてね');
    if (!name) return showError('ニックネームを入れてね');
    join(roomCode, name, false);
  });

  socket.on('connect', function () {
    clearTimeout(retryTimer);
    $('#conn').hidden = true;
    // 再接続・リロード時は同じIDで自動的に再参加
    var saved = J.store.get('jg_joined');
    var room = joined || (saved && (!urlRoom || saved === urlRoom) ? saved : null);
    if (room) join(room, J.store.get('jg_name') || '', true);
  });
  socket.on('disconnect', function () { if (joined) $('#conn').hidden = false; });
  socket.on('kicked', function () {
    joined = null;
    J.store.del('jg_joined');
    state = null;
    showScreen('join');
    showError('ホストに外されました。もう一度参加できます。');
  });
  socket.on('state', function (st) {
    if (!joined) return;
    state = st;
    try { render(); } finally { first = false; }
  });

  // 画面に戻ったら、つながっているかを確かめて今の状態を取り直す
  J.onReturn(function (away) {
    if (!joined) { if (away > 5000) J.revive(socket); return; }
    J.revive(socket, function (alive) { join(joined, J.store.get('jg_name') || '', true, alive); });
    requestWakeLock();
  });

  function requestWakeLock() {
    if (!('wakeLock' in navigator) || (wakeLock && !wakeLock.released)) return;
    navigator.wakeLock.request('screen').then(function (l) { wakeLock = l; }).catch(function () {});
  }

  // ---------- 操作 ----------
  function canSpin() {
    return !!state && state.phase === 'playing' && state.currentId === pid && state.stage === 'await_spin' && !state.hostAway;
  }
  function spin() {
    if (!canSpin()) return;
    J.Sfx.unlock();
    socket.emit('player:spin');
    $('#spinBtn').disabled = true;
  }
  $('#spinBtn').addEventListener('click', spin);

  // ホイールを指ではじいて回す
  (function () {
    var area = $('.wheel-area'), start = null;
    area.addEventListener('pointerdown', function (e) { start = { x: e.clientX, y: e.clientY, t: Date.now() }; });
    area.addEventListener('pointerup', function (e) {
      if (!start) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y, dt = Date.now() - start.t;
      start = null;
      if (Math.sqrt(dx * dx + dy * dy) > 40 && dt < 800) spin();
    });
    area.addEventListener('pointercancel', function () { start = null; });
  })();

  var btnSound = $('#btnSound');
  function soundIcon() { btnSound.textContent = J.Sfx.enabled ? '🔊' : '🔇'; }
  soundIcon();
  btnSound.addEventListener('click', function () { J.Sfx.setEnabled(!J.Sfx.enabled); soundIcon(); });

  // ---------- 描画 ----------
  function render() {
    var me = J.findPlayer(state, pid);
    if (!me) return;
    var myTurn = state.phase === 'playing' && state.currentId === pid;

    // 自分の情報
    $('#me').classList.toggle('turn', myTurn);
    var mc = $('#meCar'), key = J.carKey(me, false);
    if (mc.dataset.key !== key) { mc.dataset.key = key; J.clear(mc).appendChild(J.car(me)); }
    $('#meName').textContent = me.name;
    $('#meJob').textContent = J.jobText(me) + ' ' + J.badges(me);
    $('#meLeft').textContent = me.goaled ? '🏁 ' + me.finishOrder + '着でゴール済み' : 'ゴールまであと ' + leftOf(me) + 'マス' + (me.tileTitle ? '（' + me.tileId.slice(1) + ' ' + me.tileTitle + '）' : '');
    var mm = $('#meMoney');
    mm.textContent = J.money(me.money);
    mm.className = 'me-money' + (me.money < 0 ? ' minus' : '');

    var st = $('#status');
    st.textContent = state.hostAway && state.stage === 'await_spin' ? '大画面の接続を待っています' : J.statusText(state, pid);
    st.classList.toggle('turn', canSpin());

    // ルーレット
    $('#spinBtn').disabled = !canSpin();
    $('#hint').textContent = canSpin() ? 'ボタンを押すか、ホイールを指ではじいてね！' : '自分の番になったら回せます（ホイールを指ではじいてもOK）';
    var sp = state.spin;
    if (sp && sp.id !== wheel.lastSpinId) {
      $('#wheelResult').hidden = true;
      var animate = !first && state.stage === 'spinning';
      wheel.onTick = sp.playerId === pid ? function () { J.Sfx.tick(); } : null;
      wheel.show(sp, animate, state.timing.spinMs, function (v) {
        if (!animate) return;
        var r = $('#wheelResult');
        r.textContent = String(v);
        r.hidden = false;
        if (sp.playerId === pid) J.Sfx.pop();
      });
    }
    if (state.stage !== 'spinning' && state.stage !== 'moving' && !wheel.spinning) $('#wheelResult').hidden = true;

    // 自分の番が来たら知らせる
    var turnStart = myTurn && state.stage === 'await_spin' && state.pending.purpose === 'move' && !state.event;
    if (turnStart && !wasMyTurn && !first) {
      J.Sfx.turn();
    }
    wasMyTurn = turnStart;

    renderOthers();
    renderSheet();
    renderResult(me);
  }

  function renderOthers() {
    var box = J.clear($('#others'));
    state.players.forEach(function (p) {
      if (p.id === pid) return;
      box.appendChild(h('div', { class: 'orow' + (p.id === state.currentId ? ' turn' : '') + (p.connected ? '' : ' offline') },
        h('span', { class: 'pcar' }, J.car(p)),
        h('div', { class: 'oi' },
          h('div', { class: 'on' }, p.name,
            p.goaled ? h('span', { class: 'tag goal' }, '🏁' + p.finishOrder + '着') : null,
            p.connected ? null : h('span', { class: 'tag' }, 'オフライン')),
          h('div', { class: 'oj' }, J.jobText(p) + ' ' + J.badges(p) + ' ・あと' + leftOf(p) + 'マス')),
        h('div', { class: 'om' + (p.money < 0 ? ' minus' : '') }, J.money(p.money))));
    });
    if (!box.childNodes.length) box.appendChild(h('div', { class: 'hint' }, 'ほかの参加者はまだいません'));
  }

  function hideSheet() { $('#sheet').hidden = true; $('#sheetBack').hidden = true; }

  function renderSheet() {
    var ev = state.event;
    var visible = state.phase === 'playing' && ev && (state.stage === 'event' || state.stage === 'choice' || state.stage === 'await_spin');
    if (!visible) { hideSheet(); return; }
    var mine = ev.playerId === pid;
    var p = J.findPlayer(state, ev.playerId) || { name: '?' };
    var sheet = J.clear($('#sheet'));
    sheet.className = 'sheet ' + (ev.tone || 'neutral') + ((ev.options || []).length > 2 ? ' many' : '');
    sheet.appendChild(h('div', { class: 'sh-who' }, mine ? 'あなた' : p.name + 'さん'));
    sheet.appendChild(h('div', { class: 'sh-emoji' }, ev.emoji || '✨'));
    sheet.appendChild(h('div', { class: 'sh-title' }, ev.title));
    if (ev.text) sheet.appendChild(h('div', { class: 'sh-text' }, ev.text));
    if (ev.delta) sheet.appendChild(h('div', { class: 'sh-delta ' + (ev.delta > 0 ? 'plus' : 'minus') }, J.delta(ev.delta)));
    if (ev.note) sheet.appendChild(h('div', { class: 'sh-note' }, ev.note));
    if (ev.prompt && mine) sheet.appendChild(h('div', { class: 'sh-prompt' }, ev.prompt));
    if (mine && !ev.auto) {
      var btns = h('div', { class: 'sh-btns' });
      if (state.stage === 'event') {
        btns.appendChild(h('button', { class: 'pink big', id: 'okBtn', onclick: function (e) { e.currentTarget.disabled = true; socket.emit('player:ack', { eventId: ev.id }); } }, 'OK（次の人へ）'));
      } else if (state.stage === 'choice') {
        (ev.options || []).forEach(function (o, i) {
          btns.appendChild(h('button', { class: (i === 0 ? 'pink' : 'ghost') + ' big', style: i === 0 ? null : null, onclick: function () {
            Array.prototype.forEach.call(btns.querySelectorAll('button'), function (b) { b.disabled = true; });
            socket.emit('player:choose', { key: o.key, eventId: ev.id });
          } }, o.label));
        });
      } else if (state.stage === 'await_spin') {
        btns.appendChild(h('button', { class: 'pink big', onclick: function (e) { e.currentTarget.disabled = true; spin(); } }, '🎡 ルーレットを回す！'));
      }
      sheet.appendChild(btns);
    } else {
      var wait;
      if (ev.auto) wait = 'まもなく移動します';
      else if (state.stage === 'choice') wait = p.name + 'さんが選択中';
      else if (state.stage === 'await_spin') wait = p.name + 'さんがルーレットを回すのを待っています';
      else wait = p.name + 'さんのOK待ち';
      sheet.appendChild(h('div', { class: 'sh-wait' }, wait, h('span', { class: 'dots' })));
    }
    sheet.hidden = false;
    $('#sheetBack').hidden = false;
    if (ev.id !== lastEventId) {
      if (lastEventId !== null && mine && !first) J.Sfx.forTone(ev.tone);
      lastEventId = ev.id;
    }
  }

  function renderResult(me) {
    var box = $('#result');
    if (state.phase !== 'over' || !state.ranking) { box.hidden = true; return; }
    if (!box.hidden && box.dataset.key === JSON.stringify(state.ranking)) return;
    box.dataset.key = JSON.stringify(state.ranking);
    J.clear(box);
    var mine = state.ranking.filter(function (r) { return r.id === pid; })[0];
    if (mine) {
      box.appendChild(h('div', { class: 'my-rank' }, 'あなたは', h('b', null, mine.rank + '位'), mine.rank === 1 ? '🎉 優勝おめでとう！' : 'おつかれさま！'));
      box.appendChild(h('div', { class: 'my-money' }, J.money(mine.money)));
    } else {
      box.appendChild(h('div', { class: 'my-rank' }, '結果発表'));
    }
    var list = h('div', { class: 'rlist' });
    state.ranking.forEach(function (r) {
      list.appendChild(h('div', { class: 'rrow' + (r.id === pid ? ' me' : '') },
        h('div', { class: 'rk' }, r.rank + '位'),
        h('span', { class: 'pcar' }, J.car(J.findPlayer(state, r.id) || r)),
        h('div', { class: 'rn' }, r.name, h('small', null, r.job)),
        h('div', { class: 'rm' + (r.money < 0 ? ' minus' : '') }, J.money(r.money))));
    });
    box.appendChild(list);
    box.appendChild(h('div', { class: 'wait' }, '大画面の「もう一回あそぶ」で次のゲームが始まります'));
    box.hidden = false;
    if (!first) J.Sfx.fanfare();
  }
})();
