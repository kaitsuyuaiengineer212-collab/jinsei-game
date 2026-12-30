'use strict';
/* 110マス・対戦パーティー版の第2版（新しい部屋の決まり）：追加改修 要件定義・設計書の受け入れ条件。仮想の時計なので待ち時間はない */
const test = require('node:test');
const assert = require('node:assert/strict');
const { SimGame, BOARDS } = require('../tools/party-sim.js');
const { validateBoard } = require('../src/game/graphBoard.js');
const tool = require('../tools/make-party.js');
const board = BOARDS[2], def = board.def, old = BOARDS[1].def, R = def.party.reward, K = def.party.rules, at = (n) => def.tiles[n - 1].id, clone = (o) => JSON.parse(JSON.stringify(o));

function table(n, seed = 5) {
  const g = new SimGame('TEST', seed), ids = [];
  for (let i = 0; i < n; i++) { const id = 'player' + String(i).padStart(2, '0'); ids.push(id); g.addPlayer(id, 'P' + i); g.setConnected(id, true); }
  assert.ok(g.start());
  for (const p of g.players.values()) p.hand = [];
  return { g, ids, P: ids.map((id) => g.players.get(id)) };
}
const put = (g, p, no) => { // 途中のマスに置く。通りすぎた分は済んだことにする
  p.tileId = at(no); p.progress = no - 1;
  for (const id of K.allowance) if (g.no(id) <= no) { p.wheel[id] = { s: 'paid', roll: 1 }; p.done['allow:' + id] = true; } else { delete p.wheel[id]; delete p.done['allow:' + id]; }
  if (no >= 51 && !p.job) g.setJob(p, 'J01');
  if (no >= 81) p.review = 'done';
};
const until = (g, f, max = 400) => { for (let i = 0; i < max && !f(); i++) if (!g.tick()) break; assert.ok(f(), '待っている状態にならない：' + JSON.stringify([g.stage, g.event && g.event.kind, g.mini && g.mini.phase])); };
const spin = (g, p, v) => { g.roll10 = () => v; const ok = g.doSpin(p.id, false, g.askId); delete g.roll10; assert.ok(ok, 'ルーレットを回せない'); };
const ok = (g) => { g.vt += 2500; assert.ok(g.ack(g.event.actorId, false, g.event.id), '次へ進めない'); };
const choose = (g, key) => g.choose(g.prompt.actorId, false, key, g.event.id);
const card = (g, p, type) => { const c = { iid: 'x' + g.nid(), type }; p.hand.push(c); return c; };
const nx = (g, force) => g.miniHost({ id: g.mini.id, act: 'next', phase: g.mini.phase, round: g.mini.round, force });
const beat = (g, p, n) => { inp(g, p, 'start'); g.mini.data.at[p.id] -= 5000; return inp(g, p, 'stop', n); }; // 5秒間に n 回
const toss = (g, p, a, b) => { const l = [a, b], f = g.rng; g.rng = () => l.shift(); const x = inp(g, p, 'roll'); g.rng = f; return x; }; // 目を決めて振る
const inp = (g, p, k, v, x) => g.miniInput(p.id, Object.assign({ id: g.mini.id, round: g.mini.round, k, v }, x));
const wheel = (g) => g.stage === 'await_spin' && g.pending.purpose === 'allowance';
const free = (g) => g.stage === 'await_spin' && g.pending.purpose === 'move';
const long = (g) => { g.vt += 6 * 3600000; while (g.timer && g.timer.at <= g.vt) g.tick(); }; // 6時間放っておく
const start = (g, p, no) => { put(g, p, no - 1); spin(g, p, 1); until(g, () => g.stage === 'mini'); };

test('01 盤面：110マスのID・番号・座標・つながり・年代・大きさは第1版のまま。内訳だけが変わる', async () => {
  assert.equal(def.boardVersion, 2); assert.deepEqual(validateBoard(def), []); assert.deepEqual(clone(await tool.finish(tool.build(2))), def);
  assert.deepEqual(tool.tally(def), { total: 110, normal: 50, plus: 27, minus: 23, duel: 12, group: 17, toast: 12, groupToast: 6, card: 10, settlement: 3 });
  const shape = (t) => [t.id, t.sequenceNo, t.anchor, t.next, t.agePhase, t.zone, t.landmarkMotifs, t.visualScale]; assert.deepEqual(def.tiles.map(shape), old.tiles.map(shape));
  const diff = def.tiles.filter((t, i) => JSON.stringify(t) !== JSON.stringify(old.tiles[i])).map((t) => t.sequenceNo); assert.deepEqual(diff, [3, 5, 14, 19, 20, 22, 39, 40, 44, 70, 97, 103]);
  const m = { child: [4, 1, 1, 3, 0, 0, 1, 0], middle: [3, 3, 1, 2, 0, 0, 1, 0], high: [3, 3, 1, 2, 0, 0, 1, 0], university: [6, 3, 2, 2, 4, 2, 1, 0], adult: [11, 13, 7, 8, 8, 4, 6, 3] };
  for (const [a, row] of Object.entries(m)) { const l = def.tiles.filter((t) => t.agePhase === a), n = (f) => l.filter(f).length; assert.deepEqual([n((t) => t.normalPolarity === 'plus'), n((t) => t.normalPolarity === 'minus'), ...['duel', 'group', 'toast', 'groupToast', 'card', 'settlement'].map((c) => n((t) => t.category === c))], row, a); }
  for (const [n, f] of [['件数', (d) => d.tiles.pop()], ['決算', (d) => { d.tiles[19].category = 'settlement'; }], ['極性', (d) => { d.tiles[18].normalPolarity = 'plus'; }], ['区間', (d) => { d.party.rules.segments[0][1] = 19; }], ['株', (d) => { d.assets.stock.maxShares = 3; }], ['別荘', (d) => { d.estate.listings[1].homes.pop(); }], ['見直し', (d) => { d.career.choices.push('change'); }], ['時間', (d) => { d.party.rules.groupMs = 1; }], ['版', (d) => { d.boardVersion = 1; }]]) { const d = clone(def); f(d); assert.ok(validateBoard(d).length, n); }
});

