'use strict';
/*
 * サーバー：ルーム管理・Socket.IO・QRコード生成・静的ファイル配信
 */
const path = require('path');
const http = require('http');
const os = require('os');
const crypto = require('crypto');
const express = require('express');
const QRCode = require('qrcode');
const { Server } = require('socket.io');
const { CONFIG } = require('./public/shared/board.js');
const { Game, cleanName, validPid } = require('./game.js');
const { GraphGame } = require('./src/game/graphGame.js');
const { LifeGame } = require('./src/game/lifeGame.js');
const { AssetGame } = require('./src/game/assetGame.js');
const { EstateGame } = require('./src/game/estateGame.js');
const { PartyGame } = require('./src/game/partyGame.js');
const { loadBoards } = require('./src/game/graphBoard.js');
const vault = require('./src/game/stateVault.js');
const { RoomWire } = require('./src/game/roomWire.js');
const { Limits, whoOf } = require('./src/game/limits.js');
const journal = require('./src/game/journal.js');

// 盤面レジストリ（起動時に検証。失敗した盤面は使わず、旧45マスのみで動く）
const BOARDS = loadBoards();
const CLASSIC = 'classic-45';

if (process.env.FAST) {
  // テスト用の高速モード
  CONFIG.spinMs = 30;
  CONFIG.stepMs = 5;
  CONFIG.resultHoldMs = 20;
  CONFIG.autoEventMs = 30;
}

const PORT = Number(process.env.PORT) || 3000;
const VAULT_MS = process.env.FAST ? 30 : 1000;                                  // 大画面に預ける控えを送る間隔
const HOLD = { beat: process.env.FAST ? 200 : 3000, late: process.env.FAST ? 600 : 7000, max: Number(process.env.HOLD_MS) || (process.env.FAST ? 1500 : 60000) }; // 大画面の確認の間隔・途切れたとみなす時間・待つ上限
const ROOM_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_ROOMS = Number(process.env.MAX_ROOMS) || 300;                          // 部屋の総数の上限（メモリを守る）
const STUCK_MS = Number(process.env.STUCK_MS) || 90000;                          // これだけ何も変わらなければ、記録に残す
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // I と O を除く

const app = express();
const server = http.createServer(app);
const io = new Server(server, { pingInterval: 10000, pingTimeout: 15000 });

