'use strict';
/*
 * ドル盤面（kamakura-82-v3）の単体テスト：通貨の換算、お宝・保険・株・約束手形、ゴールの一括精算、復元
 *   node test/assets.test.js
 */
const assert = require('assert');
const { loadBoards, validateBoard, allPaths } = require('../src/game/graphBoard.js');
const { AssetGame } = require('../src/game/assetGame.js');
const { LifeGame } = require('../src/game/lifeGame.js');
const { build, scale, writeTexts, NEW, TUNE } = require('../tools/make-v3.js');
const Money = require('../public/shared/money.js');
const vault = require('../src/game/stateVault.js');

const boards = loadBoards(), board = boards.get('kamakura-82-v3'), old = boards.get('kamakura-72-v2');
const D = board.def, A = D.assets, clone = (o) => JSON.parse(JSON.stringify(o));
let n = 0;
function test(name, fn) { try { fn(); n++; console.log('  ✔ ' + name); } catch (e) { console.error('  ✘ ' + name); throw e; } }
function seeded(seed) { let a = seed >>> 0; return (m) => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) % m + 1; }; }
function wire(g, seed) {
  g.rng = seeded(seed);
  g.later = (ms, fn) => { g.clearTimer(); g.job_ = fn; };
  const base = g.clearTimer.bind(g);
  g.clearTimer = () => { base(); g.job_ = null; };
  // 時間切れ：つながっている間は数えない。切れてからだけ数え、過ぎたら既定の選択になる
  g.timeout = () => { const a = g.prompt.actorId; assert(!g.job_ && !g.event.timeoutMs, 'つながっている間は待つ'); g.setConnected(a, false); assert(g.job_ && g.event.timeoutMs, '切れたら数え始める'); g.setConnected(a, true); assert(!g.job_ && !g.event.timeoutMs, '戻ったら数えるのをやめる'); g.setConnected(a, false); g.tick(); g.setConnected(a, true); };
  g.tick = () => { const f = g.job_; g.job_ = null; if (!f) return false; f(); return true; };
  g.run = (until) => { let k = 0; while (g.job_ && !(until && until(g))) { if (g.stage === 'choice') break; g.tick(); if (++k > 500) throw new Error('止まらない'); } };
  return g;
}
function make(names = ['A'], seed = 1) {
  const g = wire(new AssetGame('TEST', board, () => {}), seed);
  g.P = names.map((x) => { g.addPlayer('player_' + x, x); g.setConnected('player_' + x, true); return g.players.get('player_' + x); });
  g.start(); g.P.forEach((p) => { p.hand = []; });
  return g;
}
function rolls(g, list) { const base = g.rng, q = list.slice(); g.rng = (m) => (m === 10 && q.length ? q.shift() : base(m)); }
function put(g, p, tileId, o = {}) {
  p.tileId = tileId; p.forkChoices = Object.assign({ T13: 'T14', T36: 'T37' }, o.fork); p.progress = board.progressOf(tileId, p.forkChoices);
  if (!p.job && o.job !== null) g.setJob(p, o.job || 'J02');
  Object.assign(p, o.set || {});
}
const go = (g, p, steps, dice = []) => { g.testSpin = () => steps; rolls(g, dice); assert(g.doSpin(p.id, false)); g.testSpin = null; g.run((x) => x.stage === 'choice'); };
const until = (g, p, steps, dice, stop) => { g.testSpin = () => steps; rolls(g, dice || []); assert(g.doSpin(p.id, false)); g.testSpin = null; g.run(stop); };
const pick = (g, p, key) => { const r = g.choose(p.id, false, key, g.event.id); if (r) g.run(); return r; };
const card = (g, p, type) => { const c = { iid: 'c' + g.nid(), type }; p.hand.push(c); return c; };
const home = (g, p, r = 'west', k = 'compact') => { const v = D.housing.prices[r][k]; p.house = { owning: true, sold: false, regionId: r, gradeId: k, plotId: r + '-0', wall: 'ivory', roof: 'charcoal', price: v.purchase, pricePaid: v.purchase, maintenance: v.maintenance, resale: v.resale }; };

