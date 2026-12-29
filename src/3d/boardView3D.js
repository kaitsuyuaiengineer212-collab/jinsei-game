/*
 * 大画面の3Dボード。Socket.IO の state を唯一の入力として描画する（ゲームの判定には関与しない）。
 */
import * as THREE from 'three';
import { buildLayout, PLATE_TOP } from './layout.js';
import { buildTerrain, buildSea } from './terrain.js';
import { buildRibbon } from './ribbon.js';
import { buildProps, planPlots, OCCLUDE, addOcclusionFade } from './props.js';
import { makeCar, seat, SEATS, makeRing, makeArrow } from './tokens.js';
import { makeHouse, kitMaterial } from './house.js';
import { estateGeometry, estateSpec, makeFlag } from './estates.js';
import { CameraController } from './camera.js';
import { Drive } from './motion.js';

const _look = new THREE.Vector3(), _tag = new THREE.Vector3(), ZERO = { x: 0, z: 0, s: 1 }, AXLE = 0.2, TURN = 0.5, YAW_V = 9, YAW_A = 80;
const v3 = (p) => new THREE.Vector3(p.x, p.y, p.z);

const MAX_PIXELS = 5000000;
// 大きな円のマスに並べる車の、段ごとの台数。4段のときは上下の段を短くする
const roundRows = (n) => {
  if (n <= 15) return Array.from({ length: Math.ceil(n / 5) }, (_, r) => Math.min(5, n - r * 5));
  const c = [4, 6, 6, 4]; for (let d = 20 - n, i = 0; d > 0; d--, i++) c[[2, 1, 3, 0][i % 4]]--;
  return c;
};

export class BoardView3D {
  constructor() {
    this.cars = new Map();
    this.houses = new Map();
    this.estates = new Map(); // 物件ID → 建物
    this.owned = new Map();   // 住戸・区画のID → 旗と名札
    this.boarding = [];       // 車に乗り込んでいる途中の人
    this.state = null;
    this.listeners = {};
    this.offs = []; // 後片付け
  }
  on(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  fire(ev, a) { (this.listeners[ev] || []).forEach((f) => f(a)); }

  init({ mount, overlay, def, quality = 'high', still = false }) {
    this.mount = mount;
    this.overlay = overlay;
    this.def = def;
    const L = this.L = buildLayout(def);
    const renderer = this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap; // 今の Three.js では PCFSoft も中身はこれと同じ（警告だけが出る）
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.domElement.className = 'k3d-canvas';
    mount.appendChild(renderer.domElement);
    renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.fire('contextlost'); });