test('02 5マス：止まると決まった額。通りすぎても、何も起きない', () => {
  for (const [no, d, title] of [[19, -1000, '部活の遠征費がかかる'], [20, 1000, '進級祝いをもらう'], [22, -1500, '部活のユニフォームを買う'], [40, -1500, '大学の教材費を支払う'], [44, 2000, 'アルバイトの臨時ボーナス']]) {
    const { g, P: [p] } = table(3), e = def.tiles[no - 1]; put(g, p, no - 1); spin(g, p, 1); until(g, () => g.stage === 'event');
    assert.deepEqual([p.money, g.event.title, g.event.delta, g.mini], [5000 + d, title, d, null]); assert.deepEqual([e.category, e.trigger, e.scope, e.eventKey, e.event.type], ['normal', 'land', 'playerRepeat', 'money:' + no, 'money']); assert.deepEqual(Object.keys(g.held), []);
    const b = table(3), q = b.P[0]; put(b.g, q, no - 1); const price = b.g.market.price, seen = []; spin(b.g, q, 2); until(b.g, () => { const e = b.g.event; if (e && !seen.includes(e.title)) seen.push(e.title); return b.g.stage === 'event' || b.g.stage === 'mini' || b.g.stage === 'choice'; }); assert.equal(q.tileId, at(no + 1)); assert.ok(!seen.includes(title), '通過では何も出ない'); assert.equal(b.g.market.price, price); assert.ok(!q.done['settle:' + at(no)]);
  }
  const { g, P: [p] } = table(2); p.reserve.double = true; put(g, p, 43); spin(g, p, 1); until(g, () => g.stage === 'event'); assert.equal(p.money, 9000, 'ダブルアップが効く');
  const b = table(2), q = b.P[0]; card(b.g, q, 'C02'); put(b.g, q, 21); spin(b.g, q, 1); until(b.g, () => b.g.stage === 'choice'); assert.equal(b.g.prompt.name, 'loss'); assert.ok(choose(b.g, 'free')); assert.equal(q.money, 5000);
});

test('03 決算・強制停止：#51・#80・#110だけ。決算ボーナスは次の本当の決算。位置交換は3区間', () => {
  assert.deepEqual(def.tiles.filter((t) => t.event.stop).map((t) => t.sequenceNo), [51, 80, 110]); assert.equal(board.plan(at(45), 10, {}).length, 6); assert.equal(board.plan(at(75), 10, {}).length, 5); assert.equal(board.plan(at(15), 10, {}).length, 10);
  const { g, P: [p] } = table(2); p.reserve.settle = true; put(g, p, 18); spin(g, p, 3); until(g, () => g.stage === 'event'); assert.equal(p.reserve.settle, true); assert.equal(p.money, 7500);
  const b = table(2), q = b.P[0]; q.reserve.settle = true; put(b.g, q, 50); q.job = null; spin(b.g, q, 9); until(b.g, () => b.g.stage === 'event'); assert.deepEqual([q.tileId, b.g.event.kind, b.g.event.delta, q.reserve.settle, q.money], [at(51), 'settle', 5000, false, 10000]);
  const c = table(4), [x, y, z, w] = c.P; put(c.g, x, 2); put(c.g, y, 50); put(c.g, z, 51); put(c.g, w, 79); assert.deepEqual(c.g.targets(x, 'C05'), [y.id]); assert.deepEqual(c.g.targets(z, 'C05'), [w.id]); put(c.g, w, 80); assert.deepEqual(c.g.targets(z, 'C05'), []);
});

test('04 数字の予想：受け取らない・数えない・出さない。お絵描きの回答とハイ＆ローは別もの', () => {
  const { g, P: [p, q] } = table(2); assert.equal(g.makeGuess(q.id, 'low', g.askId), false); assert.equal(g.me(q.id).guess, null); spin(g, p, 3); until(g, () => g.stage !== 'spinning'); assert.deepEqual([g.guess, g.guessScore], [null, {}]);
  g.phase = 'playing'; g.finish(); assert.ok(!(g.snapshot().guessBest || []).length);
  const d = table(3); start(d.g, d.P[0], 10); assert.ok(nx(d.g)); assert.ok(inp(d.g, d.P[1], 'guess', 'ちがう答え')); assert.ok(inp(d.g, d.P[1], 'guess', d.g.mini.secretTopic)); assert.deepEqual(d.g.mini.result.win, [d.P[1].id]);
});

test('05 結果の表示：5.5秒で自動、2.5秒までは閉じられない。連打・古い操作で飛ばない。長い演出は短くしない', () => {
  const { g, P: [p, q] } = table(2); put(g, p, 1); spin(g, p, 1); until(g, () => g.stage === 'event'); const id = g.event.id;
  assert.deepEqual([g.event.autoMs, g.event.minMs], [5500, 2500]); assert.equal(g.ack(p.id, false, id), false); g.vt += 2499; assert.equal(g.ack(null, true, id), false); g.vt += 1; assert.equal(g.ack(null, true, undefined), false); assert.equal(g.ack(null, true, id - 1), false);
  assert.ok(g.ack(null, true, id)); assert.equal(g.currentId, q.id); assert.equal(g.ack(null, true, id), false); assert.equal(g.timer, null); assert.equal(g.currentId, q.id);
  put(g, q, 1); spin(g, q, 1); until(g, () => g.stage === 'event'); const t = g.vt; g.tick(); assert.equal(g.vt - t, 5500); assert.equal(g.currentId, p.id);
});

test('06 お小遣い：着いてから専用ルーレット。1で$2,000、10で$20,000。車・番・給料は動かない', () => {
  for (const [from, roll, land, w, pay] of [[7, 6, 13, 4, 8000], [7, 1, 8, 1, 2000], [24, 5, 29, 10, 20000], [41, 1, 42, 10, 20000]]) {
    const { g, P: [p, q] } = table(3); put(g, p, from); const m = p.money, turn = g.turnId; spin(g, p, roll); until(g, () => wheel(g));
    assert.deepEqual([p.tileId, p.money, g.pending.actorId, g.event.kind], [at(land), m, p.id, 'allowanceSpin']); assert.equal(g.doSpin(q.id, false, g.askId), false); long(g); assert.ok(wheel(g), '放っておいても勝手に回らない');
    const ask = g.askId; spin(g, p, w); assert.equal(g.doSpin(p.id, false, ask), false); until(g, () => g.stage === 'event'); assert.deepEqual([p.money, p.tileId, g.turnId, g.currentId, g.event.delta], [m + pay, at(land), turn, p.id, pay]); assert.equal(g.snapshot().spin.purpose, 'allowance');
    ok(g); until(g, () => g.stage !== 'moving'); if (land === 13) assert.deepEqual([g.event.title, p.money], ['江ノ電の混雑で遅刻する', m + pay - 1000]);
  }
});

