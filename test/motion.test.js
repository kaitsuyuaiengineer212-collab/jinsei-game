'use strict';
/* 動きの検査：モノレール・電車・車が、位置も速さも飛ばずに連続して動くか。 node test/motion.test.js */
const fs = require('fs'), path = require('path'), assert = require('assert'), esbuild = require('esbuild');
const load = (f) => { const r = esbuild.buildSync({ entryPoints: [path.join(__dirname, '../src/3d', f)], bundle: true, write: false, format: 'cjs', platform: 'node', logLevel: 'error' }), m = { exports: {} }; new Function('module', 'exports', 'require', r.outputFiles[0].text)(m, m.exports, require); return m.exports; };
const { Rail, Shuttle, Drive } = load('motion.js'), { buildLayout } = load('layout.js');
const L = buildLayout(JSON.parse(fs.readFileSync(path.join(__dirname, '../public/shared/boards/kamakura-86-v4.json'))));
let n = 0; const ok = (name, f) => { f(); n++; console.log('  ok', name); };
const d3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

const pts = []; for (let i = 0; i < 200; i++) pts.push({ x: Math.cos(i / 40) * 9, y: 2 + Math.sin(i / 25) * 0.5, z: Math.sin(i / 40) * 7 });
const rail = new Rail(pts), run = new Shuttle(rail, { v: 1.35, a: 0.3, dwell: 2.6 });
ok('線路：点と点の間も補間し、進んだ距離と動いた距離が一致する', () => { let p = rail.at(0, {}); for (let s = 0.01; s < rail.len; s += 0.01) { const q = rail.at(s, {}); const d = d3(p, q); assert(d > 0.0097 && d < 0.0103, s + ' ' + d); p = q; } });
for (const hz of [30, 60, 120]) ok(`往復 ${hz}Hz：止まったままのコマや飛びがなく、速さは急に変わらない。車体は回らない`, () => {
  let p = rail.at(run.dist(0), {}), v = null, a0 = null, moved = 0;
  for (let t = 1 / hz; t < run.half * 2.2; t += 1 / hz) {
    const q = rail.at(run.dist(t), {}), nv = d3(p, q) * hz, yaw = Math.atan2(q.dx, q.dz);
    assert(nv < 1.35 * 1.04, 'はやすぎ ' + nv); if (v != null) assert(Math.abs(nv - v) < 0.35 * 1.2 / hz + 0.02, '速さの飛び ' + (nv - v));
    if (a0 != null) { let dy = Math.abs(yaw - a0); if (dy > Math.PI) dy = Math.PI * 2 - dy; assert(dy < 0.02 * 60 / hz + 0.01, '向きの飛び ' + dy); }
    moved += nv / hz; p = q; v = nv; a0 = yaw;
  }
  assert(moved > rail.len * 2);
});
ok('端点：減速して止まり、同じ所から反対へ加速する', () => { assert(Math.abs(run.dist(run.run) - rail.len) < 1e-9); assert(Math.abs(run.dist(run.half * 2 - 1e-6)) < 1e-6); assert(rail.len - run.dist(run.run - 0.1) < 0.0016); });

