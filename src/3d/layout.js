/*
 * 盤面JSONから、3Dと2D地図の両方が使う幾何データを作る（THREEに依存しない）。
 *   ・各辺の線：直線・角丸の曲がり角・地形なりの曲線（routes.js に形の指定がない旧盤面は、すべてエルミート曲線）
 *   ・マスの高さ（地形をなめらかにしたもの）
 *   ・地形の高さ関数、海岸線、経路までの距離
 * 座標：X+=東、Z+=南、Y-up。JSONの抽象ワールド単位。
 */

import { ROUTES } from './routes.js';
import Money from '../../public/shared/money.js';

export const RIBBON_W = 1.02;     // マス帯の幅
export const EDGE = (RIBBON_W - 0.9) / 2; // 帯を広げた分。道から物までの間隔に足す
// 盤面の高さはここだけで決める（板・下地・コマ・リング・矢印・柵・文字がすべてこれを使う）
export const PLATE_TOP = 0.194;   // 地表からマス上面まで（帯の幅の 0.19 倍）
export const PLATE_T = 0.12;      // 見える板の厚み（帯の幅の 0.12 倍）
export const UNDER_TOP = PLATE_TOP - PLATE_T; // 下地の上面
export const SEA_Y = 0;

// ---------- 乱数・ノイズ ----------
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash2(x, z) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(z | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function vnoise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const s = (t) => t * t * (3 - 2 * t);
  const a = hash2(xi, zi), b = hash2(xi + 1, zi), c = hash2(xi, zi + 1), d = hash2(xi + 1, zi + 1);
  const u = s(xf), v = s(zf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export const smoothstep = (e0, e1, x) => { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- 地形（ゲーム用にデフォルメした鎌倉の起伏） ----------
// [x, z, 半径, 高さ]
export const HILLS = [
  [-4.6, -4.4, 2.2, 2.3],   // 鎌倉山（分岐ループの内側）
  [-0.2, -3.6, 1.8, 1.9],   // 鎌倉山の東の尾根
  [3.8, -12.6, 2.6, 3.2],   // 北鎌倉の谷戸（東）
  [-1.7, -11.2, 1.7, 2.0],  // 北鎌倉の谷戸（西）
  [2.4, -17.8, 2.6, 3.0],   // 北鎌倉の奥
  [-11.1, -10.9, 0.9, 0.7], // 手広ループ内の小丘
  [-17.6, -12.0, 3.0, 3.0], // 手広の北西の山
  [-17.2, -3.0, 2.8, 2.6],  // 腰越の丘
  [-15.3, 4.6, 1.5, 1.2],   // 鎌倉高校裏の丘
  [-6.2, 3.6, 2.4, 1.6],    // 七里ガ浜の住宅丘
  [-1.6, 4.2, 1.9, 1.7],    // 稲村ヶ崎の背後
  [-3.5, 10.9, 1.2, 1.3],   // 稲村ヶ崎の岬
  [4.7, -2.7, 2.0, 2.2],    // 鶴岡八幡宮の背後
  [8.4, 1.8, 3.0, 3.2],     // 鎌倉の東の山
  [7.6, -6.6, 3.4, 3.6],    // 鎌倉の北東の山
  [-12.4, -0.4, 1.6, 0.35], // 西鎌倉の住宅台地
];

export function coastZ(x) {
  return 10.2 + 0.06 * (x + 14) + 1.25 * Math.exp(-Math.pow((x + 3.5) / 1.3, 2));
}

// land … 土地を東へ広げる盤面だけが持つ設定（routes.js の land）。east：東の山が始まる x／coast：海岸の道の東の端／edge：地面の東の端／drop：使わない、もとの丘
export function rawHeight(x, z, extra, land) {
  const east = land ? land.east : 8.5;
  let h = 0.32 + 0.22 * vnoise(x * 0.42 + 11, z * 0.42 - 7) + 0.1 * vnoise(x * 1.1, z * 1.1);
  for (const [cx, cz, r, hh] of HILLS) {
    if (land && land.drop(cx, cz)) continue;
    const d2 = ((x - cx) * (x - cx) + (z - cz) * (z - cz)) / (r * r);
    if (d2 < 9) h += hh * Math.exp(-d2);
  }
  if (extra) for (const [cx, cz, r, hh] of extra) h += hh * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (r * r));
  // 地図の外側を山で囲む（遠景）
  if (z < -18.5) h += (-18.5 - z) * 0.55;
  if (x > east) h += (x - east) * 0.5;
  if (x < -18.5) h += (-18.5 - x) * 0.45;
  const s = z - coastZ(x);
  if (s > 0) return 0.06 - Math.min(s, 6) * 0.32;
  return 0.06 + (h - 0.06) * smoothstep(0, -1.8, s);
}

// ---------- 経路の線 ----------
const right = (d) => ({ x: -d.z, z: d.x }); // 進行方向の右手（X+東 Z+南）
const CORNER_ZONE = 0.7;   // 角の点から、この距離までを「角」として扱う
const INNER_R = 0.12, OUTER_R = 0.5, HALF = RIBBON_W / 2; // 帯の内側・外側の角の丸み
// 90°の曲がり角。centre 線は半径 r、帯の左右の縁はそれぞれ自分の丸みで曲がる（外側が大きく削れず、内側が重ならない）
function makeCorner(V, dA, dB, r) {
  const side = dA.x * dB.z - dA.z * dB.x > 0 ? 1 : -1, rA = right(dA), rB = right(dB);
  const rho = (o) => { const q = side * o; return Math.max(0.05, q > 0 ? lerp(r, INNER_R, Math.min(1.2, q / HALF)) : lerp(r, OUTER_R, -q / HALF)); };
  const half = CORNER_ZONE - r + r * Math.PI / 4; // 角に入ってから中央までの、中心線の長さ
  // t: 角の始まりからの距離の割合（0〜1 が前半、1〜2 が後半）。o: 右向きの横ずれ
  const at = (t, o) => {
    const back = t > 1, u = back ? 2 - t : t, p = rho(o), T = side * o + p, straight = CORNER_ZONE - T, d = u * (straight + p * Math.PI / 4);
    const D = back ? { x: -dB.x, z: -dB.z } : dA, N = back ? rB : rA;
    if (d <= straight) return { x: V.x - D.x * (CORNER_ZONE - d) + N.x * o, z: V.z - D.z * (CORNER_ZONE - d) + N.z * o };
    const th = (d - straight) / p, kx = V.x - D.x * T + N.x * (o + side * p), kz = V.z - D.z * T + N.z * (o + side * p);
    return { x: kx + p * (-side * N.x * Math.cos(th) + D.x * Math.sin(th)), z: kz + p * (-side * N.z * Math.cos(th) + D.z * Math.sin(th)) };
  };
  const dir = (t) => {
    const u = t > 1 ? 2 - t : t, th = Math.max(0, (u * half - (CORNER_ZONE - r)) / r), a = t > 1 ? Math.PI / 2 - th : th;
    return { x: dA.x * Math.cos(a) + dB.x * Math.sin(a), z: dA.z * Math.cos(a) + dB.z * Math.sin(a) };
  };
  return { V, r, half, at, dir, side, mid: at(1, 0), inward: { x: (dB.x - dA.x) * Math.SQRT1_2, z: (dB.z - dA.z) * Math.SQRT1_2 } };
}
// エルミート曲線（弧長の割合で引く）
function hermite(A, B, TA, TB) {
  const len = Math.hypot(B.x - A.x, B.z - A.z), m = len * 0.95, NS = 64;
  const at = (u) => {
    const u2 = u * u, u3 = u2 * u, h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
    return { x: h00 * A.x + h10 * m * TA.x + h01 * B.x + h11 * m * TB.x, z: h00 * A.z + h10 * m * TA.z + h01 * B.z + h11 * m * TB.z };
  };
  const cum = [0];
  let q0 = at(0);
  for (let i = 1; i <= NS; i++) { const q = at(i / NS); cum.push(cum[i - 1] + Math.hypot(q.x - q0.x, q.z - q0.z)); q0 = q; }
  const arc = cum[NS];
  const uOf = (f) => {
    const s = Math.max(0, Math.min(1, f)) * arc;
    let lo = 0, hi = NS;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cum[mid] < s) lo = mid; else hi = mid; }
    return (lo + (s - cum[lo]) / (cum[hi] - cum[lo] || 1)) / NS;
  };
  const dirU = (u) => { const p0 = at(Math.max(0, u - 0.002)), p1 = at(Math.min(1, u + 0.002)), dx = p1.x - p0.x, dz = p1.z - p0.z, l = Math.hypot(dx, dz) || 1; return { x: dx / l, z: dz / l }; };
  return { arc, uOf, at: (f, o) => { const u = uOf(f), p = at(u); if (!o) return p; const r = right(dirU(u)); return { x: p.x + r.x * o, z: p.z + r.z * o }; }, dir: (f) => dirU(uOf(f)) };
}

