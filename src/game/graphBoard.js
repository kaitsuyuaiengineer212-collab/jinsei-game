'use strict';
/*
 * 有向グラフ盤面（鎌倉72マスなど）の読み込み・検証・経路計算。
 * 盤面の座標・イベント・金額は JSON を正とする。
 */
const fs = require('fs');
const path = require('path');

const EVENT_TYPES = ['start', 'money', 'talk', 'job', 'pay', 'fork', 'chance', 'training', 'house', 'maintenance', 'goal', 'card'];
const ASSET_TYPES = ['treasure', 'insurance', 'accident', 'stock']; // def.assets がある盤面だけで使える
const PARTY_TYPES = ['allowance', 'settle', 'duel', 'group', 'toast', 'groupToast', 'gift', 'insurance', 'stock', 'villa', 'sponsor']; // def.party がある盤面（110マス版）だけ
const FAMILY_STEPS = ['meet', 'love', 'marry', 'kids']; // 恋愛・家族のマス（def.family がある盤面だけ）
const isInt = (v) => Number.isInteger(v);
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

// ルール第2版（ruleset: 'life'）の職業・カード・住宅・キャリア定義の検証
function validateLife(def, E) {
  const uniq = (list, n, name) => {
    if (!Array.isArray(list) || list.length !== n) { E(`${name} が${n}件ではない`); return []; }
    if (new Set(list.map((x) => x && x.id)).size !== n) E(`${name} のIDが重複`);
    return list;
  };
  for (const j of uniq(def.jobs, 17, 'jobs')) {
    const okPay = j.payType === 'fixed' ? isInt(j.fixedSalary) : j.payType === 'variable' && Array.isArray(j.payBands) && j.payBands.length === 3 && j.payBands.every(isInt);
    if (!okPay) E(`職業 ${j.id}: 給与が不正`);
    if (!j.name || !j.field || !j.iconKey || !j.ability || !j.ability.id || !j.ability.text) E(`職業 ${j.id}: 項目が足りない`);
    if (j.ability && j.ability.limit !== null && !(isInt(j.ability.limit) && j.ability.limit > 0)) E(`職業 ${j.id}: 能力の上限が不正`);
  }
  const C = def.cards || {};
  for (const c of uniq(C.types, def.party ? 14 : 12, 'cards')) if (!c.name || !c.timing || !c.text || !(c.weight > 0)) E(`カード ${c.id}: 項目が足りない`);
  if (C.handMax !== 3) E('手札の上限が3ではない');
  const ids = new Set(def.tiles.map((t) => t.id));
  for (const id of C.passGrantTiles || []) if (!ids.has(id)) E(`カード配布マス ${id} が存在しない`);
  const K = def.career || {};
  if (!Array.isArray(K.stages) || K.stages.length !== 4) E('キャリア段階が4つではない');
  const old = ['jobChange', 'startup', 'sideJob', 'independent'], rev2 = isRev2(def);
  for (const k of ['promotion', 'license', 'training'].concat(rev2 ? [] : old)) if (!K[k]) E(`career.${k} がない`);
  if (rev2 && ((K.choices || []).join() !== 'keep,promotion,license,training' || old.some((k) => K[k]))) E('キャリア見直しの選択肢が4つ（続ける・昇進・資格・研修）ではない');
  const H = def.housing || {};
  uniq(H.regions, 3, '住宅の地域'); uniq(H.grades, 3, '住宅の等級'); uniq(H.wallColors, 4, '外壁色'); uniq(H.roofColors, 4, '屋根色');
  for (const r of H.regions || []) for (const g of H.grades || []) {
    const v = H.prices && H.prices[r.id] && H.prices[r.id][g.id];
    if (!v || !isInt(v.purchase) || !isInt(v.maintenance) || !isInt(v.resale)) E(`住宅 ${r.id}/${g.id}: 金額が不正`);
  }
  if (def.party) return; // 給料日・見直しのマスはない（給料は番の数で支給）
  if (def.tiles.filter((t) => t.event && t.event.review).some((t) => !t.event.stop)) E('キャリア見直しマスが強制停止ではない');
  if (!def.tiles.some((t) => t.event && t.event.review)) E('キャリア見直しマスがない');
}