// サーバーの知らせ（通信の遅れつき）を与えながら、車を走らせる
const STEP = 0.38;
function drive(ids, { hz = 60, jitter = () => 0, delay = 0.05, pauseAt = 0, pause = 2, gates = [], hitch = null } = {}) {
  const arcs = []; for (let i = 1; i < ids.length; i++) arcs.push(L.edge(ids[i - 1], ids[i]).arc);
  const N = arcs.length, msgs = []; let ts = 0;
  for (let c = 1; c <= N; c++) { ts += STEP; msgs.push([ts + delay + jitter(c), c, !(c === pauseAt)]); if (c === pauseAt) { ts += pause; msgs.push([ts + delay, c, true]); } }
  const D = new Drive({ id: 1, arcs, stepMs: STEP * 1000, gates }), log = []; let t = 0, k = 0, i = 0;
  while (!D.done && t < 60) {
    let dt = typeof hz === 'function' ? hz(i) : 1 / hz; if (hitch && i === hitch[0]) dt = hitch[1]; i++; t += dt;
    while (k < msgs.length && msgs[k][0] <= t) { D.sync(msgs[k][1], msgs[k][2]); k++; }
    const s0 = D.s, v0 = D.v; D.advance(dt); log.push({ t, dt, s: D.s, v: D.v, ds: D.s - s0, dv: D.v - v0, cursor: D.cursor });
    assert(D.s >= s0 - 1e-12, '戻らない'); const c = Math.min(N, D.cursor); if (pauseAt && c === pauseAt && !D.moving) assert(D.s <= D.cum[pauseAt] + 1e-6, '選択のマスを越えない');
  }
  assert(D.done, '着かない'); return { D, log, t, N, server: ts + STEP + delay };
}
const route = (from, n, fork = {}) => { const o = [from]; while (o.length <= n) { const x = L.byId.get(o[o.length - 1]).next; o.push(x.length > 1 ? fork[o[o.length - 1]] || x[0] : x[0]); } return o; };
const cases = { '1マス': route('T01', 1), '5マス（角）': route('T01', 5), '10マス（住宅街）': route('T01', 10), '10マス（山道）': route('T34', 10), '10マス（海岸）': route('T51', 10) };
for (const [name, ids] of Object.entries(cases)) ok(name + '：30/60/120Hz で時間と道のりが一致。加減速は上限内、途中で止まらない', () => {
  const R = [30, 60, 120].map((hz) => drive(ids, { hz })), T = R.map((r) => r.t); assert(Math.max(...T) - Math.min(...T) < 0.06, T.join());
  for (const { D, log } of R) { for (const f of log) { assert(f.dv / f.dt <= D.acc * 1.001 && f.dv / f.dt >= -D.dec * 1.4 - 0.4 / f.dt * (f.v === 0 ? 1 : 0), '加減速 ' + f.dv / f.dt); assert(f.v <= D.vc * 1.13); } const mid = log.filter((f) => f.s > D.total * 0.15 && f.s < D.total * 0.8); if (ids.length > 5) assert(mid.every((f) => f.v > D.vc * 0.8), '途中で遅くなる'); }
  const late = R[1].t - R[1].server; console.log('     到着', R[1].t.toFixed(2) + '秒', '着地の知らせとの差', late.toFixed(2)); assert(late < 0.35 && late > -0.35, '差 ' + late);
});
ok('通信の遅れが 0〜250ms でばらついても、後戻り・急停止・飛びがない', () => { for (let seed = 1; seed < 40; seed++) { let a = seed; const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647; const { log, D } = drive(cases['10マス（住宅街）'], { jitter: () => rnd() * 0.25, delay: 0.02 }); for (const f of log) assert(f.ds <= D.vc * 1.13 * f.dt + 1e-9); const mid = log.filter((f) => f.s > D.total * 0.15 && f.s < D.total * 0.8); assert(mid.every((f) => f.v > D.vc * 0.6)); } });
ok('コマ間隔が不ぞろい・一瞬の引っかかりでも、着く時刻はほぼ同じ', () => { const a = drive(cases['10マス（住宅街）']).t; let s = 7; const b = drive(cases['10マス（住宅街）'], { hz: () => { s = (s * 16807) % 2147483647; return 0.004 + (s % 1000) / 1000 * 0.04; } }).t, c = drive(cases['10マス（住宅街）'], { hitch: [60, 0.3] }).t; assert(Math.abs(a - b) < 0.08 && Math.abs(a - c) < 0.15, [a, b, c].join()); });
ok('通過マスで選択が起きても、そのマスを越えず、なめらかに止まって同じ走りを再開する', () => { for (const g of [1, 2, 4, 7]) for (const delay of [0.02, 0.12, 0.25]) { const { D, log } = drive(cases['10マス（住宅街）'], { pauseAt: g, gates: [g], delay }); const at = log.filter((f) => Math.abs(f.s - D.cum[g]) < 0.03 && f.v < 0.05); assert(at.length > 40, g + ' で止まる'); for (const f of log) assert(f.dv / f.dt > -D.dec * 1.4 - 2.5, '急停止 ' + f.dv / f.dt); } });
ok('選択の可能性があるマスを、何も起きずに通るときは止まらない', () => { const { D, log } = drive(cases['10マス（住宅街）'], { gates: [3, 6], delay: 0.05 }); assert(log.filter((f) => f.s > D.total * 0.15 && f.s < D.total * 0.8).every((f) => f.v > D.vc * 0.75)); });
ok('長く離れて戻ったら、確定した位置から続ける', () => { const D = new Drive({ id: 1, arcs: [1.3, 1.3, 1.3, 1.3], stepMs: 380 }); D.advance(0.1); D.sync(3, true); D.resync(); assert.equal(D.s, D.cum[3]); D.sync(4, true); D.advance(2); assert(D.done); });
console.log(`動き: ${n}件すべて成功`);
