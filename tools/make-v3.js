'use strict';
/*
 * 新しい標準盤面 kamakura-82-v3 を、第2版（kamakura-72-v2）から作る。
 *   node tools/make-v3.js          … public/shared/boards/kamakura-82-v3.json を書き出す
 *   ・旧1単位（1万円）＝ $100。開始金だけは $5,000 で固定
 *   ・説明文の中の金額は、文字の置き換えではなく数値から作り直す（同じ文型に旧数値を入れると旧文面と一致することをテストで確かめる）
 *   ・既存72マスはそのまま残し、10マスを共通の道に挿入する
 * 数値の調整は TUNE に書き、書き出した JSON は直接編集しない。
 */
const fs = require('fs'), path = require('path');
const Money = require('../public/shared/money.js');
const DIR = path.join(__dirname, '../public/shared/boards');
const RATE = 100, START = 5000;

// シミュレーションの結果で動かした値（旧換算値からの差）
//   開始金が $8,000 相当 → $5,000 に下がり、住宅マスでの所持金の中央値が約 $4,250 減った。
//   換算値のままだと「ゆとりのある住宅」を買える人が 79% → 10% に落ちるので、購入額と売却額を同じだけ下げる（損得は変えない）
const TUNE = { house: -3000 };

const range = (on) => (on.length > 2 && on.every((v, i) => !i || v === on[i - 1] + 1) ? `${on[0]}〜${on[on.length - 1]}` : on.join('か'));
// 職業の能力
const ABILITY = {
  bonus: (a) => `移動ルーレットで${range(a.on)}を出すと、次の給料が2倍`,
  allowance: (a, m) => `就職後${a.payNo}回目の給料日に ${m.signed(a.amount)}`,
  retryMove: (a) => `移動ルーレットで${range(a.on)}を出したとき、回し直せる`,
  everyPay: (a, m) => `給料日のたびに ${m.signed(a.amount)}`,
  moveMoney: (a, m) => `移動ルーレットで${a.on.join() === '2,4,6,8,10' ? '偶数' : range(a.on)}を出すと ${m.signed(a.amount)}`,
  payRoll: (a, m) => `給与ルーレットで${range(a.on)}を出すと ${m.signed(a.amount)}`,
  retryPay: (a) => `給与ルーレットで${range(a.on)}を出したとき、回し直せる`,
  moveStep: (a) => `移動ルーレットで${range(a.on)}を出すと、さらに${a.steps}マス進む`,
  turnMoney: (a, m) => `就職後${a.turns.join('・')}回目の自分の番で ${m.signed(a.amount)}`,
  linkPay: (a, m) => `最初の給料日に、直前の番の人の直近給料の半額を上乗せ（最大${m.fmt(a.max)}・相手は減らない）`
};
// 金額が出てくるカード（ほかのカードの説明は数値を含まないのでそのまま）
const CARD = {
  C04: (c, m) => `お金が減るイベントの支払いを最大${m.fmt(c.amount)}へらす`,
  C05: (c, m) => `住宅の点検費を最大${m.fmt(c.amount)}へらす`,
  C06: (c, m) => `研修費を最大${m.fmt(c.amount)}へらす`,
  C07: (c, m) => `資格の取得費を最大${m.fmt(c.amount)}へらす`,
  C08: (c, m) => `すぐに${m.fmt(c.amount)}もらえる`,
  C09: (c, m) => `1人をさそい、OKなら2人とも ${m.signed(c.amount)}`,
  C10: (c, m) => `チャンスに失敗したときの損を最大${m.fmt(c.amount)}へらす（成功しても使い切り）`,
  C11: (c, m) => `住宅の購入額を最大${m.fmt(c.amount)}わりびく`,
  C12: (c, m) => `地域・季節・商売の収入マスの報酬に ${m.signed(c.amount)}`
};

// 金額の欄だけを掛ける。確率・回数・マス数には触れない
function scale(def, k) {
  for (const t of def.tiles) for (const f of ['delta', 'win', 'lose']) if (t.event[f] != null) t.event[f] *= k;
  for (const j of def.jobs) {
    if (j.fixedSalary != null) j.fixedSalary *= k;
    if (j.payBands) j.payBands = j.payBands.map((x) => x * k);
    for (const f of ['amount', 'max']) if (j.ability[f] != null) j.ability[f] *= k;
  }
  for (const c of def.cards.types) if (c.amount != null) c.amount *= k;
  const K = def.career;
  for (const s of K.stages) s.add *= k;
  K.raiseCap *= k;
  for (const n of ['promotion', 'license', 'training']) { K[n].cost *= k; K[n].raise *= k; }
  K.jobChange.firstCost *= k; K.jobChange.laterCost *= k;
  for (const n of ['startup', 'sideJob', 'independent']) { K[n].cost *= k; if (K[n].bands) K[n].bands = K[n].bands.map((x) => x * k); if (K[n].amount != null) K[n].amount *= k; }
  for (const r of Object.values(def.housing.prices)) for (const g of Object.values(r)) for (const f of ['purchase', 'maintenance', 'resale']) g[f] *= k;
  def.finishBonus = def.finishBonus.map((x) => x * k);
}
function writeTexts(def, m) {
  for (const j of def.jobs) j.ability.text = ABILITY[j.ability.id](j.ability, m);
  for (const c of def.cards.types) if (CARD[c.id]) c.text = CARD[c.id](c, m);
}

