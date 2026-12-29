/*
 * 2D全体地図（ミニマップ／ポップアップ／WebGLなしの退避表示）。
 * 3Dと同じ盤面データ（アンカー・辺の曲線）から描く。北が上（Z+＝南＝下）。
 */
import { RIBBON_W, coastZ, ZONE_COLOR, TILE_STYLE, tileStyleKey } from './layout.js';

// 陸・丘・海・道路の下地（スマホの全体マップと共用）
export function drawLand(g, L, P, s, w, h, W) {
  // 陸
  g.fillStyle = '#dcebc9';
  g.fillRect(0, 0, w, h);
  // 丘
  for (const [cx, cz, r, hh] of L.hills) {
    const [px, pz] = P(cx, cz);
    const gr = g.createRadialGradient(px, pz, 0, px, pz, r * s * 1.4);
    gr.addColorStop(0, `rgba(96,150,80,${Math.min(0.55, hh * 0.18)})`);
    gr.addColorStop(1, 'rgba(96,150,80,0)');
    g.fillStyle = gr;
    g.beginPath(); g.arc(px, pz, r * s * 1.4, 0, Math.PI * 2); g.fill();
  }
  // 海と砂浜
  
  g.beginPath();
  for (let x = W.x0 - 2; x <= W.x1 + 2; x += 0.3) { const [px, pz] = P(x, coastZ(x)); x === W.x0 - 2 ? g.moveTo(px, pz) : g.lineTo(px, pz); }
  g.lineTo(w + 10, h + 10); g.lineTo(-10, h + 10); g.closePath();
  g.fillStyle = '#8fcbd3'; g.fill();
  g.strokeStyle = '#f3dfa6'; g.lineWidth = Math.max(2, s * 0.35); g.stroke();
  // 道路・モノレール（参考）
  g.setLineDash([s * 0.4, s * 0.35]);
  g.strokeStyle = 'rgba(110,110,110,0.55)'; g.lineWidth = Math.max(1, s * 0.12);
  for (const poly of [L.scenery.r304, L.scenery.wakamiya, L.scenery.monorail]) {
    g.beginPath(); poly.forEach(([x, z], i) => { const [px, pz] = P(x, z); i ? g.lineTo(px, pz) : g.moveTo(px, pz); }); g.stroke();
  }
  g.setLineDash([]);
}

