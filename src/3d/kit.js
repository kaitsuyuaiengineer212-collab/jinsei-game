/*
 * 造形キット：建物・乗り物・新しい物件を、頂点色つきの1つの形にまとめるための部品（すべて本作独自の造形）
 *   ・面取り・厚みのある軒・奥まった窓・瓦の筋などを、小さな部品の組み合わせで作る
 *   ・部品の下側をわずかに暗くして（簡単な遮蔽光）、置いた物どうしの境目が分かるようにする
 */
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rbox } from './models.js';

const X = new THREE.Vector3(1, 1, 1);
export const mix = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
export const PAL = { glass: '#4f7d9c', glassHi: '#86b4cb', frame: '#fbfaf5', wood: '#9a6b43', door: '#6b4630', stone: '#b9b1a1', conc: '#cfcdc6', hedge: '#4f8a45', leaf: '#69a657', pink: '#f3b3c6', pine: '#3f7d4a', soil: '#8a6a4a', metal: '#8f989d', dark: '#33393f' };

export class Kit {
  constructor() { this.list = []; this.c = new THREE.Color(); this.m = new THREE.Matrix4(); this.e = new THREE.Euler(); this.q = new THREE.Quaternion(); this.p = new THREE.Vector3(); this.top = new THREE.Matrix4(); this.stack = []; }
  // この中で足した部品を、まとめて移動・回転する
  at(x, y, z, ry, fn) {
    this.stack.push(this.top.clone());
    this.top.multiply(new THREE.Matrix4().makeRotationY(ry || 0).setPosition(x, y, z));
    fn(this); this.top.copy(this.stack.pop());
    return this;
  }
  add(geo, color, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, ao = 0.84) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    this.m.compose(this.p.set(x, y, z), this.q.setFromEuler(this.e.set(rx, ry, rz, 'YXZ')), X).premultiply(this.top);
    g.applyMatrix4(this.m);
    const P = g.attributes.position, n = P.count, a = new Float32Array(n * 3);
    let y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < n; i++) { const v = P.getY(i); if (v < y0) y0 = v; if (v > y1) y1 = v; }
    const h = y1 - y0;
    this.c.set(color);
    for (let i = 0; i < n; i++) { const s = h > 0.1 ? ao + (1 - ao) * Math.min(1, (P.getY(i) - y0) / Math.min(h, 0.4)) : 1; a[i * 3] = this.c.r * s; a[i * 3 + 1] = this.c.g * s; a[i * 3 + 2] = this.c.b * s; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    this.list.push(g);
    return this;
  }
  // 箱：y は底。細い部品は面取りを省いて軽くする
  box(color, w, h, d, x, y, z, r = 0.012, ry = 0, rx = 0, rz = 0) { return this.add(!r || Math.min(w, h, d) < 0.022 ? new THREE.BoxGeometry(w, h, d) : rbox(w, h, d, r, 1), color, x, y + h / 2, z, ry, rx, rz); }
  cyl(color, r0, r1, h, x, y, z, seg = 10, rx = 0, rz = 0) { return this.add(new THREE.CylinderGeometry(r1, r0, h, seg), color, x, y + h / 2, z, 0, rx, rz); }
  ball(color, r, x, y, z, sy = 1, sx = 1, sz = 1, d = 2) { return this.add(new THREE.IcosahedronGeometry(r, d).scale(sx, sy, sz), color, x, y, z, 0, 0, 0, 0.78); }
  // 2点を結ぶ細い棒
  bar(color, a, b, w = 0.012, h = w) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz), f = Math.hypot(dx, dz);
    return this.add(new THREE.BoxGeometry(w, h, l), color, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.atan2(dx, dz), -Math.atan2(dy, f), 0, 1);
  }
  // 面を直接足す：tri は [[x,y,z]×3] の並び
  tris(color, list, ao = 1) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(list.flat(2), 3)); g.computeVertexNormals(); return this.add(g, color, 0, 0, 0, 0, 0, 0, ao); }
  // 縦横の点の並びから、なめらかな面を張る（flip で裏返す）
  sheet(color, rows, flip = false) {
    const n = rows[0].length, g = new THREE.BufferGeometry(), idx = [];
    for (let i = 0; i + 1 < rows.length; i++) for (let j = 0; j + 1 < n; j++) { const a = i * n + j, b = a + 1, c = a + n, d = c + 1; if (flip) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(rows.flat(2), 3)); g.setIndex(idx); g.computeVertexNormals();
    return this.add(g, color, 0, 0, 0, 0, 0, 0, 1);
  }
  // 断面の輪（閉じた点の並び）を順につないだ胴体。色は場所ごとに決められる（窓の帯・腹の色など）
  // cuts … 塗り分けの境目 [軸(0,1,2), 位置]。面をそこで切り分けるので、色の境が線になってにじまない
  loft(rings, color, cuts) {
    const n = rings[0].length, pos = [], idx = [], mid = [0, 0, 0];
    for (const r of rings) for (const p of r) { pos.push(p[0], p[1], p[2]); for (let a = 0; a < 3; a++) mid[a] += p[a] / (rings.length * n); }
    for (let i = 0; i + 1 < rings.length; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n, c = a + n, d = b + n; idx.push(a, b, c, b, d, c); }
    // 輪の並べ方によらず、必ず外側が表になるようにする（かさの符号で判定）
    let vol = 0; const at = (i, a) => pos[i * 3 + a] - mid[a];
    for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [idx[i], idx[i + 1], idx[i + 2]]; vol += at(a, 0) * (at(b, 1) * at(c, 2) - at(b, 2) * at(c, 1)) - at(a, 1) * (at(b, 0) * at(c, 2) - at(b, 2) * at(c, 0)) + at(a, 2) * (at(b, 0) * at(c, 1) - at(b, 1) * at(c, 0)); }
    if (vol < 0) for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    let q = g.toNonIndexed();
    if (cuts) {
      const P0 = q.attributes.position.array, N0 = q.attributes.normal.array; let tris = [];
      for (let i = 0; i < P0.length; i += 9) tris.push([0, 3, 6].map((o) => [P0[i + o], P0[i + o + 1], P0[i + o + 2], N0[i + o], N0[i + o + 1], N0[i + o + 2]]));
      for (const [ax, v] of cuts) {
        const out = [];
        for (const t of tris) {
          const lo = [], hi = []; for (let e = 0; e < 3; e++) { const A = t[e], B2 = t[(e + 1) % 3], da = A[ax] - v, db = B2[ax] - v; if (da <= 0) lo.push(A); if (da >= 0) hi.push(A); if (da * db < 0) { const f = da / (da - db), M = A.map((x, k) => x + (B2[k] - x) * f); lo.push(M); hi.push(M); } }
          for (const l of [lo, hi]) for (let e = 1; e + 1 < l.length; e++) out.push([l[0], l[e], l[e + 1]]);
        }
        tris = out;
      }
      q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(tris.flatMap((t) => t.flatMap((v) => v.slice(0, 3))), 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(tris.flatMap((t) => t.flatMap((v) => v.slice(3))), 3));
    }
    const P = q.attributes.position.array.slice();
    this.add(q, '#fff', 0, 0, 0, 0, 0, 0, 1);
    const A = this.list[this.list.length - 1].attributes.color.array;
    for (let i = 0; i < P.length; i += 9) for (let e = 0; e < 9; e += 3) {
      const c = typeof color === 'string' ? color : cuts ? color((P[i] + P[i + 3] + P[i + 6]) / 3, (P[i + 1] + P[i + 4] + P[i + 7]) / 3, (P[i + 2] + P[i + 5] + P[i + 8]) / 3) : color(P[i + e], P[i + e + 1], P[i + e + 2]);
      this.c.set(c); A[i + e] = this.c.r; A[i + e + 1] = this.c.g; A[i + e + 2] = this.c.b;
    }
    return this;
  }
  build() { return mergeGeometries(this.list, false); }
}

