/*
 * 学校・神社・寺の造形（本作独自の模型。実在の施設の写しではなく、建物の種類としての特徴をまとめた簡略形）
 *   どれも原点は敷地の中心、正面は +Z、y=0 が地面
 */
import * as THREE from 'three';
import { Kit, PAL, mix, win, door, rail, steps, shrineRoof, hipRoof, gardenTree } from './kit.js';

const RED = '#cf4630', REDD = '#a8321f', GOLD = '#dcb44c', STONE = '#c2bbab', STONED = '#a49d8d', PLASTER = '#f6f0e0', COPPER = '#4f8f7b', TILE = '#4a5058', WOOD = '#8a5c3c', WOODD = '#5f3f2a';
const arcPts = (r, h, z, n = 16, y = 0) => [...Array(n + 1)].map((_, i) => { const a = Math.PI * i / n; return [-Math.cos(a) * r, y + Math.sin(a) * h, z]; });

// ---------- 鳥居：根巻き・内に傾いた柱・貫とくさび・島木・反った笠木・額 ----------
export function torii(k, x, y, z, s = 1, c = RED) {
  k.at(x, y, z, 0, () => {
    for (const e of [-1, 1]) {
      const n = 7; k.cyl(STONE, 0.1 * s, 0.09 * s, 0.03 * s, e * 0.44 * s, -0.012 * s, 0, 18); k.cyl('#2d2f31', 0.066 * s, 0.063 * s, 0.1 * s, e * 0.44 * s, 0.018 * s, 0, 18);
      for (let i = 0; i < n; i++) { const u = i / n, xx = e * (0.44 - 0.03 * (u + 0.5 / n)) * s; k.add(new THREE.CylinderGeometry((0.052 - 0.008 * (i + 1) / n) * s, (0.052 - 0.008 * i / n) * s, 0.83 / n * s + 0.001, 18, 1, true), c, xx, (0.1 + 0.83 * (i + 0.5) / n) * s, 0, 0, 0, e * 0.036, 1); }
      k.box(REDD, 0.026 * s, 0.03 * s, 0.11 * s, e * 0.475 * s, 0.725 * s, 0, 0.004); // くさび
    }
    k.box(c, 1.12 * s, 0.058 * s, 0.05 * s, 0, 0.71 * s, 0, 0.008);
    const seg = 16, curve = (u) => 0.012 * Math.abs(u) + 0.085 * Math.pow(Math.abs(u), 3.2);
    for (let i = 0; i < seg; i++) {
      const u0 = i / seg * 2 - 1, u1 = (i + 1) / seg * 2 - 1, W = 0.7 * s, a = [u0 * W, (0.925 + curve(u0)) * s, 0], b = [u1 * W, (0.925 + curve(u1)) * s, 0], o = (p, dy) => [p[0], p[1] + dy * s, 0];
      if (Math.abs(u0 + u1) < 1.8) k.bar(c, o(a, 0), o(b, 0), 0.085 * s, 0.052 * s); k.bar('#2f3a38', o(a, 0.044), o(b, 0.044), 0.12 * s, 0.038 * s); k.bar(mix(COPPER, '#ffffff', 0.08), o(a, 0.068), o(b, 0.068), 0.14 * s, 0.014 * s);
    }
    for (const e of [-1, 1]) k.bar('#2f3a38', [e * 0.7 * s, (0.925 + 0.097 + 0.03) * s, -0.062 * s], [e * 0.7 * s, (0.925 + 0.097 + 0.03) * s, 0.062 * s], 0.012 * s, 0.05 * s);
    k.box('#2f3a38', 0.12 * s, 0.13 * s, 0.03 * s, 0, 0.775 * s, 0, 0.004); k.box(GOLD, 0.09 * s, 0.1 * s, 0.036 * s, 0, 0.79 * s, 0, 0.003); k.box('#23443c', 0.07 * s, 0.08 * s, 0.04 * s, 0, 0.8 * s, 0, 0.003);
  });
}
// 石灯籠
export function lantern(k, x, y, z, s = 1) {
  k.at(x, y, z, 0, () => {
    k.add(new THREE.CylinderGeometry(0.045 * s, 0.055 * s, 0.03 * s, 6), STONE, 0, 0.012 * s, 0); k.cyl(STONE, 0.022 * s, 0.018 * s, 0.11 * s, 0, 0.026 * s, 0, 10); k.add(new THREE.CylinderGeometry(0.045 * s, 0.028 * s, 0.022 * s, 6), STONE, 0, 0.146 * s, 0);
    k.box('#f6e6b0', 0.036 * s, 0.045 * s, 0.036 * s, 0, 0.156 * s, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(STONE, 0.012 * s, 0.047 * s, 0.012 * s, a * 0.021 * s, 0.156 * s, b * 0.021 * s);
    k.add(new THREE.CylinderGeometry(0.012 * s, 0.068 * s, 0.036 * s, 6), STONED, 0, 0.22 * s, 0); k.ball(STONE, 0.014 * s, 0, 0.246 * s, 0, 1.3, 1, 1, 1);
  });
}
// 石積みの壁：a から b まで（正面は進行方向の左手＝+Z 側）
function stoneFace(k, x0, x1, y0, y1, z, t = 0.05) {
  const w = x1 - x0, h = y1 - y0, rows = Math.max(2, Math.round(h / 0.085)), hh = h / rows; k.box('#8a8375', w, h + 0.1, t, (x0 + x1) / 2, y0 - 0.1, z - t / 2, 0.004);
  for (let r = 0; r < rows; r++) { let x = x0, i = r * 5; while (x < x1 - 0.01) { let l = 0.11 + ((i * 7 + r * 3) % 5) * 0.022; if (x1 - x - l < 0.06) l = x1 - x; k.box([STONE, '#b3ab9a', '#cbc4b4', '#a8a090'][(i * 3 + r) % 4], l - 0.008, hh - 0.007, 0.034, x + l / 2, y0 + r * hh, z, 0); x += l; i++; } }
  k.box('#d6cfbf', w + 0.02, 0.034, t + 0.05, (x0 + x1) / 2, y1 - 0.004, z - t / 2 + 0.01, 0.006);
}
/*
 * 社殿・堂：石の基壇・高い床と縁・丸柱・白壁・連子窓・扉・組物・反りのある屋根
 *   w,d … 柱の外側／n … 正面の柱の間の数／o … 色・屋根・壁を持たない（吹き放し）など
 */
function hall(k, w, d, n, h, o = {}) {
  const c = o.post || RED, c2 = mix(c, '#2a120c', 0.3), base = o.base == null ? 0.07 : o.base, fl = o.floor == null ? 0.07 : o.floor, y0 = base + fl;
  if (base) { k.box(STONED, w + 0.2, base + 0.1, d + 0.2, 0, -0.1, 0, 0.01); k.box('#d9d2c2', w + 0.24, 0.022, d + 0.24, 0, base - 0.014, 0, 0.006); }
  if (fl) { for (let i = 0; i <= n; i++) for (const s of [-1, 1]) k.box(c2, 0.022, fl, 0.022, (i / n - 0.5) * (w + 0.12), base, s * (d / 2 + 0.06)); k.box(o.deck || '#b98a5c', w + 0.18, 0.02, d + 0.18, 0, y0 - 0.02, 0, 0.004); k.box(c2, w + 0.19, 0.018, d + 0.19, 0, y0 - 0.036, 0); }
  // 柱と壁
  const px = (i) => (i / n - 0.5) * w, wh = h - 0.03;
  for (let i = 0; i <= n; i++) for (const s of o.open ? [-1, 1] : [-1, 1]) { k.cyl(c, 0.017, 0.016, h, px(i), y0, s * d / 2, 12); k.box(STONE, 0.05, 0.012, 0.05, px(i), y0 - 0.004, s * d / 2, 0.003); }
  const m = Math.max(1, Math.round(d / (w / n))); for (let j = 1; j < m; j++) for (const s of [-1, 1]) k.cyl(c, 0.016, 0.015, h, s * w / 2, y0, (j / m - 0.5) * d, 12);
  if (!o.open) {
    k.box(PLASTER, w - 0.02, wh, d - 0.024, 0, y0, 0, 0.003);
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) { // 正面と背面：中央は扉、ほかは連子窓
      const x = (px(i) + px(i + 1)) / 2, bw = w / n - 0.05, z = s * (d / 2 - 0.008), mid = n % 2 ? i === (n - 1) / 2 : false;
      if (mid && s > 0 && o.gate) continue;
      if (mid) { k.box(o.doorC || REDD, bw, wh * 0.82, 0.014, x, y0, z, 0.002); k.box('#23292c', 0.004, wh * 0.8, 0.017, x, y0, z); for (let q = 0; q < 3; q++) k.box(GOLD, bw * 0.9, 0.006, 0.0165, x, y0 + wh * (0.2 + q * 0.25), z); }
      else { k.box(o.lattice || '#2f6b52', bw, wh * 0.4, 0.012, x, y0 + wh * 0.36, z); const q = Math.max(4, Math.round(bw / 0.022)); for (let e = 0; e < q; e++) k.box(mix(o.lattice || '#2f6b52', '#ffffff', 0.25), 0.007, wh * 0.4, 0.018, x + ((e + 0.5) / q - 0.5) * bw, y0 + wh * 0.36, z); k.box(c, bw + 0.02, 0.014, 0.02, x, y0 + wh * 0.33, z); }
    }
    for (const s of [-1, 1]) for (let j = 0; j < m; j++) k.box(o.lattice || '#2f6b52', 0.014, wh * 0.36, d / m - 0.06, s * (w / 2 - 0.008), y0 + wh * 0.38, ((j + 0.5) / m - 0.5) * d);
  }
  // 横木（長押・頭貫）と組物
  for (const y of o.open ? [h - 0.03] : [0.02, h * 0.8, h - 0.024]) { for (const s of [-1, 1]) { k.box(c, w + 0.06, 0.018, 0.026, 0, y0 + y, s * d / 2, 0.003); k.box(c, 0.026, 0.018, d + 0.06, s * w / 2, y0 + y, 0, 0.003); } }
  const by = y0 + h; for (const s of [-1, 1]) for (let i = 0; i <= n * 2; i++) { const x = (i / (n * 2) - 0.5) * w; k.box(i % 2 ? PLASTER : c, 0.032, 0.02, 0.05, x, by, s * (d / 2 + 0.008), 0.003); k.box(c, 0.05, 0.014, 0.075, x, by + 0.019, s * (d / 2 + 0.018), 0.003); k.box(GOLD, 0.014, 0.012, 0.006, x, by + 0.02, s * (d / 2 + 0.058)); }
  k.box(c2, w + 0.1, 0.034, d + 0.1, 0, by, 0, 0.004);
  if (o.rail) { const X = w / 2 + 0.075, Z = d / 2 + 0.075, g = o.gap || 0.14, st = { top: c, post: c, pitch: 0.07 }; for (const [a, b] of [[[-X, Z], [-g, Z]], [[g, Z], [X, Z]], [[-X, -Z], [X, -Z]], [[-X, -Z], [-X, Z]], [[X, -Z], [X, Z]]]) rail(k, a, b, y0, 0.052, st); for (const a of [-1, 1]) for (const b of [-1, 1]) k.ball(GOLD, 0.013, a * X, y0 + 0.07, b * Z, 1.3, 1, 1, 1); }
  if (o.steps) steps(k, '#c9c2b2', o.steps, 0, 0, d / 2 + 0.1 + y0 * 1.25, y0, d / 2 + 0.09, Math.max(2, Math.round(y0 / 0.036)), { base: -0.05 });
  const r = o.roof || {}; shrineRoof(k, w + (r.ox || 0.3), d + (r.oz || 0.34), r.h || 0.26, 0, by + 0.03, 0, r.c || COPPER, Object.assign({ wood: c2, wall: PLASTER }, r));
  return by;
}

