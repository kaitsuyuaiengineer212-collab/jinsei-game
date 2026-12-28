'use strict';
/*
 * 86マス盤面（kamakura-86-v4）の単体テスト：経路、自宅＋別荘、点検・保険、ゴールの査定と精算、家族、保存と復元
 *   node test/estate.test.js
 */
const assert = require('assert');
const { loadBoards, validateBoard, allPaths } = require('../src/game/graphBoard.js');
const { EstateGame } = require('../src/game/estateGame.js');
const { AssetGame } = require('../src/game/assetGame.js');
const { bandOf } = require('../src/game/lifeGame.js');
const { build, NEW } = require('../tools/make-v4.js');
const { CONFIG } = require('../public/shared/board.js');
const vault = require('../src/game/stateVault.js');

const boards = loadBoards(), board = boards.get('kamakura-86-v4'), old = boards.get('kamakura-82-v3'), D = board.def, clone = (o) => JSON.parse(JSON.stringify(o));
const L = (id) => D.estate.listings.find((x) => x.id === id), HP = D.housing.prices;
let n = 0;
function test(name, fn) { try { fn(); n++; console.log('  ✔ ' + name); } catch (e) { console.error('  ✘ ' + name); throw e; } }
function seeded(seed) { let a = seed >>> 0; return (m) => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) % m + 1; }; }
function wire(g, seed) {
  g.rng = seeded(seed || 1);
  g.later = (ms, fn) => { g.clearTimer(); g.job_ = fn; };
  const base = g.clearTimer.bind(g);
  g.clearTimer = () => { base(); g.job_ = null; };
  // 時間切れ：つながっている間は数えない。切れてからだけ数え、過ぎたら既定の選択になる
  g.timeout = () => { const a = g.prompt.actorId; assert(!g.job_ && !g.event.timeoutMs, 'つながっている間は待つ'); g.setConnected(a, false); assert(g.job_ && g.event.timeoutMs, '切れたら数え始める'); g.setConnected(a, true); assert(!g.job_ && !g.event.timeoutMs, '戻ったら数えるのをやめる'); g.setConnected(a, false); g.tick(); g.setConnected(a, true); };
  g.tick = () => { const f = g.job_; g.job_ = null; if (!f) return false; f(); return true; };
  g.run = (stop) => { let k = 0; while (g.job_ && !(stop && stop(g))) { if (g.stage === 'choice') break; g.tick(); if (++k > 900) throw new Error('止まらない'); } };
  return g;
}
function make(names = ['A'], seed) {
  const g = wire(new EstateGame('TEST', board, () => {}), seed);
  g.P = names.map((x) => { g.addPlayer('player_' + x, x); g.setConnected('player_' + x, true); return g.players.get('player_' + x); });
  g.start(); g.P.forEach((p) => { p.hand = []; });
  return g;
}
const rolls = (g, list) => { const base = g.rng, q = list.slice(); g.rng = (m) => (m === 10 && q.length ? q.shift() : base(m)); };
function put(g, p, tileId, o = {}) {
  p.tileId = tileId; p.forkChoices = Object.assign({ T13: 'T14', T36: 'T37' }, o.fork); p.progress = board.progressOf(tileId, p.forkChoices);
  if (!p.job && o.job !== null) g.setJob(p, o.job || 'J02');
  Object.assign(p, o.set || {});
}
const spin = (g, p, steps, dice, stop) => { g.testSpin = () => steps; rolls(g, dice || []); assert(g.doSpin(p.id, false)); g.testSpin = null; g.run(stop); };
const pick = (g, p, key, stop) => { const r = g.choose(p.id, false, key, g.event && g.event.id); if (r) g.run(stop); return r; };
const pickOne = (g, p, key) => g.choose(p.id, false, key, g.event && g.event.id);
const card = (g, p, type) => { const c = { iid: 'c' + g.nid(), type }; p.hand.push(c); return c; };
// 購入の手順を通さずに持たせる（点検や査定だけを確かめるとき）
function give(g, p, id, grade) {
  const l = D.estate.listings.find((x) => id.startsWith(x.id + '-')), r = id.split('-')[0], v = l ? { price: l.purchase, maintenance: l.maintenance, base: l.base } : g.houseTerms(r, grade || 'compact'), slot = l ? l.slot : 'primary';
  p.properties[slot] = Object.assign({ id, slot, type: l ? l.type : 'house', name: id, place: r, regionId: r, gradeId: l ? undefined : grade || 'compact', wall: 'ivory', roof: 'charcoal', pricePaid: v.price, sold: false, appraisal: null }, v);
  p.done['buy:' + slot] = true;
}
const goal = (g, p, dice) => { put(g, p, 'T70'); spin(g, p, 1, dice, (x) => x.waitingAppraisal() || x.stage === 'event'); };
const roll = (g, p, v) => { rolls(g, [v]); assert(g.doSpin(p.id, false)); g.tick(); };
const other = (g, p) => { g.run((x) => x.stage === 'await_spin' && x.currentId !== p.id); };

