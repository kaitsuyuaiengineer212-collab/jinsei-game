/*
 * 地形（ファセットの低ポリ）と海
 */
import * as THREE from 'three';
import { coastZ, rawHeight, ZONE_SEASON_GRASS, smoothstep, rng } from './layout.js';

const C = (hex) => new THREE.Color(hex);
const AUTUMN_FOREST = C('#9c7a3c');
const FOREST_SPRING = C('#6da055');
const ROCK = C('#a69a82');
const SAND = C('#f0dfae');
const WET_SAND = C('#d8c48a');
const SEABED = C('#7cc0bd');
const PAVE = C('#c9c6bb');

export const TERRAIN_BOUNDS = { x0: -30, x1: 20, z0: -32, z1: 26 };

export function buildTerrain(L, opts = {}) {
  const { x0, x1, z0, z1 } = TERRAIN_BOUNDS;
  const step = opts.step || 0.3;
  const nx = Math.ceil((x1 - x0) / step), nz = Math.ceil((z1 - z0) / step);
  const zones = Object.keys(ZONE_SEASON_GRASS);
  const zoneColor = Object.fromEntries(zones.map((z) => [z, C(ZONE_SEASON_GRASS[z])]));
  const urban = opts.urban || [];
  // 地域ごとの草色（近いマスの地域で重み付け）
  const zoneTint = (x, z) => {
    const c = new THREE.Color(0, 0, 0);
    let w = 0;
    for (const t of L.tiles) {
      const d2 = (t.anchor.x - x) ** 2 + (t.anchor.z - z) ** 2;
      const ww = Math.exp(-d2 / 9);
      if (ww < 1e-4) continue;
      c.r += zoneColor[t.zone].r * ww; c.g += zoneColor[t.zone].g * ww; c.b += zoneColor[t.zone].b * ww;
      w += ww;
    }
    if (w < 1e-3) return C('#86b85c');
    c.multiplyScalar(1 / w);
    if (w < 0.6) c.lerp(C('#86b85c'), 1 - w / 0.6);
    return c;
  };
  const autumnW = (x, z) => {
    let a = 0, w = 0;
    for (const t of L.tiles) {
      const ww = Math.exp(-((t.anchor.x - x) ** 2 + (t.anchor.z - z) ** 2) / 12);
      a += ww * (t.zone === 'kitakamakura' || t.zone === 'central' ? 1 : 0); w += ww;
    }
    return w > 1e-3 ? a / w : 0;
  };
  const pos = new Float32Array((nx + 1) * (nz + 1) * 3);
  const col = new Float32Array((nx + 1) * (nz + 1) * 3);
  const tmp = new THREE.Color();
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const k = j * (nx + 1) + i;
    pos[k * 3] = x0 + i * step; pos[k * 3 + 1] = L.height(x0 + i * step, z0 + j * step); pos[k * 3 + 2] = z0 + j * step;
  }
  const Y = (i, j) => pos[(Math.max(0, Math.min(nz, j)) * (nx + 1) + Math.max(0, Math.min(nx, i))) * 3 + 1];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const k = j * (nx + 1) + i;
    const x = x0 + i * step, z = z0 + j * step;
    const y = pos[k * 3 + 1];
    // 傾き
    const gx = (Y(i + 1, j) - Y(i - 1, j)) / (2 * step), gz = (Y(i, j + 1) - Y(i, j - 1)) / (2 * step);
    const ny = 1 / Math.hypot(gx, 1, gz);
    const s = z - coastZ(x);
    const n1 = noise(x * 0.9, z * 0.9), n2 = noise(x * 3.1 + 7, z * 3.1 - 3);
    if (s > 0.62 && y < 0.3) {
      tmp.copy(SEABED).lerp(C('#3f8fa6'), Math.min(1, s / 3));
    } else if ((s > -1.1 && y < 0.5) || y < 0.12) {
      tmp.copy(SAND).lerp(C('#f3e6bd'), n2 * 0.5);
      if (s > 0.2) tmp.lerp(WET_SAND, smoothstep(0.2, 0.5, s) * 0.8);
    } else {
      tmp.copy(zoneTint(x, z));
      // 草地のまだら（低周波ノイズで、明るい草地と濃い草地）
      tmp.lerp(C('#6f9e4a'), n1 * 0.35);
      tmp.offsetHSL(0, -0.04, (n2 - 0.5) * 0.05);
      const aw = autumnW(x, z);
      const hi = smoothstep(1.0, 2.4, y);
      const forest = FOREST_SPRING.clone().lerp(AUTUMN_FOREST, aw * 0.3);
      tmp.lerp(forest, hi * 0.8);
      if (ny < 0.82) tmp.lerp(ROCK, smoothstep(0.76, 0.56, ny) * 0.55);
      for (const u of urban) {
        const d = Math.hypot(x - u[0], z - u[1]);
        if (d < u[2]) tmp.lerp(PAVE, smoothstep(u[2], u[2] * 0.55, d) * 0.8);
      }
      // 経路のすぐ脇は少し明るい芝
      const np = L.nearestPath(x, z, 1);
      if (np.d < 1.0) tmp.lerp(C('#a7cf78'), smoothstep(1.0, 0.6, np.d) * 0.35);
    }
    col[k * 3] = tmp.r; col[k * 3 + 1] = tmp.g; col[k * 3 + 2] = tmp.b;
  }
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
  const pa = new THREE.BufferAttribute(pos, 3), ca = new THREE.BufferAttribute(col, 3), nor = new Float32Array(pos.length);
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const gx = (Y(i + 1, j) - Y(i - 1, j)) / (2 * step), gz = (Y(i, j + 1) - Y(i, j - 1)) / (2 * step), l = Math.hypot(gx, 1, gz), k = (j * (nx + 1) + i) * 3;
    nor[k] = -gx / l; nor[k + 1] = 1 / l; nor[k + 2] = -gz / l;
  }
  const na = new THREE.BufferAttribute(nor, 3), group = new THREE.Group(), C2 = 28; // 28升ごとに分ける
  group.name = 'terrain';
  for (let cj = 0; cj < nz; cj += C2) for (let ci = 0; ci < nx; ci += C2) {
    const idx = [], box = new THREE.Box3(), v = new THREE.Vector3();
    for (let j = cj; j < Math.min(nz, cj + C2); j++) for (let i = ci; i < Math.min(nx, ci + C2); i++) {
      const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
      box.expandByPoint(v.fromArray(pos, a * 3)); box.expandByPoint(v.fromArray(pos, d * 3));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', pa); geo.setAttribute('normal', na); geo.setAttribute('color', ca); geo.setIndex(idx);
    geo.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const m = new THREE.Mesh(geo, mat);
    m.receiveShadow = true;
    group.add(m);
  }
  return group;
}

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

