/*
 * プレイヤーのミニカー（独自の丸みのある車体）・現在地リング・分岐矢印・購入住宅
 */
import * as THREE from 'three';
import { PLATE_TOP } from './layout.js';
import { Kit, mix, section } from './kit.js';

let shadowTex = null;
function getShadowTex() {
  if (shadowTex) return shadowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 4, 32, 32, 30);
  gr.addColorStop(0, 'rgba(0,0,0,0.55)');
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  shadowTex = new THREE.CanvasTexture(c);
  return shadowTex;
}

/*
 * 車：幅0.42 長さ0.68（ワールド単位）。前方＝ローカル+Z。丸みのあるオープンカーで、上から乗っている人が見える。
 *   席は4つに固定（運転席・助手席・後ろの2席）。進行方向の右が運転席
 */
export const SEATS = { driver: [-0.09, 0.172, -0.012], partner: [0.09, 0.172, -0.012], kid0: [0.082, 0.18, -0.162], kid1: [-0.082, 0.18, -0.162] };
let paintMat = null, dollMat = null;
const carMat = () => (paintMat = paintMat || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.08 }));
const softMat = () => (dollMat = dollMat || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 }));
const bodyCache = new Map(), dollCache = new Map();
function carGeometry(color) {
  if (bodyCache.has(color)) return bodyCache.get(color);
  const k = new Kit(), dark = '#262c33', seat = '#c59a6e', lite = mix(color, '#ffffff', 0.18), low = mix(color, '#1d2226', 0.22);
  // 車体の下半分：前後を丸くすぼめた胴。上は座席のためにくぼませる
  const Z = [-0.34, -0.325, -0.28, -0.2, 0, 0.18, 0.26, 0.315, 0.338], W = [0.12, 0.175, 0.2, 0.208, 0.21, 0.208, 0.198, 0.17, 0.115], T = [0.15, 0.185, 0.205, 0.214, 0.206, 0.212, 0.2, 0.178, 0.145];
  const rings = Z.map((z, i) => section(W[i], (T[i] - 0.055) / 2, (T[i] + 0.055) / 2, z, 0.5, 28)); rings.unshift(section(0.001, 0.001, 0.1, -0.343, 0.5, 28)); rings.push(section(0.001, 0.001, 0.1, 0.341, 0.5, 28)); rings.reverse();
  k.loft(rings, (x, y) => (y < 0.082 ? low : color), [[1, 0.082]]);
  // ボンネットの膨らみ・トランク・ドアの上の縁（室内を囲む）
  k.loft([0.06, 0.1, 0.2, 0.29, 0.325].map((z, i) => section([0.17, 0.172, 0.165, 0.13, 0.05][i], [0.02, 0.03, 0.03, 0.022, 0.004][i], [0.2, 0.202, 0.196, 0.178, 0.165][i], z, 0.6, 20)).reverse(), lite);
  k.loft([-0.326, -0.3, -0.255, -0.225].map((z, i) => section([0.08, 0.15, 0.172, 0.17][i], [0.006, 0.022, 0.03, 0.028][i], [0.178, 0.194, 0.204, 0.206][i], z, 0.6, 20)).reverse(), lite);
  for (const s of [-1, 1]) { const p = [[-0.24, 0.215], [-0.14, 0.236], [-0.02, 0.228], [0.1, 0.232]]; for (let i = 0; i < 3; i++) k.bar(color, [s * 0.186, p[i][1] - 0.034, p[i][0] - 0.004], [s * 0.186, p[i + 1][1] - 0.034, p[i + 1][0] + 0.004], 0.036, 0.082); k.box(mix(color, '#1d2226', 0.4), 0.003, 0.09, 0.004, s * 0.2095, 0.095, 0.07); k.box(mix(color, '#1d2226', 0.4), 0.003, 0.09, 0.004, s * 0.2095, 0.095, -0.12); k.box('#e8ecef', 0.008, 0.01, 0.036, s * 0.211, 0.165, -0.085, 0.003); k.box('#e8ecef', 0.004, 0.008, 0.36, s * 0.2095, 0.105, 0); k.ball(color, 0.021, s * 0.216, 0.247, 0.092, 0.75, 1.1, 0.8, 1); k.box('#b9cdd6', 0.026, 0.02, 0.003, s * 0.216, 0.237, 0.076); }
  // 室内：床・計器盤・ハンドル・4つの座席
  k.box(dark, 0.34, 0.012, 0.32, 0, 0.206, -0.075); k.box(mix(color, '#1d2226', 0.55), 0.33, 0.032, 0.05, 0, 0.21, 0.078, 0.012); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, b = (i + 1) / 12 * Math.PI * 2, q = (t) => [-0.088 + Math.cos(t) * 0.032, 0.252 + Math.sin(t) * 0.026, 0.05 - Math.sin(t) * 0.016]; k.bar('#3a3f45', q(a), q(b), 0.008); }
  for (const x of [-0.088, 0.088]) { k.box(seat, 0.12, 0.026, 0.09, x, 0.212, -0.012, 0.01); k.box(seat, 0.12, 0.075, 0.026, x, 0.214, -0.068, 0.011, 0, -0.12); } k.box(seat, 0.3, 0.03, 0.08, 0, 0.212, -0.16, 0.01); k.box(seat, 0.3, 0.065, 0.026, 0, 0.214, -0.212, 0.011, 0, -0.12);
  // 風よけの枠とガラス（向こうが見えるよう、細い枠と薄い上端だけ）
  for (const s of [-1, 1]) k.bar('#e8ecef', [s * 0.168, 0.224, 0.112], [s * 0.15, 0.318, 0.064], 0.011); k.bar('#e8ecef', [-0.15, 0.318, 0.064], [0.15, 0.318, 0.064], 0.012); k.bar('#bfe3f0', [-0.16, 0.235, 0.107], [0.16, 0.235, 0.107], 0.006, 0.018); k.bar('#d8f0f7', [-0.152, 0.302, 0.0725], [0.152, 0.302, 0.0725], 0.004, 0.02);
  // 灯火・バンパー・飾り・ナンバー
  for (const s of [-1, 1]) { k.ball('#e8ecef', 0.036, s * 0.132, 0.147, 0.316, 0.92, 1, 0.55); k.ball('#fff6cf', 0.029, s * 0.132, 0.147, 0.326, 0.92, 1, 0.5); k.box('#d8392c', 0.062, 0.03, 0.02, s * 0.128, 0.142, -0.335, 0.009); k.box('#ffb648', 0.018, 0.024, 0.021, s * 0.172, 0.142, -0.323, 0.006); }
  k.box('#e8ecef', 0.36, 0.034, 0.04, 0, 0.058, 0.326, 0.016); k.box('#e8ecef', 0.36, 0.034, 0.04, 0, 0.058, -0.328, 0.016); k.box('#3c444b', 0.13, 0.026, 0.012, 0, 0.118, 0.338, 0.005); for (let i = -2; i <= 2; i++) k.box('#dfe4e7', 0.004, 0.022, 0.014, i * 0.024, 0.12, 0.339); k.box('#fbfaf5', 0.075, 0.032, 0.006, 0, 0.11, -0.345); k.cyl('#e8ecef', 0.01, 0.01, 0.03, 0.11, 0.045, -0.345, 10, Math.PI / 2);
  // 車輪：タイヤ・ホイール・泥よけ
  for (const [x, z] of [[-0.186, 0.215], [0.186, 0.215], [-0.186, -0.215], [0.186, -0.215]]) {
    const s = Math.sign(x); k.cyl(dark, 0.075, 0.075, 0.062, x, 0.044, z, 24, 0, Math.PI / 2); k.cyl('#eef1f3', 0.046, 0.046, 0.066, x, 0.042, z, 20, 0, Math.PI / 2); k.cyl('#aeb7bd', 0.034, 0.034, 0.0675, x, 0.0415, z, 16, 0, Math.PI / 2); k.cyl(color, 0.014, 0.014, 0.071, x, 0.0395, z, 12, 0, Math.PI / 2);
    { const f = new THREE.Shape(); f.absarc(0, 0, 0.096, 0, Math.PI, false); f.absarc(0, 0, 0.079, Math.PI, 0, true); k.add(new THREE.ExtrudeGeometry(f, { depth: 0.044, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.004, bevelSegments: 2, curveSegments: 18 }).translate(0, 0, -0.022), lite, x + s * 0.008, 0.074, z, Math.PI / 2); }
  }
  const g = k.build(); bodyCache.set(color, g);
  // 画面上の車幅を測るための、外側の点だけの一覧（すべての頂点を毎回調べない）
  const P = g.attributes.position, hull = new Set(), v = new THREE.Vector3(); for (let a = 0; a < 16; a++) for (const y of [-0.6, 0, 0.6]) { const d = new THREE.Vector3(Math.cos(a / 8 * Math.PI), y, Math.sin(a / 8 * Math.PI)); let b = -9, bi = 0; for (let i = 0; i < P.count; i++) { const q = v.fromBufferAttribute(P, i).dot(d); if (q > b) { b = q; bi = i; } } hull.add(bi); }
  g.userData.hull = [...hull].map((i) => new THREE.Vector3().fromBufferAttribute(P, i));
  return g;
}
/*
 * 乗っている人の小さな人形（性別などは表さない）。原点は座面。look … 服・髪・肌の色と髪形の番号
 */