console.log('— 盤面 —');
test('盤面ファイルは生成スクリプトの結果と一致し、検証を通る。旧82マスの盤面は変わらない', () => {
  assert.deepStrictEqual(clone(D), clone(build())); assert.deepStrictEqual(validateBoard(D), []); assert.deepStrictEqual(validateBoard(old.def), []);
  assert.strictEqual(D.startMoney, 5000); assert.strictEqual(D.boardVersion, 4); assert.strictEqual(D.currency, 'USD'); assert(!old.def.estate && !old.def.family);
});
test('86マス・4経路・各76歩。新しい4マスは全経路にあり、除くと旧4経路と一致', () => {
  const v = allPaths(D), ids = new Set(NEW.map((x) => x[0]));
  assert.strictEqual(D.tiles.length, 86); assert.deepStrictEqual(v.map((p) => p.length - 1), [76, 76, 76, 76]);
  assert.deepStrictEqual(v.map((p) => p.filter((i) => !ids.has(i))), allPaths(old.def)); for (const p of v) for (const i of ids) assert(p.includes(i));
  for (const z of D.zones) assert(z.tileIds.every((i) => board.tile(i).zone === z.id)); assert.strictEqual(D.zones.reduce((s, z) => s + z.tileIds.length, 0), 86);
  for (const [id, a, b] of NEW) { assert(board.tile(a).next.includes(id)); assert.deepStrictEqual(board.tile(id).next, [b]); }
});
test('既存82マスの内容・職業・カード・資産の定義は同じ（変わるのは T47 の説明と T56 の別荘の機会だけ）', () => {
  for (const t of old.def.tiles) {
    const a = clone(t.event), b = clone(board.tile(t.id).event);
    if (t.id === 'T56') { assert.strictEqual(b.villaOffer, true); delete b.villaOffer; }
    if (t.id === 'T47') { delete a.tileLabel; delete b.tileLabel; }
    assert.deepStrictEqual(b, a, t.id);
  }
  for (const k of ['jobs', 'cards', 'career', 'assets', 'finishBonus', 'startMoney']) assert.deepStrictEqual(D[k], old.def[k], k);
  assert.deepStrictEqual(D.housing.prices, HP); assert.strictEqual(D.tiles.filter((t) => t.event.type === 'pay').length, 7);
});
test('まちがった定義は検証で落ちる', () => {
  const bad = (fn, re) => { const d = clone(D); fn(d); const e = validateBoard(d); assert(e.some((x) => re.test(x)), re + ' ← ' + e); };
  bad((d) => { d.estate.appraisal.table[0][1] = 80; }, /期待値/); bad((d) => { d.estate.listings[1].units = 0; }, /項目が不正/); bad((d) => { delete d.tiles.find((t) => t.id === 'T56').event.villaOffer; }, /別荘を買えるマス/);
  bad((d) => { d.tiles.find((t) => t.id === 'T84').event.step = 'kids'; }, /4マス/); bad((d) => { d.tiles.find((t) => t.id === 'T82').event.stop = true; }, /通過/);
});

console.log('— 給与の表示と計算 —');
test('変動給：出目1・3・4・7・8・10の境界で、表と同じ額が支払われる（昇給・段階込み）', () => {
  for (const [r, k] of [[1, 0], [3, 0], [4, 1], [7, 1], [8, 2], [10, 2]]) {
    assert.strictEqual(bandOf(r), k);
    const g = make(), [p] = g.P, j = D.jobs.find((x) => x.payType === 'variable' && !['retryPay', 'payRoll', 'everyPay', 'linkPay', 'allowance'].includes(x.ability.id));
    put(g, p, 'T63', { job: j.id, set: { stage: 3, raise: { promo: 200, common: 0 } } });
    const show = g.salaryView(p).bands[k], m = p.money; spin(g, p, 1, [r], (x) => x.stage === 'event');
    assert.strictEqual(p.money - m, show); assert.strictEqual(p.lastPay.normal, show); assert.strictEqual(show, j.payBands[k] + 500);
  }
});

console.log('— 自宅（T47） —');
const at47 = (money, names) => { const g = make(names), [p] = g.P; put(g, p, 'T46', { set: { money } }); spin(g, p, 1); assert.strictEqual(g.event.detail.step, 'kind'); return [g, p]; };
test('一戸建て：種類→街→大きさ→色→購入。査定範囲を示し、固定の売値は出さない', () => {
  const [g, p] = at47(20000);
  assert(pick(g, p, 'k:house')); assert(pick(g, p, 'r:yama')); assert(pick(g, p, 'g:standard'));
  const q = g.event.detail.quote; assert.deepStrictEqual([q.price, q.base, q.low, q.high, q.checks, q.upkeep, q.balance], [15000, 17500, 12250, 22750, 2, 1200, 5000]);
  assert(!/売却 \$|損益/.test(JSON.stringify(g.event)));
  const id = g.event.id; assert(pick(g, p, 'c:sage:slate')); assert.strictEqual(g.event.id, id);
  assert(pickOne(g, p, 'buy')); assert.strictEqual(p.money, 5000); assert.strictEqual(p.house, null);
  assert.deepStrictEqual([p.properties.primary.id, p.properties.primary.wall, p.properties.primary.roof, p.properties.villa], ['yama-0', 'sage', 'slate', null]);
  assert.strictEqual(g.snapshot().players[0].house.plotId, 'yama-0');
});
test('マンション：空いている住戸をサーバーが割り当て、8人まで買える。9件目は売り切れ', () => {
  const names = 'ABCDEFGH'.split(''), g = make(names);
  g.P.forEach((p, i) => { g.beginTurn(p.id); put(g, p, 'T46', { set: { money: 9000 } }); spin(g, p, 1); assert(pick(g, p, 'k:condo')); assert.strictEqual(g.event.detail.left, 8 - i); assert(pickOne(g, p, 'buy')); assert.strictEqual(p.money, 0); });
  assert.deepStrictEqual(g.P.map((p) => p.properties.primary.id), [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 'condo-' + k)); assert.strictEqual(g.snapshot().estate.left.condo, 0); assert.strictEqual(g.snapshot().players[0].house, null);
  assert.strictEqual(g.freeUnits('condo').length, 0); g.P[0].properties.primary.sold = true; assert.strictEqual(g.freeUnits('condo').length, 0, '売却後も空きに戻さない');
});
test('資金不足では買えない。見送り・選び直しができる。購入は二度起きない', () => {
  let [g, p] = at47(8500); assert(!pick(g, p, 'k:condo')); assert(pick(g, p, 'k:house')); assert(!pick(g, p, 'r:west')); assert(pick(g, p, 'r:tebiro')); assert(!pick(g, p, 'g:premium')); assert(pick(g, p, 'back')); assert.strictEqual(g.event.detail.step, 'region'); assert(pick(g, p, 'back')); assert.strictEqual(g.event.detail.step, 'kind'); assert(g.choose(p.id, false, 'skip', g.event.id)); assert.strictEqual(p.money, 8500); assert.strictEqual(p.properties.primary, null);
  [g, p] = at47(30000); assert(pick(g, p, 'k:condo')); const id = g.event.id; assert(g.choose(p.id, false, 'buy', id)); assert(!g.choose(p.id, false, 'buy', id)); assert.strictEqual(p.money, 21000);
  assert.strictEqual(g.buy(p, { id: 'west-0', slot: 'primary', name: 'x' }, g.houseTerms('west', 'compact'), 'house', null), false); assert.strictEqual(p.money, 21000, '自宅は1件まで');
});
test('新生活応援券：$800引きは1回だけ。足りない人も券があれば買える', () => {
  const [g, p] = at47(8300), c = card(g, p, 'C11'); g.houseRegion(p);
  assert(!g.event.options.find((o) => o.key === 'k:condo').disabled === false); assert(g.choose(p.id, false, 'k:condo', g.event.id)); assert(g.choose(p.id, false, 'buy:' + c.iid, g.event.id));
  assert.strictEqual(p.money, 100); assert.strictEqual(p.properties.primary.pricePaid, 8200); assert.strictEqual(p.hand.length, 0); assert.strictEqual(g.usedCard, undefined);
});