// ---------- 盤面グラフ ----------
// 出発から順にたどった並び（あとから足したマスが配列の末尾にあっても、道の順に処理できる）
function order(tiles, byId, prev) {
  const left = new Map(tiles.map((t) => [t.id, prev.get(t.id).length])), q = tiles.filter((t) => !left.get(t.id)), out = [];
  while (q.length) { const t = q.shift(); out.push(t); for (const n of t.next) { left.set(n, left.get(n) - 1); if (!left.get(n)) q.push(byId.get(n)); } }
  return out;
}
export function buildLayout(def) {
  const route = ROUTES[def.boardId] || null;
  const land = (route && route.land) || null, raw = (x, z) => rawHeight(x, z, route && route.hills, land);
  const own = (route && route.scenery) || {}, scenery = Object.assign({}, SCENERY, own, own.r304 ? { r304: smoothLine(own.r304) } : null), net = network(scenery, land ? [COAST_X[0], land.coast] : COAST_X);
  const prev = new Map(def.tiles.map((t) => [t.id, []]));
  for (const t of def.tiles) for (const n of t.next) prev.get(n).push(t.id);

  // 曲がり角：前後のマスの向きから作る。マスの中心は、丸めた線の真ん中に置く
  const corners = new Map();
  let tiles = def.tiles;
  if (route) {
    const g = (id) => { const [x, z] = route.tiles[id].at; return { x, z }; };
    const unit = (a, b) => { const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1; return { x: dx / l, z: dz / l }; };
    const square = (d) => (Math.abs(d.x) < 0.05 ? { x: 0, z: Math.sign(d.z) } : Math.abs(d.z) < 0.05 ? { x: Math.sign(d.x), z: 0 } : d); // ほぼ縦・横の道の角は、きっちり直角に曲げる（わずかなずれは直線の側で吸収する）
    for (const t of def.tiles) if (route.tiles[t.id].turn === 'corner') corners.set(t.id, makeCorner(g(t.id), square(unit(g(prev.get(t.id)[0]), g(t.id))), square(unit(g(t.id), g(t.next[0]))), route.r));
    tiles = def.tiles.map((t) => { const c = corners.get(t.id), p = c ? c.mid : g(t.id); return Object.assign({}, t, { anchor: { x: p.x, z: p.z } }); });
  }
  const byId = new Map(tiles.map((t) => [t.id, t]));
  const P = (id) => byId.get(id).anchor;
  const V = (id) => (corners.has(id) ? corners.get(id).V : P(id));

  // 各マスの進行方向（分岐はその先の平均、合流は手前の平均）
  const tangent = new Map();
  for (const t of tiles) {
    const a = V(t.id), mean = (ids, sign) => {
      let x = 0, z = 0;
      for (const id of ids) { const p = V(id), dx = (p.x - a.x) * sign, dz = (p.z - a.z) * sign, l = route ? Math.hypot(dx, dz) || 1 : 1; x += dx / l / ids.length; z += dz / l / ids.length; }
      return { x, z };
    };
    let o = mean(t.next, 1), i = mean(prev.get(t.id), -1);
    if (route && !route.tiles[t.id].turn && t.next.length === 1 && prev.get(t.id).length === 1) { // 直線と曲線の境目：直線の向きにそろえる（折れ目を作らない）
      const ci = route.tiles[prev.get(t.id)[0]].turn === 'curve', co = route.tiles[t.next[0]].turn === 'curve';
      if (co && !ci) o = i; else if (ci && !co) i = o;
    }
    const x = o.x + i.x, z = o.z + i.z, l = Math.hypot(x, z) || 1;
    tangent.set(t.id, { x: x / l, z: z / l });
  }

  // 辺の平面上の線。plan.at(f, o)：弧長の割合 f、右への横ずれ o
  const edges = [], edgeMap = new Map();
  for (const t of tiles) for (const n of t.next) {
    const cA = corners.get(t.id), cB = corners.get(n), A = t.anchor, B = P(n);
    let plan;
    if (!route || route.tiles[t.id].turn === 'curve' || route.tiles[n].turn === 'curve') plan = hermite(A, B, tangent.get(t.id), tangent.get(n));
    else {
      const a = cA ? cA.at(2, 0) : V(t.id), b = cB ? cB.at(0, 0) : V(n), leg = Math.hypot(b.x - a.x, b.z - a.z), d = leg > 1e-6 ? { x: (b.x - a.x) / leg, z: (b.z - a.z) / leg } : cA.dir(2), r = right(d); // 角と角がぴったり隣り合うと、間の直線は長さ0
      const h0 = cA ? cA.half : 0, h1 = cB ? cB.half : 0, arc = h0 + leg + h1;
      plan = {
        arc, uOf: (f) => f,
        at: (f, o = 0) => {
          const s = f * arc;
          if (s < h0) return cA.at(1 + s / h0, o);
          if (s > h0 + leg && h1) return cB.at((s - h0 - leg) / h1, o);
          const k = s - h0;
          return { x: a.x + d.x * k + r.x * o, z: a.z + d.z * k + r.z * o };
        },
        dir: (f) => { const s = f * arc; return s < h0 ? cA.dir(1 + s / h0) : s > h0 + leg && h1 ? cB.dir((s - h0 - leg) / h1) : d; }
      };
    }
    const e = { from: t.id, to: n, len: Math.hypot(B.x - A.x, B.z - A.z), arc: plan.arc, plan };
    edges.push(e);
    edgeMap.set(t.id + '>' + n, e);
  }

  // マスの高さと傾き
  const tileY = new Map(), slope = new Map();
  if (route) {
    // 坂のマスは1枚の平らな板として傾け、角・止まるマスは水平。高さは出発から順に積み上げる
    const half = (id) => { const i = prev.get(id).map((p) => edgeMap.get(p + '>' + id).arc / 2), o = byId.get(id).next.map((n) => edgeMap.get(id + '>' + n).arc / 2); return [i[0] || 0, o[0] || 0]; };
    const enter = new Map([[tiles[0].id, route.baseY]]);
    for (const t of order(tiles, byId, prev)) {
      const y0 = enter.get(t.id), rise = route.tiles[t.id].rise || 0, [a, b] = half(t.id);
      slope.set(t.id, rise / (a + b || 1));
      tileY.set(t.id, y0 + rise * a / (a + b || 1));
      for (const n of t.next) enter.set(n, y0 + rise);
    }
  } else {
    // 周囲をならした地形高（海より上）
    for (const t of tiles) {
      const { x, z } = t.anchor;
      let s = raw(x, z) * 2, w = 2;
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        s += raw(x + Math.cos(a) * 0.9, z + Math.sin(a) * 0.9); w += 1;
      }
      tileY.set(t.id, Math.max(0.18, s / w));
    }
    // 隣どうしの段差を抑える（2回ならす）
    for (let it = 0; it < 2; it++) {
      const next = new Map();
      for (const t of tiles) {
        const nb = t.next.concat(prev.get(t.id));
        let s = tileY.get(t.id) * 2;
        for (const n of nb) s += tileY.get(n);
        next.set(t.id, s / (2 + nb.length));
      }
      for (const [k, v] of next) tileY.set(k, v);
    }
    for (const t of tiles) slope.set(t.id, 0);
  }

  // 辺の高さ：坂は「板どうしの継ぎ目（辺の中央）」で折れ、継ぎ目だけを短くならす
  const SOFT = 0.12;
  for (const e of edges) {
    const { plan, arc } = e, yA = tileY.get(e.from), yB = tileY.get(e.to), gA = slope.get(e.from), gB = slope.get(e.to);
    const yOf = route
      ? (f) => { const s = f * arc, x = s - arc / 2, k = x <= -SOFT ? 0 : x >= SOFT ? x : (x + SOFT) ** 2 / (4 * SOFT); return yA + gA * s + (gB - gA) * k; }
      : (f) => lerp(yA, yB, smoothstep(0, 1, plan.uOf(f)));
    e.atF = (f, o) => { const c = Math.max(0, Math.min(1, f)), p = plan.at(c, o); p.y = yOf(c); return p; };
    e.dirF = (f) => plan.dir(Math.max(0, Math.min(1, f)));
    e.gradF = (f) => { const a = Math.max(0, f - 0.02), b = Math.min(1, f + 0.02); return (yOf(b) - yOf(a)) / ((b - a) * arc || 1); }; // 進むほど上がる割合
    e.uOf = plan.uOf; e.at = e.atF; e.dir = e.dirF; // 以前の呼び名（どちらも弧長の割合で引く）
  }

  // 経路サンプル（距離計算・地形のならし用）
  const samples = [];
  for (const e of edges) {
    const n = Math.max(8, Math.ceil(e.len / 0.12));
    for (let i = 0; i <= n; i++) { const p = e.at(i / n); samples.push(p); }
  }
  for (const [id, c] of corners) samples.push({ x: c.V.x, y: tileY.get(id), z: c.V.z }); // 角の外側の板も、経路の一部として扱う
  const CELL = 1;
  const grid = new Map();
  const key = (ix, iz) => ix * 10007 + iz;
  for (const s of samples) {
    const k = key(Math.floor(s.x / CELL), Math.floor(s.z / CELL));
    if (!grid.has(k)) grid.set(k, []);
    grid.get(k).push(s);
  }
  function nearestPath(x, z, maxCells = 3) {
    const ix = Math.floor(x / CELL), iz = Math.floor(z / CELL);
    let best = Infinity, by = 0;
    for (let a = -maxCells; a <= maxCells; a++) for (let b = -maxCells; b <= maxCells; b++) {
      const list = grid.get(key(ix + a, iz + b));
      if (!list) continue;
      for (const s of list) {
        const d = (s.x - x) * (s.x - x) + (s.z - z) * (s.z - z);
        if (d < best) { best = d; by = s.y; }
      }
    }
    return { d: Math.sqrt(best), y: by };
  }

  // 2本の道にはさまれた所の高さ：近い方だけで決めると、まん中で段差になる。近さで重みをつけて混ぜる
  function softPathY(x, z) {
    const ix = Math.floor(x / CELL), iz = Math.floor(z / CELL);
    let s = 0, w = 0;
    for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) {
      const list = grid.get(key(ix + a, iz + b));
      if (list) for (const p of list) { const d = (p.x - x) ** 2 + (p.z - z) ** 2 + 0.01, k = 1 / (d * d * d); s += p.y * k; w += k; }
    }
    return s / w;
  }
  // 経路の帯まわりをならした地形
  function baseHeight(x, z) {
    const h = raw(x, z), n = nearestPath(x, z);
    if (n.d === Infinity) return h;
    if (route && n.d > 0.75 + EDGE && n.d < 2.1) n.y = lerp(n.y, softPathY(x, z), smoothstep(0.75 + EDGE, 1.0 + EDGE, n.d));
    return lerp(n.y - 0.02, h, smoothstep((route ? 0.82 : 0.62) + EDGE, 2.1, n.d));
  }
  // 道路と線路の下の地形：道に沿ってなめらかな高さに切り盛りする（道が壁のように浮いたり、地面に隠れたりしないように）
  const roadGrid = new Map();
  net.beds.forEach((bed, line) => {
    const pts = resample(bed.pts, 0.15), avg = (a, w) => a.map((_, i) => { let q = 0; for (let k = -w; k <= w; k++) q += a[Math.max(0, Math.min(a.length - 1, i + k))]; return q / (w * 2 + 1); });
    const base = pts.map((p) => { let m = 0; for (const o of [-0.5, -0.25, 0, 0.25, 0.5]) m += baseHeight(p.x - p.dz * o, p.z + p.dx * o); return m / 5; });
    if (bed.cap) { // 線路は急な坂にしない：丘は低い側に合わせて切り通す
      const d = bed.cap * 0.15;
      for (let i = 1; i < base.length; i++) base[i] = Math.min(base[i], base[i - 1] + d);
      for (let i = base.length - 2; i >= 0; i--) base[i] = Math.min(base[i], base[i + 1] + d);
    }
    const ys = avg(avg(base, 6), bed.soft || 1);
    bed.line = pts.map((p, i) => ({ x: p.x, z: p.z, dx: p.dx, dz: p.dz, y: Math.max(bed.min || 0.07, ys[i]), line, flat: bed.flat || 0.5 }));
    for (const q of bed.line) { const k = key(Math.floor(q.x / CELL), Math.floor(q.z / CELL)); if (!roadGrid.has(k)) roadGrid.set(k, []); roadGrid.get(k).push(q); }
  });
  for (const t of net.tunnels) { const l = net.beds[t.bed].line; t.y = l[t.end ? l.length - 1 : 0].y; }
  // いちばん近い道の高さ。合流する所では、近さで重みをつけて混ぜる（段差を作らない）
  function nearestRoad(x, z) {
    const ix = Math.floor(x / CELL), iz = Math.floor(z / CELL), best = new Map();
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) {
      const list = roadGrid.get(key(ix + a, iz + b));
      if (list) for (const q of list) { const d = Math.max(0, Math.hypot(q.x - x, q.z - z) - q.flat + 0.5), o = best.get(q.line); if (!o || d < o.d) best.set(q.line, { d, y: q.y }); }
    }
    let d = Infinity, y = 0, w = 0;
    for (const o of best.values()) { const k = 1 / (o.d ** 4 + 0.004); d = Math.min(d, o.d); y += o.y * k; w += k; }
    return { d, y: w ? y / w : 0 };
  }
  // トンネルの山：坑口の後ろだけ、地面を盛り上げる
  const inTunnel = (t, x, z) => ({ u: (x - t.x) * t.dx + (z - t.z) * t.dz, a: Math.abs((z - t.z) * t.dx - (x - t.x) * t.dz) });
  function mound(h, x, z) {
    for (const t of net.tunnels) {
      const { u, a } = inTunnel(t, x, z), side = Math.max(0, a - t.w / 2);
      if (u < 0.3 || u > t.len || side > 2.4) continue;
      const k = smoothstep(0.34, 0.62, u - 0.6 * side) * (1 - smoothstep(0.25, 2.4, side)) * (1 - smoothstep(t.len * 0.5, t.len, u)) * smoothstep(0.75 + EDGE, 1.5, nearestPath(x, z).d);
      h = Math.max(h, lerp(h, t.y + t.h + 0.3 + 0.55 * smoothstep(0.5, 2.4, u), k));
    }
    return h;
  }

  // 宅地：水平にならした四角い土地
  const flats = [];

  // 大きな円のマス（帯の幅より外へはみ出す分）のまわりも、マスと同じ高さにならす
  const discs = [];
  if (route) for (const t of tiles) if (t.visualScale) {
    const r = Math.max(RIBBON_W / 2 * t.visualScale + 0.14, (land && land.plaza[t.id]) || 0), near = []; // near：そばを通るほかの道。その帯の下は動かさない
    for (const e of edges) if (e.from !== t.id && e.to !== t.id) for (let i = 0; i <= 24; i++) { const p = e.plan.at(i / 24, 0); if (Math.hypot(p.x - t.anchor.x, p.z - t.anchor.z) < r + 1.3) near.push(p); }
    for (const [id, c] of corners) for (const k of [0, 0.2]) { const p = { x: c.V.x - c.inward.x * k, z: c.V.z - c.inward.z * k }; if (id !== t.id && Math.hypot(p.x - t.anchor.x, p.z - t.anchor.z) < r + 1.3) near.push(p); } // 角の外側
    for (const q of net.roads.map((w) => w.pts).concat(net.rails)) for (const p of resample(q, 0.15)) if (Math.hypot(p.x - t.anchor.x, p.z - t.anchor.z) < r + 1.3) near.push(p); // 車道と線路の下も動かさない
    discs.push({ x: t.anchor.x, z: t.anchor.z, r, near, y: tileY.get(t.id) - 0.02 });
  }

  // 実際の地形の高さ（経路の帯を最優先、その次に道路）
  function height(x, z) {
    const h = ground(x, z);
    for (const c of discs) {
      const r = Math.hypot(x - c.x, z - c.z);
      if (r > c.r + 0.6) continue;
      let d = 9; for (const p of c.near) d = Math.min(d, Math.hypot(p.x - x, p.z - z));
      return lerp(h, c.y, (1 - smoothstep(c.r + 0.2, c.r + 0.6, r)) * smoothstep(0.54, 0.68, d));
    }
    return h;
  }
  function ground(x, z) {
    const sea = z - coastZ(x), h = sea > -0.15 && sea < 1.2 ? Math.max(roadHeight(x, z), 0.13 - 0.27 * Math.max(0, sea)) : roadHeight(x, z);
    let f = null, d = 0.45;
    for (const q of flats) { const k = q.hx ? Math.max(Math.abs(x - q.x) - q.hx, Math.abs(z - q.z) - q.hz) : Math.max(Math.abs(x - q.x), Math.abs(z - q.z)) - q.half; if (k < d) { d = k; f = q; } } // いちばん近い区画だけに合わせる（隣の区画の斜面が食い込まないように）
    if (f) {
      return lerp(h, lerp(f.y, h, smoothstep(0.12, 0.45, d)), smoothstep((route ? 0.68 : 0.58) + EDGE, (route ? 0.82 : 0.72) + EDGE, nearestPath(x, z, 1).d)); // マスの帯の下は動かさない
    }
    return h;
  }
  function roadHeight(x, z) {
    const h = baseHeight(x, z);
    const r = nearestRoad(x, z);
    if (!(r.d < 1.5)) return mound(h, x, z);
    const n = nearestPath(x, z);
    const keepRoute = 1 - smoothstep(0.55 + EDGE, 0.8 + EDGE, n.d);
    let w = Math.max(smoothstep(0.5, 1.5, r.d), keepRoute);
    for (const t of net.tunnels) { const { u, a } = inTunnel(t, x, z); if (u > 0.34 && u < t.len && a < t.w / 2 + 2) w = Math.max(w, smoothstep(0.34, 0.7, u)); }
    return mound(lerp(r.y - 0.01, h, w), x, z);
  }

  function nearestTile(x, z) {
    let best = null, bd = Infinity;
    for (const t of tiles) {
      const d = (t.anchor.x - x) ** 2 + (t.anchor.z - z) ** 2;
      if (d < bd) { bd = d; best = t; }
    }
    return { tile: best, d: Math.sqrt(bd) };
  }

  const xs = tiles.map((t) => t.anchor.x), zs = tiles.map((t) => t.anchor.z);
  const bounds = { minX: Math.min(...xs), maxX: Math.max(...xs), minZ: Math.min(...zs), maxZ: Math.max(...zs) };
  if (land) bounds.maxX += 1; // 大きなゴール広場の分

  return {
    def, tiles, byId, prev, tileY, slope, tangent, corners, street: !!route, scenery, net, fences: (route && route.fences) || [], hills: route ? HILLS.filter((q) => !land || !land.drop(q[0], q[1])).concat(route.hills) : HILLS, land, edges, edgeMap, samples, nearestPath, height, nearestTile, bounds, flats,
    edge: (a, b) => edgeMap.get(a + '>' + b) || null,
    tilePos: (id) => { const t = byId.get(id); return { x: t.anchor.x, y: tileY.get(id), z: t.anchor.z }; }
  };
}

