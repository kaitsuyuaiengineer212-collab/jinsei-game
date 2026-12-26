/*
 * 景観：道路・生活道路・鉄道・モノレール・街並み・樹木・田畑・浜辺・ランドマーク・住宅区画
 * 装飾はゲームの判定とは無関係。位置は seed 固定で毎回同じ街になる。
 * 動かない物はすべて升目ごとに1つへまとめ（Baker）、画面外は描かない。
 */
import * as THREE from 'three';
import { coastRoad, coastZ, resample, rng, smoothstep } from './layout.js';
import { std, rbox, merge, gableRoofGeo, gableFillGeo, trunkGeo, coniferGeo, template, Baker, bakeGroup } from './models.js';
import { buildLandmarks } from './landmarks.js';
import { LOT } from './house.js';
import { Rail, Shuttle } from './motion.js';

// ---------- 地形に沿う帯（道路・線路） ----------
function groundStrip(L, poly, width, lift, mat, step = 0.2, edgeDrop = 0.02, footW = width, shift = 0) {
  const pts = resample(poly, step);
  const pos = [], idx = [];
  // 断面：路肩を少し下げて丸みを出す
  const prof = [[-width / 2 - 0.02, -edgeDrop], [-width / 2, 0], [width / 2, 0], [width / 2 + 0.02, -edgeDrop]];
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
const ACCENT_P = { spring: 0.3, earlysummer: 0.2, summer: 0.15, autumn: 0.62 };
const ZONE_SEASON = { west: 'spring', yama: 'spring', tebiro: 'earlysummer', ofuna: 'summer', coastwest: 'summer', shichiri: 'summer', kitakamakura: 'autumn', central: 'autumn' };
// 地域ごとの街並み：壁・屋根の色と、屋根の形の割合
const TOWN = {
  west: { walls: ['#fbf5e6', '#f4ead2', '#f7f3ea', '#e9e1d0'], roofs: ['#5b6675', '#8b5a45', '#4f6173', '#6e7a80', '#a0644c'], gable: 0.8, tall: 0.6 },
  tebiro: { walls: ['#f6efdd', '#efe3c8', '#e7ddca', '#f2ece0'], roofs: ['#6f7780', '#7d5a48', '#557263', '#8a6a52'], gable: 0.35, tall: 0.4 },
  ofuna: { walls: ['#f4f0e8', '#e6e4df', '#dfe6ea', '#f1e2cf', '#e8d5c4'], roofs: ['#8d949b', '#6d7780', '#7b6a5c'], gable: 0.5, tall: 0.8 },
  kitakamakura: { walls: ['#efe3cb', '#d9c4a2', '#e6d9c0'], roofs: ['#50555c', '#5b4a3f', '#454b52'], gable: 0.75, tall: 0.2 },
  yama: { walls: ['#fbf8f0', '#efe9dc', '#e4ddd0', '#dbe0dc'], roofs: ['#5c5248', '#4c5b52', '#6b6f73'], gable: 0.25, tall: 0.6, shed: 0.6 },
  coastwest: { walls: ['#ffffff', '#f4f7f8', '#fbf3e2', '#dfeef2'], roofs: ['#4a7f9c', '#5f97a6', '#c98257', '#5d6b78'], gable: 0.6, tall: 0.6 },
  shichiri: { walls: ['#ffffff', '#f6fafa', '#fdf2df', '#d9ecf1'], roofs: ['#3f86a3', '#64a3b0', '#cf8a5d', '#6b7f8a'], gable: 0.55, tall: 0.6 },
  central: { walls: ['#f5ead4', '#efe0c4', '#f8f2e6', '#e3d0b0'], roofs: ['#565c63', '#6e4f40', '#4e5a55'], gable: 0.7, tall: 0.5 }
};

// ---------- 乗り物 ----------
// 電車（独自配色）：n 両、原点は先頭車の中心
function makeTrain(n, body, stripe) {
  const g = new THREE.Group();
  const bm = std(body, { roughness: 0.45 }), sm = std(stripe, { roughness: 0.5 }), gm = std('#2b3a4a', { roughness: 0.15, metalness: 0.3 }), rm = std('#8e959c', { roughness: 0.6 });
  for (let i = 0; i < n; i++) {
    const z = -i * 0.6;
    const car = new THREE.Mesh(rbox(0.24, 0.24, 0.56, 0.06), bm); car.position.set(0, 0.16, z);
    const st = new THREE.Mesh(rbox(0.245, 0.04, 0.54, 0.015), sm); st.position.set(0, 0.11, z);
    const win = new THREE.Mesh(rbox(0.245, 0.06, 0.48, 0.02), gm); win.position.set(0, 0.2, z);
    const roof = new THREE.Mesh(rbox(0.2, 0.03, 0.5, 0.012), rm); roof.position.set(0, 0.29, z);
    g.add(car, st, win, roof);
  }
  return bakeGroup(g);
}
// 海沿いを走る路面電車（緑とクリームの2両、丸い前面）
function makeTram() {
  const g = new THREE.Group();
  const green = std('#2f7d4e', { roughness: 0.45 }), cream = std('#efe3b5', { roughness: 0.45 }), glass = std('#2b3a4a', { roughness: 0.15, metalness: 0.3 }), grey = std('#7d838a');
  for (const k of [-0.36, 0.36]) {
    const low = new THREE.Mesh(rbox(0.28, 0.14, 0.68, 0.06, 3), green); low.position.set(0, 0.12, k);
    const up = new THREE.Mesh(rbox(0.28, 0.13, 0.68, 0.06, 3), cream); up.position.set(0, 0.25, k);
    const win = new THREE.Mesh(rbox(0.285, 0.06, 0.56, 0.025), glass); win.position.set(0, 0.25, k);
    const roof = new THREE.Mesh(rbox(0.24, 0.03, 0.6, 0.015), grey); roof.position.set(0, 0.325, k);
    g.add(low, up, win, roof);
  }
  const pg = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.1, 0.12), grey); pg.position.set(0, 0.38, 0.36); pg.rotation.x = 0.5;
  g.add(pg);
  return bakeGroup(g);
}
// 懸垂式モノレールの車両（丸い車体が桁にぶら下がる）
function makeMonoCar() {
  const g = new THREE.Group();
  const white = std('#f5f5f2', { roughness: 0.35 }), red = std('#d9502a', { roughness: 0.45 }), glass = std('#2b3a4a', { roughness: 0.15, metalness: 0.3 }), grey = std('#8f969e');
  for (const k of [-0.3, 0.3]) {
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.42, 6, 14), white);
    body.rotation.x = Math.PI / 2; body.position.set(0, 0, k);
    const band = new THREE.Mesh(new THREE.CapsuleGeometry(0.153, 0.42, 6, 14), red);
    band.rotation.x = Math.PI / 2; band.scale.set(1, 1, 0.25); band.position.set(0, -0.06, k);
    const win = new THREE.Mesh(new THREE.CapsuleGeometry(0.152, 0.38, 6, 14), glass);
    win.rotation.x = Math.PI / 2; win.scale.set(1, 1, 0.35); win.position.set(0, 0.05, k);
    const bogie = new THREE.Mesh(rbox(0.08, 0.2, 0.18, 0.03), grey); bogie.position.set(0, 0.24, k);
    g.add(body, band, win, bogie);
  }
  return bakeGroup(g);
}