console.log('— 別荘（T56 の給料のあと） —');
const to56 = (o, steps, names) => { const g = make(names), [p] = g.P; put(g, p, 'T78', { job: 'J02', set: Object.assign({ money: 20000 }, o) }); spin(g, p, steps); return [g, p]; };
test('通過：給料→返済→別荘→火災保険→家族マス→残りの移動、の順で1回ずつ', () => {
  const [g, p] = to56({ debts: [{ id: 1, tileId: 'T49', principal: 1000, face: 1100, paid: false }] }, 4), pay = p.lastPay.total;
  assert.strictEqual(g.prompt.name, 'villa'); assert.strictEqual(p.stage, 3); assert(p.debts[0].paid); assert.strictEqual(p.money, 20000 + pay - 1100); assert.strictEqual(g.event.detail.pay, pay);
  assert(pick(g, p, 'v:coast')); const q = g.event.detail.quote; assert.deepStrictEqual([q.price, q.base, q.low, q.high, q.checks, q.upkeep], [10000, 11600, 4640, 18560, 1, 500]);
  const id = g.event.id; assert(pick(g, p, 'u:coast-1')); assert.strictEqual(g.event.id, id); assert(pickOne(g, p, 'buy')); assert.strictEqual(p.properties.villa.id, 'coast-1'); assert.strictEqual(g.event.kind, 'estateDone');
  const m = p.money; assert.strictEqual(m, 20000 + pay - 1100 - 10000); assert(!g.choose(p.id, false, 'buy', id));
  g.tick(); assert.strictEqual(g.prompt.name, 'insurance'); assert.deepStrictEqual(g.event.detail.offers.map((x) => x.id), ['fire']); assert(pick(g, p, 'ins:fire')); assert.strictEqual(p.money, m - 400);
  assert.strictEqual(p.tileId, 'T85'); assert.strictEqual(g.prompt.name, 'family'); assert(pickOne(g, p, 'no')); g.run((x) => x.currentId !== p.id || x.stage === 'await_spin'); assert.strictEqual(p.tileId, 'T58');
  assert.strictEqual(p.payNo, 1);
});
test('着地：給料も別荘も1回だけ。見送っても安全に進み、給料の表示に購入額や保険料は混ざらない', () => {
  let [g, p] = to56({}, 1); assert.strictEqual(g.prompt.name, 'villa'); assert(pickOne(g, p, 'skip')); g.run((x) => x.stage === 'event'); assert.strictEqual(g.event.delta, p.lastPay.total); assert.strictEqual(p.money, 20000 + p.lastPay.total); assert.strictEqual(p.payNo, 1);
  [g, p] = to56({}, 1); pick(g, p, 'v:hill'); assert(pickOne(g, p, 'buy')); g.tick(); assert(pickOne(g, p, 'ins:fire')); g.run((x) => x.stage === 'event'); assert.strictEqual(g.event.delta, p.lastPay.total); assert.strictEqual(p.money, 20000 + p.lastPay.total - 12000 - 400);
});
test('自宅がなくても別荘だけ買える。自宅＋別荘も持てる。2件目の別荘は出ない', () => {
  const [g, p] = to56({}, 1); assert.strictEqual(p.properties.primary, null); pick(g, p, 'v:hill'); assert(pickOne(g, p, 'buy')); assert.strictEqual(g.owned(p).length, 1);
  const h = make(), [q] = h.P; give(h, q, 'condo-0'); give(h, q, 'coast-0'); put(h, q, 'T78', { set: { money: 50000 } }); spin(h, q, 1, [], (x) => x.stage === 'event'); assert.strictEqual(h.event.kind, 'pay' in h.event ? h.event.kind : h.event.kind); assert.notStrictEqual(h.prompt && h.prompt.name, 'villa');
});
test('在庫：売れた棟は選べず、2棟とも売れたら買えない。全部売り切れ・所持金不足なら止まらず通過', () => {
  let g = make(['A', 'B', 'C', 'D', 'E']), P = g.P; give(g, P[1], 'coast-0'); put(g, P[0], 'T78', { set: { money: 40000 } }); spin(g, P[0], 1); pick(g, P[0], 'v:coast'); assert(!pick(g, P[0], 'u:coast-0')); assert.strictEqual(g.event.detail.unit, 'coast-1');
  give(g, P[2], 'coast-1'); assert.strictEqual(pickOne(g, P[0], 'buy'), false, '選んでいる間に売れたら成立しない'); assert.strictEqual(P[0].properties.villa, null); assert(P[0].money >= 40000);
  assert(pickOne(g, P[0], 'back')); assert(g.event.options.find((o) => o.key === 'v:coast').disabled); assert(pickOne(g, P[0], 'skip'));
  g = make(['A', 'B', 'C', 'D', 'E']); P = g.P; ['coast-0', 'coast-1', 'hill-0', 'hill-1'].forEach((id, i) => give(g, P[i + 1], id)); put(g, P[0], 'T78', { set: { money: 40000 } }); spin(g, P[0], 1, [], (x) => x.stage === 'event'); assert.strictEqual(g.event.delta, P[0].lastPay.total);
  g = make(); P = g.P; put(g, P[0], 'T78', { set: { money: 1000 } }); spin(g, P[0], 1, [], (x) => x.stage === 'event'); assert(P[0].notes.some((x) => /別荘は見送り/.test(x.title)));
});
test('時間切れは見送りになり、移動の続きへ戻る', () => { const [g, p] = to56({}, 3); assert.strictEqual(g.prompt.name, 'villa'); g.timeout(); g.run((x) => x.stage === 'choice'); assert.strictEqual(p.properties.villa, null); assert.strictEqual(p.tileId, 'T85'); g.timeout(); g.run((x) => x.stage === 'await_spin'); assert.strictEqual(p.tileId, 'T57'); assert.strictEqual(p.family.kids, 0); });
test('買い物カードの死に札：自宅・別荘のどちらかを買える間は出る。点検割引は点検が残る間だけ', () => {
  const g = make(), [p] = g.P, dead = (t, f) => { put(g, p, t); p.properties = { primary: null, villa: null }; if (f) f(); return g.deadCards(p); };
  assert(!dead('T40').C11); assert(!dead('T47').C11, '別荘の機会が残る'); assert(dead('T56').C11); assert(dead('T47', () => give(g, p, 'coast-0')).C11); assert(!dead('T47', () => give(g, p, 'condo-0')).C11);
  assert(!dead('T47').C05, '別荘を買えば点検がある'); assert(dead('T56').C05); assert(!dead('T56', () => give(g, p, 'coast-0')).C05); assert(dead('T62', () => give(g, p, 'coast-0')).C05);
});

