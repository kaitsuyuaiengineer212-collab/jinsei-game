'use strict';
/* 盤面の形の検査（描画専用の幾何）。ゲームのルールは他のテストで見る。 node test/board-geometry.test.js */
const fs = require('fs'), path = require('path'), assert = require('assert'), esbuild = require('esbuild');
const load = (f) => { const r = esbuild.buildSync({ entryPoints: [path.join(__dirname, '../src/3d', f)], bundle: true, write: false, format: 'cjs', platform: 'node', logLevel: 'error' }), m = { exports: {} }; new Function('module', 'exports', 'require', r.outputFiles[0].text)(m, m.exports, require); return m.exports; };
const { buildLayout, RIBBON_W, PLATE_TOP, PLATE_T, TILE_STYLE, TILE_ICON, tileStyleKey, currencyOf } = load('layout.js'), { titleLines, LABEL, amountText } = load('tileLabels.js');
const { planPlots } = load('props.js'), { coastZ } = load('layout.js');
const def = (n) => JSON.parse(fs.readFileSync(path.join(__dirname, '../public/shared/boards', n + '.json')));
const D2 = def('kamakura-72-v2'), D1 = def('kamakura-72-v1'), D3 = def('kamakura-82-v3'), D4 = def('kamakura-86-v4'), D5 = def('kamakura-110-party-v1'), D6 = def('kamakura-110-party-v2'), D7 = def('kamakura-110-party-v3'), O = buildLayout(D1);
const USD = currencyOf(D3), BOARDS = [[D2, 72, 62], [D3, 82, 72], [D4, 86, 76], [D5, 110, 109, true], [D6, 110, 109, true], [D7, 110, 109, true]]; // 4つ目 … 分岐のない1本道
let L;
let n = 0;
const ok = (name, f) => { f(); n++; console.log('  ok', name); };
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const deg = (g) => Math.atan(Math.abs(g)) * 180 / Math.PI;
const id2 = (a) => 'T' + a;

