/*
 * 景観：道路・生活道路・鉄道・モノレール・街並み・樹木・田畑・浜辺・ランドマーク・住宅区画
 * 装飾はゲームの判定とは無関係。位置は seed 固定で毎回同じ街になる。
 * 動かない物はすべて升目ごとに1つへまとめ（Baker）、画面外は描かない。
 */
import * as THREE from 'three';
import { buildEast } from './east.js';
import { RIBBON_W, EDGE, coastRoad, coastZ, resample, rng, smoothstep } from './layout.js';
import { std, rbox, merge, template, Baker, bakeGroup } from './models.js';
import { Kit, bakeKit, compact, mix, CROWN, pineCrown, cedarCrown, trunk } from './kit.js';
import { makeTram, makeTrain, makeMonoCar, monoBeam, monoPillar } from './rails.js';
import { ESTATE } from './estates.js';
import { townHouse, townShop, townBlock, townCar, townBus } from './town.js';
import { buildLandmarks } from './landmarks.js';
import { LOT } from './house.js';
import { Rail, Shuttle } from './motion.js';

// マスの帯までの間隔（帯を広げた分を引いて、物との間を同じに保つ）
const clearOf = (L, x, z) => ({ d: L.nearestPath(x, z).d - EDGE });

// ---------- 地形に沿う帯（道路・線路） ----------
function groundStrip(L, poly, width, lift, mat, step = 0.2, edgeDrop = 0.02, footW = width, shift = 0, slope = 0.02) {
  const pts = resample(poly, step);
  const pos = [], idx = [];
  // 断面：路肩を少し下げて丸みを出す
  const prof = [[-width / 2 - slope, -edgeDrop], [-width / 2, 0], [width / 2, 0], [width / 2 + slope, -edgeDrop]];
  pts.forEach((p) => {
    const rx = -p.dz, rz = p.dx;
    const y = Math.max(L.height(p.x - rx * footW / 2, p.z - rz * footW / 2), L.height(p.x + rx * footW / 2, p.z + rz * footW / 2), L.height(p.x, p.z), 0.07) + lift;
    for (const [o, h] of prof) pos.push(p.x + rx * (o + shift), y + h, p.z + rz * (o + shift));
  });
  const m = prof.length;
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < m - 1; k++) {
    const a = i * m + k, b = a + 1, c = a + m, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, mat);
  mesh.receiveShadow = true;
  return mesh;
}
function dashedLine(L, poly, lift, mat, dash = 0.3, gap = 0.3) {
  const pts = resample(poly, (dash + gap) / 2);
  const geos = [];
  for (let i = 0; i < pts.length; i += 2) {
    const p = pts[i];
    const g = new THREE.PlaneGeometry(0.035, dash);
    g.rotateX(-Math.PI / 2);
    g.rotateY(Math.atan2(p.dx, p.dz));
    g.translate(p.x, Math.max(L.height(p.x, p.z), 0.07) + lift, p.z);
    geos.push(g);
  }
  return new THREE.Mesh(merge(geos), mat);
}