console.log('— 盤面と通貨 —');
test('盤面ファイルは生成スクリプトの結果と一致し、検証を通る。開始金は $5,000', () => {
  assert.deepStrictEqual(clone(D), clone(build())); assert.deepStrictEqual(validateBoard(D), []);
  assert.strictEqual(D.startMoney, 5000); assert.strictEqual(D.boardVersion, 3); assert.strictEqual(D.currency, 'USD');
  assert.strictEqual(make().P[0].money, 5000);
});
test('82マス・4経路・各72歩。新しい10マスを除くと旧4経路と完全に一致', () => {
  const v = allPaths(D), o = allPaths(old.def), ids = new Set(NEW.map((x) => x[0]));
  assert.strictEqual(D.tiles.length, 82); assert.deepStrictEqual(v.map((p) => p.length - 1), [72, 72, 72, 72]);
  assert.deepStrictEqual(v.map((p) => p.filter((i) => !ids.has(i))), o);
  for (const p of v) for (const i of ids) assert(p.includes(i), i + ' は全経路にある');
  for (const z of D.zones) assert(z.tileIds.every((i) => board.tile(i).zone === z.id)); assert.strictEqual(D.zones.reduce((s, z) => s + z.tileIds.length, 0), 82);
});
test('既存72マスの内容は、金額を100倍した以外は旧版と同じ。確率・回数・STOPは変わらない', () => {
  const o = clone(old.def); scale(o, 100);
  o.tiles.forEach((t, i) => { const u = D.tiles[i]; assert.deepStrictEqual([u.id, u.zone, u.anchor, u.event], [t.id, t.zone, t.anchor, t.event]); });
  assert.deepStrictEqual(D.career, o.career); assert.deepStrictEqual(D.finishBonus, o.finishBonus);
  o.jobs.forEach((j, i) => { const a = clone(j), b = clone(D.jobs[i]); delete a.ability.text; delete b.ability.text; assert.deepStrictEqual(b, a); });
  for (const r of ['west', 'tebiro', 'yama']) for (const k of ['compact', 'standard', 'premium']) { const a = o.housing.prices[r][k], b = D.housing.prices[r][k]; assert.deepStrictEqual([b.purchase, b.maintenance, b.resale], [a.purchase + TUNE.house, a.maintenance, a.resale + TUNE.house]); }
  assert.strictEqual(D.tiles.filter((t) => t.event.stop).length, old.def.tiles.filter((t) => t.event.stop).length);
});
test('説明文は数値から作り直している：旧数値を入れると旧文面に一致し、新盤面に「万」や円が残らない', () => {
  const o = clone(old.def); writeTexts(o, Money.yen); assert.deepStrictEqual(o, clone(old.def));
  assert(!/万|円/.test(JSON.stringify(D)));
  for (const j of D.jobs) for (const f of ['amount', 'max']) if (j.ability[f]) assert(j.ability.text.includes(Money.usd.fmt(j.ability[f])), j.id);
  for (const c of D.cards.types) if (c.amount) assert(c.text.includes(Money.usd.fmt(c.amount)), c.id);
});
test('表記：$5,000 ／ +$600 ／ −$500 ／ $0', () => { const m = Money.usd; assert.deepStrictEqual([m.fmt(5000), m.signed(600), m.signed(-500), m.fmt(0), m.signed(0), m.fmt(1234567)], ['$5,000', '+$600', '−$500', '$0', '$0', '$1,234,567']); });
test('壊れた資産の定義は拒否する', () => {
  const bad = (f, re) => { const d = clone(D); f(d); assert(validateBoard(d).some((e) => re.test(e)), re); };
  bad((d) => { d.assets.treasure.items[0].stock = 0; }, /お宝/); bad((d) => { d.assets.treasure.items.length = 2; }, /在庫/);
  bad((d) => { d.assets.insurance.types[0].cover = 9999; }, /保険/); bad((d) => { d.assets.stock.min = 1200; }, /株/); bad((d) => { d.assets.stock.moves.pop(); }, /株価/);
  bad((d) => { d.tiles[72].event.offers = ['x']; }, /保険の種類/); bad((d) => { d.tiles[74].event.timing = ''; }, /timing/); bad((d) => { d.currency = 'JPY'; }, /通貨/); bad((d) => { delete d.assets; }, /不明なイベント/);
});