// 購入住宅の区画：地域ごとに8つ。道・線路・目印の建物・マスの帯と重ならない場所を、地域の中心に近い順に選ぶ
const RESERVED = [[4.95, -1.4, 1.7], [6.15, 0.55, 0.8], [-2.4, 6.4, 1.0], [-6.6, -18.4, 2.0]];
export function planPlots(L) {
  const centers = { west: [-11.9, 0.0], tebiro: [-14.6, -10.6], yama: [-4.7, -4.3] }, half = LOT / 2, taken = [];
  const lines = [[L.scenery.r304, 0.42], [L.scenery.wakamiya, 0.45], [L.scenery.monorail, 0.45], [[[-7.72, -11.3], [-6.6, -11.0], [-5.4, -10.4], [-4.4, -9.7]], 0.36], [[[-0.9, 11], [-1.05, 6], [-1.1, 3.2], [-1.4, -1.5], [-0.2, -8]], 0.3]].map(([p, w]) => [resample(p, 0.15), w]);
  // 駅・学校・グラウンドの場所
  const sc = L.scenery, fields = Object.values(sc.schools).filter((q) => q[2]).map(([x, z, f]) => [x + f[0], z + f[1]]);
  const [kx, kz] = sc.kamakura, reserved = RESERVED.concat([[kx, kz, 1.5], [kx + 0.9, kz + 0.3, 0.8]], sc.temples.map(([x, z]) => [x, z, 1.1]), [[sc.stationWest[0], sc.stationWest[1], 1.3]], Object.values(sc.schools).map(([x, z]) => [x, z, 1.3]), fields.map(([x, z]) => [x, z, 1.0]));
  const clear = (x, z) => reserved.every(([a, b, r]) => (a - x) ** 2 + (b - z) ** 2 > r * r) && lines.every(([pts, w]) => pts.every((p) => (p.x - x) ** 2 + (p.z - z) ** 2 > w * w));
  L.plots = {};
  for (const [rid, [cx, cz]] of Object.entries(centers)) {
    const cands = [];
    for (let gx = -30; gx <= 30; gx++) for (let gz = -30; gz <= 30; gz++) {
      const x = cx + gx * 0.18, z = cz + gz * 0.18;
      let lo = Infinity, hi = -Infinity, sum = 0, good = z < coastZ(x) - 2.6;
      for (let u = -1; good && u <= 1; u++) for (let v = -1; v <= 1; v++) {
        const px = x + u * half, pz = z + v * half, h = L.height(px, pz);
        lo = Math.min(lo, h); hi = Math.max(hi, h); sum += h / 9;
        if (L.nearestPath(px, pz).d < (L.street ? 0.82 : 0.68) || !clear(px, pz)) { good = false; break; }
      }
      if (good && hi - lo < 1.1) cands.push({ x, z, y: sum, w: (gx * gx + gz * gz) * 0.03 + (hi - lo) * 9 });
    }
    cands.sort((a, b) => a.w - b.w);
    const list = L.plots[rid] = [];
    for (const c of cands) {
      if (list.length >= 8) break;
      if (taken.some((p) => Math.abs(p.x - c.x) < LOT + 0.14 && Math.abs(p.z - c.z) < LOT + 0.14)) continue;
      let ry = 0, bd = Infinity; // 正面を、いちばん近い道（マスの帯）へ向ける
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, d = L.nearestPath(c.x + Math.sin(a) * 0.9, c.z + Math.cos(a) * 0.9).d; if (d < bd - 0.02) { bd = d; ry = a; } }
      const p = { x: c.x, y: c.y + (L.street ? 0.06 : 0.02), z: c.z, ry, half };
      list.push(p); taken.push(p);
    }
  }
  if (L.street) for (const [x, z] of fields) L.flats.push({ x, z, y: L.height(x, z), half: 0.95 }); // グラウンドも平らにする
  for (const p of taken) L.flats.push({ x: p.x, z: p.z, y: p.y - (L.street ? 0.06 : 0.02), half });
  return L.plots;
}

