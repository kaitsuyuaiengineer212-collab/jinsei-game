/*
 * 街の建物（住宅・店・中層ビル・車）。地域ごとの色と形の組み合わせから、数種類ずつの完成した模型を作って並べる。
 * 正面は +Z、y=0 が床。四方とも窓・樋・室外機などを持ち、どの向きから見ても建物として成り立つ
 */
import * as THREE from 'three';
import { Kit, PAL, mix, rail, gableRoof, gableWall, hipRoof } from './kit.js';

// 遠目の窓：枠・奥のガラス・上の明るい映り込み・桟・窓台
function pane(k, w, h, x, y, z, side = 0, n = 1, sill = true) {
  k.at(x, y, z, [0, Math.PI / 2, -Math.PI / 2, Math.PI][side], () => {
    k.box(PAL.frame, w + 0.022, h + 0.022, 0.014, 0, -h / 2 - 0.011, 0.002, 0); k.box(PAL.glass, w, h, 0.018, 0, -h / 2, 0.002, 0); k.box(PAL.glassHi, w, h * 0.26, 0.0188, 0, h * 0.24, 0.002, 0);
    for (let i = 0; i < n; i++) k.box(PAL.frame, 0.008, h, 0.024, ((i + 1) / (n + 1) - 0.5) * w, -h / 2, 0.002, 0); if (sill) k.box('#e6e0d2', w + 0.04, 0.01, 0.034, 0, -h / 2 - 0.02, 0.008, 0);
  });
}
const ac = (k, x, y, z, side = 0) => k.at(x, y, z, [0, Math.PI / 2, -Math.PI / 2, Math.PI][side], () => { k.box('#e9e8e1', 0.07, 0.05, 0.034, 0, 0, 0.02, 0.004); k.cyl('#9aa3a6', 0.018, 0.018, 0.004, -0.01, 0.023, 0.038, 10, Math.PI / 2); });

