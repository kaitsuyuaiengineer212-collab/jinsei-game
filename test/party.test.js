'use strict';
/* 110マス・対戦パーティー版の第1版（進行中の部屋のために残してある決まり）：設計書の数字どおりか（仮想の時計なので待ち時間はない）。第2版は party2.test.js */
const test = require('node:test');
const assert = require('node:assert/strict');
const { SimGame, BOARDS } = require('../tools/party-sim.js'), board = BOARDS[1];
const { validateBoard } = require('../src/game/graphBoard.js');
const tool = require('../tools/make-party.js');
const def = board.def, R = def.party.reward, at = (n) => def.tiles[n - 1].id;

function table(n, seed = 5) {
  const g = new SimGame('TEST', seed, 1), ids = [];
  for (let i = 0; i < n; i++) { const id = 'player' + String(i).padStart(2, '0'); ids.push(id); g.addPlayer(id, 'P' + i); g.setConnected(id, true); }
  assert.ok(g.start());
  for (const p of g.players.values()) p.hand = [];
  return { g, ids, P: ids.map((id) => g.players.get(id)) };
}
const put = (g, p, no) => { p.tileId = at(no); p.progress = no - 1; };
const until = (g, f, max = 400) => { for (let i = 0; i < max && !f(); i++) if (!g.tick()) break; assert.ok(f(), '待っている状態にならない：' + JSON.stringify([g.stage, g.event && g.event.kind, g.mini && g.mini.phase])); };
const settle = (g, id) => { for (let i = 0; i < 400 && g.phase === 'playing' && g.currentId === id; i++) { if (g.stage === 'choice') { const o = (g.event.options || []).find((x) => ['no', 'skip', 'keep', 'back', 'go'].includes(x.key)) || g.event.options[0]; g.choose(g.prompt.actorId, false, o.key); } else if (g.stage === 'mini') g.miniHost({ id: g.mini.id, act: g.mini.phase === 'result' ? 'next' : 'cancel' }); else if (!g.tick()) return; if (g.stage === 'await_spin' && !g.mods.moved) return; } };
const spin = (g, p, v) => { g.roll10 = () => v; assert.ok(g.doSpin(p.id, false)); delete g.roll10; };
const card = (g, p, type) => { const c = { iid: 'x' + g.nid(), type }; p.hand.push(c); return c; };
const pickKey = (g, f) => { const o = (g.event.options || []).concat(g.prompt.priv).find(f); assert.ok(o, '選択肢がない'); assert.ok(g.choose(g.prompt.actorId, false, o.key)); };

test('盤面：内訳・年代・並びが設計書どおり。書き出し元と一致する', async () => {
  assert.deepEqual(tool.tally(def), { total: 110, normal: 45, plus: 25, minus: 20, duel: 12, group: 20, toast: 12, groupToast: 6, card: 10, treasure: 0, settlement: 5 });
  assert.deepEqual(validateBoard(def), []);
  assert.deepEqual(JSON.parse(JSON.stringify(await tool.finish(tool.build(1)))), def);
  const old = require('../public/shared/boards/kamakura-86-v4.json');
  for (const t of old.tiles) { const u = def.tiles.find((x) => x.id === t.id); assert.ok(u, t.id); assert.deepEqual(u.anchor, t.anchor); assert.equal(u.zone, t.zone); }
  for (const [n, f] of [['件数', (d) => d.tiles.pop()], ['内訳', (d) => { d.tiles[3].category = 'duel'; }], ['停止', (d) => { d.tiles[19].event.stop = true; }], ['年代', (d) => { d.tiles[10].agePhase = 'adult'; }], ['並び', (d) => { d.tiles[4].next = [d.tiles[6].id]; }]]) { const d = JSON.parse(JSON.stringify(def)); f(d); assert.ok(validateBoard(d).length, n); }
});

