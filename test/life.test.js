'use strict';
/*
 * ルール第2版（職業17種・カード12種・住宅・キャリア）の単体テスト
 *   node test/life.test.js
 * 時計と乱数を差し替えて、サーバーの処理だけを直接確かめる。
 */
const assert = require('assert');
const { loadBoards, validateBoard } = require('../src/game/graphBoard.js');
const { LifeGame, bandOf } = require('../src/game/lifeGame.js');
const vault = require('../src/game/stateVault.js');

const board = loadBoards().get('kamakura-72-v2');
const D = board.def, K = D.career;
let n = 0;
function test(name, fn) { try { fn(); n++; console.log('  ✔ ' + name); } catch (e) { console.error('  ✘ ' + name); throw e; } }

// 決まった並びの乱数（尽きたら簡単な擬似乱数）
function seeded(seed) { let a = seed >>> 0; return (m) => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) % m + 1; }; }
function make(names = ['A'], seed = 1) {
  const g = new LifeGame('TEST', board, () => {});
  g.rng = seeded(seed);
  g.later = (ms, fn) => { g.clearTimer(); g.job_ = fn; };
  const base = g.clearTimer.bind(g);
  g.clearTimer = () => { base(); g.job_ = null; };
  // 時間切れ：つながっている間は数えない。切れてからだけ数え、過ぎたら既定の選択になる
  g.timeout = () => { const a = g.prompt.actorId; assert(!g.job_ && !g.event.timeoutMs, 'つながっている間は待つ'); g.setConnected(a, false); assert(g.job_ && g.event.timeoutMs, '切れたら数え始める'); g.setConnected(a, true); assert(!g.job_ && !g.event.timeoutMs, '戻ったら数えるのをやめる'); g.setConnected(a, false); g.tick(); g.setConnected(a, true); };
  g.tick = () => { const f = g.job_; g.job_ = null; if (!f) return false; f(); return true; };
  // 自動で進むところまで進める（選択・ルーレット待ち・トークで止まる）
  g.run = (until) => { let k = 0; while (g.job_ && !(until && until(g))) { if (g.stage === 'choice') break; g.tick(); if (++k > 500) throw new Error('止まらない'); } };
  g.P = names.map((x) => { g.addPlayer('player_' + x, x); g.setConnected('player_' + x, true); return g.players.get('player_' + x); });
  g.start();
  g.P.forEach((p) => { p.hand = []; });
  return g;
}
// 次に出る値を決める（10面のときだけ使い、尽きたら元の乱数）
function rolls(g, list) { const base = g.rng, q = list.slice(); g.rng = (m) => (m === 10 && q.length ? q.shift() : base(m)); }
// 効果だけを見るため、駒を直接置く
function put(g, p, tileId, o = {}) {
  p.tileId = tileId; p.forkChoices = Object.assign({ T13: 'T14', T36: 'T37' }, o.fork); p.progress = board.progressOf(tileId, p.forkChoices);
  if (!(o.fork || board.isReachableWith(tileId, p.forkChoices))) throw new Error('置けない');
  Object.assign(p, o.set || {});
  if (!p.job && o.job !== null) g.setJob(p, o.job || 'J01');
}
const give = (g, p, type) => { const c = { iid: 'c' + g.nid(), type }; p.hand.push(c); return c; };
const spin = (g, p, v) => { rolls(g, [].concat(v)); assert(g.doSpin(p.id, false), 'スピンできる'); g.run(); };
const priv = (g, p, i = 0) => g.me(p.id).options[i];
const pick = (g, p, key) => { const r = g.choose(p.id, false, key, g.event.id); if (r) g.run(); return r; };

console.log('— 盤面データ —');
test('v2の盤面が検証を通り、職業17・カード12・住宅9通り・職業IDの重複なし', () => {
  assert.deepStrictEqual(validateBoard(D), []);
  assert.strictEqual(new Set(D.jobs.map((j) => j.id)).size, 17);
  assert.strictEqual(new Set(D.cards.types.map((c) => c.id)).size, 12);
  assert.deepStrictEqual(D.jobs.filter((j) => j.payType === 'fixed').map((j) => j.id), ['J01', 'J02', 'J03', 'J04', 'J05', 'J07', 'J14', 'J16']);
});
test('旧v1と新v2で、座標・分岐・経路・マス数が同じ', () => {
  const a = require('../public/shared/boards/kamakura-72-v1.json');
  assert.strictEqual(a.tiles.length, 72);
  a.tiles.forEach((t, i) => { const u = D.tiles[i]; assert.deepStrictEqual([t.id, t.zone, t.anchor, t.next], [u.id, u.zone, u.anchor, u.next]); });
});
test('どのルートでも給料日7回・4段階・見直し・カード配布2回を必ず通る', () => {
  const { allPaths } = require('../src/game/graphBoard.js');
  const ps = allPaths(D); assert.strictEqual(ps.length, 4);
  for (const path of ps) {
    const ev = path.map((id) => board.tile(id).event);
    assert.strictEqual(ev.filter((e) => e.type === 'pay').length, 7);
    assert.deepStrictEqual(ev.filter((e) => e.stageUp).map((e) => e.stageUp), [1, 2, 3]);
    assert.strictEqual(ev.filter((e) => e.review).length, 1);
    for (const id of D.cards.passGrantTiles) assert(path.includes(id));
    assert.strictEqual(ev.filter((e) => e.type === 'card').length, 4);
    assert.strictEqual(ev.filter((e) => e.careerOption).length, 1);
  }
});