test('07 お小遣い：回転待ち・回転中・支給後の復元と、位置交換でも、1人1マス1回だけ', () => {
  const boot = (g, how) => { const s = JSON.parse(JSON.stringify(how === 'vault' ? g.exportState() : g.snapshot())); assert.ok(how === 'vault' ? g.importState(s) : g.restore(s)); for (const id of g.order) g.setConnected(id, true); };
  for (const how of ['vault', 'snap']) for (const when of ['wait', 'spin', 'paid']) {
    const { g, ids } = table(3); let p = g.players.get(ids[0]); put(g, p, 7); spin(g, p, 6); until(g, () => wheel(g));
    if (when !== 'wait') { spin(g, p, 7); if (when === 'paid') until(g, () => g.stage === 'event'); }
    boot(g, how); p = g.players.get(ids[0]); assert.equal(p.tileId, at(13));
    if (wheel(g)) { assert.equal(p.money, 5000); g.roll10 = () => (when === 'spin' ? 2 : 7); assert.ok(g.doSpin(p.id, false, g.askId)); delete g.roll10; }
    until(g, () => p.allowance.length === 1); assert.equal(p.allowance[0].amount, 14000, how + when); if (g.event && g.event.kind === 'allowance') ok(g);
    until(g, () => g.event && g.event.title === '江ノ電の混雑で遅刻する'); assert.equal(p.money, 5000 + 14000 - 1000, how + when);
  }
  // 位置交換：前へ進んだ人（番の人ではない）が、自分で回す
  const { g, P: [p, q] } = table(3); put(g, p, 30); put(g, q, 7); const c = card(g, p, 'C05'), turn = g.turnId; assert.ok(g.useCard(p.id, c.iid)); assert.ok(choose(g, 'p:' + q.id));
  assert.deepEqual([p.tileId, q.tileId, wheel(g), g.pending.actorId, g.currentId, g.turnId], [at(7), at(30), true, q.id, p.id, turn]); assert.equal(g.doSpin(p.id, false, g.askId), false); boot(g, 'vault'); const [P2, Q2] = [p, q].map((x) => g.players.get(x.id));
  spin(g, Q2, 3); until(g, () => g.stage === 'event'); assert.equal(g.event.playerId, Q2.id); ok(g); assert.ok(wheel(g)); assert.equal(g.pending.tileId, at(25)); assert.ok(g.doSpin(null, true, g.askId), '大画面の代理'); until(g, () => g.stage === 'event'); assert.equal(Q2.money, 5000 + 6000 + Q2.allowance[1].amount); const late = g.askId; ok(g);
  assert.ok(free(g)); assert.equal(g.currentId, P2.id); assert.equal(g.turnId, turn); assert.equal(g.doSpin(P2.id, false, late), false, 'お小遣いの操作が、移動に届かない'); assert.equal(P2.allowance.length, 0); assert.equal(P2.money, 5000);
  spin(g, P2, 10); until(g, () => g.stage !== 'moving' && g.stage !== 'spinning'); assert.ok(!wheel(g), '戻された人が通り直しても、2回目はない');
  // 対象の本人が抜けたら、もとの番へ。番の人が抜けたら、残りは本人の次の番で
  const a = table(3), [x, y, z] = a.P; put(a.g, x, 30); put(a.g, y, 7); const k = card(a.g, x, 'C05'); a.g.useCard(x.id, k.iid); choose(a.g, 'p:' + y.id); a.g.leave(y.id); assert.ok(free(a.g)); assert.equal(a.g.currentId, x.id);
  const b = table(3), [u, v] = b.P; put(b.g, u, 30); put(b.g, v, 7); const j = card(b.g, u, 'C05'); b.g.useCard(u.id, j.iid); choose(b.g, 'p:' + v.id); b.g.leave(u.id); assert.deepEqual([wheel(b.g), b.g.currentId, b.g.pending.actorId], [true, v.id, v.id]); assert.ok(z);
});

test('08 キャリア：はじめての給料では出ない。#81を通る・止まるで1人1回、着地の収入もある。給料は3回', () => {
  const { g, P: [p] } = table(2); put(g, p, 55); p.adultTurn = 2; g.beginTurn(p.id); assert.equal(g.event.kind, 'pay'); ok(g); assert.ok(free(g)); assert.equal(p.review, 'none');
  for (const [roll, land] of [[1, 81], [4, 84]]) {
    const { g, P: [p] } = table(2); put(g, p, 80); p.salaryPaid = 3; p.adultTurn = 9; p.done.marry = true; spin(g, p, roll); until(g, () => g.stage === 'choice'); assert.deepEqual([g.prompt.name, p.tileId, p.review, g.event.tileId], ['review', at(land), 'waiting', at(81)]);
    assert.deepEqual(g.event.options.map((o) => o.key), ['keep', 'promotion', 'license', 'training']); assert.equal(g.event.detail.paysLeft, 0); assert.ok(!/転職|起業|副業|独立/.test(JSON.stringify(g.event))); long(g); assert.equal(g.stage, 'choice');
    assert.ok(choose(g, 'keep')); assert.equal(p.review, 'done'); const m = p.money; ok(g); until(g, () => g.stage === 'event' || g.stage === 'choice'); if (land === 81) assert.equal(p.money, m + 7500);
  }
  const b = table(3), [x, y] = b.P; put(b.g, x, 90); put(b.g, y, 80); const c = card(b.g, x, 'C05'); b.g.useCard(x.id, c.iid); choose(b.g, 'p:' + y.id); assert.deepEqual([b.g.prompt.name, b.g.prompt.actorId, b.g.currentId], ['review', y.id, x.id]); assert.equal(b.g.choose(x.id, false, 'keep', b.g.event.id), false);
  const before = y.money, mx = x.money; y.money = before; assert.ok(choose(b.g, 'training')); assert.deepEqual([y.money, y.raise.common, x.money, y.review], [before - 500, 200, mx, 'done']); ok(b.g); assert.ok(free(b.g)); assert.equal(b.g.currentId, x.id); put(b.g, x, 80); x.review = 'done'; spin(b.g, x, 3); until(b.g, () => b.g.stage !== 'moving' && b.g.stage !== 'spinning'); assert.notEqual(b.g.prompt && b.g.prompt.name, 'review');
});

