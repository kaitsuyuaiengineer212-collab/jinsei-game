/*
 * 最初から地図にある物件：大船のマンション（1棟・8住戸）と、海沿い・鎌倉山の別荘（2棟ずつ）。すべて本作独自の造形。
 *   ・購入のたびに建てるのではなく、いつも同じ建物がある。買った人の色の旗だけを、決まった場所に立てる
 *   ・正面は +Z。anchor … 旗の根元（建物の座標）／view … カメラが寄るときの見る点・距離・俯角
 */
import * as THREE from 'three';
import { Kit, PAL, mix, win, door, rail, steps, gableRoof, gableWall, hipRoof, gardenTree } from './kit.js';
import { flagParts, kitMaterial } from './house.js';

const F0 = 0.27, FH = 0.225; // 1階の高さ・階の高さ
export const ESTATE = {
  condo: { hx: 0.96, hz: 0.68, top: 1.42 },
  'coast-0': { hx: 0.76, hz: 0.6, top: 0.72, anchor: [0.52, 0.055, 0.42], look: [0, 0.3, 0] }, 'coast-1': { hx: 0.76, hz: 0.6, top: 0.84, anchor: [-0.56, 0.055, 0.44], look: [0, 0.32, 0] },
  'hill-0': { hx: 0.76, hz: 0.62, top: 0.95, anchor: [0.56, 0.14, 0.43], look: [0, 0.36, 0] }, 'hill-1': { hx: 0.76, hz: 0.62, top: 0.82, anchor: [-0.58, 0.02, 0.5], look: [0, 0.32, 0] }
};
// 住戸ごとの旗の場所：バルコニーの外側の角（1階おき・左右で重ならない）
export const condoAnchor = (n) => { const f = n >> 1, s = n % 2 ? 1 : -1; return [s * 0.6, F0 + f * FH + 0.03, 0.44]; };
export const estateSpec = (id) => { const [t, n] = id.split('-'); if (t !== 'condo') return ESTATE[id]; const a = condoAnchor(+n || 0); return Object.assign({ anchor: a, look: [a[0] * 0.6, a[1] + 0.05, 0.2] }, ESTATE.condo); };