console.log('— 就職 —');
test('候補は重複なし3つ・均等。止まるまで進めず、候補外と他人の選択は通らない', () => {
  const cnt = {};
  for (let s = 0; s < 4000; s++) {
    const g = make(['A'], s); const c = g.draw3(null);
    assert.strictEqual(new Set(c).size, 3); c.forEach((x) => { cnt[x] = (cnt[x] || 0) + 1; });
  }
  assert.strictEqual(Object.keys(cnt).length, 17);
  for (const v of Object.values(cnt)) assert(Math.abs(v - 12000 / 17) < 110, '偏り ' + v);
  const g = make(['A', 'B']); const [a, b] = g.P;
  put(g, a, 'T06', { job: null }); spin(g, a, 10);
  assert.strictEqual(a.tileId, 'T08'); assert.strictEqual(g.stage, 'choice');
  const keys = g.event.options.map((o) => o.key);
  assert.strictEqual(keys.length, 3); assert.strictEqual(g.event.detail.jobs.length, 3);
  assert(!g.choose(b.id, false, keys[0]), '他人は選べない');
  assert(!g.choose(a.id, false, 'j:' + D.jobs.find((j) => !keys.includes('j:' + j.id)).id), '候補外は選べない');
  assert(!g.doSpin(a.id, false), '選ぶまで進めない');
  assert(pick(g, a, keys[1])); assert.strictEqual('j:' + a.job, keys[1]);
  assert(!g.choose(a.id, false, keys[0]), '選び直せない');
  assert.strictEqual(g.currentId, b.id);
});
test('別の人が同じ職業を選べる', () => { const g = make(['A', 'B']); g.setJob(g.P[0], 'J05'); g.draw3 = () => ['J05', 'J06', 'J07']; g.beginTurn(g.P[1].id); put(g, g.P[1], 'T07', { job: null }); spin(g, g.P[1], 1); assert(pick(g, g.P[1], 'j:J05')); });

