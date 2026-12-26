/*
 * 共通の造形部品（丸みのある箱・屋根・木・鳥居など）。すべて本作独自の簡略モデル。
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export { mergeGeometries };
export const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.82, metalness: 0 }, o));

// 角を丸めた箱（中心原点）
export function rbox(w, h, d, r = 0.03, seg = 2) {
  const rr = Math.max(0.001, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3));
  return new RoundedBoxGeometry(w, h, d, seg, rr);
}
// 位置・回転つきのジオメトリを作る小道具
export function place(g, x, y, z, ry = 0, rx = 0, rz = 0) {
  g = g.index ? g : g;
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'));
  m.setPosition(x, y, z);
  g.applyMatrix4(m);
  return g;
}
// 属性をそろえてから結合（uv の有無などの違いを吸収）
export function merge(geos) {
  const list = geos.map((g) => {
    let n = g.index ? g.toNonIndexed() : g.clone();
    for (const k of Object.keys(n.attributes)) if (k !== 'position' && k !== 'normal') n.deleteAttribute(k);
    if (!n.attributes.normal) n.computeVertexNormals();
    return n;
  });
  return mergeGeometries(list, false);
}

// ---------- 屋根 ----------
// 切妻屋根：底面 y=0、幅1（X）× 奥行1（Z）× 高さ1。厚みと軒の出を含む（中は空）
export function gableRoofGeo() {
  const t = 0.12;
  const s = new THREE.Shape();
  s.moveTo(-0.5, 0); s.lineTo(0, 1); s.lineTo(0.5, 0); s.lineTo(0.5 - t * 0.9, 0); s.lineTo(0, 1 - t * 1.6); s.lineTo(-0.5 + t * 0.9, 0); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 2, curveSegments: 1 });
  g.translate(0, 0, -0.5);
  return g;
}
// 切妻の妻壁（三角）：壁色で屋根の下をふさぐ
export function gableFillGeo() {
  const s = new THREE.Shape();
  s.moveTo(-0.5, 0); s.lineTo(0, 1); s.lineTo(0.5, 0); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false });
  g.translate(0, 0, -0.5);
  return g;
}
// 寄棟屋根：底面 y=0 の1×1、高さ1。棟は Z 方向
export function hipRoofGeo(ridge = 0.36) {
  const r = ridge / 2;
  const v = [
    -0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5, // 0-3 底
    0, 1, -r, 0, 1, r                                       // 4,5 棟
  ];
  const idx = [0, 4, 1, 1, 4, 5, 1, 5, 2, 2, 5, 3, 3, 5, 4, 3, 4, 0, 0, 1, 2, 0, 2, 3];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setIndex(idx);
  const n = g.toNonIndexed();
  n.computeVertexNormals();
  // 軒先の薄い板（丸み）
  const eave = rbox(1.0, 0.07, 1.0, 0.03, 2);
  eave.translate(0, 0.0, 0);
  return merge([n, eave]);
}
// 寺社の反りのある屋根：幅 w（X）× 奥行 d（Z）、高さ h。軒先が少し反り上がる
export function curvedRoofGeo(w, d, h, flare = 0.18) {
  const s = new THREE.Shape();
  const N = 10;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;                       // 0=軒先 1=棟
    const x = w / 2 * (1 - u);
    const y = h * (Math.pow(u, 1.7)) + flare * h * Math.pow(1 - u, 3) * 0.6;
    pts.push([x, y]);
  }
  const thick = h * 0.12;
  s.moveTo(-pts[0][0], pts[0][1]);
  for (let i = 1; i <= N; i++) s.lineTo(-pts[i][0], pts[i][1]);
  for (let i = N - 1; i >= 0; i--) s.lineTo(pts[i][0], pts[i][1]);
  for (let i = 0; i <= N; i++) s.lineTo(pts[i][0] * 0.97, pts[i][1] - thick);
  for (let i = N - 1; i >= 0; i--) s.lineTo(-pts[i][0] * 0.97, pts[i][1] - thick);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.012, bevelSegments: 2, curveSegments: 2 });
  g.translate(0, thick, -d / 2);
  // 前後の軒も少し反らせる（奥行方向の端ほど持ち上げる）
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i), x = p.getX(i);
    const ez = Math.pow(Math.abs(z) / (d / 2 + 0.02), 4), ex = Math.pow(Math.abs(x) / (w / 2 + 0.02), 4);
    p.setY(i, p.getY(i) + flare * h * 0.35 * ez * (0.4 + ex));
  }
  g.computeVertexNormals();
  // 棟（大棟）
  const ridge = rbox(Math.max(0.035, w * 0.07), Math.max(0.025, h * 0.16), d * 0.94, 0.012);
  ridge.translate(0, h + thick * 0.9, 0);
  return merge([g, ridge]);
}

// ---------- 樹木 ----------
function blob(r, x, y, z, sy = 1, detail = 1) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  g.scale(1, sy, 1);
  g.translate(x, y, z);
  return g;
}
function smoothMerge(geos) {
  const m = merge(geos);
  m.deleteAttribute('normal');
  const g = mergeVertices(m, 1e-4);
  g.computeVertexNormals();
  return g;
}
// 広葉樹の樹冠：いくつかの球を寄せた丸いかたまり（半径およそ1、中心 y=0）
export function broadleafGeo(seed = 0) {
  const R = mulberry(seed + 11);
  const parts = [blob(0.78, 0, 0, 0, 0.92)];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + R() * 0.8;
    parts.push(blob(0.5 + R() * 0.12, Math.cos(a) * 0.48, 0.05 + R() * 0.25, Math.sin(a) * 0.48, 0.9));
  }
  parts.push(blob(0.5, 0, 0.42, 0, 0.9));
  return smoothMerge(parts);
}
// 針葉樹（スギ・ヒノキ風）：なめらかな円錐を2段（底 y=0、高さ1）
export function coniferGeo() {
  const a = new THREE.ConeGeometry(0.5, 0.7, 12, 1); a.translate(0, 0.35, 0);
  const b = new THREE.ConeGeometry(0.38, 0.6, 12, 1); b.translate(0, 0.72, 0);
  return merge([a, b]);
}
// 海辺の松：平たい雲形の葉むら（中心 y=0）
export function pineGeo() {
  return smoothMerge([blob(0.6, 0, 0, 0, 0.42), blob(0.45, 0.42, 0.28, 0.1, 0.4), blob(0.4, -0.35, 0.45, -0.05, 0.4)]);
}
// 幹（下が太い、高さ1、底 y=0）
export function trunkGeo() {
  const g = new THREE.CylinderGeometry(0.6, 1, 1, 7, 1);
  g.translate(0, 0.5, 0);
  return g;
}

// ---------- 鳥居（明神鳥居風の独自造形）：高さ1・幅およそ1.2、原点は足元中央 ----------
export function toriiGroup(scale = 1, red = '#d2402f', black = '#2b2b2b') {
  const g = new THREE.Group();
  const redM = std(red, { roughness: 0.6 }), blackM = std(black, { roughness: 0.5 });
  for (const s of [-0.42, 0.42]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.92, 12), redM);
    p.position.set(s, 0.46, 0);
    p.rotation.z = -s * 0.06; // わずかな内転び
    g.add(p);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.075, 0.07, 12), blackM);
    base.position.set(s, 0.035, 0);
    g.add(base);
  }
  // 笠木（両端が反り上がる）
  const s = new THREE.Shape();
  const W = 0.68, N = 12;
  const top = [];
  for (let i = 0; i <= N; i++) { const x = -W + (2 * W * i) / N; top.push([x, 0.075 + Math.pow(Math.abs(x) / W, 3) * 0.09]); }
  s.moveTo(top[0][0], top[0][1]);
  for (const [x, y] of top) s.lineTo(x, y);
  for (let i = N; i >= 0; i--) { const [x, y] = top[i]; s.lineTo(x * 0.96, y - 0.075 + (Math.abs(x) > W * 0.9 ? 0.02 : 0)); }
  s.closePath();
  const kasa = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2 }), blackM);
  kasa.position.set(0, 0.93, -0.06);
  g.add(kasa);
  const shimaki = new THREE.Mesh(rbox(1.18, 0.06, 0.1, 0.02), redM);
  shimaki.position.y = 0.93;
  g.add(shimaki);
  const nuki = new THREE.Mesh(rbox(1.05, 0.055, 0.07, 0.02), redM);
  nuki.position.y = 0.74;
  g.add(nuki);
  const gaku = new THREE.Mesh(rbox(0.12, 0.16, 0.04, 0.015), blackM);
  gaku.position.y = 0.84;
  g.add(gaku);
  g.scale.setScalar(scale);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// ---------- 小さなテクスチャ ----------
export function clockTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#fbf7ec'; g.beginPath(); g.arc(64, 64, 60, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#3a3a3a'; g.lineWidth = 6; g.stroke();
  g.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.lineWidth = 4; g.beginPath(); g.moveTo(64 + Math.sin(a) * 46, 64 - Math.cos(a) * 46); g.lineTo(64 + Math.sin(a) * 54, 64 - Math.cos(a) * 54); g.stroke(); }
  g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + 26, 64 - 18); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 - 6, 64 - 44); g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// 校庭・グラウンド（トラックの白線）
export function fieldTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 160;
  const g = c.getContext('2d');
  g.fillStyle = '#cfae7f'; g.fillRect(0, 0, 256, 160);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(120,90,50,${Math.random() * 0.08})`; g.fillRect(Math.random() * 256, Math.random() * 160, 3, 3); }
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3;
  for (const k of [0, 12]) { g.beginPath(); g.roundRect(30 + k, 24 + k, 196 - 2 * k, 112 - 2 * k, 56 - k); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function mulberry(a) {
  return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- 静的な景観をまとめて描くための焼き込み ----------
/*
 * Baker：たくさんの部品を、地面の升目（CELL）ごとに1つの頂点色メッシュへまとめる。
 *   ・描画回数は「見えている升目の数」だけになり、画面外の升目は描かれない
 *   ・aSway … 風で揺れる量（枝葉の上ほど大きい。建物は0）
 */
