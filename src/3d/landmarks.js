/*
 * 目印になる建物・場所（本作独自の簡略造形。実在の施設の外観の特徴を参考にした模型）
 *   鎌倉駅・西鎌倉駅（懸垂式モノレール）・鶴岡八幡宮・長谷の大仏・江の島・大船（駅・観音）
 *   北鎌倉の寺・学校
 */
import * as THREE from 'three';
import { EDGE } from './layout.js';
import { std, rbox as rbox0, place, merge, hipRoofGeo, gableRoofGeo, gableFillGeo, curvedRoofGeo, toriiGroup, clockTexture, fieldTexture, broadleafGeo, pineGeo, trunkGeo } from './models.js';

const C = {
  cream: '#f1e8d4', white: '#f7f5ef', vermilion: '#d4452f', copper: '#4d8a76', tile: '#474b52',
  wood: '#7a4f33', stone: '#bdb6a6', glass: '#5a83a0', bronze: '#5f8a78', brick: '#7a3e33'
};
// 小さな部品は面取りを1段にして軽くする
const rbox = (w, h, d, r) => (Math.max(w, h, d) > 0.7 && Math.min(w, h, d) > 0.2 ? rbox0(w, h, d, r, 2) : Math.min(w, h, d) < 0.045 ? new THREE.BoxGeometry(w, h, d) : rbox0(w, h, d, r, 1));
const clearOf = (L, x, z) => ({ d: L.nearestPath(x, z).d - EDGE });
const M = new Map();
function mat(color, o) {
  const k = color + JSON.stringify(o || {});
  if (!M.has(k)) M.set(k, std(color, o));
  return M.get(k);
}

