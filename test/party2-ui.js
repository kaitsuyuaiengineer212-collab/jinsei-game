'use strict';
/*
 * 110マス版の第2版（追加改修 要件定義・設計書）の画面：本物の大画面とスマホで操作して確かめる
 *   node test/party2-ui.js [pop|allow|asset|mini|look]   画像: screenshots/party2/受入-*.png
 *   スマホは iPhone と同じ WebKit（実機ではない）。待ち時間は縮めていない
 */
const path = require('path'), fs = require('fs'), net = require('net'), pw = require('playwright'), { io } = require('socket.io-client');
const only = process.argv[2], OUT = path.join(__dirname, '..', 'screenshots', 'party2'), wait = (ms) => new Promise((r) => setTimeout(r, ms)), socks = [];
let pass = 0, BASE, rooms, chrome, webkit; const fails = []; const ok = (c, m) => { if (c) pass++; else { fails.push(m); console.log('  ✘ ' + m); } };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const until = async (f, m, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await wait(30); } ok(false, '待っても来ない：' + m); return false; };
const bot = async (code, i) => { const s = io(BASE, { transports: ['websocket'], forceNew: true }); socks.push(s); s.on('beat', (f) => typeof f === 'function' && f()); s.on('state', (x) => { s.st = x; }); await new Promise((r) => s.on('connect', r)); await new Promise((r) => s.emit('player:join', { code, pid: 'bot' + i + 'ab'.repeat(10), name: 'ボット' + i }, r)); return s; };
async function host(w, h, q = '?mode=2d') {
  const cx = await chrome.newContext({ viewport: { width: w, height: h } }), p = await cx.newPage(), errs = [], asks = []; p.on('pageerror', (e) => errs.push(String(e))); const H = { p, cx, errs, asks, say: true, shot: (n) => p.screenshot({ path: path.join(OUT, '受入-' + n + '.png') }) };
  p.on('dialog', (d) => { asks.push(d.message()); return H.say ? d.accept() : d.dismiss(); });
  await p.goto(BASE + '/host3d' + q); await p.waitForFunction(() => window.__jg && window.__jg.state && (window.__jg.view || !document.querySelector('#fallback').hidden), null, { timeout: 30000 });
  H.code = await p.evaluate(() => window.__jg.state.code); H.g = rooms.get(H.code).game; return H;
}
async function phone(H, name, w = 390, h = 844) {
  const cx = await webkit.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }), p = await cx.newPage(), errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(BASE + '/play?room=' + H.code); await p.fill('#nameInput', name); await p.click('#joinBtn'); await p.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.me, null, { timeout: 15000 });
  const A = { p, cx, errs, id: await p.evaluate(() => window.__jg.myId), shot: (n) => p.screenshot({ path: path.join(OUT, '受入-スマホ-' + n + '.png') }) }; A.re = async () => { await p.reload(); await p.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.me, null, { timeout: 15000 }); }; return A;
}
const rig = (g, l) => { const f = g.rng; g.rng = (n) => (l.length ? l.shift() : f.call(g, n)); return () => { g.rng = f; }; }; // 次に出る目を決めておく。返り値で元に戻す
const tileOf = (g, no) => g.board.def.tiles.find((t) => t.sequenceNo === no);
const reset = (g, me) => { g.clearTimer(); g.mini = null; g.held = {}; g.currentId = me.id; g.event = g.prompt = g.flow = g.after = null; g.mods = { moved: true, raw: 3 }; g.turnId++; };
// 1つ手前から1マス進んで no に着く（お小遣い・決算など、着いたあとの順番も本物のまま）
function step(g, me, no) { reset(g, me); const a = tileOf(g, no - 1), b = tileOf(g, no); me.tileId = a.id; me.progress = no - 2; for (const id of g.board.def.party.rules.allowance) if (g.no(id) < no) { me.wheel[id] = { s: 'paid', roll: 1 }; me.done['allow:' + id] = true; } if (no > 51 && !me.job) g.setJob(me, 'J01'); if (no > 81) me.review = 'done'; g.stage = 'moving'; g.motion = { id: g.nid(), playerId: me.id, requestedSteps: 1, plannedPath: [b.id], from: a.id, cursor: 0, remaining: 1, passed: [] }; g.step(); g.emit(); }
const text = (p, q) => p.evaluate((x) => { const e = document.querySelector(x); return e ? e.innerText : ''; }, q);