console.log('— 点検・火災保険 —');
test('点検は持っている物件の合計を1回だけ。買う前の分は請求しない', () => {
  let g = make(), [p] = g.P; give(g, p, 'west-0', 'premium'); put(g, p, 'T53', { set: { money: 5000 } }); spin(g, p, 1, [], (x) => x.stage === 'event'); assert.strictEqual(p.money, 4100);
  give(g, p, 'hill-0'); assert.strictEqual(g.dueOf(p), 1500); g.beginTurn(p.id); put(g, p, 'T61'); spin(g, p, 1, [], (x) => x.stage === 'event'); assert.strictEqual(p.money, 4100 - 900 - 600); assert.strictEqual(g.event.delta, -1500); assert.strictEqual(g.dueOf(p), 0);
  assert.strictEqual(g.payMaint(p, board.tile('T62'), { sum: 0 }, 0), undefined); assert.strictEqual(p.money, 2600, '二重に払わない');
});
test('点検割引カードは合計から1回だけ最大$400。足りなければ約束手形', () => {
  const g = make(), [p] = g.P; give(g, p, 'condo-0'); give(g, p, 'coast-0'); const c = card(g, p, 'C05'); put(g, p, 'T61', { set: { money: 300 } }); spin(g, p, 1); assert.strictEqual(g.prompt.name, 'maintCard'); assert(pickOne(g, p, 'card:' + c.iid)); g.run((x) => x.stage === 'event');
  assert.strictEqual(p.debts.length, 1); assert.strictEqual(p.money, 300 + 1000 - 500); assert.strictEqual(p.hand.length, 0);
});
test('住宅の事故は1人1回・1件分。自宅を優先し、別荘だけなら別荘。未所有は対象外。保険は1回で消える', () => {
  const run = (ids, ins) => { const g = make(), [p] = g.P; ids.forEach((i) => give(g, p, i)); if (ins) p.insurance.fire = 'active'; put(g, p, 'T59', { set: { money: 9000 } }); spin(g, p, 1, [1], (x) => x.stage === 'event'); return [g, p]; };
  let [g, p] = run(['condo-0', 'coast-0']); assert.strictEqual(p.money, 7200); assert(/自宅/.test(g.event.text));
  [g, p] = run(['coast-0'], true); assert.strictEqual(p.money, 9000 - 360); assert(/別荘/.test(g.event.text)); assert.strictEqual(p.insurance.fire, 'used'); [g, p] = run([]); assert.strictEqual(p.money, 9000);
});