test('08 キャリア：見直しの途中で再起動しても消えない。済んだ人には二度と出ない', () => {
  for (const how of ['vault', 'snap']) for (const done of [false, true]) {
    const { g, ids } = table(2); let p = g.players.get(ids[0]); put(g, p, 80); p.done.marry = true; spin(g, p, 4); until(g, () => g.stage === 'choice'); if (done) choose(g, 'license');
    const s = clone(how === 'vault' ? g.exportState() : g.snapshot()); assert.ok(how === 'vault' ? g.importState(s) : g.restore(s)); for (const i of ids) g.setConnected(i, true); p = g.players.get(ids[0]);
    if (!done) { until(g, () => g.stage === 'choice'); assert.equal(g.prompt.name, 'review'); assert.ok(choose(g, 'license')); } else assert.notEqual(g.prompt && g.prompt.name, 'review');
    assert.deepEqual([p.review, p.license, p.raise.common, p.money], ['done', true, 300, 4200], how + done);
  }
});

test('09 キャリアの入力：廃止した4つは、送られてきても受け取らない。就職の3択はそのまま', () => {
  const { g, P: [p] } = table(2); put(g, p, 80); p.done.marry = true; p.stage = 1; spin(g, p, 1); until(g, () => g.stage === 'choice'); for (const k of ['change', 'startup', 'sideJob', 'independent']) { assert.equal(choose(g, k), false); assert.equal(g.choose(null, true, k, g.event.id), false); assert.equal(g.on_review(p, k, {}), false); } assert.equal(p.track, null);
  assert.ok(choose(g, 'promotion')); assert.deepEqual([p.raise.promo, p.money], [200, 4600]);
  const b = table(2), q = b.P[0]; put(b.g, q, 50); q.job = null; spin(b.g, q, 5); until(b.g, () => b.g.stage === 'event' || b.g.stage === 'choice'); if (b.g.stage === 'event') ok(b.g); until(b.g, () => b.g.stage === 'choice'); assert.equal(b.g.prompt.name, 'job'); assert.equal(b.g.event.options.length, 3); long(b.g); assert.equal(b.g.stage, 'choice');
});

test('10 競技に時間制限はない：放っておいても進まず、「次へ」の確認で未回答はパスになる', () => {
  const { g, P: [p, q, r, s] } = table(4); start(g, p, 3); assert.equal(g.mini.phase, 'intro'); for (const x of ['deadlineAt', 'roundAt', 'nextAt']) assert.equal(g.mini[x], null); long(g); assert.equal(g.mini.phase, 'intro'); assert.equal(g.snapshot().mini.endsAt, null);
  assert.equal(inp(g, p, 'start'), false, 'はじまる前には押せない'); assert.ok(inp(g, s, 'pass')); const intro = { id: g.mini.id, act: 'next', phase: 'intro', round: 0 }; assert.ok(g.miniHost(intro)); assert.equal(g.miniHost(intro), false, '連打は1回分'); assert.deepEqual(g.mini.alive, [p.id, q.id, r.id]);
  assert.ok(beat(g, p, 30)); assert.ok(beat(g, q, 20)); long(g); assert.equal(g.mini.phase, 'play'); g.setConnected(r.id, false); long(g); assert.equal(g.mini.phase, 'play'); assert.deepEqual(g.snapshot().mini.left, [r.id]); assert.equal(nx(g), false, '確認なしでは進まない'); assert.ok(nx(g, true)); assert.deepEqual([g.mini.phase, g.mini.result.win], ['result', [p.id]]);
  assert.equal(p.money, 5000 + R.solo); long(g); assert.equal(g.mini.phase, 'result', '結果も、次へまで残る'); const end = { id: g.mini.id, act: 'next', phase: 'result', round: g.mini.round }; assert.ok(g.miniHost(end)); assert.equal(g.miniHost(end), false); assert.equal(g.currentId, q.id); assert.equal(p.money, 5000 + R.solo);
  // 答えた人が1人だけなら、賞金はない
  const b = table(3); start(b.g, b.P[0], 7); nx(b.g); inp(b.g, b.P[0], 'v', 'おにぎり'); assert.ok(nx(b.g, true)); assert.deepEqual([b.g.mini.result.skip, b.g.mini.result.win, b.P[0].money], [true, [], 5000]);
  // 対面の競技：決まっていなければ、確認のうえ中止。前の画面の判定は効かない
  const c = table(3), [x, y] = c.P; start(c.g, x, 14); assert.equal(c.g.mini.phase, 'pick'); long(c.g); assert.equal(nx(c.g), false); assert.ok(inp(c.g, x, 'pick', [y.id])); long(c.g); assert.equal(c.g.mini.phase, 'invite'); assert.equal(nx(c.g), false); assert.ok(nx(c.g, true)); assert.equal(c.g.mini.phase, 'pick', '返事がなければ、選び直し'); assert.ok(inp(c.g, x, 'pick', [c.P[2].id])); assert.ok(inp(c.g, c.P[2], 'join')); assert.equal(c.g.mini.phase, 'intro');
  assert.equal(c.g.miniHost({ id: c.g.mini.id, act: 'win', v: x.id, phase: 'play', round: 1 }), false); nx(c.g); assert.equal(nx(c.g), false); assert.ok(nx(c.g, true)); assert.equal(c.g.mini.result.skip, true); assert.deepEqual(c.P.map((q) => q.money), [5000, 5000, 5000]);
  // トーク：次へで投票、もう一度の確認で締め切り
  const t = table(4); start(t.g, t.P[0], 77); assert.equal(t.g.mini.phase, 'talk'); long(t.g); assert.equal(t.g.mini.phase, 'talk'); assert.ok(nx(t.g)); assert.equal(t.g.mini.phase, 'vote'); inp(t.g, t.P[1], 'v', '4'); long(t.g); assert.equal(nx(t.g), false); assert.ok(nx(t.g, true)); assert.equal(t.P[0].money, 5000 + 7500);
});

