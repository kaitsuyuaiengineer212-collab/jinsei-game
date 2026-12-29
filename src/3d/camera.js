/*
 * 局所俯瞰の追従カメラ（設計書 第7章）
 *   PerspectiveCamera / FOV45 / pitch59 / 距離12（9〜16で適応、手動8.5〜18）/ lookahead = 距離×0.15（画面位置で補正）
 *   追従ダンピング 12 s^-1（フレーム時間に依存しない）、yaw 最大 70°/s
 */
import * as THREE from 'three';

const D2R = Math.PI / 180;
const wrap = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

export class CameraController {
  constructor(camera) {
    this.camera = camera;
    this.fov = 45;
    this.pitch = 59;
    this.dist = 12;          // 自動の目標距離
    this.distNow = 12;
    this.lookK = 0.15;       // lookahead 係数（画面位置で補正）
    this.yaw = 0;            // 視線の水平方向（f = (sin yaw, 0, cos yaw)）
    this.yawVel = 0;
    this.lookKNow = 0.15;
    this.pitchNow = 59;
    this.yawTarget = 0;
    this.target = new THREE.Vector3();
    this.carPos = new THREE.Vector3();
    this.carYaw = 0;
    this.smoothAim = new THREE.Vector3();
    this.manual = { yaw: 0, pitch: 0, dist: 0, active: false };
    this.tween = null;
    this.mode = 'LOBBY';
    this.initialized = false;
    this.free = null; // 自由閲覧：手番や演出で動かない、手で動かす視点
    this.area = null; // 動ける範囲 {x0,x1,z0,z1,max,ground(x,z)}
    this.ov = null; // 住宅の建築を見に行く間だけの視点
    camera.fov = this.fov;
    camera.near = 0.1;
    camera.far = 160;
    camera.updateProjectionMatrix();
  }

  // 追従対象（車の表示座標）と、進行方向（水平の単位ベクトル）
  setTarget(pos, forward) {
    this.carPos.copy(pos);
    if (this.ov) { if (forward) this.carYaw = Math.atan2(forward.x, forward.z); return; }
    this.target.copy(pos);
    if (forward) this.yawTarget = Math.atan2(forward.x, forward.z);
  }

  // 手番切替などで素早く寄る（遠距離は少し引いてソフトカット）
  focus(pos, forward, { far = false, instant = false } = {}) {
    this.setTarget(pos, forward);
    if (this.free) return; // 見ている場所を勝手に変えない
    this.resetManual();
    if (instant || !this.initialized) { this.snap(); return; }
    const from = this.smoothAim.clone();
    const dur = far ? 950 : 560;
    this.tween = { t0: performance.now(), dur, from, fromYaw: this.yaw, fromD: this.distNow, fromP: this.pitchNow, far };
  }

  get D() { return this.ov ? this.ov.dist : this.dist; }
  get P() { return this.ov ? this.ov.pitch : this.pitch; }
  get K() { return this.ov ? 0 : this.lookK; }
  goVisit(pos, forward, dist, pitch) {
    if (this.free) return;
    this.resetManual();
    this.ov = { dist, pitch };
    this.target.copy(pos);
    this.yawTarget = Math.atan2(forward.x, forward.z);
    this.tween = { t0: performance.now(), dur: 900, from: this.smoothAim.clone(), fromYaw: this.yaw, fromD: this.distNow, fromP: this.pitchNow, far: true };
  }
  leaveVisit() {
    if (!this.ov) return;
    this.ov = null;
    this.target.copy(this.carPos);
    this.yawTarget = this.carYaw;
    this.tween = { t0: performance.now(), dur: 900, from: this.smoothAim.clone(), fromYaw: this.yaw, fromD: this.distNow, fromP: this.pitchNow, far: true };
  }