console.log('— 給与と能力 —');
// T09 → T10（給料日）へ1マス。戻り値は増えた額
function payday(jobId, payRolls, o = {}) {
  const g = make(['A', 'B'], 5), p = g.P[0];
  put(g, p, 'T09', { job: jobId }); Object.assign(p, o.set || {}); if (o.setup) o.setup(g, p);
  const m = p.money; const fr = payRolls;
  // 移動は必ず1（研究者などの移動能力が動かない職業だけで使う）
  g.testSpin = () => o.move || 1; rolls(g, fr);
  assert(g.doSpin(p.id, false)); g.run((x) => x.stage === 'choice' || x.stage === 'event');
  return { g, p, gain: p.money - m };
}
test('固定給8職は毎回同じ額。変動給9職は1〜10の全出目で低・中・高に分かれる', () => {
  for (const j of D.jobs) {
    if (j.payType === 'fixed') continue;
    for (let r = 1; r <= 10; r++) {
      const { gain, p, g } = payday(j.id, [r]);
      if (j.id === 'J11' && r <= 3) { assert.strictEqual(g.prompt.name, 'retryPay'); continue; }
      const base = j.payBands[r <= 3 ? 0 : r <= 7 ? 1 : 2]; assert.strictEqual(bandOf(r), r <= 3 ? 0 : r <= 7 ? 1 : 2);
      const a = j.ability, extra = a.id === 'payRoll' && a.on.includes(r) ? a.amount : a.id === 'linkPay' ? Math.min(15, Math.floor(base / 2)) : 0;
      assert.strictEqual(gain, base + extra, `${j.id} 出目${r}`); assert.strictEqual(p.lastNormal, base);
    }
  }
  for (const id of ['J07', 'J14']) assert.strictEqual(payday(id, []).gain, D.jobs.find((j) => j.id === id).fixedSalary);
});
test('J01 会社員：5か10で予約し、同じ移動の給料にも2倍。段階と昇給は倍に入り、副業は入らない。1回だけ', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T09', { job: 'J01' }); p.stage = 2; p.raise.common = 2; p.track = { type: 'sideJob', left: 2 };
  const m = p.money, normal = g.job('J01').fixedSalary + K.stages[2].add + 2;
  g.testSpin = () => 5; g.doSpin(p.id, false); g.run();
  const pay = p.lastPay; assert.strictEqual(pay.total, normal * 2 + K.sideJob.amount); assert.strictEqual(p.uses.J01, 1); assert(!p.bonusReady);
  assert(p.money >= m); g.beginTurn(p.id); g.testSpin = () => 10; g.doSpin(p.id, false); g.run(); assert(!p.bonusReady, '2回目は出ない');
});
test('J02 医師：就職後2回目の給料日だけ +12', () => {
  const ab = D.jobs[1].ability;
  assert.strictEqual(payday('J02', []).gain, D.jobs[1].fixedSalary);
  const r = payday('J02', [], { set: { payNo: 1 } }); assert.strictEqual(r.gain, D.jobs[1].fixedSalary + ab.amount);
  assert.strictEqual(payday('J02', [], { set: { payNo: 2 } }).gain, D.jobs[1].fixedSalary);
});
test('J03 研究者：1〜3のときだけ回し直せる。新しい出目で確定し、2回目はない', () => {
  for (let v = 1; v <= 10; v++) {
    const g = make(['A']), p = g.P[0]; put(g, p, 'T14', { job: 'J03' });
    rolls(g, [v, 2]); g.doSpin(p.id, false); g.run();
    if (v > 3) { assert(!p.uses.J03); continue; }
    assert.strictEqual(g.prompt.name, 'postSpin'); g.choose(p.id, false, 'ability', g.event.id);
    assert.strictEqual(g.spin.value, 2); g.run((x) => x.stage === 'moving'); assert.strictEqual(g.motion.requestedSteps, 2); assert.strictEqual(p.uses.J03, 1);
  }
});
test('J03：選ばずに時間が過ぎたら、元の出目で進む', () => { const g = make(['A']), p = g.P[0]; put(g, p, 'T14', { job: 'J03' }); spin(g, p, 1); assert.strictEqual(g.stage, 'choice'); g.timeout(); assert.strictEqual(g.motion.requestedSteps, 1); assert(!p.uses.J03); });
test('J04 大学教授：給料日のたびに加算（上限なし）', () => { for (const k of [0, 3, 6]) assert.strictEqual(payday('J04', [], { set: { payNo: k } }).gain, D.jobs[3].fixedSalary + D.jobs[3].ability.amount); });
function moveAbility(id, v, set) { const g = make(['A']), p = g.P[0]; put(g, p, 'T14', { job: id }); Object.assign(p, set || {}); const m = p.money; rolls(g, [v]); g.doSpin(p.id, false); g.run((x) => x.stage === 'moving' || x.stage === 'choice'); return { g, p, gain: p.money - m, steps: g.motion ? g.motion.requestedSteps : null }; }
test('J05・J07・J10・J12：全出目で条件どおり。上限の回数で止まる', () => {
  for (const id of ['J05', 'J07', 'J10', 'J12']) {
    const a = D.jobs.find((j) => j.id === id).ability;
    for (let v = 1; v <= 10; v++) assert.strictEqual(moveAbility(id, v).gain, a.on.includes(v) ? a.amount : 0, `${id} ${v}`);
    assert.strictEqual(moveAbility(id, a.on[0], { uses: { [id]: a.limit } }).gain, 0);
    assert.strictEqual(moveAbility(id, a.on[0], { uses: { [id]: a.limit - 1 } }).gain, a.amount);
  }
});
test('J06・J08・J09・J15：給料の追加は上限の回数まで', () => {
  for (const id of ['J06', 'J08', 'J09', 'J15']) {
    const j = D.jobs.find((x) => x.id === id), a = j.ability, r = a.on[0], base = j.payBands[bandOf(r)];
    assert.strictEqual(payday(id, [r], { set: { uses: { [id]: a.limit } } }).gain, base); assert.strictEqual(payday(id, [r], { set: { uses: { [id]: a.limit - 1 } } }).gain, base + a.amount);
  }
});
test('J11 俳優：1〜3で移動の途中でも止まって選べる。回し直した結果を必ず採用し、続きから進む', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T09', { job: 'J11' }); const m = p.money;
  g.testSpin = () => 3; rolls(g, [2, 9]); g.doSpin(p.id, false); g.run();
  assert.strictEqual(p.tileId, 'T10'); assert.strictEqual(g.prompt.name, 'retryPay'); assert.strictEqual(p.money, m, '選ぶ前には払われない');
  assert(pick(g, p, 'retry')); assert.strictEqual(p.lastPay.roll, 9); assert.strictEqual(p.tileId, 'T12'); assert.strictEqual(p.uses.J11, 1);
  assert.strictEqual(payday('J11', [1], { set: { uses: { J11: 1 } } }).gain, g.job('J11').payBands[0]);
});
test('J13・J16：条件の出目で追加移動。強制停止は越えず、足した先で再発動しない', () => {
  for (const id of ['J13', 'J16']) { const a = D.jobs.find((j) => j.id === id).ability; for (let v = 1; v <= 10; v++) assert.strictEqual(moveAbility(id, v).steps, v + (a.on.includes(v) ? a.steps : 0)); assert.strictEqual(moveAbility(id, a.on[0], { uses: { [id]: a.limit } }).steps, a.on[0]); }
  const g = make(['A']), p = g.P[0]; put(g, p, 'T11', { job: 'J16' }); spin(g, p, 1); assert.strictEqual(p.tileId, 'T13');
});
test('J14 パティシエ：就職後3・6・9回目の手番だけ', () => {
  const hit = []; for (let k = 0; k < 12; k++) if (moveAbility('J14', 4, { jobTurns: k, uses: {} }).gain > 0) hit.push(k + 1);
  assert.deepStrictEqual(hit, [3, 6, 9]);
});
test('J17 個人投資家：直前の人の通常給の半額（最大15）。相手は減らない。相手が未受給なら自分の額', () => {
  const run = (setup) => { const g = make(['A', 'B', 'C']), [a, b, c] = g.P; put(g, a, 'T09', { job: 'J17' }); setup(g, a, b, c); const mb = b.money; g.testSpin = () => 1; rolls(g, [5]); g.doSpin(a.id, false); g.run((x) => x.stage === 'event'); assert.strictEqual(b.money, mb); return a.lastPay.total - a.lastNormal; };
  assert.strictEqual(run((g, a, b, c) => { b.lastNormal = 25; c.lastNormal = 60; g.doneTurns = [c.id, b.id, a.id]; }), 12);
  assert.strictEqual(run((g, a, b) => { b.lastNormal = 60; g.doneTurns = [b.id]; }), 15);
  assert.strictEqual(run((g, a, b) => { g.doneTurns = [b.id]; }), 10);
  assert.strictEqual(run(() => {}), 10);
});
test('同じ給料日は1回しか支払われない', () => { const { g, p } = payday('J05', [], { move: 1 }); const m = p.money; g.flow = { tasks: ['pay'], landing: false, sum: 0 }; g.runFlow(); assert.strictEqual(p.money, m); });