test('10 ハイ＆ロー：3回勝負。次のカードは、全員が選ぶまで出さない。途中の結果は「次へ」まで残る', () => {
  const { g, P } = table(3); start(g, P[0], 67); nx(g);
  for (let k = 1; k <= 3; k++) { assert.equal(g.mini.round, k); const next = g.mini.data.nextCard; assert.ok(!JSON.stringify([g.snapshot().mini, g.me(P[0].id).mini]).includes('nextCard')); const up = next[0] > g.mini.data.card[0]; inp(g, P[0], 'v', up ? 'up' : 'down'); inp(g, P[1], 'v', up ? 'down' : 'up'); assert.equal(g.snapshot().mini.reveal, null); long(g); assert.equal(g.mini.phase, 'play'); inp(g, P[2], 'v', up ? 'down' : 'up'); if (k < 3) { assert.equal(g.mini.phase, 'reveal'); long(g); assert.equal(g.mini.phase, 'reveal'); nx(g); } }
  assert.deepEqual([g.mini.phase, g.mini.result.win], ['result', [P[0].id]]);
});

test('11 10秒の計測と、ゲーム全体の時間は、そのまま。全体の時間が最優先', () => {
  const { g, P } = table(3); start(g, P[0], 33); nx(g); for (const [p, v] of [[P[0], 9800], [P[1], 10050], [P[2], 12000]]) { assert.ok(inp(g, p, 'start')); g.mini.data.at[p.id] = g.vt - v; assert.ok(inp(g, p, 'stop', v)); } assert.deepEqual(g.mini.result.win, [P[1].id]);
  const b = table(3); b.g.reset(); assert.ok(b.g.start({ minutes: 60 })); start(b.g, b.P[0], 3); b.g.vt = b.g.endsAt; assert.equal(nx(b.g), false); assert.deepEqual([b.g.phase, b.g.endReason], ['over', 'time']);
});

test('12 乾杯：時間で終わらず、スマホが全員終えても、大画面の「次へ」まで続く。#39は1文だけ、#103に撮影はない', () => {
  const { g, P: [p, q] } = table(2); start(g, p, 39); let v = g.snapshot().mini; assert.deepEqual([v.title, v.topic, v.how, v.plain], ['水分補給タイム！！！', null, '', true]); assert.ok(!/ひと息|手を挙げる|自由/.test(JSON.stringify(v))); assert.equal(def.tiles[38].event.title, '水分補給タイム！！！');
  assert.ok(inp(g, p, 'done')); long(g); assert.equal(g.stage, 'mini'); assert.ok(nx(g)); assert.equal(g.currentId, q.id); assert.deepEqual([p.money, q.money], [5000, 5000]);
  const b = table(3); start(b.g, b.P[0], 103); v = b.g.snapshot().mini; assert.deepEqual([v.title, v.topic, v.kind], ['忘年会の乾杯', '忘年会の乾杯', 'toastAll']); assert.ok(!/撮影|写真|カメラ/.test(JSON.stringify(v) + JSON.stringify(def.tiles[102]))); for (const x of b.P) assert.ok(inp(b.g, x, x === b.P[1] ? 'pass' : 'done')); assert.equal(b.g.stage, 'mini'); assert.ok(nx(b.g)); assert.equal(b.g.held[at(103)], 'RESOLVED');
  const c = table(2); start(c.g, c.P[0], 32); assert.ok(c.g.snapshot().mini.how.length > 5, 'ほかの乾杯の説明は残す');
});

const market = (money, n = 0, cost = 0) => { const T = table(2), p = T.P[0]; put(T.g, p, 73); p.money = money; p.stock = { shares: n, cost, realized: 0, trades: 0 }; spin(T.g, p, 1); T.g.roll10 = () => { T.g.market.price = 1000 - def.assets.stock.moves.find((m) => 5 <= m[0])[1]; return 5; }; until(T.g, () => T.g.stage === 'choice'); delete T.g.roll10; return { g: T.g, p }; };
test('13 株を買う：所持金で買えるだけ。持っている数は関係ない。おかしな数は受け取らない', () => {
  for (const have of [0, 4]) { const { g, p } = market(5500, have, have * 1000); assert.equal(g.market.price, 1000); assert.equal(g.prompt.priv[0].max, 5); for (const k of ['buy', 'buy:0', 'buy:-1', 'buy:1.5', 'buy:6', 'buy:Infinity', 'buy:1e3', 'buy:05', 'buy:99999999999', 'sell:' + (have + 1), 'buy:']) assert.equal(choose(g, k), false, k); assert.equal(g.choose(p.id, false, 'buy:5'), false, 'どの画面か分からない'); assert.equal(g.choose(p.id, false, 'buy:5', g.event.id - 1), false); assert.equal(g.choose('player01', false, 'buy:5', g.event.id), false); assert.equal(g.choose(null, true, 'buy:5', g.event.id), false); const id = g.event.id; assert.ok(choose(g, 'buy:5')); assert.deepEqual([p.money, p.stock.shares, p.stock.cost], [500, have + 5, (have + 5) * 1000]); assert.equal(g.choose(p.id, false, 'buy:5', id), false); assert.equal(p.stock.shares, have + 5); }
  const { g, p } = market(900, 1, 1000); assert.deepEqual(g.prompt.priv.map((o) => o.disabled), [true, false]); assert.equal(choose(g, 'buy:1'), false); assert.ok(choose(g, 'no')); assert.equal(p.money, 900); assert.ok(!('maxShares' in def.assets.stock));
});
test('14 株を売る：一部なら取得額も割合で減り、全部なら0。復元しても数は変わらず、最後の精算に全部入る', () => {
  const { g, p } = market(100, 7, 6500); g.market.price = 1000; assert.ok(choose(g, 'sell:3')); assert.deepEqual([p.money, p.stock.shares, p.stock.cost, p.stock.realized], [3100, 4, 6500 - Math.round(6500 * 3 / 7), 3000 - Math.round(6500 * 3 / 7)]);
  assert.ok(g.importState(clone(g.exportState()))); const q = g.players.get(p.id); assert.equal(q.stock.shares, 4); q.stock.shares = 12; q.stock.cost = 9000; put(g, q, 109); q.done.marry = true; g.currentId = q.id; g.clearTimer(); g.toSpin(q); const price = g.market.price, cash = q.money; spin(g, q, 1); until(g, () => q.goaled); assert.deepEqual([q.result.shares, q.result.stock, q.money], [12, 12 * price, cash + 12 * price + q.result.bonus]);
  const b = market(0, 7, 6500); assert.ok(choose(b.g, 'sell:7')); assert.deepEqual([b.p.stock.shares, b.p.stock.cost, b.p.stock.realized, b.p.money], [0, 0, 500, 7000]);
});