    const scene = this.scene = new THREE.Scene();
    const sky = new THREE.Color('#bfe3f2');
    scene.background = sky;
    scene.fog = new THREE.Fog(sky, 30, 66);
    const camera = this.camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 160);
    this.cam = new CameraController(camera);

    // 光：半球光＋太陽（暖色・やや南東の高い位置）
    scene.add(new THREE.HemisphereLight(0xeaf4ff, 0x8a8468, 1.5));
    const sun = this.sun = new THREE.DirectionalLight(0xfff0d8, 2.65);
    sun.position.set(6, 14, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -13; sc.right = 13; sc.top = 13; sc.bottom = -13; sc.near = 1; sc.far = 50;
    sun.shadow.bias = -0.0005;
    sun.shadow.radius = 3;
    sun.shadow.normalBias = 0.02;
    scene.add(sun, sun.target);
    const fill = new THREE.DirectionalLight(0xe9f1ff, 0.75); // 日陰側の壁が灰色につぶれないための弱い光
    fill.position.set(-7, 6, -6);
    scene.add(fill);

    planPlots(L); // 地形を作る前に宅地を決め、水平にならしておく
    const urban = [[-7.0, -17.0, 2.6], [L.scenery.kamakura[0] + 0.7, L.scenery.kamakura[1], 1.6], [-11.6, 1.2, 1.1]];
    const land = buildTerrain(L, { urban });
    scene.add(land);
    this.sea = buildSea(L);
    scene.add(this.sea);
    const rib = this.rib = buildRibbon(L, renderer);
    scene.add(rib.group);
    this.props = buildProps(L);
    scene.add(this.props.group);
    this.plots = this.props.plots;
    land.userData.shade(this.props.ground);
    this.placeEstates();
    this.still = still;
    this.setQuality(quality);
    this.puffs = makePuffs();
    scene.add(this.puffs.mesh);

    this.ring = makeRing();
    this.ring.visible = false;
    scene.add(this.ring);
    this.arrows = [makeArrow('#ffffff'), makeArrow('#ffffff')];
    this.arrows.forEach((a) => { a.visible = false; scene.add(a); });

    // 3D上のラベル（HTML）。地名・駅名・学校名は浮かべない（名前のデータは props.labels に残す）
    this.forkLabels = [0, 1].map(() => {
      const el = document.createElement('div');
      el.className = 'k3d-fork';
      el.hidden = true;
      overlay.appendChild(el);
      return el;
    });

    // 手動の回転・ズーム（待機中の見回し用）と、自由閲覧
    //   ふだん：左・右ドラッグ＝回転、ホイール＝拡大縮小、中ボタン／Space＋ドラッグ＝自由閲覧に入って平行移動
    //   自由閲覧：左ドラッグ・1本指＝平行移動、右ドラッグ／Shift＋ドラッグ＝回転、ホイール・2本指＝拡大縮小、矢印キー＝移動、Esc＝手番へ戻る
    { const b = L.bounds, m = 1.6, tall = Math.max((b.maxZ - b.minZ) / 2 + 2.5, L.land ? ((b.maxX - b.minX) / 2 + 2.5) / 1.6 : 0); // 横に広い盤面は、横幅も入る距離まで引ける
      this.cam.area = { x0: b.minX - m, x1: b.maxX + m, z0: b.minZ - m, z1: b.maxZ + m, max: Math.min(60, tall / Math.tan(this.cam.fov * Math.PI / 360) * 1.05), ground: (x, z) => L.height(x, z) }; }
    const cv = renderer.domElement, ptr = new Map(), keys = this.keys = new Set();
    let drag = null, pinch = null, space = false;
    const spread = () => { const [a, b] = [...ptr.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
    const busy = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target && e.target.tagName) || !!document.querySelector('[role="dialog"]:not([hidden])');
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('pointerdown', (e) => {
      ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); cv.setPointerCapture(e.pointerId);
      if (e.button === 1) e.preventDefault();
      if (ptr.size === 2) { drag = null; pinch = spread(); return; }
      if (ptr.size > 2) return;
      const pan = e.button === 1 || space || (this.cam.free && e.button === 0 && !e.shiftKey);
      if (pan) this.setFree(true);
      drag = { x: e.clientX, y: e.clientY, pan };
    });
    cv.addEventListener('pointermove', (e) => {
      if (!ptr.has(e.pointerId)) return;
      ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && ptr.size === 2) {
        const q = spread(), k = pinch.d / q.d;
        if (this.cam.free) { this.cam.freeZoom(k); this.cam.pan(q.x - pinch.x, q.y - pinch.y, this.vh); }
        else if (this.manualAllowed()) { this.cam.manualZoom(this.cam.distNow * (k - 1)); this.fire('manual', true); }
        pinch = q;
        return;
      }
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY;
      if (drag.pan) this.cam.pan(dx, dy, this.vh);
      else if (this.cam.free) this.cam.freeRotate(-dx * 0.006, dy * 0.12);
      else if (this.manualAllowed()) { this.cam.manualRotate(-dx * 0.006, dy * 0.06); this.fire('manual', true); }
    });
    const up = (e) => { ptr.delete(e.pointerId); pinch = null; const l = [...ptr.values()][0]; drag = l && this.cam.free ? { x: l.x, y: l.y, pan: true } : null; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', (e) => {
      const d = e.deltaY * (e.deltaMode ? 16 : 1);
      if (this.cam.free) { e.preventDefault(); this.cam.freeZoom(Math.exp(Math.max(-0.4, Math.min(0.4, d * (e.ctrlKey ? 0.01 : 0.0014))))); return; }
      if (!this.manualAllowed()) return;
      e.preventDefault();
      this.cam.manualZoom(d * (e.ctrlKey ? 0.06 : 0.01));
      this.fire('manual', true);
    }, { passive: false });
    const ARROW = { ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1 };
    this.offKeys = (() => {
      const dn = (e) => {
        if (busy(e)) return;
        if (e.code === 'Space' && !/^(BUTTON|A)$/.test(e.target.tagName)) { space = true; e.preventDefault(); }
        else if (this.cam.free && ARROW[e.key]) { keys.add(e.key); e.preventDefault(); }
        else if (this.cam.free && e.key === 'Escape') this.setFree(false);
      };
      const ku = (e) => { if (e.code === 'Space') space = false; keys.delete(e.key); }, off = () => { space = false; keys.clear(); };
      window.addEventListener('keydown', dn); window.addEventListener('keyup', ku); window.addEventListener('blur', off);
      return () => { window.removeEventListener('keydown', dn); window.removeEventListener('keyup', ku); window.removeEventListener('blur', off); };
    })();

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(mount);
    this.resize();
    this.lastAt = performance.now();
    this.diagTimer = 0;
    this.lobbyYaw = -1.9;
    this.focusAt('T00', { instant: true });
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      // 見えていない間は描かない（通信は続く。戻ったら、確定している位置から続ける）
      if (document.hidden || !this.onScreen) { this.asleep = true; return; }
      const now = performance.now();
      let dt = (now - this.lastAt) / 1000;
      this.lastAt = now;
      if (this.asleep || dt > 0.6) { this.asleep = false; dt = 1 / 60; this.wake(); }
      this.update(dt);
    };
    this.onScreen = true;
    // 確認ページなどで画面の外にある・隠されている枠では、描画だけを止める
    if (window.IntersectionObserver) { this.io = new IntersectionObserver((l) => { this.onScreen = l[l.length - 1].isIntersecting; }); this.io.observe(mount); }
    loop();
    return this;
  }

  // 画質：low は解像度1倍・影なし・飾りの動きを止める。ゲームの進行には影響しない
  setQuality(q) {
    this.quality = q === 'low' ? 'low' : 'high';
    const low = this.quality === 'low';
    this.sun.castShadow = !low;
    this.props.setStill(this.still, low);
    if (this.vw) this.resize();
  }

  setInsetRight(px) { this.insetTarget = px || 0; }

  manualAllowed() {
    const s = this.state;
    return !s || s.phase !== 'playing' || s.stage === 'await_spin' || s.stage === 'event';
  }
  resetView() { this.cam.resetManual(); this.fire('manual', false); }
  // 自由閲覧の出入り。入っている間は、手番が変わっても画面は動かない
  get free() { return !!this.cam.free; }
  setFree(on) {
    if (!!on === this.free) return;
    if (on) { this.cam.enterFree(); this.fire('manual', false); }
    else { this.keys.clear(); this.cam.leaveFree(); }
    this.fire('free', !!on);
  }

  resize() {
    const r = this.mount.getBoundingClientRect();
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    // 描く細かさ：4Kのような大きな画面では、描く点の総数に上限を付ける（フルHD・一般的なノートPCでは今までと同じ）
    const pr = Math.min(this.quality === 'low' ? 1 : 1.5, window.devicePixelRatio || 1);
    this.renderer.setPixelRatio(Math.min(pr, Math.sqrt(MAX_PIXELS / (w * h))));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.vw = w; this.vh = h;
  }

  // ---------- state → 表示 ----------
  applySnapshot(next, { fast = false } = {}) {
    const prev = this.state;
    this.state = next;
    const L = this.L;
    this.stepMs = next.timing ? next.timing.stepMs : 380;
    const instant = fast || this.stepMs < 40;
    // 車
    const seen = new Set();
    next.players.forEach((p) => {
      seen.add(p.id);
      let c = this.cars.get(p.id);
      if (!L.byId.has(p.tileId)) return;
      if (!c || c.color !== p.color) {
        if (c) this.scene.remove(c.obj);
        const obj = makeCar(p.color);
        this.scene.add(obj);
        const tag = document.createElement('div');
        tag.className = 'k3d-tag';
        this.overlay.appendChild(tag);
        if (c && c.tag) c.tag.remove();
        { const at = L.tilePos(p.tileId), tg = L.tangent.get(p.tileId); c = { obj, color: p.color, tileId: p.tileId, rest: p.tileId, drive: null, edges: null, base: new THREE.Vector3(at.x, at.y + PLATE_TOP, at.z), pos: new THREE.Vector3(at.x, at.y + PLATE_TOP, at.z), off: { x: 0, z: 0 }, yaw: Math.atan2(tg.x, tg.z), grade: L.slope.get(p.tileId) || 0, tag }; }
        this.cars.set(p.id, c);
      }
      c.tag.textContent = p.name;
      c.tag.style.setProperty('--pc', p.color);
      c.offline = !p.connected;
      this.syncRiders(c, p);
      this.syncCar(c, p, next, instant || !prev);
    });
    for (const [id, c] of this.cars) if (!seen.has(id)) { this.scene.remove(c.obj); c.tag.remove(); this.cars.delete(id); }
    this.layoutSlots();
    this.syncHouses(next);
    this.syncEstates(next);
    this.syncAppraisal(next, prev);

    // カメラの状態
    const cur = next.players.find((p) => p.id === next.currentId);
    const turnChanged = !prev || prev.turnId !== next.turnId || prev.currentId !== next.currentId;
    const stageChanged = !prev || prev.stage !== next.stage;
    if (next.phase === 'lobby') this.cam.mode = 'LOBBY';
    else if (next.phase === 'over') this.cam.mode = 'RESULT';
    else if (cur) {
      this.cam.mode = next.stage === 'moving' ? 'FOLLOW' : next.stage === 'spinning' ? 'SPIN' : next.stage === 'choice' ? 'CHOICE' : next.stage === 'event' ? 'EVENT' : 'READY';
      if (stageChanged && ['spinning', 'moving'].includes(next.stage) && !(this.visit && this.visit.appraisal)) this.endVisit(); // 次の操作が始まったら演出は切り上げる
      if (stageChanged && ['spinning', 'moving', 'choice'].includes(next.stage)) this.resetView();
      if (turnChanged) {
        this.endVisit();
        this.resetView();
        const c = this.cars.get(cur.id);
        const far = c ? c.pos.distanceTo(this.cam.target) > 7 : false;
        const f0 = this.forwardFrom(cur);
        this.lookF = { x: f0.x, z: f0.z };
        this.cam.focus(c ? c.base.clone() : v3(L.tilePos(cur.tileId)), f0, { far, instant: !prev });
      }
    }
    if (next.phase === 'playing' && prev && prev.phase !== 'playing') this.resetView();
  }

  // サーバーの状態を、車の走りに反映する。1回の移動（motion.id）は最初に1度だけ走りを作り、
  // その後の知らせは「どこまで確定したか」を伝えるだけにする（速さや距離を作り直さない）
  syncCar(c, p, next, instant) {
    const L = this.L, m = next.motion && next.motion.playerId === p.id ? next.motion : null;
    c.tileId = p.tileId;
    if (instant) { c.motionId = m ? m.id : null; this.place(c, p.tileId); return; }
    if (m && m.id !== c.motionId) {
      const edges = [], done = Math.min(m.cursor || 0, m.plannedPath.length);
      let from = m.from || c.rest;
      for (const to of m.plannedPath) { const e = L.edge(from, to); if (!e) { edges.length = 0; break; } edges.push(e); from = to; }
      c.motionId = m.id;
      if (c.drive) this.place(c, m.from || c.rest, true); // 前の移動が終わりきっていなければ、着いたことにする
      if (edges.length && (m.from || c.rest) === c.rest) {
        const gates = [];
        m.plannedPath.forEach((id, i) => { if (this.mayPause(id)) gates.push(i + 1); });
        c.edges = edges;
        c.drive = new Drive({ id: m.id, arcs: edges.map((e) => e.arc), stepMs: this.stepMs, gates, start: 0 });
        if (done > 1) { c.drive.sync(done, true); c.drive.resync(); } // 途中から見始めたとき
      } else this.place(c, p.tileId);
    }
    if (c.drive) {
      if (m) c.drive.sync(m.cursor, next.stage === 'moving');
      else if (c.edges[c.edges.length - 1].to === p.tileId) c.drive.sync(c.drive.n, true);
      else this.place(c, p.tileId); // 予定になかった移動
    } else if (c.rest !== p.tileId && !(m && m.id === c.motionId && m.plannedPath.includes(c.rest) && m.plannedPath.indexOf(c.rest) >= m.cursor)) {
      const e = L.edge(c.rest, p.tileId);
      if (e) { c.edges = [e]; c.drive = new Drive({ id: null, arcs: [e.arc], stepMs: this.stepMs }); c.drive.sync(1, true); } else this.place(c, p.tileId);
    }
  }
  // 通るだけでも、選択や演出で止まることがあるマス
  mayPause(id) {
    const t = this.L.byId.get(id), ev = t.event, K = this.def.cards;
    return !!(ev.timing === 'pass' || ev.type === 'pay' || ev.type === 'maintenance' || ev.stageUp || (K && (K.passGrantTiles || []).includes(id)));
  }
  // その場に置く（keepOff：並びのずれはそのまま、次の動きでなめらかに直す）
  place(c, id, keepOff) {
    const q = this.L.tilePos(id), tg = this.L.tangent.get(id);
    c.drive = null; c.edges = null; c.rest = id; c.moving = false; c.grade = this.L.slope.get(id) || 0;
    c.base.set(q.x, q.y + PLATE_TOP, q.z);
    if (!keepOff) { c.off.x = c.slot ? c.slot.x : 0; c.off.z = c.slot ? c.slot.z : 0; c.yaw = Math.atan2(tg.x, tg.z); }
  }
  // しばらく描いていなかったあと：走りの途中なら確定した所まで進め、カメラも合わせる
  wake() {
    for (const c of this.cars.values()) if (c.drive) { c.drive.resync(); if (c.drive.done) this.place(c, c.edges[c.edges.length - 1].to); }
    this.cam.initialized = false; this.wokeUp = true;
  }

  // 同じマスにいる車を並べる（論理位置は state のまま）
  layoutSlots() {
    const groups = {};
    const m = this.state && this.state.motion;
    for (const [id, c] of this.cars) {
      // 走っている車は、これから止まるマスの仲間として並べておく（通り過ぎるマスの車は動かさない）
      const at = m && m.playerId === id && c.drive ? (this.state.stage !== 'moving' && m.cursor ? m.plannedPath[m.cursor - 1] : m.plannedPath[m.plannedPath.length - 1]) : c.tileId;
      (groups[at] = groups[at] || []).push(id);
    }
    this.overlay.classList.toggle('crowd', this.cars.size > 10); // 11台以上は、長い名前の名札を短く切る（番の人は全部出す）
    const order = this.state ? this.state.players.map((p) => p.id) : [];
    for (const [tid, ids] of Object.entries(groups)) {
      ids.sort((a, b) => order.indexOf(a) - order.indexOf(b));
      const n = ids.length;
      const t = this.L.tangent.get(tid);
      const fx = t.x, fz = t.z, rx = -fz, rz = fx;
      ids.forEach((id, k) => {
        const c = this.cars.get(id);
        let a = 0, b = 0, s = 1;
        const wide = (this.L.byId.get(tid).visualScale || 0) / 2.6; // 大きな円のマスは、20台を4・6・6・4台の4段でゆったり並べる（四隅を空けて、円からはみ出さない）
        if (n === 1) { /* 1台だけならマスの中央 */ }
        else if (wide > 0.7 && n > 4) { const c = roundRows(n), rows = c.length; let row = 0, i = k; while (i >= c[row]) i -= c[row++]; a = (i - (c[row] - 1) / 2) * 0.4 * wide; b = ((rows - 1) / 2 - row) * 0.56 * wide; s = 0.78 * wide; }
        else if (n === 2) { a = k ? 0.21 : -0.21; }
        else if (n <= 4) { a = (k % 2 ? 0.21 : -0.21); b = (k < 2 ? 0.3 : -0.3); s = 0.92; }
        else if (n > 15) { const row = Math.floor(k / 4), last = Math.min(4, n - row * 4); a = (k % 4 - (last - 1) / 2) * 0.24; b = 0.7 - row * 0.35; s = 0.43; } // 16〜20台：4列×5段
        else if (n > 10) { const row = Math.floor(k / 3), last = n - row * 3; a = last >= 3 ? (k % 3 - 1) * 0.3 : last === 2 ? (k % 3 ? 0.17 : -0.17) : 0; b = 0.7 - row * 0.35; s = 0.52; } // 11〜15台：3列×5段
        else if (n > 8) { a = (k % 2 ? 0.2 : -0.2); b = 0.7 - Math.floor(k / 2) * 0.35; s = 0.6; }
        else if (n > 4) { a = (k % 2 ? 0.2 : -0.2); b = 0.66 - Math.floor(k / 2) * 0.44; s = 0.72; }
        c.slot = { x: rx * a + fx * b, z: rz * a + fz * b, s };
        c.tag.classList.toggle('pack', n > 15); // 16台以上が同じマスにいる間は、番の人以外の名札を先頭2文字ほどにする
      });
    }
  }

  // 購入した家。色は盤面データの色一覧から引く（色の記録がない古い部屋は、その地域の標準の色）
  houseLook(p) {
    const h = p.house, H = this.def.housing, reg = H && (H.regions || []).find((r) => r.id === h.regionId);
    const hex = (list, id, def) => { const c = list && (list.find((x) => x.id === id) || list.find((x) => x.id === def)); return c ? c.hex : undefined; };
    return { wall: hex(H && H.wallColors, h.wall, reg && reg.defaultWall), roof: hex(H && H.roofColors, h.roof, reg && reg.defaultRoof) };
  }
  syncHouses(st) {
    const want = new Map();
    st.players.forEach((p) => { if (p.house && (p.house.owning || p.house.sold) && p.house.plotId) want.set(p.id, p); });
    const drop = (id, h) => {
      this.scene.remove(h.obj); h.obj.geometry.dispose(); h.el.remove(); this.houses.delete(id); this.showSign(h.plotId, true);
      if (this.visit && this.visit.id === id) this.endVisit();
    };
    for (const [id, h] of this.houses) {
      const p = want.get(id);
      if (!p || h.key !== [p.house.plotId, p.house.gradeId, p.house.wall, p.house.roof, p.color].join()) drop(id, h);
    }
    for (const [id, p] of want) {
      let h = this.houses.get(id);
      if (!h) {
        const [rid, k] = p.house.plotId.split('-');
        const plot = (this.plots[rid] || [])[+k] || (this.plots[rid] || [])[0];
        if (!plot) continue;
        const look = this.houseLook(p), obj = makeHouse(rid, p.house.gradeId, look.wall, look.roof, p.color);
        obj.position.set(plot.x, plot.y + 0.006, plot.z);
        obj.rotation.y = plot.ry || 0;
        this.scene.add(obj);
        const el = document.createElement('button');
        el.type = 'button'; el.className = 'k3d-house'; el.style.setProperty('--pc', p.color);
        el.addEventListener('click', () => this.fire('house', id));
        this.overlay.appendChild(el);
        h = { obj, el, plot, plotId: p.house.plotId, key: [p.house.plotId, p.house.gradeId, p.house.wall, p.house.roof, p.color].join(), top: new THREE.Box3().setFromObject(obj).max.y };
        this.houses.set(id, h);
        this.showSign(h.plotId, false);
      }
      const text = p.name + 'の家' + (p.house.sold ? '（売却済み）' : '');
      if (h.el.textContent !== text) h.el.textContent = text;
      h.el.classList.toggle('sold', !!p.house.sold);
    }
  }
  showSign(plotId, on) {
    const s = this.props.signs, i = s.userData.index.get(plotId);
    if (i == null) return;
    for (let k = 0; k < 12; k++) s.instanceMatrix.array[i * 16 + k] = on ? s.userData.base[i * 16 + k] : 0;
    s.instanceMatrix.needsUpdate = true;
  }
  // 購入直後だけ：宅地へ寄る → 建つ → 表札 → 元の視点へ。ゲームの進行は待たせない
  playHouse(id) {
    const h = this.houses.get(id);
    if (!h) return false;
    this.resetView();
    const f = h.plot.ry || 0, now = performance.now();
    this.visit = { id, t0: now, build0: now + 900, build1: now + 2700, end: now + 4300 };
    h.el.classList.add('building');
    h.obj.scale.set(1, this.still ? 1 : 0.001, 1);
    this.cam.goVisit(new THREE.Vector3(h.plot.x, h.plot.y + 0.1, h.plot.z), { x: -Math.sin(f + 0.35), z: -Math.cos(f + 0.35) }, 5.4, 48);
    return true;
  }
  endVisit() {
    const v = this.visit;
    if (!v) return;
    this.visit = null;
    if (v.unit) { const q = this.owned.get(v.unit); if (q) { q.flag.scale.setScalar(1); q.flag.position.copy(q.at); } if (q) q.chip.classList.remove('fresh'); }
    const h = this.houses.get(v.id);
    if (h) { h.obj.scale.set(1, 1, 1); h.el.classList.remove('building', 'fresh'); }
    this.puffs.mesh.visible = false;
    this.cam.leaveVisit();
  }
  updateVisit(now) {
    if (this.visit.family) { if (now > this.visit.end) this.endVisit(); return; }
    if (this.visit.unit) { this.updateFlag(now); return; }
    const v = this.visit, h = v && this.houses.get(v.id);
    if (!h) return;
    const u = Math.max(0, Math.min(1, (now - v.build0) / (v.build1 - v.build0)));
    // 基礎から上へ伸び、最後に少しだけ弾む
    const s = u < 0.8 ? 1 - Math.pow(1 - u / 0.8, 2.2) : 1 + 0.05 * Math.sin((u - 0.8) / 0.2 * Math.PI);
    if (!this.still) h.obj.scale.set(1, Math.max(0.001, s), 1);
    this.puffs.play(h.plot, u, this.still);
    if (u >= 1 && h.el.classList.contains('building')) { h.el.classList.remove('building'); h.el.classList.add('fresh'); this.fire('built', v.id); }
    if (now > v.end) this.endVisit();
  }

  // ---------- 最初からある物件（マンション・別荘）：建物は固定。持ち主の旗と名札だけを出し入れする ----------
  placeEstates() {
    if (!this.L.estates || !this.L.estates.length) return;
    const mat = this.estateMat = kitMaterial().clone(); addOcclusionFade(mat);
    for (const e of this.L.estates) {
      const m = new THREE.Mesh(estateGeometry(e.id), mat); m.position.set(e.x, e.y, e.z); m.rotation.y = e.ry; m.castShadow = m.receiveShadow = true; m.updateMatrixWorld(true); m.matrixAutoUpdate = false; this.scene.add(m);
      const el = document.createElement('div'); el.className = 'k3d-estate'; el.hidden = true; this.overlay.appendChild(el);
      this.estates.set(e.id, { e, m, el, chips: new Map() });
    }
  }
  estateOf(unit) { return this.estates.get(unit.startsWith('condo') ? 'condo' : unit); }
  unitPoint(unit, p) { return new THREE.Vector3(...p).applyMatrix4(this.estateOf(unit).m.matrixWorld); }
  syncEstates(st) {
    if (!this.estates.size) return;
    const want = new Map();
    st.players.forEach((p) => { for (const slot of ['primary', 'villa']) { const q = p.properties && p.properties[slot]; if (q && this.estateOf(q.id)) want.set(q.id, { p, q, slot }); } });
    for (const [unit, o] of this.owned) { const w = want.get(unit); if (w && w.p.id === o.playerId && w.p.color === o.color) continue; if (this.visit && this.visit.unit === unit) this.endVisit(); this.scene.remove(o.flag); o.flag.geometry.dispose(); o.chip.remove(); this.owned.delete(unit); }
    for (const [unit, { p, q, slot }] of want) {
      let o = this.owned.get(unit); const E = this.estateOf(unit);
      if (!o) {
        const flag = makeFlag(unit, p.color), at = this.unitPoint(unit, estateSpec(unit).anchor); flag.position.copy(at); flag.rotation.y = E.e.ry; this.scene.add(flag);
        const chip = document.createElement('button'); chip.type = 'button'; chip.className = 'k3d-house'; chip.style.setProperty('--pc', p.color); chip.addEventListener('click', () => this.fire('estate', { playerId: p.id, slot })); E.el.appendChild(chip);
        o = { flag, at, chip, playerId: p.id, color: p.color, E }; this.owned.set(unit, o);
      }
      const text = p.name + (q.type === 'villa' ? 'の別荘' : 'のマンション') + (q.sold ? '（売却済み）' : '');
      if (o.chip.textContent !== text) o.chip.textContent = text;
      o.chip.classList.toggle('sold', !!q.sold);
    }
    for (const E of this.estates.values()) { E.n = E.el.childElementCount; E.el.hidden = !E.n; }
  }
  visitUnit(unit, dist, pitch) { // 物件の正面のやや斜めから見る
    const E = this.estateOf(unit), S = estateSpec(unit), f = E.e.ry + (S.anchor[0] < 0 ? -0.4 : 0.4);
    this.cam.goVisit(this.unitPoint(unit, S.look), { x: -Math.sin(f), z: -Math.cos(f) }, dist, pitch);
  }
  // 購入した直後だけ：物件へ寄る → 旗が立つ → 元の視点へ。建築の演出はしない
  playEstate(playerId, unit) {
    const o = this.owned.get(unit); if (!o) return false;
    this.endVisit(); this.resetView();
    const now = performance.now(), condo = unit.startsWith('condo'); this.visit = { unit, id: playerId, t0: now, rise0: now + 950, rise1: now + 1750, end: now + 3500 };
    if (!this.still) o.flag.scale.setScalar(0.001);
    this.visitUnit(unit, condo ? 4.6 : 4.2, condo ? 34 : 40);
    return true;
  }
  updateFlag(now) {
    const v = this.visit, o = this.owned.get(v.unit); if (!o) { this.endVisit(); return; }
    if (v.end && now > v.end) { this.endVisit(); return; }
    if (!v.rise0) return;
    const u = Math.max(0, Math.min(1, (now - v.rise0) / (v.rise1 - v.rise0))), s = 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2); // 少しだけ行き過ぎて止まる
    if (!this.still) { o.flag.scale.setScalar(Math.max(0.001, s)); o.flag.position.y = o.at.y + 0.18 * Math.sin(Math.PI * Math.min(1, u * 1.2)) * (1 - u); }
    if (u >= 1 && !v.done) { v.done = true; o.chip.classList.add('fresh'); this.fire('built', v.id); }
  }
  // 査定のルーレットの間は、その物件を見る（結果が出て次へ進んだら、元の視点へ戻す）
  syncAppraisal(st, prev) {
    const ev = st.event, on = ev && (ev.kind === 'appraisal' || ev.kind === 'appraisalDone') && ev.detail ? ev.detail.propertyId : null, was = this.appraising;
    if (on === was) return;
    this.appraising = on;
    if (was && this.visit && this.visit.appraisal) this.endVisit();
    if (!on) return;
    const who = st.players.find((p) => p.id === st.currentId), h = who && this.houses.get(who.id), unit = this.estates.size && this.estateOf(on) ? on : null;
    if (!unit && !(h && ev.detail.type === 'house')) return;
    this.endVisit(); this.resetView(); this.visit = { id: who.id, unit: unit || 'house', appraisal: true };
    if (unit) { this.visitUnit(unit, unit.startsWith('condo') ? 5.2 : 4.8, 38); return; }
    const f = h.plot.ry || 0; this.visit = { id: who.id, unit: 'house', appraisal: true, house: true };
    this.cam.goVisit(new THREE.Vector3(h.plot.x, h.plot.y + 0.25, h.plot.z), { x: -Math.sin(f + 0.35), z: -Math.cos(f + 0.35) }, 4.6, 42);
  }

  // ---------- 車の乗員：確定した人数を席に座らせる。増えたときの「乗り込む」動きは playFamily が1度だけ付ける ----------
  syncRiders(c, p) {
    const F = p.family, FD = this.def.family, together = F ? F.relationship === 'partner' || F.relationship === 'married' : !!p.married, kids = F ? F.kids || 0 : p.kids || 0;
    const list = (FD && FD.partners) || [{ id: 'a', color: '#e9a23b' }], n = Math.max(0, list.findIndex((x) => F && x.id === F.partner)), before = new Set(c.obj.userData.riders.keys());
    seat(c.obj, 'partner', together ? { cloth: list[n].color, i: n + 1 } : null);
    for (const [k, id] of ['kid0', 'kid1'].entries()) seat(c.obj, id, kids > k ? { cloth: ['#7cc6e0', '#f2c14e'][k], i: n + 2 + k } : null);
    c.joined = [...c.obj.userData.riders.keys()].filter((id) => !before.has(id));
  }
  playFamily(playerId, join) {
    const c = this.cars.get(playerId); if (!c || !join) return false;
    // 止まったマスでの通知は、車が止まり結果の札が出る前に届く。札が出るまで待ってから始める（来なければその場で）
    const s0 = this.state; if (s0 && s0.currentId === playerId && s0.stage === 'moving') { const now = performance.now(); if (!this.familyWait) this.familyWait = { playerId, join, until: now + 1500 }; if (now < this.familyWait.until && this.familyWait.join === join) { if (join !== 'married') for (const id of join === 'partner' ? ['partner'] : ['kid0', 'kid1']) { const r = c.obj.userData.riders.get(id); if (r && c.joined && c.joined.includes(id)) r.o.visible = false; } return true; } }
    this.familyWait = null;
    const R = c.obj.userData.riders, ids = join === 'partner' ? ['partner'] : join === 'kids' ? ['kid0', 'kid1'].filter((id) => R.has(id)) : [], now = performance.now();
    // 引いた画面では乗り込む様子が小さすぎるので、止まっている間だけ車の斜め前へ寄る
    let lead = 250; const st = this.state;
    if (st && st.currentId === playerId && !['moving', 'spinning'].includes(st.stage) && !c.moving && !(this.visit && this.visit.appraisal)) {
      this.endVisit(); this.resetView(); const a = c.yaw + 2.45; this.visit = { id: playerId, family: true, end: now + 3600 }; lead = 850;
      this.cam.goVisit(_look.set(c.base.x, c.base.y + 0.3, c.base.z), { x: Math.sin(a), z: Math.cos(a) }, 2.5, 30);
    }
    if (this.still) return true;
    ids.forEach((id, i) => { const r = R.get(id); if (!r || this.boarding.some((b) => b.r === r)) return; this.boarding.push({ r, side: Math.sign(SEATS[id][0]) || 1, t0: now + lead + i * 380, dur: 950 }); r.o.visible = false; });
    if (join === 'married') for (const id of ['driver', 'partner']) { const r = R.get(id); if (r) this.boarding.push({ r, hop: true, t0: now + lead + (id === 'partner' ? 120 : 0), dur: 1300 }); }
    return true;
  }
  updateBoarding(now) {
    if (this.familyWait) { const w = this.familyWait; if (now >= w.until || !this.state || this.state.stage !== 'moving') this.playFamily(w.playerId, w.join); }
    this.boarding = this.boarding.filter((b) => {
      const o = b.r.o, S = o.userData.seat, u = (now - b.t0) / b.dur; if (!o.parent) return false;
      if (u < 0) return true;
      if (u >= 1) { o.visible = true; o.position.copy(S); o.rotation.set(0, 0, 0); o.scale.setScalar(1); return false; }
      o.visible = true;
      if (b.hop) { o.position.y = S.y + Math.abs(Math.sin(u * Math.PI * 3)) * 0.05 * (1 - u); o.rotation.z = Math.sin(u * Math.PI * 4) * 0.12 * (1 - u); return true; }
      // 道の脇に立つ → 弧を描いて席へ → 座って少し沈む
      const e = u < 0.2 ? 0 : Math.min(1, (u - 0.2) / 0.62), k = e * e * (3 - 2 * e), x0 = b.side * 0.42;
      o.position.set(x0 + (S.x - x0) * k, 0.03 + (S.y - 0.03) * k + Math.sin(Math.PI * k) * 0.22 - (u > 0.82 ? Math.sin((u - 0.82) / 0.18 * Math.PI) * 0.018 : 0), S.z); o.scale.setScalar(Math.min(1, 0.2 + u * 5)); o.rotation.y = -b.side * (1 - k) * Math.PI / 2;
      return true;
    });
  }

  // 現在地から少し先を見る進行方向
  forwardFrom(p) {
    const L = this.L;
    const pos = L.tilePos(p.tileId);
    let ids = [p.tileId];
    const walk = (id, n) => {
      const t = L.byId.get(id);
      if (!t || !n || !t.next.length) return [];
      let nx;
      if (t.next.length > 1) {
        const c = p.forkChoices && p.forkChoices[id];
        if (!c) return t.next.slice(); // 未選択：両方の平均
        nx = c;
      } else nx = t.next[0];
      return [nx].concat(walk(nx, n - 1));
    };
    ids = walk(p.tileId, 3);
    if (!ids.length) { const tg = L.tangent.get(p.tileId); return { x: tg.x, z: tg.z }; }
    let x = 0, z = 0, w = 0;
    ids.forEach((id, i) => { const q = L.tilePos(id); const ww = 1 / (i + 1); x += (q.x - pos.x) * ww; z += (q.z - pos.z) * ww; w += ww; });
    const tg = L.tangent.get(p.tileId);
    x = x / w + tg.x * 0.8; z = z / w + tg.z * 0.8;
    const l = Math.hypot(x, z) || 1;
    return { x: x / l, z: z / l };
  }

  // 車が通る線の上で、いまの位置から距離 d（ワールド単位）だけ先の点。負なら後ろ
  routePoint(c, d) {
    const L = this.L;
    let from = c.rest, k = d;
    if (c.drive) {
      const s = c.drive.s + d;
      if (s <= c.drive.total) {
        if (s < 0) { const e = c.edges[0], p = e.atF(0), t = e.dirF(0), g = L.slope.get(e.from) || 0; return { x: p.x + t.x * s, y: p.y + g * s, z: p.z + t.z * s }; }
        const w = c.drive.where(s); return c.edges[w.i].atF(w.f);
      }
      k = s - c.drive.total; from = c.edges[c.edges.length - 1].to;
    }
    if (k > 0) for (const to of this.walkFrom(c, from, 4)) {
      const e = L.edge(from, to);
      if (!e) break;
      if (k < e.arc) return e.atF(k / e.arc);
      k -= e.arc; from = to;
    }
    const p = L.tilePos(from), t = L.tangent.get(from), g = L.slope.get(from) || 0; // 道筋が決まっていない先は、まっすぐ延ばす
    return { x: p.x + t.x * k, y: p.y + g * k, z: p.z + t.z * k };
  }
  walkFrom(c, id, n) {
    const st = this.state, L = this.L, out = [];
    const pl = st && st.players.find((p) => this.cars.get(p.id) === c);
    while (out.length < n) {
      const t = L.byId.get(id);
      if (!t || !t.next.length) break;
      const ch = pl && pl.forkChoices && pl.forkChoices[id];
      if (t.next.length > 1 && !ch) break;
      id = t.next.length > 1 ? ch : t.next[0];
      out.push(id);
    }
    return out;
  }
  // カメラが向く方向：走行中は経路の少し先を連続的に見る。停車中は先のマス群の平均
  lookDir(cur, cc, dt) {
    let fx, fz;
    if (cc.moving) {
      const p = cc.base;
      let x = 0, z = 0, w = 0;
      for (const [d, ww] of [[0.9, 1], [2.0, 0.8], [3.4, 0.6]]) {
        const q = this.routePoint(cc, d);
        const dx = q.x - p.x, dz = q.z - p.z, l = Math.hypot(dx, dz);
        if (l > 1e-3) { x += dx / l * ww; z += dz / l * ww; w += ww; }
      }
      if (w) { fx = x / w; fz = z / w; }
    }
    if (fx == null) { const f = this.forwardFrom(Object.assign({}, cur, { tileId: cc.rest })); fx = f.x; fz = f.z; }
    const l = Math.hypot(fx, fz) || 1;
    fx /= l; fz /= l;
    // 方向そのものも少しならす（急な切替をなくす）
    if (!this.lookF) this.lookF = { x: fx, z: fz };
    const a = 1 - Math.exp(-3.5 * dt);
    this.lookF.x += (fx - this.lookF.x) * a; this.lookF.z += (fz - this.lookF.z) * a;
    const ll = Math.hypot(this.lookF.x, this.lookF.z) || 1;
    return { x: this.lookF.x / ll, z: this.lookF.z / ll };
  }

  focusAt(tileId, opt) {
    const p = this.L.tilePos(tileId);
    const t = this.L.tangent.get(tileId);
    this.cam.focus(new THREE.Vector3(p.x, p.y + PLATE_TOP, p.z), t, opt);
  }

  // ---------- 毎フレーム ----------
  update(dt) {
    const now = performance.now();
    const t = now / 1000;
    const L = this.L;
    if (!this.still && this.quality !== 'low') this.sea.userData.update(t);
    if (this.visit && !this.visit.appraisal) this.updateVisit(now);
    if (this.boarding.length || this.familyWait) this.updateBoarding(now);
    this.props.update(t);
    const st = this.state;

    // 車の位置：1回の移動を1本の走りとして進める。位置＝道の中心線の点＋並びのずれ（どちらも途切れない）
    for (const [id, c] of this.cars) {
      const body = c.obj.userData.body;
      let want = null, acc = 0;
      c.moving = !!c.drive;
      if (c.drive) {
        c.drive.advance(dt);
        acc = c.drive.a;
        // 前輪と後輪の接地点から、向き・傾き・高さを決める（角や坂でも浮いたり埋まったりしない）
        const p = this.routePoint(c, 0), f = this.routePoint(c, AXLE), r = this.routePoint(c, -AXLE), run = Math.hypot(f.x - r.x, f.z - r.z) || 1;
        // 角は、前後 TURN の道のりの平均を通って丸く抜ける（進む向きと車体の向きがそろい、横にすべらない）。走り出しと停止では 0 に縮め、マスの中央にぴったり合わせる
        const a = Math.min(TURN, c.drive.s, c.drive.total - c.drive.s);
        let mx = p.x, mz = p.z, F = f, B = r;
        if (a > 0.01) {
          const F1 = this.routePoint(c, a), B1 = this.routePoint(c, -a), M = 12;
          mx = (F1.x + B1.x) / 2; mz = (F1.z + B1.z) / 2;
          for (let k = 1; k < M; k++) { const q = this.routePoint(c, (k / M * 2 - 1) * a); mx += q.x; mz += q.z; }
          mx /= M; mz /= M;
          if (a > AXLE) { F = F1; B = B1; }
        }
        want = Math.atan2(F.x - B.x, F.z - B.z);
        c.grade = (f.y - r.y) / run;
        c.base.set(mx, Math.max(p.y - 0.012, (f.y + r.y) / 2) + PLATE_TOP, mz);
        if (c.drive.done) { const to = c.edges[c.edges.length - 1].to; c.drive = null; c.edges = null; c.rest = to; }
        else if (c.drive.resting && c.drive.cursor && !c.drive.moving) c.moving = false; // 途中のマスで選択を待っている
      }
      if (!c.drive) {
        const q = L.tilePos(c.rest), tg = L.tangent.get(c.rest);
        want = Math.atan2(tg.x, tg.z); c.grade = L.slope.get(c.rest) || 0;
        c.base.set(q.x, q.y + PLATE_TOP, q.z);
      }
      const sl = c.moving ? ZERO : c.slot || ZERO, k = 1 - Math.exp(-(c.moving ? 5 : 7) * dt);
      c.off.x += (sl.x - c.off.x) * k; c.off.z += (sl.z - c.off.z) * k;
      const sx = Math.sin(c.yaw), sz = Math.cos(c.yaw);
      c.pos.set(c.base.x + c.off.x, c.base.y + (c.off.x * sx + c.off.z * sz) * c.grade, c.base.z + c.off.z);
      let dy = want - c.yaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
      // 向きは、回り始めも最大の速さも抑える（1コマで大きく向きが変わらない）
      const yd = Math.min(dt, 0.05), goal = Math.max(-YAW_V, Math.min(YAW_V, dy * (c.moving ? 24 : 7))), was = c.yr || 0;
      c.yr = Math.abs(goal) > Math.abs(was) || goal * was < 0 ? was + Math.max(-YAW_A * yd, Math.min(YAW_A * yd, goal - was)) : goal;
      c.yaw += Math.abs(c.yr * yd) > Math.abs(dy) && c.yr * dy > 0 ? dy : c.yr * yd;
      // 加減速で車体が少しだけ前後に傾く
      const pitch = c.moving ? Math.max(-0.05, Math.min(0.05, -acc * 0.005)) : 0;
      body.rotation.x += (pitch - body.rotation.x) * (1 - Math.exp(-8 * dt));
      c.obj.scale.setScalar(c.obj.scale.x + (sl.s - c.obj.scale.x) * k);
      c.obj.position.copy(c.pos);
      const lean = -Math.atan(c.grade || 0);
      c.lean = c.lean == null ? lean : c.lean + (lean - c.lean) * (1 - Math.exp(-30 * dt));
      c.obj.rotation.set(c.lean, c.yaw, 0, 'YXZ');
      const active = st && st.phase === 'playing' && st.currentId === id;
      const bob = active && !c.moving && !this.still ? Math.abs(Math.sin(t * 3.2)) * 0.02 : 0;
      body.position.y += (bob - body.position.y) * (1 - Math.exp(-12 * dt));
    }

    // 現在の手番：リング・矢印・カメラ追従
    const cur = st && st.phase === 'playing' ? st.players.find((p) => p.id === st.currentId) : null;
    const cc = cur && this.cars.get(cur.id);
    if (cur && cc) {
      this.ring.visible = true;
      this.ring.position.set(cc.base.x, cc.base.y + 0.012, cc.base.z);
      this.ring.rotation.set(cc.lean, cc.yaw, 0, 'YXZ');
      const pulse = 1 + 0.06 * Math.sin(t * 5);
      const rs = !cc.moving && L.byId.get(cc.rest).event.stop ? 1.25 : 1;
      this.ringS = this.ringS == null ? rs : this.ringS + (rs - this.ringS) * (1 - Math.exp(-8 * dt));
      this.ring.scale.setScalar(pulse * this.ringS);
      this.ring.userData.ring.material.color.set(cur.color);
      this.ring.userData.glow.material.color.set(cur.color);
      this.updateArrows(cur, st, t);
      // 坂では少し先の高さも見て、上下の動きはゆっくり追う
      const ahead = this.routePoint(cc, 1.9).y + PLATE_TOP, ly = cc.base.y + (ahead - cc.base.y) * 0.5;
      if (this.lookId !== cur.id || this.lookY == null) { this.lookY = ly; this.lookId = cur.id; }
      this.lookY += (ly - this.lookY) * (1 - Math.exp(-4 * dt));
      this.cam.setTarget(_look.set(cc.base.x, this.lookY, cc.base.z), this.lookDir(cur, cc, dt));
      if (this.wokeUp) { this.wokeUp = false; this.cam.snap(); }
    } else {
      this.ring.visible = false;
      this.arrows.forEach((a) => { a.visible = false; });
      this.forkLabels.forEach((el) => { el.hidden = true; });
      if (this.debugCam) {
        const d = this.debugCam;
        this.cam.dist = d.dist;
        this.cam.setTarget(new THREE.Vector3(d.x, d.y, d.z), { x: Math.sin(d.yaw), z: Math.cos(d.yaw) });
      } else if (!st || st.phase === 'lobby') {
        this.lobbyYaw += dt * 0.06;
        const p = L.tilePos('T00');
        this.cam.setTarget(new THREE.Vector3(p.x, p.y, p.z), { x: Math.sin(this.lobbyYaw), z: Math.cos(this.lobbyYaw) });
      }
    }
    if (this.cam.free && this.keys.size) { const k = this.keys, v = this.vh * 0.75 * Math.min(dt, 0.05); this.cam.pan(((k.has('ArrowLeft') ? 1 : 0) - (k.has('ArrowRight') ? 1 : 0)) * v, ((k.has('ArrowUp') ? 1 : 0) - (k.has('ArrowDown') ? 1 : 0)) * v, this.vh); }
    this.cam.update(dt);
    { const k = Math.max(1, this.cam.distNow / 18); if (this.fogK !== k) { this.fogK = k; this.scene.fog.near = 30 * k; this.scene.fog.far = 66 * k; } } // 引いて見るときも、盤面が霧に隠れない
    { const f = this.cam.yaw; this.rib.orient(Math.sin(f), Math.cos(f)); }
    // イベントカードぶん画面の中心をずらす（カメラ自体は動かさない）
    const it = this.cam.free ? 0 : (this.insetTarget || 0) * 0.32;
    this.inset = (this.inset || 0) + (it - (this.inset || 0)) * (1 - Math.exp(-6 * dt));
    if (Math.abs(this.inset) > 0.5) this.camera.setViewOffset(this.vw, this.vh, this.inset, 0, this.vw, this.vh);
    else if (this.camera.view && this.camera.view.enabled) this.camera.clearViewOffset();
    // カメラと注目の車の間の装飾を透かす
    OCCLUDE.uOn.value = cc && !this.cam.free ? 1 : 0;
    if (cc) { OCCLUDE.uCam.value.copy(this.camera.position); OCCLUDE.uCar.value.copy(cc.pos); }
    // 影のカメラを注視点に合わせる
    const aim = this.cam.smoothAim;
    this.sun.position.set(aim.x + 6, aim.y + 14, aim.z + 8);
    this.sun.target.position.copy(aim);

    this.renderer.render(this.scene, this.camera);
    this.updateLabels(cur);

    // 診断値と適応ズーム（4Hz）
    this.diagTimer += dt;
    if (this.diagTimer > 0.25) {
      const d = this.diag();
      this.lastDiag = d;
      if (cur && !this.visit && ['READY', 'FOLLOW', 'EVENT'].includes(this.cam.mode)) this.cam.adapt(d, this.diagTimer);
      this.diagTimer = 0;
      this.fire('frame', d);
    }
  }

  updateArrows(cur, st, t) {
    const L = this.L;
    const tile = L.byId.get(cur.tileId);
    const show = st.stage === 'await_spin' || st.stage === 'choice';
    let outs = [];
    if (show && tile.next.length) {
      const chosen = cur.forkChoices && cur.forkChoices[tile.id];
      outs = tile.next.length > 1 && !chosen ? tile.next : [chosen || tile.next[0]];
    }
    this.arrows.forEach((a, i) => {
      const to = outs[i];
      if (!to) { a.visible = false; this.forkLabels[i].hidden = true; return; }
      const e = L.edge(tile.id, to);
      const u = 0.5 + (0.045 * Math.sin(t * 3) - 0.08) / e.arc; // 次のマスの文字に、できるだけかぶらない位置
      const p = e.at(u), d = e.dir(u);
      a.visible = true;
      a.position.set(p.x, p.y + PLATE_TOP + 0.03, p.z);
      a.rotation.set(-Math.atan(e.gradF(u)), Math.atan2(d.x, d.z), 0, 'YXZ');
      a.scale.setScalar(0.82);
      a.material.color.set(outs.length > 1 ? '#ffffff' : cur.color);
      a.material.emissive.set(outs.length > 1 ? '#ffffff' : cur.color);
      const el = this.forkLabels[i];
      if (outs.length > 1) {
        const opt = (tile.event.options || []).find((o) => o.to === to);
        el.textContent = opt ? opt.label : to;
        el.hidden = false;
        const q = e.at(1);
        el.dataset.x = q.x; el.dataset.y = q.y + 0.45; el.dataset.z = q.z;
      } else el.hidden = true;
    });
  }

  project(v) {
    const p = v.clone().project(this.camera);
    return { x: (p.x + 1) / 2 * this.vw, y: (1 - p.y) / 2 * this.vh, z: p.z, inFront: p.z < 1 && p.z > -1 };
  }

  updateLabels(cur) {
    const camPos = this.camera.position;
    for (const [, c] of this.cars) {
      const s = this.project(c.pos.clone().add(new THREE.Vector3(0, 0.55, 0)));
      const active = cur && this.cars.get(cur.id) === c;
      const dist = camPos.distanceTo(c.pos);
      const vis = s.inFront && s.x > -50 && s.x < this.vw + 50 && s.y > -50 && s.y < this.vh + 50 && dist < 26;
      c.tag.style.display = vis ? '' : 'none';
      if (vis) {
        c.tag.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`;
        c.tag.classList.toggle('active', !!active);
        c.tag.classList.toggle('offline', !!c.offline);
        c.tag.style.zIndex = active ? 5 : 2;
      }
    }
    // 表札：近ければ「○○の家」、遠ければ小さな印だけ
    for (const [id, h] of this.houses) {
      const pos = new THREE.Vector3(h.plot.x, h.top + 0.12, h.plot.z), s = this.project(pos), d = camPos.distanceTo(pos), mine = this.visit && this.visit.id === id;
      const vis = s.inFront && s.x > 0 && s.x < this.vw && s.y > 30 && s.y < this.vh && d < 30;
      h.el.style.display = vis ? '' : 'none';
      if (!vis) continue;
      h.el.classList.toggle('far', d > 14 && !mine);
      h.el.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`;
    }
    // 物件の名札：近ければ持ち主の名前、遠ければ色の印だけにまとめる
    for (const [id, E] of this.estates) {
      if (!E.n) continue;
      const pos = _tag.set(E.e.x, E.e.y + E.e.top + 0.16, E.e.z), d = camPos.distanceTo(pos), s = this.project(pos), here = this.visit && this.visit.unit && this.estates.size && this.visit.unit !== 'house' && this.estateOf(this.visit.unit) === E;
      const vis = s.inFront && s.x > 0 && s.x < this.vw && s.y > 30 && s.y < this.vh && d < 30; E.el.style.display = vis ? '' : 'none'; if (!vis) continue;
      const far = d > (E.far ? 13 : 14) && !here; if (far !== E.far) { E.far = far; E.el.classList.toggle('far', far); }
      if (here !== E.here) { E.here = here; } for (const c of E.el.children) c.hidden = false;
      if (here && id === 'condo') for (const [u, o] of this.owned) if (o.E === E) o.chip.hidden = u !== this.visit.unit; // 寄っている間は、その住戸の名札だけ
      E.el.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`;
    }
    for (const el of this.forkLabels) {
      if (el.hidden) continue;
      const s = this.project(new THREE.Vector3(+el.dataset.x, +el.dataset.y, +el.dataset.z));
      el.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`;
    }
  }

  // ---------- 診断（設計書 7.4） ----------
  diag() {
    const st = this.state;
    const cam = this.camera;
    cam.updateMatrixWorld();
    let visible = 0;
    const vis = new Set();
    for (const t of this.L.tiles) {
      const p = this.project(v3(this.L.tilePos(t.id)));
      if (p.inFront && p.x >= 0 && p.x <= this.vw && p.y >= 0 && p.y <= this.vh) { visible++; vis.add(t.id); }
    }
    const out = { visible, fov: this.cam.fov, pitch: this.cam.pitch + this.cam.manual.pitch, dist: +this.cam.distNow.toFixed(2), lookK: +this.cam.lookK.toFixed(3), mode: this.cam.mode, vw: this.vw, vh: this.vh };
    const cur = st && st.players.find((p) => p.id === st.currentId);
    const c = cur && this.cars.get(cur.id);
    if (c) {
      const s = this.project(c.pos);
      out.carX = +(s.x / this.vw).toFixed(3);
      out.carY = +(s.y / this.vh).toFixed(3);
      // 車体の頂点を実際に投影した画面上の幅
      let x0 = Infinity, x1 = -Infinity;
      const v = _look, M = c.obj.userData.body.matrixWorld;
      for (const h of c.obj.userData.hull) { const x = (v.copy(h).applyMatrix4(M).project(cam).x + 1) / 2 * this.vw; x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
      out.carWpx = Math.round(x1 - x0);
      out.carWpct = +((x1 - x0) / this.vw * 100).toFixed(2);
      // 現在地から先に見えるマス数（経路をたどる）
      let ahead = 0, id = c.tileId;
      for (let i = 0; i < 30; i++) {
        const t = this.L.byId.get(id);
        if (!t || !t.next.length) break;
        id = t.next.length > 1 ? (cur.forkChoices[id] || t.next[0]) : t.next[0];
        if (vis.has(id)) ahead++; else break;
      }
      out.ahead = ahead;
      out.tileId = c.tileId;
    }
    return out;
  }

  // カメラの視野を地面（y=0.3）に投影した四角形（ミニマップ用）
  viewPolygon() {
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.3);
    const out = [];
    for (const [x, y] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
      ray.setFromCamera(new THREE.Vector2(x, y * (y > 0 ? 0.85 : 1)), this.camera);
      const p = new THREE.Vector3();
      if (!ray.ray.intersectPlane(plane, p)) return null;
      const dx = p.x - this.camera.position.x, dz = p.z - this.camera.position.z;
      const l = Math.hypot(dx, dz);
      if (l > 40) { p.x = this.camera.position.x + dx / l * 40; p.z = this.camera.position.z + dz / l * 40; }
      out.push({ x: p.x, z: p.z });
    }
    return out;
  }

  dispose() {
    if (this.offKeys) this.offKeys();
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    if (this.io) this.io.disconnect();
    this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m) { if (m.map) m.map.dispose(); m.dispose(); } if (o.isInstancedMesh) o.dispose(); });
    this.sun.shadow.map && this.sun.shadow.map.dispose();
    this.renderer.dispose();
    this.overlay.textContent = '';
    this.mount.removeChild(this.renderer.domElement);
  }
}

