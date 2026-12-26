/*
 * 購入住宅 9モデル（3地域 × 3等級）。大画面の建築後の家と、スマホの3Dプレビューで同じものを使う。
 *   西鎌倉 … 切妻の2階建てと生け垣・桜        （並木の住宅街）
 *   手広   … 低く横に広い寄棟・縁側・菜園      （実用的で親しみやすい家）
 *   鎌倉山 … 石垣の上の片流れ屋根・デッキ・松  （傾斜地の家）
 * 1棟＝1メッシュ（頂点色）。外壁・屋根の色は選んだ色をそのまま頂点色に入れるので、どちらの画面でも一致する。
 * 正面は +Z。窓・屋根・木などの部品は kit.js。敷地は一辺 LOT（ワールド単位）の正方形に収める。
 */
import * as THREE from 'three';
import { Kit, PAL, mix, win as winK, door as doorK, rail as railK, gableRoof, gableWall, hipRoof, gardenTree } from './kit.js';

export const LOT = 0.96;
const DEFAULT_WALL = '#f3ead7', DEFAULT_ROOF = '#3b4048';
const { frame: FRAME, wood: WOOD, stone: STONE, conc: CONC, hedge: HEDGE, leaf: LEAF, pink: PINK, soil: SOIL } = PAL;

// 持ち主の色の旗：台座・金の玉・たなびく布。根元が原点
export function flagParts(k, color, x, y, z, h = 0.36, ry = 0, s = 1) {
  k.at(x, y, z, ry, () => {
    k.cyl('#d8d4c8', 0.024 * s, 0.02 * s, 0.014, 0, 0, 0, 12); k.cyl('#f7f5ee', 0.0085 * s, 0.007 * s, h, 0, 0, 0, 8); k.ball('#e0b445', 0.015 * s, 0, h + 0.008, 0, 1, 1, 1, 1);
    const w = 0.17 * s, hh = 0.105 * s, wave = (u) => 0.02 * s * Math.sin(u * 5.2) * u, row = (v, d) => [...Array(9)].map((_, i) => [0.006 + w * i / 8, h - 0.008 - hh * v - 0.008 * s * (i / 8) ** 2, wave(i / 8) + d]);
    for (const [d, f] of [[0.002, false], [-0.002, true]]) k.sheet(color, [row(0, d), row(1, d)], f);
    for (const [d, f] of [[0.003, false], [-0.003, true]]) k.sheet(mix(color, '#ffffff', 0.75), [row(0.74, d), row(0.86, d)], f); // 白い線
  });
}