console.log('— キャリア —');
function review(o = {}) { const g = make(['A', 'B'], o.seed || 3), p = g.P[0]; put(g, p, 'T27', { job: o.job || 'J05' }); p.stage = 1; for (const t of ['T10', 'T22']) p.done['pay:' + t] = true; Object.assign(p, o.set || {}); (o.cards || []).forEach((c) => give(g, p, c)); g.testSpin = () => 10; g.doSpin(p.id, false); g.run(); return { g, p }; }
test('T28は必ず止まり、給料のあとに見直し。継続できる', () => {
  const { g, p } = review(); assert.strictEqual(p.tileId, 'T28'); assert.strictEqual(g.prompt.name, 'review'); assert.strictEqual(p.lastPay.tileId, 'T28');
  assert.strictEqual(g.event.options.length, 8); const m = p.money; assert(pick(g, p, 'keep')); assert.strictEqual(p.money, m); assert.deepStrictEqual(p.reviews.map((r) => r.choice), ['keep']);
  assert.strictEqual(g.currentId, g.P[1].id);
});
test('昇進・資格・研修：費用と昇給が1回だけ入り、合計は上限+4まで', () => {
  for (const [key, field, add, cost] of [['promotion', 'promo', K.promotion.raise, K.promotion.cost || 0], ['license', 'common', K.license.raise, K.license.cost], ['training', 'common', K.training.raise, K.training.cost]]) {
    const { g, p } = review(), m = p.money, id = g.event.id; assert(g.choose(p.id, false, key, id)); assert(!g.choose(p.id, false, key, id), '連打は無効'); assert.strictEqual(p.money, m - cost); assert.strictEqual(p.raise[field], add);
  }
  const { g } = review({ set: { raise: { promo: 2, common: 2 } } }); for (const k of ['promotion', 'license', 'training']) assert(g.event.options.find((o) => o.key === k).disabled, k);
  const r = review({ set: { raise: { promo: 0, common: 3 } } }); assert(pick(r.g, r.p, 'promotion')); assert.strictEqual(r.g.raiseOf(r.p), 4);
  assert(review({ set: { license: true } }).g.event.options.find((o) => o.key === 'license').disabled);
});
test('昇給の説明は、上限までに実際に上がる額と同じ（見直し・研修マス・研修応援券）', () => {
  const said = (t) => Number(/給料 \+(\d+)万円/.exec(t)[1]);
  for (let common = 0; common < K.raiseCap; common++) for (const key of ['promotion', 'license', 'training']) {
    const { g, p } = review({ set: { raise: { promo: 0, common } } }), o = g.event.options.find((x) => x.key === key), before = g.raiseOf(p);
    assert(pick(g, p, key)); assert.strictEqual(said(o.text), g.raiseOf(p) - before, `${key} 昇給済み${common}`);
  }
  const g = make(), p = g.P[0]; g.setJob(p, 'J02'); p.stage = 1; p.money = 50; p.raise = { promo: 0, common: K.raiseCap - 1 }; give(g, p, 'C06'); g.askTraining(p);
  assert.strictEqual(said(g.event.text), 1); assert(g.prompt.priv.length && g.prompt.priv.every((o) => said(o.text) === 1));
});
test('昇進は新卒では選べない。お金が足りないコースは理由つきで選べない', () => {
  const a = review({ set: { stage: 0 } }); assert(a.g.event.options.find((o) => o.key === 'promotion').disabled);
  const b = review({ set: { money: -40 } }), o = b.g.event.options.find((x) => x.key === 'training'); assert(o.disabled && /お金/.test(o.reason)); assert(!b.g.choose(b.p.id, false, 'training')); assert(b.g.choose(b.p.id, false, 'keep'));
});
test('転職：現職以外の3候補。戻っても引き直しにならない。段階・資格は残り、昇進とボーナス予約は外れる', () => {
  const { g, p } = review({ job: 'J01', set: { raise: { promo: 2, common: 1 }, license: true, bonusReady: false } }); p.bonusReady = true;
  const m = p.money; pick(g, p, 'change'); const c = g.event.options.map((o) => o.key); assert.strictEqual(c.length, 4); assert(!c.includes('j:J01'));
  assert.strictEqual(g.event.detail.loses.length, 2);
  pick(g, p, 'back'); pick(g, p, 'change'); assert.deepStrictEqual(g.event.options.map((o) => o.key), c);
  assert(pick(g, p, c[0])); assert.strictEqual('j:' + p.job, c[0]); assert.deepStrictEqual(p.raise, { promo: 0, common: 1 }); assert(p.license && !p.bonusReady && p.stage === 1); assert.strictEqual(p.money, m - K.jobChange.firstCost);
});
test('転職して元の職業へ戻っても、能力の回数は戻らない', () => { const { g, p } = review({ job: 'J01', set: { uses: { J05: 3 } } }); g.draw3 = () => ['J05', 'J06', 'J07']; pick(g, p, 'change'); pick(g, p, 'j:J05'); assert.strictEqual(g.abilityLeft(p), 0); assert.strictEqual(p.payNo, 0); });
test('起業・副業・独立は1ゲームで1つだけ。回数どおりに終わる', () => {
  for (const [key, pays] of [['startup', K.startup.pays], ['sideJob', K.sideJob.pays]]) {
    const { g, p } = review(); assert(pick(g, p, key)); let k = 0;
    for (const t of ['T35', 'T48', 'T56', 'T64']) { const f = { sum: 0 }; g.settlePay(p, board.tile(t), f, null); if (f.pay.lines.length > 1) k++; }
    assert.strictEqual(k, pays); for (const x of g.careerOptions(p).filter((o) => ['startup', 'sideJob', 'independent'].includes(o.key))) assert(x.disabled);
  }
  const { g, p } = review(); assert(pick(g, p, 'independent')); for (const r of [1, 5, 10]) { rolls(g, [r]); const f = { sum: 0 }; g.settlePay(p, board.tile(['T35', 'T48', 'T56'][[1, 5, 10].indexOf(r)]), f, null); assert.strictEqual(f.pay.lines[1].amount, K.independent.bands[bandOf(r)]); }
  assert(review({ job: 'J06' }).g.event.options.find((o) => o.key === 'independent').disabled);
});
test('段階：T22・T35・T56の給料のあとに上がり、その給料は前の段階で計算される', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T21', { job: 'J05', fork: { T13: 'T18' } }); g.testSpin = () => 4; const s = g.job('J05').fixedSalary; g.doSpin(p.id, false); g.run();
  assert.strictEqual(p.lastPay.normal, s); assert.strictEqual(p.stage, 1); const f = { sum: 0 }; g.settlePay(p, board.tile('T28'), f, null); assert.strictEqual(p.lastPay.normal, s + K.stages[1].add);
});