const HAIR = ['#6d4a33', '#3b3435', '#a8683a', '#7c5a42'], SKIN = ['#f6d3b3', '#eebf98', '#f3cba6', '#e2ab82'];
function dollGeometry(kid, cloth, i, drive) {
  const key = [kid, cloth, i, drive].join(); if (dollCache.has(key)) return dollCache.get(key);
  const k = new Kit(), s = kid ? 0.98 : 1.3, skin = SKIN[i % 4], hair = HAIR[i % 4], c2 = mix(cloth, '#ffffff', 0.45);
  k.loft([[0.03, 0.022, 0], [0.046, 0.034, 0.012], [0.045, 0.032, 0.05], [0.036, 0.026, 0.078], [0.016, 0.014, 0.09]].map(([a, b, y]) => [...Array(16)].map((_, j) => { const t = j / 16 * Math.PI * 2; return [Math.cos(t) * a * s, y * s, Math.sin(t) * b * s]; })), cloth);
  k.cyl(c2, 0.02 * s, 0.017 * s, 0.014 * s, 0, 0.081 * s, 0, 12); k.ball(skin, 0.043 * s, 0, 0.13 * s, 0.002, 1.04, 1, 0.98, 3);
  // 髪：頭にかぶさる丸みと、番号ごとの形
  k.add(new THREE.SphereGeometry(0.0465 * s, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52).rotateX(-0.42), hair, 0, 0.132 * s, -0.002 * s, 0, 0, 0, 0.9); if (i % 4 === 1) k.ball(hair, 0.02 * s, 0, 0.18 * s, -0.018 * s, 1, 1, 1, 2); if (i % 4 === 2) k.ball(hair, 0.034 * s, 0, 0.115 * s, -0.026 * s, 1.15, 1.15, 0.7, 2); if (i % 4 === 3) for (const e of [-1, 1]) k.ball(hair, 0.016 * s, e * 0.045 * s, 0.128 * s, -0.012 * s, 1.3, 0.8, 1, 2);
  for (const e of [-1, 1]) { k.ball('#2c2723', 0.0052 * s, e * 0.016 * s, 0.13 * s, 0.0425 * s, 1.3, 1, 0.6, 1); k.ball('#f0a08c', 0.007 * s, e * 0.026 * s, 0.117 * s, 0.0365 * s, 0.7, 1, 0.5, 1); const a = [e * 0.042 * s, 0.064 * s, 0.004], b = drive ? [e * 0.034, 0.066, 0.05] : [e * 0.034 * s, 0.03 * s, 0.034 * s]; k.bar(cloth, a, b, 0.018 * s, 0.018 * s); k.ball(skin, 0.0115 * s, b[0], b[1], b[2], 1, 1, 1, 1); }
  const g = k.build(); dollCache.set(key, g); return g;
}
export function makeCar(color) {
  const g = new THREE.Group(), body = new THREE.Group(), geo = carGeometry(color), car = new THREE.Mesh(geo, carMat());
  car.castShadow = true; car.receiveShadow = false; /* 小さな曲面に自分の影の粒が出ないように */ body.add(car);
  // 接地影
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.86), new THREE.MeshBasicMaterial({ map: getShadowTex(), transparent: true, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.006; sh.renderOrder = 3;
  g.add(sh, body);
  body.scale.setScalar(0.92);
  g.userData = { body, hull: geo.userData.hull, riders: new Map() };
  seat(g, 'driver', { cloth: '#fbf6ea', i: 0 });
  return g;
}
// 席に人を乗せる・降ろす。人形は車体の子なので、坂や曲がり角でも同じ姿勢でついてくる
export function seat(car, id, look) {
  const { body, riders } = car.userData, old = riders.get(id), key = look ? look.cloth + look.i : '';
  if (old && old.key === key) return old;
  if (old) { body.remove(old.o); riders.delete(id); }
  if (!look) return null;
  const o = new THREE.Mesh(dollGeometry(id.startsWith('kid'), look.cloth, look.i, id === 'driver'), softMat()), p = SEATS[id];
  o.castShadow = true; o.position.set(p[0], p[1] + 0.06, p[2]); o.userData.seat = o.position.clone(); body.add(o);
  const r = { o, key, id }; riders.set(id, r); return r;
}

// 現在地のリング（プレイヤー色）
export function makeRing() {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.56, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2;
  const glow = new THREE.Mesh(new THREE.RingGeometry(0.56, 0.7, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }));
  glow.rotation.x = -Math.PI / 2;
  ring.renderOrder = glow.renderOrder = 4;
  g.add(ring, glow);
  g.userData = { ring, glow };
  return g;
}

// 進行方向の矢印（床に置く平たい矢印）
export function makeArrow(color = '#ffffff') {
  const s = new THREE.Shape();
  s.moveTo(0, 0.32); s.lineTo(0.22, 0.06); s.lineTo(0.09, 0.06); s.lineTo(0.09, -0.22); s.lineTo(-0.09, -0.22); s.lineTo(-0.09, 0.06); s.lineTo(-0.22, 0.06); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.012, bevelSegments: 3 });
  geo.rotateX(-Math.PI / 2); // 矢印の先＝-Z
  geo.rotateY(Math.PI);      // 矢印の先＝+Z
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: 0.35 }));
  m.castShadow = true;
  return m;
}

export { PLATE_TOP };
