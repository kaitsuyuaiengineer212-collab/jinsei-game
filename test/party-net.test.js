'use strict';
/* 110マス版の通信：部屋が重複しない・退出・古い部屋へ戻れない・入力の二重送信（手元のサーバーを自分で立てて止める） */
const { spawn } = require('child_process'), assert = require('assert/strict'), crypto = require('crypto'), { io } = require('socket.io-client'), { open: openVault } = require('../src/game/stateVault.js');
const PORT = 4300 + Math.floor(Math.random() * 500), URL = 'http://localhost:' + PORT, BOARD = 'kamakura-110-party-' + (process.env.REV === '1' ? 'v1' : 'v2'), hex = () => crypto.randomBytes(16).toString('hex'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
let srv; const socks = [];
const boot = async () => { srv = spawn(process.execPath, ['server.js'], { cwd: __dirname + '/..', env: { ...process.env, PORT, FAST: '1', JG_TEST: '1' }, stdio: ['ignore', 'pipe', 'inherit'] }); await new Promise((r) => srv.stdout.on('data', (b) => String(b).includes('起動') && r())); };
const conn = () => new Promise((r) => { const s = io(URL, { transports: ['websocket'], reconnection: false }); socks.push(s); s.on('state', (x) => { s.st = x; }); s.on('me', (x) => { s.me = x; }); s.on('host:vault', (x) => { s.vault = x; }); s.on('room:ended', (x) => { s.ended = x; }); s.on('left', () => { s.left = true; }); s.on('connect', () => r(s)); });
const ask = (s, ev, d) => new Promise((r, j) => { s.timeout(3000).emit(ev, d, (e, x) => (e ? j(new Error(ev + ' の返事がない')) : r(x))); });
const until = async (f, m) => { for (let i = 0; i < 200; i++) { if (f()) return; await wait(20); } throw new Error('待っても来ない：' + m); };
const rooms = async () => (await (await fetch(URL + '/healthz')).json()).rooms;
let n = 0; const ok = (m) => { n++; console.log('  ✔ ' + m); };
(async () => {
  await boot();
  const session = hex(), reqId = hex(), base = { board: BOARD, session, ns: 'play' };
  const a = await conn(), b = await conn(), many = await Promise.all([a, a, a, a, a, b, b, b, b, b].map((s) => ask(s, 'host:create', { ...base, reqId })));
  assert.equal(new Set(many.map((x) => x.code)).size, 1); assert.equal(await rooms(), 1); ok('10回同時の連打・送り直し・2つのタブから同時でも、部屋は1つ');
  const pv = await ask(await conn(), 'host:create', { ...base, ns: 'preview', reqId }); assert.notEqual(pv.code, many[0].code); assert.equal(await rooms(), 2); ok('プレビューの部屋は、本番用の部屋と別');
  const other = await ask(await conn(), 'host:create', { ...base, session: hex(), reqId: hex() }); assert.notEqual(other.code, many[0].code); ok('別の大画面（同じネットワーク）は、別の部屋を作れる');
  const { code, hostKey } = many[0], pids = ['aaaaaa1', 'bbbbbb2', 'cccccc3'].map((x) => x + hex()), P = []; for (const pid of pids) { const s = await conn(); P.push(s); assert.ok((await ask(s, 'player:join', { code, pid, name: 'P' + P.length })).ok); }
  assert.ok((await ask(P[2], 'player:leave', { code, pid: pids[2], reqId: hex() })).ok); await until(() => a.st.players.length === 2, '準備中の退出'); assert.ok((await ask(P[2], 'player:join', { code, pid: pids[2], name: 'P3' })).ok); ok('準備中の退出は枠が空き、同じ部屋に戻れる');
  a.emit('host:start', { minutes: 60 }); await until(() => a.st.phase === 'playing', '開始'); assert.equal(a.st.limitMin, 60); assert.ok(a.st.endsAt - a.st.now > 59 * 60000); assert.equal(a.st.players.length, 3); ok('大画面が選んだ制限時間で始まり、終わる時刻が全員に届く');
  const st = JSON.stringify(P[1].st); assert.ok(!pids.some((x) => st.includes(x)) && !st.includes(hostKey) && !/"iid"/.test(st)); ok('全員向けの内容に、席の印・大画面の鍵・手札の中身がない');
  const tab = await conn(); await ask(tab, 'player:join', { code, pid: pids[2], name: '' });
  const [l1, l2] = await Promise.all([ask(P[2], 'player:leave', { code, pid: pids[2], gameId: a.st.gameId }), ask(P[2], 'player:leave', { code, pid: pids[2], gameId: a.st.gameId })]); assert.ok(l1.ok && l2.ok); await until(() => a.st.players.length === 2 && tab.left, '退出'); ok('対戦中の退出：二重に送っても1回。もう1つのタブにも伝わる');
  const back = await ask(P[2], 'player:join', { code, pid: pids[2], name: 'P3' }); assert.equal(back.ok, false); assert.equal(back.reason, 'left'); tab.emit('player:spin', {}); ok('退出した人は、同じゲームに戻れず、古いタブからも操作できない');
  assert.equal((await ask(P[0], 'player:leave', { code, pid: 'zzzzzz9' + hex() })).ok, true); assert.equal(a.st.players.length, 2); ok('知らない印での退出は、だれも抜けない');
  // 控えは間隔をあけて届く。退出が入った控えを受け取ってから止める
  await until(() => { const v = a.vault && openVault(a.vault, hostKey); return v && v.players.filter((p) => !p.left).length === 2; }, '退出が入った控え'); const snap = a.st, vault = a.vault, money = snap.players.map((p) => p.money);
  srv.kill('SIGKILL'); await wait(300); await boot();
  const c = await conn(), r = await ask(c, 'host:attach', { code, hostKey, session, ns: 'play', snapshot: snap, vault }); assert.ok(r.ok && r.restored && !r.lost); await until(() => c.st, '復元'); assert.equal(c.st.gameId, snap.gameId); assert.equal(c.st.endsAt, snap.endsAt); assert.deepEqual(c.st.players.map((p) => p.money), money);
  assert.equal((await ask(await conn(), 'host:create', { ...base, reqId: hex() })).code, code); ok('サーバーが再起動しても、同じ番号・同じゲーム・同じ終わる時刻。作り直しも同じ部屋');
  const back2 = await ask(await conn(), 'player:join', { code, pid: pids[2], name: 'P3' }); assert.equal(back2.reason, 'left'); ok('再起動のあとも、退出した人は戻れない');
  const q = await conn(); await ask(q, 'player:join', { code, pid: pids[0], name: '' }); const fr = hex(), n1 = await ask(c, 'host:create', { ...base, fresh: true, reqId: fr }), n2 = await ask(c, 'host:create', { ...base, fresh: true, reqId: fr }); assert.notEqual(n1.code, code); assert.equal(n1.code, n2.code); await until(() => q.ended && q.ended.code === code, '終了の知らせ'); ok('「新しく始める」は新しい番号に。前の部屋の人に終わりを伝え、送り直しても1回分');
  const dead = await ask(await conn(), 'host:attach', { code, hostKey, snapshot: snap, vault }); assert.equal(dead.ok, false); assert.equal(dead.ended, true); assert.equal((await ask(await conn(), 'player:join', { code, pid: pids[0], name: 'x' })).reason, 'no_room'); ok('終わった部屋には、古いリンクや控えからも戻れない');
  const bad = await ask(await conn(), 'host:attach', { code: n1.code, hostKey: hex() }); assert.equal(bad.ok, false); ok('部屋の番号だけでは、大画面になれない');
  console.log(`\n通信（110マス版） ${n}項目 すべて成功`);
})().then(() => 0, (e) => { console.error(e); return 1; }).then((x) => { for (const s of socks) s.close(); srv.kill(); process.exit(x); });