const CELL = 8;
const _c = new THREE.Color(), _v = new THREE.Vector3(), _n = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _nm = new THREE.Matrix3();
export function template(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  if (!g.attributes.normal) g.computeVertexNormals();
  const m = mergeVertices(g, 1e-4);
  return { pos: m.attributes.position.array, nor: m.attributes.normal.array, idx: m.index.array };
}
export class Baker {
  constructor() { this.cells = new Map(); this.tris = 0; }
  // t … template()／x,y,z 位置／sx,sy,sz 大きさ／ry 向き
  add(t, color, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, sway = 0) {
    _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(0, ry, 0)), _s.set(sx, sy, sz));
    this.addM(t, color, _m, sway);
  }
  addM(t, color, m, sway = 0) {
    const e = m.elements, k = Math.floor(e[12] / CELL) + ',' + Math.floor(e[14] / CELL);
    let c = this.cells.get(k);
    if (!c) this.cells.set(k, c = { parts: [], nv: 0, ni: 0 });
    _nm.getNormalMatrix(m);
    const n = t.pos.length / 3, pos = new Float32Array(n * 3), nor = new Int8Array(n * 4);
    let y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < n; i++) {
      _v.fromArray(t.pos, i * 3).applyMatrix4(m).toArray(pos, i * 3);
      _n.fromArray(t.nor, i * 3).applyMatrix3(_nm).normalize();
      nor[i * 4] = _n.x * 127; nor[i * 4 + 1] = _n.y * 127; nor[i * 4 + 2] = _n.z * 127;
      if (_v.y < y0) y0 = _v.y; if (_v.y > y1) y1 = _v.y;
    }
    // 真下を向いた面は見えないので持たない
    const src = t.idx, keep = [];
    for (let i = 0; i < src.length; i += 3) {
      const a = src[i] * 3, b = src[i + 1] * 3, d = src[i + 2] * 3;
      const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2], wx = pos[d] - pos[a], wy = pos[d + 1] - pos[a + 1], wz = pos[d + 2] - pos[a + 2];
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, l = Math.hypot(nx, ny, nz);
      if (l > 1e-12 && (t.under || ny / l > -0.55)) keep.push(src[i], src[i + 1], src[i + 2]);
    }
    _c.set(color || '#ffffff');
    // tc／ts … 頂点ごとの色と明るさ（造形キットの部品。kit.js の compact()）
    c.parts.push({ pos, nor, idx: keep, col: [_c.r * 255, _c.g * 255, _c.b * 255], tc: t.col, ts: t.sh, sway, y0, y1 });
    c.nv += n; c.ni += keep.length; this.tris += keep.length / 3;
  }
  // 既存の Mesh（単色の MeshStandardMaterial）を取り込む。取り込めないものは false
  addMesh(o, color) {
    if (!o.isMesh || o.isInstancedMesh || !o.material || o.material.map || o.material.transparent || o.material.vertexColors || o.material.side === THREE.DoubleSide || o.material.isMeshBasicMaterial) return false;
    o.updateWorldMatrix(true, false);
    this.addM(template(o.geometry), color || o.material.color, o.matrixWorld);
    return true;
  }
  build(mat) {
    const out = [];
    for (const c of this.cells.values()) {
      const pos = new Float32Array(c.nv * 3), nor = new Int8Array(c.nv * 4), col = new Uint8Array(c.nv * 4), sw = new Float32Array(c.nv), idx = new Uint32Array(c.ni);
      let v = 0, i = 0;
      for (const p of c.parts) {
        pos.set(p.pos, v * 3); nor.set(p.nor, v * 4);
        const n = p.pos.length / 3, h = p.y1 - p.y0 || 1;
        for (let k = 0; k < n; k++) {
          const u = (p.pos[k * 3 + 1] - p.y0) / h, sh = p.ts ? p.ts[k] : p.tc ? 1 : p.sway ? 0.86 + 0.2 * u : h > 0.12 ? 0.85 + 0.15 * u : 1; // 下のほうを少し暗く（接地の陰）
          for (let a = 0; a < 3; a++) col[(v + k) * 4 + a] = Math.min(255, p.col[a] * sh * (p.tc ? p.tc[k * 3 + a] : 1));
          col[(v + k) * 4 + 3] = 255;
          sw[v + k] = p.sway * u;
        }
        for (let k = 0; k < p.idx.length; k++) idx[i + k] = p.idx[k] + v;
        v += n; i += p.idx.length;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true));
      g.setAttribute('color', new THREE.BufferAttribute(col, 4, true));
      g.setAttribute('aSway', new THREE.BufferAttribute(sw, 1));
      g.setIndex(new THREE.BufferAttribute(idx, 1));
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mat);
      m.castShadow = m.receiveShadow = true;
      m.matrixAutoUpdate = false;
      out.push(m);
    }
    this.cells.clear();
    return out;
  }
}
// 動く乗り物など：グループ内の単色メッシュを1つの頂点色メッシュにまとめる（原点はグループの原点）
export function bakeGroup(group, mat) {
  const parts = [];
  group.updateMatrixWorld(true);
  const inv = group.matrixWorld.clone().invert();
  group.traverse((o) => {
    if (!o.isMesh) return;
    const t = template(o.geometry), g = new THREE.BufferGeometry(), n = t.pos.length / 3, col = new Float32Array(n * 3), c = o.material.color;
    g.setAttribute('position', new THREE.BufferAttribute(t.pos.slice(), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(t.nor.slice(), 3));
    for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(new THREE.BufferAttribute(new Uint32Array(t.idx), 1));
    g.applyMatrix4(inv.clone().multiply(o.matrixWorld));
    parts.push(g);
  });
  const m = new THREE.Mesh(mergeGeometries(parts, false), mat || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.08 }));
  m.castShadow = true;
  return m;
}