// 結果のポップアップ：中央・大きさ・順番・後ろを押せない・閉じたら元どおり・早すぎる「次へ」は無効
async function pop() {
  await Promise.all([[1280, 720], [1920, 1080], [3840, 2160], [1024, 768]].map(async ([w, h]) => {
    const H = await host(w, h, w === 1920 ? '' : '?mode=2d'), g = H.g, T = `${w}×${h} `; for (let i = 0; i < 4; i++) await bot(H.code, i); g.start(); const me = g.players.get(g.order[0]); me.hand = [];
    const longest = g.board.def.tiles.filter((t) => t.event.type === 'money').sort((a, b) => (b.event.title + (b.event.text || '')).length - (a.event.title + (a.event.text || '')).length)[0].sequenceNo;
    for (const no of [19, 20, 22, 40, 44, longest]) {
      const e0 = tileOf(g, no).event; step(g, me, no); if (!await until(() => g.stage === 'event', T + no)) return; const t0 = Date.now(); await H.p.waitForSelector('#eventLayer.pop .ev-title'); const early = await H.p.evaluate(() => document.querySelector('.ev-next').disabled); await wait(650);
      const r = await H.p.evaluate(() => {
        const c = document.querySelector('#eventCard'), b = c.getBoundingClientRect(), f = (q) => { const e = c.querySelector(q); return e && { px: parseFloat(getComputedStyle(e).fontSize), w: getComputedStyle(e).fontWeight, top: e.getBoundingClientRect().top, t: e.innerText }; }, cut = [...c.querySelectorAll('*')].filter((e) => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display === 'block').length, layer = document.querySelector('#eventLayer'), s = getComputedStyle(c);
        const behind = [[0.05, 0.95], [0.95, 0.9], [0.08, 0.5], [0.92, 0.5], [0.5, 0.97]].every(([x, y]) => layer.contains(document.elementFromPoint(innerWidth * x, innerHeight * y)));
        return { cx: (b.left + b.right) / 2 / innerWidth, w: b.width, h: b.height, top: b.top, bottom: b.bottom, title: f('.ev-title'), text: f('.ev-text'), delta: f('.ev-delta'), next: f('.ev-next'), cut, scroll: c.scrollHeight > c.clientHeight + 2, behind, border: s.borderTopWidth + ' ' + s.borderTopColor, all: c.innerText };
      });
      ok(Math.abs(r.cx - 0.5) < 0.005 && r.top >= 0 && r.bottom <= h, `${T}#${no} 画面の中央 ${JSON.stringify([r.cx, r.top, r.bottom])}`); ok(!r.cut && !r.scroll, `${T}#${no} 文が切れない・スクロールしない`); ok(r.behind, `${T}#${no} 出ている間は、後ろの地図やボタンを押せない`); ok(await H.p.evaluate(() => ['#btnQuality', '#btnFree'].map((q) => { const e = document.querySelector(q), b = e.getBoundingClientRect(); return e.contains(document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2)); }).join()) === 'true,false', `${T}#${no} 右上の設定だけは押せて、自由閲覧は押せない`);
      ok(r.title && r.title.t.replace(/\s/g, '') === e0.title.replace(/\s/g, '') && r.delta && r.title.top < r.delta.top && r.delta.top < r.next.top && (!r.text || r.title.top < r.text.top && r.text.top < r.delta.top), `${T}#${no} 題→本文→金額→次へ の順 ` + JSON.stringify(r)); ok(/^0px/.test(r.border) || !/rgb\((1[0-9]{2}|[5-9]\d), \d{1,2}, (1\d\d|2\d\d)\)/.test(r.border), `${T}#${no} 紫の枠がない ${r.border}`);
      if (no === 20) { console.log(`  ${T}幅${Math.round(r.w)}px 題${r.title.px.toFixed(1)} 本文${r.text ? r.text.px.toFixed(1) : '—'} 金額${r.delta.px.toFixed(1)} 次へ${r.next.px.toFixed(1)}`); const k = h / 1080; ok(r.title.px >= 42 * k && r.title.px <= 56 * k && r.delta.px >= 54 * k && r.delta.px <= 68 * k && +r.title.w >= 700 && +r.delta.w >= 700, T + '文字の大きさ（1080の基準を高さに合わせた範囲）'); if (w === 1920) ok(r.w >= 900 && r.w <= 1000 + 40, T + '幅 ' + r.w); }
      if (no === 19 || no === longest) await H.shot(`結果-${no}マス目-${w}`);
      ok(early, `${T}#${no} 出た直後は「次へ」を押せない`); if (no === 20) { ok(await until(() => g.stage !== 'event', T + '自動で進む', 7500), T + '自動で進む'); const s = (Date.now() - t0) / 1000; ok(s > 5 && s < 6.6, `${T}自動で進むまで約5.5秒 ${s}`); }
      else { await until(() => H.p.evaluate(() => { const b = document.querySelector('.ev-next'); return b && !b.disabled; }), T + '次へ', 4000); const s = (Date.now() - t0) / 1000; ok(s > 2.2 && s < 3.6, `${T}#${no} 「次へ」は2.5秒から ${s}`); await H.p.click('.ev-next'); await until(() => g.stage !== 'event', T + '次へで進む', 3000); }
      await wait(350); ok(await H.p.evaluate(() => { const l = document.querySelector('#eventLayer'), b = document.querySelector('#btnFree') || document.querySelector('#btnFull'); const r = b.getBoundingClientRect(); return (l.hidden || !l.classList.contains('pop') || getComputedStyle(l).pointerEvents === 'none' || !l.offsetHeight) && b.contains(document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2)); }), `${T}#${no} 閉じると、後ろのボタンを押せる`);
    }
    ok(!H.errs.length, T + 'エラーなし ' + H.errs.slice(0, 2)); await H.cx.close();
  }));
}