// ---------- 建具 ----------
// 窓：枠 → 奥まったガラス → 桟 → 水切り。side 0=正面 1=右 2=左 3=背面。(x,y,z) は壁面上の中心
export function win(k, w, h, x, y, z, side = 0, o = {}) {
  k.at(x, y, z, [0, Math.PI / 2, -Math.PI / 2, Math.PI][side], () => {
    const f = o.frame || PAL.frame, t = 0.011;
    k.add(new THREE.BoxGeometry(w, h, 0.012), o.glass || PAL.glass, 0, 0, 0.003, 0, 0, 0, 0.8);
    for (const s of [-1, 1]) { k.add(new THREE.BoxGeometry(t, h + t * 2, 0.026), f, s * (w / 2 + t / 2), 0, 0.006); k.add(new THREE.BoxGeometry(w, t, 0.026), f, 0, s * (h / 2 + t / 2), 0.006); }
    const n = o.n || (w > 0.13 ? 2 : 1);
    for (let i = 0; i < n; i++) k.add(new THREE.BoxGeometry(0.007, h, 0.018), f, ((i + 1) / (n + 1) - 0.5) * w, 0, 0.006);
    if (o.bar) k.add(new THREE.BoxGeometry(w, 0.006, 0.018), f, 0, o.bar * h, 0.006);
    if (!o.noSill) k.add(new THREE.BoxGeometry(w + 0.042, 0.011, 0.036), mix(f, '#8a8578', 0.25), 0, -h / 2 - t - 0.004, 0.012);
  });
}
export function door(k, x, y, z, o = {}) {
  k.at(x, y, z, o.ry || 0, () => {
    const w = o.w || 0.085, h = o.h || 0.165;
    k.box(PAL.frame, w + 0.03, h + 0.014, 0.014, 0, 0, 0.004); k.box(o.color || PAL.door, w, h, 0.02, 0, 0, 0.008, 0.004);
    k.box(PAL.glassHi, w * 0.26, h * 0.62, 0.006, -w * 0.24, h * 0.22, 0.017); k.box('#d8c48a', 0.008, 0.03, 0.01, w * 0.3, h * 0.42, 0.02);
    k.box(PAL.conc, w + 0.07, 0.016, 0.07, 0, 0, 0.045, 0.004);
  });
}
// 手すり：a→b（同じ高さ）。支柱と上下の横木、必要ならガラスか板
export function rail(k, a, b, y, h = 0.07, o = {}) {
  const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), n = Math.max(2, Math.round(l / (o.pitch || 0.06)));
  k.bar(o.top || PAL.wood, [a[0], y + h, a[1]], [b[0], y + h, b[1]], 0.014, 0.012);
  if (o.panel) k.at((a[0] + b[0]) / 2, y + h * 0.5, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), () => k.add(new THREE.BoxGeometry(l, h * 0.8, 0.006), o.panel, 0, 0, 0));
  for (let i = 0; i <= n; i++) { if (o.panel && i % 3 && i !== n) continue; const u = i / n; k.add(new THREE.BoxGeometry(0.008, h, 0.008), o.post || PAL.frame, a[0] + dx * u, y + h / 2, a[1] + dz * u, 0, 0, 0, 1); }
}
// 石段：手前 z0 → 奥 z1、下 y0 → 上 y1
export function steps(k, color, w, x, y0, z0, y1, z1, n, o = {}) {
  const dz = (z1 - z0) / n, dy = (y1 - y0) / n, lo = o.base == null ? y0 - 0.08 : o.base;
  for (let i = 0; i < n; i++) k.box(i % 2 ? color : mix(color, '#ffffff', 0.12), w, y0 + dy * (i + 1) - lo, Math.abs(dz) + 0.006, x, lo, z0 + dz * (i + 0.5), 0.004);
  if (o.side) for (const s of [-1, 1]) k.bar(o.side, [x + s * (w / 2 + 0.03), y0 + 0.03, z0], [x + s * (w / 2 + 0.03), y1 + 0.03, z1], 0.05, 0.07);
}

