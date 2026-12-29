/*
 * マスの帯。3つの層に分ける。
 *   ・下地：経路に沿う連続した帯（断面に丸みのある縁）。分岐・合流・止まるマスは丸い台座
 *   ・板　：マスの形（直線・曲がり角・曲線・丸）に合わせた、縁を面取りした色つきの板。色と縁だけを持つ
 *   ・文字：板の上に置く、変形しない正方形のラベル（tileLabels.js）
 * 下地・板・文字はそれぞれ1つのメッシュにまとめる（描画は3回）。
 */
import * as THREE from 'three';
import { RIBBON_W, PLATE_TOP, PLATE_T, UNDER_TOP, TILE_STYLE, tileStyleKey, currencyOf } from './layout.js';
import { buildLabels } from './tileLabels.js';

const UNDER_W = RIBBON_W + 0.18;
const PLATE_HW = RIBBON_W / 2 + 0.012, GAP = 0.03, ROUND = 0.12, BEVEL = 0.016, RIM = 0.034; // 板：半幅・継ぎ目・角の丸み・面取り・濃い縁の幅
const SIDE = -PLATE_T - 0.02; // 板の側面の下端（下地に少し沈める）
const DISC_R = RIBBON_W * 0.74;

class Mesher {
  constructor() { this.pos = []; this.col = []; this.idx = []; }
  add(x, y, z, c) { this.pos.push(x, y, z); if (c) this.col.push(c.r, c.g, c.b); return this.pos.length / 3 - 1; }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    if (this.col.length) g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setIndex(this.idx);
    g.computeVertexNormals();
    return g;
  }
}

// 断面 [横ずれ, 高さ] を辺に沿って押し出す
function sweep(M, e, n, profile, lift) {
  const m = profile.length, base = M.pos.length / 3;
  for (let i = 0; i <= n; i++) for (const [o, h] of profile) { const p = e.atF(i / n, o); M.add(p.x, lift(p) + h, p.z); }
  for (let i = 0; i < n; i++) for (let k = 0; k < m - 1; k++) { const a = base + i * m + k, b = a + 1, c = a + m, d = c + 1; M.idx.push(a, b, c, b, d, c); }
}
// 輪を順につないで、上面を張る。rings: 外→内の順に [{pts:[[x,y,z]...], c}]。同じ位置で色や面を変える所は輪を2つ置く
function loft(M, rings, cap) {
  const ids = rings.map((r) => r.pts.map((p) => M.add(p[0], p[1], p[2], r.c))), n = ids[0].length;
  for (let k = 0; k + 1 < ids.length; k++) {
    if (rings[k + 1].seam) continue;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = ids[k][i], b = ids[k][j], c = ids[k + 1][i], d = ids[k + 1][j]; M.idx.push(a, c, b, b, c, d); }
  }
  cap(ids[ids.length - 1], n);
}

const shade = (hex, k, sat = 1) => { const c = new THREE.Color(hex), h = {}; c.getHSL(h); return c.setHSL(h.h, Math.min(1, h.s * sat), Math.max(0, Math.min(1, h.l + k))); };