console.log('— ゴールの査定と精算 —');
test('査定の表：3種類×出目1〜10が仕様どおりで、四捨五入の整数になる', () => {
  const g = make(), want = { condo: [85, 95, 95, 100, 100, 100, 100, 105, 105, 115], house: [70, 85, 85, 100, 100, 100, 100, 115, 115, 130], villa: [40, 75, 75, 100, 100, 100, 100, 125, 125, 160] };
  for (const ty of Object.keys(want)) { for (let r = 1; r <= 10; r++) assert.strictEqual(g.pctOf(ty, r), want[ty][r - 1]); assert.strictEqual(want[ty].reduce((a, b) => a + b), 1000); }
  assert.deepStrictEqual([g.valueOf(20600, 40), g.valueOf(20600, 160), g.valueOf(10600, 85), g.valueOf(10600, 115), g.valueOf(17500, 70), g.valueOf(17500, 130)], [8240, 32960, 9010, 12190, 12250, 22750]);
});
test('物件なし：査定なしで、そのまま1回だけ精算', () => { const g = make(['A', 'B']), [p] = g.P; put(g, p, 'T70', { set: { money: 3000 } }); spin(g, p, 1, [], (x) => x.stage === 'event'); assert.strictEqual(g.event.kind, 'goal'); assert.strictEqual(p.money, 5000); assert(p.goaled); assert.deepStrictEqual(p.result.sales, []); g.landGoal(p); assert.strictEqual(p.money, 5000); });
test('物件2件：自宅→別荘の順に独立して回し、全部済んでから1回で精算', () => {
  const g = make(['A', 'B']), [p] = g.P; give(g, p, 'west-0', 'standard'); give(g, p, 'hill-1'); p.stock = { shares: 2, cost: 2000, realized: 0, trades: 2 }; p.treasures = [{ id: 'R08', tileId: 'T75' }]; p.debts = [{ id: 1, principal: 1000, face: 1100, paid: false }]; put(g, p, 'T70', { set: { money: 700 } });
  spin(g, p, 1, [], (x) => x.waitingAppraisal()); assert(!p.goaled); assert.strictEqual(p.finishOrder, 1); assert.strictEqual(g.event.detail.slot, 'primary'); assert.deepStrictEqual([g.event.detail.index, g.event.detail.count], [1, 2]);
  g.market.price = 1400; // 到着したあとの株価は関係ない
  roll(g, p, 10); assert.deepStrictEqual(p.properties.primary.appraisal, { roll: 10, pct: 130, value: 19890 }); assert.strictEqual(p.money, 700); assert(!p.goaled); g.tick();
  assert.strictEqual(g.event.detail.slot, 'villa'); roll(g, p, 1); assert.strictEqual(p.properties.villa.appraisal.value, 5640); g.tick(); assert.strictEqual(g.event.kind, 'goal');
  const r = p.result; assert.deepStrictEqual([r.cash, r.sale, r.treasure, r.stock, r.bonus, r.debt, r.total], [700, 25530, 2400, 2000, 2000, 1100, 700 + 25530 + 2400 + 2000 + 2000 - 1100]); assert.strictEqual(p.money, r.total); assert(p.goaled && p.properties.primary.sold && p.properties.villa.sold);
  g.settleGoal(p); assert.strictEqual(p.money, r.total, '二重に精算しない'); g.tick(); assert.strictEqual(g.currentId, g.P[1].id); g.market.price = 700; assert.strictEqual(g.assetsOf(p).estimate, r.total);
});
test('二重の操作・他人・古い画面の操作では引き直せない。カードや能力も効かない', () => {
  const g = make(['A', 'B']), [p, q] = g.P; give(g, p, 'coast-0'); goal(g, p); ['C01', 'C08', 'C10'].forEach((c) => card(g, p, c)); const ask = g.askId;
  assert(!g.doSpin(q.id, false)); assert(!g.doSpin(p.id, false, ask - 1)); for (const c of p.hand) assert(!g.useCard(p.id, c.iid)); rolls(g, [3, 10]); assert(g.doSpin(p.id, false, ask)); assert(!g.doSpin(p.id, false, ask)); assert(!g.doSpin(null, true, ask));
  assert.strictEqual(p.arrival.rolls.villa, 3); g.tick(); assert.strictEqual(p.properties.villa.appraisal.value, 8700); assert.strictEqual(g.stage, 'event'); g.resolveSpin(); assert.strictEqual(p.properties.villa.appraisal.value, 8700);
  const id = g.event.id; assert(g.ack(p.id, false, id)); assert(!g.ack(p.id, false, id)); assert.strictEqual(g.event.kind, 'goal'); assert.strictEqual(p.payNo, 0);
});
test('着順は到着した時点で決まり、査定の長さで変わらない。最終順位は精算額で決まる', () => {
  const g = make(['A', 'B']), [p, q] = g.P; give(g, p, 'hill-0'); goal(g, p); roll(g, p, 1); g.tick(); g.tick(); goal(g, q); q.money; g.run(); assert.deepStrictEqual([p.finishOrder, q.finishOrder, g.finishCount], [1, 2, 2]); assert.strictEqual(g.phase, 'over');
  assert.deepStrictEqual(g.ranking.map((r) => r.money), [p.money, q.money].sort((a, b) => b - a)); assert.strictEqual(g.snapshot().ranking.find((r) => r.id === p.id).result.sales[0].pct, 40);
});
test('本人の回線が切れたら、待ったあとサーバーが1回だけ代わりに回す。戻れば本人が回す。ホスト代理も1回', () => {
  let g = make(['A', 'B']), [p] = g.P; give(g, p, 'condo-3'); goal(g, p); assert(!g.job_); g.setConnected(p.id, false); assert.strictEqual(g.armed.name, 'appraisalAuto'); g.setConnected(p.id, true); assert(!g.armed); assert(!g.job_);
  g.setConnected(p.id, false); rolls(g, [10]); g.tick(); assert.strictEqual(g.stage, 'spinning'); g.setConnected(p.id, true); assert(g.job_, '回り始めたあとの復帰で止まらない'); g.tick(); assert.strictEqual(p.properties.primary.appraisal.value, 12190); g.run((x) => x.currentId !== p.id); assert(p.goaled); assert.strictEqual(p.money, p.result.total);
  g = make(['A', 'B']); [p] = g.P; give(g, p, 'condo-0'); goal(g, p); assert(g.doSpin(null, true)); assert(!g.doSpin(p.id, false)); g.tick(); assert(p.properties.primary.appraisal);
});

