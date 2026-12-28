'use strict';
/*
 * 回数の制限と、障害の記録のテスト（実際のサーバー。送信元は X-Forwarded-For でまねる）
 */
const { spawn } = require('child_process'), net = require('net'), path = require('path'), crypto = require('crypto'), assert = require('assert');
const { io } = require('socket.io-client');
const ROOT = path.join(__dirname, '..'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (fn, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await fn()) return true; await wait(20); } return false; };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log('  ✔ ' + m); };
const all = [];
async function serve(env, args = ['server.js']) {
  const port = await freePort(), o = { port, url: 'http://127.0.0.1:' + port, log: '', code: null };
  o.p = spawn(process.execPath, args, { cwd: ROOT, env: { ...process.env, FAST: '1', STATE_SECRET: 'limits-test', PORT: String(port), ...env } }); all.push(o.p);
  for (const s of [o.p.stdout, o.p.stderr]) s.on('data', (d) => { o.log += d; }); o.p.on('exit', (c) => { o.code = c; });
  assert(await until(() => o.log.includes('起動')), 'サーバーが起動しない ' + o.log); return o;
}
const open = (sv, ip) => new Promise((r) => { const s = io(sv.url, { transports: ['websocket'], forceNew: true, reconnection: false, extraHeaders: ip ? { 'x-forwarded-for': ip } : {} }); s.ask = (e, d) => new Promise((q) => s.emit(e, d, q)); s.once('connect', () => r(s)); });
const pid = () => crypto.randomBytes(12).toString('hex'), codeOf = (i) => 'Q' + 'ABCDEFGHJK'[Math.floor(i / 100) % 10] + 'ABCDEFGHJK'[Math.floor(i / 10) % 10] + 'ABCDEFGHJK'[i % 10];
(async () => {
  try {
    const sv = await serve({}), h = await open(sv, '10.0.0.1'), room = await h.ask('host:create', { board: 'kamakura-86-v4' });
    const ten = await Promise.all([...Array(20)].map(() => open(sv, '10.0.0.2')));
    // サーバー再起動の直後のまね：20人が、まだ無い部屋へ3秒ごとに入り直す（2分ぶんの40回）
    const lost = room.code === 'ZZZZ' ? 'YYYY' : 'ZZZZ';
    for (let k = 0; k < 40; k++) await Promise.all(ten.map((s) => s.ask('player:join', { code: lost, pid: pid(), name: 'x' })));
    const joined = await Promise.all(ten.map((s, i) => s.ask('player:join', { code: room.code, pid: pid(), name: 'ひと' + i })));
    ok(joined.every((r) => r.ok), '同じWi-Fiの20人が同じコードで800回入り直しても止められず、全員参加できる');

    const g = await open(sv, '10.0.0.3'), out = []; for (let i = 0; i < 40; i++) { const c = codeOf(i); if (c !== room.code) out.push(await g.ask('player:join', { code: c, pid: pid(), name: 'x' })); }
    ok(out.slice(0, 30).every((r) => r.reason === 'no_room') && out.slice(30).every((r) => r.reason === 'wait'), 'コードの総当たりは、1分に30種類で止まる');
    ok((await g.ask('player:join', { code: room.code, pid: pid(), name: 'x' })).reason === 'wait', '止められている間は、正しいコードかどうかも答えない');
    ok((await g.ask('host:attach', { code: room.code, hostKey: 'a'.repeat(32) })).error.includes('お休み'), '大画面の入口からも探れない');
    const page = (c, ip) => fetch(sv.url + '/play?room=' + c, { headers: { 'x-forwarded-for': ip } }).then((r) => r.text());
    ok(await page(room.code, '10.0.0.3') === await page('ZZYY', '10.0.0.3') && await page(room.code, '10.0.0.2') !== await page('ZZYY', '10.0.0.2'), 'スマホ画面のURLからも探れない（ふつうの人には正しい画面が出る）');
    ok((await (await open(sv, '10.0.0.4')).ask('player:join', { code: lost, pid: pid(), name: 'x' })).reason === 'no_room', 'ほかの回線の人には影響しない');

    const m = await open(sv, '10.0.0.5'), made = []; for (let i = 0; i < 14; i++) made.push(await m.ask('host:create', {}));
    ok(made.slice(0, 10).every((r) => r.ok) && made.slice(10).every((r) => !r.ok && r.error), '部屋の作成は、1分に10部屋で止まり、理由を返す');
    ok((await (await open(sv, '10.0.0.6')).ask('host:create', {})).ok, 'ほかの回線の人は部屋を作れる');
    const own = await open(sv, null); let good = 0; for (let i = 0; i < 40; i++) if ((await own.ask('host:create', {})).ok) good++;
    ok(good === 40, 'このPCの中からの直接の接続（開発・テスト）は数えない');

    const hd = (await fetch(sv.url + '/host3d')).headers;
    ok(hd.get('x-frame-options') === 'SAMEORIGIN' && hd.get('x-content-type-options') === 'nosniff' && hd.get('referrer-policy') === 'same-origin', '防御用のヘッダーが付く');

    const s2 = await serve({ MAX_ROOMS: '5', STUCK_MS: '700' }), keep = await open(s2, '10.1.0.1'), kept = await keep.ask('host:create', { board: 'kamakura-86-v4' });
    const guest = await open(s2, '10.1.0.2'), r1 = await guest.ask('player:join', { code: kept.code, pid: pid(), name: 'ひみつの名前' });
    for (let i = 0; i < 8; i++) { const s = await open(s2, '10.1.1.' + i); await s.ask('host:create', {}); s.close(); await wait(15); }
    const rooms = (await (await fetch(s2.url + '/healthz')).json()).rooms;
    ok(rooms <= 5 && (await (await open(s2, '10.1.0.3')).ask('player:join', { code: kept.code, pid: pid(), name: 'x' })).ok, `部屋の総数は上限（5）までで、使っている部屋は消えない（今${rooms}部屋）`);
    const hold = await Promise.all([...Array(4)].map(async (_, i) => { const s = await open(s2, '10.1.2.' + i); return s.ask('host:create', {}); })), full = await (await open(s2, '10.1.3.1')).ask('host:create', {});
    ok(hold.every((r) => r.ok) && !full.ok && full.error, '全部の部屋が使われているときは、新しい部屋を断って理由を返す');
    keep.on('beat', (f) => f()); keep.emit('host:start');
    ok(await until(() => s2.log.includes('"no_progress"')), '進まない部屋が記録に残る');
    const stuck = JSON.parse(s2.log.split('\n').find((l) => l.includes('no_progress'))); ok(stuck.waitingFor === 'person' && stuck.connected === true && stuck.stage === 'await_spin', '何を待っているかが分かる：' + JSON.stringify(stuck));

    // 予期しないエラー：控えを渡してから終わる
    const s3 = await serve({ BOOM: '1' }, ['-e', "require('./server.js');process.stdin.on('data',()=>{throw new Error('わざと起こしたエラー')})"]);
    const h3 = await open(s3, null); let vault = null, snap = null; h3.on('host:vault', (v) => { vault = v; }); h3.on('state', (s) => { snap = s; });
    const r3 = await h3.ask('host:create', { board: 'kamakura-86-v4' }), id3 = pid(), p3 = await open(s3, null); await p3.ask('player:join', { code: r3.code, pid: id3, name: 'あおい' }); h3.emit('host:start'); await until(() => snap && snap.phase === 'playing');
    s3.p.stdin.write('x'); ok(await until(() => s3.code !== null) && s3.code === 1 && s3.log.includes('"crash"') && s3.log.includes('わざと起こしたエラー'), '予期しないエラーは、内容を記録して終わる');
    const s4 = await serve({}), h4 = await open(s4, null); let st4 = null; h4.on('state', (s) => { st4 = s; });
    const r4 = await h4.ask('host:attach', { code: r3.code, hostKey: r3.hostKey, vault, snapshot: snap }); await until(() => st4);
    ok(r4.restored && st4.phase === 'playing' && st4.turnId === snap.turnId && s4.log.includes('"from":"full"'), '起動し直すと、最後の控えから続きに戻る');

    const text = [sv, s2, s3, s4].map((s) => s.log).join('\n');
    ok(![room.code, kept.code, r3.code].some((c) => text.includes('"' + c) || text.includes(' ' + c + ' ')) && !text.includes('ひみつの名前') && !text.includes(room.hostKey) && !text.includes(id3) && !text.includes('10.1.0.2'), '記録に、名前・ルームコード・鍵・席・IPアドレスが入らない');
    void r1; console.log(`回数の制限と記録：${n}件すべて成功`);
  } finally { for (const p of all) p.kill(); }
  process.exit(0);
})().catch((e) => { console.error('✖', e.stack); for (const p of all) p.kill(); process.exit(1); });