// 挿入するマス：[ID, 前, 次, 地域, イベント]
const NEW = [
  ['T72', 'T12', 'T13', 'tebiro', { title: 'もしもの備え', tileLabel: '生命・自動車保険に加入できる', type: 'insurance', timing: 'pass', offers: ['life', 'auto'] }],
  ['T73', 'T29', 'T30', 'kitakamakura', { title: 'まちづくり株', tileLabel: '株を1株ずつ売り買いできる', type: 'stock', timing: 'pass', update: false }],
  ['T74', 'T30', 'T31', 'kitakamakura', { title: '休養の出費', tileLabel: '体調をくずすと出費', type: 'accident', timing: 'pass', insurance: 'life' }],
  ['T75', 'T32', 'T33', 'kitakamakura', { title: '限定のお宝', tileLabel: '限定お宝を1個獲得', type: 'treasure', timing: 'pass' }],
  ['T76', 'T49', 'T50', 'coastwest', { title: '車のトラブル', tileLabel: '車が故障すると修理代', type: 'accident', timing: 'pass', insurance: 'auto' }],
  ['T77', 'T52', 'T53', 'coastwest', { title: '住まいの備え', tileLabel: '家がある人は火災保険に加入できる', type: 'insurance', timing: 'pass', offers: ['fire'] }],
  ['T78', 'T55', 'T56', 'coastwest', { title: '株価の変動', tileLabel: '株価が動いてから売り買い', type: 'stock', timing: 'pass', update: true }],
  ['T79', 'T59', 'T60', 'shichiri', { title: '住まいの修繕', tileLabel: '家がある人は小さな火災で修繕費', type: 'accident', timing: 'pass', insurance: 'fire' }],
  ['T80', 'T66', 'T67', 'central', { title: '株の追加取引', tileLabel: '止まると株価が動き、売り買い', type: 'stock', timing: 'land', update: true }],
  ['T81', 'T67', 'T68', 'central', { title: '追加のお宝', tileLabel: '止まると限定お宝を1個獲得', type: 'treasure', timing: 'land' }]
];
const ASSETS = {
  treasure: {
    maxPerPlayer: 2,
    items: [
      { id: 'R01', name: '湘南のガラス工芸', price: 500, stock: 3, iconKey: 'tr-glass' },
      { id: 'R02', name: '手づくり木彫り', price: 600, stock: 3, iconKey: 'tr-wood' },
      { id: 'R03', name: 'レトロカメラ', price: 800, stock: 3, iconKey: 'tr-camera' },
      { id: 'R04', name: '記念モノレール模型', price: 900, stock: 3, iconKey: 'tr-monorail' },
      { id: 'R05', name: '伝統工芸の逸品', price: 1300, stock: 1, iconKey: 'tr-craft' },
      { id: 'R06', name: '海景の一点もの絵画', price: 1500, stock: 1, iconKey: 'tr-paint' },
      { id: 'R07', name: '星の観測機器', price: 1800, stock: 1, iconKey: 'tr-scope' },
      { id: 'R08', name: '特別な湘南の記念宝箱', price: 2400, stock: 1, iconKey: 'tr-chest' }
    ]
  },
  insurance: {
    hitMax: 3, // 1〜10のうち、これ以下で発生（30%）
    types: [
      { id: 'life', name: '生命保険', premium: 300, loss: 1200, cover: 960, event: '休養・入院の出費', iconKey: 'heart' },
      { id: 'auto', name: '自動車保険', premium: 350, loss: 1500, cover: 1200, event: '車のトラブルの修理代', iconKey: 'car' },
      { id: 'fire', name: '火災保険', premium: 400, loss: 1800, cover: 1440, event: '住宅の火災・修繕費', iconKey: 'house', needsHouse: true }
    ]
  },
  stock: { name: 'まちづくり株', start: 1000, min: 700, max: 1400, maxShares: 3, moves: [[2, -200], [4, -100], [6, 0], [8, 100], [10, 200]] },
  note: { principal: 1000, face: 1100, keepCash: 1000 }
};

function build() {
  const def = JSON.parse(fs.readFileSync(path.join(DIR, 'kamakura-72-v2.json'), 'utf8'));
  scale(def, RATE);
  Object.assign(def, { boardId: 'kamakura-82-v3', boardVersion: 3, currency: 'USD', currencyNote: 'fictional game dollars', startMoney: START });
  const by = new Map(def.tiles.map((t) => [t.id, t]));
  for (const [id, a, b, zone, event] of NEW) {
    const p = by.get(a), q = by.get(b), z = def.zones.find((x) => x.id === zone), at = z.tileIds.indexOf(a);
    if (p.next.length !== 1 || p.next[0] !== b) throw new Error(`${a} → ${b} が1本道ではない`);
    p.next = [id];
    const t = { id, zone, anchor: { x: Math.round((p.anchor.x + q.anchor.x) * 50) / 100, z: Math.round((p.anchor.z + q.anchor.z) * 50) / 100 }, next: [b], landmarkMotifs: [], event };
    def.tiles.push(t); by.set(id, t);
    z.tileIds.splice(at + 1, 0, id);
  }
  def.assets = JSON.parse(JSON.stringify(ASSETS));
  for (const r of Object.values(def.housing.prices)) for (const g of Object.values(r)) { g.purchase += TUNE.house; g.resale += TUNE.house; }
  writeTexts(def, Money.usd);
  return def;
}
module.exports = { build, scale, writeTexts, NEW, RATE, START, TUNE };
if (require.main === module) {
  const out = path.join(DIR, 'kamakura-82-v3.json');
  fs.writeFileSync(out, JSON.stringify(build(), null, 1) + '\n');
  console.log('書き出し', path.relative(process.cwd(), out));
}
