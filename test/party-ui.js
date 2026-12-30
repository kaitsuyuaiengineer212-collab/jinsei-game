'use strict';
/*
 * 110マス版の画面：対戦・全員参加・乾杯・カード・退出・自由閲覧を、本物の大画面とスマホで開いて操作する（手元のサーバーを自分で立てる）
 *   node test/party-ui.js [phone|host|leave|free|crowd] [何番目の画面の大きさか]   画像: screenshots/party/
 *   スマホは iPhone と同じ WebKit。ENGINE=chrome を付けると Android と同じ系統で開く。どちらも実機ではない
 */
const path = require('path'), fs = require('fs'), net = require('net'), pw = require('playwright'), { io } = require('socket.io-client');
const only = process.argv[2], nth = process.argv[3], pickN = (l) => (nth ? [l[nth - 1]] : l), OUT = path.join(__dirname, '..', 'screenshots', process.env.REV === '1' ? 'party' : 'party2'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const NAMES = ['あおい', 'けんた', 'なまえがとてもながいひとだ', 'みさき', 'たろう', 'さくら', 'ＷＷＷＷＷＷＷＷＷＷＷＷ', 'ゆうと', 'はるか', 'そうた', 'りん', 'かいと', 'ひなた', 'まつもと', 'ゆい', 'だいち', 'こはる', 'れん', 'めい', 'しょう'].map((s) => Array.from(s).slice(0, 12).join(''));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else { fails.push(m); console.log('  ✘ ' + m); } };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
let BASE, rooms, chrome, webkit; const socks = [];
const pidOf = (i) => String(i).padStart(2, '0') + 'ab'.repeat(11);
const bot = async (code, i) => { const s = io(BASE, { transports: ['websocket'], forceNew: true }); socks.push(s); s.on('beat', (f) => typeof f === 'function' && f()); s.on('state', (x) => { s.st = x; }); s.on('me', (x) => { s.me = x; }); await new Promise((r) => s.on('connect', r)); await new Promise((r) => s.emit('player:join', { code, pid: pidOf(i), name: NAMES[i] }, r)); return s; };
const REV = Number(process.env.REV || 2), V2 = REV >= 2; // どの版の部屋を開くか。phone・host は、連打（#3）などがある第1版・第2版用。leave・free・crowd は REV=3 でも動く。第3版で増えた画面は party3-ui.js
async function host(w, h, q = '') {
  q += (q ? '&' : '?') + 'board=kamakura-110-party-v' + REV;
  const cx = await chrome.newContext({ viewport: { width: w, height: h } }), p = await cx.newPage(), errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(BASE + '/host3d' + q); await p.waitForFunction(() => window.__jg && window.__jg.state && (window.__jg.view || !document.querySelector('#fallback').hidden), null, { timeout: 30000 });
  const code = await p.evaluate(() => window.__jg.state.code); return { p, cx, code, g: rooms.get(code).game, errs, shot: (n) => p.screenshot({ path: path.join(OUT, n + '.png') }) };
}
async function phone(code, i, w = 390, h = 844) {
  const cx = await webkit.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }), p = await cx.newPage(), errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(BASE + '/play?room=' + code); await p.fill('#nameInput', NAMES[i]); await p.click('#joinBtn'); await p.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.me, null, { timeout: 15000 });
  return { p, cx, errs, id: await p.evaluate(() => window.__jg.myId), shot: (n) => p.screenshot({ path: path.join(OUT, n + '.png') }) };
}
// 画面の中：横にはみ出さない・押しやすい大きさ・ボタンが画面の外にない・絵文字や振動がない
const audit = (p) => p.evaluate(() => {
  const bad = [], vis = (e) => { const r = e.getBoundingClientRect(); return r.width && r.height && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]'); };
  if (document.documentElement.scrollWidth > innerWidth + 1) bad.push('横スクロール');
  const open = document.querySelector('#leaveBox:not([hidden])') || document.querySelector('#sheet.in');
  document.querySelectorAll('button').forEach((b) => { if (!vis(b)) return; const r = b.getBoundingClientRect(); if (r.height < 43.5 || r.width < 43.5) bad.push('小さい:' + b.textContent.slice(0, 12) + Math.round(r.width) + '×' + Math.round(r.height)); if (!b.closest('.mp-legend, .mp-near') && (r.left < -1 || r.right > innerWidth + 1)) bad.push('はみ出し:' + b.textContent.slice(0, 12)); if (b.scrollWidth > b.clientWidth + 2) bad.push('切れ:' + b.textContent.slice(0, 12)); });
  if (open) open.querySelectorAll('.sh-btns button').forEach((b) => { const r = b.getBoundingClientRect(); if (r.bottom > innerHeight + 1 || r.top < 0) bad.push('下へ隠れる:' + b.textContent.slice(0, 12)); });
  if (/\p{Extended_Pictographic}/u.test(document.body.innerText)) bad.push('絵文字');
  return bad;
});
const fitHost = (p) => p.evaluate(() => { const b = document.querySelector('#miniBox'), r = b.getBoundingClientRect(), bad = []; if (r.left < 0 || r.right > innerWidth || r.bottom > innerHeight) bad.push('画面の外'); if (b.scrollHeight > b.clientHeight + 2) bad.push('入りきらない ' + b.scrollHeight + '>' + b.clientHeight); const me = document.querySelector('#hudMe').getBoundingClientRect(); if (me.width && me.bottom > r.top + 1 && me.right > r.left) bad.push('左上の表示に重なる'); return bad; });
const rig = (g, l) => { const f = g.rng; g.rng = (n) => (l.length ? l.shift() : f.call(g, n)); return () => { g.rng = f; }; }; // 次に出る目を決めておく。返り値で元に戻す
const tileOf = (g, no) => g.board.def.tiles.find((t) => t.sequenceNo === no);
// me を no マス目に着地させる
function land(g, me, no) { g.clearTimer(); if (g.mini) { g.mini = null; } const t = tileOf(g, no); g.held = {}; g.currentId = me.id; g.stage = 'moving'; g.event = g.prompt = g.flow = g.after = null; g.mods = { moved: true }; g.turnId++; me.tileId = t.id; me.progress = no - 1; g.land(me); g.emit(); }