// お小遣いの専用ルーレット・年次面談・予想の廃止
async function allow() {
  const H = await host(1920, 1080, ''), g = H.g, A = await phone(H, 'あおい'), B = await phone(H, 'けんた', 320, 568); await bot(H.code, 1); g.start(); const me = g.players.get(A.id); await wait(2500);
  for (const [no, by] of [[8, 'phone'], [25, 'host'], [42, 'reload']]) {
    me.money = 5000; me.wheel = {}; me.hand = []; step(g, me, no); await until(() => g.stage === 'await_spin' && g.pending.purpose === 'allowance', '#' + no + ' お小遣い'); await wait(700);
    ok(/お小遣いルーレットを回す/.test(await text(A.p, '#sheet')) && await A.p.locator('#allowBtn').isVisible(), `#${no} スマホに「お小遣いルーレットを回す」`); ok(!await B.p.locator('#allowBtn').count(), `#${no} ほかの人には出ない`); ok(/あおい/.test(await text(H.p, '#eventCard')) && /お小遣い/.test(await text(H.p, '#eventCard')), `#${no} 大画面に名前と「お小遣い」`); ok(me.money === 5000, `#${no} 回すまで入金しない`);
    await A.p.evaluate(() => window.__jg && 0); if (no === 8) { await H.shot('お小遣い-回す前-1920'); await A.shot('お小遣い'); await B.shot('お小遣い-ほかの人'); }
    if (by === 'reload') { await A.re(); await A.p.waitForSelector('#allowBtn'); await H.p.reload(); await H.p.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.state.pending !== undefined || window.__jg && window.__jg.state, null, { timeout: 30000 }); await wait(1500); ok(/お小遣い/.test(await text(H.p, '#eventCard')) && me.money === 5000, '開き直しても、同じ場面・入金なし'); }
    if (by === 'host') { const b = H.p.locator('#eventCard button', { hasText: '代わりに回す' }); await until(async () => await b.isVisible(), '大画面の代理ボタン'); await H.shot('お小遣い-代理-1920'); await b.click(); } else await A.p.evaluate(() => { const b = document.querySelector('#allowBtn'); b.click(); b.click(); b.click(); });
    await until(() => g.stage === 'spinning' || g.stage === 'event', '#' + no + ' 回る'); if (no === 8) { await wait(1200); await H.shot('お小遣い-回転中-1920'); } await until(() => g.stage === 'event' && me.money !== 5000, '#' + no + ' 結果', 15000); await wait(500); const w = me.wheel[tileOf(g, no).id]; ok(w && w.roll >= 1 && w.roll <= 10 && me.money === 5000 + w.roll * 2000, `#${no} 出目×$2,000を1回だけ ${JSON.stringify(w)} ${me.money}`); ok((await text(H.p, '#eventCard')).includes((w.roll * 2000).toLocaleString('en-US')), `#${no} 大画面に金額`); if (no === 8) { await H.shot('お小遣い-結果-1920'); await A.shot('お小遣い-結果'); }
  }
  // 年次面談 #81：4つだけ
  me.job = null; g.setJob(me, 'J01'); me.review = null; me.money = 30000; step(g, me, 81); await until(() => g.stage === 'choice', '面談'); await wait(700); const opts = g.prompt.options ? g.prompt.options.length : g.event.options.length; ok(opts === 4, '年次面談の選択肢は4つ ' + opts); ok(!/転職/.test(await text(A.p, '#sheet') + await text(H.p, '#eventCard')), '転職の選択肢がない'); await A.shot('年次面談'); await H.shot('年次面談-1920');
  // 予想の廃止
  g.clearTimer(); g.event = g.prompt = g.flow = null; g.toSpin(g.players.get(B.id)); g.emit(); await wait(600); ok(await A.p.evaluate(() => { const e = document.querySelector('#guess, .guess'); return (!e || !e.offsetHeight) && !/予想/.test(document.body.innerText); }), '待っている人に、予想の画面も空きもない'); ok(!/予想/.test(await H.p.evaluate(() => document.body.innerText)), '大画面にも予想がない'); await A.shot('ほかの人の番');
  ok(!H.errs.length && !A.errs.length && !B.errs.length, 'エラーなし ' + H.errs.concat(A.errs, B.errs)); await H.cx.close();
}

