/*
 * 購入住宅 9モデル（3地域 × 3等級）。大画面の建築後の家と、スマホの3Dプレビューで同じものを使う。
 *   西鎌倉 … 切妻の2階建てと生け垣・桜        （並木の住宅街）
 *   手広   … 低く横に広い寄棟・縁側・菜園      （実用的で親しみやすい家）
 *   鎌倉山 … 石垣の上の片流れ屋根・デッキ・松  （傾斜地の家）
 * 1棟＝1メッシュ（頂点色）。外壁・屋根の色は選んだ色をそのまま頂点色に入れるので、どちらの画面でも一致する。
 * 正面は +Z。敷地は一辺 LOT（ワールド単位）の正方形に収める。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rbox, gableRoofGeo, gableFillGeo, hipRoofGeo } from './models.js';

export const LOT = 0.96;
const DEFAULT_WALL = '#f3ead7', DEFAULT_ROOF = '#3b4048';

// 頂点色つきで部品を集めて1つにまとめる
class Kit {
  constructor() { this.list = []; this.c = new THREE.Color(); this.m = new THREE.Matrix4(); this.e = new THREE.Euler(); }
  add(geo, color, x, y, z, ry = 0, rx = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    g.applyMatrix4(this.m.makeRotationFromEuler(this.e.set(rx, ry, rz, 'YXZ')).setPosition(x, y, z));
    const n = g.attributes.position.count, a = new Float32Array(n * 3);
    this.c.set(color);
    for (let i = 0; i < n; i++) { a[i * 3] = this.c.r; a[i * 3 + 1] = this.c.g; a[i * 3 + 2] = this.c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    this.list.push(g);
    return this;
  }
  box(color, w, h, d, x, y, z, r = 0.012, ry = 0) { return this.add(rbox(w, h, d, r, 1), color, x, y + h / 2, z, ry); }
  build() { return mergeGeometries(this.list, false); }
}

const mix = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
const GLASS = '#5c87a5', FRAME = '#fbfaf5', WOOD = '#9a6b43', DOOR = '#6b4630', STONE = '#b9b1a1', CONC = '#cfcdc6', HEDGE = '#4f8a45', LEAF = '#69a657', PINK = '#f3b3c6', PINE = '#3f7d4a', SOIL = '#8a6a4a';

export function houseGeometry(regionId, gradeId, wall = DEFAULT_WALL, roof = DEFAULT_ROOF, flag = '#e74c3c') {
  const k = new Kit();
  const base = mix(wall, '#6f6a62', 0.45);
  const blob = (color, r, x, y, z, sy = 0.9) => k.add(new THREE.IcosahedronGeometry(r, 2).scale(1, sy, 1), color, x, y, z);
  const tree = (color, x, z, s, y = 0) => { k.add(new THREE.CylinderGeometry(s * 0.12, s * 0.18, s * 1.3, 6), SOIL, x, y + s * 0.65, z); blob(color, s * 0.72, x, y + s * 1.6, z); blob(color, s * 0.5, x + s * 0.45, y + s * 1.35, z + s * 0.2); blob(color, s * 0.46, x - s * 0.4, y + s * 1.4, z - s * 0.15); };
  const pine = (x, z, s, y = 0) => { k.add(new THREE.CylinderGeometry(s * 0.1, s * 0.16, s * 2, 6), SOIL, x, y + s, z); blob(PINE, s * 0.7, x, y + s * 1.9, z, 0.42); blob(PINE, s * 0.5, x + s * 0.3, y + s * 2.35, z, 0.42); };
  const win = (w, h, x, y, z, side = 0) => { // side 0=正面 1=右 2=左
    const ry = side ? Math.PI / 2 : 0;
    k.add(rbox(w + 0.026, h + 0.026, 0.02, 0.006, 1), FRAME, x, y, z, ry);
    k.add(rbox(w, h, 0.026, 0.004, 1), GLASS, x, y, z, ry);
    k.add(rbox(0.008, h, 0.03, 0.002, 1), FRAME, x, y, z, ry);
  };
  const door = (x, y, z) => { k.box(DOOR, 0.085, 0.165, 0.02, x, y, z); k.box(FRAME, 0.105, 0.012, 0.03, x, y + 0.165, z); };
  const body = (w, h, d, x, y, z) => { k.box(base, w + 0.02, 0.03, d + 0.02, x, y, z, 0.006); k.box(wall, w, h, d, x, y, z, 0.018); };
  const gable = (w, d, h, x, y, z, alongX = true) => { // 棟が X 方向（正面に軒）か、Z 方向（正面に妻）
    const a = alongX ? [d, w] : [w, d], ry = alongX ? Math.PI / 2 : 0;
    k.add(gableFillGeo().scale(a[0] - 0.012, h * 0.86, a[1] - 0.012), wall, x, y - 0.004, z, ry);
    k.add(gableRoofGeo().scale(a[0] + 0.11, h, a[1] + 0.08), roof, x, y - 0.012, z, ry);
  };
  const hip = (w, d, h, x, y, z) => k.add(hipRoofGeo(0.45).scale(d + 0.13, h, w + 0.13), roof, x, y, z, Math.PI / 2);
  // 片流れ屋根：手前が高く、奥へ下がる
  const shed = (w, d, hi, lo, x, y, z) => {
    const s = new THREE.Shape(); s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(d / 2, lo); s.lineTo(-d / 2, hi); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2);
    k.add(g, wall, x, y, z, Math.PI / 2);
    const len = Math.hypot(d, hi - lo) + 0.13;
    k.add(rbox(w + 0.12, 0.032, len, 0.01, 1), roof, x, y + (hi + lo) / 2 + 0.018, z, 0, -Math.atan2(hi - lo, d));
  };
  const hedge = (x0, z0, x1, z1, h = 0.075) => { const w = Math.abs(x1 - x0) + 0.05, d = Math.abs(z1 - z0) + 0.05; k.box(HEDGE, w, h, d, (x0 + x1) / 2, 0, (z0 + z1) / 2, 0.022); };
  const car = (x, z, c, ry = 0) => { k.box(c, 0.1, 0.05, 0.19, x, 0.018, z, 0.018, ry); k.box('#3c4a57', 0.086, 0.036, 0.1, x, 0.06, z, 0.012, ry); };
  const E = LOT / 2 - 0.03;

  if (regionId === 'west') {
    if (gradeId === 'compact') {
      body(0.42, 0.29, 0.36, -0.02, 0, -0.06); gable(0.42, 0.36, 0.2, -0.02, 0.29, -0.06, false);
      door(-0.1, 0, 0.125); win(0.1, 0.09, 0.09, 0.17, 0.122); win(0.07, 0.06, -0.02, 0.36, 0.118); win(0.12, 0.09, 0.192, 0.17, -0.08, 1);
      k.box(roof, 0.16, 0.014, 0.09, -0.1, 0.2, 0.16, 0.004);
      hedge(-E, E, -0.2, E); hedge(0.04, E, E, E); tree(PINK, 0.32, 0.26, 0.11);
    } else if (gradeId === 'standard') {
      body(0.48, 0.52, 0.38, -0.12, 0, -0.1); gable(0.48, 0.38, 0.22, -0.12, 0.52, -0.1, false);
      body(0.26, 0.26, 0.3, 0.22, 0, -0.1); gable(0.26, 0.3, 0.13, 0.22, 0.26, -0.1, true);
      door(-0.02, 0, 0.095); k.box(roof, 0.2, 0.018, 0.13, -0.02, 0.21, 0.15, 0.005);
      for (const x of [-0.1, 0.06]) k.box(FRAME, 0.016, 0.21, 0.016, x, 0, 0.2, 0.004);
      win(0.14, 0.12, -0.23, 0.14, 0.092); win(0.11, 0.1, -0.23, 0.39, 0.092); win(0.11, 0.1, -0.01, 0.39, 0.092); win(0.12, 0.1, 0.22, 0.15, 0.052); win(0.13, 0.1, -0.362, 0.39, -0.1, 2);
      k.box(CONC, 0.22, 0.012, 0.36, 0.3, 0, 0.26, 0.003); car(0.3, 0.25, '#e8e6df');
      hedge(-E, 0.0, -E, E); hedge(-E, E, -0.1, E); tree(PINK, -0.35, 0.31, 0.125);
    } else {
      body(0.52, 0.56, 0.42, -0.16, 0, -0.14); gable(0.52, 0.42, 0.24, -0.16, 0.56, -0.14, false);
      body(0.4, 0.5, 0.34, 0.24, 0, -0.18); gable(0.4, 0.34, 0.2, 0.24, 0.5, -0.18, true);
      body(0.24, 0.24, 0.2, 0.06, 0, 0.13); gable(0.24, 0.2, 0.12, 0.06, 0.24, 0.13, false);
      door(0.06, 0, 0.236);
      win(0.17, 0.13, -0.28, 0.14, 0.072); win(0.17, 0.12, -0.16, 0.42, 0.072); win(0.08, 0.07, -0.16, 0.64, 0.068); win(0.13, 0.12, 0.31, 0.14, -0.008); win(0.13, 0.11, 0.31, 0.38, -0.008); win(0.08, 0.1, 0.17, 0.38, -0.008); win(0.14, 0.11, 0.442, 0.38, -0.2, 1);
      k.box(WOOD, 0.3, 0.03, 0.14, -0.28, 0, 0.15, 0.006);
      k.box(CONC, 0.24, 0.012, 0.42, 0.32, 0, 0.24, 0.003); car(0.27, 0.27, '#4a78a8'); car(0.39, 0.27, '#d9d6cd');
      hedge(-E, -0.05, -E, E, 0.09); hedge(-E, E, -0.02, E, 0.09); tree(PINK, -0.36, 0.33, 0.14); tree(PINK, -0.16, 0.36, 0.1); blob(HEDGE, 0.05, 0.16, 0.04, 0.32);
    }
  } else if (regionId === 'tebiro') {
    const garden = (x, z, w, n) => { k.box(SOIL, w, 0.016, n * 0.06, x, 0, z, 0.004); for (let i = 0; i < n; i++) k.box(i % 2 ? '#7cb84f' : '#a3c94f', w - 0.04, 0.03, 0.022, x, 0.014, z + (i - (n - 1) / 2) * 0.056, 0.01); };
    if (gradeId === 'compact') {
      body(0.56, 0.24, 0.36, 0, 0, -0.1); hip(0.56, 0.36, 0.17, 0, 0.25, -0.1);
      door(0.16, 0, 0.085); win(0.2, 0.12, -0.12, 0.12, 0.082); win(0.12, 0.09, -0.282, 0.14, -0.1, 2);
      k.box(WOOD, 0.3, 0.03, 0.08, -0.12, 0, 0.13, 0.005);
      garden(-0.22, 0.34, 0.34, 3); blob(LEAF, 0.07, 0.34, 0.06, 0.3); k.box('#d9a441', 0.05, 0.05, 0.03, 0.24, 0, 0.3, 0.006);
    } else if (gradeId === 'standard') {
      body(0.66, 0.26, 0.44, -0.04, 0, -0.14); hip(0.66, 0.44, 0.12, -0.04, 0.27, -0.14);
      body(0.4, 0.2, 0.3, -0.12, 0.3, -0.16); hip(0.4, 0.3, 0.16, -0.12, 0.5, -0.16);
      door(0.14, 0, 0.085); k.box(roof, 0.18, 0.016, 0.11, 0.14, 0.2, 0.13, 0.004); k.box(FRAME, 0.015, 0.2, 0.015, 0.215, 0, 0.17, 0.003);
      win(0.24, 0.13, -0.18, 0.13, 0.082); win(0.12, 0.09, -0.2, 0.41, -0.008); win(0.12, 0.09, -0.03, 0.41, -0.008); win(0.14, 0.1, 0.292, 0.14, -0.14, 1);
      k.box(WOOD, 0.34, 0.03, 0.08, -0.18, 0, 0.13, 0.005);
      k.box(CONC, 0.24, 0.012, 0.34, 0.33, 0, 0.27, 0.003); car(0.33, 0.27, '#e3b23c');
      garden(-0.24, 0.35, 0.34, 3); tree(LEAF, 0.4, -0.02, 0.09);
    } else {
      body(0.76, 0.27, 0.42, -0.04, 0, -0.2); hip(0.76, 0.42, 0.12, -0.04, 0.28, -0.2);
      body(0.5, 0.22, 0.32, -0.12, 0.31, -0.22); hip(0.5, 0.32, 0.18, -0.12, 0.53, -0.22);
      body(0.28, 0.25, 0.28, -0.28, 0, 0.1); hip(0.28, 0.28, 0.14, -0.28, 0.26, 0.1);
      door(0.02, 0, 0.015); k.box(roof, 0.2, 0.018, 0.13, 0.02, 0.205, 0.07, 0.004); k.box(FRAME, 0.016, 0.205, 0.016, 0.1, 0, 0.12, 0.003);
      win(0.16, 0.13, -0.28, 0.13, 0.244); win(0.16, 0.13, 0.21, 0.14, 0.014); for (const x of [-0.28, -0.12, 0.04]) win(0.1, 0.09, x, 0.43, -0.058); win(0.16, 0.1, 0.342, 0.15, -0.2, 1);
      // 納屋と駐車場
      k.box('#a9835c', 0.2, 0.19, 0.18, 0.36, 0, -0.34, 0.008); k.add(gableRoofGeo().scale(0.23, 0.1, 0.24), mix(roof, '#777777', 0.3), 0.36, 0.185, -0.34);
      k.box(CONC, 0.28, 0.012, 0.4, 0.31, 0, 0.25, 0.003); car(0.25, 0.26, '#f0efe9'); car(0.38, 0.26, '#5a9a68');
      garden(-0.27, 0.38, 0.32, 2); garden(0.02, 0.34, 0.2, 4); hedge(-E, -0.2, -E, 0.3, 0.07); tree(LEAF, -0.42, -0.4, 0.12);
    }
  } else { // 鎌倉山：石垣で段を作り、正面の大きな窓とデッキ
    const terrace = (w, h, d, x, z) => { k.box(STONE, w, h, d, x, 0, z, 0.014); for (let i = 0; i < 4; i++) k.box(mix(STONE, '#7d7668', 0.35), w * 0.96, 0.006, 0.008, x, h * (i + 0.6) / 4, z + d / 2, 0.002); };
    const rail = (w, x, y, z) => { k.box(WOOD, w, 0.012, 0.012, x, y + 0.07, z, 0.003); const n = Math.max(3, Math.round(w / 0.07)); for (let i = 0; i < n; i++) k.box(FRAME, 0.008, 0.07, 0.008, x - w / 2 + 0.006 + i * (w - 0.012) / (n - 1), y, z, 0.002); };
    if (gradeId === 'compact') {
      const y = 0.1; terrace(0.62, y, 0.52, 0, -0.12);
      shed(0.42, 0.34, 0.4, 0.24, 0, y, -0.14);
      door(0.13, y, 0.035); win(0.18, 0.2, -0.08, y + 0.18, 0.033); win(0.1, 0.07, -0.212, y + 0.16, -0.16, 2);
      for (let i = 0; i < 3; i++) k.box(CONC, 0.12, 0.034 * (3 - i), 0.05, 0.13, 0, 0.165 + i * 0.05, 0.004);
      pine(-0.34, 0.24, 0.13); blob(LEAF, 0.06, -0.14, 0.04, 0.28); blob(LEAF, 0.05, 0.34, 0.04, 0.26);
    } else if (gradeId === 'standard') {
      const y = 0.13; terrace(0.78, y, 0.6, -0.02, -0.14);
      shed(0.42, 0.38, 0.62, 0.46, -0.14, y, -0.2); shed(0.3, 0.32, 0.36, 0.24, 0.2, y, -0.17);
      win(0.28, 0.17, -0.14, y + 0.13, -0.008); win(0.28, 0.15, -0.14, y + 0.42, -0.008); door(0.16, y, -0.005); win(0.08, 0.13, 0.27, y + 0.18, -0.008); win(0.14, 0.12, -0.352, y + 0.4, -0.22, 2);
      k.box(WOOD, 0.44, 0.02, 0.13, -0.14, y + 0.27, 0.05, 0.004); rail(0.44, -0.14, y + 0.29, 0.11); for (const x of [-0.34, 0.06]) k.box(FRAME, 0.016, 0.27, 0.016, x, y, 0.1, 0.003);
      for (let i = 0; i < 4; i++) k.box(CONC, 0.12, y * (4 - i) / 4, 0.045, 0.16, 0, 0.18 + i * 0.045, 0.004);
      k.box(CONC, 0.2, 0.012, 0.26, 0.36, 0, 0.32, 0.003); car(0.36, 0.32, '#8d99a6');
      pine(-0.4, 0.3, 0.14); for (const [x, z] of [[-0.24, 0.27], [-0.1, 0.27], [0.02, 0.28]]) blob(HEDGE, 0.052, x, 0.04, z); tree(PINK, 0.42, -0.02, 0.09);
    } else {
      const y1 = 0.1, y2 = 0.2; terrace(0.92, y1, 0.74, 0, -0.1); terrace(0.88, y2, 0.44, 0, -0.24);
      shed(0.46, 0.4, 0.66, 0.5, -0.16, y2, -0.24); shed(0.36, 0.34, 0.42, 0.28, 0.24, y2, -0.24);
      k.box(wall, 0.3, 0.24, 0.2, 0.12, y1, 0.08, 0.012); k.box(roof, 0.34, 0.024, 0.24, 0.12, y1 + 0.24, 0.08, 0.006);
      win(0.34, 0.18, -0.16, y2 + 0.14, -0.038); win(0.34, 0.17, -0.16, y2 + 0.44, -0.038); win(0.22, 0.16, 0.25, y2 + 0.24, -0.068); win(0.12, 0.12, 0.18, y1 + 0.12, 0.182); door(0.05, y1, 0.185); win(0.16, 0.14, -0.392, y2 + 0.42, -0.26, 2);
      k.box(WOOD, 0.5, 0.022, 0.17, -0.18, y2 + 0.28, 0.04, 0.004); rail(0.5, -0.18, y2 + 0.302, 0.12); for (const x of [-0.41, 0.03]) k.box(FRAME, 0.018, 0.38, 0.018, x, y1, 0.11, 0.003);
      k.box(WOOD, 0.36, 0.018, 0.16, -0.24, y1, 0.17, 0.004);
      for (let i = 0; i < 4; i++) k.box(CONC, 0.13, y1 * (4 - i) / 4, 0.04, 0.05, 0, 0.3 + i * 0.04, 0.004);
      k.box(CONC, 0.24, 0.012, 0.2, 0.34, 0, 0.36, 0.003); car(0.33, 0.36, '#2f4858', Math.PI / 2);
      pine(-0.41, 0.36, 0.15); pine(0.42, 0.06, 0.11, y1); hedge(-0.3, 0.32, -0.08, 0.32, 0.07); hedge(-0.28, 0.43, -0.04, 0.43, 0.06); tree(PINK, -0.42, 0.12, 0.1, y1);
    }
  }
  // 持ち主の色の小旗（敷地の左手前）
  k.add(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 6), '#ffffff', -E + 0.02, 0.17, E - 0.06);
  k.add(rbox(0.13, 0.08, 0.012, 0.004, 1), flag, -E + 0.09, 0.3, E - 0.06);
  return k.build();
}

let sharedMat = null;
export function makeHouse(regionId, gradeId, wall, roof, flag) {
  sharedMat = sharedMat || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 });
  const m = new THREE.Mesh(houseGeometry(regionId, gradeId, wall, roof, flag), sharedMat);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