export function buildProps(L) {
  const group = new THREE.Group();
  group.name = 'props';
  const fixed = new THREE.Group(); // 後でまとめて焼き込む固定物
  const lively = new THREE.Group(); // 動く物（軽量モードでは止めて隠す）
  group.add(lively);
  const B = new Baker();
  const R = rng(20261219);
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
  const H = (x, z) => L.height(x, z);
  const LM = [];
  const label = (text, x, y, z) => LM.push({ text, x, y, z });

  // ===== 道路（歩道つき） =====
  const roadMat = std('#85888d', { roughness: 0.92 }), walkMat = std('#dcd7ca', { roughness: 0.95 }), laneMat = std('#a9a9a4', { roughness: 0.95 });
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xf4f1e6 });
  const coast = coastRoad(0.62);
  const roadPolys = [L.scenery.r304, L.scenery.wakamiya, coast], roadW = [0.56, 0.6, 0.62];
  roadPolys.forEach((poly, i) => {
    group.add(groundStrip(L, poly, roadW[i] + 0.2, 0.014, walkMat, 0.2, 0.03));
    group.add(groundStrip(L, poly, roadW[i], 0.022, roadMat, 0.2, 0.02, roadW[i] + 0.2));
    group.add(dashedLine(L, poly, 0.03, lineMat));
    for (const p of resample(poly, 0.35)) occupy(p.x, p.z, roadW[i] / 2 + 0.14);
  });
  // 手広交差点：東へ入る道
  const cross = [[-7.72, -11.3], [-6.6, -11.0], [-5.4, -10.4], [-4.4, -9.7]];
  group.add(groundStrip(L, cross, 0.46, 0.02, roadMat, 0.2, 0.02));
  for (const p of resample(cross, 0.35)) occupy(p.x, p.z, 0.36);
  // 若宮大路の段葛（一段高い参道）
  group.add(groundStrip(L, [[4.95, 7.6], [4.95, -0.2]], 0.24, 0.07, std('#dccba4'), 0.2, 0.06));
  // 国道134号の護岸
  group.add(groundStrip(L, coastRoad(0.2), 0.07, 0.1, std('#cfcabd'), 0.25, 0.14));

  // ===== 線路 =====
  const ballast = std('#a39785', { roughness: 1 }), railM = std('#6e7075', { metalness: 0.5, roughness: 0.4 });
  const railStrip = (poly, w) => {
    group.add(groundStrip(L, poly, w, 0.012, ballast));
    for (const off of [-0.075, 0.075]) group.add(groundStrip(L, poly, 0.02, 0.03, railM, 0.2, 0.005, w, off)); // 高さは砂利の道床にそろえる
    for (const p of resample(poly, 0.35)) occupy(p.x, p.z, w / 2 + 0.1);
  };
  const enoden = coastRoad(1.32, -24, 16, 0.5);
  railStrip(enoden, 0.34);
  const tram = makeTram();
  group.add(tram);
  const tramPath = resample(enoden, 0.05);
  railStrip([[-0.9, 11], [-1.05, 6], [-1.1, 3.2], [-1.4, -1.5], [-0.2, -8]], 0.36);
  railStrip([[-14, -19.4], [-6.6, -19.38], [2, -19.0]], 0.36);

  // ===== 懸垂式モノレール（丸い箱桁・T字の柱） =====
  const MONO_H = 1.75;
  // 折れ線を、各点（駅）を通るなめらかなカーブにする（centripetal Catmull-Rom）
  const monoCurve = new THREE.CatmullRomCurve3(L.scenery.monorail.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const mpts = resample(monoCurve.getSpacedPoints(400).map((v) => [v.x, v.z]), 0.2);
  {
    const raw = mpts.map((p) => { let m = 0.1; for (const [a, b] of [[0, 0], [0.6, 0], [-0.6, 0], [0, 0.6], [0, -0.6]]) m = Math.max(m, H(p.x + a, p.z + b)); return m + MONO_H; });
    for (let i = 0; i < mpts.length; i++) {
      let s = 0, n = 0;
      for (let k = -12; k <= 12; k++) { const j = Math.max(0, Math.min(mpts.length - 1, i + k)); s += raw[j]; n++; }
      mpts[i].y = Math.max(raw[i], s / n);
    }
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
  {
    const prof = [[-0.1, -0.14], [-0.11, -0.12], [-0.11, 0.1], [-0.09, 0.12], [0.09, 0.12], [0.11, 0.1], [0.11, -0.12], [0.1, -0.14], [-0.1, -0.14]];
    const pos = [], idx = [];
    mpts.forEach((p) => { for (const [o, h] of prof) pos.push(p.x - p.sz * o, p.y + h, p.z + p.sx * o); });
    const m = prof.length;
    for (let i = 0; i < mpts.length - 1; i++) for (let k = 0; k < m - 1; k++) { const a = i * m + k, b = a + 1, c = a + m, d = c + 1; idx.push(a, b, c, b, d, c); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const beam = new THREE.Mesh(g, std('#d9dce1', { roughness: 0.55, side: THREE.DoubleSide }));
    beam.castShadow = true;
    group.add(beam);
  }
  const pillarMat = std('#9fb0a8', { roughness: 0.55, metalness: 0.2 });
  for (let i = 0; i < mpts.length; i += 7) {
    const p = mpts[i];
    const side = 0.36;
    const cx = p.x + p.sz * side, cz = p.z - p.sx * side;
    if (L.nearestPath(cx, cz).d < 0.8) continue;
    const y0 = Math.max(H(cx, cz), 0.05), y1 = p.y + 0.2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, y1 - y0, 12), pillarMat);
    col.position.set(cx, (y0 + y1) / 2, cz);
    col.castShadow = true;
    fixed.add(col);
    const arm = new THREE.Mesh(rbox(side + 0.14, 0.08, 0.1, 0.03), pillarMat);
    arm.position.set((cx + p.x) / 2, y1, (cz + p.z) / 2);
    arm.rotation.y = Math.atan2(p.sx, p.sz) + Math.PI / 2;
    arm.castShadow = true;
    fixed.add(arm);
    const hang = new THREE.Mesh(rbox(0.08, 0.1, 0.12, 0.03), pillarMat);
    hang.position.set(p.x, y1 - 0.08, p.z);
    fixed.add(hang);
  }
  const monoCar = makeMonoCar();
  group.add(monoCar);

  // ===== ランドマーク =====
  buildLandmarks({ group: fixed, H, occupy, free, label, L, monoY, monoDir, train: (x, z, ry, n, body, stripe) => { const t = makeTrain(n, body, stripe); t.position.set(x, Math.max(H(x, z), 0.07) + 0.02, z); t.rotation.y = ry; group.add(t); return new THREE.Group(); } });

  // ===== 部品（使い回す形） =====
  const smooth = (g) => { g.deleteAttribute('normal'); g.deleteAttribute('uv'); const n = g.attributes.position; const nn = new Float32Array(n.count * 3); const v = new THREE.Vector3(); for (let i = 0; i < n.count; i++) v.fromBufferAttribute(n, i).normalize().toArray(nn, i * 3); g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); return template(g); };
  const hipLite = (() => {
    const v = [-0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5, 0, 1, -0.22, 0, 1, 0.22], f = [0, 4, 1, 1, 4, 5, 1, 5, 2, 2, 5, 3, 3, 5, 4, 3, 4, 0];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(f); const n = g.toNonIndexed(); n.computeVertexNormals(); return template(n);
  })();
  const gableLite = (() => { // 厚みのある切妻
    const s = new THREE.Shape(); s.moveTo(-0.5, 0); s.lineTo(0, 1); s.lineTo(0.5, 0); s.lineTo(0.42, 0); s.lineTo(0, 0.84); s.lineTo(-0.42, 0); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.translate(0, 0, -0.5); return template(g);
  })();
  const shedLite = (() => { const s = new THREE.Shape(); s.moveTo(-0.5, 0); s.lineTo(0.5, 0); s.lineTo(0.5, 1); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.translate(0, 0, -0.5); g.rotateY(-Math.PI / 2); return template(g); })(); // +Z 側が高い
  const T = {
    wall: template(rbox(1, 1, 1, 0.035, 1)), box: template(new THREE.BoxGeometry(1, 1, 1)), gable: gableLite, fill: template(gableFillGeo()), hip: hipLite, shed: shedLite,
    trunk: template(trunkGeo()), blob: smooth(new THREE.IcosahedronGeometry(1, 1)), bush: smooth(new THREE.IcosahedronGeometry(1, 0)), cone: template(coniferGeo()),
    cyl: template(new THREE.CylinderGeometry(0.5, 0.5, 1, 8)), leaf: template(new THREE.ConeGeometry(0.16, 1, 4, 1).rotateX(Math.PI / 2).translate(0, 0, 0.5)), sail: template(new THREE.ConeGeometry(0.5, 1, 3, 1))
  };
  const pick = (a) => a[Math.floor(R() * a.length)];
  const at = (x, z, ry, lx, lz) => [x + Math.cos(ry) * lx + Math.sin(ry) * lz, z - Math.sin(ry) * lx + Math.cos(ry) * lz];
  // 向き ry の家の座標系で箱などを置く
  const put = (t, c, x, y, z, ry, lx, ly, lz, sx, sy, sz, r2 = 0, sway = 0) => { const [px, pz] = at(x, z, ry, lx, lz); B.add(t, c, px, y + ly, pz, sx, sy, sz, ry + r2, sway); };

  // ===== 樹木 =====
  const tree = (x, z, season, scale = 1, near = true, forceAccent = null) => {
    const y = H(x, z) - 0.02, s = (0.17 + R() * 0.1) * scale;
    const accent = forceAccent == null ? R() < ACCENT_P[season] : forceAccent;
    const c = pick(accent ? ACCENT[season] : GREEN[season]), ry = R() * 6;
    if (!accent && season !== 'earlysummer' && R() < 0.16) {
      B.add(T.trunk, '#7d5c40', x, y, z, s * 0.2, s * 0.8, s * 0.2);
      B.add(T.cone, c, x, y + s * 0.4, z, s * 1.7, s * 3, s * 1.7, ry, 0.012);
      return;
    }
    B.add(T.trunk, accent && season === 'spring' ? '#6b4a3c' : '#7d5c40', x, y, z, s * 0.18, s * 1.5, s * 0.18);
    const cy = y + s * 1.75, w = 0.03;
    if (near) {
      B.add(T.blob, c, x, cy, z, s * 0.86, s * 0.78, s * 0.86, ry, w);
      B.add(T.blob, c, x + Math.cos(ry) * s * 0.55, cy - s * 0.12, z + Math.sin(ry) * s * 0.55, s * 0.6, s * 0.52, s * 0.6, ry, w);
      B.add(T.bush, c, x + Math.cos(ry + 2.3) * s * 0.55, cy + s * 0.22, z + Math.sin(ry + 2.3) * s * 0.55, s * 0.58, s * 0.5, s * 0.58, ry, w);
    } else { B.add(T.blob, c, x, cy, z, s * 0.92, s * 0.8, s * 0.92, ry, w); B.add(T.bush, c, x + Math.cos(ry) * s * 0.6, cy - s * 0.1, z + Math.sin(ry) * s * 0.6, s * 0.66, s * 0.56, s * 0.66, ry, w); }
  };
  const pine = (x, z, s = 0.24) => {
    const y = H(x, z), c = R() < 0.5 ? '#3f7a49' : '#4e8a50', a = R() * 6;
    B.add(T.trunk, '#7a5a43', x, y, z, s * 0.16, s * 2.4, s * 0.16);
    B.add(T.blob, c, x, y + s * 2.3, z, s * 0.75, s * 0.3, s * 0.75, a, 0.015);
    B.add(T.blob, c, x + Math.cos(a) * s * 0.5, y + s * 1.75, z + Math.sin(a) * s * 0.5, s * 0.5, s * 0.22, s * 0.5, a, 0.012);
  };
  const palm = (x, z, s = 1) => {
    const y = H(x, z);
    B.add(T.trunk, '#96795a', x, y, z, 0.028 * s, 0.62 * s, 0.028 * s);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; B.add(T.leaf, i % 2 ? '#5aa04c' : '#4c8f45', x, y + 0.62 * s, z, 0.42 * s, 0.1 * s, 0.26 * s, a, 0.03); }
    B.add(T.bush, '#5aa04c', x, y + 0.63 * s, z, 0.05 * s, 0.05 * s, 0.05 * s);
  };
  const bush = (x, z, c, s = 0.09) => B.add(T.bush, c, x, H(x, z) + s * 0.4, z, s, s * 0.8, s, R() * 6, 0.006);

  // 並木（西鎌倉の並木通り・鎌倉山の桜並木・段葛の桜）
  const avenue = (ids, off, spread, season, sc) => {
    for (const id of ids) {
      const p = L.tilePos(id), f = L.tangent.get(id);
      for (const side of [-1, 1]) for (const s of spread) {
        const x = p.x - f.z * side * off + f.x * s, z = p.z + f.x * side * off + f.z * s;
        if (L.nearestPath(x, z).d > 0.7 && free(x, z, 0.12)) { tree(x, z, season, sc, true, true); occupy(x, z, 0.2); }
      }
    }
  };
  avenue(['T02', 'T03', 'T04', 'T05'], L.street ? 1.0 : 0.84, [-0.35, 0.35], 'spring', 0.95);
  avenue(L.street ? ['T38', 'T39', 'T40', 'T41'] : ['T38', 'T39', 'T40', 'T41', 'T43', 'T44'], L.street ? 1.05 : 0.84, [0], 'spring', 1.05);
  for (let z = 7.2; z > 0.9; z -= 0.6) for (const s of [-0.075, 0.075]) tree(4.95 + s, z, 'spring', 0.36, true, true);
  for (let z = 7.4; z > -0.3; z -= 0.9) for (const s of [-0.38, 0.38]) if (free(4.95 + s * 1.18, z, 0.02)) { tree(4.95 + s * 1.18, z, 'autumn', 0.55, true, true); occupy(4.95 + s * 1.18, z, 0.1); }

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
  const site = (x, z, ry, w, d, pathGap = 0.62, maxStep = 0.5, tall = 0) => {
    let lo = Infinity, hi = -Infinity;
    for (const u of [-0.5, 0, 0.5]) for (const v of [-0.5, 0, 0.5]) {
      const [px, pz] = at(x, z, ry, u * w, v * d), h = H(px, pz);
      lo = Math.min(lo, h); hi = Math.max(hi, h);
      if (L.nearestPath(px, pz).d < pathGap || pz > coastZ(px) - 1.75) return null;
    }
    return hi - lo > maxStep || !free(x, z, Math.min(w, d) * 0.5) || (tall && L.street && !sight(x, z, hi + tall, Math.min(w, d) * 0.5)) ? null : { y: hi + 0.01, lo };
  };
  const GLASS = '#6d95b0', FRAME = '#fbfaf5';
  const windows = (x, y, z, ry, w, d, h, n) => { // 正面・背面に n 枚、側面に1枚
    for (const s of [1, -1]) for (let i = 0; i < n; i++) { const lx = ((i + 0.5) / n - 0.5) * w * 0.92; put(T.box, FRAME, x, y, z, ry, lx, h, s * d / 2, w * 0.2 + 0.024, 0.124, 0.014); put(T.box, GLASS, x, y, z, ry, lx, h, s * d / 2, w * 0.2, 0.1, 0.022); }
    for (const s of [1, -1]) put(T.box, GLASS, x, y, z, ry, s * w / 2, h, 0, 0.02, 0.1, d * 0.32);
  };
  let houseCount = 0;
  const house = (x, z, ry, zone) => {
    const st = TOWN[zone] || TOWN.west;
    const w = 0.56 + R() * 0.2, d = 0.46 + R() * 0.12, tall = R() < st.tall && L.nearestPath(x, z).d > 1.45, p = site(x, z, ry, w + 0.12, d + 0.12, 0.62, 0.5, tall ? 0.8 : 0.55);
    if (!p) return false;
    const y = p.y, h = tall ? 0.52 : 0.29, wall = pick(st.walls), roof = pick(st.roofs);
    B.add(T.box, '#b9b2a4', x, (y + 0.03 + p.lo - 0.05) / 2, z, w + 0.03, y - p.lo + 0.08, d + 0.03, ry);
    put(T.wall, wall, x, y, z, ry, 0, h / 2 + 0.02, 0, w, h, d);
    const top = h + 0.02;
    const cap = (cw, cd, lx, lz, ty, rh) => {
      const r = R();
      if (st.shed && r < st.shed) { put(T.shed, wall, x, y, z, ry, lx, ty, lz, cw, 0.14, cd); const [px, pz] = at(x, z, ry, lx, lz); _pm.makeRotationFromEuler(_pe.set(-Math.atan2(0.14, cd), ry, 0, 'YXZ')).scale(_ps.set(cw + 0.12, 0.03, Math.hypot(cd, 0.14) + 0.12)).setPosition(px, y + ty + 0.085, pz); B.addM(T.box, roof, _pm); return; }
      const lng = cw >= cd, a = lng ? cd : cw, b = lng ? cw : cd, q = lng ? Math.PI / 2 : 0;
      if (r < (st.shed || 0) + st.gable) { put(T.fill, wall, x, y, z, ry, lx, ty - 0.005, lz, a - 0.01, rh * 0.84, b - 0.01, q); put(T.gable, roof, x, y, z, ry, lx, ty - 0.02, lz, a + 0.14, rh, b + 0.11, q); }
      else { put(T.box, roof, x, y, z, ry, lx, ty + 0.008, lz, cw + 0.13, 0.024, cd + 0.13); put(T.hip, roof, x, y, z, ry, lx, ty + 0.02, lz, a + 0.13, rh * 0.82, b + 0.13, q); }
    };
    cap(w, d, 0, 0, top, d * 0.44);
    windows(x, y, z, ry, w, d, 0.2, 2);
    if (tall) windows(x, y, z, ry, w, d, 0.42, 2);
    // 玄関・ポーチ・下屋・ベランダなどで一軒ごとに変える
    put(T.box, '#7a5438', x, y, z, ry, 0, 0.1, d / 2, 0.09, 0.17, 0.024);
    const v = R();
    if (v < 0.35) put(T.box, roof, x, y, z, ry, 0, 0.215, d / 2 + 0.05, 0.2, 0.02, 0.12);
    else if (v < 0.6 && tall) { put(T.box, FRAME, x, y, z, ry, w * 0.1, 0.3, d / 2 + 0.045, w * 0.6, 0.07, 0.09); put(T.box, '#9fb4bf', x, y, z, ry, w * 0.1, 0.325, d / 2 + 0.04, w * 0.55, 0.03, 0.08); }
    else if (v < 0.75) { const [px, pz] = at(x, z, ry, w * 0.5 + 0.1, 0.05); if (L.nearestPath(px, pz).d > 0.75) { put(T.wall, wall, x, y, z, ry, w * 0.5 + 0.06, 0.12, 0.04, 0.2, 0.24, d * 0.7); put(T.box, roof, x, y, z, ry, w * 0.5 + 0.06, 0.25, 0.04, 0.27, 0.025, d * 0.7 + 0.08); } }
    // 庭：生け垣・庭木・車
    const g = R();
    const yard = (lx, lz) => { const [px, pz] = at(x, z, ry, lx, lz); return L.nearestPath(px, pz).d > 0.66 && free(px, pz, 0.03) ? [px, pz] : null; };
    if (g < 0.4) { const q = yard(-w * 0.42, d / 2 + 0.13); if (q) bush(q[0], q[1], '#5d9a4c', 0.075); const q2 = yard(-w * 0.2, d / 2 + 0.14); if (q2) bush(q2[0], q2[1], pick(['#6aa654', '#e58fa8', '#f0c24d']), 0.06); }
    if (g > 0.55) { const q = yard(w / 2 + 0.17, d * 0.25); if (q) { const cy = H(q[0], q[1]), cc = pick(['#e9e7e0', '#5a7fa8', '#b84c42', '#74808a', '#e0b84a']); B.add(T.wall, cc, q[0], cy + 0.055, q[1], 0.11, 0.06, 0.23, ry); B.add(T.wall, '#465461', q[0], cy + 0.095, q[1], 0.095, 0.04, 0.12, ry); } }
    if (g > 0.3 && g < 0.75) { const q = yard(-w / 2 - 0.14, -d * 0.2); if (q) tree(q[0], q[1], ZONE_SEASON[zone], 0.6); }
    occupy(x, z, Math.max(w, d) * 0.56);
    houseCount++;
    return true;
  };
  const _pm = new THREE.Matrix4(), _pe = new THREE.Euler(), _ps = new THREE.Vector3();
  // 店：ひさしと看板のある低層の店舗
  const AWN = ['#d9534a', '#3f8f7c', '#e0a13a', '#4a78a8', '#b85f8f', '#5a9a4f'];
  const shop = (x, z, ry, zone) => {
    const st = TOWN[zone] || TOWN.central, w = 0.6 + R() * 0.24, d = 0.52, p = site(x, z, ry, w + 0.06, d + 0.06);
    if (!p) return false;
    const y = p.y, fl = zone === 'ofuna' ? 2 + Math.floor(R() * 2) : 1 + Math.floor(R() * 2), h = 0.05 + fl * 0.24, wall = pick(st.walls), c = pick(AWN);
    B.add(T.box, '#b9b2a4', x, (y + p.lo - 0.05) / 2, z, w + 0.03, y - p.lo + 0.06, d + 0.03, ry);
    put(T.wall, wall, x, y, z, ry, 0, h / 2, 0, w, h, d);
    put(T.box, GLASS, x, y, z, ry, -w * 0.08, 0.095, d / 2, w * 0.7, 0.15, 0.02); put(T.box, '#7a5438', x, y, z, ry, w * 0.36, 0.09, d / 2, 0.1, 0.17, 0.024);
    for (let i = 0; i < 6; i++) put(T.box, i % 2 ? '#fdfaf2' : c, x, y, z, ry, (i - 2.5) * w / 6, 0.215, d / 2 + 0.06, w / 6, 0.026, 0.14);
    put(T.box, c, x, y, z, ry, 0, 0.27, d / 2 + 0.012, w * 0.8, 0.06, 0.03);
    for (let f = 1; f < fl; f++) windows(x, y, z, ry, w, d, 0.17 + f * 0.24, 3);
    if (zone === 'central' || zone === 'tebiro') { const rf = pick(st.roofs); put(T.fill, wall, x, y, z, ry, 0, h - 0.004, 0, d - 0.01, 0.17, w - 0.01, Math.PI / 2); put(T.gable, rf, x, y, z, ry, 0, h - 0.015, 0, d + 0.13, 0.21, w + 0.08, Math.PI / 2); }
    else { put(T.box, '#9aa0a4', x, y, z, ry, 0, h + 0.012, 0, w + 0.03, 0.03, d + 0.03); put(T.box, '#c9ccc9', x, y, z, ry, w * 0.2, h + 0.07, -0.08, 0.16, 0.09, 0.14); }
    occupy(x, z, Math.max(w, d) * 0.55);
    return true;
  };
  // 中層の建物：階ごとの窓とバルコニー、1階の店、屋上の設備
  const building = (x, z, ry, floors, zone = 'ofuna') => {
    if (L.street) floors = Math.min(floors, Math.max(2, Math.floor((L.nearestPath(x, z).d - 0.4) / 0.5))); // マスの近くは低くして、文字を隠さない
    const w = 0.72 + R() * 0.34, d = 0.6 + R() * 0.18, p = site(x, z, ry, w + 0.05, d + 0.05, 0.62, 0.5, 0.16 + floors * 0.2);
    if (!p) return false;
    const y = p.y, h = 0.1 + floors * 0.2, wall = pick(TOWN[zone].walls), kind = R(), acc = pick(['#b7674a', '#5f7f98', '#7d8a72', '#c9a05c']);
    B.add(T.box, '#b5b1a8', x, (y + p.lo - 0.05) / 2, z, w + 0.05, y - p.lo + 0.06, d + 0.05, ry);
    put(T.wall, wall, x, y, z, ry, 0, h / 2, 0, w, h, d);
    if (kind < 0.5) put(T.box, acc, x, y, z, ry, w * 0.38, h / 2 + 0.03, 0, w * 0.2, h + 0.06, d + 0.03);
    for (let f = 0; f < floors; f++) for (const s of [1, -1]) {
      const yy = 0.17 + f * 0.2;
      if (kind < 0.55) { put(T.box, GLASS, x, y, z, ry, -w * 0.08, yy + 0.03, s * d / 2, w * 0.72, 0.09, 0.02); put(T.box, FRAME, x, y, z, ry, -w * 0.08, yy - 0.035, s * (d / 2 + 0.03), w * 0.76, 0.045, 0.06); }
      else for (let i = 0; i < 4; i++) put(T.box, GLASS, x, y, z, ry, (i - 1.5) * w * 0.23, yy + 0.02, s * d / 2, w * 0.15, 0.11, 0.02);
    }
    for (const s of [1, -1]) put(T.box, GLASS, x, y, z, ry, s * w / 2, h * 0.55, 0, 0.02, h * 0.6, 0.09);
    put(T.box, pick(AWN), x, y, z, ry, 0, 0.11, d / 2 + 0.03, w * 0.92, 0.035, 0.08);
    put(T.box, '#a7abad', x, y, z, ry, 0, h + 0.015, 0, w + 0.03, 0.035, d + 0.03); put(T.box, '#d5d6d2', x, y, z, ry, 0, h + 0.03, 0, w - 0.06, 0.02, d - 0.06);
    put(T.wall, '#c4c8c8', x, y, z, ry, -w * 0.22, h + 0.09, 0, w * 0.26, 0.13, d * 0.36); put(T.box, '#8f979b', x, y, z, ry, w * 0.15, h + 0.06, 0.06, 0.12, 0.07, 0.1);
    if (R() < 0.45) put(T.box, pick(AWN), x, y, z, ry, 0, h + 0.13, d / 2 - 0.04, w * 0.5, 0.15, 0.025);
    occupy(x, z, Math.max(w, d) * 0.58);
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
  // 大船の駅前（低〜中層の商業地）・手広交差点・若宮大路の店
  // 西鎌倉：県道沿いの桜並木（等間隔に植える）
  resample(L.scenery.r304.filter((p) => p[1] > -7.4 && p[1] < 3.4), 0.62).forEach((p, i, l) => {
    const q = l[Math.min(l.length - 1, i + 1)], o = l[Math.max(0, i - 1)], len = Math.hypot(q.x - o.x, q.z - o.z) || 1, nx = -(q.z - o.z) / len, nz = (q.x - o.x) / len;
    for (const s of [-0.5, 0.5]) { const x = p.x + nx * s, z = p.z + nz * s; if (L.nearestPath(x, z).d > 0.72 && free(x, z, 0.03)) { tree(x, z, 'spring', 0.62, true, true); occupy(x, z, 0.12); } }
  });
  const streetN = L.scenery.r304.filter((p) => p[1] < -12.2), streetT = L.scenery.r304.filter((p) => p[1] > -12.6 && p[1] < -8);
  row(streetN, 0.86, 0.98, (x, z, ry) => { if (z > -18.6) (R() < 0.7 ? building(x, z, ry, 3 + Math.floor(R() * 3)) : shop(x, z, ry, 'ofuna')); });
  row(streetT, 0.8, 0.9, (x, z, ry) => shop(x, z, ry, 'tebiro'));
  row(cross, 0.76, 0.86, (x, z, ry) => shop(x, z, ry, 'tebiro'));
  row([[4.95, 8.6], [4.95, 0.6]], 0.98, 0.86, (x, z, ry) => shop(x, z, ry, 'central'));
  for (let i = 0; i < 260; i++) { const a = R() * 6.3, r = 0.8 + R() * 3.3, x = -6.6 + Math.cos(a) * r, z = -16.6 + Math.sin(a) * r * 0.9; const t = L.nearestTile(x, z).tile, f = L.tangent.get(t.id); if (t.zone === 'ofuna') (R() < 0.6 ? building(x, z, Math.atan2(f.x, f.z) + Math.PI / 2, 2 + Math.floor(R() * 4)) : shop(x, z, Math.atan2(f.x, f.z) + Math.PI / 2, 'ofuna')); }

  // 生活道路：マスの帯と平行に走る細い道。両側に家が向かい合う
  const lanes = [];
  {
    const runs = (ids, off, zoneOk) => {
      let run = [];
      const flush = () => { if (run.length > 14) lanes.push(run); run = []; };
      for (let i = 0; i < ids.length - 1; i++) {
        const e = L.edge(ids[i], ids[i + 1]); if (!e) { flush(); continue; }
        for (let u = 0; u < 1; u += 0.12 / e.arc) {
          const p = e.atF(u), d = e.dirF(u), x = p.x - d.z * off, z = p.z + d.x * off;
          const slope = Math.abs(H(x + 0.3, z) - H(x - 0.3, z)) + Math.abs(H(x, z + 0.3) - H(x, z - 0.3));
          if (L.nearestPath(x, z).d > Math.abs(off) - 0.12 && slope < 0.75 && z < coastZ(x) - 2.3 && free(x, z, 0.22) && zoneOk(L.nearestTile(x, z).tile.zone)) run.push([x, z]); else flush();
        }
      }
      flush();
    };
    const path = (branchA) => { const out = []; let id = 'T00'; for (;;) { out.push(id); const n = L.byId.get(id).next; if (!n.length) return out; id = n[branchA && n.length > 1 ? 1 : 0]; } };
    const home = (z) => z !== 'kitakamakura' && z !== 'ofuna';
    for (const br of [false, true]) for (const off of [1.95, -1.95]) runs(path(br), off, home);
  }
  const laneDone = [];
  for (const run of lanes) {
    const pts = run.filter(([x, z]) => laneDone.every(([a, b]) => (a - x) ** 2 + (b - z) ** 2 > 0.8)); // 同じ道の二重敷きを防ぐ
    if (pts.length < 14) continue;
    const thin = pts.filter((_, i) => i % 5 === 0);
    let ok2 = true; for (let i = 1; i < thin.length; i++) if (Math.hypot(thin[i][0] - thin[i - 1][0], thin[i][1] - thin[i - 1][1]) > 1.2) ok2 = false;
    if (!ok2 || thin.length < 3) continue;
    group.add(groundStrip(L, thin, 0.36, 0.016, laneMat, 0.15, 0.02));
    for (const p of resample(thin, 0.3)) { occupy(p.x, p.z, 0.2); laneDone.push([p.x, p.z]); }
    row(thin, 0.58, 0.82, (x, z, ry, zone) => house(x, z, ry, zone));
    // 電柱
    for (const p of resample(thin, 1.9)) { const x = p.x - p.dz * 0.24, z = p.z + p.dx * 0.24, y = H(x, z); B.add(T.cyl, '#9a938a', x, y + 0.42, z, 0.022, 0.84, 0.022); B.add(T.box, '#8a837a', x, y + 0.76, z, 0.2, 0.014, 0.014, Math.atan2(p.dx, p.dz)); }
  }
  row(L.scenery.r304.filter((p) => p[1] > -8), 0.86, 0.9, (x, z, ry, zone) => (R() < 0.2 ? shop(x, z, ry, 'tebiro') : house(x, z, ry, zone)));
  row(coastRoad(2.3), 0, 0.95, (x, z, ry, zone) => { if (x > -15 && x < 6) (R() < 0.3 ? shop(x, z, 0, zone) : house(x, z, 0, zone)); });

  // 家並みのすき間：地域ごとの密度で家を足し、向きは近くの道にそろえる
  const DENS = { west: 1, tebiro: 0.8, ofuna: 0.4, yama: 0.75, coastwest: 0.95, shichiri: 1, central: 0.95, kitakamakura: 0.1 };
  for (let i = 0; i < 5200; i++) {
    const x = -19.5 + R() * 27, z = -17 + R() * 26.5, np = L.nearestPath(x, z).d;
    if (np < 1.02 || np > 6.2 || !free(x, z, 0.4)) continue;
    const t = L.nearestTile(x, z).tile, f = L.tangent.get(t.id);
    if (R() > DENS[t.zone] * (np < 3 ? 1 : 0.3)) continue;
    let ry = Math.atan2(f.x, f.z) + Math.PI / 2;
    if ((t.anchor.x - x) * Math.sin(ry) + (t.anchor.z - z) * Math.cos(ry) < 0) ry += Math.PI;
    if (R() < 0.08 && t.zone !== 'west' && t.zone !== 'yama') shop(x, z, ry, t.zone); else house(x, z, ry, t.zone);
  }

  // 手広交差点：横断歩道と信号
  for (const [x, z, a] of [[-7.62, -10.8, 0], [-7.86, -11.8, 0], [-7.15, -11.15, Math.PI / 2]]) for (let i = -2; i <= 2; i++) { const [px, pz] = at(x, z, a + 0.2, i * 0.095, 0); B.add(T.box, '#f7f5ec', px, H(px, pz) + 0.03, pz, 0.045, 0.008, 0.24, a + 0.2); }
  for (const [x, z] of [[-7.3, -10.75], [-8.15, -11.75]]) { const y = H(x, z); B.add(T.cyl, '#7f868a', x, y + 0.3, z, 0.024, 0.6, 0.024); B.add(T.box, '#4a5358', x + 0.09, y + 0.58, z, 0.2, 0.06, 0.04); ['#4fae6a', '#e6b93e', '#d8483c'].forEach((c, i) => B.add(T.bush, c, x + 0.03 + i * 0.06, y + 0.58, z + 0.022, 0.022, 0.022, 0.014)); }
  // 手広の畑
  for (let i = 0, n = 0; i < 300 && n < 7; i++) {
    const x = -17 + R() * 9, z = -13.6 + R() * 6; const a = 0.2, p = site(x, z, a, 1.15, 0.85, 0.7, 0.16);
    if (!p || L.nearestTile(x, z).tile.zone !== 'tebiro' || !free(x, z, 0.6)) continue;
    n++; occupy(x, z, 0.62);
    B.add(T.box, '#93714e', x, p.y - 0.02, z, 1.1, 0.06, 0.8, a);
    const c = pick(['#7cbf4e', '#a8cc52', '#62aa52', '#d9c04e']);
    for (let k = 0; k < 7; k++) { const [px, pz] = at(x, z, a, 0, (k - 3) * 0.105); B.add(T.box, c, px, p.y + 0.03, pz, 1.0, 0.05, 0.05, a); }
  }
  // 海辺：海の家風の小屋、パラソル、ボード、ヤシ、沖のヨット
  for (let x = -15; x < 7; x += 0.62) {
    const xx = x + R() * 0.3, z = coastZ(xx), q = R();
    if (Math.abs(xx + 3.5) < 1.6) continue;
    if (q < 0.34) { const zz = z + 0.02, y = Math.max(H(xx, zz), 0.03), c = pick(['#e8574a', '#f2b63c', '#4aa3c2', '#ffffff', '#f28ba8']); B.add(T.cyl, '#f4f1e8', xx, y + 0.12, zz, 0.014, 0.24, 0.014); B.add(T.hip, c, xx, y + 0.2, zz, 0.28, 0.09, 0.28, R() * 3); B.add(T.box, pick(['#fff3d6', '#bfe0ea', '#f7c9b8']), xx + 0.16, y + 0.012, zz + 0.02, 0.1, 0.012, 0.22, R()); }
    else if (q < 0.46) { const zz = z - 0.04, y = H(xx, zz); B.add(T.wall, pick(['#fdf6e4', '#ff9f7a', '#5fb8c9']), xx, y + 0.1, zz, 0.05, 0.24, 0.018, R()); }
  }
  for (let x = -14.5; x < 6; x += 1.05) { const z = coastZ(x) - 1.06; if (Math.abs(x + 3.5) > 1.9 && free(x, z, -0.1)) palm(x, z, 0.85 + R() * 0.3); }
  for (const [x, z, s] of [[-13, 15.5, 1], [-9.2, 13.6, 0.8], [-6.4, 16, 1.1], [0.8, 14.4, 0.9], [3.4, 13.2, 0.75], [-16.5, 13.4, 0.7]]) { B.add(T.wall, '#ffffff', x, 0.05, z, 0.16 * s, 0.09 * s, 0.5 * s, 0.5); B.add(T.sail, pick(['#ffffff', '#f7d8c8', '#cfe6ee']), x, 0.42 * s, z, 0.32 * s, 0.7 * s, 0.05 * s, 0.5 + Math.PI / 2); }

  // ===== 残りの場所：地域に合わせた林・庭先・草花 =====
  const STEP = 0.52;
  for (let gz = -24; gz <= 14; gz += STEP) for (let gx = -24; gx <= 14; gx += STEP) {
    const x = gx + (R() - 0.5) * STEP * 0.8, z = gz + (R() - 0.5) * STEP * 0.8;
    const sea = z - coastZ(x);
    if (sea > -1.4) { if (sea < -1.0 && R() < 0.2 && free(x, z, 0.12)) pine(x, z, 0.2 + R() * 0.08); continue; }
    const np = L.nearestPath(x, z).d;
    if (np < 0.74) continue;
    const y = H(x, z), nt = L.nearestTile(x, z);
    const zone = nt.d < 6 ? nt.tile.zone : (z < -14 ? 'kitakamakura' : z > 3 ? 'central' : 'yama');
    const season = ZONE_SEASON[zone];
    // 木立のまとまり（低い周波数の濃淡で、林と開けた草地を分ける）
    const grove = 0.5 + 0.5 * Math.sin(x * 0.9 + Math.sin(z * 0.7) * 1.6) * Math.cos(z * 0.8 - x * 0.25);
    const wild = zone === 'kitakamakura' ? 0.75 : y > 1.25 ? 0.9 : np > 5 ? 0.8 : zone === 'ofuna' ? 0.12 : 0.18 + grove * 0.34;
    if (np > 0.95 && free(x, z, 0.17) && R() < wild && (!L.street || np > 2.4 || sight(x, z, y + 0.6, 0.16))) { tree(x, z, season, y > 1.25 || np > 5 ? 1.25 : 0.95, np < 3.4, np > 6 && season === 'spring' ? R() < 0.12 : null); occupy(x, z, 0.13); }
    else if (np < 3.2 && free(x, z, 0.09)) {
      const q = R();
      if (q < 0.3) bush(x, z, pick(GREEN[season]), 0.06 + R() * 0.05);
      else if (q < 0.5) { const c = pick({ spring: ['#f7b6c6', '#fff2a8', '#ffffff'], earlysummer: ['#8fa6e8', '#b9a0e6', '#ffffff'], summer: ['#ffd24d', '#ff9f6b', '#ffffff'], autumn: ['#e8964a', '#d9645a', '#f0d070'] }[season]); for (let k = 0; k < 4; k++) { const fx = x + (R() - 0.5) * 0.24, fz = z + (R() - 0.5) * 0.24; B.add(T.bush, c, fx, H(fx, fz) + 0.022, fz, 0.022, 0.02, 0.022); } }
      else if (q < 0.55) B.add(T.bush, '#b3ab9c', x, y + 0.02, z, 0.07, 0.05, 0.06, R() * 6);
    }
  }

  // ===== 飾りの車（既存の道路だけを走る。ゲームの車とは無関係） =====
  const carGeo = (() => { const g = new THREE.Group(); const m = (geo, c, x, y, z) => { const o = new THREE.Mesh(geo, std(c)); o.position.set(x, y, z); g.add(o); }; m(rbox(0.12, 0.06, 0.25, 0.022, 1), '#ffffff', 0, 0.05, 0); m(rbox(0.105, 0.05, 0.13, 0.018, 1), '#5c6f7e', 0, 0.095, -0.01); m(new THREE.BoxGeometry(0.128, 0.03, 0.045), '#30363c', 0, 0.026, 0.075); m(new THREE.BoxGeometry(0.128, 0.03, 0.045), '#30363c', 0, 0.026, -0.075); return bakeGroup(g).geometry; })();
  const busGeo = (() => { const g = new THREE.Group(); const m = (geo, c, x, y, z) => { const o = new THREE.Mesh(geo, std(c)); o.position.set(x, y, z); g.add(o); }; m(rbox(0.14, 0.15, 0.44, 0.022, 1), '#ffffff', 0, 0.105, 0); m(new THREE.BoxGeometry(0.145, 0.05, 0.4), '#5c6f7e', 0, 0.13, 0); m(new THREE.BoxGeometry(0.146, 0.025, 0.43), '#3f9a6a', 0, 0.07, 0); return bakeGroup(g).geometry; })();
  const traffic = new THREE.Group();
  lively.add(traffic);
  const trafficMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 });
  const lanesT = [L.scenery.r304.slice(0, -4), coastRoad(0.62, -19, 11)].map((p) => resample(p, 0.08));
  const drivers = [];
  lanesT.forEach((pts, k) => { for (let i = 0; i < (k ? 9 : 10); i++) drivers.push({ pts, dir: i % 2 ? 1 : -1, off: i / (k ? 9 : 10), v: 0.42 + (i % 3) * 0.03, bus: i % 5 === 3, c: ['#f2f1ec', '#d9584c', '#5b86b0', '#e8bf4c', '#7d8891', '#69a37e'][(i * 5 + k) % 6] }); });
  // マスの帯を横切る所では小さくして隠す（コマやマスと重ならないように）
  lanesT.forEach((pts) => pts.forEach((p) => { p.y = Math.max(H(p.x, p.z), H(p.x - p.dz * 0.14, p.z + p.dx * 0.14), H(p.x + p.dz * 0.14, p.z - p.dx * 0.14), 0.07) + 0.03; p.k = smoothstep(0.68, 0.95, L.nearestPath(p.x, p.z).d); }));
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
  const tramRail = new Rail(tramPath.map((p) => ({ x: p.x, y: 0, z: p.z })));
  tramPath.forEach((p) => { p.y = Math.max(H(p.x, p.z), 0.07) + 0.035; });
  { // 地面の細かな凹凸をならした高さ
    const ys = tramPath.map((_, i) => { let q = 0, n = 0; for (let k = -10; k <= 10; k++) { const p = tramPath[i + k]; if (p) { q += p.y; n++; } } return q / n; });
    tramRail.p.forEach((p, i) => { p.y = ys[i]; });
  }
  const rides = [
    { o: tram, dy: 0, run: new Shuttle(new Rail(tramRail.p), { v: 1.05, a: 0.3, dwell: 2.4 }) },
    { o: monoCar, dy: -0.4, run: new Shuttle(new Rail(mpts), { v: 1.35, a: 0.3, dwell: 2.6, start: 9 }) }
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
    group, labels: LM, plots, signs, houseCount, rides,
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
