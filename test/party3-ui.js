'use strict';
/*
 * 110マス版の第3版（新しい部屋）で増えた画面：お宝・協賛・カードマス・飲みマス・10秒ストップ・鑑定・すぐ押せるボタン
 *   node test/party3-ui.js [button|treasure|sponsor|watch|goal]   画像: screenshots/party3/
 *   スマホは iPhone と同じ WebKit（実機ではない）。待ち時間は縮めていない
 */
const path = require('path'), fs = require('fs'), net = require('net'), pw = require('playwright');
const only = process.argv[2], OUT = path.join(__dirname, '..', 'screenshots', 'party3'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, BASE, rooms, chrome, webkit; const fails = []; const ok = (c, m) => { if (c) pass++; else { fails.push(m); console.log('  ✘ ' + m); } };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const until = async (f, m, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await wait(20); } ok(false, '待っても来ない：' + m); return false; };
async function host(w, h, q = '?mode=2d') {
  const cx = await chrome.newContext({ viewport: { width: w, height: h } }), p = await cx.newPage(), errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('dialog', (d) => d.accept());
  await p.goto(BASE + '/host3d' + q); await p.waitForFunction(() => window.__jg && window.__jg.state && (window.__jg.view || !document.querySelector('#fallback').hidden), null, { timeout: 30000 });
  const code = await p.evaluate(() => window.__jg.state.code), g = rooms.get(code).game; ok(g.board.id === 'kamakura-110-party-v3', '新しい部屋は第3版');
  return { p, cx, errs, code, g, w, h, shot: (n) => p.screenshot({ path: path.join(OUT, `大画面-${n}-${w}.png`) }), text: (s) => text(p, s) };
}
async function phone(H, name, w = 390, h = 844) {
  const cx = await webkit.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }), p = await cx.newPage(), errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  const ready = () => p.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.me, null, { timeout: 15000 });
  await p.goto(BASE + '/play?room=' + H.code); await p.fill('#nameInput', name); await p.click('#joinBtn'); await ready();
  return { p, cx, errs, w, id: await p.evaluate(() => window.__jg.myId), shot: (n) => p.screenshot({ path: path.join(OUT, `スマホ-${n}-${w}.png`) }), text: (s) => text(p, s), re: async () => { await p.reload(); await ready(); } };
}
const text = (p, q) => p.evaluate((x) => { const e = document.querySelector(x); return e ? e.innerText : ''; }, q);
const tileOf = (g, no) => g.board.def.tiles.find((t) => t.sequenceNo === no);
function step(g, me, no) { // 1つ手前から1マス進んで着く
  g.clearTimer(); g.mini = null; g.held = {}; g.currentId = me.id; g.event = g.prompt = g.flow = g.after = null; g.turnId++; const a = tileOf(g, no - 1), b = tileOf(g, no); me.tileId = a.id; me.progress = no - 2;
  for (const id of g.board.def.party.rules.allowance) if (g.no(id) < no) { me.wheel[id] = { s: 'paid', roll: 1 }; me.done['allow:' + id] = true; } if (no > 51 && !me.job) g.setJob(me, 'J01'); if (no > 81) me.review = 'done';
  g.mods = { moved: false, raw: 1 }; g.stage = 'moving'; g.motion = { moveId: g.nid(), playerId: me.id, from: a.id, remaining: 0, total: 1, passed: [] }; me.tileId = b.id; me.progress = no - 1; g.motion.passed = g.isMilestone(b.event) || g.isReview(b.id) ? [b.id] : []; g.mods.moved = true; g.flow = { tasks: g.motion.passed.map((id) => ({ k: g.tile(id).event.type, id })), landing: false, sum: 0, pay: null, at: null, shown: {} }; if (b.event.type === 'goal') g.owe(me, []); g.runFlow(); if (g.stage === 'moving') g.land(me); g.emit();
}
// スマホ：横にはみ出さない・押せるものは44px以上・下のボタンが画面の中
const fit = (p) => p.evaluate(() => { const bad = [], s = document.querySelector('#sheet'); if (document.documentElement.scrollWidth > innerWidth) bad.push('横にはみ出す'); if (!s || s.hidden) return bad; for (const b of s.querySelectorAll('button')) { const r = b.getBoundingClientRect(); if (!r.height) continue; if (r.height < 43.5 || r.width < 43.5) bad.push('小さい ' + b.innerText); if (b.scrollWidth > b.clientWidth + 1) bad.push('文字が切れる ' + b.innerText); } for (const b of s.querySelectorAll('.sh-btns button, .mn-stop')) { const r = b.getBoundingClientRect(); if (r.bottom > innerHeight + 1 || r.top < 0) bad.push('画面の外 ' + b.innerText); } return bad; });
const fitHost = (p) => p.evaluate(() => { const c = document.querySelector('#eventCard'), l = document.querySelector('#eventLayer'); if (!c || l.hidden) return []; const r = c.getBoundingClientRect(), bad = []; if (r.top < -1 || r.bottom > innerHeight + 1 || r.left < -1 || r.right > innerWidth + 1) bad.push('画面の外'); if (c.scrollHeight > c.clientHeight + 2) bad.push('スクロールが要る'); for (const e of c.querySelectorAll('*')) if (e.children.length === 0 && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') bad.push('切れる ' + e.innerText); return bad; });
const see = async (H, A, n) => { await wait(420); await Promise.all([H && H.shot(n), A && A.shot(n)]); if (H) { const b = await fitHost(H.p); ok(!b.length, `大画面 ${H.w} ${n}：` + b); } if (A) { const b = await fit(A.p); ok(!b.length, `スマホ ${A.w} ${n}：` + b); } };
const done = async (H, ...l) => { ok(!H.errs.length && l.every((x) => !x.errs.length), 'エラーなし ' + H.errs.concat(...l.map((x) => x.errs))); await H.cx.close(); for (const x of l) await x.cx.close(); };
const sizes = [[1920, 1080], [1024, 768]], phones = [[390, 844], [320, 568]];

// 「OK」「次へ」：出たときから押せる。押さなければ5.5秒で自動
async function button() {
  const H = await host(1920, 1080), g = H.g, A = await phone(H, 'あおい'), B = await phone(H, 'けんた', 320, 568); g.start(); const me = g.players.get(A.id);
  const appear = (p, q) => p.evaluate((x) => new Promise((r) => { const t0 = performance.now(); (function f() { const b = document.querySelector(x); if (b && b.offsetHeight) return r({ off: b.disabled, t: performance.now() - t0 }); requestAnimationFrame(f); })(); }), q);
  // 画像の場面：お小遣いの結果
  me.wheel = {}; step(g, me, 8); await A.p.waitForSelector('#allowBtn'); const w1 = appear(A.p, '#okBtn'), w2 = appear(H.p, '.ev-next'); await A.p.click('#allowBtn'); const [x, y] = await Promise.all([w1, w2]); ok(!x.off, 'お小遣い：スマホのOKは、出た瞬間から押せる'); ok(!y.off, 'お小遣い：大画面の「次へ」は、出た瞬間から押せる'); await wait(250); await Promise.all([H.shot('お小遣いの結果'), A.shot('お小遣いの結果')]);
  const id = g.event.id; await A.p.click('#okBtn'); ok(await until(() => !g.event || g.event.id !== id, 'OKで進む', 1500), 'OKで進む');
  for (const [no, by] of [[4, 'ok'], [6, 'next'], [9, 'ok'], [2, 'auto']]) {
    me.hand = []; step(g, me, no); await until(() => g.stage === 'event', '#' + no); const e = g.event.id, t = Date.now(); if (by === 'ok') { await A.p.waitForSelector('#okBtn'); await A.p.click('#okBtn', { timeout: 1200 }); } else if (by === 'next') { await H.p.waitForSelector('.ev-next'); await H.p.click('.ev-next', { timeout: 1200 }); }
    await until(() => !g.event || g.event.id !== e, '#' + no + ' 進む', 7500); const s = (Date.now() - t) / 1000; if (by === 'auto') ok(s > 5.3 && s < 6.3, '自動で閉じるのは約5.5秒のまま ' + s); else ok(s < 1.6, `#${no} ${by}：待たずに進む ${s}`); ok(g.currentId !== me.id && g.stage === 'await_spin', `#${no} 次の人の番になる（飛ばさない）`);
  }
  await done(H, A, B);
}
// お宝：大画面は「ゲット」だけ、中身は本人のスマホ、値段はどこにも出ない
async function treasure() {
  await Promise.all(sizes.map(async ([w, h], i) => {
    const H = await host(w, h), g = H.g, A = await phone(H, 'なまえがとてもながいひとだ', ...phones[i]), B = await phone(H, 'けんた'); g.start(); for (const p of g.players.values()) p.money = 12345; const me = g.players.get(A.id), I = g.def.assets.treasure.items; let k = 0;
    for (const no of i ? [3, 97] : [3, 43, 46, 62, 86, 97]) {
      const r = g.rng, x = I[(k++ * 5 + 3) % 8], n = I.slice(0, I.indexOf(x)).reduce((s, y) => s + y.weight, 1); g.rng = (m) => (m === 200 ? n : r.call(g, m)); step(g, me, no); g.rng = r; await until(async () => /お宝/.test(await A.text('#sheet')), 'お宝 #' + no); await see(H, A, 'お宝-' + no);
      const s = await A.text('#sheet'), t = await H.p.evaluate(() => document.body.innerText), o = await B.p.evaluate(() => document.body.innerText); ok(s.includes(x.name), `#${no} 本人のスマホに名前`); ok(!t.includes(x.name) && !o.includes(x.name), `#${no} 大画面とほかの人には名前が出ない`); const price = x.price.toLocaleString('en-US'); ok(![s, t].some((z) => z.includes('$' + price)), `#${no} 値段はどこにも出ない`); ok(/お宝をゲット/.test(t), `#${no} 大画面に「お宝をゲット！」`); await A.p.click('#okBtn');
    }
    await A.p.click('#nav [data-view=status]'); await wait(500); const st = await A.text('#vwBody'); ok(/お宝/.test(st) && /個（値段はゴールで鑑定）/.test(st) && /お宝の鑑定額は含みません|鑑定額/.test(st), 'ステータスに個数、値段はなし ' + st.slice(0, 160)); await A.p.evaluate(() => { const e = [...document.querySelectorAll('#vwBody .box h3')].find((x) => x.textContent === 'お宝'); e.scrollIntoView(); }); await wait(200); await A.shot('ステータスのお宝'); ok(!/ゴールで \$/.test(st), 'ステータスに値段がない');
    await A.p.click('.vw-tabs [data-view=map]'); await wait(700); await A.p.evaluate(() => document.querySelector('.mp-chip[data-kind=treasure]').click()); await wait(300); await A.shot('地図のお宝マス'); await A.p.evaluate((id) => window.__jgmap.open(id, null, true), tileOf(g, 62).id); await wait(300); await A.shot('地図のお宝の説明'); ok(/ゴールで鑑定/.test(await A.text('.mp-panel')), '地図の説明に、値段はゴールで鑑定');
    for (const [no, re] of [[91, /2,500/], [108, /強制対戦カード/], [12, /飲み物は自由/]]) { await A.p.evaluate((id) => window.__jgmap.open(id, null, true), tileOf(g, no).id); await wait(250); await A.shot('地図の説明-' + no); ok(re.test(await A.text('.mp-panel')), `地図の説明 #${no} ` + (await A.text('.mp-panel')).replace(/\s+/g, ' ')); }
    await done(H, A, B);
  }));
}
// 協賛・カードマス・飲みマス・トランプ
async function sponsor() {
  await Promise.all(sizes.map(async ([w, h], i) => {
    const H = await host(w, h), g = H.g, A = await phone(H, 'あおい', ...phones[i]), B = await phone(H, 'けんた'); g.start(); const me = g.players.get(A.id); me.hand = []; me.money = 9000;
    step(g, me, 91); await until(async () => /協賛/.test(await A.text('#sheet')), '協賛'); await see(H, A, '協賛'); await A.p.click('#sheet .sh-btns .main'); await until(() => g.stage === 'event', '協賛した'); await see(H, A, '協賛した'); ok(me.money === 6500 && me.hand.length === 1, '$2,500でカード1枚'); const cn = g.cardType(me.hand[0].type).name; ok((await A.text('#sheet')).includes(cn) && !(await H.text('#eventCard')).includes(cn), 'もらったカードの中身は本人だけ'); await A.p.click('#okBtn');
    step(g, me, 91); await until(async () => await H.p.locator('#eventCard button', { hasText: '見送る' }).count(), '代理'); await H.p.locator('#eventCard button', { hasText: '見送る' }).first().click(); await until(() => g.stage === 'event', '見送り'); await see(H, A, '協賛-見送り'); ok(me.money === 6500, '見送りはお金が動かない'); await A.p.click('#okBtn');
    me.money = 1000; step(g, me, 91); await until(async () => /足りません/.test(await A.text('#sheet')), '足りない'); await see(H, A, '協賛-足りない'); ok(await A.p.locator('#sheet .sh-btns .main').isDisabled(), '足りないときは払えない'); await A.p.locator('#sheet .sh-btns .alt').first().click(); await until(() => g.stage === 'event', '見送り2'); await A.p.click('#okBtn');
    me.hand = []; step(g, me, 108); await until(() => g.stage === 'event', '#108'); await see(H, A, 'カードマス108'); ok(['C06', 'C07', 'C10', 'C11'].includes(me.hand[0].type), '#108は4種類だけ'); await A.p.click('#okBtn');
    step(g, me, 12); await until(() => g.stage === 'mini', '#12'); await see(H, A, '飲みマス'); ok(/飲みマス/.test(await H.text('#miniBox')) && /パス/.test(await A.text('#sheet')), '飲みマス'); await A.p.locator('#sheet button', { hasText: 'パス' }).click(); await wait(300);
    step(g, me, 72); await until(() => g.stage === 'mini', '#72'); await see(H, A, 'トランプ全員'); ok(g.mini.kind === 'group' && g.mini.game === 'highcard', '#72は全員でトランプ'); await done(H, A, B);
  }));
}
// 10秒ストップ：3秒まで数字、そのあとは「？？」。ボタンは動かない
async function watch() {
  await Promise.all([[14, sizes[0], phones[0]], [33, sizes[1], phones[1]], [33, [1280, 720], [844, 390]]].map(async ([no, s, ph]) => {
    const H = await host(...s), g = H.g, A = await phone(H, 'あおい', ...ph), B = await phone(H, 'けんた', 390, 844), T = `#${no} ${ph[0]} `; g.start(); const me = g.players.get(A.id), next = async () => { await H.p.waitForSelector('#miniNext'); await H.p.click('#miniNext'); await wait(300); };
    step(g, me, no); await until(() => g.stage === 'mini', T); if (no === 14) { await A.p.click(`#sheet .pick[data-key="${B.id}"]`); await A.p.click('#confirmBtn'); await until(() => g.mini.phase === 'invite', '誘い'); await wait(300); await B.p.click('#sheet .main'); } await until(() => g.mini.phase === 'intro', T + '説明'); await see(H, A, `10秒-説明-${no}`); ok(/最初の3秒だけ/.test(await H.text('#miniBox')), T + '大画面の説明'); await next(); await see(null, A, `10秒-始める前-${no}`);
    await A.p.click('#swStart'); const t0 = Date.now(); await A.p.waitForSelector('#swNum'); const read = () => A.p.evaluate(() => { const n = document.querySelector('#swNum'), b = document.querySelector('#swStop').getBoundingClientRect(); return { t: n.textContent, y: Math.round(b.top), x: Math.round(b.left) }; });
    const a = await read(); await wait(700); const b = await read(); await A.shot(`10秒-数字-${no}`); await B.p.click('#swStart'); await wait(500); const c = await read(); ok([a, b, c].every((x) => /^\d\.\d\d$/.test(x.t)) && +a.t < +b.t && +b.t < +c.t, T + '数字が進む ' + [a.t, b.t, c.t]); const e = (Date.now() - t0) / 1000; ok(Math.abs(e - c.t) < 0.45, `${T}ほかの人が始めても、自分の数字は続きから ${c.t} / ${e}`);
    const last = await A.p.evaluate(() => new Promise((r) => { let m = 0; (function f() { const n = document.querySelector('#swNum').textContent; if (n === '？？') return r(m); m = Math.max(m, +n); requestAnimationFrame(f); })(); })); const off = (Date.now() - t0) / 1000; ok(last > 2.9 && last < 3 && off > 2.9 && off < 3.5, `${T}3秒で消える ${last} ${off}`); const d = await read(); ok(d.t === '？？' && d.y === a.y && d.x === a.x, T + '消えてもボタンの場所は同じ ' + JSON.stringify([a, d])); ok(await A.p.evaluate(() => { const s = document.querySelector('#sheet').getBoundingClientRect(), b = document.querySelector('#swStop').getBoundingClientRect(); return innerHeight < 440 || Math.abs((b.left + b.right - s.left - s.right) / 2) < 2; }), T + '止めるボタンはまん中'); await see(null, A, `10秒-数字なし-${no}`);
    ok(!/\d\.\d/.test(await A.text('#sheet')) && !/\d\.\d/.test(await H.text('#miniBox')), T + '3秒からは、どこにも時間が出ない');
    if (no === 33 && ph[0] === 320) { await A.re(); await A.p.waitForSelector('#swStop'); ok((await read()).t === '？？', T + '開き直しても数字は出ない'); }
    await wait(Math.max(0, 9300 - (Date.now() - t0))); await A.p.dispatchEvent('#swStop', 'pointerdown'); await wait(300); ok(Number.isInteger(g.mini.inputs[A.id] ?? g.mini.reveal), T + '止まる'); await wait(900); await B.p.dispatchEvent('#swStop', 'pointerdown'); await until(() => g.mini.reveal, T + '結果'); await see(H, A, `10秒-結果-${no}`); ok(g.mini.reveal.answers.every((x) => /^\d+\.\d\d\d?秒$/.test(x.text)) && /\d+\.\d\d秒/.test(await H.text('#miniBox')), T + '結果は 10.04秒 の形 ' + g.mini.reveal.answers.map((x) => x.text)); await done(H, A, B);
  }));
}
// ゴールの鑑定：大画面・本人・最終結果
async function goal() {
  await Promise.all([[1920, 1080], [1024, 768], [1280, 720]].map(async ([w, h], i) => {
    const H = await host(w, h), g = H.g, A = await phone(H, 'あおい', ...(phones[i] || phones[0])), B = await phone(H, 'けんた'); g.start(); const me = g.players.get(A.id), you = g.players.get(B.id), all = ['R01', 'R03', 'R03', 'R08', 'R05', 'R06', 'R07'];
    you.treasures = [{ id: 'R08', tileId: tileOf(g, 3).id }]; me.treasures = (i === 2 ? all : all.slice(0, 4)).map((id) => ({ id, tileId: tileOf(g, 3).id })); me.money = 20000; g.setJob(me, 'J01'); step(g, me, 109); g.clearTimer(); g.mini = null; g.held = {}; g.stage = 'moving'; g.event = null; me.tileId = tileOf(g, 110).id; me.progress = 109; g.landGoal(me); g.emit(); await until(() => g.stage === 'event' && g.event.kind === 'goal', 'ゴール'); g.clearTimer(); await see(H, A, 'ゴールの鑑定');
    const r = me.result, f = (n) => '$' + n.toLocaleString('en-US'); for (const t of [await H.text('#eventCard'), await A.text('#sheet')]) ok(t.includes(f(r.treasure)) && /お宝の鑑定額/.test(t) && t.includes('特別な湘南の記念宝箱') && t.includes('レトロカメラ×2'), 'お宝ごとの値段を発表 ' + t.replace(/\s+/g, ' ').slice(0, 260)); ok(me.money === r.cash + r.sale + r.treasure + r.stock + r.bonus - r.debt, '合計が合う');
    if (i === 1) { g.endReason = 'time'; } else { you.goaled = true; you.finishOrder = 2; you.result = { cash: 5000, sale: 0, treasure: 0, stock: 0, bonus: 1500, debt: 0, total: 6500 }; you.money = 6500; } g.finish(); g.emit(); await wait(4500); await H.shot('最終結果'); await A.shot('最終結果'); await B.shot('最終結果-ほかの人'); ok(/お宝/.test(await H.text('#result')) && (await A.p.evaluate(() => document.body.innerText)).includes('特別な湘南の記念宝箱'), '最終結果に鑑定額'); if (i === 1) { const t = await B.p.evaluate(() => document.body.innerText); ok(/鑑定していないお宝/.test(t) && !/15,000/.test(t), '時間切れ：鑑定していない分は数えない ' + t.replace(/\s+/g, ' ').slice(0, 300)); } await done(H, A, B);
  }));
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); process.env.PORT = String(await freePort()); process.env.JG_TEST = '1'; const log = console.log; console.log = () => {}; ({ rooms } = require('../server.js')); await wait(300); console.log = log; BASE = 'http://localhost:' + process.env.PORT;
  chrome = await pw.chromium.launch({ channel: 'chrome' }); webkit = await pw.webkit.launch();
  for (const [n, f] of [['button', button], ['treasure', treasure], ['sponsor', sponsor], ['watch', watch], ['goal', goal]]) if (!only || only === n) { try { await f(); } catch (e) { fails.push(n + ' が途中で止まった'); console.log(e); } }
  await chrome.close(); await webkit.close(); console.log(`\n第3版の画面${only ? '・' + only : ''} ${pass}件成功 ${fails.length}件失敗`); process.exit(fails.length ? 1 : 0);
})();