test('15 手広：説明の文だけが変わる', () => {
  const a = clone(def.housing), b = clone(old.housing); assert.equal(a.regions.find((r) => r.id === 'tebiro').note, '落ち着いた住宅街'); a.regions.find((r) => r.id === 'tebiro').note = b.regions.find((r) => r.id === 'tebiro').note; assert.deepEqual(a, b);
});

const villas = { 'coast-0': [10000, 11600, 500], 'coast-1': [10000, 11600, 500], 'coast-2': [14000, 16200, 700], 'coast-3': [18000, 20900, 900], 'hill-0': [12000, 14100, 600], 'hill-1': [12000, 14100, 600], 'hill-2': [16000, 18500, 800], 'hill-3': [22000, 25400, 1100] };
const shop = (g, p, money) => { put(g, p, 87); p.done.marry = true; p.money = money; g.currentId = p.id; g.clearTimer(); g.toSpin(p); spin(g, p, 1); until(g, () => g.stage === 'choice'); };
test('16 別荘：8棟に1棟ずつの価格・査定基準・点検費。売り切れ・現金不足・横取りは断る', () => {
  for (const [id, [price, base, keep]] of Object.entries(villas)) {
    const { g, ids } = table(2); let p = g.players.get(ids[0]); const [r] = id.split('-'); shop(g, p, price); assert.ok(choose(g, 'v:' + r)); assert.equal(g.event.options.filter((o) => o.key.startsWith('u:')).length, 4); assert.equal(choose(g, 'buy'), false); assert.ok(choose(g, 'u:' + id)); assert.deepEqual([g.event.detail.quote.price, g.event.detail.unit], [price, id]); const e = g.event.id; assert.ok(choose(g, 'buy')); assert.equal(g.choose(p.id, false, 'buy', e), false);
    const v = p.properties.villa; assert.deepEqual([v.id, v.price, v.base, v.maintenance, p.money], [id, price, base, keep, 0]); assert.equal(g.maintDue(p), keep);
    for (const how of ['vault', 'snap']) { const s = clone(how === 'vault' ? g.exportState() : g.snapshot()); assert.ok(how === 'vault' ? g.importState(s) : g.restore(s)); p = g.players.get(ids[0]); const w = p.properties.villa; assert.deepEqual([w.id, w.price, w.base, w.maintenance, w.name], [id, price, base, keep, v.name], how); }
    const T = g.priceTable('villa', base); assert.deepEqual([T[0].value, T[4].value], [Math.round(base * 0.4), Math.round(base * 1.6)]);
  }
  const { g, P: [p, q] } = table(3); shop(g, p, 13000); assert.ok(choose(g, 'v:coast')); assert.deepEqual(g.event.options.slice(0, 4).map((o) => o.disabled), [false, false, true, true]); assert.equal(choose(g, 'u:coast-3'), false); assert.ok(choose(g, 'back')); assert.ok(choose(g, 'v:coast')); assert.ok(choose(g, 'u:coast-0'));
  q.properties.villa = { id: 'coast-0', slot: 'villa', type: 'villa', name: 'x', place: 'x', base: 1, price: 1, pricePaid: 1, maintenance: 1, sold: false, appraisal: null }; assert.equal(choose(g, 'buy'), false, '確認の間に売れていたら買えない'); assert.equal(p.money, 13000); assert.ok(choose(g, 'back')); assert.equal(g.event.options[0].reason, '売り切れです'); assert.equal(choose(g, 'u:coast-0'), false); p.money = 9000; assert.ok(choose(g, 'u:coast-1')); assert.equal(choose(g, 'buy'), false, '現金が足りない'); long(g); assert.equal(g.stage, 'choice'); assert.ok(choose(g, 'skip')); assert.equal(p.properties.villa, null);
  assert.equal(def.estate.listings.find((l) => l.id === 'condo').units, 8); assert.equal(def.estate.listings.find((l) => l.id === 'condo').purchase, old.estate.listings.find((l) => l.id === 'condo').purchase);
});