console.log('— お宝 —');
test('通過で1個だけ獲得し、残りの移動を続ける。現金と手札は変わらない。中身は本人だけに見える', () => {
  const g = make(['A', 'B']), [a, b] = g.P; put(g, a, 'T32'); const cash = a.money;
  until(g, a, 3, [], (x) => x.event && x.event.kind === 'treasure');
  assert.strictEqual(a.tileId, 'T75'); assert.strictEqual(a.treasures.length, 1); assert.strictEqual(a.money, cash); assert.strictEqual(a.hand.length, 0);
  const it = A.treasure.items.find((x) => x.id === a.treasures[0].id);
  assert.strictEqual(g.me(a.id).secret.treasure.name, it.name); assert.strictEqual(g.me(b.id).secret, null); assert.strictEqual(g.me(b.id).assets.treasures.length, 0);
  const pub = JSON.stringify(g.snapshot()); for (const x of A.treasure.items) assert(!pub.includes(x.name) && !pub.includes(x.iconKey), x.name);
  g.run((x) => x.stage === 'event' && x.event.kind !== 'treasure'); assert.strictEqual(a.tileId, 'T34', '3マス先まで進む');
});
test('同じマスで二重に取れない。2個が上限。残りの個数から等確率', () => {
  const cnt = {}; let N = 0;
  for (let s = 0; s < 6000; s++) { const g = make(['A'], s + 1), p = g.P[0]; p.tileId = 'T75'; const f = { landing: true, sum: 0 }; g.task_treasure(p, g.tile('T75'), f); g.task_treasure(p, g.tile('T75'), f); assert.strictEqual(p.treasures.length, 1); cnt[p.treasures[0].id] = (cnt[p.treasures[0].id] || 0) + 1; N++; }
  for (const x of A.treasure.items) assert(Math.abs(cnt[x.id] / N - x.stock / 16) < 0.02, x.id + ' ' + cnt[x.id] / N);
  const g = make(['A']), p = g.P[0]; p.treasures = [{ id: 'R01' }, { id: 'R01' }]; const f = { landing: true }; g.task_treasure(p, g.tile('T81'), f); assert.strictEqual(p.treasures.length, 2); assert(/2個まで/.test(f.msg));
});
test('8人が2回ずつ引くと16個ちょうど。種類ごとの在庫を超えず、尽きたら取得なし', () => {
  for (let s = 1; s < 60; s++) {
    const g = make([...'ABCDEFGH'], s), got = {};
    for (const id of ['T75', 'T81']) for (const p of g.P) { p.tileId = id; g.task_treasure(p, g.tile(id), { landing: true }); }
    for (const p of g.P) for (const t of p.treasures) got[t.id] = (got[t.id] || 0) + 1;
    for (const x of A.treasure.items) assert.strictEqual(got[x.id], x.stock);
    const f = { landing: true }; g.P[0].treasures = []; g.P[0].done = {}; g.task_treasure(g.P[0], g.tile('T75'), f); assert.strictEqual(g.P[0].treasures.length, 0); assert(/すべて出て/.test(f.msg));
  }
});
test('終盤の追加お宝は、止まったときだけ', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T67'); until(g, p, 2, [], (x) => x.stage === 'event'); assert.strictEqual(p.tileId, 'T68'); assert.strictEqual(p.treasures.length, 0);
  const h = make(['A']), q = h.P[0]; put(h, q, 'T67'); until(h, q, 1, [], (x) => x.stage === 'event'); assert.strictEqual(q.tileId, 'T81'); assert.strictEqual(q.treasures.length, 1); assert.strictEqual(h.event.kind, 'treasure');
});

