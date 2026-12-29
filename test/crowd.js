'use strict';
/*
 * 20人の画面（約50秒）：ロビー・同じマスの車・全員の一覧・査定の順位・結果発表・スマホの一覧と相手選び・地図の駒
 *   名前は上限の12文字を混ぜる。 node test/crowd.js   画像: screenshots/crowd/
 */
const path = require('path'), fs = require('fs'), net = require('net'), pw = require('playwright'), io = require('socket.io-client').io;
const N = 20, OUT = path.join(__dirname, '..', 'screenshots', 'crowd'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const NAMES = ['あおい', 'けんた', 'なまえがとてもながいひとだ', 'みさき', 'たろう', 'さくら', 'ＷＷＷＷＷＷＷＷＷＷＷＷ', 'ゆうと', 'はるか', 'そうた', 'りん', 'かいと', 'ひなた', 'まつもとけんいちろう', 'ゆい', 'だいき', 'ＭＭＭＭＭＭＭＭＭＭＭＭ', 'ももか', 'しょうた', 'こはる'];
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else { fails.push(m); console.log('  ✘ ' + m); } };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
(async () => {
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  process.env.PORT = String(await freePort());
  const log = console.log; console.log = () => {}; const { rooms, server } = require('../server.js'); await wait(300); console.log = log;
  const BASE = 'http://localhost:' + process.env.PORT, chrome = await pw.chromium.launch().catch(() => pw.chromium.launch({ channel: 'chrome' })), webkit = await pw.webkit.launch();
  // 画面からはみ出していないか・文字が切れていないか
  const fit = (p, q, inner) => p.evaluate(([q, inner]) => { const l = [...document.querySelectorAll(q)].map((e) => e.getBoundingClientRect()); return { n: l.length, out: l.filter((r) => r.top < -1 || r.left < -1 || r.bottom > innerHeight + 1 || r.right > innerWidth + 1).length, cut: inner ? [...document.querySelectorAll(inner)].filter((e) => e.scrollWidth > e.clientWidth + 1).length : 0 }; }, [q, inner]);
  const join = async (code, i) => { const s = io(BASE, { transports: ['websocket'], forceNew: true }); s.on('beat', (f) => typeof f === 'function' && f()); await new Promise((r) => s.on('connect', r)); return new Promise((r) => s.emit('player:join', { code, pid: ('c' + i).padEnd(24, 'x'), name: NAMES[i] }, r)); };
  async function host(eng, w, h, q = '') {
    const p = await (await eng.newContext({ viewport: { width: w, height: h } })).newPage(), errs = []; p.on('pageerror', (e) => errs.push(String(e)));
    await p.goto(BASE + '/host3d' + q); await p.waitForFunction(() => window.__jg && window.__jg.state && (window.__jg.view || !document.querySelector('#fallback').hidden), null, { timeout: 30000 });
    const code = await p.evaluate(() => window.__jg.state.code); return { p, code, g: rooms.get(code).game, errs, shot: (n) => p.screenshot({ path: path.join(OUT, n + '.png') }) };
  }
  async function lobby(eng, name, w, h) {
    const c = await host(eng, w, h, '?mode=2d'), T = `ロビー ${name} ${w}×${h} `; for (let i = 0; i < N; i++) await join(c.code, i);
    await c.p.evaluate((code) => window.JG.putUrl(document.querySelector('#joinUrlBig'), 'https://jinsei-game-t53p.onrender.com/play?room=' + code), c.code); await wait(600);
    const chips = await fit(c.p, '#chips .chip', '#chips .cn'), rest = await fit(c.p, '#btnStart, .qr-big, .lobby-code, #joinUrlBig'), hid = await c.p.evaluate(() => { const b = document.querySelector('#btnStart').getBoundingClientRect(); return [...document.querySelectorAll('#chips .chip')].filter((e) => { const r = e.getBoundingClientRect(); return r.bottom > b.top + 1 && r.top < b.bottom && r.right > b.left && r.left < b.right; }).length; });
    ok(chips.n === N && !chips.out && !chips.cut && !hid, T + `20人の名札が全部見える（画面外${chips.out}・省略${chips.cut}・ボタンの下${hid}）`); ok(!rest.out, T + 'QR・コード・開始ボタンが画面に入る'); await c.shot(`ロビー-${name}-${w}x${h}`);
    const x = await join(c.code, 0).then(() => new Promise((r) => { const s = io(BASE, { transports: ['websocket'], forceNew: true }); s.on('connect', () => s.emit('player:join', { code: c.code, pid: 'y'.repeat(24), name: '21人目' }, r)); })); ok(!x.ok && /20人/.test(x.error), T + '21人目は断る'); await c.p.context().close();
  }
  async function play(w, h) {
    const c = await host(chrome, w, h), { p, g } = c, T = `${w}×${h} `; for (let i = 0; i < N; i++) await join(c.code, i);
    g.start(); g.clearTimer(); g.emit(); await wait(2500); const P = g.order.map((i) => g.players.get(i)), me = P[0], E = g.board.def;
    ok(new Set(P.map((x) => x.color)).size === N, T + '20台の色がすべて違う'); ok(g.timing.spinMs === 2200 && g.timing.stepMs === 220, T + '16人以上の短い演出になる'); await c.shot(`スタート-${w}`);
    // 同じマスの20台が重ならない（車の中心どうしの距離）
    const gap = async () => p.evaluate(() => { const l = [...window.__jg.view.cars.values()].map((c) => [c.slot.x, c.slot.z, c.slot.s]); let m = 9; l.forEach((a, i) => l.slice(i + 1).forEach((b) => { m = Math.min(m, Math.hypot(a[0] - b[0], a[1] - b[1]) / a[2]); })); return [l.length, +m.toFixed(2)]; });
    const g0 = await gap(); ok(g0[0] === N && g0[1] >= 0.5, T + '同じマスの20台が重ならない ' + g0);
    const tags = () => p.evaluate(() => { const l = [...document.querySelectorAll('.k3d-tag:not(.active)')].filter((e) => e.offsetWidth && getComputedStyle(e).display !== 'none').map((e) => e.getBoundingClientRect()); let bad = 0; l.forEach((a, i) => l.slice(i + 1).forEach((b) => { const x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 0 && y > 0 && x * y > 0.3 * Math.min(a.width * a.height, b.width * b.height)) bad++; })); return [l.length, bad]; });
    P.forEach((x) => { x.tileId = 'T20'; x.progress = g.board.progressOf('T20', x.forkChoices || {}); }); g.emit(); await wait(2200); await c.shot(`同じマス-${w}`); const tg = await tags(); ok(tg[0] === N - 1 && !tg[1], T + '同じマスの名札が隠れない ' + tg);
    P[3].connected = P[12].connected = P[14].connected = false; g.emit(); await p.click('#btnPlayers'); await wait(300); ok(await p.locator('.pkick').count() === 3, T + '切断した3人に外すボタン'); await c.shot(`一覧-${w}`); const list = await fit(p, '#players .prow'), spill = await p.evaluate(() => { const b = document.querySelector('#hudPlayers').getBoundingClientRect(); return [...document.querySelectorAll('#players .prow, #players .pmoney')].filter((e) => e.getBoundingClientRect().right > b.right + 1).length; }); ok(!spill, T + '一覧の中身がパネルからはみ出さない ' + spill); ok(list.n === N && !list.out, T + `全員の一覧が画面に入る（${list.n}人・画面外${list.out}）`); await c.shot(`全員-${w}`); await p.click('#btnPlayers');
    // 査定の順位：下の方から大きく上がる
    const own = (x, slot, id, type, price, base) => { x.properties[slot] = { id, slot, type, name: slot === 'villa' ? '七里ヶ浜・白いテラスの別荘' : '西鎌倉のコンパクト', place: '鎌倉', regionId: 'west', gradeId: 'compact', plotId: id, wall: 'ivory', roof: 'charcoal', price, pricePaid: price, maintenance: 200, base, sold: false }; };
    P.forEach((x, i) => { x.money = 36000 + i * 900; x.hand = []; x.job = x.job || E.jobs[i % 8].id; }); me.money = 14000; own(me, 'primary', 'west-0', 'house', 10000, 11600); own(me, 'villa', 'coast-0', 'villa', 15000, 17500);
    g.currentId = me.id; me.tileId = 'T71'; me.progress = g.board.progressOf('T71', me.forkChoices); g.landGoal(me, g.board.tile('T71')); g.emit(); await wait(900);
    const base = g.rng; g.rng = (m) => (m === 10 ? 10 : base(m)); g.doSpin(me.id, false); g.rng = base; g.emit(); for (let i = 0; i < 240 && !(g.event && g.event.kind === 'appraisalDone'); i++) await wait(50);
    g.clearTimer(); await p.waitForSelector('.std'); await wait(1500); const s = await p.evaluate(() => { const b = document.querySelector('#eventCard').getBoundingClientRect(), e = document.querySelector('#eventCard'); return { rows: document.querySelectorAll('.std-r').length, me: document.querySelectorAll('.std-r.me').length, t: b.top, b: b.bottom, H: innerHeight, cut: e.scrollHeight - e.clientHeight, h: document.querySelector('.std-h b').textContent, no: [...document.querySelectorAll('.std-w > i')].map((x) => +x.textContent) }; });
    const d = g.event.detail, at = (l) => l.findIndex((x) => x.id === me.id) + 1; ok(s.me === 1 && s.rows >= 10 && s.no.includes(at(d.after)) && s.no.includes(at(d.before)) && s.t >= 0 && s.b <= s.H + 1 && s.cut <= 1, T + '査定：動く前と後の順位が入り、カードが画面に収まる ' + JSON.stringify(s)); await c.shot(`順位-${w}`);
    P.forEach((x, i) => { x.goaled = true; x.finishOrder = i + 1; x.money = 52000 - i * 1700; x.result = { cash: 21000, sale: 26200, sales: [{ slot: 'primary', value: 12800, pct: 110 }, { slot: 'villa', value: 13400, pct: 90 }], treasure: 1500, stock: 3200, bonus: 2000, debt: 400, total: x.money, shares: 2, price: 1600 }; }); g.guessScore = { [P[2].id]: { hit: 8, n: 12 }, [P[6].id]: { hit: 8, n: 13 } }; g.finish(); g.emit(); await wait(11500);
    const r = await fit(p, '.rank-row', '.rank-row .mn'), foot = await fit(p, '.again, .guess-best, .result h1'), ord = await p.evaluate(() => [...document.querySelectorAll('.rank-row')].map((e) => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.bottom), e.scrollHeight - e.clientHeight]; }));
    ok(r.n === N && !r.out && !r.cut && !foot.out && ord.every((x) => x[3] <= 1), T + `結果：20人・見出し・もう一回が1画面に入る ${JSON.stringify([r, foot])}`); ok(ord.every((x, i) => !i || x[0] > ord[i - 1][0] || x[1] >= ord[i - 1][2] - 1), T + '結果：行が重ならない'); await c.shot(`結果-${w}`);
    ok(!c.errs.length, T + 'エラーなし ' + c.errs); await p.context().close();
  }
  async function phone(w, h) {
    const c = await host(chrome, 1280, 720, '?mode=2d&board=kamakura-86-v4'), T = `スマホ ${w}×${h} `, p = await (await webkit.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 2 })).newPage(), errs = []; p.on('pageerror', (e) => errs.push(String(e)));
    await p.goto(BASE + '/play?room=' + c.code); await p.fill('#nameInput', 'じぶんのなまえ'); await p.click('#joinBtn'); await p.waitForSelector('#game:not([hidden])'); for (let i = 1; i < N; i++) await join(c.code, i);
    const g = c.g; g.start(); g.clearTimer(); const me = [...g.players.values()].find((x) => x.name === 'じぶんのなまえ'); g.currentId = me.id; g.beginTurn(me.id); g.clearTimer(); g.emit(); await wait(500); const shot = (n) => p.screenshot({ path: path.join(OUT, `スマホ-${w}-${n}.png`) });
    const spin = await fit(p, '#spinBtn'); ok(spin.n === 1 && !spin.out, T + '「回す」が最初から見える'); await shot('自分の番');
    ok(await p.waitForFunction((n) => document.querySelectorAll('#others .orow').length === n, N - 1, { timeout: 8000 }).then(() => true, () => false), T + 'ほかの19人が一覧にそろう'); await p.evaluate(() => scrollTo(0, 99999)); await wait(200);
    const last = await p.evaluate(() => [document.querySelector('#others .orow:last-child').getBoundingClientRect().bottom, document.querySelector('#nav').getBoundingClientRect().top, document.documentElement.scrollWidth]); ok(last[0] <= last[1] && last[2] <= w, T + '一番下の人までナビに隠れない ' + last); await shot('一覧の下'); await p.evaluate(() => scrollTo(0, 0));
    const ty = g.def.cards.types.find((t) => t.id === 'C09'); if (ty) { me.hand = []; g.addCard(me, ty.id); g.emit(); await wait(200); await p.click('#nav [data-view=hand]'); await wait(300); const use = p.locator('#vwBody button', { hasText: '使う' }).first(); if (await use.count()) { await use.click(); await wait(300); } const t = await p.evaluate(() => { const l = [...document.querySelectorAll('#vwBody button')].filter((b) => /さん$/.test(b.textContent)); if (l.length) l[l.length - 1].scrollIntoView({ block: 'center' }); const r = l.length && l[l.length - 1].getBoundingClientRect(); return [l.length, l.filter((b) => b.getBoundingClientRect().height < 43.5).length, !!r && r.bottom <= innerHeight && r.right <= innerWidth, l.filter((b) => b.getBoundingClientRect().right > b.parentElement.getBoundingClientRect().right + 1).length]; }); ok(t[0] === N - 1 && !t[1] && t[2] && !t[3], T + `カード「${ty.name}」の相手に19人とも選べる ` + t); await shot('相手選び'); await p.click('#vwClose'); } else ok(false, T + '相手を選ぶカードが見つからない');
    for (const x of g.players.values()) { x.tileId = 'T20'; x.progress = g.board.progressOf('T20', x.forkChoices || {}); } g.emit(); await wait(300); await p.click('#nav [data-view=map]'); await p.waitForSelector('.mp-cv'); await wait(900); await shot('地図'); ok(await p.isVisible('.mp-cv'), T + '地図が開く'); ok(!errs.length, T + 'エラーなし ' + errs); await p.context().close(); await c.p.context().close();
  }
  try { await Promise.all([(async () => { for (const x of [[1366, 768], [1920, 1080], [1024, 768], [1280, 720]]) await lobby(chrome, 'chrome', ...x); for (const x of [[768, 1024], [820, 1180]]) await lobby(webkit, 'webkit', ...x); })(), play(1366, 768), play(1920, 1080), (async () => { await phone(390, 844); await phone(320, 568); })()]); } catch (e) { ok(false, '途中で止まった：' + e.stack.slice(0, 500)); }
  await chrome.close(); await webkit.close(); server.close(); console.log(`20人の画面：${pass}件成功・${fails.length}件失敗`); process.exit(fails.length ? 1 : 0);
})();