// ---------- 屋根 ----------
// 切妻：厚みのある屋根板・棟・破風・雨どい・横の段（瓦や金属板の重なり）。棟は Z 方向、軒先の底が y
export function gableRoof(k, w, d, h, x, y, z, color, o = {}) {
  k.at(x, y, z, o.ry || 0, () => {
    const W = w / 2, D = d / 2, len = Math.hypot(W, h), a = Math.atan2(h, W), t = o.t || 0.026, dark = mix(color, '#20242a', 0.28), lite = mix(color, '#ffffff', 0.1);
    for (const s of [-1, 1]) {
      const px = (u) => s * W * (1 - u), py = (u) => h * u;
      k.add(rbox(len + 0.012, t, d, 0.006, 1), color, px(0.5) + s * Math.sin(a) * t / 2, py(0.5) + Math.cos(a) * t / 2, 0, 0, 0, -s * a, 1);
      const n = Math.max(3, Math.round(len / 0.062));
      for (let i = 1; i < n; i++) { const u = i / n; k.add(new THREE.BoxGeometry(0.01, 0.008, d + 0.002), i % 2 ? dark : lite, px(u) + s * Math.sin(a) * (t + 0.002), py(u) + Math.cos(a) * (t + 0.002), 0, 0, 0, -s * a, 1); }
      for (const e of [-1, 1]) k.add(new THREE.BoxGeometry(len + 0.01, t * 1.7, 0.012), o.trim || PAL.frame, px(0.5) + s * Math.sin(a) * 0.004, py(0.5) + Math.cos(a) * 0.002, e * (D + 0.004), 0, 0, -s * a, 1); // 破風板
      if (!o.plain) k.add(new THREE.BoxGeometry(0.02, 0.016, d + 0.02), o.gutter || '#e9e6dc', s * (W + 0.012), 0.002, 0, 0, 0, 0, 1); // 雨どい
    }
    k.box(dark, 0.036, 0.024, d + 0.016, 0, h + t * 0.72, 0, 0.008); // 棟
  });
}
export function gableWall(k, w, d, h, x, y, z, color, ry = 0) { // 妻壁（三角の部分）
  k.at(x, y, z, ry, () => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); k.add(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), color, 0, 0, 0, 0, 0, 0, 1); });
}
// 寄棟：軒の板・4つの斜面・棟と隅棟・横の段。棟は X 方向
export function hipRoof(k, w, d, h, x, y, z, color, o = {}) {
  k.at(x, y, z, o.ry || 0, () => {
    const W = w / 2, D = d / 2, R = Math.max(0.02, W - D * (o.end || 0.95)), dark = mix(color, '#20242a', 0.28), lite = mix(color, '#ffffff', 0.09), e = 0.028;
    k.box(mix(color, '#20242a', 0.12), w, e, d, 0, 0, 0, 0.008); k.box('#e9e6dc', w + 0.024, 0.014, d + 0.024, 0, 0.004, 0, 0.004);
    const A = [-W, e, D], B = [W, e, D], C = [W, e, -D], E = [-W, e, -D], P = [-R, e + h, 0], Q = [R, e + h, 0];
    k.tris(color, [[A, B, Q], [A, Q, P], [B, C, Q], [C, E, P], [C, P, Q], [E, A, P]]);
    const n = Math.max(2, Math.round(Math.hypot(D, h) / 0.066));
    for (let i = 1; i < n; i++) { // 段：高さごとに一周
      const u = i / n, xx = W + (R - W) * u + 0.002, zz = D * (1 - u) + 0.002, yy = e + h * u + 0.003, c = i % 2 ? dark : lite;
      for (const s of [-1, 1]) { k.add(new THREE.BoxGeometry(xx * 2, 0.008, 0.01), c, 0, yy, s * zz, 0, 0, 0, 1); k.add(new THREE.BoxGeometry(0.01, 0.008, zz * 2), c, s * xx, yy, 0, 0, 0, 0, 1); }
    }
    for (const [a, b] of [[A, P], [B, Q], [C, Q], [E, P], [P, Q]]) k.bar(dark, [a[0], a[1] + 0.008, a[2]], [b[0], b[1] + 0.008, b[2]], 0.026, 0.02);
  });
}
/*
 * 寺社の屋根（入母屋・切妻の両方）：反りのある斜面・反り上がる四隅・丸瓦の筋・大棟と降り棟・軒の厚みと垂木。棟は X 方向、軒の底が y
 *   w,d … 軒先までの大きさ／h … 高さ／gable … 妻の位置（1 なら切妻）／flare … 隅の反り
 */
