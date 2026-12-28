'use strict';
/*
 * スマホの配置：下に固定したナビ、小さい画面、横向き、お知らせの位置、無反応になった回線（約20秒）
 *   iPhone と同じ WebKit で確かめる。 node test/phone-layout.js [chromium]
 */
const path = require('path'), fs = require('fs'), net = require('net'), pw = require('playwright');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const io = require('socket.io-client').io, engine = process.argv[2] || 'webkit', OUT = path.join(__dirname, '..', 'screenshots', 'phone-layout', engine);
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else { fails.push(m); console.log('  ✘ ' + m); } };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const SIZES = [[320, 460], [320, 568], [375, 553], [390, 664], [390, 844], [430, 740], [667, 331], [844, 340], [844, 390]];
(async () => {
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  process.env.PORT = String(await freePort());
  const log = console.log; console.log = () => {}; const { rooms, server } = require('../server.js'); await wait(300); console.log = log;
  const BASE = 'http://localhost:' + process.env.PORT, br = await pw[engine].launch().catch((e) => { if (engine !== 'chromium') throw e; return pw.chromium.launch({ channel: 'chrome' }); });
  const socket = async () => { const s = io(BASE, { transports: ['websocket'], forceNew: true }); s.on('beat', (f) => f()); await new Promise((r) => s.on('connect', r)); return s; };
  async function one([w, hh]) {
    const T = `${w}×${hh} `, host = await socket(), code = (await new Promise((r) => host.emit('host:create', { board: 'kamakura-86-v4' }, r))).code, g = rooms.get(code).game;
    const ctx = await br.newContext({ viewport: { width: w, height: hh }, hasTouch: true, deviceScaleFactor: 2 }), p = await ctx.newPage(), errs = []; p.on('pageerror', (e) => errs.push(String(e)));
    const shot = (n) => p.screenshot({ path: path.join(OUT, `${w}x${hh}-${n}.png`) }), box = (q) => p.evaluate((q) => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return { t: r.top, b: r.bottom, l: r.left, r: r.right, w: r.width, h: r.height }; }, q);
    const until = async (f, a, ms = 8000) => { for (let t = Date.now(); Date.now() - t < ms;) { if (await p.evaluate(f, a)) return true; await wait(50); } return false; };
    await p.goto(BASE + '/play?room=' + code); await p.fill('#nameInput', 'あおい'); await p.click('#joinBtn'); await p.waitForSelector('#game:not([hidden])');
    for (let i = 0; i < 9; i++) { const m = await socket(); await new Promise((r) => m.emit('player:join', { code, pid: ('' + i).repeat(24), name: 'なかま' + i }, r)); }
    const me = g.players.get(g.order[0]); g.start(); g.currentId = me.id; g.beginTurn(me.id); g.clearTimer(); g.emit(); await wait(350);
    // ナビ：いつも画面の下。「回す」は、スクロールしなくてもナビの上に全部見える
    const nav = await box('#nav'), sp = await box('#spinBtn'), wh = await box('#wheelBox');
    ok(Math.abs(nav.b - hh) < 1, T + 'ナビが画面の下にある ' + nav.b); ok(sp.b <= nav.t - 4 && sp.t >= 0 && sp.h >= 44, T + `「回す」がナビの上に全部見える（下端${Math.round(sp.b)}・ナビ${Math.round(nav.t)}）`); ok(wh.w >= 107 && wh.b <= nav.t, T + 'ルーレットの大きさ ' + Math.round(wh.w));
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), T + '横にはみ出さない'); await shot('番');
    ok(await until((n) => document.querySelectorAll('#others .orow').length === n, 9), T + 'ほかの9人が一覧にそろう'); // そろう前に測ると、下端がずれる
    await p.evaluate(() => scrollTo(0, 99999)); await wait(120); const n2 = await box('#nav'), last = await box('#others .orow:last-child');
    ok(Math.abs(n2.b - hh) < 1 && last.b <= n2.t, T + `一番下までスクロールしても、ナビは固定で、最後の人も隠れない（${Math.round(last.b)}/${Math.round(n2.t)}）`); await shot('一覧の下'); await p.evaluate(() => scrollTo(0, 0));
    for (const v of ['status', 'hand', 'map']) { await p.click(`#nav [data-view=${v}]`); ok(await p.evaluate(() => !document.querySelector('#viewer').hidden), T + v + 'が開く'); await p.click('#vwClose'); }
    // 待っている間の予想：「回す」と同じ場所に出て、ナビに隠れない。押す→相手が回す→当たりはずれ
    const mate = g.players.get(g.order[1]); mate.hand = []; g.beginTurn(mate.id); g.clearTimer(); g.emit(); await wait(250);
    const gs = await box('#guess'), n3 = await box('#nav'), gb = await box('[data-guess=low]'); ok(gs && gs.h > 0 && gs.b <= n3.t - 2 && gb.h >= 44 && (await box('#spinBtn')).h === 0, T + `予想がナビの上に全部見える（${Math.round(gs.b)}/${Math.round(n3.t)}）`);
    await p.click('[data-guess=low]'); ok(await until(() => document.querySelector('[data-guess=low]').getAttribute('aria-pressed') === 'true' && /予想しました/.test(document.querySelector('#guessText').textContent)), T + '予想を選べる'); if (w === 390 || w === 320 || w === 844) await shot('予想');
    g.testSpin = () => 3; g.doSpin(mate.id, false); await wait(150); ok(await p.evaluate(() => document.querySelector('[data-guess=high]').disabled && !/当たり|はずれ/.test(document.querySelector('#guessText').textContent)), T + '回っている間は変えられず、結果もまだ出ない');
    ok(await until(() => /当たり！（1回中1回）/.test(document.querySelector('#guessText').textContent)), T + '止まると当たりが出る'); if (w === 390) await shot('予想の結果');
    g.clearTimer(); g.testSpin = null; g.motion = null; g.flow = null; g.event = null; g.prompt = null; g.beginTurn(me.id); g.clearTimer(); g.emit(); await wait(250); ok(await p.evaluate(() => document.querySelector('#guess').hidden && !document.querySelector('#spinBtn').hidden && !document.querySelector('#spinBtn').disabled), T + '自分の番では「回す」に戻る');
    // お知らせ：部屋コードと接続表示に重ならない
    await p.click('#btnSound'); await wait(80); const to = await box('#ptoast'), top = await box('.topbar'); ok(to && to.h > 0 && to.t >= top.b - 1, T + `お知らせがヘッダーの下 ${Math.round(to.t)}/${Math.round(top.b)}`); if (w === 390) await shot('お知らせ');
    // 住宅の確認：購入額・残る現金・決めるボタンが、スクロールなしで見える
    const D = g.board.def, stop = D.tiles.find((t) => t.next.includes('T47')).id;
    me.job = D.jobs[0].id; me.money = 30000; me.hand = []; me.tileId = stop; me.progress = g.board.progressOf(stop, me.forkChoices); g.testSpin = () => 1; g.stage = 'await_spin'; g.pending = { purpose: 'move' };
    g.askId = g.nid(); g.doSpin(me.id, false); for (let i = 0; i < 200 && g.stage !== 'choice'; i++) await wait(50);
    const choose = (k) => { const o = g.event.options.find((x) => x.key.startsWith(k) && !x.disabled); return o && g.choose(me.id, false, o.key, g.event.id); };
    for (const k of ['k:house', 'k:h', 'r:', 'g:']) if (g.event && !(g.event.detail && g.event.detail.quote)) choose(k);
    g.emit(); await wait(900);
    const see = await p.evaluate(() => { const H = innerHeight, f = (e) => { if (!e) return false; const r = e.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= H + 1 && document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2) !== null; }; const c = [...document.querySelectorAll('.sh-price div')], s = document.querySelector('.sh-scroll').getBoundingClientRect(), roof = document.querySelectorAll('.sheet .sws')[1], rr = roof && roof.getBoundingClientRect(); return { price: c.length === 2 && c.every(f), text: c.map((x) => x.innerText.replace(/\s+/g, ' ')), buy: f(document.querySelector('#confirmBtn')), scroll: Math.round(s.height), roof: rr ? Math.round(Math.min(rr.bottom, s.bottom) - rr.top) + '/' + Math.round(rr.height) : null }; });
    ok(see.price && see.buy && /購入額 \$/.test(see.text[0]) && /現金 \$/.test(see.text[1]), T + '住宅の金額とボタンがそのまま見える ' + JSON.stringify(see)); ok(see.scroll >= 90, T + '見比べる部分の高さ ' + see.scroll); if (w === 320 && hh === 568 || w === 390 && hh === 844) ok(see.roof && see.roof.split('/')[0] >= see.roof.split('/')[1] - 1, T + '屋根の色まで見える ' + see.roof); await shot('住宅');
    ok(!errs.length, T + 'エラーなし ' + errs); return { ctx, p, g, me, host, code, until, T };
  }
  // 回線が無反応：つながったままに見えて、送っても何も返らない
  async function quiet() {
    const host = await socket(), code = (await new Promise((r) => host.emit('host:create', { board: 'kamakura-86-v4' }, r))).code, g = rooms.get(code).game;
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage(), lines = [];
    await p.routeWebSocket(/socket\.io/, (ws) => { const l = { mute: false }, sv = ws.connectToServer(); lines.push(l); ws.onMessage((m) => { if (!l.mute) sv.send(m); }); sv.onMessage((m) => { if (!l.mute) ws.send(m); }); });
    await p.goto(BASE + '/play?room=' + code); await p.fill('#nameInput', 'あおい'); await p.click('#joinBtn'); await p.waitForSelector('#game:not([hidden])');
    const conn = () => p.evaluate(() => document.querySelector('#conn').textContent), me = g.players.get(g.order[0]); g.start(); g.emit(); await wait(900);
    lines.forEach((l) => { l.mute = true; }); // 今の通信路だけが無反応になる（新しくつなげば通じる）
    const askId = g.askId, t = Date.now(); await p.click('#spinBtn', { force: true, timeout: 3000 }); let at = 0; for (; Date.now() - t < 6000;) { if (/確認/.test(await conn())) { at = Date.now() - t; break; } await wait(40); }
    ok(at > 2500 && at < 4200, `押して返事がないと「回線を確認しています」（${at}ミリ秒後）`); ok(await p.evaluate(() => { const b = document.querySelector('#nav').getBoundingClientRect(), c = document.querySelector('.topbar'); return c.scrollWidth <= c.clientWidth + 1 && b.width > 0; }), '案内がヘッダーからはみ出さない'); await p.screenshot({ path: path.join(OUT, '回線を確認.png') });
    let back = 0; for (; Date.now() - t < 14000;) { if (/^接続中/.test((await conn()).trim())) { back = Date.now() - t; break; } await wait(50); }
    ok(back > 0, `自動でつながり直す（押してから${back}ミリ秒）`); ok(g.askId === askId && !(await p.evaluate(() => document.querySelector('#spinBtn').disabled)), 'もう一度「回す」を押せる'); await p.click('#spinBtn', { force: true, timeout: 3000 }); await wait(300); ok(g.stage === 'spinning' && g.currentId === me.id, '押し直すと1回だけ回る');
    await ctx.close();
  }
  try { await Promise.all([...SIZES.map(one), quiet()]); } catch (e) { fails.push(String(e && e.stack || e)); }
  await br.close(); server.close(); console.log(`スマホの配置（${engine}）：${pass}件成功・${fails.length}件失敗`); for (const f of fails) console.log('  ✘ ' + f); process.exit(fails.length ? 1 : 0);
})();
