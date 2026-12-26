/*
 * 鉄道の造形（すべて本作独自の模型）：海沿いの路面電車・駅の電車・懸垂式モノレールの車両・桁・支柱・高架駅
 *   車両の原点は、電車＝レールの上面、モノレール＝車体の中心。前方は +Z
 */
import * as THREE from 'three';
import { Kit, PAL, mix, section, win } from './kit.js';

const DARK = '#2b3238', GLASS = '#33485a', GLINT = '#7fa6bd', GREY = '#8a9197';
let mat = null;
const rideMat = () => (mat = mat || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.06 }));
const mesh = (k) => { const m = new THREE.Mesh(k.build(), rideMat()); m.castShadow = true; m.receiveShadow = true; return m; };

/*
 * 1両ぶんの車体（z0 を中心に、長さ len）
 *   o.w 半幅／o.lo,o.hi 床下と屋根の高さ／o.low,o.up 腹と腰から上の色／o.belt 塗り分けの高さ／o.nose 前後の丸み [後ろ, 前]
 */
function carBody(k, z0, len, o) {
  const { w, lo, hi } = o, cy = (lo + hi) / 2, h = (hi - lo) / 2, L2 = len / 2, rings = [], wy0 = lo + (hi - lo) * 0.5, wy1 = lo + (hi - lo) * 0.84;
  const end = (s, r) => { // 端の丸み：平面で見て角が取れ、屋根もなだらかに落ちる
    const out = []; for (let i = 0; i <= 6; i++) { const t = i / 6, q = Math.sin(t * Math.PI / 2), c = 1 - Math.cos(t * Math.PI / 2); out.push(section(w * (0.7 + 0.3 * q), h * (0.88 + 0.12 * q), cy, z0 + s * (L2 - r * c), 0.42)); }
    return [section(0.001, 0.001, cy, z0 + s * L2, 0.42), section(w * 0.42, h * 0.6, cy, z0 + s * L2, 0.42)].concat(out);
  };
  const a = end(-1, o.nose[0]), b = end(1, o.nose[1]).reverse();
  rings.push(...a, section(w, h, cy, z0, 0.42), ...b);
  k.loft(rings.reverse(), (x, y, z) => {
    const s = Math.sign(z - z0), front = o.nose[s > 0 ? 1 : 0] > 0.03 && Math.abs(z - z0) > L2 - o.nose[s > 0 ? 1 : 0] * 0.62;
    if (front && y > wy0 - 0.004 && y < wy1 + 0.006) return GLASS;
    return y > hi - 0.022 ? o.roof || GREY : y > o.belt ? o.up : o.low;
  }, [[1, hi - 0.022], [1, o.belt], [1, wy0 - 0.004], [1, wy1 + 0.006]].concat([[-1, o.nose[0]], [1, o.nose[1]]].filter((e) => e[1] > 0.03).map(([s, r]) => [2, z0 + s * (L2 - r * 0.62)])));
  // 側面：窓（枠・ガラス・下枠）と扉。左右とも同じ割り付け
  const wh = wy1 - wy0, n = o.windows || 5, dn = o.doors || [-0.36, 0.36], span = len - 0.12;
  for (const s of [-1, 1]) {
    for (const d of dn) {
      const z = z0 + d * len; k.box(mix(o.up, '#5a6066', 0.18), 0.008, hi - lo - 0.05, 0.082, s * w, lo + 0.014, z, 0.002);
      for (const e of [-1, 1]) k.box(GLASS, 0.009, wh, 0.026, s * (w + 0.001), wy0, z + e * 0.019, 0.002); k.box(DARK, 0.01, hi - lo - 0.055, 0.003, s * w, lo + 0.016, z);
    }
    for (let i = 0; i < n; i++) {
      const z = z0 + ((i + 0.5) / n - 0.5) * span; if (dn.some((d) => Math.abs(z - z0 - d * len) < 0.06)) continue;
      const ww = Math.min(0.095, span / n - 0.016); k.box(PAL.frame, 0.006, wh + 0.012, ww + 0.012, s * w, wy0 - 0.006, z, 0.002); k.box(GLASS, 0.01, wh, ww, s * w, wy0, z, 0.002); k.box(GLINT, 0.0105, wh * 0.28, ww, s * w, wy0 + wh * 0.68, z); k.box(PAL.frame, 0.012, 0.004, ww, s * w, wy0 + wh * 0.66, z);
    }
    k.box(o.line || '#e8c95c', 0.004, 0.006, len - 0.09, s * (w + 0.001), o.belt - 0.003, z0); // 細い帯
    k.box(mix(o.low, '#1d2226', 0.35), 0.006, 0.02, len - 0.1, s * (w - 0.008), lo - 0.006, z0);
    k.box('#c9cdce', 0.012, 0.006, len - 0.08, s * (w - 0.026), hi - 0.012, z0); // 雨どい
  }
  // 前面：灯具・ワイパー・行先の窓
  for (const s of [-1, 1]) if (o.nose[s > 0 ? 1 : 0] > 0.03) {
    const zf = z0 + s * L2, zz = zf - s * 0.006;
    k.box('#f2efe4', 0.09, 0.02, 0.012, 0, wy1 + 0.004, zz - s * 0.008, 0.004); k.box(PAL.frame, 0.006, wh * 0.96, 0.01, 0, wy0, zz + s * 0.002);
    for (const x of [-1, 1]) { k.cyl('#fff4c8', 0.014, 0.014, 0.012, x * w * 0.52, lo + (o.belt - lo) * 0.55 - 0.006, zz, 12, Math.PI / 2); k.box('#d8483c', 0.016, 0.01, 0.008, x * w * 0.52, lo + (o.belt - lo) * 0.18, zz); k.bar(DARK, [x * w * 0.12, wy0 + 0.002, zf + s * 0.002], [x * w * 0.42, wy0 + wh * 0.55, zf - s * 0.001], 0.004); }
    if (o.lamp) { k.cyl('#d9d2bd', 0.021, 0.021, 0.02, 0, hi - 0.012, zz - s * 0.006, 14, Math.PI / 2); k.cyl('#fff4c8', 0.015, 0.015, 0.026, 0, hi - 0.015, zz - s * 0.004, 14, Math.PI / 2); }
    k.box(DARK, w * 1.3, 0.024, 0.03, 0, lo - 0.022, zf - s * 0.018, 0.006); k.box(GREY, 0.03, 0.016, 0.045, 0, lo - 0.012, zf + s * 0.008, 0.004); // 排障器・連結器
  }
}
function bogie(k, z, w, gauge = 0.075) { // 台車：枠・4つの車輪・ばね
  k.box(DARK, w * 1.5, 0.022, 0.15, 0, 0.026, z, 0.005);
  for (const s of [-1, 1]) { for (const e of [-1, 1]) { k.cyl('#4a5157', 0.026, 0.026, 0.014, s * gauge, 0.019, z + e * 0.05, 14, 0, Math.PI / 2); k.cyl('#a9b0b4', 0.012, 0.012, 0.018, s * gauge, 0.017, z + e * 0.05, 10, 0, Math.PI / 2); } k.box('#5b6369', 0.012, 0.018, 0.13, s * (gauge + 0.02), 0.022, z, 0.003); }
}
function roofGear(k, z, y, pan) { // 冷房の箱・通風器・パンタグラフ
  k.box('#c5cacb', 0.13, 0.026, 0.16, 0, y - 0.003, z + 0.11, 0.008); for (let i = 0; i < 4; i++) k.box('#9aa1a5', 0.11, 0.003, 0.008, 0, y + 0.023, z + 0.06 + i * 0.032); k.box('#b4babc', 0.09, 0.016, 0.07, 0, y - 0.002, z - 0.22, 0.005);
  if (!pan) return;
  for (const s of [-1, 1]) { k.cyl('#e9e6da', 0.007, 0.007, 0.018, s * 0.05, y, z - 0.1, 8); k.cyl('#e9e6da', 0.007, 0.007, 0.018, s * 0.05, y, z - 0.03, 8); k.bar(DARK, [s * 0.05, y + 0.018, z - 0.1], [s * 0.042, y + 0.062, z - 0.02], 0.005); k.bar(DARK, [s * 0.042, y + 0.062, z - 0.02], [s * 0.034, y + 0.104, z - 0.08], 0.005); }
  k.bar(DARK, [-0.05, y + 0.018, z - 0.1], [0.05, y + 0.018, z - 0.1], 0.005); k.bar(DARK, [-0.042, y + 0.062, z - 0.02], [0.042, y + 0.062, z - 0.02], 0.005); k.bar('#59626a', [-0.075, y + 0.106, z - 0.08], [0.075, y + 0.106, z - 0.08], 0.012, 0.005);
}
const bellows = (k, z, w, lo, hi) => { for (let i = -2; i <= 2; i++) k.box(i % 2 ? '#3a4147' : '#4a5259', w * 1.72, hi - lo - 0.04, 0.008, 0, lo + 0.012, z + i * 0.01, 0.003); };