console.log('— 保険 —');
test('1画面で両方に加入でき、選んだあと残りの移動を続ける。加入の中身は本人だけ', () => {
  const g = make(['A', 'B']), [a, b] = g.P; put(g, a, 'T11'); go(g, a, 3);
  assert.strictEqual(a.tileId, 'T72'); assert.strictEqual(g.prompt.name, 'insurance'); assert.deepStrictEqual(g.event.options.map((o) => o.key), ['no']);
  assert.deepStrictEqual(g.me(a.id).options.map((o) => o.key), ['ins:life', 'ins:auto', 'ins:life+auto']); assert.deepStrictEqual(g.me(b.id).options, []);
  assert(!g.choose(b.id, false, 'ins:life'), '他人は選べない'); const m = a.money;
  assert(pick(g, a, 'ins:life+auto')); assert.strictEqual(a.money, m - 650); assert.deepStrictEqual(a.insurance, { life: 'active', auto: 'active' });
  assert.strictEqual(a.tileId, 'T13'); assert(!JSON.stringify(g.snapshot().players).includes('active'));
});
test('保険料は現金だけ。足りない組み合わせは選べず、借り入れもしない。時間切れは加入なし', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T12', { set: { money: 400 } }); go(g, p, 2);
  const o = g.me(p.id).options; assert.deepStrictEqual(o.map((x) => x.disabled), [false, false, true]); assert(!g.choose(p.id, false, 'ins:life+auto')); assert(!g.choose(p.id, false, 'ins:fire'));
  g.timeout(); g.run(); assert.deepStrictEqual(p.insurance, {}); assert.strictEqual(p.debts.length, 0); assert.strictEqual(p.money, 400); assert.strictEqual(p.tileId, 'T13');
  const h = make(['A']), q = h.P[0]; put(h, q, 'T12', { set: { money: 100 } }); until(h, q, 2, [], (x) => x.event); assert.strictEqual(q.tileId, 'T13', '買えないときは止まらない');
});
test('火災保険は家がある人だけ', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T52'); until(g, p, 2, [], (x) => x.event); assert.strictEqual(p.tileId, 'T53');
  const h = make(['A']), q = h.P[0]; put(h, q, 'T52'); home(h, q); go(h, q, 2); assert.strictEqual(q.tileId, 'T77'); assert(pick(h, q, 'ins:fire')); assert.strictEqual(q.insurance.fire, 'active');
});
for (const [id, from, kind] of [['T74', 'T30', 'life'], ['T76', 'T49', 'auto'], ['T79', 'T59', 'fire']]) {
  const X = A.insurance.types.find((x) => x.id === kind);
  test(`${X.name}：1〜3で発生。未加入は全額、加入なら補償して消費し、2回目は全額`, () => {
    for (let r = 1; r <= 10; r++) for (const on of [false, true]) {
      const g = make(['A']), p = g.P[0]; put(g, p, from, { set: { money: 9000 } }); home(g, p); if (on) p.insurance[kind] = 'active';
      g.testSpin = () => 1; rolls(g, [r]); g.doSpin(p.id, false); g.testSpin = null; g.run((x) => x.stage === 'event');
      const pay = r <= 3 ? X.loss - (on ? X.cover : 0) : 0; assert.strictEqual(p.money, 9000 - pay, `${id} ${r} ${on}`); assert.strictEqual(p.insurance[kind], on ? (r <= 3 ? 'used' : 'active') : undefined);
      if (r <= 3) { const l = g.me(p.id).secret.lines; assert.strictEqual(l[0].amount, -X.loss); assert.strictEqual(l[l.length - 1].amount, -pay); assert.strictEqual(l.some((x) => x.amount === X.cover), on); }
      const m = p.money; g.task_accident(p, g.tile(id), { landing: true, sum: 0 }); assert.strictEqual(p.money, m, '同じマスは1回だけ');
    }
  });
}
test('家がなければ住宅の修繕はなし。点検費は保険の対象外', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T59'); until(g, p, 1, [1], (x) => x.stage === 'event'); assert.strictEqual(p.money, 5000);
  const h = make(['A']), q = h.P[0]; put(h, q, 'T53'); home(h, q); q.insurance.fire = 'active'; until(h, q, 1, [], (x) => x.stage === 'event'); assert.strictEqual(q.money, 5000 - q.house.maintenance); assert.strictEqual(q.insurance.fire, 'active');
});
test('お守りカード：未加入で止まったときだけ選べる。加入中や通過では出ない', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T49'); const c = card(g, p, 'C04'); go(g, p, 1, [2]);
  assert.strictEqual(g.prompt.name, 'accidentCard'); assert(pick(g, p, 'card:' + c.iid)); assert.strictEqual(p.money, 5000 - 1000); assert.strictEqual(p.hand.length, 0);
  const h = make(['A']), q = h.P[0]; put(h, q, 'T49'); card(h, q, 'C04'); q.insurance.auto = 'active'; until(h, q, 1, [2], (x) => x.stage === 'event'); assert.strictEqual(q.money, 4700); assert.strictEqual(q.hand.length, 1);
  const k = make(['A']), s = k.P[0]; put(k, s, 'T49'); card(k, s, 'C04'); until(k, s, 2, [2], (x) => x.stage === 'event'); assert.strictEqual(s.money, 3500); assert.strictEqual(k.me(s.id).hand.length, 1);
});