// 海（なめらかにうねる。岸は浅い水色、沖は深い青）
export function buildSea() {
  const { x0, x1 } = TERRAIN_BOUNDS;
  const w = x1 - x0 + 40, d = 34;
  const geo = new THREE.PlaneGeometry(w, d, 100, 44);
  geo.rotateX(-Math.PI / 2);
  geo.translate((x0 + x1) / 2, 0, 8 + d / 2);
  const base = geo.attributes.position.array;
  const col = new Float32Array(geo.attributes.position.count * 3);
  const shallow = C('#5fc4cf'), deep = C('#1f6f9a'), tmp = new THREE.Color();
  for (let i = 0; i < geo.attributes.position.count; i++) {
    const x = base[i * 3], z = base[i * 3 + 2];
    const s = z - coastZ(x);
    tmp.copy(shallow).lerp(deep, smoothstep(0.2, 6, s));
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.9, roughness: 0.5, metalness: 0 });
  const uT = { value: 0 };
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uT = uT;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;\nvarying vec2 vSea;')
      .replace('#include <beginnormal_vertex>', `vec3 objectNormal = normalize(vec3(-(0.024 * cos(position.x * 0.8 + uT * 0.9) + 0.0075 * cos(position.z * 1.1 - uT * 0.7 + position.x * 0.3)), 1.0, -0.0275 * cos(position.z * 1.1 - uT * 0.7 + position.x * 0.3)));`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vSea = position.xz;
        transformed.y += 0.03 * sin(position.x * 0.8 + uT * 0.9) + 0.025 * sin(position.z * 1.1 - uT * 0.7 + position.x * 0.3);`);
    // 沖の細い波の筋（独自の簡単な模様）
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uT;\nvarying vec2 vSea;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float w1 = sin(vSea.y * 5.0 + 1.3 * sin(vSea.x * 0.9 + uT * 0.25) - uT * 0.9);
        float w2 = sin(vSea.x * 1.7 + vSea.y * 0.6 + uT * 0.2) * sin(vSea.x * 0.53 - 1.7);
        diffuseColor.rgb += 0.16 * smoothstep(0.93, 1.0, w1) * smoothstep(0.25, 0.8, w2);`);
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'sea';
  mesh.receiveShadow = true;
  // 岸の白い波（2本）
  const foams = [0.1, 0.45].map((off, k) => {
    const pts = [];
    for (let x = x0 - 10; x <= x1 + 10; x += 0.4) pts.push(new THREE.Vector3(x, 0.03, coastZ(x) + off));
    const fg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, k ? 0.035 : 0.06, 6, false);
    fg.scale(1, 0.25, 1);
    fg.translate(0, 0.02, 0);
    const f = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ color: 0xf4fbff, transparent: true, opacity: 0.85, depthWrite: false }));
    mesh.add(f);
    return f;
  });
  mesh.userData.update = (t) => {
    uT.value = t;
    foams.forEach((f, k) => {
      const ph = t * 0.6 + k * 1.7;
      f.position.z = Math.sin(ph) * 0.12;
      f.material.opacity = 0.45 + 0.4 * (0.5 + 0.5 * Math.sin(ph + 1.2));
    });
  };
  return mesh;
}