console.log('— カード —');
test('開始時に全員1枚。T22・T48は通過でも着地でも1回だけ。カードマスは着地だけ', () => {
  const g = new LifeGame('TEST', board, () => {}); for (const x of ['A', 'B', 'C']) g.addPlayer('player_' + x, x); g.start(); for (const p of g.players.values()) assert.strictEqual(p.hand.length, 1); g.clearTimer();
  for (const v of [1, 3]) { const h = make(['A']), p = h.P[0]; put(h, p, 'T21', { job: 'J05', fork: { T13: 'T18' } }); spin(h, p, v); assert.strictEqual(p.hand.length, 1); }
  const a = make(['A']), p = a.P[0]; put(a, p, 'T31'); spin(a, p, 2); assert.strictEqual(p.hand.length, 1); const b = make(['A']), q = b.P[0]; put(b, q, 'T31'); spin(b, q, 3); assert.strictEqual(q.hand.length, 0);
});
test('手札は3枚まで。いっぱいなら「受け取らない」か「入れ替え」。4枚にならない', () => {
  for (const mode of ['no', 'swap', 'time']) {
    const g = make(['A']), p = g.P[0]; put(g, p, 'T31', { job: 'J05' }); const old = ['C04', 'C10', 'C12'].map((c) => give(g, p, c)); spin(g, p, 2);
    assert.strictEqual(g.prompt.name, 'swap'); assert.strictEqual(p.hand.length, 3); assert(!JSON.stringify(g.snapshot()).includes(g.cardType(p.pendingCard.type).name), '全員向けにカード名を出さない');
    const nw = p.pendingCard.iid; assert.strictEqual(g.me(p.id).pendingCard.iid, nw);
    if (mode === 'time') g.timeout(); else assert(g.choose(p.id, false, mode === 'no' ? 'no' : 'swap:' + old[1].iid));
    assert.strictEqual(p.hand.length, 3); assert.strictEqual(p.hand.some((c) => c.iid === nw), mode === 'swap');
  }
});
test('C01：+2。STOPで止まる。1手番に1枚だけ。追加移動の能力とは重ならず、能力の回数も減らない', () => {
  const g = make(['A']), p = g.P[0]; put(g, p, 'T14', { job: 'J16' }); const c = give(g, p, 'C01'), d = give(g, p, 'C08'); assert(g.useCard(p.id, c.iid)); assert(!g.useCard(p.id, c.iid), '連打は無効'); assert(!g.useCard(p.id, d.iid), '2枚目は使えない');
  rolls(g, [1]); g.doSpin(p.id, false); g.run((x) => x.stage === 'moving'); assert.strictEqual(g.motion.requestedSteps, 3); assert(!p.uses.J16);
  const h = make(['A']), q = h.P[0]; put(h, q, 'T12'); h.useCard(q.id, give(h, q, 'C01').iid); spin(h, q, 3); assert.strictEqual(q.tileId, 'T13');
});
test('C02：−1（最小1）。C03：回し直して新しい出目で確定', () => {
  let g = make(['A']), p = g.P[0]; put(g, p, 'T14', { job: 'J06' }); give(g, p, 'C02'); rolls(g, [4]); g.doSpin(p.id, false); g.run(); assert.strictEqual(g.prompt.name, 'postSpin'); g.choose(p.id, false, priv(g, p).key); assert.strictEqual(g.motion.requestedSteps, 3); assert.strictEqual(p.hand.length, 0);
  g = make(['A']); p = g.P[0]; put(g, p, 'T14', { job: 'J06' }); give(g, p, 'C02'); rolls(g, [1]); g.doSpin(p.id, false); g.run((x) => x.stage !== 'spinning'); assert.strictEqual(g.stage, 'moving', '1のときは聞かない');
  g = make(['A']); p = g.P[0]; put(g, p, 'T14', { job: 'J06' }); give(g, p, 'C03'); give(g, p, 'C02'); rolls(g, [2, 7]); g.doSpin(p.id, false); g.run(); g.choose(p.id, false, g.me(p.id).options.find((o) => /再挑戦/.test(o.label)).key); g.run((x) => x.stage === 'moving' || x.stage === 'choice'); assert.strictEqual(g.stage, 'moving'); assert.strictEqual(g.motion.requestedSteps, 7); assert.strictEqual(p.hand.length, 1);
});
test('C04：マイナスのマスで最大5。0より得にならない。ホストは代理で使えず、内容も見えない', () => {
  const go = (key) => { const g = make(['A']), p = g.P[0]; put(g, p, 'T10', { job: 'J05' }); const c = give(g, p, 'C04'); const m = p.money; g.testSpin = () => 1; g.doSpin(p.id, false); g.run(); if (key === 'host') { assert(!g.choose(null, true, 'card:' + c.iid)); assert(!JSON.stringify(g.snapshot()).includes('お守り')); key = 'no'; g.choose(null, true, 'no'); } else g.choose(p.id, false, key === 'card' ? 'card:' + c.iid : 'no'); return [p.money - m, p.hand.length]; };
  const extra = D.jobs[4].ability.amount; assert.deepStrictEqual(go('card'), [-3 + extra, 0]); assert.deepStrictEqual(go('no'), [-8 + extra, 1]); assert.deepStrictEqual(go('host'), [-8 + extra, 1]);
  const g = make(['A']), p = g.P[0]; put(g, p, 'T05'); give(g, p, 'C04'); const m = p.money; g.testSpin = () => 1; g.doSpin(p.id, false); g.run(); pick(g, p, priv(g, p).key); assert.strictEqual(p.money, m);
});
const HOUSE = (o = {}) => Object.assign({ owning: true, sold: false, regionId: 'west', gradeId: 'compact', plotId: 'west-0', wall: 'ivory', roof: 'charcoal', price: 70, pricePaid: 70, maintenance: 9, resale: 85 }, o);
test('C05：点検費を最大4へらす。通過の途中でも止まって選べ、続きから進む', () => {
  for (const use of [true, false]) { const g = make(['A']), p = g.P[0]; put(g, p, 'T53', { job: 'J06', set: { house: HOUSE() } }); give(g, p, 'C05'); const m = p.money; g.testSpin = () => 2; g.doSpin(p.id, false); g.run(); assert.strictEqual(p.tileId, 'T54'); assert.strictEqual(p.money, m); g.choose(p.id, false, use ? priv(g, p).key : 'no'); g.run(); assert.strictEqual(p.tileId, 'T55'); assert.strictEqual(p.money, m - (use ? 5 : 9) + 10); assert.strictEqual(p.hand.length, use ? 0 : 1); }
});
test('C06・C07：費用が減り、0未満にはならない。見送ればカードは残る', () => {
  for (const [c, key, cost, cut] of [['C06', 'training', K.training.cost, 4], ['C07', 'license', K.license.cost, 5]]) {
    const { g, p } = review({ cards: [c] }), m = p.money, o = priv(g, p); assert(o.key.startsWith(key)); pick(g, p, o.key); assert.strictEqual(p.money, m - Math.max(0, cost - cut)); assert.strictEqual(p.hand.length, 0);
    const r = review({ cards: [c] }); pick(r.g, r.p, 'keep'); assert.strictEqual(r.p.hand.length, 1);
  }
  const g = make(['A']), p = g.P[0]; put(g, p, 'T24'); give(g, p, 'C06'); g.testSpin = () => 1; g.doSpin(p.id, false); g.run(); const m = p.money; pick(g, p, priv(g, p).key); assert.strictEqual(m - p.money, Math.max(0, K.training.cost - 4)); assert.strictEqual(p.raise.common, K.training.raise);
});
test('C08：その場で+6。C09：相手が承認したときだけ双方+3、断りと時間切れは残る', () => {
  let g = make(['A', 'B']), [p, q] = g.P; let m = p.money; assert(g.useCard(p.id, give(g, p, 'C08').iid)); assert.strictEqual(p.money, m + 6); assert.strictEqual(g.stage, 'await_spin');
  for (const mode of ['yes', 'no', 'time']) {
    g = make(['A', 'B']); [p, q] = g.P; const c = give(g, p, 'C09'); m = [p.money, q.money]; assert(!g.useCard(p.id, c.iid, p.id), '自分は誘えない'); assert(g.useCard(p.id, c.iid, q.id)); assert.strictEqual(g.event.actorId, q.id); assert(!g.choose(p.id, false, 'yes'), '本人が代わりに承認できない');
    if (mode === 'time') g.timeout(); else assert(g.choose(q.id, false, mode)); const d = mode === 'yes' ? 3 : 0; assert.deepStrictEqual([p.money, q.money], [m[0] + d, m[1] + d]); assert.strictEqual(p.hand.length, mode === 'yes' ? 0 : 1); assert.strictEqual(g.stage, 'await_spin'); assert.strictEqual(g.currentId, p.id); if (mode !== 'yes') assert(!g.useCard(p.id, c.iid, q.id), '同じ番に誘い直せない'); assert(g.doSpin(p.id, false));
  }
  g = make(['A']); p = g.P[0]; m = p.money; assert(g.useCard(p.id, give(g, p, 'C09').iid)); assert.strictEqual(p.money, m + 3);
});
test('C09：誘われた人が退出しても止まらない', () => { const g = make(['A', 'B', 'C']), [p, q] = g.P; g.useCard(p.id, give(g, p, 'C09').iid, q.id); g.removePlayer(q.id); assert.strictEqual(g.stage, 'await_spin'); assert.strictEqual(g.currentId, p.id); assert.strictEqual(p.hand.length, 1); });
test('C10：失敗の損を最大4へらす。成功しても使い切り', () => { for (const [v, d] of [[1, -4], [9, 24]]) { const g = make(['A']), p = g.P[0]; put(g, p, 'T17', { job: 'J06', fork: { T13: 'T14' } }); p.forkChoices.T13 = 'T18'; p.tileId = 'T13'; p.progress = 13; const c = give(g, p, 'C10'); assert(!g.useCard(p.id, c.iid), '移動の前には使えない'); g.testSpin = () => 1; g.doSpin(p.id, false); g.run(); assert.strictEqual(p.tileId, 'T18'); const m = p.money; assert(g.useCard(p.id, c.iid)); g.testSpin = () => v; g.doSpin(p.id, false); g.run((x) => x.stage === 'event'); assert.strictEqual(p.money - m, d); assert.strictEqual(p.hand.length, 0); } });
test('C12：対象の収入マスだけ+4', () => { const g = make(['A']), p = g.P[0]; put(g, p, 'T54'); p.progress = board.progressOf('T54', p.forkChoices); give(g, p, 'C12'); let m = p.money; g.testSpin = () => 1; g.doSpin(p.id, false); g.run(); pick(g, p, priv(g, p).key); assert.strictEqual(p.money - m, 14); const h = make(['A']), q = h.P[0]; put(h, q, 'T56'); give(h, q, 'C12'); m = q.money; h.testSpin = () => 1; h.doSpin(q.id, false); h.run((x) => x.stage !== 'moving' && x.stage !== 'spinning'); assert.strictEqual(q.money - m, 8); });
test('使える場面が残っていないカードと、持っている種類は配られない', () => { const g = make(['A']), p = g.P[0]; put(g, p, 'T48'); give(g, p, 'C01'); for (let i = 0; i < 400; i++) { const t = g.drawType(p); assert(!['C01', 'C05', 'C06', 'C07', 'C11'].includes(t), t); } });