const seq = (g, l) => { const f = g.rng; let i = 0; g.rng = (n) => (i < l.length ? l[i++] : f(n)); return () => { g.rng = f; }; };
test('17 ポーカー：#56・#89・#105。変更は1人1回、自分のカードは結果まで見えず、山札は重ならない', () => {
  for (const no of [56, 89, 105]) {
    const { g, P } = table(4), [p, q, r] = P; start(g, p, no); if (g.mini.phase === 'pick') { assert.ok(inp(g, p, 'pick', no === 105 ? [q.id, r.id] : [q.id])); for (const x of no === 105 ? [q, r] : [q]) assert.ok(inp(g, x, 'join')); } nx(g); const m = g.mini, ids = m.alive.slice();
    const hide = () => { for (const id of ids) { const v = g.me(id).mini; if (v.cards) assert.ok(!v.cards.some((c) => c.id === id)); assert.ok(!('deck' in v)); } const s = JSON.stringify(g.snapshot()); assert.ok(!s.includes('"deck"') && !s.includes('"swapped"') && !s.includes('"cards":{')); }; hide();
    const pl = (id) => g.players.get(id); assert.equal(inp(g, pl(ids[0]), 'v', 'fold'), false); assert.equal(inp(g, pl(ids[0]), 'v', 'swap', { round: 0 }), false); if (ids.length < 4) assert.equal(inp(g, P[3], 'v', 'swap'), false);
    const was = clone(m.data.cards); // 1回目は、わざと全員を同点にする
    m.data.deck = m.data.deck.concat(Object.values(m.data.cards)); ids.forEach((id, i) => { const k = m.data.deck.findIndex((c) => c[0] === 14 && c[1] === i); m.data.cards[id] = m.data.deck.splice(k, 1)[0]; }); assert.ok(was);
    assert.ok(inp(g, pl(ids[0]), 'v', 'swap')); assert.equal(inp(g, pl(ids[0]), 'v', 'swap'), false); assert.deepEqual(m.data.cards[ids[0]], [14, 0], '全員が選ぶまで、カードは変わらない'); assert.equal(g.snapshot().mini.reveal, null); long(g); assert.equal(m.phase, 'play');
    for (const id of ids.slice(1)) assert.ok(inp(g, pl(id), 'v', 'fight')); const all = () => m.data.deck.length + ids.length; assert.equal(all(), 51, '手放したカードは山札に戻らない');
    if (m.phase === 'reveal') { assert.ok(!m.data.deck.some((c) => c[0] === 14 && c[1] === 0), '手放したカードは戻らない'); nx(g); assert.equal(m.round, 2); hide(); for (const id of m.alive) { assert.equal(g.me(id).mini.canSwap, id !== ids[0]); if (id === ids[0]) assert.equal(inp(g, pl(id), 'v', 'swap'), false, '再戦でも戻らない'); } } else assert.equal(m.phase, 'result', '2人の対戦で1人が変えたら、同点にならない');
  }
});
test('17 ポーカー：20人でもカードが足り、重ならない。未回答はパス。再起動しても、変更ずみの印は残る', () => {
  const { g, P } = table(20); start(g, P[0], 56); nx(g); const seen = new Set(), add = (c) => { const k = c.join(); assert.ok(!seen.has(k), '重複 ' + k); seen.add(k); }; Object.values(g.mini.data.cards).forEach(add); for (const p of P.slice(0, 19)) assert.ok(inp(g, p, 'v', 'swap')); assert.ok(g.importState(clone(g.exportState()))); for (const p of P) g.setConnected(p.id, true); assert.equal(g.me(P[0].id).mini.value, 'swap'); assert.equal(inp(g, P[0], 'v', 'fight'), false); assert.equal(nx(g), false); assert.ok(nx(g, true));
  P.slice(0, 19).forEach((p) => add(g.mini.data.cards[p.id])); assert.ok(!g.mini.reveal.cards.some((c) => c.id === P[19].id)); assert.equal(g.mini.reveal.cards.every((c) => c.swap), true);
  const b = table(3); start(b.g, b.P[0], 89); inp(b.g, b.P[0], 'pick', [b.P[1].id]); inp(b.g, b.P[1], 'join'); nx(b.g); inp(b.g, b.P[0], 'v', 'fight'); nx(b.g, true); assert.deepEqual([b.g.mini.result.skip, b.P[0].money, b.P[1].money], [true, 5000, 5000]); assert.ok(seq);
});

test('18 開催済み：全員参加は部屋で1回、対戦と乾杯はくり返す', () => {
  const { g, P: [p, q] } = table(2); start(g, p, 3); g.miniHost({ id: g.mini.id, act: 'cancel', phase: 'intro', round: 0 }); nx(g); put(g, q, 2); spin(g, q, 1); until(g, () => g.stage === 'event'); assert.deepEqual([g.event.text, g.event.autoMs, g.mini], ['開催済み', 2500, null]);
  for (const no of [5, 32]) { const b = table(2); start(b.g, b.P[0], no); b.g.miniHost({ id: b.g.mini.id, act: 'cancel', phase: b.g.mini.phase, round: b.g.mini.round }); if (b.g.mini) nx(b.g); start(b.g, b.P[1], no); assert.equal(b.g.stage, 'mini'); }
});

test('19 一覧：対戦・全員参加・乾杯の47マスが、設計書12章（じゃんけんの5マスは、あとの指示で差し替え）の順番・ID・種類・名前と一致する', () => {
  const want = `3 T02 A 全員連打大会|5 T04 D サイコロ対決|7 T06 A 被っちゃダメゲーム|10 T09 A お絵描きクイズ|12 T11 A 山手線ゲーム大会|14 T72 D 連打対決|16 T14 A 数字被り禁止ゲーム|24 T20 D 早口言葉対決|26 T22 A 少数派ゲーム|30 T25 A ランキング投票|32 T27 M 右隣の人と乾杯|33 T28 A ストップウォッチ10秒ぴったり大会|35 T73 D ストップウォッチ10秒ぴったり対決|36 T30 M 左隣の人と乾杯|38 T31 AM 全員で地元に乾杯|39 T32 M 水分補給タイム！！！|43 T34 D 高速しりとり対決|46 T36 AM 山手線ゲーム＋乾杯|48 T43 M 今年の自分の頑張りに乾杯|50 T45 A 多数派ゲーム|53 T89 D にらめっこ対決|56 T38 A インディアンポーカー|58 T40 M 好きな人を指名して乾杯|60 T47 AM 全員で今年一年に乾杯|62 T49 D 山手線ゲーム対決|65 T51 M 所持金1位の人と乾杯|67 T77 A トランプのハイ＆ロー|70 T55 AM サイコロ大会＋乾杯|72 T56 D 指スマ対決|73 T85 M 所持金最下位の人と乾杯|77 T79 A 学生時代の一番恥ずかしい黒歴史|79 T61 M 一番付き合いが長い友達と乾杯|82 T64 D トランプ一発勝負|86 T67 A トランプ一発勝負|87 T81 M 小さなグラスで乾杯|89 T69 D インディアンポーカー対決|91 T71 AM 全員で10年前の思い出を振り返って乾杯|94 T93 M 昔の思い出を話して乾杯|95 T94 A このメンバーとの一番面白かった思い出|97 T96 D 2人を指名して3人で連打対決|99 T98 M 今日一番面白かった人と乾杯|100 T99 A 今までの恋愛で一番ダサかったエピソード|103 T102 AM 忘年会の乾杯|105 T104 D 2人を指名して3人でインディアンポーカー|107 T106 A 全員による人気投票|108 T107 M 30秒間の乾杯スピーチ|109 T108 A 人生逆転イベント`.split('|');
  const mark = { duel: 'D', group: 'A', toast: 'M', groupToast: 'AM' }; assert.deepEqual(def.tiles.filter((t) => mark[t.category]).map((t) => [t.sequenceNo, t.id, mark[t.category], t.event.title].join(' ')), want); assert.equal(want.length, 47);
});