console.log('— 株 —');
test('初回は株価を変えずに取引。1株ずつ、3株まで、売りすぎ・現金不足は不可', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T29'); go(g, p, 1); assert.strictEqual(g.market.price, 1000);
  assert(!g.choose(p.id, false, 'sell')); assert(pick(g, p, 'buy')); assert.deepStrictEqual([p.money, p.stock.shares, p.stock.cost], [4000, 1, 1000]);
  const f = () => ({ landing: true, sum: 0, tasks: [] }); p.stock = { shares: 3, cost: 3000, realized: 0, trades: 3 }; p.done = {}; g.phase = 'playing'; g.currentId = p.id; p.tileId = 'T73'; g.flow = f(); g.task_stock(p, g.tile('T73'), g.flow);
  assert.deepStrictEqual(g.prompt.priv.map((o) => o.disabled), [true, false]); assert(!g.choose(p.id, false, 'buy'));
  const h = make(['A']), q = h.P[0]; put(h, q, 'T29', { set: { money: 900 } }); until(h, q, 1, [], (x) => x.stage === 'event'); assert.strictEqual(q.debts.length, 0); assert.strictEqual(q.stock.shares, 0);
});
test('変動は 1-2 −$200 ／ 3-4 −$100 ／ 5-6 0 ／ 7-8 +$100 ／ 9-10 +$200、$700〜$1,400 の範囲', () => {
  const want = [0, -200, -200, -100, -100, 0, 0, 100, 100, 200, 200];
  for (const base of [700, 800, 1000, 1300, 1400]) for (let r = 1; r <= 10; r++) { const g = make(['A']); g.market.price = base; rolls(g, [r]); g.moveMarket(g.P[0], g.tile('T78')); assert.strictEqual(g.market.price, Math.max(700, Math.min(1400, base + want[r]))); }
});
test('更新は1人が初めて着いたとき1回。全員が同じ株価を見て、株数は本人だけに見える', () => {
  const g = make(['A', 'B']), [a, b] = g.P; b.stock = { shares: 2, cost: 2000, realized: 0, trades: 2 }; put(g, a, 'T55'); go(g, a, 1, [9]); assert.strictEqual(g.market.price, 1200); assert.strictEqual(g.me(b.id).assets.stock, 2400);
  const s = g.snapshot(); assert.strictEqual(s.market.price, 1200); assert(!JSON.stringify(s.players).includes('shares')); g.task_stock(a, g.tile('T78'), { landing: true }); assert.strictEqual(g.market.price, 1200, '2回目は動かない');
  assert(pick(g, a, 'buy')); assert.strictEqual(a.money, 3800);
});
test('終盤の追加取引は止まったときだけ動く', () => { const g = make(['A']), p = g.P[0]; put(g, p, 'T66'); until(g, p, 2, [9], (x) => x.stage === 'event'); assert.strictEqual(g.market.price, 1000); });

console.log('— 約束手形 —');
test('必ず払うお金が足りないときだけ、最小枚数を自動で借りる。現金はマイナスにならない', () => {
  for (const [cash, pay, notes] of [[300, 1500, 2], [500, 1500, 1], [1500, 1500, 0], [499, 1500, 2], [0, 1000, 1]]) { const g = make(['A']), p = g.P[0]; p.money = cash; g.tx(p, -pay, 'x'); assert.strictEqual(p.debts.length, notes); assert.strictEqual(p.money, cash + notes * 1000 - pay); assert(p.money >= 0); assert.strictEqual(g.debtOf(p), notes * 1100); g.tx(p, -pay, 'x'); assert.strictEqual(p.debts.length, notes, '二重に借りない'); }
});
test('給料日に $1,000 を残して1枚ずつ返す。払いきれない分は次へ。任意の買い物では借りない', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T47', { job: 'J02' }); p.money = 200; g.borrow(p, 2500); p.money = 200; assert.strictEqual(p.debts.length, 3);
  until(g, p, 1, [], (x) => x.stage === 'event'); assert.strictEqual(p.money, 200 + 2100 - 1100); assert.strictEqual(g.owed(p).length, 2); assert.strictEqual(g.me(p.id).assets.debt, 2200); assert(!JSON.stringify(g.snapshot()).includes('手形'));
  assert(!g.canPay(p, 99999)); const v = make(['A']), q = v.P[0]; put(v, q, 'T46', { fork: { T36: 'T42' }, set: { money: 3000 } }); go(v, q, 1); assert(!v.choose(q.id, false, 'r:west')); assert.strictEqual(q.debts.length, 0);
});
test('旧盤面はこれまで通り、現金がマイナスになる', () => { const g = new LifeGame('OLD', old, () => {}); g.addPlayer('player_A', 'A'); const p = g.players.get('player_A'); g.tx(p, -100); assert.strictEqual(p.money, -20); assert.strictEqual(p.debts, undefined); assert.strictEqual(old.def.startMoney, 80); });

