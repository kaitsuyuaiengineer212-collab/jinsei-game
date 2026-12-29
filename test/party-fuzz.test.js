'use strict';
/* 110マス・対戦パーティー版：途中で何が起きても、お金と進行が壊れないか（仮想の時計）。環境変数 PART=a / b / c で一部だけを実行できる（同時に走らせる用） */
const test = require('node:test');
const assert = require('node:assert/strict');
const { play } = require('../tools/party-sim.js');
const PART = process.env.PART || 'abc';

// どの時点でも守られるべきこと
function check(g, S) {
  const s = JSON.stringify(g.snapshot());
  for (const w of ['"hand":[', '"iid"', '"secretTopic"', '"answers":["', '"inputs"', '"treasures"', '"debts"']) assert.ok(!s.includes(w), `全員向けに ${w} が出ている`);
  if (g.mini && g.mini.phase === 'play' && g.mini.game === 'poker') for (const id of g.mini.alive) assert.ok(!(g.me(id).mini.cards || []).some((c) => c.id === id), '自分の札が見えている');
  if (g.mini && g.mini.secretTopic && g.mini.phase === 'play') for (const id of g.order) assert.equal((g.me(id).mini.secret || null) === g.mini.secretTopic, id === g.mini.data.drawer);
  S.rev = S.rev || 0; assert.ok(g.rev >= S.rev); S.rev = g.rev;
  for (const p of g.players.values()) {
    assert.ok(Number.isSafeInteger(p.money) && (p.goaled || p.money >= 0), `所持金 ${p.money}`); assert.ok(p.hand.length <= 3); assert.ok(p.salaryPaid <= 3 && p.allowance.length <= 3 && new Set(p.allowance.map((a) => a.tileId)).size === p.allowance.length);
    if (p.no > 51 && !p.left) assert.ok(p.job);
  }
  S.held = S.held || {}; for (const [k, v] of Object.entries(g.held)) { const b = S.held[k]; assert.ok(!b || b === v || (b === 'ACTIVE' && v !== 'ACTIVE'), `${k}: ${b}→${v}`); S.held[k] = v; }
  if (g.mini && g.mini.result && g.mini.kind !== 'group') assert.equal(g.mini.result.pay.reduce((a, x) => a + x.amount, 0), 0, '対戦のお金は、増えも減りもしない');
}
if (PART.includes('a')) test('ふつうに最後まで：2・4・8・12・20人', () => { for (const n of [2, 4, 8, 12, 20]) for (let k = 0; k < 12; k++) { const S = play({ seed: 100 * n + k, players: n, table: 'mixed', hook: check }); assert.equal(S.game.phase, 'over'); assert.equal(S.game.ranking.length, n); } });
if (PART.includes('b')) test('回線切れ・退出・大画面の中止・サーバー再起動を混ぜても、止まらず、二重にならない', () => {
  let left = 0, boots = 0, cancels = 0;
  for (let k = 0; k < 160; k++) {
    const n = 2 + (k % 11);
    play({ seed: 5000 + k * 31, players: n, table: 'random', hook: (g, S) => {
      check(g, S); const x = g.rand(), l = g.order, id = l[Math.floor(g.rand() * l.length)];
      if (x < 0.004) { g.leave(id); left++; } else if (x < 0.03) g.setConnected(id, false); else if (x < 0.09) { for (const i of l) g.setConnected(i, true); } else if (x < 0.095 && g.mini) { g.miniHost({ id: g.mini.id, act: 'cancel' }); cancels++; } else if (x < 0.115) {
        const a = JSON.stringify(g.exportState()), on = l.filter((i) => g.players.get(i).connected), money = l.map((i) => g.players.get(i).money).join(); assert.ok(g.importState(JSON.parse(a))); boots++;
        if (g.phase === 'playing') { assert.equal(g.order.map((i) => g.players.get(i).money).join(), money, '復元で所持金が動いた'); for (const i of on) g.setConnected(i, true); }
      }
      for (const i of g.order) if (!g.players.get(i).connected && g.rand() < 0.05) g.setConnected(i, true);
    } });
  }
  assert.ok(left > 50 && boots > 200 && cancels > 20, [left, boots, cancels].join());
});
if (PART.includes('c')) test('全員向けの状態だけからの復元（控えがないとき）でも、続きから最後まで進む', () => {
  let n = 0;
  for (let k = 0; k < 60; k++) play({ seed: 900 + k, players: 5, table: 'mixed', hook: (g, S) => {
    if (g.rand() > 0.006 || g.phase !== 'playing') return; const s = JSON.parse(JSON.stringify(g.snapshot())), before = s.players.map((p) => [p.id, p.money, p.salaryPaid, p.adultTurn, p.tileId]); const ends = g.endsAt;
    assert.ok(g.restore(s)); n++; if (g.phase !== 'playing') return; assert.equal(g.endsAt, ends);
    for (const [id, m, sp, a, t] of before) { const p = g.players.get(id); if (p.goaled || p.arrival || p.adultTurn !== a || p.salaryPaid !== sp) { assert.ok(p.adultTurn - a <= 1 && p.salaryPaid - sp <= 1); continue; } assert.equal(p.money, m, '所持金'); assert.equal(p.salaryPaid, sp); assert.equal(p.tileId, t); }
    for (const i of g.order) g.setConnected(i, true); S.held = {};
  } });
  assert.ok(n > 60, String(n));
});