export function buildRibbon(L, renderer) {
  const group = new THREE.Group();
  group.name = 'ribbon';
  // 丸いマス（分岐・合流・止まる・始点終点）
  const roundR = new Map();
  for (const t of L.tiles) {
    const ni = L.prev.get(t.id).length, no = t.next.length, big = L.street || t.event.stop || !ni || !no;
    if (ni !== 1 || no !== 1 || t.event.stop) roundR.set(t.id, t.visualScale ? RIBBON_W / 2 * t.visualScale : big ? DISC_R : RIBBON_W * 0.62);
  }
  const style = (t) => TILE_STYLE[tileStyleKey(t.event)] || TILE_STYLE.moneyPlus;

  // ---------- 下地 ----------
  const under = new Mesher(), hw = UNDER_W / 2;
  const PROFILE = [[-hw - 0.03, -PLATE_TOP - 0.05], [-hw - 0.012, -0.035], [-hw, -0.01], [-hw + 0.02, 0], [0, 0], [hw - 0.02, 0], [hw, -0.01], [hw + 0.012, -0.035], [hw + 0.03, -PLATE_TOP - 0.05]];
  for (const e of L.edges) {
    const disc = [e.from, e.to].filter((id) => roundR.has(id)).map((id) => [L.tilePos(id), roundR.get(id)]);
    // 丸いマスの下では、坂でも帯が台座より上に出ないようにする
    sweep(under, e, Math.max(16, Math.ceil(e.arc / 0.045)), PROFILE, (p) => {
      let y = p.y;
      for (const [c, r] of disc) { const k = Math.max(0, Math.min(1, (Math.hypot(p.x - c.x, p.z - c.z) - r - 0.1) / 0.45)); if (y > c.y - 0.012) y = c.y - 0.012 + (y - c.y + 0.012) * k; }
      return y + UNDER_TOP;
    });
  }
  // 行き止まり（始点・終点）と丸いマスの台座
  const circle = (c, r, y, n = 56) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [c.x + Math.cos(a) * r, y, c.z + Math.sin(a) * r]; });
  const fan = (M) => (ring, n) => { for (let i = 1; i < n - 1; i++) M.idx.push(ring[0], ring[i + 1], ring[i]); };
  for (const [id, r] of roundR) {
    const c = L.tilePos(id), R = r + (L.street ? 0.12 : 0.09), y = c.y + UNDER_TOP;
    loft(under, [[R + 0.03, -PLATE_TOP - 0.05], [R + 0.012, -0.035], [R, -0.01], [R - 0.02, 0.001]].map(([a, h]) => ({ pts: circle(c, a, y + h) })), fan(under));
  }

  // ---------- 板 ----------
  const plates = new Mesher(), spots = [];
  for (const t of L.tiles) {
    const c = L.tilePos(t.id), st = style(t), fill = shade(st.fill, -0.02, 1.16), edge = shade(st.fill, -0.2), lip = shade(st.fill, -0.07), rim = st.rim ? new THREE.Color(st.rim) : shade(st.fill, -0.1);
    if (roundR.has(t.id)) {
      const R = roundR.get(t.id), y = c.y + PLATE_TOP, ring = st.border ? new THREE.Color(st.border) : null, rings = [
        { pts: circle(c, R, y + SIDE), c: edge }, { pts: circle(c, R, y - BEVEL * 0.8), c: edge }, { pts: circle(c, R - BEVEL, y), c: lip }, { pts: circle(c, R - BEVEL, y), c: ring || rim, seam: true }
      ];
      const w = ring ? 0.066 : BEVEL + RIM;
      rings.push({ pts: circle(c, R - w, y), c: ring || rim }, { pts: circle(c, R - w, y), c: fill, seam: true });
      loft(plates, rings, fan(plates));
      spots.push({ tile: t, pos: { x: c.x, y: y + 0.004, z: c.z }, fwd: L.tangent.get(t.id), slope: 0, free: true });
      continue;
    }
    // 前後の半分の辺をつないだ1枚。隣が丸いマスなら、その縁まで
    const ei = L.edge(L.prev.get(t.id)[0], t.id), eo = L.edge(t.id, t.next[0]), rp = roundR.get(ei.from), rn = roundR.get(eo.to);
    let a0 = rp ? Math.min(0.85 * ei.arc, rp + 0.045) : ei.arc / 2 + GAP, a1 = rn ? Math.max(0.15 * eo.arc, eo.arc - rn - 0.045) : eo.arc / 2 - GAP;
    // 大きな円へ斜めに入るマス：端を、円の縁に沿う向きに切る（角が円の上に乗らないように）
    const skew = (e, f, id) => { if (!L.byId.get(id).visualScale) return 0; const p = e.atF(f), q = L.tilePos(id), D = e.dirF(f), ux = p.x - q.x, uz = p.z - q.z, k = -(-D.z * ux + D.x * uz) / (D.x * ux + D.z * uz); return Math.abs(k) < 0.02 ? 0 : k; };
    const k0 = rp ? skew(ei, a0 / ei.arc, ei.from) : 0, k1 = rn ? skew(eo, a1 / eo.arc, eo.to) : 0;
    if (k0) a0 += 0.06; if (k1) a1 -= 0.06; // 斜めに切った角が、円の縁に触れないだけのすき間
    const len0 = ei.arc - a0, len = len0 + a1, g = L.slope.get(t.id), tan = g && !L.corners.has(t.id) ? L.tangent.get(t.id) : null; // 坂の板は、文字の面と同じ向きに傾ける
    const at = (s, o) => {
      if (k0 || k1) s += o * (k0 * Math.max(0, 1 - s / 0.7) + k1 * Math.max(0, 1 - (len - s) / 0.7));
      const p = s <= len0 ? ei.atF((a0 + s) / ei.arc, o) : eo.atF((s - len0) / eo.arc, o);
      if (L.street) p.y = c.y + g * (tan ? (p.x - c.x) * tan.x + (p.z - c.z) * tan.z : s - len0); // 坂でも1枚の平らな板
      return p;
    };
    // 縁の輪：d だけ内側に縮めた角丸の形
    const S = [];
    for (let k = 0; k <= 7; k++) S.push(ROUND * (1 - Math.cos(k / 7 * Math.PI / 2)));
    const inner = Math.max(6, Math.ceil((len - ROUND * 2) / 0.05));
    for (let k = 1; k < inner; k++) S.push(ROUND + (len - ROUND * 2) * k / inner);
    for (let k = 7; k >= 0; k--) S.push(len - ROUND * (1 - Math.cos(k / 7 * Math.PI / 2)));
    const loop = (d, dy) => {
      const rr = ROUND - d, side = (sg) => S.map((s0) => {
        const s = d + (len - d * 2) * (s0 / len), q = Math.min(s - d, len - d - s), cut = q < rr ? rr - Math.sqrt(Math.max(0, rr * rr - (rr - q) ** 2)) : 0, p = at(s, sg * (PLATE_HW - d - cut));
        return [p.x, p.y + PLATE_TOP + dy, p.z];
      });
      return side(-1).concat(side(1).reverse());
    };
    const top = loop(BEVEL, 0), inn = loop(BEVEL + RIM, 0);
    loft(plates, [{ pts: loop(0, SIDE), c: edge }, { pts: loop(0, -BEVEL * 0.8), c: edge }, { pts: top, c: lip }, { pts: top, c: rim, seam: true }, { pts: inn, c: rim }, { pts: inn, c: fill, seam: true }], (ring, n) => {
      for (let i = 0; i < n / 2 - 1; i++) { const l0 = ring[i], l1 = ring[i + 1], r0 = ring[n - 1 - i], r1 = ring[n - 2 - i]; plates.idx.push(l0, r0, l1, r0, r1, l1); }
    });
    // 文字を置く場所：直線は板の中央、曲がり角は内側へ少し寄せた広い所
    const corner = L.corners.get(t.id), mid = at(len / 2, 0), d = len / 2 <= len0 ? ei.dirF((a0 + len / 2) / ei.arc) : eo.dirF((len / 2 - len0) / eo.arc);
    if (corner) { mid.x = corner.V.x + corner.inward.x * 0.07; mid.z = corner.V.z + corner.inward.z * 0.07; mid.y = c.y; }
    const f = corner ? { x: Math.round(ei.dirF(0.5).x * 1e6) / 1e6, z: ei.dirF(0.5).z } : d;
    const tilt = L.street ? g : (at(len / 2 + 0.2, 0).y - at(len / 2 - 0.2, 0).y) / 0.4;
    spots.push({ tile: t, pos: { x: mid.x, y: mid.y + PLATE_TOP + 0.004, z: mid.z }, fwd: f, slope: tilt, free: false });
  }

  const add = (M, mat) => { const m = new THREE.Mesh(M.geometry(), mat); m.receiveShadow = true; m.castShadow = true; group.add(m); return m; };
  add(under, new THREE.MeshStandardMaterial({ color: 0xe2cb9c, roughness: 0.9 })).name = 'under';
  add(plates, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 })).name = 'plates';
  // 山道の柵：坂の傾きに沿わせ、高さが伝わるようにする
  if (L.fences.length) {
    const M = new Mesher(), RAIL = [[-0.013, 0.1], [-0.013, 0.13], [0.013, 0.13], [0.013, 0.1], [-0.013, 0.1]], discs = [...roundR].map(([id, r]) => [L.tilePos(id), r + 0.17]);
    for (const [ids, sg] of L.fences) for (let i = 0; i + 1 < ids.length; i++) {
      const e = L.edge(ids[i], ids[i + 1]), off = sg * (hw + 0.07), clear = (f) => { const p = e.atF(f, off); return discs.every(([c, r]) => Math.hypot(p.x - c.x, p.z - c.z) > r); };
      const n = Math.ceil(e.arc / 0.06);
      for (let k = 0; k < n; k++) {
        if (!clear(k / n) || !clear((k + 1) / n)) continue;
        for (const dy of [0, -0.055]) {
          const b = M.pos.length / 3;
          for (const f of [k / n, (k + 1) / n]) for (const [o, h] of RAIL) { const p = e.atF(f, off + o); M.add(p.x, p.y + h + dy + PLATE_TOP - 0.05, p.z); }
          for (let q = 0; q < 4; q++) M.idx.push(b + q, b + q + 1, b + q + 5, b + q + 1, b + q + 6, b + q + 5);
        }
        if (k % 5 === 0) { // 杭
          const p = e.atF(k / n, off), w = 0.022, b = M.pos.length / 3;
          for (const y of [-0.12, PLATE_TOP + 0.105]) for (const [x, z] of [[-w, -w], [w, -w], [w, w], [-w, w]]) M.add(p.x + x, p.y + y, p.z + z);
          for (let q = 0; q < 4; q++) { const r = (q + 1) % 4; M.idx.push(b + q, b + q + 4, b + r, b + r, b + q + 4, b + r + 4); }
          M.idx.push(b + 4, b + 6, b + 5, b + 4, b + 7, b + 6);
        }
      }
    }
    const f = add(M, new THREE.MeshStandardMaterial({ color: 0xb98f63, roughness: 0.9, flatShading: true }));
    f.name = 'fence'; f.castShadow = true;
  }
  const labels = buildLabels(spots, renderer, currencyOf(L.def));
  group.add(labels.mesh);
  return { group, spots, labels, orient: labels.orient, dispose: labels.dispose };
}
