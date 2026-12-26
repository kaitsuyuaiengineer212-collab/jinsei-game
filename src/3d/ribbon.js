/*
 * 連続したリボン状のマス。
 *   ・下地：辺ごとに1本の連続した帯（断面に丸みのある縁）。分岐・合流は丸い台座。
 *   ・マス面：曲線に沿って曲がる帯に、角丸パネル＋文字を1枚のテクスチャとして貼る
 *     （文字はマスの形と一緒に曲がるので、カーブでも枠からはみ出さない）
 *   ・カメラから逆さに見えるマスはテクスチャを180°回して読めるようにする
 */
import * as THREE from 'three';
import { RIBBON_W, PLATE_TOP, TILE_STYLE, TILE_ICON, tileStyleKey, tileAmount } from './layout.js';

const PX = 300 / RIBBON_W;          // テクスチャの解像度（ワールド1単位あたりのピクセル）
const UNDER_TOP = PLATE_TOP - 0.012; // 下地の上面
const UNDER_W = RIBBON_W + 0.16;

// ---------- 幾何 ----------
// 中心線の点列（弧長つき）
function withArc(pts) {
  let s = 0;
  return pts.map((p, i) => {
    if (i) s += Math.hypot(p.x - pts[i - 1].x, p.z - pts[i - 1].z);
    return { x: p.x, y: p.y, z: p.z, s };
  });
}
function frames(pts) {
  const n = pts.length;
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let dx = b.x - a.x, dz = b.z - a.z;
    const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
    return { rx: -dz, rz: dx }; // 進行方向の右手（X+東 Z+南）
  });
}
// 断面プロファイル [横オフセット, 高さ] を中心線に沿って押し出す（インデックス付き＝なめらかな法線）
function profileStrip(pts, profile, yBase) {
  const F = frames(pts);
  const pos = [], idx = [];
  const m = profile.length;
  pts.forEach((p, i) => {
    for (const [o, h] of profile) pos.push(p.x + F[i].rx * o, p.y + yBase + h, p.z + F[i].rz * o);
  });
  for (let i = 0; i < pts.length - 1; i++) {
    for (let k = 0; k < m - 1; k++) {
      const a = i * m + k, b = a + 1, c = a + m, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
// マス面：UVつきの平らな帯（u=左→右, v=後→前）
function topStrip(pts, width, y) {
  const P = withArc(pts), F = frames(P);
  const Ls = P[P.length - 1].s || 1;
  const pos = [], uv = [], idx = [];
  P.forEach((p, i) => {
    for (const k of [0, 1]) {
      const o = (k - 0.5) * width;
      pos.push(p.x + F[i].rx * o, p.y + y, p.z + F[i].rz * o);
      uv.push(k, p.s / Ls);
    }
  });
  for (let i = 0; i < P.length - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  // 左右の縁の長さ（急カーブの判定用）
  let lenL = 0, lenR = 0;
  for (let i = 1; i < P.length; i++) {
    const a = (i - 1) * 6, b = i * 6;
    lenL += Math.hypot(pos[b] - pos[a], pos[b + 2] - pos[a + 2]);
    lenR += Math.hypot(pos[b + 3] - pos[a + 3], pos[b + 5] - pos[a + 5]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const mid = P[Math.floor(P.length / 2)], fm = F[Math.floor(P.length / 2)];
  return { geo: g, len: Ls, lenL, lenR, mid, fwd: { x: fm.rz, z: -fm.rx } };
}
// 丸い台座（縁に丸み）
function roundPlinth(c, r, yTop, depth) {
  const pr = [
    new THREE.Vector2(0, 0), new THREE.Vector2(r - 0.03, 0), new THREE.Vector2(r - 0.008, -0.006),
    new THREE.Vector2(r, -0.02), new THREE.Vector2(r + 0.012, -depth * 0.55), new THREE.Vector2(r + 0.03, -depth)
  ];
  const g = new THREE.LatheGeometry(pr, 56);
  g.translate(c.x, c.y + yTop, c.z);
  return g;
}

// 辺 e の弧長割合 f0..f1 区間の点列
function sampleEdge(e, f0, f1, n = 18) {
  const pts = [];
  for (let i = 0; i <= n; i++) pts.push(e.atF(f0 + (f1 - f0) * (i / n)));
  return pts;
}

// ---------- テクスチャ ----------
const FONT = '"M PLUS Rounded 1c", "Hiragino Maru Gothic ProN", "Hiragino Sans", "Noto Sans JP", sans-serif';
function setFont(ctx, size, weight = 800) { ctx.font = `${weight} ${Math.round(size)}px ${FONT}`; }
// 幅と高さの両方に収まるフォントサイズ
function fitSize(ctx, lines, maxW, maxSize, minSize = 12) {
  let s = maxSize;
  for (; s > minSize; s -= 1) {
    setFont(ctx, s);
    if (lines.every((l) => ctx.measureText(l).width <= maxW)) break;
  }
  return s;
}
function splitTitle(t) {
  if (t.length <= 5) return [t];
  const mid = Math.ceil(t.length / 2);
  for (let d = 0; d <= 3; d++) {
    for (const k of [mid + d, mid - d]) if (k > 1 && k < t.length - 1 && /[のでをにとへ・]/.test(t[k - 1])) return [t.slice(0, k), t.slice(k)];
  }
  return [t.slice(0, mid), t.slice(mid)];
}
function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function shade(hex, k) {
  const c = new THREE.Color(hex);
  const hsl = {}; c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l + k)));
  return '#' + c.getHexString();
}
// 中身（番号・アイコン・名前・金額）を矩形 box に収めて描く
function drawContent(ctx, tile, st, box, compact) {
  const ev = tile.event;
  const { x, y, w, h } = box;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const amt = tileAmount(ev);
  const lines = splitTitle(ev.title);
  // 縦の配分（短いマスはアイコンを番号の横に寄せる）
  const rowH = h * (compact ? 0.2 : 0.27);
  const pillH = Math.min(h * 0.2, w * 0.24);
  const titleH = h - rowH - pillH - h * 0.06;
  // 上段：番号＋アイコン
  const num = tile.id.slice(1);
  ctx.fillStyle = st.ink;
  ctx.globalAlpha = 0.7;
  setFont(ctx, Math.min(rowH * 0.62, w * 0.16));
  ctx.textAlign = 'left';
  ctx.fillText(num, x + 2, y + rowH * 0.42);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'center';
  if (window.JGIcons) window.JGIcons.draw(ctx, TILE_ICON[ev.type] || 'star', x + w / 2, y + rowH * 0.5, Math.min(rowH, w * 0.34), st.ink);
  // タイトル（1〜2行、幅と高さに収める）
  const perLine = titleH / lines.length;
  const fs = Math.min(fitSize(ctx, lines, w - 4, perLine * 0.82), perLine * 0.82);
  setFont(ctx, fs);
  ctx.fillStyle = st.ink;
  const ty = y + rowH + titleH / 2 - ((lines.length - 1) * perLine * 0.92) / 2 + h * 0.02;
  lines.forEach((l, i) => ctx.fillText(l, x + w / 2, ty + i * perLine * 0.92));
  // 金額の札
  const plus = ev.type === 'money' ? ev.delta >= 0 : null;
  const pill = ev.stop ? '#c0392b' : plus === true ? '#1d7a3e' : plus === false ? '#b3321f' : 'rgba(0,0,0,0.5)';
  const ps = fitSize(ctx, [amt], w - pillH - 8, pillH * 0.66);
  setFont(ctx, ps);
  const tw = Math.min(w, ctx.measureText(amt).width + pillH * 0.9);
  const py = y + h - pillH;
  ctx.fillStyle = pill;
  roundRect(ctx, x + w / 2 - tw / 2, py, tw, pillH, pillH / 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.fillText(amt, x + w / 2, py + pillH / 2 + 1);
}
// パネルの地（角丸・やわらかい立体感）
function drawPanel(ctx, x, y, w, h, r, st) {
  ctx.save();
  // 外側の落ち影
  ctx.shadowColor = 'rgba(60,45,20,0.28)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
  roundRect(ctx, x, y, w, h, r);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, shade(st.fill, 0.05)); g.addColorStop(1, shade(st.fill, -0.04));
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();
  // 内側の縁（ふっくら見せるハイライトと陰）
  ctx.save();
  roundRect(ctx, x + 3, y + 3, w - 6, h - 6, r - 3);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; ctx.stroke();
  roundRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r);
  ctx.strokeStyle = shade(st.fill, -0.18); ctx.lineWidth = 1.5; ctx.stroke();
  if (st.border) { roundRect(ctx, x + 7, y + 7, w - 14, h - 14, r - 6); ctx.strokeStyle = st.border; ctx.lineWidth = 6; ctx.stroke(); }
  ctx.restore();
}
function makeTex(cv, renderer) {
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer ? renderer.capabilities.getMaxAnisotropy() : 4;
  tex.center.set(0.5, 0.5);
  return tex;
}
// 帯のマス：長さ len（ワールド）に合わせたテクスチャ
function stripTexture(tile, len, renderer, withContent = true) {
  const st = TILE_STYLE[tileStyleKey(tile.event)] || TILE_STYLE.moneyPlus;
  const W = Math.round(RIBBON_W * PX), H = Math.max(160, Math.min(640, Math.round(len * PX)));
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const m = 0.03 * PX, r = 0.16 * PX;
  drawPanel(ctx, m, m, W - 2 * m, H - 2 * m, r, st);
  if (withContent) {
    const pad = 0.07 * PX;
    const bh = Math.min(H - 2 * (m + pad), (W - 2 * (m + pad)) * 1.35);
    drawContent(ctx, tile, st, { x: m + pad, y: (H - bh) / 2, w: W - 2 * (m + pad), h: bh }, bh < 220);
  }
  return makeTex(cv, renderer);
}
// 急カーブのマス用：曲げずに平らに置く文字だけのラベル
function flatLabelTexture(tile, renderer) {
  const st = TILE_STYLE[tileStyleKey(tile.event)] || TILE_STYLE.moneyPlus;
  const S = 300;
  const cv = document.createElement('canvas');
  cv.width = S; cv.height = Math.round(S * 1.2);
  const ctx = cv.getContext('2d');
  drawContent(ctx, tile, st, { x: 6, y: 6, w: S - 12, h: cv.height - 12 }, false);
  return makeTex(cv, renderer);
}
// 丸いマス（分岐・合流・止まるマス）
function discTexture(tile, renderer) {
  const st = TILE_STYLE[tileStyleKey(tile.event)] || TILE_STYLE.moneyPlus;
  const S = 384;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const ctx = cv.getContext('2d');
  ctx.save();
  ctx.shadowColor = 'rgba(60,45,20,0.3)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 2;
  ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2 - 10, 0, Math.PI * 2);
  const g = ctx.createRadialGradient(S / 2, S * 0.4, S * 0.1, S / 2, S / 2, S / 2);
  g.addColorStop(0, shade(st.fill, 0.07)); g.addColorStop(1, shade(st.fill, -0.05));
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2 - 16, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4; ctx.stroke();
  if (st.border) { ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2 - 24, 0, Math.PI * 2); ctx.strokeStyle = st.border; ctx.lineWidth = 9; ctx.stroke(); }
  const k = S * 0.56; // 内接する正方形より少し小さく
  drawContent(ctx, tile, st, { x: (S - k) / 2, y: (S - k * 1.12) / 2, w: k, h: k * 1.12 }, false);
  return makeTex(cv, renderer);
}

