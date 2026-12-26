/*
 * 動きの計算（THREE に依存しない。node のテストからも使う）
 *   ・Rail   … モノレール・路面電車。線路の点列を累積の長さで補間し、点と点の間も連続した位置と向きを返す
 *   ・Shuttle… 端で減速・停車して折り返す往復。車体は向きを変えない（両運転台）
 *   ・Drive  … プレイヤーの車。1回の移動を1本の走りとして扱い、速さの変化に上限をつける
 */
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export class Rail {
  // pts: [{x, y, z}]
  constructor(pts) {
    this.p = pts;
    const n = pts.length, cum = this.cum = new Float64Array(n), T = this.t = [];
    for (let i = 1; i < n; i++) cum[i] = cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y, pts[i].z - pts[i - 1].z);
    this.len = cum[n - 1];
    for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z) || 1; T.push({ x: (b.x - a.x) / l, y: (b.y - a.y) / l, z: (b.z - a.z) / l }); }
  }
  // 始点からの距離 s の位置と向き（エルミート補間。点を通るときも速さと向きが途切れない）
  at(s, out = {}) {
    const c = this.cum, n = c.length;
    s = clamp(s, 0, this.len);
    let lo = 0, hi = n - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (c[m] <= s) lo = m; else hi = m; }
    const L = c[hi] - c[lo] || 1, u = (s - c[lo]) / L, u2 = u * u, u3 = u2 * u, A = this.p[lo], B = this.p[hi], P = this.t[lo], Q = this.t[hi];
    const h0 = 2 * u3 - 3 * u2 + 1, h1 = (u3 - 2 * u2 + u) * L, h2 = 3 * u2 - 2 * u3, h3 = (u3 - u2) * L;
    out.x = A.x * h0 + P.x * h1 + B.x * h2 + Q.x * h3; out.y = A.y * h0 + P.y * h1 + B.y * h2 + Q.y * h3; out.z = A.z * h0 + P.z * h1 + B.z * h2 + Q.z * h3;
    out.dx = P.x + (Q.x - P.x) * u; out.dy = P.y + (Q.y - P.y) * u; out.dz = P.z + (Q.z - P.z) * u;
    return out;
  }
}

export class Shuttle {
  constructor(rail, { v = 0.9, a = 0.28, dwell = 2.5, start = 0, from = 0, to = rail.len } = {}) {
    Object.assign(this, { rail, from, to, start });
    const D = this.D = to - from, ta = Math.min(v / a, Math.sqrt(D / a));
    this.a = a; this.ta = ta; this.v = a * ta; this.run = 2 * ta + Math.max(0, (D - a * ta * ta) / this.v); this.half = this.run + dwell;
  }
  // 時刻 t（秒）の、始点からの距離
  dist(t) {
    const T = (((t + this.start) % (this.half * 2)) + this.half * 2) % (this.half * 2), back = T >= this.half, k = Math.min(this.run, back ? T - this.half : T);
    const { a, ta, v, run, D } = this;
    const s = k < ta ? a * k * k / 2 : k > run - ta ? D - a * (run - k) ** 2 / 2 : a * ta * ta / 2 + v * (k - ta);
    return this.from + (back ? D - s : s);
  }
}

/*
 * 車の1回の移動。距離 s は減らない。時間の基準はサーバーの進み（cursor）より LAG マス後ろ。
 *   ・巡航の速さは出発のときに決め、途中で変えない。ずれは最大 ±12% のゆるやかな補正だけで合わせる
 *   ・加速・減速とも上限つき。止まる場所の手前からなめらかに減速する
 *   ・途中で選択が起こり得るマス（gates）は、サーバーが通過を確定するまで越えない
 */
export const LAG = 0.8;
const SUB = 1 / 240;
export class Drive {
  constructor({ id, arcs, stepMs = 380, gates = [], start = 0 }) {
    this.id = id; this.n = arcs.length; this.step = Math.max(60, stepMs) / 1000;
    this.cum = [0]; for (const a of arcs) this.cum.push(this.cum[this.cum.length - 1] + a);
    this.total = this.cum[this.n];
    this.vc = this.total / this.n / this.step;             // 巡航（1マスあたり stepMs）
    this.acc = this.vc / (1.05 * this.step);               // 約0.4秒で巡航へ
    this.dec = this.vc * this.vc / (2 * 0.52 * this.total / this.n); // 約半マスで止まる
    this.gates = gates; this.s = 0; this.v = 0; this.a = 0; this.t = -0.25 * this.step;
    this.cursor = start; this.since = 0; this.moving = true; this.done = false;
  }
  // サーバーの知らせ。moving=false は、いまのマスで選択・演出中
  sync(cursor, moving) {
    if (cursor !== this.cursor || moving !== this.moving) { if (cursor > this.cursor || !this.moving) this.since = 0; this.cursor = Math.max(this.cursor, cursor); this.moving = moving; }
  }
  resync() { const c = this.cum[Math.min(this.n, this.cursor)]; if (this.s < c) { this.s = c; } this.v = 0; this.done = this.s >= this.total - 1e-6; } // 長く離れていたとき
  get limit() {
    if (this.cursor >= this.n) return this.total;
    if (!this.moving) return Math.max(this.cum[this.cursor], Math.min(this.total, this.s + (this.s > this.cum[this.cursor] ? this.v * this.v / (2 * this.dec) : 0)));
    for (const g of this.gates) if (g > this.cursor) return this.cum[g];
    return this.total;
  }
  advance(dt) {
    if (this.done) return this.s;
    let left = dt;
    while (left > 1e-9 && !this.done) {
      const h = Math.min(SUB, left); left -= h;
      this.t += h; this.since += h;
      if (this.t < 0) continue;
      const lim = this.limit, room = lim - this.s, srv = this.cursor + (this.moving ? Math.min(1, this.since / this.step) : 0);
      const lead = this.s / this.total * this.n - (Math.min(this.n, srv) - LAG);
      let k = this.moving ? clamp(1 - lead * 0.3, 0.88, 1.12) : 1;
      if (lead < -2.2) k = 1.9;                            // 通信が大きく遅れたときだけ、早足で追いつく
      const stop = Math.sqrt(2 * this.dec * Math.max(0, room)), want = Math.min(this.vc * k, stop), v0 = this.v;
      this.v += clamp(want - this.v, -this.dec * 1.35 * h, this.acc * h);
      if (room < 1e-4 || (room < 0.02 && this.v < 0.03)) { this.s = Math.max(this.s, lim); this.v = 0; }
      else this.s = Math.min(lim, this.s + (v0 + this.v) / 2 * h);
      if (this.s >= lim) this.v = 0;
      this.a = (this.v - v0) / h;
      if (this.s >= this.total - 1e-6 && this.cursor >= this.n) { this.s = this.total; this.v = 0; this.done = true; }
    }
    return this.s;
  }
  // 区間番号と、その中の割合
  where(s = this.s) { let i = 0; while (i < this.n - 1 && s >= this.cum[i + 1]) i++; return { i, f: clamp((s - this.cum[i]) / (this.cum[i + 1] - this.cum[i]), 0, 1) }; }
  // 止まって見えるか（選択待ちなど）
  get resting() { return this.v < 1e-4 && this.t >= 0; }
}