function condo(k) {
  const W = 1.5, D = 0.62, H = F0 + FH * 4, wall = '#f3ead9', acc = '#b9694b', cream = '#fbf7ec', slab = '#e4dccb';
  // 敷地：石敷きの前庭・植え込み
  k.box('#cfc9bb', 1.86, 0.03, 1.3, 0, -0.012, 0, 0.01); k.box('#e2dccd', 0.42, 0.012, 0.5, 0, 0.016, 0.4, 0.004);
  for (let i = 0; i < 5; i++) k.box(i % 2 ? '#d3ccbc' : '#eae4d6', 0.4, 0.006, 0.09, 0, 0.026, 0.2 + i * 0.1, 0.002);
  // 本体：左右の住戸棟と、中央の階段・エレベーター棟
  k.box(mix(wall, '#6f6a62', 0.45), W + 0.02, 0.05, D + 0.02, 0, 0, -0.06, 0.008);
  for (const s of [-1, 1]) k.box(wall, 0.62, H, D, s * 0.44, 0, -0.06, 0.014);
  k.box(acc, 0.3, H + 0.16, D + 0.05, 0, 0, -0.06, 0.012);
  for (let i = 0; i < 24; i++) k.add(new THREE.BoxGeometry(0.302, 0.004, D + 0.052), mix(acc, '#e8b89c', 0.35), 0, 0.31 + i * 0.044, -0.06); // れんがの目地
  for (let f = 0; f < 4; f++) { win(k, 0.12, 0.13, 0, F0 + f * FH + 0.12, D / 2 - 0.034, 0, { n: 1 }); win(k, 0.12, 0.1, 0, F0 + f * FH + 0.12, -D / 2 - 0.086, 3); }
  // 1階：玄関とひさし、ガラスのロビー、店のような大窓
  k.box(PAL.glass, 0.2, 0.19, 0.03, 0, 0.02, D / 2 - 0.036, 0.004); for (const x of [-0.1, 0, 0.1]) k.box(PAL.frame, 0.01, 0.2, 0.036, x, 0.02, D / 2 - 0.034); k.box(PAL.frame, 0.22, 0.012, 0.038, 0, 0.21, D / 2 - 0.034);
  k.box(cream, 0.4, 0.024, 0.2, 0, 0.225, D / 2 + 0.05, 0.006); for (const x of [-0.17, 0.17]) k.cyl(PAL.metal, 0.009, 0.009, 0.21, x, 0.016, D / 2 + 0.13, 8);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) win(k, 0.14, 0.14, s * (0.24 + i * 0.185), 0.135, D / 2 - 0.06, 0, { n: 1, noSill: true });
  for (let f = 0; f < 4; f++) for (const s of [-1, 1]) {
    const y = F0 + f * FH, x = s * 0.44, zf = D / 2 - 0.06;
    // 掃き出し窓・小窓・換気口
    win(k, 0.26, 0.155, x + s * 0.05, y + 0.098, zf, 0, { n: 3, noSill: true }); win(k, 0.09, 0.09, x - s * 0.2, y + 0.125, zf, 0);
    // バルコニー：床・ガラスの手すり・隔て板・室外機・鉢植え
    k.box(slab, 0.6, 0.022, 0.2, x, y - 0.012, zf + 0.1, 0.005); k.box(cream, 0.6, 0.016, 0.014, x, y + 0.074, zf + 0.194, 0.003);
    k.box('#a9cbd6', 0.584, 0.058, 0.007, x, y + 0.012, zf + 0.194); for (let i = 0; i < 5; i++) k.box(PAL.frame, 0.009, 0.072, 0.011, x - 0.29 + i * 0.145, y + 0.006, zf + 0.194);
    for (const e of [-1, 1]) { k.box(slab, 0.012, 0.084, 0.196, x + e * 0.298, y + 0.004, zf + 0.1, 0.003); }
    k.box('#eceae2', 0.06, 0.045, 0.03, x - s * 0.22, y + 0.01, zf + 0.03, 0.005); k.cyl('#8f979b', 0.016, 0.016, 0.004, x - s * 0.22, y + 0.03, zf + 0.047, 10, Math.PI / 2);
    if ((f + (s > 0 ? 1 : 0)) % 2) { k.cyl('#b06a48', 0.012, 0.016, 0.022, x + s * 0.2, y + 0.01, zf + 0.15, 8); k.ball('#5f9e4e', 0.024, x + s * 0.2, y + 0.045, zf + 0.15, 1.1, 1, 1, 1); } else { k.box(['#f7f3ea', '#cfe0ea'][f % 2], 0.09, 0.05, 0.004, x + s * 0.14, y + 0.09, zf + 0.13); k.bar(PAL.metal, [x + s * 0.06, y + 0.142, zf + 0.13], [x + s * 0.24, y + 0.142, zf + 0.13], 0.005); }
    k.box(slab, 0.63, 0.012, D + 0.012, x, y - 0.012, -0.06, 0.003); // 階の境
    // 側面の窓・背面の共用廊下と玄関
    for (const z of [-0.2, 0.06]) win(k, 0.08, 0.1, s * 0.75, y + 0.12, z, s > 0 ? 1 : 2);
    k.box(slab, 0.6, 0.02, 0.13, x, y - 0.012, -D / 2 - 0.12, 0.004); rail(k, [x - 0.3, -D / 2 - 0.18], [x + 0.3, -D / 2 - 0.18], y + 0.008, 0.075, { top: cream, post: '#cfd3cf', pitch: 0.05 });
    door(k, x + s * 0.1, y + 0.006, -D / 2 - 0.062, { ry: Math.PI, w: 0.075, h: 0.15, color: '#5f7f8c' }); win(k, 0.1, 0.07, x - s * 0.12, y + 0.13, -D / 2 - 0.06, 3);
  }
  // 屋上：笠木・塔屋・貯水槽・太陽光パネル・植栽
  for (const s of [-1, 1]) {
    k.box('#c9cbc4', 0.6, 0.012, D - 0.03, s * 0.44, H, -0.06, 0.003); for (const z of [D / 2 - 0.07, -D / 2 - 0.05]) k.box(cream, 0.64, 0.05, 0.024, s * 0.44, H - 0.006, z, 0.005); k.box(cream, 0.024, 0.05, D, s * 0.742, H - 0.006, -0.06, 0.005);
  }
  k.box(cream, 0.34, 0.026, D + 0.09, 0, H + 0.155, -0.06, 0.006);
  for (let i = 0; i < 3; i++) k.box('#2f4d72', 0.13, 0.008, 0.17, 0.28 + i * 0.145, H + 0.05, -0.05, 0.002, 0, 0.32); for (let i = 0; i < 3; i++) k.box('#dfe3e2', 0.12, 0.034, 0.02, 0.28 + i * 0.145, H + 0.01, -0.11, 0.003);
  k.cyl('#dfe5e6', 0.075, 0.075, 0.1, -0.56, H + 0.035, -0.18, 16); k.cyl('#c3cccd', 0.078, 0.03, 0.02, -0.56, H + 0.135, -0.18, 16); k.box('#8fbf6a', 0.3, 0.02, 0.2, -0.38, H + 0.008, 0.06, 0.004); for (const [x, z] of [[-0.48, 0.06], [-0.36, 0.1], [-0.28, 0.02]]) k.ball('#5f9e4e', 0.034, x, H + 0.045, z, 0.9, 1, 1, 1);
  // 庭と駐輪場
  for (const s of [-1, 1]) { k.box('#8a6a4a', 0.56, 0.03, 0.1, s * 0.58, 0.01, 0.56, 0.006); for (let i = 0; i < 7; i++) k.ball(i % 3 === 1 ? '#e58fa8' : i % 2 ? '#5d9a4c' : '#6aa654', 0.04, s * 0.58 + (i - 3) * 0.08, 0.055, 0.56 + (i % 2) * 0.012, 0.9, 1, 1, 1); }
  gardenTree(k, 'round', 0.86, 0.42, 0.13, '#5f9e4e', 0.01, 5); gardenTree(k, 'round', -0.86, 0.38, 0.14, '#69a657', 0.01, 9); gardenTree(k, 'round', 0.86, -0.42, 0.12, '#5a9a4c', 0.01, 12);
}