test('20 切断・退出：切れている人の分を勝手に決めない。抜けたら詰まらない', () => {
  const { g, P: [p, q, r] } = table(3); put(g, p, 62); p.money = 50000; spin(g, p, 1); until(g, () => g.stage === 'choice'); g.setConnected(p.id, false); long(g); assert.deepEqual([g.stage, g.prompt.name], ['choice', 'house']); assert.ok(g.choose(null, true, 'skip', g.event.id), '大画面の代理で見送れる');
  const b = table(3); start(b.g, b.P[0], 3); nx(b.g); beat(b.g, b.P[1], 30); beat(b.g, b.P[2], 20); b.g.leave(b.P[0].id); assert.equal(b.g.mini.phase, 'result'); nx(b.g); assert.equal(b.g.currentId, b.P[1].id); assert.ok(q && r);
});

test('21 じゃんけんを使わない：盤面・手札・人生逆転・強制対戦カードのどこにも残っていない', () => {
  assert.ok(!/じゃんけん|ジャンケン|あっち向いて|janken|atodashi|"look"/.test(JSON.stringify(def))); assert.ok(/じゃんけん/.test(JSON.stringify(old)), '第1版の部屋はそのまま');
  const { g, P: [p, q] } = table(4); start(g, p, 109); assert.deepEqual([g.mini.game, g.mini.ids.length, g.mini.prize], ['dice', 3, 10000]);
  const b = table(3), [x, y] = b.P, c = card(b.g, x, 'C06'); assert.ok(b.g.useCard(x.id, c.iid)); assert.ok(choose(b.g, 'p:' + y.id)); assert.equal(b.g.mini.game, 'dice'); assert.ok(inp(b.g, y, 'join')); assert.ok(!x.hand.length); nx(b.g); toss(b.g, x, 6, 5); toss(b.g, y, 1, 2); assert.deepEqual([x.money, y.money], [7500, 2500]); nx(b.g); assert.ok(free(b.g), 'このあと、いつものルーレットへ'); assert.equal(b.g.currentId, x.id); assert.ok(q);
});

test('22 サイコロ：目はサーバーが決める。そろうまで人数しか見せない。同点は、その人たちだけで決まるまで', () => {
  const { g, P } = table(4), [p, q, r, s] = P; start(g, p, 70); nx(g); const m = g.mini; assert.equal(inp(g, p, 'roll', [6, 6]), true); const d = m.inputs[p.id]; assert.ok(d.every((n) => n >= 1 && n <= 6)); assert.equal(inp(g, p, 'roll'), false, '振り直せない'); assert.deepEqual(g.me(p.id).mini.dice, d); assert.equal(g.me(q.id).mini.dice, undefined); assert.ok(!JSON.stringify(g.snapshot().mini).includes('"d":')); assert.deepEqual(g.snapshot().mini.inputs, undefined);
  m.inputs[p.id] = [5, 5]; toss(g, q, 4, 6); toss(g, r, 1, 1); assert.ok(g.importState(clone(g.exportState()))); for (const x of P) g.setConnected(x.id, true); assert.deepEqual(g.me(q.id).mini.dice, [4, 6], '再起動しても、振った目は同じ'); toss(g, s, 2, 3);
  assert.equal(g.mini.phase, 'reveal'); assert.deepEqual(g.mini.reveal.dice.map((x) => x.sum), [10, 10, 5, 2]); nx(g); assert.equal(inp(g, r, 'roll'), false, '同点でない人は振れない'); toss(g, p, 3, 3); toss(g, q, 2, 4); nx(g); assert.equal(g.mini.round, 3); toss(g, p, 6, 6); toss(g, q, 1, 1); assert.deepEqual([g.mini.phase, g.mini.result.win, g.players.get(p.id).money], ['result', [p.id], 10000]);
  const b = table(2), [x, y] = b.P; y.money = 1000; start(b.g, x, 5); inp(b.g, x, 'pick', [y.id]); inp(b.g, y, 'join'); nx(b.g); toss(b.g, x, 3, 4); toss(b.g, y, 4, 3); assert.equal(b.g.mini.phase, 'reveal', '対戦の同点も引き分けにしない'); nx(b.g); toss(b.g, x, 6, 4); toss(b.g, y, 1, 3); assert.deepEqual([x.money, y.money], [6000, 0], '払うのは所持金まで');
  const n = {}; const c = table(1).g; for (let i = 0; i < 6000; i++) { const k = c.rng(6); n[k] = (n[k] || 0) + 1; } assert.deepEqual(Object.keys(n), ['1', '2', '3', '4', '5', '6']); assert.ok(Object.values(n).every((k) => k > 850 && k < 1150), JSON.stringify(n));
});

test('23 5秒連打：早すぎる・ありえない・2回目の回数は受け取らない。同点は1回だけやり直す', () => {
  const { g, P: [p, q, r] } = table(3); start(g, p, 97); inp(g, p, 'pick', [q.id, r.id]); inp(g, q, 'join'); inp(g, r, 'join'); nx(g); const m = g.mini;
  assert.equal(inp(g, p, 'stop', 40), false, 'スタート前'); assert.ok(inp(g, p, 'start')); assert.equal(inp(g, p, 'stop', 40), false, '3秒たっていない'); m.data.at[p.id] -= 5000; for (const v of [-1, 1.5, '40', null, 1e9]) assert.equal(inp(g, p, 'stop', v), false, String(v)); assert.ok(inp(g, p, 'start'), '開き直したら、はじめから'); assert.equal(inp(g, p, 'stop', 40), false); m.data.at[p.id] -= 5000; assert.ok(inp(g, p, 'stop', 40)); assert.equal(inp(g, p, 'stop', 90), false); assert.equal(inp(g, p, 'start'), false);
  assert.ok(beat(g, q, 999)); assert.equal(m.inputs[q.id], 150, '回数の上限'); assert.ok(!('150' in g.snapshot().mini) && g.snapshot().mini.reveal === null); assert.ok(beat(g, r, 40)); assert.deepEqual([m.result.win, p.money, q.money, r.money], [[q.id], 2500, 10000, 2500]); assert.equal(m.reveal.answers[0].text, '150回');
  const b = table(3); start(b.g, b.P[0], 3); nx(b.g); for (const x of b.P) beat(b.g, x, 30); assert.equal(b.g.mini.phase, 'reveal'); nx(b.g); for (const x of b.P) beat(b.g, x, 31); assert.deepEqual(b.P.map((x) => x.money), [6667, 6667, 6666], '2回とも同点なら、賞金を分ける');
});
