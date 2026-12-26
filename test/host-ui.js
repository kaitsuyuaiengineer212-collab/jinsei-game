'use strict';
/*
 * 大画面の場面ごとの確認と撮影（実ブラウザ＋本物のサーバー。約1分）
 *   1920×1080・1366×768・2D表示（1280×720）を同時に。4人（1人は切断）で、本物のルールから場面を作る。
 */
const path = require('path'), fs = require('fs'), net = require('net'), crypto = require('crypto');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, '..', 'screenshots', 'host'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else { fails.push(m); console.log('  ✘ ' + m); } };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const inspect = () => {
  const out = [], W = innerWidth, H = innerHeight, t = document.body.innerText;
  for (const e of document.querySelectorAll('.hud, .event-card, .event-card *, .result *, .lobby *, .roulette, .toast, .fx-pop')) { const r = e.getBoundingClientRect(); if (!r.width || !r.height || e.closest('svg') || getComputedStyle(e).visibility === 'hidden') continue; if (r.right > W + 2 || r.left < -2 || r.bottom > H + 2 || r.top < -2) out.push('画面外 ' + (e.id || e.className || e.tagName) + [r.left, r.top, r.right, r.bottom].map(Math.round)); if (!e.children.length && e.textContent.trim() && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow === 'hidden') out.push('文字が切れる ' + e.textContent.slice(0, 16)); }
  if (/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(t)) out.push('絵文字'); if (/\d万|円/.test(t)) out.push('円の表記'); if (/残り\s*\d+\s*秒/.test(t)) out.push('残り秒数'); if (/T\d\d|\b\d\d・/.test(t)) out.push('内部番号');
  if (document.querySelector('.ev-time')) out.push('時間のメーター');
  return out;
};
(async () => {
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  process.env.PORT = String(await freePort());
  const log = console.log; console.log = () => {}; const { rooms, server } = require('../server.js'); await wait(400); console.log = log;
  const BASE = 'http://localhost:' + process.env.PORT, io = require('socket.io-client').io, args = ['--use-gl=angle'];
  const br = await chromium.launch({ args }).catch(() => chromium.launch({ channel: 'chrome', args }));
  async function run(width, height, q, name) {
    const T = name + ' ', dir = path.join(OUT, name); fs.mkdirSync(dir);
    const p = await br.newPage({ viewport: { width, height } }), errs = []; p.on('pageerror', (e) => errs.push(String(e)));
    await p.goto(BASE + '/host3d' + q); await p.waitForFunction(() => window.__jg && window.__jg.state && /^[A-Z0-9]{4}$/.test(document.querySelector('#roomCode').textContent), null, { timeout: 40000 }); await wait(1500);
    const code = await p.evaluate(() => document.querySelector('#roomCode').textContent), g = rooms.get(code).game, D = g.board.def, P = [], socks = [];
    for (const n of ['あおい', 'けんた', 'さくらさくら', 'ゆう']) { const s = io(BASE, { transports: ['websocket'], forceNew: true }); await new Promise((r) => s.on('connect', r)); const r = await new Promise((r) => s.emit('player:join', { code, pid: crypto.randomBytes(12).toString('hex'), name: n }, r)); P.push(g.players.get(r.playerId)); socks.push(s); }
    let k = 0; const shot = async (n, ms = 700) => { await wait(ms); await p.screenshot({ path: path.join(dir, String(++k).padStart(2, '0') + '-' + n + '.png') }); const b = await p.evaluate(inspect); ok(!b.length, T + n + '：' + [...new Set(b)].slice(0, 3).join(' ／ ')); };
    const text = () => p.evaluate(() => document.querySelector('#eventLayer').hidden ? '' : document.querySelector('#eventCard').innerText.replace(/\s+/g, ' '));
    const me = P[0], later = g.later.bind(g); g.later = () => g.clearTimer();
    await shot('ロビー'); ok(/82マス/.test(await p.evaluate(() => document.querySelector('#boardSize').textContent)), T + 'ロビーは82マス');
    g.start(); g.currentId = me.id; g.beginTurn(me.id); P.forEach((x) => { x.hand = []; }); g.emit(); await shot('番のはじまり', 1200);
    const at = (id, o = {}) => { g.clearTimer(); g.phase = 'playing'; g.currentId = me.id; g.flow = g.prompt = g.event = g.motion = g.spin = g.after = null; g.mods = {}; me.done = {}; me.hand = []; me.pendingCard = null; me.debts = []; me.tileId = id; me.forkChoices = { T13: 'T14', T36: 'T37' }; if (o.unfork) delete me.forkChoices[o.unfork]; me.progress = g.board.progressOf(id, me.forkChoices); if (!me.job) g.setJob(me, 'J02'); me.money = o.money || 5000; g.pending = { purpose: 'move' }; g.turnId++; };
    const go = (id, o = {}, dice) => { const fk = { T13: 'T14', T36: 'T37' }, prev = D.tiles.find((t) => t.next.includes(id) && (t.next.length === 1 || fk[t.id] === id)).id; at(prev, o); if (o.with) o.with(); if (dice) { const l = dice.slice(), b = g.rng; g.rng = (m) => (m === 10 && l.length ? l.shift() : b(m)); } g.stage = 'moving'; g.motion = { id: g.nid(), playerId: me.id, requestedSteps: 1, plannedPath: [id], from: prev, cursor: 0, remaining: 1 }; g.step(); if (g.stage === 'moving') g.land(me); g.emit(); };
    P.slice(1).forEach((x, i) => { g.setJob(x, ['J05', 'J09', 'J12'][i]); x.tileId = ['T05', 'T20', 'T33'][i]; x.progress = g.board.progressOf(x.tileId, x.forkChoices); });
    go('T01'); await shot('収入'); go('T10'); await shot('給料');
    go('T13', { unfork: 'T13' }); await shot('分岐');
    go(D.tiles.find((t) => t.event.type === 'chance' && t.event.threshold && +t.id.slice(1) > 24).id); await shot('チャンス');
    me.insurance = {}; go('T72'); await shot('保険の加入'); const sel = g.event.options.filter((o) => !o.disabled && o.key !== 'none');
    me.insurance = { auto: 'active' }; go('T76', {}, [1]); await shot('保険の適用'); const tx = await text(); ok(/−\$300/.test(tx) && !/保険/.test(tx), T + '大画面は実際の支払いだけ（保険の契約は本人のスマホだけ） ' + tx);
    me.stock = { shares: 1, cost: 1000, realized: 0, trades: 1 }; go('T78', {}, [8]); await shot('株価の変動'); ok((await p.evaluate(() => document.body.innerText)).includes('$' + g.market.price.toLocaleString('en-US')), T + '株価');
    go('T75'); await shot('お宝の獲得', 900); const tr = await text(), it = D.assets.treasure.items.find((x) => me.treasures.some((y) => y.id === x.id)); ok(/獲得/.test(tr) && it && !tr.includes(it.name) && !tr.includes(it.price.toLocaleString('en-US')), T + 'お宝の中身は大画面に出ない ' + tr);
    me.job = null; go('T08'); await shot('就職'); if (!me.job) g.setJob(me, 'J02');
    go('T47', { money: 30000 }); await shot('家を選ぶ'); g.choose(me.id, false, g.event.options[0].key, g.event.id); g.choose(me.id, false, g.event.options.find((o) => !o.disabled).key, g.event.id); const buy = g.event.options.find((o) => /buy|ok|confirm/.test(o.key)) || g.event.options[0]; g.choose(me.id, false, buy.key, g.event.id); g.emit(); await shot('家を買った', 2600);
    socks[3].close(); await wait(200); await shot('切断した人がいる');
    await p.click('#btnPlayers').catch(() => {}); await shot('みんなの一覧'); ok(/現金/.test(await p.evaluate(() => document.querySelector('#hudPlayers').innerText)), T + '一覧は「現金」と明記');
    await p.click('#miniWrap').catch(() => {}); await shot('全体マップ'); await p.click('#mapClose').catch(() => {});
    go('T71', { money: 8200 }); await shot('ゴール', 1200);
    P.slice(1).forEach((x, i) => { x.goaled = true; x.finishOrder = i + 2; const c = 6000 - i * 900; x.result = { cash: c, sale: i ? 0 : 11600, treasure: i * 700, stock: i === 1 ? 2200 : 0, bonus: [1500, 1000, 500][i], debt: i === 2 ? 2200 : 0, total: 0 }; x.result.total = c + x.result.sale + x.result.treasure + x.result.stock + x.result.bonus - x.result.debt; x.money = x.result.total; });
    g.finish(); g.emit(); await shot('最終結果', 2500);
    const rk = await p.evaluate(() => document.querySelector('#result').innerText); ok(P.every((x) => rk.includes('$' + x.result.total.toLocaleString('en-US'))), T + '順位表の合計がサーバーと同じ'); ok(/住宅/.test(rk) && /お宝/.test(rk) && /株/.test(rk), T + '順位表に内訳');
    ok(!errs.length, T + 'エラーなし ' + errs.slice(0, 2)); socks.forEach((s) => s.close()); await p.close();
  }
  await Promise.all([run(1920, 1080, '', '1920x1080'), run(1366, 768, '?q=low', '1366x768'), run(1280, 720, '?mode=2d', '2D')].map((x) => x.catch((e) => fails.push(String(e.stack || e).slice(0, 600)))));
  await br.close(); server.close();
  console.log(`大画面：${pass}件成功・${fails.length}件失敗`); fails.forEach((f) => console.log('  ✘ ' + f)); process.exit(fails.length ? 1 : 0);
})();
