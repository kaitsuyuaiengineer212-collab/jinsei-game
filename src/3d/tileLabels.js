/*
 * マスの文字（アイコン・名前・金額）。マスの番号は内部だけで使い、盤面には書かない。
 *   ・盤面の形とは切り離し、変形しない正方形のラベルとして描く。大きさは全マス共通（ワールド寸法で固定）
 *   ・全マス分を1枚の画像にまとめ、1回の描画で済ませる
 *   ・Webフォントが後から読めたときは、描き直す
 */
import * as THREE from 'three';
import { TILE_STYLE, tileIcon, tileStyleKey, tileAmount, currencyOf } from './layout.js';

// 文字の大きさの共通ルール（ワールド単位。帯の幅 1.02 に合わせる）
export const LABEL = {
  size: 0.95,    // ラベルの一辺
  title: 0.181,  // 名前 800
  amount: 0.188, // 金額・給料・STOP 800
  icon: 0.222,
  line: 1.05,    // 行の高さ
  pillH: 0.21, pillPad: 0.056
};
const CELL = 304, PX = CELL / LABEL.size; // 1ラベルの画素数
const FAMILY = '"M PLUS Rounded 1c"', FALLBACK = '"Hiragino Maru Gothic ProN", "Hiragino Sans", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif';
const font = (size, w) => `${w} ${(size * PX).toFixed(1)}px ${FAMILY}, ${FALLBACK}`;

// 改行：1行5文字まで。助詞のあとで切り、長い名前だけ表示用に短くする（イベント本体の名前は変えない）
const LINES = {
  '地域フリーマーケット': ['地域の', 'フリマ'], '将来の仕事を決める': ['仕事を', '決める'], '将来の仕事を選ぶ': ['仕事を', '選ぶ'], 'ちょっとした贈り物': ['ちょっと', 'した贈り物'],
  '海辺のワークショップ': ['海辺の', 'ワーク', 'ショップ'], '技能を磨く': ['技能を', '磨く'], 'まちを歩く': ['まちを', '歩く'], '生活道具の故障': ['生活道具', 'の故障'], '新しい技能': ['新しい', '技能'],
  '駅周辺で買い物': ['駅周辺で', '買い物'], '地域サービス': ['地域', 'サービス'], '西鎌倉駅から出発': ['西鎌倉駅', 'から出発'], '丘を下る給料日': ['丘を下る', '給料日'], '地域コース合流': ['地域コース', '合流'], '二度目の住まい点検': ['二度目の', '住まい点検'],
  'まちづくり株': ['まち', 'づくり株'], '株の追加取引': ['株の', '追加取引'], '車のトラブル': ['車の', 'トラブル'], '住まいの備え': ['住まいの', '備え'], 'もしもの備え': ['もしもの', '備え'],
  '新しい出会い': ['新しい', '出会い'], 'ふたりの時間': ['ふたりの', '時間'], '人生の約束': ['人生の', '約束'], '家族の時間': ['家族の', '時間']
};
const NO_HEAD = 'ーっゃゅょッャュョ、。）」';
export function titleLines(t) {
  if (LINES[t]) return LINES[t];
  if (t.length <= 5 && !/[のをに].{2,}$/.test(t.slice(1))) return [t];
  let best = null;
  for (let k = 1; k < t.length; k++) {
    const a = t.slice(0, k), b = t.slice(k);
    if (NO_HEAD.includes(b[0])) continue;
    const over = Math.max(0, a.length - 5) + Math.max(0, b.length - 5);
    const cost = over * 20 + Math.abs(a.length - b.length) + (/[のをにとへ・]$/.test(a) ? 0 : /^[のをに]/.test(b) ? 3 : 6) + (b.length < 2 ? 6 : 0);
    if (!best || cost < best.cost) best = { cost, l: [a, b] };
  }
  return best ? best.l : [t];
}
export const amountText = (ev, cur = currencyOf(null)) => (ev.type === 'training' ? (ev.cost ? cur.signed(-ev.cost) : '研修') : tileAmount(ev, cur));

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
const pillColor = (ev) => (ev.stop ? '#b62f22' : ev.type === 'money' ? (ev.delta >= 0 ? '#14693a' : '#b0301c') : ev.type === 'pay' ? '#14693a' : '#3b4650');

function drawLabel(ctx, ox, oy, tile, cur) {
  const ev = tile.event, st = TILE_STYLE[tileStyleKey(ev)] || TILE_STYLE.moneyPlus, S = CELL, cx = ox + S / 2;
  // 増える額と減る額の両方があるマスは、札を上下2枚に分けて、ほかのマスと同じ文字の大きさにする
  const amt = amountText(ev, cur), pair = ev.type === 'chance' && amt.includes(' / ') ? amt.split(' / ') : null;
  const lines = ev.short || titleLines(ev.title), lh = LABEL.title * LABEL.line * PX * (lines.length > 2 || pair ? 0.95 : 1), th = lines.length * lh, pill = LABEL.pillH * PX * (pair ? 0.93 : 1), icon = LABEL.icon * PX * (pair ? 0.76 : 1);
  const gap = lines.length > 2 || pair ? 0.006 * PX : 0.026 * PX, body = icon + th + (pair ? pill * 2 + gap : pill) + gap * 2;
  // 3行の名前は枠より背が高くなるので、隣のラベルへはみ出さないよう全体を少しだけ縮める
  const fit = Math.min(1, (S * 0.97) / body);
  ctx.save(); ctx.translate(cx, oy + S / 2); ctx.scale(fit, fit); ctx.translate(-cx, -(oy + S / 2));
  let y = oy + (S - body) / 2;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = st.ink;
  if (typeof window !== 'undefined' && window.JGIcons) window.JGIcons.draw(ctx, tileIcon(ev), cx, y + icon / 2, icon, st.ink);
  y += icon + gap;
  // 名前
  ctx.textAlign = 'center';
  ctx.font = font(LABEL.title, 800);
  let over = 0;
  for (const [i, l] of lines.entries()) { ctx.fillText(l, cx, y + lh * (i + 0.5) + 1); over = Math.max(over, ctx.measureText(l).width - S); }
  y += th + gap;
  // 金額の札
  const pad = LABEL.pillPad * 2 * PX;
  const plate = (txt, color, top) => {
    ctx.font = font(LABEL.amount, 800);
    let tw = ctx.measureText(txt).width;
    if (tw + pad > S * 0.96) { ctx.font = font(LABEL.amount * (S * 0.96 - pad) / tw, 800); tw = ctx.measureText(txt).width; }
    ctx.fillStyle = color;
    roundRect(ctx, cx - (tw + pad) / 2, top, tw + pad, pill, pill * 0.3); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillText(txt, cx, top + pill / 2 + 2);
    return tw + pad;
  };
  const w = pair ? Math.max(plate(pair[0], '#14693a', y), plate(pair[1], '#b0301c', y + pill + gap)) : plate(amt, ev.stop ? pillColor(ev) : st.pill || pillColor(ev), y);
  ctx.restore();
  return Math.max(over, w - S);
}