/*
 * 鶴岡八幡宮（参道の先の境内）：舞殿 → 大石段 → 楼門と回廊 → 本宮。
 *   原点は下の境内の中心、up … 上の境内の高さ、上の境内は z = -0.86 より奥
 */
export function shrine(up) {
  const k = new Kit(), Z = -0.86;
  // 下の境内：石敷き・手水舎・灯籠
  k.box('#d8d0bd', 1.5, 0.03, 0.98, 0, -0.015, 0.02, 0.006); for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) k.box(['#e3dccb', '#cfc7b3', '#dad2c0'][(i * 2 + j) % 3], 0.13, 0.008, 0.1, (j - 1) * 0.136 + (i % 2 ? 0.03 : -0.03), 0.013, 0.48 - i * 0.106, 0.002);
  k.at(0, 0.015, 0.02, 0, () => hall(k, 0.54, 0.4, 3, 0.2, { open: true, rail: true, base: 0.05, floor: 0.06, steps: 0.2, roof: { h: 0.23, ox: 0.28, oz: 0.3, gable: 0.62 } }));
  k.at(0.56, 0.015, 0.28, 0, () => { k.box(STONE, 0.16, 0.05, 0.1, 0, 0, 0, 0.008); k.box('#7fc0cf', 0.13, 0.004, 0.07, 0, 0.049, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(WOOD, 0.014, 0.17, 0.014, a * 0.09, 0, b * 0.06); shrineRoof(k, 0.3, 0.24, 0.09, 0, 0.165, 0, COPPER, { gable: 1, lite: true, th: 0.016, wood: WOOD }); });
  for (const s of [-1, 1]) for (const z of [0.42, 0.16, -0.3]) if (!(s > 0 && z > 0.1)) lantern(k, s * 0.62, 0.01, z, 1.05);
  // 大石段：両側の耳石と手すり
  const n = 13, z0 = -0.42, z1 = Z - 0.04; steps(k, '#d3ccbc', 0.52, 0, 0, z0, up, z1, n, { base: -0.05 });
  for (const s of [-1, 1]) { const x = s * 0.3; k.tris(STONED, s > 0 ? [[[x + 0.04, -0.05, z0 + 0.04], [x + 0.04, -0.05, z1], [x + 0.04, up + 0.03, z1]], [[x + 0.04, -0.05, z0 + 0.04], [x + 0.04, up + 0.03, z1], [x + 0.04, 0.05, z0 + 0.04]]] : [[[x - 0.04, -0.05, z0 + 0.04], [x - 0.04, up + 0.03, z1], [x - 0.04, -0.05, z1]], [[x - 0.04, -0.05, z0 + 0.04], [x - 0.04, 0.05, z0 + 0.04], [x - 0.04, up + 0.03, z1]]]); k.bar('#d9d2c2', [x, 0.045, z0 + 0.05], [x, up + 0.035, z1], 0.08, 0.05); k.box('#d9d2c2', 0.09, 0.09, 0.07, x, -0.03, z0 + 0.06, 0.01); for (let i = 0; i <= 5; i++) { const u = i / 5; k.box(REDD, 0.012, 0.09, 0.012, x, u * up + 0.06, z0 + (z1 - z0) * u); } k.bar(RED, [x, 0.15, z0], [x, up + 0.15, z1], 0.014, 0.014); }
  // 上の境内：石垣・白い砂利・石の道
  stoneFace(k, -1.16, -0.34, 0, up, Z + 0.02); stoneFace(k, 0.34, 1.16, 0, up, Z + 0.02);
  k.at(-1.16, 0, Z - 0.62, -Math.PI / 2, () => stoneFace(k, -0.62, 0.64, 0.1, up, 0)); k.at(1.16, 0, Z - 0.62, Math.PI / 2, () => stoneFace(k, -0.64, 0.62, 0.1, up, 0));
  k.box('#e6dfcd', 2.3, 0.03, 1.3, 0, up - 0.02, Z - 0.63, 0.004); k.box('#cfc7b5', 0.34, 0.008, 1.0, 0, up + 0.008, Z - 0.5);
  // 楼門：2層。下は通り抜け、上は縁つき
  k.at(0, up + 0.01, Z - 0.17, 0, () => {
    const by = 0.03 + 0.2; k.box(STONED, 0.72, 0.03, 0.3, 0, 0, 0, 0.006);
    for (const x of [-0.29, -0.1, 0.1, 0.29]) for (const z of [-0.1, 0.1]) k.cyl(RED, 0.018, 0.017, 0.2, x, 0.03, z, 12); for (const s of [-1, 1]) { k.box(PLASTER, 0.17, 0.17, 0.012, s * 0.195, 0.03, 0); k.box(PLASTER, 0.012, 0.17, 0.18, s * 0.285, 0.03, 0); for (let i = 0; i < 6; i++) k.box(REDD, 0.007, 0.12, 0.01, s * 0.195 + (i - 2.5) * 0.026, 0.04, 0.1); k.box(RED, 0.18, 0.014, 0.016, s * 0.195, 0.16, 0.1); }
    for (const z of [-0.1, 0.1]) { k.box(RED, 0.66, 0.02, 0.028, 0, by - 0.03, z, 0.003); for (let i = 0; i < 9; i++) { k.box(i % 2 ? PLASTER : RED, 0.034, 0.022, 0.05, (i - 4) * 0.074, by - 0.008, z * 1.08, 0.003); k.box(RED, 0.05, 0.014, 0.08, (i - 4) * 0.074, by + 0.012, z * 1.2, 0.003); } }
    k.box(REDD, 0.76, 0.022, 0.36, 0, by + 0.026, 0, 0.004); rail(k, [-0.37, 0.17], [0.37, 0.17], by + 0.048, 0.045, { top: RED, post: RED, pitch: 0.05 }); rail(k, [-0.37, -0.17], [0.37, -0.17], by + 0.048, 0.045, { top: RED, post: RED, pitch: 0.05 }); for (const s of [-1, 1]) rail(k, [s * 0.37, -0.17], [s * 0.37, 0.17], by + 0.048, 0.045, { top: RED, post: RED, pitch: 0.05 });
    k.at(0, by + 0.048, 0, 0, () => hall(k, 0.56, 0.2, 5, 0.14, { base: 0, floor: 0, roof: { h: 0.23, ox: 0.36, oz: 0.36, gable: 0.7 } }));
    k.box('#2f3a38', 0.09, 0.07, 0.02, 0, by + 0.12, 0.13, 0.004); k.box(GOLD, 0.06, 0.045, 0.024, 0, by + 0.133, 0.13, 0.003);
  });
  // 回廊：朱の柱が並ぶ低い廊下で、上の境内を囲む
  const cor = (x, z, l, ry) => k.at(x, up + 0.01, z, ry, () => { const n2 = Math.round(l / 0.11); k.box(STONED, l, 0.03, 0.15, 0, 0, 0, 0.004); k.box(PLASTER, l - 0.01, 0.15, 0.012, 0, 0.03, -0.045); for (let i = 0; i <= n2; i++) for (const q of [-0.05, 0.052]) k.cyl(RED, 0.011, 0.011, 0.155, (i / n2 - 0.5) * (l - 0.02), 0.03, q, 8); for (let i = 0; i < n2; i += 2) k.box('#2f6b52', 0.07, 0.055, 0.016, ((i + 0.5) / n2 - 0.5) * (l - 0.02), 0.085, -0.045); k.box(RED, l, 0.014, 0.022, 0, 0.172, 0.052); shrineRoof(k, l + 0.08, 0.26, 0.085, 0, 0.18, 0, COPPER, { gable: 1, lite: true, flare: 0.12, th: 0.016, wood: REDD, pitch: 0.05 }); });
  for (const s of [-1, 1]) { cor(s * 0.72, Z - 0.17, 0.7, 0); cor(s * 1.02, Z - 0.62, 0.8, s > 0 ? -Math.PI / 2 : Math.PI / 2); }
  // 本宮：大きな入母屋の屋根・正面の向拝
  k.at(0, up + 0.01, Z - 0.84, 0, () => {
    const by = hall(k, 0.98, 0.4, 5, 0.2, { rail: true, base: 0.05, floor: 0.07, steps: 0.26, gap: 0.16, roof: { h: 0.36, ox: 0.4, oz: 0.42, gable: 0.64, flare: 0.22 } });
    for (const s of [-1, 1]) k.cyl(RED, 0.015, 0.015, by - 0.01, s * 0.17, 0, 0.37, 12); k.box(RED, 0.4, 0.022, 0.024, 0, by - 0.045, 0.37, 0.003); shrineRoof(k, 0.52, 0.2, 0.06, 0, by - 0.022, 0.36, COPPER, { gable: 1, lite: true, th: 0.016, flare: 0.3, wood: REDD });
    for (const s of [-1, 1]) for (const e of [0, 1]) k.bar(GOLD, [s * 0.3, by + 0.4, 0], [s * (0.3 + (e ? 0.05 : -0.05)), by + 0.5, 0], 0.012); for (let i = -2; i <= 2; i++) k.cyl(GOLD, 0.014, 0.014, 0.05, i * 0.11, by + 0.418, -0.025, 8, Math.PI / 2);
  });
  for (const s of [-1, 1]) { lantern(k, s * 0.4, up + 0.01, Z - 0.42, 1); gardenTree(k, 'pine', s * 0.86, Z - 1.12, 0.13, null, up, 4 + s); gardenTree(k, 'bush', s * 0.62, Z - 0.02, 0.05, '#5d8f48', up, 11 + s); }
  return k;
}
// 源平池と太鼓橋（原点は池の中心）
export function pond() {
  const k = new Kit(), rim = (r, h) => [...Array(40)].map((_, i) => { const a = i / 40 * Math.PI * 2, q = r * (1 + 0.07 * Math.sin(a * 3 + 0.6) + 0.05 * Math.cos(a * 2)); return [Math.cos(a) * q, h, Math.sin(a) * q * 0.68]; }), ring = (r, h) => { const l = rim(r, h); l.push(l[0]); return l; };
  k.sheet('#4fa3b5', [ring(0.001, 0.012), ring(0.4, 0.012), ring(0.62, 0.012)], true); k.sheet('#7cc6cf', [ring(0.5, 0.0145), ring(0.62, 0.0145)], true); k.sheet('#8a8474', [ring(0.62, 0.0), ring(0.63, 0.05)], false);
  rim(0.66, 0.02).forEach(([x, , z], i) => { if (i % 40 === 0) return; k.ball(['#b9b2a2', '#a39c8c', '#cbc4b4'][i % 3], 0.036 + (i % 4) * 0.006, x, 0.018, z, 0.7, 1.1, 1, 1); });
  for (const [x, z, r] of [[-0.3, 0.12, 0.05], [-0.22, 0.2, 0.035], [0.22, -0.18, 0.045], [0.32, -0.1, 0.035], [0.28, 0.2, 0.04]]) { k.cyl('#5f9e4e', r, r, 0.004, x, 0.015, z, 14); if (r > 0.04) { k.ball('#f3b3c6', 0.016, x + 0.012, 0.03, z, 0.8, 1, 1, 1); k.ball('#ffffff', 0.009, x + 0.012, 0.04, z, 1, 1, 1, 1); } }
  // 反り橋
  const P = (u) => [(u - 0.5) * 0.92, 0.02 + 0.17 * Math.sin(Math.PI * u), 0]; for (let i = 0; i < 14; i++) { const a = P(i / 14), b = P((i + 1) / 14); k.at(0, 0, 0, 0, () => { k.bar(i % 2 ? '#c99a68' : '#b98a5c', a, b, 0.17, 0.018); for (const s of [-1, 1]) { k.bar(RED, [a[0], a[1] + 0.075, s * 0.085], [b[0], b[1] + 0.075, s * 0.085], 0.013); k.bar(REDD, [a[0], a[1] + 0.036, s * 0.085], [b[0], b[1] + 0.036, s * 0.085], 0.009); if (i % 2 === 0) k.box(RED, 0.013, 0.085, 0.013, a[0], a[1], s * 0.085); } }); }
  for (const e of [-1, 1]) for (const s of [-1, 1]) { k.box(RED, 0.022, 0.12, 0.022, e * 0.46, 0, s * 0.085, 0.004); k.ball(GOLD, 0.015, e * 0.46, 0.13, s * 0.085, 1.2, 1, 1, 1); }
  gardenTree(k, 'pine', 0.52, -0.42, 0.13, null, 0, 6); gardenTree(k, 'cherry', -0.5, -0.5, 0.13, '#f3b9c9', 0, 9);
  return k;
}
// 北鎌倉の寺：本堂（と山門）
export function temple() {
  const k = new Kit(); k.box(STONED, 1.3, 0.3, 1.06, 0, -0.27, 0, 0.012); k.box('#d8d1c0', 1.32, 0.022, 1.08, 0, 0.016, 0, 0.005);
  k.at(0, 0.036, -0.04, 0, () => hall(k, 0.86, 0.58, 5, 0.24, { post: WOOD, deck: '#a87a50', lattice: '#6b4a32', doorC: WOODD, rail: true, base: 0.05, floor: 0.07, steps: 0.26, gap: 0.16, roof: { c: TILE, h: 0.4, ox: 0.4, oz: 0.42, gable: 0.6, flare: 0.24 } }));
  for (const s of [-1, 1]) lantern(k, s * 0.5, 0.03, 0.44, 1.15); gardenTree(k, 'pine', -0.6, -0.42, 0.13, null, 0.02, 3); gardenTree(k, 'round', 0.62, -0.4, 0.12, '#cc6b38', 0.02, 5); return k;
}
export function templeGate() {
  const k = new Kit(); k.box(STONED, 0.86, 0.3, 0.42, 0, -0.27, 0, 0.012);
  for (const x of [-0.27, -0.09, 0.09, 0.27]) for (const z of [-0.09, 0.09]) k.cyl(WOOD, 0.018, 0.017, 0.23, x, 0.03, z, 12); for (const s of [-1, 1]) { k.box(PLASTER, 0.16, 0.19, 0.012, s * 0.18, 0.03, 0); k.box(PLASTER, 0.012, 0.19, 0.16, s * 0.265, 0.03, 0); for (let i = 0; i < 5; i++) k.box(WOODD, 0.008, 0.15, 0.01, s * 0.18 + (i - 2) * 0.03, 0.03, 0.09); }
  k.box(WOODD, 0.68, 0.024, 0.3, 0, 0.26, 0, 0.004); rail(k, [-0.33, 0.145], [0.33, 0.145], 0.282, 0.042, { top: WOOD, post: WOOD, pitch: 0.05 }); rail(k, [-0.33, -0.145], [0.33, -0.145], 0.282, 0.042, { top: WOOD, post: WOOD, pitch: 0.05 });
  k.at(0, 0.282, 0, 0, () => hall(k, 0.5, 0.18, 3, 0.13, { post: WOOD, lattice: '#6b4a32', doorC: WOODD, base: 0, floor: 0, roof: { c: TILE, h: 0.24, ox: 0.36, oz: 0.36, gable: 0.66, flare: 0.24 } })); return k;
}