  // ---------- 自由閲覧 ----------
  // 入るときは、いまの向き・傾き・距離をそのまま引き継ぐ。出るときは、いまの車の位置までなめらかに戻る
  enterFree() {
    if (this.free) return;
    const p = this.smoothAim;
    this.free = { x: p.x, z: p.z, yaw: this.yaw, pitch: this.pitchNow, dist: this.distNow };
    this.ov = null; this.tween = null; this.yawVel = 0;
    this.clampFree();
  }
  leaveFree() {
    if (!this.free) return;
    this.free = null;
    this.resetManual();
    this.target.copy(this.carPos);
    this.tween = { t0: performance.now(), dur: 900, from: this.smoothAim.clone(), fromYaw: this.yaw, fromD: this.distNow, fromP: this.pitchNow, far: false };
  }
  clampFree() {
    const f = this.free, a = this.area;
    f.pitch = Math.max(42, Math.min(80, f.pitch));
    f.dist = Math.max(8.5, Math.min(a ? a.max : 18, f.dist));
    if (a) { f.x = Math.max(a.x0, Math.min(a.x1, f.x)); f.z = Math.max(a.z0, Math.min(a.z1, f.z)); }
  }
  // 画面の上で dx, dy だけつかんで動かした分（画面の高さ vh）を、地面の移動に直す
  pan(dx, dy, vh) {
    const f = this.free;
    if (!f) return;
    const k = 2 * this.distNow * Math.tan(this.fov * D2R / 2) / Math.max(1, vh), sx = Math.sin(this.yaw), cz = Math.cos(this.yaw), fw = dy * k / Math.sin(this.pitchNow * D2R), side = dx * k;
    f.x += sx * fw + cz * side; f.z += cz * fw - sx * side; // 前＝(sin, cos)、右＝(-cos, sin)。つかんだ地面が指についてくる向き
    this.clampFree();
  }
  freeRotate(dYaw, dPitch) { this.free.yaw = wrap(this.free.yaw + dYaw); this.free.pitch += dPitch; this.clampFree(); }
  freeZoom(k) { this.free.dist *= k; this.clampFree(); }
  updateFree(dt) {
    const f = this.free, k = 1 - Math.exp(-12 * dt), g = this.area ? this.area.ground(f.x, f.z) : this.smoothAim.y;
    this.yaw = wrap(this.yaw + wrap(f.yaw - this.yaw) * k);
    this.pitchNow += (f.pitch - this.pitchNow) * k;
    this.distNow += (f.dist - this.distNow) * k;
    this.smoothAim.x += (f.x - this.smoothAim.x) * k; this.smoothAim.z += (f.z - this.smoothAim.z) * k;
    this.smoothAim.y += (g + 0.2 - this.smoothAim.y) * (1 - Math.exp(-5 * dt));
    const th = this.pitchNow * D2R, c = this.camera.position.copy(this.smoothAim);
    c.x -= Math.sin(this.yaw) * this.distNow * Math.cos(th); c.z -= Math.cos(this.yaw) * this.distNow * Math.cos(th); c.y += this.distNow * Math.sin(th);
    if (this.area) c.y = Math.max(c.y, this.area.ground(c.x, c.z) + 1.2); // 山の中へ入らない
    this.camera.lookAt(this.smoothAim);
  }

  resetManual() { this.manual = { yaw: 0, pitch: 0, dist: 0, active: false }; }
  manualRotate(dYaw, dPitch) {
    this.manual.yaw = wrap(this.manual.yaw + dYaw);
    this.manual.pitch = Math.max(55 - this.pitch, Math.min(65 - this.pitch, this.manual.pitch + dPitch));
    this.manual.active = true;
  }
  manualZoom(dd) {
    const base = this.dist;
    this.manual.dist = Math.max(8.5 - base, Math.min(18 - base, this.manual.dist + dd));
    this.manual.active = true;
  }

  pose(aimBase, yaw, dist, pitch, lookK) {
    const f = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    const th = pitch * D2R;
    const aim = aimBase.clone().addScaledVector(f, dist * lookK);
    aim.y += 0.12;
    const pos = aim.clone().addScaledVector(f, -dist * Math.cos(th));
    pos.y += dist * Math.sin(th);
    return { aim, pos };
  }

  snap() {
    if (this.free) return;
    this.yaw = this.yawTarget + this.manual.yaw;
    this.distNow = this.dist + this.manual.dist;
    const { aim, pos } = this.pose(this.target, this.yaw, this.distNow, this.pitch + this.manual.pitch, this.lookK);
    this.camera.position.copy(pos);
    this.smoothAim.copy(aim);
    this.camera.lookAt(aim);
    this.initialized = true;
    this.tween = null;
    this.yawVel = 0;
    this.lookKNow = this.lookK;
    this.pitchNow = this.pitch + this.manual.pitch;
  }

