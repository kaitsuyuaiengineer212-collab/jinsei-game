/*
 * 大画面の3Dボード。Socket.IO の state を唯一の入力として描画する（ゲームの判定には関与しない）。
 */
import * as THREE from 'three';
import { buildLayout, PLATE_TOP } from './layout.js';
import { buildTerrain, buildSea } from './terrain.js';
import { buildRibbon } from './ribbon.js';
import { buildProps, planPlots, OCCLUDE } from './props.js';
import { makeCar, makeRing, makeArrow } from './tokens.js';
import { makeHouse } from './house.js';
import { CameraController } from './camera.js';

const _look = new THREE.Vector3();
const v3 = (p) => new THREE.Vector3(p.x, p.y, p.z);

export class BoardView3D {
  constructor() {
    this.cars = new Map();
    this.houses = new Map();
    this.state = null;
    this.listeners = {};
    this.labelEls = new Map();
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
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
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
    const urban = [[-7.0, -17.0, 2.6], [0.4, 3.2, 1.6], [-11.6, 1.2, 1.1]];
    scene.add(buildTerrain(L, { urban }));
    this.sea = buildSea();
    scene.add(this.sea);
    const rib = this.rib = buildRibbon(L, renderer);
    scene.add(rib.group);
    this.props = buildProps(L);
    scene.add(this.props.group);
    this.plots = this.props.plots;
    this.still = still;
    this.setQuality(quality);
    this.puffs = makePuffs();
    scene.add(this.puffs.mesh);

    this.ring = makeRing();
    this.ring.visible = false;
    scene.add(this.ring);
    this.arrows = [makeArrow('#ffffff'), makeArrow('#ffffff')];
    this.arrows.forEach((a) => { a.visible = false; scene.add(a); });

    // 3D上のラベル（HTML）
    for (const lm of this.props.labels) {
      const el = document.createElement('div');
      el.className = 'k3d-lm';
      el.textContent = lm.text;
      overlay.appendChild(el);
      this.labelEls.set('lm:' + lm.text, { el, pos: new THREE.Vector3(lm.x, lm.y, lm.z), kind: 'lm' });
    }
    this.forkLabels = [0, 1].map(() => {
      const el = document.createElement('div');
      el.className = 'k3d-fork';
      el.hidden = true;
      overlay.appendChild(el);
      return el;
    });

    // 手動の回転・ズーム（待機中の見回し用）
    const cv = renderer.domElement;
    let drag = null;
    cv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => {
      if (!drag || !this.manualAllowed()) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag = { x: e.clientX, y: e.clientY };
      this.cam.manualRotate(-dx * 0.006, dy * 0.06);
      this.fire('manual', true);
    });
    cv.addEventListener('pointerup', () => { drag = null; });
    cv.addEventListener('wheel', (e) => {
      if (!this.manualAllowed()) return;
      e.preventDefault();
      this.cam.manualZoom(e.deltaY * 0.01);
      this.fire('manual', true);
    }, { passive: false });

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(mount);
    this.resize();
    this.clock = new THREE.Clock();
    this.diagTimer = 0;
    this.lobbyYaw = -1.9;
    this.focusAt('T00', { instant: true });
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      if (document.hidden) return; // 見えていない間は描かない（戻ったら最新の state から続ける）
      this.update(this.clock.getDelta());
    };
    loop();
    return this;
  }

  // 画質：low は解像度1倍・影なし・飾りの動きを止める。ゲームの進行には影響しない
  setQuality(q) {
    this.quality = q === 'low' ? 'low' : 'high';
    const low = this.quality === 'low';
    this.renderer.setPixelRatio(Math.min(low ? 1 : 1.5, window.devicePixelRatio || 1));
    this.sun.castShadow = !low;
    this.props.setStill(low || this.still);
    if (this.vw) this.resize();
  }

  setInsetRight(px) { this.insetTarget = px || 0; }

  manualAllowed() {
    const s = this.state;
    return !s || s.phase !== 'playing' || s.stage === 'await_spin' || s.stage === 'event';
  }
  resetView() { this.cam.resetManual(); this.fire('manual', false); }

  resize() {
    const r = this.mount.getBoundingClientRect();
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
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
        c = { obj, color: p.color, tileId: p.tileId, queue: [], prog: 0, v: 0, pos: v3(L.tilePos(p.tileId)), yaw: 0, tag };
        c.pos.y += PLATE_TOP;
        this.cars.set(p.id, c);
      }
      c.tag.textContent = p.name;
      c.tag.style.setProperty('--pc', p.color);
      c.offline = !p.connected;
      // 移動の開始：サーバーが決めた予定経路（plannedPath）全体を最初に積み、
      // 加速→巡航→減速の1本の走りにする（マスごとに止まらない）
      const m = next.motion;
      if (m && m.playerId === p.id && m.id !== c.motionId && !instant && prev) {
        c.motionId = m.id;
        const edges = [];
        let from = m.from || c.tileId;
        for (const to of m.plannedPath) { const e = L.edge(from, to); if (!e) { edges.length = 0; break; } edges.push(e); from = to; }
        if (edges.length && (m.from === c.tileId || L.edge(c.tileId, m.plannedPath[0]))) {
          c.queue = edges; c.prog = 0; c.planTiles = m.plannedPath.slice(); c.planLen = edges.length;
        }
      }
      if (c.tileId !== p.tileId) {
        const planned = c.planTiles && c.planTiles.includes(p.tileId);
        if (!planned) {
          // 予定外の移動：隣なら積む、離れていれば瞬間移動
          c.restTile = null;
          const e = L.edge(c.tileId, p.tileId);
          c.planTiles = null; c.planLen = 0;
          if (e && !instant && prev) c.queue.push(e);
          else { c.queue = []; c.prog = 0; c.v = 0; const q = L.tilePos(p.tileId); c.pos.set(q.x, q.y + PLATE_TOP, q.z); }
        }
        c.tileId = p.tileId;
      }
      if (c.restTile === c.tileId && !c.queue.length) c.restTile = null;
      const sd = m && m.playerId === p.id && c.planTiles ? m.cursor : null;
      if (sd !== c.serverDone) { c.serverDone = sd; c.serverT = performance.now(); }
    });
    for (const [id, c] of this.cars) if (!seen.has(id)) { this.scene.remove(c.obj); c.tag.remove(); this.cars.delete(id); }
    this.layoutSlots();
    this.syncHouses(next);

    // カメラの状態
    const cur = next.players.find((p) => p.id === next.currentId);
    const turnChanged = !prev || prev.turnId !== next.turnId || prev.currentId !== next.currentId;
    const stageChanged = !prev || prev.stage !== next.stage;
    if (next.phase === 'lobby') this.cam.mode = 'LOBBY';
    else if (next.phase === 'over') this.cam.mode = 'RESULT';
    else if (cur) {
      this.cam.mode = next.stage === 'moving' ? 'FOLLOW' : next.stage === 'spinning' ? 'SPIN' : next.stage === 'choice' ? 'CHOICE' : next.stage === 'event' ? 'EVENT' : 'READY';
      if (stageChanged && ['spinning', 'moving'].includes(next.stage)) this.endVisit(); // 次の操作が始まったら演出は切り上げる
      if (stageChanged && ['spinning', 'moving', 'choice'].includes(next.stage)) this.resetView();
      if (turnChanged) {
        this.endVisit();
        this.resetView();
        const c = this.cars.get(cur.id);
        const far = c ? c.pos.distanceTo(this.cam.target) > 7 : false;
        const f0 = this.forwardFrom(cur);
        this.lookF = { x: f0.x, z: f0.z };
        this.cam.focus(c ? c.pos.clone() : v3(L.tilePos(cur.tileId)), f0, { far, instant: !prev });
      }
    }
    if (next.phase === 'playing' && prev && prev.phase !== 'playing') this.resetView();
  }

  // 同じマスにいる車を並べる（論理位置は state のまま）
  layoutSlots() {
    const groups = {};
    for (const [id, c] of this.cars) (groups[c.tileId] = groups[c.tileId] || []).push(id);
    const order = this.state ? this.state.players.map((p) => p.id) : [];
    for (const [tid, ids] of Object.entries(groups)) {
      ids.sort((a, b) => order.indexOf(a) - order.indexOf(b));
      const n = ids.length;
      const t = this.L.tangent.get(tid);
      const fx = t.x, fz = t.z, rx = -fz, rz = fx;
      ids.forEach((id, k) => {
        const c = this.cars.get(id);
        let a = 0, b = 0, s = 1;
        if (n === 1) { /* 1台だけならマスの中央 */ }
        else if (n === 2) { a = k ? 0.21 : -0.21; }
        else if (n <= 4) { a = (k % 2 ? 0.21 : -0.21); b = (k < 2 ? 0.3 : -0.3); s = 0.92; }
        else if (n > 4) { a = (k % 2 ? 0.2 : -0.2); b = 0.66 - Math.floor(k / 2) * 0.44; s = 0.72; }
        c.slot = { x: rx * a + fx * b, z: rz * a + fz * b, s };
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
    const h = this.houses.get(v.id);
    if (h) { h.obj.scale.set(1, 1, 1); h.el.classList.remove('building', 'fresh'); }
    this.puffs.mesh.visible = false;
    this.cam.leaveVisit();
  }
  updateVisit(now) {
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

  // 車の走る経路上で、現在位置から d マス先の点（積まれた辺 → その先の予定経路）
  routePoint(c, d) {
    const L = this.L;
    let k = c.prog + d, i = 0;
    const edges = c.queue;
    while (i < edges.length && k >= 1) { k -= 1; i++; }
    if (i < edges.length) return edges[i].atF(k);
    // 積まれた辺を越えた先：その先の道筋（選択済みの分岐に従う）
    let from = edges.length ? edges[edges.length - 1].to : c.tileId;
    const route = this.walkFrom(c, from, 4);
    for (const to of route) {
      const e = L.edge(from, to);
      if (!e) break;
      if (k < 1) return e.atF(k);
      k -= 1; from = to;
    }
    return L.tilePos(from);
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
  futureTiles(c, n) {
    const st = this.state, L = this.L;
    const out = [];
    const pl = st && st.players.find((p) => this.cars.get(p.id) === c);
    const m = st && st.motion;
    if (m && pl && m.playerId === pl.id) {
      const rest = m.plannedPath.slice(m.cursor);
      for (const id of rest) { out.push(id); if (out.length >= n) return out; }
    }
    let id = out.length ? out[out.length - 1] : c.tileId;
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
      const p = cc.pos;
      let x = 0, z = 0, w = 0;
      for (const [d, ww] of [[0.6, 1], [1.4, 0.8], [2.4, 0.6]]) {
        const q = this.routePoint(cc, d);
        const dx = q.x - p.x, dz = q.z - p.z, l = Math.hypot(dx, dz);
        if (l > 1e-3) { x += dx / l * ww; z += dz / l * ww; w += ww; }
      }
      if (w) { fx = x / w; fz = z / w; }
    }
    if (fx == null) { const f = this.forwardFrom(Object.assign({}, cur, { tileId: cc.tileId })); fx = f.x; fz = f.z; }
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
    if (this.visit) this.updateVisit(now);
    this.props.update(t);
    const st = this.state;

    // 車の位置：積まれた辺を、加速→巡航→減速で連続して走る（マスごとに止まらない）
    for (const [id, c] of this.cars) {
      const body = c.obj.userData.body;
      if (c.queue.length) {
        // 速さはワールド距離で一定にする（マスの間隔が違っても見た目の速さが揺れない）
        const avgArc = c.queue.reduce((t, e) => t + e.arc, 0) / c.queue.length;
        const vmax = avgArc * 1000 / Math.max(120, this.stepMs || 380); // 1マス/stepMs 相当
        let remW = (1 - c.prog) * c.queue[0].arc;
        for (let i = 1; i < c.queue.length; i++) remW += c.queue[i].arc;
        const A = vmax * 3.2;                                           // 約0.3秒で巡航速度
        // サーバーの進み具合と比べて、遅れていれば少し速く・先行しすぎなら少し遅く（連続的に）
        let k = 1.02;
        const remTiles = c.queue.length - c.prog;
        if (c.planLen && c.serverDone != null) {
          // サーバーの進み（連続値に補間）より半マス後ろを保つ
          const sp = Math.min(c.planLen, c.serverDone + Math.min(1, (now - c.serverT) / Math.max(120, this.stepMs || 380)));
          const lead = (c.planLen - remTiles) - (sp - 0.5);
          k = Math.max(0.8, Math.min(1.4, 1 - lead * 0.45));
        } else if (remTiles > 2.5) k = 1.35;
        const want = Math.min(vmax * k, Math.sqrt(2 * A * remW) + 0.04);
        const acc = (want > c.v ? Math.min(want, c.v + A * dt) - c.v : want - c.v) / Math.max(dt, 1e-3);
        c.v = want > c.v ? Math.min(want, c.v + A * dt) : want;
        let adv = c.v * dt;
        while (adv > 0 && c.queue.length) {
          const left = (1 - c.prog) * c.queue[0].arc;
          if (adv < left) { c.prog += adv / c.queue[0].arc; adv = 0; }
          else { adv -= left; c.prog = 0; c.restTile = c.queue[0].to; c.queue.shift(); }
        }
        if (!c.queue.length) { c.prog = 0; c.v = 0; c.planTiles = null; c.planLen = 0; }
        const p = this.routePoint(c, 0), ahead = this.routePoint(c, 0.18);
        // 坂では、前輪と後輪の接地点を結ぶ線に車体を合わせる（頂上や谷でも浮いたり埋まったりしない）
        let ty = p.y;
        c.grade = 0;
        if (c.queue.length) {
          const e = c.queue[0], w = 0.2 / e.arc, a = Math.max(0, c.prog - w), b = Math.min(1, c.prog + w), ya = e.atF(a).y, yb = e.atF(b).y;
          c.grade = (yb - ya) / ((b - a) * e.arc); ty = Math.max(p.y - 0.012, ya + (yb - ya) * (c.prog - a) / (b - a));
        } else c.grade = L.slope.get(c.restTile || c.tileId) || 0;
        c.pos.set(p.x, ty + PLATE_TOP, p.z);
        const gy = Math.atan2(ahead.x - p.x, ahead.z - p.z);
        let dy = gy - c.yaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
        c.yaw += dy * (1 - Math.exp(-16 * dt));
        // 加減速で車体が少しだけ前後に傾く
        const pitch = Math.max(-0.08, Math.min(0.08, -acc * 0.006));
        body.rotation.x += (pitch - body.rotation.x) * (1 - Math.exp(-10 * dt));
        c.obj.scale.setScalar(c.obj.scale.x + (1 - c.obj.scale.x) * (1 - Math.exp(-10 * dt)));
        c.moving = true;
      } else {
        // 走り終えたマス（サーバーの最後の通知より先に着いても、そこで待つ）
        const restId = c.restTile && L.byId.has(c.restTile) ? c.restTile : c.tileId;
        const tp = L.tilePos(restId);
        const sl = restId === c.tileId ? (c.slot || { x: 0, z: 0, s: 1 }) : { x: 0, z: 0, s: 1 };
        const tg = L.tangent.get(restId);
        c.grade = L.slope.get(restId) || 0;
        const goal = new THREE.Vector3(tp.x + sl.x, tp.y + PLATE_TOP + (sl.x * tg.x + sl.z * tg.z) * c.grade, tp.z + sl.z);
        c.pos.lerp(goal, 1 - Math.exp(-7 * dt));
        const gy = Math.atan2(tg.x, tg.z);
        let dy = gy - c.yaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
        c.yaw += dy * (1 - Math.exp(-6 * dt));
        const sc = c.obj.scale.x + ((sl.s || 1) - c.obj.scale.x) * (1 - Math.exp(-8 * dt));
        c.obj.scale.setScalar(sc);
        body.rotation.x += (0 - body.rotation.x) * (1 - Math.exp(-8 * dt));
        c.moving = false;
      }
      c.obj.position.copy(c.pos);
      const lean = -Math.atan(c.grade || 0);
      c.lean = c.lean == null ? lean : c.lean + (lean - c.lean) * (1 - Math.exp(-(c.moving ? 30 : 8) * dt));
      c.obj.rotation.set(c.lean, c.yaw, 0, 'YXZ');
      const active = st && st.phase === 'playing' && st.currentId === id;
      body.position.y = active && !c.moving ? Math.abs(Math.sin(t * 3.2)) * 0.02 : body.position.y * 0.85;
    }

    // 現在の手番：リング・矢印・カメラ追従
    const cur = st && st.phase === 'playing' ? st.players.find((p) => p.id === st.currentId) : null;
    const cc = cur && this.cars.get(cur.id);
    if (cur && cc) {
      const tp = L.tilePos(cc.tileId);
      this.ring.visible = true;
      if (cc.moving) this.ring.position.set(cc.pos.x, cc.pos.y + 0.012, cc.pos.z);
      else this.ring.position.lerp(new THREE.Vector3(tp.x, tp.y + PLATE_TOP + 0.012, tp.z), 1 - Math.exp(-10 * dt));
      this.ring.rotation.set(cc.lean, cc.yaw, 0, 'YXZ');
      const pulse = 1 + 0.06 * Math.sin(t * 5);
      this.ring.scale.setScalar(pulse * (L.byId.get(cc.tileId).event.stop ? 1.25 : 1));
      this.ring.userData.ring.material.color.set(cur.color);
      this.ring.userData.glow.material.color.set(cur.color);
      this.updateArrows(cur, st, t);
      // 坂では少し先の高さも見て、上下の動きはゆっくり追う
      const ahead = this.routePoint(cc, 1.3).y + PLATE_TOP, ly = cc.pos.y + (ahead - cc.pos.y) * 0.5;
      if (this.lookId !== cur.id || this.lookY == null) { this.lookY = ly; this.lookId = cur.id; }
      this.lookY += (ly - this.lookY) * (1 - Math.exp(-4 * dt));
      this.cam.setTarget(_look.set(cc.pos.x, this.lookY, cc.pos.z), this.lookDir(cur, cc, dt));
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
    this.cam.update(dt);
    { const f = this.cam.yaw; this.rib.orient(Math.sin(f), Math.cos(f)); }
    // イベントカードぶん画面の中心をずらす（カメラ自体は動かさない）
    const it = (this.insetTarget || 0) * 0.32;
    this.inset = (this.inset || 0) + (it - (this.inset || 0)) * (1 - Math.exp(-6 * dt));
    if (Math.abs(this.inset) > 0.5) this.camera.setViewOffset(this.vw, this.vh, this.inset, 0, this.vw, this.vh);
    else if (this.camera.view && this.camera.view.enabled) this.camera.clearViewOffset();
    // カメラと注目の車の間の装飾を透かす
    OCCLUDE.uOn.value = cc ? 1 : 0;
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
    for (const [, l] of this.labelEls) {
      const s = this.project(l.pos);
      const d = camPos.distanceTo(l.pos);
      const vis = s.inFront && d < 20 && s.x > 0 && s.x < this.vw && s.y > 40 && s.y < this.vh;
      l.el.style.display = vis ? '' : 'none';
      if (vis) {
        l.el.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`;
        l.el.style.opacity = String(Math.max(0, Math.min(1, (20 - d) / 6)));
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
      const v = new THREE.Vector3();
      c.obj.userData.body.updateMatrixWorld(true);
      c.obj.userData.body.traverse((o) => {
        if (!o.isMesh) return;
        const pa = o.geometry.attributes.position;
        for (let i = 0; i < pa.count; i++) {
          v.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld);
          const q = this.project(v);
          x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x);
        }
      });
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
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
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