export function buildRibbon(L, renderer) {
  const group = new THREE.Group();
  group.name = 'ribbon';
  const tiles = new Map();
  const flippers = [];   // 帯のマス：{tex, fwd}
  const spinners = [];   // 丸いマスのラベル：毎フレームカメラに向ける
  const flatLabels = []; // 急カーブのマスの平らなラベル
  const W = RIBBON_W;
  const underMat = new THREE.MeshStandardMaterial({ color: 0xfbf1d6, roughness: 0.85 });
  const underGeos = [];
  const hw = UNDER_W / 2;
  const PROFILE = [[-hw - 0.035, -PLATE_TOP - 0.03], [-hw - 0.012, -0.03], [-hw, -0.008], [-hw + 0.025, 0], [hw - 0.025, 0], [hw, -0.008], [hw + 0.012, -0.03], [hw + 0.035, -PLATE_TOP - 0.03]];
  // 丸いマス（分岐・合流・止まる・始点終点）の半径
  const roundR = new Map();
  for (const t of L.tiles) {
    const ni = L.prev.get(t.id).length, no = t.next.length;
    if (ni !== 1 || no !== 1 || t.event.stop) roundR.set(t.id, W * (t.event.stop || !ni || !no ? 0.74 : 0.62));
  }
  // 下地：辺ごとに連続した帯
  for (const e of L.edges) {
    const n = Math.max(16, Math.ceil(e.arc / 0.06));
    const pts = sampleEdge(e, 0, 1, n);
    // 丸いマスの下では、坂でも帯が台座より上に出ないようにする（文字を隠さない）
    for (const id of [e.from, e.to]) {
      const r = roundR.get(id), c = L.tilePos(id);
      if (r) for (const p of pts) { const d = Math.hypot(p.x - c.x, p.z - c.z), k = Math.max(0, Math.min(1, (d - r - 0.1) / 0.45)); if (p.y > c.y - 0.012) p.y = c.y - 0.012 + (p.y - c.y + 0.012) * k; }
    }
    underGeos.push(profileStrip(pts, PROFILE, UNDER_TOP));
  }
  for (const t of L.tiles) {
    const ins = L.prev.get(t.id).map((p) => L.edge(p, t.id));
    const outs = t.next.map((n) => L.edge(t.id, n));
    const ev = t.event;
    const st = TILE_STYLE[tileStyleKey(ev)] || TILE_STYLE.moneyPlus;
    const tg = new THREE.Group();
    tg.name = t.id;
    const c = L.tilePos(t.id);
    if (!roundR.has(t.id)) {
      // 前後の半辺をつないだ1枚の曲がった帯。隣が丸いマスなら、その縁まで伸ばす／縮める
      const ei = ins[0], eo = outs[0];
      const rp = roundR.get(ei.from), rn = roundR.get(eo.to);
      const f0 = rp ? Math.min(0.85, (rp + 0.05) / ei.arc) : 0.5;
      const f1 = rn ? Math.max(0.15, 1 - (rn + 0.05) / eo.arc) : 0.5;
      const pts = sampleEdge(ei, f0, 1, 14).concat(sampleEdge(eo, 0, f1, 14).slice(1));
      const { geo, len, lenL, lenR, mid, fwd } = topStrip(pts, W, PLATE_TOP);
      // 内側の縁が外側の6割未満の急カーブは、文字を曲げずに平らなラベルにする
      const bent = Math.min(lenL, lenR) / Math.max(lenL, lenR) < 0.6;
      const tex = stripTexture(t, len, renderer, !bent);
      const mat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.5, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -1 });
      const m = new THREE.Mesh(geo, mat);
      m.receiveShadow = true;
      tg.add(m);
      if (!bent) flippers.push({ tex, fwd: L.tangent.get(t.id), flip: false });
      else {
        const lt = flatLabelTexture(t, renderer);
        const sz = Math.min(W * 0.66, len * 0.62);
        const lab = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz * 1.2), new THREE.MeshStandardMaterial({ map: lt, transparent: true, alphaTest: 0.2, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -3, depthWrite: false }));
        lab.rotation.order = 'YXZ';
        lab.rotation.x = -Math.PI / 2;
        lab.rotation.y = Math.atan2(-fwd.x, -fwd.z);
        // 帯の中心線の中点から、外側（広い側）へ少し寄せる
        const side = lenL > lenR ? -1 : 1;
        const rx = -fwd.z, rz = fwd.x;
        lab.position.set(mid.x + rx * side * W * 0.06, mid.y + PLATE_TOP + 0.005, mid.z + rz * side * W * 0.06);
        lab.renderOrder = 2;
        tg.add(lab);
        flatLabels.push({ mesh: lab, fwd, base: lab.rotation.y, flip: false });
      }
      tg.userData = { mat };
    } else {
      // 丸い台座＋カメラに向くラベル
      const R = roundR.get(t.id);
      underGeos.push(roundPlinth(c, R + 0.08, UNDER_TOP, PLATE_TOP + 0.03));
      const tex = discTexture(t, renderer);
      const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.4, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2 });
      const disc = new THREE.Mesh(new THREE.CircleGeometry(R, 64), mat);
      disc.rotation.order = 'YXZ';
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(c.x, c.y + PLATE_TOP + 0.004, c.z);
      disc.receiveShadow = true;
      tg.add(disc);
      spinners.push(disc);
      tg.userData = { mat };
    }
    tiles.set(t.id, tg);
    group.add(tg);
  }
  const under = new THREE.Mesh(mergeIndexed(underGeos), underMat);
  under.receiveShadow = true;
  group.add(under);

  return {
    group, tiles,
    // カメラの水平の向き（fx, fz）に合わせてラベルを読める向きにする
    orient(fx, fz) {
      const yaw = Math.atan2(-fx, -fz);
      for (const d of spinners) d.rotation.y = yaw;
      for (const f of flatLabels) {
        const dot = f.fwd.x * fx + f.fwd.z * fz;
        if (!f.flip && dot < -0.2) { f.flip = true; f.mesh.rotation.y = f.base + Math.PI; }
        else if (f.flip && dot > 0.2) { f.flip = false; f.mesh.rotation.y = f.base; }
      }
      for (const f of flippers) {
        const dot = f.fwd.x * fx + f.fwd.z * fz;
        if (!f.flip && dot < -0.2) { f.flip = true; f.tex.rotation = Math.PI; }
        else if (f.flip && dot > 0.2) { f.flip = false; f.tex.rotation = 0; }
      }
    }
  };
}

function mergeIndexed(geos) {
  let nv = 0, ni = 0;
  for (const g of geos) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), idx = new Uint32Array(ni);
  let ov = 0, oi = 0;
  for (const g of geos) {
    if (!g.attributes.normal) g.computeVertexNormals();
    pos.set(g.attributes.position.array, ov * 3);
    nor.set(g.attributes.normal.array, ov * 3);
    const cnt = g.attributes.position.count;
    if (g.index) { const a = g.index.array; for (let i = 0; i < a.length; i++) idx[oi + i] = a[i] + ov; oi += a.length; }
    else { for (let i = 0; i < cnt; i++) idx[oi + i] = ov + i; oi += cnt; }
    ov += cnt;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}