ok('旧盤面はマスの位置を変えない', () => O.tiles.forEach((t, i) => { assert.equal(t.anchor.x, D1.tiles[i].anchor.x); assert.equal(t.anchor.z, D1.tiles[i].anchor.z); assert.equal(O.slope.get(t.id), 0); }));
for (const [D, COUNT, STEPS, ONE] of BOARDS) {
L = buildLayout(D);
console.log('—', D.boardId);
ok('つながりは盤面データのまま', () => { assert.equal(L.tiles.length, COUNT); L.tiles.forEach((t, i) => { assert.equal(t.id, D.tiles[i].id); assert.deepEqual(t.next, D.tiles[i].next); assert.deepEqual(t.event, D.tiles[i].event); }); });
ok('すべての経路が同じ歩数', () => { const c = []; (function walk(id, k) { const t = L.byId.get(id); if (!t.next.length) c.push(k); t.next.forEach((x) => walk(x, k + 1)); })('T00', 0); assert.deepEqual(c, Array(ONE ? 1 : 4).fill(STEPS)); });
ok('辺の両端はマスの中心・高さと一致（コマが止まる位置とずれない）', () => { for (const B of [L, O]) for (const e of B.edges) for (const [f, id] of [[0, e.from], [1, e.to]]) { const p = e.atF(f), q = B.tilePos(id); assert(dist(p, q) < 1e-6 && Math.abs(p.y - q.y) < 1e-3, e.from + '>' + e.to); } });
ok('どの辺も等速（同じ割合で同じ距離）で、途切れや跳びがない', () => { for (const e of L.edges) { let prev = e.atF(0); for (let i = 1; i <= 100; i++) { const p = e.atF(i / 100), d = dist(p, prev) / (e.arc / 100); assert(d > 0.97 && d < 1.03, `${e.from}>${e.to} ${d}`); assert(Math.abs(p.y - prev.y) < 0.01); prev = p; } } });
ok('通常マスの前後で進行方向がつながる（折れない）', () => { for (const t of L.tiles) if (t.next.length === 1 && L.prev.get(t.id).length === 1 && !t.event.stop) { const a = L.edge(L.prev.get(t.id)[0], t.id).dirF(1), b = L.edge(t.id, t.next[0]).dirF(0); assert(a.x * b.x + a.z * b.z > 0.995, t.id); } });
ok('経路の70〜85%が直線（折り返しの多い110マス版は62%以上）', () => { let s = 0, all = 0; for (const e of L.edges) for (let i = 0; i < 40; i++) { const a = e.dirF(i / 40), b = e.dirF((i + 1) / 40); all += e.arc; if (Math.abs(a.x * b.z - a.z * b.x) < 0.002) s += e.arc; } const r = s / all; console.log('     直線率', (r * 100).toFixed(1) + '%'); assert(r > (ONE ? 0.62 : 0.7) && r < 0.85); });
ok('曲がり角は90°', () => { if (!ONE) assert.equal(L.corners.size, 12); for (const [id, c] of L.corners) { const a = c.dir(0), b = c.dir(2); assert(Math.abs(a.x * b.x + a.z * b.z) < (ONE ? 0.035 : 1e-6), `${id} ${(Math.asin(a.x * b.x + a.z * b.z) * 57.3).toFixed(2)}°`); } });
ok('帯どうしが重ならない', () => { for (let i = 0; i < L.edges.length; i++) for (let j = i + 1; j < L.edges.length; j++) { const a = L.edges[i], b = L.edges[j]; if (new Set([a.from, a.to, b.from, b.to]).size < 4) continue; let d = 9; for (let u = 0; u <= 1; u += 0.05) for (let v = 0; v <= 1; v += 0.05) d = Math.min(d, dist(a.atF(u), b.atF(v))); const near = ONE && (b.from === L.byId.get(a.to).next[0] || a.from === L.byId.get(b.to).next[0]); /* 角のマス1つをはさんだ前後（となり合う帯ではない）。マスの長さは次の検査で見る */ assert(d > (near ? RIBBON_W * 0.95 : RIBBON_W + 0.15), `${a.from}>${a.to} と ${b.from}>${b.to}: ${d.toFixed(2)}`); } });
ok('マスの長さが足りる（文字のラベルが板に収まる）', () => { for (const t of L.tiles) { const p = L.prev.get(t.id)[0], q = t.next[0]; if (!p || !q) continue; const len = (L.edge(p, t.id).arc + L.edge(t.id, q).arc) / 2; assert(len > LABEL.size + (ONE ? 0.15 : 0.2), t.id + ' ' + len); } });
ok('鎌倉山：登って尾根を越えて下る。高低差は幅の1.0〜1.5倍、勾配は18°以下', () => {
  const y = (i) => L.tileY.get(id2(i));
  if (ONE) { // 1本道：南の道を登り、連絡路で尾根へ戻って、もう一段登ってから下る（途中で下らない）
    const up = [35, 84, 36, 42, 43, 44, 45, 46, 88, 89, 90, 37, 38, 39, 40], down = [40, 41, 47, 48, 49, 50]; up.forEach((k, i) => i && assert(y(k) >= y(up[i - 1]) - 1e-6, 'T' + k)); down.forEach((k, i) => i && assert(y(k) < y(down[i - 1]), 'T' + k));
  } else assert(y(35) < y(36) && y(36) < y(37) && y(37) < y(38) && y(38) < y(39) && y(39) < y(40) && y(40) > y(41) && y(41) > y(47) && y(47) > y(48) && y(48) > y(49) && y(49) > y(50));
  const h = y(40) - y(34); console.log('     高低差', h.toFixed(2), '（幅の', (h / RIBBON_W).toFixed(2), '倍）'); assert(h >= RIBBON_W && h <= RIBBON_W * 1.5 + 1e-9);
  let g = 0; for (const e of L.edges) for (let i = 0; i <= 50; i++) g = Math.max(g, deg(e.gradF(i / 50))); console.log('     最大勾配', g.toFixed(1) + '°'); assert(g <= 18);
});
if (!ONE) ok('分岐のどちらを通っても、合流の高さが同じ', () => { for (const [a, m] of [['T17', 'T22'], ['T21', 'T22'], ['T41', 'T47'], ['T46', 'T47']]) { const e = L.edge(a, m); assert(Math.abs(e.atF(0.999).y - L.tileY.get(m)) < 1e-3, a); } });
ok('道路と線路の端は、合流・広場・トンネルのどれかで終わる（途切れない）', () => {
  const N = L.net, lines = N.roads.map((r) => r.pts).concat(N.rails), xz = ([x, z]) => ({ x, z }), away = (p, l) => { let d = 9; for (let i = 0; i + 1 < l.length; i++) for (let k = 0; k <= 10; k++) d = Math.min(d, Math.hypot(l[i][0] + (l[i + 1][0] - l[i][0]) * k / 10 - p.x, l[i][1] + (l[i + 1][1] - l[i][1]) * k / 10 - p.z)); return d; };
  lines.forEach((l, i) => [l[0], l[l.length - 1]].map(xz).forEach((p) => {
    const joined = lines.some((o, j) => j !== i && away(p, o) < 0.12), square = dist(p, xz(N.plaza)) < 0.05 || dist(p, { x: 4.95, z: -0.1 }) < 0.05, tunnel = N.tunnels.some((t) => t.holes.some(([c]) => dist(p, xz(c)) < 0.05));
    assert(joined || square || tunnel, `線 ${i} の端 ${p.x.toFixed(2)},${p.z.toFixed(2)}`);
  }));
});
ok('トンネルの上に山があり、坑口の手前は平ら', () => { for (const t of L.net.tunnels) { const at = (u) => L.height(t.x + t.dx * u, t.z + t.dz * u); assert(at(1.4) > t.y + t.h, `${t.x},${t.z} 山 ${(at(1.4) - t.y).toFixed(2)}`); for (const u of [0, -0.3, -0.6]) assert(Math.abs(at(u) - t.y) < 0.12, `${t.x},${t.z} 手前 ${(at(u) - t.y).toFixed(2)}`); } });
ok('道路と線路の幅のなかで、地面が盛り上がって道を隠さない', () => { for (const [l, hw] of L.net.roads.map((r) => [r.pts, r.w / 2]).concat(L.net.rails.map((r) => [r, 0.17]))) for (let i = 1; i + 1 < l.length; i++) { const [x, z] = l[i], dx = l[i + 1][0] - l[i - 1][0], dz = l[i + 1][1] - l[i - 1][1], q = Math.hypot(dx, dz) || 1; if (L.nearestPath(x, z).d < 1.6) continue; const c = L.height(x, z); for (const o of [-hw, hw]) assert(Math.abs(L.height(x - dz / q * o, z + dx / q * o) - c) < 0.09, `${x.toFixed(2)},${z.toFixed(2)}`); } });
ok('板の下で地形が浮いたり突き抜けたりしない', () => { for (const e of L.edges) for (let i = 0; i <= 20; i++) for (const o of [-0.45, 0, 0.45]) { const p = e.atF(i / 20, o), g = L.height(p.x, p.z); assert(g < p.y + 0.055 && g > p.y - 0.13, `${e.from}>${e.to} ${i / 20} ${o}: ${(g - p.y).toFixed(3)}`); } });
}
for (const DX of [D4, D5, D6, D7]) ok('マンションと別荘は（第2版は別荘8棟）すべて地図にあり、道・線路・マスの帯・宅地・お互いと重ならず、土地は平ら', () => {
  const M = buildLayout(DX); planPlots(M); assert.deepEqual(M.estates.map((e) => e.id), ['condo', 'coast-0', 'coast-1', 'hill-0', 'hill-1'].concat(DX === D6 || DX === D7 ? ['coast-2', 'coast-3', 'hill-2', 'hill-3'] : [])); for (const r of ['west', 'tebiro', 'yama']) assert.equal(M.plots[r].length, 8, r);
  const inside = (e, x, z, m) => Math.abs(x - e.x) < e.hx + m && Math.abs(z - e.z) < e.hz + m;
  const walk = (l, hw, f) => { for (let i = 1; i < l.length; i++) { const [ax, az] = l[i - 1], [bx, bz] = l[i], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 0.05)); for (let k = 0; k <= n; k++) f(ax + (bx - ax) * k / n, az + (bz - az) * k / n, hw); } };
  for (const e of M.estates) {
    for (const g of M.edges) for (let i = 0; i <= 20; i++) { const p = g.atF(i / 20); assert(!inside(e, p.x, p.z, RIBBON_W / 2), `${e.id} と ${g.from}>${g.to}`); }
    for (const r of M.net.roads) walk(r.pts, r.w / 2, (x, z, w) => assert(!inside(e, x, z, w), e.id + ' と道')); for (const r of M.net.rails) walk(r, 0.17, (x, z, w) => assert(!inside(e, x, z, w), e.id + ' と線路'));
    for (const o of M.estates) assert(o === e || Math.abs(o.x - e.x) > o.hx + e.hx || Math.abs(o.z - e.z) > o.hz + e.hz, e.id + o.id); for (const [k, l] of Object.entries(M.plots)) l.forEach((q, i) => assert(!inside(e, q.x, q.z, 0.4), `${e.id} と ${k}-${i}`));
    for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) { const y = M.height(e.x + u * e.hx * 0.95, e.z + v * e.hz * 0.95); assert(Math.abs(y - (e.y - 0.05)) < 0.03, `${e.id} の土地 ${(y - e.y).toFixed(3)}`); }
  }
});
ok('若宮大路は、八幡宮や池の土地に埋もれない（道の両端と中央の高さがそろう）', () => {
  const M = buildLayout(D4); planPlots(M); for (let z = 0.3; z < 7; z += 0.1) { const c = M.height(4.95, z); for (const x of [4.55, 5.35]) assert(M.height(x, z) - c < 0.04, `z=${z.toFixed(1)} x=${x} ${(M.height(x, z) - c).toFixed(3)}`); }
});
ok('名前は最大3行・1行5文字以内、3行は例外だけ。金額は盤面の通貨で書く', () => { for (const D of [D1, D2, D3, D4]) { const three = []; for (const t of D.tiles) { const l = titleLines(t.event.title); assert(l.length <= 3 && l.every((x) => x.length <= 5), t.id + l); if (l.length > 2) three.push(t.id); const a = amountText(t.event, currencyOf(D)); assert(a && !/undefined|NaN/.test(a), t.id); if (D === D3) assert(!/万|円/.test(a), a); if (D === D3 && t.event.type === 'money') assert(/^[+−]\$[\d,]+$/.test(a), a); } assert(three.length <= 3, three.join()); } });
ok('板の厚みと高さは指示書の範囲（帯の幅に対して 0.10〜0.16・0.18〜0.22）', () => { const r = [PLATE_T / RIBBON_W, PLATE_TOP / RIBBON_W]; console.log('     厚み', r[0].toFixed(3), '高さ', r[1].toFixed(3)); assert(r[0] >= 0.1 && r[0] <= 0.16 && r[1] >= 0.18 && r[1] <= 0.22); });
ok('どの種類にも色と専用アイコンがあり、文字と地の明るさの差は 4.5 以上', () => {
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const Icons = require('../public/shared/icons.js');
  for (const t of D4.tiles.concat(D5.tiles)) { const s = TILE_STYLE[tileStyleKey(t.event)]; assert(s && TILE_ICON[t.event.type], t.id); assert(cr(s.fill, s.ink) >= 4.5, t.event.type + ' ' + cr(s.fill, s.ink).toFixed(2)); if (s.pill) assert(cr(s.pill, '#ffffff') >= 4.5); assert(Icons.has ? Icons.has(TILE_ICON[t.event.type]) : true, TILE_ICON[t.event.type]); }
});
const west = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], turn = [42, 43, 44, 45, 46], coast = [53, 54, 55, 78, 56, 85, 57, 58, 59, 79, 60, 61, 62, 63, 64, 65, 66, 80, 67, 81, 68];
const MOVED = west.concat(turn, coast).map((k) => 'T' + String(k).padStart(2, '0')), EAST = ['T70', 'T71'].concat(MOVED); // 東の新しい道へ移した2マス（#90・#91）と、大きな円に合わせて動かしたマス
ok('110マス版：#89 までは86マス版と同じ場所にある（角にした・止まる円にしたマスも、帯の幅の3割より大きくずれない）。動かすのは、東の道へ移した #90・#91 と、大きなスタート・強制ストップのまわりだけ', () => {
  const A = buildLayout(D4), B = buildLayout(D5), far = []; for (const t of A.tiles) if (!EAST.includes(t.id)) { const d = dist(t.anchor, B.byId.get(t.id).anchor); if (d > 1e-6) far.push([t.id, d]); assert(d < RIBBON_W * 0.3, `${t.id} ${d.toFixed(2)}`); }
  console.log('     中心が動いたマス', far.map(([i, d]) => `${i} ${d.toFixed(2)}`).join('、')); assert(far.length <= 6);
  let dy = 0; for (const t of A.tiles) if (t.id !== 'T37' && !EAST.includes(t.id)) dy = Math.max(dy, Math.abs(A.tileY.get(t.id) - B.tileY.get(t.id))); /* T37 は尾根側から入るようになるので、その分だけ高い */ assert(Math.abs(A.tileY.get('T37') - B.tileY.get('T37')) < 0.25); console.log('     高さの差の最大', dy.toFixed(3)); assert(dy < 0.12);
});
ok('110マス版：大きな円のマスのまわりが、がけにならない', () => { const M = buildLayout(D5); planPlots(M); for (const t of M.tiles) if (t.visualScale) { const r = RIBBON_W / 2 * t.visualScale, y = M.tileY.get(t.id); for (let a = 0; a < 6.28; a += 0.1) { const h = M.height(t.anchor.x + Math.cos(a) * r, t.anchor.z + Math.sin(a) * r); assert(h < y + 0.08, `${t.id} ${(h - y).toFixed(2)}`); } } });
ok('110マス版：ゴールは東の広い海辺にあり、広場と目印の建物が、道・海岸の道路・線路に重ならない', () => {
  const M = buildLayout(D5), goal = M.byId.get(D5.goalTileId), g = goal.anchor, r = M.land.plaza[goal.id];
  assert.strictEqual(goal.sequenceNo, 110); assert(M.tiles.every((t) => t === goal || t.anchor.x < g.x - 1.2), '一番東にある'); assert(g.x > 12 && goal.visualScale >= 2.5);
  assert(coastZ(g.x) - 1.62 > g.z + r, '線路の手前に収まる');
  for (const t of M.tiles) if (t !== goal && !t.next.includes(goal.id)) assert(dist(t.anchor, g) > r + RIBBON_W / 2 - 0.35, t.id);
  const { shrine, club } = M.scenery.east; for (const [q, w] of [[shrine, 0.62], [club, 0.62]]) assert(M.nearestPath(q[0], q[1]).d - RIBBON_W / 2 > w, String(q));
  assert(coastZ(club[0]) - 1.62 > club[1] + 0.5); assert(dist({ x: club[0], z: club[1] }, g) > r + 0.7);
});
ok('第2版：マスの場所・高さ・道・線路・宅地・もとの5棟は第1版と完全に同じ。地面が変わるのは、増やした別荘の敷地のまわりだけ', () => {
  const A = buildLayout(D5), B = buildLayout(D6); planPlots(A); planPlots(B); const at = (M) => M.tiles.map((t) => [t.id, t.sequenceNo, t.next, t.anchor, M.tileY.get(t.id), t.visualScale, t.agePhase]);
  assert.deepEqual(at(B), at(A)); assert.deepEqual(B.net, A.net); assert.deepEqual(B.plots, A.plots); assert.deepEqual(B.estates.slice(0, 5), A.estates); assert.deepEqual(B.bounds, A.bounds);
  A.edges.forEach((e, i) => { for (let k = 0; k <= 10; k++) assert.deepEqual(B.edges[i].atF(k / 10), e.atF(k / 10)); });
  const add = B.estates.slice(5); let n = 0; for (let x = -20; x <= 21; x += 0.25) for (let z = -19; z <= 11; z += 0.25) if (Math.abs(A.height(x, z) - B.height(x, z)) > 1e-9) { n++; assert(add.some((e) => Math.abs(x - e.x) < e.hx + 0.95 && Math.abs(z - e.z) < e.hz + 0.95), `${x},${z}`); } console.log('     高さが変わった地面', n, '／', 165 * 121);
});
ok('東へ広げる設定は110マス版だけ。ほかの盤面は地面の範囲も丘も変わらない', () => { for (const q of [D1, D2, D3, D4]) assert.strictEqual(buildLayout(q).land, null); });
ok('110マス版：スタートはゴールと同じ大きさ、強制ストップは道幅の2倍。どの円も、道・線路・宅地・別荘・建物・ほかのマスに重ならない', () => {
  for (const DX of [D5, D6, D7]) { const M = buildLayout(DX), R = (t) => RIBBON_W / 2 * t.visualScale; planPlots(M); const big = M.tiles.filter((t) => t.visualScale), by = (n) => M.tiles.find((t) => t.sequenceNo === n);
  assert.deepEqual(big.map((t) => t.sequenceNo).sort((a, b) => a - b), [1, 51, 80, 110]); assert.strictEqual(by(1).visualScale, by(110).visualScale); assert(by(51).visualScale >= 2 && by(80).visualScale >= 2);
  const away = (c, l) => { let d = 99; for (let i = 1; i < l.length; i++) for (let k = 0; k <= 40; k++) d = Math.min(d, Math.hypot(l[i - 1][0] + (l[i][0] - l[i - 1][0]) * k / 40 - c.x, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * k / 40 - c.z)); return d; };
  for (const t of big) { const c = t.anchor, r = R(t) + 0.12; // 0.12 … 台座の縁
    for (const q of M.net.roads) assert(away(c, q.pts) > r + q.w / 2 + 0.1 + 0.1, t.id + ' と車道'); for (const q of M.net.rails) assert(away(c, q) > r + 0.17 + 0.1, t.id + ' と線路'); assert(away(c, M.scenery.monorail) > r + 0.6, t.id + ' とモノレール');
    for (const l of Object.values(M.plots)) for (const p of l) assert(Math.hypot(Math.max(0, Math.abs(p.x - c.x) - p.half), Math.max(0, Math.abs(p.z - c.z) - p.half)) > r + 0.08, t.id + ' と宅地'); for (const e of M.estates) assert(Math.hypot(Math.max(0, Math.abs(e.x - c.x) - e.hx), Math.max(0, Math.abs(e.z - c.z) - e.hz)) > r + 0.1, t.id + ' と ' + e.id);
    const ends = new Set([t.id, ...t.next, ...M.prev.get(t.id)]); for (const e of M.edges) if (!ends.has(e.from) || !ends.has(e.to)) for (let i = 0; i <= 20; i++) { const p = e.atF(i / 20), mine = ends.has(e.from) || ends.has(e.to); assert(dist(p, c) > r + (mine ? 0 : RIBBON_W / 2 + 0.05), `${t.id} と ${e.from}>${e.to}`); } } }
});
console.log(`盤面の形: ${n}件すべて成功`);