// 株の数量・別荘8棟
async function asset() {
  const H = await host(1920, 1080, ''), g = H.g, A = await phone(H, 'あおい'), C = await phone(H, 'けんた', 320, 568); await bot(H.code, 1); g.start(); const me = g.players.get(A.id), you = g.players.get(C.id); await wait(2000);
  const shares = (p) => { const s = p.stock; return typeof s === 'number' ? s : s && (s.qty ?? s.shares ?? s.n) || 0; };
  for (const [X, p, n] of [[A, me, 'スマホ390'], [C, you, 'スマホ320']]) {
    p.money = 30000; step(g, p, 74); if (!await until(() => g.stage === 'choice' && g.prompt.actorId === p.id, n + ' 株')) return; await X.p.waitForSelector('#stPlus'); await wait(400); const price = await X.p.evaluate(() => window.__jg.state.event.detail.price), max = Math.floor(p.money / price);
    ok(await X.p.locator('#stMinus').isDisabled(), n + ' 1株より下へは減らせない'); for (let i = 0; i < 2; i++) await X.p.click('#stPlus'); ok((await text(X.p, '#stNum')).includes('3'), n + ' ＋を2回で3株'); const s3 = await text(X.p, '#sheet'); ok(s3.includes((price * 3).toLocaleString('en-US')) && s3.includes((p.money - price * 3).toLocaleString('en-US')), n + ' 合計と、買ったあとの現金が出る'); await X.shot('株-3株-' + n);
    await X.p.click('#stMax'); ok((await text(X.p, '#stNum')).includes(String(max)) && await X.p.locator('#stPlus').isDisabled(), `${n} MAXは現金で買える上限 ${max}`); const bad = await X.p.evaluate(() => { const b = [...document.querySelectorAll('#sheet button')].filter((e) => e.offsetHeight), r = document.querySelector('#confirmBtn').getBoundingClientRect(); return [document.documentElement.scrollWidth > innerWidth + 1, b.filter((e) => e.getBoundingClientRect().height < 43.5).length, r.bottom > innerHeight]; }); ok(!bad[0] && !bad[1] && !bad[2], n + ' はみ出し・小さいボタンなし ' + bad);
    if (X === A) await H.shot('株-1920'); await X.p.click('#stMinus'); await X.p.evaluate(() => { const b = document.querySelector('#confirmBtn'); b.click(); b.click(); }); await until(() => g.stage !== 'choice', n + ' 買う'); ok(p.money === 30000 - price * (max - 1), `${n} ${max - 1}株の代金を1回だけ払う ${p.money}`);
    await wait(500); if (X === A) await H.shot('株-結果-1920');
  }
  // 別荘
  me.money = 60000; me.job = me.job || 'J01'; step(g, me, 88); await until(() => g.stage === 'choice', '別荘'); await wait(700); await A.shot('別荘-はじめ'); await H.shot('別荘-はじめ-1920');
  const click = async (re) => { const b = A.p.locator('#sheet button', { hasText: re }).first(); await b.scrollIntoViewIfNeeded(); await b.click(); await wait(500); };
  if (g.event.detail.step !== 'homes') { await A.p.locator('#sheet button.pick, #sheet .paper button, #sheet .pick').first().click(); await wait(250); if (g.event.detail.step !== 'homes' && await A.p.locator('#confirmBtn').count()) await A.p.click('#confirmBtn'); await until(() => g.event && g.event.detail && g.event.detail.step === 'homes', '別荘の一覧'); await wait(600); }
  const s1 = await text(A.p, '#sheet'); await A.shot('別荘-一覧'); await H.shot('別荘-一覧-1920'); console.log('  一覧：' + s1.replace(/\s+/g, ' ').slice(0, 400)); ok(/オーシャンテラス|展望の別荘/.test(s1) && /上級/.test(s1) && /最上級/.test(s1), '一覧に、上級・最上級がある');
  const name = /シーサイド・ヴィラ/.test(s1) ? /シーサイド・ヴィラ/ : /鎌倉山レジデンス/; await click(name); if (g.event.detail.step === 'homes' && await A.p.locator('#confirmBtn').count()) await A.p.click('#confirmBtn'); await until(() => g.event && g.event.detail && g.event.detail.step === 'home', '別荘の詳細'); await wait(1200); await A.shot('別荘-詳細'); await H.shot('別荘-詳細-1920'); ok(/選び直す/.test(await text(A.p, '#sheet')), '詳細から選び直せる'); const m0 = me.money, cost = g.event.detail.price ?? 0; await A.p.click('#confirmBtn'); await until(() => g.stage !== 'choice', '別荘を買う'); await wait(900); await H.shot('別荘-購入-1920'); console.log('  別荘の支払い ' + (m0 - me.money) + '／表示 ' + cost); ok([18000, 22000].includes(m0 - me.money), '最上級の値段を払う ' + (m0 - me.money));
  ok(!H.errs.length && !A.errs.length && !C.errs.length, 'エラーなし ' + H.errs.concat(A.errs, C.errs)); await H.cx.close();
}

