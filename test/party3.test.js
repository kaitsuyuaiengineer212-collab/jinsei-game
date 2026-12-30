'use strict';
/* 110マス・対戦パーティー版の第3版（新しい部屋）：お宝マス・協賛・カードマス・10秒ストップ・すぐ押せるボタン。仮想の時計なので待ち時間はない */
const test = require('node:test'), assert = require('node:assert/strict');
const { SimGame, BOARDS, play } = require('../tools/party-sim.js');
const { validateBoard } = require('../src/game/graphBoard.js');
const tool = require('../tools/make-party.js');
const def = BOARDS[3].def, old = BOARDS[2].def, R = def.party.reward, K = def.party.rules, at = (n) => def.tiles[n - 1].id, clone = (o) => JSON.parse(JSON.stringify(o)), ITEMS = def.assets.treasure.items;

function table(n, seed = 5, rev = 3) {
  const g = new SimGame('TEST', seed, rev), ids = [];
  for (let i = 0; i < n; i++) { const id = 'player' + String(i).padStart(2, '0'); ids.push(id); g.addPlayer(id, 'P' + i); g.setConnected(id, true); }
  assert.ok(g.start()); for (const p of g.players.values()) p.hand = [];
  return { g, ids, P: ids.map((id) => g.players.get(id)) };
}
const put = (g, p, no) => { p.tileId = at(no); p.progress = no - 1; for (const id of K.allowance) if (g.no(id) <= no) { p.wheel[id] = { s: 'paid', roll: 1 }; p.done['allow:' + id] = true; } if (no >= 51 && !p.job) g.setJob(p, 'J01'); if (no >= 81) p.review = 'done'; };
const until = (g, f, max = 400) => { for (let i = 0; i < max && !f(); i++) if (!g.tick()) break; assert.ok(f(), '待っている状態にならない：' + JSON.stringify([g.stage, g.event && g.event.kind, g.mini && g.mini.phase])); };
const spin = (g, p, v) => { g.roll10 = () => v; const ok = g.doSpin(p.id, false, g.askId); delete g.roll10; assert.ok(ok); };
const land = (g, p, no) => { put(g, p, no - 1); g.currentId = p.id; spin(g, p, 1); until(g, () => ['event', 'choice', 'mini'].includes(g.stage)); assert.equal(p.tileId, at(no)); };
const ack = (g) => assert.ok(g.ack(g.event.actorId, false, g.event.id));
const choose = (g, key) => g.choose(g.prompt.actorId, false, key, g.event.id);
const inp = (g, p, k, v) => g.miniInput(p.id, { id: g.mini.id, round: g.mini.round, k, v });
const nx = (g, force) => g.miniHost({ id: g.mini.id, act: 'next', phase: g.mini.phase, round: g.mini.round, force });
const pick = (g, id, f) => { const i = ITEMS.findIndex((x) => x.id === id), n = ITEMS.slice(0, i).reduce((s, x) => s + x.weight, 1), r = g.rng; g.rng = (m) => (m === 200 ? n : r.call(g, m)); f(); g.rng = r; }; // 出るお宝を決めておく
const goal = (g, p, treasures) => { put(g, p, 109); p.job = p.job || null; p.treasures = treasures.map((id) => ({ id, tileId: at(3) })); p.money = 10000; g.currentId = p.id; spin(g, p, 1); until(g, () => g.stage === 'event' && g.event.kind === 'goal'); };