console.log('— 資産とゴール —');
test('見込み＝現金＋家＋お宝＋株−点検費−手形（設計書の例 $23,100）', () => {
  const g = make(['A']), p = g.P[0]; p.money = 6000; home(g, p); p.house.resale = 16100; p.house.maintenance = 600; p.treasures = [{ id: 'R05' }]; p.stock = { shares: 2, cost: 1800, realized: 0, trades: 2 }; p.debts = [{ face: 1100 }];
  const a = g.me(p.id).assets; assert.deepStrictEqual([a.cash, a.house, a.treasure, a.stock, a.due, a.debt, a.estimate, a.gain], [6000, 16100, 1300, 2000, 1200, 1100, 23100, 200]);
});
test('ゴールで1回だけまとめて精算。あとから株価が動いても変わらない。マイナスでも順位がつく', () => {
  const g = make(['A', 'B']), [a, b] = g.P; put(g, a, 'T70'); home(g, a); a.treasures = [{ id: 'R08' }, { id: 'R01' }]; a.stock = { shares: 2, cost: 2000, realized: 0, trades: 2 }; g.market.price = 1300; g.borrow(a, 1); a.money = 3000;
  until(g, a, 5, [], (x) => x.stage === 'event'); const r = a.result, want = 3000 + a.house.resale + 2900 + 2600 + D.finishBonus[0] - 1100;
  assert.deepStrictEqual([r.cash, r.sale, r.treasure, r.stock, r.bonus, r.debt, r.total], [3000, a.house.resale, 2900, 2600, D.finishBonus[0], 1100, want]); assert.strictEqual(a.money, want);
  g.landGoal(a, g.tile('T71')); g.market.price = 700; assert.strictEqual(a.money, want); assert.strictEqual(g.me(a.id).assets.estimate, want); assert.strictEqual(g.finishCount, 1);
  g.run((x) => x.currentId === b.id && x.stage === 'await_spin'); put(g, b, 'T70'); b.money = 0; for (let i = 0; i < 5; i++) g.borrow(b, 1000); b.money = 0; until(g, b, 1, [], (x) => x.stage === 'event'); assert.strictEqual(b.money, D.finishBonus[1] - 5500);
  g.run(); assert.strictEqual(g.phase, 'over'); assert.deepStrictEqual(g.ranking.map((x) => x.id), [a.id, b.id]); assert.strictEqual(g.snapshot().ranking[0].result.total, want);
});
test('この先で使えないカードは配らない（番号ではなく、道の先のマスで判定）', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T81'); const d = g.deadCards(p); assert.deepStrictEqual([d.C04, d.C05, d.C10, d.C11, d.C12], [false, true, true, true, true]);
  put(g, p, 'T72'); assert(Object.values(g.deadCards(p)).every((x) => !x), '序盤の保険マス（T72）を終盤とみなさない');
});

