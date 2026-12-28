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
const { loadBoards } = require('./src/game/graphBoard.js');
const vault = require('./src/game/stateVault.js');
const { RoomWire } = require('./src/game/roomWire.js');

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
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // I と O を除く

const app = express();
const server = http.createServer(app);
const io = new Server(server, { pingInterval: 10000, pingTimeout: 15000 });

app.disable('x-powered-by');
const PUB = path.join(__dirname, 'public');
app.get('/host', (req, res) => res.sendFile(path.join(PUB, 'host.html')));
app.get('/host3d', (req, res) => res.sendFile(path.join(PUB, 'host3d.html')));
// スマホ画面はルームの盤面で出し分ける（第2版は play2。ルームが不明なら参加後に切り替える）
app.get('/play', (req, res) => {
  const room = rooms.get(normCode(req.query.room));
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

function newCode() {
  for (;;) {
    let c = '';
    for (let i = 0; i < 4; i++) c += CODE_CHARS[crypto.randomInt(CODE_CHARS.length)];
    if (!rooms.has(c)) return c;
  }
}

function createRoom(code, hostKey, boardId) {
  code = code || newCode();
  const room = { code, hostKey: hostKey || crypto.randomBytes(16).toString('hex'), conns: new Map(), lastActive: Date.now(), wire: new RoomWire(VAULT_MS), hold: false, holdAt: 0 };
  const board = BOARDS.get(boardId);
  room.life = !!board && board.def.ruleset === 'life';
  const send = (snap) => {
    if (room.hold) snap.hostAway = true;
    room.wire.state.push(snap, socketsIn(code));
    if (room.life) sendPrivate(room);
  };
  room.game = !board ? new Game(code, send) : room.life ? new (board.def.estate ? EstateGame : board.def.assets ? AssetGame : LifeGame)(code, board, send) : new GraphGame(code, board, send);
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
  if (hold !== room.hold) { room.hold = hold; room.game.emit(); }
  if (playing) for (const s of hosts) if (s.wire) s.timeout(HOLD.late).emit('beat', (err) => { if (err) return; s.beatAt = Date.now(); if (room.hold) checkHost(room); });
}
setInterval(() => { for (const room of rooms.values()) checkHost(room); }, HOLD.beat).unref();
// 参加者の端末が持つ pid は「本人の証明」なので、第2版では公開しない。全員に見せるIDは別に作る
const playerIdOf = (room, pid) => (room.life ? 'p' + crypto.createHmac('sha256', room.hostKey).update(pid).digest('hex').slice(0, 20) : pid);

function touch(room) { room.lastActive = Date.now(); }

setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms) {
    if (now - room.lastActive > ROOM_TTL_MS) {
      room.game.clearTimer(); room.wire.close();
      io.in(code).disconnectSockets(true);
      rooms.delete(code);
    }
  }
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

  // ----- ホスト -----
  socket.on('host:create', (_d, ack) => {
    if (typeof _d === 'function') { ack = _d; _d = {}; }
    detachPlayer(socket);
    const room = createRoom(null, null, _d && typeof _d.board === 'string' ? _d.board : null);
    socket.data = { role: 'host', code: room.code, pid: null };
    socket.join([room.code, hostRoomName(room.code)]);
    reply(ack, { ok: true, code: room.code, hostKey: room.hostKey, boardId: room.boardId });
    sendAll(room, socket);
  });

  socket.on('host:attach', (d, ack) => {
    d = d || {};
    const code = normCode(d.code);
    let room = rooms.get(code);
    let restored = false;
    if (!room && d.light) return reply(ack, { ok: false, need: true }); // 控えは、必要なときだけ送ってもらう
    if (!room) {
      // サーバーが再起動してルームが消えた場合：同じコード・同じ hostKey でルームを作り直し、
      // 大画面が持っていた最後の状態からゲームを復元する
      if (!/^[A-HJ-NP-Z]{4}$/.test(code) || typeof d.hostKey !== 'string' || !/^[a-f0-9]{32}$/.test(d.hostKey)) {
        return reply(ack, { ok: false, error: 'ルームが見つかりません' });
      }
      const snapBoard = d.snapshot && typeof d.snapshot.boardId === 'string' ? d.snapshot.boardId : (typeof d.board === 'string' ? d.board : null);
      room = createRoom(code, d.hostKey, snapBoard);
      try {
        const full = room.life ? vault.open(d.vault, d.hostKey) : null;
        if (!(full && room.game.importState(full))) room.game.restore(d.snapshot);
      } catch (e) { console.error('restore failed', e); }
      restored = true;
      console.log(`ルーム ${code} を復元しました（${room.game.players.size}人）`);
    } else if (typeof d.hostKey !== 'string' || d.hostKey !== room.hostKey) {
      return reply(ack, { ok: false, error: 'ルームが見つかりません' });
    }
    detachPlayer(socket);
    touch(room);
    socket.data = { role: 'host', code: room.code, pid: null };
    socket.join([room.code, hostRoomName(room.code)]);
    reply(ack, { ok: true, code: room.code, restored, boardId: room.boardId });
    socket.beatAt = Date.now();
    sendAll(room, socket);
    checkHost(room);
  });

  socket.on('host:start', () => { const r = hostRoom(); if (r) r.game.start(); });
  socket.on('host:reset', () => { const r = hostRoom(); if (r) r.game.reset(); });
  const evId = (d) => (d && Number.isInteger(d.eventId) ? d.eventId : undefined);
  socket.on('host:next', (d) => { const r = hostRoom(); if (r) r.game.ack(null, true, evId(d)); });
  const askOf = (d) => (d && Number.isInteger(d.askId) ? d.askId : undefined);
  socket.on('host:spin', (d) => { const r = hostRoom(); if (r) r.game.doSpin(null, true, askOf(d)); });
  socket.on('host:choose', (d) => { const r = hostRoom(); if (r && d) r.game.choose(null, true, d.key, evId(d)); });
  socket.on('host:kick', (d) => {
    const r = hostRoom();
    if (!r || !d || typeof d.pid !== 'string') return;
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
    const room = rooms.get(normCode(d.code));
    if (!room) return reply(ack, { ok: false, reason: 'no_room', error: 'ルームが見つかりません。コードを確認してね' });
    if (!validPid(d.pid)) return reply(ack, { ok: false, error: '参加できませんでした。ページを読み込み直してね' });
    const name = cleanName(d.name);
    const id = playerIdOf(room, d.pid);
    if (socket.data.role === 'player' && (socket.data.code !== room.code || socket.data.pid !== id)) detachPlayer(socket);
    const res = room.game.addPlayer(id, name);
    if (!res.ok) return reply(ack, { ok: false, error: res.error });
    touch(room);
    if (!room.conns.has(id)) room.conns.set(id, new Set());
    room.conns.get(id).add(socket.id);
    room.game.setConnected(id, true);
    socket.data = { role: 'player', code: room.code, pid: id };
    socket.join(room.code);
    reply(ack, { ok: true, code: room.code, pid: d.pid, playerId: id, name: res.player.name, rejoined: res.rejoined, boardId: room.boardId });
    room.game.emit();
  });

  socket.on('player:spin', (d) => { const r = playerRoom(); if (r && r.hold) sendAll(r, socket); else if (r) r.game.doSpin(socket.data.pid, false, askOf(d)); });
  socket.on('player:card', (d) => { const r = playerRoom(); if (r && r.life && d && typeof d.iid === 'string') r.game.useCard(socket.data.pid, d.iid, typeof d.target === 'string' ? d.target : null); });
  socket.on('player:ack', (d) => { const r = playerRoom(); if (r) r.game.ack(socket.data.pid, false, evId(d)); });
  socket.on('player:choose', (d) => { const r = playerRoom(); if (r && d) r.game.choose(socket.data.pid, false, d.key, evId(d)); });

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
process.on('SIGTERM', () => { for (const room of rooms.values()) room.wire.flush(); setTimeout(() => process.exit(0), 200); });

module.exports = { app, server, rooms };