// お宝・保険・株・約束手形の定義（ドル盤面）の検証
function validateAssets(def, E) {
  const A = def.assets, pos = (v) => isInt(v) && v > 0;
  if (def.ruleset !== 'life') E('assets は ruleset: life の盤面だけで使えます');
  if (def.currency !== 'USD') E('assets のある盤面の通貨が USD ではない');
  const T = A.treasure || {}, items = T.items || [];
  if (!items.length || new Set(items.map((x) => x.id)).size !== items.length) E('お宝の一覧が不正');
  for (const x of items) if (!x.id || !x.name || !x.iconKey || !pos(x.price) || !pos(T.secret ? x.weight : x.stock)) E(`お宝 ${x.id}: 項目が不正`);
  if (T.secret) { if (T.maxPerPlayer !== undefined || items.some((x) => x.stock !== undefined)) E('何個でも持てるお宝に、上限や在庫が残っている'); } // 値段を伏せる盤面（第3版）は、数に限りがない
  else if (!pos(T.maxPerPlayer)) E('お宝の所持上限が不正');
  else if (items.reduce((s, x) => s + x.stock, 0) < 8 * T.maxPerPlayer) E('お宝の在庫が8人分に足りない');
  const I = A.insurance || {}, ins = new Map((I.types || []).map((x) => [x.id, x]));
  if (!ins.size || ins.size !== I.types.length || !(isInt(I.hitMax) && I.hitMax >= 1 && I.hitMax <= 9)) E('保険の定義が不正');
  for (const x of ins.values()) if (!x.name || !x.event || !pos(x.premium) || !pos(x.loss) || !pos(x.cover) || x.cover > x.loss) E(`保険 ${x.id}: 金額が不正`);
  const S = A.stock || {};
  if (!S.name || ![S.start, S.min, S.max].every(pos) || S.min > S.start || S.start > S.max) E('株の定義が不正');
  // 買える数：第2版は所持金だけで決まる（上限の数字を持たない）。それまでの盤面は合計の上限がある
  if (isRev2(def) ? S.limit !== 'cash' || S.maxShares !== undefined : !pos(S.maxShares)) E('株を買える数の決め方が不正');
  if (!Array.isArray(S.moves) || !S.moves.length || !S.moves.every((m, i) => Array.isArray(m) && isInt(m[0]) && isInt(m[1]) && (!i || m[0] > S.moves[i - 1][0])) || S.moves[S.moves.length - 1][0] !== 10) E('株価の動きの表が1〜10を満たしていない');
  const N = A.note || {};
  if (![N.principal, N.face, N.keepCash].every(pos) || N.face < N.principal) E('約束手形の定義が不正');
  for (const t of def.tiles) {
    const ev = t.event || {};
    if (!ASSET_TYPES.includes(ev.type)) continue;
    if (!['pass', 'land'].includes(ev.timing)) E(`${t.id}: timing が不正`);
    if (ev.stop) E(`${t.id}: 資産マスは強制停止にできない`);
    if (ev.type === 'insurance' && !(Array.isArray(ev.offers) && ev.offers.length && ev.offers.every((x) => ins.has(x)))) E(`${t.id}: 保険の種類が不正`);
    if (ev.type === 'accident' && !ins.has(ev.insurance)) E(`${t.id}: 対応する保険がない`);
    if (ev.type === 'stock' && !def.party && typeof ev.update !== 'boolean') E(`${t.id}: update がない`);
  }
}