// 競技：時間制限なし・「次へ」の確認・ポーカーのカード変更・#39・#103
async function mini() {
  const H = await host(1920, 1080, '?mode=2d'), g = H.g, A = await phone(H, 'あおい'), B = await phone(H, 'けんた'), C = await phone(H, 'みさき', 320, 568); g.start(); const me = g.players.get(A.id), P = [A, B, C];
  const next = async () => { const k = () => g.mini && [g.mini.id, g.mini.phase, g.mini.round].join(), was = k(); await H.p.waitForSelector('#miniNext'); await H.p.click('#miniNext'); await wait(300); return k() !== was; };
  step(g, me, 5); await until(() => g.stage === 'mini', '対戦'); await A.p.click(`#sheet .pick[data-key="${B.id}"]`); await A.p.click('#confirmBtn'); await wait(300); H.say = false; ok(!await next() && /返事/.test(H.asks.at(-1) || ''), '返事待ちの「次へ」は確認が出て、やめれば進まない'); await H.shot('対戦-返事待ち-1920');
  await B.p.click('#sheet .main'); await until(() => g.mini.phase === 'intro', '説明'); await wait(300); await H.shot('対戦-説明-1920'); await A.shot('対戦-説明'); ok(!await A.p.locator('#rollBtn').count(), '始まるまで振れない'); ok(await next() && g.mini.phase === 'play', '大画面の「次へ」で始まる'); ok(!g.timer && !/残り|秒/.test(await text(H.p, '#miniBox')), '対戦に制限時間がない');
  const back = rig(g, [4, 3, 5, 2, 6, 6, 1, 3]); // 1回目は同点
  await A.p.click('#rollBtn'); await wait(300); ok(!await next() && /1人/.test(H.asks.at(-1)), 'まだ振っていない人がいるときの「次へ」は確認が出る'); await A.re(); await wait(400); ok(!await A.p.locator('#rollBtn').count() && /合計 7/.test(await text(A.p, '#sheet')), '開き直しても、振ったあとの画面と同じ目');
  await B.p.click('#rollBtn'); await until(() => g.mini.phase === 'reveal', '公開'); await wait(3500); ok(g.mini.phase === 'reveal', '公開は「次へ」まで待つ'); await H.shot('サイコロ-同点-1920'); await next(); await A.p.click('#rollBtn'); await B.p.click('#rollBtn'); back(); await until(() => g.mini.phase === 'result', '結果'); await wait(3500); ok(g.stage === 'mini' && g.mini.result, '結果は「次へ」まで待つ'); await H.shot('サイコロ-結果-1920'); await A.shot('サイコロ-結果'); await next(); ok(g.stage !== 'mini', '「次へ」で手番が進む');
  // 5秒連打：途中で圏外になっても数え続け、つながったら送る
  step(g, me, 3); await until(() => g.stage === 'mini', '連打'); await H.shot('連打-説明-1920'); await next(); await wait(300); await C.shot('連打-始める前-320'); for (const [x, n] of [[A, 15], [B, 6]]) { await x.p.click('#tapStart'); await wait(150); for (let i = 0; i < n; i++) await x.p.tap('#tapBtn'); if (x === A) await A.shot('連打-途中'); }
  await C.p.click('#tapStart'); await wait(150); for (let i = 0; i < 4; i++) await C.p.tap('#tapBtn'); await C.shot('連打-途中-320'); await C.cx.setOffline(true); await C.p.evaluate(() => window.__jg.socket && window.__jg.socket.io && window.__jg.socket.io.engine && window.__jg.socket.io.engine.close()); for (let i = 0; i < 5; i++) await C.p.tap('#tapBtn', { timeout: 1500 }).catch(() => {}); await wait(5200); ok(g.mini.inputs[C.id] === undefined, '圏外の間は届かない'); await C.cx.setOffline(false); await until(() => !g.mini || g.mini.result, '連打の結果', 25000);
  ok(g.mini.reveal && g.mini.reveal.answers.find((x) => x.id === A.id).text === '15回' && parseInt(g.mini.reveal.answers.find((x) => x.id === C.id).text, 10) >= 4, 'つながると、数えた回数が届く ' + JSON.stringify(g.mini.reveal && g.mini.reveal.answers.map((x) => x.text))); await wait(400); await H.shot('連打-結果-1920'); await A.shot('連打-結果'); await next();
  // ポーカー
  step(g, me, 56); await until(() => g.stage === 'mini', 'ポーカー'); await next(); await wait(400); const leak = () => Promise.all(P.map((x) => x.p.evaluate(() => !JSON.stringify(window.__jg.me.mini.cards).includes(window.__jg.myId)))); ok((await leak()).every(Boolean), '自分のカードは、自分の端末に届かない'); await A.shot('ポーカー'); await C.shot('ポーカー-320'); await H.shot('ポーカー-1920'); ok(/カードを変更/.test(await text(A.p, '#sheet')), '「カードを変更する」がある'); const c0 = JSON.stringify(g.mini.data), mine = JSON.stringify(g.mini.data.cards[me.id]);
  await A.p.evaluate(() => { const b = document.querySelector('#swapBtn'); b.click(); b.click(); }); await wait(400); ok(JSON.stringify(g.mini.data) === c0 && g.mini.inputs[me.id] === 'swap', '変更は受け付けただけで、まだだれのカードも変わらない'); await A.shot('ポーカー-変更後'); ok(!await A.p.locator('#swapBtn:not([disabled])').count(), '変更は1回だけ'); ok((await leak()).every(Boolean), '変更後も、自分のカードは届かない'); await A.re(); await wait(400); ok(!await A.p.locator('#swapBtn:not([disabled])').count(), '開き直しても、変更は1回だけ'); ok(g.mini.phase === 'play', '全員が選ぶまで公開しない');
  await B.p.click('#sheet .main'); await C.p.click('#sheet .main'); await until(() => g.mini.phase !== 'play', 'ポーカーの公開'); ok(g.mini.data.swapped[me.id] && JSON.stringify(g.mini.data.cards[me.id]) !== mine && /カードを変更/.test(await (await wait(400), text(H.p, '#miniBox'))), '全員が選ぶと、変えたカードで同時に公開'); await wait(500); await H.shot('ポーカー-公開-1920'); await A.shot('ポーカー-公開'); H.say = true; while (g.stage === 'mini' && g.mini.phase !== 'result') { if (g.mini.phase === 'play') for (const x of P) { const b = x.p.locator('#sheet .main'); if (await b.count()) await b.click(); } await next(); }
  // 未回答をパスにする
  step(g, me, 26); await until(() => g.stage === 'mini', '少数派'); await next(); H.say = true; ok(await next() && g.mini.result, '確認で「はい」を選ぶと、未回答をパスにして進む'); await wait(300);
  // 乾杯
  step(g, me, 39); await until(() => g.stage === 'mini' || g.stage === 'event', '#39'); await wait(500); const t39 = await text(H.p, '#miniBox') + await text(A.p, '#sheet'); ok(/水分補給タイム！！！/.test(t39) && !/ノンアル|お水でも|飲め/.test(t39), '#39は「水分補給タイム！！！」の一文 ' + t39.replace(/\s+/g, ' ').slice(0, 120)); await H.shot('水分補給-1920'); await A.shot('水分補給');
  step(g, me, 103); await until(() => g.stage === 'mini' || g.stage === 'event', '#103'); await wait(500); const t103 = await text(H.p, '#miniBox') + await text(H.p, '#eventCard') + await text(A.p, '#sheet'); ok(/忘年会の乾杯/.test(t103) && !/写真|撮/.test(t103), '#103に写真の案内がない'); await H.shot('忘年会-1920');
  ok(!H.errs.length && P.every((x) => !x.errs.length), 'エラーなし ' + H.errs.concat(...P.map((x) => x.errs))); await H.cx.close();
}