// 建築中の土ぼこりと紙ふぶき
function makePuffs() {
  const N = 26, mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.05, 1), new THREE.MeshStandardMaterial({ roughness: 1 }), N), m = new THREE.Matrix4(), s = new THREE.Vector3();
  const col = ['#efe6d2', '#efe6d2', '#f7d774', '#f28ba8', '#7cc6e0'];
  for (let i = 0; i < N; i++) mesh.setColorAt(i, new THREE.Color(col[i % 5]));
  mesh.visible = false; mesh.frustumCulled = false;
  return {
    mesh,
    play(p, u, still) {
      mesh.visible = !still && u > 0 && u < 1;
      if (!mesh.visible) return;
      for (let i = 0; i < N; i++) {
        const dust = i % 5 < 2, a = i * 2.4, k = (u * (dust ? 2.6 : 1) + i * 0.13) % 1, r = dust ? 0.4 + k * 0.35 : 0.2 + k * 0.6;
        const y = dust ? 0.04 + k * 0.12 : 0.5 + k * 1.1 - k * k * 1.1, z = dust ? 1.2 * (1 - k) : (u > 0.7 ? 0.45 * (1 - k) : 0.001);
        m.makeRotationY(a).scale(s.setScalar(Math.max(0.001, z))).setPosition(p.x + Math.cos(a) * r, p.y + y, p.z + Math.sin(a) * r);
        mesh.setMatrixAt(i, m);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  };
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGL2RenderingContext && c.getContext('webgl2')) || !!c.getContext('webgl');
  } catch (e) { return false; }
}