test('盤面：12マスだけが変わり、ほかのマス・場所・順番・ID・お金・決まりは第2版と同じ', async () => {
  assert.deepEqual(validateBoard(def), []); assert.deepEqual(clone(await tool.finish(tool.build(3))), def); assert.deepEqual(clone(await tool.finish(tool.build())), def, '新しい部屋の標準');
  assert.deepEqual(tool.tally(def), { total: 110, normal: 51, plus: 27, minus: 24, duel: 8, group: 15, toast: 12, groupToast: 4, card: 11, treasure: 6, settlement: 3 });
  const diff = def.tiles.filter((t, i) => JSON.stringify(t) !== JSON.stringify(old.tiles[i])).map((t) => t.sequenceNo); assert.deepEqual(diff, [3, 12, 14, 35, 43, 46, 62, 72, 86, 91, 97, 108]);
  def.tiles.forEach((t, i) => { const o = old.tiles[i]; assert.deepEqual([t.id, t.anchor, t.next, t.zone, t.agePhase, t.visualScale, t.landmarkMotifs], [o.id, o.anchor, o.next, o.zone, o.agePhase, o.visualScale, o.landmarkMotifs]); });
  const rest = (d) => { const x = clone(d); for (const k of ['boardId', 'boardVersion', 'tiles', 'zones']) delete x[k]; delete x.party.version; delete x.party.rules.popupMinMs; delete x.party.rules.watchShowMs; delete x.assets.treasure; return x; }; assert.deepEqual(rest(def), rest(old));
  const games = def.tiles.map((t) => t.event.game).filter(Boolean); for (const g of ['yamanote', 'shiritori', 'thumbs', 'tap', 'janken', 'janken1', 'janken3', 'look', 'atodashi']) assert.ok(!games.includes(g), g); for (const g of ['stare', 'tongue', 'draw']) assert.ok(games.includes(g), g);
  const e = (n) => def.tiles[n - 1].event; assert.deepEqual([e(14).type, e(14).game, e(35).type, e(35).game, e(33).game, e(72).type, e(72).game, e(12).type, e(91).type, e(91).cost], ['duel', 'stopwatch', 'duel', 'dice', 'stopwatch', 'group', 'highcard', 'toast', 'sponsor', 2500]);
});

test('お宝：止まった人だけ、自動で1個。通りすぎただけ・ほかの人には出ない。何度でも、同じものでも、手札がいっぱいでも', () => {
  const { g, P: [p, q] } = table(3); put(g, p, 1); spin(g, p, 5); until(g, () => g.stage !== 'moving' && g.stage !== 'spinning'); assert.equal(p.treasures.length, 0, '通過ではもらえない'); ack(g);
  p.hand = ['C01', 'C02', 'C04'].map((type, i) => ({ iid: 'h' + i, type })); const m = p.money;
  for (const no of [3, 43, 46, 62, 86, 97, 3]) { pick(g, 'R08', () => land(g, p, no)); assert.equal(g.stage, 'event'); assert.equal(g.event.kind, 'treasure'); ack(g); }
  assert.deepEqual([p.treasures.length, new Set(p.treasures.map((x) => x.id)).size, p.hand.length, q.treasures.length], [7, 1, 3, 0]); assert.equal(p.money, m, 'その場では、お金は動かない');
});

test('お宝：中身は本人だけ。値段は、精算が終わるまで本人にも送らない', () => {
  const { g, P: [p, q] } = table(2); pick(g, 'R05', () => land(g, p, 3)); const name = ITEMS[4].name, leak = (o) => { const s = JSON.stringify(o); return s.includes(name) || s.includes('R05') || s.includes('8000') || s.includes('8,000'); };
  assert.ok(!leak(g.snapshot()), '大画面・全員向け'); assert.ok(!leak(g.me(q.id)), 'ほかの人'); const me = g.me(p.id); assert.equal(me.secret.treasure.name, name); assert.equal(me.secret.treasure.price, undefined); assert.equal(me.assets.treasures[0].price, null); assert.ok(!JSON.stringify(me).includes('8000'));
  assert.deepEqual([me.assets.treasure, me.assets.estimate], [0, p.money]); assert.ok(!g.logs || !leak(g.logs));
});

test('お宝：ゴールの精算で値段を発表して足す。1回だけ。持っていなければ何も出ない', () => {
  const { g, P: [p, q] } = table(3); goal(g, p, ['R01', 'R03', 'R03', 'R08']); const r = p.result; assert.equal(r.treasure, 2000 + 5000 + 5000 + 15000); assert.deepEqual(r.appraised.map((x) => x.price), [2000, 5000, 5000, 15000]);
  assert.equal(p.money, r.cash + r.sale + r.treasure + r.stock + r.bonus - r.debt); assert.equal(g.me(p.id).assets.treasure, 0, '精算のあとは二重に数えない'); assert.equal(g.me(p.id).assets.estimate, p.money); const m = p.money; ack(g); assert.equal(p.money, m);
  goal(g, q, []); assert.deepEqual([q.result.treasure, q.result.appraised], [0, undefined]);
});