console.log('— 通しと復元 —');
// 全員分の選択を種から決めて最後まで進める
function play(g, seed, check) {
  const b = seeded(seed); let k = 0;
  while (g.phase === 'playing') {
    if (++k > 20000) throw new Error('終わらない');
    if (check) check(g);
    if (g.stage === 'await_spin') g.doSpin(g.currentId, false);
    else if (g.stage === 'choice') { const q = g.prompt, o = g.event.options.filter((x) => !x.disabled).concat(q.priv.filter((x) => !x.disabled)); let ok = false; for (let i = 0; i < 20 && !ok; i++) ok = g.choose(q.actorId, false, o[b(o.length) - 1].key); if (!ok) throw new Error('選べない ' + q.name); }
    else if (g.stage === 'event' && !g.job_) g.ack(g.currentId, false);
    else g.tick();
  }
}
test('1・2・4・8人で各40ゲーム：完走、現金は常に0以上、在庫・株数・精算の合計が合う', () => {
  for (const c of [1, 2, 4, 8]) for (let s = 1; s <= 40; s++) {
    const g = make([...'ABCDEFGH'].slice(0, c), s * 31 + c);
    play(g, s, (x) => { for (const p of x.players.values()) { if (!p.goaled) assert(p.money >= 0 && Number.isSafeInteger(p.money)); assert(p.stock.shares >= 0 && p.stock.shares <= 3 && p.treasures.length <= 2 && p.hand.length <= 3); } assert(x.market.price >= 700 && x.market.price <= 1400); });
    const left = Object.values(g.treasureStock).reduce((a, x) => a + x, 0), had = g.P.reduce((a, p) => a + p.treasures.length, 0); assert.strictEqual(left + had, 16);
    for (const p of g.P) { const r = p.result; assert(p.treasures.length >= 1); assert(p.done['pass:T73']); assert.strictEqual(p.money, r.cash + r.sale + r.treasure + r.stock + r.bonus - r.debt); assert.strictEqual(g.debtOf(p), 0); }
  }
});
test('どの場面で保存・復元しても、同じ操作なら最後の結果まで完全に一致する（お宝・株・保険・手形も）', () => {
  for (let s = 1; s <= 6; s++) {
    const run = (every) => {
      let g = make(['A', 'B', 'C'], s), c = 0; const rnd = g.rng, b = seeded(s + 99);
      while (g.phase === 'playing') {
        if (every && ++c % every === 0) { const t = JSON.parse(JSON.stringify(g.exportState())), h = wire(new AssetGame('TEST', board, () => {}), 1), seq = g.seq; assert(h.importState(t)); h.rng = rnd; h.seq = seq; for (const p of h.players.values()) p.connected = true; g = h; }
        if (g.stage === 'await_spin') g.doSpin(g.currentId, false);
        else if (g.stage === 'choice') { const o = g.event.options.filter((x) => !x.disabled).concat(g.prompt.priv.filter((x) => !x.disabled)); g.choose(g.prompt.actorId, false, o[b(o.length) - 1].key); }
        else if (g.stage === 'event' && !g.job_) g.ack(g.currentId, false); else g.tick();
      }
      return JSON.stringify([...g.players.values()].map((p) => [p.name, p.money, p.result, p.treasures.map((x) => x.id), p.insurance, p.hand.map((x) => x.type)]).concat([[g.market.price, g.market.history, g.treasureStock]]));
    };
    const want = run(0); for (const e of [1, 3, 7]) assert.strictEqual(run(e), want);
  }
});
test('暗号化した控えがなくても、公開状態から現金・株価を戻して最後まで進める。旧盤面の保存は読み込まない', () => {

  const h = make(['A', 'B'], 8); for (let i = 0; i < 160; i++) { if (h.stage === 'await_spin') h.doSpin(h.currentId, false); else if (h.stage === 'choice') h.choose(h.prompt.actorId, true, h.event.options.find((o) => !o.disabled).key); else if (h.stage === 'event' && !h.job_) h.ack(h.currentId, false); else h.tick(); }
  const snap = clone(h.snapshot()), r = wire(new AssetGame('TEST', board, () => {}), 4); assert(r.restore(snap)); assert.strictEqual(r.market.price, h.market.price);
  for (const p of h.P) assert.strictEqual(r.players.get(p.id).money, p.money); play(r, 5); assert.strictEqual(r.phase, 'over');
  const o = new LifeGame('TEST', old, () => {}); o.addPlayer('player_A', 'A'); const x = wire(new AssetGame('TEST', board, () => {}), 1); assert.strictEqual(x.restore(clone(o.snapshot())), false); assert.strictEqual(x.importState(o.exportState()), false);
});
test('暗号化した控えの大きさが上限に収まる（8人・終盤）', () => {
  const g = make([...'ABCDEFGH'], 3); let max = 0; play(g, 4, (x) => { if (x.seq % 50 === 0) max = Math.max(max, JSON.stringify(x.exportState()).length); }); console.log('     最大', max, '文字'); assert(max < 120000); void vault;
});
console.log(`\n✅ ${n} 件すべて合格`);