// 3D地図：別荘8棟と旗、手広の説明
async function look() {
  const H = await host(1920, 1080, ''), g = H.g, A = await phone(H, 'あおい'); for (let i = 0; i < 2; i++) await bot(H.code, i); g.start(); g.clearTimer(); await wait(2500);
  const est = await H.p.evaluate(() => window.__jg.view.L.estates.map((e) => e.id)); ok(est.length === 9, '地図に、マンション1棟と別荘8棟 ' + est);
  const aim = async (x, z, d, n, yaw) => { await H.p.evaluate(([X, Z, D, Y]) => { const c = window.__jg.view.cam; if (!c.free) document.querySelector('#btnFree').click(); Object.assign(c.free, { x: X, z: Z, dist: D, pitch: 48 }); if (Y != null) c.free.yaw = Y; c.clampFree(); }, [x, z, d, yaw]); await wait(1500); await H.shot(n); };
  await aim(0.9, 4.8, 8, '地図-海沿いの別荘-1920'); await aim(2.9, -7.6, 8, '地図-鎌倉山の別荘-1920');
  // 本物の購入の流れで、3人が新しい別荘を買う → 旗と名前が地図に出る
  const want = ['シーサイド・ヴィラ', 'オーシャンテラス', '鎌倉山レジデンス'], own = []; for (const [i, id] of g.order.entries()) {
    const o = g.players.get(id); o.money = 60000; step(g, o, 88); if (!await until(() => g.stage === 'choice', '別荘 ' + i)) break; const pick = (f) => { const x = g.event.options.find(f); return x && g.choose(id, false, x.key, g.event.id); };
    pick((x) => (i === 2 ? /鎌倉山/ : /海沿い|七里/).test(JSON.stringify(x))); ok(g.event.detail.step === 'homes' && pick((x) => JSON.stringify(x).includes(want[i])), want[i] + 'を選ぶ'); ok(pick((x) => x.key === 'buy'), want[i] + 'を買う'); own.push(o.properties.villa); g.clearTimer(); g.emit(); await wait(200);
  }
  g.clearTimer(); reset(g, g.players.get(g.order[0])); g.toSpin(g.players.get(g.order[0])); g.emit(); await wait(1500); const L = await H.p.evaluate(() => window.__jg.view.L.estates.map((e) => [e.id, e.x, e.z])); ok(new Set(own.map((v) => v && v.name)).size === 3, '3人が別々の別荘を持つ ' + JSON.stringify(own.map((v) => v && v.name)));
  await aim(0.9, 4.8, 7, '地図-旗-海沿い-1920'); await aim(3.2, -7.4, 7, '地図-旗-鎌倉山-1920'); await H.p.click('#btnFollow'); await wait(1200);
  // 手番のカメラで、新しい別荘にいちばん近いマスが隠れないか（絵で見る）
  for (const [id, x, z] of L.slice(5)) { const t = g.board.def.tiles.map((q) => [Math.hypot(q.anchor.x - x, q.anchor.z - z), q]).filter((q) => q[1].sequenceNo > 1).sort((p, q) => p[0] - q[0])[0][1], o = g.players.get(g.order[1]); reset(g, o); o.tileId = t.id; o.progress = t.sequenceNo - 1; g.toSpin(o); g.emit(); await wait(2800); await H.shot(`地図-近いマス-${id}-${t.sequenceNo}-1920`); }
  await A.p.click('#nav [data-view=map]'); await wait(700); await A.shot('地図'); ok(!H.errs.length && !A.errs.length, 'エラーなし ' + H.errs.concat(A.errs)); await H.cx.close();
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); process.env.PORT = String(await freePort()); process.env.JG_TEST = '1'; const log = console.log; console.log = () => {}; ({ rooms } = require('../server.js')); await wait(300); console.log = log; BASE = 'http://localhost:' + process.env.PORT;
  chrome = await pw.chromium.launch({ channel: 'chrome' }); webkit = await pw.webkit.launch();
  for (const [n, f] of [['pop', pop], ['allow', allow], ['asset', asset], ['mini', mini], ['look', look]]) if (!only || only === n) { try { await f(); } catch (e) { fails.push(n + ' が途中で止まった'); console.log(e); } }
  await chrome.close(); await webkit.close(); console.log(`\n第2版の画面${only ? '・' + only : ''} ${pass}件成功 ${fails.length}件失敗`); process.exit(fails.length ? 1 : 0);
})();
