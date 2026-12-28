'use strict';
/*
 * 大画面の表示：縦長のロビー、参加アドレスの改行、画質の切り替え（標準・軽量・2D地図）、重い端末への提案、4Kの描く細かさ（約30秒）
 *   node test/host-screen.js
 */
const path = require('path'), fs = require('fs'), net = require('net'), pw = require('playwright');
const OUT = path.join(__dirname, '..', 'screenshots', 'host-screen'), wait = (ms) => new Promise((r) => setTimeout(r, ms)), io = require('socket.io-client').io;
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else { fails.push(m); console.log('  ✘ ' + m); } };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
(async () => {
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  process.env.PORT = String(await freePort());
  const log = console.log; console.log = () => {}; const { rooms, server } = require('../server.js'); await wait(300); console.log = log;
  const BASE = 'http://localhost:' + process.env.PORT, br = { webkit: await pw.webkit.launch(), chrome: await pw.chromium.launch().catch(() => pw.chromium.launch({ channel: 'chrome' })) };
  async function open(eng, width, height, o = {}) {
    const ctx = await br[eng].newContext({ viewport: { width, height }, deviceScaleFactor: o.dpr || 1 }), p = await ctx.newPage(), said = []; p.on('console', (m) => said.push(m.text())); p.on('pageerror', (e) => said.push('ERROR ' + e));
    if (o.init) await p.addInitScript(o.init);
    await p.goto(BASE + '/host3d' + (o.q || '')); await p.waitForFunction(() => window.__jg && window.__jg.state && (window.__jg.view || !document.querySelector('#fallback').hidden), null, { timeout: 20000 });
    const code = await p.evaluate(() => window.__jg.state.code), g = rooms.get(code).game, shot = (n) => p.screenshot({ path: path.join(OUT, n + '.png') });
    for (let i = 0; i < (o.people || 2); i++) { const s = io(BASE, { transports: ['websocket'], forceNew: true }); await new Promise((r) => s.on('connect', r)); await new Promise((r) => s.emit('player:join', { code, pid: ('' + i).repeat(24), name: 'なかまのひと' + i }, r)); }
    return { ctx, p, g, code, shot, said };
  }
  async function lobby(eng, w, hh, people) {
    const c = await open(eng, w, hh, { people }), T = `${eng} ${w}×${hh} ${people}人 `; await wait(700);
    // 本番と同じ長さのアドレスで確かめる
    await c.p.evaluate((code) => window.JG.putUrl(document.querySelector('#joinUrlBig'), 'https://jinsei-game-t53p.onrender.com/play?room=' + code), c.code);
    const r = await c.p.evaluate(() => { const f = (q) => { const e = document.querySelector(q), r = e.getBoundingClientRect(); return { q, l: r.left, r: r.right, t: r.top, b: r.bottom }; }, u = [...document.querySelectorAll('#joinUrlBig span')].map((e) => [e.textContent, e.getClientRects().length, Math.round(e.offsetHeight / parseFloat(getComputedStyle(e).lineHeight))]); return { W: innerWidth, H: innerHeight, sw: document.querySelector('#lobby').scrollWidth, b: ['#qrBig', '#joinUrlBig', '.lobby-right h1', '.lobby-right .muted', '#lobbyCode', '#btnStart'].map(f), chips: [...document.querySelectorAll('#chips .chip')].map((e) => e.getBoundingClientRect().right), cut: [...document.querySelectorAll('#chips .cn')].filter((e) => e.scrollWidth > e.clientWidth).length, seen: [...document.querySelectorAll('#chips .chip')].filter((e) => { const r = e.getBoundingClientRect(), s = document.querySelector('#btnStart').getBoundingClientRect(); return r.bottom <= s.top + 1 && r.top >= 0; }).length, u }; });
    const out = r.b.filter((x) => x.l < 0 || x.r > r.W + 1 || x.t < 0 || x.b > r.H + 1).map((x) => x.q);
    ok(!out.length && r.sw <= r.W && r.chips.every((x) => x <= r.W), T + 'QR・コード・開始ボタンが全部見える ' + out); ok(r.seen === people && !r.cut, T + `名札が全員ぶん見える（${r.seen}人・名前の省略${r.cut}）`); ok(r.u[1][0] === '?room=' + c.code && r.u[1][2] === 1 && r.u[0][2] === 1, T + 'アドレスはコードの途中で切れない ' + JSON.stringify(r.u));
    await c.shot(`ロビー-${eng}-${w}x${hh}-${people}人`); await c.ctx.close();
  }
  async function quality() {
    const c = await open('chrome', 1280, 720), { p, g } = c, name = () => p.evaluate(() => document.querySelector('#btnQuality').textContent), press = async () => { await p.click('#btnQuality'); await wait(500); };
    g.start(); g.emit(); await wait(500); const me = g.players.get(g.currentId); me.hand = []; // カードの質問で止まらないように
    ok(await name() === '標準', '最初は標準'); await press(); ok(await name() === '軽量' && await p.evaluate(() => window.__jg.view.quality === 'low'), '1回押すと軽量');
    await press(); ok(await name() === '2D地図' && await p.evaluate(() => !window.__jg.view && !document.querySelector('#fallback').hidden && document.querySelectorAll('#mount canvas').length === 0), 'もう1回で2D地図'); await c.shot('2D地図');
    g.testSpin = () => 3; g.doSpin(me.id, false); for (let i = 0; i < 160 && g.stage !== 'event' && g.stage !== 'choice'; i++) await wait(50); ok(me.tileId !== 'T00', '2D地図のままゲームが進む ' + me.tileId);
    await p.click('#btnQuality', { force: true }); await wait(1500); const back = await p.evaluate((id) => { const v = window.__jg.view; return { v: !!v, fb: document.querySelector('#fallback').hidden, mini: !document.querySelector('#miniWrap').hidden, n: document.querySelectorAll('#mount canvas').length, at: v && v.state.players.find((x) => x.id === id).tileId, cars: v && v.cars.size }; }, me.id);
    ok(await name() === '標準' && back.v && back.fb && back.mini && back.n === 1 && back.at === me.tileId && back.cars === 2, 'さらに押すと3Dに戻り、位置も合う ' + JSON.stringify(back)); await c.shot('3Dに戻る');
    for (let i = 0; i < 6; i++) await p.click('#btnQuality', { force: true }); await wait(600); ok(await name() === '標準', '続けて切り替えても戻れる');
    await p.click('#btnQuality', { force: true }); await p.click('#btnQuality', { force: true }); await p.reload(); await p.waitForFunction(() => window.__jg && window.__jg.state); await wait(500); ok(await name() === '2D地図' && g.phase === 'playing', '選んだ画質を次も使う');
    const bad = c.said.filter((x) => /THREE|deprecated|ERROR|Too many active/i.test(x)); ok(!bad.length, '警告もエラーも出ない ' + bad.slice(0, 3)); await c.ctx.close();
  }
  // とても遅い端末のまね：1秒に10コマしか描けない
  async function slowPc() {
    const c = await open('chrome', 1280, 720, { init: () => { window.requestAnimationFrame = (f) => setTimeout(() => f(performance.now()), 100); window.cancelAnimationFrame = (i) => clearTimeout(i); } }), { p } = c, t = Date.now();
    await p.waitForFunction(() => document.querySelector('#btnQuality').textContent === '軽量', null, { timeout: 15000 }); const a = Date.now() - t; ok(true, '重いと軽量になる');
    await p.waitForFunction(() => !document.querySelector('#slowBox').hidden, null, { timeout: 15000 }); ok(await p.evaluate(() => !!window.__jg.view), `軽量でも重いときは2D地図を提案する（${a}・${Date.now() - t}ミリ秒）。勝手には変えない`); await c.shot('2Dの提案');
    await p.click('#slowKeep'); await wait(9500); ok(await p.evaluate(() => document.querySelector('#slowBox').hidden && !!window.__jg.view), '「このまま」を選んだら、もう出さない'); await c.ctx.close();
  }
  // 査定のたびに順位が動く：10人・2回の査定で、カードが画面に収まり、行が前の並びから動く
  async function ranks(w, hh, q) {
    const c = await open('chrome', w, hh, { people: 10, q }), { p, g } = c, T = `査定の順位 ${w}×${hh} `; g.start(); g.clearTimer();
    const P = g.order.map((i) => g.players.get(i)), me = P[0], E = g.board.def;
    const own = (x, slot, id, type, price, base) => { x.properties[slot] = { id, slot, type, name: slot === 'villa' ? '七里ヶ浜・白いテラスの別荘' : '西鎌倉のコンパクト', place: '鎌倉', regionId: 'west', gradeId: 'compact', plotId: id, wall: 'ivory', roof: 'charcoal', price, pricePaid: price, maintenance: 300, base, sold: false, appraisal: null }; };
    P.forEach((x, i) => { x.money = 36000 + i * 1200; x.hand = []; x.job = x.job || E.jobs[i % 8].id; }); P[9].goaled = true; P[9].finishOrder = 1; P[9].money = 52000; g.finishCount = 1;
    me.money = 9000; own(me, 'primary', 'west-0', 'house', 10000, 11600); own(me, 'villa', 'coast-0', 'villa', 15000, 17500); own(P[3], 'primary', 'west-1', 'house', 10000, 11600);
    g.currentId = me.id; me.tileId = 'T71'; me.progress = g.board.progressOf('T71', me.forkChoices); g.landGoal(me, g.board.tile('T71')); g.emit(); await wait(900);
    ok(/いま \d+位/.test(await p.innerText('#eventCard')), T + '回す前に、いまの順位が出る'); const over = await p.evaluate(() => { const e = document.querySelector('#eventCard'), q = document.querySelector('#proxySpin'), r = q && !q.hidden ? q.getBoundingClientRect() : e.getBoundingClientRect(); return [e.scrollHeight - e.clientHeight, r.bottom <= innerHeight]; }); ok(over[0] <= 1 && over[1], T + '回す前のカードが切れない ' + over); await c.shot(`順位-${w}-回す前`);
    const base = g.rng; for (const [n, v] of [[1, 10], [2, 10]]) {
      g.rng = (m) => (m === 10 ? v : base(m)); g.doSpin(me.id, false); g.rng = base; g.emit(); for (let i = 0; i < 240 && !(g.event && g.event.kind === 'appraisalDone'); i++) await wait(50);
      const d = g.event.detail; g.clearTimer(); await p.waitForSelector('.std', { timeout: 5000 }); const first = await p.evaluate(() => Math.round(document.querySelector('.std-r.me').getBoundingClientRect().top)); await c.shot(`順位-${w}-${n}回目-動く前`); await wait(750); await c.shot(`順位-${w}-${n}回目-途中`); await wait(1200); await c.shot(`順位-${w}-${n}回目-後`);
      const r = await p.evaluate(() => { const b = document.querySelector('#eventCard').getBoundingClientRect(), l = [...document.querySelectorAll('.std-r')]; return { t: b.top, b: b.bottom, r: b.right, H: innerHeight, W: innerWidth, n: l.map((e) => e.querySelector('.std-n').textContent), top: l.map((e) => Math.round(e.getBoundingClientRect().top)), me: l.findIndex((e) => e.classList.contains('me')) + 1, cut: document.querySelector('#eventCard').scrollHeight - document.querySelector('#eventCard').clientHeight, h: document.querySelector('.std-h').innerText }; });
      ok(r.t >= 0 && r.b <= r.H + 1 && r.r <= r.W + 1 && r.cut <= 1, T + n + '回目：カードが画面に収まる ' + JSON.stringify([r.t, r.b, r.H, r.cut])); ok(r.n.join() === d.after.map((x) => g.players.get(x.id).name).join() && r.top.every((y, i) => !i || y > r.top[i - 1]), T + n + '回目：並びがサーバーと同じ'); ok(r.h.includes(r.me + '位') && d.after.findIndex((x) => x.id === me.id) + 1 === r.me, T + n + '回目：' + r.h.replace(/\s+/g, ' '));
      ok(first > r.top[r.me - 1] + 10, T + n + '回目：前の順位の場所から上へ動く ' + first + '→' + r.top[r.me - 1]); g.advance(); g.emit(); await wait(200);
    }
    g.clearTimer(); P.forEach((x, i) => { x.goaled = true; x.finishOrder = x.finishOrder || i + 2; }); g.guessScore = { [P[2].id]: { hit: 8, n: 12 }, [P[4].id]: { hit: 8, n: 13 }, [P[5].id]: { hit: 3, n: 12 } }; g.finish(); g.emit(); await wait(11500);
    const e = await p.evaluate(() => { const f = (q) => { const r = document.querySelector(q).getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth; }; return [f('.guess-best'), f('.again'), f('.rank-row.r1'), document.querySelector('.guess-best').innerText]; });
    ok(e[0] && e[1] && e[2] && /なかまのひと2さん・なかまのひと4さん（8回的中）/.test(e[3]), T + '結果発表に予想名人が入り、全部画面に収まる ' + e); await c.shot(`結果-${w}`);
    await c.ctx.close();
  }
  async function pixels() {
    for (const [w, hh, dpr, want] of [[1920, 1080, 1, 1920], [1440, 900, 2, 2160], [3840, 2160, 1, null]]) {
      const c = await open('chrome', w, hh, { dpr }), n = await c.p.evaluate(() => { const v = document.querySelector('#mount canvas'); return [v.width, v.height]; });
      if (want) ok(n[0] === want, `${w}×${hh}（${dpr}倍）は今までと同じ細かさ ${n}`); else { ok(n[0] * n[1] <= 5.01e6 && n[0] * n[1] > 4.9e6, '4Kは500万画素まで ' + n); c.g.start(); c.g.emit(); await wait(2500); await c.shot('4K'); }
      await c.ctx.close();
    }
  }
  try { await Promise.all([(async () => { for (const x of [['webkit', 768, 1024, 10], ['webkit', 820, 1180, 10], ['webkit', 1024, 768, 10]]) await lobby(...x); })(), (async () => { for (const x of [['chrome', 1366, 768, 10], ['chrome', 1920, 1080, 10], ['webkit', 768, 1024, 2]]) await lobby(...x); await pixels(); })(), quality(), slowPc(), ranks(1366, 768, ''), ranks(1024, 768, '?mode=2d')]); } catch (e) { fails.push(String(e && e.stack || e)); }
  await br.webkit.close(); await br.chrome.close(); server.close(); console.log(`大画面の表示：${pass}件成功・${fails.length}件失敗`); for (const f of fails) console.log('  ✘ ' + f); process.exit(fails.length ? 1 : 0);
})();
