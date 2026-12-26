/*
 * 盤面JSONから、3Dと2D地図の両方が使う幾何データを作る（THREEに依存しない）。
 *   ・各辺の曲線（エルミート補間。アンカーを必ず通る）
 *   ・マスの高さ（地形をなめらかにしたもの）
 *   ・地形の高さ関数、海岸線、経路までの距離
 * 座標：X+=東、Z+=南、Y-up。JSONの抽象ワールド単位。
 */

export const RIBBON_W = 0.9;      // マス帯の幅
export const PLATE_TOP = 0.085;   // 地表からマス上面までの高さ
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

export function rawHeight(x, z) {
  let h = 0.32 + 0.22 * vnoise(x * 0.42 + 11, z * 0.42 - 7) + 0.1 * vnoise(x * 1.1, z * 1.1);
  for (const [cx, cz, r, hh] of HILLS) {
    const d2 = ((x - cx) * (x - cx) + (z - cz) * (z - cz)) / (r * r);
    if (d2 < 9) h += hh * Math.exp(-d2);
  }
  // 地図の外側を山で囲む（遠景）
  if (z < -18.5) h += (-18.5 - z) * 0.55;
  if (x > 8.5) h += (x - 8.5) * 0.5;
  if (x < -18.5) h += (-18.5 - x) * 0.45;
  const s = z - coastZ(x);
  if (s > 0) return 0.06 - Math.min(s, 6) * 0.32;
  return 0.06 + (h - 0.06) * smoothstep(0, -1.8, s);
}