// 第2版は、説明・途中の公開・結果で止まり、大画面の「次へ」で進む。本物のボタンを押す
async function go(H) {
  const g = H.g, k = () => g.mini && [g.mini.id, g.mini.phase, g.mini.round].join(); if (!V2 || !g.mini || !['intro', 'reveal', 'talk'].includes(g.mini.phase)) return;
  const was = k(); await H.p.waitForFunction((x) => window.__jg.state.mini && [window.__jg.state.mini.id, window.__jg.state.mini.phase, window.__jg.state.mini.round].join() === x, was); await H.p.click('#miniNext'); for (let i = 0; i < 100 && k() === was; i++) await wait(20); ok(k() !== was, '「次へ」で進む ' + was); await wait(260);
}

async function phones() {
  for (const [w, h] of pickN([[320, 568], [390, 844], [844, 390], [430, 932]])) {
    const H = await host(1280, 720, '?mode=2d'), g = H.g, T = `${w}×${h} `, A = await phone(H.code, 0, w, h), B = await phone(H.code, 1, w, h), C = []; for (let i = 2; i < 6; i++) C.push(await bot(H.code, i));
    const $ = (f, a) => A.p.evaluate(f, a), shot = async (n) => { await wait(330); await A.shot(`スマホ-${n}-${w}`); const b = await audit(A.p); ok(!b.length, T + n + '：' + [...new Set(b)].slice(0, 5)); };
    await shot('ロビー'); g.start({ minutes: 90 }); const me = g.players.get(A.id), you = g.players.get(B.id), idx = C.map((_, i) => g.order[i + 2]);
    g.beginTurn(me.id); me.hand = ['C04', 'C05', 'C12'].map((type, i) => ({ type, iid: 'h' + i })); for (const id of g.order) g.players.get(id).money = 20000 + g.order.indexOf(id) * 1500; g.emit(); await shot('自分の番');
    ok(await $(() => /残り\d+分/.test(document.querySelector('#remain').textContent)), T + 'ゲーム全体の残り時間が見える');
    // カード
    await A.p.click('#nav [data-view=hand]'); await shot('手札'); await A.p.click('.hcard.usable button >> nth=0'); await A.p.click('.hcard .op.main'); await wait(300); await shot('カード-数字'); ok(await A.p.locator('.mn-num.six button').count() === 6, T + '指定進行は1〜6');
    await A.p.click('#sheet .sh-btns .alt'); await wait(200); ok(g.stage === 'await_spin' && me.hand.length === 3, T + 'やめるとカードは減らない');
    g.players.get(idx[0]).tileId = tileOf(g, 6).id; g.players.get(idx[0]).progress = 5; g.useCard(me.id, 'h1'); await shot('カード-相手'); g.toSpin(me); g.emit(); await wait(250);
    // 対戦
    land(g, me, 5); await wait(200); await shot('対戦-相手を選ぶ'); await A.p.click(`#sheet .pick[data-key="${you.id}"]`); await A.p.click('#confirmBtn'); await wait(300); await shot('対戦-返事待ち');
    await B.p.waitForSelector('#sheet.in'); await wait(300); await B.shot('スマホ-対戦-申し込み-' + w); { const b = await audit(B.p); ok(!b.length, T + '申し込みの画面 ' + b); }
    await B.p.click('#sheet .main'); await wait(300); if (V2) { await shot('対戦-説明'); await go(H); } if (V2) { // サイコロ
      await shot('対戦-サイコロ'); const back = rig(g, [5, 4, 2, 2]); await A.p.click('#rollBtn'); await wait(700); await shot('対戦-振った'); ok(await $(() => /合計 9/.test(document.querySelector('#sheet').innerText) && document.querySelectorAll('#sheet .pu-dice svg').length === 2), T + '自分の目がスマホに出る');
      ok(await B.p.evaluate(() => !JSON.stringify([window.__jg.state.mini, window.__jg.me.mini]).includes('[5,4]')), T + '相手の端末には、先に振った目が届かない'); await B.p.click('#rollBtn'); await wait(400); back(); await shot('対戦-結果'); ok(g.mini.result && g.mini.result.win[0] === me.id && me.money === 22500, T + '勝って$2,500 ' + me.money);
      land(g, me, 14); await wait(200); await A.p.click(`#sheet .pick[data-key="${you.id}"]`); await A.p.click('#confirmBtn'); await wait(250); await B.p.click('#sheet .main'); await wait(300); await shot('連打-説明'); await go(H); await shot('連打-始める前');
      await A.p.click('#tapStart'); await wait(300); for (let i = 0; i < 12; i++) await A.p.tap('#tapBtn'); await shot('連打-途中'); ok(await $(() => document.querySelector('#tapBtn').textContent === '12'), T + '押した数だけ増える ' + await $(() => document.querySelector('#tapBtn').textContent)); ok(await $(() => visualViewport.scale === 1), T + '連打しても画面が拡大しない'); ok(await $(() => { const e = document.querySelector('#tapBtn'), r = document.createRange(); r.selectNodeContents(e); const x = r.getBoundingClientRect(), y = e.getBoundingClientRect(); return Math.abs(x.left + x.width / 2 - y.left - y.width / 2) < 2; }), T + '数字が丸の真ん中にある');
      for (let i = 0; i < 100 && g.mini.inputs[me.id] === undefined; i++) await wait(80); await wait(200); ok(g.mini.inputs[me.id] === 12, T + '5秒で自動で終わり、回数が届く ' + g.mini.inputs[me.id]); await shot('連打-終わった'); await B.p.click('#tapStart'); await wait(200); for (let i = 0; i < 3; i++) await B.p.tap('#tapBtn'); for (let i = 0; i < 100 && !g.mini.result; i++) await wait(80); await shot('連打-結果'); ok(g.mini.result && g.mini.result.win[0] === me.id && me.money === 25000, T + '多く押した人の勝ち ' + me.money); me.money = 22500;
    } else { await shot('対戦-じゃんけん'); await A.p.click('.mn-h[data-key=g]'); await wait(300); await shot('対戦-出した'); ok(await $(() => !/グー|チョキ|パー/.test(document.querySelector('#sheet').innerText)), T + '出したあとの画面に手が残らない');
    ok(await B.p.evaluate(() => !JSON.stringify(window.__jg.state.mini).includes('"g"') && !JSON.stringify(window.__jg.me).includes('"g"')), T + '相手の端末には、先に出した手が届かない');
    await B.p.click('.mn-h[data-key=c]'); await wait(350); await shot('対戦-途中の公開'); if (V2) await go(H); else { g.mini.nextAt = Date.now(); g.miniTick(); await wait(300); } await A.p.click('.mn-h[data-key=p]'); await B.p.click('.mn-h[data-key=g]'); await wait(400); await shot('対戦-結果'); ok(g.mini.result && g.mini.result.win[0] === me.id && me.money === 22500, T + '2回勝って$2,500 ' + me.money); }
    // 競技ごとの入力
    const all = async (no, n, more) => { land(g, me, no); await wait(260); if (V2 && g.mini && g.mini.phase === 'intro') { await shot(n + '-説明'); await go(H); } await shot(n); if (more) await more(); };
    await all(7, '全員-文字', async () => { await A.p.fill('#miniText', 'アイス'); C[0].emit('player:mini', { id: g.mini.id, round: 1, k: 'v', v: 'パン' }); await wait(250); ok(await $(() => document.querySelector('#miniText').value === 'アイス' && document.activeElement.id === 'miniText'), T + 'ほかの人が出しても、書きかけの文字と入力位置が残る'); await A.p.click('#confirmBtn'); await wait(250); ok(g.mini.inputs[me.id] === 'アイス', T + '答えが届く'); });
    await all(16, '全員-数字', async () => { await A.p.click('.mn-num [data-key="30"]'); await wait(80); await shot('全員-数字を選ぶ'); await A.p.click('#confirmBtn'); await wait(200); ok(g.mini.inputs[me.id] === 30, T + '数字が届く'); });
    await all(26, '全員-二択'); await all(33, '全員-10秒', async () => { await A.p.click('#swStart'); await wait(500); await shot('全員-10秒-計測中'); ok(await $(() => !/\d\.\d|\d秒(?!だ)/.test(document.querySelector('#sheet .sh-scroll').innerText.replace(/10秒\S*/g, ''))), T + '計測中の時間を見せない'); await A.p.click('#swStop'); await wait(250); const v = g.mini.inputs[me.id]; ok(v > 400 && v < 2500, T + '止めた時間が届く ' + v); });
    if (!V2) await all(44, '全員-後出し', async () => { for (let i = 0; i < 5; i++) { await A.p.click('.mn-h[data-key=g]'); await wait(170); } ok(typeof g.mini.inputs[me.id] === 'number', T + '5問で終わる'); });
    await all(56, '全員-ポーカー', async () => { ok(await $(() => document.querySelectorAll('#sheet .pu-card').length === 5 && !JSON.stringify(window.__jg.me.mini.cards).includes(window.__jg.myId)), T + '自分のカードだけ見えない'); });
    await all(67, '全員-上か下か'); await all(30, '全員-投票', async () => { ok(await A.p.locator('#sheet .pick').count() === 5, T + '自分には投票できない'); }); if (!V2) await all(19, '全員-連想', async () => { await A.p.click('.mn-step button >> nth=1'); await A.p.click('.mn-step button >> nth=1'); await A.p.click('#confirmBtn'); await wait(200); ok(g.mini.inputs[me.id] === 2, T + '数が届く'); });
    await all(12, '全員-山手線'); await all(10, '全員-お絵描き（描く人）', async () => { ok(await B.p.evaluate((x) => !JSON.stringify([window.__jg.state, window.__jg.me]).includes(x), g.mini.secretTopic), T + 'お題はほかの端末に届かない'); await B.p.fill('#miniText', 'ちがう答え'); await B.p.click('#confirmBtn'); await wait(300); await B.shot('スマホ-全員-お絵描き（当てる人）-' + w); ok(await B.p.evaluate(() => /ちがいます/.test(document.querySelector('#sheet').innerText) && document.querySelector('#miniText').value === ''), T + 'はずれたら、もう一度答えられる'); });
    await all(77, '全員-トーク', async () => { await A.p.click('#sheet .main'); await wait(300); await B.shot('スマホ-全員-評価-' + w); ok(await B.p.locator('#sheet .pick').count() === 4, T + '4段階で評価'); await B.p.click('#sheet .pick >> nth=1'); for (const s of C) s.emit('player:mini', { id: g.mini.id, round: g.mini.round, k: 'v', v: '2' }); await wait(500); await shot('全員-トークの結果'); ok(g.mini.result.grade === '2', T + '中央値で決まる'); });
    await all(82, '対戦-めくる前の相手選び'); g.miniInput(me.id, { id: g.mini.id, k: 'pick', v: [you.id] }); g.miniInput(you.id, { id: g.mini.id, k: 'join' }); await wait(250); await go(H); await shot('対戦-めくる'); await A.p.click('#sheet .main'); await wait(300); await shot('対戦-めくった');
    await all(53, '対戦-にらめっこの相手選び'); g.miniInput(me.id, { id: g.mini.id, k: 'pick', v: [you.id] }); g.miniInput(you.id, { id: g.mini.id, k: 'join' }); await wait(250); await go(H); await shot('対戦-申告');
    await all(36, '乾杯'); await all(48, '乾杯-お題'); await all(38, '全員で乾杯');
    // 出費・決算・お小遣い・給料・仕事・買い物
    me.hand = [{ type: 'C02', iid: 'x1' }, { type: 'C13', iid: 'x2' }]; me.usedCardTurn = null; await all(68, '出費-カード'); await A.p.click('#sheet .sh-btns .alt'); await wait(300); await shot('出費-結果');
    me.hand = []; you.hand = [{ type: 'C09', iid: 'z' }]; g.clearTimer(); g.toSpin(me); me.hand = [{ type: 'C07', iid: 'x3' }]; me.usedCardTurn = null; you.money = 90000; g.useCard(me.id, 'x3'); g.emit(); await wait(450); await B.shot('スマホ-カウンター-' + w); ok(await B.p.locator('#sheet .paper').count() === 1, T + 'カウンターを選べる'); await B.p.click('#sheet .paper .main'); await wait(300); ok(you.money === 90000 && !you.hand.length && !me.hand.length, T + 'カウンターで両方のカードが減り、お金は動かない');
    me.job = null; const run = (no) => { g.clearTimer(); g.mini = null; g.currentId = me.id; g.event = g.prompt = g.flow = g.after = null; g.mods = { raw: 5 }; const from = tileOf(g, no - 1), to = tileOf(g, no); me.tileId = from.id; me.progress = no - 2; g.stage = 'moving'; g.motion = { id: g.nid(), playerId: me.id, requestedSteps: 1, plannedPath: [to.id], from: from.id, cursor: 0, remaining: 1, passed: [] }; g.step(); };
    run(8); await wait(500); await shot('お小遣い'); run(20); await wait(500); await shot('決算'); run(51); await wait(500); await shot('決算-就職'); await A.p.click('#sheet .pick >> nth=1'); await A.p.click('#confirmBtn'); await wait(300); ok(!!me.job, T + '就職できる');
    me.money = 80000; run(59); await wait(500); await shot('保険'); run(63); await wait(500); await shot('自宅'); run(74); await wait(500); await shot('株'); ok(await $(() => /現金だけで決まります/.test(document.querySelector('#sheet').innerText)), T + '株の画面に、順位に入る条件がある'); run(80); await wait(500); await shot('結婚'); run(88); await wait(500); await shot('別荘');
    // 閲覧
    g.clearTimer(); g.event = g.prompt = g.flow = null; g.toSpin(me); me.reserve = { double: true, settle: true }; g.held[tileOf(g, 7).id] = 'RESOLVED'; g.emit(); await wait(300); await A.p.click('#nav [data-view=status]'); await shot('ステータス'); ok(await $(() => /次の収入マスが2倍/.test(document.querySelector('#vwBody').innerText) && /ゲームの残り時間/.test(document.querySelector('#vwBody').innerText)), T + '予約中の効果と残り時間');
    await A.p.click('.vw-tabs [data-view=map]'); await wait(700); await shot('地図'); await A.p.click('.mp-list-btn'); await wait(200); await shot('地図の一覧'); ok(await $(() => document.querySelectorAll('.mp-age').length === 5 && document.querySelectorAll('.mp-row').length === 110 && /開催済み/.test(document.querySelector('.mp-list').innerText)), T + '一覧に110マス・5つの年代・開催済み'); await A.p.click(`.mp-row[data-tile="${tileOf(g, 7).id}"]`); await wait(300); await shot('地図の詳細'); await A.p.click('#vwClose');
    ok(!A.errs.length && !B.errs.length, T + 'エラーなし ' + A.errs.concat(B.errs).slice(0, 2)); await A.cx.close(); await B.cx.close(); await H.cx.close();
  }
}

