'use strict';
/*
 * 鎌倉72マス（有向グラフ盤面）のサーバーロジック試験
 *   node test/game72.test.js
 */
const assert = require('assert');
const { CONFIG } = require('../public/shared/board.js');
Object.assign(CONFIG, { spinMs: 1, stepMs: 1, resultHoldMs: 1, autoEventMs: 1 });
const { validateBoard, allPaths, loadBoards } = require('../src/game/graphBoard.js');
const { GraphGame } = require('../src/game/graphGame.js');

const board = loadBoards().get('kamakura-72-v1');
const def = board.def;
let passed = 0;
const ok = (name) => { passed++; console.log('  ✔ ' + name); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn, ms = 4000) {
  const t0 = Date.now();
  while (!fn()) { if (Date.now() - t0 > ms) throw new Error('timeout'); await wait(2); }
}

(async () => {
  console.log('盤面データ');
  assert.deepStrictEqual(validateBoard(def), []);
  assert.strictEqual(def.tiles.length, 72);
  assert.strictEqual(new Set(def.tiles.map((t) => t.id)).size, 72);
  assert.strictEqual(def.tiles.reduce((n, t) => n + t.next.length, 0), 73);
  const paths = allPaths(def);
  assert.strictEqual(paths.length, 4);
  paths.forEach((p) => assert.strictEqual(p.length - 1, 62));
  ok('G01 72ノード・73辺・4経路すべて62辺');

  // 壊れた盤面はバリデータが弾く
  const broken = JSON.parse(JSON.stringify(def));
  broken.tiles[5].next = ['T99'];
  assert.ok(validateBoard(broken).length > 0);
  const cyc = JSON.parse(JSON.stringify(def));
  cyc.tiles.find((t) => t.id === 'T30').next = ['T29'];
  assert.ok(validateBoard(cyc).length > 0);
  ok('G01 不正な next・サイクルを起動時に検出');

  console.log('移動計画');
  assert.deepStrictEqual(board.plan('T00', 10, {}).slice(-1), ['T08']);
  assert.deepStrictEqual(board.plan('T09', 10, {}).slice(-1), ['T13']);
  assert.deepStrictEqual(board.plan('T13', 10, {}), []); // 未選択の分岐からは進まない
  assert.deepStrictEqual(board.plan('T13', 3, { T13: 'T18' }), ['T18', 'T19', 'T20']);
  assert.deepStrictEqual(board.plan('T13', 6, { T13: 'T14' }), ['T14', 'T15', 'T16', 'T17', 'T22', 'T23']);
  assert.deepStrictEqual(board.plan('T30', 10, { T13: 'T14' }).slice(-1), ['T36']);
  assert.deepStrictEqual(board.plan('T36', 10, { T36: 'T42' }).slice(-1), ['T47']);
  assert.deepStrictEqual(board.plan('T36', 10, { T36: 'T37' }).slice(-1), ['T47']);
  assert.deepStrictEqual(board.plan('T66', 10, {}).slice(-1), ['T71']);
  ok('G04 出目が大きくても T08/T13/T36/T47/T71 で停止');
  ok('G05 選んだ辺だけへ進み、合流する');

  console.log('対戦シミュレーション（4経路 × 複数回）');
  let bought = 0, skipped = 0;
  for (let round = 0; round < 12; round++) {
    let snap = null;
    const g = new GraphGame('TEST', board, (s) => { snap = s; });
    const pay = {};
    const orig = g.commitPassEffects.bind(g);
    g.commitPassEffects = (p, t, landing) => {
      const r = orig(p, t, landing);
      if (t.event.type === 'pay') { const k = p.id + t.id; assert.ok(!pay[k], '給料の二重取得 ' + k); pay[k] = 1; }
      return r;
    };
    const ids = ['aaaaaa1', 'bbbbbb2', 'cccccc3', 'dddddd4'];
    ids.forEach((id, i) => g.addPlayer(id, 'P' + i));
    g.start();
    const forkPick = (i, tile) => (tile === 'T13' ? (i % 2 ? 'creative' : 'community') : (Math.floor(i / 2) % 2 ? 'business' : 'green'));
    let guard = 0;
    while (g.phase === 'playing') {
      if (++guard > 3000) throw new Error('終わらない');
      const p = g.current;
      const i = ids.indexOf(p.id);
      if (g.stage === 'await_spin') { assert.ok(g.doSpin(p.id, false)); await until(() => g.stage !== 'spinning' && g.stage !== 'moving'); continue; }
      if (g.stage === 'choice') {
        const ev = g.event;
        assert.strictEqual(g.choose(p.id, false, ev.options[0].key, ev.id - 1), false, '古いeventIdは拒否');
        assert.strictEqual(g.choose(ids[(i + 1) % 4], false, ev.options[0].key), false, '非手番は拒否');
        let key;
        if (ev.kind === 'fork') key = forkPick(i, ev.tileId);
        else if (ev.kind === 'house') {
          const want = ['r:west', 'r:tebiro', 'r:yama', 'skip'][(i + round) % 4];
          key = ev.options.some((o) => o.key === want) ? want : (ev.options.find((o) => o.key.startsWith('g:')) || ev.options.find((o) => o.key === 'buy') || ev.options.find((o) => o.key === 'skip') || ev.options[ev.options.length - 1]).key;
        } else key = ev.options[0].key;
        const before = p.money;
        assert.ok(g.choose(p.id, false, key, ev.id), 'choose ' + key);
        if (key === 'skip') skipped++;
        if (key === 'buy') {
          bought++;
          assert.ok(p.house && p.money < before);
          assert.strictEqual(g.choose(p.id, false, 'buy'), false, '住宅の二重購入なし');
        }
        continue;
      }
      if (g.stage === 'event') { assert.ok(g.ack(p.id, false, g.event.id)); continue; }
      await wait(2);
    }
    assert.strictEqual(g.phase, 'over');
    for (const id of ids) {
      const p = g.players.get(id);
      assert.strictEqual(p.tileId, 'T71');
      assert.strictEqual(p.progress, 62);
      assert.ok(['T14', 'T18'].includes(p.forkChoices.T13) && ['T37', 'T42'].includes(p.forkChoices.T36));
      assert.strictEqual(Object.keys(pay).filter((k) => k.startsWith(id)).length, 7, '給料マス7回');
      if (p.house) assert.strictEqual(p.house.sold, true);
    }
    const r = snap.ranking;
    for (let k = 1; k < r.length; k++) assert.ok(r[k - 1].money >= r[k].money);
    if (round === 0) ok('ゲームが最後まで進み、全員 T71・進捗62');
  }
  assert.ok(bought > 3 && skipped > 0, `購入${bought} 見送り${skipped}`);
  console.log(`    （住宅購入 ${bought}回・見送り ${skipped}回）`);
  ok('G07 給料は通過・着地で各1回（7マス）、二重取得なし');
  ok('G08 住宅：地域→等級→確認、見送り、二重購入の拒否、ゴールで売却');
  ok('G11 古いeventId・非手番の操作を拒否');
  ok('G12 順位は最終所持金の降順');

  console.log('復元');
  {
    let snap = null;
    const g = new GraphGame('TEST', board, (s) => { snap = s; });
    g.addPlayer('aaaaaa1', 'A'); g.addPlayer('bbbbbb2', 'B');
    g.start();
    const a = g.players.get('aaaaaa1');
    a.tileId = 'T13'; a.progress = 13; a.money = 123;
    g.land(a, 0);
    assert.strictEqual(g.stage, 'choice');
    g.choose('aaaaaa1', false, 'creative', g.event.id);
    const saved = JSON.parse(JSON.stringify(snap));
    const g2 = new GraphGame('TEST', board, (s) => { snap = s; });
    assert.ok(g2.restore(saved));
    const a2 = g2.players.get('aaaaaa1');
    assert.strictEqual(a2.tileId, 'T13');
    assert.strictEqual(a2.forkChoices.T13, 'T18');
    assert.strictEqual(a2.progress, 13);
    assert.strictEqual(a2.money, 123);
    assert.strictEqual(g2.currentId, 'bbbbbb2');
    // 分岐の先なのに選択がない不整合は、スタートへ戻す
    saved.players[0].tileId = 'T20'; saved.players[0].forkChoices = {};
    const g3 = new GraphGame('TEST', board, () => {});
    g3.restore(saved);
    assert.strictEqual(g3.players.get('aaaaaa1').tileId, 'T00');
    // 盤面の版が違う保存は復元しない
    assert.strictEqual(new GraphGame('TEST', board, () => {}).restore(Object.assign({}, saved, { boardId: 'classic-45' })), false);
    g.clearTimer(); g2.clearTimer(); g3.clearTimer();
    ok('R02 分岐選択・位置・所持金を復元、不整合は拒否');
  }
  console.log(`\n${passed} 件合格`);
  process.exit(0);
})().catch((e) => { console.error('✘', e); process.exit(1); });