// 自宅＋別荘・不動産査定・家族（86マス版）の検証
function validateEstate(def, E) {
  const A = def.estate.appraisal || {}, pos = (v) => isInt(v) && v > 0, L = def.estate.listings || [];
  if (!def.assets) E('estate は assets のある盤面だけで使えます');
  if (!Array.isArray(A.types) || !Array.isArray(A.table) || !A.table.length || A.table[A.table.length - 1][0] !== 10) E('査定の表が1〜10を満たしていない');
  else {
    A.table.forEach((r, i) => { if (r.length !== A.types.length + 1 || !r.every(pos) || (i && r[0] <= A.table[i - 1][0])) E(`査定の表の${i + 1}行目が不正`); });
    A.types.forEach((ty, k) => { const e = A.table.reduce((s, r, i) => s + (r[0] - (i ? A.table[i - 1][0] : 0)) * r[k + 1], 0); if (e !== 1000) E(`査定（${ty}）の期待値が100％ではない：${e / 10}`); });
  }
  if (new Set(L.map((x) => x.id)).size !== L.length) E('物件IDが重複');
  for (const x of L) {
    if (!x.id || !x.name || !x.place || !['primary', 'villa'].includes(x.slot) || !(A.types || []).includes(x.type) || !(x.homes ? [x.units] : [x.purchase, x.base, x.maintenance, x.units]).every(pos)) E(`物件 ${x.id}: 項目が不正`);
    if (x.homes && (x.homes.length !== x.units || x.homes.some((h, i) => h.id !== x.id + '-' + i || !h.name || !h.grade || ![h.purchase, h.base, h.maintenance].every(pos)))) E(`物件 ${x.id}: 1棟ごとの定義が不正`);
    if ((def.housing.regions || []).some((r) => r.id === x.id)) E(`物件 ${x.id}: 住宅地域のIDと重複`);
  }
  for (const sl of ['primary', 'villa']) if (!L.some((x) => x.slot === sl)) E(`${sl} の物件がない`);
  if (isRev2(def) && L.filter((x) => x.slot === 'villa').some((x) => !x.homes || x.units !== 4)) E('別荘が各地域4棟ずつではない');
  if (def.party) return;
  const at = def.tiles.filter((t) => t.event && t.event.villaOffer);
  if (at.length !== 1 || at[0].event.type !== 'pay') E('別荘を買えるマスが、給料日に1つだけ設定されていない');
}
function validateFamily(def, E) {
  const F = def.family, t = def.tiles.filter((x) => x.event && x.event.type === 'family');
  if (!isInt(F.maxKids) || F.maxKids < 1 || !isInt(F.twinRoll) || !Array.isArray(F.partners) || !F.partners.length) E('家族の定義が不正');
  if (def.party) return;
  if (FAMILY_STEPS.some((k) => t.filter((x) => x.event.step === k).length !== 1) || t.length !== FAMILY_STEPS.length) E('家族の4マスがそろっていない');
  for (const x of t) if (x.event.stop || x.event.timing !== 'pass') E(`${x.id}: 家族のマスは通過で起きる`);
}

