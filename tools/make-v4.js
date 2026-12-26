'use strict';
/*
 * 新しい標準盤面 kamakura-86-v4 を、82マス版（kamakura-82-v3）から作る。
 *   node tools/make-v4.js          … public/shared/boards/kamakura-86-v4.json を書き出す
 *   ・既存82マスのイベント・分岐・給料・カードはそのまま残し、恋愛・家族の4マスを共通の道に挿入する
 *   ・住まいは「自宅1件＋別荘1件」。売値は固定せず、ゴールで物件ごとに査定する（ESTATE）
 *   ・T56 は給料日のまま、給料のあとに別荘を買える機会（villaOffer）を1回だけ足す
 * 数値の調整はここに書き、書き出した JSON は直接編集しない。
 */
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '../public/shared/boards');

const NEW = [
  ['T82', 'T22', 'T23', 'ofuna', { title: '新しい出会い', tileLabel: '交流してみる？', type: 'family', timing: 'pass', step: 'meet' }],
  ['T83', 'T32', 'T75', 'kitakamakura', { title: 'ふたりの時間', tileLabel: '交際をはじめる？', type: 'family', timing: 'pass', step: 'love' }],
  ['T84', 'T35', 'T36', 'yama', { title: '人生の約束', tileLabel: '結婚する？', type: 'family', timing: 'pass', step: 'marry' }],
  ['T85', 'T56', 'T57', 'shichiri', { title: '家族の時間', tileLabel: '子どもを迎える？', type: 'family', timing: 'pass', step: 'kids' }]
];
const ESTATE = {
  // 売値＝基準査定額 × 倍率（％）。[この出目まで, マンション, 一戸建て, 別荘]。期待値はどれも100％
  appraisal: { types: ['condo', 'house', 'villa'], table: [[1, 85, 70, 40], [3, 95, 85, 75], [7, 100, 100, 100], [9, 105, 115, 125], [10, 115, 130, 160]] },
  // 別荘は、自宅を買ったあとでも手が届く価格にしてある（tools/balance.js で確認。試作値の $15,000・$17,000 では2件持ちが6%だけだった）
  listings: [
    { id: 'condo', slot: 'primary', type: 'condo', name: '大船のマンション', place: '大船駅の近く', note: '値動きが小さい', purchase: 9000, base: 10600, maintenance: 400, units: 8 },
    { id: 'coast', slot: 'villa', type: 'villa', name: '海沿いの別荘', place: '七里ガ浜', note: '海が見えるテラス', purchase: 10000, base: 11600, maintenance: 500, units: 2, unitNames: ['白いテラスの別荘', '青い屋根の別荘'] },
    { id: 'hill', slot: 'villa', type: 'villa', name: '鎌倉山の別荘', place: '鎌倉山', note: '緑に囲まれた高台', purchase: 12000, base: 14100, maintenance: 600, units: 2, unitNames: ['大窓の山荘', '石積みの山荘'] }
  ]
};
const FAMILY = { maxKids: 2, twinRoll: 1, partners: [{ id: 'a', color: '#e9a23b' }, { id: 'b', color: '#5fa8a0' }, { id: 'c', color: '#b98ac9' }, { id: 'd', color: '#d9776a' }] };

function build() {
  const def = JSON.parse(fs.readFileSync(path.join(DIR, 'kamakura-82-v3.json'), 'utf8'));
  Object.assign(def, { boardId: 'kamakura-86-v4', boardVersion: 4 });
  const by = new Map(def.tiles.map((t) => [t.id, t]));
  for (const [id, a, b, zone, event] of NEW) {
    const p = by.get(a), q = by.get(b), z = def.zones.find((x) => x.id === zone);
    if (p.next.length !== 1 || p.next[0] !== b) throw new Error(`${a} → ${b} が1本道ではない`);
    p.next = [id];
    const t = { id, zone, anchor: { x: Math.round((p.anchor.x + q.anchor.x) * 50) / 100, z: Math.round((p.anchor.z + q.anchor.z) * 50) / 100 }, next: [b], landmarkMotifs: [], event };
    def.tiles.push(t); by.set(id, t);
    const at = z.tileIds.indexOf(a); // 前のマスが別の地域なら、その地域の先頭
    z.tileIds.splice(at + 1, 0, id);
  }
  by.get('T56').event.villaOffer = true;
  by.get('T47').event.tileLabel = '自宅の購入・見送り';
  def.housing.definitionVersion = 2;
  def.estate = JSON.parse(JSON.stringify(ESTATE));
  def.family = JSON.parse(JSON.stringify(FAMILY));
  return def;
}
module.exports = { build, NEW, ESTATE, FAMILY };
if (require.main === module) {
  const out = path.join(DIR, 'kamakura-86-v4.json');
  fs.writeFileSync(out, JSON.stringify(build(), null, 1) + '\n');
  console.log('書き出し', path.relative(process.cwd(), out));
}