// ---------- 装飾用の道路・鉄道（ゲーム経路とは別） ----------
// 折れ線の角をなめらかにする（各点を通る Catmull-Rom）
function smoothLine(P, n = 8) {
  const out = [];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, f = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      out.push([f(0), f(1)]);
    }
  }
  out.push(P[P.length - 1]);
  return out;
}
export const ROADS = {
  r304: smoothLine([[-14.8, 10.2], [-14.2, 6.9], [-12.6, 3.05], [-10.95, 0.1], [-8.6, -1.7], [-8.15, -4.5], [-8.9, -7.1], [-8.2, -9.0], [-7.5, -12.0], [-6.35, -14.3], [-6.2, -19.5]]),
  wakamiya: [[4.95, coastZ(4.95) - 0.62], [4.95, -0.1]],
};
export const MONORAIL = [[-8.55, -18.36], [-9.6, -18.26], [-10.9, -17.9], [-12.6, -16.9], [-15.2, -14.4], [-16.2, -9.6], [-15.9, -5.2], [-15.6, -0.6], [-14.4, 2.4], [-14.3, 5.0], [-15.7, 6.05], [-17.0, 6.75], [-18.2, 6.95], [-19.2, 7.0]];
// 目印の建物の位置。schools: [x, z, グラウンドの位置（校舎から見て）]
const SCENERY = {
  r304: ROADS.r304, wakamiya: ROADS.wakamiya, monorail: MONORAIL, stationWest: [-14.3, 5.0], kamakura: [-0.3, 3.2], temples: [[1.9, -14.9, 0.4, true], [2.6, -10.2, -0.3, false]],
  schools: { nishi: [-14.3, -4.3, [0.3, 1.25]], tebiro: [-14.6, -7.6, [0.2, -1.35]], kamakura: [-14.7, 7.0, null], shichiri: [-8.4, 5.2, [0.1, -1.25]] }
};
export function coastRoad(offset, x0 = -19.2, x1 = 9.6, step = 0.3) {
  const pts = [];
  for (let x = x0; x <= x1; x += step) pts.push([x, coastZ(x) - offset]);
  return pts;
}

