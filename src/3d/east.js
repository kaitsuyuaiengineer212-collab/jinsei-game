/*
 * 110マス版で東へ広げた土地の目印（本作独自の簡略造形）
 *   竹の寺の竹林／鎌倉宮／切通し（地層の見える岩の道）／海辺のゴール広場／逗子の港（桟橋・ヨット・防波堤・灯台）
 *   高さは sight()（どの向きのカメラでもマスの文字にかぶらない高さ）で確かめてから置く
 */
import * as THREE from 'three';
import { coastZ, rng } from './layout.js';
import { Kit, bakeKit, compact, hipRoof, shrineRoof, win, door, steps } from './kit.js';
import { template, std } from './models.js';
import { torii, lantern } from './sights.js';

const bent = (g, f) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setXYZ(i, ...f(P.getX(i), P.getY(i), P.getZ(i))); g.computeVertexNormals(); return g; };

// 竹：節のある細い幹と、上のほうにまとまる葉。1株に3〜4本
function bamboo(seed) {
  const k = new Kit(), R = rng(seed);
  for (let i = 0; i < 4; i++) {
    const a = i * 1.7 + R(), r = 0.05 + R() * 0.07, x = Math.cos(a) * r, z = Math.sin(a) * r, h = 0.82 + R() * 0.24, lx = (R() - 0.5) * 0.1, lz = (R() - 0.5) * 0.1;
    k.bar(i % 2 ? '#8fb653' : '#7da648', [x, 0, z], [x + lx, h, z + lz], 0.017);
    for (const u of [0.18, 0.36, 0.54]) k.add(new THREE.CylinderGeometry(0.0125, 0.0125, 0.008, 6), '#cddb94', x + lx * u, h * u, z + lz * u);
    for (let j = 0; j < 4; j++) { const u = 0.56 + j * 0.15, w = 0.105 - j * 0.016; k.ball(['#79ad4b', '#8fbf58', '#6a9f45', '#9cc766'][(i + j) % 4], w, x + lx * u + (R() - 0.5) * 0.07, h * u + 0.02, z + lz * u + (R() - 0.5) * 0.07, 0.72, 1, 1, 1); }
  }
  return compact(k.build());
}
// 地層の見える岩：横じまの層を少しずつずらして積む（高さ1、幅1）
const STRATA = ['#b9a27c', '#a08a68', '#c7b48e', '#93805f', '#b3a07b'];
function cliff(seed) {
  const k = new Kit(), R = rng(seed);
  for (let i = 0; i < 5; i++) {
    const w = 1 - i * 0.055 + (R() - 0.5) * 0.1, d = 0.86 - i * 0.075 + (R() - 0.5) * 0.08, n = 9, q = new THREE.Shape();
    for (let j = 0; j < n; j++) { const a = j / n * Math.PI * 2 + 0.2, r = 0.5 * (0.93 + R() * 0.14), sq = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) ** 0.55, x = Math.cos(a) * r * w * sq, y = Math.sin(a) * r * d * sq; j ? q.lineTo(x, y) : q.moveTo(x, y); }
    k.add(new THREE.ExtrudeGeometry(q, { depth: 0.185, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.02, bevelSegments: 1 }).rotateX(-Math.PI / 2), STRATA[(i + seed) % 5], 0, i * 0.2, 0, 0, 0, 0, 0.86);
  }
  return compact(k.build());
}
// ヨット：船体・甲板・船室・帆柱と、たたんだ帆（open なら張った帆）
function yacht(hull, open) {
  const k = new Kit(), outline = (s) => { const q = new THREE.Shape(); q.moveTo(-0.075 * s, -0.27 * s); q.lineTo(0.075 * s, -0.27 * s); q.quadraticCurveTo(0.125 * s, 0.03, 0, 0.35 * s); q.quadraticCurveTo(-0.125 * s, 0.03, -0.075 * s, -0.27 * s); return q; };
  const slab = (s, h, y, c) => k.add(new THREE.ExtrudeGeometry(outline(s), { depth: h, bevelEnabled: false, curveSegments: 10 }).rotateX(-Math.PI / 2).rotateY(Math.PI), c, 0, y, 0, 0, 0, 0, 0.9);
  slab(0.92, 0.05, -0.03, '#2f4c63'); slab(1, 0.06, 0.018, hull); slab(0.9, 0.006, 0.078, '#d9b98a');
  k.box('#ffffff', 0.1, 0.045, 0.2, 0, 0.082, -0.02, 0.012); k.box('#3d5f78', 0.104, 0.016, 0.15, 0, 0.1, -0.02, 0);
  k.cyl('#e4e4de', 0.007, 0.005, 0.74, 0, 0.08, 0.09, 6); k.bar('#d9d5c8', [0, 0.19, 0.09], [0, 0.19, -0.22], 0.01);
  if (open) { k.tris('#ffffff', [[[0.004, 0.21, 0.08], [0.004, 0.21, -0.22], [0.004, 0.79, 0.085]], [[-0.004, 0.21, 0.08], [-0.004, 0.79, 0.085], [-0.004, 0.21, -0.22]]]); k.tris('#f3d5c2', [[[0.004, 0.17, 0.32], [0.004, 0.2, 0.11], [0.004, 0.7, 0.1]], [[-0.004, 0.17, 0.32], [-0.004, 0.7, 0.1], [-0.004, 0.2, 0.11]]]); }
  else k.bar('#5a86a8', [0, 0.206, 0.07], [0, 0.206, -0.21], 0.03, 0.026);
  k.bar('#b9bdbd', [0, 0.8, 0.09], [0, 0.09, 0.33], 0.0035); k.bar('#b9bdbd', [0, 0.8, 0.09], [0, 0.09, -0.26], 0.0035);
  return k;
}