test('お小遣い：#6から6進んで#12。出目6×$2,000を1回だけ。止まっても同じ', () => {
  const { g, P: [p] } = table(3); put(g, p, 6); const m = p.money;
  spin(g, p, 6); until(g, () => g.event && g.event.kind === 'allowance');
  assert.equal(p.money, m + 12000); assert.equal(p.tileId, at(12)); assert.equal(g.stage, 'event');
  g.ack(p.id, false, g.event.id); until(g, () => g.stage === 'mini'); assert.equal(p.money, m + 12000);
  const b = table(2), q = b.P[0]; put(b.g, q, 20); q.done['settle:' + at(20)] = true; spin(b.g, q, 5); until(b.g, () => b.g.event && b.g.event.kind === 'allowance'); assert.equal(q.money, 5000 + 10000);
  settle(b.g, q.id); assert.equal(q.money, 15000); assert.equal(b.g.allow(q, b.g.tile(at(25)), 5), 0);
});

test('強制停止：#51・#80・#110で必ず止まり、余った出目は消える。通過する#20・#40では止まらない', () => {
  assert.equal(board.plan(at(48), 10, {}).length, 3); assert.equal(board.plan(at(75), 10, {}).length, 5); assert.equal(board.plan(at(104), 10, {}).length, 6);
  assert.equal(board.plan(at(15), 10, {}).length, 10); assert.equal(board.plan(at(35), 10, {}).length, 10);
});

test('給料：就職のあと、自分の番の3・6・9回目のはじめに1回ずつ。4回目はない', () => {
  const { g, P: [p, q] } = table(2); put(g, p, 48); spin(g, p, 9); until(g, () => g.prompt && g.prompt.name === 'job');
  assert.equal(p.tileId, at(51)); assert.equal(new Set(g.prompt.data.candidates).size, 3);
  assert.equal(g.doSpin(p.id, false), false);
  pickKey(g, () => true); assert.equal(p.adultTurn, 0); assert.equal(p.salaryPaid, 0);
  const paid = [];
  for (let k = 1; k <= 12; k++) {
    settle(g, g.currentId); put(g, q, 30); put(g, p, 52);
    while (g.currentId === q.id) g.nextTurn(), settle(g, q.id === g.currentId ? 'none' : 'none');
    assert.equal(p.adultTurn, k); if (p.salaryPaid > paid.length) paid.push(k);
    if (g.mods.begin) { for (let i = 0; i < 20 && g.mods.begin; i++) { if (g.stage === 'choice') pickKey(g, (o) => ['keep'].includes(o.key)); else g.advance(); } }
    assert.equal(g.stage, 'await_spin'); assert.equal(g.pending.purpose, 'move');
    g.mods.declined = true; g.nextTurn(); if (g.currentId === q.id) { g.nextTurn(); }
  }
  assert.deepEqual(paid, [3, 6, 9]); assert.equal(p.salaryPaid, 3); assert.equal(p.stage, 3); assert.equal(p.reviews.length, 1);
  assert.deepEqual(['S1', 'S2', 'S3', 'S4'].map((k) => !!p.done['pay:' + k]), [true, true, true, false]);
});