console.log('— 家族 —');
const fam = (g, p, from, key, set) => { g.beginTurn(p.id); put(g, p, from, { set: Object.assign({}, set) }); spin(g, p, 1, [], (x) => x.stage === 'choice' || x.stage === 'event'); if (key && g.stage === 'choice') { assert(pickOne(g, p, key)); g.run((x) => x.stage === 'event'); } };
test('出会い→交際→結婚→子ども。お金も給料も動かない。乗員は交際から1人、結婚では増えない', () => {
  const g = make(), [p] = g.P, m = p.money; fam(g, p, 'T22', 'yes'); assert.strictEqual(p.family.relationship, 'met'); assert(!g.fx.some((x) => x.type === 'family')); const who = p.family.partner; assert(who);
  fam(g, p, 'T32', 'yes'); assert.strictEqual(p.family.relationship, 'partner'); assert.strictEqual(p.family.partner, who); fam(g, p, 'T35', 'yes'); assert.strictEqual(p.family.relationship, 'married');
  const r = g.rng; g.rng = (k) => (k === 10 ? 2 : r(k)); fam(g, p, 'T56', 'yes'); assert.strictEqual(p.family.kids, 1); assert.strictEqual(p.money, m); assert.deepStrictEqual(g.fx.filter((x) => x.type === 'family').map((x) => x.join), ['partner', 'married', 'kids']); const v = g.snapshot().players[0]; assert.deepStrictEqual([v.married, v.kids], [true, 1]);
});
test('見送り・友人のまま・今の関係を続ける・ひとりでも子どもを迎えられる。1/10で2人', () => {
  let g = make(), [p] = g.P; fam(g, p, 'T22', 'no'); assert.strictEqual(p.family.relationship, 'single'); fam(g, p, 'T32', 'no'); fam(g, p, 'T35'); assert.strictEqual(g.stage, 'event', '結婚を強制しない'); g.rng = () => 1; fam(g, p, 'T56', 'yes'); assert.deepStrictEqual(p.family, { relationship: 'single', partner: null, kids: 2 });
  g = make(); [p] = g.P; fam(g, p, 'T22', 'yes'); fam(g, p, 'T32', 'no'); assert.strictEqual(p.family.relationship, 'met'); g = make(); [p] = g.P; fam(g, p, 'T32', 'yes'); assert.strictEqual(p.family.relationship, 'partner'); fam(g, p, 'T35', 'no'); assert.strictEqual(p.family.relationship, 'partner'); fam(g, p, 'T56', 'no'); assert.strictEqual(p.family.kids, 0);
});
test('通過でも1回だけ選べて、残りのマスへ進む。時間切れは見送り', () => {
  const g = make(), [p] = g.P; put(g, p, 'T22'); spin(g, p, 3); assert.strictEqual(p.tileId, 'T82'); assert.strictEqual(g.motion.remaining, 2); const id = g.event.id; assert(g.choose(p.id, false, 'yes', id)); assert(!g.choose(p.id, false, 'no', id)); g.run((x) => x.stage === 'event' && !x.motion); assert.strictEqual(p.tileId, 'T24');
  assert.strictEqual(g.task_family(p, board.tile('T82'), {}), undefined, '同じマスで二度は起きない');
});

console.log('— 査定のたびの順位 —');
test('公開してよい情報だけで並べる。査定の前後で本人だけが動き、最後の金額は精算と一致。ほかの人の株・お宝・借金は混ざらない', () => {
  const run = (hide) => {
    const g = make(['A', 'B', 'C']), [p, q, r] = g.P; give(g, p, 'west-0'); give(g, p, 'coast-0'); give(g, q, 'condo-3'); p.money = 9000; q.money = 21000; r.money = 30000; r.goaled = true; r.finishOrder = 1; g.finishCount = 1;
    if (hide) { q.stock = { shares: 9, cost: 1, realized: 0, trades: 1 }; q.treasures = [{ id: 'R05', tileId: 'T75' }]; q.debts.push({ id: 9, tileId: 'T54', principal: 5000, face: 5500, paid: false }); }
    goal(g, p); return [g, p, q, r];
  };
  const [g, p, q, r] = run(false), of = (l, x) => l.find((y) => y.id === x.id).v, d0 = g.event.detail;
  assert.strictEqual(g.event.kind, 'appraisal'); assert.strictEqual(of(d0.before, r), 30000); assert.strictEqual(of(d0.before, q), 21000 + q.properties.primary.base); assert.strictEqual(d0.after, undefined);
  let last = null; for (const v of [10, 10]) { rolls(g, [v]); assert(g.doSpin(p.id, false)); g.tick(); const d = g.event.detail; assert.strictEqual(g.event.kind, 'appraisalDone'); assert.strictEqual(of(d.after, p) - of(d.before, p), d.value - d.base); for (const x of [q, r]) assert.strictEqual(of(d.after, x), of(d.before, x)); if (last) assert.deepStrictEqual(d.before, last); last = d.after; for (const l of [d.before, d.after]) assert(l.every((x, i) => !i || l[i - 1].v >= x.v)); g.tick(); }
  assert.strictEqual(p.result.total, of(last, p), '最後の見込みは精算の合計と同じ');
  assert.deepStrictEqual(run(true)[0].event.detail.before, d0.before, '隠れた資産があっても並びと金額は変わらない');
});

console.log('— 待っている人の予想 —');
test('予想は回す前だけ・手番以外だけ。お金も乱数も動かず、何を選んだかは本人にだけ見える', () => {
  const g = make(['A', 'B', 'C']), [p, q, r] = g.P, id = g.askId, m = g.P.map((x) => x.money);
  assert(!g.makeGuess(p.id, 'low', id), '自分の番は予想しない'); assert(!g.makeGuess(q.id, 'x', id)); assert(!g.makeGuess(q.id, 'low', id + 1), '前の番の操作'); assert(!g.makeGuess('だれか', 'low', id));
  const rng = g.rng; g.rng = () => { throw new Error('乱数を使った'); }; assert(g.makeGuess(q.id, 'high', id)); assert(g.makeGuess(q.id, 'low', id), '回す前なら変えられる'); assert(g.makeGuess(r.id, 'high', id)); g.rng = rng;
  assert.deepStrictEqual(g.me(q.id).guess, { pick: 'low', ok: null, hit: 0, n: 0 }); assert.strictEqual(g.me(p.id).guess, null); assert(!/guess/i.test(JSON.stringify(g.snapshot())), '全員向けの状態には出さない');
  g.testSpin = () => 3; g.doSpin(p.id, false); assert.strictEqual(g.me(q.id).guess.ok, null, '回っている間は結果を出さない'); assert(!g.makeGuess(q.id, 'high', id), '回り始めたら変えられない'); g.tick();
  assert.deepStrictEqual(g.me(q.id).guess, { pick: 'low', ok: true, hit: 1, n: 1 }); assert.strictEqual(g.me(r.id).guess.ok, false); assert.deepStrictEqual(g.P.map((x) => x.money), m);
  g.settleGuess(9); assert.strictEqual(g.guessScore[q.id].n, 1, '1つの番で1回だけ数える'); assert.deepStrictEqual(g.guessBest(), [{ id: q.id, hit: 1, n: 1 }]);
});