console.log('— 住宅 —');
function house(o = {}) { const g = make(o.names || ['A', 'B']), p = g.P[0]; put(g, p, 'T46', { job: 'J05', fork: { T13: 'T14', T36: 'T42' } }); p.money = o.money == null ? 300 : o.money; (o.cards || []).forEach((c) => give(g, p, c)); g.testSpin = () => 9; g.doSpin(p.id, false); g.run(); assert.strictEqual(p.tileId, 'T47'); return { g, p }; }
test('9通りすべて：価格・色が保存され、二重に買えない。点検2回と売却1回の損益が表どおり', () => {
  for (const r of D.housing.regions) for (const gr of D.housing.grades) {
    const { g, p } = house(), v = D.housing.prices[r.id][gr.id]; const m = p.money; pick(g, p, 'r:' + r.id); pick(g, p, 'g:' + gr.id); const id = g.event.id; assert(g.choose(p.id, false, 'c:sage:slate', id)); assert.strictEqual(g.event.id, id); assert(!g.choose(p.id, false, 'c:pink:slate', id), '一覧にない色は不可'); assert(g.choose(p.id, false, 'buy', id)); assert(!g.choose(p.id, false, 'buy', id));
    assert.strictEqual(p.money, m - v.purchase); assert.deepStrictEqual([p.house.regionId, p.house.gradeId, p.house.wall, p.house.roof], [r.id, gr.id, 'sage', 'slate']);
    for (const t of ['T54', 'T62', 'T54']) g.payMaint(p, board.tile(t), { sum: 0, landing: false }, 0); const b = p.money; p.tileId = 'T71'; g.currentId = p.id; g.landGoal(p, board.tile('T71')); assert.strictEqual(p.result.sale, v.resale); assert.strictEqual(p.money - b, v.resale + D.finishBonus[0]);
    assert.strictEqual(p.money - D.finishBonus[0] - m, v.resale - v.purchase - 2 * v.maintenance);
  }
});
test('見送り・資金不足：支払いなし。買えない等級は選べない', () => { let { g, p } = house(); let m = p.money; pick(g, p, 'skip'); assert.strictEqual(p.money, m); assert(!p.house); ({ g, p } = house({ money: 10 })); assert(g.event.options.filter((o) => o.key.startsWith('r:')).every((o) => o.disabled)); assert(!g.choose(p.id, false, 'r:west')); assert(pick(g, p, 'skip')); });
test('C11：割引で買える等級が本人にだけ開く。見送れば残る。売却額は変わらない', () => {
  const min = D.housing.prices.west.compact.purchase, { g, p } = house({ money: min - 5, cards: ['C11'] }); pick(g, p, 'r:west'); assert(!g.choose(null, true, 'g:compact')); assert(pick(g, p, 'g:compact')); assert(!g.choose(p.id, false, 'buy')); assert(pick(g, p, priv(g, p).key)); assert.strictEqual(p.money, 3); assert.strictEqual(p.house.resale, D.housing.prices.west.compact.resale);
  const s = house({ cards: ['C11'] }); pick(s.g, s.p, 'skip'); assert.strictEqual(s.p.hand.length, 1);
});
test('8人が同じ地域を買っても区画が重ならない', () => { for (const r of ['west', 'tebiro', 'yama']) { const g = make(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']), plots = new Set(); for (const p of g.P) { g.beginTurn(p.id); put(g, p, 'T47'); p.money = 300; g.land(p); g.choose(p.id, false, 'r:' + r); g.choose(p.id, false, 'g:compact'); g.choose(p.id, false, 'buy'); plots.add(p.house.plotId); g.clearTimer(); } assert.strictEqual(plots.size, 8); } });

console.log('— 通し・公開範囲・復元 —');
// でたらめに操作して最後まで進める。毎回、手札と金額の不変条件を確かめる
function autoplay(g, rnd, each) {
  for (let k = 0; g.phase === 'playing'; k++) {
    assert(k < 60000, '終わらない');
    if (each) each(g, k);
    if (g.stage === 'await_spin') { const p = g.current, c = p.hand.find((x) => g.cardState(p, x).usable); if (c && rnd(2) === 1) { const t = g.order.find((id) => id !== p.id && !g.players.get(id).goaled); if (g.useCard(p.id, c.iid, t)) continue; } assert(g.doSpin(p.id, false)); } else if (g.stage === 'choice') { const a = g.prompt.actorId, os = g.event.options.filter((o) => !o.disabled).concat(g.prompt.priv); assert(os.length); assert(g.choose(a, false, os[rnd(os.length) - 1].key, g.event.id)); } else if (g.stage === 'event' && !g.job_) assert(g.ack(g.currentId, false)); else assert(g.tick());
  }
}
test('1・2・4・8人で各60ゲーム：完走、手札3枚以内、給料7回・見直し1回以上・全員ゴール', () => {
  const branches = new Set();
  for (const k of [1, 2, 4, 8]) for (let s = 0; s < 60; s++) {
    const g = make('ABCDEFGH'.slice(0, k).split(''), s * 97 + k), rnd = seeded(s + 7); autoplay(g, rnd, () => { for (const p of g.players.values()) assert(p.hand.length <= 3); });
    for (const p of g.P) { assert(p.goaled && p.job && p.reviews.length >= 1 && p.stage === 3); assert.strictEqual(Object.keys(p.done).filter((x) => x.startsWith('pay:')).length, 7); assert.strictEqual(p.progress, 62); assert.strictEqual(p.raise.promo + p.raise.common <= 4, true); branches.add(Object.values(p.forkChoices).join()); assert.strictEqual(p.result.cash + p.result.sale + p.result.bonus, p.result.total); }
  }
  assert.strictEqual(branches.size, 4, '分岐4経路すべて');
});
test('全員向けの状態に、手札の種類・本人の秘密の選択肢が一度も出ない', () => {
  for (let s = 0; s < 40; s++) { const g = make(['A', 'B', 'C'], s + 500); autoplay(g, seeded(s), () => { const x = JSON.stringify(g.snapshot()); for (const p of g.players.values()) for (const c of p.hand.concat(p.pendingCard || [])) assert(!x.includes(`"${c.iid}"`) && !x.includes(':' + c.iid), g.prompt && g.prompt.name); }); }
});
test('どの場面で復元しても、同じ操作なら最後の結果まで完全に一致する', () => {
  const play = (seed, cutAt) => {
    let g = make(['A', 'B', 'C'], seed); const rnd = seeded(seed + 1); let stage = null;
    for (let k = 0; g.phase === 'playing'; k++) {
      if (k === cutAt) { stage = g.stage; const h = make(['Z'], 1); h.clearTimer(); const sealed = vault.seal(g.exportState(), 'k'.repeat(32)); assert(!Buffer.from(sealed, 'base64').includes('"hand"')); assert.strictEqual(vault.open(sealed, 'x'.repeat(32)), null); assert(h.importState(vault.open(sealed, 'k'.repeat(32)))); h.rng = g.rng; for (const p of h.players.values()) p.connected = true; g = h; }
      if (g.stage === 'await_spin') { const p = g.current, c = p.hand.find((x) => g.cardState(p, x).usable); if (c && rnd(2) === 1 && g.useCard(p.id, c.iid, g.order.find((id) => id !== p.id && !g.players.get(id).goaled))) continue; g.doSpin(p.id, false); } else if (g.stage === 'choice') { const os = g.event.options.filter((o) => !o.disabled).concat(g.prompt.priv); g.choose(g.prompt.actorId, false, os[rnd(os.length) - 1].key); } else if (g.stage === 'event' && !g.job_) g.ack(g.currentId, false); else assert(g.tick(), '止まった ' + g.stage);
    }
    return { sig: JSON.stringify(g.ranking.map((r) => [r.name, r.money, r.finishOrder])), stage };
  };
  const seen = {}; for (let s = 0; s < 6; s++) { const ref = play(s, -1).sig; for (let c = 0; c < 260; c += 3) { const r = play(s, c); assert.strictEqual(r.sig, ref, `seed${s} cut${c}`); if (r.stage) seen[r.stage] = (seen[r.stage] || 0) + 1; } }
  assert.deepStrictEqual(Object.keys(seen).sort(), ['await_spin', 'choice', 'event', 'moving', 'spinning']);
});
test('控えが改ざんされていたら使わない。公開状態だけでも、所持金・職業・家を戻して最後まで進める', () => {
  const s = vault.seal({ a: 1 }, 'k'); const b = Buffer.from(s, 'base64'); b[b.length - 1] ^= 1; assert.strictEqual(vault.open(b.toString('base64'), 'k'), null);
  for (let i = 0; i < 60; i++) { const g = make(['A', 'B'], i + 40), stop = 20 + i * 4; let snap = null; try { autoplay(g, seeded(i), (_, k) => { if (k === stop) { snap = JSON.parse(JSON.stringify(g.snapshot())); throw new Error('cut'); } }); } catch (e) { if (e.message !== 'cut') throw e; } if (!snap) continue; const h = make(['Z'], i); assert(h.restore(snap)); for (const q of snap.players) { const p = h.players.get(q.id); assert.strictEqual(p.tileId, q.tileId); assert.strictEqual(p.job, q.job ? q.job.id : null); assert.deepStrictEqual(p.house && [p.house.plotId, p.house.wall], q.house && [q.house.plotId, q.house.wall]); } autoplay(h, seeded(i)); assert.strictEqual(h.ranking.length, 2); }
});
test('古い番のスピン・他人のスピンは無効。やり直しで手札と家が消える', () => { const g = make(['A', 'B']), [a, b] = g.P; const old = g.askId; assert(!g.doSpin(b.id, false)); assert(g.doSpin(a.id, false, old)); assert(!g.doSpin(a.id, false, old)); g.beginTurn(a.id); assert(!g.doSpin(a.id, false, old)); a.house = HOUSE(); give(g, a, 'C01'); g.reset(); assert(!a.house && !a.hand.length && g.phase === 'lobby'); });
test('待ち人数：現在0・次1。ゴールした人は数えない', () => { const g = make(['A', 'B', 'C']); assert.deepStrictEqual(g.snapshot().players.map((p) => p.turnsUntil), [0, 1, 2]); g.P[1].goaled = true; assert.deepStrictEqual(g.snapshot().players.map((p) => p.turnsUntil), [0, null, 1]); });
console.log(`\n✅ ${n} 件すべて合格`);