  update(dt) {
    dt = Math.min(dt, 0.1);
    if (this.free) { this.updateFree(dt); return; }
    const alpha = 1 - Math.exp(-12 * dt);
    const yawGoal = this.yawTarget + this.manual.yaw;
    if (this.tween) {
      const tw = this.tween;
      const u = Math.min(1, (performance.now() - tw.t0) / tw.dur);
      const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      this.yaw = tw.fromYaw + wrap(yawGoal - tw.fromYaw) * e;
      const bump = tw.far ? Math.sin(u * Math.PI) * 3 : Math.sin(u * Math.PI) * 0.8;
      // 距離・俯角も、いまの値からなめらかにつなぐ
      this.distNow = (tw.fromD == null ? this.D : tw.fromD + (this.D - tw.fromD) * e) + bump;
      this.pitchNow = tw.fromP == null ? this.P : tw.fromP + (this.P - tw.fromP) * e;
      const goal = this.pose(this.target, this.yaw, this.distNow, this.pitchNow, this.K);
      const aim = tw.from.clone().lerp(goal.aim, e);
      const pos = aim.clone();
      const th = this.pitchNow * D2R;
      const f = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
      pos.addScaledVector(f, -this.distNow * Math.cos(th));
      pos.y += this.distNow * Math.sin(th);
      this.camera.position.copy(pos);
      this.smoothAim.copy(aim);
      this.camera.lookAt(aim);
      if (u >= 1) { this.tween = null; this.yawVel = 0; this.pitchNow = this.P; this.lookKNow = this.K; }
      return;
    }
    // yaw：臨界減衰のばね（急に回り始めず、急に止まらない）。最大 70°/s
    const dy = wrap(yawGoal - this.yaw);
    const w = this.manual.active ? 9 : 3.2;
    this.yawVel += (w * w * dy - 2 * w * this.yawVel) * dt;
    const maxV = 66 * D2R * (this.manual.active ? 4 : 1);
    this.yawVel = Math.max(-maxV, Math.min(maxV, this.yawVel));
    this.yaw = wrap(this.yaw + this.yawVel * dt);
    // 距離・lookahead もなめらかに
    const distGoal = this.D + this.manual.dist;
    this.distNow += (distGoal - this.distNow) * (1 - Math.exp(-2.5 * dt));
    this.lookKNow += (this.K - this.lookKNow) * (1 - Math.exp(-2 * dt));
    const pitch = this.P + this.manual.pitch;
    this.pitchNow += (pitch - this.pitchNow) * (1 - Math.exp(-8 * dt));
    // 注視点：12 s^-1 の追従。カメラ位置は注視点から幾何的に決める（位置と注視点が別々に揺れない）
    const { aim } = this.pose(this.target, this.yaw, this.distNow, this.pitchNow, this.lookKNow);
    this.smoothAim.lerp(aim, alpha);
    const th = this.pitchNow * D2R;
    const f = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    this.camera.position.copy(this.smoothAim).addScaledVector(f, -this.distNow * Math.cos(th));
    this.camera.position.y += this.distNow * Math.sin(th);
    this.camera.lookAt(this.smoothAim);
  }

  // 画面内の車の位置・見えているマス数から、lookahead と距離をゆっくり補正（ヒステリシスつき）
  adapt(diag, dt) {
    if (this.free || this.manual.active || this.tween || this.ov || !diag) return;
    if (diag.carY != null) {
      if (diag.carY < 0.63) this.lookK = Math.min(0.3, this.lookK + 0.05 * dt);
      else if (diag.carY > 0.73) this.lookK = Math.max(0.04, this.lookK - 0.05 * dt);
    }
    // 可視マスが多い密集地では寄り、少ない海岸では引く（外れ幅が大きいほど速く）
    if (diag.visible > 30) this.dist = Math.max(9, this.dist - (0.8 + (diag.visible - 30) * 0.12) * dt);
    else if (diag.visible < 15) this.dist = Math.min(16, this.dist + (0.8 + (15 - diag.visible) * 0.25) * dt);
    // 車の見かけの幅を 2〜4%（目標 2.4〜3.8%）に保つ。可視マスの条件と衝突しない範囲で
    if (diag.carWpct > 3.8 && diag.visible < 30) this.dist = Math.min(16, this.dist + (0.6 + (diag.carWpct - 3.8) * 3) * dt);
    else if (diag.carWpct > 0 && diag.carWpct < 2.4 && diag.visible > 15) this.dist = Math.max(9, this.dist - (0.6 + (2.4 - diag.carWpct) * 3) * dt);
  }
}