async function hostScreens() {
  for (const [w, h, N] of pickN([[1920, 1080, 6], [1366, 768, 20], [1024, 768, 20], [3840, 2160, 12]])) {
    const H = await host(w, h, w === 1920 ? '' : '?mode=2d'), g = H.g, T = `大画面 ${w}×${h} ${N}人 `; for (let i = 0; i < N; i++) await bot(H.code, i); await wait(300); await H.shot(`大画面-ロビー-${w}`);
    ok(await H.p.evaluate((n) => document.querySelector('#limit [aria-pressed=true]').textContent === 'なし' && document.querySelector('#btnStart').getBoundingClientRect().bottom <= innerHeight, N), T + '時間制限は「なし」が選ばれ、開始ボタンが見える');
    await H.p.click('#limit button >> nth=2'); await H.p.click('#btnStart'); await wait(500); ok(g.limitMin === 90, T + '選んだ90分で始まる ' + g.limitMin); g.clearTimer(); const P = g.order.map((id) => g.players.get(id)), me = P[0]; P.forEach((p, i) => { p.money = 10000 + i * 900; }); await wait(w === 1920 ? 2500 : 300);
    ok(await H.p.evaluate(() => /残り(90|89)分/.test(document.querySelector('#remain').textContent)), T + '残り時間');
    let back = null; const shot = async (n) => { await wait(350); await H.shot(`大画面-${n}-${w}`); const b = await fitHost(H.p); ok(!b.length, T + n + '：' + b); }, put = (p, k, v, q) => g.miniInput(p.id, { id: g.mini.id, round: g.mini.round, k, v, q }), end = async () => { if (V2) return go(H); g.mini.nextAt = Date.now(); g.miniTick(); };
    land(g, me, 5); await go(H); await shot('対戦-相手選び'); put(me, 'pick', [P[1].id]); await shot('対戦-返事待ち'); put(P[1], 'join'); await go(H); await shot('対戦-受付中'); if (V2) { back = rig(g, [3, 4, 6, 1, 6, 5, 1, 2]); put(me, 'roll'); } else put(me, 'v', 'g'); await shot('対戦-1人が出した'); ok(await H.p.evaluate(() => /1／2人が(回答ずみ|振りました)/.test(document.querySelector('#miniBox').innerText)), T + '人数だけを出す'); if (V2) put(P[1], 'roll'); else put(P[1], 'v', 'c'); await shot('対戦-途中'); await end(); if (V2) { put(me, 'roll'); put(P[1], 'roll'); back(); } else { put(me, 'v', 'g'); put(P[1], 'v', 'c'); } await shot('対戦-結果');
    land(g, me, 97); await go(H); put(me, 'pick', [P[1].id, P[2].id]); await shot('3人対戦-返事待ち'); put(P[1], 'join'); put(P[2], 'join'); await go(H); await shot('3人対戦-受付');
    land(g, me, 3); await go(H); if (V2) { await shot('全員連打'); P.forEach((p, i) => { put(p, 'start'); g.mini.data.at[p.id] -= 5000; put(p, 'stop', 20 + (i * 7) % 23); }); await shot('全員連打-結果'); land(g, me, 70); await go(H); await shot('全員サイコロ'); const undo = rig(g, P.flatMap((_, i) => [1 + (i * 10) % 6, 1 + (i * 10 + 5) % 6])); for (const p of P) put(p, 'roll'); undo(); await shot('全員サイコロ-公開'); } else { await shot('全員じゃんけん'); for (const p of P) if (g.mini.alive.includes(p.id)) put(p, 'v', 'gcp'[P.indexOf(p) % 2]); await shot('全員じゃんけん-途中'); }
    land(g, me, 7); await go(H); P.forEach((p, i) => put(p, 'v', i < 2 ? 'おなじ' : 'いろいろな答え' + i)); await shot('被っちゃダメ-結果'); land(g, me, 26); await go(H); await shot('少数派'); P.forEach((p, i) => put(p, 'v', i % 3 ? 1 : 0)); await shot('少数派-結果'); land(g, me, 56); await go(H); await shot('ポーカー'); P.forEach((p, i) => put(p, 'v', i % 4 ? 'fight' : 'fold')); await shot('ポーカー-結果');
    land(g, me, 67); await go(H); await shot('ハイロー'); P.forEach((p, i) => put(p, 'v', i % 2 ? 'up' : 'down')); await shot('ハイロー-途中'); land(g, me, 33); await go(H); P.forEach((p) => put(p, 'start')); P.forEach((p, i) => { g.mini.data.at[p.id] = Date.now() - 9000 - i * 97; put(p, 'stop', 9000 + i * 97); }); await shot('10秒-結果'); land(g, me, 12); await go(H); await shot('山手線'); await H.p.click('.mn-judge button >> nth=1'); await wait(200); ok(g.mini.alive.length === N - 1, T + '大画面で、抜けた人を裁定できる'); await shot('山手線-1人抜けた'); if (!V2) { land(g, me, 19); await go(H); await shot('連想'); } land(g, me, 10); await go(H); await shot('お絵描き'); ok(await H.p.evaluate((x) => !document.body.innerText.includes(x) && !JSON.stringify(window.__jg.state).includes(x), g.mini.secretTopic), T + '大画面にお題が出ない');
    land(g, me, 77); await go(H); await shot('トーク'); put(me, 'done'); await shot('評価'); P.slice(1).forEach((p) => put(p, 'v', '3')); await shot('評価-結果'); land(g, me, 36); await go(H); await shot('乾杯'); land(g, me, 38); await go(H); await shot('全員で乾杯'); land(g, me, 30); await go(H); P.forEach((p, i) => put(p, 'v', P[i ? 0 : 1].id)); await shot('投票-結果'); land(g, me, 109); await go(H); await shot('人生逆転');
    H.p.once('dialog', (d) => d.accept()); await H.p.click('.mn-foot button:last-child'); await wait(250); ok(g.mini.result && g.mini.result.skip && g.held[tileOf(g, 109).id] === 'SKIPPED', T + '中止すると開催済みになる');
    P.forEach((p, i) => { if (i % 5 === 0) { p.goaled = true; p.finishOrder = 1 + i / 5; } }); P[1].notes = P[1].notes || []; g.clearTimer(); g.mini = null; g.stage = 'await_spin'; g.endsAt = Date.now() - 1; g.expired(); if (g.phase !== 'over') g.finish('time'); await wait(500); await H.shot(`大画面-結果直後-${w}`); await wait(Math.min(12000, N * 900) + 2500); await H.shot(`大画面-結果-${w}`);
    ok(await H.p.evaluate(() => /時間終了/.test(document.querySelector('#result').innerText) && [...document.querySelectorAll('#result .rank-row, #result button')].every((e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1; })), T + '結果が1画面に収まる'); const old = H.code; await H.p.click('#btnNew'); await H.p.waitForFunction((c) => window.__jg.state && window.__jg.state.code !== c, old, { timeout: 10000 }); ok(!rooms.has(old) && rooms.size >= 1, T + '新しい部屋で始めると、番号が変わり古い部屋は終わる');
    ok(!H.errs.length, T + 'エラーなし ' + H.errs.slice(0, 2)); await H.cx.close(); while (socks.length) socks.pop().close();
  }
}