/*
 * 道路と線路の網。どの端も「ほかの道に合流」「駅前広場」「鳥居の前の広場」「トンネル」のどれかで終える（野原や海で途切れさせない）。
 *   roads  … 車道 { pts, w, cut:[始点側, 終点側]（中央線を手前で止める長さ） }
 *   rails  … 線路 { pts }
 *   beds   … 道の下の地面をならす線（並んで走る海岸の道路と線路は、1本の広い路盤にまとめる）
 *   tunnels… 坑口 { x, z, 山へ入る向き dx,dz, 幅 w, 高さ h, 山の長さ len, holes:[[中心の点, 半幅]] }
 */
const COAST_X = [-19.2, 9.6], COAST_ROAD = 0.62, COAST_RAIL = 1.32, COAST_MID = 0.95;
function network(sc, coastX) {
  const [cx0, cx1] = coastX, shore = (o, a = cx0, b = cx1) => { const n = Math.ceil((b - a) / 0.3), l = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; l.push([x, coastZ(x) - o]); } return l; };
  const near = (poly, z) => poly.reduce((m, p) => (Math.abs(p[1] - z) < Math.abs(m[1] - z) ? p : m));
  // 県道：海岸の道から、大船駅前の広場まで
  const x0 = sc.r304[0][0], plaza = sc.plaza || [-6.25, -16.35];
  sc.r304 = [[x0, coastZ(x0) - COAST_ROAD]].concat(sc.r304.filter((p) => p[1] < coastZ(p[0]) - COAST_ROAD - 0.3 && p[1] > plaza[1] + 0.3), [plaza]);
  const loop = smoothLine([near(sc.r304, -11.2), [-6.3, -10.95], [-4.75, -10.7], [-3.95, -11.3], [-3.95, -12.5], [-4.7, -13.15], [-5.9, -13.2], near(sc.r304, -13.2)]);
  const coast = shore(COAST_ROAD), coastRail = shore(COAST_RAIL);
  const main = smoothLine([[-16.6, -19.8], [-14.2, -19.45], [-10.5, -19.38], [-6.6, -19.38], [-2.4, -19.34], [0.4, -19.3]]);
  const kama = smoothLine([[-0.86, -2.3], [-1.02, -1.0], [-1.1, 0.3], [-1.1, 2.2], [-1.1, 4.0], [-1.1, 5.6], [-1.2, 7.2], [-1.62, 8.75], [-2.4, 9.85], [-3.35, coastZ(-3.35) - COAST_RAIL - 0.12], [-4.1, coastZ(-4.1) - COAST_RAIL]]);
  const beds = [{ pts: sc.r304, flat: 0.66 }, { pts: [sc.wakamiya[0], [4.95, -0.9]], flat: 0.62 }, { pts: loop, flat: 0.62 }, { pts: shore(COAST_MID), flat: 0.86, min: 0.2, soft: 9 }, { pts: main, soft: 6, flat: 0.62, cap: 0.14 }, { pts: kama, soft: 5, flat: 0.62, cap: 0.16 }];
  const mouth = (bed, end, o) => { const l = beds[bed].pts, a = end ? l[l.length - 1] : l[0], b = end ? l[l.length - 2] : l[1], d = Math.hypot(a[0] - b[0], a[1] - b[1]); return Object.assign({ bed, end, x: a[0], z: a[1], dx: (a[0] - b[0]) / d, dz: (a[1] - b[1]) / d, holes: [[a, 0.25]] }, o); };
  const both = (e) => [[e ? coast[coast.length - 1] : coast[0], 0.36], [e ? coastRail[coastRail.length - 1] : coastRail[0], 0.23]];
  const tunnels = [mouth(3, 0, { w: 1.86, h: 0.86, len: 6, holes: both(0) }), mouth(3, 1, { w: 1.86, h: 0.86, len: 6, holes: both(1) }), mouth(4, 0, { w: 1.0, h: 0.78, len: 4 }), mouth(4, 1, { w: 1.0, h: 0.78, len: 4 }), mouth(5, 0, { w: 0.95, h: 0.74, len: 3 })];
  return {
    roads: [{ pts: sc.r304, w: 0.56, cut: [0.75, 0.9] }, { pts: sc.wakamiya, w: 0.6, cut: [0.75, 0] }, { pts: coast, w: 0.62, cut: [0, 0] }, { pts: loop, w: 0.46, cut: [0.6, 0.6] }],
    rails: [coastRail, main, kama], coast, coastRail, main, kama, loop, plaza, beds, tunnels,
    coastX
  };
}

