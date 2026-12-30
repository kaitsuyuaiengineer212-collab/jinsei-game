/*
 * スマホの全体マップ（閲覧専用。サーバーには何も送らない）
 *   ・道の形は 3D 盤面と同じ buildLayout() の XZ をそのまま使う（別のルートの写しは持たない）。北が上。
 *   ・描画と当たり判定は、同じ変換（this.k, this.ox, this.oz）だけを通す。単位は CSS px
 */
import { RIBBON_W, buildLayout, TILE_STYLE, TILE_ICON, tileIcon, tileStyleKey, tileAmount, currencyOf } from './layout.js';
import { drawLand } from './minimap.js';
import Money from '../../public/shared/money.js';

export const LEGEND = [
  ['moneyPlus', '収入'], ['moneyMinus', '出費'], ['pay', '給料'], ['card', 'カード'], ['job', '仕事'], ['fork', '分岐'], ['house', '住宅'], ['maintenance', '点検'],
  ['chance', 'チャンス'], ['treasure', 'お宝'], ['insurance', '保険'], ['accident', '備え確認'], ['stock', '株'], ['training', '研修'], ['talk', 'トーク'], ['family', '家族'],
  ['allowance', 'お小遣い'], ['duel', '対戦'], ['group', '全員参加'], ['toast', '乾杯'], ['groupToast', '全員・乾杯'], ['settle', '決算'], ['villa', '別荘'], ['sponsor', '協賛'], ['gift', 'お祝い'], ['goal', 'ゴール']
];
const NAME = Object.assign({ start: 'スタート' }, Object.fromEntries(LEGEND));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// 道のりの計算：通った道・これから通れる道と歩数
export function relations(def, me) {
  const by = new Map(def.tiles.map((t) => [t.id, t])), fork = (me && me.forkChoices) || {}, at = (me && me.tileId) || def.startTileId;
  const next = (t) => (t.next.length > 1 && fork[t.id] ? [fork[t.id]] : t.next);
  const passed = new Set(), edges = new Set();
  for (let t = by.get(def.startTileId); t && t.id !== at; ) { const n = next(t)[0]; passed.add(t.id); edges.add(t.id + '>' + n); t = by.get(n); if (passed.size > def.tiles.length) break; }
  // 通った分岐の先が決まっていないことはない（決めてから進む）ので、上の道は1本に決まる
  const steps = new Map([[at, 0]]), sure = new Set(), q = [at];
  while (q.length) { const id = q.shift(); for (const n of next(by.get(id))) if (!steps.has(n)) { steps.set(n, steps.get(id) + 1); q.push(n); } }
  // 分岐の内側かどうかは「そのマスを通らずにゴールへ行けるか」で確かめる
  const goal = def.goalTileId, avoid = (x) => { const seen = new Set([at]), s = [at]; while (s.length) { const id = s.pop(); if (id === goal) return true; for (const n of next(by.get(id))) if (n !== x && !seen.has(n)) { seen.add(n); s.push(n); } } return false; };
  for (const id of steps.keys()) if (id === at || !avoid(id)) sure.add(id);
  return { at, passed, edges, steps, sure, of: (id) => (id === at ? 'here' : passed.has(id) ? 'passed' : steps.has(id) ? (sure.has(id) ? 'ahead' : 'maybe') : 'other') };
}
// 進む順（一覧用）
export function inOrder(def) {
  const into = {}; def.tiles.forEach((t) => t.next.forEach((n) => { into[n] = (into[n] || 0) + 1; }));
  const by = new Map(def.tiles.map((t) => [t.id, t])), q = [def.startTileId], out = [];
  while (q.length) { const t = by.get(q.shift()); out.push(t); for (const n of t.next) if (!--into[n]) q.unshift(n); }
  return out;
}
const villaPrice = (x, cur) => (x.homes ? cur.fmt(Math.min(...x.homes.map((y) => y.purchase))) + 'から（' + x.homes.length + '棟）' : cur.fmt(x.purchase) + '（' + x.units + '棟）');
const rev2 = (def) => !!def.party && def.party.version >= 2;
export function timing(def, t) {
  const ev = t.event;
  if (ev.stop) return '必ず止まる';
  if (ev.type === 'start') return '';
  if (t.scope === 'roomOnce') return '最初に止まった人のときだけ';
  if (ev.type === 'allowance' || ev.type === 'settle') return '通るだけでも発生';
  return ev.timing === 'pass' || ev.type === 'pay' || ev.type === 'maintenance' || ((def.cards && def.cards.passGrantTiles) || []).includes(t.id) ? '通るだけでも発生' : '止まったら発生';
}
// マスの中身の説明。決まっていないこと（出目・株価の先行き・他人の持ち物）は書かない
export function detail(def, t, S) {
  const ev = t.event, cur = def.currency === 'USD' ? Money.usd : Money.yen, A = def.assets, me = S.me, p = S.mine, rows = [];
  const range = (a) => { const lo = Math.min(...a), hi = Math.max(...a); return lo === hi ? cur.fmt(lo) : cur.fmt(lo) + '〜' + cur.fmt(hi); };
  let text = ev.tileLabel || '', amount = '';
  switch (ev.type) {
    case 'start': text = 'ここから出発'; break;
    case 'money': {
      amount = cur.signed(ev.delta);
      const x = ev.insurance && A && A.insurance.types.find((y) => y.id === ev.insurance), st = x && me && me.assets && me.assets.insurance && me.assets.insurance.find((y) => y.id === x.id);
      if (x) rows.push(['使える保険', x.name + (st ? '（' + { active: '契約中', used: '使用済み', none: '未加入' }[st.state] + '）' : '')]); break;
    }
    case 'allowance': text = rev2(def) ? `専用のルーレットをもう一度回し、出目 × ${cur.fmt(def.party.reward.allowancePer)} を受け取る` : `出目 × ${cur.fmt(def.party.reward.allowancePer)} を受け取る`; break;
    case 'settle': text = ev.step === 'job' ? '必ず止まり、3つの候補から仕事を選ぶ' : ev.step === 'marry' ? '必ず止まり、これからの生き方を選ぶ' : '所持金と順位を確認する'; break;
    case 'duel': text = ev.three ? '2人を指名して、3人で対戦' : '1人を指名して対戦'; rows.push(['勝つと', '相手から ' + cur.fmt(def.party.reward.duel)]); break;
    case 'group': case 'groupToast': text = ev.type === 'groupToast' && !ev.game ? '全員で乾杯。飲み物は自由' : ev.game === 'talk' ? '止まった人の話を、みんなで評価する' : '全員で遊ぶ';
      if (ev.game) rows.push(['賞金', ev.game === 'reversal' ? cur.fmt(def.party.reward.reversal) : ev.game === 'talk' ? range(def.party.reward.talk.map((x) => x.amount)) : ['unique', 'minority', 'majority'].includes(ev.game) ? '勝った人全員に ' + cur.fmt(def.party.reward.shared) : cur.fmt(def.party.reward.solo)]);
      rows.push(['開催', { ACTIVE: 'いま開催中', RESOLVED: '開催済み', SKIPPED: '開催済み' }[(S.held || {})[t.id]] || 'まだ']); break;
    case 'toast': text = ev.theme === 'refill' ? '' : ev.theme === 'free' ? '飲み物は自由。パスもOK' : '乾杯のお題。飲み物は自由。パスもOK'; rows.push(['お金の増減', 'なし']); break;
    case 'gift': text = `家族を迎えるか、友人と祝う。ほかの人から ${cur.fmt(def.party.reward.gift)} ずつ受け取る`; break;
    case 'villa': text = '別荘を買うか、見送るかを選ぶ'; rows.push(...def.estate.listings.filter((x) => x.slot === 'villa').map((x) => [x.name, villaPrice(x, cur)])); break;
    case 'pay': {
      const s = p && p.job && p.job.salary; text = '職業の給料を受け取る' + (ev.review ? '。続けてキャリアの見直しができる' : '');
      if (s) rows.push(['あなたの給料', s.type === 'fixed' ? cur.fmt(s.amount) : def.estate ? cur.fmt(s.bands[0]) + '〜' + cur.fmt(s.bands[2]) : cur.list(s.bands)]);
      if (ev.villaOffer && def.estate) { const v = def.estate.listings.filter((x) => x.slot === 'villa'); text = '給料を受け取る。続けて別荘を買うか選べる'; rows.push(...v.map((x) => [x.name, villaPrice(x, cur)])); } break;
    }
    case 'chance': text = `出目${ev.threshold}以上で成功`; rows.push(['成功', cur.signed(ev.win), 'up'], ['失敗', cur.signed(-Math.abs(ev.lose)), 'down']); break;
    case 'talk': text = ev.prompt || text; break;
    case 'card': text = 'イベントカードを1枚もらう'; if (ev.cards) rows.push(['出るカード', ev.cards.map((id) => def.cards.types.find((c) => c.id === id).name).join('、')]); break;
    case 'sponsor': text = `${cur.fmt(ev.cost)}を払うとカードを1枚もらえる。見送ってもよい`; amount = cur.signed(-ev.cost); break;
    case 'job': text = '3つの候補から仕事を選ぶ'; break;
    case 'training': { const K = def.career && def.career.training; text = '研修を受けるか選ぶ'; if (K) rows.push(['費用', cur.fmt(K.cost)], ['受けると給料', cur.signed(K.raise), 'up']); break; }
    case 'fork': text = '進む道を選ぶ'; rows.push(...ev.options.map((o) => [o.label, S.chosen === o.to ? '選択済み' : ''])); break;
    case 'house': text = def.estate ? '一戸建てかマンションを買う・見送る' : '家を買うか、見送るかを選ぶ'; if (def.estate) rows.push(...def.estate.listings.filter((x) => x.slot === 'primary').map((x) => [x.name, cur.fmt(x.purchase)])); rows.push([def.estate ? '一戸建て' : '購入額', range(Object.values(def.housing.prices).flatMap((g) => Object.values(g).map((x) => x.purchase)))]); break;
    case 'maintenance': text = '家を持っている人だけが払う'; { const own = me && me.assets && me.assets.properties, cost = own ? own.reduce((a, x) => a + (x.sold ? 0 : x.maintenance), 0) : p && p.house && !p.house.sold ? p.house.maintenance : 0; if (cost) rows.push(['あなたの点検費', cur.signed(-cost), 'down']); } break;
    case 'treasure': if (A && A.treasure.secret) { text = '止まると、お宝を1個もらえる'; rows.push(['値段', 'ゴールで鑑定'], ['持てる数', '何個でも']); break; } text = '限定お宝を1個獲得'; if (A) rows.push(['ゴールでの価格', range(A.treasure.items.map((x) => x.price))], ['持てる数', '1人' + A.treasure.maxPerPlayer + '個まで']); break;
    case 'insurance': text = '加入するか選ぶ'; if (A) ev.offers.forEach((id) => { const x = A.insurance.types.find((y) => y.id === id); rows.push([x.name + '　' + cur.fmt(x.premium), x.event + 'を' + cur.fmt(x.cover) + '補償']); }); break;
    case 'accident': {
      const x = A && A.insurance.types.find((y) => y.id === ev.insurance); if (!x) break;
      text = (x.needsHouse ? '家を持っている人だけ。' : '') + `10回に${A.insurance.hitMax}回の割合で出費になる`; amount = cur.signed(-x.loss);
      const st = me && me.assets && me.assets.insurance && me.assets.insurance.find((y) => y.id === x.id); rows.push(['対応する保険', x.name + (st ? '（' + { active: '契約中', used: '使用済み', none: '未加入' }[st.state] + '）' : '')]); break;
    }
    case 'stock': text = def.assets.stock.limit === 'cash' ? (ev.update ? '株価が動いたあと、' : '') + '株数を選んで、買うか売るかを1回選べる' : ev.update ? '株価が動いたあと、1株ずつ売り買いできる' : '1株ずつ売り買いできる'; if (S.market) rows.push(['今の株価', cur.fmt(S.market.price)]); break;
    case 'family': text = { meet: '交流すると、気の合う人と出会える', love: '交際をはじめると、パートナーが車に乗る', marry: '交際中なら、結婚するか選べる', kids: '子どもを迎えるか選べる' }[ev.step]; rows.push(['お金の増減', 'なし'], ['タイミング', '通っても1回選べる']); break;
    case 'goal': text = def.estate ? '住まいを査定し、資産を精算してゴール' : '資産を精算してゴール'; if (def.finishBonus) rows.push(['着順ボーナス', range(def.finishBonus)]); break;
  }
  if (rev2(def) && t.id === def.party.rules.review) rows.push(['キャリアの見直し', '通るだけでも1人1回']);
  return { text, amount, rows, when: timing(def, t) };
}