async function leave() {
  const H = await host(1280, 720, '?mode=2d'), g = H.g, A = await phone(H.code, 0, 320, 568), B = await phone(H.code, 1); await bot(H.code, 2); g.start(); await wait(300);
  ok(g.endsAt === null && await A.p.evaluate(() => !document.querySelector('#remain').textContent) && await H.p.evaluate(() => document.querySelector('#remain').hidden), '時間制限なしでは、残り時間を出さない');
  await A.p.click('#btnLeave'); await wait(150); await A.shot('退出-確認-320'); ok(!(await audit(A.p)).length, '退出の確認画面'); ok(await A.p.evaluate(() => /退出すると現在のゲームに復帰できません/.test(document.querySelector('#leaveBox').innerText)), '戻れないことを伝える'); await A.p.click('#lvNo'); ok(g.order.length === 3 && await A.p.evaluate(() => document.querySelector('#leaveBox').hidden), 'キャンセルでは何も変わらない');
  land(g, g.players.get(B.id), 5); await wait(300); await B.p.click('.mn-top >> nth=0'); ok(await B.p.evaluate(() => { const r = document.querySelector('#btnLeave').getBoundingClientRect(); return r.top >= 0 && r.height >= 43.5; }), '競技中も退出ボタンが見える');
  await A.cx.setOffline(true); await A.p.click('#btnLeave'); await A.p.click('#lvYes'); await wait(600); ok(await A.p.evaluate(() => /まだ退出していません/.test(document.querySelector('#lvMsg').innerText) && !document.querySelector('#game').hidden) && g.order.length === 3, '通信が切れていたら、退出したことにしない'); await A.shot('退出-通信エラー-320'); await A.cx.setOffline(false); await A.p.waitForFunction(() => window.__jg.linked, null, { timeout: 20000 });
  await A.p.evaluate(() => { const b = document.querySelector('#lvYes'); b.click(); b.click(); b.click(); }); await A.p.waitForFunction(() => !document.querySelector('#join').hidden, null, { timeout: 9000 }); await wait(200); await A.shot('退出-あと-320'); ok(g.order.length === 2 && g.players.get(A.id).left, '退出できる'); ok(await A.p.evaluate(() => !localStorage.getItem('jg_joined') && !location.hash && !location.search), '席の記録が消える');
  await A.p.fill('#roomInput', H.code); await A.p.fill('#nameInput', 'もどる'); await A.p.click('#joinBtn'); await wait(500); ok(await A.p.evaluate(() => !document.querySelector('#join').hidden && !document.querySelector('#joinError').hidden) && g.order.length === 2, '同じゲームには戻れない'); await A.shot('退出-再参加はできない-320');
  await H.shot('大画面-退出のお知らせ'); ok(!A.errs.length && !B.errs.length && !H.errs.length, 'エラーなし ' + A.errs.concat(B.errs, H.errs)); await A.cx.close(); await B.cx.close(); await H.cx.close();
}