export function buildLandmarks(env) {
  const { group, H, occupy, label, L } = env;
  const add = (geo, color, x, y, z, ry = 0, o) => {
    const m = new THREE.Mesh(geo, typeof color === 'string' ? mat(color, o) : color);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
    return m;
  };
  // ローカル座標（中心 cx,cz・回転 ry）→ ワールド
  const frame = (cx, cz, ry) => (lx, lz) => [cx + Math.cos(ry) * lx + Math.sin(ry) * lz, cz - Math.sin(ry) * lx + Math.cos(ry) * lz];
  const tree = (x, z, s = 0.22, color = '#5f9e4e') => {
    const y = H(x, z);
    add(trunkGeo().scale(0.05, s * 1.3, 0.05), '#7a5a3c', x, y, z);
    add(broadleafGeo(Math.floor(x * 7 + z * 13)).scale(s, s * 0.9, s), color, x, y + s * 1.6, z);
  };

  // ===== 鎌倉駅（ゴール）：三角屋根の時計塔のある駅舎、ホームと電車、駅前広場 =====
  {
    const [cx, cz] = L.scenery.kamakura, ry = 0.06, W = frame(cx, cz, ry);
    const y = H(cx, cz);
    add(rbox(0.9, 0.48, 1.75, 0.05), C.cream, cx, y + 0.24, cz, ry);
    add(hipRoofGeo(0.9).scale(1.02, 0.26, 1.88), '#9b4c3b', cx, y + 0.48, cz, ry);
    // 屋根の棟と、両側の小さな屋根窓（大きな屋根の単調さをやわらげる）
    add(rbox(0.05, 0.035, 0.8, 0.015), '#6e3226', cx, y + 0.745, cz, ry);
    for (const sx of [-1, 1]) for (const k of [-1, 0, 1]) {
      const [x, z] = W(sx * 0.27, k * 0.42);
      add(rbox(0.1, 0.1, 0.12, 0.02), C.cream, x, y + 0.6, z, ry);
      add(rbox(0.012, 0.06, 0.07, 0.004), C.glass, ...W(sx * 0.326, k * 0.42).flatMap((v, i) => i === 0 ? [v, y + 0.6] : [v]), ry, { roughness: 0.2 });
      add(gableRoofGeo().scale(0.13, 0.07, 0.17), '#6e3226', x, y + 0.65, z, ry + Math.PI / 2);
    }
    // 窓（東面）
    for (let k = -2; k <= 2; k++) { const [x, z] = W(0.452, k * 0.3); add(rbox(0.02, 0.2, 0.16, 0.01), C.glass, x, y + 0.27, z, ry, { roughness: 0.2, metalness: 0.2 }); }
    // 入口のひさし
    { const [x, z] = W(0.58, 0.2); add(rbox(0.3, 0.04, 0.8, 0.02), '#6b6f75', x, y + 0.38, z, ry); for (const s of [-0.35, 0.35]) { const [px, pz] = W(0.7, 0.2 + s); add(new THREE.CylinderGeometry(0.015, 0.015, 0.36, 8), '#6b6f75', px, y + 0.18, pz); } }
    // 正面の三角屋根の車寄せ
    { const [x, z] = W(0.5, -0.1); add(gableRoofGeo().scale(0.62, 0.22, 0.36), C.brick, x, y + 0.48, z, ry + Math.PI / 2); add(gableFillGeo().scale(0.58, 0.19, 0.3), C.cream, x, y + 0.48, z, ry + Math.PI / 2); }
    // 駅前の時計塔（三角の屋根・四面の時計）
    {
      const [x, z] = W(1.0, -0.62);
      const ty = H(x, z);
      add(rbox(0.22, 1.05, 0.22, 0.04), C.cream, x, ty + 0.525, z, ry);
      add(rbox(0.26, 0.06, 0.26, 0.02), '#d9cdb4', x, ty + 1.05, z, ry);
      const cap = new THREE.ConeGeometry(0.2, 0.34, 4, 1); cap.rotateY(Math.PI / 4);
      add(cap, C.brick, x, ty + 1.08 + 0.17, z, ry);
      const face = new THREE.MeshStandardMaterial({ map: clockTexture(), roughness: 0.6 });
      for (let k = 0; k < 4; k++) {
        const a = ry + k * Math.PI / 2;
        const cf = new THREE.Mesh(new THREE.CircleGeometry(0.075, 24), face);
        cf.position.set(x + Math.sin(a) * 0.112, ty + 0.9, z + Math.cos(a) * 0.112);
        cf.rotation.y = a;
        group.add(cf);
      }
      occupy(x, z, 0.2);
    }
    // ホーム・屋根・電車（線路は西側）
    const rx = -1.1;
    add(rbox(0.26, 0.1, 3.0, 0.03), '#c9c4b8', rx - 0.38, H(rx - 0.38, cz) + 0.05, cz + 0.4, 0.02);
    add(rbox(0.32, 0.03, 2.6, 0.015), '#7c8790', rx - 0.38, H(rx - 0.38, cz) + 0.42, cz + 0.4, 0.02);
    for (let k = -1; k <= 1; k++) add(new THREE.CylinderGeometry(0.015, 0.015, 0.32, 6), '#7c8790', rx - 0.38, H(rx - 0.38, cz) + 0.26, cz + 0.4 + k * 1.0);
    group.add(env.train(rx, cz + 1.4, Math.PI + 0.02, 4, '#f2ede2', '#2f5fa8'));
    // 駅前広場：バス・タクシー・木
    const [px, pz] = W(0.85, 0.3);
    add(rbox(0.55, 0.025, 1.4, 0.01), '#cfc9bb', px, H(px, pz) + 0.012, pz, ry);
    add(rbox(0.16, 0.16, 0.5, 0.05), '#ffffff', px - 0.05, H(px, pz) + 0.1, pz + 0.35, ry);
    add(rbox(0.162, 0.05, 0.5, 0.02), '#2f9a5e', px - 0.05, H(px, pz) + 0.06, pz + 0.35, ry);
    for (const dz of [-0.3, -0.55]) add(rbox(0.1, 0.08, 0.18, 0.03), '#f2c230', px + 0.1, H(px, pz) + 0.05, pz + dz, ry);
    tree(px + 0.15, pz + 0.05, 0.13);
    occupy(cx, cz, 1.25); occupy(px, pz, 0.6);
    label('鎌倉駅', cx, y + 1.5, cz);
  }

  // ===== 懸垂式モノレールの高架駅（かまぼこ屋根のホーム）。両端の駅は、桁を駅舎の中で受けて終わらせる =====
  // end：終点の駅で、線路が終わる向き（1＝monoDir の向き、-1＝逆）。途中の駅は 0
  const monoStation = (cx, cz, name, end = 0) => {
    const by = env.monoY(cx, cz), d = env.monoDir(cx, cz), ry = Math.atan2(d.x, d.z), W = frame(cx, cz, ry), deckY = by - 0.78, glass = { transparent: true, opacity: 0.6, roughness: 0.1 };
    const part = (geo, c, lx, y, lz, o) => { const [x, z] = W(lx, lz); return add(geo, c, x, y, z, ry, o); };
    part(rbox(0.9, 0.08, 1.9, 0.03), '#e8e4da', 0, deckY, 0);
    for (const s of [-1, 1]) part(rbox(0.03, 0.22, 1.85, 0.012), '#a9c4cf', s * 0.42, deckY + 0.15, 0, glass);
    const vault = new THREE.CylinderGeometry(0.5, 0.5, 2.0, 24, 1, true, -Math.PI / 2, Math.PI);
    vault.rotateZ(Math.PI / 2); vault.rotateY(Math.PI / 2);
    part(vault, '#2f7d74', 0, by - 0.05, 0, { side: THREE.DoubleSide, roughness: 0.55 }).scale.set(1, 0.55, 1);
    const legs = end ? [[-0.4, -end * 0.8], [0.4, -end * 0.8]] : [[-0.4, -0.8], [0.4, -0.8], [-0.4, 0.8], [0.4, 0.8]];
    for (const [lx, lz] of legs) { const [x, z] = W(lx, lz), y0 = H(x, z); add(rbox(0.1, deckY - y0, 0.1, 0.03), '#c7cbd1', x, (y0 + deckY) / 2, z); }
    if (end) {
      // 終点の駅舎：地上の入口から屋根まで1棟。桁とホームはこの中に入って終わる
      const lz = end * 1.2, [x, z] = W(0, lz), y0 = Math.min(H(x, z), H(...W(0.5, lz)), H(...W(-0.5, lz))) - 0.05, top = by + 0.34, h = top - y0;
      part(rbox(1.2, h, 0.72, 0.05), '#f1ece0', 0, y0 + h / 2, lz);
      part(rbox(1.3, 0.08, 0.82, 0.03), '#2f7d74', 0, top + 0.03, lz);
      part(rbox(1.22, 0.07, 0.74, 0.02), '#2f7d74', 0, deckY - 0.02, lz);
      for (const s of [-1, 1]) for (const [y, hh] of [[deckY + 0.42, 0.34], [(y0 + deckY) / 2 + 0.12, 0.26]]) part(rbox(0.02, hh, 0.44, 0.008), C.glass, s * 0.602, y, lz, { roughness: 0.2, metalness: 0.2 });
      part(rbox(0.86, 0.34, 0.02, 0.008), C.glass, 0, deckY + 0.42, lz + end * 0.362, { roughness: 0.2, metalness: 0.2 });
      part(rbox(0.5, 0.36, 0.03, 0.01), '#4a5a63', 0, H(x, z) + 0.2, lz + end * 0.362);
      part(rbox(0.8, 0.04, 0.26, 0.015), '#2f7d74', 0, H(x, z) + 0.44, lz + end * 0.46);
      part(rbox(0.5, 0.5, 0.02, 0.01), '#2b333a', 0, by - 0.3, lz - end * 0.362); // ホーム側の開口（車両止めの奥）
      part(rbox(0.34, 0.12, 0.03, 0.01), '#e6b93e', 0, by - 0.42, lz - end * 0.378);
      occupy(...W(0, lz), 0.75); occupy(...W(0, 0), 0.6); occupy(...W(0, -end * 0.7), 0.5);
    } else {
      // 階段室と地上の入口
      const [sx, sz] = W(0.75, 0.3), sy = H(sx, sz);
      add(rbox(0.36, deckY - sy + 0.2, 0.5, 0.05), '#e9e6df', sx, (sy + deckY + 0.2) / 2, sz, ry);
      add(rbox(0.42, 0.04, 0.56, 0.02), '#2f7d74', sx, deckY + 0.22, sz, ry);
      occupy(cx, cz, 0.6); occupy(sx, sz, 0.35);
    }
    label(name, cx, by + 0.55, cz);
  };
  {
    const m = env.mono, a = m[5], b = m[m.length - 6];
    monoStation(L.scenery.stationWest[0], L.scenery.stationWest[1], '西鎌倉駅');
    monoStation(a.x, a.z, '大船駅（モノレール）', -1);
    monoStation(b.x, b.z, '湘南江の島駅', 1);
  }

  // ===== 鶴岡八幡宮：段葛の先の鳥居、源平池、舞殿、大石段、楼門・回廊・本宮 =====
  {
    const cx = 4.95;
    for (const [tz, sc] of [[8.2, 0.78], [4.9, 0.68], [0.35, 0.62]]) {
      const tor = toriiGroup(sc);
      tor.position.set(cx, H(cx, tz), tz);
      group.add(tor);
    }
    // 源平池（東側）
    {
      const x = 6.15, z = 0.55;
      const pond = new THREE.Mesh(new THREE.CircleGeometry(0.62, 40), mat('#5aaec0', { roughness: 0.2, metalness: 0.1 }));
      pond.scale.set(1, 0.68, 1);
      pond.rotation.x = -Math.PI / 2;
      pond.position.set(x, H(x, z) + 0.03, z);
      group.add(pond);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.03, 6, 40), mat(C.stone));
      rim.scale.set(1, 0.68, 1); rim.rotation.x = -Math.PI / 2; rim.position.copy(pond.position);
      group.add(rim);
      tree(x + 0.1, z, 0.12, '#ffb7c9');
      // 太鼓橋
      const br = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 6, 16, Math.PI), mat(C.vermilion));
      br.position.set(cx + 0.55, H(cx + 0.55, z) + 0.02, z); br.rotation.y = Math.PI / 2; br.scale.set(1, 0.6, 1.6);
      group.add(br);
      occupy(x, z, 0.7);
    }
    // 舞殿
    {
      const x = cx, z = -0.45, y = H(x, z);
      add(rbox(0.62, 0.08, 0.46, 0.02), '#d8cfbf', x, y + 0.04, z);
      for (const [a, b] of [[-0.26, -0.18], [0.26, -0.18], [-0.26, 0.18], [0.26, 0.18]]) add(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 8), C.vermilion, x + a, y + 0.21, z + b);
      add(curvedRoofGeo(0.6, 0.78, 0.22), C.copper, x, y + 0.32, z, Math.PI / 2);
    }
    // 大石段と上の境内
    const topZ = -1.75, topY = H(cx, topZ) + 0.05;
    {
      const z0 = -0.85, z1 = -1.3, n = 9;
      const y0 = H(cx, z0);
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        const z = z0 + (z1 - z0) * u, yy = y0 + (topY - y0) * u;
        add(rbox(0.5, Math.max(0.04, yy - y0 + 0.04), 0.07, 0.01), C.stone, cx, (y0 + yy) / 2, z);
      }
    }
    add(rbox(2.3, 0.14, 1.3, 0.04), '#cfc6b4', cx, topY - 0.02, topZ - 0.15);
    // 楼門（2層）：朱の柱と白壁が見えるよう、屋根は控えめな出に
    {
      const z = -1.42;
      add(rbox(0.7, 0.36, 0.3, 0.02), C.vermilion, cx, topY + 0.18, z);
      add(rbox(0.26, 0.26, 0.32, 0.01), '#2b2b2b', cx, topY + 0.13, z);
      for (const s of [-0.24, 0.24]) add(rbox(0.14, 0.18, 0.31, 0.01), '#f4eedf', cx + s, topY + 0.2, z);
      add(curvedRoofGeo(0.44, 0.84, 0.12, 0.12), C.copper, cx, topY + 0.36, z, Math.PI / 2);
      add(rbox(0.56, 0.2, 0.24, 0.02), C.vermilion, cx, topY + 0.56, z);
      add(curvedRoofGeo(0.42, 0.74, 0.22), C.copper, cx, topY + 0.66, z, Math.PI / 2);
      // 回廊（朱の柱が並ぶ低い廊下）
      for (const s of [-1, 1]) {
        add(rbox(0.62, 0.18, 0.12, 0.02), C.vermilion, cx + s * 0.72, topY + 0.09, z);
        add(rbox(0.6, 0.1, 0.125, 0.01), '#f4eedf', cx + s * 0.72, topY + 0.1, z);
        add(curvedRoofGeo(0.26, 0.66, 0.07, 0.08), C.copper, cx + s * 0.72, topY + 0.18, z, Math.PI / 2);
        add(rbox(0.12, 0.18, 0.62, 0.02), C.vermilion, cx + s * 1.02, topY + 0.09, z - 0.36);
        add(curvedRoofGeo(0.26, 0.66, 0.07, 0.08), C.copper, cx + s * 1.02, topY + 0.18, z - 0.36, 0);
      }
    }
    // 本宮
    {
      const z = -2.0;
      add(rbox(1.0, 0.36, 0.44, 0.02), C.vermilion, cx, topY + 0.18, z);
      for (let k = -2; k <= 2; k++) add(rbox(0.14, 0.2, 0.02, 0.005), '#f4eedf', cx + k * 0.19, topY + 0.2, z + 0.23);
      add(curvedRoofGeo(0.62, 1.16, 0.28), C.copper, cx, topY + 0.36, z, Math.PI / 2);
    }
    occupy(cx, -1.55, 1.4); occupy(cx, -0.45, 0.45);
    label('鶴岡八幡宮', cx, topY + 1.35, -1.6);
  }

  // ===== 長谷の大仏（坐像の独自モデル） =====
  {
    const x = -2.4, z = 6.4, y = H(x, z), ry = 0.15;
    const bronze = mat(C.bronze, { roughness: 0.5, metalness: 0.35 });
    add(rbox(0.95, 0.1, 0.85, 0.03), C.stone, x, y + 0.05, z, ry);
    add(new THREE.CylinderGeometry(0.42, 0.46, 0.12, 24), '#9f998a', x, y + 0.16, z);
    const g = new THREE.Group();
    const part = (geo, px, py, pz, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, bronze); m.position.set(px, py, pz); m.scale.set(sx, sy, sz); m.castShadow = true; g.add(m); return m; };
    part(new THREE.SphereGeometry(0.36, 28, 16), 0, 0.12, 0.06, 1.25, 0.36, 0.85);       // 組んだ脚（横に広い）
    for (const sx of [-1, 1]) part(new THREE.SphereGeometry(0.13, 20, 12), sx * 0.3, 0.12, 0.2, 1.2, 0.6, 1);  // 膝
    part(new THREE.SphereGeometry(0.23, 28, 18), 0, 0.37, -0.05, 1.08, 1.2, 0.74);      // 胴（衣）
    part(new THREE.SphereGeometry(0.19, 24, 14), 0, 0.5, -0.07, 1.5, 0.55, 0.85);       // 肩
    part(new THREE.SphereGeometry(0.11, 18, 10), 0, 0.2, 0.18, 1.35, 0.45, 0.8);        // 組んだ手
    part(new THREE.SphereGeometry(0.115, 24, 16), 0, 0.71, -0.03, 1, 1.12, 1);          // 頭
    part(new THREE.IcosahedronGeometry(0.11, 2), 0, 0.76, -0.045, 1.04, 0.85, 1.02);    // 螺髪（細かい凹凸）
    part(new THREE.SphereGeometry(0.055, 16, 10), 0, 0.84, -0.05, 1.1, 0.8, 1.1);       // 肉髻
    for (const sx of [-1, 1]) part(new THREE.CapsuleGeometry(0.02, 0.1, 4, 8), sx * 0.112, 0.68, -0.02); // 耳
    g.position.set(x, y + 0.22, z);
    g.rotation.y = ry;
    g.scale.setScalar(1.25);
    group.add(g);
    occupy(x, z, 0.8);
    label('長谷の大仏', x, y + 1.35, z);
  }

  // ===== 江の島（沖の島と展望灯台、橋） =====
  {
    const x = -20.5, z = 14.4;
    const geo = new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2);
    const p = geo.attributes.position;
    const col = [];
    for (let i = 0; i < p.count; i++) {
      const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i);
      const n = 1 + 0.08 * Math.sin(vx * 7 + vz * 5) + 0.05 * Math.sin(vz * 11);
      p.setXYZ(i, vx * n, vy * n, vz * n);
      const c = new THREE.Color(vy < 0.18 ? '#b9a98a' : vy < 0.3 ? '#8aa35a' : '#4f8a45');
      col.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const isl = new THREE.Mesh(geo, std('#ffffff', { vertexColors: true, roughness: 0.95 }));
    isl.scale.set(2.1, 0.95, 1.5);
    isl.position.set(x, -0.12, z);
    isl.castShadow = isl.receiveShadow = true;
    group.add(isl);
    const R = mulberry(5);
    for (let i = 0; i < 26; i++) {
      const a = R() * Math.PI * 2, r = Math.sqrt(R()) * 0.85;
      const tx = x + Math.cos(a) * r * 2.0, tz = z + Math.sin(a) * r * 1.4;
      const ty = -0.12 + 0.95 * Math.sqrt(Math.max(0, 1 - r * r)) - 0.05;
      const s = 0.16 + R() * 0.1;
      add(pineGeo().scale(s, s, s), R() < 0.5 ? '#3f7d43' : '#4f8f4a', tx, ty + s * 0.6, tz, R() * 6);
    }
    // 展望灯台
    const ty = 0.83;
    add(new THREE.CylinderGeometry(0.035, 0.07, 1.0, 16), '#e8e8e6', x + 0.2, ty + 0.5, z - 0.1);
    add(new THREE.CylinderGeometry(0.17, 0.12, 0.08, 24), '#d8dade', x + 0.2, ty + 0.98, z - 0.1);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 16), '#bfe3f2', x + 0.2, ty + 1.08, z - 0.1, 0, { roughness: 0.1, metalness: 0.3 });
    add(new THREE.SphereGeometry(0.06, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), '#9aa0a8', x + 0.2, ty + 1.14, z - 0.1);
    // 橋（陸へ）
    const bx = x + 0.9, bz0 = z - 1.2, bz1 = 10.2;
    add(rbox(0.12, 0.04, bz0 - bz1, 0.015), '#d9d4c6', bx, 0.12, (bz0 + bz1) / 2, -0.05);
    label('江の島', x, 2.0, z);
  }

  // ===== 大船：駅（ホームと電車）・白い観音像 =====
  {
    const x = -6.6, z = -18.4;
    const y = H(x, z);
    // 駅ビル：低層の横長の棟＋高い棟＋ガラスの吹き抜け、屋上庭園、駅前のひさし
    const W = frame(x, z, 0.05), part = (geo, c, lx, ly, lz) => { const [a, b] = W(lx, lz); return add(geo, c, a, y + ly, b, 0.05); };
    part(rbox(2.3, 0.62, 0.86, 0.04), '#f3ede0', -0.35, 0.31, 0);
    part(rbox(0.95, 1.2, 0.9, 0.04), '#f7f3ea', 1.05, 0.6, 0);
    part(rbox(0.36, 0.86, 0.94, 0.03), '#7fb0c8', 0.42, 0.43, 0);
    for (let f = 0; f < 3; f++) part(rbox(2.0, 0.09, 0.88, 0.01), '#6d95b0', -0.45, 0.14 + f * 0.19, 0);
    for (let f = 0; f < 5; f++) part(rbox(0.74, 0.09, 0.92, 0.01), '#6d95b0', 1.05, 0.2 + f * 0.2, 0);
    part(rbox(0.97, 0.05, 0.93, 0.01), '#c8683f', 1.05, 1.13, 0);
    part(rbox(2.36, 0.05, 0.92, 0.02), '#cfd2cd', -0.35, 0.64, 0);
    part(rbox(1.5, 0.03, 0.56, 0.01), '#8fbf6a', -0.55, 0.675, 0);
    for (const [lx, lz] of [[-1.1, 0.1], [-0.7, -0.12], [-0.3, 0.12], [0.05, -0.08]]) part(broadleafGeo(1).scale(0.09, 0.08, 0.09), '#5f9e4e', lx, 0.75, lz);
    part(rbox(1.0, 0.06, 0.95, 0.02), '#b9bfc2', 1.05, 1.22, 0); part(rbox(0.34, 0.16, 0.4, 0.02), '#a9b1b5', 1.12, 1.32, 0);
    part(rbox(2.5, 0.035, 0.3, 0.015), '#4f7f9c', -0.2, 0.3, 0.55);
    for (const lx of [-1.3, -0.6, 0.1, 0.8]) part(new THREE.CylinderGeometry(0.014, 0.014, 0.3, 8), '#8b9296', lx, 0.15, 0.67);
    part(rbox(0.7, 0.14, 0.03, 0.01), '#2f7d74', -0.35, 0.52, 0.45);
    // 駅前のバス乗り場
    for (const k of [-0.7, 0.05]) { const [a, b] = W(k, 1.0); add(rbox(0.46, 0.15, 0.15, 0.03), '#ffffff', a, H(a, b) + 0.1, b, 0.05); add(rbox(0.42, 0.05, 0.155, 0.01), '#5c6f7e', a, H(a, b) + 0.13, b, 0.05); add(rbox(0.45, 0.03, 0.156, 0.01), '#d8662b', a, H(a, b) + 0.06, b, 0.05); }
    // ホームと電車（線路沿い）
    for (const [pz, cz2] of [[-19.62, '#e7e1d2']]) {
      add(rbox(4.2, 0.09, 0.22, 0.03), '#c9c4b8', -7.2, H(-7.2, pz) + 0.05, pz, 0.03);
      add(rbox(3.8, 0.03, 0.28, 0.015), '#7c8790', -7.2, H(-7.2, pz) + 0.38, pz, 0.03);
    }
    group.add(env.train(-8.6, -19.38, Math.PI / 2 + 0.03, 5, '#f2ede2', '#d8662b'));
    occupy(x, z, 1.7);
    label('大船駅', x, y + 1.4, z);
    // 観音像（丘の上の白い胸像）
    {
      const kx = -10.3, kz = -21.0, ky = H(kx, kz);
      const white = mat('#f6f4ee', { roughness: 0.6 });
      const g = new THREE.Group();
      const part = (geo, px, py, pz, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, white); m.position.set(px, py, pz); m.scale.set(sx, sy, sz); m.castShadow = true; g.add(m); };
      part(new THREE.SphereGeometry(0.42, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0, 0, 1.15, 1.1, 0.85); // 肩と胸
      part(new THREE.CylinderGeometry(0.09, 0.12, 0.2, 16), 0, 0.5, 0);                                     // 首
      part(new THREE.SphereGeometry(0.2, 24, 16), 0, 0.72, 0.02, 0.92, 1.12, 0.95);                          // 頭
      part(new THREE.SphereGeometry(0.24, 28, 18), 0, 0.7, -0.07, 1.02, 1.3, 0.95);                          // 頭から肩へ流れる白衣（頭巾）
      part(new THREE.SphereGeometry(0.3, 28, 14), 0, 0.42, -0.1, 1.05, 0.9, 0.8);                             // 衣のすそ（首まわり）
      part(new THREE.SphereGeometry(0.06, 16, 10), 0, 0.98, -0.05, 1.2, 0.8, 1.2);                            // 髻
      const face = new THREE.Mesh(new THREE.SphereGeometry(0.155, 24, 16), mat('#fbf8f1', { roughness: 0.5 }));
      face.position.set(0, 0.7, 0.08); face.scale.set(0.95, 1.18, 0.8); g.add(face);                           // 顔（白衣の前に出す）
      g.position.set(kx, ky + 0.02, kz);
      g.rotation.y = 0.5;
      group.add(g);
      add(rbox(1.0, 0.06, 0.8, 0.02), C.stone, kx, ky + 0.01, kz);
      occupy(kx, kz, 0.7);
      label('大船観音', kx, ky + 1.45, kz);
    }
  }

  // ===== 北鎌倉の寺（山門・本堂・石灯籠） =====
  const temple = (x, z, ry, name, gate) => {
    const y = H(x, z);
    const W = frame(x, z, ry);
    add(rbox(1.25, 0.12, 1.0, 0.03), C.stone, x, y + 0.04, z, ry);
    add(rbox(0.95, 0.38, 0.7, 0.02), C.wood, x, y + 0.29, z, ry);
    add(rbox(0.6, 0.22, 0.02, 0.005), '#efe6d0', ...(() => { const [a, b] = W(0, 0.36); return [a, y + 0.27, b]; })(), ry);
    add(curvedRoofGeo(0.92, 1.18, 0.4), C.tile, x, y + 0.47, z, ry + Math.PI / 2);
    for (const s of [-0.35, 0.35]) {
      const [lx, lz] = W(s, 0.75);
      const ly = H(lx, lz);
      add(new THREE.CylinderGeometry(0.025, 0.035, 0.16, 8), C.stone, lx, ly + 0.08, lz);
      add(new THREE.ConeGeometry(0.06, 0.06, 6), C.stone, lx, ly + 0.19, lz);
    }
    if (gate) {
      const [gx, gz] = W(0, 1.35);
      const gy = H(gx, gz);
      add(rbox(0.7, 0.3, 0.3, 0.02), C.wood, gx, gy + 0.15, gz, ry);
      add(curvedRoofGeo(0.46, 0.86, 0.15, 0.12), C.tile, gx, gy + 0.3, gz, ry + Math.PI / 2);
      add(rbox(0.56, 0.18, 0.24, 0.02), C.wood, gx, gy + 0.48, gz, ry);
      add(curvedRoofGeo(0.42, 0.78, 0.22), C.tile, gx, gy + 0.57, gz, ry + Math.PI / 2);
      occupy(gx, gz, 0.5);
    }
    // 参道の石段（地面の傾きに沿って、道の手前まで）
    for (let i = 0, d = gate ? 1.62 : 0.66; i < 16; i++, d += 0.15) {
      const [sx, sz] = W(0, d);
      if (clearOf(L, sx, sz).d < 0.74) break;
      const sy = H(sx, sz);
      add(rbox(0.6, 0.09, 0.165, 0.01), i % 2 ? '#c9c4b6' : '#b5b0a3', sx, sy + 0.035, sz, ry);
      for (const e of [-0.35, 0.35]) { const [ex, ez] = W(e, d); add(rbox(0.07, 0.14, 0.17, 0.01), '#9c988c', ex, H(ex, ez) + 0.05, ez, ry); }
      occupy(sx, sz, 0.4);
    }
    occupy(x, z, 0.85);
    if (name) label(name, x, y + 1.3, z);
  };
  L.scenery.temples.forEach(([x, z, ry, gate], i) => temple(x, z, ry, i ? null : '寺社の谷戸', gate));

  // ===== 学校（窓の帯のある校舎＋グラウンド） =====
  const school = (x, z, ry, name, fieldOff, roofC = '#5f8fa0', treeC = '#f3b9c9') => {
    const y = H(x, z);
    const W = frame(x, z, ry);
    add(rbox(2.0, 0.7, 0.6, 0.03), '#f7f1e2', x, y + 0.31, z, ry);
    // 体育館（かまぼこ屋根）・時計・プール・校門の桜
    { const [gx, gz] = W(-1.28, 0.05), gy = H(gx, gz); add(rbox(0.5, 0.36, 0.7, 0.03), '#efe6d2', gx, gy + 0.18, gz, ry); const v = new THREE.CylinderGeometry(0.29, 0.29, 0.76, 20, 1, false, 0, Math.PI); v.rotateZ(Math.PI / 2); v.rotateY(Math.PI / 2); v.scale(1, 0.5, 1); add(v, roofC, gx, gy + 0.35, gz, ry); occupy(gx, gz, 0.45); }
    { const [cx2, cz2] = W(0.75, 0.19); const cf = add(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 20).rotateX(Math.PI / 2), '#ffffff', cx2, y + 0.77, cz2, ry); cf.name = 'clock'; add(rbox(0.012, 0.05, 0.024, 0.003), '#333b42', ...(() => { const [a, b] = W(0.75, 0.195); return [a, y + 0.79, b]; })(), ry); }
    for (const lx of [-0.8, -0.45, 0.35]) { const [tx, tz] = W(lx, 0.52); if (clearOf(L, tx, tz).d > 0.75) tree(tx, tz, 0.13, treeC); }
    for (let f = 0; f < 3; f++) {
      for (const s of [-1, 1]) { const [wx, wz] = W(0, s * 0.302); add(rbox(1.8, 0.07, 0.01, 0.004), C.glass, wx, y + 0.14 + f * 0.19, wz, ry, { roughness: 0.2, metalness: 0.2 }); }
    }
    add(rbox(2.06, 0.05, 0.66, 0.02), roofC, x, y + 0.68, z, ry);
    add(rbox(1.84, 0.02, 0.5, 0.01), '#d9dbd3', x, y + 0.71, z, ry);
    { const [tx, tz] = W(0.75, 0); add(rbox(0.3, 0.86, 0.36, 0.04), '#f2ede2', tx, H(tx, tz) + 0.43, tz, ry); }
    if (fieldOff) {
      const [fx, fz] = W(fieldOff[0], fieldOff[1]);
      const f = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.1), new THREE.MeshStandardMaterial({ map: fieldTexture(), roughness: 1 }));
      f.rotation.order = 'YXZ'; f.rotation.y = ry; f.rotation.x = -Math.PI / 2;
      f.position.set(fx, H(fx, fz) + 0.03, fz);
      f.receiveShadow = true;
      group.add(f);
      occupy(fx, fz, 0.95);
    }
    occupy(x, z, 1.15);
    label(name, x, y + 1.35, z);
  };
  const SC = L.scenery.schools;
  school(SC.nishi[0], SC.nishi[1], L.street ? 0 : 0.35, '西鎌倉小学校', SC.nishi[2], '#7d9c6a');
  school(SC.tebiro[0], SC.tebiro[1], L.street ? 0 : -0.2, '手広中学校', SC.tebiro[2], '#b77a55', '#6fb257');
  school(SC.kamakura[0], SC.kamakura[1], 0.25, '鎌倉高校', SC.kamakura[2], '#4a86a5', '#5aa24d');
  school(SC.shichiri[0], SC.shichiri[1], 0.05, '七里ガ浜高校', SC.shichiri[2], '#3f86a3', '#5aa24d');
  if (L.street) label('鎌倉山', -6.95, H(-6.95, -3.9) + 0.75, -3.9);
  label('手広交差点', -7.7, H(-7.7, -11.6) + 0.9, -11.6);
  label('稲村ヶ崎', -3.5, H(-3.5, 11.2) + 1.0, 11.2);
  label('由比ヶ浜', 0.8, 0.9, 10.9);
}

function mulberry(a) {
  return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
