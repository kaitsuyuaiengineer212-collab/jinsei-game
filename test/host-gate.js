'use strict';
/*
 * 大画面の開き直し（3つのブラウザエンジン）
 *   黙って別の部屋を作らないこと。続きに戻れること。戻れないときは理由が出て、押すまで何も作られないこと。
 *   node test/host-gate.js [chromium|webkit|firefox …]
 */
const path = require('path'), fs = require('fs'), net = require('net'), { spawn } = require('child_process');
const pw = require('playwright'), { io } = require('socket.io-client');
const OUT = path.join(__dirname, '..', 'screenshots', 'host-gate');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (fn, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await Promise.resolve().then(fn).catch(() => false)) return true; await wait(50); } return false; };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const engines = process.argv.slice(2).length ? process.argv.slice(2) : ['chromium', 'webkit', 'firefox'];
let n = 0, bad = 0;

async function run(name) {
  const say = [], ok = (c, m) => { n++; if (!c) bad++; say.push((c ? '  ✔ ' : '  ✖ ') + m); };
  let br;
  try { br = await pw[name].launch(); } catch (e) { if (name !== 'chromium') { console.log(`[${name}] 入っていないので確認していません（npx playwright install ${name}）`); return; } br = await pw.chromium.launch({ channel: 'chrome' }); }
  const port = await freePort(), B = 'http://localhost:' + port;
  let srv;
  const boot = async () => { srv = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env: { ...process.env, PORT: String(port), FAST: '1', STATE_SECRET: 'gate-test' }, stdio: 'ignore' }); await until(() => fetch(B + '/healthz').then((r) => r.ok)); };
  const count = async () => (await (await fetch(B + '/healthz')).json()).rooms, errs = [];
  const open = async (ctx, url) => { const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(String(e))); await p.goto(B + url); return p; };
  const ready = (p) => until(() => p.evaluate(() => !!(window.__jg && __jg.state) && /^[A-Z]{4}$/.test(document.querySelector('#roomCode').textContent)));
  const st = (p) => p.evaluate(() => ({ code: __jg.state.code, turn: __jg.state.turnId, phase: __jg.state.phase, players: __jg.state.players.map((x) => x.name + x.money + x.tileId).join() }));
  const gate = (p) => until(() => p.isVisible('#gate')), title = (p) => p.textContent('#gateTitle');
  // 見て確かめるための画像。合否は上下の ok で決めるので、撮れないマシンでは、その旨を書いて続ける
  const shot = (pg, what) => pg.screenshot({ path: path.join(OUT, name + '-' + what + '.png') }).catch((e) => say.push('  （画像なし：' + what + '。' + e.message.split('\n')[0] + '）'));
  const phones = [];
  const join = async (code, nm, i) => { const s = io(B, { transports: ['websocket'], forceNew: true }); await new Promise((r) => s.on('connect', r)); await new Promise((r) => s.emit('player:join', { code, pid: 'gate_player_' + name + '_' + i, name: nm }, r)); phones.push(s); return s; };
  try {
    await boot();
    const c1 = await br.newContext({ viewport: { width: 1280, height: 720 } }), c2 = await br.newContext({ viewport: { width: 1280, height: 720 } });
    let p = await open(c1, '/host3d?mode=2d');
    ok(await ready(p) && !await p.isVisible('#gate'), '初めて開くと、何も聞かずに部屋ができる');
    const code = (await st(p)).code;
    await p.close(); p = await open(c1, '/host3d?mode=2d');
    ok(await ready(p) && !await p.isVisible('#gate'), 'だれも参加していない部屋のことは聞かない');
    const room = (await st(p)).code;
    await join(room, 'あおい', 1); await join(room, 'けんた', 2);
    await until(() => p.evaluate(() => __jg.state.players.length === 2)); await p.click('#btnStart');
    for (let i = 0; i < 12; i++) { await p.evaluate(() => { const b = document.querySelector('#proxySpin'); if (!b.hidden) b.click(); }); phones[0].emit('player:spin', {}); phones[1].emit('player:spin', {}); await wait(60); }
    await wait(700); const before = await st(p), rooms = await count();

    const other = await open(c2, '/host3d?mode=2d&room=' + room);
    ok(await gate(other) && (await title(other)).includes(room), '別のブラウザで開くと、開けない理由が出る：' + await title(other));
    await wait(500); ok(await count() === rooms, '理由が出ている間は、部屋が増えない');
    await shot(other, '開けない');
    const ghost = await open(c2, '/host3d?mode=2d&room=ZZZZ');
    ok(await gate(ghost) && await count() === rooms, '存在しないコードでも、理由が出て部屋は増えない');
    await ghost.keyboard.press('Enter');
    ok(await ready(ghost) && await count() === rooms + 1 && (await st(ghost)).code !== room, 'キーボードだけで「新しい部屋を作る」を選べる');

    await other.close(); await ghost.close(); // 開いたままだと、再起動のあとに自分の部屋を戻しに来て、部屋の数が変わる
    await p.reload(); ok(await ready(p) && !await p.isVisible('#gate') && (await st(p)).code === room, '読み込み直しでは、聞かずに同じ部屋に戻る');
    await p.close(); p = await open(c1, '/host3d?mode=2d');
    ok(await gate(p) && (await p.textContent('#gateBack')).includes(room), '閉じて開き直すと「続きに戻る」が出る：' + await p.textContent('#gateBack'));
    await shot(p, '続きに戻る');
    await p.click('#gateBack'); await ready(p);
    const after = await st(p);
    ok(after.code === room && after.players === before.players && after.phase === 'playing', '1回押すと、同じ部屋・同じお金・同じ位置に戻る');

    await wait(900); const kept = await st(p); srv.kill(); await wait(300); await boot();
    ok(await until(async () => (await count()) === 1) && await until(async () => { const s = await st(p); return s.code === room && s.players === kept.players; }) && !await p.isVisible('#gate'), 'サーバーが再起動しても、開いたままの大画面は続きから');
    await p.close(); srv.kill(); await wait(300); await boot();
    const c1b = await open(c1, '/healthz'); await c1b.evaluate((c) => { localStorage.removeItem('jg_snap_' + c); localStorage.removeItem('jg_vault_' + c); }, room); await c1b.close();
    p = await open(c1, '/host3d?mode=2d&room=' + room);
    ok(await gate(p) && (await title(p)).includes('見つかりません') && await count() === 0, '記録が残っていないときは、空の部屋を作らずに知らせる：' + await title(p) + '（部屋の数' + await count() + '）');
    await p.click('#gateNew'); ok(await ready(p) && await count() === 1, 'そこから新しい部屋を作れる');

    const s = io(B, { transports: ['websocket'], forceNew: true }), got = []; await new Promise((r) => s.on('connect', r)); s.on('state', (x) => got.push(x.code));
    const a = await new Promise((r) => s.emit('host:create', {}, r)), b = await new Promise((r) => s.emit('host:create', {}, r)); await wait(150); got.length = 0;
    await join(a.code, 'さくら', 3); await wait(200);
    ok(a.code !== b.code && !got.includes(a.code), '1つの接続で部屋を作り直すと、前の部屋の状態は届かなくなる'); s.close();

    const pv = await open(c2, '/preview'), n0 = await count();
    ok(await until(() => pv.evaluate(() => { const f = document.querySelector('iframe').contentWindow; return !!(f.__jg && f.__jg.state) && f.document.querySelector('#gate').hidden; })) && n0 >= 1, '/preview は、聞かずにそのまま始まる');
    ok(!errs.length, 'ページのエラーが0件 ' + errs.slice(0, 2).join(' / '));
    void code;
  } catch (e) { ok(false, '途中で止まった：' + e.stack.slice(0, 400)); } finally { phones.forEach((s) => s.close()); srv && srv.kill(); await br.close(); }
  console.log(`[${name}]\n` + say.join('\n'));
}
(async () => { fs.mkdirSync(OUT, { recursive: true }); await Promise.all(engines.map(run)); console.log(bad ? `✖ ${bad}件失敗／${n}件` : `✅ ${n} 件合格`); process.exit(bad ? 1 : 0); })();