async function free() {
  for (const mode of ['', '?mode=2d']) {
    const H = await host(1600, 900, mode), g = H.g, p = H.p, T = mode ? '2D地図 ' : '3D '; for (let i = 0; i < 4; i++) await bot(H.code, i); g.start(); g.clearTimer(); g.emit(); await wait(3000);
    const cam = () => p.evaluate(() => { const v = window.__jg.view; return v ? [v.cam.smoothAim.x, v.cam.smoothAim.z, v.cam.distNow, v.cam.yaw] : null; }), far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), px = async () => require('crypto').createHash('md5').update(await p.screenshot({ clip: { x: 500, y: 200, width: 500, height: 400 } })).digest('hex');
    const c0 = await cam(), s0 = await px(); await p.click('#btnFree'); await wait(700); const c1 = await cam(); if (c0) ok(far(c0, c1) < 0.4 && Math.abs(c0[2] - c1[2]) < 0.3, T + '自由閲覧に入っても、向きと距離はそのまま'); ok(await p.evaluate(() => document.querySelector('#btnFree').getAttribute('aria-pressed') === 'true' && !document.querySelector('#btnFollow').hidden && !document.querySelector('#freeHelp').hidden), T + 'ボタンと操作の案内'); await H.shot('自由閲覧' + (mode ? '-2D' : ''));
    const drag = async (x, y, b = 'left') => { await p.mouse.move(800, 450); await p.mouse.down({ button: b }); await p.mouse.move(800 + x, 450 + y, { steps: 8 }); await p.mouse.up({ button: b }); await wait(700); };
    await drag(300, 120); const s1 = await px(); ok(s1 !== s0, T + 'ドラッグで動く'); if (c0) { const c2 = await cam(); ok(far(c1, c2) > 1.5, T + '平行移動 ' + far(c1, c2).toFixed(1)); await drag(150, 0, 'right'); const c3 = await cam(); ok(Math.abs(c3[3] - c2[3]) > 0.3 && far(c2, c3) < 0.3, T + '右ドラッグは回転だけ'); }
    await p.mouse.wheel(0, 1500); await wait(500); await p.mouse.wheel(0, 3000); await wait(1200); await H.shot('自由閲覧-全体' + (mode ? '-2D' : '')); const held = await cam();
    g.beginTurn(g.order[2]); g.clearTimer(); g.emit(); await wait(1500); if (held) ok(far(held, await cam()) < 0.05, T + '手番が変わっても動かない'); ok(await p.evaluate(() => /さんの番へ戻る/.test(document.querySelector('#btnFollow').textContent)), T + '戻る提案が出る');
    await p.keyboard.press('Escape'); await wait(1800); ok(await p.evaluate(() => document.querySelector('#btnFollow').hidden && document.querySelector('#freeHelp').hidden), T + 'Escで手番へ戻る'); if (c0) { const c = await cam(); ok(c[2] <= 18.5 && far(c, c0) < 3, T + '車の近くへ戻る ' + c.map((x) => x.toFixed(1))); await p.keyboard.down('Space'); await drag(200, 0); await p.keyboard.up('Space'); ok(await p.evaluate(() => !!window.__jg.view.free), T + 'Space＋ドラッグでも自由閲覧に入る'); await p.keyboard.down('ArrowRight'); await wait(600); await p.keyboard.up('ArrowRight'); ok(far(c, await cam()) > 1, T + '矢印キーで動く'); }
    await H.shot('自由閲覧-復帰後' + (mode ? '-2D' : '')); ok(!H.errs.length, T + 'エラーなし ' + H.errs.slice(0, 2)); await H.cx.close(); while (socks.length) socks.pop().close();
  }
}
// 20人のときの、スマホの相手選び・投票・ほかの人のカード
async function crowd() {
  const H = await host(1280, 720, '?mode=2d'), g = H.g, A = await phone(H.code, 0, 320, 568); for (let i = 1; i < 20; i++) await bot(H.code, i); g.start(); const me = g.players.get(A.id);
  const all = async (n, sel, want) => { await wait(350); const r = await A.p.evaluate(async (q) => { const l = [...document.querySelectorAll(q)], e = l[l.length - 1]; if (!e) return [0]; e.scrollIntoView({ block: 'center' }); await new Promise((x) => setTimeout(x, 100)); const b = e.getBoundingClientRect(); return [l.length, e.contains(document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2)), l.filter((x) => x.scrollWidth > x.clientWidth + 1).length]; }, sel); ok(r[0] === want && r[1] && !r[2], `20人 ${n} ` + r); const b = await audit(A.p); ok(!b.length, `20人 ${n}：` + b); await A.shot(`20人-${n}-320`); };
  land(g, me, 5); await go(H); await all('対戦の相手', '#sheet .pick', 19); land(g, me, g.board.def.tiles.find((t) => t.event.three).sequenceNo); await go(H); await all('3人対戦の相手', '#sheet .pick', 19); await A.p.click('#sheet .pick >> nth=0'); await A.p.click('#sheet .pick >> nth=18'); await A.p.click('#confirmBtn'); await wait(250); ok(g.mini.phase === 'invite' && Object.keys(g.mini.invited).length === 2, '20人 2人を指名できる');
  land(g, me, 30); await go(H); await all('投票', '#sheet .pick', 19); land(g, me, 56); await go(H); await all('ほかの人のカード', '#sheet .pu-card', 19); land(g, me, 10); await go(H); await all('お絵描きの正解者', '#sheet .sh-scroll button', 19);
  g.clearTimer(); g.mini = null; g.toSpin(me); for (const id of g.order) g.players.get(id).hand = [{ type: 'C10', iid: 'k' + id }]; me.hand = [{ type: 'C08', iid: 'kk' }]; me.usedCardTurn = null; g.useCard(me.id, 'kk'); g.emit(); await all('カード泥棒の相手', '#sheet .pick', 19); ok(!A.errs.length, '20人 エラーなし ' + A.errs); await A.cx.close(); await H.cx.close();
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); process.env.PORT = String(await freePort()); process.env.JG_TEST = '1';
  const log = console.log; console.log = () => {}; ({ rooms } = require('../server.js')); await wait(300); console.log = log; BASE = 'http://localhost:' + process.env.PORT;
  chrome = await pw.chromium.launch({ channel: 'chrome' }); webkit = process.env.ENGINE === 'chrome' ? chrome : await pw.webkit.launch(); // スマホ側。ENGINE=chrome で Android と同じ系統
  for (const [n, f] of [['phone', phones], ['host', hostScreens], ['leave', leave], ['free', free], ['crowd', crowd]]) if (!only || only === n) { try { await f(); } catch (e) { fails.push(n + ' が途中で止まった'); console.log(e); } }
  await chrome.close(); await webkit.close(); console.log(`\n画面（110マス版${only ? '・' + only : ''}） ${pass}件成功 ${fails.length}件失敗`); process.exit(fails.length ? 1 : 0);
})();