/*
 * 学校：3階建ての校舎（窓・柱・庇・玄関・時計のある階段室・屋上）、体育館、門と桜、運動場
 *   s … { roof, acc（階段室の色）, tower（階段室の位置）, bays（窓の数）, gym:'arc'|'gable' }／field … 運動場の中心（校舎から見て）
 */
export function school(s, field, only = false) {
  const k = new Kit();
  if (only) { schoolField(k, field[1] < 0 ? -1 : 1); return k; }
  const W = 2.0, D = 0.54, FH = 0.215, H = 0.05 + FH * 3, wall = s.wall || '#f7f1e2', trim = '#fffdf6', bays = s.bays || 8;
  k.box('#b9b2a4', W + 0.05, 0.3, D + 0.05, 0, -0.26, 0, 0.008); k.box(wall, W, H, D, 0, 0, 0, 0.012); k.box(mix(wall, '#7d766a', 0.4), W + 0.012, 0.05, D + 0.012, 0, 0, 0, 0.004);
  const tower = s.tower * W, skip = (x, sd) => sd > 0 && (Math.abs(x) < 0.2 || Math.abs(x - tower) < 0.17);
  for (const sd of [1, -1]) {
    for (let f = 0; f < 3; f++) {
      const y = 0.05 + f * FH; k.box(trim, W + 0.02, 0.016, 0.05, 0, y + FH - 0.022, sd * (D / 2 + 0.014), 0.003); k.box('#e0dac9', W + 0.01, 0.012, 0.026, 0, y + 0.052, sd * (D / 2 + 0.006)); // 庇・窓台
      for (let i = 0; i < bays; i++) { const x = ((i + 0.5) / bays - 0.5) * (W - 0.06); if (skip(x, sd)) continue; const w = (W - 0.06) / bays - 0.045; k.box(PAL.glass, w, 0.112, 0.01, x, y + 0.064, sd * (D / 2 - 0.001)); k.box(PAL.glassHi, w, 0.03, 0.0112, x, y + 0.142, sd * (D / 2 - 0.001)); for (const e of [-0.5, -0.17, 0.17, 0.5]) k.box(trim, 0.007, 0.114, 0.018, x + e * w, y + 0.063, sd * D / 2); k.box(trim, w, 0.007, 0.018, x, y + 0.138, sd * D / 2); if ((i * 5 + f * 3) % 7 === 2) k.box('#f3ead0', w * 0.3, 0.1, 0.0116, x - w * 0.33, y + 0.07, sd * (D / 2 - 0.001)); }
    }
    for (let i = 0; i <= bays; i++) { const x = (i / bays - 0.5) * (W - 0.05); if (skip(x, sd)) continue; k.box(trim, 0.03, H, 0.036, x, 0, sd * (D / 2 + 0.008), 0.004); } // 柱型
  }
  // 側面：非常階段と窓
  for (const e of [-1, 1]) for (let f = 0; f < 3; f++) win(k, 0.12, 0.1, e * W / 2, 0.05 + f * FH + 0.12, -0.12, e > 0 ? 1 : 2);
  for (let f = 0; f < 3; f++) { const y = 0.05 + f * FH, x = W / 2 + 0.075; if (f) { k.box('#9fa8a6', 0.14, 0.014, 0.2, x, y - 0.007, 0.13, 0.002); rail(k, [x + 0.065, 0.03], [x + 0.065, 0.23], y, 0.07, { top: '#8d9795', post: '#8d9795' }); k.bar('#9fa8a6', [x, y - 0.004, 0.03], [x, y - FH + 0.01, -0.2], 0.1, 0.014); k.bar('#8d9795', [x + 0.06, y + 0.07, 0.03], [x + 0.06, y - FH + 0.08, -0.2], 0.01); } door(k, W / 2, y, 0.14, { ry: Math.PI / 2, w: 0.07, h: 0.14, color: '#7a94a0' }); }
  // 玄関：張り出した庇・ガラス扉・段
  k.box(wall, 0.42, 0.24, 0.12, 0, 0, D / 2 + 0.05, 0.008); k.box('#33424c', 0.32, 0.16, 0.012, 0, 0.022, D / 2 + 0.108); for (const x of [-0.12, -0.04, 0.04, 0.12]) k.box(PAL.glassHi, 0.066, 0.13, 0.014, x, 0.026, D / 2 + 0.108, 0.002); k.box(s.roof, 0.54, 0.026, 0.24, 0, 0.23, D / 2 + 0.12, 0.006); for (const x of [-0.23, 0.23]) k.box(trim, 0.026, 0.23, 0.026, x, 0, D / 2 + 0.21, 0.004); k.box('#cfc9bb', 0.56, 0.02, 0.24, 0, 0, D / 2 + 0.16, 0.004);
  for (let f = 1; f < 3; f++) win(k, 0.24, 0.1, 0, 0.05 + f * FH + 0.12, D / 2, 0, { n: 3 });
  // 時計のある階段室
  k.box(s.acc, 0.3, H + 0.26, 0.42, tower, 0, 0.1, 0.012); k.box(trim, 0.34, 0.03, 0.46, tower, H + 0.255, 0.1, 0.006); k.box(PAL.glass, 0.09, H - 0.16, 0.012, tower, 0.1, 0.309); for (let i = 0; i <= 7; i++) k.box(trim, 0.1, 0.008, 0.018, tower, 0.1 + i * (H - 0.16) / 7, 0.31); for (const e of [-1, 1]) k.box(trim, 0.01, H - 0.15, 0.02, tower + e * 0.05, 0.095, 0.31);
  k.cyl('#3b444a', 0.082, 0.082, 0.018, tower, H + 0.125, 0.313, 28, Math.PI / 2); k.cyl('#fffdf4', 0.07, 0.07, 0.024, tower, H + 0.122, 0.313, 28, Math.PI / 2); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; k.box('#3b444a', 0.005, 0.01, 0.003, tower + Math.sin(a) * 0.056, H + 0.129 + Math.cos(a) * 0.056, 0.3265); } k.bar('#22292e', [tower, H + 0.134, 0.328], [tower + 0.028, H + 0.158, 0.328], 0.004, 0.007); k.bar('#22292e', [tower, H + 0.134, 0.3285], [tower - 0.012, H + 0.182, 0.3285], 0.004, 0.005);
  // 屋上：笠木・手すり・貯水槽・室外機・校旗
  k.box('#cfd2ca', W - 0.05, 0.012, D - 0.05, 0, H, 0); for (const e of [-1, 1]) { k.box(s.roof, W + 0.05, 0.05, 0.05, 0, H - 0.006, e * D / 2, 0.008); k.box(s.roof, 0.05, 0.05, D + 0.05, e * W / 2, H - 0.006, 0, 0.008); }
  for (const e of [-1, 1]) rail(k, [-W / 2 + 0.03, e * (D / 2 - 0.02)], [W / 2 - 0.03, e * (D / 2 - 0.02)], H + 0.04, 0.09, { top: '#b7c2bf', post: '#b7c2bf', pitch: 0.12 }); for (const e of [-1, 1]) rail(k, [e * (W / 2 - 0.03), -D / 2 + 0.02], [e * (W / 2 - 0.03), D / 2 - 0.02], H + 0.04, 0.09, { top: '#b7c2bf', post: '#b7c2bf', pitch: 0.12 });
  const q = tower > 0 ? -1 : 1; k.box('#e3e6e4', 0.16, 0.11, 0.14, q * 0.66, H + 0.05, -0.06, 0.012); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box('#8f989d', 0.012, 0.05, 0.012, q * 0.66 + a * 0.06, H, -0.06 + b * 0.05); for (let i = 0; i < 3; i++) k.box('#c4cbca', 0.07, 0.06, 0.06, q * (0.2 + i * 0.1), H + 0.01, -0.1, 0.006); for (let i = 0; i < 3; i++) k.box('#2f4d72', 0.13, 0.008, 0.16, q * (0.2 + i * 0.14), H + 0.06, 0.1, 0.002, 0, 0.3);
  k.cyl('#e9ece9', 0.006, 0.005, 0.3, q * 0.9, H + 0.03, 0.14, 8); k.sheet('#ffffff', [[0, 1, 2, 3, 4].map((i) => [q * 0.9 + i * 0.03, H + 0.32, 0.14 + Math.sin(i) * 0.008]), [0, 1, 2, 3, 4].map((i) => [q * 0.9 + i * 0.03, H + 0.24, 0.14 + Math.sin(i) * 0.008])], false); k.sheet(s.roof, [[0, 1, 2, 3, 4].map((i) => [q * 0.9 + i * 0.03, H + 0.32, 0.138 + Math.sin(i) * 0.008]), [0, 1, 2, 3, 4].map((i) => [q * 0.9 + i * 0.03, H + 0.24, 0.138 + Math.sin(i) * 0.008])], true);
  // 体育館：丸屋根（または切妻）・高窓・大きな扉・渡り廊下
  k.at(-1.32, 0, 0, 0, () => {
    const w = 0.5, d = 0.74, h = 0.34; k.box('#b9b2a4', w + 0.04, 0.3, d + 0.04, 0, -0.26, 0, 0.008); k.box('#f1e8d4', w, h, d, 0, 0, 0, 0.01); for (const e of [-1, 1]) for (let i = 0; i <= 5; i++) k.box(trim, 0.022, h, 0.026, e * w / 2, 0, (i / 5 - 0.5) * (d - 0.03), 0.004); for (const e of [-1, 1]) for (let i = 0; i < 5; i++) { k.box(PAL.glass, 0.012, 0.07, d / 5 - 0.045, e * w / 2, h - 0.11, ((i + 0.5) / 5 - 0.5) * (d - 0.03)); k.box(trim, 0.018, 0.008, d / 5 - 0.045, e * w / 2, h - 0.079, ((i + 0.5) / 5 - 0.5) * (d - 0.03)); }
    const a = (r, hh, z) => arcPts(r, hh, z, 16, h - 0.004), zs = [...Array(7)].map((_, i) => (i / 6 - 0.5) * (d + 0.09)); k.sheet(s.roof, zs.map((z) => a(w / 2 + 0.05, 0.16, z)), false); for (const e of [-1, 1]) { const z = e * (d / 2 + 0.045); k.sheet(trim, [a(w / 2 + 0.05, 0.16, z), a(w / 2 + 0.026, 0.138, z)], e < 0); const g = a(w / 2, 0.138, e * d / 2); for (let i = 0; i < 16; i++) k.tris('#f1e8d4', [e > 0 ? [g[i + 1], g[i], [0, h - 0.004, e * d / 2]] : [g[i], g[i + 1], [0, h - 0.004, e * d / 2]]]); k.box(PAL.glass, 0.2, 0.05, 0.012, 0, h + 0.03, e * d / 2); k.box(trim, 0.21, 0.007, 0.018, 0, h + 0.052, e * d / 2); }
    for (let i = 0; i <= 7; i++) { const l = arcPts(w / 2 + 0.053, 0.164, (i / 7 - 0.5) * (d + 0.07), 12, h - 0.002); for (let j = 0; j < 12; j++) k.bar(mix(s.roof, '#ffffff', 0.2), l[j], l[j + 1], 0.01, 0.007); }
    k.box('#7a94a0', 0.2, 0.2, 0.014, 0, 0.0, d / 2 + 0.004, 0.003); k.box(trim, 0.006, 0.2, 0.018, 0, 0, d / 2 + 0.004); k.box(s.roof, 0.28, 0.02, 0.12, 0, 0.215, d / 2 + 0.05, 0.004); for (const b of [-0.16, 0.16]) win(k, 0.07, 0.08, b, 0.13, d / 2, 0);
    k.box(s.roof, 0.1, 0.016, 0.14, w / 2 + 0.04, 0.2, 0.02, 0.003);
  });
  // 門・塀・桜
  for (const e of [-1, 1]) { k.box('#c8b89a', 0.06, 0.14, 0.06, e * 0.24, 0, 0.72, 0.008); k.box(trim, 0.072, 0.014, 0.072, e * 0.24, 0.138, 0.72, 0.003); k.box('#cfc6b2', e < 0 ? 0.9 : 0.62, 0.075, 0.034, e * (e < 0 ? 0.74 : 0.6), 0, 0.72, 0.006); }
  k.box('#3f4a50', 0.006, 0.05, 0.03, -0.24, 0.07, 0.753); for (let i = 0; i < 8; i++) k.box('#6d7a80', 0.006, 0.1, 0.008, 0.02 + i * 0.026, 0.004, 0.7); k.box('#6d7a80', 0.2, 0.007, 0.01, 0.11, 0.1, 0.7); k.box('#d9d2c0', 0.3, 0.01, 0.42, 0, 0.0, 0.55, 0.002);
  for (const [x, z, sc] of [[-0.88, 0.6, 0.13], [-0.52, 0.58, 0.12], [0.5, 0.58, 0.125], [0.84, 0.56, 0.13]]) gardenTree(k, s.tree === 'green' ? 'round' : 'cherry', x, z, sc, s.tree === 'green' ? '#6cab54' : '#f3b9c9', 0, Math.round(x * 20 + 40)); for (const x of [-0.7, 0.28, 0.66]) gardenTree(k, 'bush', x, 0.4, 0.045, '#5d9a4c', 0, Math.round(x * 30 + 60));
  return k;
}
// 運動場（原点はまん中）。far … 校舎から遠い側（フェンスを張る）
function schoolField(k, far) {
    // 運動場：土の地面・白線・サッカーのゴール・鉄棒・フェンスと防球ネット・木
    const fw = 1.84, fd = 1.12; k.box('#8d8372', fw + 0.06, 0.3, fd + 0.06, 0, -0.285, 0, 0.008); k.box('#d3b487', fw, 0.02, fd, 0, 0.004, 0, 0.003);
    const track = (r0, r1, y, c, sx = 0.4) => { const p = (r) => [...Array(49)].map((_, i) => { const a = i / 48 * Math.PI * 2; return [Math.cos(a) * r + (Math.cos(a) >= 0 ? sx : -sx), y, Math.sin(a) * r]; }); k.sheet(c, [p(r0), p(r1)], true); };
    track(0.28, 0.45, 0.0262, '#c08a5c'); for (const r of [0.28, 0.336, 0.394, 0.45]) track(r - 0.004, r + 0.004, 0.0275, '#fdfaf0'); k.box('#fdfaf0', 0.006, 0.002, 0.17, 0.1, 0.0262, 0.365); k.box('#fdfaf0', 0.006, 0.002, 0.5, 0, 0.0245, 0); track(0.088, 0.095, 0.0265, '#fdfaf0', 0);
    for (const e of [-1, 1]) { const x = e * 0.58; for (const z of [-0.09, 0.09]) { k.cyl('#ffffff', 0.006, 0.006, 0.1, x, 0.024, z, 8); k.bar('#e9ece9', [x, 0.122, z], [x + e * 0.06, 0.026, z], 0.005); } k.bar('#ffffff', [x, 0.124, -0.094], [x, 0.124, 0.094], 0.012); for (let i = 1; i < 5; i++) k.bar('#dfe4e2', [x, 0.122, -0.09 + i * 0.036], [x + e * 0.06, 0.026, -0.09 + i * 0.036], 0.0025); }
    for (let i = 0; i < 4; i++) k.cyl('#8f989d', 0.006, 0.006, 0.07 + (i > 1 ? 0.03 : 0), -0.3 + i * 0.11, 0.02, -0.51, 8); k.bar('#8f989d', [-0.3, 0.088, -0.51], [-0.19, 0.088, -0.51], 0.008); k.bar('#8f989d', [-0.08, 0.118, -0.51], [0.03, 0.118, -0.51], 0.008);
    const g = '#5f8f78', F = (a, b, h, p) => { rail(k, a, b, 0.02, h, { top: g, post: g, pitch: p }); const n = Math.round(h / 0.035); for (let i = 1; i < n; i++) k.bar(mix(g, '#ffffff', 0.25), [a[0], 0.02 + i * h / n, a[1]], [b[0], 0.02 + i * h / n, b[1]], 0.003); };
    F([-fw / 2, far * fd / 2], [fw / 2, far * fd / 2], 0.11, 0.14); for (const e of [-1, 1]) F([e * fw / 2, -fd / 2], [e * fw / 2, fd / 2], 0.11, 0.14); F([fw / 2 - 0.42, far * (fd / 2 - 0.002)], [fw / 2, far * (fd / 2 - 0.002)], 0.24, 0.14); F([fw / 2 - 0.002, far * (fd / 2 - 0.36)], [fw / 2 - 0.002, far * fd / 2], 0.24, 0.12);
    for (const x of [-0.82, -0.6]) gardenTree(k, 'round', x, far * 0.46, 0.1, '#69a657', 0.02, Math.round(x * 40 + 90));
}
// 鎌倉駅の駅舎（ゴール）：寄棟の赤い屋根・三角の車寄せ・腰壁。正面は +X
export function kamakuraStation(k) {
  const W = 0.86, D = 1.7, H = 0.44, roof = '#9b4c3b', cream = '#f3ead6';
  k.box('#b9b2a4', W + 0.05, 0.34, D + 0.05, 0, -0.3, 0, 0.01); k.box(cream, W, H, D, 0, 0, 0, 0.014); k.box('#b98a6a', W + 0.014, 0.1, D + 0.014, 0, 0, 0, 0.005); k.box('#fffaf0', W + 0.02, 0.016, D + 0.02, 0, 0.1, 0, 0.003);
  hipRoof(k, D + 0.16, W + 0.16, 0.3, 0, H - 0.01, 0, roof, { ry: Math.PI / 2, end: 0.8 });
  for (const s of [-1, 1]) for (let i = -2; i <= 2; i++) if (!(s > 0 && Math.abs(i) < 1)) win(k, 0.15, 0.19, s * W / 2, 0.255, i * 0.32, s > 0 ? 1 : 2, { bar: 0.2 }); for (const s of [0, 3]) for (const x of [-0.22, 0.22]) win(k, 0.15, 0.19, x, 0.255, (s ? -1 : 1) * D / 2, s, { bar: 0.2 });
  for (const s of [-1, 1]) for (const z of [-0.42, 0.42]) k.at(s * 0.27, H + 0.09, z, s > 0 ? Math.PI / 2 : -Math.PI / 2, () => { k.box(cream, 0.13, 0.1, 0.13, 0, 0, 0, 0.004); win(k, 0.07, 0.055, 0, 0.052, 0.066, 0, { noSill: true }); hipRoof(k, 0.19, 0.2, 0.06, 0, 0.096, 0.01, roof); });
  k.at(W / 2 + 0.1, 0, 0, Math.PI / 2, () => { // 車寄せ
    k.box(cream, 0.54, 0.4, 0.2, 0, 0, -0.02, 0.01); k.tris(cream, [[[-0.29, 0.4, 0.081], [0.29, 0.4, 0.081], [0, 0.62, 0.081]]]); const a = [[-0.33, 0.375], [0, 0.65], [0.33, 0.375]]; for (let i = 0; i < 2; i++) { const [p, q] = [a[i], a[i + 1]]; for (let j = 0; j < 5; j++) k.bar(j % 2 ? '#a9553f' : roof, [p[0], p[1], -0.4 + j * 0.105], [q[0], q[1], -0.4 + j * 0.105], 0.107, 0.03); k.bar('#fffaf0', [p[0], p[1] - 0.012, 0.128], [q[0], q[1] - 0.012, 0.128], 0.016, 0.05); }
    k.cyl('#6e3226', 0.05, 0.05, 0.01, 0, 0.475, 0.082, 24, Math.PI / 2); k.cyl('#fffdf4', 0.04, 0.04, 0.014, 0, 0.473, 0.082, 24, Math.PI / 2); k.bar('#22292e', [0, 0.48, 0.0925], [0.016, 0.492, 0.0925], 0.003); k.bar('#22292e', [0, 0.48, 0.0928], [-0.006, 0.508, 0.0928], 0.003);
    k.box('#33424c', 0.38, 0.24, 0.012, 0, 0.01, 0.081); for (const x of [-0.13, 0, 0.13]) k.box(PAL.glassHi, 0.105, 0.2, 0.014, x, 0.016, 0.082, 0.002); k.box('#6b6f75', 0.62, 0.026, 0.26, 0, 0.29, 0.19, 0.006); for (const x of [-0.27, 0.27]) k.cyl('#6b6f75', 0.012, 0.012, 0.29, x, 0, 0.29, 10); k.box('#ffffff', 0.34, 0.05, 0.014, 0, 0.33, 0.09, 0.003); k.box('#d5cfc0', 0.7, 0.02, 0.34, 0, -0.004, 0.22, 0.004);
  });
}
// 駅前の時計塔（原点は足元）
export function clockTower(k) {
  const c = '#f3ead6', H = 1.0; k.box('#b9b2a4', 0.32, 0.14, 0.32, 0, -0.08, 0, 0.012); k.box('#b98a6a', 0.25, 0.14, 0.25, 0, 0.05, 0, 0.01); k.box(c, 0.21, H - 0.1, 0.21, 0, 0.1, 0, 0.012); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box('#fffaf0', 0.034, H - 0.1, 0.034, a * 0.098, 0.1, b * 0.098, 0.006);
  k.box('#d9cdb4', 0.29, 0.034, 0.29, 0, H - 0.005, 0, 0.008); hipRoof(k, 0.32, 0.32, 0.3, 0, H + 0.02, 0, '#7a3e33', { end: 1 }); k.cyl('#d9b54a', 0.006, 0.004, 0.09, 0, H + 0.34, 0, 8); k.ball('#d9b54a', 0.016, 0, H + 0.36, 0, 1, 1, 1, 1);
  for (let i = 0; i < 4; i++) k.at(0, 0, 0, i * Math.PI / 2, () => { k.cyl('#7a3e33', 0.084, 0.084, 0.012, 0, H - 0.146, 0.106, 28, Math.PI / 2); k.cyl('#fffdf4', 0.072, 0.072, 0.018, 0, H - 0.149, 0.106, 28, Math.PI / 2); for (let j = 0; j < 12; j++) { const a = j * Math.PI / 6; k.box('#3b444a', 0.005, 0.012, 0.003, Math.sin(a) * 0.058, H - 0.146 + Math.cos(a) * 0.058, 0.1155); } k.bar('#22292e', [0, H - 0.14, 0.117], [0.03, H - 0.12, 0.117], 0.004, 0.008); k.bar('#22292e', [0, H - 0.14, 0.1175], [-0.008, H - 0.088, 0.1175], 0.004, 0.006); win(k, 0.055, 0.13, 0, 0.42, 0.105, 0, { noSill: true }); });
}