// 110マス・対戦パーティー版の検証：件数・年代・並び・1本道・強制停止・参照
// 版ごとの内訳と決算の位置。進行中の部屋のために、第1版の数もそのまま残す
const isRev2 = (def) => !!(def.party && def.party.version >= 2);
const PARTY_REV = {
  1: { count: { normal: 45, duel: 12, group: 20, toast: 12, groupToast: 6, card: 10, settlement: 5 }, plus: 25, minus: 20, settle: [20, 40, 51, 80, 110], segments: [[1, 19], [20, 39], [40, 50], [51, 79], [80, 109]] },
  2: { count: { normal: 50, duel: 12, group: 17, toast: 12, groupToast: 6, card: 10, settlement: 3 }, plus: 27, minus: 23, settle: [51, 80, 110], segments: [[1, 50], [51, 79], [80, 109]] },
  3: { count: { normal: 51, duel: 8, group: 15, toast: 12, groupToast: 4, card: 11, treasure: 6, settlement: 3 }, plus: 27, minus: 24, settle: [51, 80, 110], segments: [[1, 50], [51, 79], [80, 109]] }
};
const PARTY_AGES = { child: [1, 10], middle: [11, 20], high: [21, 30], university: [31, 50], adult: [51, 110] };
function validateParty(def, E) {
  const T = def.tiles, { GAMES } = require('./partyMini.js'), topics = require('./partyTopics.js'), P = def.party, n = (f) => T.filter(f).length;
  const V = PARTY_REV[P.version];
  if (!V || def.boardVersion !== P.version) return E('対戦パーティー版の版の番号が不正');
  if (T.length !== 110) E(`マスが110ではない：${T.length}`);
  for (const [k, v] of Object.entries(V.count)) if (n((t) => t.category === k) !== v) E(`${k} が${v}マスではない：${n((t) => t.category === k)}`);
  if (n((t) => t.normalPolarity === 'plus') !== V.plus || n((t) => t.normalPolarity === 'minus') !== V.minus) E(`ノーマルの内訳がプラス${V.plus}・マイナス${V.minus}ではない`);
  T.forEach((t, i) => {
    if (t.sequenceNo !== i + 1) E(`${t.id}: 番号が連続していない`);
    if (i < T.length - 1 ? t.next.length !== 1 || t.next[0] !== T[i + 1].id : t.next.length) E(`${t.id}: 次のマスが番号順ではない`);
    const a = PARTY_AGES[t.agePhase]; if (!a || t.sequenceNo < a[0] || t.sequenceNo > a[1]) E(`${t.id}: 年代が合わない`);
    const e = t.event, stop = [51, 80, 110].includes(t.sequenceNo);
    if (!!e.stop !== stop) E(`${t.id}: 強制停止の指定が合わない`);
    if ((t.category === 'settlement') !== V.settle.includes(t.sequenceNo)) E(`${t.id}: 決算の位置が合わない`);
    if ((e.type === 'allowance') !== [8, 25, 42].includes(t.sequenceNo)) E(`${t.id}: お小遣いの位置が合わない`);
    if ((t.category === 'treasure') !== (e.type === 'treasure') || (e.type === 'treasure' && (e.timing !== 'land' || !(def.assets.treasure || {}).secret))) E(`${t.id}: お宝マスの指定が合わない`);
    if (e.type === 'sponsor' && !(isInt(e.cost) && e.cost > 0)) E(`${t.id}: 協賛の金額が不正`);
    if (e.cards && !(e.type === 'card' && e.cards.length && e.cards.every((id) => def.cards.types.some((c) => c.id === id)))) E(`${t.id}: 出るカードの指定が不正`);
    if (['duel', 'group'].includes(e.type) && e.game !== 'reversal' && !GAMES[e.game]) E(`${t.id}: 競技 ${e.game} がない`);
    if (e.type === 'group' && e.game === 'talk' && !topics.talk[e.topic]) E(`${t.id}: 話題がない`);
    if (['toast', 'groupToast'].includes(e.type) && !e.game && !topics.toast[e.theme]) E(`${t.id}: 乾杯のお題がない`);
    if (['group', 'groupToast'].includes(e.type) !== (t.scope === 'roomOnce')) E(`${t.id}: 発動の範囲が合わない`);
    if (t.category === 'normal' && e.type === 'money' && (t.normalPolarity !== (e.delta > 0 ? 'plus' : 'minus') || t.trigger !== 'land' || t.scope !== 'playerRepeat' || t.eventKey !== 'money:' + t.sequenceNo || e.game || e.step || e.timing)) E(`${t.id}: 収入・出費マスの指定が合わない`);
    if (!Array.isArray(e.short) || !e.short.length || e.short.length > 3 || e.short.some((x) => Array.from(x).length > 5)) E(`${t.id}: 盤面の文字が長すぎる`);
  });
  const R = P.reward || {}, K = P.rules || {};
  for (const k of ['allowancePer', 'solo', 'shared', 'duel', 'gift', 'reversal', 'richTax', 'treat', 'settleBonus', 'comeback']) if (!isInt(R[k]) || R[k] <= 0) E(`賞金 ${k} が不正`);
  if (!Array.isArray(R.talk) || R.talk.length !== 4) E('トークの評価が4段階ではない');
  if (!Array.isArray(K.salaryTurns) || K.salaryTurns.length !== 3) E('給料が3回ではない');
  if (JSON.stringify(K.segments) !== JSON.stringify(V.segments)) E('位置交換の区間が合わない');
  if (P.version >= 2) {
    if (K.review !== (T[80] || {}).id) E('キャリア見直しのマスが #81 ではない');
    if (![K.popupMs, K.heldMs].every((x) => isInt(x) && x > 0)) E('結果を出しておく時間が不正');
    if (P.version >= 3 && !(isInt(K.watchShowMs) && K.watchShowMs > 0 && K.watchShowMs < 10000)) E('10秒ぴったりで数字を見せる時間が不正');
    if (['duelMs', 'groupMs', 'talkMs'].some((k) => K[k] !== undefined)) E('第2版の競技に時間制限の設定が残っている');
  }
  if ((K.allowance || []).join() !== T.filter((t) => t.event.type === 'allowance').map((t) => t.id).join()) E('お小遣いのマスの一覧が合わない');
}