export class MiniMap {
  constructor(canvas, L, opts = {}) {
    this.cv = canvas;
    this.L = L;
    this.big = !!opts.big;
    this.pad = opts.pad || (this.big ? 40 : 10);
    const b = L.bounds;
    this.world = { x0: b.minX - 2.2, x1: b.maxX + 2.4, z0: b.minZ - 2.2, z1: b.maxZ + 2.6 };
  }
  resize() {
    const r = this.cv.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.w = Math.max(10, r.width); this.h = Math.max(10, r.height);
    this.cv.width = Math.round(this.w * dpr); this.cv.height = Math.round(this.h * dpr);
    this.dpr = dpr;
    const W = this.world;
    const sx = (this.w - this.pad * 2) / (W.x1 - W.x0), sz = (this.h - this.pad * 2) / (W.z1 - W.z0);
    this.fit = Math.min(sx, sz);
    this.place();
  }
  // 全体（zoom 1）を基準に、見ている中心と倍率から位置を決める
  place() {
    const W = this.world, c = this.look, mx = (W.x0 + W.x1) / 2, mz = (W.z0 + W.z1) / 2;
    if (c) {
      c.k = Math.max(1, Math.min(8, c.k));
      const free = (len, view) => Math.max(0, (len - view) / 2 + (c.k > 1 ? view * 0.25 : 0)); // 端のマスも画面の中ほどまで寄せられる
      const rx = free(W.x1 - W.x0, this.w / (this.fit * c.k)), rz = free(W.z1 - W.z0, this.h / (this.fit * c.k));
      c.x = Math.max(mx - rx, Math.min(mx + rx, c.x)); c.z = Math.max(mz - rz, Math.min(mz + rz, c.z));
    }
    this.s = this.fit * (c ? c.k : 1);
    this.ox = this.w / 2 - (c ? c.x : mx) * this.s; this.oz = this.h / 2 - (c ? c.z : mz) * this.s;
  }
  // つかんで動かす・拡大縮小（2D地図の自由閲覧）。変わったら onChange(見回しているか) を呼ぶ
  enablePan(onChange) {
    const cv = this.cv, ptr = new Map(), W = this.world;
    let last = null;
    const start = () => { if (!this.look) this.look = { k: 1, x: (W.x0 + W.x1) / 2, z: (W.z0 + W.z1) / 2 }; };
    const mid = () => { const l = [...ptr.values()]; return l.length > 1 ? { x: (l[0].x + l[1].x) / 2, y: (l[0].y + l[1].y) / 2, d: Math.hypot(l[0].x - l[1].x, l[0].y - l[1].y) || 1 } : l.length ? { x: l[0].x, y: l[0].y, d: 0 } : null; };
    this.zoomAt = (k, sx, sy) => { start(); const c = this.look, x = (sx - this.ox) / this.s, z = (sy - this.oz) / this.s; c.k = Math.max(1, Math.min(8, c.k * k)); const s = this.fit * c.k; c.x = x + (this.w / 2 - sx) / s; c.z = z + (this.h / 2 - sy) / s; this.place(); onChange(true); };
    this.panBy = (dx, dy) => { start(); this.look.x -= dx / this.s; this.look.z -= dy / this.s; this.place(); onChange(true); };
    this.home = () => { this.look = null; this.place(); onChange(false); };
    const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const ev = {
      pointerdown: (e) => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, pos(e)); last = mid(); },
      pointermove: (e) => { if (!ptr.has(e.pointerId)) return; ptr.set(e.pointerId, pos(e)); const q = mid(); if (last && q) { if (q.d && last.d) this.zoomAt(q.d / last.d, q.x, q.y); if (q.x !== last.x || q.y !== last.y) this.panBy(q.x - last.x, q.y - last.y); } last = q; },
      pointerup: (e) => { ptr.delete(e.pointerId); last = mid(); }, pointercancel: (e) => { ptr.delete(e.pointerId); last = mid(); },
      wheel: (e) => { e.preventDefault(); const p = pos(e); this.zoomAt(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * (e.ctrlKey ? 0.01 : 0.004)), p.x, p.y); }
    };
    for (const k in ev) cv.addEventListener(k, ev[k], { passive: false });
    this.offPan = () => { for (const k in ev) cv.removeEventListener(k, ev[k]); };
  }
  P(x, z) { return [this.ox + x * this.s, this.oz + z * this.s]; }

  draw(state, view) {
    if (!this.w) this.resize();
    if (!(this.s > 0)) return; // 非表示のキャンバスには描かない
    const g = this.cv.getContext('2d');
    const L = this.L, s = this.s;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.clearRect(0, 0, this.w, this.h);
    drawLand(g, L, (x, z) => this.P(x, z), s, this.w, this.h, this.world);
    // 経路（地域色）
    const curFork = {};
    const me = state && state.players ? state.players.find((p) => p.id === state.currentId) : null;
    for (const e of L.edges) {
      const z = L.byId.get(e.from).zone;
      g.strokeStyle = '#ffffff';
      g.lineWidth = Math.max(3, s * 0.55);
      g.lineCap = 'round';
      g.beginPath();
      for (let i = 0; i <= 12; i++) { const p = e.at(i / 12); const [px, pz] = this.P(p.x, p.z); i ? g.lineTo(px, pz) : g.moveTo(px, pz); }
      g.stroke();
      g.strokeStyle = ZONE_COLOR[z];
      g.lineWidth = Math.max(2, s * 0.32);
      g.stroke();
    }
    // 選択済みの分岐を強調
    if (me && me.forkChoices) {
      for (const [from, to] of Object.entries(me.forkChoices)) {
        const e = L.edge(from, to);
        if (!e) continue;
        g.strokeStyle = me.color; g.lineWidth = Math.max(3, s * 0.42);
        g.beginPath();
        for (let i = 0; i <= 12; i++) { const p = e.at(i / 12); const [px, pz] = this.P(p.x, p.z); i ? g.lineTo(px, pz) : g.moveTo(px, pz); }
        g.stroke();
      }
    }
    // マス
    for (const t of L.tiles) {
      const [px, pz] = this.P(t.anchor.x, t.anchor.z);
      const ev = t.event;
      const special = ev.stop || ev.type === 'start', st = TILE_STYLE[tileStyleKey(ev)] || TILE_STYLE.moneyPlus;
      const r = t.visualScale ? Math.max(4, s * RIBBON_W / 2 * t.visualScale * 0.9) : special ? Math.max(4, s * 0.42) : Math.max(2, s * (this.big ? 0.3 : 0.2));
      g.fillStyle = this.big || special ? st.fill : '#ffffff'; // 大きい地図は、盤面と同じ色で種類がわかる
      g.strokeStyle = special ? st.border || '#1f4d2b' : this.big ? '#4b4030' : ZONE_COLOR[t.zone];
      g.lineWidth = special ? 2 : 1.2;
      g.beginPath(); g.arc(px, pz, r, 0, Math.PI * 2); g.fill(); g.stroke();
    }
    // カメラの視野
    if (view && view.length === 4) {
      g.beginPath();
      view.forEach((p, i) => { const [px, pz] = this.P(p.x, p.z); i ? g.lineTo(px, pz) : g.moveTo(px, pz); });
      g.closePath();
      g.fillStyle = 'rgba(255,255,255,0.18)'; g.fill();
      g.strokeStyle = 'rgba(30,60,40,0.85)'; g.lineWidth = 1.5; g.stroke();
    }
    // プレイヤー
    if (state && state.players) {
      const groups = {};
      state.players.forEach((p) => { (groups[p.tileId] = groups[p.tileId] || []).push(p); });
      for (const [tid, list] of Object.entries(groups)) {
        const t = L.byId.get(tid);
        if (!t) continue;
        list.forEach((p, k) => {
          const [px0, pz0] = this.P(t.anchor.x, t.anchor.z);
          const many = list.length > 8, inner = many ? Math.floor(list.length / 3) : 0, out = !many || k >= inner; // 9人以上は、内側と外側の二重の輪
          const a = (out ? (k - inner) / (list.length - inner) : k / inner) * Math.PI * 2;
          const off = list.length > 1 ? Math.max(4, s * 0.35) * (many ? (out ? Math.max(2, (list.length - inner) * 0.2) : 0.85) : 1) : 0;
          const px = px0 + Math.cos(a) * off, pz = pz0 + Math.sin(a) * off;
          const cur = state.currentId === p.id;
          const r = (cur ? 1.5 : 1) * Math.max(4, s * (this.big ? 0.42 : 0.3));
          if (cur) { g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(px, pz, r + 4, 0, Math.PI * 2); g.fill(); }
          g.fillStyle = p.color; g.strokeStyle = '#1b1b1b'; g.lineWidth = 2;
          g.beginPath(); g.arc(px, pz, r, 0, Math.PI * 2); g.fill(); g.stroke();
          if (this.big) {
            g.fillStyle = '#1b1b1b'; g.font = `800 ${Math.max(10, r * 1.1)}px "M PLUS Rounded 1c", sans-serif`;
            g.fillText(Array.from(p.name)[0] || '?', px, pz + 0.5);
          }
        });
      }
    }
    // 方位
    const nx = this.w - (this.big ? 34 : 16), nz = this.big ? 34 : 16;
    g.fillStyle = '#1f4d2b'; g.font = `800 ${this.big ? 16 : 11}px sans-serif`; g.textAlign = 'center';
    g.beginPath(); g.moveTo(nx, nz - (this.big ? 14 : 9)); g.lineTo(nx + (this.big ? 7 : 5), nz + 2); g.lineTo(nx - (this.big ? 7 : 5), nz + 2); g.closePath(); g.fill();
    g.fillText('N', nx, nz + (this.big ? 14 : 10));
  }
}