app.disable('x-powered-by');
// 他のサイトの枠に埋め込ませない（/preview は同じサイトなので使える）・種類の推測をさせない・ルームコード入りのURLを外部に伝えない
app.use((req, res, next) => { res.set({ 'X-Frame-Options': 'SAMEORIGIN', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin' }); next(); });
const PUB = path.join(__dirname, 'public');
app.get('/host', (req, res) => res.sendFile(path.join(PUB, 'host.html')));
app.get('/host3d', (req, res) => res.sendFile(path.join(PUB, 'host3d.html')));
// スマホ画面はルームの盤面で出し分ける（第2版は play2。ルームが不明なら参加後に切り替える）
app.get('/play', (req, res) => {
  const room = findRoom(whoOf(req.headers, req.socket.remoteAddress), req.query.room).room;
  const life = (room && room.life) || req.query.ui === '2';
  res.set('Cache-Control', 'no-store').sendFile(path.join(PUB, life ? 'play2.html' : 'play.html'));
});
app.get('/api/boards', (req, res) => res.json({ boards: [CLASSIC, ...BOARDS.keys()] }));
app.use(express.static(PUB, { extensions: ['html'] }));

// version … 動いている版（Render が入れるコミット番号の先頭7文字。手元では null）
const VERSION = (process.env.RENDER_GIT_COMMIT || '').slice(0, 7) || null;
app.get('/healthz', (req, res) => res.json({ ok: true, rooms: rooms.size, version: VERSION }));

// PCのLAN内IP（ホストを localhost で開いたときにQRコードに入れる）
app.get('/api/info', (req, res) => {
  const ips = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const a of list || []) {
      if ((a.family === 'IPv4' || a.family === 4) && !a.internal) ips.push(a.address);
    }
  }
  const score = (ip) => (ip.startsWith('192.168.') ? 0 : ip.startsWith('10.') ? 1 : /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ? 2 : 3);
  ips.sort((a, b) => score(a) - score(b));
  res.json({ ips, port: PORT });
});

// QRコード（SVG）
app.get('/qr.svg', async (req, res) => {
  const u = typeof req.query.u === 'string' ? req.query.u : '';
  if (!/^https?:\/\/[^\s]+$/i.test(u) || u.length > 300) return res.status(400).type('text/plain').send('bad url');
  try {
    const svg = await QRCode.toString(u, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#1b1440', light: '#ffffff' } });
    res.set('Cache-Control', 'public, max-age=3600').type('image/svg+xml').send(svg);
  } catch (e) {
    res.status(500).type('text/plain').send('qr error');
  }
});

// ---------- ルーム ----------
const rooms = new Map(); // code -> { code, hostKey, game, conns: Map<pid, Set<socketId>>, lastActive }

const limits = new Limits();
// コードから部屋を探す。違うコードを次々に試す相手には、しばらく答えない
function findRoom(who, text) {
  const code = normCode(text);
  if (!/^[A-Z]{4}$/.test(code)) return { room: null };
  if (limits.blocked('miss', who, code)) { journal.count('blocked_code'); return { room: null, wait: true }; }
  const room = rooms.get(code) || null;
  if (!room && limits.add('miss', who, code)) journal.note('code_guessing');
  return { room };
}
const WAIT = 'コードの間違いが続いたため、少しお休みしています。1分ほどたってから、もう一度試してね';
// 新しい部屋を作ってよいか。いっぱいのときは、だれもいない部屋を古い順に片づける
function roomFor(who) {
  if (limits.blocked('create', who, null)) { journal.count('blocked_create'); return false; }
  if (limits.add('create', who, Symbol('room'))) journal.note('many_rooms');
  if (rooms.size < MAX_ROOMS) return true;
  const idle = [...rooms.values()].filter((r) => !r.conns.size && !io.sockets.adapter.rooms.has(r.code)).sort((a, b) => a.lastActive - b.lastActive)[0];
  if (!idle) { journal.count('rooms_full'); return false; }
  closeRoom(idle); journal.count('evicted');
  return true;
}
/*
 * 大画面1つにつき、部屋は1つ。大画面が持つ乱数の印（session）と用途（play / preview）ごとに、いまの部屋を覚えておく。
 *   ・同じ印で作り直しを頼まれても、部屋が残っていれば同じ部屋を返す（連打・送り直し・複数のタブ・枠の作り直し）
 *   ・「新しく始める」（fresh）のときだけ、前の部屋を終わらせてから新しい番号で作る。同じ依頼番号（reqId）なら1回分
 *   ・終わらせた部屋の番号は ended に残し、古いリンクや控えから戻せないようにする。しばらく再利用もしない
 */
const owners = new Map(); // `${session}|${ns}` -> { code, reqId }
const ended = new Map();  // code -> いつまで断るか
const ownerKey = (d) => (d && typeof d.session === 'string' && /^[a-f0-9]{32}$/.test(d.session) ? `${d.session}|${d.ns === 'preview' ? 'preview' : 'play'}` : null);
const reqOf = (d) => (d && typeof d.reqId === 'string' && /^[A-Za-z0-9_-]{8,64}$/.test(d.reqId) ? d.reqId : null);
const isEnded = (code) => ended.has(code) && ended.get(code) > Date.now();
// 新しく始めるために、前の部屋を終わらせる。つながっている人には、終わったことを伝えてから席を外す
function endRoom(room) {
  ended.set(room.code, Date.now() + ROOM_TTL_MS);
  io.in(room.code).emit('room:ended', { code: room.code });
  for (const s of socketsIn(room.code)) { s.leave(room.code); s.leave(hostRoomName(room.code)); s.data = { role: null, code: null, pid: null }; }
  closeRoom(room);
}
function closeRoom(room) {
  if (room.game.dispose) room.game.dispose();
  room.game.clearTimer(); room.wire.close();
  io.in(room.code).disconnectSockets(true);
  rooms.delete(room.code);
  for (const [k, v] of owners) if (v.code === room.code) owners.delete(k);
}

function newCode() {
  for (;;) {
    let c = '';
    for (let i = 0; i < 4; i++) c += CODE_CHARS[crypto.randomInt(CODE_CHARS.length)];
    if (!rooms.has(c) && !isEnded(c)) return c;
  }
}

function createRoom(code, hostKey, boardId) {
  code = code || newCode();
  const room = { code, hostKey: hostKey || crypto.randomBytes(16).toString('hex'), conns: new Map(), lastActive: Date.now(), wire: new RoomWire(VAULT_MS), hold: false, holdAt: 0, movedAt: Date.now(), stuck: false };
  const board = BOARDS.get(boardId);
  room.life = !!board && board.def.ruleset === 'life';
  const send = (snap) => {
    if (room.hold) snap.hostAway = true;
    room.movedAt = Date.now(); room.stuck = false;
    room.wire.state.push(snap, socketsIn(code));
    if (room.life) sendPrivate(room);
  };
  room.game = !board ? new Game(code, send) : room.life ? new (board.def.party ? PartyGame : board.def.estate ? EstateGame : board.def.assets ? AssetGame : LifeGame)(code, board, send) : new GraphGame(code, board, send);
  room.boardId = board ? board.id : CLASSIC;
  rooms.set(code, room);
  return room;
}

// 本人だけに届ける情報（手札など）と、大画面に預ける暗号化した控え
const hostRoomName = (code) => code + ':host';
function sendPrivate(room) {
  for (const [id, set] of room.conns) {
    const me = room.game.me(id);
    if (me) room.wire.me(id).push(me, [...set].map((sid) => io.sockets.sockets.get(sid)).filter(Boolean));
  }
  if (io.sockets.adapter.rooms.has(hostRoomName(room.code))) room.wire.vault(() => sendVault(room), false);
}
const sendVault = (room) => io.to(hostRoomName(room.code)).emit('host:vault', vault.seal(room.game.exportState(), room.hostKey));
const socketsIn = (name) => [...(io.sockets.adapter.rooms.get(name) || [])].map((sid) => io.sockets.sockets.get(sid)).filter(Boolean);
// 1台だけに、今の状態の全体を送る
function sendAll(room, socket) {
  const snap = room.game.snapshot();
  if (room.hold) snap.hostAway = true;
  room.wire.state.full(socket, snap);
  if (!room.life) return;
  const id = socket.data.role === 'player' ? socket.data.pid : null, me = id && room.game.me(id);
  if (me) room.wire.me(id).full(socket, me);
  if (socket.data.role === 'host') sendVault(room);
}

/*
 * 大画面が途切れている間は、次のルーレットを待つ（みんなが見ていないうちに進まないように）。
 * 通信路が開いたまま届かなくなることがあるので、短い確認を送って返事を見る。戻らないときは上限の時間で待つのをやめる。
 */
function checkHost(room) {
  const now = Date.now(), hosts = socketsIn(hostRoomName(room.code));
  if (room.game.phase !== 'playing') for (const s of hosts) s.beatAt = now; // 確認を送るのは対戦中だけ。始まった直後に「途切れた」とみなさないように
  const seen = hosts.some((s) => !s.wire || now - s.beatAt < HOLD.late), playing = room.game.phase === 'playing';
  if (seen || !playing) room.holdAt = 0; else if (!room.holdAt) room.holdAt = now;
  const hold = !!room.holdAt && now - room.holdAt < HOLD.max;
  if (hold !== room.hold) { room.hold = hold; if (hold) journal.count('host_away'); room.game.emit(); }
  if (playing) for (const s of hosts) if (s.wire) s.timeout(HOLD.late).emit('beat', (err) => { if (err) return; s.beatAt = Date.now(); if (room.hold) checkHost(room); });
}
setInterval(() => { for (const room of rooms.values()) checkHost(room); }, HOLD.beat).unref();
// 進まなくなった部屋を記録に残す。待っている相手がいるなら（人の操作待ち）、その相手がつながっているかも分かるようにする
setInterval(() => {
  for (const room of rooms.values()) {
    const g = room.game;
    if (g.phase !== 'playing' || room.stuck || !room.conns.size || Date.now() - room.movedAt < STUCK_MS) continue;
    room.stuck = true;
    const who = g.players.get((g.event && g.event.actorId) || g.currentId);
    journal.note('no_progress', { room: journal.tag(room.code), stage: g.stage, kind: (g.event && g.event.kind) || null, waitingFor: g.stage === 'await_spin' || g.stage === 'choice' || g.stage === 'mini' ? 'person' : 'server', connected: !!(who && who.connected), players: g.players.size, board: room.boardId });
  }
}, Math.min(15000, STUCK_MS / 2)).unref();
// 参加者の端末が持つ pid は「本人の証明」なので、第2版では公開しない。全員に見せるIDは別に作る
const playerIdOf = (room, pid) => (room.life ? 'p' + crypto.createHmac('sha256', room.hostKey).update(pid).digest('hex').slice(0, 20) : pid);

function touch(room) { room.lastActive = Date.now(); }

setInterval(() => {
  const now = Date.now();
  for (const room of rooms.values()) {
    if (now - room.lastActive > ROOM_TTL_MS) closeRoom(room);
  }
  for (const [c, t] of ended) if (t <= now) ended.delete(c);
  limits.sweep();
  journal.summary({ rooms: rooms.size, sockets: io.sockets.sockets.size, mb: Math.round(process.memoryUsage().rss / 1048576) });
}, 10 * 60 * 1000).unref();

const normCode = (c) => (typeof c === 'string' ? c.trim().toUpperCase() : '');
const reply = (ack, data) => { if (typeof ack === 'function') ack(data); };

function detachPlayer(socket) {
  const d = socket.data;
  if (d.role !== 'player' || !d.code) return;
  const room = rooms.get(d.code);
  socket.leave(d.code);
  socket.leave(hostRoomName(d.code));
  d.role = null;
  if (!room) return;
  const set = room.conns.get(d.pid);
  if (set) {
    set.delete(socket.id);
    if (set.size === 0) {
      room.conns.delete(d.pid);
      if (room.game.setConnected(d.pid, false)) room.game.emit();
    }
  }
}

io.on('connection', (socket) => {
  if (socket.handshake.auth && socket.handshake.auth.delta) socket.wire = new Map(); // 差だけを受け取れる画面。内容ごとに、最後に送った番号を持つ
  socket.beatAt = Date.now();
  socket.data = { role: null, code: null, pid: null };
  const who = whoOf(socket.handshake.headers, socket.handshake.address);

  const hostRoom = () => {
    if (socket.data.role !== 'host') return null;
    const room = rooms.get(socket.data.code);
    if (room) touch(room);
    return room || null;
  };
  const playerRoom = () => {
    if (socket.data.role !== 'player') return null;
    const room = rooms.get(socket.data.code);
    if (!room || !room.game.players.has(socket.data.pid)) return null;
    touch(room);
    return room;
  };

  // 前にいた部屋から抜ける（1つの接続で部屋を作り直しても、前の部屋の状態が届き続けないように）
  const leaveHost = (next) => {
    const d = socket.data;
    if (d.role !== 'host' || !d.code || d.code === next) return;
    const old = rooms.get(d.code);
    socket.leave(d.code); socket.leave(hostRoomName(d.code));
    d.role = null;
    if (old) checkHost(old);
  };

  // ----- ホスト -----
  socket.on('host:create', (_d, ack) => {
    if (typeof _d === 'function') { ack = _d; _d = {}; }
    const key = ownerKey(_d), own = key && owners.get(key), now = own && rooms.get(own.code), req = reqOf(_d);
    if (now && (!_d.fresh || (req && req === own.reqId))) { // もう部屋がある：作らずに、その部屋へ戻す
      detachPlayer(socket); leaveHost(now.code); touch(now);
      socket.data = { role: 'host', code: now.code, pid: null };
      socket.join([now.code, hostRoomName(now.code)]); socket.beatAt = Date.now();
      reply(ack, { ok: true, code: now.code, hostKey: now.hostKey, boardId: now.boardId, resumed: true });
      sendAll(now, socket); checkHost(now);
      return;
    }
    if (!roomFor(who)) return reply(ack, { ok: false, error: '新しい部屋を続けて作りすぎたか、サーバーがいっぱいです。1分ほどたってから、もう一度試してください' });
    detachPlayer(socket); leaveHost(null);
    if (now) endRoom(now);
    const room = createRoom(null, null, _d && typeof _d.board === 'string' ? _d.board : null);
    if (key) owners.set(key, { code: room.code, reqId: req });
    socket.data = { role: 'host', code: room.code, pid: null };
    socket.join([room.code, hostRoomName(room.code)]);
    reply(ack, { ok: true, code: room.code, hostKey: room.hostKey, boardId: room.boardId });
    sendAll(room, socket);
  });

  socket.on('host:attach', (d, ack) => {
    d = d || {};
    const code = normCode(d.code);
    const found = findRoom(who, code);
    if (found.wait) return reply(ack, { ok: false, error: WAIT });
    let room = found.room;
    let restored = false, lost = false;
    if (!room && isEnded(code)) return reply(ack, { ok: false, ended: true, error: 'この部屋は終わりました。新しい部屋で始めてください' });
    if (!room && d.light) return reply(ack, { ok: false, need: true }); // 控えは、必要なときだけ送ってもらう
    if (!room) {
      // サーバーが再起動してルームが消えた場合：同じコード・同じ hostKey でルームを作り直し、
      // 大画面が持っていた最後の状態からゲームを復元する
      if (!/^[A-HJ-NP-Z]{4}$/.test(code) || typeof d.hostKey !== 'string' || !/^[a-f0-9]{32}$/.test(d.hostKey)) {
        return reply(ack, { ok: false, error: 'ルームが見つかりません' });
      }
      if (!roomFor(who)) return reply(ack, { ok: false, error: 'サーバーがいっぱいです。1分ほどたってから、もう一度試してください' });
      const snapBoard = d.snapshot && typeof d.snapshot.boardId === 'string' ? d.snapshot.boardId : (typeof d.board === 'string' ? d.board : null);
      room = createRoom(code, d.hostKey, snapBoard);
      let from = 'none'; // full … 控えから全部 ／ partial … 公開してよい範囲だけ（手札は戻らない） ／ none … 戻せなかった
      try {
        const full = room.life ? vault.open(d.vault, d.hostKey) : null;
        if (full && room.game.importState(full)) from = 'full'; else if (room.game.restore(d.snapshot)) from = 'partial';
      } catch (e) { journal.fail('restore_failed', e, { room: journal.tag(code) }); }
      restored = true;
      lost = from === 'none' && !!(d.snapshot && d.snapshot.phase && d.snapshot.phase !== 'lobby');
      journal.note('restored', { room: journal.tag(code), from, players: room.game.players.size, board: room.boardId });
    } else if (typeof d.hostKey !== 'string' || d.hostKey !== room.hostKey) {
      if (limits.add('miss', who, 'key|' + code)) journal.note('code_guessing');
      return reply(ack, { ok: false, error: 'ルームが見つかりません' });
    }
    detachPlayer(socket); leaveHost(room.code);
    touch(room);
    const key = ownerKey(d);
    if (key && !owners.has(key)) owners.set(key, { code: room.code, reqId: null }); // サーバーが再起動したあとも、同じ大画面の部屋として覚え直す
    socket.data = { role: 'host', code: room.code, pid: null };
    socket.join([room.code, hostRoomName(room.code)]);
    reply(ack, { ok: true, code: room.code, restored, lost, boardId: room.boardId });
    socket.beatAt = Date.now();
    sendAll(room, socket);
    checkHost(room);
  });

  socket.on('host:start', (d) => { const r = hostRoom(); if (r) r.game.start({ minutes: d && d.minutes, testMs: process.env.JG_TEST === '1' ? Number(process.env.JG_LIMIT_MS) || 0 : 0 }); });
  socket.on('host:mini', (d) => { const r = hostRoom(); if (r && r.game.miniHost) r.game.miniHost(d); });
  socket.on('host:reset', () => { const r = hostRoom(); if (r) r.game.reset(); });
  const evId = (d) => (d && Number.isInteger(d.eventId) ? d.eventId : undefined);
  socket.on('host:next', (d) => { const r = hostRoom(); if (r) r.game.ack(null, true, evId(d)); });
  const askOf = (d) => (d && Number.isInteger(d.askId) ? d.askId : undefined);
  socket.on('host:spin', (d) => { const r = hostRoom(); if (r) r.game.doSpin(null, true, askOf(d)); });
  socket.on('host:choose', (d) => { const r = hostRoom(); if (r && d) r.game.choose(null, true, d.key, evId(d)); });
  socket.on('host:kick', (d) => {
    const r = hostRoom();
    if (!r || !d || typeof d.pid !== 'string') return;
    const target = r.game.players.get(d.pid);
    if (d.away === true && target && target.connected) return; // 確認の間に戻ってきた人は外さない
    const set = r.conns.get(d.pid);
    if (set) {
      for (const sid of set) {
        const s = io.sockets.sockets.get(sid);
        if (s) {
          s.emit('kicked');
          s.leave(r.code);
          s.data = { role: null, code: null, pid: null };
        }
      }
      r.conns.delete(d.pid);
    }
    r.game.removePlayer(d.pid);
    r.wire.forget(d.pid);
  });

  // ----- プレイヤー -----
  socket.on('player:join', (d, ack) => {
    d = d || {};
    const { room, wait } = findRoom(who, d.code);
    if (wait) return reply(ack, { ok: false, reason: 'wait', error: WAIT });
    if (!room) return reply(ack, { ok: false, reason: 'no_room', error: 'ルームが見つかりません。コードを確認してね' });
    leaveHost(null);
    if (!validPid(d.pid)) return reply(ack, { ok: false, error: '参加できませんでした。ページを読み込み直してね' });
    const name = cleanName(d.name);
    const id = playerIdOf(room, d.pid);
    if (socket.data.role === 'player' && (socket.data.code !== room.code || socket.data.pid !== id)) detachPlayer(socket);
    const res = room.game.addPlayer(id, name);
    if (!res.ok) return reply(ack, { ok: false, reason: res.reason, error: res.error });
    touch(room);
    if (!room.conns.has(id)) room.conns.set(id, new Set());
    room.conns.get(id).add(socket.id);
    room.game.setConnected(id, true);
    journal.count(res.rejoined ? 'rejoin' : 'join');
    socket.data = { role: 'player', code: room.code, pid: id };
    socket.join(room.code);
    reply(ack, { ok: true, code: room.code, pid: d.pid, playerId: id, name: res.player.name, rejoined: res.rejoined, boardId: room.boardId });
    room.game.emit();
  });

  socket.on('player:spin', (d) => { const r = playerRoom(); if (r && r.hold) sendAll(r, socket); else if (r) r.game.doSpin(socket.data.pid, false, askOf(d)); });
  socket.on('player:guess', (d) => { const r = playerRoom(); if (r && r.game.makeGuess && d) r.game.makeGuess(socket.data.pid, d.key, askOf(d)); });
  socket.on('player:card', (d) => { const r = playerRoom(); if (r && r.life && d && typeof d.iid === 'string') r.game.useCard(socket.data.pid, d.iid, typeof d.target === 'string' ? d.target : null); });
  socket.on('player:ack', (d) => { const r = playerRoom(); if (r) r.game.ack(socket.data.pid, false, evId(d)); });
  socket.on('player:choose', (d) => { const r = playerRoom(); if (r && d) r.game.choose(socket.data.pid, false, d.key, evId(d)); });

  socket.on('player:mini', (d) => { const r = playerRoom(); if (r && r.game.miniInput) r.game.miniInput(socket.data.pid, d); });
  // 本人の退出。返事が届かずに送り直しても1回分（本人の印 pid で確かめる）
  socket.on('player:leave', (d, ack) => {
    d = d || {};
    const { room } = findRoom(who, d.code);
    if (!room || !validPid(d.pid)) return reply(ack, { ok: false, gone: !room, error: 'ルームが見つかりません' });
    if (!room.game.leave || (d.gameId && room.game.gameId && d.gameId !== room.game.gameId)) return reply(ack, { ok: false, error: 'いまは退出できません' });
    const id = playerIdOf(room, d.pid), out = room.game.leave(id);
    for (const sid of room.conns.get(id) || []) { const s = io.sockets.sockets.get(sid); if (!s) continue; if (s !== socket) s.emit('left', { code: room.code }); s.leave(room.code); s.data = { role: null, code: null, pid: null }; }
    room.conns.delete(id); room.wire.forget(id); touch(room);
    if (!out.already) journal.count('leave');
    reply(ack, { ok: true, already: !!out.already });
  });

  // 番号がつながらなかったときの取り直し
  socket.on('sync', () => { const r = socket.data.role && rooms.get(socket.data.code); if (r && (socket.data.role === 'host' || r.game.players.has(socket.data.pid))) sendAll(r, socket); });
  socket.on('disconnect', () => {
    const r = socket.data.role === 'host' && rooms.get(socket.data.code);
    detachPlayer(socket);
    if (r) checkHost(r);
  });
});

if (!vault.hasSecret && process.env.NODE_ENV === 'production') console.warn('STATE_SECRET が未設定です。手札を含む控えの暗号鍵が弱くなるため、環境変数に長いランダム文字列を設定してください');
server.listen(PORT, () => {
  console.log(`🎲 人生ゲーム サーバー起動: http://localhost:${PORT}${process.env.FAST ? '  (FAST)' : ''}`);
});

// 更新などで止められるときは、まだ送っていない控えを大画面に渡してから終わる
function quit(code) { for (const room of rooms.values()) { try { room.wire.flush(); } catch (e) { /* 1つの部屋の失敗で、ほかの部屋の控えを失わない */ } } setTimeout(() => process.exit(code), 200); }
process.on('SIGTERM', () => quit(0));
// 予期しないエラー：内容を記録し、控えを渡してから終わる（Render が起動し直し、大画面が続きから戻す）
let dying = false;
process.on('uncaughtException', (e) => { journal.fail('crash', e, { rooms: rooms.size }); if (!dying) { dying = true; quit(1); } });

module.exports = { app, server, rooms };