// 起動時バリデータ。問題があればエラー文字列の配列を返す（空なら合格）
function validateBoard(def) {
  const errs = [];
  const E = (m) => errs.push(m);
  if (!def || typeof def !== 'object') return ['盤面がオブジェクトではありません'];
  if (typeof def.boardId !== 'string' || !def.boardId) E('boardId がありません');
  if (!isInt(def.boardVersion)) E('boardVersion が整数ではありません');
  if (!Array.isArray(def.tiles) || def.tiles.length === 0) return errs.concat('tiles がありません');
  const byId = new Map();
  for (const t of def.tiles) {
    if (!t || typeof t.id !== 'string') { E('id のないマスがあります'); continue; }
    if (byId.has(t.id)) E(`重複ID ${t.id}`);
    byId.set(t.id, t);
  }
  const zoneIds = new Set((def.zones || []).map((z) => z.id));
  for (const t of def.tiles) {
    if (!t.anchor || !isNum(t.anchor.x) || !isNum(t.anchor.z)) E(`${t.id}: 座標が不正`);
    if (!zoneIds.has(t.zone)) E(`${t.id}: zone ${t.zone} が zones にない`);
    if (!Array.isArray(t.next)) { E(`${t.id}: next が配列ではない`); continue; }
    for (const n of t.next) if (!byId.has(n)) E(`${t.id}: next ${n} が存在しない`);
    if (!Array.isArray(t.landmarkMotifs)) E(`${t.id}: landmarkMotifs が配列ではない`);
    const ev = t.event || {};
    if (!EVENT_TYPES.includes(ev.type) && !(def.assets && ASSET_TYPES.includes(ev.type)) && !(def.family && ev.type === 'family') && !(def.party && PARTY_TYPES.includes(ev.type))) E(`${t.id}: 不明なイベント種別 ${ev.type}`);
    if (typeof ev.title !== 'string' || typeof ev.tileLabel !== 'string') E(`${t.id}: title/tileLabel がない`);
    if (ev.type === 'money' && !isInt(ev.delta)) E(`${t.id}: delta が整数ではない`);
    if (ev.type === 'chance') {
      if (!isInt(ev.win) || !isInt(ev.lose)) E(`${t.id}: win/lose が整数ではない`);
      if (!(isInt(ev.threshold) && ev.threshold >= 1 && ev.threshold <= 10) && !['odd', 'even'].includes(ev.parity)) E(`${t.id}: chance 条件が不正`);
    }
    if (ev.type === 'training' && def.ruleset !== 'life' && !(isInt(ev.cost) && isInt(ev.salaryBonus) && isInt(ev.cap))) E(`${t.id}: training 値が不正`);
    if (ev.type === 'fork') {
      if (t.next.length !== 2) E(`${t.id}: 分岐の出辺が2本ではない`);
      const tos = (ev.options || []).map((o) => o && o.to);
      if (tos.length !== t.next.length || !t.next.every((n) => tos.includes(n))) E(`${t.id}: 分岐の選択肢と next が一致しない`);
      if (!ev.stop) E(`${t.id}: 分岐が強制停止ではない`);
    } else if (t.next.length > 1) E(`${t.id}: 分岐ではないのに出辺が複数`);
    if (ev.type === 'goal' && t.next.length !== 0) E(`${t.id}: ゴールに出辺がある`);
    if (ev.type !== 'goal' && t.next.length === 0) E(`${t.id}: 行き止まり`);
  }
  const start = byId.get(def.startTileId), goal = byId.get(def.goalTileId);
  if (!start) E('startTileId が存在しない');
  if (!goal) E('goalTileId が存在しない');
  if (!isInt(def.startMoney)) E('startMoney が整数ではない');
  if (def.assets) validateAssets(def, E);
  if (def.estate) validateEstate(def, E);
  if (def.family) validateFamily(def, E);
  if (def.party) validateParty(def, E);
  if (def.ruleset === 'life') validateLife(def, E);
  else if (!Array.isArray(def.jobs) || def.jobs.length !== 10) E('jobs が10件ではない');
  const H = def.housing || {};
  if (!Array.isArray(H.regions) || !H.regions.length || !Array.isArray(H.grades) || !H.grades.length) E('housing が不正');
  for (const g of (def.ruleset === 'life' ? [] : H.grades || [])) if (!isInt(g.purchase) || !isInt(g.resale) || !isInt(g.maintenance)) E(`住宅 ${g.id}: 金額が不正`);
  if (!Array.isArray(def.finishBonus) || !def.finishBonus.every(isInt)) E('finishBonus が不正');
  if (errs.length || !start || !goal) return errs;

  // サイクルなし・全マスが start→goal 上・全経路の長さ
  const state = new Map(); // 0=未訪問 1=訪問中 2=完了
  const reachGoal = new Map();
  let cyclic = false;
  const dfs = (id) => {
    state.set(id, 1);
    let ok = id === def.goalTileId;
    for (const n of byId.get(id).next) {
      const s = state.get(n) || 0;
      if (s === 1) { cyclic = true; continue; }
      if (s === 0) dfs(n);
      ok = reachGoal.get(n) || ok;
    }
    reachGoal.set(id, ok);
    state.set(id, 2);
  };
  dfs(def.startTileId);
  if (cyclic) E('経路にサイクルがある');
  for (const t of def.tiles) {
    if (!state.has(t.id)) E(`${t.id}: スタートから到達できない`);
    else if (!reachGoal.get(t.id)) E(`${t.id}: ゴールへ到達できない`);
  }
  if (errs.length) return errs;
  const lens = allPaths(def).map((p) => p.length - 1);
  if (new Set(lens).size !== 1) E(`経路長が等しくない: ${lens.join(',')}`);
  return errs;
}