// 海沿いを走る路面電車：深緑とクリームの2両
export function makeTram() {
  const k = new Kit(), o = { w: 0.138, lo: 0.052, hi: 0.318, belt: 0.182, low: '#2f7a4d', up: '#f1e6bd', line: '#d9b84e', roof: '#8b9390', windows: 7, lamp: true };
  carBody(k, -0.355, 0.67, Object.assign({}, o, { nose: [0.1, 0.02] })); carBody(k, 0.355, 0.67, Object.assign({}, o, { nose: [0.02, 0.1] }));
  bellows(k, 0, o.w, o.lo, o.hi); for (const z of [-0.56, 0, 0.56]) bogie(k, z, 0.12); for (const z of [-0.28, 0.28]) k.box('#454d53', 0.2, 0.026, 0.2, 0, 0.03, z, 0.006);
  roofGear(k, 0.38, o.hi, true); roofGear(k, -0.34, o.hi, false);
  return mesh(k);
}
// 駅にいる電車：n 両、原点は先頭車の中心
export function makeTrain(n, body, stripe) {
  const k = new Kit(), o = { w: 0.12, lo: 0.05, hi: 0.3, belt: 0.13, low: stripe, up: body, line: stripe, roof: '#9aa1a6', windows: 6, doors: [-0.3, 0, 0.3] };
  for (let i = 0; i < n; i++) { const z = -i * 0.6; carBody(k, z, 0.575, Object.assign({}, o, { nose: [i === n - 1 ? 0.07 : 0.02, i ? 0.02 : 0.07] })); bogie(k, z - 0.19, 0.11); bogie(k, z + 0.19, 0.11); roofGear(k, z, o.hi, i % 2 === 1); if (i) bellows(k, z + 0.3, o.w, o.lo, o.hi); }
  return mesh(k);
}
// 懸垂式モノレールの2両：丸い車体が、桁の溝に入った台車から下がる
export function makeMonoCar() {
  const k = new Kit(), body = (z0, s) => {
    const L2 = 0.292, rings = [], R = (t) => Math.pow(1 - Math.pow(1 - t, 2.4), 1 / 2.4), W = 0.146, Hh = 0.152;
    for (let i = 0; i <= 11; i++) { const t = i / 11, q = i ? Math.pow(Math.sin(t * Math.PI / 2), 0.8) : 0.004; rings.push(section(W * q, Hh * q, -0.018 * (1 - q), z0 + s * (L2 - 0.12 * (1 - Math.cos(t * Math.PI / 2))), 1 - 0.4 * t, 32)); } // 先端ほど丸く
    rings.push(section(W, Hh, 0, z0, 0.6, 32), section(W, Hh, 0, z0 - s * (L2 - 0.015), 0.6, 32), section(W * 0.86, Hh * 0.86, 0, z0 - s * L2, 0.6, 32), section(0.001, 0.001, 0, z0 - s * L2, 0.6, 32));
    k.loft(rings, (x, y, z) => { const u = (z - z0) * s; if (u > L2 - 0.105 && y > -0.012 && y < 0.106) return GLASS; return y > 0.12 ? '#c9ced0' : y < -0.105 ? '#7d868c' : y < -0.052 ? '#d9502a' : '#f6f5f0'; }, [[1, 0.12], [1, 0.106], [1, -0.012], [1, -0.052], [1, -0.105], [2, z0 + s * (L2 - 0.105)]]);
    for (const e of [-1, 1]) {
      const x = e * (W + 0.0005);
      for (const d of [-0.17, 0.045]) { const z = z0 + s * d; k.box('#e4e4de', 0.007, 0.2, 0.082, x, -0.102, z, 0.002); for (const q of [-1, 1]) k.box(GLASS, 0.009, 0.088, 0.027, x, -0.002, z + q * 0.019, 0.002); k.box(DARK, 0.01, 0.196, 0.003, x, -0.1, z); }
      for (const d of [-0.235, -0.095, -0.03, 0.12]) { const z = z0 + s * d, w = d === -0.235 ? 0.036 : 0.056; k.box('#ffffff', 0.006, 0.094, w + 0.01, x, -0.006, z, 0.002); k.box(GLASS, 0.0095, 0.084, w, x, -0.001, z, 0.002); k.box(GLINT, 0.01, 0.024, w, x, 0.056, z); }
      k.cyl('#fff4c8', 0.013, 0.013, 0.012, e * 0.075, -0.083, z0 + s * (L2 - 0.026), 12, Math.PI / 2);
      k.box('#c83c2c', 0.018, 0.008, 0.01, e * 0.075, -0.103, z0 + s * (L2 - 0.03));
    }
    k.box('#f6f5f0', 0.007, 0.112, 0.012, 0, -0.01, z0 + s * (L2 - 0.012), 0.002); // 前面の窓の柱
    k.box('#aeb5b9', 0.15, 0.022, 0.13, 0, 0.143, z0 - s * 0.05, 0.007);
    // 台車：つり下げる腕・ばね・桁の中を走る車輪
    for (const z of [z0 - s * 0.16, z0 + s * 0.12]) { k.box('#6f787e', 0.05, 0.14, 0.05, 0, 0.14, z, 0.008); k.box('#8d959a', 0.13, 0.022, 0.1, 0, 0.146, z, 0.006); for (const e of [-1, 1]) k.cyl('#59626a', 0.014, 0.014, 0.05, e * 0.045, 0.166, z, 10); k.box('#59626a', 0.028, 0.13, 0.03, 0, 0.26, z); k.box('#454d53', 0.05, 0.03, 0.12, 0, 0.32, z, 0.005); }
  };
  body(0.3, 1); body(-0.3, -1);
  for (let i = -1; i <= 1; i++) k.loft([section(0.12, 0.125, 0, i * 0.008 - 0.004, 0.62, 24), section(0.126, 0.131, 0, i * 0.008, 0.62, 24), section(0.12, 0.125, 0, i * 0.008 + 0.004, 0.62, 24)].reverse(), '#3f474d');
  return mesh(k);
}