test('お宝：家の査定中の順位に、値段が表れない', () => {
  const { g, P: [p] } = table(2); put(g, p, 109); const l = def.estate.listings.find((x) => x.slot === 'villa'); p.treasures = [{ id: 'R08', tileId: at(3) }]; const key = l.id + '-0', T = g.listingTerms(l, 0);
  p.properties.villa = { id: key, slot: 'villa', type: l.type, name: 'x', place: l.place, regionId: l.id, price: T.price, pricePaid: T.price, maintenance: T.maintenance, base: T.base, purchasedAtTileId: 'T56', sold: false, appraisal: null };
  spin(g, p, 1); until(g, () => g.stage === 'await_spin' && g.pending.purpose === 'appraisal'); const v = g.standings(p).find((x) => x.id === p.id).v; assert.equal(v, p.arrival.cash + T.base + p.arrival.stock + p.arrival.bonus - p.arrival.debt);
});

test('お宝：時間切れのとき、ゴール前の人には足さない', () => { const { g, P: [p] } = table(2); p.treasures = [{ id: 'R08', tileId: at(3) }]; const m = p.money; g.endsAt = g.vt - 1; assert.ok(g.expired()); assert.equal(g.phase, 'over'); assert.equal(g.ranking.find((r) => r.id === p.id).money, m); });

test('お宝：カードでは取られない（泥棒・交換は手札だけ）。再起動しても残る', () => {
  const { g, P: [p, q] } = table(2); q.treasures = [{ id: 'R08', tileId: at(3) }]; assert.deepEqual(g.targets(p, 'C08'), []); assert.deepEqual(g.targets(p, 'C14'), []);
  pick(g, 'R04', () => land(g, p, 3)); const s = clone(g.exportState()), b = new SimGame('TEST', 9, 3); assert.ok(b.importState(s)); const P2 = b.players.get(p.id); assert.deepEqual(P2.treasures.map((x) => x.id), ['R04']); assert.equal(b.players.get(q.id).treasures.length, 1); b.setConnected(p.id, true); b.setConnected(q.id, true); assert.equal(b.me(p.id).secret.treasure.id, 'R04');
  ack(b); assert.equal(P2.treasures.length, 1); assert.equal(b.currentId, q.id);
});

test('お宝の出やすさ：$2,000 40%・$5,000 35%・$8,000 20%・$15,000 5%、平均 $4,900', () => {
  const by = {}; let all = 0; for (const x of ITEMS) { by[x.price] = (by[x.price] || 0) + x.weight; all += x.weight; } assert.deepEqual([all, by], [200, { 2000: 80, 5000: 70, 8000: 40, 15000: 10 }]); assert.equal(ITEMS.reduce((s, x) => s + x.price * x.weight, 0) / all, 4900);
  const seen = {}, { g, P: [p] } = table(2); for (let r = 1; r <= 200; r++) { const f = g.rng; g.rng = () => r; g.mods = {}; g.turnId++; g.currentId = p.id; p.tileId = at(3); g.landTreasure(p, g.tile(at(3))); g.rng = f; const id = p.treasures[p.treasures.length - 1].id; seen[id] = (seen[id] || 0) + 1; } assert.deepEqual(seen, Object.fromEntries(ITEMS.map((x) => [x.id, x.weight])));
});

test('協賛：払えばカード1枚、見送りは何も動かない。足りなければ払えず、借金にもしない。手札がいっぱいなら入れ替え', () => {
  const { g, P: [p] } = table(2); p.money = 6000; land(g, p, 91); assert.deepEqual([g.stage, g.prompt.name, g.event.options.map((o) => o.key)], ['choice', 'sponsor', ['yes', 'no']]); assert.ok(choose(g, 'yes')); assert.deepEqual([p.money, p.hand.length, g.event.delta, g.event.kind], [3500, 1, -2500, 'sponsorDone']); assert.ok(!JSON.stringify(g.snapshot()).includes(p.hand[0].iid)); ack(g);
  land(g, p, 91); assert.ok(choose(g, 'no')); assert.deepEqual([p.money, p.hand.length, g.event.delta], [3500, 1, 0]); ack(g);
  p.money = 2499; land(g, p, 91); assert.equal(choose(g, 'yes'), false); assert.equal(g.choose(null, true, 'yes', g.event.id), false); assert.ok(g.choose(null, true, 'no', g.event.id), '大画面の代理'); assert.deepEqual([p.money, g.owed(p).length], [2499, 0]); ack(g);
  p.money = 9000; p.hand = ['C01', 'C02', 'C03'].map((type, i) => ({ iid: 'h' + i, type })); land(g, p, 91); assert.ok(choose(g, 'yes')); assert.deepEqual([g.prompt.name, p.money], ['swap', 6500]); assert.ok(choose(g, 'no')); assert.deepEqual([p.hand.length, p.money], [3, 6500]);
});