// 折れ線を一定間隔の点列（接線つき）にする
export function resample(poly, step) {
  const segs = [];
  let total = 0;
  for (let i = 0; i < poly.length - 1; i++) {
    const [x0, z0] = poly[i], [x1, z1] = poly[i + 1];
    const l = Math.hypot(x1 - x0, z1 - z0);
    if (l < 1e-6) continue;
    segs.push({ x0, z0, dx: (x1 - x0) / l, dz: (z1 - z0) / l, l, start: total });
    total += l;
  }
  const out = [];
  let k = 0;
  for (let s = 0; s <= total + 1e-6; s += step) {
    while (k < segs.length - 1 && s > segs[k].start + segs[k].l) k++;
    const g = segs[k], u = Math.min(g.l, s - g.start);
    out.push({ x: g.x0 + g.dx * u, z: g.z0 + g.dz * u, dx: g.dx, dz: g.dz, s });
  }
  return out;
}

// ---------- 表示用の分類色（本作独自） ----------
export const TILE_STYLE = {
  start: { fill: '#ffe489', ink: '#2c2a10', border: '#245d40' },
  goal: { fill: '#ffe489', ink: '#2c2a10', border: '#c23b26' },
  moneyPlus: { fill: '#f3bd35', ink: '#3a2a04' },
  moneyMinus: { fill: '#ee735a', ink: '#3a0c04', pill: '#7f1a0e' },
  pay: { fill: '#58bd80', ink: '#062d19', pill: '#0b4a2a' },
  job: { fill: '#64aee2', ink: '#05263f' },
  training: { fill: '#8cc7ec', ink: '#05263f' },
  card: { fill: '#f08fb0', ink: '#470d25' },
  talk: { fill: '#c3d0da', ink: '#1f2e3b' },
  chance: { fill: '#bda2ea', ink: '#2a1056' },
  fork: { fill: '#fff3c4', ink: '#173d26', border: '#1f6b3a' },
  house: { fill: '#d0a06a', ink: '#331d07', border: '#7a4a1c' },
  maintenance: { fill: '#dcb48a', ink: '#3a2109' },
  treasure: { fill: '#f09a2e', ink: '#3b1d00', border: '#8a4b06' },
  insurance: { fill: '#23827f', ink: '#ffffff', pill: '#0c3f3e' },
  accident: { fill: '#f08e74', ink: '#3a0c04', pill: '#7f1a0e' },
  stock: { fill: '#41609f', ink: '#ffffff', pill: '#1a2f5c' },
  family: { fill: '#ffe3d3', ink: '#5a1a2b', rim: '#e2738b', pill: '#b03a57' },
  // 110マス・対戦パーティー版（既存の配色の続き。色だけでなく、アイコンと札の文字でも見分けられるようにする）
  allowance: { fill: '#58bd80', ink: '#062d19', pill: '#0b4a2a' },
  duel: { fill: '#bda2ea', ink: '#2a1056', pill: '#4a2391' },
  group: { fill: '#64aee2', ink: '#05263f', pill: '#0d4470' },
  toast: { fill: '#c3d0da', ink: '#1f2e3b', pill: '#3b4650' },
  groupToast: { fill: '#8cc7ec', ink: '#05263f', rim: '#0d4470', pill: '#0d4470' },
  settle: { fill: '#fff3c4', ink: '#173d26', border: '#1f6b3a', pill: '#1f6b3a' },
  sponsor: { fill: '#ee735a', ink: '#3a0c04', pill: '#7f1a0e' },
  villa: { fill: '#d0a06a', ink: '#331d07', border: '#7a4a1c' },
  gift: { fill: '#ffe3d3', ink: '#5a1a2b', rim: '#e2738b', pill: '#14693a' },
};
export function tileStyleKey(ev) {
  if (ev.type === 'money') return ev.delta >= 0 ? 'moneyPlus' : 'moneyMinus';
  return ev.type;
}
// 独自アイコン（public/shared/icons.js）の名前
export const FAMILY_ICON = { meet: 'handshake', love: 'heart', marry: 'ring', kids: 'family' }, FAMILY_NAME = { meet: '出会い', love: '恋愛', marry: '結婚', kids: '家族' };
export const tileIcon = (ev) => (ev.type === 'settle' ? { job: 'job', marry: 'ring' }[ev.step] || 'receipt' : ev.type === 'family' ? FAMILY_ICON[ev.step] : TILE_ICON[ev.type]) || 'star';
export const TILE_ICON = { sponsor: 'job-firework', allowance: 'envelope', duel: 'versus', group: 'users', toast: 'cheers', groupToast: 'party', settle: 'receipt', villa: 'villa', gift: 'family', start: 'station', goal: 'flag', money: 'coin', talk: 'talk', pay: 'pay', chance: 'dice', job: 'job', fork: 'fork', house: 'house', training: 'study', maintenance: 'wrench', card: 'card', treasure: 'chest', insurance: 'shield', accident: 'alert', stock: 'stock', family: 'family' };
// マスに書く短い札。cur は盤面の通貨（省略時は従来の「万」）
const MAN = { fmt: (n) => n + '万', signed: (n) => (n > 0 ? '+' : '−') + Math.abs(n) + '万' };
export const currencyOf = (def) => (def && def.currency === 'USD' ? Money.usd : MAN);
export function tileAmount(ev, cur = MAN) {
  switch (ev.type) {
    case 'money': return cur.signed(ev.delta);
    case 'pay': return '給料';
    case 'chance': return cur === MAN ? '+' + ev.win + '／−' + Math.abs(ev.lose) : cur.signed(ev.win) + ' / ' + cur.signed(-Math.abs(ev.lose));
    case 'training': return ev.salaryBonus ? cur.signed(-ev.cost) + ' 給料+' + (cur === MAN ? ev.salaryBonus : cur.fmt(ev.salaryBonus)) : '研修';
    case 'maintenance': return '維持費';
    case 'card': return 'カード';
    case 'talk': return 'トーク';
    case 'house': if (ev.timing === 'pass') return '自宅'; // falls through
    case 'job': case 'fork': return 'STOP';
    case 'goal': return 'GOAL';
    case 'start': return 'START';
    case 'treasure': return 'お宝';
    case 'insurance': return '保険';
    case 'accident': return '備え確認';
    case 'stock': return '株取引';
    case 'family': return FAMILY_NAME[ev.step];
    case 'allowance': return '出目×' + cur.fmt(2000);
    case 'duel': return '対戦';
    case 'group': return '全員参加';
    case 'toast': return '乾杯';
    case 'groupToast': return ev.game ? '全員・乾杯' : '全員で乾杯';
    case 'settle': return ev.stop ? 'STOP' : '決算';
    case 'villa': return '別荘';
    case 'sponsor': return '協賛';
    case 'gift': return '祝い金';
  }
  return '';
}
export const ZONE_COLOR = {
  west: '#1f8a80', tebiro: '#3b73b0', ofuna: '#7660ad', kitakamakura: '#a8693f',
  yama: '#4d8f4f', coastwest: '#c4664a', shichiri: '#25809a', central: '#946238', zushi: '#2f7fb5'
};
export const ZONE_SEASON_GRASS = {
  west: '#8cc35a', tebiro: '#74b552', ofuna: '#7fb257', kitakamakura: '#a7ad57',
  yama: '#86c05a', coastwest: '#80b955', shichiri: '#86bc58', central: '#a3ab5a', zushi: '#86c062'
};