export function shrineRoof(k, w, d, h, x, y, z, color, o = {}) {
  k.at(x, y, z, o.ry || 0, () => {
    const W = w / 2, D = d / 2, gable = o.gable == null ? 0.66 : o.gable, ug = gable >= 1 ? 0 : 0.44, Wg = W * gable, fl = (o.flare == null ? 0.2 : o.flare) * h, th = o.th || 0.03;
    const dark = mix(color, '#1c2226', 0.36), rib = mix(color, '#ffffff', 0.12), wood = o.wood || '#8e2f20', f = (u) => h * (0.5 * u + 0.5 * Math.pow(u, 2.1));
    const ext = (u) => (u < ug ? W + (Wg - W) * u / ug : Wg), lift = (xx, zz) => fl * Math.pow(Math.min(1, Math.abs(xx) / W), 4) * Math.pow(Math.min(1, Math.abs(zz) / D), 4) + fl * 0.18 * Math.pow(Math.abs(xx) / W, 6);
    const front = (u, xx, s) => [xx, th + f(u) + lift(xx, D * (1 - u)), s * D * (1 - u)], side = (u, zz, s) => { const xx = ext(u); return [s * xx, th + f(u) + lift(xx, zz), zz]; };
    const NU = o.lite ? 6 : 9, NX = o.lite ? 8 : 14;
    for (const s of [-1, 1]) {
      const us = [...Array(NU + 1)].map((_, i) => i / NU), rows = us.map((u) => [...Array(NX + 1)].map((_, j) => front(u, (j / NX * 2 - 1) * ext(u), s)));
      k.sheet(color, rows, s > 0);
      if (ug) { const r2 = [...Array(5)].map((_, i) => { const u = i / 4 * ug, zz = D * (1 - u); return [...Array(9)].map((__, j) => side(u, (j / 8 * 2 - 1) * zz, s)); }); k.sheet(color, r2, s < 0); }
      // 妻：白い壁・木の破風
      const xg = s * (Wg - (ug ? 0.03 : 0.07)), y0 = th + f(ug) - 0.01, z0 = D * (1 - ug) * (ug ? 0.98 : 0.86);
      const tri = [[xg, y0, z0], [xg, y0, -z0], [xg, th + h - 0.02, 0]]; k.tris(o.wall || '#efe6d2', [s > 0 ? tri : [tri[1], tri[0], tri[2]]]);
      for (const e of [-1, 1]) for (let i = 0; i < 4; i++) { const u0 = ug + (1 - ug) * i / 4, u1 = ug + (1 - ug) * (i + 1) / 4, q = (u) => [s * (Wg + 0.004), th + f(u) - 0.016, e * D * (1 - u)]; k.bar(wood, q(u0), q(u1), 0.014, 0.034); }
      k.ball('#d9b54a', 0.014, s * (Wg + 0.012), th + h * 0.8, 0, 1, 0.6, 1, 1);
      // 軒の厚み（四隅まで反りに沿う）と、軒裏
      const eave = [...Array(NX + 1)].map((_, j) => { const p = front(0, (j / NX * 2 - 1) * W, s); return p; });
      k.sheet(dark, [eave, eave.map((p) => [p[0], p[1] - th, p[2] - s * 0.004])], s < 0); k.sheet(wood, [eave.map((p) => [p[0], p[1] - th, p[2] - s * 0.004]), eave.map((p) => [p[0] * 0.8, th * 0.4, p[2] * 0.62])], s < 0);
      if (ug) { const es = [...Array(9)].map((_, j) => side(0, (j / 8 * 2 - 1) * D, s)); k.sheet(dark, [es, es.map((p) => [p[0] - s * 0.004, p[1] - th, p[2]])], s > 0); k.sheet(wood, [es.map((p) => [p[0] - s * 0.004, p[1] - th, p[2]]), es.map((p) => [p[0] * 0.8, th * 0.4, p[2] * 0.62])], s > 0); }
      // 丸瓦の筋
      const pitch = o.pitch || 0.056, nr = Math.floor(W * 2 / pitch);
      const line = (pt, uMax) => { const m = o.lite ? 4 : 6; for (let i = 0; i < m; i++) { const a = pt(uMax * i / m), b = pt(uMax * (i + 1) / m); a[1] += 0.004; b[1] += 0.004; k.bar(rib, a, b, 0.013, 0.013); } };
      for (let i = 0; i <= nr; i++) { const xx = -W + 0.012 + (W * 2 - 0.024) * i / nr, um = Math.abs(xx) <= Wg ? 0.985 : ug * (W - Math.abs(xx)) / (W - Wg); if (um > 0.05) line((u) => front(u, xx, s), um); }
      if (ug) { const nz = Math.floor(D * 2 / pitch); for (let i = 1; i < nz; i++) { const zz = -D + D * 2 * i / nz, um = Math.min(ug * 0.98, 1 - Math.abs(zz) / D); if (um > 0.05) line((u) => side(u, zz, s), um); } }
      // 隅棟・降り棟
      for (const e of [-1, 1]) {
        if (ug) for (let i = 0; i < 4; i++) { const q = (u) => { const p = front(u, e * ext(u), s); p[1] += 0.014; return p; }; k.bar(dark, q(ug * i / 4), q(ug * (i + 1) / 4), 0.03, 0.03); }
        for (let i = 0; i < 4; i++) { const q = (u) => { const p = front(u, e * (Wg - 0.02), s); p[1] += 0.012; return p; }; k.bar(dark, q(ug + (1 - ug) * i / 4), q(ug + (1 - ug) * (i + 1) / 4), 0.026, 0.028); }
      }
    }
    // 大棟と両端の飾り
    k.box(dark, Wg * 2 + 0.02, 0.05, 0.05, 0, th + h - 0.012, 0, 0.012); k.box(rib, Wg * 2 + 0.04, 0.014, 0.036, 0, th + h + 0.036, 0, 0.004);
    for (const s of [-1, 1]) { k.box(dark, 0.024, 0.085, 0.07, s * (Wg + 0.014), th + h - 0.014, 0, 0.01); k.ball('#d9b54a', 0.012, s * (Wg + 0.028), th + h + 0.03, 0, 1, 0.5, 1, 1); }
  });
}

