/*
 * プレイヤーのミニカー（独自の丸みのある車体）・現在地リング・分岐矢印・購入住宅
 */
import * as THREE from 'three';
import { PLATE_TOP } from './layout.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { bakeGroup } from './models.js';

const lam = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c, flatShading: true }, o));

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

// 車：幅0.42 長さ0.68 高さ0.34（ワールド単位）。前方＝ローカル+Z。丸みのあるミニカー
export function makeCar(color) {
  const g = new THREE.Group();
  const body = new THREE.Group();
  const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.15 });
  const dark = new THREE.MeshStandardMaterial({ color: '#262c33', roughness: 0.7 });
  const glass = new THREE.MeshStandardMaterial({ color: '#9fd3f0', roughness: 0.08, metalness: 0.4 });
  const chrome = new THREE.MeshStandardMaterial({ color: '#e8ecef', roughness: 0.25, metalness: 0.8 });
  // 下部の車体
  const lower = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.16, 0.68, 4, 0.07), paint);
  lower.position.y = 0.135;
  // キャビン（上をすぼめた丸い箱）
  const cabGeo = new RoundedBoxGeometry(0.36, 0.16, 0.4, 4, 0.07);
  const p = cabGeo.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) * 0.88); p.setZ(i, p.getZ(i) * 0.82); }
  cabGeo.computeVertexNormals();
  const cab = new THREE.Mesh(cabGeo, glass);
  cab.position.set(0, 0.27, -0.04);
  const roof = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.035, 0.3, 3, 0.015), paint);
  roof.position.set(0, 0.35, -0.05);
  // ライト・バンパー
  const hl = new THREE.MeshStandardMaterial({ color: '#fff7d1', emissive: '#fff1b0', emissiveIntensity: 0.5, roughness: 0.2 });
  const tl = new THREE.MeshStandardMaterial({ color: '#e0453a', emissive: '#a01e14', emissiveIntensity: 0.3, roughness: 0.3 });
  for (const s of [-0.13, 0.13]) {
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 10), hl);
    l.scale.set(1.2, 0.8, 0.5);
    l.position.set(s, 0.15, 0.338);
    body.add(l);
    const t = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.035, 0.02, 2, 0.008), tl);
    t.position.set(s, 0.16, -0.342);
    body.add(t);
  }
  for (const z of [0.335, -0.335]) {
    const bump = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.04, 0.04, 2, 0.018), chrome);
    bump.position.set(0, 0.075, z);
    body.add(bump);
  }
  body.add(lower, cab, roof);
  // タイヤ（丸いホイールキャップつき）
  const wgeo = new THREE.CylinderGeometry(0.075, 0.075, 0.07, 20);
  wgeo.rotateZ(Math.PI / 2);
  const cgeo = new THREE.CylinderGeometry(0.04, 0.04, 0.074, 16);
  cgeo.rotateZ(Math.PI / 2);
  for (const [x, z] of [[-0.19, 0.22], [0.19, 0.22], [-0.19, -0.22], [0.19, -0.22]]) {
    const w = new THREE.Mesh(wgeo, dark);
    w.position.set(x, 0.075, z);
    const c = new THREE.Mesh(cgeo, chrome);
    c.position.set(x, 0.075, z);
    body.add(w, c);
  }
  const baked = bakeGroup(body);
  body.clear();
  body.add(baked);
  // 接地影
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.86), new THREE.MeshBasicMaterial({ map: getShadowTex(), transparent: true, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.006;
  sh.renderOrder = 3;
  g.add(sh);
  g.add(body);
  body.scale.setScalar(0.92);
  g.userData = { body };
  return g;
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
