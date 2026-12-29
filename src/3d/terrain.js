/*
 * 地形と海。海岸の格子は海岸線に沿わせ、岬の崖がのこぎり状に崩れないようにする
 */
import * as THREE from 'three';
import { coastZ, resample, ZONE_SEASON_GRASS, smoothstep } from './layout.js';

const C = (hex) => new THREE.Color(hex);
const AUTUMN_FOREST = C('#9c7a3c');
const FOREST_SPRING = C('#6da055');
const SAND = C('#f0dfae');
const WET_SAND = C('#d8c48a');
const PAVE = C('#c9c6bb');

export const TERRAIN_BOUNDS = { x0: -30, x1: 20, z0: -32, z1: 26 };

export function buildTerrain(L, opts = {}) {
  const { x0, z0, z1 } = TERRAIN_BOUNDS, x1 = L.land ? L.land.edge : TERRAIN_BOUNDS.x1, step = opts.step || 0.3, nx = Math.ceil((x1 - x0) / step);
  // 南北の刻み：海岸の近くだけ細かくする
  const rows = []; for (let z = z0; z < z1 + 0.01;) { rows.push(z); z += z > 7.8 && z < 12 ? step / 2 : step; }
  const nz = rows.length - 1, W = nx + 1, bend = (x, z) => (coastZ(x) - 10.2) * Math.exp(-(((z - 10.2) / 2.8) ** 2));
  const zones = Object.keys(ZONE_SEASON_GRASS), zoneColor = Object.fromEntries(zones.map((z) => [z, C(ZONE_SEASON_GRASS[z])])), urban = opts.urban || [];
  // 地域ごとの草色（近いマスの地域で重み付け）と、秋の割合
  const tint = new THREE.Color(), BASE = C('#86b85c'), zoneTint = (x, z) => {
    let r = 0, g = 0, b = 0, w = 0, a = 0, aw = 0;
    for (const t of L.tiles) {
      const d2 = (t.anchor.x - x) ** 2 + (t.anchor.z - z) ** 2; if (d2 > 80) continue;
      const q = Math.exp(-d2 / 9), v = Math.exp(-d2 / 12), c = zoneColor[t.zone]; r += c.r * q; g += c.g * q; b += c.b * q; w += q; aw += v; if (t.zone === 'kitakamakura' || t.zone === 'central') a += v;
    }
    if (w < 1e-3) tint.copy(BASE); else { tint.setRGB(r / w, g / w, b / w); if (w < 0.6) tint.lerp(BASE, 1 - w / 0.6); }
    return aw > 1e-3 ? a / aw : 0;
  };
  const pos = new Float32Array(W * (nz + 1) * 3), col = new Float32Array(pos.length), full = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const k = (j * W + i) * 3, x = x0 + i * step, z = rows[j] + bend(x, rows[j]); pos[k] = x; pos[k + 1] = L.height(x, z); pos[k + 2] = z; }
  // 広げた盤面：車道の真下の点だけ少し下げる（網目の粗さで、草地が道の上へ出ないように。道の板に隠れて見えない）
  if (L.land) {
    const low = new Set(); for (const q of L.net.roads) for (const p of resample(q.pts, 0.1)) for (let i = Math.floor((p.x - 0.5 - x0) / step), i1 = Math.ceil((p.x + 0.5 - x0) / step); i <= i1; i++) for (let j = 0; j <= nz; j++) { if (i < 0 || i > nx || Math.abs(rows[j] - p.z) > 2) continue; const k = (j * W + i) * 3; if (Math.hypot(pos[k] - p.x, pos[k + 2] - p.z) < q.w / 2 + 0.04) low.add(k); }
    for (const k of low) pos[k + 1] -= 0.03;
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * W + i, b = a + 1, c = a + W, d = c + 1; full.push(a, c, b, b, c, d); }
  const all = new THREE.BufferGeometry(); all.setAttribute('position', new THREE.BufferAttribute(pos, 3)); all.setIndex(full); all.computeVertexNormals();
  const nor = all.attributes.normal, tmp = new THREE.Color(), forest = new THREE.Color(), q = new THREE.Color();
  const SEA1 = C('#e6d6a4'), SEA2 = C('#4f9fae'), DRY = C('#f6e9c4'), GRASS2 = C('#6f9e4a'), EDGE1 = C('#a7cf78'), CLIFF = C('#c3ab84'), CLIFF2 = C('#8d7b62'), EARTH = C('#8a8f55');
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const k = (j * W + i) * 3, x = pos[k], y = pos[k + 1], z = pos[k + 2], ny = nor.getY(k / 3), s = z - coastZ(x), n1 = noise(x * 0.9, z * 0.9), n2 = noise(x * 3.1 + 7, z * 3.1 - 3);
    const autumn = zoneTint(x, z);
    tmp.copy(tint).lerp(GRASS2, n1 * 0.35).offsetHSL(0, -0.03, (n2 - 0.5) * 0.045);
    forest.copy(FOREST_SPRING).lerp(AUTUMN_FOREST, autumn * 0.24); tmp.lerp(forest, smoothstep(0.9, 2.4, y) * 0.8);
    if (ny < 0.86) tmp.lerp(EARTH, smoothstep(0.86, 0.6, ny) * 0.3); // 急な斜面は、土の見える草地
    for (const u of urban) { const d = Math.hypot(x - u[0], z - u[1]); if (d < u[2]) tmp.lerp(PAVE, smoothstep(u[2], u[2] * 0.55, d) * 0.8); }
    const np = s < -1 ? L.nearestPath(x, z, 1).d : 9; if (np < 1.0) tmp.lerp(EDGE1, smoothstep(1.0, 0.6, np) * 0.35);
    // 浜と磯：草 → 乾いた砂 → 濡れた砂 → 海の底。高い所の海ぎわは、地層の見える崖にする
    if (s > -1.7) {
      const sand = smoothstep(-1.15, -0.85, s + (n2 - 0.5) * 0.25), cliff = smoothstep(0.34, 0.62, y) * smoothstep(0.95, 0.72, ny);
      q.copy(SAND).lerp(DRY, n2 * 0.6); q.lerp(WET_SAND, smoothstep(0.14, 0.44, s + (n1 - 0.5) * 0.08) * 0.75); if (s > 0.44) q.lerp(SEA1, 0.5).lerp(SEA2, smoothstep(0.55, 3.2, s));
      tmp.lerp(q, sand * (1 - smoothstep(0.4, 0.62, y)));
      if (cliff > 0) { q.copy(CLIFF).lerp(CLIFF2, 0.5 + 0.5 * Math.sin(y * 26 + n1 * 3)); tmp.lerp(q, cliff * smoothstep(-1.5, -0.9, s)); }
    }
    col[k] = tmp.r; col[k + 1] = tmp.g; col[k + 2] = tmp.b;
  }
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
  // 近くで見たときの、草むらと砂のごく弱い濃淡（遠くではちらつかないよう消す）
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vLand;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLand = position.xz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vLand;' + NOISE).replace('#include <color_fragment>', `#include <color_fragment>
      float lw = max(fwidth(vLand.x), fwidth(vLand.y)), g1 = kNoise(vLand * 5.0), g2 = kNoise(vLand * vec2(17.0, 21.0) + 5.0);
      diffuseColor.rgb *= 1.0 + (g1 - 0.5) * 0.1 * (1.0 - smoothstep(0.03, 0.12, lw)) + (g2 - 0.5) * 0.11 * (1.0 - smoothstep(0.008, 0.03, lw));`);
  };
  const pa = all.attributes.position, ca = new THREE.BufferAttribute(col, 3), group = new THREE.Group(), C2 = 28; // 28升ごとに分ける
  group.name = 'terrain';
  for (let cj = 0; cj < nz; cj += C2) for (let ci = 0; ci < nx; ci += C2) {
    const idx = [], box = new THREE.Box3(), v = new THREE.Vector3();
    for (let j = cj; j < Math.min(nz, cj + C2); j++) for (let i = ci; i < Math.min(nx, ci + C2); i++) { const o = (j * nx + i) * 6; for (let e = 0; e < 6; e++) idx.push(full[o + e]); box.expandByPoint(v.fromArray(pos, full[o] * 3)); box.expandByPoint(v.fromArray(pos, full[o + 5] * 3)); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', pa); geo.setAttribute('normal', nor); geo.setAttribute('color', ca); geo.setIndex(idx); geo.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; group.add(m);
  }
  // 建物や木の足もとを、ふんわり暗くする（接地の陰）。list … [x, z, 半径, 濃さ]
  group.userData.shade = (list) => {
    const dark = new Float32Array(W * (nz + 1)).fill(1);
    for (const [x, z, r, a] of list) {
      const R = r + 0.34, zz = z - bend(x, z), i0 = Math.max(0, Math.floor((x - R - x0) / step)), i1 = Math.min(nx, Math.ceil((x + R - x0) / step)); let j0 = rows.findIndex((v) => v > zz - R - 0.6); if (j0 < 0) continue;
      for (let j = Math.max(0, j0 - 1); j <= nz && rows[j] < zz + R + 0.6; j++) for (let i = i0; i <= i1; i++) { const k = j * W + i, d = Math.hypot(pos[k * 3] - x, pos[k * 3 + 2] - z); if (d < R) dark[k] = Math.min(dark[k], 1 - a * (1 - smoothstep(r * 0.55, R, d))); }
    }
    for (let k = 0; k < dark.length; k++) if (dark[k] < 1) { const d = dark[k]; col[k * 3] *= d; col[k * 3 + 1] *= d * 0.4 + 0.6 * Math.sqrt(d); col[k * 3 + 2] *= d; }
    ca.needsUpdate = true;
  };
  return group;
}

// なめらかな乱数（影の計算に頼らない、軽い模様づくり）
const NOISE = `
float kHash(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
float kNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(kHash(i), kHash(i + vec2(1.0, 0.0)), f.x), mix(kHash(i + vec2(0.0, 1.0)), kHash(i + vec2(1.0, 1.0)), f.x), f.y); }`;

function hash(x, z) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(z | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function noise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/*
 * 海：1枚の面とシェーダーだけで描く（毎フレーム形を作り直さない）
 *   色 … 岸は砂が透ける淡い水色、沖へ向かって青が深くなる。海の底の濃淡を、ゆっくりした模様で重ねる
 *   波 … 沖から岸へ寄せ、浅い所で白く崩れて消える細い波。場所ごとに途切れ、間隔も一定にしない
 *   光 … 細かなうねりの法線で太陽の反射を散らす。遠くでは細かい成分を消して、ちらつきを防ぐ
 */
const SHORE = 0.48; // 海岸線（coastZ）から、水ぎわまでの距離
export function buildSea(L) {
  const { x0 } = TERRAIN_BOUNDS, x1 = L.land ? L.land.edge : TERRAIN_BOUNDS.x1, w = x1 - x0 + 40, d = 34, geo = new THREE.PlaneGeometry(w, d, 120, 60).rotateX(-Math.PI / 2), P = geo.attributes.position;
  geo.translate((x0 + x1) / 2, 0, d / 2);
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), u = P.getZ(i) / d, off = -0.5 + (d + 0.5) * u * u; P.setZ(i, coastZ(Math.max(x0 - 4, Math.min(x1 + 4, x))) + off); } // 岸に沿わせ、岸の近くを細かく
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, roughness: 0.4, metalness: 0, depthWrite: false }), uT = { value: 0 };
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uT = uT;
    const COAST = 'float coast(float x) { return 10.2 + 0.06 * (x + 14.0) + 1.25 * exp(-pow((x + 3.5) / 1.3, 2.0)) + ' + SHORE + '; }';
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;\nvarying vec2 vSea;\n' + COAST).replace('#include <begin_vertex>', `#include <begin_vertex>
        vSea = position.xz;
        float calm = smoothstep(0.2, 3.0, position.z - coast(position.x));
        transformed.y += calm * (0.03 * sin(position.x * 0.8 + uT * 0.8) + 0.024 * sin(position.z * 1.1 - uT * 0.7 + position.x * 0.3));`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uT;\nvarying vec2 vSea;\n' + COAST + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float s = vSea.y - coast(vSea.x), px = max(fwidth(vSea.x), fwidth(vSea.y));
        float bed = kNoise(vSea * 0.55 + 3.0) * 0.6 + kNoise(vSea * 1.4) * 0.4;
        vec3 sea = mix(vec3(0.42, 0.80, 0.76), vec3(0.10, 0.52, 0.64), smoothstep(0.0, 2.4, s + (bed - 0.5) * 1.1));
        sea = mix(sea, vec3(0.025, 0.21, 0.42), smoothstep(1.8, 9.0, s + (bed - 0.5) * 2.4));
        sea *= 0.93 + 0.14 * kNoise(vSea * vec2(0.32, 0.9) + vec2(uT * 0.05, -uT * 0.07));
        float a = mix(0.18, 0.95, smoothstep(-0.05, 1.3, s));
        // 浅い所の底でゆれる光の網
        vec2 cp = vSea * 3.4 + vec2(kNoise(vSea * 2.0 + uT * 0.22), kNoise(vSea * 2.0 - uT * 0.19)) * 1.6;
        float net = pow(1.0 - abs(kNoise(cp) * 2.0 - 1.0), 7.0); sea += 0.16 * net * (1.0 - smoothstep(0.4, 1.9, s)) * smoothstep(0.02, 0.3, s) * (1.0 - smoothstep(0.02, 0.07, px));
        // 岸へ寄せる白い波（3本）
        float foam = 0.0, lx = vSea.x;
        for (int i = 0; i < 3; i++) {
          float fi = float(i), p = fract(uT * 0.062 + fi / 3.0 + 0.16 * sin(lx * 0.21 + fi * 2.1) + 0.05 * sin(lx * 0.83 + fi)), go = 1.0 - pow(1.0 - p, 1.5);
          float line = mix(1.9, 0.0, go) + (kNoise(vec2(lx * 1.7 + fi * 9.0, uT * 0.12)) - 0.5) * 0.3 + (kNoise(vec2(lx * 6.0, fi * 5.0 + uT * 0.3)) - 0.5) * 0.09;
          float q = s - line, wide = mix(0.018, 0.05, p) + px * 0.7, live = smoothstep(0.12, 0.42, p) * (1.0 - smoothstep(0.86, 1.0, p));
          float part = smoothstep(0.3, 0.62, kNoise(vec2(lx * 0.75 + fi * 13.0, floor(uT * 0.062 + fi / 3.0) * 7.0)));
          float lace = smoothstep(0.5, 0.75, kNoise(vSea * vec2(9.0, 13.0) + vec2(0.0, uT * 0.4))) * smoothstep(0.3, 0.0, q) * step(0.0, q) * 0.55;
          foam = max(foam, live * mix(0.35, 1.0, part) * max(1.0 - smoothstep(wide * 0.4, wide, abs(q)), lace));
        }
        // 水ぎわの薄い泡
        float edge = s - 0.045 * sin(uT * 0.7 + lx * 0.6) - (kNoise(vec2(lx * 5.0, uT * 0.25)) - 0.5) * 0.09;
        foam = max(foam, 0.75 * (1.0 - smoothstep(0.012, 0.05 + px, abs(edge)))); a *= smoothstep(-0.05, 0.02, edge);
        // 沖の小さな波がしら
        float cap = kNoise(vSea * vec2(1.5, 4.6) + vec2(uT * 0.12, uT * 0.3)) * kNoise(vSea * vec2(0.5, 0.8) - uT * 0.04);
        foam = max(foam, 0.2 * smoothstep(0.6, 0.72, cap) * smoothstep(2.5, 5.0, s) * (1.0 - smoothstep(0.04, 0.16, px)));
        diffuseColor.rgb = mix(sea, vec3(0.97, 0.99, 1.0), clamp(foam, 0.0, 1.0)); diffuseColor.a = max(a, foam * 0.92);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { float f1 = 1.0 - smoothstep(0.05, 0.22, px), f2 = 1.0 - smoothstep(0.012, 0.05, px); vec2 e = vec2(0.03, 0.0), w1 = vSea * vec2(2.2, 3.4) + vec2(uT * 0.22, uT * 0.36), w2 = vSea * vec2(8.0, 11.0) - vec2(uT * 0.5, -uT * 0.42);
          float h0 = kNoise(w1), k0 = kNoise(w2); vec2 g = vec2(kNoise(w1 + e.xy * 4.0) - h0, kNoise(w1 + e.yx * 4.0) - h0) * 0.42 * f1 + vec2(kNoise(w2 + e.xy * 5.0) - k0, kNoise(w2 + e.yx * 5.0) - k0) * 0.2 * f2;
          normal = normalize(normal + (viewMatrix * vec4(-g.x, 0.0, -g.y, 0.0)).xyz * smoothstep(0.0, 1.0, s)); }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.9, clamp(foam, 0.0, 1.0));')
      .replace('#include <opaque_fragment>', `float fres = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 4.0); outgoingLight = mix(outgoingLight, vec3(0.62, 0.83, 0.93), fres * 0.45 * (1.0 - foam));
        #include <opaque_fragment>`);
  };
  const mesh = new THREE.Mesh(geo, mat); mesh.name = 'sea'; mesh.receiveShadow = true; mesh.frustumCulled = false;
  mesh.userData.update = (t) => { uT.value = t % 2000; };
  return mesh;
}