// 住宅 i … 形の番号／roof … 'gable'|'hip'|'shed'
export function townHouse({ i, w, d, tall, wall, roof, kind }) {
  const k = new Kit(), h = tall ? 0.52 : 0.29, trim = mix(wall, '#ffffff', 0.6), base = mix(wall, '#6f6a62', 0.45), D = d / 2, W = w / 2;
  k.box(base, w + 0.02, 0.036, d + 0.02, 0, 0, 0, 0); k.box(wall, w, h, d, 0, 0, 0, 0.012); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(trim, 0.02, h - 0.036, 0.02, a * (W - 0.005), 0.036, b * (D - 0.005), 0); if (tall) k.box(trim, w + 0.01, 0.012, d + 0.01, 0, 0.27, 0, 0);
  const cap = (cw, cd, x, y, z, rh) => {
    if (kind === 'shed') {
      const a = Math.atan2(0.14, cd), len = Math.hypot(cd, 0.14) + 0.13, s = new THREE.Shape(); s.moveTo(-cd / 2, 0); s.lineTo(cd / 2, 0); s.lineTo(cd / 2, 0.005); s.lineTo(-cd / 2, 0.14); s.closePath(); k.add(new THREE.ExtrudeGeometry(s, { depth: cw, bevelEnabled: false }).translate(0, 0, -cw / 2), wall, x, y, z, Math.PI / 2);
      k.at(x, y + 0.092, z, 0, () => { k.box(roof, cw + 0.12, 0.026, len, 0, -0.013, 0, 0.006, 0, -a); k.box('#a97b52', cw + 0.1, 0.01, len - 0.02, 0, -0.026, 0, 0, 0, -a); const n = Math.round(cw / 0.09); for (let q = 0; q <= n; q++) k.add(new THREE.BoxGeometry(0.008, 0.01, len - 0.004), mix(roof, '#ffffff', 0.14), (q / n - 0.5) * (cw + 0.11), 0.016 * Math.cos(a), 0.016 * Math.sin(a), 0, -a); for (const e of [-1, 1]) k.box(PAL.frame, cw + 0.126, 0.036, 0.01, 0, e * Math.sin(a) * len / 2 - 0.02, e * Math.cos(a) * len / 2, 0); });
    } else if (kind === 'hip') hipRoof(k, cw + 0.13, cd + 0.13, rh * 0.8, x, y - 0.008, z, roof);
    else if (i % 2) { gableWall(k, cd - 0.01, cw - 0.01, rh * 0.9, x, y - 0.003, z, wall, Math.PI / 2); gableRoof(k, cd + 0.11, cw + 0.09, rh, x, y - 0.018, z, roof, { ry: Math.PI / 2 }); }
    else { gableWall(k, cw - 0.01, cd - 0.01, rh * 0.9, x, y - 0.003, z, wall); gableRoof(k, cw + 0.11, cd + 0.09, rh, x, y - 0.018, z, roof); pane(k, 0.07, 0.06, x, y + rh * 0.36, z + cd / 2, 0, 1, false); }
  };
  cap(w, d, 0, h, 0, i % 2 || kind === 'hip' ? d * 0.46 : w * 0.36);
  for (let f = 0; f < (tall ? 2 : 1); f++) {
    const y = 0.17 + f * 0.235; pane(k, 0.13, 0.11, -w * 0.29, y, D, 0); if (f || i % 3) pane(k, 0.13, 0.11, w * 0.29, y, D, 0); for (const x of [-0.27, 0.05, 0.31]) pane(k, 0.09, x === 0.05 ? 0.06 : 0.1, x * w, y + (x === 0.05 ? 0.02 : 0), -D, 3); for (const s of [-1, 1]) pane(k, 0.11, 0.1, s * W, y, (i % 2 ? 0.05 : -0.05), s > 0 ? 1 : 2);
  }
  // 玄関：扉・ひさし・段・ポーチ柱
  const dx = i % 3 ? 0 : w * 0.27; k.box(PAL.frame, 0.108, 0.186, 0.012, dx, 0, D + 0.002, 0); k.box(['#7a5438', '#5d4a3a', '#3f6070'][i % 3], 0.084, 0.17, 0.02, dx, 0, D + 0.002, 0); k.box(PAL.glassHi, 0.018, 0.1, 0.022, dx - 0.022, 0.05, D + 0.002, 0); k.box('#cfc9bb', 0.17, 0.016, 0.1, dx, 0, D + 0.05, 0);
  k.box(roof, 0.21, 0.02, 0.13, dx, 0.206, D + 0.055, 0.004); if (i % 2) for (const s of [-1, 1]) k.box(PAL.frame, 0.013, 0.2, 0.013, dx + s * 0.09, 0.006, D + 0.105, 0);
  // ベランダ・下屋・煙突などで1軒ごとに変える
  if (tall && i % 3 === 1) { k.box('#e7e1d2', w * 0.62, 0.016, 0.12, -w * 0.12, 0.266, D + 0.055, 0); rail(k, [-w * 0.43, D + 0.11], [w * 0.19, D + 0.11], 0.28, 0.066, { top: '#ffffff', panel: '#cfdde0' }); }
  if (i % 4 === 2) { k.box(wall, 0.19, 0.22, d * 0.66, W + 0.08, 0, 0.02, 0.01); pane(k, 0.1, 0.09, W + 0.08, 0.13, 0.02 + d * 0.33, 0); pane(k, 0.12, 0.09, W + 0.175, 0.13, 0.02, 1); if (kind === 'hip') hipRoof(k, 0.28, d * 0.66 + 0.1, 0.07, W + 0.08, 0.212, 0.02, roof); else { const a = 0.32; k.at(W + 0.09, 0.25, 0.02, 0, () => k.box(roof, 0.27, 0.022, d * 0.66 + 0.09, 0, -0.01, 0, 0.005, 0, 0, -a)); } }
  if (i % 4 === 3) { k.box('#a8795c', 0.07, 0.2, 0.07, -w * 0.24, h + 0.04, -d * 0.12, 0.006); k.box('#8a5f46', 0.086, 0.016, 0.086, -w * 0.24, h + 0.235, -d * 0.12, 0); }
  ac(k, -w * 0.12, 0.0, -D, 3); k.cyl('#e9e6dc', 0.006, 0.006, h, -W - 0.006, 0, D - 0.03, 6); k.cyl('#e9e6dc', 0.006, 0.006, h, W + 0.006, 0, -D + 0.03, 6);
  return k;
}
// 店：大きな窓・縞のひさし・看板・2階の窓
export function townShop({ i, w, d, fl, wall, awn, roof }) {
  const k = new Kit(), h = 0.05 + fl * 0.24, D = d / 2, W = w / 2, trim = mix(wall, '#ffffff', 0.6);
  k.box(mix(wall, '#6f6a62', 0.45), w + 0.02, 0.04, d + 0.02, 0, 0, 0, 0); k.box(wall, w, h, d, 0, 0, 0, 0.012); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(trim, 0.024, h, 0.024, a * (W - 0.006), 0, b * (D - 0.006), 0);
  k.box(PAL.frame, w * 0.7, 0.172, 0.014, -w * 0.09, 0.016, D + 0.001, 0); k.box('#e9d9a8', w * 0.67, 0.15, 0.018, -w * 0.09, 0.027, D + 0.001, 0); k.box(PAL.glass, w * 0.67, 0.1, 0.02, -w * 0.09, 0.077, D + 0.001, 0); for (let q = 0; q < 4; q++) k.box(PAL.frame, 0.009, 0.15, 0.026, -w * 0.09 + (q / 3 - 0.5) * w * 0.67, 0.027, D + 0.001, 0); for (let q = 0; q < 5; q++) k.box(['#d9534a', '#f0c24d', '#69a657', '#ffffff', '#5b86b0'][(q + i) % 5], 0.036, 0.03 + (q % 2) * 0.012, 0.012, -w * 0.09 + (q / 5 - 0.4) * w * 0.62, 0.03, D + 0.008, 0);
  k.box(PAL.frame, 0.11, 0.186, 0.012, w * 0.36, 0, D + 0.001, 0); k.box('#6b4630', 0.088, 0.17, 0.018, w * 0.36, 0, D + 0.001, 0); k.box(PAL.glassHi, 0.05, 0.09, 0.02, w * 0.36, 0.06, D + 0.001, 0); k.box('#cfc9bb', w + 0.02, 0.014, 0.1, 0, 0, D + 0.05, 0);
  const n = 8, aw = w * 0.96; for (let q = 0; q < n; q++) { const c = q % 2 ? '#fdfaf2' : awn, x = ((q + 0.5) / n - 0.5) * aw; k.add(new THREE.BoxGeometry(aw / n, 0.01, 0.15), c, x, 0.214, D + 0.068, 0, 0.42, 0, 1); k.box(c, aw / n, 0.022, 0.006, x, 0.166, D + 0.137, 0); }
  k.box(awn, w * 0.82, 0.062, 0.022, 0, 0.248, D + 0.008, 0.004); k.box('#fffaf0', w * 0.5, 0.012, 0.025, -w * 0.05, 0.273, D + 0.008, 0); k.box('#fffaf0', 0.034, 0.034, 0.025, -w * 0.35, 0.262, D + 0.008, 0);
  for (let f = 1; f < fl; f++) { const y = 0.17 + f * 0.24; for (const x of [-0.3, 0, 0.3]) pane(k, w * 0.2, 0.11, x * w, y, D, 0); for (const x of [-0.26, 0.26]) pane(k, w * 0.18, 0.1, x * w, y, -D, 3); for (const s of [-1, 1]) pane(k, 0.13, 0.1, s * W, y, 0, s > 0 ? 1 : 2); }
  for (const s of [-1, 1]) pane(k, 0.12, 0.09, s * W, 0.16, -0.06, s > 0 ? 1 : 2); k.box('#7f8a8e', 0.085, 0.16, 0.014, -w * 0.25, 0, -D - 0.002, 0); ac(k, w * 0.1, 0.0, -D, 3);
  if (roof) { gableWall(k, d - 0.01, w - 0.01, 0.17, 0, h - 0.003, 0, wall, Math.PI / 2); gableRoof(k, d + 0.13, w + 0.08, 0.2, 0, h - 0.02, 0, roof, { ry: Math.PI / 2 }); }
  else { k.box('#b7bab6', w - 0.03, 0.01, d - 0.03, 0, h, 0, 0); for (const e of [-1, 1]) { k.box(trim, w + 0.03, 0.04, 0.026, 0, h - 0.01, e * (D - 0.002), 0.004); k.box(trim, 0.026, 0.04, d + 0.03, e * (W - 0.002), h - 0.01, 0, 0.004); } k.box('#c9ccc9', 0.15, 0.08, 0.12, w * 0.2, h + 0.01, -0.08, 0.006); k.cyl('#9aa3a6', 0.03, 0.03, 0.012, w * 0.2, h + 0.088, -0.08, 12); k.box('#8f979b', 0.08, 0.05, 0.08, -w * 0.22, h + 0.01, -0.1, 0.005); }
  // 袖看板・鉢植え
  if (fl > 1) { k.box(awn, 0.018, 0.16, 0.075, W - 0.03, 0.33, D + 0.045, 0.003); k.box('#fffaf0', 0.02, 0.1, 0.05, W - 0.03, 0.36, D + 0.045, 0); } for (const x of [0.2]) { k.cyl('#b06a48', 0.018, 0.024, 0.036, x * w, 0.012, D + 0.06, 8); k.ball('#5f9e4e', 0.032, x * w, 0.07, D + 0.06, 1.1, 1, 1, 1); }
  return k;
}
// 中層の建物：1階の店・階ごとの窓とバルコニー・屋上の設備・側面と背面の窓・外階段
export function townBlock({ i, w, d, floors, wall, acc, awn }) {
  const k = new Kit(), h = 0.1 + floors * 0.2, D = d / 2, W = w / 2, trim = mix(wall, '#ffffff', 0.55), balcony = i % 2 === 0;
  k.box('#aaa69c', w + 0.03, 0.05, d + 0.03, 0, 0, 0, 0); k.box(wall, w, h, d, 0, 0, 0, 0.014); if (balcony) k.box(acc, w * 0.2, h + 0.05, d + 0.026, w * 0.39, 0, 0, 0.008);
  const cx = balcony ? -w * 0.1 : 0, ww = balcony ? w * 0.76 : w * 0.94;
  k.box(PAL.frame, ww, 0.13, 0.014, cx, 0.012, D + 0.001, 0); k.box('#e9d9a8', ww - 0.03, 0.05, 0.018, cx, 0.02, D + 0.001, 0); k.box(PAL.glass, ww - 0.03, 0.07, 0.018, cx, 0.066, D + 0.001, 0); for (let q = 0; q <= 5; q++) k.box(PAL.frame, 0.01, 0.13, 0.024, cx + (q / 5 - 0.5) * (ww - 0.03), 0.012, D + 0.001, 0); k.box(awn, ww + 0.02, 0.02, 0.1, cx, 0.148, D + 0.045, 0.004); k.box(awn, ww * 0.6, 0.034, 0.02, cx, 0.166, D + 0.02, 0.003);
  for (let f = 1; f < floors + 0; f++) {
    const y = 0.17 + f * 0.2; k.box(trim, w + 0.012, 0.012, d + 0.012, 0, y - 0.075, 0, 0);
    if (balcony) { k.box(PAL.frame, ww - 0.02, 0.11, 0.012, cx, y - 0.056, D, 0); for (let q = 0; q < 4; q++) { const x = cx + ((q + 0.5) / 4 - 0.5) * (ww - 0.04); k.box(PAL.glass, (ww - 0.04) / 4 - 0.02, 0.096, 0.016, x, y - 0.05, D, 0); k.box(PAL.glassHi, (ww - 0.04) / 4 - 0.02, 0.024, 0.0168, x, y + 0.022, D, 0); } k.box('#e2dccd', ww, 0.016, 0.1, cx, y - 0.068, D + 0.046, 0); k.box(i % 4 ? '#f4efe3' : '#b8d0d6', ww, 0.044, 0.01, cx, y - 0.052, D + 0.092, 0); k.box(PAL.frame, ww, 0.01, 0.014, cx, y - 0.006, D + 0.092, 0); for (const e of [-0.5, 0, 0.5]) k.box('#f4efe3', 0.01, 0.06, 0.09, cx + e * (ww - 0.01), y - 0.06, D + 0.046, 0); if ((f + i) % 2) k.box('#e9e8e1', 0.05, 0.035, 0.026, cx - ww * 0.34, y - 0.058, D + 0.03, 0); }
    else for (let q = 0; q < 4; q++) pane(k, w * 0.16, 0.11, (q - 1.5) * w * 0.235, y, D, 0, 1);
    for (let q = 0; q < 3; q++) pane(k, w * 0.15, 0.1, (q - 1) * w * 0.28 - w * 0.06, y, -D, 3); for (const s of [-1, 1]) for (const z of [-0.2, 0.18]) pane(k, 0.09, 0.1, s * W, y, z * d, s > 0 ? 1 : 2, 0);
  }
  // 背面の外階段
  for (let f = 1; f < floors; f++) { const y = 0.09 + f * 0.2; k.box('#98a19f', 0.16, 0.01, 0.1, w * 0.36, y, -D - 0.05, 0); k.bar('#98a19f', [w * 0.36 + (f % 2 ? 0.07 : -0.07), y, -D - 0.075], [w * 0.36 + (f % 2 ? -0.07 : 0.07), y - 0.2, -D - 0.075], 0.05, 0.01); k.box('#8d9795', 0.16, 0.007, 0.007, w * 0.36, y + 0.06, -D - 0.097, 0); }
  k.box('#c3c6c1', w - 0.03, 0.01, d - 0.03, 0, h, 0, 0); for (const e of [-1, 1]) { k.box(trim, w + 0.024, 0.045, 0.024, 0, h - 0.008, e * (D - 0.002), 0.004); k.box(trim, 0.024, 0.045, d + 0.024, e * (W - 0.002), h - 0.008, 0, 0.004); }
  k.box(mix(wall, '#ffffff', 0.3), w * 0.26, 0.12, d * 0.34, -w * 0.2, h + 0.01, -0.02, 0.008); k.box('#8f979b', w * 0.28, 0.014, d * 0.36, -w * 0.2, h + 0.128, -0.02, 0); k.box('#7f8a8e', 0.06, 0.09, 0.01, -w * 0.2, h + 0.01, d * 0.155, 0);
  if (i % 3) { k.cyl('#dfe5e6', 0.055, 0.055, 0.08, w * 0.2, h + 0.03, 0.06, 14); k.cyl('#c3cccd', 0.057, 0.02, 0.016, w * 0.2, h + 0.11, 0.06, 14); } else { k.box(awn, w * 0.5, 0.13, 0.02, 0, h + 0.05, D - 0.06, 0.003); k.box('#fffaf0', w * 0.4, 0.03, 0.023, 0, h + 0.1, D - 0.06, 0); for (const s of [-1, 1]) k.box('#8f989d', 0.01, 0.07, 0.01, s * w * 0.2, h, D - 0.07, 0); } for (let q = 0; q < 3; q++) k.box('#b9c0c1', 0.06, 0.05, 0.05, w * (0.02 + q * 0.12), h + 0.01, -d * 0.3, 0.004);
  return k;
}
// 街の車（白い車体。色は置くときに掛ける）とバス
export function townCar(k = new Kit(), c = '#ffffff') {
  k.box(c, 0.122, 0.044, 0.26, 0, 0.026, 0, 0.018); k.loft([0, 1, 2, 3, 4].map((i) => { const u = i / 4, z = [0.075, 0.04, -0.03, -0.085, -0.11][i], y = [0.066, 0.106, 0.112, 0.106, 0.068][i], w = [0.05, 0.044, 0.043, 0.044, 0.05][i]; return [[-w - 0.004, 0.062, z], [w + 0.004, 0.062, z], [w, y, z], [-w, y, z]]; }), (x, y) => (y > 0.1 ? c : '#4d606e')); k.box(c, 0.08, 0.007, 0.088, 0, 0.108, -0.03, 0.002);
  for (const a of [-1, 1]) { for (const b of [-1, 1]) { k.cyl('#2a2e33', 0.024, 0.024, 0.018, a * 0.055, 0.015, b * 0.078, 12, 0, Math.PI / 2); k.cyl('#c9ced0', 0.012, 0.012, 0.021, a * 0.055, 0.0135, b * 0.078, 8, 0, Math.PI / 2); } k.box('#fff4cf', 0.022, 0.012, 0.006, a * 0.042, 0.046, 0.129, 0); k.box('#d8483c', 0.022, 0.012, 0.006, a * 0.042, 0.048, -0.129, 0); k.box(c, 0.012, 0.01, 0.014, a * 0.064, 0.068, 0.05, 0); }
  k.box('#5c6468', 0.1, 0.012, 0.262, 0, 0.024, 0, 0); return k;
}
export function townBus() {
  const k = new Kit(); k.box('#ffffff', 0.145, 0.15, 0.46, 0, 0.026, 0, 0.022); k.box('#3f9a6a', 0.148, 0.026, 0.44, 0, 0.05, 0, 0.004); k.box('#dfe3e2', 0.12, 0.012, 0.36, 0, 0.174, 0, 0.004); k.box('#c5cbca', 0.08, 0.02, 0.12, 0, 0.18, -0.08, 0.005);
  for (const a of [-1, 1]) { for (let i = 0; i < 6; i++) k.box('#4d606e', 0.006, 0.05, 0.052, a * 0.0725, 0.1, (i - 2.5) * 0.068, 0); k.box('#8f9da6', 0.0065, 0.1, 0.05, a * 0.073, 0.044, 0.17, 0); for (const b of [-0.14, 0.14]) { k.cyl('#2a2e33', 0.026, 0.026, 0.02, a * 0.064, 0.016, b, 12, 0, Math.PI / 2); k.cyl('#c9ced0', 0.012, 0.012, 0.023, a * 0.064, 0.0145, b, 8, 0, Math.PI / 2); } k.box('#fff4cf', 0.026, 0.014, 0.006, a * 0.05, 0.05, 0.23, 0); k.box('#d8483c', 0.02, 0.02, 0.006, a * 0.056, 0.06, -0.23, 0); }
  k.box('#4d606e', 0.126, 0.07, 0.006, 0, 0.082, 0.229, 0); k.box('#e8913c', 0.09, 0.016, 0.0065, 0, 0.156, 0.229, 0); k.box('#4d606e', 0.11, 0.045, 0.006, 0, 0.1, -0.229, 0); return k;
}