const parasol = (k, x, z, c, y) => { k.cyl('#f4f1e8', 0.006, 0.006, 0.2, x, y, z, 6); k.add(new THREE.ConeGeometry(0.11, 0.05, 10), c, x, y + 0.21, z); k.add(new THREE.ConeGeometry(0.112, 0.018, 10), '#ffffff', x, y + 0.19, z); };
const lounger = (k, x, z, c, y, ry = 0) => k.at(x, y, z, ry, () => { k.box(PAL.wood, 0.05, 0.02, 0.15, 0, 0, 0, 0.004); k.box(c, 0.046, 0.012, 0.1, 0, 0.02, 0.022, 0.004); k.box(c, 0.046, 0.012, 0.06, 0, 0.034, -0.05, 0.004, 0, 0.6); });
const deck = (k, w, d, x, y, z, h = 0.03) => { k.box('#8a6442', w, h, d, x, y - h, z, 0.004); const n = Math.round(d / 0.034); for (let i = 0; i < n; i++) k.box(i % 2 ? '#c79a68' : '#bb8d5c', w - 0.006, 0.006, d / n - 0.004, x, y - 0.002, z - d / 2 + (i + 0.5) * d / n); };
const palm = (k, x, z, s, y = 0) => {
  k.at(x, y, z, x * 9, () => {
    for (let i = 0; i < 6; i++) k.cyl(i % 2 ? '#a08462' : '#8c7252', 0.017 * s * (1 - i * 0.07), 0.015 * s * (1 - i * 0.07), 0.085 * s, 0.006 * i * i * s * 0.5, i * 0.08 * s, 0, 7, 0, -0.05 * i);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, c = i % 2 ? '#5aa04c' : '#4a8a42', q = (u, o) => { const r = 0.27 * s * u, w = 0.036 * s * Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.12)) * o; return [0.09 * s + Math.cos(a) * r - Math.sin(a) * w, 0.49 * s + 0.09 * s * Math.sin(u * 2.5) - 0.13 * s * u * u - Math.abs(o) * 0.012 * s, Math.sin(a) * r + Math.cos(a) * w]; }; const rows = [0, 0.25, 0.5, 0.75, 1].map((u) => [q(u, -1), q(u, 0), q(u, 1)]); k.sheet(c, rows); k.sheet(mix(c, '#2e5a2c', 0.4), rows, true); }
    k.ball('#8a5f3a', 0.02 * s, 0.09 * s, 0.475 * s, 0.012, 1, 1, 1, 1);
  });
};
const plot = (k, c = '#d9d0ba') => { k.box(mix(c, '#7d766a', 0.35), 1.5, 0.3, 1.18, 0, -0.29, 0, 0.012); k.box('#a9cf80', 1.46, 0.012, 1.14, 0, 0.008, 0, 0.004); };