test('カードマス #108：残り2マスで使える4種類だけ。ほかのカードマスは14種類のまま', () => {
  const { g, P: [p] } = table(2), got = new Set(), all = new Set(); for (let i = 0; i < 400; i++) { got.add(g.drawType(p, def.tiles[107].event.cards)); all.add(g.drawType(p)); } assert.deepEqual([...got].sort(), ['C06', 'C07', 'C10', 'C11']); assert.equal(all.size, 14);
  land(g, p, 108); assert.equal(p.hand.length, 1); assert.ok(got.has(p.hand[0].type)); ack(g);
});

test('飲みマス #12：止まった人だけ。お金は動かず、パスもできる', () => { for (const k of ['done', 'pass']) { const { g, P: [p, q] } = table(3), m = [p.money, q.money]; land(g, p, 12); assert.deepEqual([g.mini.kind, g.mini.ids, g.mini.plain, g.mini.topic], ['toast', [p.id], true, null]); assert.ok(inp(g, p, k)); assert.deepEqual([p.money, q.money], m); if (g.mini) assert.ok(nx(g)); if (g.mini) nx(g, true); assert.equal(g.currentId, q.id); } });

test('10秒ストップ：#14は1対1、#33は全員。数字は3秒だけ。近い人が勝ち、見た目が同じときだけ1/1000秒まで出す', () => {
  const duel = (a, b) => { const { g, P: [p, q] } = table(3); land(g, p, 14); assert.ok(inp(g, p, 'pick', [q.id])); assert.ok(inp(g, q, 'join')); assert.equal(g.snapshot().mini.watchShowMs, 3000); assert.match(g.snapshot().mini.how, /最初の3秒だけ/); assert.ok(nx(g)); for (const x of [p, q]) assert.ok(inp(g, x, 'start')); g.vt += 10000; assert.ok(inp(g, p, 'stop', a)); assert.ok(inp(g, q, 'stop', b)); return { m: g.mini, p, q, t: g.mini.reveal && g.mini.reveal.answers.map((x) => x.text) }; };
  let r = duel(10040, 9700); assert.deepEqual([r.t, r.p.money, r.q.money], [['10.04秒', '9.70秒'], 5000 + R.duel, 5000 - R.duel]);
  r = duel(10044, 10041); assert.deepEqual([r.t, r.m.result.win], [['10.041秒', '10.044秒'], [r.q.id]]);
  r = duel(10041, 10041); assert.deepEqual([r.t, r.m.phase], [['10.04秒', '10.04秒'], 'reveal'], '同じなら、もう一度');
  const { g, P: [p] } = table(4); land(g, p, 33); assert.deepEqual([g.mini.kind, g.mini.ids.length, g.snapshot().mini.watchShowMs], ['group', 4, 3000]);
  const o = table(3, 5, 2); land(o.g, o.P[0], 33); assert.equal(o.g.snapshot().mini.watchShowMs, 0, '第2版の部屋は、はじめから数字なしのまま');
});

test('結果のボタン：どの版でも、出たときから押せる。自動で閉じる時間は5.5秒のまま', () => {
  for (const rev of [2, 3]) for (const host of [false, true]) { const { g, P: [p] } = table(2, 5, rev); land(g, p, 6); assert.equal(g.event.autoMs, 5500); assert.equal(g.event.openAt, undefined); const id = g.event.id; assert.ok(g.ack(host ? null : p.id, host, id)); assert.equal(g.ack(p.id, false, id), false, '二度押しで、次の人の番を飛ばさない'); }
  const { g, P: [p, q] } = table(2); land(g, p, 6); const t = g.vt; g.tick(); assert.equal(g.vt - t, 5500); assert.equal(g.currentId, q.id);
});

test('第2版の部屋：お宝・協賛はなく、内容は公開中のまま。最後まで遊べる', () => { for (let k = 0; k < 6; k++) { const S = play({ seed: 40 + k, players: 6, table: 'mixed', rev: 2 }); assert.equal(S.game.phase, 'over'); for (const p of S.game.players.values()) assert.equal(p.treasures.length, 0); } });
