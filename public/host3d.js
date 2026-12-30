/* 大画面（鎌倉の3D盤面） */
(function () {
  'use strict';
  var J = window.JG, U = window.LifeUI, P = window.PartyUI, I = window.JGIcons, h = J.h, $ = J.$;
  var BOARDS = ['kamakura-110-party-v2', 'kamakura-110-party-v1', 'kamakura-86-v4', 'kamakura-82-v3', 'kamakura-72-v2', 'kamakura-72-v1']; // 先頭が標準
  var params = new URLSearchParams(location.search);
  var wantBoard = BOARDS.indexOf(params.get('board')) >= 0 ? params.get('board') : BOARDS[0]; // 新しく作る部屋の盤面（旧盤面は ?board=kamakura-72-v2 など）
  var socket = J.wire(io({ reconnectionDelayMax: 4000, auth: { delta: 1 } }));
  var code = params.get('room');
  code = code ? code.toUpperCase() : null;
  var state = null, prev = null, first = true;
  var joinUrl = '';
  var wheel = new J.Wheel($('#wheelBox'));
  wheel.onTick = function () { J.Sfx.tick(); };
  var lastEventKey = null, lastToastId = null, toastTimer = null, resultKey = null;
  var def = null, L = null, view = null, mini = null, bigMap = null, fallback = null;
  var ZONES = {};
  var seenFx = null, fxQueue = [], fxBusy = false, housePrev = null, resultTimer = null;
  var still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var quality = params.get('q') || J.store.get('jg_quality') || 'high', qualityFixed = !!(params.get('q') || J.store.get('jg_quality'));

  window.__jg = { get state() { return state; }, wheel: wheel, get view() { return view; }, kick: function (id) { socket.emit('host:kick', { pid: id }); } };

  // ---------- 盤面データと3D ----------
  // 部屋の盤面が分かってから読み込む（前の部屋が旧盤面なら、旧盤面のまま表示する）
  var loading = null, online = false, waitTimer = null, waited = null;
  function load(id) {
    if (loading) { if (loading !== id) location.reload(); return; }
    loading = id;
    fetch('/shared/boards/' + id + '.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(start)
      .catch(function (e) { console.error(e); var el = $('#k3dError'); el.textContent = '盤面データを読み込めませんでした。再読み込みしてください'; el.hidden = false; });
  }
  function start(d) {
    def = d;
    (def.zones || []).forEach(function (z) { ZONES[z.id] = z; });
    J.setCurrency(def.currency);
    $('#boardSize').textContent = '鎌倉人生ゲーム　' + def.tiles.length + 'マス';
    if (def.party) $('#lobbyText').textContent = '子どもから大人まで、鎌倉をめぐる人生のたび。対戦、全員参加のゲーム、カードで逆転をねらおう。終わったときの現金がいちばん多い人の勝ち。家や株は、ゴールして現金にした分だけが順位に入ります。1〜20人。';
    L = K3D.buildLayout(def);
    var use3d = params.get('mode') !== '2d' && quality !== '2d' && K3D.webglAvailable();
    if (use3d) start3D();
    if (!view) switchTo2D(use3d ? '3D表示を開始できなかったため、2D地図で表示しています' : null);
    mini = new K3D.MiniMap($('#miniMap'), L, {});
    bigMap = new K3D.MiniMap($('#bigMap'), L, { big: true });
    window.addEventListener('resize', function () { mini.resize(); if (fallback) fallback.resize(); if (!$('#mapPop').hidden) bigMap.resize(); drawMini(true); });
    qualityBtn();
    if (state) { try { render(); } finally { first = false; } }
  }

  function start3D() {
    try {
      view = new K3D.BoardView3D().init({ mount: $('#mount'), overlay: $('#overlay'), def: def, quality: quality, still: still });
      view.on('manual', function (on) { lookView(on); });
      view.on('free', function (on) { lookView(on); });
      view.on('contextlost', function () { switchTo2D('3D表示が止まったため、2D地図に切り替えました'); });
      view.on('frame', function (d) { window.__k3dDiag = d; drawMini(); watchFps(); });
      view.on('house', showHouseInfo);
      view.on('estate', showEstateInfo);
      view.on('built', function () { J.Sfx.fanfare(); });
    } catch (e) {
      console.error(e);
      view = null;
      J.clear($('#mount')); J.clear($('#overlay'));
    }
  }

  // ---------- 自由閲覧（ドラッグで見て回る。手番が変わっても、見ている場所は動かさない） ----------
  var looking = false;
  function isFree() { return view ? !!view.free : !!(fallback && fallback.look); }
  function lookView(on) {
    looking = !!on;
    var free = isFree();
    $('#btnFree').setAttribute('aria-pressed', String(free)); $('#btnFree').hidden = !view && !fallback;
    $('#freeHelp').hidden = !free; $('#freeHelp').textContent = view ? 'ドラッグ：移動　右ドラッグ：回転　ホイール：拡大・縮小　Esc：戻る' : 'ドラッグ：移動　ホイール：拡大・縮小　Esc：戻る';
    $('#btnFollow').hidden = !looking && !free;
    followText(false);
  }
  // 見て回っている間に手番や出来事が進んだら、戻るボタンで知らせるだけにする
  function followText(news) {
    var b = $('#btnFollow'), cur = state && state.phase === 'playing' ? J.findPlayer(state, state.currentId) : null;
    b.textContent = news && cur && !b.hidden ? cur.name + 'さんの番へ戻る' : '現在の手番へ戻る'; b.classList.toggle('news', !!news && !b.hidden);
  }
  function goBack() { if (view) { if (view.free) view.setFree(false); else view.resetView(); } else if (fallback && fallback.home) { fallback.home(); fallback.draw(state); } }
  $('#btnFree').addEventListener('click', function () {
    if (isFree()) return goBack();
    if (view) view.setFree(true); else if (fallback) { fallback.zoomAt(1.8, fallback.w / 2, fallback.h / 2); }
    this.blur();
  });

  // ---------- 画質（重い端末では自動で軽量にする。手で選んだら、その選択を守る） ----------
  // 標準 → 軽量 → 2D地図 → 標準。自動で変えるのは「標準→軽量」の1回だけで、2D地図は提案して選んでもらう
  var slow = 0, lastTick = 0, frames = 0, offered = false, QNAME = { high: '標準', low: '軽量', '2d': '2D地図' };
  (function count() { frames++; requestAnimationFrame(count); })();
  function watchFps() {
    var t = performance.now();
    if (t - lastTick < 2000) return;
    var fps = frames * 1000 / (t - lastTick), skip = document.hidden || t - lastTick > 6000;
    lastTick = t; frames = 0;
    window.__fps = Math.round(fps);
    if (skip || (quality === 'low' ? offered : qualityFixed)) { slow = 0; return; }
    slow = fps < 26 ? slow + 1 : 0;
    if (slow < 4) return;
    slow = 0;
    if (quality === 'low') { offered = true; $('#slowBox').hidden = false; return; }
    setQuality('low'); toast('動きが重いため、軽量表示に切り替えました');
  }
  function setQuality(q) {
    quality = q; slow = 0; $('#slowBox').hidden = true;
    if (q === '2d') { if (view) switchTo2D(null); }
    else if (view) view.setQuality(q);
    else backTo3D();
    qualityBtn();
  }
  function pickQuality(q) { qualityFixed = true; setQuality(q); J.store.set('jg_quality', quality); }
  function qualityBtn() {
    var b = $('#btnQuality'), now = view ? quality : '2d';
    b.hidden = !K3D.webglAvailable();
    b.textContent = QNAME[now];
    b.setAttribute('aria-label', '画質：' + QNAME[now] + '。押すと切り替え');
  }
  $('#btnQuality').addEventListener('click', function () { pickQuality(!view ? 'high' : quality === 'low' ? '2d' : 'low'); });
  $('#slow2d').addEventListener('click', function () { pickQuality('2d'); });
  $('#slowKeep').addEventListener('click', function () { $('#slowBox').hidden = true; });

  function switchTo2D(msg) {
    if (view) { try { view.dispose(); } catch (e) { /* noop */ } view = null; }
    var cv = $('#fallback');
    cv.hidden = false;
    $('#miniWrap').hidden = true; $('#btnFollow').hidden = true; $('#slowBox').hidden = true;
    fallback = new K3D.MiniMap(cv, L, { big: true, pad: 90 });
    fallback.resize();
    fallback.enablePan(function (on) { lookView(on); if (state) fallback.draw(state); });
    lookView(false);
    $('#k3dError').hidden = !msg;
    if (msg) $('#k3dError').textContent = msg;
    if (state) fallback.draw(state);
    qualityBtn();
  }
  function backTo3D() {
    $('#k3dError').hidden = true;
    start3D();
    if (!view) { switchTo2D('3D表示を開始できなかったため、2D地図で表示しています'); return; }
    if (fallback.offPan) fallback.offPan();
    fallback = null; lookView(false); $('#fallback').hidden = true; $('#miniWrap').hidden = false;
    lastTick = performance.now(); frames = 0;
    if (state) view.applySnapshot(state, { fast: true });
    mini.resize(); drawMini(true);
  }

  var miniAt = 0;
  function drawMini(force) { // 小さな地図は、動いている間も1秒に数回で足りる
    var t = performance.now();
    if (!mini || !state || !view || (!force && t - miniAt < 240)) return;
    miniAt = t;
    mini.draw(state, view ? view.viewPolygon() : null);
  }

  // ---------- 接続 ----------
  // 直前まで使っていた部屋。タブを閉じても、この大画面で続きに戻れるように覚えておく（部屋は12時間使われないと消える）
  var KEEP_MS = 12 * 3600 * 1000, savedAt = 0, asking = false;
  function keepRoom() { savedAt = Date.now(); J.store.set('jg_host_room', JSON.stringify({ code: code, at: savedAt })); }
  function readSnap(c) { try { return JSON.parse(J.store.get('jg_snap_' + c) || 'null'); } catch (e) { return null; } }
  function lastRoom() {
    var r = null;
    try { r = JSON.parse(J.store.get('jg_host_room') || 'null'); } catch (e) { /* 壊れていたら無いものとして扱う */ }
    if (!r || !/^[A-Z]{4}$/.test(r.code || '') || !(Date.now() - r.at < KEEP_MS) || !J.store.get('jg_hostkey_' + r.code)) return null;
    var s = readSnap(r.code);
    return s && s.players && s.players.length ? { code: r.code, snap: s } : null; // だれも参加していない部屋には戻る意味がない
  }
  // 黙って別の部屋を作らず、理由を伝えて選んでもらう。/preview の枠の中だけは、これまでどおり自動で作る
  function choose(kind, why) {
    if (/^jgpv-/.test(window.name) && kind !== 'busy') { create(); return; }
    var from = code, back = lastRoom(), box = J.clear($('#gateBtns'));
    if (kind !== 'resume' && back && back.code === from) back = null;
    var text = {
      resume: ['前のゲームが残っています', '続きから遊ぶか、新しい部屋を作るかを選んでください。'],
      nokey: ['ルーム ' + from + ' は、この画面では開けません', '大画面は、その部屋を作ったブラウザでだけ開けます。作ったPCの同じブラウザで開き直してください。'],
      lost: ['ルーム ' + from + ' が見つかりません', '12時間以上使われなかったか、サーバーが再起動して続きの記録が残っていない可能性があります。'],
      ended: ['ルーム ' + from + ' は終わりました', '新しい部屋を作ると、続けて遊べます。'],
      busy: ['いまは新しい部屋を作れません', why || '1分ほどたってから、もう一度試してください。']
    }[kind];
    $('#gateTitle').textContent = text[0]; $('#gateText').textContent = text[1];
    if (back) {
      var s = back.snap, where = s.phase === 'over' ? '結果発表' : s.phase === 'playing' ? 'ゲームの途中' : '参加受付中';
      box.appendChild(h('button', { class: 'pink', id: 'gateBack', onclick: function () { leave(); code = back.code; history.replaceState(null, '', '/host3d?room=' + code); attach(); } }, '続きに戻る', h('small', null, 'ルーム ' + back.code + '・' + s.players.length + '人・' + where)));
    }
    box.appendChild(h('button', { class: back ? 'ghost' : 'pink', id: 'gateNew', onclick: function () { leave(); create(kind === 'resume' || kind === 'ended' || kind === 'busy'); } }, '新しい部屋を作る', kind === 'resume' ? h('small', null, '前のゲームは終わります') : null));
    if (kind === 'lost') box.appendChild(h('button', { class: 'ghost', id: 'gateRetry', onclick: function () { leave(); attach(); } }, 'もう一度つなぐ'));
    asking = true; $('#gate').hidden = false; renderConn();
    box.firstChild.focus();
  }
  function leave() { asking = false; $('#gate').hidden = true; renderConn(); }
  // この大画面の印。同じ印で何度頼んでも、サーバーは同じ部屋を返す（連打・再送・別タブ・読み直しで部屋は増えない）
  var ns = /^jgpv-/.test(window.name) ? 'preview' : 'play', session = J.store.get('jg_host_session'), creating = false;
  if (!/^[a-f0-9]{32}$/.test(session || '')) { session = J.randomId(16); J.store.set('jg_host_session', session); session = J.store.get('jg_host_session') || session; }
  function create(fresh) {
    if (creating) return;
    creating = true;
    // 「新しく始める」は、返事を受け取るまで同じ番号で頼み直す
    var req = fresh ? J.store.get('jg_new_req') || 'nw' + J.randomId(10) : 'cr' + J.randomId(10);
    if (fresh) J.store.set('jg_new_req', req);
    $('#btnStart').disabled = true;
    socket.timeout(10000).emit('host:create', { board: wantBoard, session: session, ns: ns, reqId: req, fresh: !!fresh }, function (err, res) {
      creating = false;
      if (err) { if (socket.connected) create(fresh); return; } // 切れていたら、つながったときに続きから頼む
      if (!res || !res.ok) { choose('busy', res && res.error); return; }
      J.store.del('jg_new_req');
      if (state && state.code !== res.code) { state = prev = null; first = true; }
      if (loading && loading !== res.boardId) { keepKey(res); location.replace('/host3d?room=' + res.code); return; }
      load(res.boardId);
      code = res.code;
      keepKey(res);
      history.replaceState(null, '', '/host3d?room=' + code);
      setupJoin();
    });
  }
  function keepKey(res) { code = res.code; J.store.set('jg_hostkey_' + code, res.hostKey); keepRoom(); }
  socket.on('connect', function () {
    online = true; renderConn();
    if (asking) return; // 選んでもらっている間につなぎ直しただけ
    if (params.get('new') === '1' && !code) create(true); // 確認ページの「新しい部屋で始める」
    else if (J.store.get('jg_new_req') && !code) create(true);
    else if (code) attach(); else if (lastRoom()) choose('resume'); else create();
  });
  function attach() {
    var key = J.store.get('jg_hostkey_' + code);
    if (key) {
      var snap = state && state.code === code ? state : readSnap(code), safe = J.store.get('jg_vault_' + code);
      var ask = { session: session, ns: ns, code: code, hostKey: key, board: (snap && snap.boardId) || wantBoard }, sent = code;
      // ふだんは名乗るだけ。サーバーが再起動していたときだけ、続きから始めるための控えを送る
      socket.emit('host:attach', Object.assign({ light: 1 }, ask), function (res) {
        if (sent !== code) return;
        if (!res || !res.need) attached(res);
        else if (!snap && !safe) choose('lost'); // 控えがないのに空の部屋を作ると、続きに見えて中身がない
        else socket.emit('host:attach', Object.assign({ snapshot: snap, vault: safe }, ask), attached);
      });
    } else choose('nokey');
    function attached(res) {
      if (res && res.ended) { choose('ended'); return; }
      if (!res || !res.ok) { choose('lost'); return; }
      keepRoom();
      if (BOARDS.indexOf(res.boardId) < 0) { location.replace('/host?room=' + code); return; }
      load(res.boardId);
      setupJoin();
    }
  }
  // 手札などを含む控え（中身はサーバーだけが読める暗号文）。サーバーが再起動したときに返す
  socket.on('host:vault', function (v) { if (code && typeof v === 'string') J.store.set('jg_vault_' + code, v); });
  socket.on('disconnect', function () { online = false; renderConn(); });
  // 別のタブなどで新しい部屋を始めたとき：この部屋の続きは開かない
  socket.on('room:ended', function (d) { if (!d || d.code !== code || creating) return; ['snap', 'vault', 'hostkey'].forEach(function (k) { J.store.del('jg_' + k + '_' + d.code); }); choose('ended'); });
  var saveTimer = null;
  socket.on('state', function (st) {
    if (code && st.code && st.code !== code) return; // 前の部屋の遅れて届いた分
    prev = state; state = st;
    P.sync(st);
    if (Date.now() - savedAt > 60000) keepRoom();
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
      J.putUrl($('#joinUrlBig'), joinUrl); J.putUrl($('#joinUrlPop'), joinUrl);
    };
    if (!isLocal) return done();
    fetch('/api/info').then(function (r) { return r.json(); }).then(function (info) {
      if (info && info.ips && info.ips[0]) base = location.protocol + '//' + info.ips[0] + ':' + (location.port || info.port);
    }).catch(function () {}).then(done);
  }

  function life() { return !!(state && state.ruleset === 'life'); }
  function rev2() { return !!(def && def.party && def.party.version >= 2); } // 新しい部屋の決まり（結果は中央・時間制限なし・お小遣いは専用ルーレット）

  // ---------- HUD ----------
  // 左上は、いまの番の人の「名前・車・職業・所持金」だけ
  var hudWho = null, hudCash = null;
  function renderHud() {
    var cur = state.phase === 'playing' ? J.findPlayer(state, state.currentId) : null, me = $('#hudMe');
    me.hidden = !cur;
    if (cur) {
      me.style.setProperty('--pc', cur.color);
      var mc = $('#meCar'), key = J.carKey(cur, false), job = $('#meJob'), mm = $('#meMoney');
      if (mc.dataset.key !== key) { mc.dataset.key = key; J.clear(mc).appendChild(J.car(cur)); }
      $('#meName').textContent = cur.name;
      job.hidden = !cur.job; job.textContent = cur.job ? cur.job.name : '';
      mm.textContent = J.money(cur.money);
      mm.classList.toggle('minus', cur.money < 0);
      if (hudWho !== cur.id) again(me, 'in'); else if (hudCash !== cur.money) again(mm, cur.money > hudCash ? 'up' : 'down');
      hudWho = cur.id; hudCash = cur.money;
    } else hudWho = null;
    var rest = P.remain(state); $('#remain').hidden = !rest; if ($('#remain').textContent !== rest) $('#remain').textContent = rest;
    renderConn();
  }
  setInterval(function () { if (state) { var t = P.remain(state); $('#remain').hidden = !t; if ($('#remain').textContent !== t) $('#remain').textContent = t; } }, 5000);
  function again(el, c) { if (first) return; el.classList.remove('in', 'up', 'down'); void el.offsetWidth; el.classList.add(c); }
  // 接続のお知らせと、代わりに回すボタン（本人のスマホがつながっていない・長く動きがないときだけ）
  function renderConn() {
    var el = $('#conn'), cur = state && state.phase === 'playing' ? J.findPlayer(state, (state.stage === 'choice' || rev2() && state.stage !== 'mini') && state.event && state.event.actorId || state.currentId) : null, away = cur && !cur.connected;
    var text = !online ? (state ? '再接続中…' : '接続中…') : !state ? '接続中…' : away ? cur.name + 'さんのスマホがつながっていません' : '';
    if (asking && online) text = '';
    if (el.textContent !== text) el.textContent = text;
    el.hidden = !text;
    var ask = state && state.phase === 'playing' && state.stage === 'await_spin' && !state.event ? state.askId || state.turnId : null;
    if (ask !== waited) {
      waited = ask; clearTimeout(waitTimer); $('#proxySpin').dataset.late = '';
      if (ask) waitTimer = setTimeout(function () { $('#proxySpin').dataset.late = '1'; renderConn(); }, 30000);
    }
    $('#proxySpin').hidden = !(ask && (away || $('#proxySpin').dataset.late));
  }

  var playersOpen = false;
  function renderPlayers() {
    var box = J.clear($('#players'));
    $('#hudPlayers').classList.toggle('collapsed', !playersOpen);
    $('#log').hidden = !playersOpen;
    $('#btnPlayers').textContent = playersOpen ? '👥 全員・ログ ▴' : '👥 全員 ▾';
    box.classList.toggle('two', state.players.length > 10); box.classList.toggle('x20', state.players.length > 15);
    state.players.forEach(function (p) {
      var name = h('div', { class: 'pname' }, p.name,
        p.goaled ? h('span', { class: 'tag goal' }, '🏁' + p.finishOrder + '着') : null,
        !p.connected ? h('span', { class: 'tag' }, '切断') : null);
      var money = h('div', { class: 'pmoney ' + (p.money < 0 ? 'minus' : '') }, h('small', null, p.goaled ? '最終' : '現金'), J.money(p.money));
      var gone = state.phase === 'playing' && !p.connected && !p.goaled; // 帰った人は、対局中でも外せる
      box.appendChild(h('div', { class: 'prow' + (p.id === state.currentId ? ' turn' : '') + (p.connected ? '' : ' offline') },
        h('span', { class: 'pcar' }, J.car(p)),
        h('div', { class: 'pinfo' }, name, p.job ? h('div', { class: 'pjob' }, p.job.name) : null, gone ? money : null),
        gone ? h('button', { class: 'pkick', 'aria-label': p.name + 'さんを外す', onclick: function () { kickAway(p); } }, '外す') : money));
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
    chips.classList.toggle('many', state.players.length > 4); $('#lobby').classList.toggle('crowd', state.players.length > 10); $('#lobby').classList.toggle('full', state.players.length > 15);
    if (!state.players.length) chips.appendChild(h('div', { class: 'empty' }, '参加を待っています…'));
    state.players.forEach(function (p) {
      chips.appendChild(h('div', { class: 'chip' + (p.connected ? '' : ' offline') },
        h('span', { class: 'pcar' }, J.car(p)),
        h('span', { class: 'cn' }, p.name),
        h('button', { title: '外す', onclick: function () { kick(p); } }, '✕')));
    });
    $('#btnStart').disabled = state.players.length === 0;
    renderLimit();
  }
  // 時間制限：ふだんは「なし」（全員がゴールするまで）。決めたいときだけ押す
  var minutes = 0;
  function renderLimit() {
    var box = $('#limit'), R = def.party && def.party.rules;
    box.hidden = !R; if (!R) return;
    J.clear(box).appendChild(h('span', null, '時間制限'));
    R.limits.forEach(function (n) { box.appendChild(h('button', { type: 'button', 'aria-pressed': String(n === minutes), onclick: function () { minutes = n; renderLimit(); } }, n ? n + '分' : 'なし')); });
  }
  function kickAway(p) {
    if (confirm(p.name + 'さんをゲームから外しますか？\nお金や家もなくなり、元に戻せません。')) socket.emit('host:kick', { pid: p.id, away: true });
  }
  function kick(p) { if (confirm(p.name + 'さんを外しますか？')) socket.emit('host:kick', { pid: p.id }); }

  // ---------- ルーレット ----------
  var purposeLabel = { move: '進むマス数', job: '職業', gamble: 'チャンス', appraisal: '不動産査定', allowance: 'お小遣い', salary: '給料' };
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

  // ---------- 対戦・全員参加・乾杯（110マス版） ----------
  // 大画面は、お題・遊び方・人数・結果だけ。だれが何を出したかは、結果が出るまで分からない
  var miniKey = null, miniSeen = null;
  function renderMini() {
    var m = state.phase === 'playing' && state.stage === 'mini' ? state.mini : null, el = $('#mini');
    el.hidden = !m; document.body.classList.toggle('mn-on', !!m);
    if (!m) { miniKey = null; return; }
    var key = JSON.stringify([m.id, m.phase, m.round, m.done, m.need, m.alive, m.ids, m.invited, m.topic, m.endsAt, m.warn, m.to, m.lastMiss, m.miss, m.by, m.left]);
    if (key === miniKey) return;
    miniKey = key;
    var box = J.clear($('#miniBox')), act = function (a, v) { return function () { socket.emit('host:mini', { id: m.id, act: a, v: v, phase: m.phase, round: m.round }); }; };
    var toastOnly = m.kind === 'toast' || m.kind === 'toastAll', group = m.kind === 'group', by = P.person(state, m.by), done = m.phase === 'result';
    box.appendChild(h('header', null, h('span', { class: 'mn-kind' }, P.kindText(m)), h('h2', null, m.title), done || !P.prizeText(m) ? null : h('span', { class: 'mn-prize' }, P.prizeText(m)), P.clockEl(m.endsAt)));
    var body = h('div', { class: 'mn-body' }), foot = h('div', { class: 'mn-foot' });
    var people = function (ids, cls) { return h('div', { class: 'mn-people' + (ids.length > 10 ? ' many' : '') + (cls || '') }, ids.map(function (id) { return h('span', { class: m.phase === 'play' && m.alive.indexOf(id) < 0 && id !== m.drawer ? 'out' : '' }, P.who(state, id)); })); };
    var line = function (t, cls) { return t ? h('p', { class: cls || 'mn-line' }, t) : null; };
    var put = function () { for (var i = 0; i < arguments.length; i++) if (arguments[i]) body.appendChild(arguments[i]); };
    if (done) {
      var r = m.result;
      put(line(P.headline(state, m), 'mn-win'));
      if (r.win.length > 4) put(people(r.win, ' won'));
      var pays = r.pay.filter(function (x) { return x.amount; });
      if (pays.length) put(h('div', { class: 'mn-pays' }, r.win.length > 1 && group ? h('b', { class: 'plus' }, '1人 ' + U.signed(pays[0].amount)) : pays.map(function (x) { return h('span', null, P.who(state, x.id), h('b', { class: x.amount > 0 ? 'plus' : 'minus' }, U.signed(x.amount))); })));
      put(line(r.text), P.reveal(state, m));
      if (!m.free) foot.appendChild(h('button', { class: 'ghost', onclick: act('next') }, '次へ'));
    } else if (m.phase === 'intro') put(P.topicView(m), line(m.how, 'mn-how'), people(m.ids.filter(function (id) { return id !== m.drawer; })), m.drawer ? line(P.person(state, m.drawer).name + 'さんが描きます', 'mn-big') : null);
    else if (m.phase === 'pick') put(line(by.name + 'さんが、対戦相手を選んでいます', 'mn-big'), line(m.how), line(m.warn, 'mn-warn'));
    else if (m.phase === 'invite') put(h('div', { class: 'mn-vs' }, P.who(state, m.by), h('b', null, '対'), h('span', null, m.invited.map(function (x) { return h('span', null, P.who(state, x.id), h('small', null, x.ok === 'join' ? '参加' : x.ok === 'pass' ? 'パス' : '返事を待っています')); }))), line(m.how));
    else if (m.phase === 'talk') put(line(by.name + 'さんの話を聞こう', 'mn-big'), P.topicView(m), line(m.free ? '話が終わったら「次へ」で、みんなの評価に進みます' : '話が終わったら、みんなで評価します'));
    else if (m.phase === 'reveal') put(line(m.warn, 'mn-big'), P.reveal(state, m), scores(m));
    else {
      put(line(m.how), m.phase === 'vote' ? line(by.name + 'さんの話はどうだった？', 'mn-big') : P.topicView(m));
      if (m.card) put(h('div', { class: 'mn-card' }, P.deck(m.card), h('b', null, '次は上？ 下？')));
      if (m.drawer) put(line(P.person(state, m.drawer).name + 'さんが描いています', 'mn-big'), line(m.lastMiss ? P.person(state, m.lastMiss).name + 'さんの答えは、ちがったようです' : ''));
      if (toastOnly) put(m.to ? line(P.names(state, [m.by]) + 'と' + P.names(state, [m.to]), 'mn-big') : m.kind === 'toast' ? line(by.name + 'さんの番', 'mn-big') : null);
      else if (m.tables) put(h('div', { class: 'mn-tables' }, m.tables.map(function (t) { return h('div', null, t.map(function (id) { return P.who(state, id); })); })));
      else if (m.phase === 'play') put(people(m.ids.filter(function (id) { return id !== m.drawer; })));
      put(scores(m), line(m.warn, 'mn-warn'));
      if (['out', 'guess', 'claim'].indexOf(m.input) < 0 && !toastOnly) put(line(m.done + '／' + m.need + (m.input === 'roll' ? '人が振りました' : m.input === 'tap' ? '人が終わりました' : '人が回答ずみ'), 'mn-count'), m.left && m.left.length && m.left.length <= 4 && m.done ? line('あと ' + P.names(state, m.left)) : null);
    }
    if (!done) {
      var judge = m.phase === 'play' && (m.face || m.game === 'associate' || m.game === 'draw');
      if (judge) foot.appendChild(h('div', { class: 'mn-judge' }, h('small', null, m.input === 'out' ? '抜けた人を押す' : m.drawer ? '正解した人を押す' : '勝った人を押す'), m.alive.map(function (id) { return h('button', { class: 'ghost', onclick: act(m.input === 'out' ? 'out' : 'win', id) }, P.person(state, id).name); }), m.kind === 'duel' ? h('button', { class: 'ghost', onclick: act('draw') }, '引き分け') : null));
      if (m.free) { /* 「次へ」は下でまとめて出す */ } else if (m.phase === 'talk') foot.appendChild(h('button', { class: 'ghost', onclick: act('close') }, '評価へ進む'));
      else if ((m.phase === 'play' || m.phase === 'vote') && ['out', 'guess', 'claim'].indexOf(m.input) < 0) foot.appendChild(h('button', { class: 'ghost', onclick: act('close') }, toastOnly ? '次へ' : '受付を締め切る'));
      if (!toastOnly) foot.appendChild(h('button', { class: 'ghost', onclick: function () { if (confirm('「' + m.title + '」を中止しますか？\nお金は動きません。' + (group ? 'このマスは開催済みになります。' : ''))) act('cancel')(); } }, '中止する'));
    }
    if (m.free) foot.appendChild(h('button', { class: 'pink mn-next', id: 'miniNext', onclick: function () { miniNext(m); } }, m.phase === 'intro' ? '次へ（はじめる）' : '次へ'));
    box.appendChild(body); box.appendChild(foot);
    var mark = m.id + m.phase + m.round;
    if (!first && miniSeen !== mark) { if (done) { if (m.result.win.length) { J.Sfx.fanfare(); party(group ? 60 : 30); } else J.Sfx.pop(); } else J.Sfx.pop(); }
    miniSeen = mark;
  }
  // 第2版の「次へ」。決まっていないことがあるときは、何が起きるかを確かめてから進める（サーバーも、確認なしでは進めない）
  function miniNext(m) {
    var force = false, n = m.left ? m.left.length : 0, face = ['out', 'claim', 'guess'].indexOf(m.input) >= 0, toastOnly = m.kind.indexOf('toast') === 0;
    var ask = m.phase === 'pick' ? '対戦相手がまだ決まっていません。\n対戦をやめて、先へ進みますか？（お金は動きません）'
      : m.phase === 'invite' ? 'まだ返事がありません。\nパスとして扱い、相手を選び直しますか？'
      : m.phase === 'play' && !toastOnly && face ? '勝者がまだ決まっていません。\n「' + m.title + '」を中止して、先へ進みますか？（お金は動きません）'
      : (m.phase === 'play' && !toastOnly || m.phase === 'vote') && n ? (m.input === 'roll' || m.input === 'tap' ? 'まだ終わっていない人が' : 'まだ答えていない人が') + n + '人います。\nパスとして扱い、先へ進みますか？' : '';
    if (ask) { if (!confirm(ask)) return; force = true; }
    socket.emit('host:mini', { id: m.id, act: 'next', phase: m.phase, round: m.round, force: force });
  }
  function scores(m) {
    if (!m.score || !Object.keys(m.score).length || (m.phase === 'reveal' && m.game === 'highlow')) return null;
    return h('div', { class: 'mn-people score' }, m.ids.filter(function (id) { return m.score[id] != null; }).map(function (id) { return h('span', null, P.who(state, id), h('b', null, m.score[id] + (m.game === 'janken3' ? '勝' : '回正解'))); }));
  }

  // ---------- イベントカード ----------
  function renderEvent() {
    var ev = state.event;
    var visible = state.phase === 'playing' && ev && (state.stage === 'event' || state.stage === 'choice' || state.stage === 'await_spin');
    $('#eventLayer').hidden = !visible;
    // カードが出ている間は3Dの見た目の中心を少し左へ寄せ、右側の経路が隠れないようにする
    var wide = !!(visible && state.stage === 'choice' && ev.kind === 'jobPick' && ev.detail);
    var big = !!(visible && ev.kind === 'jobDone' && ev.detail);
    $('#eventLayer').classList.toggle('wide', wide || big);
    $('#eventLayer').classList.toggle('big', big);
    // 第2版：ふつうの結果とお小遣いのルーレットは、画面のまん中に大きく出す。出ている間は、後ろの地図などを押せない
    var pop = !!(visible && rev2() && !big && (state.stage === 'event' && ev.kind !== 'appraisalDone' || ev.kind === 'allowanceSpin'));
    $('#eventLayer').classList.toggle('pop', pop); document.body.classList.toggle('popped', pop); $('#eventLayer').classList.toggle('brief', pop && !!ev.brief);
    // 住宅・働き方・査定は項目が多いので、縦いっぱいに使う（その間だけ地図をしまう）
    document.body.classList.toggle('ev-tall', !!(visible && (/^appraisal/.test(ev.kind) || state.stage === 'choice' && (ev.kind === 'house' || ev.kind === 'villa' || ev.kind === 'career'))));
    document.body.classList.toggle('ev-on', !!visible);
    if (view) view.setInsetRight(visible && !wide && !big && !pop ? $('#eventLayer').getBoundingClientRect().width : 0);
    if (!visible || !ev.detail || !ev.detail.quote || state.stage !== 'choice') dropPreview();
    if (!visible) { lastEventKey = null; return; }
    var key = ev.id + ':' + state.stage + (ev.detail && ev.detail.wall ? ev.detail.wall + ev.detail.roof : '') + (ev.detail && ev.detail.unit || '');
    if (key === lastEventKey) return;
    var isNewEvent = !lastEventKey || lastEventKey.split(':')[0] !== String(ev.id);
    lastEventKey = key;
    var p = J.findPlayer(state, ev.playerId) || { name: '?', color: '#ccc' };
    var card = J.clear($('#eventCard'));
    card.className = 'event-card ' + (ev.tone || 'neutral');
    card.appendChild(h('div', { class: 'ev-who' }, h('span', { class: 'dot', style: { background: p.color } }, J.initial(p.name)), p.name + 'さん'));
    if (ev.kind === 'jobDone' && ev.detail) card.appendChild(U.jobCard(ev.detail.job));
    else if (ev.kind === 'family' || ev.kind === 'familyDone' || !(life() && ev.detail && (state.stage === 'choice' || ev.kind === 'appraisal' || ev.kind === 'appraisalDone'))) card.appendChild(ev.icon ? h('div', { class: 'ev-icon' }, I.svg(ev.icon)) : h('div', { class: 'ev-emoji' }, ev.emoji || '✨'));
    card.appendChild(h('div', { class: 'ev-title' }, ev.title));
    if (ev.text) card.appendChild(h('div', { class: 'ev-text' }, ev.text));
    if (ev.delta) card.appendChild(h('div', { class: 'ev-delta ' + (ev.delta > 0 ? 'plus' : 'minus') }, J.delta(ev.delta)));
    if (ev.kind === 'appraisal' && ev.detail) { card.appendChild(U.facts([['基準査定額', U.yen(ev.detail.base), 'strong'], ev.detail.before && ev.detail.before.length > 1 ? ['順位', U.rankText(ev.detail, ev.playerId)] : null])); card.appendChild(U.appraisalTable(ev.detail.table)); }
    if (ev.kind === 'appraisalDone' && ev.detail) { card.appendChild(U.appraisalView(ev.detail)); var std = U.standings(ev.detail, state.players, ev.playerId); if (std) card.appendChild(std); }
    if (ev.kind === 'goal' && ev.detail && ev.detail.result) card.appendChild(U.facts(U.resultRows(ev.detail.result)));
    if (ev.note && ev.kind !== 'jobDone') card.appendChild(h('div', { class: 'ev-note' }, ev.note));
    var rich = life() && state.stage === 'choice' && ev.detail && choicePanel(card, ev);
    if (state.stage === 'choice' && ev.options && !rich) {
      var opts = h('div', { class: 'ev-opts' });
      ev.options.forEach(function (o) {
        if (!life()) { opts.appendChild(h('div', null, o.label)); return; }
        opts.appendChild(h('button', { disabled: !!o.disabled, title: '代わりに選ぶ', onclick: function () { socket.emit('host:choose', { key: o.key, eventId: ev.id }); } }, o.label));
      });
      card.appendChild(opts);
    }
    if (ev.prompt) card.appendChild(h('div', { class: 'ev-prompt' }, (ev.kind === 'allowanceSpin' ? '' : '📱 ') + ev.prompt));
    var status, act = J.findPlayer(state, ev.actorId) || p;
    if (state.stage === 'event' && ev.autoMs) status = '';
    else if (ev.kind === 'allowanceSpin') status = 'スマホの「お小遣いルーレットを回す」を押してね';
    else if (state.stage === 'await_spin') status = p.name + 'さんのスマホでルーレットを回してね';
    else if (state.stage === 'choice') status = act.name + 'さんのスマホで選んでね';
    else status = p.name + 'さんのスマホでOKを押してね';
    if (status) card.appendChild(h('div', null, h('span', { class: 'ev-status' }, status)));
    var btns = h('div', { class: 'ev-btns' });
    if (state.stage === 'event' && !ev.auto) {
      var nb = h('button', { class: 'ghost ev-next', onclick: function () { socket.emit('host:next', { eventId: ev.id }); } }, pop ? '次へ' : '次へ ▶');
      if (ev.openAt && P.left(ev.openAt) > 0) { nb.disabled = true; setTimeout(function () { nb.disabled = false; }, P.left(ev.openAt) + 60); } // 出たばかりの結果は、読む時間をとる
      btns.appendChild(nb);
    }
    if (state.stage === 'await_spin') btns.appendChild(h('button', { class: 'ghost', onclick: function () { socket.emit('host:spin', { askId: state.askId }); } }, '代わりに回す'));
    var plain = life() && state.stage === 'choice' && !rich, listed = plain || (rich && ['jobPick', 'insurance', 'stock'].indexOf(ev.kind) < 0 && !(ev.detail && ev.detail.quote)); // 一覧の行を押せるときは、残りの操作だけ並べる
    if (listed) btns.appendChild(h('small', { class: 'ev-hint' }, '代わりに選ぶときは、項目を押します'));
    if (state.stage === 'choice' && ev.options) ev.options.filter(function (o) { return !listed || (!plain && (o.key === 'back' || o.key === 'skip')); }).forEach(function (o) {
      btns.appendChild(h('button', { class: 'ghost', disabled: !!o.disabled, onclick: function () { socket.emit('host:choose', { key: o.key, eventId: ev.id }); } }, (o.short || o.label) + '（代理）'));
    });
    if (btns.childNodes.length) card.appendChild(btns);
    if (isNewEvent && !first) {
      if (ev.kind === 'pay' && ev.delta > 0) J.Sfx.pay(); else J.Sfx.forTone(ev.tone);
    }
  }

  // 就職・転職は3枚を並べて比べる。働き方・住宅は一覧で見せる（操作は本人のスマホか代理ボタン）
  function choicePanel(card, ev) {
    var d = ev.detail;
    if (ev.kind === 'jobPick') {
      card.appendChild(h('div', { class: 'jobs3' }, d.jobs.map(function (j) { return U.jobCard(j, { after: j.after, used: j.abilityUsed }); })));
      return true;
    }
    if (ev.kind === 'career') {
      card.appendChild(h('div', { class: 'ev-list' }, ev.options.map(function (o) {
        return listRow(ev, o, o.text, o.key === 'keep' ? '' : o.cost ? U.yen(o.cost) : '無料');
      })));
      return true;
    }
    if (ev.kind === 'insurance') { // 加入の中身は本人だけ。大画面では何の保険かだけを見せる
      card.appendChild(h('div', { class: 'ev-list' }, d.offers.map(function (o) { return h('div', { class: 'el' }, h('b', null, o.name), h('span', null, o.event + '（' + U.signed(-o.loss) + '）を ' + U.yen(o.cover) + ' 補償'), h('em', null, '保険料 ' + U.yen(o.premium))); })));
      return true;
    }
    if (ev.kind === 'stock') {
      card.appendChild(h('div', { class: 'ev-stock' }, h('div', null, h('small', null, '今の株価'), h('b', null, U.yen(d.price)), d.last ? U.move(d.last.delta) : null), U.spark(d.history, 200, 70)));
      if (def.party) card.appendChild(h('div', { class: 'ev-late' }, U.LATE));
      return true;
    }
    if (ev.kind !== 'house' && ev.kind !== 'villa') return false;
    if (!d.quote) {
      card.appendChild(h('div', { class: 'ev-list' }, ev.options.filter(function (o) { return o.key !== 'back' && o.key !== 'skip'; }).map(function (o) {
        var q = o.quote;
        if (d.step === 'homes') return listRow(ev, o, o.grade + '・ゴールの査定 ' + U.yen(q.low) + '〜' + U.yen(q.high), U.yen(q.price));
        return listRow(ev, o, q && q.table ? 'ゴールの査定 ' + U.yen(q.low) + '〜' + U.yen(q.high) + (o.left ? '・あと' + o.left + '棟' : '') : q ? '点検 ' + U.short(q.maintenance) + '×2・売却 ' + U.short(q.resale) + '・損益 ' + U.signed(q.profit) : o.text, '');
      })));
      return true;
    }
    var H = def.housing, q = d.quote, own = d.step === 'design', w = own && U.colorOf(def, 'wallColors', d.wall), f = own && U.colorOf(def, 'roofColors', d.roof), P = J.findPlayer(state, ev.playerId);
    var box = housePrev ? housePrev.box : h('div', { class: 'ev-house' });
    card.appendChild(box);
    var look = Object.assign({ color: P ? P.color : '#fff', name: P ? P.name : '' }, own ? { regionId: d.regionId, gradeId: d.gradeId, wall: w.hex, roof: f.hex } : { estate: d.unit || d.listingId });
    if (housePrev) housePrev.set(look);
    else {
      var v = view ? K3D.createHousePreview(look) : null;
      if (v) { box.appendChild(v.canvas); v.start(); housePrev = { box: box, set: v.set, dispose: v.dispose }; }
      else { var flat = function (o) { J.clear(box).appendChild(o.estate ? U.estateSvg(o.estate) : U.houseSvg(o.gradeId, o.wall, o.roof)); }; flat(look); housePrev = { box: box, set: flat, dispose: function () {} }; }
    }
    if (own) card.appendChild(h('div', { class: 'ev-colors' }, h('i', { style: { background: w.hex } }), '外壁 ' + w.name, h('i', { style: { background: f.hex } }), '屋根 ' + f.name));
    if (q.table) { card.appendChild(U.facts(U.termRows(q))); if (def.party) card.appendChild(h('div', { class: 'ev-late' }, U.LATE)); return true; }
    card.appendChild(U.facts([['購入額', U.yen(q.price), 'strong'], ['点検（2回分）', U.yen(q.maintenance * 2)], ['ゴールで売却', U.yen(q.resale)], ['差引の損益', U.signed(q.profit), 'up'], ['買ったあとの所持金', U.yen(q.balance)]]));
    return !!H;
  }
  // 一覧の行は、そのまま代理の選択ボタンになる
  function listRow(ev, o, text, right) {
    return h('button', { class: 'el' + (o.disabled ? ' off' : ''), disabled: !!o.disabled, title: '代わりに選ぶ', onclick: function () { socket.emit('host:choose', { key: o.key, eventId: ev.id }); } }, h('b', null, o.label), h('span', null, o.disabled ? o.reason : text), h('em', null, right));
  }
  function dropPreview() { if (housePrev) { housePrev.dispose(); housePrev = null; } }

  // 家の表札を押すと、持ち主・地域・等級を見せる
  function showHouseInfo(id) {
    var p = J.findPlayer(state, id), hs = p && p.house;
    if (!hs || !def.housing) return;
    var r = def.housing.regions.filter(function (x) { return x.id === hs.regionId; })[0], g = def.housing.grades.filter(function (x) { return x.id === hs.gradeId; })[0];
    toast(p.name + 'さんの家：' + (r ? r.name : '') + '・' + (g ? g.name : '') + (hs.sold ? '（売却済み）' : ''));
  }

  // マンションの旗・別荘の表札
  function showEstateInfo(o) {
    var p = J.findPlayer(state, o.playerId), x = p && p.properties && p.properties[o.slot];
    if (x) toast(p.name + 'さんの' + U.SLOT[o.slot] + '：' + x.name + (x.sold ? '（売却済み）' : ''));
  }

  // ---------- 演出：サーバーが確定した出来事を、番号ごとに1回だけ再生する ----------
  // 最初に受け取った分（読み直し・再接続の前に起きたこと）は再生しない
  var partyTimer = null;
  function party(n) { // 紙吹雪は数秒で必ず片づける
    if (still) return;
    J.clear($('#fxLayer')); J.confetti($('#fxLayer'), n);
    clearTimeout(partyTimer);
    partyTimer = setTimeout(function () { J.clear($('#fxLayer')); }, 3200);
  }
  function renderFx() {
    var list = state.fx || [];
    if (!seenFx || first) { seenFx = {}; list.forEach(function (f) { seenFx[f.id] = 1; }); return; }
    list.forEach(function (f) {
      if (seenFx[f.id]) return;
      seenFx[f.id] = 1;
      if (f.type === 'house') { if (view) view.playHouse(f.playerId); else J.Sfx.fanfare(); }
      else if (f.type === 'estate') { J.Sfx.fanfare(); if (view) view.playEstate(f.playerId, f.propertyId); }
      else if (f.type === 'family') { J.Sfx.fanfare(); if (view) view.playFamily(f.playerId, f.join); if (f.join === 'married' || f.join === 'kids') party(40); }
      else if (f.type === 'goal') { J.Sfx.fanfare(); party(90); }
      else if (f.type === 'job') { J.Sfx.fanfare(); party(60); }
      else if (f.type === 'treasure') { J.Sfx.fanfare(); party(30); }
      else if (['ability', 'card', 'stage', 'draw'].indexOf(f.type) >= 0) { fxQueue.push(f); if (fxQueue.length > 4) fxQueue.shift(); nextFx(); }
    });
  }
  var FX_ICON = { ability: 'ability', card: 'card', stage: 'career', draw: 'card' }, FX_HEAD = { ability: '職業の能力', card: 'カードを使った', stage: 'キャリアアップ', draw: 'カード' };
  function nextFx() {
    if (fxBusy || !fxQueue.length) return;
    fxBusy = true;
    var f = fxQueue.shift(), p = J.findPlayer(state, f.playerId), el = $('#fxPop'), type = f.cardId && def.cards && def.cards.types.filter(function (c) { return c.id === f.cardId; })[0];
    J.clear(el);
    el.style.setProperty('--pc', p ? p.color : '#fff');
    el.appendChild(h('span', { class: 'fx-i' }, I.svg(type ? type.iconKey : FX_ICON[f.type])));
    el.appendChild(h('div', null, h('small', null, (p ? p.name + 'さん・' : '') + FX_HEAD[f.type]), h('b', null, f.title), f.text ? h('span', null, f.text) : null));
    if (f.amount) el.appendChild(h('em', { class: f.amount > 0 ? 'plus' : 'minus' }, U.signed(f.amount)));
    el.hidden = false;
    J.Sfx.pop();
    setTimeout(function () { el.hidden = true; fxBusy = false; nextFx(); }, state.timing && state.timing.stepMs < 40 ? 120 : 1200);
  }

  // ---------- トースト ----------
  function toast(text) {
    var el = $('#toast');
    el.textContent = text;
    el.hidden = false;
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 3000);
  }
  function renderToast() {
    var t = state.toast;
    if (!t || t.id === lastToastId) return;
    lastToastId = t.id;
    if (first) return;
    toast(t.text);
    if (t.text.indexOf('給料') >= 0) J.Sfx.pay(); else J.Sfx.pop();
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
    var n = state.ranking.length, step = n > 15 ? 0.45 : n > 10 ? 0.6 : 0.9;
    box.appendChild(h('h1', null, { time: '時間終了！ 結果発表', goal: '全員ゴール！ 結果発表', empty: '結果発表' }[state.endReason] || '鎌倉駅に到着！ 結果発表'));
    var list = h('div', { class: 'rank-list' + (n > 5 ? ' many' : '') + (n > 8 ? ' full' : '') + (n > 10 ? ' two' : '') + (n > 15 ? ' x20' : '') });
    if (n > 10) list.style.setProperty('--rows', Math.ceil(n / 2)); // 11人以上は、左右2列（左が上位）
    state.ranking.forEach(function (r) {
      var delay = (n - r.rank) * step + 0.6;
      list.appendChild(h('div', { class: 'rank-row r' + r.rank, style: { animationDelay: delay + 's' } },
        h('div', { class: 'rk' }, r.rank + '位'),
        h('span', { class: 'pcar' }, J.car(J.findPlayer(state, r.id) || r)),
        h('div', { class: 'nm' }, r.name, h('small', null, r.job + (r.finishOrder ? '・' + r.finishOrder + '着' : '') + (!r.result ? '' : !J.usd() ? '・現金' + r.result.cash + (r.result.sale ? '＋家' + r.result.sale : '') + '＋着順' + r.result.bonus : '')),
          r.result && J.usd() ? h('div', { class: 'bd' }, U.resultRows(r.result).filter(Boolean).map(function (x) { return h('span', { class: x[2] || '' }, x[0].replace('ボーナス', '').replace('の返済', ''), h('b', null, x[1])); })) : null),
        h('div', { class: 'mn ' + (r.money < 0 ? 'minus' : '') }, J.money(r.money))));
      if (state.endReason) { // 現金だけの順位。手形と、現金にしていない家・株は参考として分けて出す
        var pl = J.findPlayer(state, r.id), a = pl && pl.assets, rest = a && !r.goaled ? (a.house || 0) + (a.stock || 0) + (a.treasure || 0) : 0, ex = [r.goaled ? null : 'ゴール前', rest ? '未換金の家・株 ' + U.yen(rest) : null, r.debt ? '約束手形 ' + U.signed(-r.debt) : null].filter(Boolean);
        if (ex.length) list.lastChild.querySelector('.nm').appendChild(h('div', { class: 'bd' }, h('span', null, ex.join('・'))));
      }
    });
    box.appendChild(list);
    if (state.endReason) box.appendChild(h('p', { class: 'res-note' }, '順位は現金だけで決まります'));
    var total = (n - 1) * step + 0.6, best = (state.guessBest || []).map(function (x) { return J.findPlayer(state, x.id); }).filter(Boolean);
    if (best.length) box.appendChild(h('div', { class: 'guess-best', style: { animationDelay: total + 's' } }, '予想名人　', h('b', null, best.map(function (p) { return p.name + 'さん'; }).join('・')), '（' + state.guessBest[0].hit + '回的中）'));
    box.appendChild(h('button', { class: 'pink again', style: { animationDelay: (total + 1) + 's' }, onclick: function () { socket.emit('host:reset'); } }, 'もう一回あそぶ'));
    if (state.endReason) box.appendChild(h('button', { class: 'ghost again new', id: 'btnNew', style: { animationDelay: (total + 1) + 's' }, onclick: function () { this.disabled = true; create(true); } }, '新しい部屋で始める'));
    clearTimeout(resultTimer);
    resultTimer = setTimeout(function () { if (state.phase === 'over') { if (!still) J.confetti(box, 140); J.Sfx.fanfare(); } }, total * 1000);
  }

  // ---------- 全体地図 ----------
  function openMap() {
    $('#mapPop').hidden = false;
    bigMap.w = 0; bigMap.resize();
    bigMap.draw(state, view ? view.viewPolygon() : null);
  }
  function closeMap() { $('#mapPop').hidden = true; }
  $('#miniWrap').addEventListener('click', openMap);
  $('#mapClose').addEventListener('click', closeMap);
  $('#mapPop').addEventListener('click', function (e) { if (e.target === $('#mapPop')) closeMap(); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var open = !$('#mapPop').hidden || !$('#qrPop').hidden; closeMap(); $('#qrPop').hidden = true; if (!open && !view && fallback && fallback.look) goBack(); });
  $('#qrMiniBtn').addEventListener('click', function () { $('#qrPop').hidden = false; });
  $('#qrPopClose').addEventListener('click', function () { $('#qrPop').hidden = true; });
  $('#btnFollow').addEventListener('click', goBack);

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
    if (prev && !first && isFree() && (turnChanged || (state.event && (!prev.event || prev.event.id !== state.event.id)) || (state.mini && !prev.mini))) followText(true);
    if (fallback) fallback.draw(state);
    if (!$('#mapPop').hidden) bigMap.draw(state, view ? view.viewPolygon() : null);
    renderHud();
    renderLobby();
    renderPlayers();
    renderSpin();
    renderEvent();
    renderMini();
    renderToast();
    renderFx();
    renderResult();
    drawMini(true);
  }

  // ---------- ボタン ----------
  $('#btnStart').addEventListener('click', function () { J.Sfx.unlock(); socket.emit('host:start', { minutes: minutes }); });
  $('#proxySpin').addEventListener('click', function () { socket.emit('host:spin', { askId: state && state.askId }); });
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