function coast0(k) { // 白いテラスの別荘：重なる白い箱と、海に向いた大きなガラス・プール
  plot(k); const W = '#fbfaf4', S = '#e9e4d6', y = 0.05;
  deck(k, 1.42, 0.52, 0, y, 0.3);
  k.box(S, 1.06, 0.03, 0.56, -0.12, 0.02, -0.24, 0.006); k.box(W, 1.02, 0.25, 0.5, -0.12, y, -0.24, 0.014);
  k.box(W, 0.66, 0.23, 0.42, 0.06, y + 0.27, -0.26, 0.014);
  for (const [w, x, z, t] of [[1.16, -0.12, -0.2, 0.25], [0.8, 0.06, -0.2, 0.5]]) { k.box(W, w, 0.03, t < 0.3 ? 0.66 : 0.6, x, y + t, z, 0.008); k.box('#cfd4d0', w - 0.06, 0.006, t < 0.3 ? 0.58 : 0.52, x, y + t + 0.028, z); }
  win(k, 0.62, 0.17, -0.26, y + 0.11, 0.01, 0, { n: 4, noSill: true }); win(k, 0.22, 0.17, 0.22, y + 0.11, 0.01, 0, { n: 1, noSill: true }); win(k, 0.5, 0.15, 0.06, y + 0.39, -0.05, 0, { n: 3, noSill: true });
  win(k, 0.2, 0.12, 0.39, y + 0.13, -0.24, 1); win(k, 0.18, 0.1, 0.39, y + 0.39, -0.26, 1); win(k, 0.2, 0.12, -0.63, y + 0.13, -0.24, 2); win(k, 0.18, 0.1, -0.27, y + 0.39, -0.26, 2); for (const x of [-0.42, 0.0]) win(k, 0.12, 0.1, x, y + 0.14, -0.49, 3); win(k, 0.2, 0.09, 0.1, y + 0.39, -0.47, 3); door(k, 0.26, y, -0.492, { ry: Math.PI, color: '#7a94a0' });
  k.box('#bb8d5c', 0.03, 0.25, 0.02, 0.06, y, 0.014, 0.003); for (let i = 0; i < 4; i++) k.box('#bb8d5c', 0.018, 0.25, 0.05, 0.42 + i * 0.03, y, -0.02, 0.003); // 木の格子
  rail(k, [-0.66, 0.11], [-0.3, 0.11], y + 0.28, 0.07, { panel: '#b7d5de', top: PAL.frame }); rail(k, [-0.66, 0.11], [-0.66, -0.5], y + 0.28, 0.07, { panel: '#b7d5de', top: PAL.frame }); lounger(k, -0.5, -0.1, '#f2c14e', y + 0.285, 0.5);
  // プール・パラソル・外の階段
  k.box('#eef0ea', 0.56, 0.022, 0.28, -0.3, y - 0.004, 0.36, 0.006); k.box('#54b7cc', 0.5, 0.006, 0.22, -0.3, y + 0.015, 0.36); for (const x of [-0.42, -0.3, -0.18]) k.box('#8fd6e2', 0.05, 0.002, 0.012, x, y + 0.021, 0.33 + (x + 0.3) * 0.2);
  parasol(k, 0.2, 0.34, '#e8574a', y); lounger(k, 0.12, 0.36, '#ffffff', y); lounger(k, 0.28, 0.36, '#ffffff', y);
  steps(k, '#d9cfb8', 0.24, 0.52, 0.0, 0.62, y, 0.54, 2, { base: -0.2 });
  palm(k, 0.62, -0.02, 0.8, 0.02); palm(k, -0.68, -0.42, 0.7, 0.02); for (const [x, z] of [[0.56, -0.34], [0.64, -0.46], [0.48, -0.46]]) gardenTree(k, 'bush', x, z, 0.06, '#5fa05a', 0.01, x * 30);
  for (const x of [-0.66, 0.66]) k.ball('#f0a9b8', 0.03, x, 0.05, 0.5, 0.9, 1, 1, 1);
}
function coast1(k) { // 青い屋根の別荘：白い板張り・青い切妻屋根・海側のバルコニーと東屋
  plot(k); const W = '#fdfbf5', B = '#3f7fa6', y = 0.05;
  deck(k, 1.36, 0.44, 0.02, y, 0.33);
  const clap = (w, h, d, x, y0, z) => { k.box('#cfd3ce', w + 0.024, 0.036, d + 0.024, x, y0 - 0.03, z, 0.005); k.box(W, w, h, d, x, y0, z, 0.008); const n = Math.round(h / 0.034); for (let i = 1; i < n; i++) k.add(new THREE.BoxGeometry(w + 0.004, 0.004, d + 0.004), '#dfe2da', x, y0 + i * h / n, z); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box('#ffffff', 0.022, h, 0.022, x + a * (w / 2 - 0.006), y0, z + b * (d / 2 - 0.006), 0.003); };
  clap(0.62, 0.47, 0.5, 0.14, y, -0.2); gableWall(k, 0.61, 0.49, 0.2, 0.14, y + 0.466, -0.2, W); gableRoof(k, 0.76, 0.64, 0.235, 0.14, y + 0.44, -0.18, B, { trim: '#ffffff' });
  clap(0.46, 0.24, 0.4, -0.38, y, -0.24); gableWall(k, 0.39, 0.45, 0.15, -0.38, y + 0.236, -0.24, W, Math.PI / 2); gableRoof(k, 0.5, 0.52, 0.17, -0.4, y + 0.22, -0.24, B, { trim: '#ffffff', ry: Math.PI / 2 });
  win(k, 0.36, 0.17, 0.12, y + 0.105, 0.05, 0, { n: 2, noSill: true }); door(k, 0.37, y, 0.052, { color: '#2f6d92' }); win(k, 0.3, 0.16, 0.14, y + 0.36, 0.05, 0, { n: 2, noSill: true }); win(k, 0.1, 0.09, 0.14, y + 0.56, 0.048, 0, { n: 1 }); win(k, 0.24, 0.12, -0.38, y + 0.13, -0.04, 0);
  for (const f of [0.14, 0.37]) { win(k, 0.12, 0.11, 0.45, y + f, -0.12, 1); win(k, 0.12, 0.11, 0.45, y + f, -0.32, 1); win(k, 0.12, 0.1, 0.06, y + f, -0.45, 3); win(k, 0.12, 0.1, 0.26, y + f, -0.45, 3); } win(k, 0.14, 0.1, -0.61, y + 0.13, -0.24, 2); win(k, 0.14, 0.1, -0.38, y + 0.13, -0.44, 3);
  // 2階のバルコニー（柱で支える）
  k.box('#e9e6dc', 0.66, 0.022, 0.19, 0.14, y + 0.252, 0.14, 0.004); rail(k, [-0.18, 0.225], [0.46, 0.225], y + 0.274, 0.075, { top: '#ffffff' }); for (const x of [-0.18, 0.46]) { rail(k, [x, 0.06], [x, 0.225], y + 0.274, 0.075, { top: '#ffffff' }); k.box('#ffffff', 0.022, 0.25, 0.022, x, y, 0.22, 0.003); }
  // つた棚の東屋・サーフボード・外シャワー
  for (const a of [-0.24, 0.24]) for (const b of [-0.09, 0.09]) k.box('#ffffff', 0.018, 0.2, 0.018, -0.38 + a, y, 0.27 + b, 0.003); for (const b of [-0.09, 0.09]) k.box('#ffffff', 0.54, 0.018, 0.02, -0.38, y + 0.2, 0.27 + b, 0.003); for (let i = 0; i < 7; i++) k.box('#f4f2ea', 0.014, 0.014, 0.26, -0.62 + i * 0.08, y + 0.216, 0.27); for (const [x, z] of [[-0.6, 0.2], [-0.5, 0.33], [-0.42, 0.22]]) k.ball('#6aa654', 0.045, x, y + 0.24, z, 0.5, 1, 1, 1);
  k.box(PAL.wood, 0.16, 0.012, 0.09, -0.36, y + 0.075, 0.27, 0.004); k.cyl(PAL.wood, 0.01, 0.01, 0.075, -0.36, y, 0.27, 6); for (const x of [-0.49, -0.23]) k.box('#3f7fa6', 0.045, 0.05, 0.05, x, y, 0.27, 0.006);
  for (const [i, c] of ['#ff9f7a', '#f7d774', '#5fb8c9'].entries()) k.add(new THREE.SphereGeometry(1, 12, 8).scale(0.024, 0.12, 0.008), c, 0.52 + i * 0.045, y + 0.12, 0.09, 0.3, -0.16);
  steps(k, '#d9cfb8', 0.24, 0.3, 0.0, 0.62, y, 0.55, 2, { base: -0.2 }); lounger(k, 0.58, 0.36, '#cfe6ee', y, -0.2); palm(k, 0.66, -0.4, 0.85, 0.02); palm(k, -0.66, 0.06, 0.62, 0.02);
  for (let i = 0; i < 8; i++) k.ball(['#f0a9b8', '#fff2a8', '#ffffff', '#8fa6e8'][i % 4], 0.018, -0.2 + i * 0.05, 0.035, -0.53, 1, 1, 1, 1);
}
const stoneWall = (k, w, h, d, x, y, z) => { // 野石積み
  k.box('#8f887a', w - 0.014, h, d - 0.014, x, y, z, 0.006); const C = ['#b9b1a1', '#cbc4b5', '#a49c8c', '#beb6a4', '#d2c9b6'], rows = Math.max(2, Math.round(h / 0.046)), hh = h / rows;
  const run = (len, fn) => { for (let r = 0; r < rows; r++) { let u = -len / 2, i = r * 3; while (u < len / 2 - 0.008) { let l = 0.06 + ((i * 7 + r * 11) % 5) * 0.014; if (len / 2 - u - l < 0.04) l = len / 2 - u; fn(u + l / 2, l, r, C[(i * 3 + r * 2) % 5]); u += l; i++; } } };
  run(w, (u, l, r, c) => { for (const s of [-1, 1]) k.box(c, l - 0.006, hh - 0.005, 0.024, x + u, y + r * hh, z + s * (d / 2 - 0.007), 0); }); run(d, (u, l, r, c) => { for (const s of [-1, 1]) k.box(c, 0.024, hh - 0.005, l - 0.006, x + s * (w / 2 - 0.007), y + r * hh, z + u, 0); });
};
function hill0(k) { // 大窓の山荘：急な切妻の木の家。正面いっぱいの三角の大窓と、張り出した広いテラス
  plot(k, '#b9b1a1'); const wood = '#a97b52', dark = '#6f4c31', R = '#3f5a48', y = 0.14;
  stoneWall(k, 1.36, y - 0.02, 0.98, 0, 0, -0.04); deck(k, 1.4, 0.44, 0, y, 0.28, 0.026); k.box('#a9cf80', 1.3, 0.008, 0.5, 0, y - 0.022, -0.26);
  const log = (w, h, d, x, y0, z) => { k.box(wood, w, h, d, x, y0, z, 0.01); const n = Math.round(h / 0.04); for (let i = 1; i < n; i++) k.add(new THREE.BoxGeometry(w + 0.005, 0.005, d + 0.005), dark, x, y0 + i * h / n, z); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(dark, 0.03, h, 0.03, x + a * (w / 2 - 0.006), y0, z + b * (d / 2 - 0.006), 0.004); };
  log(0.7, 0.27, 0.56, -0.08, y, -0.22); gableWall(k, 0.69, 0.54, 0.4, -0.08, y + 0.268, -0.22, wood); gableRoof(k, 0.9, 0.74, 0.47, -0.08, y + 0.2, -0.19, R, { trim: dark, gutter: dark });
  // 三角の大窓
  const zf = 0.064, tri = [[-0.29, 0.26], [0.29, 0.26], [0, 0.58]]; k.tris('#7fb0c8', [tri.map(([a, b]) => [a - 0.08, y + b, zf])]); k.box('#86b8ce', 0.58, 0.2, 0.01, -0.08, y + 0.05, zf - 0.006); for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) k.bar('#f4ead6', [tri[a][0] - 0.08, y + tri[a][1], zf + 0.004], [tri[b][0] - 0.08, y + tri[b][1], zf + 0.004], 0.016, 0.016);
  for (const x of [-0.29, -0.145, 0, 0.145, 0.29]) k.box('#f4ead6', 0.012, 0.21 + (0.29 - Math.abs(x)) * 1.08, 0.016, x - 0.08, y + 0.048, zf + 0.002); k.box('#f4ead6', 0.6, 0.014, 0.018, -0.08, y + 0.04, zf + 0.002);
  // 低い翼・玄関・石の煙突
  log(0.36, 0.23, 0.4, 0.44, y, -0.26); hipRoof(k, 0.5, 0.52, 0.14, 0.45, y + 0.22, -0.26, R); door(k, 0.42, y, -0.058, { color: '#4a6a55' }); win(k, 0.08, 0.08, 0.55, y + 0.14, -0.06, 0); win(k, 0.12, 0.09, 0.62, y + 0.13, -0.26, 1); win(k, 0.12, 0.1, -0.43, y + 0.14, -0.12, 2); win(k, 0.12, 0.1, -0.43, y + 0.14, -0.34, 2); for (const x of [-0.24, 0.06]) win(k, 0.12, 0.1, x, y + 0.14, -0.5, 3); win(k, 0.12, 0.12, -0.08, y + 0.4, -0.49, 3);
  stoneWall(k, 0.12, 0.72, 0.12, 0.2, y, -0.42); k.box('#8f887a', 0.15, 0.024, 0.15, 0.2, y + 0.72, -0.42, 0.005); k.cyl('#b06a48', 0.024, 0.02, 0.04, 0.2, y + 0.744, -0.42, 10);
  for (const [a, b] of [[[-0.69, 0.49], [0.36, 0.49]], [[-0.69, 0.49], [-0.69, 0.07]], [[0.69, 0.49], [0.69, 0.07]]]) rail(k, a, b, y, 0.08, { top: dark, post: '#c79a68', pitch: 0.055 });
  k.cyl('#7a736a', 0.045, 0.05, 0.03, -0.42, y, 0.3, 10); k.ball('#e8913c', 0.024, -0.42, y + 0.036, 0.3, 1.2, 1, 1, 1); for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.4; k.box(dark, 0.05, 0.035, 0.05, -0.42 + Math.cos(a) * 0.12, y, 0.3 + Math.sin(a) * 0.12, 0.008, a); }
  steps(k, '#c7beac', 0.26, 0.5, 0.0, 0.62, y, 0.49, 4, { base: -0.2 });
  gardenTree(k, 'pine', -0.62, -0.42, 0.17, null, 0.1, 4); gardenTree(k, 'pine', 0.66, -0.52, 0.14, null, 0.02, 8); gardenTree(k, 'cherry', -0.66, 0.54, 0.09, PAL.pink, 0.01, 6); for (const x of [0.18, 0.06, -0.3]) gardenTree(k, 'bush', x, 0.54, 0.05, '#5d9a4c', 0.01, x * 50 + 60);
}
function hill1(k) { // 石積みの山荘：段々の石垣・片流れの大屋根・緑のテラス
  plot(k, '#b9b1a1'); const W = '#ece3d0', R = '#4a4f55', dark = '#6f4c31';
  stoneWall(k, 1.4, 0.1, 1.0, 0, 0, -0.06); stoneWall(k, 1.02, 0.2, 0.62, 0.16, 0, -0.24); k.box('#a9cf80', 1.36, 0.008, 0.96, 0, 0.098, -0.06); k.box('#d5cdbb', 0.98, 0.01, 0.58, 0.16, 0.196, -0.24);
  const y = 0.2; stoneWall(k, 0.34, 0.42, 0.42, -0.12, y, -0.3); k.box(W, 0.58, 0.3, 0.44, 0.34, y, -0.28, 0.01); k.box(mix(W, '#6f6a62', 0.4), 0.6, 0.03, 0.46, 0.34, y, -0.28, 0.004);
  // 片流れの大屋根2枚（木の軒裏・金属板のはぜ）
  const slant = (w, d, x, yy, z, a) => k.at(x, yy, z, 0, () => { k.box(R, w, 0.03, d, 0, 0, 0, 0.006, 0, a); k.box('#a97b52', w - 0.02, 0.014, d - 0.02, 0, -0.018, 0, 0.003, 0, a); const n = Math.round(w / 0.064); for (let i = 0; i <= n; i++) k.add(new THREE.BoxGeometry(0.008, 0.01, d), '#666c73', (i / n - 0.5) * (w - 0.012), 0.015 + 0.018 * Math.cos(a), 0.018 * Math.sin(a), 0, a); for (const s of [-1, 1]) k.box('#f0ead9', w + 0.006, 0.044, 0.012, 0, -0.008 - s * Math.sin(a) * d / 2, s * Math.cos(a) * d / 2, 0.003); });
  const wedge = (w, d, hi, lo, x, yy, z, c) => { const s = new THREE.Shape(); s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(d / 2, lo); s.lineTo(-d / 2, hi); s.closePath(); k.add(new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2), c, x, yy, z, Math.PI / 2); };
  wedge(0.58, 0.44, 0.13, 0.0, 0.34, y + 0.298, -0.28, W); slant(0.72, 0.68, 0.35, y + 0.37, -0.24, -0.285); wedge(0.33, 0.4, 0.09, 0.0, -0.12, y + 0.418, -0.3, '#b9b1a1'); slant(0.46, 0.58, -0.13, y + 0.47, -0.27, -0.22);
  win(k, 0.42, 0.24, 0.34, y + 0.16, -0.06, 0, { n: 3, noSill: true, frame: '#5b4636' }); win(k, 0.36, 0.05, 0.34, y + 0.345, -0.06, 0, { n: 3, noSill: true, frame: '#5b4636' }); door(k, -0.12, y, -0.08, { color: dark }); win(k, 0.18, 0.1, -0.12, y + 0.31, -0.088, 0, { frame: '#5b4636' }); win(k, 0.14, 0.12, 0.63, y + 0.15, -0.28, 1, { frame: '#5b4636' }); win(k, 0.12, 0.12, -0.29, y + 0.24, -0.3, 2, { frame: '#5b4636' }); for (const x of [0.22, 0.46]) win(k, 0.12, 0.1, x, y + 0.15, -0.5, 3, { frame: '#5b4636' });
  // テラス：ガラスの手すり・長いす・石の炉
  rail(k, [-0.33, 0.06], [-0.2, 0.06], y, 0.08, { panel: '#b7d5de', top: dark }); rail(k, [-0.04, 0.06], [0.66, 0.06], y, 0.08, { panel: '#b7d5de', top: dark }); rail(k, [0.66, 0.06], [0.66, -0.06], y, 0.08, { panel: '#b7d5de', top: dark });
  k.box('#e6ddc8', 0.2, 0.05, 0.05, 0.5, y + 0.006, 0.0, 0.01); k.box('#c98257', 0.19, 0.012, 0.046, 0.5, y + 0.054, 0.0, 0.004); steps(k, '#c7beac', 0.15, -0.12, 0.1, 0.24, y, 0.07, 3, { base: 0.05 }); steps(k, '#c7beac', 0.26, -0.3, 0.0, 0.62, 0.1, 0.44, 4, { base: -0.2 });
  for (let i = 0; i < 5; i++) k.box(i % 2 ? '#cfc6b3' : '#bdb4a2', 0.1, 0.01, 0.06, -0.3 + i * 0.045, 0.104, 0.4 - i * 0.035, 0.004, i * 0.3);
  k.cyl('#8f887a', 0.07, 0.075, 0.05, 0.36, 0.1, 0.28, 12); k.cyl('#3a3733', 0.05, 0.05, 0.006, 0.36, 0.147, 0.28, 12); k.ball('#e8913c', 0.024, 0.36, 0.166, 0.28, 1.2, 1, 1, 1); for (const a of [0.3, 1.9, 3.5, 5.0]) k.box('#a97b52', 0.08, 0.035, 0.035, 0.36 + Math.cos(a) * 0.15, 0.1, 0.28 + Math.sin(a) * 0.15, 0.008, -a + Math.PI / 2);
  gardenTree(k, 'pine', -0.56, -0.38, 0.18, null, 0.09, 7); gardenTree(k, 'round', 0.62, 0.32, 0.1, '#7fb65c', 0.1, 11); gardenTree(k, 'cherry', -0.6, 0.12, 0.1, PAL.pink, 0.1, 13); for (const [x, z] of [[0.1, 0.38], [0.02, 0.36], [0.56, 0.42], [-0.46, -0.12]]) gardenTree(k, 'bush', x, z, 0.05, '#5d9a4c', 0.09, x * 40 + 50);
}

const BUILD = { condo, 'coast-0': coast0, 'coast-1': coast1, 'hill-0': hill0, 'hill-1': hill1 }, cache = new Map();
export function estateGeometry(id) {
  const key = id.startsWith('condo') ? 'condo' : id;
  if (!cache.has(key)) { const k = new Kit(); BUILD[key](k); cache.set(key, k.build()); }
  return cache.get(key);
}
// 旗（持ち主の色）。根元が原点。マンションの旗は、手すりから外へ傾ける
export function makeFlag(id, color) {
  const k = new Kit(), c = id.startsWith('condo'); flagParts(k, color, 0, 0, 0, c ? 0.2 : 0.42, 0, c ? 0.86 : 1.35);
  const m = new THREE.Mesh(k.build(), kitMaterial()); m.castShadow = true; if (c) m.rotation.x = 0.32;
  return m;
}
// プレビュー用：建物＋自分の色の旗
export function makeEstate(id, color) {
  const g = new THREE.Group(), m = new THREE.Mesh(estateGeometry(id), kitMaterial()), f = makeFlag(id, color); m.castShadow = m.receiveShadow = true; f.position.set(...estateSpec(id).anchor); g.add(m, f);
  g.userData.dispose = () => f.geometry.dispose();
  return g;
}
