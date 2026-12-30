'use strict';
/*
 * 続けて切れたあとも、スマホがひとりでに戻るか
 * ①切る ②つながり直して席に戻る返事を待つ間に、また切る ③落ち着いてから、もう一度切る
 * 以前は③のあと「再接続中…」のまま戻らなかった（Safari 系で毎回起きた）。
 */
const path = require('path'), net = require('net');
const { spawn } = require('child_process');
const { chromium, webkit, devices } = require('playwright');
const { io } = require('socket.io-client');
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) bad++; console.log((c ? '  ✔ ' : '  ✖ ') + m); };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (fn, ms = 10000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await Promise.resolve().then(fn).catch(() => false)) return Date.now() - t + 1; await wait(50); } return 0; };

(async () => {
  const port = await freePort(), D = 'http://localhost:' + port;
  const srv = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env: { ...process.env, PORT: String(port), FAST: '1' }, stdio: 'ignore' });
  const { defaultBrowserType, ...IPHONE } = devices['iPhone 13'];
  const errs = [], open = [];
  const run = async (label, br, board) => {
    const via = await freePort(), pairs = new Set();
    // 中継。返事を150ミリ秒遅らせ、「席に戻る返事を待つ間」を作る
    const relay = net.createServer((a) => {
      const b = net.connect(port, 'localhost'), end = () => { pairs.delete(a); a.destroy(); b.destroy(); };
      pairs.add(a); a.on('data', (d) => b.write(d)); b.on('data', (d) => setTimeout(() => { if (!a.destroyed) a.write(d); }, 150));
      for (const s of [a, b]) { s.on('close', end); s.on('error', end); }
    }).listen(via);
    open.push(relay);
    const cut = () => { for (const a of [...pairs]) a.destroy(); };
    const h = io(D, { transports: ['websocket'], forceNew: true }); open.push(h);
    let state = null; h.on('state', (s) => { state = s; });
    await new Promise((r) => h.on('connect', r));
    const { code } = await new Promise((r) => h.emit('host:create', { board }, r));
    const p = await (await br.newContext(IPHONE)).newPage(); p.on('pageerror', (e) => errs.push(String(e)));
    await p.addInitScript(() => { // つながった回数を数える
      let f; window.__links = 0;
      Object.defineProperty(window, 'io', { configurable: true, get: () => f, set: (v) => { f = Object.assign((...a) => { const s = v(...a); window.__s = s; s.on('connect', () => { window.__links++; }); return s; }, v); } });
    });
    await p.goto(`http://localhost:${via}/play?room=${code}`); await p.fill('#nameInput', 'あおい'); await p.click('#joinBtn');
    await until(() => state && state.players.length === 1); await wait(1200);
    const k = await p.evaluate(() => window.__links);
    cut(); await p.waitForFunction((k) => window.__links > k, k, { polling: 10, timeout: 15000 }); await wait(30);
    cut();
    const mid = await until(() => p.evaluate(() => window.__s.connected).then((c) => c && state.players[0].connected), 12000); await wait(5000);
    cut(); await until(() => !state.players[0].connected, 5000);
    const ms = await until(async () => state.players[0].connected && await p.evaluate(() => window.__s.connected), 15000);
    ok(mid && ms && ms < 8000 && state.players.length === 1, `${label}：続けて切れても同じ席に戻る（${ms ? ms + 'ミリ秒' : '15秒たっても戻らない'}）`);
    ok(await p.isVisible('#game'), `${label}：ゲームの画面のまま`);
  };
  const brs = [];
  try {
    if (!await until(() => fetch(D + '/healthz').then((r) => r.ok))) throw new Error('サーバーが起動しない');
    const wk = await webkit.launch(); brs.push(wk);
    const cr = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' })); brs.push(cr);
    await Promise.all([
      run('Safari系・110マス', wk, 'kamakura-110-party-v3'), run('Safari系・86マス', wk, 'kamakura-86-v4'), run('Safari系・45マス', wk, 'classic-45'),
      run('Chrome・110マス', cr, 'kamakura-110-party-v3'),
    ]);
    ok(errs.length === 0, 'ページのエラーが0件' + (errs[0] ? '：' + errs[0] : ''));
  } finally { for (const b of brs) await b.close(); for (const o of open) o.close(); srv.kill(); }
  console.log(bad ? `❌ ${bad} / ${n} 件失敗` : `✅ ${n} 件合格`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
