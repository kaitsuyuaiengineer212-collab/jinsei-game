/*
 * 景観：道路・鉄道・モノレール・樹木・住宅・ランドマーク・住宅区画
 * 装飾はゲームの判定とは無関係。位置は seed 固定で毎回同じ街になる。
 * 形は角を丸めた箱・なめらかな樹冠・軒の出のある屋根で、実際の街並みに寄せた独自造形。
 */
import * as THREE from 'three';
import { ROADS, MONORAIL, coastRoad, coastZ, resample, rng, smoothstep } from './layout.js';
import { std, rbox, merge, gableRoofGeo, gableFillGeo, hipRoofGeo, broadleafGeo, coniferGeo, pineGeo, trunkGeo } from './models.js';
import { buildLandmarks } from './landmarks.js';

// ---------- 地形に沿う帯（道路・線路） ----------
function groundStrip(L, poly, width, lift, mat, step = 0.2, edgeDrop = 0.02, footW = width) {
  const pts = resample(poly, step);
  const pos = [], idx = [];
  // 断面：路肩を少し下げて丸みを出す
  const prof = [[-width / 2 - 0.02, -edgeDrop], [-width / 2, 0], [width / 2, 0], [width / 2 + 0.02, -edgeDrop]];
  pts.forEach((p) => {
    const rx = -p.dz, rz = p.dx;
    const y = Math.max(L.height(p.x - rx * footW / 2, p.z - rz * footW / 2), L.height(p.x + rx * footW / 2, p.z + rz * footW / 2), L.height(p.x, p.z), 0.07) + lift;
    for (const [o, h] of prof) pos.push(p.x + rx * o, y + h, p.z + rz * o);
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

// ---------- インスタンス化した部品 ----------
class Batch {
  constructor(geo, mat, max, cast = true) {
    this.mesh = new THREE.InstancedMesh(geo, mat, max);
    this.mesh.castShadow = cast;
    this.mesh.receiveShadow = true;
    this.n = 0;
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.e = new THREE.Euler();
    this.c = new THREE.Color();
    this.v = new THREE.Vector3();
    this.s = new THREE.Vector3();
  }
  add(x, y, z, sx, sy, sz, ry, color) {
    if (this.n >= this.mesh.count) return;
    this.e.set(0, ry || 0, 0);
    this.q.setFromEuler(this.e);
    this.m.compose(this.v.set(x, y, z), this.q, this.s.set(sx, sy, sz));
    this.mesh.setMatrixAt(this.n, this.m);
    if (color != null) this.mesh.setColorAt(this.n, this.c.set(color));
    this.n++;
  }
  done() {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    this.mesh.computeBoundingSphere();
    return this.mesh;
  }
}

// ---------- 季節の木の色 ----------
const TREE_COLORS = {
  spring: ['#5b9e4b', '#68ab52', '#4e9446', '#f6b6c6', '#f9c4d2', '#eea3b8'],
  earlysummer: ['#5aae4f', '#71bb55', '#4a9f4a', '#82c260'],
  summer: ['#3f8f46', '#4b9c4e', '#357f40', '#56a656'],
  autumn: ['#d98a3a', '#cf6a33', '#e2b04a', '#c25038', '#6a9a4a', '#b5873a'],
};
const ZONE_SEASON = { west: 'spring', yama: 'spring', tebiro: 'earlysummer', ofuna: 'summer', coastwest: 'summer', shichiri: 'summer', kitakamakura: 'autumn', central: 'autumn' };
// 日本の住宅地らしい落ち着いた色
const ROOF_COLORS = ['#4a4f57', '#5a4033', '#3b4a5e', '#6b6e72', '#3f5246', '#7a4a36', '#55575c'];
const WALL_COLORS = ['#f6f2e8', '#efe7d6', '#e9e4dc', '#e4e8ea', '#f2eadb', '#ddd3c2', '#f8f6f1'];

// 共有 uniform：カメラ位置と注目点（車）。この線分の近くの装飾は網目状に透ける
export const OCCLUDE = { uCam: { value: new THREE.Vector3() }, uCar: { value: new THREE.Vector3() }, uOn: { value: 0 } };
export function addOcclusionFade(mat) {
  if (mat.userData.occl) return;
  mat.userData.occl = true;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, OCCLUDE);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vKWorld;')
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
          if (d < 0.55) discard;
          if (d < 0.95 && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 1.0) discard;
        }
      }`);
  };
  mat.customProgramCacheKey = () => 'occl';
}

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
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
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
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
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
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

export function buildProps(L, opt = {}) {
  const group = new THREE.Group();
  group.name = 'props';
  const R = rng(20261219);
  const occupied = []; // [x, z, r]
  const free = (x, z, r) => occupied.every(([ox, oz, or]) => (ox - x) ** 2 + (oz - z) ** 2 > (or + r) ** 2);
  const occupy = (x, z, r) => occupied.push([x, z, r]);
  const H = (x, z) => L.height(x, z);
  const LM = [];
  const label = (text, x, y, z) => LM.push({ text, x, y, z });

  // ===== 道路（歩道つき） =====
  const roadMat = std('#7b7e84', { roughness: 0.9 }), walkMat = std('#d6d1c4', { roughness: 0.95 });
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xf4f1e6 });
  const roadPolys = [ROADS.r304, ROADS.wakamiya, coastRoad(0.62)];
  const roadW = [0.5, 0.56, 0.6];
  roadPolys.forEach((poly, i) => {
    group.add(groundStrip(L, poly, roadW[i] + 0.16, 0.014, walkMat, 0.2, 0.03));
    group.add(groundStrip(L, poly, roadW[i], 0.022, roadMat, 0.2, 0.02, roadW[i] + 0.16));
    group.add(dashedLine(L, poly, 0.03, lineMat));
    for (const p of resample(poly, 0.35)) occupy(p.x, p.z, roadW[i] / 2 + 0.16);
  });
  // 若宮大路の段葛（一段高い参道）
  group.add(groundStrip(L, [[4.95, 7.6], [4.95, -0.2]], 0.22, 0.07, std('#d9c9a3'), 0.2, 0.06));

  // ===== 線路 =====
  const ballast = std('#a39785', { roughness: 1 }), railM = std('#6e7075', { metalness: 0.5, roughness: 0.4 });
  const railStrip = (poly, w) => {
    group.add(groundStrip(L, poly, w, 0.012, ballast));
    for (const off of [-0.075, 0.075]) {
      const shifted = poly.map(([x, z], i) => { const a = poly[Math.max(0, i - 1)], b = poly[Math.min(poly.length - 1, i + 1)]; const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [x - dz / l * off, z + dx / l * off]; });
      group.add(groundStrip(L, shifted, 0.02, 0.034, railM, 0.2, 0.005));
    }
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
  const monoCurve = new THREE.CatmullRomCurve3(MONORAIL.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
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
    group.add(col);
    const arm = new THREE.Mesh(rbox(side + 0.14, 0.08, 0.1, 0.03), pillarMat);
    arm.position.set((cx + p.x) / 2, y1, (cz + p.z) / 2);
    arm.rotation.y = Math.atan2(p.sx, p.sz) + Math.PI / 2;
    arm.castShadow = true;
    group.add(arm);
    const hang = new THREE.Mesh(rbox(0.08, 0.1, 0.12, 0.03), pillarMat);
    hang.position.set(p.x, y1 - 0.08, p.z);
    group.add(hang);
  }
  const monoCar = makeMonoCar();
  group.add(monoCar);

  // ===== ランドマーク =====
  buildLandmarks({ group, H, occupy, free, label, L, monoY, monoDir, train: (x, z, ry, n, body, stripe) => { const t = makeTrain(n, body, stripe); t.position.set(x, Math.max(H(x, z), 0.07) + 0.02, z); t.rotation.y = ry; return t; } });
  // 並木（西鎌倉の並木通り・鎌倉山の桜並木・段葛の桜）
  const avenue = [];
  for (const id of ['T02', 'T03', 'T04', 'T05']) {
    const p = L.tilePos(id), f = L.tangent.get(id);
    for (const side of [-1, 1]) for (const s of [-0.35, 0.35]) avenue.push([p.x + (-f.z) * side * 0.86 + f.x * s, p.z + f.x * side * 0.86 + f.z * s, 'spring']);
  }
  for (const id of ['T38', 'T39', 'T40', 'T41']) {
    const p = L.tilePos(id), f = L.tangent.get(id);
    for (const side of [-1, 1]) avenue.push([p.x + (-f.z) * side * 0.88, p.z + f.x * side * 0.88, 'spring']);
  }
  for (let z = 7.2; z > 0.9; z -= 0.75) avenue.push([4.95, z, 'spring', 0.25]);

  // ===== 住宅区画（T47の購入住宅が建つ場所）：低い生け垣で囲った芝生 =====
  const plotCenters = { west: [-12.3, -0.4], tebiro: [-15.6, -10.4], yama: [-4.6, -4.4] };
  const plots = {};
  const lawnMat = std('#9cc96e', { roughness: 1 }), hedgeMat = std('#4f8a45', { roughness: 0.9 });
  const plotLawnGeo = (() => {
    const sh = new THREE.Shape(); const h = 0.34, r = 0.14;
    sh.moveTo(-h + r, -h); sh.lineTo(h - r, -h); sh.quadraticCurveTo(h, -h, h, -h + r);
    sh.lineTo(h, h - r); sh.quadraticCurveTo(h, h, h - r, h); sh.lineTo(-h + r, h);
    sh.quadraticCurveTo(-h, h, -h, h - r); sh.lineTo(-h, -h + r); sh.quadraticCurveTo(-h, -h, -h + r, -h);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 8 });
    g.rotateX(-Math.PI / 2);
    return g;
  })();
  const plotHedgeGeo = (() => {
    // 丸角の四角を一周し、西側に入口の切れ目を残す
    const h = 0.33, r = 0.13, pts = [];
    const corner = (cx, cz, a0) => { for (let i = 0; i <= 6; i++) { const a = a0 + (i / 6) * Math.PI / 2; pts.push(new THREE.Vector3(cx + Math.cos(a) * r, 0, cz + Math.sin(a) * r)); } };
    pts.push(new THREE.Vector3(-h, 0, -0.06));
    corner(-h + r, -h + r, Math.PI);
    corner(h - r, -h + r, Math.PI * 1.5);
    corner(h - r, h - r, 0);
    corner(-h + r, h - r, Math.PI * 0.5);
    pts.push(new THREE.Vector3(-h, 0, 0.12));
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 64, 0.032, 8, false);
    g.scale(1, 1.25, 1);
    return g;
  })();
  const hedgeGeos = [];
  for (const [rid, [cx, cz]] of Object.entries(plotCenters)) {
    const cands = [];
    for (let gx = -4; gx <= 4; gx++) for (let gz = -4; gz <= 4; gz++) {
      const x = cx + gx * 0.95, z = cz + gz * 0.95;
      if (L.nearestPath(x, z).d < 1.0 || !free(x, z, 0.4)) continue;
      const y0 = H(x - 0.3, z - 0.3), y1 = H(x + 0.3, z + 0.3);
      if (Math.abs(y0 - y1) > 0.35 || z > coastZ(x) - 1.5) continue;
      cands.push([x, z, gx * gx + gz * gz]);
    }
    cands.sort((a, b) => a[2] - b[2]);
    plots[rid] = [];
    for (const [x, z] of cands) {
      if (plots[rid].length >= 8) break;
      if (!free(x, z, 0.42)) continue;
      const y = H(x, z);
      // 角を丸めた芝生と、入口を空けて囲う丸い生け垣
      const lot = new THREE.Mesh(plotLawnGeo, lawnMat);
      lot.position.set(x, y + 0.004, z); lot.receiveShadow = true; group.add(lot);
      const hg = plotHedgeGeo.clone(); hg.translate(x, y + 0.035, z); hedgeGeos.push(hg);
      occupy(x, z, 0.5);
      plots[rid].push({ x, y, z });
    }
  }

  if (hedgeGeos.length) { const hm = new THREE.Mesh(merge(hedgeGeos), hedgeMat); hm.castShadow = true; group.add(hm); }

  // ===== 樹木と街並み（seed固定で自動配置） =====
  const white = () => std('#ffffff');
  const trunkB = new Batch(trunkGeo(), std('#7d5c40'), 4200);
  const broadB = [0, 1, 2].map((k) => new Batch(broadleafGeo(k), white(), 1600));
  const coneB = new Batch(coniferGeo(), white(), 1500);
  const pineB = new Batch(pineGeo(), white(), 600);
  const wallB = new Batch(rbox(1, 1, 1, 0.07, 2), white(), 1700);
  const gableB = new Batch(gableRoofGeo(), white(), 1200);
  const fillB = new Batch(gableFillGeo(), white(), 1200);
  const hipB = new Batch(hipRoofGeo(0.4), white(), 800);
  const glassMat = std('#3a5066', { roughness: 0.15, metalness: 0.35 });
  const winB = new Batch(rbox(1, 1, 1, 0.2, 1), glassMat, 4200, false);
  const doorB = new Batch(rbox(1, 1, 1, 0.2, 1), std('#6a4a33'), 1200, false);
  const flatRoofB = new Batch(rbox(1, 1, 1, 0.15, 2), white(), 600);
  const bandB = new Batch(rbox(1, 1, 1, 0.2, 1), std('#eef0f0', { roughness: 0.6 }), 3000, false);

  const tree = (x, z, season, scale = 1) => {
    const y = H(x, z);
    const cols = TREE_COLORS[season] || TREE_COLORS.summer;
    let c = cols[Math.floor(R() * cols.length)];
    if (season === 'spring' && R() < 0.45) c = cols[3 + Math.floor(R() * 3)];
    const s = (0.15 + R() * 0.13) * scale;
    if (season === 'summer' && R() < 0.3) {
      trunkB.add(x, y, z, 0.045, s * 0.7, 0.045, 0);
      coneB.add(x, y + s * 0.35, z, s * 1.7, s * 2.6, s * 1.7, R() * 6, c);
    } else {
      trunkB.add(x, y, z, 0.04, s * 1.5, 0.04, 0);
      broadB[Math.floor(R() * 3)].add(x, y + s * 1.65, z, s * 0.95, s * (0.85 + R() * 0.25), s * 0.95, R() * 6, c);
    }
  };
  const pine = (x, z, s = 0.22) => {
    const y = H(x, z);
    trunkB.add(x, y, z, 0.035, s * 2.2, 0.035, 0);
    pineB.add(x, y + s * 2.2, z, s, s, s, R() * 6, R() < 0.5 ? '#3b7a45' : '#4a8a4c');
  };
  for (const [x, z, s, sc] of avenue) { if (L.nearestPath(x, z).d > 0.66 && free(x, z, 0.15)) { tree(x, z, s, sc || 1.15); occupy(x, z, 0.22); } }

  // 戸建て：丸みのある壁、軒の出のある切妻／寄棟屋根、窓とドア
  const house = (x, z, ry, w, d, h, wall, roofC) => {
    const y = H(x, z);
    wallB.add(x, y + h / 2, z, w, h, d, ry, wall);
    const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
    const long = w >= d;
    if (R() < 0.62) {
      // 棟を長手方向（ローカルX）に通すため、屋根の押し出し方向（Z）を回す
      const rh = Math.min(w, d) * 0.42;
      const rr = ry + (long ? Math.PI / 2 : 0);
      gableB.add(x, y + h - 0.01, z, (long ? d : w) + 0.12, rh, (long ? w : d) + 0.1, rr, roofC);
      fillB.add(x, y + h - 0.01, z, (long ? d : w) - 0.02, rh * 0.86, (long ? w : d) - 0.02, rr, wall);
    } else {
      hipB.add(x, y + h, z, (long ? d : w) + 0.12, Math.min(w, d) * 0.36, (long ? w : d) + 0.12, ry + (long ? Math.PI / 2 : 0), roofC);
    }
    // 窓（正面2・側面1）とドア
    for (const s of [-0.24, 0.22]) winB.add(x + fx * (d / 2) + rx * w * s, y + h * 0.56, z + fz * (d / 2) + rz * w * s, w * 0.2, h * 0.28, 0.02, ry);
    winB.add(x + rx * (w / 2), y + h * 0.56, z + rz * (w / 2), 0.02, h * 0.28, d * 0.3, ry);
    doorB.add(x + fx * (d / 2) + rx * w * 0.02, y + h * 0.24, z + fz * (d / 2) + rz * w * 0.02, w * 0.14, h * 0.44, 0.02, ry);
  };
  // 中層の建物：階ごとの窓の帯とバルコニーの白い帯
  const building = (x, z, ry, w, d, h, wall) => {
    const y = H(x, z);
    wallB.add(x, y + h / 2, z, w, h, d, ry, wall);
    flatRoofB.add(x, y + h + 0.02, z, w + 0.04, 0.05, d + 0.04, ry, '#8d9196');
    const fl = Math.max(2, Math.floor(h / 0.2));
    const fx = Math.sin(ry), fz = Math.cos(ry);
    for (let f = 0; f < fl; f++) {
      const yy = y + 0.1 + f * (h - 0.12) / fl + 0.04;
      for (const s of [1, -1]) {
        winB.add(x + fx * s * (d / 2), yy + 0.02, z + fz * s * (d / 2), w * 0.88, 0.07, 0.02, ry);
        bandB.add(x + fx * s * (d / 2 + 0.015), yy - 0.035, z + fz * s * (d / 2 + 0.015), w * 0.92, 0.035, 0.03, ry);
      }
    }
    if (R() < 0.5) wallB.add(x + 0.05, y + h + 0.08, z, w * 0.25, 0.12, d * 0.3, ry, '#c9ccd0');
  };

  const urbanCenters = [[-7.0, -16.4, 3.2, 1.0], [0.6, 3.0, 2.4, 0.9], [2.2, 5.4, 2.2, 0.7], [-11.5, 1.0, 2.6, 0.55]];
  const urbanness = (x, z) => Math.max(0, ...urbanCenters.map(([ux, uz, r, w]) => w * smoothstep(r * 1.6, r * 0.4, Math.hypot(x - ux, z - uz))));
  const STEP = 0.6;
  for (let gz = -24; gz <= 14; gz += STEP) for (let gx = -24; gx <= 14; gx += STEP) {
    const x = gx + (R() - 0.5) * STEP * 0.7, z = gz + (R() - 0.5) * STEP * 0.7;
    const sea = z - coastZ(x);
    // 海岸の松林
    if (sea > -1.35) { if (sea < -0.95 && R() < 0.12 && free(x, z, 0.18)) pine(x, z, 0.18 + R() * 0.08); continue; }
    const np = L.nearestPath(x, z);
    const y = H(x, z);
    const nt = L.nearestTile(x, z);
    const zone = nt.d < 6 ? nt.tile.zone : (z < -14 ? 'kitakamakura' : z > 3 ? 'central' : 'yama');
    const season = ZONE_SEASON[zone];
    const slope = Math.abs(H(x + 0.3, z) - H(x - 0.3, z)) + Math.abs(H(x, z + 0.3) - H(x, z - 0.3));
    const u = urbanness(x, z);
    const far = np.d > 8;
    if (np.d < 0.85) continue;
    const residential = (zone === 'west' || zone === 'tebiro' || zone === 'yama' || zone === 'coastwest' || zone === 'shichiri' || zone === 'central' || zone === 'ofuna') && y < 1.9 && slope < 0.55;
    const pHouse = residential ? (0.36 + u * 0.4) * (far ? 0.4 : 1) : 0;
    const r0 = R();
    if (r0 < pHouse && np.d > 1.05 && free(x, z, 0.36)) {
      const t = nt.tile, f = L.tangent.get(t.id);
      const ry = Math.atan2(f.x, f.z) + (R() < 0.5 ? 0 : Math.PI / 2);
      const tall = u > 0.45 && np.d > 1.9 && R() < 0.6;
      if (tall) {
        const w = 0.6 + R() * 0.35, d = 0.5 + R() * 0.3, h = 0.6 + R() * 0.8;
        building(x, z, ry, w, d, h, WALL_COLORS[Math.floor(R() * WALL_COLORS.length)]);
        occupy(x, z, Math.max(w, d) * 0.62);
      } else {
        const w = 0.42 + R() * 0.22, d = 0.36 + R() * 0.18, h = 0.3 + R() * 0.16;
        house(x, z, ry, w, d, h, WALL_COLORS[Math.floor(R() * WALL_COLORS.length)], ROOF_COLORS[Math.floor(R() * ROOF_COLORS.length)]);
        occupy(x, z, Math.max(w, d) * 0.62);
        // 庭木
        if (R() < 0.35) { const a = R() * 6; const tx = x + Math.cos(a) * 0.36, tz = z + Math.sin(a) * 0.36; if (L.nearestPath(tx, tz).d > 1.0 && free(tx, tz, 0.08)) tree(tx, tz, season, 0.55); }
      }
      continue;
    }
    const pTree = y > 1.3 || slope > 0.5 ? 0.92 : far ? 0.7 : 0.4;
    if (np.d > 1.15 && R() < pTree && free(x, z, 0.2)) { tree(x, z, season, y > 1.3 ? 1.3 : 1); if (R() < 0.5 && L.nearestPath(x + 0.25, z + 0.2).d > 1.15 && free(x + 0.25, z + 0.2, 0.15)) tree(x + 0.25, z + 0.2, season, 0.8); }
  }
  for (const b of [trunkB, ...broadB, coneB, pineB, wallB, gableB, fillB, hipB, flatRoofB]) group.add(b.done());
  for (const b of [winB, doorB, bandB]) group.add(b.done());

  group.traverse((o) => { if (o.isMesh && o.material && !o.material.isMeshBasicMaterial) addOcclusionFade(o.material); });
  return {
    group, labels: LM, plots,
    update(t) {
      // 路面電車：海沿いを往復（端でゆっくり）
      const n = tramPath.length;
      const ph = (t * 0.03) % 2;
      const uu = ph < 1 ? ph : 2 - ph;
      const se = uu * uu * (3 - 2 * uu);
      const p = tramPath[Math.floor(se * (n - 1))];
      tram.position.set(p.x, Math.max(H(p.x, p.z), 0.07) + 0.035, p.z);
      tram.rotation.y = Math.atan2(p.dx, p.dz);
      // モノレール：大船〜西鎌倉を往復
      const ph2 = (t * 0.04 + 0.3) % 2;
      const u2 = ph2 < 1 ? ph2 : 2 - ph2;
      const s2 = u2 * u2 * (3 - 2 * u2);
      const mp = mpts[Math.floor(s2 * (mpts.length - 1))];
      monoCar.position.set(mp.x, mp.y - 0.4, mp.z);
      monoCar.rotation.y = Math.atan2(mp.sx, mp.sz);
    }
  };
}