export function buildEast({ B, H, L, occupy, free, shade, label, slab, disc, palm, clearOf, sight }) {
  const R = rng(4711), E = L.scenery.east, put = (k, x, y, z, ry = 0) => bakeKit(B, k, x, y, z, ry), near = (x, z) => clearOf(L, x, z).d;

  // ===== 鎌倉宮：鳥居・石段・小さな社 =====
  {
    const [x, z] = E.shrine, y = H(x, z), k = new Kit();
    k.box('#a49d8d', 1.12, 0.3, 0.86, 0, -0.26, -0.06, 0.012); k.box('#d8d1c0', 1.14, 0.02, 0.88, 0, 0.036, -0.06, 0.004); steps(k, '#c2bbab', 0.5, 0, -0.02, 0.62, 0.05, 0.38, 3);
    k.box('#8a5c3c', 0.66, 0.045, 0.46, 0, 0.056, -0.1, 0.004);
    for (const a of [-0.29, -0.1, 0.1, 0.29]) for (const b of [-0.29, 0.08]) k.cyl('#a8683f', 0.016, 0.015, 0.25, a, 0.1, b, 10);
    k.box('#f6f0e0', 0.56, 0.23, 0.34, 0, 0.1, -0.11, 0.004); k.box('#6b4a32', 0.2, 0.17, 0.012, 0, 0.1, 0.064, 0); for (let i = -3; i <= 3; i++) k.box('#4a3222', 0.006, 0.16, 0.014, i * 0.026, 0.1, 0.066, 0);
    shrineRoof(k, 0.66, 0.5, 0.3, 0, 0.35, -0.1, '#4f8f7b', { ox: 0.3, oz: 0.34, gable: 0.6, flare: 0.22 });
    for (const s of [-1, 1]) lantern(k, s * 0.44, 0.05, 0.28, 1.05);
    put(k, x, y, z); shade(x, z, 0.75); occupy(x, z, 0.85);
    const tz = z + 1.12; put(((q) => { torii(q, 0, 0, 0, 0.62, '#f4f1ea'); return q; })(new Kit()), x, H(x, tz), tz); occupy(x, tz, 0.4);
    for (let q = z + 0.72; near(x, q) > 0.66; q += 0.155) { const g = new Kit(); g.box(Math.round(q * 13) % 2 ? '#d5cfbf' : '#c5beac', 0.36, 0.05, 0.14, 0, -0.02, 0, 0.006); put(g, x, H(x, q), q); occupy(x, q, 0.2); }
    label('鎌倉宮', x, y + 1.0, z);
  }

  // ===== 竹の寺の竹林：参道の両側と、本堂の裏 =====
  {
    const [tx, tz] = L.scenery.temples[L.scenery.temples.length - 1], T = [3, 8, 21, 34].map(bamboo); occupy(tx, tz, 0.95);
    for (let i = 0, n = 0; i < 900 && n < 74; i++) {
      const x = tx - 2.7 + R() * 4.5, z = tz - 1.6 + R() * 3.1, s = 0.86 + R() * 0.42, y = H(x, z);
      if (Math.abs(x - tx) < 0.62 && z > tz - 0.8) continue;
      if (near(x, z) < 0.86 || !free(x, z, 0.05) || !sight(x, z, y + 1.02 * s, 0.1)) continue;
      B.add(T[Math.floor(R() * 4)], null, x, y - 0.02, z, s, s, s, R() * 6, 0.03); occupy(x, z, 0.13); shade(x, z, 0.2, 0.22); n++;
    }
    label('竹の寺', tx, H(tx, tz) + 1.3, tz);
  }

  // ===== 切通し：道の両側に、地層の見える岩を並べる。外側ほど高い =====
  {
    const rocks = [], T = [2, 6, 11, 15].map(cliff), moss = template(new THREE.IcosahedronGeometry(1, 1));
    for (const [a, b] of [['T97', 'T98'], ['T98', 'T99'], ['T99', 'T100'], ['T100', 'T101']]) {
      const e = L.edge(a, b);
      for (let i = 0; i < 4; i++) for (const side of [-1, 1]) for (const [off, top] of [[1.06, 0.42], [1.5, 0.78]]) {
        const p = e.atF((i + 0.5) / 4), d = e.dirF((i + 0.5) / 4), o = side * (off + R() * 0.07), x = p.x - d.z * o, z = p.z + d.x * o, w = 0.4 + R() * 0.08, long = 0.56 + R() * 0.12; // 道に沿って長くし、となりとつながった岩肌にする
        if (side > 0 && top > 0.5 && R() < 0.4) continue; // 内側は低く、すき間をあける
        const y = H(x, z) - 0.06; let h = top * (0.82 + R() * 0.3) * (side > 0 ? 0.8 : 1);
        if (near(x, z) < 0.76 || !free(x, z, 0.02)) continue;
        while (h > 0.16 && !sight(x, z, y + h, w * 0.4)) h -= 0.05;
        if (h <= 0.16) continue;
        B.add(T[Math.floor(R() * 4)], null, x, y, z, w, h, long, Math.atan2(d.x, d.z) + (R() - 0.5) * 0.24); shade(x, z, w * 0.6, 0.26);
        if (R() < 0.75) B.add(moss, ['#6f9e4a', '#5f9143', '#86b058'][Math.floor(R() * 3)], x, y + h, z, w * 0.34, 0.045, long * 0.36, Math.atan2(d.x, d.z));
      }
      for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const p = e.atF((i + 0.5) / 4), d = e.dirF((i + 0.5) / 4); for (const o of [1.06, 1.5]) rocks.push([p.x - d.z * o * s, p.z + d.x * o * s]); }
    }
    for (const [x, z] of rocks) occupy(x, z, 0.4); // 家や木を岩に近づけない
    const m = L.tilePos('T99'); label('切通し', m.x, m.y + 0.9, m.z);
  }

  // ===== 海辺のゴール広場：石敷きの輪・旗・ヤシ・ベンチと、海へ続く板の道 =====
  {
    const g = L.tilePos(L.def.goalTileId), r = L.land.plaza[L.def.goalTileId], pave = std('#e6dcc6', { roughness: 0.95 }), band = std('#cf8f6a', { roughness: 0.95 });
    const y = slab(disc(r - 0.05, 1.2), g.x, g.z, 0.02, pave, -9, 40); slab(disc(r - 0.12, r - 0.2), g.x, g.z, 0.026, band, y, 40);
    const FLAG = ['#d9534a', '#f0b93c', '#3f8fb8', '#5fa866', '#b76fa6'];
    for (let i = 0; i < 16; i++) {
      const a = (i + 0.5) / 16 * Math.PI * 2, x = g.x + Math.cos(a) * (r - 0.16), z = g.z + Math.sin(a) * (r - 0.16); if (near(x, z) < 0.7 || Math.abs(a - Math.PI / 2) < 0.25) continue;
      if (i % 2) { palm(g.x + Math.cos(a) * (r + 0.12), g.z + Math.sin(a) * (r + 0.12), 0.92 + R() * 0.2); continue; }
      const k = new Kit(), c = FLAG[(i / 2) % 5]; k.cyl('#c2bbab', 0.035, 0.03, 0.03, 0, 0, 0, 10); k.cyl('#f4f1e8', 0.009, 0.007, 0.56, 0, 0.02, 0, 8); k.ball('#dcb44c', 0.014, 0, 0.585, 0, 1, 1, 1, 1);
      const S = [0, 0.33, 0.66, 1].map((u) => [0.008 + u * 0.21, Math.sin(u * 5) * 0.018]); k.sheet(c, [S.map(([u, w]) => [u, 0.56, w]), S.map(([u, w]) => [u, 0.42, w])]); k.sheet(c, [S.map(([u, w]) => [u, 0.56, w - 0.002]), S.map(([u, w]) => [u, 0.42, w - 0.002])], true);
      put(k, x, y + 0.02, z, 0.4); shade(x, z, 0.06, 0.2);
    }
    for (const a of [0.75, 2.4, 5.5, 3.9]) { const x = g.x + Math.cos(a) * (r - 0.42), z = g.z + Math.sin(a) * (r - 0.42); if (near(x, z) < 0.7) continue; const k = new Kit(); k.box('#a87a50', 0.3, 0.014, 0.09, 0, 0.06, 0, 0.003); k.box('#a87a50', 0.3, 0.06, 0.012, 0, 0.085, -0.045, 0.003); for (const s of [-0.11, 0.11]) k.box('#6d7377', 0.014, 0.06, 0.08, s, 0, 0, 0); put(k, x, y + 0.02, z, Math.PI * 1.5 - a); }
    occupy(g.x, g.z, r + 0.6);
    for (let z = g.z + r - 0.05; z < coastZ(g.x) - 1.62; z += 0.115) { const k = new Kit(); k.box(Math.round(z * 17) % 3 ? '#c9a878' : '#b8956a', 0.62, 0.03, 0.105, 0, 0, 0, 0); put(k, g.x, H(g.x, z) + 0.004, z); occupy(g.x, z, 0.32); }
    label('海辺の広場', g.x, y + 1.0, g.z);
  }

  // ===== 海辺の建物：白い壁と素焼き色の屋根、海を向いたテラス =====
  {
    const [x, z] = E.club, y = H(x, z), k = new Kit(), W = 1.5, D = 0.62;
    k.box('#c9c1ae', 1.96, 0.24, 0.94, 0, -0.2, 0.0, 0.01); k.box('#e6dcc6', 1.98, 0.016, 0.96, 0, 0.036, 0, 0);
    k.box('#fbf7ee', W, 0.27, D, -0.12, 0.05, -0.08, 0.012); k.box('#fbf7ee', 0.72, 0.52, D + 0.02, -0.5, 0.05, -0.08, 0.012);
    hipRoof(k, 0.72, D, 0.2, -0.5, 0.565, -0.08, '#c9764f', { o: 0.07 }); hipRoof(k, 0.8, D, 0.17, 0.24, 0.315, -0.08, '#c9764f', { o: 0.07 });
    for (const lx of [-0.72, -0.5, -0.28]) { win(k, 0.13, 0.13, lx, 0.44, D / 2 - 0.068); win(k, 0.13, 0.12, lx, 0.44, -D / 2 - 0.092, 3); } for (const lx of [-0.68, -0.34]) win(k, 0.15, 0.13, lx, 0.19, D / 2 - 0.068);
    for (const lx of [0.05, 0.27, 0.49]) { win(k, 0.16, 0.15, lx, 0.19, D / 2 - 0.078); win(k, 0.14, 0.12, lx, 0.2, -D / 2 - 0.082, 3); } door(k, -0.51, 0.05, D / 2 - 0.068, { color: '#3f86a3' });
    for (let i = 0; i < 7; i++) k.add(new THREE.BoxGeometry(0.1, 0.01, 0.17), i % 2 ? '#fdfaf2' : '#3f8fb8', -0.03 + i * 0.1, 0.3, D / 2 - 0.0, 0, 0.36, 0, 1);
    for (const [lx, c] of [[0.1, '#f2b63c'], [0.46, '#e8574a']]) { k.cyl('#f4f1e8', 0.007, 0.007, 0.2, lx, 0.05, 0.38, 6); k.add(new THREE.ConeGeometry(0.12, 0.05, 10), c, lx, 0.262, 0.38); k.cyl('#ffffff', 0.045, 0.045, 0.01, lx, 0.115, 0.38, 10); }
    put(k, x, y, z); shade(x, z, 0.95); for (const u of [-0.7, 0, 0.7]) occupy(x + u, z, 0.62); label('海辺のテラス', x, y + 0.9, z);
  }

  // ===== 逗子の港：桟橋・ヨット・防波堤・灯台 =====
  {
    const cx = E.marina, z0 = coastZ(cx) + 0.1, z1 = z0 + 1.15, plank = '#c4a47a', dock = (x, z, w, d) => { const k = new Kit(); k.box(plank, w, 0.035, d, 0, 0.075, 0, 0.004); k.box('#8f7552', w * 0.98, 0.04, d * 0.96, 0, 0.036, 0, 0); const n = Math.max(1, Math.round(Math.max(w, d) / 0.6)); for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { const u = (i / n - 0.5) * 0.96; w > d ? k.cyl('#7a6248', 0.016, 0.016, 0.3, u * w, -0.14, s * d / 2, 6) : k.cyl('#7a6248', 0.016, 0.016, 0.3, s * w / 2, -0.14, u * d, 6); } put(k, x, 0, z); };
    dock(cx, (z0 - 0.45 + z1) / 2, 0.22, z1 - z0 + 0.45); dock(cx, z1, 4.5, 0.2);
    const HULL = ['#ffffff', '#f7f3e8', '#d9e8ef', '#ffffff', '#f3d9c9', '#ffffff'];
    for (let i = 0; i < 6; i++) { const x = cx - 2.05 + i * 0.82; dock(x, z1 + 0.42, 0.1, 0.66); put(yacht(HULL[i], false), x + 0.27, 0.012, z1 + 0.46 + (i % 2) * 0.05, i % 3 === 1 ? Math.PI : 0); }
    for (const [x, z, ry, c] of [[11.6, 15.2, 0.7, '#ffffff'], [8.2, 14.2, 2.3, '#f3d9c9'], [21.4, 16.4, -0.8, '#d9e8ef']]) put(yacht(c, true), x, 0.012, z, ry);
    // 防波堤：石を積んだ土台と、平らな天端
    const line = [[cx + 3.7, z0 - 0.1], [cx + 3.9, z0 + 2.6], [cx + 3.1, z0 + 3.5], [cx + 0.4, z0 + 3.75]], rock = template(bent(new THREE.IcosahedronGeometry(1, 1), (x, y, z) => { const n = 1 + 0.17 * Math.sin(x * 3.3 + 1) * Math.cos(z * 2.9) + 0.1 * Math.sin(y * 5); return [x * n, y * n * 0.7, z * n]; }));
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, b] = [line[i], line[i + 1]], len = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / len, dz = (b[1] - a[1]) / len, k = new Kit(); k.box('#d3cec0', 0.24, 0.1, len + 0.2, 0, 0.08, 0, 0.01); k.box('#bdb7a7', 0.05, 0.05, len + 0.16, dx * 0 + 0.095, 0.17, 0, 0.004);
      put(k, (a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(dx, dz));
      for (let s = 0; s < len; s += 0.17) for (const o of [-1, 1]) { const w = 0.2 + R() * 0.07, q = 0.075 + R() * 0.05; B.add(rock, ['#a49d8d', '#8f887a', '#b9b2a2'][Math.floor(R() * 3)], a[0] + dx * s - dz * o * w, 0.02 + R() * 0.03, a[1] + dz * s + dx * o * w, q, q, q, R() * 6); }
    }
    { const [x, z] = line[3], k = new Kit(); k.cyl('#cfcabd', 0.2, 0.19, 0.12, 0, 0.07, 0, 20); k.cyl('#ffffff', 0.09, 0.062, 0.62, 0, 0.19, 0, 20); k.cyl('#d2452f', 0.0835, 0.0755, 0.16, 0, 0.36, 0, 20); k.cyl('#d2452f', 0.0725, 0.0665, 0.12, 0, 0.63, 0, 20); k.cyl('#e4e0d4', 0.095, 0.095, 0.018, 0, 0.81, 0, 20); k.cyl('#bfe3f2', 0.045, 0.045, 0.08, 0, 0.828, 0, 14); k.cyl('#d2452f', 0.065, 0.004, 0.06, 0, 0.908, 0, 14); put(k, x, 0, z); }
    label('逗子の港', cx, 1.1, z1);
  }
}