const ageOf = (def, t) => def.party && t.sequenceNo ? def.party.ages.find((a) => t.sequenceNo >= a.from && t.sequenceNo <= a.to) : null;
export function create(root, { def, h, icons }) {
  const ages = def.party ? def.party.ages.map((a) => ({ id: def.tiles.find((t) => t.sequenceNo === a.from).id, label: a.label })) : [];
  const L = buildLayout(def), cur = currencyOf(def), order = inOrder(def), used = new Set(def.tiles.map((t) => tileStyleKey(t.event)));
  const b = L.bounds, W = { x0: b.minX - 1.4, x1: b.maxX + 1.4, z0: b.minZ - 1.6, z1: b.maxZ + 1.6 };
  const M = { k: 0, ox: 0, oz: 0, w: 0, h: 0, fit: 1, S: { players: [] }, sel: null, near: [], filter: null, listOpen: false, rel: null, raf: 0 };
  const btn = (cls, icon, label, fn, text) => h('button', { type: 'button', class: cls, 'aria-label': label, onclick: fn }, icon ? h('i', null, icons.svg(icon)) : null, text || null);

  const cv = h('canvas', { class: 'mp-cv', tabindex: '-1', role: 'img', 'aria-label': '全体マップ。マスの内容は一覧からも開けます' });
  const badge = h('div', { class: 'mp-sync', role: 'status', hidden: true }, '未同期（最後に確認した位置）');
  const tools = h('div', { class: 'mp-tools' }, btn('', 'plus', '拡大', () => zoomBy(1.6)), btn('', 'minus', '縮小', () => zoomBy(1 / 1.6)), btn('', 'locate', '現在地へ', () => goHere()), btn('', 'full', '全体を表示', () => fitAll()));
  const listBtn = btn('mp-list-btn', null, 'マスの一覧を開く', () => { M.listOpen = !M.listOpen; if (M.listOpen) close(); paintPanels(); }, '一覧');
  const legend = h('div', { class: 'mp-legend', role: 'group', 'aria-label': 'マスの種類で絞り込む' }), panel = h('section', { class: 'mp-panel', 'aria-live': 'polite', hidden: true }), list = h('div', { class: 'mp-list', hidden: true });
  const stage = h('div', { class: 'mp-stage' }, cv, badge, tools, list, panel);
  root.appendChild(stage); root.appendChild(h('div', { class: 'mp-foot' }, listBtn, legend));

  const chip = (key, label) => h('button', { type: 'button', class: 'mp-chip', 'aria-pressed': 'false', dataset: { kind: key || 'all' }, onclick: () => { M.filter = M.filter === key ? null : key; paintPanels(); draw(); } }, key ? h('i', { style: { background: TILE_STYLE[key].fill, color: TILE_STYLE[key].ink } }, icons.svg(TILE_ICON[key.replace(/Plus|Minus/, '')] || 'star')) : null, label);
  legend.appendChild(chip(null, 'すべて'));
  LEGEND.forEach(([k, n]) => { if (used.has(k)) legend.appendChild(chip(k, n)); });

  // ---------- 変換 ----------
  const P = (x, z) => [M.ox + x * M.k, M.oz + z * M.k];
  const maxK = () => Math.max(64, M.fit * 5);
  function resize() {
    const r = stage.getBoundingClientRect(); if (r.width < 10 || r.height < 10) { M.shown = false; return; }
    const first = !M.w, whole = M.k <= M.fit * 1.01, cx = first ? 0 : (M.w / 2 - M.ox) / M.k, cz = first ? 0 : (M.h / 2 - M.oz) / M.k;
    M.w = r.width; M.h = r.height; M.dpr = Math.min(3, window.devicePixelRatio || 1);
    cv.width = Math.round(M.w * M.dpr); cv.height = Math.round(M.h * M.dpr);
    M.fit = Math.min((M.w - 56) / (W.x1 - W.x0), M.h / (W.z1 - W.z0)); // 右はボタンの分をあける
    if (first || whole) fitAll(); else { M.ox = M.w / 2 - cx * M.k; M.oz = M.h / 2 - cz * M.k; settle(); }
    if (!M.shown && M.begun) { const [x, y] = P(L.byId.get(M.rel.at).anchor.x, L.byId.get(M.rel.at).anchor.z); if (x < 10 || y < 10 || x > M.w - 56 || y > M.h - 10) startHere(); } // 開き直したとき、自分が画面の外なら寄せ直す
    M.shown = true;
  }
  function settle() { // 地図を画面の外へ見失わない
    const m = Math.min(M.w, M.h) * 0.4;
    M.ox = clamp(M.ox, m - W.x1 * M.k, M.w - m - W.x0 * M.k); M.oz = clamp(M.oz, m - W.z1 * M.k, M.h - m - W.z0 * M.k);
    draw();
  }
  function fitAll() { M.k = M.fit; M.ox = (M.w - 48 - (W.x0 + W.x1) * M.k) / 2; M.oz = (M.h - (W.z0 + W.z1) * M.k) / 2; draw(); }
  // 横に広い盤面を縦長の画面で開いたとき：全体を収めるとマスの絵が消えるので、絵が見える大きさで、自分のいる所から始める（「全体を表示」で全体に戻せる）
  function startHere() {
    M.begun = true; const k = Math.min(17.4, M.h / (W.z1 - W.z0)); if (!L.land || M.fit * 0.46 >= 7.5 || k <= M.fit) return;
    const a = L.byId.get(M.rel.at).anchor; M.k = k; M.ox = clamp(M.w / 2 - a.x * k, M.w - 48 - W.x1 * k, -W.x0 * k); M.oz = (M.h - (W.z0 + W.z1) * k) / 2; draw();
  }
  function zoomBy(f, x = M.w / 2, y = M.h / 2) { const k = clamp(M.k * f, M.fit * 0.9, maxK()), r = k / M.k; M.ox = x - (x - M.ox) * r; M.oz = y - (y - M.oz) * r; M.k = k; settle(); }
  function center(id, k) { const a = L.byId.get(id).anchor; M.k = Math.max(M.k, k || 0); M.ox = M.w / 2 - a.x * M.k; M.oz = M.h * (M.sel ? 0.3 : 0.5) - a.z * M.k; settle(); }
  function goHere() { if (M.rel) center(M.rel.at, Math.max(38, M.fit * 2)); }

  // ---------- 描画 ----------
  function draw() { if (!M.raf) M.raf = requestAnimationFrame(() => { M.raf = 0; paint(); }); }
  const line = (g, e) => { g.beginPath(); for (let i = 0; i <= 12; i++) { const p = e.at(i / 12), q = P(p.x, p.z); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); };
  const font = (px, w = 800) => `${w} ${px}px "M PLUS Rounded 1c", "Hiragino Sans", sans-serif`;
  function tileR(t) { if (t.visualScale) return clamp(M.k * RIBBON_W / 2 * t.visualScale * 0.9, 6, 90); return clamp(M.k * (t.event.stop ? 0.56 : 0.46), 4, 40); }
  function paint() {
    if (!M.w || !M.k) return;
    const g = cv.getContext('2d'), k = M.k, R = M.rel;
    g.setTransform(M.dpr, 0, 0, M.dpr, 0, 0);
    drawLand(g, L, P, k, M.w, M.h, { x0: W.x0 - 30, x1: W.x1 + 30, z0: W.z0, z1: W.z1 });
    g.lineCap = g.lineJoin = 'round';
    // 道：全部の道を必ず描く。通った道は濃い緑、これからの道はクリーム色、選ばなかった道は薄い色
    for (const pass of [0, 1]) for (const e of L.edges) {
      const done = R && R.edges.has(e.from + '>' + e.to), open = R && R.steps.has(e.from) && R.steps.has(e.to) && !(M.mine && M.mine.forkChoices && M.mine.forkChoices[e.from] && M.mine.forkChoices[e.from] !== e.to);
      g.lineWidth = Math.max(pass ? 3 : 5, k * (pass ? 0.5 : 0.72));
      g.strokeStyle = pass ? (done ? '#2f7a4b' : open || !R ? '#fff6da' : '#cfcaba') : '#6d6350';
      line(g, e);
    }
    for (const t of L.tiles) {
      const [x, y] = P(t.anchor.x, t.anchor.z), r = tileR(t), key = tileStyleKey(t.event), st = TILE_STYLE[key];
      if (x < -60 || y < -60 || x > M.w + 60 || y > M.h + 60) continue;
      const hit = !M.filter || M.filter === key, passed = R && R.passed.has(t.id);
      g.globalAlpha = hit ? 1 : 0.32;
      if (M.filter && hit) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, r + 5, 0, 7); g.fill(); g.strokeStyle = '#20302a'; g.lineWidth = 2; g.stroke(); }
      g.beginPath(); if (g.roundRect && r > 7) g.roundRect(x - r, y - r, r * 2, r * 2, r * 0.42); else g.arc(x, y, r, 0, 7);
      g.fillStyle = st.fill; g.fill();
      g.strokeStyle = t.event.stop ? '#b3271c' : '#3f3a2c'; g.lineWidth = t.event.stop ? Math.max(2, r * 0.16) : Math.max(1, r * 0.09); g.stroke();
      if (r >= 7.5) { icons.draw(g, tileIcon(t.event), x, y, r * 1.3, st.ink); }
      if (passed && hit && r >= 7.5) { g.fillStyle = '#2f7a4b'; g.beginPath(); g.arc(x + r * 0.78, y - r * 0.78, r * 0.32, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.stroke(); }
      if (M.sel === t.id) { g.globalAlpha = 1; g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, r * 1.42 + 3, 0, 7); g.stroke(); g.strokeStyle = '#20302a'; g.lineWidth = 3; g.stroke(); }
      g.globalAlpha = 1;
    }
    // 全員参加：開催済みの印
    for (const t of L.tiles) if (['RESOLVED', 'SKIPPED'].includes((M.S.held || {})[t.id])) {
      const [x, y] = P(t.anchor.x, t.anchor.z), rr = tileR(t); g.fillStyle = 'rgba(255,253,247,.72)'; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
      if (rr >= 7.5) icons.draw(g, 'check', x, y, rr * 1.3, '#1f6b3a');
    }
    if (k > 40) { // 近づいたら、マスの札も出す
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = font(12);
      for (const t of L.tiles) {
        if (M.filter && M.filter !== tileStyleKey(t.event)) continue;
        const [x, y0] = P(t.anchor.x, t.anchor.z), s = t.event.stop && t.event.type !== 'goal' ? 'STOP' : tileAmount(t.event, cur), y = y0 + tileR(t) + 9, w = g.measureText(s).width + 10;
        if (!s || x < -60 || y < -20 || x > M.w + 60 || y > M.h + 20) continue;
        g.fillStyle = '#fffdf7'; g.strokeStyle = 'rgba(32,48,42,.45)'; g.lineWidth = 1; g.beginPath(); if (g.roundRect) g.roundRect(x - w / 2, y - 8.5, w, 17, 5); else g.rect(x - w / 2, y - 8.5, w, 17); g.fill(); g.stroke();
        g.fillStyle = '#20302a'; g.fillText(s, x, y + 0.5);
      }
    }
    // 年代の区切り：その年代の最初のマスに札を立てる
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = font(11.5);
    for (const a of ages) {
      const q = L.byId.get(a.id).anchor, [x, y0] = P(q.x, q.z), w = g.measureText(a.label).width + 12, up = !L.byId.get(a.id).event.stop, y = y0 + (tileR(L.byId.get(a.id)) + 12) * (up ? -1 : 1), /* 強制ストップは上に道が続くので、札を下に置く */ x1 = clamp(x, w / 2 + 3, Math.max(w / 2 + 3, M.w - w / 2 - 3));
      if (x < -20 || y0 < -20 || x > M.w + 20 || y0 > M.h + 20) continue;
      g.fillStyle = '#245d40'; g.beginPath(); if (g.roundRect) g.roundRect(x1 - w / 2, y - 9, w, 18, 5); else g.rect(x1 - w / 2, y - 9, w, 18); g.fill(); g.fillRect(x - 1, up ? y + 8 : y - 14, 2, 6);
      g.fillStyle = '#fff'; g.fillText(a.label, x1, y + 0.5);
    }
    paintPlayers(g);
    // 方位（北が上）
    g.fillStyle = '#20302a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = font(12);
    g.beginPath(); g.moveTo(20, 12); g.lineTo(26, 25); g.lineTo(20, 21); g.lineTo(14, 25); g.closePath(); g.fill(); g.fillText('N', 20, 34);
  }
  function paintPlayers(g) {
    const groups = new Map(), marks = [];
    for (const p of M.S.players || []) { if (!L.byId.has(p.tileId)) continue; if (!groups.has(p.tileId)) groups.set(p.tileId, []); groups.get(p.tileId).push(p); }
    for (const [id, l] of groups) {
      const a = L.byId.get(id).anchor, [x, y] = P(a.x, a.z), r = clamp(M.k * 0.34, 8, 15), ring = l.length > 1 ? r * (l.length > 4 ? 2.3 : 1.5) : 0;
      const inner = l.length > 8 ? Math.floor(l.length / 3) : 0; // 9人以上は、内側と外側の二重の輪
      l.forEach((p, i) => { const out = i >= inner, th = -Math.PI / 2 + (out ? (i - inner) / (l.length - inner) : i / inner) * Math.PI * 2, rr = !inner ? ring : r * (out ? Math.max(3.7, (l.length - inner) * 0.32) : Math.max(1.65, inner * 0.32)); marks.push({ p, me: p.id === M.S.myId, x: x + Math.cos(th) * rr, y: y + Math.sin(th) * rr, r: p.id === M.S.myId ? r + 2.5 : r }); });
    }
    marks.sort((a, b2) => a.me - b2.me);
    for (const m of marks) {
      g.fillStyle = '#fff'; g.beginPath(); g.arc(m.x, m.y, m.r + (m.me ? 4.5 : 2), 0, 7); g.fill();
      if (m.me) { g.strokeStyle = '#20302a'; g.lineWidth = 2.5; g.stroke(); }
      g.fillStyle = m.p.color; g.beginPath(); g.arc(m.x, m.y, m.r, 0, 7); g.fill(); g.strokeStyle = 'rgba(20,30,26,.75)'; g.lineWidth = 1.5; g.stroke();
      icons.draw(g, 'car', m.x, m.y, m.r * 1.5, '#14221a');
    }
    // 名札：自分を先に置き、ほかの人は空いている側へ（重なるときは出さない。一覧とマスの詳細で見られる）
    const boxes = marks.map((m) => [m.x - m.r - 3, m.y - m.r - 3, m.x + m.r + 3, m.y + m.r + 3]), over = (q) => boxes.some((o) => q[0] < o[2] && q[2] > o[0] && q[1] < o[3] && q[3] > o[1]);
    g.textBaseline = 'middle'; g.textAlign = 'center';
    for (const m of marks.slice().reverse()) {
      const s = m.me ? '自分' : m.p.name, fs = m.me ? 13 : 11.5; g.font = font(fs);
      const w = g.measureText(s).width + 12, hh = fs + 7, d = m.r + 6;
      for (const [cx, cy] of [[m.x + d + w / 2, m.y], [m.x - d - w / 2, m.y], [m.x, m.y - d - hh / 2], [m.x, m.y + d + hh / 2], [m.x + d + w / 2, m.y - hh], [m.x + d + w / 2, m.y + hh], [m.x - d - w / 2, m.y - hh], [m.x - d - w / 2, m.y + hh]]) {
        const q = [cx - w / 2, cy - hh / 2, cx + w / 2, cy + hh / 2];
        if (over(q) || q[0] < 2 || q[2] > M.w - 2) continue;
        boxes.push(q);
        g.fillStyle = m.me ? '#20302a' : '#fffdf7'; g.strokeStyle = m.me ? '#fff' : m.p.color; g.lineWidth = 1.5; g.beginPath(); if (g.roundRect) g.roundRect(q[0], q[1], w, hh, 6); else g.rect(q[0], q[1], w, hh); g.fill(); g.stroke();
        g.fillStyle = m.me ? '#fff' : '#20302a'; g.fillText(s, cx, cy + 0.5);
        break;
      }
    }
  }

  // ---------- 詳細・一覧 ----------
  const REL = { here: '今いるマス', passed: '通過済み', ahead: 'この先', maybe: 'この先（分岐しだい）', other: '選ばなかった道' };
  function relText(id) { const r = M.rel.of(id), n = M.rel.steps.get(id); return r === 'ahead' ? 'あと' + n + 'マス' : r === 'maybe' ? 'あと' + n + 'マス（道の選びかたしだい）' : REL[r]; }
  const face = (t, cls) => { const st = TILE_STYLE[tileStyleKey(t.event)]; return h('span', { class: cls, style: { background: st.fill, color: st.ink } }, icons.svg(tileIcon(t.event))); };
  function open(id, near, move) { M.sel = id; M.near = near || []; M.listOpen = false; paintPanels(); if (move) center(id, 30); else draw(); }
  function close() { M.sel = null; M.near = []; paintPanels(); draw(); }
  function paintPanels() {
    [].forEach.call(legend.children, (c) => c.setAttribute('aria-pressed', String((c.dataset.kind === 'all' ? null : c.dataset.kind) === M.filter)));
    listBtn.setAttribute('aria-expanded', String(M.listOpen)); listBtn.lastChild.textContent = M.listOpen ? '地図' : '一覧'; listBtn.setAttribute('aria-label', M.listOpen ? '地図に戻る' : 'マスの一覧を開く');
    tools.hidden = M.listOpen;
    panel.hidden = !M.sel; list.hidden = !M.listOpen;
    if (M.sel) {
      const t = L.byId.get(M.sel), S = { me: M.S.me, mine: M.mine, market: M.S.market, held: M.S.held, chosen: M.mine && M.mine.forkChoices && M.mine.forkChoices[t.id] }, d = detail(def, t, S), here = (M.S.players || []).filter((p) => p.tileId === t.id), top = panel.scrollTop;
      panel.textContent = '';
      if (M.near.length > 1) panel.appendChild(h('div', { class: 'mp-near', role: 'group', 'aria-label': '近くのマス' }, M.near.map((id) => { const q = L.byId.get(id); return h('button', { type: 'button', 'aria-pressed': String(id === t.id), onclick: () => open(id, M.near) }, face(q, 'mp-f s'), h('span', null, q.event.title)); })));
      panel.appendChild(h('header', null, face(t, 'mp-f'), h('div', null, h('h3', null, t.event.title), h('small', null, [t.sequenceNo ? t.sequenceNo + 'マス目' : '', ageOf(def, t) ? ageOf(def, t).label : '', NAME[tileStyleKey(t.event)], d.when].filter(Boolean).join('・'))), h('button', { type: 'button', class: 'mp-x', 'aria-label': '詳細を閉じる', onclick: close }, icons.svg('close'))));
      if (d.amount) panel.appendChild(h('b', { class: 'mp-am ' + (/^[−-]/.test(d.amount) ? 'minus' : 'plus') }, d.amount));
      panel.appendChild(h('p', null, d.text));
      if (d.rows.length) panel.appendChild(h('dl', { class: 'facts' }, d.rows.map((r) => h('div', { class: r[2] || '' }, h('dt', null, r[0]), h('dd', null, r[1])))));
      panel.appendChild(h('div', { class: 'mp-rel' }, h('span', { class: 'r-' + M.rel.of(t.id) }, relText(t.id)), here.map((p) => h('span', { class: 'who' }, h('i', { style: { background: p.color } }), p.id === M.S.myId ? '自分' : p.name))));
      panel.scrollTop = top;
    }
    if (M.listOpen) {
      const top = list.scrollTop; list.textContent = '';
      order.filter((t) => !M.filter || M.filter === tileStyleKey(t.event)).forEach((t, i, all) => { const A = ageOf(def, t); if (A && (!i || ageOf(def, all[i - 1]) !== A)) list.appendChild(h('h4', { class: 'mp-age' }, A.label, h('small', null, A.from + '〜' + A.to + 'マス目'))); list.appendChild(h('button', { type: 'button', class: 'mp-row' + (t.id === M.rel.at ? ' here' : ''), dataset: { tile: t.id }, onclick: () => open(t.id, null, true) }, face(t, 'mp-f s'), h('span', null, h('b', null, t.event.title), h('small', null, relText(t.id) + (['RESOLVED', 'SKIPPED'].includes((M.S.held || {})[t.id]) ? '・開催済み' : ''))), h('em', null, tileAmount(t.event, cur)))); });
      list.scrollTop = top;
      if (!M.listed && M.rel) { M.listed = true; const e = list.querySelector('.here'); if (e) list.scrollTop = Math.max(0, e.offsetTop - 80); }
    } else M.listed = false;
  }

  // ---------- 指の操作 ----------
  const pts = new Map(); let tap = null, pinch = null;
  const at = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  // 当たり判定：描画と同じ変換で、いちばん近いマスを選ぶ。近くに紛らわしいマスがあれば候補も返す
  function hit(x, y) {
    const l = L.tiles.map((t) => { const q = P(t.anchor.x, t.anchor.z); return [t.id, Math.hypot(q[0] - x, q[1] - y)]; }).sort((a, c) => a[1] - c[1]);
    if (l[0][1] > Math.max(24, tileR(L.byId.get(l[0][0])) + 8)) return [];
    return l.filter((q, i) => !i || (i < 4 && q[1] < 26 && M.k < 34)).map((q) => q[0]);
  }
  cv.addEventListener('pointerdown', (e) => { try { cv.setPointerCapture(e.pointerId); } catch (x) { /* noop */ } const q = at(e); pts.set(e.pointerId, q); tap = pts.size === 1 ? { x: q[0], y: q[1], t: performance.now() } : null; pinch = null; });
  cv.addEventListener('pointermove', (e) => {
    const o = pts.get(e.pointerId); if (!o) return; const q = at(e);
    if (tap && Math.hypot(q[0] - tap.x, q[1] - tap.y) > 9) tap = null;
    if (pts.size === 1) { if (!tap) { M.ox += q[0] - o[0]; M.oz += q[1] - o[1]; settle(); pts.set(e.pointerId, q); } return; }
    pts.set(e.pointerId, q);
    const [a, c] = [...pts.values()], d = Math.hypot(a[0] - c[0], a[1] - c[1]) || 1, m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
    if (pinch) { M.ox += m[0] - pinch.m[0]; M.oz += m[1] - pinch.m[1]; zoomBy(d / pinch.d, m[0], m[1]); }
    pinch = { d, m };
  });
  const up = (e) => { pts.delete(e.pointerId); pinch = null; if (tap && e.type === 'pointerup' && performance.now() - tap.t < 600) { const l = hit(tap.x, tap.y); l.length ? open(l[0], l) : close(); } tap = null; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); const q = at(e); zoomBy(Math.exp(-e.deltaY * 0.0022), q[0], q[1]); }, { passive: false });

  const ro = new ResizeObserver(resize); ro.observe(stage);
  M.rel = relations(def, null); resize(); paintPanels();
  let last = '';
  return {
    M, L, hit, screen: (id) => { const a = L.byId.get(id).anchor; return P(a.x, a.z); }, open, close, fitAll, goHere, zoomBy,
    update({ state, me, myId, linked }) {
      badge.hidden = linked;
      const mine = state.players.find((p) => p.id === myId) || null;
      const key = JSON.stringify([state.players.map((p) => [p.id, p.tileId, p.color, p.name]), mine && [mine.forkChoices, mine.job && mine.job.salary, mine.house], me && me.assets, state.market && state.market.price, state.held]);
      if (key === last) return;
      last = key;
      M.S = { players: state.players, me, myId, market: state.market, held: state.held }; M.mine = mine; M.rel = relations(def, mine);
      paintPanels(); draw(); if (!M.begun && M.w) startHere();
    },
    dispose() { ro.disconnect(); cancelAnimationFrame(M.raf); root.textContent = ''; }
  };
}
