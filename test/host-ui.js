'use strict';
/*
 * 大画面の場面ごとの確認と撮影（実ブラウザ＋本物のサーバー。約1分）
 *   1920×1080・1366×768・2D表示（1280×720）を同時に。4人（1人は切断）で、本物のルールから場面を作る。
 */
const on86 = (u) => (/[?&](board|room)=/.test(u) ? u : u + (u.includes('?') ? '&' : '?') + 'board=kamakura-86-v4'); // 86マス版の画面の確認（いまの既定は110マス版：party-ui.js）
const path = require('path'), fs = require('fs'), net = require('net'), crypto = require('crypto');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, '..', 'screenshots', 'host'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else { fails.push(m); console.log('  ✘ ' + m); } };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const inspect = () => {
  const out = [], W = innerWidth, H = innerHeight, t = document.body.innerText;
  for (const e of document.querySelectorAll('.hud, .event-card, .event-card *, .result *, .lobby *, .roulette, .toast, .fx-pop')) { const r = e.getBoundingClientRect(); if (!r.width || !r.height || e.closest('svg') || e.closest('.confetti') /* 画面の外から降ってくる飾り */ || getComputedStyle(e).visibility === 'hidden') continue; if (r.right > W + 2 || r.left < -2 || r.bottom > H + 2 || r.top < -2) out.push('画面外 ' + (e.id || e.className || e.tagName) + [r.left, r.top, r.right, r.bottom].map(Math.round)); if (!e.children.length && e.textContent.trim() && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow === 'hidden') out.push('文字が切れる ' + e.textContent.slice(0, 16)); }
  if (/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(t)) out.push('絵文字'); if (/\d万|円/.test(t)) out.push('円の表記'); if (/残り\s*\d+\s*秒/.test(t)) out.push('残り秒数'); if (/T\d\d|\b\d\d・/.test(t)) out.push('内部番号');
  if (document.querySelector('.ev-time')) out.push('時間のメーター');
  return out;
};
(async () => {
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  process.env.PORT = String(await freePort());
  const log = console.log; console.log = () => {}; const { rooms, server } = require('../server.js'); await wait(400); console.log = log;
  const BASE = 'http://localhost:' + process.env.PORT, io = require('socket.io-client').io, args = ['--use-gl=angle'];
  const br = await chromium.launch({ channel: 'chrome', args }).catch(() => chromium.launch({ args })); // 画像処理の速い本物の Chrome を優先
  async function run(width, height, q, name) {
    const T = name + ' ', dir = path.join(OUT, name); fs.mkdirSync(dir);
    const p = await br.newPage({ viewport: { width, height } }), errs = []; p.on('pageerror', (e) => errs.push(String(e)));
    await p.goto(on86(BASE + '/host3d' + q)); await p.waitForFunction(() => window.__jg && window.__jg.state && /^[A-Z0-9]{4}$/.test(document.querySelector('#roomCode').textContent), null, { timeout: 40000 }); await wait(1500);
    const code = await p.evaluate(() => document.querySelector('#roomCode').textContent), g = rooms.get(code).game, D = g.board.def, P = [], socks = [];
    for (const n of ['あおい', 'けんた', 'さくらさくら', 'ゆう']) { const s = io(BASE, { transports: ['websocket'], forceNew: true }); await new Promise((r) => s.on('connect', r)); const r = await new Promise((r) => s.emit('player:join', { code, pid: crypto.randomBytes(12).toString('hex'), name: n }, r)); P.push(g.players.get(r.playerId)); socks.push(s); }
    let k = 0; const shot = async (n, ms = 700) => { await wait(ms); await p.screenshot({ path: path.join(dir, String(++k).padStart(2, '0') + '-' + n + '.png') }); const b = await p.evaluate(inspect); ok(!b.length, T + n + '：' + [...new Set(b)].slice(0, 3).join(' ／ ')); };
    const text = () => p.evaluate(() => document.querySelector('#eventLayer').hidden ? '' : document.querySelector('#eventCard').innerText.replace(/\s+/g, ' '));
    const me = P[0], later = g.later.bind(g); g.later = () => g.clearTimer();
    await shot('ロビー'); ok(/86マス/.test(await p.evaluate(() => document.querySelector('#boardSize').textContent)), T + 'ロビーは86マス');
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
    // 住まい：一戸建て・マンション・別荘・持ち主の旗
    const pick = (...keys) => { for (const k of keys) { const o = g.event.options.find((x) => !x.disabled && x.key.startsWith(k)); if (!o) { ok(false, T + '選べない：' + k + ' / ' + g.event.options.map((x) => x.key)); return; } g.choose(me.id, false, o.key, g.event.id); } g.emit(); };
    const drain = () => { for (let i = 0; i < 8 && g.event && g.event.options && g.event.options.length; i++) { const o = g.event.options.find((x) => ['skip', 'none', 'no'].includes(x.key)); if (!o) break; g.choose(me.id, false, o.key, g.event.id); } g.emit(); };
    const hud = () => p.evaluate(() => document.querySelector('#hudMe .me-info').innerText.replace(/\s+/g, ' ').trim());
    go('T47', { money: 30000 }); await shot('家を選ぶ'); pick('k:house', '', '', ''); while (!me.properties.primary && g.event && g.event.options && g.event.options.some((x) => /buy/.test(x.key))) pick('buy'); await shot('家を買った', 2600); ok(me.properties.primary && me.properties.primary.type === 'house', T + '一戸建てを買えた');
    me.properties.primary = null; go('T47', { money: 30000 }); pick('k:condo'); await shot('マンションを確認'); while (!me.properties.primary && g.event && g.event.options && g.event.options.some((x) => /buy/.test(x.key))) pick('buy'); await shot('マンションを買った', 2300); ok(me.properties.primary && me.properties.primary.type === 'condo', T + 'マンションを買えた');
    P[1].properties.primary = Object.assign({}, me.properties.primary, { id: 'condo-' + (me.properties.primary.id === 'condo-3' ? 4 : 3) }); P[2].properties.villa = Object.assign({}, me.properties.primary, { id: 'coast-1', slot: 'villa', type: 'villa', name: '海沿いの別荘', price: 15300, pricePaid: 15300, base: 17500 });
    me.insurance = { fire: 'active' }; go('T56', { money: 40000 }); await shot('別荘を選ぶ'); pick('v:'); while (!me.properties.villa && g.event && g.event.options && g.event.options.some((x) => /buy/.test(x.key))) pick('buy'); await shot('別荘を買った', 2300); ok(me.properties.villa, T + '別荘を買えた'); drain();
    // 家族：出会い → 交際 → 結婚 → 子ども
    for (const [id, n] of [['T82', '出会い'], ['T83', '交際'], ['T84', '結婚'], ['T85', '家族']]) { go(id, id === 'T85' ? {} : {}); if (id === 'T82' || id === 'T85') await shot(n + '・選ぶ'); pick('yes'); if (g.stage === 'moving') g.land(me); g.emit(); await shot(n, 1500); }
    ok(me.family.relationship === 'married' && me.family.kids >= 1, T + '家族の状態'); if (!/2d/.test(q)) ok(await p.evaluate((id) => __jg.view.cars.get(id).obj.userData.riders.size, me.id) === 2 + me.family.kids, T + '車に家族が乗っている');
    // 通常の画面：左上は4つだけ
    at('T38', { money: 12300 }); g.stage = 'await_spin'; g.askId = g.nid(); g.emit(); await shot('通常', 1800); const H = await hud(); ok(H.includes(me.name) && H.includes('$12,300') && !/番|手札|枚|ゴールまで|純資産|無職/.test(H), T + '左上の4つ ' + H);
    const all = await p.evaluate(() => [...document.querySelectorAll('.hud')].filter((e) => e.offsetParent && !e.closest('#hudPlayers')).map((e) => e.innerText).join(' ')); ok(!/さんの番|手札|ゴールまで|ターン|春|夏|秋|冬/.test(all), T + '通常時に不要な文字がない ' + all.replace(/\s+/g, ' ').slice(0, 160));
    const jb = me.job; me.job = null; g.emit(); await shot('就職前'); ok((await hud()).replace(/\s/g, '') === me.name + '$12,300', T + '就職前は名前とお金だけ ' + await hud()); me.job = jb;
    socks[3].close(); await wait(200); await shot('切断した人がいる');
    await p.click('#btnPlayers').catch(() => {}); await shot('みんなの一覧'); { const t = await p.evaluate(() => document.querySelector('#hudPlayers').innerText); ok(P.every((x) => t.includes(x.name)) && /\$/.test(t) && !/手札|枚|にいる|マス/.test(t), T + '一覧は名前・職業・現金 ' + t.replace(/\s+/g, ' ').slice(0, 120)); }
    await p.click('#miniWrap').catch(() => {}); await shot('全体マップ'); await p.click('#mapClose').catch(() => {});
    go('T71', { money: 8200 }); await shot('査定・待ち', 1600); ok(g.event.kind === 'appraisal', T + 'ゴールで査定');
    for (let n = 1; g.event && g.event.kind === 'appraisal'; n++) { const x = me.properties[g.event.detail.slot]; g.doSpin(me.id, true); g.emit(); await shot('査定' + n + '・ルーレット', 1200); await wait(3600); g.resolveSpin(); await shot('査定' + n + '・結果', 1200); const t = await text(); ok(t.includes('$' + x.appraisal.value.toLocaleString('en-US')), T + '査定額 ' + t); g.advance(); g.emit(); }
    await shot('ゴールの精算', 1200); ok(me.goaled && me.result.sales.length === 2, T + '2件を売って精算');
    P.slice(1).forEach((x, i) => { x.goaled = true; x.finishOrder = i + 2; const c = 6000 - i * 900; x.result = { cash: c, sale: i ? 0 : 11600, treasure: i * 700, stock: i === 1 ? 2200 : 0, bonus: [1500, 1000, 500][i], debt: i === 2 ? 2200 : 0, total: 0 }; x.result.total = c + x.result.sale + x.result.treasure + x.result.stock + x.result.bonus - x.result.debt; x.money = x.result.total; });
    g.finish(); g.emit(); await shot('最終結果', 2500);
    const rk = await p.evaluate(() => document.querySelector('#result').innerText); ok(P.every((x) => rk.includes('$' + x.result.total.toLocaleString('en-US'))), T + '順位表の合計がサーバーと同じ'); ok(/住宅/.test(rk) && /お宝/.test(rk) && /株/.test(rk), T + '順位表に内訳');
    // 対局中に帰った人を外す：切断した人だけにボタンが出て、確認のあとで外れる
    g.later = later; g.reset(); g.start(); await wait(300); if (await p.evaluate(() => document.querySelector('#hudPlayers').classList.contains('collapsed'))) await p.click('#btnPlayers'); await wait(200);
    const kb = await p.evaluate(() => [...document.querySelectorAll('.pkick')].map((e) => { const r = e.getBoundingClientRect(), b = document.querySelector('#hudPlayers').getBoundingClientRect(); return [e.getAttribute('aria-label'), r.width >= 43.5 && r.height >= 43.5 && r.right <= b.right && r.bottom <= innerHeight && r.top >= 0]; }));
    ok(kb.length === 1 && kb[0][0] === P[3].name + 'さんを外す' && kb[0][1], T + '外すボタンは切断した人だけ・押せる大きさ ' + JSON.stringify(kb)); await shot('外すボタン');
    p.once('dialog', (d) => d.dismiss()); await p.click('.pkick'); await wait(200); ok(g.players.size === 4, T + 'やめると外れない');
    let ask = ''; p.once('dialog', (d) => { ask = d.message(); d.accept(); }); await p.click('.pkick'); await wait(400); ok(g.players.size === 3 && !g.players.has(P[3].id) && ask.includes(P[3].name) && g.phase === 'playing' && !await p.locator('.pkick').count(), T + '確認のあと、その人だけ外れて続く');
    ok(!errs.length, T + 'エラーなし ' + errs.slice(0, 2)); socks.forEach((s) => s.close()); await p.close();
  }
  await Promise.all([run(1920, 1080, '', '1920x1080'), run(1366, 768, '?q=low', '1366x768'), run(1280, 720, '?mode=2d', '2D')].map((x) => x.catch((e) => fails.push(String(e.stack || e).slice(0, 600)))));
  await br.close(); server.close();
  console.log(`大画面：${pass}件成功・${fails.length}件失敗`); fails.forEach((f) => console.log('  ✘ ' + f)); process.exit(fails.length ? 1 : 0);
})();