// ---------- 共通の描き方：車を隠す装飾を網目に透かす＋枝葉のゆれ ----------
export const OCCLUDE = { uCam: { value: new THREE.Vector3() }, uCar: { value: new THREE.Vector3() }, uOn: { value: 0 }, uTime: { value: 0 } };
export function addOcclusionFade(mat, sway = false) {
  if (mat.userData.occl) return;
  mat.userData.occl = true;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, OCCLUDE);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vKWorld;' + (sway ? '\nattribute float aSway;\nuniform float uTime;' : ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>' + (sway ? `
      if (aSway > 0.0) {
        float ph = position.x * 0.9 + position.z * 0.7;
        transformed.x += aSway * (sin(uTime * 1.5 + ph) + 0.5 * sin(uTime * 2.7 + ph * 2.3));
        transformed.z += aSway * 0.7 * cos(uTime * 1.2 + ph * 1.4);
      }` : ''))
      .replace('#include <project_vertex>', `#include <project_vertex>
      vec4 kwp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        kwp = instanceMatrix * kwp;
      #endif
      vKWorld = (modelMatrix * kwp).xyz;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vKWorld;\nuniform vec3 uCam;\nuniform vec3 uCar;\nuniform float uOn;')
      .replace('void main() {', `void main() {
      if (uOn > 0.5) {
        vec3 ab = uCar - uCam;
        float t = clamp(dot(vKWorld - uCam, ab) / dot(ab, ab), 0.0, 1.0);
        float d = length(vKWorld - (uCam + ab * t));
        if (t > 0.04 && t < 0.97 && vKWorld.y > uCar.y + 0.12) {
          if (d < 0.6) discard;
          if (d < 1.05 && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 1.0) discard;
        }
      }`);
  };
  mat.customProgramCacheKey = () => 'occl' + sway;
}

// ---------- 季節の木の色 ----------
const GREEN = {
  spring: ['#7fb65c', '#6ca851', '#8cc067', '#5f9a4c'],
  earlysummer: ['#6fb257', '#5aa24d', '#88c05c', '#4c9348'],
  summer: ['#4f9a4c', '#3f8a47', '#62a855', '#377c41'],
  autumn: ['#7d9f50', '#5f8f4a', '#94a653']
};
const ACCENT = {
  spring: ['#f3b9c9', '#f7c9d5', '#eaa6bb'],
  earlysummer: ['#b7d86a', '#a3cf5e'],
  summer: ['#79b84f', '#8cc35b'],
  autumn: ['#d98a3a', '#cc6433', '#e0ac47', '#c24f38', '#b9803a']
};
const ACCENT_P = { spring: 0.16, earlysummer: 0.2, summer: 0.15, autumn: 0.34 };
const ZONE_SEASON = { west: 'spring', yama: 'spring', tebiro: 'earlysummer', ofuna: 'summer', coastwest: 'summer', shichiri: 'summer', kitakamakura: 'autumn', central: 'autumn', zushi: 'summer' };
// 地域ごとの街並み：壁・屋根の色と、屋根の形の割合
const TOWN = {
  west: { walls: ['#fbf5e6', '#f4ead2', '#f7f3ea', '#e9e1d0'], roofs: ['#5b6675', '#8b5a45', '#4f6173', '#6e7a80', '#a0644c'], gable: 0.8, tall: 0.6 },
  tebiro: { walls: ['#f6efdd', '#efe3c8', '#e7ddca', '#f2ece0'], roofs: ['#6f7780', '#7d5a48', '#557263', '#8a6a52'], gable: 0.35, tall: 0.4 },
  ofuna: { walls: ['#f4f0e8', '#e6e4df', '#dfe6ea', '#f1e2cf', '#e8d5c4'], roofs: ['#8d949b', '#6d7780', '#7b6a5c'], gable: 0.5, tall: 0.8 },
  kitakamakura: { walls: ['#efe3cb', '#d9c4a2', '#e6d9c0'], roofs: ['#50555c', '#5b4a3f', '#454b52'], gable: 0.75, tall: 0.2 },
  yama: { walls: ['#fbf8f0', '#efe9dc', '#e4ddd0', '#dbe0dc'], roofs: ['#5c5248', '#4c5b52', '#6b6f73'], gable: 0.25, tall: 0.6, shed: 0.6 },
  coastwest: { walls: ['#ffffff', '#f4f7f8', '#fbf3e2', '#dfeef2'], roofs: ['#4a7f9c', '#5f97a6', '#c98257', '#5d6b78'], gable: 0.6, tall: 0.6 },
  shichiri: { walls: ['#ffffff', '#f6fafa', '#fdf2df', '#d9ecf1'], roofs: ['#3f86a3', '#64a3b0', '#cf8a5d', '#6b7f8a'], gable: 0.55, tall: 0.6 },
  central: { walls: ['#f5ead4', '#efe0c4', '#f8f2e6', '#e3d0b0'], roofs: ['#565c63', '#6e4f40', '#4e5a55'], gable: 0.7, tall: 0.5 },
  zushi: { walls: ['#ffffff', '#fbf6ea', '#e6f0f3', '#fdeede'], roofs: ['#c9764f', '#3f86a3', '#d08f5c', '#5c8f9c'], gable: 0.5, tall: 0.55 }
};

// 購入住宅の区画：地域ごとに8つ。道・線路・目印の建物・マスの帯と重ならない場所を、地域の中心に近い順に選ぶ
const RESERVED = [[-6.25, -16.6, 1.2], [-9.5, -18.3, 1.2], [-18.2, 7.0, 1.3], [4.95, -1.4, 1.7], [6.15, 0.55, 0.8], [-2.4, 6.4, 1.0], [-6.6, -18.4, 2.0]];
export function planPlots(L) {
  if (L.street) planLand(L);
  const centers = Object.assign({ west: [-11.9, 0.0], tebiro: [-14.6, -10.6], yama: [-4.7, -4.3] }, L.scenery.lots), half = LOT / 2, taken = [];
  const lines = L.net.roads.map((q) => [q.pts, q.w / 2 + (L.land ? 0.4 : 0.14)]).concat(L.net.rails.map((q) => [q, 0.3]), [[L.scenery.monorail, 0.45]]).map(([p, w]) => [resample(p, 0.15), w]);
  // 駅・学校・グラウンドの場所
  const sc = L.scenery, fields = Object.values(sc.schools).filter((q) => q[2]).map(([x, z, f]) => [x + f[0], z + f[1]]);
  const [kx, kz] = sc.kamakura, reserved = RESERVED.concat([[kx, kz, 1.5], [kx + 0.9, kz + 0.3, 0.8]], sc.temples.map(([x, z]) => [x, z, 1.1]), L.net.tunnels.map((t) => [t.x + t.dx * 0.8, t.z + t.dz * 0.8, t.w / 2 + 0.9]), [[sc.stationWest[0], sc.stationWest[1], 1.3]], Object.values(sc.schools).map(([x, z]) => [x, z, 1.3]), fields.map(([x, z]) => [x, z, 1.0]));
  for (const t of L.tiles) if (t.visualScale) reserved.push([t.anchor.x, t.anchor.z, RIBBON_W / 2 * t.visualScale + 0.34]);
  const clear = (x, z) => reserved.every(([a, b, r]) => (a - x) ** 2 + (b - z) ** 2 > r * r) && lines.every(([pts, w]) => pts.every((p) => (p.x - x) ** 2 + (p.z - z) ** 2 > w * w));
  L.estates = L.def.estate ? planEstates(L) : [];
  for (const e of L.estates) for (let a = -e.hx; a <= e.hx + 0.01; a += e.hx / 2) for (let b = -e.hz; b <= e.hz + 0.01; b += e.hz / 2) reserved.push([e.x + a, e.z + b, 0.42]);
  L.plots = {};
  for (const [rid, [cx, cz]] of Object.entries(centers)) {
    const cands = [];
    for (let gx = -30; gx <= 30; gx++) for (let gz = -30; gz <= 30; gz++) {
      const x = cx + gx * 0.18, z = cz + gz * 0.18;
      let lo = Infinity, hi = -Infinity, sum = 0, good = z < coastZ(x) - 2.6;
      for (let u = -1; good && u <= 1; u++) for (let v = -1; v <= 1; v++) {
        const px = x + u * half, pz = z + v * half, h = L.height(px, pz);
        lo = Math.min(lo, h); hi = Math.max(hi, h); sum += h / 9;
        if (clearOf(L, px, pz).d < (L.street ? 0.82 : 0.68) || !clear(px, pz)) { good = false; break; }
      }
      if (good && hi - lo < 1.1) cands.push({ x, z, y: sum, w: (gx * gx + gz * gz) * 0.03 + (hi - lo) * 9 });
    }
    cands.sort((a, b) => a.w - b.w);
    const list = L.plots[rid] = [];
    for (const c of cands) {
      if (list.length >= 8) break;
      if (taken.some((p) => Math.abs(p.x - c.x) < LOT + 0.14 && Math.abs(p.z - c.z) < LOT + 0.14)) continue;
      let ry = 0, bd = Infinity; // 正面を、いちばん近い道（マスの帯）へ向ける
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, d = clearOf(L, c.x + Math.sin(a) * 0.9, c.z + Math.cos(a) * 0.9).d; if (d < bd - 0.02) { bd = d; ry = a; } }
      const p = { x: c.x, y: c.y + (L.street ? 0.06 : 0.02), z: c.z, ry, half };
      list.push(p); taken.push(p);
    }
  }
  for (const p of taken) L.flats.push({ x: p.x, z: p.z, y: p.y - (L.street ? 0.06 : 0.02), half });
  return L.plots;
}

/*
 * 大きな敷地の造成：学校（校舎と運動場を別々の段に）と、八幡宮の上下の境内を水平にならす。
 * 近くに道があるときは、道の高さから離れすぎないようにする（擁壁のような段差を作らない）
 */
function planLand(L) {
  const level = (x, z, hx, hz, up = 0.26) => { let q = 0, n = 0; for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) { q += L.height(x + u * hx, z + v * hz); n++; } const p = L.nearestPath(x, z), y = q / n; return p.d < 2.8 ? Math.max(p.y - 0.06, Math.min(y, p.y + up)) : y; };
  for (const [x, z, f] of Object.values(L.scenery.schools)) {
    const a = { x: x - 0.26, z: z + 0.1, hx: 1.36, hz: 0.52 }; a.y = level(a.x, a.z, a.hx, a.hz); L.flats.push(a);
    if (f) { const b = { x: x + f[0], z: z + f[1], hx: 0.98, hz: 0.6 }; b.y = Math.max(a.y - 0.2, Math.min(a.y + 0.2, level(b.x, b.z, b.hx, b.hz))); L.flats.push(b); }
  }
  for (const [x, z, ry, gate] of L.scenery.temples) { L.flats.push({ x, z, half: 0.78, y: level(x, z, 0.7, 0.7) }); if (gate) { const gx = x + Math.sin(ry) * 1.35, gz = z + Math.cos(ry) * 1.35; L.flats.push({ x: gx, z: gz, half: 0.36, y: level(gx, gz, 0.4, 0.4) }); } }
  if (L.scenery.east) for (const [k, hx, hz] of [['shrine', 0.72, 0.62], ['club', 1.05, 0.5]]) { const [x, z] = L.scenery.east[k]; L.flats.push({ x, z, hx, hz, y: level(x, z, hx, hz) }); }
  const y = L.height(4.95, L.land ? 1.6 : 0.3), up = 0.72; // 東へ広げた盤面では丘がないので、参道と同じ高さから建てる
  L.shrine = { y, up };
  L.flats.push({ x: 4.95, z: -0.54, hx: 1.0, hz: 0.74, y: y - 0.01 }, { x: 4.95, z: -2.18, hx: 1.22, hz: 0.5, y: y + up - 0.04 }, { x: 6.35, z: 0.5, hx: 0.6, hz: 0.5, y: y - 0.05 });
}
/*
 * マンションと別荘の場所（routes.js の scenery.estates）。道・線路・目印の建物・マスの帯・宅地と重ならないことは、盤面の検査（test/board-geometry）で確かめる。
 * 土地は、近くの道の高さに合わせて水平にならす
 */
function planEstates(L) {
  return Object.entries(L.scenery.estates || {}).map(([id, [x, z, q]]) => {
    const S = ESTATE[id], hx = q % 2 ? S.hz : S.hx, hz = q % 2 ? S.hx : S.hz, p = L.nearestPath(x, z); let sum = 0;
    for (let u = -1; u <= 1.01; u += 0.5) for (let v = -1; v <= 1.01; v += 0.5) sum += L.height(x + u * hx, z + v * hz) / 25;
    const y = Math.max(p.y - 0.1, Math.min(sum, p.d < 2.6 ? p.y + 0.2 : 9)); L.flats.push({ x, z, y, hx, hz });
    return { id, x, z, y: y + 0.05, ry: q * Math.PI / 2, hx, hz, top: S.top };
  });
}

export function buildProps(L) {
  const group = new THREE.Group();
  group.name = 'props';
  const fixed = new THREE.Group(); // 後でまとめて焼き込む固定物
  const lively = new THREE.Group(); // 動く物（軽量モードでは止めて隠す）
  group.add(lively);
  const B = new Baker();
  let rand = rng(20261219);
  const R = () => rand();
  const occGrid = new Map(); // 使用済みの場所（1マス四方の升目に分けて持つ）
  const ok = (ix, iz) => ix * 4099 + iz;
  let maxR = 0;
  const occupy = (x, z, r) => { const k = ok(Math.floor(x), Math.floor(z)); if (!occGrid.has(k)) occGrid.set(k, []); occGrid.get(k).push([x, z, r]); maxR = Math.max(maxR, r); };
  const free = (x, z, r) => {
    const w = Math.ceil(r + maxR), ix = Math.floor(x), iz = Math.floor(z);
    for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) {
      const l = occGrid.get(ok(ix + a, iz + b));
      if (l) for (const [ox, oz, or] of l) if ((ox - x) ** 2 + (oz - z) ** 2 <= (or + r) ** 2) return false;
    }
    return true;
  };
  for (const l of Object.values(L.plots)) for (const c of l) for (const u of [-0.35, 0, 0.35]) for (const v of [-0.35, 0, 0.35]) occupy(c.x + u, c.z + v, 0.24);
  for (const e of L.estates || []) for (let a = -e.hx; a <= e.hx + 0.01; a += e.hx / 2) for (let b = -e.hz; b <= e.hz + 0.01; b += e.hz / 2) occupy(e.x + a, e.z + b, 0.34);
  const H = (x, z) => L.height(x, z);
  const LM = [], ground = [], shade = (x, z, r, k = 0.3) => ground.push([x, z, r, k]); // 物の足もとの地面を、少し暗くする場所
  for (const e of L.estates || []) for (const a of [-0.5, 0, 0.5]) for (const b of [-0.5, 0, 0.5]) shade(e.x + a * e.hx, e.z + b * e.hz, 0.5);
  const label = (text, x, y, z) => LM.push({ text, x, y, z });

  for (const t of L.tiles) if (!t.next.length || !L.prev.get(t.id).length) occupy(t.anchor.x, t.anchor.z, (L.land && L.land.plaza[t.id]) || 1.25); // スタートとゴールのまわりは空ける
  for (const t of L.tiles) if (t.visualScale) occupy(t.anchor.x, t.anchor.z, RIBBON_W / 2 * t.visualScale + 0.6); // 大きな円のマスのまわりも空ける

  // ===== 道路（歩道つき） =====
  const roadMat = std('#85888d', { roughness: 0.92 }), walkMat = std('#dcd7ca', { roughness: 0.95 }), laneMat = std('#a9a9a4', { roughness: 0.95 });
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xf4f1e6 });
  const net = L.net;
  // 歩道をすべて敷いてから車道を重ねる（交差点で歩道が車道を横切らない）
  for (const q of net.roads) group.add(groundStrip(L, q.pts, q.w + 0.2, 0.014, walkMat, 0.12, 0.03));
  for (const q of net.roads) {
    group.add(groundStrip(L, q.pts, q.w, 0.022, roadMat, 0.12, 0.02, q.w + 0.2));
    const l = resample(q.pts, 0.1), a = Math.round(q.cut[0] / 0.1), b = Math.round(q.cut[1] / 0.1);
    group.add(dashedLine(L, l.slice(a, l.length - b).map((p) => [p.x, p.z]), 0.03, lineMat));
    for (const p of resample(q.pts, 0.35)) occupy(p.x, p.z, q.w / 2 + 0.14);
  }
  // 平らな広場（丸・四角）。地面の高さに合わせて張る
  const slab = (shape, x, z, lift, mat, base = -9, seg = 10) => {
    const g = new THREE.ShapeGeometry(shape, seg).rotateX(-Math.PI / 2), p = g.attributes.position; // 頂点は輪郭だけなので、いちばん高い所にそろえる
    let y = Math.max(base, H(x, z)); for (let i = 0; i < p.count; i++) y = Math.max(y, H(x + p.getX(i), z + p.getZ(i)));
    g.translate(x, y + lift, z); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; group.add(m); return y;
  };
  const disc = (r, hole = 0) => { const q = new THREE.Shape(); q.absarc(0, 0, r, 0, Math.PI * 2); if (hole) { const h = new THREE.Path(); h.absarc(0, 0, hole, 0, Math.PI * 2, true); q.holes.push(h); } return q; };
  { // 大船駅前のロータリー：県道の終点
    const [x, z] = net.plaza;
    const y = slab(disc(0.84), x, z, 0.02, walkMat); slab(disc(0.72, 0.25), x, z, 0.03, roadMat, y);
    group.add(groundStrip(L, L.scenery.r304.filter((p) => p[1] < z + 1.0), 0.56, 0.036, roadMat, 0.12, 0.02, 0.76)); // 県道をロータリーへつなぐ
    const isle = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.27, 0.06, 28), std('#dcd7ca')); isle.position.set(x, y + 0.02, z); fixed.add(isle);
    const lawn = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 28), std('#8fc063')); lawn.position.set(x, y + 0.055, z); fixed.add(lawn);
    for (const [dx, dz, c] of [[0, 0, '#5a9a4c'], [0.12, 0.04, '#f0c24d'], [-0.1, 0.08, '#e58fa8'], [0.0, -0.13, '#ffffff']]) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(dx || dz ? 0.05 : 0.12, 1), std(c)); b.position.set(x + dx, y + (dx || dz ? 0.08 : 0.14), z + dz); fixed.add(b); }
    occupy(x, z, 0.95);
  }
  { // 若宮大路の終点：鳥居の先の、石敷きの広場
    const q = new THREE.Shape(); q.moveTo(-0.62, -0.05); q.lineTo(0.62, -0.05); q.lineTo(0.62, 0.86); q.lineTo(-0.62, 0.86); q.closePath();
    slab(q, 4.95, -0.02, 0.018, std('#d9d0bb', { roughness: 0.95 }));
  }
  // 若宮大路の段葛（一段高い参道）
  group.add(groundStrip(L, [[4.95, 7.6], [4.95, -0.2]], 0.24, 0.07, std('#dccba4'), 0.2, 0.06));
  // 国道134号の護岸（両端ともトンネルの坑口まで続ける）
  group.add(groundStrip(L, coastRoad(0.17, ...net.coastX), 0.08, 0.05, std('#cfcabd'), 0.2, 0.16));

  // ===== トンネルの坑口 =====
  const stone = std('#b8b2a5', { roughness: 0.9 }), coping = std('#d6d1c4', { roughness: 0.9 }), dark = new THREE.MeshBasicMaterial({ color: 0x1d2126 });
  for (const t of net.tunnels) {
    const ry = Math.atan2(-t.dx, -t.dz), rx = Math.cos(ry), rz = -Math.sin(ry), D = 0.56, face = new THREE.Shape();
    face.moveTo(-t.w / 2, -0.3); face.lineTo(t.w / 2, -0.3); face.lineTo(t.w / 2, t.h); face.lineTo(-t.w / 2, t.h); face.closePath();
    const add = (geo, mat, lx, ly, lz) => { const m = new THREE.Mesh(geo, mat); m.position.set(t.x + rx * lx + Math.sin(ry) * lz, t.y + ly, t.z + rz * lx + Math.cos(ry) * lz); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; fixed.add(m); return m; };
    for (const [c, hw] of t.holes) {
      const o = (c[0] - t.x) * rx + (c[1] - t.z) * rz, top = Math.min(0.36, t.h - 0.16 - hw), arch = (P, w) => { P.moveTo(o - w, -0.29); P.lineTo(o - w, top); P.absarc(o, top, w, Math.PI, 0, true); P.lineTo(o + w, -0.29); P.closePath(); return P; };
      face.holes.push(arch(new THREE.Path(), hw));
      const back = new THREE.Mesh(new THREE.ShapeGeometry(arch(new THREE.Shape(), hw + 0.03), 16), dark); // 奥は暗く
      back.position.set(t.x - Math.sin(ry) * 0.12, t.y, t.z - Math.cos(ry) * 0.12); back.rotation.y = ry; group.add(back);
      const ring = arch(new THREE.Shape(), hw + 0.06); ring.holes.push(arch(new THREE.Path(), hw)); // 坑口の縁石
      add(new THREE.ExtrudeGeometry(ring, { depth: 0.05, bevelEnabled: false, curveSegments: 14 }), coping, 0, 0, 0);
    }
    add(new THREE.ExtrudeGeometry(face, { depth: D, bevelEnabled: false, curveSegments: 14 }), stone, 0, 0, -D);
    add(rbox(t.w + 0.12, 0.09, 0.2, 0.02), coping, 0, t.h + 0.03, -0.05);
    occupy(t.x, t.z, t.w / 2 + 0.1); occupy(t.x + t.dx * 0.6, t.z + t.dz * 0.6, t.w / 2 + 0.2); for (const u of [-0.8, -1.6]) occupy(t.x + t.dx * u, t.z + t.dz * u, t.w / 2 + 0.35); // 坑口の前は木でふさがない
  }

  // ===== 線路：砂利の道床・枕木・2本のレール・架線の柱 =====
  const ballast = std('#a89c8a', { roughness: 1 }), railM = std('#7d8288', { metalness: 0.55, roughness: 0.35 }), box1 = template(new THREE.BoxGeometry(1, 1, 1));
  const railStrip = (poly, w) => {
    group.add(groundStrip(L, poly, w - 0.06, 0.022, ballast, 0.2, 0.05, w));
    for (const off of [-0.075, 0.075]) group.add(groundStrip(L, poly, 0.012, 0.046, railM, 0.2, 0.018, w, off, 0.003)); // 高さは砂利の道床にそろえる
    for (const p of resample(poly, 0.13)) { const rx = -p.dz, rz = p.dx, y = Math.max(H(p.x - rx * w / 2, p.z - rz * w / 2), H(p.x + rx * w / 2, p.z + rz * w / 2), H(p.x, p.z), 0.07); B.add(box1, '#7a6553', p.x, y + 0.024, p.z, 0.235, 0.014, 0.05, Math.atan2(p.dx, p.dz)); }
    for (const p of resample(poly, 0.35)) occupy(p.x, p.z, w / 2 + 0.1);
  };
  for (const l of net.rails) railStrip(l, 0.34);
  { // 海沿いの架線：柱は海側に立て、たるみのある線でつなぐ
    const P = resample(net.coastRail, 1.55), top = P.map((p) => { const x = p.x - p.dz * 0.225, z = p.z + p.dx * 0.225, y = Math.max(H(x, z), 0.07); return { p, x, z, y, wy: Math.max(H(p.x, p.z), 0.07) + 0.475 }; });
    top.forEach((q, i) => { const k = new Kit(), side = 0.225; k.box('#b9b5a8', 0.05, 0.05, 0.05, side, -0.02, 0, 0.004); k.cyl('#7f8a86', 0.012, 0.009, 0.56, side, 0, 0, 8); k.bar('#7f8a86', [side, 0.52, 0], [-0.03, 0.52, 0], 0.01); k.bar('#7f8a86', [side, 0.42, 0], [0.05, 0.515, 0], 0.006); k.box('#e9e4d2', 0.014, 0.022, 0.014, 0, 0.492, 0); bakeKit(B, k, q.p.x, q.y, q.p.z, Math.atan2(q.p.dx, q.p.dz) + Math.PI);
      const n = top[i + 1]; if (!n) return; const w = new Kit(), at3 = (u, sag) => [(n.p.x - q.p.x) * u, (n.wy - q.wy) * u - sag * 4 * u * (1 - u), (n.p.z - q.p.z) * u]; for (let j = 0; j < 4; j++) { w.bar('#454d52', at3(j / 4, 0.004), at3((j + 1) / 4, 0.004), 0.005); const a = at3(j / 4, 0.03), b = at3((j + 1) / 4, 0.03); a[1] += 0.045; b[1] += 0.045; w.bar('#59625f', a, b, 0.004); } bakeKit(B, w, q.p.x, q.wy, q.p.z); });
  }
  const tram = makeTram();
  group.add(tram);

  // ===== 懸垂式モノレール（丸い箱桁・T字の柱） =====
  const MONO_H = 1.5;
  // 折れ線を、各点（駅）を通るなめらかなカーブにする（centripetal Catmull-Rom）
  const monoCurve = new THREE.CatmullRomCurve3(L.scenery.monorail.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const mpts = resample(monoCurve.getSpacedPoints(400).map((v) => [v.x, v.z]), 0.2);
  {
    const raw = mpts.map((p) => { let m = 0.1; for (const [a, b] of [[0, 0], [0.6, 0], [-0.6, 0], [0, 0.6], [0, -0.6]]) m = Math.max(m, H(p.x + a, p.z + b)); return m + MONO_H; });
    const win = (a, w, f) => a.map((_, i) => f(Array.from({ length: w * 2 + 1 }, (__, k) => a[Math.max(0, Math.min(a.length - 1, i + k - w))]))), mean = (l) => l.reduce((q, v) => q + v, 0) / l.length;
    const ys = win(win(win(raw, 6, (l) => Math.max(...l)), 12, mean), 8, mean); // 前後のいちばん高い所に合わせてからならす（山や屋根に近づきすぎず、ゆるやかに上下する）
    mpts.forEach((p, i) => { p.y = ys[i]; });
    // 折れ点の向きをならす
    for (let i = 0; i < mpts.length; i++) {
      let dx = 0, dz = 0;
      for (let k = -3; k <= 3; k++) { const p = mpts[Math.max(0, Math.min(mpts.length - 1, i + k))]; dx += p.dx; dz += p.dz; }
      const l = Math.hypot(dx, dz) || 1;
      mpts[i].sx = dx / l; mpts[i].sz = dz / l;
    }
  }
  const monoNear = (x, z) => {
    let best = mpts[0], bd = Infinity;
    for (const p of mpts) { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; best = p; } }
    return best;
  };
  const monoY = (x, z) => monoNear(x, z).y;
  const monoDir = (x, z) => { const p = monoNear(x, z); return { x: p.sx, z: p.sz }; };
  group.add(monoBeam(mpts));
  for (let i = 0; i < mpts.length; i += 12) {
    const p = mpts[i]; let side = 0.4, ok2 = false, cx, cz;
    for (const q of [0.4, -0.4]) { cx = p.x - p.sz * q; cz = p.z + p.sx * q; if (clearOf(L, cx, cz).d >= 0.8 && free(cx, cz, 0.06)) { side = q; ok2 = true; break; } } // 道路・線路・駅の上には立てない（反対側も試す）
    if (!ok2) continue;
    occupy(cx, cz, 0.2);
    const y0 = Math.max(H(cx, cz), 0.05), k = new Kit(); monoPillar(k, side, p.y - y0); bakeKit(B, k, p.x, y0, p.z, Math.atan2(p.sx, p.sz) + Math.PI);
  }
  const monoCar = makeMonoCar();
  group.add(monoCar);

  // ===== ランドマーク =====
  buildLandmarks({ group: fixed, B, shade, H, occupy, free, label, L, monoY, monoDir, mono: mpts, train: (x, z, ry, n, body, stripe) => { const t = makeTrain(n, body, stripe); t.position.set(x, Math.max(H(x, z), 0.07) + 0.05, z); t.rotation.y = ry; group.add(t); return new THREE.Group(); } });

  // ===== 部品（使い回す形） =====
  const hipLite = (() => {
    const v = [-0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5, 0, 1, -0.22, 0, 1, 0.22], f = [0, 4, 1, 1, 4, 5, 1, 5, 2, 2, 5, 3, 3, 5, 4, 3, 4, 0];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(f); const n = g.toNonIndexed(); n.computeVertexNormals(); return template(n);
  })();
  const leafT = (g) => compact(g), seeds = [3, 17, 29, 41], many = (f) => seeds.map((q) => leafT(f(q)));
  const TREE = { round: many((q) => CROWN.round(q)), roundL: many((q) => CROWN.round(q, true)), tall: many((q) => CROWN.tall(q)), tallL: many((q) => CROWN.tall(q, true)), cherry: many((q) => CROWN.cherry(q)), cherryL: many((q) => CROWN.cherry(q, true)), pine: many((q) => pineCrown(q)), pineL: many((q) => pineCrown(q, true)), cedar: many((q) => cedarCrown(q)), cedarL: many((q) => cedarCrown(q, true)), bush: many((q) => CROWN.bush(q)), trunk: many((q) => trunk(q, 3)), trunkL: many((q) => trunk(q, 0)), pineT: many((q) => trunk(q, 0, 1.6)) };
  const T = {
    wall: template(rbox(1, 1, 1, 0.035, 1)), box: template(new THREE.BoxGeometry(1, 1, 1)), hip: hipLite, blob: template(new THREE.IcosahedronGeometry(1, 0)),
    cyl: template(new THREE.CylinderGeometry(0.5, 0.5, 1, 8)), sail: template(new THREE.ConeGeometry(0.5, 1, 3, 1))
  };
  const pick = (a) => a[Math.floor(R() * a.length)];
  const at = (x, z, ry, lx, lz) => [x + Math.cos(ry) * lx + Math.sin(ry) * lz, z - Math.sin(ry) * lx + Math.cos(ry) * lz];
  // 向き ry の家の座標系で箱などを置く
  const put = (t, c, x, y, z, ry, lx, ly, lz, sx, sy, sz, r2 = 0, sway = 0) => { const [px, pz] = at(x, z, ry, lx, lz); B.add(t, c, px, y + ly, pz, sx, sy, sz, ry + r2, sway); };

  // ===== 樹木 =====
  // 樹種：桜・もみじ・けやき（縦長）・丸い広葉樹・杉。季節と場所で割合を変える。葉の色は1本ごとに少しずつ違える
  const tree = (x, z, season, scale = 1, near = true, forceAccent = null) => {
    const y = H(x, z) - 0.012, s = (0.17 + R() * 0.1) * scale, accent = forceAccent == null ? R() < ACCENT_P[season] : forceAccent, q = R(), v = Math.floor(R() * 4), ry = R() * 6;
    shade(x, z, s * 1.5, near ? 0.3 : 0.22); const c = mix(pick(accent ? ACCENT[season] : GREEN[season]), R() < 0.5 ? '#ffffff' : '#3d5a2c', R() * 0.1), L2 = near ? '' : 'L';
    if (!accent && q < 0.2) { B.add(TREE.trunkL[v], '#6d5040', x, y, z, s * 0.1, s * 0.8, s * 0.1, ry); B.add(TREE['cedar' + L2][v], mix(c, '#2f6a45', 0.45), x, y, z, s * 1.75, s * 3.3, s * 1.75, ry, 0.012); return; }
    const kind = accent && season === 'spring' ? 'cherry' : q > 0.74 && !accent ? 'tall' : 'round', bark = kind === 'cherry' ? '#6b4a3c' : '#77583f', th = kind === 'tall' ? 1.75 : 1.45;
    B.add((near ? TREE.trunk : TREE.trunkL)[v], bark, x, y, z, s * 0.125, s * th, s * 0.125, ry);
    B.add(TREE[kind + L2][v], c, x, y + s * (th + (kind === 'tall' ? 0.42 : 0.3)), z, s * 0.94, s * 0.92, s * 0.94, ry, 0.026);
  };
  const pine = (x, z, s = 0.24) => {
    const y = H(x, z) - 0.01, v = Math.floor(R() * 4), a = R() * 6;
    B.add(TREE.pineT[v], '#7a5a43', x, y, z, s * 0.11, s * 2.0, s * 0.11, a); B.add(TREE.pine[v], R() < 0.5 ? '#3f7d4a' : '#4e8a50', x, y, z, s * 1.6, s * 2.5, s * 1.6, a, 0.012);
  };
  // ヤシ：節のある幹と、反って垂れる葉
  const palmT = compact((() => { const k = new Kit(); for (let i = 0; i < 7; i++) k.cyl(i % 2 ? '#a08462' : '#8c7252', 0.024 * (1 - i * 0.06), 0.02 * (1 - i * 0.06), 0.1, 0.003 * i * i * 0.5, i * 0.095, 0, 7, 0, -0.03 * i); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, c = i % 2 ? '#5aa04c' : '#4a8a42', q = (u, o) => { const r = 0.34 * u, w = 0.044 * Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.12)) * o; return [0.055 + Math.cos(a) * r - Math.sin(a) * w, 0.665 + 0.12 * Math.sin(u * 2.5) - 0.17 * u * u - Math.abs(o) * 0.014, Math.sin(a) * r + Math.cos(a) * w]; }, rows = [0, 0.25, 0.5, 0.75, 1].map((u) => [q(u, -1), q(u, 0), q(u, 1)]); k.sheet(c, rows); k.sheet(mix(c, '#2e5a2c', 0.4), rows, true); } for (const [x, z] of [[0.03, 0.02], [0.07, -0.02], [0.05, 0.03]]) k.ball('#8a5f3a', 0.02, x, 0.655, z, 1.1, 1, 1, 1); return k.build(); })());
  const palm = (x, z, s = 1) => B.add(palmT, null, x, H(x, z) - 0.01, z, s, s, s, R() * 6, 0.02);
  const bush = (x, z, c, s = 0.09) => B.add(TREE.bush[Math.floor(R() * 4)], c, x, H(x, z) + s * 0.45, z, s, s * 0.85, s, R() * 6, 0.006);

  // 並木（西鎌倉の並木通り・鎌倉山の桜並木・段葛の桜）
  const avenue = (ids, off, spread, season, sc) => {
    for (const id of ids) {
      const p = L.tilePos(id), f = L.tangent.get(id);
      for (const side of [-1, 1]) for (const s of spread) {
        const x = p.x - f.z * side * off + f.x * s, z = p.z + f.x * side * off + f.z * s;
        if (clearOf(L, x, z).d > 0.7 && free(x, z, 0.12)) { tree(x, z, season, sc, true, true); occupy(x, z, 0.2); }
      }
    }
  };
  avenue(['T02', 'T03', 'T04', 'T05'], L.street ? 1.2 : 0.9, [0], 'spring', 0.95);
  avenue(L.street ? ['T38', 'T39', 'T40', 'T41'] : ['T38', 'T39', 'T40', 'T41', 'T43', 'T44'], L.street ? 1.05 : 0.84, [0], 'spring', 1.05);
  for (let z = 7.2; z > 0.9; z -= 1.05) tree(4.95, z, 'spring', 0.46, true, true);
  for (let z = 7.4; z > 0.4; z -= 1.8) for (const s of [-0.38, 0.38]) if (free(4.95 + s * 1.18, z, 0.02)) { tree(4.95 + s * 1.18, z, 'autumn', 0.55, true, true); occupy(4.95 + s * 1.18, z, 0.1); }

  // ===== 住宅区画（T47の購入住宅が建つ場所）：石の縁で水平にならした芝生 =====
  const plots = L.plots, signPos = [], half = LOT / 2;
  for (const [rid, list] of Object.entries(plots)) list.forEach((c, k) => {
    B.add(T.wall, '#c3bbaa', c.x, c.y - 0.1, c.z, LOT + 0.04, 0.2, LOT + 0.04);
    B.add(T.box, '#a5cf78', c.x, c.y, c.z, LOT - 0.02, 0.014, LOT - 0.02);
    signPos.push([rid + '-' + k, c.x, c.y, c.z, c.ry]);
  });
  // 空き区画の立て札（家が建ったら消す）
  const signs = new THREE.InstancedMesh(merge([new THREE.BoxGeometry(0.02, 0.18, 0.02).translate(0, 0.09, 0), new THREE.BoxGeometry(0.2, 0.11, 0.016).translate(0, 0.18, 0.012)]), std('#f7f0dc'), signPos.length);
  signs.userData.index = new Map(signPos.map((s, i) => [s[0], i]));
  signPos.forEach(([, x, y, z, ry], i) => { const [px, pz] = at(x, z, ry, 0.2, 0.3); signs.setMatrixAt(i, new THREE.Matrix4().makeRotationY(ry).setPosition(px, y, pz)); });
  signs.userData.base = signs.instanceMatrix.array.slice();
  signs.castShadow = true;
  signs.computeBoundingSphere();
  group.add(signs);

  // ===== 街並み =====
  // 敷地 w×d が地面にのるか調べ、床の高さと基礎の下端を返す
  // 屋根や木の上端が、近くのマスの文字にかぶらないか（山道の低いマスの手前に建つ家など。どの向きのカメラでも確かめる）
  const sight = (x, z, top, r) => L.tiles.every((t) => { const d = Math.hypot(t.anchor.x - x, t.anchor.z - z); return d > 3.2 || top - L.tileY.get(t.id) <= Math.max(0, d - 0.4 - r) * 0.95; });
  if (L.land) buildEast({ B, H, L, occupy, free, shade, label, slab, disc, palm, clearOf, sight }); // 東へ広げた土地の目印（家を並べる前に場所をとる）
  const homes = [], lot = (x, z, r) => { occupy(x, z, r); homes.push([x, z, r]); }; // 広げた盤面では、家どうしの間を空ける
  const site = (x, z, ry, w, d, pathGap = 0.62, maxStep = 0.34, tall = 0) => {
    let lo = Infinity, hi = -Infinity;
    for (const u of [-0.5, 0, 0.5]) for (const v of [-0.5, 0, 0.5]) {
      const [px, pz] = at(x, z, ry, u * w, v * d), h = H(px, pz);
      lo = Math.min(lo, h); hi = Math.max(hi, h);
      if (clearOf(L, px, pz).d < pathGap || pz > coastZ(px) - 1.75) return null;
    }
    return hi - lo > maxStep || !free(x, z, Math.min(w, d) * 0.5) || (L.land && homes.some(([hx, hz, hr]) => Math.hypot(hx - x, hz - z) < hr + Math.max(w, d) * 0.5 + 0.2)) || (tall && L.street && !sight(x, z, hi + tall, Math.min(w, d) * 0.5)) ? null : { y: hi + 0.01, lo };
  };
  // 建物の型：地域ごとに数種類を1度だけ作り、使い回す
  const models = new Map(), model = (key, make) => { if (!models.has(key)) models.set(key, compact(make().build())); return models.get(key); };
  const footing = (x, z, ry, p, w, d) => (shade(x, z, Math.max(w, d) * 0.62), B.add(T.box, '#b9b2a4', x, (p.y + 0.01 + p.lo - 0.05) / 2, z, w + 0.05, p.y - p.lo + 0.06, d + 0.05, ry)); // 傾いた土地では、基礎を地面まで伸ばす
  let houseCount = 0;
  const house = (x, z, ry, zone) => {
    const st = TOWN[zone] || TOWN.west, i = Math.floor(R() * 8), tall = R() < st.tall && clearOf(L, x, z).d > 1.45, w = 0.56 + (i % 4) * 0.055, d = 0.47 + ((i * 3) % 5) * 0.028, p = site(x, z, ry, w + 0.12, d + 0.12, 0.62, 0.27, tall ? 0.8 : 0.55);
    if (!p) return false;
    const kr = ((i * 37) % 100) / 100, kind = st.shed && kr < st.shed ? 'shed' : kr < (st.shed || 0) + st.gable ? 'gable' : 'hip', wall = st.walls[i % st.walls.length], roof = st.roofs[(i * 3 + 1) % st.roofs.length];
    footing(x, z, ry, p, w, d);
    B.add(model(['h', zone in TOWN ? zone : 'west', i, tall].join(), () => townHouse({ i, w, d, tall, wall, roof, kind })), null, x, p.y, z, 1, 1, 1, ry);
    // 庭：生け垣・花・庭木・車・踏み石
    const g = R(), yard = (lx, lz) => { const [px, pz] = at(x, z, ry, lx, lz); return clearOf(L, px, pz).d > 0.66 && free(px, pz, 0.03) ? [px, pz] : null; };
    for (let q = 0; q < 2; q++) { const s = yard((i % 3 ? 0 : w * 0.27) + (q % 2 ? 0.02 : -0.02), d / 2 + 0.15 + q * 0.09); if (s) B.add(T.cyl, '#cfc8b8', s[0], H(s[0], s[1]) + 0.004, s[1], 0.085, 0.014, 0.07, ry); }
    if (g < 0.55) for (let q = 0; q < 4; q++) { const s = yard(-w * 0.46 + q * 0.082, d / 2 + 0.17); if (s) bush(s[0], s[1], q % 3 === 1 ? pick(['#e58fa8', '#f0c24d', '#ffffff', '#6aa654']) : '#5d9a4c', 0.05); }
    if (g > 0.55) { const q = yard(w / 2 + 0.17, d * 0.25); if (q) B.add(model('car' + i, () => townCar(new Kit(), ['#e9e7e0', '#5a7fa8', '#b84c42', '#74808a', '#e0b84a', '#f2f1ec', '#4f7a68', '#a9b6bd'][i])), null, q[0], H(q[0], q[1]) + 0.006, q[1], 0.95, 0.95, 0.95, ry); }
    if (g > 0.4 && g < 0.72) { const q = yard(-w / 2 - 0.15, -d * 0.2); if (q) tree(q[0], q[1], ZONE_SEASON[zone], 0.72); }
    lot(x, z, Math.max(w, d) * 0.56);
    houseCount++;
    return true;
  };
  const _pm = new THREE.Matrix4(), _ps = new THREE.Vector3();
  const AWN = ['#d9534a', '#3f8f7c', '#e0a13a', '#4a78a8', '#b85f8f', '#5a9a4f'];
  const shop = (x, z, ry, zone) => {
    const st = TOWN[zone] || TOWN.central, i = Math.floor(R() * 6), w = 0.6 + (i % 4) * 0.075, d = 0.52, fl = zone === 'ofuna' ? 2 + i % 2 : 1 + i % 2, p = site(x, z, ry, w + 0.06, d + 0.06);
    if (!p) return false;
    footing(x, z, ry, p, w, d);
    B.add(model(['s', zone, i].join(), () => townShop({ i, w, d, fl, wall: st.walls[i % st.walls.length], awn: AWN[i], roof: zone === 'central' || zone === 'tebiro' ? st.roofs[i % st.roofs.length] : null })), null, x, p.y, z, 1, 1, 1, ry);
    lot(x, z, Math.max(w, d) * 0.55);
    return true;
  };
  const building = (x, z, ry, floors, zone = 'ofuna') => {
    if (L.street) floors = Math.min(floors, Math.max(2, Math.floor((clearOf(L, x, z).d - 0.4) / 0.5))); // マスの近くは低くして、文字を隠さない
    const i = Math.floor(R() * 6), w = 0.74 + (i % 3) * 0.13, d = 0.62 + (i % 2) * 0.12, p = site(x, z, ry, w + 0.05, d + 0.05, 0.62, 0.36, 0.16 + floors * 0.2), walls = TOWN[zone].walls;
    if (!p) return false;
    footing(x, z, ry, p, w, d);
    B.add(model(['b', i, floors].join(), () => townBlock({ i, w, d, floors, wall: walls[i % walls.length], acc: ['#b7674a', '#5f7f98', '#7d8a72', '#c9a05c'][i % 4], awn: AWN[(i + 2) % 6] })), null, x, p.y, z, 1, 1, 1, ry);
    lot(x, z, Math.max(w, d) * 0.58);
    return true;
  };

  // 道に沿って家を並べる（side: ±1、off: 道の中心からの距離）
  const row = (poly, off, step, fn) => {
    const pts = resample(poly, step);
    for (const p of pts) for (const side of [1, -1]) {
      const x = p.x - p.dz * side * off, z = p.z + p.dx * side * off;
      const zone = L.nearestTile(x, z).tile.zone;
      fn(x, z, Math.atan2(p.dz * side, -p.dx * side), zone, p);
    }
  };
  // 街並みは、道とマスの帯に正面を向けた家を、間隔をあけて並べる。まとまりごとに空き地を残し、マスと道の形がひと目でわかるようにする
  // 西鎌倉：県道沿いの桜並木（等間隔に植える）
  resample(L.scenery.r304.filter((p) => p[1] > -7.4 && p[1] < 3.4), 1.7).forEach((p) => {
    for (const s of [-0.54, 0.54]) { const x = p.x - p.dz * s, z = p.z + p.dx * s; if (clearOf(L, x, z).d > 0.74 && free(x, z, 0.03)) { tree(x, z, 'spring', 0.95, true, true); occupy(x, z, 0.3); } }
  });
  const inZ = (a, b) => L.scenery.r304.filter((p) => p[1] > a && p[1] < b);
  { // 手広の町内：道の外側に店、内側は小さな公園
    const c = [-5.5, -12.0]; for (const [dx, dz] of [[0, 0], [0.62, -0.2], [0.35, 0.42], [-0.5, 0.3]]) if (free(c[0] + dx, c[1] + dz, 0.2)) tree(c[0] + dx, c[1] + dz, 'earlysummer', 1.25, true);
    occupy(c[0], c[1], 0.95); row(L.net.loop, 0.84, 1.3, (x, z, ry) => shop(x, z, ry, 'tebiro'));
  }
  row(inZ(-16.2, -12.2), 0.92, 1.45, (x, z, ry) => building(x, z, ry, 3 + Math.floor(R() * 3)));
  row(inZ(-12.6, -8), 0.86, 1.5, (x, z, ry) => shop(x, z, ry, 'tebiro'));
  row([[4.95, 8.2], [4.95, 0.9]], 1.0, 1.3, (x, z, ry) => shop(x, z, ry, 'central'));
  row(inZ(-8, 9), 0.95, 2.3, (x, z, ry, zone) => (R() < 0.25 ? shop(x, z, ry, 'tebiro') : house(x, z, ry, zone)));
  // 大船駅の両どなり（マンションの敷地は空けておく）
  for (const [x, z, f] of [[-8.6, -16.7, 3], [-9.9, -16.6, 4], [-4.5, -16.7, 4], [-3.3, -16.6, 3], [-4.2, -18.0, 5], [-2.9, -17.9, 3], [-1.9, -16.7, 4], [-11.1, -16.5, 3]]) building(x, z, 0, f);
  // 七里ガ浜の住宅地：向かい合う2列
  row([[-5.9, 3.1], [-2.4, 3.1]], 0.82, 1.12, (x, z, ry, zone) => house(x, z, ry, zone));
  // マスの帯に沿う家並み（帯の外側へ1列だけ）
  const KEEP = { west: 0.8, tebiro: 0.7, ofuna: 0, yama: 0.6, coastwest: 0.85, shichiri: 0.85, central: 0.85, kitakamakura: 0.12, zushi: 0.8 };
  const track = (b) => { const out = []; let id = 'T00'; for (;;) { const n = L.byId.get(id).next; if (!n.length) return out; const to = n[b && n.length > 1 ? 1 : 0], e = L.edge(id, to); for (let k = 0; k < 10; k++) { const p = e.atF(k / 10); out.push([p.x, p.z]); } id = to; } };
  for (const b of [false, true]) row(track(b), 1.45 + EDGE, 1.25, (x, z, ry, zone) => { if (R() < KEEP[zone] && z < coastZ(x) - 1.9) (R() < 0.14 && zone !== 'west' && zone !== 'yama' ? shop(x, z, ry, zone) : house(x, z, ry, zone)); });

  // 手広交差点：横断歩道と信号
  {
    const rp = resample(L.scenery.r304, 0.05), lp = resample(L.net.loop, 0.05), s0 = L.net.loop[0], k = rp.reduce((m, p, i) => (Math.hypot(p.x - s0[0], p.z - s0[1]) < Math.hypot(rp[m].x - s0[0], rp[m].z - s0[1]) ? i : m), 0);
    for (const [p, w] of [[rp[k - 11], 0.56], [rp[k + 11], 0.56], [lp[11], 0.46]]) { const ry = Math.atan2(p.dx, p.dz); for (let i = -2; i <= 2; i++) { const [px, pz] = at(p.x, p.z, ry, i * w * 0.18, 0); B.add(T.box, '#f7f5ec', px, H(px, pz) + 0.036, pz, 0.05, 0.008, 0.2, ry); } }
    for (const [p, sd] of [[rp[k - 14], 0.4], [rp[k + 14], -0.4]]) { const x = p.x - p.dz * sd, z = p.z + p.dx * sd, y = H(x, z); B.add(T.cyl, '#7f868a', x, y + 0.3, z, 0.024, 0.6, 0.024); B.add(T.box, '#4a5358', x + 0.09, y + 0.58, z, 0.2, 0.06, 0.04); ['#4fae6a', '#e6b93e', '#d8483c'].forEach((c, i) => B.add(T.blob, c, x + 0.03 + i * 0.06, y + 0.58, z + 0.022, 0.022, 0.022, 0.014)); }
  }
  // 手広の畑
  for (let i = 0, n = 0; i < 300 && n < 4; i++) {
    const x = -17 + R() * 9, z = -13.6 + R() * 6; const a = 0.2, p = site(x, z, a, 1.15, 0.85, 0.7, 0.16);
    if (!p || L.nearestTile(x, z).tile.zone !== 'tebiro' || !free(x, z, 0.6)) continue;
    n++; occupy(x, z, 0.62);
    B.add(T.box, '#93714e', x, p.y - 0.02, z, 1.1, 0.06, 0.8, a);
    const c = pick(['#7cbf4e', '#a8cc52', '#62aa52', '#d9c04e']);
    for (let k = 0; k < 7; k++) { const [px, pz] = at(x, z, a, 0, (k - 3) * 0.105); B.add(T.box, c, px, p.y + 0.03, pz, 1.0, 0.05, 0.05, a); }
  }
  // 海辺：海の家風の小屋、パラソル、ボード、ヤシ、沖のヨット
  const beach = (x0, x1) => { for (let x = x0; x < x1; x += 1.15) {
    const xx = x + R() * 0.3, z = coastZ(xx), q = R();
    if (Math.abs(xx + 3.5) < 1.6) continue;
    if (q < 0.34) { const zz = z + 0.02, y = Math.max(H(xx, zz), 0.03), c = pick(['#e8574a', '#f2b63c', '#4aa3c2', '#ffffff', '#f28ba8']); B.add(T.cyl, '#f4f1e8', xx, y + 0.12, zz, 0.014, 0.24, 0.014); B.add(model('parasol' + c, () => { const k = new Kit(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2, q = (t, r, h) => [Math.cos(t) * r, h, Math.sin(t) * r]; k.tris(i % 2 ? '#fffaf0' : c, [[q(a, 0.09, 0.055), [0, 0.075, 0], q(b, 0.09, 0.055)], [q(a, 0.17, 0), q(a, 0.09, 0.055), q(b, 0.17, 0)], [q(b, 0.17, 0), q(a, 0.09, 0.055), q(b, 0.09, 0.055)]]); } k.ball('#fffaf0', 0.011, 0, 0.078, 0, 1, 1, 1, 1); return k; }), null, xx, y + 0.2, zz, 1, 1, 1, R() * 3); B.add(T.box, pick(['#fff3d6', '#bfe0ea', '#f7c9b8']), xx + 0.16, y + 0.012, zz + 0.02, 0.1, 0.012, 0.22, R()); B.add(T.box, '#ffffff', xx + 0.16, y + 0.013, zz + 0.02, 0.03, 0.013, 0.215, 0); }
    else if (q < 0.46) { const zz = z - 0.04, y = H(xx, zz); B.add(T.wall, pick(['#fdf6e4', '#ff9f7a', '#5fb8c9']), xx, y + 0.1, zz, 0.05, 0.24, 0.018, R()); }
  }
  };
  beach(-15, 7);
  const palms = (x0, x1) => { for (let x = x0; x < x1; x += 2.1) { const z = coastZ(x) - 1.62; if (Math.abs(x + 3.5) > 1.9 && free(x, z, -0.1) && (!L.land || clearOf(L, x, z).d > 1.12)) palm(x, z, 0.85 + R() * 0.3); } };
  palms(-14.5, 7);
  for (const [x, z, s] of [[-13, 15.5, 1], [-9.2, 13.6, 0.8], [-6.4, 16, 1.1], [0.8, 14.4, 0.9], [3.4, 13.2, 0.75], [-16.5, 13.4, 0.7]]) { B.add(T.wall, '#ffffff', x, 0.05, z, 0.16 * s, 0.09 * s, 0.5 * s, 0.5); B.add(T.sail, pick(['#ffffff', '#f7d8c8', '#cfe6ee']), x, 0.42 * s, z, 0.32 * s, 0.7 * s, 0.05 * s, 0.5 + Math.PI / 2); }

  // 岬と磯の岩：波打ちぎわに、大小の岩を寄せる
  {
    const rock = [2, 5, 9].map((q) => { const g = new THREE.IcosahedronGeometry(1, 1), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), n = 1 + 0.16 * Math.sin(x * 3.1 + q) * Math.cos(z * 2.7 + q * 2) + 0.1 * Math.sin(y * 5 + q); P.setXYZ(i, x * n, y * n * 0.72, z * n); } g.computeVertexNormals(); return template(g); });
    const put1 = (x, s, r) => { const z = coastZ(x) + s, y = Math.max(H(x, z), -0.12); B.add(rock[Math.floor(R() * 3)], pick(['#a3937a', '#8f8472', '#b5a68b', '#7f7768']), x, y + r * 0.18, z, r * (0.9 + R() * 0.4), r, r * (0.9 + R() * 0.4), R() * 6); };
    for (let x = -5.9; x < -1.2; x += 0.2) { const k = Math.exp(-(((x + 3.5) / 1.5) ** 2)); if (R() < 0.35 + k) put1(x + R() * 0.14, 0.12 + R() * 0.3, 0.07 + R() * 0.1 + k * 0.06); if (R() < k * 0.75) put1(x, 0.55 + R() * 0.6, 0.05 + R() * 0.1); }
    for (const x of [-16.6, -16.3, -15.9, 5.9, 6.3, 6.5, 7.4]) put1(x, 0.3 + R() * 0.3, 0.07 + R() * 0.08);
  }

  // ===== 木立：マスの近くは芝生を広く残し、数本ずつのまとまりだけ。山と盤面の外側に林を寄せる =====
  const zoneAt = (x, z) => { const nt = L.nearestTile(x, z); return nt.d < 6 ? nt.tile.zone : (z < -14 ? 'kitakamakura' : z > 3 ? 'central' : 'yama'); };
  const plant = (x, z, sc, near) => {
    if (z > coastZ(x) - 1.75 || clearOf(L, x, z).d < 1.0 || !free(x, z, 0.2 * sc) || (L.street && !sight(x, z, H(x, z) + 0.62 * sc, 0.2 * sc))) return false;
    tree(x, z, ZONE_SEASON[zoneAt(x, z)], sc, near); occupy(x, z, 0.24 * sc); return true;
  };
  // 3マスほどの間隔で、2〜4本の木立を置く
  const groves = (x0, x1) => { for (let gz = -18; gz <= 9; gz += 2.1) for (let gx = x0; gx <= x1; gx += 2.1) {
    const x = gx + (R() - 0.5) * 1.3, z = gz + (R() - 0.5) * 1.3, np = clearOf(L, x, z).d, n = 2 + Math.floor(R() * 3), a = R() * 6;
    if (np < 1.0 || np > 3.8 || R() < 0.14) continue;
    for (let k = 0; k < n; k++) plant(x + Math.cos(a + k * 2.1) * 0.42 * (k ? 1 : 0), z + Math.sin(a + k * 2.1) * 0.42 * (k ? 1 : 0), 1.15 + R() * 0.45, true);
  }
  };
  groves(-17, 8);
  // 山と外側の林（低い周波数の濃淡で、林と草の斜面を分ける）
  const STEP = 0.86;
  const woods = (x0, x1) => { for (let gz = -25; gz <= 14; gz += STEP) for (let gx = x0; gx <= x1; gx += STEP) {
    const x = gx + (R() - 0.5) * STEP * 0.8, z = gz + (R() - 0.5) * STEP * 0.8, np = clearOf(L, x, z).d;
    if (np < 2.2 || z > coastZ(x) - 1.75) continue;
    const y = H(x, z), grove = 0.5 + 0.5 * Math.sin(x * 0.62 + Math.sin(z * 0.5) * 1.6) * Math.cos(z * 0.55 - x * 0.2), far = np > 3.8;
    if (R() < (far ? smoothstep(0.3, 0.62, grove) * 0.85 : y > 1.5 ? 0.3 : 0)) plant(x, z, 1.45 + R() * 0.6, !far);
  }
  };
  woods(-25, 15);
  // 足もとの低木・花・石は、ところどころに
  const flowers = (n, x0, w) => { for (let i = 0; i < n; i++) {
    const x = x0 + R() * w, z = -18 + R() * 27, np = clearOf(L, x, z).d;
    if (np < 0.86 || np > 3 || z > coastZ(x) - 1.7 || !free(x, z, 0.1)) continue;
    const season = ZONE_SEASON[zoneAt(x, z)], q = R();
    if (q < 0.24) bush(x, z, pick(GREEN[season]), 0.08 + R() * 0.05);
    else if (q < 0.4) { const c = pick({ spring: ['#f7b6c6', '#fff2a8', '#ffffff'], earlysummer: ['#8fa6e8', '#b9a0e6', '#ffffff'], summer: ['#ffd24d', '#ff9f6b', '#ffffff'], autumn: ['#e8964a', '#d9645a', '#f0d070'] }[season]); for (let k = 0; k < 5; k++) { const fx = x + (R() - 0.5) * 0.26, fz = z + (R() - 0.5) * 0.26; B.add(T.blob, '#6aa04e', fx, H(fx, fz) + 0.008, fz, 0.022, 0.014, 0.022), B.add(T.blob, c, fx, H(fx, fz) + 0.026, fz, 0.017, 0.015, 0.017, k); } }
  }
  };
  flowers(420, -18, 26);
  if (L.land) { // 東へ広げた土地（別の乱数を使い、西側の並びを変えない）
    rand = rng(77041); beach(7.4, 12.6); palms(8.6, L.net.coastX[1] - 1.6); groves(9.6, 20); woods(15.6, 30); flowers(260, 8, 13);
  }
  // トンネルの山の上
  for (const t of L.net.tunnels) for (const [u, v] of [[1.2, -0.4], [1.5, 0.35], [2.2, -0.05], [2.5, 0.75], [2.4, -0.8]]) {
    const x = t.x + t.dx * u - t.dz * v, z = t.z + t.dz * u + t.dx * v;
    if (H(x, z) > t.y + 0.7 && clearOf(L, x, z).d > 1.2) tree(x, z, 'earlysummer', 1.3, true, false);
  }

  // ===== 飾りの車（既存の道路だけを走る。ゲームの車とは無関係） =====
  const carGeo = townCar().build(), busGeo = townBus().build();
  const traffic = new THREE.Group();
  lively.add(traffic);
  const trafficMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 });
  // 坑口の少し奥まで線を延ばす（トンネルに入って見えなくなり、出てくる）
  const through = (pts, d) => { const [a, b] = [pts[0], pts[1]], [y, w] = [pts[pts.length - 2], pts[pts.length - 1]], go = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [q[0] + (q[0] - p[0]) / l * d, q[1] + (q[1] - p[1]) / l * d]; }; return [go(b, a), ...pts, go(y, w)]; };
  const [mx0, mx1] = L.net.coastX, inside = (x, z) => { const k = Math.max(mx0 + 0.1, Math.min(mx1 - 0.1, x)); return k === x ? H(x, z) : H(k, z + coastZ(k) - coastZ(x)); }; // トンネルの中は、坑口の高さのまま
  const lanesT = [L.scenery.r304, through(L.net.coast, 1.1)].map((p) => resample(p, 0.08));
  const drivers = [];
  lanesT.forEach((pts, k) => { for (let i = 0; i < (k ? 9 : 8); i++) drivers.push({ pts, dir: i % 2 ? 1 : -1, off: i / (k ? 9 : 8), v: 0.42 + (i % 3) * 0.03, bus: i % 5 === 3, c: ['#f2f1ec', '#d9584c', '#5b86b0', '#e8bf4c', '#7d8891', '#69a37e'][(i * 5 + k) % 6] }); });
  // マスの帯を横切る所では小さくして隠す（コマやマスと重ならないように）
  lanesT.forEach((pts) => pts.forEach((p) => { p.y = Math.max(inside(p.x, p.z), inside(p.x - p.dz * 0.14, p.z + p.dx * 0.14), inside(p.x + p.dz * 0.14, p.z - p.dx * 0.14), 0.07) + 0.03; p.k = smoothstep(0.68, 0.95, clearOf(L, p.x, p.z).d); }));
  const sets = [false, true].map((bus) => { const d = drivers.filter((x) => x.bus === bus), m = new THREE.InstancedMesh(bus ? busGeo : carGeo, trafficMat, d.length); d.forEach((x, i) => m.setColorAt(i, new THREE.Color(bus ? '#ffffff' : x.c))); m.castShadow = true; m.frustumCulled = false; traffic.add(m); return { m, d }; });
  const moveTraffic = (t) => {
    for (const { m, d } of sets) {
      d.forEach((c, i) => {
        const n = c.pts.length, len = n * 0.08;
        let u = ((c.off * len + t * c.v) % len) / 0.08; if (c.dir < 0) u = n - 1 - u;
        const a = Math.max(0, Math.min(n - 2, Math.floor(u))), f = u - a, p = c.pts[a], q = c.pts[a + 1];
        const end = Math.min(1, Math.min(u, n - 1 - u) * 0.08 / 0.6), s = Math.max(0.001, (p.k + (q.k - p.k) * f) * end);
        const dx = p.dx * c.dir, dz = p.dz * c.dir;
        _pm.makeRotationY(Math.atan2(dx, dz)).scale(_ps.setScalar(s)).setPosition(p.x + (q.x - p.x) * f + dz * 0.14, p.y + (q.y - p.y) * f, p.z + (q.z - p.z) * f - dx * 0.14);
        m.setMatrixAt(i, _pm);
      });
      m.instanceMatrix.needsUpdate = true;
    }
  };
  moveTraffic(3);
  fixed.updateMatrixWorld(true);
  const keep = [];
  fixed.traverse((o) => { if (o.isMesh && !B.addMesh(o)) keep.push(o); });
  for (const o of keep) { o.updateWorldMatrix(true, false); const m = o.matrixWorld.clone(); group.add(o); m.decompose(o.position, o.quaternion, o.scale); }
  const townMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.84, shadowSide: THREE.FrontSide });
  addOcclusionFade(townMat, true);
  for (const m of B.build(townMat)) group.add(m);
  group.traverse((o) => { if (o.isMesh && o.material && o.material !== townMat && !o.material.isMeshBasicMaterial) addOcclusionFade(o.material); });
  // 乗り物：線路の点と点の間も距離で補間し、端では減速して折り返す（車体は回さない）
  const tramPath = resample(through(L.net.coastRail, 1.9), 0.05);
  const tramRail = new Rail(tramPath.map((p) => ({ x: p.x, y: 0, z: p.z })));
  tramPath.forEach((p) => { p.y = Math.max(inside(p.x, p.z), 0.07) + 0.047; });
  { // 地面の細かな凹凸をならした高さ
    const ys = tramPath.map((_, i) => { let q = 0, n = 0; for (let k = -10; k <= 10; k++) { const p = tramPath[i + k]; if (p) { q += p.y; n++; } } return q / n; });
    tramRail.p.forEach((p, i) => { p.y = ys[i]; });
  }
  const monoRail = new Rail(mpts);
  const rides = [
    { o: tram, dy: 0, run: new Shuttle(new Rail(tramRail.p), { v: 1.05, a: 0.3, dwell: 2.4 }) },
    { o: monoCar, dy: -0.4, run: new Shuttle(monoRail, { v: 1.35, a: 0.3, dwell: 2.6, start: 9, from: 0.95, to: monoRail.len - 0.95 }) /* 両端の駅のホームで止まる */ }
  ];
  const moveRides = (t) => {
    for (const r of rides) {
      const p = r.run.rail.at(r.run.dist(t), _at);
      r.o.position.set(p.x, p.y + r.dy, p.z);
      r.o.rotation.set(-Math.atan2(p.dy, Math.hypot(p.dx, p.dz)), Math.atan2(p.dx, p.dz), 0, 'YXZ');
    }
  };
  moveRides(0);
  let still = false, lite = false;
  return {
    group, ground, labels: LM, plots, signs, houseCount, rides,
    // still：動きを減らす設定（すべて止める）／ lite：軽量表示（道路の車と枝葉だけ止め、モノレールと電車は動かす）
    setStill(v, l) { still = v; lite = !!l; traffic.visible = !v && !l; },
    update(t) {
      if (still) return;
      moveRides(t);
      if (lite) return;
      OCCLUDE.uTime.value = t;
      moveTraffic(t);
    }
  };
}
const _at = {};
