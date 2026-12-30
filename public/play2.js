/* ルール第2版のスマホ画面 */
(function () {
  'use strict';
  var J = window.JG, U = window.LifeUI, P = window.PartyUI, I = window.JGIcons, h = J.h, $ = J.$;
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

  var socket = J.wire(io({ reconnectionDelayMax: 4000, auth: { delta: 1 } }));
  var joined = null, myId = null, linked = false; // linked … 再接続後、参加し直しまで終わっている
  var state = null, me = null, def = null, first = true;
  var wheel = new J.Wheel($('#wheelBox'));
  var retryTimer = null, retryCount = 0, wakeLock = null, wasOff = false;
  var VIEWS = ['status', 'hand', 'map'], view = null, lastNote = null, sheetKey = null, sel = { id: null }, armedCard = null, toastTimer = null, lastToast = null, resultKey = null, lastSound = null;
  var greet = false, savedUi = null; // 戻ってきたときの声かけと、離れる前に開いていた画面
  try { savedUi = JSON.parse(J.store.get('jg_ui') || 'null'); } catch (e) { savedUi = null; }

  window.__jg = { get state() { return state; }, get me() { return me; }, get myId() { return myId; }, wheel: wheel, get linked() { return linked; } };

  // 盤面の定義は、いまの部屋のものを読む（部屋が変わって盤面も変わったら読み直す）
  var LIFE_BOARDS = ['kamakura-110-party-v3', 'kamakura-110-party-v2', 'kamakura-110-party-v1', 'kamakura-86-v4', 'kamakura-82-v3', 'kamakura-72-v2'], defKey = null;
  function loadDef() {
    var key = state.boardId + '@' + state.boardVersion;
    if (defKey === key) return;
    defKey = key; def = null;
    fetch('/shared/boards/' + state.boardId + '.json?v=' + state.boardVersion, { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      if (defKey !== key || d.boardId !== state.boardId) return;
      def = d; sheetKey = null; viewKey = null; render();
    }).catch(function () { if (defKey === key) { defKey = null; setTimeout(function () { if (state && !def) loadDef(); }, 3000); } });
  }

  // ---------- 参加 ----------
  if (urlRoom) { $('#roomField').hidden = true; $('#roomShow').hidden = false; $('#roomShowCode').textContent = urlRoom; }
  if (!$('#nameInput').value) $('#nameInput').value = J.store.get('jg_name') || ''; // 読み込み中に書いた名前は消さない
  function showError(msg) { var e = $('#joinError'); e.textContent = msg || ''; e.hidden = !msg; }
  function showScreen(name) {
    if ($('#' + name).hidden) window.scrollTo(0, 0); // 前の画面でスクロールした位置を持ち越さない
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
        if (auto && res && (res.reason === 'no_room' || res.reason === 'wait') && retryCount < 40) {
          retryCount++;
          if (!joined) { showError('ルーム ' + roomCode + ' の大画面を待っています…別のルームに入るときは、コードを入れ直してね'); askRoom(); }
          conn('wait', 'sync', '大画面を待っています');
          clearTimeout(retryTimer);
          retryTimer = setTimeout(function () { join(roomCode, name, true); }, 3000);
          return;
        }
        if (res && res.reason === 'left') { seatOut(res.error); return; }
        if (auto) { joined = null; J.store.del('jg_joined'); showScreen('join'); }
        if (res && res.reason === 'no_room') askRoom();
        showError(res ? res.error : '参加できませんでした');
        return;
      }
      if (LIFE_BOARDS.indexOf(res.boardId) < 0) { J.store.set('jg_joined', res.code); location.replace('/play?room=' + res.code); return; }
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
    joined = null; linked = false; state = null; me = null; lastNote = null; dropMap();
    J.store.del('jg_joined');
    showScreen('join');
    showError('ホストに外されました。もう一度参加できます。');
  });
  socket.on('state', function (st) {
    heard++;
    if (!joined) return;
    if (state && state.code !== st.code) { me = null; lastNote = null; dropMap(); } // 別の部屋の内容は持ち越さない
    state = st;
    P.sync(st);
    J.setCurrency(st.currency);
    loadDef();
    if (savedUi) restoreUi();
    try { render(); } finally { first = false; }
    sayHello();
  });
  socket.on('me', function (m) { heard++; me = m; if (state && joined) { sayNotes(); renderHandCount(); renderSheet(); renderView(true); renderSpin(); } });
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
    var n = p.turnsUntil, my = state.phase === 'playing' && ((state.currentId === myId && state.stage !== 'moving' && state.stage !== 'spinning') || (state.event && state.event.actorId === myId && (state.stage === 'choice' || allowing())));
    toast('おかえりなさい。' + (state.phase === 'over' ? '結果が出ています' : state.phase === 'lobby' ? 'もうすぐ始まります' : my ? 'あなたの番です' : p.goaled ? 'ゴール済みです' : n === 1 ? '次はあなたの番です' : n > 1 ? 'あと' + n + '人であなたの番です' : '続きから遊べます'));
  }
  // ページが閉じられても戻せるように、開いている画面と選びかけの内容を覚えておく
  function saveUi() { J.store.set('jg_ui', JSON.stringify({ room: joined, me: myId, at: Date.now(), view: view, id: sel.id, key: sel.key })); }
  function restoreUi() {
    var u = savedUi; savedUi = null;
    if (!u || u.room !== joined || u.me !== myId || Date.now() - u.at > 30 * 60 * 1000) return;
    if (state.event && u.id === state.event.id && typeof u.key === 'string') sel = { id: u.id, key: u.key };
    // 以前の版で「できごと」を開いていた場合は、ステータスに戻す
    if (u.view && state.phase === 'playing') openView(VIEWS.indexOf(u.view) >= 0 ? u.view : 'status');
  }
  function requestWakeLock() {
    if (!('wakeLock' in navigator) || (wakeLock && !wakeLock.released)) return;
    navigator.wakeLock.request('screen').then(function (l) { wakeLock = l; }).catch(function () {});
  }

  // ---------- 操作（つながっているときだけ送る。切断中の操作をためて後から送らない） ----------
  function send(ev, d) {
    if (!linked || !socket.connected) { toast('今つながっていません。つながると押せます', true); return false; }
    socket.emit(ev, d);
    var at = heard;
    clearTimeout(quietTimer);
    quietTimer = setTimeout(function () { if (heard === at) checkLine(); }, 3000);
    return true;
  }
  // 押したのに3秒たっても何も届かない＝「接続中」のまま実は切れているかもしれない。確かめて、だめならつなぎ直す
  function checkLine() {
    if (!joined || !linked || !socket.connected || document.visibilityState !== 'visible') return;
    conn('wait', 'sync', '回線を確認しています');
    J.revive(socket, function (alive) { join(joined, J.store.get('jg_name') || '', true, alive); });
  }
  function mine() { return state && J.findPlayer(state, myId); }
  function rev2() { return !!(def && def.party && def.party.version >= 2); } // 新しい部屋の決まり
  function allowing() { return !!state && state.stage === 'await_spin' && !!state.pending && state.pending.purpose === 'allowance'; } // お小遣いのルーレット。回すのは番の人とは限らない
  function spinner() { return allowing() ? state.pending.actorId : state.currentId; }
  function canSpin() { return !!state && linked && state.phase === 'playing' && spinner() === myId && state.stage === 'await_spin' && !state.hostAway; }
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
  function settings() {
    var b = J.clear($('#btnSound'));
    b.appendChild(I.svg(J.Sfx.enabled ? 'sound' : 'mute')); b.setAttribute('aria-label', '効果音：' + (J.Sfx.enabled ? 'オン' : 'オフ')); b.setAttribute('aria-pressed', String(J.Sfx.enabled));
  }
  settings();
  $('#btnSound').addEventListener('click', function () { J.Sfx.setEnabled(!J.Sfx.enabled); settings(); toast('効果音を' + (J.Sfx.enabled ? 'オン' : 'オフ') + 'にしました'); });
  // 自分の新しい番につき1回だけ知らせる（読み直し・再接続・同じ番の再送では繰り返さない）
  function notifyTurn() {
    if (state.phase !== 'playing' || state.currentId !== myId) return;
    var key = joined + ':' + state.turnId;
    if (J.store.get('jg_turn') === key) return;
    J.store.set('jg_turn', key);
    J.Sfx.turn();
  }

  var heard = 0, quietTimer = null; // サーバーから何か届いた回数
  function toast(text, warn) {
    var t = $('#ptoast');
    t.textContent = text; t.className = 'ptoast' + (warn ? ' warn' : ''); t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2800);
  }

  // 自分のお金に関わる知らせ（約束手形・返済・保険など）。1件につき1回だけ短く出す
  function sayNotes() {
    var l = me.notes || [], top = l.length ? l[l.length - 1].id : 0;
    if (lastNote !== null) { var n = l.filter(function (x) { return x.id > lastNote && x.kind !== 'insurance' && x.kind !== 'stock'; }); if (n.length) toast(n.map(function (x) { return x.title + (x.text ? '：' + x.text : ''); }).slice(-2).join(' ／ ')); }
    lastNote = Math.max(lastNote || 0, top);
  }

  // ---------- 描画 ----------
  each(document.querySelectorAll('[data-icon]'), function (e) { e.appendChild(I.svg(e.dataset.icon)); });
  $('#vwClose').appendChild(I.svg('close'));

  function render() {
    var p = mine();
    if (!p) return;
    var myTurn = state.phase === 'playing' && state.currentId === myId;
    $('#me').classList.toggle('turn', myTurn);
    var mc = $('#meCar'), key = J.carKey(p, false);
    if (mc.dataset.key !== key) { mc.dataset.key = key; J.clear(mc).appendChild(J.car(p)); }
    $('#meName').textContent = p.name;
    $('#meJob').hidden = !p.job; setText($('#meJob'), p.job ? p.job.name : ''); // 就職前は行ごと出さない
    var mm = $('#meMoney'); mm.textContent = J.money(p.money); mm.className = 'me-money' + (p.money < 0 ? ' minus' : '');

    var tb = $('#turnbox'), cur = J.findPlayer(state, state.currentId), n = p.turnsUntil, title = '';
    if (state.phase === 'lobby') title = 'スタートを待っています';
    else if (state.phase === 'over') title = 'ゲーム終了';
    else if (myTurn) title = 'あなたの番！';
    else if (p.goaled) title = p.finishOrder + '着でゴール';
    else if (n === 1) title = '次はあなた';
    else if (n > 1) title = 'あと' + n + '人であなたの番';
    tb.className = 'turnbox' + (myTurn ? ' now' : n === 1 ? ' next' : '');
    setText($('#turnText'), title);
    var sub = turnSub(myTurn, cur);
    setText($('#status'), sub); $('#status').hidden = !sub;

    $('#btnLeave').hidden = !(def && def.party);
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
  // 見出しの下の補足。自分がルーレットを回す番では出さない（見出しだけで分かるため）
  function turnSub(myTurn, cur) {
    if (state.phase === 'lobby') return '大画面で始まるのを待っています';
    if (state.phase !== 'playing' || !cur) return '';
    if (state.stage === 'mini') return state.mini ? state.mini.title : '';
    if (state.hostAway && state.stage === 'await_spin') return '大画面の接続を待っています';
    if (allowing()) return spinner() === myId ? '' : J.statusText(state, myId);
    if (myTurn) return state.stage === 'spinning' || state.stage === 'await_spin' ? '' : state.stage === 'moving' ? '移動しています' : state.event && state.event.actorId !== myId ? J.statusText(state, myId) : '';
    var who = cur.name + 'さん';
    if (!cur.connected) return who + 'はオフラインです';
    if (state.stage === 'choice' && state.event && state.event.actorId !== cur.id) return J.statusText(state, myId);
    return who + ({ await_spin: 'の番です', spinning: 'がルーレットを回しています', moving: 'が移動しています', choice: 'が選んでいます' }[state.stage] || 'の番です');
  }
  function setText(el, t) { if (el.textContent !== t) el.textContent = t; }

  function usableCards() { return me && linked ? me.hand.filter(function (c) { return c.usable; }) : []; }
  // 待っている間の予想。「回す」ボタンと同じ場所に出すので、画面の並びは変わらない
  function renderGuess() {
    var g = state.phase === 'playing' && state.currentId !== myId && me && me.guess, open = g && linked && state.stage === 'await_spin' && !state.hostAway;
    $('#guess').hidden = !g; $('#spinBtn').hidden = !!g;
    if (!g) return;
    var done = g.ok != null;
    setText($('#guessText'), done ? (g.ok ? '当たり！' : 'はずれ') + '（' + g.n + '回中' + g.hit + '回）' : g.pick ? (state.stage === 'await_spin' ? '予想しました' : '結果は…') : state.stage === 'await_spin' ? 'ルーレットの数字を予想しよう' : '次の番で予想できます');
    $('#guess').className = 'guess' + (done ? g.ok ? ' hit' : ' miss' : '');
    each(document.querySelectorAll('[data-guess]'), function (b) { b.disabled = !open; b.setAttribute('aria-pressed', String(b.dataset.guess === g.pick)); });
  }
  each(document.querySelectorAll('[data-guess]'), function (b) {
    b.addEventListener('click', function () { if (me && me.guess && me.guess.pick !== b.dataset.guess) send('player:guess', { key: b.dataset.guess, askId: state.askId }); });
  });
  function renderSpin() {
    renderGuess();
    var can = canSpin(), gamble = can && state.pending.purpose === 'gamble', apr = can && state.pending.purpose === 'appraisal', add = state.mods && state.mods.moveAdd;
    $('#spinBtn').disabled = !can;
    $('#spinBtn').textContent = can && allowing() ? 'お小遣いルーレットを回す！' : gamble ? 'チャンスのルーレットを回す！' : apr ? '査定のルーレットを回す！' : 'ルーレットを回す！';
    setText($('#hint'), can && add ? 'カードの効果で、出目に +' + add : ''); $('#hint').hidden = !(can && add);
    var uc = can ? usableCards().length : 0, hb = $('#nav [data-view=hand]');
    hb.classList.toggle('usable', uc > 0); hb.setAttribute('aria-label', '手札 ' + (me ? me.hand.length : 0) + '枚' + (uc ? '。いま使えるカードが' + uc + '枚あります' : ''));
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

  // ほかの人の出来事は、画面を覆わずに1行で見せる
  function renderLive() {
    var ev = state.event, box = $('#live');
    if (state.phase === 'playing' && state.stage === 'mini' && state.mini) return miniLive(box, state.mini);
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

  function miniLive(box, m) {
    var key = ['mini', m.id, m.phase, m.round, m.done, m.need, m.warn].join('|'), who = m.kind === 'group' || m.kind === 'toastAll' ? '' : m.ids.length > 1 ? P.names(state, m.ids, myId) : P.names(state, [m.by], myId);
    box.hidden = false;
    if (box.dataset.key === key) return;
    box.dataset.key = key; box.className = 'live neutral';
    J.clear(box).appendChild(h('span', { class: 'li' }, I.svg(m.kind.indexOf('toast') === 0 ? 'cheers' : m.kind === 'group' ? 'users' : 'versus')));
    box.appendChild(h('div', null, h('b', null, m.title), { pick: who + 'が相手を選んでいます', invite: who + 'が返事を待っています', talk: P.names(state, [m.by], myId) + 'の話を聞こう', reveal: m.warn, result: P.headline(state, m, myId) + (m.result && m.result.text ? '　' + m.result.text : '') }[m.phase] || (who ? who + '・' : '') + (['out', 'guess', 'claim'].indexOf(m.input) >= 0 ? '対戦中' : countText(m))));
  }

  function renderOthers() {
    var box = J.clear($('#others'));
    state.players.forEach(function (p) {
      if (p.id === myId) return;
      box.appendChild(h('div', { class: 'orow' + (p.id === state.currentId ? ' turn' : '') + (p.connected ? '' : ' offline') },
        h('span', { class: 'pcar' }, J.car(p)),
        h('div', { class: 'oi' }, h('div', { class: 'on' }, p.name, p.goaled ? h('span', { class: 'tag goal' }, p.finishOrder + '着') : null, p.connected ? null : h('span', { class: 'tag' }, 'オフライン')),
          h('div', { class: 'oj' }, [p.job ? p.job.name : '', '手札' + p.handCount + '枚', p.properties ? ['primary', 'villa'].filter(function (k) { return p.properties[k] && !p.properties[k].sold; }).map(function (k) { return U.SLOT[k]; }).join('・') : p.house && !p.house.sold ? '家あり' : ''].filter(Boolean).join('・'))),
        h('div', { class: 'om' + (p.money < 0 ? ' minus' : '') }, J.money(p.money))));
    });
    if (!box.childNodes.length) box.appendChild(h('div', { class: 'hint' }, 'ほかの参加者はまだいません'));
    setText($('#remain'), P.remain(state));
  }
  function renderHandCount() { setText($('#handCount'), (me ? me.hand.length : 0) + '/3'); }

  // ---------- 下から出るシート ----------
  // A：標準（結果・短い確認）／B：2案の比較／C：カード（使う・もらう・お宝）。どれも時間の表示は出さない
  var preview = null, sheetOpen = false, hideTimer = null, waitTimer2 = null, sendTimer = null, focusBack = null;
  function dropPreview() { if (preview) { try { preview.dispose(); } catch (e) { /* noop */ } preview = null; } }
  // シートや閲覧画面の後ろは、押せず、読み上げの対象にもならない
  function syncInert() { var lv = !$('#leaveBox').hidden; $('#game').inert = sheetOpen || !!view || lv; $('#sheet').inert = !!view || lv; $('#viewer').inert = lv; }
  function hideSheet() {
    clearTimeout(waitTimer2); clearTimeout(sendTimer);
    sheetKey = null; dropPreview();
    if (!sheetOpen) return;
    sheetOpen = false;
    var sh = $('#sheet'), bk = $('#sheetBack');
    sh.classList.remove('in'); bk.classList.remove('in');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { sh.hidden = true; bk.hidden = true; J.clear(sh); }, 220);
    syncInert();
    if (focusBack && document.contains(focusBack) && !view) focusBack.focus({ preventScroll: true });
    focusBack = null;
  }
  function showSheet(fresh) {
    var sh = $('#sheet'), bk = $('#sheetBack');
    clearTimeout(hideTimer);
    if (!sheetOpen) {
      sheetOpen = true; focusBack = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
      sh.hidden = false; bk.hidden = false;
      void sh.offsetHeight; // 出始めの位置を確定させてから動かす
      sh.classList.add('in'); bk.classList.add('in');
    }
    syncInert();
    if (fresh && !view) sh.focus({ preventScroll: true });
  }

  function big(label, value, cls) { return h('div', { class: 'sh-num' + (cls ? ' ' + cls : '') }, label ? h('span', null, label) : null, h('b', null, value)); }
  function para(t, cls) { return t ? h('p', { class: cls || 'sh-text' }, t) : null; }
  function add(box) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) box.appendChild(arguments[i]); }

  function renderSheet() {
    var ev = state && state.event;
    if (state && state.phase === 'playing' && state.stage === 'mini' && state.mini) { miniSheet(); return; }
    var show = state && state.phase === 'playing' && ev && ev.actorId === myId && (state.stage === 'event' || state.stage === 'choice' || (state.stage === 'await_spin' && ['gamble', 'appraisal', 'allowance'].indexOf(state.pending.purpose) >= 0));
    if (!show) { hideSheet(); return; }
    var ready = me && me.eventId === ev.id;
    if (!ready && linked && sheetKey !== 'wait' + ev.id) { // 本人だけの情報は少し後に届く。そろってから出す
      sheetKey = 'wait' + ev.id;
      clearTimeout(waitTimer2);
      waitTimer2 = setTimeout(function () { renderSheet(); }, 500);
      return;
    }
    if (ready) clearTimeout(waitTimer2);
    var priv = ready && state.stage === 'choice' ? me.options : [], secret = (ready && me.secret) || {};
    var gc = state.stage === 'await_spin' ? usableCards().length : 0;
    var key = [ev.id, state.stage, linked, ready, priv.map(function (o) { return o.key; }).join(), gc, ev.detail && ev.detail.wall, ev.detail && ev.detail.roof, ev.detail && ev.detail.unit, !!def, me && me.pendingCard && me.pendingCard.iid].join('|');
    if (key === sheetKey) return;
    var same = sheetKey && sheetKey.split('|')[0] === String(ev.id), keepScroll = same ? ($('#sheet .sh-scroll') || {}).scrollTop : 0;
    sheetKey = key;
    clearTimeout(sendTimer);
    if (sel.id !== ev.id) sel = { id: ev.id, key: null };
    var sh = $('#sheet');
    if (!ev.detail || ['design', 'condo', 'villa', 'home'].indexOf(ev.detail.step) < 0) dropPreview();
    var keepView = preview && preview.el;
    J.clear(sh);
    sh.className = 'sheet' + (sheetOpen ? ' in' : '') + ' ' + ev.tone;
    var body = h('div', { class: 'sh-scroll' }), foot = h('div', { class: 'sh-btns' }), c = { ev: ev, priv: priv, secret: secret, body: body, foot: foot, keepView: keepView, gc: gc };
    var title = h('h2', { class: 'sh-title', id: 'shTitle' }, ev.title);
    body.appendChild(title);
    (state.stage === 'choice' ? choiceSheet : state.stage === 'await_spin' ? (ev.kind === 'appraisal' ? appraisalSheet : ev.kind === 'allowanceSpin' ? allowanceSheet : gambleSheet) : resultSheet)(c, title);
    sh.appendChild(body); sh.appendChild(foot);
    if (!(state.stage === 'event' && ev.autoMs)) sh.appendChild(peekRow());
    showSheet(!same);
    if (keepScroll) body.scrollTop = keepScroll;
    if (lastSound !== ev.id) { if (!first) J.Sfx.forTone(ev.tone); lastSound = ev.id; }
  }

  function peekRow() {
    return h('div', { class: 'sh-peek', role: 'group', 'aria-label': '見るだけ（選択はそのまま残ります）' }, [['status', 'user', 'ステータス'], ['hand', 'card', '手札'], ['map', 'map', 'マップ']].map(function (v) {
      return h('button', { type: 'button', dataset: { peek: v[0] }, onclick: function () { openView(v[0]); } }, h('i', null, I.svg(v[1])), v[2]);
    }));
  }

  // 送る操作のボタン：押したら結果が届くまで全体を止める（1回だけ送る）。送れなかった・届かなかったら押せる状態に戻す
  function op(label, cls, fn, id, disabled) {
    return h('button', { type: 'button', class: 'op ' + (cls || ''), id: id, disabled: disabled || !linked, onclick: function (e) { sendOnce(e.currentTarget, fn); } }, label);
  }
  function sendOnce(btn, fn) {
    var box = btn.closest('#sheet') || btn.parentNode, bs = box.querySelectorAll('button:not([data-peek])'), was = Array.prototype.map.call(bs, function (b) { return b.disabled; });
    each(bs, function (b) { b.disabled = true; });
    btn.setAttribute('aria-busy', 'true');
    var back = function () { btn.removeAttribute('aria-busy'); each(bs, function (b, i) { b.disabled = was[i]; }); };
    if (fn() === false) { back(); return; }
    clearTimeout(sendTimer);
    sendTimer = setTimeout(function () { if (document.contains(btn) && linked) { sheetKey = null; renderSheet(); } }, 5000);
  }
  function redraw() { sheetKey = null; renderSheet(); saveUi(); }
  function pickRow(o) {
    return h('button', { type: 'button', class: 'pick' + (o.card ? ' card' : ''), 'aria-pressed': o.go ? null : String(!!o.on), disabled: !!o.disabled, dataset: { key: o.key }, onclick: o.go ? function (e) { sendOnce(e.currentTarget, o.go); } : o.fn },
      o.icon ? h('span', { class: 'pi' }, I.svg(o.icon)) : null,
      h('span', { class: 'pt' }, h('b', null, o.title), o.text ? h('span', null, o.text) : null, o.why ? h('span', { class: 'why' }, o.why) : null),
      o.right ? h('span', { class: 'pr' }, o.right) : null,
      o.disabled || o.go ? null : h('span', { class: 'mark' }, I.svg('check')));
  }

  // ---- 結果（A。カードとお宝だけ C） ----
  function resultSheet(c, title) {
    var ev = c.ev, body = c.body, foot = c.foot, S = c.secret;
    if (ev.kind === 'treasure' && S.treasure) {
      var t = S.treasure;
      add(body, h('div', { class: 'paper' + (t.rare ? ' rare' : '') }, t.rare ? h('span', { class: 'burst', 'aria-hidden': 'true' }, [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return h('i', { style: { '--a': i * 45 + 'deg' } }, I.svg('star')); })) : null,
        h('span', { class: 'pa' }, I.svg(t.iconKey)), h('div', null, t.price == null ? null : h('small', { class: 'rar' }, t.rare ? '一点もの' : '限定品'), h('b', null, t.name), h('p', null, t.price == null ? '値段はゴールで鑑定' : 'ゴールで ' + U.yen(t.price)))));
    } else if (ev.kind === 'accident' && S.lines) {
      add(body, para(ev.text), h('div', { class: 'brk' }, U.facts(S.lines.map(function (l) { return [l.label, U.signed(l.amount), l.total ? 'strong down' : l.amount > 0 ? 'up' : '']; }))), S.loans ? para('足りない分は、約束手形' + S.loans + '枚で借りました', 'sh-note') : null);
    } else if (ev.kind === 'jobDone' && ev.detail) add(body, U.jobCard(ev.detail.job));
    else if (ev.kind === 'appraisalDone' && ev.detail) add(body, para(U.SLOT[ev.detail.slot] + '：' + ev.text), U.appraisalView(ev.detail), ev.detail.after && ev.detail.after.length > 1 ? h('p', { class: 'sh-text mid' }, '順位：' + U.rankText(ev.detail, myId)) : null, U.appraisalTable(ev.detail.table, ev.detail.roll));
    else if (ev.kind === 'familyDone') add(body, h('div', { class: 'fam-i ' + ev.tone }, I.svg(ev.icon)), para(ev.text, 'sh-text mid'));
    else if (ev.kind === 'goal' && ev.detail && ev.detail.result) add(body, big('最終資産', U.yen(ev.detail.result.total)), h('div', { class: 'brk' }, U.facts(U.resultRows(ev.detail.result))), ev.detail.result.appraised ? U.treasures(ev.detail.result.appraised) : null);
    else if ((ev.kind === 'card' || (ev.kind === 'sponsorDone' && ev.delta)) && ev.tone === 'good' && me && me.hand.length) {
      var got = me.hand[me.hand.length - 1];
      if (ev.delta) add(body, big('', U.signed(ev.delta), 'minus'), para(ev.text, 'sh-text mid')); else title.textContent = 'カードを1枚もらった';
      add(body, paper(got, got.text));
    } else {
      add(body, ev.delta ? big('', U.signed(ev.delta), ev.delta > 0 ? 'plus' : 'minus') : null, para(ev.text), para(ev.kind === 'pay' && ev.note.indexOf('／') < 0 ? '' : ev.note, 'sh-note'));
    }
    if (ev.autoMs && ['jobDone', 'houseDone', 'estateDone', 'goal'].indexOf(ev.kind) >= 0) { foot.appendChild(h('p', { class: 'sh-look' }, '大画面をご覧ください')); return; }
    foot.appendChild(op(ev.kind === 'talk' ? '次の人へ' : 'OK', 'main', function () { return send('player:ack', { eventId: ev.id }); }, 'okBtn'));
  }
  // お小遣い：移動の出目とは別に、もう一度だけ回す
  function allowanceSheet(c) {
    var per = c.ev.detail.per;
    add(c.body, big('出目 × ' + U.yen(per), U.yen(per) + '〜' + U.yen(per * 10), 'plus'), para('車は動きません。出た数の分だけ、お小遣いがもらえます', 'sh-note'));
    c.foot.appendChild(op('お小遣いルーレットを回す', 'main spin-op', function () { spin(); return true; }, 'allowBtn'));
  }
  // ゴール：物件ごとの査定。結果の表を見てから、本人が回す
  function appraisalSheet(c, title) {
    var d = c.ev.detail;
    title.textContent = '不動産を査定する' + (d.count > 1 ? '（' + d.index + '／' + d.count + '件目）' : '');
    add(c.body, h('div', { class: 'cmp' }, U.facts([[U.SLOT[d.slot], d.name], ['基準査定額', U.yen(d.base), 'strong']])), U.appraisalTable(d.table));
    c.foot.appendChild(op('ルーレットを回す', 'main spin-op', function () { spin(); return true; }));
  }
  function gambleSheet(c) {
    add(c.body, para(c.ev.text));
    c.foot.appendChild(op('ルーレットを回す', 'main spin-op', function () { spin(); return true; }));
    if (c.gc) c.foot.appendChild(h('button', { type: 'button', class: 'alt', onclick: function () { openView('hand'); } }, '先にカードを使う（' + c.gc + '枚）'));
  }

  // ---- 選択 ----
  function choiceSheet(c, title) {
    var ev = c.ev;
    if (ev.detail && ev.kind === 'jobPick') return jobSheet(c.body, c.foot, ev);
    if (ev.detail && ev.kind === 'career') return careerSheet(c.body, c.foot, ev, c.priv);
    if (ev.detail && (ev.kind === 'villa' || (ev.kind === 'house' && (ev.detail.step === 'condo' || (ev.detail.quote && ev.detail.quote.table) || ev.detail.step === 'kind' || (state.estate && ev.detail.step !== 'design'))))) return estateSheet(c, ev);
    if (ev.kind === 'cardUse') return useSheet(c, ev, title);
    if (['loss', 'counter', 'again'].indexOf(ev.kind) >= 0) return reactSheet(c, ev, title);
    if (ev.kind === 'family') return familySheet(c, ev);
    if (ev.detail && ev.kind === 'house') return houseSheet(c.body, c.foot, ev, c.priv, c.keepView);
    if (ev.kind === 'insurance') return insuranceSheet(c, ev);
    if (ev.kind === 'stock') return stockSheet(c, ev);
    if (ev.kind === 'fork' && def) return forkSheet(c, ev);
    if (ev.kind === 'pay' && ev.options.length === 2) return payRetry(c, ev);
    if (me && me.pendingCard && c.priv.some(function (o) { return o.key.indexOf('swap:') === 0; })) return swapSheet(c, ev, title);
    if (c.priv.some(function (o) { return o.cardIid; })) return cardSheet(c, ev, title);
    // A：標準
    if (ev.kind === 'postSpin') { title.textContent = '今回の出目'; add(c.body, big('', state.spin.value + 'マス')); } else add(c.body, para(ev.text), para(ev.note, 'sh-note'));
    ev.options.forEach(function (o, i) { c.foot.appendChild(op(o.label, i ? 'alt' : 'main', function () { return choose(o.key, ev); }, null, o.disabled)); });
  }
  // C：カード。文言は、実際のカードの効果とサーバーが決めた数字から作る
  function paper(card, text, extra) {
    return h('article', { class: 'paper', 'aria-label': card.name }, h('span', { class: 'pa' }, I.svg(card.iconKey)), h('div', null, h('b', null, card.name), h('p', null, text)), extra || null);
  }
  function cardSheet(c, ev, title) {
    var moving = ev.kind === 'postSpin', v = moving && state.spin.value;
    if (moving) title.textContent = '出目は' + v; else if (ev.kind === 'training') add(c.body, para(ev.text), para(ev.note, 'sh-note'));
    c.priv.forEach(function (o) {
      var card = me.hand.filter(function (x) { return x.iid === o.cardIid; })[0]; if (!card) return;
      var fx = o.label.replace(/^「.*?」で\s*/, ''), text = card.group === 'moveSub' ? '出目を' + card.steps + '減らして進む' : card.group === 'reroll' ? 'ルーレットを1回だけ回し直す' : card.text;
      c.body.appendChild(paper(card, text, op(o.label.indexOf('「') === 0 ? '使って' + fx : '使って研修を受ける（' + U.yen(o.cost) + '）', 'main', function () { return choose(o.key, ev); })));
    });
    ev.options.forEach(function (o, i) { c.foot.appendChild(op(moving && o.key === 'go' ? 'カードを使わず' + o.label : o.label, 'alt', function () { return choose(o.key, ev); }, null, o.disabled)); });
  }
  function swapSheet(c, ev, title) {
    title.textContent = '手札がいっぱいです';
    add(c.body, h('h3', { class: 'sub' }, 'もらったカード'), paper(me.pendingCard, me.pendingCard.text), h('h3', { class: 'sub' }, '入れ替える手札を選ぶ'));
    c.priv.forEach(function (o) {
      var card = me.hand.filter(function (x) { return 'swap:' + x.iid === o.key; })[0]; if (!card) return;
      c.body.appendChild(pickRow({ key: o.key, icon: card.iconKey, title: card.name, text: card.text, right: '入れ替え', disabled: !linked, go: function () { return choose(o.key, ev); } }));
    });
    ev.options.forEach(function (o) { c.foot.appendChild(op(o.label, 'alt', function () { return choose(o.key, ev); })); });
  }
  // B：2案の比較。押した方がそのまま選択になる
  function versus(list) { return h('div', { class: 'versus' }, list.map(function (o) { return h('button', { type: 'button', class: 'vs op', disabled: o.disabled || !linked, dataset: { key: o.key }, onclick: function (e) { sendOnce(e.currentTarget, o.go); } }, h('b', null, o.title), o.num ? h('strong', { class: o.cls || '' }, o.num) : null, o.rows || null, o.why ? h('span', { class: 'why' }, o.why) : null); })); }
  function payRetry(c, ev) {
    var keep = ev.options.filter(function (o) { return o.key === 'keep'; })[0], retry = ev.options.filter(function (o) { return o.key === 'retry'; })[0];
    add(c.body, versus([
      { key: 'keep', title: '受け取る', num: ev.text.replace(/^このままだと給料は\s*/, ''), go: function () { return choose('keep', ev); } },
      { key: 'retry', title: '回し直す', rows: h('span', null, retry.label.replace(/で回し直す$/, 'を使う')), go: function () { return choose('retry', ev); } }
    ]), para(ev.note, 'sh-note'));
  }
  // 分岐：道のりにあるマスの数を、盤面から数えて並べる
  var KINDS = [['moneyPlus', '収入'], ['moneyMinus', '出費'], ['pay', '給料'], ['card', 'カード'], ['chance', 'チャンス'], ['talk', 'トーク'], ['training', '研修']];
  function branch(to) {
    var into = {}, by = {}, n = {}, len = 0;
    def.tiles.forEach(function (t) { by[t.id] = t; t.next.forEach(function (x) { into[x] = (into[x] || 0) + 1; }); });
    for (var t = by[to]; t && into[t.id] === 1 && len < 99; t = by[t.next[0]]) { var k = t.event.type === 'money' ? (t.event.delta >= 0 ? 'moneyPlus' : 'moneyMinus') : t.event.type; n[k] = (n[k] || 0) + 1; len++; }
    return { n: n, len: len };
  }
  function forkSheet(c, ev) {
    var t = def.tiles.filter(function (x) { return x.id === ev.tileId; })[0], opts = t.event.options.map(function (o) { return { o: o, b: branch(o.to) }; });
    var rows = KINDS.filter(function (k) { return opts.some(function (x) { return x.b.n[k[0]]; }); });
    add(c.body, versus(opts.map(function (x) {
      return { key: x.o.key, title: x.o.label.replace(/コース$/, ''), rows: h('span', { class: 'vr' }, rows.map(function (k) { var n = x.b.n[k[0]] || 0; return h('span', { class: n ? '' : 'zero' }, h('i', { class: 'tk k-' + k[0] }), k[1], h('em', null, String(n))); })), go: function () { return choose(x.o.key, ev); } };
    })), para('数字は、その道にあるマスの数です', 'sh-auto'));
  }
  // 保険：内容を見比べて、必要な分だけ選ぶ
  function insuranceSheet(c, ev) {
    var on = (sel.key || '').split('+').filter(Boolean), offers = ev.detail.offers, one = offers.length === 1;
    if (one) on = [offers[0].id];
    add(c.body, para(ev.text));
    offers.forEach(function (o) {
      var picked = on.indexOf(o.id) >= 0, info = o.event + ' ' + U.yen(o.loss) + ' が ' + U.yen(o.loss - o.cover) + ' に';
      c.body.appendChild(one ? h('div', { class: 'pick' }, h('span', { class: 'pi' }, I.svg(o.iconKey)), h('span', { class: 'pt' }, h('b', null, o.name), h('span', null, info)), h('span', { class: 'pr' }, U.yen(o.premium)))
        : pickRow({ key: o.id, on: picked, icon: o.iconKey, title: o.name, text: info, right: U.yen(o.premium), disabled: !linked, fn: function () { sel.key = offers.map(function (x) { return x.id; }).filter(function (id) { return id === o.id ? !picked : on.indexOf(id) >= 0; }).join('+'); redraw(); } }));
    });
    var o = c.priv.filter(function (x) { return x.key === 'ins:' + on.join('+'); })[0];
    add(c.body, h('div', { class: 'cmp' }, U.facts([['現金', U.yen(mine().money)], o ? ['加入したあと', o.disabled ? o.reason : U.yen(o.balance), o.disabled ? 'down' : 'strong'] : null])));
    c.foot.appendChild(op(o ? U.yen(o.cost) + ' で加入する' : '保険を選んでください', 'main', function () { return choose(o.key, ev); }, 'confirmBtn', !o || o.disabled));
    c.foot.appendChild(op('加入しない', 'alt', function () { return choose('no', ev); }));
  }
  // 株数を選んで、買う・売る・見送るのどれか1つ。金額はサーバーがもう一度計算する
  function tradeSheet(c, ev) {
    var d = ev.detail, a = (me && me.assets) || { shares: 0, stock: 0 }, cash = mine().money, by = {}, body = c.body;
    c.priv.forEach(function (o) { by[o.key] = o; });
    if (!by.buy) return;
    var s = (sel.key || '').split(':'), act = by[s[0]] && !by[s[0]].disabled ? s[0] : by.buy.disabled ? 'sell' : 'buy', max = by[act].max, n = Math.max(1, Math.min(max, Number(s[1]) || 1)), buy = act === 'buy';
    sel.key = act + ':' + n;
    add(body, h('div', { class: 'price' }, h('div', null, h('span', null, '今の株価'), h('b', null, U.yen(d.price)), d.last ? U.move(d.last.delta) : null), U.spark(d.history, 130, 52)),
      h('div', { class: 'cmp' }, U.facts([['現金', U.yen(cash)], ['持ち株', a.shares + '株']])),
      h('div', { class: 'seg', role: 'group', 'aria-label': '取引の種類' }, ['buy', 'sell'].map(function (k) { var o = by[k]; return h('button', { type: 'button', 'aria-pressed': String(k === act && !o.disabled), disabled: o.disabled || !linked, dataset: { act: k }, onclick: function () { sel.key = k + ':1'; redraw(); } }, o.label, o.disabled ? h('small', null, o.reason) : h('small', null, o.max + '株まで')); })));
    var num = h('b', { role: 'status', id: 'stNum' }), tot = h('dd'), left = h('dd'), own = h('dd'), minus, plus, top, go;
    var paint = function () {
      sel.key = act + ':' + n; var t = n * d.price;
      setText(num, n + '株'); setText(tot, U.yen(t)); setText(left, U.yen(buy ? cash - t : cash + t)); setText(own, (buy ? a.shares + n : a.shares - n) + '株');
      minus.disabled = !linked || n <= 1; plus.disabled = top.disabled = !linked || n >= max; setText(go, n + '株を ' + U.yen(t) + ' で' + (buy ? '買う' : '売る'));
    };
    var to = function (f) { return function () { n = Math.max(1, Math.min(max, f())); paint(); saveUi(); }; };
    minus = h('button', { type: 'button', id: 'stMinus', 'aria-label': '1株減らす', onclick: to(function () { return n - 1; }) }, I.svg('minus'));
    plus = h('button', { type: 'button', id: 'stPlus', 'aria-label': '1株増やす', onclick: to(function () { return n + 1; }) }, I.svg('plus'));
    top = h('button', { type: 'button', id: 'stMax', class: 'st-max', onclick: to(function () { return max; }) }, 'MAX');
    go = op('', 'main', function () { return choose(act + ':' + n, ev); }, 'confirmBtn');
    add(body, h('div', { class: 'mn-step st' }, minus, num, plus, top), h('div', { class: 'cmp' }, h('dl', { class: 'facts' }, h('div', { class: 'strong' }, h('dt', null, buy ? '購入の総額' : '売却の総額'), tot), h('div', null, h('dt', null, '取引後の現金'), left), h('div', null, h('dt', null, '取引後の持ち株'), own))), para(U.LATE, 'sh-note'));
    c.foot.appendChild(go); paint();
    ev.options.forEach(function (o) { c.foot.appendChild(op(o.label, 'alt', function () { return choose(o.key, ev); }, 'stSkip')); });
  }
  function stockSheet(c, ev) {
    if (ev.detail.byCash) return tradeSheet(c, ev);
    var d = ev.detail, a = (me && me.assets) || { shares: 0, stock: 0 };
    add(c.body, h('div', { class: 'price' }, h('div', null, h('span', null, '今の株価'), h('b', null, U.yen(d.price)), d.last ? U.move(d.last.delta) : null), U.spark(d.history, 130, 52)),
      h('div', { class: 'cmp' }, U.facts([['持ち株', a.shares + '株（' + U.yen(a.stock) + '）'], ['現金', U.yen(mine().money)]])),
      versus(c.priv.map(function (o) { return { key: o.key, title: o.label, num: U.signed(-o.cost), rows: o.disabled ? null : h('span', null, '現金 ' + U.yen(o.balance), h('br'), '持ち株 ' + o.shares + '株'), why: o.disabled ? o.reason : '', disabled: o.disabled, go: function () { return choose(o.key, ev); } }; })));
    if (def && def.party) add(c.body, para(U.LATE, 'sh-note'));
    ev.options.forEach(function (o) { c.foot.appendChild(op('取引しない', 'alt', function () { return choose(o.key, ev); })); });
  }

  // 就職・転職：候補の一覧＋選んだカードの詳細
  function jobSheet(body, foot, ev) {
    var d = ev.detail, jobs = d.jobs;
    if (!jobs.some(function (x) { return 'j:' + x.id === sel.key; })) sel.key = 'j:' + jobs[0].id;
    jobs.forEach(function (j) {
      var v = j.after || (j.payType === 'fixed' ? { type: 'fixed', amount: j.fixedSalary } : { type: 'variable', bands: j.payBands });
      body.appendChild(pickRow({ key: 'j:' + j.id, on: sel.key === 'j:' + j.id, icon: j.iconKey, title: j.name, text: U.payType(v) + ' ' + U.salary(v), fn: function () { sel.key = 'j:' + j.id; redraw(); } }));
    });
    var j = jobs.filter(function (x) { return 'j:' + x.id === sel.key; })[0];
    body.appendChild(h('div', { class: 'ability pay-b' }, U.payTable(j.after || (j.payType === 'fixed' ? { type: 'fixed', amount: j.fixedSalary } : { type: 'variable', bands: j.payBands }))));
    body.appendChild(h('div', { class: 'ability' }, h('b', null, '能力「' + j.ability.name + '」'), h('p', null, j.ability.text), h('small', null, j.abilityUsed ? '残り' + Math.max(0, j.ability.limit - j.abilityUsed) + '回' : U.limitText(j.ability.limit))));
    if (d.current) {
      body.appendChild(h('div', { class: 'cmp' }, U.facts([['今の仕事', d.current.name + '・' + U.salary(d.current.after)], ['転職すると', j.name + '・' + U.salary(j.after), 'strong'], ['費用', d.cost ? U.yen(d.cost) : 'なし']])));
      body.appendChild(para('残るもの：' + d.keeps.join('、') + (d.loses.length ? '。なくなるもの：' + d.loses.join('、') : ''), 'sh-note'));
    }
    foot.appendChild(op(j.name + (d.current ? 'に転職する' : 'に決める'), 'main', function () { return choose(sel.key, ev); }, 'confirmBtn'));
    var back = ev.options.filter(function (o) { return o.key === 'back'; })[0];
    if (back) foot.appendChild(op(back.label, 'alt', function () { return choose('back', ev); }));
  }

  var CAREER_ICON = { keep: 'flag', promotion: 'career', license: 'card-c07', training: 'card-c06', change: 'job', startup: 'rocket', sideJob: 'laptop', independent: 'user' };
  function careerSheet(body, foot, ev, priv) {
    var d = ev.detail, all = [];
    ev.options.forEach(function (o) { all.push(o); priv.forEach(function (q) { if (q.base === o.key) all.push(q); }); });
    if (!all.some(function (o) { return o.key === sel.key; })) sel.key = 'keep';
    body.appendChild(h('div', { class: 'cmp' }, U.facts([['今の給料', U.salary(d.now)], ['残りの給料日', d.paysLeft + '回'], ['現金', U.yen(d.money)]])));
    all.forEach(function (o) {
      body.appendChild(pickRow({ key: o.key, on: sel.key === o.key, card: !!o.cardIid, icon: CAREER_ICON[o.base || o.key], title: o.label, text: o.text, why: o.disabled ? o.reason : '', right: o.key === 'keep' ? '' : o.cost ? U.yen(o.cost) : '無料', disabled: o.disabled, fn: function () { sel.key = o.key; redraw(); } }));
    });
    var o = all.filter(function (x) { return x.key === sel.key; })[0];
    if (o.key !== 'keep' && o.key !== 'change') {
      var same = U.salary(o.after) === U.salary(d.now);
      $('#sheet').classList.add('picked');
      foot.appendChild(h('div', { class: 'cmp' }, U.facts([['選んだあとの給料', same ? U.salary(d.now) + '（別に上乗せ）' : U.salary(o.after), 'strong'], ['費用と残り', U.yen(o.cost || 0) + ' → 残り ' + U.yen(o.balance)], ['最後までの見込み', 'およそ ' + U.signed(o.net), o.net >= 0 ? 'up' : 'down']])));
    }
    foot.appendChild(op(o.key === 'keep' ? '今のまま続ける' : o.key === 'change' ? '転職の候補を見る' : (o.base ? all.filter(function (x) { return x.key === o.base; })[0].label : o.label) + 'に決める', 'main', function () { return choose(sel.key, ev); }, 'confirmBtn'));
  }

  // 自宅・別荘（86マス版）：種類・街・大きさは一覧から、最後に見た目と条件を確かめて買う
  function estateSheet(c, ev) {
    var d = ev.detail, body = c.body, foot = c.foot;
    var skip = function (o) { foot.appendChild(op(o.label, 'alt', function () { return choose(o.key, ev); })); };
    if (!d.quote) {
      body.appendChild(h('div', { class: 'cmp' }, U.facts([d.pay ? ['受け取った給料', U.signed(d.pay), 'up'] : null, ['現金', U.yen(d.money)]])));
      ev.options.forEach(function (o) {
        if (o.key === 'skip' || o.key === 'back') return skip(o);
        var p = c.priv.filter(function (x) { return x.key === o.key; })[0], use = p || o, q = use.quote;
        if (d.step === 'homes') { body.appendChild(pickRow({ key: o.key, icon: 'villa', title: o.label, text: o.grade + '・査定 ' + U.yen(q.low) + '〜' + U.yen(q.high), why: o.disabled ? o.reason : '', right: U.yen(q.price), disabled: o.disabled || !linked, go: function () { return choose(o.key, ev); } })); return; }
        body.appendChild(pickRow({ key: use.key, card: !!p, icon: { 'k:condo': 'condo', 'v:coast': 'villa', 'v:hill': 'villa' }[use.key] || 'house', title: use.label, text: (q ? (ev.kind === 'villa' ? use.text + '・' : '') + 'ゴールの査定 ' + U.yen(q.low) + '〜' + U.yen(q.high) : use.text) + (use.left ? '・あと' + use.left + '棟' : ''), why: use.disabled ? use.reason : '', disabled: use.disabled || !linked, go: function () { return choose(use.key, ev); } }));
      });
      return;
    }
    var q = d.quote, wall = def && d.wall && U.colorOf(def, 'wallColors', d.wall), roof = def && d.roof && U.colorOf(def, 'roofColors', d.roof), box = c.keepView || h('div', { class: 'house-view' });
    body.appendChild(box);
    if (def) {
      var look = d.step === 'design' ? { gradeId: d.gradeId, regionId: d.regionId, wall: wall.hex, roof: roof.hex } : { estate: d.unit || d.listingId };
      if (preview) preview.set(look); else startPreview(box, Object.assign({ color: mine().color, name: mine().name }, look));
    }
    if (d.step === 'design' && def) colorPick(body, d, ev);
    if (d.units) body.appendChild(h('div', { class: 'sws two', role: 'group', 'aria-label': '建物' }, d.units.map(function (u) { return h('button', { type: 'button', class: 'sw op', 'aria-pressed': String(u.id === d.unit), disabled: !u.free || !linked, dataset: { unit: u.id }, onclick: function () { choose('u:' + u.id, ev); } }, u.name + (u.free ? '' : '（売り切れ）')); })));
    if (d.step !== 'design') body.appendChild(para(d.place + '・' + (d.grade ? d.grade + '・' : '') + d.note + (d.step === 'condo' ? '。空いている部屋は残り' + d.left + '戸' : ''), 'sh-note'));
    body.appendChild(h('div', { class: 'cmp' }, U.facts(U.termRows(q).slice(2))));
    foot.appendChild(priceLine(q));
    if (def && def.party) body.appendChild(para(U.LATE, 'sh-note'));
    body.appendChild(h('div', { class: 'ability' }, h('b', null, 'ゴールで売値が変動'), U.appraisalTable(q.table)));
    c.priv.forEach(function (o) { foot.appendChild(op(o.label + '（残り ' + U.yen(o.balance) + '）', 'cardopt', function () { return choose(o.key, ev); })); });
    ev.options.forEach(function (o) {
      if (o.key.indexOf('u:') === 0) return;
      if (o.key === 'buy') foot.appendChild(op(o.disabled ? o.reason : o.label, 'main', function () { return choose('buy', ev); }, 'confirmBtn', o.disabled)); else skip(o);
    });
  }
  // 決めるボタンのすぐ上に、いくらで、いくら残るかを必ず見せる（小さい画面でもスクロールなしで見える）
  function priceLine(q) {
    var cell = function (t, v, bad) { return h('div', null, h('span', null, t), h('b', bad ? { class: 'minus' } : null, v)); };
    return h('div', { class: 'sh-price' }, cell('購入額', U.yen(q.price)), cell('買ったあとの現金', q.balance < 0 ? 'あと ' + U.yen(-q.balance) : U.yen(q.balance), q.balance < 0));
  }
  function colorPick(body, d, ev) {
    [['外壁の色', 'wallColors', 'wall'], ['屋根の色', 'roofColors', 'roof']].forEach(function (g) {
      body.appendChild(h('div', { class: 'sw-title' }, g[0]));
      body.appendChild(h('div', { class: 'sws', role: 'group', 'aria-label': g[0] }, def.housing[g[1]].map(function (c) {
        return h('button', { type: 'button', class: 'sw op', 'aria-pressed': String(c.id === d[g[2]]), disabled: !linked, dataset: { color: c.id }, onclick: function () { choose('c:' + (g[2] === 'wall' ? c.id : d.wall) + ':' + (g[2] === 'roof' ? c.id : d.roof), ev); } }, h('i', { style: { background: c.hex } }), c.name);
      })));
    });
  }
  function familySheet(c, ev) {
    add(c.body, h('div', { class: 'fam-i' }, I.svg(ev.icon)), para(ev.text, 'sh-text mid'));
    ev.options.forEach(function (o, i) { c.foot.appendChild(op(o.label, i ? 'alt' : 'main', function () { return choose(o.key, ev); })); });
  }

  // 住宅：地域 → 等級 → 色と確認
  function houseSheet(body, foot, ev, priv, keepView) {
    var d = ev.detail;
    if (d.step !== 'design') {
      body.appendChild(h('div', { class: 'cmp' }, U.facts([['現金', U.yen(d.money)]])));
      ev.options.forEach(function (o) {
        if (o.key === 'skip' || o.key === 'back') { foot.appendChild(op(o.label, 'alt', function () { return choose(o.key, ev); })); return; }
        var p = priv.filter(function (x) { return x.key === o.key; })[0], q = (p || o).quote, use = p || o;
        var right = q ? h('span', { class: 'pr2' }, h('small', null, '差引'), U.signed(q.profit)) : '';
        body.appendChild(pickRow({ key: use.key, card: !!p, icon: 'house', title: use.label, text: q ? '点検 ' + U.short(q.maintenance) + '×2・売却 ' + U.short(q.resale) + '・残り ' + U.yen(q.balance) : use.text, why: use.disabled ? use.reason : '', right: right, disabled: use.disabled || !linked, go: function () { return choose(use.key, ev); } }));
      });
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
          return h('button', { type: 'button', class: 'sw op', 'aria-pressed': String(c.id === d[g[2]]), disabled: !linked, dataset: { color: c.id }, onclick: function () { choose('c:' + (g[2] === 'wall' ? c.id : d.wall) + ':' + (g[2] === 'roof' ? c.id : d.roof), ev); } }, h('i', { style: { background: c.hex } }), c.name);
        })));
      });
    }
    body.appendChild(h('div', { class: 'cmp' }, U.facts([['点検（2回分）', U.yen(q.maintenance * 2)], ['ゴールで売却', U.yen(q.resale)], ['差引の損益', U.signed(q.profit), q.profit >= 0 ? 'up' : 'down']])));
    foot.appendChild(priceLine(q));
    priv.forEach(function (o) { foot.appendChild(op(o.label + '（残り ' + U.yen(o.balance) + '）', 'cardopt', function () { return choose(o.key, ev); })); });
    ev.options.forEach(function (o) { foot.appendChild(op(o.key === 'buy' ? 'この家を ' + o.label : o.label, o.key === 'buy' ? 'main' : 'alt', function () { return choose(o.key, ev); }, o.key === 'buy' ? 'confirmBtn' : null, o.disabled)); });
  }
  // 3Dの部品は、家を選ぶ画面で初めて読み込む。使えない端末では簡易図にする
  var libP = null;
  function startPreview(box, o) {
    var alive = true, inner = null;
    preview = { el: box, set: function (x) { Object.assign(o, x); if (inner) inner.set(o); else flat(); }, dispose: function () { alive = false; if (inner) inner.dispose(); } };
    function flat() { J.clear(box); box.appendChild(o.estate ? U.estateSvg(o.estate) : U.houseSvg(o.gradeId, o.wall, o.roof)); }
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

  // ---------- 対戦・全員参加・乾杯（110マス版）：1画面に1つの操作だけを出す ----------
  var sw = null, tap = null, draft = {}, misses = { id: null, seen: 0, mine: 0 };
  function miniSend(k, v, q) {
    var m = state.mini, d = { id: m.id, round: m.round, k: k };
    if (v !== undefined) d.v = v;
    if (q !== undefined) d.q = q;
    return send('player:mini', d);
  }
  function mbtn(label, cls, k, v, id) { return op(label, cls, function () { return miniSend(k, v); }, id); }
  // 受付中につながり直した人は、最初の回なら入れる
  function canEnter(m) { return m.kind === 'group' && !m.reversal && m.round === 1 && m.phase === 'play' && m.ids.indexOf(myId) < 0 && !(me && me.mini && me.mini.passed) && !m.tables && ['highcard', 'poker', 'draw'].indexOf(m.game) < 0; }
  function miniMode() {
    var m = state.mini, x = me && me.mini, by = m.by === myId;
    if (m.phase === 'result' || m.phase === 'reveal') return m.ids.indexOf(myId) >= 0 || (by && m.kind === 'duel') ? m.phase : null;
    if (!x || x.id !== m.id || x.round !== m.round || x.phase !== m.phase) return 'wait';
    if (m.phase === 'pick') return by ? 'pick' : null;
    if (m.phase === 'invite') return x.invited ? (x.answer == null ? 'invite' : 'sent') : by ? 'asking' : null;
    if (m.phase === 'talk') return by ? 'talk' : null;
    if (m.phase === 'intro') return m.ids.indexOf(myId) >= 0 || m.drawer === myId ? 'intro' : null;
    if (m.drawer === myId) return 'drawer';
    if (x.inn) return x.sent ? 'sent' : 'play';
    return canEnter(m) ? 'play' : null;
  }
  function miniSheet() {
    var m = state.mini, x = me && me.mini, mode = miniMode();
    if (misses.id !== m.id) misses = { id: m.id, seen: 0, mine: 0 };
    if (m.miss > misses.seen && m.lastMiss === myId) misses.mine++;
    misses.seen = Math.max(misses.seen, m.miss || 0);
    if (!mode) { hideSheet(); return; }
    if (mode === 'wait') return; // 本人向けの分が届くのを待つ（同時に届く）
    var running = !!(sw && sw.id === m.id && sw.round === m.round) || !!(x && x.running);
    var tapping = tap && tap.id === m.id && tap.round === m.round ? (tap.done ? 'done' : 'run') : '';
    var key = ['mini' + m.id, m.phase, m.round, mode, linked, x && x.q, running, tapping, x && x.dice ? x.dice.join() : '', misses.mine, m.warn, mode === 'pick' ? x.cands.join() : '', mode === 'drawer' ? m.alive.join() : '', m.to, x && x.card ? x.card.join() : '', x && x.cands ? x.cands.join() : ''].join('|');
    if (key === sheetKey) { setText($('#miniDone') || {}, countText(m)); return; }
    var same = sheetKey && sheetKey.split('|')[0] === 'mini' + m.id, screen = same && sheetKey.split('|').slice(1, 4).join() === [m.phase, m.round, mode].join(), keepTop = screen ? ($('#sheet .sh-scroll') || {}).scrollTop : 0, typing = document.activeElement && document.activeElement.id === 'miniText';
    sheetKey = key; clearTimeout(sendTimer); clearTimeout(waitTimer2); dropPreview();
    if (sel.id !== m.id + ':' + m.round) { sel = { id: m.id + ':' + m.round, key: null }; draft = {}; }
    var sh = $('#sheet'), body = h('div', { class: 'sh-scroll mini' }), foot = h('div', { class: 'sh-btns' });
    J.clear(sh); sh.className = 'sheet' + (sheetOpen ? ' in' : '') + ' neutral';
    add(body, h('div', { class: 'mn-top' }, h('span', { class: 'mn-kind' }, P.kindText(m)), P.clockEl(m.endsAt)), h('h2', { class: 'sh-title', id: 'shTitle' }, m.title));
    MINI[mode]({ m: m, x: x, body: body, foot: foot, running: running || !!tapping, tapping: tapping });
    if (m.warn && ['result', 'reveal', 'sent'].indexOf(mode) < 0) body.insertBefore(h('p', { class: 'mn-warn' }, m.warn), body.children[2] || null);
    sh.appendChild(body); sh.appendChild(foot);
    if (mode !== 'result' && mode !== 'reveal') sh.appendChild(peekRow());
    showSheet(!same && !typing);
    if (keepTop) body.scrollTop = keepTop;
    if (typing && $('#miniText')) $('#miniText').focus({ preventScroll: true });
    if (lastSound !== m.id) { if (!first && mode !== 'result') J.Sfx.pop(); lastSound = m.id; }
    if (mode === 'result' && lastSound !== m.id + 'r') { if (!first) J.Sfx.forTone(P.payOf(m, myId) > 0 ? 'good' : P.payOf(m, myId) < 0 ? 'bad' : 'neutral'); lastSound = m.id + 'r'; }
  }
  function countText(m) { return m.phase === 'invite' ? '' : m.done + '／' + m.need + (m.input === 'roll' ? '人が振りました' : m.input === 'tap' ? '人が終わりました' : '人が回答ずみ'); }
  function personRow(id, o) { var p = P.person(state, id); return pickRow(Object.assign({ key: id, title: p.name, text: U.yen(p.money) + (p.job ? '・' + p.job.name : '') }, o)); }
  // 対面の結果などで、だれが相手かを1行で
  function rivals(m) { return m.kind === 'group' || m.kind.indexOf('toast') === 0 ? null : para('相手：' + P.names(state, m.ids.filter(function (id) { return id !== myId; })), 'sh-text mid'); }
  var MINI = {
    intro: function (c) { // 第2版：遊び方を読んで、大画面の「次へ」で始まる
      var m = c.m;
      add(c.body, para(m.how, 'sh-text'), P.topicView(m), rivals(m), m.drawer === myId ? para('あなたが絵を描きます', 'sh-text mid') : null, para('大画面の「次へ」で始まります', 'sh-auto'));
      if (c.x.inn) add(c.foot, mbtn('パス', 'alt', 'pass'));
    },
    pick: function (c) {
      var m = c.m, x = c.x, l = (sel.key || '').split(',').filter(function (id) { return x.cands.indexOf(id) >= 0; }), two = x.max > 1;
      add(c.body, para(m.how, 'sh-note'), para(P.prizeText(m) + '。所持金より多くは払いません', 'sh-note'), h('h3', { class: 'sub' }, two ? '相手を選ぶ（2人まで）' : '相手を選ぶ'));
      x.cands.forEach(function (id) {
        var on = l.indexOf(id) >= 0;
        c.body.appendChild(personRow(id, { on: on, disabled: !linked, fn: function () { sel.key = (on ? l.filter(function (q) { return q !== id; }) : two ? l.concat(id).slice(-2) : [id]).join(','); redraw(); } }));
      });
      add(c.foot, op(l.length ? P.names(state, l) + 'に申し込む' : '相手を選んでください', 'main', function () { return miniSend('pick', l); }, 'confirmBtn', !l.length), mbtn('対戦しない', 'alt', 'end'));
    },
    asking: function (c) {
      add(c.body, para(P.names(state, c.m.invited.map(function (q) { return q.id; })) + 'の返事を待っています'));
      add(c.foot, mbtn('申し込みを取り消す', 'alt', 'end'));
    },
    invite: function (c) {
      var m = c.m;
      add(c.body, para(P.person(state, m.by).name + 'さんから、対戦の申し込み', 'sh-text'), para(m.how, 'sh-note'), h('div', { class: 'cmp' }, U.facts([['勝つと', U.signed(m.stake * (m.invited.length)), 'up'], ['負けると', U.signed(-m.stake), 'down']])), para('参加は自由です。所持金より多くは払いません', 'sh-note'));
      add(c.foot, mbtn('参加する', 'main', 'join'), c.x.counter ? mbtn('「カウンターカード」で断る', 'cardopt', 'counter') : null, mbtn('パス', 'alt', 'pass'));
    },
    talk: function (c) {
      add(c.body, P.topicView(c.m), para('話せる範囲でかまいません。ほかの人の名前や、言いたくないことは話さなくて大丈夫です', 'sh-note'));
      add(c.foot, mbtn('話し終わった', 'main', 'done'), mbtn('別のお題にする', 'alt', 'topic'), mbtn('今回は話さない', 'alt', 'pass'));
    },
    drawer: function (c) {
      add(c.body, h('div', { class: 'pu-topic' }, h('small', null, 'あなたにだけ見えるお題'), h('b', null, c.x.secret)), para('紙に絵を描いて、みんなに見せよう。声で当てた人がいたら、その人を押します', 'sh-note'));
      c.m.alive.forEach(function (id) { c.body.appendChild(personRow(id, { text: '', right: '正解', go: function () { return miniSend('hit', id); } })); });
      add(c.foot, mbtn('正解なしで終える', 'alt', 'pass'));
    },
    sent: function (c) {
      var m = c.m;
      add(c.body, h('div', { class: 'mn-ok' }, h('i', null, I.svg('check')), h('b', null, m.phase === 'invite' ? '返事をしました' : c.x.dice ? '合計 ' + (c.x.dice[0] + c.x.dice[1]) : m.input === 'tap' && m.phase === 'play' ? c.x.value + '回！' : '出しました')), c.x.dice ? h('div', { class: 'mn-one' }, P.dice(c.x.dice, 'in')) : null, c.x.card ? h('div', { class: 'mn-one' }, P.deck(c.x.card)) : null,
        h('p', { class: 'sh-text mid', id: 'miniDone' }, countText(m)), para(m.free && m.kind.indexOf('toast') === 0 ? '大画面の「次へ」で先へ進みます' : m.input === 'fight' && m.free ? '全員の選択がそろったら勝負します' : 'そろうと、大画面に結果が出ます', 'sh-auto'));
    },
    reveal: function (c) { add(c.body, h('div', { class: 'mn-rv' }, P.reveal(state, c.m, myId)), c.m.warn ? h('p', { class: 'sh-text mid' }, c.m.warn) : null); },
    result: function (c) {
      var m = c.m, a = P.payOf(m, myId);
      add(c.body, h('p', { class: 'mn-head' }, P.headline(state, m, myId)), a ? big('', U.signed(a), 'mid ' + (a > 0 ? 'plus' : 'minus')) : null, m.result.text ? h('p', { class: 'sh-text mid' }, m.result.text) : null, m.reveal ? h('div', { class: 'mn-rv' }, P.reveal(state, m, myId)) : null);
    },
    play: function (c) {
      var m = c.m, G = PLAY[m.phase === 'vote' ? 'rate' : m.input];
      add(c.body, para(m.how, 'sh-note'), m.phase === 'vote' ? null : P.topicView(m), rivals(m));
      G(c);
      if ((c.x.canPass || !c.x.inn) && m.input !== 'toast' && !c.running) c.foot.appendChild(mbtn('パス', 'alt', 'pass'));
    }
  };
  var three = function (send) { return h('div', { class: 'mn-3' }, ['g', 'c', 'p'].map(function (k) { return h('button', { type: 'button', class: 'op mn-h', disabled: !linked, dataset: { key: k }, onclick: function (e) { sendOnce(e.currentTarget, function () { return send(k); }); } }, I.svg(P.HAND[k][0]), P.HAND[k][1]); })); };
  var once = '出したあとは変えられません';
  function textField(c, max, hint, label, kind) {
    var i = h('input', { id: 'miniText', maxlength: max, autocomplete: 'off', enterkeyhint: 'send', placeholder: hint, 'aria-label': hint }), b;
    i.value = draft.text || '';
    var go = function () { var v = i.value.trim(); if (!v) { toast('答えを入れてください', true); i.focus(); return; } sendOnce(b, function () { var ok = miniSend(kind, v); if (ok && kind === 'guess') draft.text = ''; return ok; }); };
    i.addEventListener('input', function () { draft.text = i.value; });
    i.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(); } });
    b = h('button', { type: 'button', class: 'op main', id: 'confirmBtn', disabled: !linked, onclick: go }, label);
    add(c.body, i); add(c.foot, b);
  }
  function pair(l) { var v = versus(l); v.classList.add('pair'); return v; }
  var PLAY = {
    janken: function (c) { add(c.body, three(function (k) { return miniSend('v', k); }), para(once, 'sh-auto')); },
    text: function (c) { textField(c, 20, '答え（20文字まで）', 'この答えで出す', 'v'); add(c.body, para(once, 'sh-auto')); },
    number: function (c) {
      var g = h('div', { class: 'mn-num', role: 'group', 'aria-label': '1〜30の数字' }), n = Number(sel.key) || 0;
      for (var i = 1; i <= 30; i++) (function (v) { g.appendChild(h('button', { type: 'button', 'aria-pressed': String(v === n), disabled: !linked, dataset: { key: v }, onclick: function () { sel.key = String(v); redraw(); } }, String(v))); })(i);
      add(c.body, g); add(c.foot, op(n ? n + ' で出す' : '数字を選んでください', 'main', function () { return miniSend('v', n); }, 'confirmBtn', !n));
    },
    binary: function (c) {
      c.body.querySelector('.pu-two').remove();
      add(c.body, pair(c.m.topic.map(function (t, i) { return { key: String(i), title: t, go: function () { return miniSend('v', i); } }; })), para('どちらを選んだかは、ほかの人には出ません。' + once, 'sh-auto'));
    },
    // 10秒ぴったり。はじめの3秒（watchShowMs）だけ数字を見せ、そこからは「？？」。前の版の部屋は、はじめから数字なし
    watch: function (c) {
      var m = c.m, show = m.watchShowMs || 0;
      if (!c.running) { add(c.foot, op('スタート', 'main', function () { var ok = miniSend('start'); if (ok) { sw = { id: m.id, round: m.round, t: performance.now() }; setTimeout(redraw, 0); } return ok; }, 'swStart')); add(c.body, para(show ? 'スタートを押すと計りはじめます' : 'スタートを押すと計りはじめます。時間は表示されません', 'sh-note')); return; }
      var b = h('button', { type: 'button', class: 'op mn-stop', id: 'swStop', disabled: !linked }, '止める');
      b.addEventListener('pointerdown', stop); b.addEventListener('click', stop);
      function stop(e) { // 指が触れた瞬間に止める。計りはじめた画面を開き直していたら、サーバーが計った時間を使う
        e.preventDefault(); if (b.disabled || !(c.x.running || sw)) return;
        var v = sw && sw.id === m.id && sw.round === m.round ? Math.round(performance.now() - sw.t) : 0;
        if (miniSend('stop', v)) { b.disabled = true; b.textContent = '止めました'; }
      }
      var own = sw && sw.id === m.id && sw.round === m.round ? sw : null, num = show ? h('div', { class: 'mn-clock', id: 'swNum', 'aria-hidden': 'true' }, '？？') : null;
      add(c.body, h('div', { class: 'mn-watch' }, h('div', null, num, h('p', { class: 'sh-text mid' }, '10秒だと思ったら押す')), b));
      if (num && own) (function tick() { // 画面を作り直しても、同じスタートから数える。開き直したあとは「？？」のまま
        var t = performance.now() - own.t, on = t < show; num.textContent = on ? (Math.floor(t / 10) / 100).toFixed(2) : '？？'; num.classList.toggle('off', !on);
        if (on && !b.disabled) requestAnimationFrame(function () { if (document.contains(num)) tick(); });
      })();
    },
    roll: function (c) { add(c.body, h('div', { class: 'mn-one' }, P.dice(null))); add(c.foot, mbtn('サイコロを振る', 'main', 'roll', undefined, 'rollBtn')); },
    // 5秒連打。数えるのも計るのも画面の外側の変数なので、途中で通信が切れて画面を作り直しても続きから数える
    tap: function (c) {
      var m = c.m, mine = tap && tap.id === m.id && tap.round === m.round ? tap : null;
      if (!mine) {
        add(c.body, para('5秒たつと、自動で終わります', 'sh-note'));
        add(c.foot, op('スタート', 'main', function () {
          if (!miniSend('start')) return false;
          var t = tap = { id: m.id, round: m.round, n: 0, done: false };
          setTimeout(function () { t.done = true; if (tap === t && state && state.stage === 'mini') redraw(); }, 5000); setTimeout(redraw, 0); return true;
        }, 'tapStart')); return;
      }
      if (mine.done) { // 送れていなければ、つながったときにここをもう一度通る
        add(c.body, h('p', { class: 'mn-head' }, mine.n + '回！')); add(c.foot, op('結果を送る', 'main', function () { return miniSend('stop', mine.n); }, 'tapSend'));
        if (linked) setTimeout(function () { if (tap === mine) miniSend('stop', mine.n); }, 0); return;
      }
      var b = h('button', { type: 'button', class: 'op mn-stop mn-tap', id: 'tapBtn', 'aria-label': '連打する' }, String(mine.n)), hit = function () { if (!mine.done) b.textContent = String(++mine.n); };
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); hit(); }); b.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); hit(); } });
      add(c.body, h('p', { class: 'sh-text mid' }, '連打！'), b);
    },
    atodashi: function (c) {
      var x = c.x; if (!x.quiz) return;
      add(c.body, h('div', { class: 'mn-quiz' }, h('span', null, (x.q + 1) + '／' + x.of + '問目'), P.hand(x.quiz[0]), h('b', { class: 'q-' + x.quiz[1] }, { win: '勝つ手を出す', lose: '負ける手を出す', draw: 'あいこにする' }[x.quiz[1]])), three(function (k) { return miniSend('v', k, x.q); }));
    },
    open: function (c) { add(c.body, h('div', { class: 'mn-one' }, P.deck(null))); add(c.foot, mbtn('カードをめくる', 'main', 'open')); },
    fight: function (c) {
      add(c.body, h('h3', { class: 'sub' }, 'ほかの人のカード（あなたのカードは見えません）'), h('div', { class: 'pu-cards' }, c.x.cards.map(function (q) { return h('div', null, P.deck(q.card), P.who(state, q.id)); })));
      add(c.foot, mbtn('勝負する', 'main', 'v', 'fight'), c.m.free ? op(c.x.canSwap ? 'カードを変更する' : 'カードの変更は使いました', 'alt', function () { return miniSend('v', 'swap'); }, 'swapBtn', !c.x.canSwap) : mbtn('降りる', 'alt', 'v', 'fold'));
    },
    updown: function (c) {
      add(c.body, h('div', { class: 'mn-one' }, P.deck(c.m.card)), h('p', { class: 'sh-text mid' }, '次のカードは、これより上？ 下？（' + (c.m.redo ? '決着の1回' : c.m.round + '／3回目') + '）'), pair([['up', '上'], ['down', '下']].map(function (o) { return { key: o[0], title: o[1], go: function () { return miniSend('v', o[0]); } }; })));
    },
    person: function (c) {
      var on = c.x.cands && c.x.cands.indexOf(sel.key) >= 0 ? sel.key : null;
      (c.x.cands || []).forEach(function (id) { c.body.appendChild(personRow(id, { text: '', on: id === on, disabled: !linked, fn: function () { sel.key = id; redraw(); } })); });
      add(c.foot, op(on ? P.person(state, on).name + 'さんに投票する' : '1人を選んでください', 'main', function () { return miniSend('v', on); }, 'confirmBtn', !on));
    },
    count: function (c) {
      var n = draft.n || 0, out = h('b', { role: 'status' }, n + '個'), step = function (d) { return function () { n = draft.n = Math.max(0, Math.min(60, n + d)); out.textContent = n + '個'; }; };
      add(c.body, h('div', { class: 'mn-step' }, h('button', { type: 'button', 'aria-label': '1つ減らす', onclick: step(-1) }, I.svg('minus')), out, h('button', { type: 'button', 'aria-label': '1つ増やす', onclick: step(1) }, I.svg('plus'))), para('同じ言葉は1つに数えます', 'sh-auto'));
      add(c.foot, op('この数で出す', 'main', function () { return miniSend('v', draft.n || 0); }, 'confirmBtn'));
    },
    rate: function (c) { def.party.reward.talk.forEach(function (r) { c.body.appendChild(pickRow({ key: r.key, title: r.name, right: U.signed(r.amount), disabled: !linked, go: function () { return miniSend('v', r.key); } })); }); },
    claim: function (c) { add(c.body, para('終わったら、結果を選んでください。全員の答えがそろうと決まります', 'sh-note')); add(c.foot, mbtn('勝った', 'main', 'v', 'win'), mbtn('負けた', 'alt', 'v', 'lose'), mbtn('引き分け', 'alt', 'v', 'draw')); },
    out: function (c) { add(c.body, para('残っている人：' + c.m.alive.length + '人', 'sh-text mid')); add(c.foot, mbtn('言えなかった・かぶった', 'main', 'out')); },
    guess: function (c) { add(c.body, para(P.person(state, c.m.drawer).name + 'さんの絵を当てよう', 'sh-text mid'), misses.mine ? h('p', { class: 'mn-warn' }, 'ちがいます。もう一度どうぞ') : null); textField(c, 20, '答え', '答える', 'guess'); },
    toast: function (c) {
      var m = c.m, l = c.x.cands || [];
      if (m.kind === 'toast' && m.by === myId && l.length > 1) l.forEach(function (id) { c.body.appendChild(personRow(id, { text: '', on: m.to === id, disabled: !linked, fn: function () { miniSend('to', id); } })); });
      else if (m.to) add(c.body, para('相手：' + P.names(state, [m.to], myId), 'sh-text mid'));
      add(c.foot, mbtn('乾杯・完了', 'main', 'done'), mbtn('パス', 'alt', 'pass'));
    }
  };

  // ---- カードを使う途中・出費・カウンター・もう一回（110マス版） ----
  function useSheet(c, ev, title) {
    var S = c.secret.use || {}, steps = c.priv.length && c.priv[0].key.indexOf('n:') === 0;
    title.textContent = S.card || ev.title;
    add(c.body, h('div', { class: 'mn-use' }, S.iconKey ? h('i', null, I.svg(S.iconKey)) : null, h('b', null, S.text || '')));
    if (steps) c.body.appendChild(h('div', { class: 'mn-num six' }, c.priv.map(function (o) { return op(o.key.slice(2), 'main', function () { return choose(o.key, ev); }); })));
    else c.priv.forEach(function (o) { c.body.appendChild(pickRow({ key: o.key, icon: o.iconKey, title: o.label, text: o.playerId ? U.yen(o.money) + '・手札' + o.cards + '枚・' + o.no + 'マス目' : '', disabled: !linked, go: function () { return choose(o.key, ev); } })); });
    ev.options.forEach(function (o) { c.foot.appendChild(op(o.label, 'alt', function () { return choose(o.key, ev); })); });
  }
  function reactSheet(c, ev, title) {
    if (ev.kind === 'counter') title.textContent = ev.text; else if (ev.kind === 'loss') add(c.body, para(ev.text)); else title.textContent = '「もう一回カード」を使う？';
    c.priv.forEach(function (o) {
      var card = me.hand.filter(function (x) { return o.cardIid ? x.iid === o.cardIid : x.id === 'C09'; })[0]; if (!card) return;
      c.body.appendChild(paper(card, card.text, op('使って' + o.label.replace(/^「.*?」で\s*/, ''), 'main', function () { return choose(o.key, ev); })));
    });
    ev.options.forEach(function (o) { c.foot.appendChild(op(o.label, 'alt', function () { return choose(o.key, ev); }, null, o.disabled)); });
  }

  // ---------- 退出する：確認してから本人の要求として送り、サーバーが受け取ってから席の記録を消す ----------
  var leaving = null;
  function leaveOpen() { if (!joined || !state) return; leaving = { reqId: 'lv' + J.randomId(10), busy: false }; setText($('#lvMsg'), ''); lvBusy(false); $('#leaveBox').hidden = false; syncInert(); $('#lvNo').focus(); }
  function leaveClose() { if (leaving && leaving.busy) return; leaving = null; $('#leaveBox').hidden = true; syncInert(); $('#btnLeave').focus({ preventScroll: true }); }
  function lvBusy(on) { if (leaving) leaving.busy = on; $('#lvYes').disabled = $('#lvNo').disabled = on; setText($('#lvYes'), on ? '退出しています…' : '退出する'); }
  function leaveNow() {
    var L = leaving; if (!L || L.busy) return;
    var fail = function () { if (leaving !== L) return; lvBusy(false); setText($('#lvMsg'), '通信できませんでした。まだ退出していません。もう一度押してください'); };
    if (!socket.connected) { fail(); J.relink(socket); return; }
    setText($('#lvMsg'), ''); lvBusy(true);
    socket.timeout(8000).emit('player:leave', { code: joined, pid: pid, gameId: state && state.gameId, reqId: L.reqId }, function (err, res) {
      if (leaving !== L) return;
      if (err || !res) { fail(); J.relink(socket); return; }
      if (!res.ok && !res.gone) { lvBusy(false); setText($('#lvMsg'), res.error || '退出できませんでした'); return; }
      seatOut('退出しました。別のゲームに参加できます');
    });
  }
  // この部屋の席の記録を消して、参加画面へ戻る
  function seatOut(msg) {
    clearTimeout(retryTimer); clearTimeout(quietTimer);
    leaving = null; $('#leaveBox').hidden = true;
    joined = null; linked = false; state = null; me = null; lastNote = null; sw = null; tap = null; wasOff = false; dropMap();
    J.store.del('jg_joined'); J.store.del('jg_ui'); J.store.del('jg_turn');
    try { history.replaceState(null, '', location.pathname); } catch (e) { /* noop */ }
    urlRoom = ''; $('#roomInput').value = ''; showScreen('join'); askRoom(); syncInert(); showError(msg); connView();
  }
  $('#btnLeave').addEventListener('click', leaveOpen);
  $('#lvNo').addEventListener('click', leaveClose);
  $('#lvYes').addEventListener('click', leaveNow);
  $('#leaveBox').addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); leaveClose(); } });
  socket.on('left', function (d) { if (joined && d && d.code === joined) seatOut('このゲームから退出しました'); });
  socket.on('room:ended', function (d) { if (joined && d && d.code === joined) seatOut('この部屋は終わりました。大画面の新しいQRから参加してください'); });

  // ---------- 閲覧（いつでも開ける。ゲームは止まらず、選びかけの内容も残る） ----------
  each(document.querySelectorAll('[data-view]'), function (b) { b.addEventListener('click', function () { openView(b.dataset.view); }); });
  $('#me').addEventListener('click', function () { openView('status'); });
  $('#vwClose').addEventListener('click', closeView);
  $('#vwTurn').addEventListener('click', closeView);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && view) closeView(); });
  var viewBack = null;
  function openView(v) {
    if (!state) return;
    if (!view) viewBack = document.activeElement;
    view = v; armedCard = null; viewKey = null;
    $('#viewer').hidden = false; renderView(false); $('#vwBody').scrollTop = 0;
    syncInert(); $('#viewer').focus({ preventScroll: true });
    saveUi();
  }
  function closeView() {
    if (!view) return;
    view = null; armedCard = null; viewKey = null; $('#viewer').hidden = true;
    syncInert();
    var to = sheetOpen ? $('#sheet') : viewBack && document.contains(viewBack) ? viewBack : null;
    if (to) to.focus({ preventScroll: true });
    if (joined) saveUi();
  }
  var viewKey = null;
  function renderView(keep) {
    if (!view || !state) return;
    each(document.querySelectorAll('.vw-tabs button'), function (b) { b.setAttribute('aria-selected', String(b.dataset.view === view)); });
    // 自分の番になっても閉じない。戻るボタンだけを出す
    var act = state.event && state.event.actorId === myId, turn = state.phase === 'playing' && (act ? ['choice', 'event', 'await_spin'].indexOf(state.stage) >= 0 : state.currentId === myId && state.stage === 'await_spin');
    var game = P.needs(state, me, myId), t = $('#vwTurn'); t.hidden = !turn && !game; setText(t, game ? '「' + state.mini.title + '」に戻る' : act ? '選択に戻る' : 'あなたの番です。ルーレットへ');
    var p = mine(); if (!p) return;
    $('#vwBody').hidden = view === 'map'; $('#vwMap').hidden = view !== 'map';
    if (view === 'map') return mapView();
    var key = JSON.stringify([view, p, me, armedCard, linked, !!def, state.market, state.players.map(function (x) { return x.connected + x.name + x.goaled; })]);
    if (keep && key === viewKey) return;
    viewKey = key;
    var b = $('#vwBody'), top = b.scrollTop;
    J.clear(b);
    (view === 'hand' ? handView : statusView)(b, p);
    b.scrollTop = keep ? top : 0;
  }
  function box(title) { return h.apply(null, ['section', { class: 'box' }, h('h3', null, title)].concat([].slice.call(arguments, 1))); }
  var INS = { active: '契約中', used: '使用済み', none: '未加入' };
  function statusView(b, p) {
    var c = p.career, a = (me && me.assets) || p.assets, full = !!a.insurance, hidden = full && a.treasures.some(function (t) { return t.price == null; });
    var owned = p.house && !p.house.sold;
    b.appendChild(box('資産', U.facts([
      ['現金', U.yen(p.money), 'strong'],
      a.properties ? (a.house ? ['住まい（基準）', U.yen(a.house)] : a.properties.length ? ['住まい', '売却済み'] : ['住まい', 'なし']) : owned || full ? ['住宅', owned ? U.yen(a.house) : p.house ? '売却済み' : 'なし'] : null,
      full ? ['お宝', !a.treasures.length ? 'なし' : hidden ? a.treasures.length + '個（値段はゴールで鑑定）' : U.yen(a.treasure)] : null,
      full ? ['株', a.shares ? U.yen(a.stock) + '（' + a.shares + '株）' : 'なし'] : null,
      a.due ? ['残りの点検費', U.signed(-a.due), 'down'] : null,
      a.debt ? ['約束手形（' + a.notes + '枚）', U.signed(-a.debt), 'down'] : null,
      [p.goaled && a.properties ? '最終資産（確定）' : '純資産の見込み', U.yen(a.estimate), 'strong total'],
      a.properties && a.high > a.low && !p.goaled ? ['査定による幅', U.yen(a.low) + '〜' + U.yen(a.high)] : null]),
      p.goaled && a.properties ? null : h('p', { class: 'note' }, 'これからの給料・イベント・着順ボーナス' + (hidden ? '・お宝の鑑定額' : '') + 'は含みません')));
    (a.properties || []).forEach(function (x) { b.appendChild(propertyBox(p, x)); });
    if (def && def.party && state.phase !== 'over') b.appendChild(partyBox(p));
    var fam = familyRows(p); if (fam) b.appendChild(box('家族', U.facts(fam)));
    if (full) {
      b.appendChild(box('保険', h('ul', { class: 'ins' }, a.insurance.map(function (x) { return h('li', { class: x.state }, h('span', null, x.name), h('b', null, INS[x.state])); }))));
      if (a.treasures.length) b.appendChild(box('お宝', a.treasures.map(function (t) { return h('div', { class: 'paper sm' }, h('span', { class: 'pa' }, I.svg(t.iconKey)), h('div', null, hidden ? null : h('small', { class: 'rar' }, t.rare ? '一点もの' : '限定品'), h('b', null, t.name), hidden ? null : h('p', null, 'ゴールで ' + U.yen(t.price)))); })));
      var m = state.market;
      if (m && (a.shares || a.realized || m.history.length > 1)) b.appendChild(box('株（' + m.name + '）', h('div', { class: 'price' }, h('div', null, h('span', null, '今の株価'), h('b', null, U.yen(m.price)), m.last ? U.move(m.last.delta) : null), U.spark(m.history, 130, 52)),
        U.facts([['持ち株', a.shares + '株'], a.shares ? ['評価額', U.yen(a.stock)] : null, a.shares ? ['買った金額', U.yen(a.cost)] : null, a.shares ? ['評価損益', U.signed(a.gain), a.gain < 0 ? 'down' : a.gain ? 'up' : ''] : null, a.realized ? ['売って確定した損益', U.signed(a.realized), a.realized < 0 ? 'down' : 'up'] : null])));
    }
    if (p.job) {
      b.appendChild(U.jobCard(p.job, { after: p.job.salary, used: p.job.used }));
      b.appendChild(box('キャリア',
        h('div', { class: 'steps', role: 'img', 'aria-label': '今の段階は' + c.stageName }, ['新卒', '若手', '中堅', 'ベテラン'].map(function (n, i) { return h('span', { class: i < c.stage ? 'done' : i === c.stage ? 'now' : '' }, n); })),
        U.facts([['段階の加算', U.signed(c.stageAdd)], ['昇給', U.signed(c.raise) + '（上限 ' + U.signed(c.raiseCap) + '）'], ['資格', c.license ? '取得済み' : 'なし'], c.track ? ['起業・副業・独立', c.track.name + (c.track.ended || c.track.left === 0 ? '（終了）' : c.track.left ? '（あと' + c.track.left + '回）' : '')] : null, p.job.ready ? ['次の給料', '2倍になります', 'up'] : null, ['残りの給料日', c.paysLeft + '回'], p.lastPay ? ['直近の給料', U.signed(p.lastPay.total) + (p.lastPay.roll ? '（出目 ' + p.lastPay.roll + '）' : '')] : null])));
    }
    if (p.house && def && !a.properties) {
      var hs = p.house, r = def.housing.regions.filter(function (x) { return x.id === hs.regionId; })[0], g = def.housing.grades.filter(function (x) { return x.id === hs.gradeId; })[0];
      b.appendChild(box(r.name + 'の家' + (hs.sold ? '（売却済み）' : ''), h('div', { style: { height: '120px' } }, U.houseSvg(hs.gradeId, U.colorOf(def, 'wallColors', hs.wall).hex, U.colorOf(def, 'roofColors', hs.roof).hex)),
        U.facts([['大きさ', g.name], ['購入額', U.yen(hs.pricePaid)], ['点検費', U.yen(hs.maintenance) + ' × 2回'], ['ゴールで売却', U.yen(hs.resale)]])));
    }
  }
  // 110マス版：順位の決まり方・次の給料・効いているカード
  function partyBox(p) {
    var e = p.effects || {}, on = [e.double ? '次の収入マスが2倍' : '', e.settle ? '次の決算で ' + U.signed(def.party.reward.settleBonus) : ''].filter(Boolean);
    return box('いまの状況', U.facts([['年代', p.ageLabel + '（' + p.no + '／' + def.tiles.length + 'マス目）'], state.endsAt ? ['ゲームの残り時間', P.remain(state).replace(/^残り/, '')] : null,
      p.job ? ['給料', p.salaryPaid + '／3回 受け取りずみ'] : null, p.job && p.nextPay != null ? ['次の給料', p.nextPay <= 1 ? '次の自分の番' : 'あと' + p.nextPay + '回目の自分の番'] : null, on.length ? ['カードの効果', on.join('・')] : null]),
      h('p', { class: 'note' }, '順位は、終わったときの現金だけで決まります。家や株は、ゴールして現金にした分だけが入ります'));
  }
  function propertyBox(p, x) {
    var own = p.properties && p.properties[x.slot], pic = own && x.type === 'house' && def ? U.houseSvg(own.gradeId, U.colorOf(def, 'wallColors', own.wall).hex, U.colorOf(def, 'roofColors', own.roof).hex) : x.type === 'house' ? null : U.estateSvg(x.id);
    return box(U.SLOT[x.slot] + (x.sold ? '（売却済み）' : ''), pic ? h('div', { style: { height: '104px' } }, pic) : null,
      U.facts([['種類', x.name], ['地域', x.place], ['購入額', U.yen(x.pricePaid)], ['基準査定額', U.yen(x.base)], x.appraisal ? ['査定（出目 ' + x.appraisal.roll + '）', U.pct(x.appraisal.pct) + ' → ' + U.yen(x.appraisal.value), 'strong'] : ['ゴールの査定', U.yen(x.low) + '〜' + U.yen(x.high)], x.sold || (def && def.party) ? null : ['残りの点検費', x.checks ? U.yen(x.maintenance) + ' × ' + x.checks + '回' : 'なし']]));
  }
  // 家族の欄は、変化があったときだけ出す
  function familyRows(p) {
    var f = p.family; if (!f || (f.relationship === 'single' && !f.kids)) return null;
    return [f.relationship === 'single' ? null : [{ met: '友人', partner: '交際中', married: '結婚' }[f.relationship], { met: '気の合う人がいる', partner: 'パートナーと一緒', married: 'パートナーと一緒' }[f.relationship]], f.kids ? ['子ども', f.kids + '人'] : null];
  }
  function handView(b) {
    if (!me) return;
    if (!me.hand.length) b.appendChild(h('div', { class: 'empty2' }, '手札はありません'));
    me.hand.forEach(function (c) {
      var extra = [h('div', { class: 'hstate' }, linked ? c.reason : '切断中は使えません')];
      if (c.inPrompt) extra.push(h('div', { class: 'hbtns' }, h('button', { class: 'main', onclick: closeView }, '選択に戻って使う')));
      else if (c.usable && linked) {
        if (armedCard !== c.iid) extra.push(h('div', { class: 'hbtns' }, h('button', { class: 'main', onclick: function () { armedCard = c.iid; renderView(true); } }, 'このカードを使う')));
        else if (c.needsTarget) {
          extra.push(h('div', { class: 'hstate' }, 'だれをさそう？'));
          extra.push(h('div', { class: 'hbtns' }, state.players.filter(function (q) { return q.id !== myId && !q.goaled && q.connected; }).map(function (q) { return op(q.name + 'さん', 'main', function () { return use(c, q.id); }); }), h('button', { class: 'alt', onclick: cancel }, 'やめる')));
        } else extra.push(h('div', { class: 'hbtns' }, op('使う', 'main', function () { return use(c); }), h('button', { class: 'alt', onclick: cancel }, 'やめる')));
      }
      b.appendChild(U.handCard(c, extra));
    });
    if (me.hand.length) b.appendChild(h('p', { class: 'note' }, 'カードは1回の番に1枚まで使えます'));
  }
  function cancel() { armedCard = null; renderView(true); }
  function use(c, target) { var ok = send('player:card', { iid: c.iid, target: target }); if (ok) { armedCard = null; closeView(); } return ok; }

  // ---------- 全体マップ（2D。開いたときに初めて読み込む。サーバーには何も送らない） ----------
  var map = null, mapP = null, mapKey = null;
  function dropMap() { if (map) map.dispose(); map = null; mapKey = null; J.clear($('#vwMap')); }
  function mapView() {
    var el = $('#vwMap'), key = state.code + ':' + defKey;
    if (map && mapKey !== key) dropMap();
    if (!def) { if (!el.childNodes.length) el.appendChild(h('div', { class: 'empty2' }, '地図を準備しています')); return; }
    if (map) { map.update({ state: state, me: me, myId: myId, linked: linked && socket.connected }); return; }
    if (!el.childNodes.length) el.appendChild(h('div', { class: 'empty2' }, '地図を準備しています'));
    mapP = mapP || new Promise(function (ok, ng) { var s = document.createElement('script'); s.src = '/dist/map2d.js'; s.onload = ok; s.onerror = function () { mapP = null; ng(); }; document.head.appendChild(s); });
    mapP.then(function () {
      if (map || view !== 'map' || !state || !def) return;
      J.clear(el); mapKey = state.code + ':' + defKey;
      map = window.JGMap.create(el, { def: def, h: h, icons: I });
      window.__jgmap = map;
      map.update({ state: state, me: me, myId: myId, linked: linked && socket.connected });
    }).catch(function () { J.clear(el).appendChild(h('div', { class: 'empty2' }, '地図を読み込めませんでした。もう一度開いてください')); });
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
      box.appendChild(h('div', { class: 'my-rank' }, 'あなたは', h('b', null, m.rank + '位'), m.rank === 1 ? '優勝おめでとう' : 'おつかれさまでした'));
      box.appendChild(h('div', { class: 'my-money' }, J.money(m.money)));
      if (m.result) box.appendChild(h('div', { class: 'my-break' }, U.facts(U.resultRows(m.result).concat([['最終資産', J.money(m.money), 'strong']])), m.result.appraised ? U.treasures(m.result.appraised) : null));
    } else box.appendChild(h('div', { class: 'my-rank' }, '結果発表'));
    var list = h('div', { class: 'rlist' });
    state.ranking.forEach(function (r) {
      list.appendChild(h('div', { class: 'rrow' + (r.id === myId ? ' me' : '') }, h('div', { class: 'rk' }, r.rank + '位'), h('span', { class: 'pcar' }, J.car(J.findPlayer(state, r.id) || r)), h('div', { class: 'rn' }, r.name, h('small', null, r.job + (r.finishOrder ? '・' + r.finishOrder + '着' : ''))), h('div', { class: 'rm' + (r.money < 0 ? ' minus' : '') }, J.money(r.money))));
    });
    if (state.endReason && mine()) { var A = me && me.assets, rest = A && !m.goaled ? (A.house || 0) + (A.treasure || 0) + (A.stock || 0) : 0, un = A && !m.goaled && A.treasures ? A.treasures.filter(function (t) { return t.price == null; }).length : 0; if (rest || un || (A && A.debt)) box.insertBefore(h('div', { class: 'my-break' }, U.facts([rest ? ['現金にしていない家・株', U.yen(rest)] : null, un ? ['鑑定していないお宝', un + '個'] : null, A.debt ? ['約束手形', U.signed(-A.debt), 'down'] : null]), h('p', { class: 'note' }, '参考です。順位には入りません')), null); }
    box.appendChild(list);
    box.appendChild(h('div', { class: 'wait' }, '次のゲームは大画面から始まります'));
    box.hidden = false;
    if (!first) J.Sfx.fanfare();
  }
  connView();
})();
