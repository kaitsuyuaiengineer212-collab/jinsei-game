/* ルール第2版のスマホ画面 */
(function () {
  'use strict';
  var J = window.JG, U = window.LifeUI, I = window.JGIcons, h = J.h, $ = J.$;
  var each = function (l, f) { Array.prototype.forEach.call(l, f); };

  var urlRoom = (new URLSearchParams(location.search).get('room') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  var pid = J.store.get('jg_pid');
  if (!pid || !/^[a-f0-9]{16,}$/.test(pid)) { pid = J.randomId(12); J.store.set('jg_pid', pid); }
  // 参加後のURLの # には自分の席を入れておく（# から後ろはサーバーに送られない）。LINEの中のブラウザから
  // Safari に移ったときや、ホーム画面のアイコンから開いたときのように、保存場所が別でも同じ人として戻れる
  var seat = (function () {
    var q = new URLSearchParams(location.hash.slice(1)), id = q.get('me') || '';
    return urlRoom && /^[a-f0-9]{16,64}$/.test(id) && id !== pid && J.store.get('jg_joined') !== urlRoom ? { pid: id, name: Array.from(q.get('n') || '').slice(0, 12).join('') } : null;
  })();

  var socket = io({ reconnectionDelayMax: 4000 });
  var joined = null, myId = null, linked = false; // linked … 再接続後、参加し直しまで終わっている
  var state = null, me = null, def = null, first = true;
  var wheel = new J.Wheel($('#wheelBox'));
  var retryTimer = null, retryCount = 0, wakeLock = null, wasOff = false;
  var view = null, sheetKey = null, sel = { id: null }, armedCard = null, toastTimer = null, lastToast = null, resultKey = null, lastSound = null;
  var greet = false, savedUi = null; // 戻ってきたときの声かけと、離れる前に開いていた画面
  try { savedUi = JSON.parse(J.store.get('jg_ui') || 'null'); } catch (e) { savedUi = null; }

  window.__jg = { get state() { return state; }, get me() { return me; }, get myId() { return myId; }, wheel: wheel, get linked() { return linked; } };

  fetch('/shared/boards/kamakura-72-v2.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) { def = d; if (state) render(); }).catch(function () {});

  // ---------- 参加 ----------
  if (urlRoom) { $('#roomField').hidden = true; $('#roomShow').hidden = false; $('#roomShowCode').textContent = urlRoom; }
  $('#nameInput').value = J.store.get('jg_name') || '';
  function showError(msg) { var e = $('#joinError'); e.textContent = msg || ''; e.hidden = !msg; }
  function showScreen(name) {
    $('#join').hidden = name !== 'join';
    $('#game').hidden = name !== 'game';
    if (name !== 'game') { $('#result').hidden = true; hideSheet(); closeView(); }
  }
  function askRoom() { $('#roomField').hidden = false; $('#roomShow').hidden = true; if (!$('#roomInput').value) $('#roomInput').value = urlRoom; }
  function join(roomCode, name, auto, onReply) {
    $('#joinBtn').disabled = true;
    socket.timeout(8000).emit('player:join', { code: roomCode, pid: pid, name: name }, function (err, res) {
      $('#joinBtn').disabled = false;
      if (err) { // 返事がない＝実は切れている。自動の参加はつなぎ直したときにやり直される
        if (onReply) return; // 確認だけの送信は J.revive がつなぎ直す
        if (!auto) showError('電波が不安定なようです。もう一度押してね');
        J.relink(socket);
        return;
      }
      if (onReply) onReply();
      if (!res || !res.ok) {
        // サーバー再起動の直後は、大画面がルームを戻すまで少し待って入り直す（最大2分）
        if (auto && res && res.reason === 'no_room' && retryCount < 40) {
          retryCount++;
          if (!joined) { showError('ルーム ' + roomCode + ' の大画面を待っています…別のルームに入るときは、コードを入れ直してね'); askRoom(); }
          conn('wait', 'sync', '大画面を待っています');
          clearTimeout(retryTimer);
          retryTimer = setTimeout(function () { join(roomCode, name, true); }, 3000);
          return;
        }
        if (auto) { joined = null; J.store.del('jg_joined'); showScreen('join'); }
        if (res && res.reason === 'no_room') askRoom();
        showError(res ? res.error : '参加できませんでした');
        return;
      }
      if (res.boardId !== 'kamakura-72-v2') { J.store.set('jg_joined', res.code); location.replace('/play?room=' + res.code); return; }
      showError('');
      retryCount = 0;
      if (!joined && auto && res.rejoined) greet = true; // ページを開き直して戻ってきた
      joined = res.code; myId = res.playerId; linked = true;
      J.remember(res.code, res.name);
      keepSeatInUrl(res.code, res.name);
      $('#roomTag').textContent = res.code;
      showScreen('game');
      if (wasOff && !greet) toast('つながりました。続きから遊べます');
      wasOff = false;
      connView();
      requestWakeLock();
      if (state) render();
    });
  }
  var waiting = null, waitTimer = null;
  function stopWaiting() { var w = waiting; waiting = null; clearTimeout(waitTimer); $('#joinBtn').disabled = false; $('#joinBtn').textContent = '参加する！'; return w; }
  function keepSeatInUrl(room, name) {
    var q = new URLSearchParams(location.search);
    q.set('room', room);
    try { history.replaceState(null, '', location.pathname + '?' + q + '#' + new URLSearchParams({ me: pid, n: name })); } catch (e) { /* noop */ }
  }
  if (seat) {
    $('#joinForm').hidden = true; $('#joinSub').hidden = true; $('#seat').hidden = false;
    $('#seatName').textContent = (seat.name || '前の参加者') + 'さんの続きがあります';
    $('#seatBack').addEventListener('click', function () {
      J.Sfx.unlock();
      var name = seat.name;
      pid = seat.pid; J.store.set('jg_pid', pid); J.store.set('jg_name', name); J.store.set('jg_joined', urlRoom);
      seatDone();
      if (socket.connected) join(urlRoom, name, true); // 未接続なら、つながったときに自動で参加する
    });
    $('#seatNew').addEventListener('click', seatDone);
  }
  function seatDone() {
    seat = null; $('#seat').hidden = true; $('#joinSub').hidden = false; $('#joinForm').hidden = false;
    $('#nameInput').value = J.store.get('jg_name') || '';
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* noop */ }
  }
  $('#joinForm').addEventListener('submit', function (e) {
    e.preventDefault();
    J.Sfx.unlock();
    clearTimeout(retryTimer);
    var roomCode = ($('#roomField').hidden ? urlRoom : $('#roomInput').value.trim().toUpperCase()), name = $('#nameInput').value.trim();
    if (!/^[A-Z]{4}$/.test(roomCode)) return showError('ルームコード（英字4文字）を入れてね');
    if (!name) return showError('ニックネームを入れてね');
    if (!socket.connected) { // 開いてすぐ押されたら、つながりしだい参加する
      if (navigator.onLine === false) return showError('今つながっていません。電波を確認して、もう一度押してね');
      waiting = { room: roomCode, name: name };
      $('#joinBtn').disabled = true; $('#joinBtn').textContent = 'つないでいます…';
      clearTimeout(waitTimer);
      waitTimer = setTimeout(function () { stopWaiting(); showError('つながりませんでした。電波を確認して、もう一度押してね'); }, 20000);
      return;
    }
    join(roomCode, name, false);
  });

  // ---------- 接続の状態 ----------
  function conn(cls, icon, text) {
    var c = $('#conn');
    c.className = 'conn2' + (cls ? ' ' + cls : '');
    J.clear(c).appendChild(I.svg(icon));
    c.appendChild(document.createTextNode(text));
    var off = !!cls;
    document.body.classList.toggle('nolink', off);
    each(document.querySelectorAll('.op'), function (b) { if (off) b.disabled = true; });
    if (!off) sheetKey = null; // 押せる状態を作り直す
  }
  function connView() {
    if (linked && socket.connected) conn('', 'online', '接続中');
    else if (navigator.onLine === false) conn('off', 'offline', 'オフライン');
    else conn('wait', 'sync', '再接続中…');
  }
  socket.on('connect', function () {
    clearTimeout(retryTimer);
    if (waiting) { var w = stopWaiting(); return join(w.room, w.name, false); }
    var saved = J.store.get('jg_joined');
    var room = joined || (saved && (!urlRoom || saved === urlRoom) ? saved : null);
    if (room) join(room, J.store.get('jg_name') || '', true); else connView();
  });
  socket.on('disconnect', function () { linked = false; if (joined) wasOff = true; connView(); if (state && joined) render(); });
  window.addEventListener('offline', function () { linked = false; wasOff = !!joined; connView(); socket.disconnect(); if (state) render(); });
  window.addEventListener('online', function () { connView(); socket.connect(); });
  socket.on('kicked', function () {
    joined = null; linked = false; state = null; me = null;
    J.store.del('jg_joined');
    showScreen('join');
    showError('ホストに外されました。もう一度参加できます。');
  });
  socket.on('state', function (st) {
    if (!joined) return;
    state = st;
    if (savedUi) restoreUi();
    try { render(); } finally { first = false; }
    sayHello();
  });
  socket.on('me', function (m) { me = m; if (state && joined) { renderHandCount(); renderSheet(); renderView(true); renderSpin(); } });
  // 画面に戻ったら、つながっているかを確かめて今の状態を取り直す
  J.onReturn(function (away) {
    if (!joined) { if (away > 5000 && !seat) J.revive(socket); return; }
    if (away >= 4000) greet = true;
    J.revive(socket, function (alive) { join(joined, J.store.get('jg_name') || '', true, alive); });
    requestWakeLock();
  });
  function sayHello() {
    var p = mine();
    if (!greet || !linked || !p) return;
    greet = false;
    var n = p.turnsUntil, my = state.phase === 'playing' && ((state.currentId === myId && state.stage !== 'moving' && state.stage !== 'spinning') || (state.event && state.event.actorId === myId && state.stage === 'choice'));
    toast('おかえりなさい。' + (state.phase === 'over' ? '結果が出ています' : state.phase === 'lobby' ? 'もうすぐ始まります' : my ? 'あなたの番です' : p.goaled ? 'ゴール済みです' : n === 1 ? '次はあなたの番です' : n > 1 ? 'あと' + n + '人であなたの番です' : '続きから遊べます'));
  }
  // ページが閉じられても戻せるように、開いている画面と選びかけの内容を覚えておく
  function saveUi() { J.store.set('jg_ui', JSON.stringify({ room: joined, me: myId, at: Date.now(), view: view, id: sel.id, key: sel.key })); }
  function restoreUi() {
    var u = savedUi; savedUi = null;
    if (!u || u.room !== joined || u.me !== myId || Date.now() - u.at > 30 * 60 * 1000) return;
    if (state.event && u.id === state.event.id && typeof u.key === 'string') sel = { id: u.id, key: u.key };
    if (['status', 'hand', 'log'].indexOf(u.view) >= 0 && state.phase === 'playing') openView(u.view);
  }
  function requestWakeLock() {
    if (!('wakeLock' in navigator) || (wakeLock && !wakeLock.released)) return;
    navigator.wakeLock.request('screen').then(function (l) { wakeLock = l; }).catch(function () {});
  }

  // ---------- 操作（つながっているときだけ送る。切断中の操作をためて後から送らない） ----------
  function send(ev, d) {
    if (!linked || !socket.connected) { toast('今つながっていません。つながると押せます', true); return false; }
    socket.emit(ev, d);
    return true;
  }
  function mine() { return state && J.findPlayer(state, myId); }
  function canSpin() { return !!state && linked && state.phase === 'playing' && state.currentId === myId && state.stage === 'await_spin'; }
  function spin() {
    if (!canSpin()) return;
    J.Sfx.unlock();
    if (send('player:spin', { askId: state.askId })) each(document.querySelectorAll('.spin-op'), function (b) { b.disabled = true; });
  }
  $('#spinBtn').classList.add('op', 'spin-op');
  $('#spinBtn').addEventListener('click', spin);
  (function () { // ホイールを指ではじいて回す
    var area = $('.wheel-area'), st = null;
    area.addEventListener('pointerdown', function (e) { st = { x: e.clientX, y: e.clientY, t: Date.now() }; });
    area.addEventListener('pointerup', function (e) { if (!st) return; var d = Math.hypot(e.clientX - st.x, e.clientY - st.y), dt = Date.now() - st.t; st = null; if (d > 40 && dt < 800) spin(); });
    area.addEventListener('pointercancel', function () { st = null; });
  })();
  function choose(key, ev) { return send('player:choose', { key: key, eventId: ev.id }); }

  // ---------- 設定 ----------
  var canVib = typeof navigator.vibrate === 'function', vibOn = J.store.get('jg_vib') !== 'off';
  function settings() {
    var b = J.clear($('#btnSound')), v = J.clear($('#btnVib'));
    b.appendChild(I.svg(J.Sfx.enabled ? 'sound' : 'mute')); b.setAttribute('aria-label', '効果音：' + (J.Sfx.enabled ? 'オン' : 'オフ')); b.setAttribute('aria-pressed', String(J.Sfx.enabled));
    v.hidden = !canVib; // iPhone のブラウザは振動に対応していない
    v.appendChild(I.svg(canVib && vibOn ? 'vibrate' : 'vibrateOff')); v.setAttribute('aria-label', canVib ? '番が来たときの振動：' + (vibOn ? 'オン' : 'オフ') : 'この端末は振動に対応していません'); v.setAttribute('aria-pressed', String(canVib && vibOn));
  }
  settings();
  $('#btnSound').addEventListener('click', function () { J.Sfx.setEnabled(!J.Sfx.enabled); settings(); toast('効果音を' + (J.Sfx.enabled ? 'オン' : 'オフ') + 'にしました'); });
  $('#btnVib').addEventListener('click', function () {
    if (!canVib) return toast('この端末のブラウザは振動に対応していません', true);
    vibOn = !vibOn; J.store.set('jg_vib', vibOn ? 'on' : 'off'); settings(); toast('番が来たときの振動を' + (vibOn ? 'オン' : 'オフ') + 'にしました');
  });
  // 自分の新しい番につき1回だけ知らせる（読み直し・再接続・同じ番の再送では繰り返さない）
  function notifyTurn() {
    if (state.phase !== 'playing' || state.currentId !== myId) return;
    var key = joined + ':' + state.turnId;
    if (J.store.get('jg_turn') === key) return;
    J.store.set('jg_turn', key);
    J.Sfx.turn();
    if (canVib && vibOn) { try { navigator.vibrate([200, 100, 200]); } catch (e) { /* 使えない端末では何もしない */ } }
  }

  function toast(text, warn) {
    var t = $('#ptoast');
    t.textContent = text; t.className = 'ptoast' + (warn ? ' warn' : ''); t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2800);
  }

  // ---------- 描画 ----------
  each(document.querySelectorAll('[data-icon]'), function (e) { e.appendChild(I.svg(e.dataset.icon)); });
  $('#vwClose').appendChild(I.svg('close'));

  function render() {
    var p = mine();
    if (!p) return;
    var total = state.totalSteps, myTurn = state.phase === 'playing' && state.currentId === myId;
    $('#me').classList.toggle('turn', myTurn);
    var mc = $('#meCar'), key = J.carKey(p, false);
    if (mc.dataset.key !== key) { mc.dataset.key = key; J.clear(mc).appendChild(J.car(p)); }
    $('#meName').textContent = p.name;
    $('#meJob').textContent = p.job ? p.job.name + '・' + p.career.stageName + '・' + U.payType(p.job.salary) + U.salary(p.job.salary).replace('万円', '万') : '仕事はこれから';
    var mm = $('#meMoney'); mm.textContent = J.money(p.money); mm.className = 'me-money' + (p.money < 0 ? ' minus' : '');
    $('#progBar').style.width = (100 * p.progress / total) + '%';
    $('#progText').textContent = p.goaled ? p.finishOrder + '着でゴール済み' : p.progress + '/' + total + 'マス・あと' + p.left;

    var tb = $('#turnbox'), cur = J.findPlayer(state, state.currentId), n = p.turnsUntil, title = '';
    if (state.phase === 'lobby') title = 'スタートを待っています';
    else if (state.phase === 'over') title = 'ゲーム終了';
    else if (myTurn) title = 'あなたの番！';
    else if (p.goaled) title = 'ゴール済み。みんなを応援しよう';
    else if (n === 1) title = '次はあなた';
    else if (n > 1) title = 'あと' + n + '人であなたの番';
    tb.className = 'turnbox' + (myTurn ? ' now' : n === 1 ? ' next' : '');
    setText($('#turnText'), title);
    setText($('#status'), myTurn && state.stage === 'await_spin' && state.pending.purpose === 'move' ? 'ルーレットを回してね' : state.phase === 'lobby' ? '大画面の「ゲームスタート」で始まります' : J.statusText(state, myId) + (cur && !cur.connected && !myTurn ? '（オフライン。大画面から代わりに進められます）' : ''));

    renderSpin();
    notifyTurn();
    renderLive();
    renderOthers();
    renderHandCount();
    renderSheet();
    renderView(true);
    renderResult(p);
    if (state.toast && state.toast.id !== lastToast) { if (!first && lastToast !== null) toast(state.toast.text); lastToast = state.toast.id; }
    if (lastToast === null) lastToast = 0;
  }
  function setText(el, t) { if (el.textContent !== t) el.textContent = t; }

  function usableCards() { return me && linked ? me.hand.filter(function (c) { return c.usable; }) : []; }
  function renderSpin() {
    var can = canSpin(), gamble = can && state.pending.purpose === 'gamble', add = state.mods && state.mods.moveAdd;
    $('#spinBtn').disabled = !can;
    $('#spinBtn').textContent = gamble ? 'チャンスのルーレットを回す！' : 'ルーレットを回す！';
    setText($('#hint'), can ? (add ? 'カードの効果：出目に +' + add + '。' : '') + 'ホイールを指ではじいてもOK' : '自分の番になったら回せます');
    var uc = usableCards(), b = $('#useCardBtn');
    b.hidden = !(can && uc.length);
    if (!b.hidden) setText(b, '回す前に使えるカードがあります（' + uc.length + '枚）');
    var sp = state.spin;
    if (sp && sp.id !== wheel.lastSpinId) {
      $('#wheelResult').hidden = true;
      var animate = !first && state.stage === 'spinning';
      wheel.onTick = sp.playerId === myId ? function () { J.Sfx.tick(); } : null;
      wheel.show(sp, animate, state.timing.spinMs, function (v) {
        if (!animate) return;
        var r = $('#wheelResult'); r.textContent = String(v); r.hidden = false;
        if (sp.playerId === myId) J.Sfx.pop();
      });
    }
    if (state.stage !== 'spinning' && state.stage !== 'moving' && !wheel.spinning) $('#wheelResult').hidden = true;
  }
  $('#useCardBtn').addEventListener('click', function () { openView('hand'); });

  // ほかの人の出来事は、画面を覆わずに1行で見せる
  function renderLive() {
    var ev = state.event, box = $('#live');
    var show = state.phase === 'playing' && ev && ev.actorId !== myId && ['event', 'choice', 'await_spin'].indexOf(state.stage) >= 0;
    box.hidden = !show;
    if (!show || box.dataset.key === ev.id + state.stage) return;
    box.dataset.key = ev.id + state.stage;
    var p = J.findPlayer(state, ev.playerId);
    box.className = 'live ' + ev.tone;
    J.clear(box);
    box.appendChild(h('span', { class: 'li' }, I.svg(ev.icon)));
    box.appendChild(h('div', null, h('b', null, (p ? p.name + 'さん：' : '') + ev.title), ev.text || ''));
    if (ev.delta) box.appendChild(h('span', { class: 'ld ' + (ev.delta > 0 ? 'plus' : 'minus') }, U.signed(ev.delta)));
  }

  function renderOthers() {
    var box = J.clear($('#others'));
    state.players.forEach(function (p) {
      if (p.id === myId) return;
      box.appendChild(h('div', { class: 'orow' + (p.id === state.currentId ? ' turn' : '') + (p.connected ? '' : ' offline') },
        h('span', { class: 'pcar' }, J.car(p)),
        h('div', { class: 'oi' }, h('div', { class: 'on' }, p.name, p.goaled ? h('span', { class: 'tag goal' }, p.finishOrder + '着') : null, p.connected ? null : h('span', { class: 'tag' }, 'オフライン')),
          h('div', { class: 'oj' }, (p.job ? p.job.name : '就職前') + '・あと' + p.left + 'マス・手札' + p.handCount + '枚' + (p.house ? '・家' + (p.house.sold ? '（売却済）' : 'あり') : ''))),
        h('div', { class: 'om' + (p.money < 0 ? ' minus' : '') }, J.money(p.money))));
    });
    if (!box.childNodes.length) box.appendChild(h('div', { class: 'hint' }, 'ほかの参加者はまだいません'));
  }
  function renderHandCount() { setText($('#handCount'), (me ? me.hand.length : 0) + '/3'); }

  // ---------- 選択シート ----------
  var preview = null;
  function dropPreview() { if (preview) { try { preview.dispose(); } catch (e) { /* noop */ } preview = null; } }
  function hideSheet() { $('#sheet').hidden = true; $('#sheetBack').hidden = true; sheetKey = null; dropPreview(); }

  function renderSheet() {
    var ev = state && state.event;
    var show = state && state.phase === 'playing' && ev && ev.actorId === myId && (state.stage === 'event' || state.stage === 'choice' || (state.stage === 'await_spin' && state.pending.purpose === 'gamble'));
    if (!show) { hideSheet(); return; }
    var priv = me && me.eventId === ev.id && state.stage === 'choice' ? me.options : [];
    var gc = state.stage === 'await_spin' ? usableCards().length : 0;
    var key = [ev.id, state.stage, linked, priv.map(function (o) { return o.key; }).join(), gc, ev.detail && ev.detail.wall, ev.detail && ev.detail.roof, !!def, me && me.pendingCard && me.pendingCard.iid].join('|');
    if (key === sheetKey) return;
    var keepScroll = sheetKey && sheetKey.split('|')[0] === String(ev.id) ? ($('#sheet .sh-scroll') || {}).scrollTop : 0;
    sheetKey = key;
    if (sel.id !== ev.id) sel = { id: ev.id, key: null };
    var sh = $('#sheet');
    if (ev.kind !== 'house' || !ev.detail || ev.detail.step !== 'design') dropPreview();
    var keepView = preview && preview.el;
    J.clear(sh);
    sh.className = 'sheet ' + ev.tone;
    var body = h('div', { class: 'sh-scroll' }), foot = h('div', { class: 'sh-btns' });
    var rich = state.stage === 'choice' && ev.detail && ['jobPick', 'career', 'house'].indexOf(ev.kind) >= 0;
    if (!rich) {
      if (ev.kind === 'jobDone' && ev.detail) body.appendChild(U.jobCard(ev.detail.job));
      else body.appendChild(h('div', { class: 'sh-icon' }, I.svg(ev.icon)));
    }
    body.appendChild(h('div', { class: 'sh-title' }, ev.title));
    if (ev.text) body.appendChild(h('div', { class: 'sh-text' }, ev.text));
    if (ev.delta) body.appendChild(h('div', { class: 'sh-delta ' + (ev.delta > 0 ? 'plus' : 'minus') }, U.signed(ev.delta)));
    if (ev.note && !(rich && ev.kind === 'house')) body.appendChild(h('div', { class: 'sh-note' }, ev.note));
    if (ev.timeoutMs) body.appendChild(h('div', { class: 'sh-time', style: { '--t': ev.timeoutMs + 'ms' }, 'aria-label': '選ばないと自動で進みます' }, h('i', { style: { animationDuration: ev.timeoutMs + 'ms' } })));

    // 就職・新築・ゴールは大画面の演出が終わると自動で進む
    if (state.stage === 'event' && ev.autoMs && ['jobDone', 'houseDone', 'goal'].indexOf(ev.kind) >= 0) foot.appendChild(h('div', { class: 'sh-look' }, '大画面を見てね。自動で進みます'));
    else if (state.stage === 'event') foot.appendChild(op('OK（次へ）', 'pink', function () { return send('player:ack', { eventId: ev.id }); }, 'okBtn'));
    else if (state.stage === 'await_spin') {
      foot.appendChild(op('ルーレットを回す！', 'pink spin-op', function () { spin(); return true; }));
      if (gc) foot.appendChild(op('先にカードを使う（' + gc + '枚）', 'cardopt', function () { openView('hand'); return false; }));
    } else if (rich && ev.kind === 'jobPick') jobSheet(body, foot, ev);
    else if (rich && ev.kind === 'career') careerSheet(body, foot, ev, priv);
    else if (rich && ev.kind === 'house') houseSheet(body, foot, ev, priv, keepView);
    else {
      if (me && me.pendingCard) body.appendChild(h('div', { class: 'picks' }, U.handCard(me.pendingCard)));
      priv.forEach(function (o) { foot.appendChild(op(o.label, 'cardopt', function () { return choose(o.key, ev); })); });
      (ev.options || []).forEach(function (o, i) { foot.appendChild(op(o.label, i || priv.length ? 'alt' : 'pink', function () { return choose(o.key, ev); }, null, o.disabled)); });
    }
    sh.appendChild(body); sh.appendChild(foot);
    if (state.stage !== 'event') sh.appendChild(h('div', { class: 'sh-peek' }, h('button', { onclick: function () { openView('status'); } }, 'ステータスを見る'), h('button', { onclick: function () { openView('hand'); } }, '手札を見る')));
    sh.hidden = false; $('#sheetBack').hidden = false;
    if (keepScroll) body.scrollTop = keepScroll;
    if (lastSound !== ev.id) { if (!first) J.Sfx.forTone(ev.tone); lastSound = ev.id; }
  }
  // 操作ボタン：押したら二度押しを防ぐ。送れなかったら元に戻す
  function op(label, cls, fn, id, disabled) {
    return h('button', { class: 'op ' + (cls || ''), id: id, disabled: disabled || !linked, onclick: function (e) {
      var bs = e.currentTarget.parentNode.querySelectorAll('button'), was = Array.prototype.map.call(bs, function (b) { return b.disabled; });
      each(bs, function (b) { b.disabled = true; });
      if (fn() === false) each(bs, function (b, i) { b.disabled = was[i]; });
    } }, label);
  }
  function redraw() { sheetKey = null; renderSheet(); saveUi(); }
  function pickRow(o) {
    return h('button', { class: 'pick' + (o.card ? ' card' : ''), 'aria-pressed': String(!!o.on), disabled: !!o.disabled, dataset: { key: o.key }, onclick: o.fn },
      o.icon ? h('span', { class: 'pi' }, I.svg(o.icon)) : null,
      h('span', { class: 'pt' }, h('b', null, o.title), o.text ? h('span', null, o.text) : null, o.why ? h('span', { class: 'why' }, o.why) : null),
      o.right ? h('span', { class: 'pr' }, o.right) : null,
      o.disabled ? null : h('span', { class: 'mark' }, I.svg('check')));
  }

  // 就職・転職：候補の一覧＋選んだカードの詳細
  function jobSheet(body, foot, ev) {
    var d = ev.detail, jobs = d.jobs;
    if (!jobs.some(function (x) { return 'j:' + x.id === sel.key; })) sel.key = 'j:' + jobs[0].id;
    var list = h('div', { class: 'picks', role: 'group', 'aria-label': '候補' });
    jobs.forEach(function (j) {
      var v = j.after || (j.payType === 'fixed' ? { type: 'fixed', amount: j.fixedSalary } : { type: 'variable', bands: j.payBands });
      list.appendChild(pickRow({ key: 'j:' + j.id, on: sel.key === 'j:' + j.id, icon: j.iconKey, title: j.name, text: U.payType(v) + ' ' + U.salary(v), fn: function () { sel.key = 'j:' + j.id; redraw(); } }));
    });
    body.appendChild(list);
    var j = jobs.filter(function (x) { return 'j:' + x.id === sel.key; })[0];
    body.appendChild(U.jobCard(j, { after: j.after, used: j.abilityUsed }));
    if (d.current) {
      body.appendChild(h('div', { class: 'cmp' }, U.facts([['今の仕事', d.current.name + '・' + U.salary(d.current.after)], ['転職すると', j.name + '・' + U.salary(j.after), 'strong'], ['費用', d.cost ? d.cost + '万円' : 'なし']])));
      body.appendChild(h('div', { class: 'keepnote' }, '残るもの：' + d.keeps.join('、') + (d.loses.length ? '。なくなるもの：' + d.loses.join('、') : '')));
    }
    foot.appendChild(op((d.current ? j.name + 'に転職する' : 'この仕事に決める'), 'pink', function () { return choose(sel.key, ev); }, 'confirmBtn'));
    var back = ev.options.filter(function (o) { return o.key === 'back'; })[0];
    if (back) foot.appendChild(op(back.label, 'alt', function () { return choose('back', ev); }));
  }

  var CAREER_ICON = { keep: 'flag', promotion: 'career', license: 'card-c07', training: 'card-c06', change: 'job', startup: 'rocket', sideJob: 'laptop', independent: 'user' };
  function careerSheet(body, foot, ev, priv) {
    var d = ev.detail, list = h('div', { class: 'picks', role: 'group', 'aria-label': '働き方' }), all = [];
    ev.options.forEach(function (o) { all.push(o); priv.forEach(function (q) { if (q.base === o.key) all.push(q); }); });
    if (!all.some(function (o) { return o.key === sel.key; })) sel.key = 'keep';
    body.appendChild(h('div', { class: 'cmp' }, U.facts([['今の給料', U.salary(d.now)], ['残りの給料日', d.paysLeft + '回'], ['所持金', U.yen(d.money)]])));
    all.forEach(function (o) {
      list.appendChild(pickRow({ key: o.key, on: sel.key === o.key, card: !!o.cardIid, icon: CAREER_ICON[o.base || o.key], title: o.label, text: o.text, why: o.disabled ? o.reason : '', right: o.key === 'keep' ? '' : o.cost ? o.cost + '万円' : '無料', disabled: o.disabled, fn: function () { sel.key = o.key; redraw(); } }));
    });
    body.appendChild(list);
    var o = all.filter(function (x) { return x.key === sel.key; })[0];
    if (o.key !== 'keep' && o.key !== 'change') {
      var same = U.salary(o.after) === U.salary(d.now);
      $('#sheet').classList.add('picked');
      foot.appendChild(h('div', { class: 'cmp' }, U.facts([['選んだあとの給料', same ? U.salary(d.now) + '（別に上乗せ）' : U.salary(d.now) + ' → ' + U.salary(o.after), 'strong'], ['費用と残り', (o.cost || 0) + '万円 → 残り ' + U.yen(o.balance)], ['最後までの見込み', (o.net >= 0 ? 'およそ +' : 'およそ −') + Math.abs(o.net) + '万円', o.net >= 0 ? 'up' : 'down']])));
    }
    foot.appendChild(op(o.key === 'keep' ? '今のまま続ける' : o.key === 'change' ? '転職の候補を見る' : (o.base ? all.filter(function (x) { return x.key === o.base; })[0].label : o.label) + 'に決める', 'pink', function () { return choose(sel.key, ev); }, 'confirmBtn'));
  }

  // 住宅：地域 → 等級 → 色と確認
  function houseSheet(body, foot, ev, priv, keepView) {
    var d = ev.detail, list = h('div', { class: 'picks' });
    if (d.step !== 'design') {
      body.appendChild(h('div', { class: 'sh-note' }, '所持金 ' + U.yen(d.money)));
      ev.options.forEach(function (o) {
        if (o.key === 'skip' || o.key === 'back') { foot.appendChild(op(o.label, 'alt', function () { return choose(o.key, ev); })); return; }
        var p = priv.filter(function (x) { return x.key === o.key; })[0], q = (p || o).quote, use = p || o;
        var right = q ? h('span', { class: 'pr2' }, h('small', null, '差引'), U.signed(q.profit)) : '';
        list.appendChild(pickRow({ key: use.key, card: !!p, icon: 'house', title: use.label, text: q ? '点検 ' + q.maintenance + '万×2・売却 ' + q.resale + '万・残り ' + U.yen(q.balance) : use.text, why: use.disabled ? use.reason : '', right: right, disabled: use.disabled || !linked, fn: function () { choose(use.key, ev); } }));
      });
      body.appendChild(list);
      return;
    }
    var q = d.quote, wall = def && U.colorOf(def, 'wallColors', d.wall), roof = def && U.colorOf(def, 'roofColors', d.roof);
    var box = keepView || h('div', { class: 'house-view' });
    body.appendChild(box);
    if (def) {
      if (preview) preview.set({ wall: wall.hex, roof: roof.hex, gradeId: d.gradeId, regionId: d.regionId });
      else startPreview(box, { gradeId: d.gradeId, regionId: d.regionId, wall: wall.hex, roof: roof.hex, color: mine().color, name: mine().name });
      [['外壁の色', 'wallColors', 'wall'], ['屋根の色', 'roofColors', 'roof']].forEach(function (g) {
        body.appendChild(h('div', { class: 'sw-title' }, g[0]));
        body.appendChild(h('div', { class: 'sws', role: 'group', 'aria-label': g[0] }, def.housing[g[1]].map(function (c) {
          return h('button', { class: 'sw op', 'aria-pressed': String(c.id === d[g[2]]), disabled: !linked, dataset: { color: c.id }, onclick: function () { choose('c:' + (g[2] === 'wall' ? c.id : d.wall) + ':' + (g[2] === 'roof' ? c.id : d.roof), ev); } }, h('i', { style: { background: c.hex } }), c.name);
        })));
      });
    }
    body.appendChild(h('div', { class: 'cmp' }, U.facts([['購入額', q.price + '万円', 'strong'], ['点検（2回分）', q.maintenance * 2 + '万円'], ['ゴールで売却', q.resale + '万円'], ['差引の損益', U.signed(q.profit), q.profit >= 0 ? 'up' : 'down'], ['買ったあとの所持金', U.yen(q.balance)]])));
    priv.forEach(function (o) { foot.appendChild(op(o.label + '（残り ' + U.yen(o.balance) + '）', 'cardopt', function () { return choose(o.key, ev); })); });
    ev.options.forEach(function (o) { foot.appendChild(op(o.key === 'buy' ? 'この家を ' + o.label : o.label, o.key === 'buy' ? 'pink' : 'alt', function () { return choose(o.key, ev); }, o.key === 'buy' ? 'confirmBtn' : null, o.disabled)); });
  }
  // 3Dの部品は、家を選ぶ画面で初めて読み込む。使えない端末では簡易図にする
  var libP = null;
  function startPreview(box, o) {
    var alive = true, inner = null;
    preview = { el: box, set: function (x) { Object.assign(o, x); if (inner) inner.set(o); else flat(); }, dispose: function () { alive = false; if (inner) inner.dispose(); } };
    function flat() { J.clear(box); box.appendChild(U.houseSvg(o.gradeId, o.wall, o.roof)); }
    flat();
    if (/[?&]flat=1/.test(location.search)) return;
    libP = libP || new Promise(function (ok, ng) { var s = document.createElement('script'); s.src = '/dist/house3d.js'; s.onload = ok; s.onerror = function () { libP = null; ng(); }; document.head.appendChild(s); });
    libP.then(function () {
      if (!alive) return;
      var v = window.JGHouse3D.create(o);
      if (!v) return;
      inner = v; J.clear(box); box.appendChild(v.canvas); box.appendChild(h('span', { class: 'hv-note' }, '指で回せます')); v.start();
    }).catch(function () { /* 簡易図のまま */ });
  }

  // ---------- 閲覧（いつでも開ける） ----------
  each(document.querySelectorAll('[data-view]'), function (b) { b.addEventListener('click', function () { openView(b.dataset.view); }); });
  $('#me').addEventListener('click', function () { openView('status'); });
  $('#vwClose').addEventListener('click', closeView);
  $('#vwTurn').addEventListener('click', closeView);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeView(); });
  function openView(v) { if (!state) return; view = v; armedCard = null; $('#viewer').hidden = false; renderView(false); $('#vwBody').scrollTop = 0; saveUi(); }
  function closeView() { view = null; armedCard = null; $('#viewer').hidden = true; if (joined) saveUi(); }
  var viewKey = null;
  function renderView(keep) {
    if (!view || !state) return;
    each(document.querySelectorAll('.vw-tabs button'), function (b) { b.setAttribute('aria-selected', String(b.dataset.view === view)); });
    // 自分の番になっても閉じない。戻るボタンだけを出す
    var turn = state.phase === 'playing' && ((state.event && state.event.actorId === myId && state.stage === 'choice') || (state.currentId === myId && state.stage !== 'moving' && state.stage !== 'spinning'));
    var t = $('#vwTurn'); t.hidden = !turn; setText(t, state.stage === 'choice' ? '選択を待っています。ゲームに戻る' : 'あなたの番です。ゲームに戻る');
    var p = mine(); if (!p) return;
    var key = JSON.stringify([view, p, view === 'hand' && me, armedCard, linked, view === 'log' && state.log, !!def, state.players.map(function (x) { return x.connected + x.name + x.goaled; })]);
    if (keep && key === viewKey) return;
    viewKey = key;
    var b = $('#vwBody'), top = b.scrollTop;
    J.clear(b);
    ({ status: statusView, hand: handView, log: logView })[view](b, p);
    b.scrollTop = keep ? top : 0;
  }
  function statusView(b, p) {
    var c = p.career, a = p.assets;
    b.appendChild(h('div', { class: 'box' }, h('h3', null, 'お金'), U.facts([
      ['今の現金', U.yen(a.cash), 'strong'], p.house ? ['家の売却額（ゴールで受け取り）', p.house.sold ? '受け取り済み' : '+' + a.house + '万円'] : null, a.due ? ['これからの点検費', '−' + a.due + '万円'] : null, ['最終精算の見込み', U.yen(a.estimate), 'strong']]),
      h('p', { class: 'note' }, '見込みは、現金に家の売却額を足し、残りの点検費を引いた額です。これからの給料・イベント・着順ボーナスは含みません。')));
    if (p.job) {
      b.appendChild(U.jobCard(p.job, { after: p.job.salary, used: p.job.used }));
      if (p.job.ready) b.appendChild(h('div', { class: 'box' }, h('h3', null, 'ボーナス待ち'), h('p', { class: 'note' }, '次の給料が2倍になります。')));
      b.appendChild(h('div', { class: 'box' }, h('h3', null, 'キャリア'),
        h('div', { class: 'steps', role: 'img', 'aria-label': '今の段階は' + c.stageName }, ['新卒', '若手', '中堅', 'ベテラン'].map(function (n, i) { return h('span', { class: i < c.stage ? 'done' : i === c.stage ? 'now' : '' }, n); })),
        U.facts([['段階の加算', '+' + c.stageAdd + '万円'], ['昇給', '+' + c.raise + '万円（上限 +' + c.raiseCap + '）'], ['資格', c.license ? '取得済み' : 'なし'], ['起業・副業・独立', c.track ? c.track.name + (c.track.ended || c.track.left === 0 ? '（終了）' : c.track.left ? '（あと' + c.track.left + '回）' : '') : 'なし'], ['残りの給料日', c.paysLeft + '回'], p.lastPay ? ['直近の給料', U.signed(p.lastPay.total) + (p.lastPay.roll ? '（給与ルーレット ' + p.lastPay.roll + '）' : '')] : null])));
    } else b.appendChild(h('div', { class: 'box' }, h('h3', null, '仕事'), h('p', { class: 'note' }, '8マス目で、3つの候補から仕事を選びます。')));
    if (p.house && def) {
      var hs = p.house, r = def.housing.regions.filter(function (x) { return x.id === hs.regionId; })[0], g = def.housing.grades.filter(function (x) { return x.id === hs.gradeId; })[0];
      b.appendChild(h('div', { class: 'box' }, h('h3', null, r.name + 'の家' + (hs.sold ? '（売却済み）' : '')), h('div', { style: { height: '120px' } }, U.houseSvg(hs.gradeId, U.colorOf(def, 'wallColors', hs.wall).hex, U.colorOf(def, 'roofColors', hs.roof).hex)),
        U.facts([['大きさ', g.name], ['購入額', hs.pricePaid + '万円'], ['点検費', hs.maintenance + '万円×2回'], ['ゴールで売却', hs.resale + '万円']])));
    } else b.appendChild(h('div', { class: 'box' }, h('h3', null, '家'), h('p', { class: 'note' }, 'まだ買っていません。鎌倉山を抜けた47マス目で、買うかどうかを選べます。')));
    b.appendChild(h('div', { class: 'box' }, h('h3', null, '進みぐあい'), U.facts([['今いるマス', p.tileId.slice(1) + '・' + p.tileTitle], ['進んだマス', p.progress + '/' + state.totalSteps], ['ゴールまで', 'あと' + p.left + 'マス']])));
  }
  function handView(b) {
    if (!me) return;
    if (!me.hand.length) b.appendChild(h('div', { class: 'empty2' }, '手札はありません。カードのマスなどでもらえます（最大3枚）'));
    me.hand.forEach(function (c) {
      var extra = [h('div', { class: 'hstate' }, linked ? c.reason : '切断中は使えません')];
      if (c.inPrompt) extra.push(h('div', { class: 'hbtns' }, h('button', { class: 'pink', onclick: closeView }, '選択に戻って使う')));
      else if (c.usable && linked) {
        if (armedCard !== c.iid) extra.push(h('div', { class: 'hbtns' }, h('button', { class: 'pink', onclick: function () { armedCard = c.iid; renderView(true); } }, 'このカードを使う')));
        else if (c.needsTarget) {
          extra.push(h('div', { class: 'hstate' }, 'だれをさそう？'));
          extra.push(h('div', { class: 'hbtns' }, state.players.filter(function (q) { return q.id !== myId && !q.goaled && q.connected; }).map(function (q) { return op(q.name + 'さん', 'pink', function () { return use(c, q.id); }); }), h('button', { class: 'alt', onclick: cancel }, 'やめる')));
        } else extra.push(h('div', { class: 'hbtns' }, op('使う（取り消せません）', 'pink', function () { return use(c); }), h('button', { class: 'alt', onclick: cancel }, 'やめる')));
      }
      b.appendChild(U.handCard(c, extra));
    });
    b.appendChild(h('p', { class: 'note', style: { fontSize: '13px', fontWeight: 700, margin: 0 } }, 'カードは1回の番に1枚まで。ほかの人には枚数だけが見えます。'));
  }
  function cancel() { armedCard = null; renderView(true); }
  function use(c, target) { var ok = send('player:card', { iid: c.iid, target: target }); if (ok) { armedCard = null; closeView(); } return ok; }
  function logView(b) {
    var l = state.log.slice().reverse();
    b.appendChild(h('div', { class: 'box' }, h('h3', null, '最近のできごと'), l.map(function (x) { return h('div', { class: 'lrow', 'data-raw': '' }, x.text); })));
  }

  // ---------- 結果 ----------
  function renderResult(p) {
    var box = $('#result');
    if (state.phase !== 'over' || !state.ranking) { box.hidden = true; resultKey = null; return; }
    var key = JSON.stringify(state.ranking);
    if (!box.hidden && resultKey === key) return;
    resultKey = key;
    J.clear(box); closeView();
    var m = state.ranking.filter(function (r) { return r.id === myId; })[0];
    if (m) {
      box.appendChild(h('div', { class: 'my-rank' }, 'あなたは', h('b', null, m.rank + '位'), m.rank === 1 ? '優勝おめでとう！' : 'おつかれさま！'));
      box.appendChild(h('div', { class: 'my-money' }, J.money(m.money)));
      if (m.result) box.appendChild(h('div', { class: 'sh-note', style: { color: '#e9e4fb', marginBottom: '16px' } }, 'ゴール時の現金 ' + U.yen(m.result.cash) + ' ／ 家の売却 ' + U.signed(m.result.sale) + ' ／ 着順ボーナス ' + U.signed(m.result.bonus)));
    } else box.appendChild(h('div', { class: 'my-rank' }, '結果発表'));
    var list = h('div', { class: 'rlist' });
    state.ranking.forEach(function (r) {
      list.appendChild(h('div', { class: 'rrow' + (r.id === myId ? ' me' : '') }, h('div', { class: 'rk' }, r.rank + '位'), h('span', { class: 'pcar' }, J.car(J.findPlayer(state, r.id) || r)), h('div', { class: 'rn' }, r.name, h('small', null, r.job + (r.finishOrder ? '・' + r.finishOrder + '着' : ''))), h('div', { class: 'rm' + (r.money < 0 ? ' minus' : '') }, J.money(r.money))));
    });
    box.appendChild(list);
    box.appendChild(h('div', { class: 'wait' }, '大画面の「もう一回あそぶ」で次のゲームが始まります'));
    box.hidden = false;
    if (!first) J.Sfx.fanfare();
  }
  connView();
})();