console.log('— 保存と復元 —');
const revive = (g) => { const h = wire(new EstateGame('TEST', board, () => {}), 99), key = 'ab'.repeat(16); assert(h.importState(vault.open(vault.seal(g.exportState(), key), key))); return h; };
const copy = (g) => { const h = wire(new EstateGame('TEST', board, () => {}), 99); h.restore(clone(g.snapshot())); return h; };
test('暗号化した控え：購入・保険・家族・査定のどの途中でも、同じ状態から続く', () => {
  let [g, p] = to56({}, 4); pick(g, p, 'v:hill'); let h = revive(g), q = h.players.get(p.id); assert.strictEqual(h.event.detail.unit, 'hill-0'); assert(h.choose(q.id, false, 'buy', h.event.id)); assert.strictEqual(q.properties.villa.id, 'hill-0'); h.tick(); assert.strictEqual(h.prompt.name, 'insurance');
  g = make(['A', 'B']); [p] = g.P; give(g, p, 'west-0'); give(g, p, 'coast-0'); goal(g, p); rolls(g, [9]); g.doSpin(p.id, false); h = revive(g); q = h.players.get(p.id); assert.strictEqual(h.stage, 'spinning'); h.rng = () => 1; h.tick(); assert.strictEqual(q.properties.primary.appraisal.pct, 115); h.tick(); assert.strictEqual(h.event.detail.slot, 'villa'); assert.strictEqual(h.armed.name, 'appraisalAuto', '再起動直後は全員オフライン');
  const k = revive(h); assert.strictEqual(k.players.get(p.id).properties.primary.appraisal.pct, 115); k.setConnected(p.id, true); roll(k, k.players.get(p.id), 5); k.tick(); assert.strictEqual(k.players.get(p.id).money, k.players.get(p.id).result.total);
});
test('控えがないとき：所有・家族・在庫・到着の記録・決まった出目を戻し、引き直さない', () => {
  let g = make(['A', 'B', 'C']), [p, b] = g.P; give(g, b, 'yama-3', 'premium'); give(g, b, 'coast-1'); b.family = { relationship: 'married', partner: 'c', kids: 2 }; give(g, p, 'condo-5'); give(g, p, 'hill-0'); p.stock.shares = 2; p.debts = [{ id: 9, principal: 1000, face: 1100, paid: false }]; goal(g, p); rolls(g, [10]); g.doSpin(p.id, false);
  let h = copy(g), q = h.players.get(p.id), c = h.players.get(b.id); assert.deepStrictEqual([c.properties.primary.id, c.properties.primary.gradeId, c.properties.villa.id, c.family.kids, c.family.partner], ['yama-3', 'premium', 'coast-1', 2, 'c']); assert.deepStrictEqual(h.freeUnits('coast'), ['coast-0']);
  assert.strictEqual(q.properties.primary.appraisal.value, 12190); assert(h.waitingAppraisal()); assert.strictEqual(h.event.detail.slot, 'villa'); assert.strictEqual(q.finishOrder, 1); assert.strictEqual(h.finishCount, 1); h.setConnected(q.id, true); roll(h, q, 4); h.tick(); assert.deepStrictEqual([q.result.stock, q.result.debt, q.result.sale], [2000, 1100, 12190 + 14100]); assert.strictEqual(q.money, q.result.total);
  h.tick(); const k = copy(h), r = k.players.get(p.id); assert(r.goaled); assert.deepStrictEqual(r.result, q.result); assert.strictEqual(r.money, q.money); assert(r.properties.villa.sold); assert.deepStrictEqual(k.freeUnits('hill'), ['hill-1']);
});
test('控えの書き換え：同じ物件の重複は1件だけ、査定額は計算し直し、合わない内訳は使わない', () => {
  const g = make(['A', 'B']), [p, b] = g.P; give(g, p, 'coast-0'); goal(g, p); roll(g, p, 5); g.tick(); g.tick(); give(g, b, 'coast-0'); const s = clone(g.snapshot()); s.players[0].properties.villa.appraisal.value = 999999; s.players[1].properties.primary = { id: 'condo-9' };
  const h = wire(new EstateGame('TEST', board, () => {}), 5); h.restore(s); assert.strictEqual(h.players.get(p.id).properties.villa.appraisal.value, 11600); assert.strictEqual(h.players.get(b.id).properties.villa, null); assert.strictEqual(h.players.get(b.id).properties.primary, null); assert(h.logs.some((l) => /食い違い/.test(l.text || l)));
  s.players[0].money += 5000; const k = wire(new EstateGame('TEST', board, () => {}), 5); k.restore(s); assert.strictEqual(k.players.get(p.id).result, null);
});
test('旧82マスの部屋は旧ルールのまま：固定の売値で精算し、新しい項目を持たない', () => {
  const g = wire(new AssetGame('TEST', old, () => {}), 3); g.addPlayer('player_A', 'A'); g.start(); const p = g.players.get('player_A'), v = HP.west.compact; g.setJob(p, 'J02'); p.forkChoices = { T13: 'T14', T36: 'T37' }; p.tileId = 'T70'; p.money = 1000; p.house = { sold: false, regionId: 'west', gradeId: 'compact', plotId: 'west-0', maintenance: v.maintenance, resale: v.resale };
  g.testSpin = () => 1; g.doSpin(p.id, false); g.run((x) => x.stage === 'event'); assert.strictEqual(g.event.kind, 'goal'); assert.strictEqual(p.money, 1000 + 11600 + 2000); const s = g.snapshot(); assert(!('properties' in s.players[0]) && !('family' in s.players[0]) && !s.estate); assert.strictEqual(s.players[0].married, false);
  const n4 = wire(new EstateGame('TEST', board, () => {}), 3); assert.strictEqual(n4.importState(g.exportState()), false, '旧盤面の控えは混ざらない');
});