export function houseGeometry(regionId, gradeId, wall = DEFAULT_WALL, roof = DEFAULT_ROOF, flag = '#e74c3c') {
  const k = new Kit(), base = mix(wall, '#6f6a62', 0.45), trim = mix(wall, '#ffffff', 0.55);
  let seed = 3;
  const blob = (color, r, x, y, z) => gardenTree(k, 'bush', x, z, r * 1.05, color, Math.max(0, y - r * 0.6), ++seed);
  const tree = (color, x, z, s, y = 0) => gardenTree(k, color === PINK ? 'cherry' : 'round', x, z, s * 0.95, color, y, ++seed), pine = (x, z, s, y = 0) => gardenTree(k, 'pine', x, z, s, null, y, ++seed);
  const win = (w, h, x, y, z, side = 0) => winK(k, w, h, x, y, z, side, { bar: h > 0.11 ? 0.2 : 0 });
  const door = (x, y, z) => { doorK(k, x, y, z); k.box('#e9e4d6', 0.022, 0.03, 0.016, x + 0.075, y + 0.12, z + 0.008); };
  // 壁：基礎・隅の柱・階の境の帯。背面にも窓を付ける
  const body = (w, h, d, x, y, z) => {
    k.box(base, w + 0.024, 0.034, d + 0.024, x, y, z, 0.006); k.box(wall, w, h, d, x, y, z, 0.01);
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(trim, 0.022, h - 0.034, 0.022, x + a * (w / 2 - 0.007), y + 0.034, z + b * (d / 2 - 0.007), 0.004);
    if (h > 0.4) k.box(trim, w + 0.012, 0.014, d + 0.012, x, y + h * 0.5, z, 0.003);
    const n = w > 0.34 ? 2 : 1; for (let f = 0; f < (h > 0.4 ? 2 : 1); f++) for (let i = 0; i < n; i++) win(0.1, 0.09, x + (i - (n - 1) / 2) * w * 0.46, y + (h > 0.4 ? h * (0.27 + f * 0.5) : h * 0.56), z - d / 2, 3);
  };
  const gable = (w, d, h, x, y, z, alongX = true) => { // 棟が X 方向（正面に軒）か、Z 方向（正面に妻）
    const a = alongX ? [d, w] : [w, d], ry = alongX ? Math.PI / 2 : 0;
    gableWall(k, a[0] - 0.012, a[1] - 0.012, h * 0.9, x, y - 0.004, z, wall, ry); gableRoof(k, a[0] + 0.1, a[1] + 0.09, h, x, y - 0.02, z, roof, { ry });
  };
  const hip = (w, d, h, x, y, z) => hipRoof(k, w + 0.13, d + 0.13, h, x, y - 0.012, z, roof);
  // 片流れ屋根：手前が高く、奥へ下がる。金属板のはぜと、木の軒先
  const shed = (w, d, hi, lo, x, y, z) => {
    const s = new THREE.Shape(); s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(d / 2, lo); s.lineTo(-d / 2, hi); s.closePath();
    k.add(new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2), wall, x, y, z, Math.PI / 2);
    k.box(base, w + 0.024, 0.034, d + 0.024, x, y, z, 0.006);
    for (const a of [-1, 1]) { k.box(trim, 0.022, hi - 0.04, 0.022, x + a * (w / 2 - 0.007), y + 0.034, z + d / 2 - 0.007, 0.004); k.box(trim, 0.022, lo - 0.05, 0.022, x + a * (w / 2 - 0.007), y + 0.034, z - d / 2 + 0.007, 0.004); }
    const a = Math.atan2(hi - lo, d), len = Math.hypot(d, hi - lo) + 0.15;
    k.at(x, y + (hi + lo) / 2 + 0.018, z, 0, () => {
      k.box(roof, w + 0.12, 0.03, len, 0, -0.015, 0, 0.007, 0, -a); k.box(WOOD, w + 0.1, 0.014, len - 0.03, 0, -0.03, 0, 0.003, 0, -a);
      const n = Math.round((w + 0.1) / 0.062); for (let i = 0; i <= n; i++) k.add(new THREE.BoxGeometry(0.007, 0.01, len - 0.004), mix(roof, '#ffffff', 0.12), ((i / n) - 0.5) * (w + 0.108), 0.0195 * Math.cos(a), 0.0195 * Math.sin(-a) * -1, 0, -a);
      for (const s of [-1, 1]) k.box(FRAME, w + 0.13, 0.042, 0.012, 0, s * Math.sin(a) * len / 2 - 0.022, s * Math.cos(a) * len / 2, 0.003);
    });
    const n = w > 0.34 ? 2 : 1; for (let i = 0; i < n; i++) win(0.1, 0.08, x + (i - (n - 1) / 2) * w * 0.46, y + lo * 0.6, z - d / 2, 3);
  };
  const hedge = (x0, z0, x1, z1, h = 0.075) => { // 生け垣：刈りこんだ葉のかたまりを並べる
    const l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(l / 0.062)); k.box(mix(HEDGE, '#2e5a2c', 0.4), Math.abs(x1 - x0) + 0.036, h * 0.7, Math.abs(z1 - z0) + 0.036, (x0 + x1) / 2, 0, (z0 + z1) / 2, 0.012);
    for (let i = 0; i <= n; i++) k.ball(i % 3 ? HEDGE : mix(HEDGE, '#8cc067', 0.35), 0.038, x0 + (x1 - x0) * i / n, h * 0.62, z0 + (z1 - z0) * i / n, h / 0.072, 1, 1, 1);
  };
  const car = (x, z, c, ry = 0) => k.at(x, 0, z, ry, () => { k.box(c, 0.1, 0.05, 0.19, 0, 0.022, 0, 0.018); k.box('#3c4a57', 0.084, 0.036, 0.1, 0, 0.066, -0.008, 0.012); k.box(c, 0.078, 0.008, 0.07, 0, 0.1, -0.008, 0.003); for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(new THREE.CylinderGeometry(0.02, 0.02, 0.016, 10), '#2a2e33', a * 0.046, 0.02, b * 0.056, 0, 0, Math.PI / 2); for (const a of [-1, 1]) k.box('#fff4cf', 0.018, 0.012, 0.004, a * 0.032, 0.042, 0.096); });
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
      k.box('#a9835c', 0.2, 0.19, 0.18, 0.36, 0, -0.34, 0.008); gableRoof(k, 0.25, 0.23, 0.09, 0.36, 0.185, -0.34, mix(roof, '#777777', 0.3), { plain: true });
      k.box(CONC, 0.28, 0.012, 0.4, 0.31, 0, 0.25, 0.003); car(0.25, 0.26, '#f0efe9'); car(0.38, 0.26, '#5a9a68');
      garden(-0.27, 0.38, 0.32, 2); garden(0.02, 0.34, 0.2, 4); hedge(-E, -0.2, -E, 0.3, 0.07); tree(LEAF, -0.42, -0.4, 0.12);
    }
  } else { // 鎌倉山：石垣で段を作り、正面の大きな窓とデッキ
    const terrace = (w, h, d, x, z) => { // 石垣：大きさのちがう石を積む
      k.box(mix(STONE, '#6d675b', 0.35), w - 0.012, h, d - 0.012, x, 0, z, 0.01); k.box('#a9cf80', w - 0.03, 0.01, d - 0.03, x, h - 0.002, z, 0.003);
      const rows = Math.max(2, Math.round(h / 0.045)), hh = h / rows, face = (len, put) => { for (let r = 0; r < rows; r++) { let u = -len / 2, i = r; while (u < len / 2 - 0.01) { const l = Math.min(len / 2 - u, 0.075 + ((i * 7 + r * 5) % 4) * 0.016); put(u + l / 2, l, r, [STONE, '#c9c2b3', '#a9a191', '#beb5a2'][(i * 3 + r) % 4]); u += l; i++; } } };
      face(w, (u, l, r, c) => { for (const s of [-1, 1]) k.box(c, l - 0.006, hh - 0.005, 0.02, x + u, r * hh, z + s * (d / 2 - 0.006), 0.005); }); face(d, (u, l, r, c) => { for (const s of [-1, 1]) k.box(c, 0.02, hh - 0.005, l - 0.006, x + s * (w / 2 - 0.006), r * hh, z + u, 0.005); });
    };
    const rail = (w, x, y, z) => railK(k, [x - w / 2, z], [x + w / 2, z], y, 0.075, { pitch: 0.05 });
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
  // 持ち主の色の旗（敷地の左手前）
  flagParts(k, flag, -E + 0.02, 0, E - 0.06, 0.34);
  return k.build();
}

let sharedMat = null;
export const kitMaterial = () => (sharedMat = sharedMat || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.74 }));
export function makeHouse(regionId, gradeId, wall, roof, flag) {
  const m = new THREE.Mesh(houseGeometry(regionId, gradeId, wall, roof, flag), kitMaterial());
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