const NEAR = Math.PI / 4 + 0.2; // これ以上傾いたら90°回す（行き来でちらつかないよう、少し余裕を持たせる）
const wrap = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

/* spots: [{tile, pos:{x,y,z}, fwd:{x,z}, slope, free}]  free＝丸いマス（いつもカメラを向く） */
export function buildLabels(spots, renderer, cur) {
  const n = spots.length, cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols), cv = document.createElement('canvas');
  cv.width = cols * CELL; cv.height = rows * CELL;
  const ctx = cv.getContext('2d');
  const info = { overflow: [], webfont: false, count: n };
  const paint = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    info.overflow = [];
    spots.forEach((s, i) => { if (drawLabel(ctx, (i % cols) * CELL, Math.floor(i / cols) * CELL, s.tile, cur) > 0) info.overflow.push(s.tile.id); });
  };
  paint();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer ? renderer.capabilities.getMaxAnisotropy() : 4;
  tex.premultiplyAlpha = true;
  let alive = true;
  if (document.fonts && document.fonts.load) {
    const text = [...new Set(spots.map((s) => s.tile.event.title + (s.tile.event.short || titleLines(s.tile.event.title)).join('') + amountText(s.tile.event, cur)).join(''))].join('');
    document.fonts.load(font(LABEL.title, 800), text)
      .then((r) => { if (alive && r.length) { info.webfont = true; paint(); tex.needsUpdate = true; } }).catch(() => {});
  }
  const pos = new Float32Array(n * 12), nor = new Float32Array(n * 12), uv = new Float32Array(n * 8), idx = [];
  const mk = spots.map((s, i) => {
    const c = Math.cos(Math.atan(s.slope || 0)), t = Math.sin(Math.atan(s.slope || 0));
    const u0 = (i % cols) / cols, v1 = 1 - Math.floor(i / cols) / rows, du = 1 / cols, dv = 1 / rows;
    uv.set([u0, v1 - dv, u0 + du, v1 - dv, u0 + du, v1, u0, v1], i * 8);
    idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
    const N = [-s.fwd.x * t, c, -s.fwd.z * t];
    for (let k = 0; k < 4; k++) nor.set(N, i * 12 + k * 3);
    return { s, F: [s.fwd.x * c, t, s.fwd.z * c], R: [-s.fwd.z, 0, s.fwd.x], yaw: Math.atan2(s.fwd.x, s.fwd.z), k: 0, a: null };
  });
  const place = (m, i) => { // 板の上で a だけ回した正方形（せん断なし）
    const h = LABEL.size / 2 * Math.max(1, (m.s.tile.visualScale || 1) / 1.5), c = Math.cos(m.a), t = Math.sin(m.a), { F, R, s } = m;
    [[-h, -h], [h, -h], [h, h], [-h, h]].forEach(([x, y], k) => {
      const r = x * c + y * t, f = y * c - x * t, o = i * 12 + k * 3;
      pos[o] = s.pos.x + R[0] * r + F[0] * f; pos[o + 1] = s.pos.y + R[1] * r + F[1] * f; pos[o + 2] = s.pos.z + R[2] * r + F[2] * f;
    });
  };
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, transparent: true, premultipliedAlpha: true, depthWrite: false, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  mesh.name = 'tile-labels';
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  let last = performance.now();
  return {
    mesh, info, marks: mk,
    dispose() { alive = false; },
    // カメラの水平の向きに合わせ、いちばん読みやすい90°単位の向きへ、なめらかに回す
    orient(fx, fz) {
      const cam = Math.atan2(fx, fz), now = performance.now(), dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      let moved = false;
      mk.forEach((m, i) => {
        // yaw は +Z から +X へ測るので、板の右回りとは符号が逆
        const rel = wrap(m.yaw - cam);
        let goal;
        if (m.s.free) goal = rel;
        else {
          if (m.a == null || Math.abs(wrap(rel - m.k * Math.PI / 2)) > NEAR) m.k = Math.round(rel / (Math.PI / 2));
          goal = m.k * Math.PI / 2;
        }
        const d = m.a == null ? 0 : wrap(goal - m.a);
        const a = m.a == null || m.s.free || Math.abs(d) < 0.002 ? goal : m.a + d * (1 - Math.exp(-9 * dt));
        if (m.a == null || Math.abs(wrap(a - m.a)) > 1e-4) { m.a = a; place(m, i); moved = true; }
      });
      if (moved) geo.attributes.position.needsUpdate = true;
    }
  };
}