/*
 * モノレールの桁：角を落とした箱桁。下面に、台車が通る溝がある。面ごとに法線を分け、曲線と勾配は点の接線でつなぐ
 *   pts … {x,y,z,sx,sz}（走る線と同じ点の並び）
 */
export function monoBeam(pts) {
  const prof = [[-0.036, -0.05], [-0.036, -0.145], [-0.092, -0.145], [-0.11, -0.128], [-0.11, -0.104], [-0.097, -0.094], [-0.097, 0.086], [-0.11, 0.096], [-0.11, 0.118], [-0.096, 0.132], [0.096, 0.132], [0.11, 0.118], [0.11, 0.096], [0.097, 0.086], [0.097, -0.094], [0.11, -0.104], [0.11, -0.128], [0.092, -0.145], [0.036, -0.145], [0.036, -0.05], [-0.036, -0.05]];
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  const pos = [], nor = [], col = [], idx = [], c = new THREE.Color(), at = (p, o, h) => [p.x - p.sz * o, p.y + h, p.z + p.sx * o];
  for (let s = 0; s + 1 < prof.length; s++) {
    const [a, b] = [prof[s], prof[s + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, base = pos.length / 3; // 断面の外向き
    c.set(s === 0 || s >= 18 ? '#59626a' : ny > 0.5 ? '#e6e8e8' : ny < -0.5 ? '#a9b0b4' : s === 5 || s === 13 ? '#cfd4d6' : '#dfe2e3');
    pts.forEach((p) => { for (const q of [a, b]) { pos.push(...at(p, q[0], q[1])); nor.push(-p.sz * nx, ny, p.sx * nx); col.push(c.r, c.g, c.b); } });
    for (let i = 0; i + 1 < pts.length; i++) { const v = base + i * 2; idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  // 側面の補強のリブ・桁の継ぎ目・上の点検通路
  const k = new Kit();
  pts.forEach((p, i) => { if (i % 3 || !i || i > pts.length - 3) return; const joint = i % 12 === 6, ry = Math.atan2(p.sx, p.sz); k.at(p.x, p.y, p.z, ry, () => { for (const s of [-1, 1]) k.box(joint ? '#8f989d' : '#c6ccce', joint ? 0.012 : 0.014, 0.18, joint ? 0.05 : 0.012, s * 0.1, -0.094, 0, 0.002); if (joint) k.box('#8f989d', 0.2, 0.008, 0.05, 0, 0.13, 0); }); });
  const q = g.toNonIndexed(); k.list.push(q);
  const m = new THREE.Mesh(k.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.08 })); m.castShadow = m.receiveShadow = true;
  return m;
}
// 支柱：基礎・先細りの柱・張り出した腕（根元が太い）・桁をつかむ金具。原点は桁の中心の真下（地面）、x が柱のある側
export function monoPillar(k, side, h) {
  const c = '#a3b3ad', d = '#84948e', y = h + 0.22;
  k.box('#c5c1b5', 0.26, 0.12, 0.26, side, -0.07, 0, 0.02); k.box('#8f989d', 0.18, 0.016, 0.18, side, 0.05, 0, 0.003); for (const a of [-1, 1]) for (const b of [-1, 1]) k.cyl('#6d767b', 0.008, 0.008, 0.014, side + a * 0.07, 0.066, b * 0.07, 6);
  k.add(new THREE.CylinderGeometry(0.058, 0.082, y - 0.06, 16), c, side, 0.06 + (y - 0.06) / 2, 0); for (const u of [0.35, 0.7]) k.cyl(d, 0.076 - u * 0.02, 0.076 - u * 0.02, 0.016, side, 0.06 + (y - 0.06) * u, 0, 16);
  const s = new THREE.Shape(), q = Math.sign(side); s.moveTo(q * side + 0.06, -0.17); s.lineTo(q * side - 0.05, -0.17); s.quadraticCurveTo(q * side - 0.12, -0.035, 0.06, -0.035); s.lineTo(-0.13, -0.03); s.lineTo(-0.13, 0.045); s.lineTo(q * side + 0.06, 0.055); s.closePath();
  k.add(new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 1, curveSegments: 8 }).translate(0, 0, -0.035), c, 0, y, 0, q < 0 ? Math.PI : 0);
  k.box(d, 0.13, 0.05, 0.13, 0, h + 0.13, 0, 0.008); for (const e of [-1, 1]) k.box(d, 0.016, 0.15, 0.09, e * 0.118, h + 0.02, 0, 0.004); k.box(d, 0.25, 0.024, 0.1, 0, h + 0.155, 0, 0.005);
}