test('カード：予約・数字・税・泥棒・交換。やめたら減らず、1つの番に1枚', () => {
  const { g, P: [p, q, r] } = table(4);
  let c = card(g, p, 'C04'); assert.ok(g.useCard(p.id, c.iid)); assert.equal(g.secret.use.card, '指定進行カード'); assert.ok(!JSON.stringify(g.snapshot()).includes('指定進行'));
  pickKey(g, (o) => o.key === 'back'); assert.equal(p.hand.length, 1); assert.equal(g.stage, 'await_spin');
  q.money = 9000; r.money = 9000; g.players.get('player03').money = 100; const tax = card(g, p, 'C07');
  g.useCard(p.id, tax.iid); assert.equal(g.prompt.priv.length, 2); pickKey(g, (o) => o.key === 'p:' + r.id); assert.equal(r.money, 4000); assert.equal(p.money, 10000);
  assert.equal(g.useCard(p.id, c.iid), false, '1つの番に2枚は使えない');
  g.turnId += 100; const st = card(g, p, 'C08'), x = card(g, q, 'C10'); g.useCard(p.id, st.iid); pickKey(g, (o) => o.key === 'p:' + q.id); assert.equal(q.hand.length, 0); assert.ok(p.hand.some((h) => h.iid === x.iid));
  g.turnId += 100; const tr = card(g, p, 'C14'), y = card(g, q, 'C12'); p.hand = [tr, x]; g.useCard(p.id, tr.iid); pickKey(g, (o) => o.key === 'o:' + x.iid); pickKey(g, (o) => o.key === 'p:' + q.id);
  assert.deepEqual([p.hand[0].iid, q.hand[0].iid, p.hand.length, q.hand.length], [y.iid, x.iid, 1, 1]);
  assert.equal(g.useCard(p.id, 'nai'), false); assert.equal(g.useCard(q.id, x.iid), false);
  g.turnId += 100; p.money = 1e6; assert.equal(g.cardState(p, y).usable, false, '大逆転は下から3人だけ'); p.money = 0; assert.ok(g.useCard(p.id, y.iid)); assert.equal(p.money, R.comeback);
  g.turnId += 100; const dbl = card(g, p, 'C01'); g.useCard(p.id, dbl.iid); g.turnId += 100; assert.equal(g.cardState(p, card(g, p, 'C01')).usable, false); p.hand = [];
  put(g, p, 60); spin(g, p, 1); const m = p.money; until(g, () => g.event && g.event.delta); assert.equal(p.money, m + 30000); assert.equal(p.reserve.double, false);
});

test('カウンター：効果だけが消え、両方のカードが減る。持っていない人には聞かない', () => {
  const { g, P: [p, q] } = table(3); q.money = 20000; const a = card(g, p, 'C07'), b = card(g, q, 'C09');
  g.useCard(p.id, a.iid); assert.equal(g.prompt.name, 'counter'); assert.equal(g.prompt.actorId, q.id); assert.equal(g.choose(p.id, false, 'counter'), false); assert.equal(g.choose('player02', false, 'no'), false);
  assert.ok(!JSON.stringify(g.snapshot()).includes('カウンターカード')); pickKey(g, (o) => o.key === 'counter');
  assert.deepEqual([p.hand.length, q.hand.length, q.money, p.money, g.stage], [0, 0, 20000, 5000, 'await_spin']); assert.ok(b);
});

test('位置交換：同じ区間だけ。飛びこえたお小遣いは1〜10を引いて1回だけ。着地の出来事は起きない', () => {
  const { g, P: [p, q, r] } = table(3); put(g, p, 22); put(g, q, 30); put(g, r, 45); q.done['allow:' + at(25)] = true;
  const c = card(g, p, 'C05'); assert.deepEqual(g.targets(p, 'C05'), [q.id]); g.useCard(p.id, c.iid); const m = p.money, n = q.money; pickKey(g, (o) => o.key === 'p:' + q.id);
  assert.deepEqual([p.tileId, q.tileId, g.stage], [at(30), at(22), 'await_spin']); assert.ok(p.money > m && (p.money - m) % 2000 === 0 && p.money - m <= 20000); assert.equal(q.money, n);
  assert.equal(g.targets(r, 'C05').length, 0);
});