// ---------- 盤面グラフ ----------
export function buildLayout(def) {
  const tiles = def.tiles;
  const byId = new Map(tiles.map((t) => [t.id, t]));
  const prev = new Map(tiles.map((t) => [t.id, []]));
  for (const t of tiles) for (const n of t.next) prev.get(n).push(t.id);
  const P = (id) => byId.get(id).anchor;

  // マスの高さ：周囲をならした地形高（海より上）
  const tileY = new Map();
  for (const t of tiles) {
    const { x, z } = t.anchor;
    let s = rawHeight(x, z) * 2, w = 2;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      s += rawHeight(x + Math.cos(a) * 0.9, z + Math.sin(a) * 0.9); w += 1;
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

  // 各ノードの進行方向（分岐はその先の平均、合流は手前の平均）
  const tangent = new Map();
  for (const t of tiles) {
    const a = t.anchor;
    const nx = t.next.length ? t.next.map(P) : [a];
    const pv = prev.get(t.id).length ? prev.get(t.id).map(P) : [a];
    const ax = nx.reduce((s, p) => s + p.x, 0) / nx.length, az = nx.reduce((s, p) => s + p.z, 0) / nx.length;
    const bx = pv.reduce((s, p) => s + p.x, 0) / pv.length, bz = pv.reduce((s, p) => s + p.z, 0) / pv.length;
    let dx = ax - bx, dz = az - bz;
    const l = Math.hypot(dx, dz) || 1;
    tangent.set(t.id, { x: dx / l, z: dz / l });
  }

  // 辺：エルミート曲線
  const edges = [];
  const edgeMap = new Map();
  for (const t of tiles) {
    for (const n of t.next) {
      const A = t.anchor, B = P(n), TA = tangent.get(t.id), TB = tangent.get(n);
      const len = Math.hypot(B.x - A.x, B.z - A.z);
      const m = len * 0.95;
      const yA = tileY.get(t.id), yB = tileY.get(n);
      const at = (u) => {
        const u2 = u * u, u3 = u2 * u;
        const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
        const x = h00 * A.x + h10 * m * TA.x + h01 * B.x + h11 * m * TB.x;
        const z = h00 * A.z + h10 * m * TA.z + h01 * B.z + h11 * m * TB.z;
        const y = lerp(yA, yB, smoothstep(0, 1, u));
        return { x, y, z };
      };
      const dir = (u) => {
        const e = 0.002, p0 = at(Math.max(0, u - e)), p1 = at(Math.min(1, u + e));
        const dx = p1.x - p0.x, dz = p1.z - p0.z, l = Math.hypot(dx, dz) || 1;
        return { x: dx / l, z: dz / l };
      };
      // 弧長テーブル（等速移動・帯のUV用）
      const NS = 64, cum = [0];
      let prevP = at(0);
      for (let i = 1; i <= NS; i++) { const q = at(i / NS); cum.push(cum[i - 1] + Math.hypot(q.x - prevP.x, q.z - prevP.z)); prevP = q; }
      const arc = cum[NS];
      // 弧長の割合 f(0..1) → 曲線パラメータ u
      const uOf = (f) => {
        const s = Math.max(0, Math.min(1, f)) * arc;
        let lo = 0, hi = NS;
        while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cum[mid] < s) lo = mid; else hi = mid; }
        const seg = cum[hi] - cum[lo] || 1;
        return (lo + (s - cum[lo]) / seg) / NS;
      };
      const e = { from: t.id, to: n, len, arc, uOf, at, dir, atF: (f) => at(uOf(f)), dirF: (f) => dir(uOf(f)) };
      edges.push(e);
      edgeMap.set(t.id + '>' + n, e);
    }
  }

  // 経路サンプル（距離計算・地形のならし用）
  const samples = [];
  for (const e of edges) {
    const n = Math.max(8, Math.ceil(e.len / 0.12));
    for (let i = 0; i <= n; i++) { const p = e.at(i / n); samples.push(p); }
  }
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

  // 経路の帯まわりをならした地形
  function baseHeight(x, z) {
    const raw = rawHeight(x, z);
    const n = nearestPath(x, z);
    if (n.d === Infinity) return raw;
    return lerp(n.y - 0.02, raw, smoothstep(0.62, 2.1, n.d));
  }
  // 道路の下の地形：道に沿ってなめらかな高さに切り盛りする（道が壁のように浮かないように）
  const roadGrid = new Map();
  for (const poly of [ROADS.r304, ROADS.wakamiya]) {
    const pts = resample(poly, 0.15);
    const raw = pts.map((p) => {
      let m = 0, n = 0;
      for (const o of [-0.5, -0.25, 0, 0.25, 0.5]) { m += baseHeight(p.x - p.dz * o, p.z + p.dx * o); n++; }
      return m / n;
    });
    pts.forEach((p, i) => {
      let sum = 0, n = 0;
      for (let k = -6; k <= 6; k++) { const j = Math.max(0, Math.min(pts.length - 1, i + k)); sum += raw[j]; n++; }
      const r = { x: p.x, z: p.z, y: Math.max(0.07, sum / n) };
      const k2 = key(Math.floor(p.x / CELL), Math.floor(p.z / CELL));
      if (!roadGrid.has(k2)) roadGrid.set(k2, []);
      roadGrid.get(k2).push(r);
    });
  }
  function nearestRoad(x, z) {
    const ix = Math.floor(x / CELL), iz = Math.floor(z / CELL);
    let best = Infinity, by = 0;
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) {
      const list = roadGrid.get(key(ix + a, iz + b));
      if (!list) continue;
      for (const s of list) { const d = (s.x - x) ** 2 + (s.z - z) ** 2; if (d < best) { best = d; by = s.y; } }
    }
    return { d: Math.sqrt(best), y: by };
  }

  // 宅地：水平にならした四角い土地
  const flats = [];

  // 実際の地形の高さ（経路の帯を最優先、その次に道路）
  function height(x, z) {
    const h = roadHeight(x, z);
    for (const f of flats) {
      const d = Math.max(Math.abs(x - f.x), Math.abs(z - f.z)) - f.half;
      if (d < 0.45) return lerp(h, lerp(f.y, h, smoothstep(0.12, 0.45, d)), smoothstep(0.58, 0.72, nearestPath(x, z, 1).d)); // マスの帯の下は動かさない
    }
    return h;
  }
  function roadHeight(x, z) {
    const h = baseHeight(x, z);
    const r = nearestRoad(x, z);
    if (r.d >= 1.5) return h;
    const n = nearestPath(x, z);
    const keepRoute = 1 - smoothstep(0.55, 0.8, n.d);
    const w = Math.max(smoothstep(0.5, 1.5, r.d), keepRoute);
    return lerp(r.y - 0.01, h, w);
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

  return {
    def, tiles, byId, prev, tileY, tangent, edges, edgeMap, samples, nearestPath, height, nearestTile, bounds, flats,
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
  wakamiya: [[4.95, 11.6], [4.95, -0.9]],
};
export const MONORAIL = [[-8.6, -19.6], [-11.8, -17.4], [-15.4, -14.6], [-16.2, -9.6], [-15.9, -5.2], [-15.6, -0.6], [-14.4, 2.4], [-13.0, 3.8], [-15.0, 5.6], [-19.5, 7.6]];
export function coastRoad(offset, x0 = -24, x1 = 16, step = 0.5) {
  const pts = [];
  for (let x = x0; x <= x1; x += step) pts.push([x, coastZ(x) - offset]);
  return pts;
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
  start: { fill: '#ffd86b', ink: '#3b2f0a' },
  goal: { fill: '#ffd86b', ink: '#3b2f0a' },
  moneyPlus: { fill: '#f6e3a6', ink: '#5a4510' },
  moneyMinus: { fill: '#f4a594', ink: '#6b1f12' },
  talk: { fill: '#c3cbf2', ink: '#24306b' },
  pay: { fill: '#9fe3c4', ink: '#0f4d35' },
  chance: { fill: '#d3bdf0', ink: '#45207a' },
  job: { fill: '#8fd3f4', ink: '#0d3c57' },
  fork: { fill: '#ffe08a', ink: '#1f4d2b', border: '#1f6b3a' },
  house: { fill: '#ffe08a', ink: '#1f4d2b', border: '#1f6b3a' },
  training: { fill: '#a9e0e8', ink: '#0e4750' },
  maintenance: { fill: '#f0c39a', ink: '#5e3210' },
  card: { fill: '#f7b8cf', ink: '#6b1840' },
};
export function tileStyleKey(ev) {
  if (ev.type === 'money') return ev.delta >= 0 ? 'moneyPlus' : 'moneyMinus';
  return ev.type;
}
// 独自アイコン（public/shared/icons.js）の名前
export const TILE_ICON = { start: 'station', goal: 'flag', money: 'coin', talk: 'talk', pay: 'pay', chance: 'dice', job: 'job', fork: 'fork', house: 'house', training: 'study', maintenance: 'wrench', card: 'card' };
export function tileAmount(ev) {
  switch (ev.type) {
    case 'money': return (ev.delta > 0 ? '+' : '−') + Math.abs(ev.delta) + '万';
    case 'pay': return '給料';
    case 'chance': return '+' + ev.win + '／−' + Math.abs(ev.lose);
    case 'training': return ev.salaryBonus ? '−' + ev.cost + '万 給料+' + ev.salaryBonus : '研修';
    case 'maintenance': return '維持費';
    case 'card': return 'カード';
    case 'talk': return 'トーク';
    case 'job': return 'STOP';
    case 'fork': return 'STOP';
    case 'house': return 'STOP';
    case 'goal': return 'GOAL';
    case 'start': return 'START';
  }
  return '';
}
export const ZONE_COLOR = {
  west: '#1f8a80', tebiro: '#3b73b0', ofuna: '#7660ad', kitakamakura: '#a8693f',
  yama: '#4d8f4f', coastwest: '#c4664a', shichiri: '#25809a', central: '#946238'
};
export const ZONE_SEASON_GRASS = {
  west: '#8cc35a', tebiro: '#74b552', ofuna: '#7fb257', kitakamakura: '#a7ad57',
  yama: '#86c05a', coastwest: '#80b955', shichiri: '#86bc58', central: '#a3ab5a'
};