/*
 * 高架駅（原点は桁の中心、+Z が線路の向き）：対面のホーム・点字ブロック・丸屋根（内側は明るい板張り）・風よけ・階段
 *   ground(lx,lz) … その場所の地面の高さ（桁の中心から見た値）／end … 線路が終わる向き（±1）、途中の駅は 0
 */
export function monoStation(k, ground, end) {
  k.under = true; const teal = '#2f7d74', cream = '#f3eee1', steel = '#c7ced0', D = 1.9, py = -0.52, R = 0.6;
  k.box('#d4d0c5', 1.16, 0.06, D, 0, -0.8, 0, 0.012); k.box('#5e666b', 0.36, 0.01, D - 0.04, 0, -0.742, 0);
  for (const s of [-1, 1]) {
    k.box('#dcd8cd', 0.36, 0.22, D, s * 0.38, -0.74, 0, 0.01); k.box('#c5c0b3', 0.35, 0.006, D - 0.02, s * 0.38, py, 0); k.box('#f0c43c', 0.028, 0.008, D - 0.04, s * 0.236, py + 0.001, 0); k.box('#fbfaf4', 0.02, 0.012, D, s * 0.206, py - 0.006, 0);
    // 風よけの壁：腰板・ガラス・柱
    k.box(cream, 0.02, 0.11, D, s * 0.555, py, 0, 0.004); k.box('#a9cad4', 0.008, 0.18, D - 0.02, s * 0.555, py + 0.11, 0); k.box(steel, 0.026, 0.012, D, s * 0.555, py + 0.29, 0);
    for (let i = 0; i <= 8; i++) k.box(steel, 0.018, 0.44, 0.018, s * 0.555, py, -D / 2 + 0.01 + (D - 0.02) * i / 8, 0.003);
    // ベンチ・駅名の板・時計・案内板
    for (const z of [-0.5, 0.32]) { k.box('#d08a4e', 0.06, 0.014, 0.24, s * 0.5, py + 0.07, z, 0.004); k.box('#d08a4e', 0.012, 0.06, 0.24, s * 0.534, py + 0.09, z, 0.004); for (const e of [-1, 1]) k.box(steel, 0.05, 0.07, 0.012, s * 0.5, py, z + e * 0.09); }
    k.box('#ffffff', 0.01, 0.07, 0.3, s * 0.54, py + 0.18, -0.09, 0.002); k.box(teal, 0.0115, 0.014, 0.3, s * 0.54, py + 0.18, -0.09);
    k.box('#33403f', 0.14, 0.05, 0.02, s * 0.38, -0.12, 0.62, 0.004); k.bar(steel, [s * 0.34, -0.07, 0.62], [s * 0.34, 0.1, 0.62], 0.006); k.bar(steel, [s * 0.42, -0.07, 0.62], [s * 0.42, 0.07, 0.62], 0.006);
  }
  // 丸屋根：外は緑の金属板、内は明るい板。中央に明かり取り。縁に厚み
  const arc = (r, h, z, n = 24) => [...Array(n + 1)].map((_, i) => { const a = Math.PI * i / n; return [-Math.cos(a) * r, -0.08 + Math.pow(Math.sin(a), 0.8) * h, z]; }), zs = [...Array(11)].map((_, i) => -D / 2 - 0.05 + (D + 0.1) * i / 10);
  k.sheet(teal, zs.map((z) => arc(R + 0.02, 0.44, z)), false); k.sheet(cream, zs.map((z) => arc(R - 0.006, 0.415, z)), true);
  for (const e of [-1, 1]) { const z = e * (D / 2 + 0.05); k.sheet(PAL.frame, [arc(R + 0.02, 0.44, z), arc(R - 0.006, 0.415, z)], e < 0); }
  for (let i = 0; i <= 8; i++) { const z = -D / 2 + D * i / 8, a = arc(R + 0.026, 0.446, z, 12), b = arc(R - 0.016, 0.402, z, 12); for (let j = 0; j < 12; j++) { k.bar('#246a62', a[j], a[j + 1], 0.016, 0.01); if (i % 2 === 0) k.bar(steel, b[j], b[j + 1], 0.02, 0.014); } }
  for (let i = 0; i < 6; i++) { k.box('#d9ecee', 0.2, 0.012, 0.2, 0, 0.352, -0.72 + i * 0.29, 0.003); }
  for (const s of [-1, 1]) k.box('#fff6d8', 0.03, 0.012, D - 0.3, s * 0.33, 0.21, 0, 0.003); // 蛍光灯
  // 脚と筋かい
  const legs = end ? [-end * 0.78] : [-0.78, 0.78];
  for (const lz of legs) { for (const s of [-1, 1]) { const y0 = ground(s * 0.46, lz); k.box('#c5c1b5', 0.2, 0.12, 0.2, s * 0.46, y0 - 0.08, lz, 0.015); k.box(steel, 0.1, -0.8 - y0, 0.1, s * 0.46, y0, lz, 0.012); k.bar(steel, [s * 0.46, -0.98, lz], [s * 0.16, -0.8, lz], 0.035); } k.box('#aeb6b9', 1.02, 0.07, 0.12, 0, -0.87, lz, 0.01); }
  if (end) {
    // 終点の駅舎：地上の入口から屋根まで1棟。桁とホームはこの中に入って終わる
    const lz = end * 1.22, dz = 0.72, y0 = Math.min(ground(0.5, lz), ground(-0.5, lz), ground(0, lz)) - 0.08, gy = ground(0, lz + end * 0.5), top = 0.42;
    k.box('#b9b2a4', 1.28, 0.16, dz + 0.06, 0, y0, lz, 0.012); k.box(cream, 1.22, top - y0, dz, 0, y0, lz, 0.02); k.box(teal, 1.32, 0.05, dz + 0.1, 0, top, lz, 0.01); k.box('#dfe3e2', 1.22, 0.02, dz, 0, top + 0.05, lz, 0.004); k.box(teal, 1.245, 0.06, dz + 0.025, 0, -0.8, lz, 0.006);
    k.box('#b7bfc1', 0.3, 0.1, 0.24, 0.3, top + 0.06, lz, 0.01); k.box('#c9cfd0', 0.2, 0.08, 0.2, -0.3, top + 0.06, lz, 0.01);
    const f = end > 0 ? 0 : 3, zf = lz + end * dz / 2; for (const x of [-0.4, 0, 0.4]) win(k, 0.26, 0.4, x, -0.24, zf, f, { bar: 0.18 }); for (const s of [-1, 1]) { win(k, 0.42, 0.36, s * 0.61, -0.26, lz, s > 0 ? 1 : 2, { bar: 0.18 }); win(k, 0.3, 0.2, s * 0.61, (gy - 0.8) / 2 + 0.05, lz, s > 0 ? 1 : 2); }
    k.at(0, gy, zf, end > 0 ? 0 : Math.PI, () => { k.box('#3b4a53', 0.5, 0.3, 0.012, 0, 0, 0.004); for (const x of [-0.125, 0.125]) k.box(PAL.glassHi, 0.2, 0.25, 0.014, x, 0.01, 0.006, 0.002); for (const x of [-0.25, 0, 0.25]) k.box(PAL.frame, 0.014, 0.3, 0.022, x, 0, 0.008); k.box(teal, 0.8, 0.034, 0.26, 0, 0.34, 0.12, 0.008); for (const x of [-0.34, 0.34]) k.cyl(steel, 0.011, 0.011, 0.35, x, -0.01, 0.22, 10); k.box('#ffffff', 0.44, 0.07, 0.014, 0, 0.42, 0.01, 0.003); k.box(teal, 0.44, 0.012, 0.016, 0, 0.42, 0.011); k.box('#c9c4b8', 0.9, 0.05, 0.34, 0, -0.045, 0.17, 0.008); });
    // 線路の端：車両止めと、奥の壁
    const zi = lz - end * (dz / 2 + 0.004); k.box('#4a545b', 0.62, 0.5, 0.016, 0, -0.5, zi); k.box('#e6b93e', 0.34, 0.07, 0.05, 0, -0.44, zi - end * 0.03, 0.008); for (let i = -2; i <= 2; i++) k.box(DARK, 0.03, 0.072, 0.052, i * 0.066, -0.441, zi - end * 0.03);
  } else {
    // 地上へは、窓のある階段の塔で下りる（ホームとは短い渡り廊下でつなぐ）
    const tx = 0.98, tz = 0.12, yb = Math.min(ground(tx, tz), ground(tx + 0.2, tz + 0.24), ground(tx - 0.2, tz - 0.24)), gy = ground(tx + 0.3, tz), top = 0.16, h = top - yb;
    k.box('#b9b2a4', 0.44, 0.24, 0.52, tx, yb - 0.12, tz, 0.012); k.box(cream, 0.4, h, 0.48, tx, yb, tz, 0.016); k.box(teal, 0.47, 0.036, 0.55, tx, top, tz, 0.008); k.box('#dfe3e2', 0.38, 0.014, 0.46, tx, top + 0.034, tz, 0.003);
    k.box('#dcd8cd', 0.26, 0.05, 0.34, 0.68, py - 0.045, tz, 0.006); for (const e of [-1, 1]) { k.box(cream, 0.24, 0.1, 0.016, 0.68, py, tz + e * 0.165); k.box('#a9cad4', 0.24, 0.2, 0.006, 0.68, py + 0.1, tz + e * 0.165); } k.box(teal, 0.3, 0.024, 0.4, 0.68, py + 0.31, tz, 0.005);
    for (const e of [-1, 1]) { k.box(teal, 0.41, 0.03, 0.49, tx, py - 0.03, tz, 0.004); const n = Math.max(2, Math.round(h / 0.42)); for (let i = 0; i < n; i++) { win(k, 0.16, 0.2, tx, yb + (i + 0.55) * h / n, tz + e * 0.24, e > 0 ? 0 : 3, { bar: 0.15 }); if (i) win(k, 0.26, 0.2, tx + 0.2, yb + (i + 0.55) * h / n, tz, 1, { bar: 0.15 }); } }
    k.at(tx + 0.2, gy, tz, Math.PI / 2, () => { k.box('#3b4a53', 0.26, 0.24, 0.012, 0, 0, 0.004); for (const x of [-0.06, 0.06]) k.box(PAL.glassHi, 0.1, 0.2, 0.014, x, 0.01, 0.006, 0.002); k.box(teal, 0.4, 0.026, 0.2, 0, 0.27, 0.09, 0.006); for (const x of [-0.17, 0.17]) k.cyl(steel, 0.009, 0.009, 0.28, x, -0.01, 0.17, 8); k.box('#ffffff', 0.26, 0.05, 0.012, 0, 0.32, 0.01, 0.003); k.box('#c9c4b8', 0.46, 0.05, 0.26, 0, -0.045, 0.13, 0.006); });
  }
}
