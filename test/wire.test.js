'use strict';
/*
 * 軽い通信のテスト（実際の Socket.IO 接続）
 *   差だけを受け取る画面と、全体を受け取る画面で、内容が毎回ぴったり同じになること。途切れ・取り直し・控え・大画面の待機。
 */
const { spawn } = require('child_process'), net = require('net'), path = require('path'), crypto = require('crypto'), assert = require('assert');
const { io } = require('socket.io-client'), { diff, apply } = require('../public/shared/delta.js');
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), clone = (v) => JSON.parse(JSON.stringify(v));
const until = async (fn, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (fn()) return true; await wait(10); } return false; };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log('  ✔ ' + m); };
const SECRET = 'wire-test';
const serve = (port) => new Promise((r) => { const p = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: { ...process.env, FAST: '1', PORT: String(port), STATE_SECRET: SECRET }, stdio: ['ignore', 'pipe', 'inherit'] }); p.stdout.on('data', (d) => { if (String(d).includes('起動')) r(p); }); });
// 画面と同じ組み立て方をする相手
async function open(url, delta) {
  const s = io(url, { transports: ['websocket'], forceNew: true, reconnection: false, auth: delta ? { delta: 1 } : {} }), c = { s, state: null, me: null, bytes: 0, have: {}, full: 0, part: 0, syncs: 0, all: [], keep: true, beat: true };
  s.onAny((e, m) => { c.bytes += JSON.stringify([e, m]).length; });
  for (const ch of ['state', 'me']) {
    const got = (v) => { c[ch] = v; if (ch === 'state' && c.keep) c.all.push(JSON.stringify(v)); if (ch === 'state' && v.hostAway) c.sawAway = true; if (c.on) c.on(ch); };
    s.on(ch, got);
    s.on(ch + '+', (m) => {
      if ('f' in m) { c.have[ch] = { s: m.s, v: m.f }; c.full++; } else if (!c.have[ch] || c.have[ch].s !== m.b) { c.syncs++; s.emit('sync'); return; } else { c.have[ch] = { s: m.s, v: apply(c.have[ch].v, m.p) }; c.part++; }
      got(clone(c.have[ch].v));
    });
  }
  s.on('beat', (f) => { if (c.beat) f(); }); s.on('host:vault', (v) => { c.vault = v; c.vaults = (c.vaults || 0) + 1; });
  c.ask = (e, d) => new Promise((r) => s.emit(e, d, r)); await new Promise((r) => s.once('connect', r)); return c;
}
const act = (c) => { // 自分の番なら動く
  const s = c.state, m = c.me, ev = s && s.event; if (!s || !m || s.phase !== 'playing') return; const k = [s.stage, s.askId, ev && ev.id, ev && ev.detail && ev.detail.step].join(); if (c.last === k) return;
  if (s.stage === 'await_spin' && s.currentId === c.id && !s.hostAway) { c.last = k; c.s.emit('player:spin', { askId: s.askId }); } else if (s.stage === 'event' && ev.actorId === c.id) { c.last = k; c.s.emit('player:ack', { eventId: ev.id }); } else if (s.stage === 'choice' && ev.actorId === c.id && m.eventId === ev.id) { const o = ev.options.concat(m.options).filter((x) => !x.disabled && x.key !== 'back' && !/^[cu]:/.test(x.key)); if (o.length) { c.last = k; c.s.emit('player:choose', { key: o[Math.floor(Math.random() * o.length)].key, eventId: ev.id }); } }
};
(async () => {
  // 差の部品
  const rnd = (d) => { const r = Math.random(); if (d < 1 || r < 0.35) return [0, 1, -5, 'あ', '', null, true, false][Math.floor(Math.random() * 8)]; if (r < 0.6) return Array.from({ length: Math.floor(Math.random() * 4) }, () => rnd(d - 1)); return Object.fromEntries(Array.from({ length: Math.floor(Math.random() * 5) }, () => ['abcrsnx'[Math.floor(Math.random() * 7)], rnd(d - 1)])); };
  for (let i = 0; i < 20000; i++) { const a = rnd(4), b = Math.random() < 0.5 ? rnd(4) : (() => { const c = clone(a); if (c && typeof c === 'object') { const k = Object.keys(c)[0]; if (k !== undefined) c[k] = rnd(2); } return c; })(), before = JSON.stringify(a); assert.deepStrictEqual(apply(a, clone(diff(a, b))), b); assert.strictEqual(JSON.stringify(a), before); if (!diff(a, b)) assert.deepStrictEqual(a, b); }
  ok(true, '差を作って当てると元どおりになり、前の状態は書き換えない（2万通り）');
  const port = await freePort(), url = 'http://127.0.0.1:' + port; let srv = await serve(port);
  try {
    // 20人で最後まで：差で受け取る人と、全体で受け取る人を混ぜる
    const h = await open(url, true), R = await h.ask('host:create', { board: 'kamakura-86-v4' }), P = [];
    for (let i = 0; i < 20; i++) { const c = await open(url, i !== 19); c.pid = crypto.randomBytes(12).toString('hex'); const r = await c.ask('player:join', { code: R.code, pid: c.pid, name: '人' + (i + 1) }); assert(r.ok); c.id = r.playerId; c.keep = i === 0 || i === 19; P.push(c); } // 見比べる2人の分だけ溜める（全員分を溜めると、テスト自身がメモリの掃除で固まり、大画面の返事が遅れる）
    const x = await open(url, true); ok(!(await x.ask('player:join', { code: R.code, pid: crypto.randomBytes(12).toString('hex'), name: '21人目' })).ok, '20人まで参加でき、21人目は入れない'); x.s.close();
    ok(new Set(P[0].state.players.map((p) => p.color)).size === 20, '20人の車の色がすべて違う');
    const old = P[19], base = [h, ...P].map((c) => c.all.length); for (const c of P) c.on = () => act(c);
    await wait(900); h.s.emit('host:start'); ok(await until(() => h.state.phase === 'over', 120000), '20人で最後まで遊べる'); ok(!h.sawAway, 'ロビーで待ったあとに始めても、つながっている間は待機にならない');
    await wait(150); const A = old.all.slice(base[20]).map((v) => JSON.stringify(sort(JSON.parse(v)))), B = P[0].all.slice(base[1]).map((v) => JSON.stringify(sort(JSON.parse(v)))), H = h.all.slice(base[0]).map((v) => JSON.stringify(sort(JSON.parse(v))));
    ok(A.length > 500 && A.join() === B.join() && A.join() === H.join(), `差で組み立てた状態が、全体で送った状態と ${A.length} 回すべて一致する`);
    ok(P.every((c) => !c.syncs) && h.syncs === 0, '取り直しは一度も起きない');
    ok(P[0].bytes < old.bytes / 12, `スマホ1台の受信量 ${(old.bytes / 1e6).toFixed(1)}MB → ${(P[0].bytes / 1e6).toFixed(2)}MB`); console.log(`    大画面 ${(h.bytes / 1e6).toFixed(2)}MB（控え ${h.vaults} 通）`);
    // わざと番号をずらすと、全体を取り直して追いつく
    h.s.emit('host:reset'); await until(() => h.state.phase === 'lobby'); await wait(80); P[1].have.state.s = 999999; h.s.emit('host:start'); ok(await until(() => P[1].syncs > 0 && P[1].state.phase === 'playing'), '番号が飛んだら、全体を取り直して続けられる');
    // 大画面が切れたら次のルーレットを待ち、戻ったら続ける
    for (const c of P) c.on = null; await wait(150); const cur = () => P.find((c) => c.id === old.state.currentId);
    for (let i = 0; i < 200 && old.state.stage !== 'await_spin'; i++) { P.forEach(act); await wait(15); }
    h.s.close(); ok(await until(() => old.state.hostAway && P[0].state.hostAway), '大画面が切れると、待機がスマホに伝わる'); const turn = old.state.askId; cur().s.emit('player:spin', { askId: turn }); await wait(150); ok(old.state.stage === 'await_spin' && old.state.askId === turn, '待っている間は回せない');
    let h2 = await open(url, true); const a1 = await h2.ask('host:attach', { code: R.code, hostKey: R.hostKey, light: 1 }); ok(a1.ok && await until(() => !old.state.hostAway) && h2.state, '大画面は控えを送らずに戻れて、待機が終わる'); cur().s.emit('player:spin', { askId: old.state.askId }); ok(await until(() => old.state.stage !== 'await_spin' || old.state.askId !== turn), '戻ったら回せる');
    for (let i = 0; i < 300 && old.state.stage !== 'await_spin'; i++) { P.forEach(act); await wait(15); }
    h2.beat = false; ok(await until(() => old.state.hostAway, 3000), '通信路が開いたまま届かなくなったときも待つ'); h2.beat = true; ok(await until(() => !old.state.hostAway, 3000), '返事が戻れば続ける');
    h2.s.close(); await until(() => old.state.hostAway); ok(await until(() => !old.state.hostAway, 4000), '大画面が戻らないときは、上限の時間で待つのをやめる（止まったままにならない）');
    h2 = await open(url, true); await h2.ask('host:attach', { code: R.code, hostKey: R.hostKey, light: 1 }); await until(() => h2.vault); await wait(200);
    // サーバーが再起動：軽い名乗りには「控えが必要」と返り、控えで元どおりになる
    const want = JSON.stringify(h2.state.players.map((p) => [p.id, p.tileId, p.money, p.job && p.job.id])), v = h2.vault; for (const c of [...P, h2]) c.s.close(); await wait(100); h2.s.close(); srv.kill(); await new Promise((r) => srv.once('exit', r)); srv = await serve(port);
    const h3 = await open(url, true), need = await h3.ask('host:attach', { code: R.code, hostKey: R.hostKey, light: 1 }); ok(!need.ok && need.need, 'サーバーに部屋がなければ、控えを求める'); const back = await h3.ask('host:attach', { code: R.code, hostKey: R.hostKey, board: 'kamakura-86-v4', vault: v }); await until(() => h3.state); ok(back.ok && back.restored && JSON.stringify(h3.state.players.map((p) => [p.id, p.tileId, p.money, p.job && p.job.id])) === want, '圧縮した控えから、10人の位置とお金が元どおりになる'); h3.s.close();
    // 前の版の（圧縮していない）控えも読める
    process.env.STATE_SECRET = SECRET; const V = require('../src/game/stateVault.js'), iv = crypto.randomBytes(12), k = crypto.createHash('sha256').update(`jinsei-vault|${SECRET}|${R.hostKey}`).digest(), c = crypto.createCipheriv('aes-256-gcm', k, iv), body = Buffer.concat([c.update(JSON.stringify({ a: 'あ' }), 'utf8'), c.final()]);
    assert.deepStrictEqual(V.open(Buffer.concat([iv, c.getAuthTag(), body]).toString('base64'), R.hostKey), { a: 'あ' }); assert.strictEqual(V.open(v.slice(0, -8) + 'AAAAAAA=', R.hostKey), null); ok(true, '前の版の控えも読め、書き換えた控えは受け付けない');
    console.log(`軽い通信：${n}件すべて成功`); process.exitCode = 0;
  } catch (e) { console.error('  ✘ ' + e.message); process.exitCode = 1; } finally { srv.kill(); setTimeout(() => process.exit(), 300); }
})();
function sort(v) { return Array.isArray(v) ? v.map(sort) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sort(v[k])])) : v; }