test('出費：保険 → 免除 → 身代わり（相手は所持金まで）。足りなければ約束手形', () => {
  let { g, P: [p, q] } = table(3); p.insurance.auto = 'active'; put(g, p, 68); spin(g, p, 1); until(g, () => g.event && g.event.kind === 'accident'); assert.equal(p.money, 5000 - 3800); assert.equal(p.insurance.auto, 'used');
  ({ g, P: [p, q] } = table(3)); card(g, p, 'C02'); p.usedCardTurn = g.turnId; put(g, p, 77); spin(g, p, 1); until(g, () => g.prompt && g.prompt.name === 'loss'); pickKey(g, (o) => o.key === 'free'); assert.equal(p.money, 5000); assert.equal(p.hand.length, 0);
  ({ g, P: [p, q] } = table(3)); card(g, p, 'C13'); q.money = 1000; put(g, p, 77); spin(g, p, 1); until(g, () => g.prompt && g.prompt.name === 'loss'); pickKey(g, (o) => o.key === 'proxy'); pickKey(g, (o) => o.key === 'back'); assert.equal(g.prompt.name, 'loss'); pickKey(g, (o) => o.key === 'proxy'); pickKey(g, (o) => o.key === 'p:' + q.id);
  assert.equal(q.money, 0); assert.equal(q.debts.length, 0); assert.equal(p.money, 500); assert.equal(g.debtOf(p), 2200); // 7,500−1,000＝6,500。5,000では足りず、手形2枚
});

test('全員参加のマスは部屋で1回だけ。2人目は「開催済み」で、すぐ次へ', () => {
  const { g, P: [p, q] } = table(3); put(g, p, 2); spin(g, p, 1); until(g, () => g.stage === 'mini'); assert.equal(g.held[at(3)], 'ACTIVE');
  g.miniHost({ id: g.mini.id, act: 'cancel' }); assert.equal(g.held[at(3)], 'SKIPPED'); g.miniHost({ id: g.mini.id, act: 'next' }); assert.equal(g.currentId, q.id);
  put(g, q, 2); spin(g, q, 1); until(g, () => g.event && g.event.text === '開催済み'); assert.equal(g.mini, null);
});

test('対戦：秘密の手は出そろうまで見せない。負けた人の所持金までしか動かない。借金は増えない', () => {
  const { g, P: [p, q, r] } = table(4); put(g, p, 4); spin(g, p, 1); until(g, () => g.stage === 'mini'); const id = g.mini.id, inp = (x, k, v, n) => g.miniInput(x.id, { id, round: n || g.mini.round, k, v });
  assert.equal(inp(q, 'pick', [r.id]), false); assert.equal(inp(p, 'pick', [p.id]), false); assert.equal(inp(p, 'pick', [q.id, r.id]), false); assert.ok(inp(p, 'pick', [q.id])); assert.ok(inp(q, 'pass')); assert.equal(g.mini.phase, 'pick'); assert.deepEqual(g.duelCands(g.mini).includes(q.id), false);
  assert.ok(inp(p, 'pick', [r.id])); assert.ok(inp(r, 'join')); r.money = 1800;
  for (let k = 0; k < 2; k++) { const n = g.mini.round; assert.ok(inp(p, 'v', 'g')); assert.equal(inp(p, 'v', 'p'), false, '出し直しはできない'); assert.equal(g.snapshot().mini.reveal, null); assert.equal(g.me(r.id).mini.value, null); assert.equal(inp(q, 'v', 'g'), false); assert.ok(inp(r, 'v', 'c')); assert.equal(inp(r, 'v', 'c', n), false); if (!k) until(g, () => g.mini.phase === 'play'); }
  assert.deepEqual(g.mini.result.win, [p.id]); assert.deepEqual([p.money, r.money, r.debts.length], [6800, 0, 0]);
});

test('トーク：中央値で決まり、割れたら低い方。だれの評価かは出さない', () => {
  const { g, P } = table(5), p = P[0]; put(g, p, 76); spin(g, p, 1); until(g, () => g.stage === 'mini'); const id = g.mini.id;
  g.miniInput(p.id, { id, k: 'done' }); assert.equal(g.miniInput(p.id, { id, round: g.mini.round, k: 'v', v: '4' }), false);
  ['4', '4', '1', '2'].forEach((v, i) => assert.ok(g.miniInput(P[i + 1].id, { id, round: g.mini.round, k: 'v', v }))); assert.equal(p.money, 5000 + 2500); assert.equal(g.snapshot().mini.reveal, null);
});

