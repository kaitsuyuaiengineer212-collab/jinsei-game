/*
 * 2D全体地図（ミニマップ／ポップアップ／WebGLなしの退避表示）。
 * 3Dと同じ盤面データ（アンカー・辺の曲線）から描く。北が上（Z+＝南＝下）。
 */
import { HILLS, coastZ, ZONE_COLOR, ROADS, MONORAIL } from './layout.js';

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
    this.s = Math.min(sx, sz);
    this.ox = (this.w - (W.x1 - W.x0) * this.s) / 2 - W.x0 * this.s;
    this.oz = (this.h - (W.z1 - W.z0) * this.s) / 2 - W.z0 * this.s;
  }
  P(x, z) { return [this.ox + x * this.s, this.oz + z * this.s]; }

  draw(state, view) {
    if (!this.w) this.resize();
    if (!(this.s > 0)) return; // 非表示のキャンバスには描かない
    const g = this.cv.getContext('2d');
    const L = this.L, s = this.s;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.clearRect(0, 0, this.w, this.h);
    // 陸
    g.fillStyle = '#dcebc9';
    g.fillRect(0, 0, this.w, this.h);
    // 丘
    for (const [cx, cz, r, hh] of HILLS) {
      const [px, pz] = this.P(cx, cz);
      const gr = g.createRadialGradient(px, pz, 0, px, pz, r * s * 1.4);
      gr.addColorStop(0, `rgba(96,150,80,${Math.min(0.55, hh * 0.18)})`);
      gr.addColorStop(1, 'rgba(96,150,80,0)');
      g.fillStyle = gr;
      g.beginPath(); g.arc(px, pz, r * s * 1.4, 0, Math.PI * 2); g.fill();
    }
    // 海と砂浜
    const W = this.world;
    g.beginPath();
    for (let x = W.x0 - 2; x <= W.x1 + 2; x += 0.3) { const [px, pz] = this.P(x, coastZ(x)); x === W.x0 - 2 ? g.moveTo(px, pz) : g.lineTo(px, pz); }
    g.lineTo(this.w + 10, this.h + 10); g.lineTo(-10, this.h + 10); g.closePath();
    g.fillStyle = '#8fcbd3'; g.fill();
    g.strokeStyle = '#f3dfa6'; g.lineWidth = Math.max(2, s * 0.35); g.stroke();
    // 道路・モノレール（参考）
    g.setLineDash([s * 0.4, s * 0.35]);
    g.strokeStyle = 'rgba(110,110,110,0.55)'; g.lineWidth = Math.max(1, s * 0.12);
    for (const poly of [ROADS.r304, ROADS.wakamiya, MONORAIL]) {
      g.beginPath(); poly.forEach(([x, z], i) => { const [px, pz] = this.P(x, z); i ? g.lineTo(px, pz) : g.moveTo(px, pz); }); g.stroke();
    }
    g.setLineDash([]);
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
      const special = ev.stop || ev.type === 'start';
      const r = special ? Math.max(4, s * 0.42) : Math.max(2, s * 0.2);
      g.fillStyle = special ? '#ffd86b' : '#ffffff';
      g.strokeStyle = special ? '#1f4d2b' : ZONE_COLOR[t.zone];
      g.lineWidth = special ? 2 : 1.2;
      g.beginPath(); g.arc(px, pz, r, 0, Math.PI * 2); g.fill(); g.stroke();
      if (this.big) {
        g.fillStyle = '#1f2a24';
        g.font = `800 ${Math.max(9, s * 0.36)}px "M PLUS Rounded 1c", sans-serif`;
        g.textAlign = 'center'; g.textBaseline = 'middle';
        if (special) g.fillText(t.id.slice(1), px, pz + 0.5);
        else { g.fillStyle = 'rgba(31,42,36,0.8)'; g.fillText(t.id.slice(1), px + r + s * 0.25, pz - r - s * 0.1); }
      }
    }
    // 大きい地図：地名・施設
    if (this.big) {
      g.textAlign = 'center'; g.textBaseline = 'middle';
      const zoneLabelPos = {};
      for (const t of L.tiles) { const a = zoneLabelPos[t.zone] || (zoneLabelPos[t.zone] = [0, 0, 0]); a[0] += t.anchor.x; a[1] += t.anchor.z; a[2]++; }
      const zl = Object.fromEntries((L.def.zones || []).map((z) => [z.id, z.label + '（' + z.season + '）']));
      const off = { west: [-2.6, -0.4], tebiro: [-3.2, 0], ofuna: [0, -2.4], kitakamakura: [2.6, 0], yama: [0.4, -0.2], coastwest: [-2.6, 0.4], shichiri: [0, -2.2], central: [2.8, 0] };
      for (const [z, [sx, sz, n]] of Object.entries(zoneLabelPos)) {
        const [px, pz] = this.P(sx / n + (off[z] || [0, 0])[0], sz / n + (off[z] || [0, 0])[1]);
        g.font = `800 ${Math.max(12, s * 0.62)}px "M PLUS Rounded 1c", sans-serif`;
        const w = g.measureText(zl[z]).width + 14;
        g.fillStyle = 'rgba(255,253,245,0.88)'; roundRect(g, px - w / 2, pz - s * 0.45, w, s * 0.9, 6); g.fill();
        g.fillStyle = ZONE_COLOR[z]; g.fillText(zl[z], px, pz);
      }
      g.font = `700 ${Math.max(10, s * 0.4)}px "M PLUS Rounded 1c", sans-serif`;
      for (const t of L.tiles) {
        if (!t.landmarkMotifs.length) continue;
        const [px, pz] = this.P(t.anchor.x, t.anchor.z);
        const name = t.landmarkMotifs[0].replace(/（.*?）/g, '');
        g.fillStyle = 'rgba(40,40,40,0.75)';
        g.fillText('◆' + name, px, pz + s * 0.75);
      }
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
          const a = (k / list.length) * Math.PI * 2;
          const off = list.length > 1 ? Math.max(4, s * 0.35) : 0;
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
function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
