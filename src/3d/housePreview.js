// 選んでいる家の3Dプレビュー（スマホと大画面で共通）
import * as THREE from 'three';
import { makeHouse } from './house.js';
import { makeEstate, estateSpec } from './estates.js';

export function createHousePreview(o) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); } catch (e) { return null; }
  // 大画面と同じ光・同じ色の変換にそろえる
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  const cv = renderer.domElement;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1.8, 0.1, 20);
  scene.add(new THREE.HemisphereLight(0xeaf4ff, 0x8a8468, 1.5));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.65);
  sun.position.set(1.6, 3.6, 2.6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.01;
  Object.assign(sun.shadow.camera, { left: -1, right: 1, top: 1, bottom: -1, near: 0.5, far: 9 });
  scene.add(sun);
  const pivot = new THREE.Group(); scene.add(pivot);
  const lawn = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.75, 0.05, 48), new THREE.MeshStandardMaterial({ color: '#8fc163', roughness: 1 }));
  lawn.position.y = -0.026; lawn.receiveShadow = true; pivot.add(lawn);
  let house = null, far = 1, eye = 0.24, raf = 0, yaw = 0.5, drag = null, idle = 0, last = 0;
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function drop() { if (!house) return; pivot.remove(house); if (house.geometry) house.geometry.dispose(); else house.userData.dispose(); house = null; }
  function set(x) {
    drop();
    house = x.estate ? makeEstate(x.estate, x.color) : makeHouse(x.regionId, x.gradeId, x.wall, x.roof, x.color);
    // 別荘・マンションは敷地が広いので、少し引いて全体を見せる
    const s = x.estate ? estateSpec(x.estate) : null; const wide = s && s.top < 1.2 && s.hx > 0.78; far = s ? (s.top > 1.2 ? 1.75 : wide ? 1.62 : 1.42) : 1; eye = s ? s.top * 0.42 : 0.24;
    { const q = wide ? 1.72 : s ? 1.5 : 1; lawn.scale.set(q, 1, q); } Object.assign(sun.shadow.camera, { left: -far, right: far, top: far, bottom: -far }); sun.shadow.camera.updateProjectionMatrix();
    pivot.add(house);
  }
  set(o);
  cv.addEventListener('pointerdown', (e) => { drag = e.clientX; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { if (drag == null) return; yaw += (e.clientX - drag) * 0.012; drag = e.clientX; idle = 0; });
  cv.addEventListener('pointerup', () => { drag = null; });
  cv.addEventListener('pointercancel', () => { drag = null; });
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(0.1, (t - last) / 1000); last = t; idle += dt;
    const w = cv.parentNode ? cv.parentNode.clientWidth : 0, h = cv.parentNode ? cv.parentNode.clientHeight : 0;
    if (!w || !h) return;
    if (cv.dataset.s !== w + 'x' + h) { cv.dataset.s = w + 'x' + h; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    if (!still && drag == null && idle > 1.5) yaw += dt * 0.35;
    pivot.rotation.y = yaw;
    cam.position.set(0, eye + 1.26 * far, 2.35 * far); cam.lookAt(0, eye, 0);
    renderer.render(scene, cam);
  }
  return {
    canvas: cv, set,
    start() { last = performance.now(); raf = requestAnimationFrame(frame); },
    dispose() { cancelAnimationFrame(raf); drop(); lawn.geometry.dispose(); lawn.material.dispose(); renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); }
  };
}