function allPaths(def) {
  const byId = new Map(def.tiles.map((t) => [t.id, t]));
  const out = [];
  const walk = (id, acc) => {
    acc = acc.concat(id);
    const t = byId.get(id);
    if (!t.next.length) { out.push(acc); return; }
    for (const n of t.next) walk(n, acc);
  };
  walk(def.startTileId, []);
  return out;
}

class GraphBoard {
  constructor(def) {
    this.def = def;
    this.id = def.boardId;
    this.version = def.boardVersion;
    this.byId = new Map(def.tiles.map((t) => [t.id, t]));
    this.start = def.startTileId;
    this.goal = def.goalTileId;
    this.prev = new Map(def.tiles.map((t) => [t.id, []]));
    for (const t of def.tiles) for (const n of t.next) this.prev.get(n).push(t.id);
    this.totalSteps = allPaths(def)[0].length - 1;
    this.zoneLabel = new Map((def.zones || []).map((z) => [z.id, z.label]));
  }
  tile(id) { return this.byId.get(id) || null; }
  has(id) { return this.byId.has(id); }
  // 現在地から次に進むマス。分岐で未選択なら null
  nextOf(id, forkChoices) {
    const t = this.byId.get(id);
    if (!t || !t.next.length) return null;
    if (t.next.length === 1) return t.next[0];
    const c = forkChoices && forkChoices[id];
    return t.next.includes(c) ? c : null;
  }
  // 出目ぶんの移動経路を計画する（最初の強制停止マスで打ち切り）
  plan(from, steps, forkChoices) {
    const out = [];
    let cur = from;
    for (let i = 0; i < steps; i++) {
      const n = this.nextOf(cur, forkChoices);
      if (!n) break;
      out.push(n);
      cur = n;
      const ev = this.byId.get(n).event;
      if (ev.stop || ev.type === 'goal') break;
    }
    return out;
  }
  // 開始地点から実際に消費した移動辺の数
  progressOf(id, forkChoices) {
    let cur = this.start, n = 0;
    while (cur !== id) {
      const nx = this.nextOf(cur, forkChoices) || this.byId.get(cur).next[0];
      if (!nx) return null;
      cur = nx; n++;
      if (n > 1000) return null;
    }
    return n;
  }
  // ここより先で、まだ止まる・通る可能性のあるマス（分岐の未選択側は両方を含む。今いるマスは含まない）
  ahead(id, forkChoices) {
    const out = new Set(), walk = (x) => {
      const t = this.byId.get(x), c = forkChoices && forkChoices[x];
      for (const n of t.next.length > 1 && t.next.includes(c) ? [c] : t.next) if (!out.has(n)) { out.add(n); walk(n); }
    };
    walk(id);
    return [...out].map((x) => this.byId.get(x));
  }
  // id に至るために必要な分岐選択として整合しているか
  isReachableWith(id, forkChoices) {
    let cur = this.start;
    for (let n = 0; n < 1000; n++) {
      if (cur === id) return true;
      const t = this.byId.get(cur);
      if (!t.next.length) return false;
      if (t.next.length > 1 && !forkChoices[cur]) {
        // 選択前に分岐の先にいるのは不整合
        return false;
      }
      cur = this.nextOf(cur, forkChoices);
      if (!cur) return false;
    }
    return false;
  }
}

const BOARD_DIR = path.join(__dirname, '..', '..', 'public', 'shared', 'boards');
const registry = new Map();
function loadBoards() {
  for (const f of ['kamakura-72-v1.json', 'kamakura-72-v2.json', 'kamakura-82-v3.json', 'kamakura-86-v4.json', 'kamakura-110-party-v1.json', 'kamakura-110-party-v2.json', 'kamakura-110-party-v3.json']) {
    try {
      const def = JSON.parse(fs.readFileSync(path.join(BOARD_DIR, f), 'utf8'));
      const errs = validateBoard(def);
      if (errs.length) {
        console.error(`盤面 ${f} の検証に失敗したため無効にします:\n  ` + errs.join('\n  '));
        continue;
      }
      registry.set(def.boardId, new GraphBoard(def));
    } catch (e) {
      console.error(`盤面 ${f} を読み込めませんでした`, e.message);
    }
  }
  return registry;
}

module.exports = { validateBoard, allPaths, GraphBoard, loadBoards, registry, EVENT_TYPES, ASSET_TYPES };