test('人生逆転：はじまったときの所持金が下から3人。同じ額は参加順', () => {
  const { g, P } = table(5); P[4].money = 100; P.slice(0, 4).forEach((p) => { p.money = 7000; }); put(g, P[0], 108); spin(g, P[0], 1); until(g, () => g.stage === 'mini'); assert.deepEqual(g.mini.ids, [P[4].id, P[0].id, P[1].id]); assert.equal(g.mini.prize, 10000);
});

test('時間制限：ふだんは「なし」で、全員がゴールするまで続く。選べば、その分数で終わる。復元しても変わらない', () => {
  const { g, P } = table(3); assert.equal(g.limitMin, 0); assert.equal(g.endsAt, null); assert.equal(g.snapshot().endsAt, null);
  g.vt += 48 * 3600000; assert.equal(g.expired(), false); assert.equal(g.phase, 'playing'); assert.equal(g.doSpin(P[0].id, false), true);
  assert.ok(g.restore(JSON.parse(JSON.stringify(g.snapshot())))); assert.equal(g.endsAt, null); assert.equal(g.limitMin, 0); assert.equal(g.phase, 'playing');
  g.reset(); assert.ok(g.start({ minutes: 90 })); assert.equal(g.limitMin, 90); assert.equal(g.endsAt - g.startedAt, 90 * 60000);
  g.reset(); assert.ok(g.start({ minutes: 7 })); assert.equal(g.limitMin, 0); assert.equal(g.endsAt, null);
});

test('時間切れ：所持金だけで順位。途中の競技・選択は取り消し、同額は同率', () => {
  const { g, P } = table(4, 9); P[0].money = 8000; P[1].money = 8000; P[2].money = 100; P[2].properties.primary = { id: 'koshigoe-0', slot: 'primary', type: 'house', base: 90000, price: 1, pricePaid: 1, maintenance: 1, name: 'x', place: 'x', sold: false, appraisal: null };
  put(g, P[0], 2); spin(g, P[0], 1); until(g, () => g.stage === 'mini'); const id = g.mini.id; g.miniInput(P[0].id, { id, round: 1, k: 'v', v: 'g' });
  g.endsAt = g.vt + 90 * 60000; g.vt = g.endsAt; assert.equal(g.miniInput(P[1].id, { id, round: 1, k: 'v', v: 'c' }), false); assert.equal(g.phase, 'over'); assert.equal(g.endReason, 'time');
  assert.deepEqual(g.ranking.map((r) => [r.id, r.rank]), [[P[0].id, 1], [P[1].id, 1], [P[3].id, 3], [P[2].id, 4]]); assert.equal(g.held[at(3)], 'SKIPPED'); assert.equal(g.doSpin(P[0].id, false), false);
  assert.equal(g.useCard(P[0].id, 'x'), false);
});

test('退出：順番・競技・順位から外れ、同じゲームには戻れない。準備中なら戻れる', () => {
  const { g, P: [p, q, r] } = table(4); assert.ok(g.leave(q.id).ok); assert.ok(g.leave(q.id).already); assert.equal(g.order.length, 3); assert.equal(g.addPlayer(q.id, 'Q').ok, false); assert.equal(g.setConnected(q.id, true), false); assert.ok(g.players.has(q.id));
  put(g, p, 2); spin(g, p, 1); until(g, () => g.stage === 'mini'); g.leave(p.id); assert.equal(g.stage, 'mini'); assert.ok(!g.mini.ids.includes(p.id));
  g.miniHost({ id: g.mini.id, act: 'cancel' }); g.miniHost({ id: g.mini.id, act: 'next' }); assert.equal(g.currentId, r.id, '抜けた人の次の番から続く'); assert.equal(g.held[at(3)], 'SKIPPED');
  g.leave(r.id); assert.equal(g.currentId, 'player03'); g.leave('player03'); assert.equal(g.phase, 'over'); assert.deepEqual(g.ranking, []);
  g.reset(); assert.ok(g.addPlayer(q.id, 'Q').ok); assert.ok(g.leave(q.id).ok); assert.ok(g.addPlayer(q.id, 'Q').ok);
});