// ---------- 木（近くの庭木にも、街の木立にも使う） ----------
const rnd = (seed) => { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
/*
 * 葉のかたまり：大小の丸い葉むらを重ね、表面をなだらかに凸凹させる。
 *   ・ほかの葉むらに埋もれた面は持たない（重なりのちらつきと無駄をなくす）
 *   ・法線は「葉むらの丸み」と「木全体の丸み」を混ぜ、ひとまとまりの陰影にする
 *   ・sh … 頂点ごとの明るさ（上と外側を明るく、下と奥を暗く）
 */
export function foliage(clumps, seed, detail = 1, blend = 0.45, rough = 0.1) {
  const R = rnd(seed), pos = [], nor = [], sh = [];
  let y0 = Infinity, y1 = -Infinity;
  for (const c of clumps) { y0 = Math.min(y0, c[1] - c[3] * (c[4] || 1)); y1 = Math.max(y1, c[1] + c[3] * (c[4] || 1)); }
  clumps.forEach(([cx, cy, cz, r, sy = 1, dd], ci) => {
    const g = new THREE.IcosahedronGeometry(1, dd == null ? detail : dd), P = g.attributes.position, tone = 0.94 + R() * 0.12, a = R() * 9, b = R() * 9;
    const v = (i) => { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), n = 1 + rough * (Math.sin(x * 4.1 + a) * Math.cos(z * 3.7 + b) + 0.6 * Math.sin(y * 5.3 + a + z * 3)); return { x: cx + x * r * n, y: cy + y * r * sy * n, z: cz + z * r * n, nx: x, ny: y / sy, nz: z }; };
    for (let i = 0; i < P.count; i += 3) {
      const t = [v(i), v(i + 1), v(i + 2)];
      if (t.every((p) => clumps.some((q, qi) => qi !== ci && ((p.x - q[0]) ** 2 + ((p.y - q[1]) / (q[4] || 1)) ** 2 + (p.z - q[2]) ** 2) < (q[3] * 0.86) ** 2))) continue;
      for (const p of t) {
        const l = Math.hypot(p.nx, p.ny, p.nz), m = Math.hypot(p.x, p.y - (y0 + y1) * 0.42, p.z) || 1, N = [p.nx / l * (1 - blend) + p.x / m * blend, p.ny / l * (1 - blend) + (p.y - (y0 + y1) * 0.42) / m * blend, p.nz / l * (1 - blend) + p.z / m * blend], q = Math.hypot(...N);
        pos.push(p.x, p.y, p.z); nor.push(N[0] / q, N[1] / q, N[2] / q);
        sh.push(tone * (0.7 + 0.42 * (p.y - y0) / (y1 - y0) + 0.05 * p.ny / l));
      }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('sh', new THREE.Float32BufferAttribute(sh, 1));
  return g;
}
const ring = (n, r, y, s, seed, sy) => { const R = rnd(seed); return [...Array(n)].map((_, i) => { const a = i / n * Math.PI * 2 + R() * 0.7; return [Math.cos(a) * r * (0.85 + R() * 0.3), y + (R() - 0.5) * 0.24, Math.sin(a) * r * (0.85 + R() * 0.3), s * (0.85 + R() * 0.3), sy]; }); };
// 樹冠の種類（半径およそ1、中心 y=0）
export const CROWN = {
  round: (s, lite) => foliage([[0, 0, 0, 0.72, 0.9, lite ? 1 : 2], ...ring(lite ? 3 : 6, 0.54, -0.04, 0.46, s, 0.88), [0.08, 0.46, -0.05, 0.46, 0.85]], s), // 広葉樹
  tall: (s, lite) => foliage([[0, -0.1, 0, 0.6, 1.05, lite ? 1 : 2], ...ring(lite ? 2 : 4, 0.42, -0.32, 0.42, s, 0.95), ...ring(lite ? 2 : 3, 0.3, 0.36, 0.4, s + 7, 0.95), [0, 0.82, 0, 0.36, 1.1]], s), // けやき・ポプラ風の縦長
  cherry: (s, lite) => foliage([[0, 0.08, 0, 0.6, 0.72], ...ring(lite ? 4 : 7, 0.68, -0.06, 0.4, s, 0.74), ...ring(lite ? 0 : 3, 0.32, 0.36, 0.36, s + 3, 0.76)], s, 1, 0.4, 0.12), // 桜：横に広く、花の房が分かれる
  bush: (s) => foliage([[0, 0, 0, 0.7, 0.85], [0.45, -0.08, 0.2, 0.48, 0.85], [-0.4, -0.05, -0.22, 0.52, 0.85]], s)
};
// 松：曲がった幹の先に、平たい葉むらを段々に置く（底 y=0、高さおよそ1）
export function pineCrown(s, lite) { const R = rnd(s), l = []; for (let i = 0; i < (lite ? 3 : 5); i++) { const u = i / (lite ? 2 : 4), a = i * 2.3 + R(), r = 0.36 * (1 - u * 0.75); l.push([Math.cos(a) * r + 0.1 * Math.sin(u * 3), 0.52 + u * 0.44, Math.sin(a) * r, 0.33 - u * 0.1, 0.36]); } return foliage(l, s, 1, 0.25, 0.09); }
// 杉・ひのき：すそが波打つ円すいを重ねる（底 y=0、高さ1）
export function cedarCrown(s, lite) {
  const pos = [], sh = [], n = lite ? 9 : 14, L = lite ? 3 : 5, R = rnd(s);
  for (let l = 0; l < L; l++) {
    const y0 = 0.16 + l * 0.8 / L, y1 = Math.min(1.02, y0 + 1.25 / L + 0.06), r = 0.42 * (1 - l / (L + 0.35)), a0 = R() * 6;
    for (let i = 0; i < n; i++) {
      const pt = (j) => { const a = a0 + j / n * Math.PI * 2, w = r * (j % 2 ? 1 : 0.84), y = y0 + (j % 2 ? -0.02 : 0.03); return [Math.cos(a) * w, y, Math.sin(a) * w]; }, A = pt(i), B = pt((i + 1) % n), T = [0, y1, 0];
      pos.push(...A, ...T, ...B); const lo = 0.72 + 0.1 * l / L; sh.push(lo, 1.08, lo);
      pos.push(...A, ...B, 0, y0 + 0.05, 0); sh.push(lo * 0.8, lo * 0.8, 0.5);
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('sh', new THREE.Float32BufferAttribute(sh, 1));
  const nn = []; for (let i = 0; i < pos.length; i += 3) { const l = Math.hypot(pos[i], pos[i + 2]) || 1; nn.push(pos[i] / l * 0.82, 0.5, pos[i + 2] / l * 0.82); } g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.normalizeNormals();
  return g;
}
// 幹と枝（底 y=0、高さ1、太さは根元で半径1）。forks 本の枝を上で開く
export function trunk(seed, forks = 3, bend = 0) {
  const R = rnd(seed), list = [], tube = (pts, rs, n = 7) => {
    const rows = pts.map((p, i) => { const q = pts[Math.min(pts.length - 1, i + 1)], o = pts[Math.max(0, i - 1)], d = new THREE.Vector3(q[0] - o[0], (q[1] - o[1]) * 8, q[2] - o[2]).normalize(), a = new THREE.Vector3(1, 0, 0).cross(d).normalize(), b = d.clone().cross(a); return [...Array(n + 1)].map((_, j) => { const t = -j / n * Math.PI * 2; return [p[0] + (a.x * Math.cos(t) + b.x * Math.sin(t)) * rs[i], p[1] + (a.y * Math.cos(t) + b.y * Math.sin(t)) * rs[i] * 0.12, p[2] + (a.z * Math.cos(t) + b.z * Math.sin(t)) * rs[i]]; }); });
    const k = new Kit(); k.sheet('#fff', rows); list.push(k.list[0]);
  };
  const bx = Math.cos(seed) * bend, bz = Math.sin(seed) * bend;
  tube([[0, 0, 0], [bx * 0.1, 0.07, bz * 0.1], [bx * 0.6, 0.45, bz * 0.6], [bx * 0.7, 1, bz * 0.7]], [1.35, 0.92, 0.72, 0.42]);
  for (let i = 0; i < forks; i++) { const a = i / forks * Math.PI * 2 + R(), r = 2.4 + R(); tube([[bx * 0.6, 0.5 + R() * 0.12, bz * 0.6], [bx * 0.6 + Math.cos(a) * r * 0.5, 0.76, bz * 0.6 + Math.sin(a) * r * 0.5], [bx * 0.7 + Math.cos(a) * r, 1.02, bz * 0.7 + Math.sin(a) * r]], [0.46, 0.34, 0.2], 5); }
  const g = mergeGeometries(list, false); g.deleteAttribute('color'); return g;
}
// 庭木（キットの中へ直接置く）
export function gardenTree(k, kind, x, z, s, color, y = 0, seed = 3) {
  const put = (g, c, yy, sx, sy) => { const sh = g.attributes.sh ? g.attributes.sh.array : null; k.add(g.scale(sx, sy, sx), c, x, yy, z, seed, 0, 0, 1); if (sh) { const a = k.list[k.list.length - 1].attributes.color.array; for (let i = 0; i < sh.length; i++) { a[i * 3] = Math.min(1, a[i * 3] * sh[i]); a[i * 3 + 1] = Math.min(1, a[i * 3 + 1] * sh[i]); a[i * 3 + 2] = Math.min(1, a[i * 3 + 2] * sh[i]); } } };
  if (kind === 'pine') { put(trunk(seed, 0, 1.6), '#7a5a43', y, s * 0.11, s * 2.0); put(pineCrown(seed), color || PAL.pine, y, s * 1.5, s * 2.5); return; }
  if (kind === 'bush') { put(CROWN.bush(seed), color || PAL.hedge, y + s * 0.5, s, s); return; }
  put(trunk(seed, 3), '#7a5a43', y, s * 0.13, s * 1.45); put(CROWN[kind === 'cherry' ? 'cherry' : 'round'](seed, s < 0.12), color || PAL.leaf, y + s * 1.75, s * 0.95, s * 0.95);
}

// 角の丸い四角の断面（幅の半分 w・高さの半分 h・中心の高さ y）。p が小さいほど角ばる
export function section(w, h, y, z, p = 0.5, n = 28) { return [...Array(n)].map((_, i) => { const a = (i + 0.5) / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), f = (v) => Math.sign(v) * Math.pow(Math.abs(v), p); return [w * f(c), y + h * f(s), z]; }); }

// 造形キットの部品を、焼き込み（Baker）の1部品として置く
export const bakeKit = (B, k, x, y, z, ry = 0) => B.addM(Object.assign(compact(k.isBufferGeometry ? k : k.build()), { under: k.under }), null, new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z));

// ---------- 焼き込み用に、色と明るさつきのまま軽くまとめる ----------
export function compact(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo, m = mergeVertices(g, 1e-4), c = m.attributes.color, s = m.attributes.sh;
  return { pos: m.attributes.position.array, nor: m.attributes.normal.array, idx: m.index.array, col: c ? c.array : null, sh: s ? s.array : null };
}