test('20人：色は全員ちがい、21人目は断る。演出は11人以上・16人以上の2段階で短くなり、減れば元に戻る', () => {
  const g = make('ABCDEFGHIJ'.split('')), slow = JSON.stringify(g.timing); assert.strictEqual(slow, JSON.stringify({ spinMs: CONFIG.spinMs, stepMs: CONFIG.stepMs, resultHoldMs: CONFIG.resultHoldMs }));
  const h = make('ABCDEFGHIJKLMNOPQRST'.split('')); assert.strictEqual(new Set([...h.players.values()].map((p) => p.color)).size, 20); assert(!h.addPlayer('player_21_xx', 'U').ok); const t20 = h.timing;
  assert(h.timing.spinMs < CONFIG.spinMs && h.timing.stepMs < CONFIG.stepMs && h.timing.resultHoldMs < CONFIG.resultHoldMs); assert.deepStrictEqual(h.snapshot().timing, h.timing);
  for (const id of h.order.slice(15)) h.removePlayer(id); assert(h.timing.spinMs > t20.spinMs && h.timing.stepMs > t20.stepMs && h.timing.spinMs === 2800); // 15人は今までと同じ
  for (const id of h.order.slice(10)) h.removePlayer(id); assert.strictEqual(JSON.stringify(h.timing), slow);
});
console.log('— 通しプレイ（1〜20人 × 60ゲーム） —');
test('最後まで進み、金額は整数・在庫は重複なし・精算は内訳と一致。本人以外に内訳を出さない', () => {
  let kinds = new Set(), done = 0;
  for (let s = 1; s <= 60; s++) {
    const N = 1 + (s % 20), g = make('ABCDEFGHIJKLMNOPQRST'.slice(0, N).split(''), s), r = seeded(s * 77); let k = 0;
    if (s % 3 === 0) for (const p of g.P) p.money = 40000;
    while (g.phase === 'playing') {
      if (++k > 1200 * Math.max(8, N)) throw new Error('終わらない ' + g.stage);
      if (s % 7 === 0 && k % 50 === 0) { const h = revive(g); h.P = h.order.map((i) => h.players.get(i)); h.P.forEach((p) => h.setConnected(p.id, true)); return_(h); g.__proto__ = h.__proto__; for (const key of Object.keys(h)) g[key] = h[key]; wire(g, s + k); if (g.armed) { const a = g.armed; g.armed = null; g.arm(a.name, a.ms); } }
      const p = g.current; assert(p.money >= 0, 'ゲーム中の現金は0以上'); const ids = [...g.players.values()].flatMap((q) => g.owned(q).map((x) => x.id)); assert.strictEqual(new Set(ids).size, ids.length);
      if (g.stage === 'await_spin') { kinds.add(g.pending.purpose); assert(g.doSpin(p.id, false)); }
      else if (g.stage === 'choice') { const a = g.prompt.actorId, o = g.me(a).options.concat(g.event.options).filter((x) => !x.disabled); kinds.add(g.prompt.name); const w = o[r(o.length) - 1]; g.choose(a, false, w.key, g.event.id); }
      else if (!g.tick()) g.ack(p.id, false);
      const pub = JSON.stringify(g.snapshot().players); assert(!/"insurance"|"treasures"|"debts"|"hand"/.test(pub));
    }
    for (const p of g.players.values()) { const x = p.result; assert(Number.isSafeInteger(p.money)); assert.strictEqual(p.money, x.cash + x.sale + x.treasure + x.stock + x.bonus - x.debt); assert.strictEqual(x.sale, x.sales.reduce((a, b) => a + b.value, 0)); assert.strictEqual(x.sales.length, g.owned(p).length); done++; }
    assert.deepStrictEqual([...g.players.values()].map((p) => p.finishOrder).sort((a, b) => a - b), Array.from({ length: N }, (_, i) => i + 1));
  }
  function return_() {}
  for (const k of ['move', 'gamble', 'appraisal', 'villa', 'family', 'house', 'insurance', 'stock']) assert(kinds.has(k), k + ' を通っていない'); console.log(`    （${done}人分の結果を確認）`);
});
test('対局中に外す：どの場面でだれを外しても止まらず、残った人で精算まで進む', () => {
  const at = new Set();
  for (let s = 1; s <= 240; s++) {
    const g = make(['A', 'B', 'C', 'D'], s), r = seeded(s * 31); let k = 0, cut = 5 + r(260);
    if (s % 3 === 0) for (const p of g.P) p.money = 40000;
    while (g.phase === 'playing') {
      if (++k > 6000) throw new Error('終わらない ' + s + g.stage);
      const away = g.order.filter((id) => !g.players.get(id).goaled);
      if (k >= cut && g.order.length > 2 && away.length) {
        const mine = r(2) === 1, id = mine ? g.currentId : away[r(away.length) - 1]; at.add((id === g.currentId ? '本人:' : '他人:') + (g.prompt ? g.prompt.name : g.stage));
        g.setConnected(id, false); g.removePlayer(id); cut = k + r(120); assert(!g.players.has(id) && !g.order.includes(id)); continue;
      }
      if (g.stage === 'await_spin') assert(g.doSpin(g.currentId, false));
      else if (g.stage === 'choice') { const a = g.prompt.actorId, o = g.me(a).options.concat(g.event.options).filter((x) => !x.disabled); g.choose(a, false, o[r(o.length) - 1].key, g.event.id); }
      else if (!g.tick()) g.ack(g.currentId, false);
    }
    assert(g.phase === 'over' && g.ranking.length === g.order.length); for (const p of g.players.values()) { const x = p.result; assert.strictEqual(p.money, x.cash + x.sale + x.treasure + x.stock + x.bonus - x.debt); }
  }
  for (const w of ['本人:await_spin', '本人:moving', '他人:moving']) assert(at.has(w), w + ' で外していない'); console.log(`    （外した場面 ${at.size}種）`);
});
console.log(`自宅・別荘・査定・家族: ${n}件すべて成功`);
