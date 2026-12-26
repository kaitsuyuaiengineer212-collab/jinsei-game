'use strict';
/*
 * スマホで画面を離れて戻ったときの復帰（iPhone を想定）
 * 間に中継を置き、「スマホは接続中と思っているのに、実は通信が止まっている」状態を作る。
 * 本物の iPhone の代わりにはならない（離れている間に時計や通信が止まる動きはまねているだけ）。
 */
const path = require('path'), fs = require('fs'), net = require('net');
const { spawn } = require('child_process');
const { chromium, devices } = require('playwright');
const { io } = require('socket.io-client');
const OUT = path.join(__dirname, '..', 'screenshots', 'resume');
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) bad++; console.log((c ? '  ✔ ' : '  ✖ ') + m); };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (fn, ms = 10000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await Promise.resolve().then(fn).catch(() => false)) return Date.now() - t + 1; await wait(60); } return 0; };

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await freePort(), via = await freePort(), D = 'http://localhost:' + port, B = 'http://localhost:' + via;
  let srv;
  const boot = async () => { srv = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env: { ...process.env, PORT: String(port), FAST: '1', JG_TEST: '1', JG_TEST_SPINS: '3*' }, stdio: 'ignore' }); await until(() => fetch(D + '/healthz').then((r) => r.ok)); };
  await boot();
  const pairs = new Set();
  const relay = net.createServer((a) => { const b = net.connect(port, 'localhost'), p = { a, b, dead: false }; pairs.add(p); a.on('data', (d) => p.dead || b.write(d)); b.on('data', (d) => p.dead || a.write(d)); const end = () => { pairs.delete(p); a.destroy(); b.destroy(); }; for (const s of [a, b]) { s.on('error', end); s.on('close', () => { if (!p.dead) end(); }); } }).listen(via);
  const freeze = () => { for (const p of pairs) p.dead = true; }; // 今ある通信だけを黙って止める。新しい通信は通る
  const thaw = () => { for (const p of pairs) if (p.dead) { pairs.delete(p); p.a.destroy(); p.b.destroy(); } }; // 止めた通信を片づける（実際は回線側がいずれ閉じる）

  const args = ['--use-gl=angle'];
  const br = await chromium.launch({ args }).catch(() => chromium.launch({ channel: 'chrome', args }));
  const { defaultBrowserType, ...IPHONE } = devices['iPhone 13'];
  const errs = [];
  const phone = async (ctx) => { const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(String(e))); return p; };
  const newPhone = async () => { const c = await br.newContext(IPHONE); await c.addInitScript(() => { delete Navigator.prototype.vibrate; }); return c; };
  const vis = (p, v) => p.evaluate((v) => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => v === 'hidden' }); document.dispatchEvent(new Event('visibilitychange')); }, v);
  const st = (p, f) => p.evaluate(f);
  // 大画面の代わり（直接つなぐ）
  const host = async (board) => { const s = io(D, { transports: ['websocket'], forceNew: true }), h = { s, state: null }; s.on('state', (x) => { h.state = x; }); s.on('host:vault', (v) => { h.vault = v; }); await new Promise((r) => s.on('connect', r)); Object.assign(h, await new Promise((r) => s.emit('host:create', { board }, r))); return h; };
  const pushOn = (h) => { const s = h.state; if (s.stage === 'await_spin') h.s.emit('host:spin', { askId: s.askId }); else if (s.stage === 'event') h.s.emit('host:next', { eventId: s.event.id }); else if (s.stage === 'choice') h.s.emit('host:choose', { key: s.event.options.find((o) => !o.disabled).key, eventId: s.event.id }); };
  const drive = (h, f, ms) => until(() => { if (f(h.state)) return true; pushOn(h); return false; }, ms);
  const enter = async (p, code, name) => { await p.goto(B + '/play?room=' + code); await p.fill('#nameInput', name); await p.click('#joinBtn'); await p.waitForSelector('#game:not([hidden])'); };
  const toast = (p) => p.textContent('#ptoast');

  try {
    const h = await host('kamakura-86-v4'), c1 = await newPhone(), p1 = await phone(c1), c2 = await newPhone(), p2 = await phone(c2);
    await p1.goto(B + '/'); ok(await p1.isHidden('#resume'), '参加したことがない人のトップページには「続き」が出ない');
    await enter(p1, h.code, 'あおい'); await enter(p2, h.code, 'けんた');
    const id1 = await st(p1, () => __jg.myId);
    ok(await p1.locator('#btnVib').count() === 0, '振動ボタンはない');
    h.s.emit('host:start'); await until(() => h.state.phase === 'playing');

    console.log('[1] 離れている間に通信が黙って切れた');
    const seen = await st(p1, () => __jg.state.turnId);
    await vis(p1, 'hidden'); freeze();
    await drive(h, (s) => s.turnId > seen && s.currentId === id1 && s.stage === 'await_spin');
    await wait(4200);
    ok(await st(p1, () => __jg.state.turnId) === seen && await st(p1, () => __jg.linked), '（前提）スマホは「接続中」のまま古い画面で止まっている');
    await vis(p1, 'visible');
    const ms = await until(() => st(p1, `__jg.linked && __jg.state.turnId === ${h.state.turnId}`), 25000);
    ok(ms && ms < 5000, `戻ると5秒以内に今の状態になる（${ms}ミリ秒）`);
    ok(await until(async () => /おかえりなさい。あなたの番です/.test(await toast(p1)), 3000), '戻ったときに、自分の番だと分かる：' + await toast(p1)); await p1.screenshot({ path: path.join(OUT, '1-back.png') });
    ok(await until(() => p1.isEnabled('#spinBtn'), 3000), 'ルーレットのボタンが押せる');
    const t0 = h.state.askId; await p1.click('#spinBtn', { force: true });
    ok(await until(() => h.state.askId !== t0 || h.state.stage !== 'await_spin'), '押すとゲームが進む');

    thaw();
    console.log('[2] ページが閉じられた');
    await drive(h, (s) => s.stage === 'choice' && s.event.kind === 'jobPick' && s.event.actorId === id1);
    await p1.waitForSelector('#sheet .pick'); await p1.locator('#sheet .pick').nth(1).click(); // 2番目の候補を選びかけ
    const want = await p1.locator('#sheet .pick').nth(1).getAttribute('data-key');
    await p1.reload();
    ok(await until(() => p1.locator(`#sheet .pick[data-key="${want}"][aria-pressed="true"]`).count(), 5000), '読み込み直しても、選びかけの仕事が残る'); await wait(300); await p1.screenshot({ path: path.join(OUT, '2-reload.png') });
    await p1.locator('.sh-peek button').first().click(); await p1.reload();
    ok(await until(() => p1.isVisible('#viewer')), '開いていたステータス画面も戻る');
    await p1.close();
    const p1b = await phone(c1); await p1b.goto(B + '/');
    ok(await p1b.isVisible('#resume') && (await p1b.textContent('#resume')).includes('あおい'), 'タブを閉じても、トップページに「続きに戻る」が出る'); await p1b.screenshot({ path: path.join(OUT, '3-top.png') });
    await p1b.click('#resume');
    ok(await until(() => st(p1b, `__jg.myId === '${id1}' && !!__jg.state`)), '押すと同じ人として戻る');

    console.log('[3] 別のブラウザで開き直した');
    const link = p1b.url(), c3 = await newPhone(), p3 = await phone(c3);
    ok(/#me=/.test(link), '参加後のURLに自分の席が入る');
    await p3.goto(link); ok(await p3.isVisible('#seatBack') && await p3.isHidden('#joinForm'), '続きに戻るか、別の人として参加するかを選べる'); await p3.screenshot({ path: path.join(OUT, '4-seat.png') });
    await p3.click('#seatBack');
    const same = await until(() => st(p3, `__jg.myId === '${id1}' && !!__jg.me`));
    ok(same && h.state.players.length === 2, '「続きに戻る」で同じ人になる（人数は増えない）' + (same ? '' : await st(p3, () => JSON.stringify([__jg.myId, !!__jg.me, __jg.linked, !!__jg.state, document.querySelector('#joinError').textContent, localStorage.jg_joined]))) + h.state.players.length);
    const c4 = await newPhone(), p4 = await phone(c4); await p4.goto(link); await p4.click('#seatNew'); await p4.fill('#nameInput', 'さくら'); await p4.click('#joinBtn');
    ok(await until(() => h.state.players.length === 3) && await st(p4, () => __jg.myId) !== id1, '「別の人として参加する」なら新しい人になる');

    console.log('[4] 離れている間にサーバーが再起動した');
    const before = JSON.stringify(h.state.players.map((q) => [q.name, q.money, q.tileId])); await wait(300);
    await vis(p3, 'hidden'); srv.kill('SIGKILL'); await wait(300); await boot();
    await until(() => h.s.connected); h.s.emit('host:attach', { code: h.code, hostKey: h.hostKey, snapshot: h.state, vault: h.vault });
    await wait(500); await vis(p3, 'visible');
    ok(await until(() => st(p3, () => __jg.linked && !!__jg.me), 12000) && JSON.stringify(h.state.players.map((q) => [q.name, q.money, q.tileId])) === before, '戻ると、お金も位置も同じまま続けられる');

    console.log('[5] 参加前に離れた・部屋が変わった');
    const h2 = await host('kamakura-86-v4'), c0 = await newPhone(), p0 = await phone(c0);
    await c0.route('**/socket.io/?*', async (r) => { await wait(1200); await r.continue().catch(() => {}); }); await c0.routeWebSocket(/socket\.io/, () => {}); // 遅い回線
    const h0 = await host('kamakura-86-v4'); await p0.goto(B + '/play?room=' + h0.code); await p0.fill('#nameInput', 'はなこ'); await p0.click('#joinBtn');
    ok(await p0.isHidden('#joinError') && /つないでいます/.test(await p0.textContent('#joinBtn')), '遅い回線で、開いてすぐ「参加する」を押してもエラーにしない');
    ok(await until(() => h0.state.players.length === 1, 12000), 'つながりしだい、そのまま参加できる'); await c0.close();
    const c5 = await newPhone(), p5 = await phone(c5);
    await p5.goto(B + '/play?room=' + h2.code); await p5.fill('#nameInput', 'たろう'); await vis(p5, 'hidden'); freeze(); await wait(5200); await vis(p5, 'visible'); await wait(700);
    await p5.click('#joinBtn'); ok(await until(() => h2.state.players.length === 1, 6000), '名前を入れる途中で離れても、戻って参加できる'); thaw();
    await p5.goto('about:blank'); await p5.goto(B + '/play?room=ZZZZ'); await p5.fill('#nameInput', 'たろう'); await p5.click('#joinBtn');
    ok(await until(() => p5.isVisible('#roomInput')), '部屋が見つからないときは、コードを入れ直せる');
    await p5.fill('#roomInput', h2.code); await p5.click('#joinBtn'); ok(await until(() => st(p5, () => __jg.linked)), '正しいコードで入れる');

    console.log('[6] 前の盤面');
    for (const b of ['kamakura-72-v2', 'kamakura-72-v1', 'classic-45']) {
      const o = await host(b), c = await newPhone(), p = await phone(c); await enter(p, o.code, 'みさき'); await vis(p, 'hidden'); freeze(); o.s.emit('host:start'); await until(() => o.state.phase === 'playing'); await vis(p, 'visible');
      const t = await until(() => st(p, () => __jg.state.phase === 'playing'), 25000); ok(t && t < 5000, `${b} でも、戻ると今の状態になる（${t}ミリ秒）`); thaw();
    }
    ok(errs.length === 0, 'ページのエラーが0件' + (errs[0] ? '：' + errs.slice(0, 3).join(' / ') : ''));
  } finally { await br.close(); srv.kill(); relay.close(); }
  console.log(bad ? `❌ ${bad} / ${n} 件失敗` : `✅ ${n} 件合格`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
