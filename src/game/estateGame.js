'use strict';
/*
 * 86マス盤面（kamakura-86-v4）のゲーム進行。ドル資産のルール（AssetGame）に、次の3つを足す。
 *   住まい … 自宅1件（一戸建て または 大船のマンション）＋別荘1件。空きはサーバーの所有状態だけから決める
 *   査定   … ゴールした本人が、物件ごとに1回ずつルーレットを回して売値を決める。全部済んでから1回だけ精算
 *   家族   … 出会い・交際・結婚・子ども。お金や順位には影響しない
 *
 * 約束ごと（assetGame.js に加えて）
 *   ・住まいは p.properties = { primary, villa } が正。旧盤面の p.house は使わない（必ず null）
 *   ・ゴールに着いた時点で p.arrival に着順・現金・株・お宝・手形を固定する。査定の長さや後の株価で変わらない
 *   ・査定の出目は、演出を始める前に p.arrival.rolls へ記録する。記録があれば二度と引かない
 *   ・goaled になるのは精算が終わったあと。到着済み（arrival）・精算済み（arrival.settled）を分けて持つ
 */
const { AssetGame, MS: BASE } = require('./assetGame.js');

const FAST = !!process.env.FAST;
const MS = Object.assign({}, BASE, FAST
  ? { villa: 3000, family: 3000, familyDone: 40, familyJoin: 60, offline: 60, up: 60, down: 60 }
  : { villa: 60000, family: 25000, familyDone: 2400, familyJoin: 4000, offline: 12000, up: 4200, down: 3000 });
const SLOTS = ['primary', 'villa'], SLOT_NAME = { primary: '自宅', villa: '別荘' };
const FAMILY_ICON = { meet: 'handshake', love: 'heart', marry: 'ring', kids: 'family' };

class EstateGame extends AssetGame {
  // ---------- 状態 ----------
  resetPlayer(p) {
    super.resetPlayer(p);
    p.properties = { primary: null, villa: null };
    p.family = { relationship: 'single', partner: null, kids: 0 };
    p.arrival = null; // ゴールに着いた時点の記録 { order, cash, shares, price, stock, treasure, debt, bonus, queue, rolls, settled }
  }
  doneKeys() { return super.doneKeys().concat('villa:'); }

  // ---------- 物件 ----------
  listing(id) { return this.def.estate.listings.find((x) => x.id === id); }
  owned(p) { return SLOTS.map((k) => p.properties[k]).filter(Boolean); }
  unsold(p) { return this.owned(p).filter((x) => !x.sold); }
  hasHome(p) { return this.unsold(p).length > 0; }
  taken(id) { return [...this.players.values()].some((q) => this.owned(q).some((x) => x.id === id)); } // 売却したあとも空きには戻さない
  freeUnits(listingId) { const l = this.listing(listingId), out = []; for (let k = 0; k < l.units; k++) if (!this.taken(`${l.id}-${k}`)) out.push(`${l.id}-${k}`); return out; }
  freePlot(regionId) {
    for (let k = 0; k < this.def.housing.plotsPerRegion; k++) if (!this.taken(`${regionId}-${k}`)) return `${regionId}-${k}`;
    return null;
  }
  pctOf(type, roll) { const A = this.def.estate.appraisal; return A.table.find((r) => roll <= r[0])[1 + A.types.indexOf(type)]; }
  valueOf(base, pct) { return Math.round(base * pct / 100); }
  // 出目ごとの売値（画面の表と、実際の計算を同じ定義から作る）
  priceTable(type, base) {
    const A = this.def.estate.appraisal, k = 1 + A.types.indexOf(type);
    return A.table.map((r, i) => ({ from: i ? A.table[i - 1][0] + 1 : 1, to: r[0], pct: r[k], value: this.valueOf(base, r[k]) }));
  }
  checksLeft(p) { // この先の点検マスの数。買う前に通りすぎた分は数えない
    const now = this.tile(p.tileId), wait = now.event.type === 'maintenance' && !p.done['maint:' + now.id] && this.hasHome(p) ? 1 : 0;
    return this.board.ahead(p.tileId, p.forkChoices).filter((x) => x.event.type === 'maintenance').length + wait;
  }
  // 購入の説明に使う数字。cut は割引カードで引かれる額
  offer(p, type, v, cut) {
    const table = this.priceTable(type, v.base), checks = this.checksLeft(p), pay = v.price - (cut || 0);
    return { type, price: v.price, pay, balance: p.money - pay, maintenance: v.maintenance, checks, upkeep: checks * v.maintenance, base: v.base, low: table[0].value, high: table[table.length - 1].value, table };
  }
  houseTerms(regionId, gradeId) { const v = this.def.housing.prices[regionId][gradeId]; return { price: v.purchase, maintenance: v.maintenance, base: v.resale }; }
  // 条件は、1棟ごとに決まっている物件（homes）なら k 番目のもの、そうでなければ共通のもの
  listingTerms(l, k) { const x = l.homes ? l.homes[k] : l; return { price: x.purchase, maintenance: x.maintenance, base: x.base }; }
  unitNo(id) { return Number(id.split('-')[1]); }
  unitName(l, k) { return l.homes ? l.homes[k].name : l.unitNames ? l.unitNames[k] : l.name; }
  freeHomes(l) { return this.freeUnits(l.id).map((id) => Object.assign({ id }, this.listingTerms(l, this.unitNo(id)))); }
  coupon(p, price) { const c = this.findCard(p, 'C11'); return c ? { card: c, cut: Math.min(price, this.cardType('C11').amount) } : { card: null, cut: 0 }; }
  buyButtons(p, q, cp) {
    return {
      options: [{ key: 'buy', label: `${this.cur.fmt(q.price)}で買う`, cost: q.price, balance: q.balance, disabled: q.balance < 0, reason: q.balance < 0 ? `あと${this.cur.fmt(-q.balance)}足りません` : '' }, { key: 'back', label: '選び直す' }],
      priv: cp.card && q.balance + cp.cut >= 0 ? [{ key: 'buy:' + cp.card.iid, cardIid: cp.card.iid, label: `「新生活応援券」で ${this.cur.fmt(q.price - cp.cut)}で買う`, cost: q.price - cp.cut, balance: q.balance + cp.cut }] : []
    };
  }
  // 購入の確定。所有枠・空き・所持金をここで確かめ直し、カードと代金を同時に確定する
  buy(p, prop, terms, type, card) {
    const cut = card ? Math.min(terms.price, this.cardType('C11').amount) : 0, pay = terms.price - cut;
    if (p.properties[prop.slot] || p.done['buy:' + prop.slot] || !prop.id || this.taken(prop.id) || p.money < pay || p.money < 0) return false;
    if (card) this.consume(p, card, `購入額を${this.cur.fmt(cut)}わりびき`);
    this.tx(p, -pay, 'buy:' + prop.slot);
    p.properties[prop.slot] = Object.assign(prop, { type, price: terms.price, pricePaid: pay, maintenance: terms.maintenance, base: terms.base, purchasedAtTileId: p.tileId, sold: false, appraisal: null });
    if (this.onHouse) this.onHouse(p, prop);
    this.effect(type === 'house' ? 'house' : 'estate', p, { title: type === 'house' ? `${p.name}さんの家` : `${p.name}さんの${SLOT_NAME[prop.slot]}`, propertyId: prop.id, plotId: prop.id, regionId: prop.regionId, gradeId: prop.gradeId });
    this.log(`${p.name}さんが${prop.name}を購入（−${this.cur.fmt(pay)}）`);
    return pay;
  }

  // ---------- 自宅（T47）：種類 → 地域 → 等級 → 色と確認 ／ 種類 → マンションの確認 ----------
  land(p) {
    const t = this.tile(p.tileId), f = this.flow;
    if (this.current !== p || t.event.type !== 'maintenance') return super.land(p);
    this.motion = null; this.flow = null;
    this.show(p, { tone: f && f.sum ? 'bad' : 'neutral', delta: f ? f.sum : 0, note: this.hasHome(p) ? this.unsold(p).map((x) => `${SLOT_NAME[x.slot]} ${this.cur.fmt(x.maintenance)}`).join(' ／ ') : '住まいを持っていないので支払いなし' }, MS.event);
    this.emit();
  }
  houseRegion(p) { // 旧盤面の入口をそのまま使い、最初に種類を選ぶ
    if (p.properties.primary) { this.show(p, { note: 'すでに自宅を持っています' }, MS.event); return; }
    const H = this.def.housing, l = this.listing('condo'), min = Math.min(...H.regions.flatMap((r) => H.grades.map((g) => H.prices[r.id][g.id].purchase)));
    const plots = H.regions.some((r) => this.freePlot(r.id)), rooms = this.freeUnits('condo').length, cut = this.coupon(p, 1e9).cut, priv = [];
    const opt = (key, label, price, ok, text) => {
      const poor = p.money < price, o = { key, label, text, disabled: !ok || poor, reason: !ok ? '売り切れです' : poor ? `お金が足りません（${this.cur.fmt(price)}から）` : '' };
      if (ok && poor && p.money + cut >= price) priv.push(Object.assign({}, o, { disabled: false, reason: '', text: text + '（新生活応援券で買える）' }));
      return o;
    };
    this.ask(p, 'house', {
      event: {
        kind: 'house', icon: 'house', title: '自宅を選ぶ', text: '家を買う？ 見送ってもOK', note: `所持金 ${this.cur.fmt(p.money)}`,
        options: [opt('k:house', '一戸建て', min, plots, `3つの街・${this.cur.fmt(min)}から`), opt('k:condo', 'マンション', l.purchase, rooms > 0, `${l.place}・${this.cur.fmt(l.purchase)}`), { key: 'skip', label: '今回は見送る' }],
        detail: { step: 'kind', money: p.money, rooms }
      }, priv
    }, { step: 'kind' });
  }
  houseTown(p) {
    super.houseRegion(p);
    this.event.title = '暮らす街を選ぶ'; this.event.text = '一戸建てを建てる街を選ぼう';
    this.event.options = this.event.options.filter((o) => o.key !== 'skip').concat({ key: 'back', label: '選び直す' });
  }
  houseGrade(p, regionId) {
    const H = this.def.housing, r = H.regions.find((x) => x.id === regionId), priv = [];
    const options = H.grades.map((g) => {
      const T = this.houseTerms(regionId, g.id), q = this.offer(p, 'house', T), cp = this.coupon(p, T.price), poor = q.balance < 0;
      const o = { key: 'g:' + g.id, label: `${g.name} ${this.cur.fmt(q.price)}`, quote: q, disabled: poor, reason: poor ? `お金が足りません（あと${this.cur.fmt(-q.balance)}）` : '' };
      if (poor && q.balance + cp.cut >= 0) priv.push(Object.assign({}, o, { disabled: false, reason: '', label: o.label + '（応援券で買える）' }));
      return o;
    }).concat({ key: 'back', label: '地域を選び直す' });
    this.ask(p, 'house', { event: { kind: 'house', icon: 'house', title: `${r.name}の住宅`, text: '大きさを選ぼう', note: '売値はゴールの査定で決まります', options, detail: { step: 'grade', regionId, money: p.money } }, priv }, { step: 'grade', regionId });
  }
  houseDesign(p, d) {
    const H = this.def.housing, r = H.regions.find((x) => x.id === d.regionId), g = H.grades.find((x) => x.id === d.gradeId), T = this.houseTerms(r.id, g.id);
    const q = this.offer(p, 'house', T), b = this.buyButtons(p, q, this.coupon(p, T.price));
    this.ask(p, 'house', {
      event: { kind: 'house', icon: 'house', title: `${r.name}・${g.name}`, text: '色を選んで、購入を確認しよう', options: b.options, detail: { step: 'design', regionId: r.id, gradeId: g.id, wall: d.wall, roof: d.roof, quote: q, money: p.money } },
      priv: b.priv
    }, Object.assign({}, d, { step: 'design' }));
  }
  houseCondo(p) {
    const l = this.listing('condo'), T = this.listingTerms(l), q = this.offer(p, 'condo', T), b = this.buyButtons(p, q, this.coupon(p, T.price));
    this.ask(p, 'house', {
      event: { kind: 'house', icon: 'condo', title: l.name, text: '購入を確認しよう', options: b.options, detail: { step: 'condo', listingId: l.id, place: l.place, note: l.note, left: this.freeUnits('condo').length, quote: q, money: p.money } }, priv: b.priv
    }, { step: 'condo' });
  }
  on_house(p, key, d, card) {
    const H = this.def.housing;
    if (key === 'skip') { if (this.onHouse) this.onHouse(p, null, 'primary'); this.log(`${p.name}さんは自宅の購入を見送り`); this.nextTurn(); return; }
    if (key === 'back') {
      if (d.step === 'design') this.houseGrade(p, d.regionId); else if (d.step === 'grade') this.houseTown(p); else this.houseRegion(p);
      this.emit(); return;
    }
    if (d.step === 'kind') { if (key === 'k:house') this.houseTown(p); else if (key === 'k:condo') this.houseCondo(p); else return false; this.emit(); return; }
    if (d.step === 'region' && key.startsWith('r:')) { this.houseGrade(p, key.slice(2)); this.emit(); return; }
    if (d.step === 'grade' && key.startsWith('g:')) {
      const r = H.regions.find((x) => x.id === d.regionId);
      this.houseDesign(p, { regionId: r.id, gradeId: key.slice(2), wall: r.defaultWall, roof: r.defaultRoof });
      this.emit(); return;
    }
    const col = d.step === 'design' && this.colorKey(key);
    if (col) { const id = this.event.id; this.houseDesign(p, Object.assign({}, d, col)); this.event.id = id; this.emit(); return; }
    if (key.split(':')[0] !== 'buy') return false;
    let prop, terms, type;
    if (d.step === 'design') {
      const r = H.regions.find((x) => x.id === d.regionId), g = H.grades.find((x) => x.id === d.gradeId);
      type = 'house'; terms = this.houseTerms(r.id, g.id);
      prop = { id: this.freePlot(r.id), slot: 'primary', name: `${r.name}の${g.name}`, place: r.name, regionId: r.id, gradeId: g.id, wall: d.wall, roof: d.roof };
    } else if (d.step === 'condo') {
      const l = this.listing('condo');
      type = 'condo'; terms = this.listingTerms(l);
      prop = { id: this.freeUnits('condo')[0] || null, slot: 'primary', name: l.name, place: l.place, regionId: l.id };
    } else return false;
    const pay = this.buy(p, prop, terms, type, card);
    if (pay === false) return false;
    this.show(p, this.boughtView(p, prop, pay), MS.house);
    this.emit();
  }
  boughtView(p, x, pay) {
    return { kind: x.type === 'house' ? 'houseDone' : 'estateDone', icon: x.type, title: x.slot === 'villa' ? '別荘を購入！' : 'マイホーム購入！', text: x.type === 'house' ? `${x.place}に家が建った` : x.name, tone: 'good', delta: -pay, detail: { plotId: x.id, propertyId: x.id, type: x.type } };
  }

  // ---------- 別荘（T56 の給料のあと。通過でも着地でも1回だけ） ----------
  addTasks(tasks, t, landing) {
    super.addTasks(tasks, t, landing);
    if (t.event.type === 'family') tasks.push('family');
    if (t.event.villaOffer) tasks.push('villa', 'villaIns');
  }
  task_villa(p, t, f) {
    if (p.done['villa:' + t.id]) return;
    p.done['villa:' + t.id] = true;
    if (p.properties.villa) return;
    const L = this.def.estate.listings.filter((l) => l.slot === 'villa'), open = L.filter((l) => this.freeUnits(l.id).length);
    if (!open.length) { this.note(p, 'info', '別荘は売り切れ', 'ほかの人がすべて購入しました'); if (this.onHouse) this.onHouse(p, null, 'villa', 'soldout'); return; }
    const prices = open.flatMap((l) => (l.homes ? this.freeHomes(l).map((x) => x.price) : [l.purchase]));
    if (!prices.some((v) => p.money + this.coupon(p, v).cut >= v)) { this.note(p, 'info', '別荘は見送り', `所持金が足りませんでした（${this.cur.fmt(Math.min(...prices))}から）`); if (this.onHouse) this.onHouse(p, null, 'villa', 'poor'); return; }
    f.villa = true;
    this.villaList(p);
    return 'wait';
  }
  villaList(p) {
    const priv = [], pay = this.flow && this.flow.pay;
    const options = this.def.estate.listings.filter((l) => l.slot === 'villa').map((l) => {
      if (l.homes) { // 1棟ごとに価格が違う：地域では「空いている中でいちばん安い額から」だけを出す
        const free = this.freeHomes(l), left = free.length, min = left ? Math.min(...free.map((x) => x.price)) : 0, poor = left > 0 && p.money < min;
        return { key: 'v:' + l.id, label: l.name, text: left ? `${l.note}・${this.cur.fmt(min)}から` : l.note, left, from: min, disabled: !left || poor, reason: !left ? '売り切れです' : poor ? `お金が足りません（あと${this.cur.fmt(min - p.money)}）` : '' };
      }
      const left = this.freeUnits(l.id).length, cut = this.coupon(p, l.purchase).cut, poor = p.money < l.purchase;
      const o = { key: 'v:' + l.id, label: l.name, text: `${l.note}・${this.cur.fmt(l.purchase)}`, left, quote: this.offer(p, 'villa', this.listingTerms(l)), disabled: !left || poor, reason: !left ? '売り切れです' : poor ? `お金が足りません（あと${this.cur.fmt(l.purchase - p.money)}）` : '' };
      if (left && poor && p.money + cut >= l.purchase) priv.push(Object.assign({}, o, { disabled: false, reason: '', text: o.text + '（新生活応援券で買える）' }));
      return o;
    }).concat({ key: 'skip', label: '今回は見送る' });
    this.ask(p, 'villa', { event: { kind: 'villa', icon: 'villa', title: '別荘を買う？', text: '見送ってもOK', note: `所持金 ${this.cur.fmt(p.money)}`, options, detail: { step: 'list', money: p.money, pay: pay ? pay.total : 0 } }, priv, def: 'skip', ms: MS.villa }, { step: 'list' });
  }
  // 1棟ごとに条件が違う地域：一覧（名前・グレード・価格・空き）→ 選んだ1棟の確認
  villaHomes(p, id) {
    const l = this.listing(id), options = l.homes.map((x, k) => {
      const q = this.offer(p, 'villa', this.listingTerms(l, k)), sold = this.taken(x.id), poor = q.balance < 0;
      return { key: 'u:' + x.id, label: x.name, grade: x.grade, quote: q, free: !sold, disabled: sold || poor, reason: sold ? '売り切れです' : poor ? `お金が足りません（あと${this.cur.fmt(-q.balance)}）` : '' };
    }).concat({ key: 'back', label: '地域を選び直す' }, { key: 'skip', label: '今回は見送る' });
    this.ask(p, 'villa', { event: { kind: 'villa', icon: 'villa', title: l.name, text: '建物を選ぼう', options, detail: { step: 'homes', listingId: id, place: l.place, note: l.note, money: p.money } }, def: 'skip', ms: MS.villa }, { step: 'homes', id });
  }
  villaHome(p, id, unit) {
    const l = this.listing(id), x = l.homes[this.unitNo(unit)], q = this.offer(p, 'villa', this.listingTerms(l, this.unitNo(unit))), b = this.buyButtons(p, q, this.coupon(p, q.price));
    this.ask(p, 'villa', { event: { kind: 'villa', icon: 'villa', title: x.name, text: '購入を確認しよう', options: b.options.concat({ key: 'skip', label: '今回は見送る' }), detail: { step: 'home', listingId: id, place: l.place, note: l.note, unit, grade: x.grade, quote: q, money: p.money } }, priv: b.priv, def: 'skip', ms: MS.villa }, { step: 'home', id, unit });
  }
  villaConfirm(p, id, unit) {
    const l = this.listing(id), free = this.freeUnits(id), T = this.listingTerms(l), q = this.offer(p, 'villa', T), b = this.buyButtons(p, q, this.coupon(p, T.price));
    const pick = free.includes(unit) ? unit : free[0], units = l.unitNames.map((name, k) => ({ id: `${id}-${k}`, name, free: free.includes(`${id}-${k}`) }));
    this.ask(p, 'villa', {
      event: {
        kind: 'villa', icon: 'villa', title: l.name, text: '建物を選んで、購入を確認しよう',
        options: units.map((u) => ({ key: 'u:' + u.id, label: u.name, disabled: !u.free, reason: u.free ? '' : '売り切れです' })).concat(b.options, { key: 'skip', label: '今回は見送る' }),
        detail: { step: 'villa', listingId: id, place: l.place, note: l.note, units, unit: pick, quote: q, money: p.money }
      }, priv: b.priv, def: 'skip', ms: MS.villa
    }, { step: 'villa', id, unit: pick });
  }
  on_villa(p, key, d, card) {
    if (key === 'skip') { if (this.onHouse) this.onHouse(p, null, 'villa'); this.log(`${p.name}さんは別荘の購入を見送り`); this.runFlow(); return; }
    if (key === 'back') { if (d.step === 'home') this.villaHomes(p, d.id); else this.villaList(p); this.emit(); return; }
    if (d.step === 'homes' && key.startsWith('u:')) { const id = key.slice(2); if (!this.freeUnits(d.id).includes(id)) return false; this.villaHome(p, d.id, id); this.emit(); return; }
    if (d.step === 'list' && key.startsWith('v:')) { if (!this.freeUnits(key.slice(2)).length) return false; if (this.listing(key.slice(2)).homes) this.villaHomes(p, key.slice(2)); else this.villaConfirm(p, key.slice(2)); this.emit(); return; }
    if (d.step !== 'villa' && d.step !== 'home') return false;
    if (d.step === 'villa' && key.startsWith('u:')) { const id = this.event.id; this.villaConfirm(p, d.id, key.slice(2)); this.event.id = id; this.emit(); return; }
    if (key.split(':')[0] !== 'buy') return false;
    const l = this.listing(d.id), k = this.unitNo(d.unit);
    const prop = { id: d.unit, slot: 'villa', name: `${l.place}・${this.unitName(l, k)}`, place: l.place, regionId: l.id };
    const pay = this.buy(p, prop, this.listingTerms(l, k), 'villa', card);
    if (pay === false) return false;
    this.show(p, this.boughtView(p, prop, pay), MS.house); // 閉じたら runFlow へ戻る（advance）
    this.emit();
  }
  task_villaIns(p) {
    const x = this.insType('fire'), v = p.properties.villa;
    if (!v || v.sold || p.insurance.fire || p.money < x.premium) return;
    this.askInsurance(p, [x], '火災保険のご案内');
    return 'wait';
  }
  on_insurance(p, key, d) {
    const f = this.flow, sum = f && f.sum, r = super.on_insurance(p, key, d);
    if (f && this.tile(p.tileId).event.type === 'pay') f.sum = sum; // 給料日の表示は給料だけにする
    return r;
  }

  // ---------- 点検・保険 ----------
  maintDue(p) { return this.unsold(p).reduce((s, x) => s + x.maintenance, 0); }
  task_maint(p, t, f) {
    const due = this.maintDue(p);
    if (!due || p.done['maint:' + t.id]) return;
    const c = this.findCard(p, 'C05');
    if (c) { this.askCard(p, 'maintCard', c, `住まいの点検費 ${this.cur.fmt(due)}`, `${this.cur.fmt(Math.max(0, due - this.cardType('C05').amount))}にへらす`, `${this.cur.fmt(due)}を払う`); return 'wait'; }
    this.payMaint(p, t, f, 0);
  }
  on_maintCard(p, key, d, card) {
    let cut = 0;
    if (card) { cut = Math.min(this.cardType('C05').amount, this.maintDue(p)); this.consume(p, card, `点検費を${this.cur.fmt(cut)}へらした`); }
    this.payMaint(p, this.tile(p.tileId), this.flow, cut);
    this.runFlow();
  }
  payMaint(p, t, f, cut) {
    const m = Math.max(0, this.maintDue(p) - cut);
    if (!this.tx(p, -m, 'maint:' + t.id)) return;
    f.sum -= m; f.maint = true;
    if (!f.landing) this.setToast(`${p.name}さん 住まいの点検費 −${this.cur.fmt(m)}`);
    this.effect('money', p, { title: '住まいの点検', amount: -m });
    this.log(`${p.name}さん：住まいの点検費（−${this.cur.fmt(m)}）`);
  }
  settleAccident(p, t, f, x, cover, cut) { // 2件持っていても、起きるのは1回・1件分（自宅が優先）
    const h = x.needsHouse && this.unsold(p)[0];
    return super.settleAccident(p, t, f, h ? Object.assign({}, x, { event: `${x.event}（${SLOT_NAME[h.slot]}）` }) : x, cover, cut);
  }
  dueOf(p) { return this.checksLeft(p) * this.maintDue(p); }
  deadCards(p) {
    const ev = this.board.ahead(p.tileId, p.forkChoices).map((t) => t.event), P = p.properties;
    const home = !P.primary && ev.some((e) => e.type === 'house'), villa = !P.villa && ev.some((e) => e.villaOffer);
    return Object.assign(super.deadCards(p), { C05: !(ev.some((e) => e.type === 'maintenance') && (this.hasHome(p) || home || villa)), C11: !(home || villa) });
  }

  // ---------- 恋愛・結婚・家族（お金は動かない） ----------
  askFamily(p, t, title, text, yes, no) {
    this.ask(p, 'family', { event: { kind: 'family', icon: FAMILY_ICON[t.event.step], title, text, options: [{ key: 'yes', label: yes }, { key: 'no', label: no }], detail: { step: t.event.step, relationship: p.family.relationship, partner: p.family.partner } }, def: 'no', ms: MS.family }, { step: t.event.step });
    return 'wait';
  }
  task_family(p, t, f) {
    if (!this.once(p, t)) return;
    const s = t.event.step, r = p.family.relationship;
    if (s === 'meet') return this.askFamily(p, t, '新しい出会い', '町の集まりに顔を出してみる？', '交流する', '今回は見送る');
    if (s === 'love') return r === 'met' ? this.askFamily(p, t, 'ふたりの時間', '仲良くなった人と、これからどうする？', '交際する', '友人のまま') : this.askFamily(p, t, '新しい出会い', '気の合う人と出会った。交際してみる？', '交際する', '今回は見送る');
    if (s === 'marry') {
      if (r === 'partner') return this.askFamily(p, t, '人生の約束', '大切な人と、これからどうする？', 'プロポーズして結婚する', '今の関係を続ける');
      return this.familyDone(p, t, f, { title: 'これまでの歩み', text: '丘の上で、自分らしい毎日をふり返った' });
    }
    return this.askFamily(p, t, '家族の時間', '家族に子どもを迎える？', '子どもを迎える', '今は迎えない');
  }
  on_family(p, key, d) {
    const F = p.family, D = this.def.family, t = this.tile(p.tileId), f = this.flow, yes = key === 'yes';
    let o;
    if (d.step === 'meet') {
      if (yes) { F.relationship = 'met'; F.partner = D.partners[this.rng(D.partners.length) - 1].id; }
      o = yes ? { title: 'すてきな出会い！', text: '気の合う人と知り合った', tone: 'good' } : { title: 'またの機会に', text: '自分の時間を楽しんだ' };
    } else if (d.step === 'love') {
      if (yes) { if (!F.partner) F.partner = D.partners[this.rng(D.partners.length) - 1].id; F.relationship = 'partner'; }
      o = yes ? { title: '交際スタート！', text: 'パートナーが車に乗った', tone: 'good', join: 'partner' } : F.relationship === 'met' ? { title: '友人のまま', text: 'これからも良い友人' } : { title: 'またの機会に', text: '自分の時間を楽しんだ' };
    } else if (d.step === 'marry') {
      if (yes) F.relationship = 'married';
      o = yes ? { title: '結婚おめでとう！', text: 'ふたりの新しい生活がはじまった', tone: 'good', join: 'married' } : { title: '今の関係を続ける', text: 'ふたりのペースで歩んでいく' };
    } else {
      if (yes) F.kids = Math.min(D.maxKids, this.rng(10) <= D.twinRoll ? 2 : 1);
      o = yes ? { title: F.kids > 1 ? '家族がさらに増えた！' : '家族が増えた！', text: `子ども${F.kids}人が車に乗った`, tone: 'good', join: 'kids' } : { title: '今のままで', text: '今の暮らしを大切にする' };
    }
    if (this.onFamily) this.onFamily(p, d.step, key);
    this.log(`${p.name}さん：${o.title}`);
    if (this.familyDone(p, t, f, o) === 'wait') { this.emit(); return; }
    this.runFlow();
  }
  familyDone(p, t, f, o) {
    const { join, ...v } = o;
    if (join) this.effect('family', p, { title: o.title, join, partner: p.family.partner, kids: p.family.kids });
    f.show = Object.assign({ kind: 'familyDone', icon: FAMILY_ICON[t.event.step], detail: { step: t.event.step, join: join || null, relationship: p.family.relationship, partner: p.family.partner, kids: p.family.kids } }, v);
    if (!f.landing) { this.show(p, f.show, join ? MS.familyJoin : MS.familyDone); return 'wait'; }
  }
  landOther(p, t, f) {
    if (t.event.type === 'family') { this.show(p, f.show || { text: t.event.tileLabel }, f.show && f.show.detail && f.show.detail.join ? MS.familyJoin : MS.familyDone); return; }
    super.landOther(p, t, f);
  }

  // ---------- ゴール：到着の記録 → 物件ごとの査定 → 1回だけの精算 ----------
  landGoal(p) {
    if (p.done.goal) return;
    p.done.goal = true;
    this.finishCount += 1;
    p.finishOrder = this.finishCount;
    const fb = this.def.finishBonus, price = this.market.price, shares = p.stock.shares;
    p.arrival = {
      order: this.finishCount, cash: p.money, shares, price, stock: shares * price, treasure: p.treasures.reduce((s, x) => s + this.treasureItem(x.id).price, 0),
      debt: this.debtOf(p), bonus: fb[Math.min(this.finishCount, fb.length) - 1], queue: this.unsold(p).map((x) => x.slot), rolls: {}, settled: false
    };
    this.log(`${p.name}さんが${this.finishCount}着で${this.def.goalPlace || '鎌倉駅'}に到着！`);
    this.nextAppraisal(p);
  }
  nextAppraisal(p) {
    const A = p.arrival, slot = A.queue.find((k) => !p.properties[k].appraisal);
    if (!slot) { this.settleGoal(p); return; }
    const x = p.properties[slot];
    this.clearTimer();
    this.secret = null; this.prompt = null; this.after = null; this.spin = null; this.motion = null; this.flow = null;
    this.stage = 'await_spin';
    this.askId = this.nid();
    this.pending = { purpose: 'appraisal', rule: { slot, propertyId: x.id } };
    this.event = this.makeEvent(p, this.tile(p.tileId), { kind: 'appraisal', icon: x.type, title: `${SLOT_NAME[slot]}の査定`, text: x.name, prompt: 'ルーレットを回して売値を決めよう！', detail: Object.assign(this.appraisalView(p, x), { before: this.standings(p, slot) }) });
    this.guardOffline();
  }
  appraisalView(p, x) {
    return { propertyId: x.id, slot: x.slot, type: x.type, name: x.name, base: x.base, table: this.priceTable(x.type, x.base), order: p.arrival.order, index: p.arrival.queue.indexOf(x.slot) + 1, count: p.arrival.queue.length };
  }
  // いまの順位（見せるためだけのもの。結果には影響しない）。ほかの人の株・お宝・借金は本人だけの情報なので、ここでも使わない
  //   ゴール済み … 最終資産 ／ 査定中の本人 … 精算の見込み（まだの物件は基準額） ／ 旅の途中 … 現金と、持っている家の基準額
  standings(p, slot) {
    const A = p.arrival, homes = (q, f) => this.unsold(q).reduce((s, x) => s + f(x), 0);
    const list = this.order.map((id) => this.players.get(id)).map((q) => ({
      id: q.id, order: q.finishOrder || 99,
      v: q.goaled ? q.money : q === p ? A.cash + (this.blind ? 0 : A.treasure) + A.stock + A.bonus - A.debt + homes(q, (x) => (x.appraisal && x.slot !== slot ? x.appraisal.value : x.base)) : q.money + homes(q, (x) => x.base)
    }));
    return list.sort((a, b) => b.v - a.v || a.order - b.order).map((x) => ({ id: x.id, v: x.v }));
  }
  // 査定待ちのまま本人の回線が切れたら、しばらく待ってからサーバーが代わりに回す（同じ抽選を1回だけ）
  waitingAppraisal() { return this.phase === 'playing' && this.stage === 'await_spin' && this.pending && this.pending.purpose === 'appraisal'; }
  guardOffline() {
    if (!this.waitingAppraisal() || !this.current) return;
    if (this.current.connected) { if (this.armed && this.armed.name === 'appraisalAuto') this.clearTimer(); } else if (!this.armed) this.arm('appraisalAuto', MS.offline);
  }
  setConnected(pid, on) { const r = super.setConnected(pid, on); if (r && pid === this.currentId) this.guardOffline(); return r; }
  fire(name) {
    if (name === 'appraisalAuto') { if (this.waitingAppraisal() && !this.current.connected) this.doSpin(null, true); return; }
    return super.fire(name);
  }
  startSpin(purpose, again) {
    if (purpose !== 'appraisal') return super.startSpin(purpose, again);
    const p = this.current, slot = this.pending.rule.slot, R = p.arrival.rolls, ev = this.event;
    this.clearTimer();
    super.startSpin(purpose);
    if (R[slot] == null) R[slot] = this.spin.value; else this.spin.value = R[slot]; // 決まった出目は二度と変えない
    this.event = ev; // 回っている間も、どの物件の査定かを出しておく
  }
  resolveSpin() {
    if (this.spin && this.spin.purpose === 'move' && !this.spin.again) this.settleGuess(this.spin.value);
    if (!this.spin || this.spin.purpose !== 'appraisal') return super.resolveSpin();
    const p = this.current, slot = this.pending.rule.slot;
    if (!p || !p.arrival || p.arrival.settled) return;
    const x = this.appraise(p, slot), a = x.appraisal, d = a.value - x.base, before = this.standings(p, slot), after = this.standings(p), at = (l) => l.findIndex((q) => q.id === p.id);
    this.effect('appraisal', p, { title: `${SLOT_NAME[slot]}の査定`, propertyId: x.id, pct: a.pct, amount: a.value });
    this.log(`${p.name}さんの${SLOT_NAME[slot]}：基準 ${this.cur.fmt(x.base)} → ${this.cur.fmt(a.value)}`);
    this.show(p, { kind: 'appraisalDone', icon: x.type, title: d > 0 ? '査定アップ！' : d < 0 ? '査定ダウン' : '基準どおりの査定', text: x.name, tone: d > 0 ? 'good' : d < 0 ? 'bad' : 'neutral', detail: Object.assign(this.appraisalView(p, x), { roll: a.roll, pct: a.pct, value: a.value, before, after }) }, d > 0 || at(before) !== at(after) ? MS.up : MS.down); // 順位が動いたときは、見届けられる長さにする
    this.emit();
  }
  appraise(p, slot) {
    const x = p.properties[slot];
    if (!x.appraisal) { const roll = p.arrival.rolls[slot], pct = this.pctOf(x.type, roll); x.appraisal = { roll, pct, value: this.valueOf(x.base, pct) }; }
    return x;
  }
  advance() {
    const p = this.current;
    if (p && p.arrival && !p.arrival.settled) { this.nextAppraisal(p); this.emit(); return; }
    super.advance();
  }
  settleGoal(p) {
    const A = p.arrival;
    if (A.settled) return;
    A.settled = true;
    const sales = A.queue.map((k) => { const x = p.properties[k]; return { slot: k, id: x.id, type: x.type, name: x.name, base: x.base, roll: x.appraisal.roll, pct: x.appraisal.pct, value: x.appraisal.value }; });
    const sale = sales.reduce((s, x) => s + x.value, 0), total = A.cash + sale + A.treasure + A.stock + A.bonus - A.debt;
    for (const k of A.queue) p.properties[k].sold = true;
    p.stock.realized += A.stock - p.stock.cost; p.stock.shares = 0; p.stock.cost = 0;
    for (const d of p.debts) d.paid = true;
    p.money = total;
    p.goaled = true;
    p.result = { cash: A.cash, sale, sales, treasure: A.treasure, stock: A.stock, bonus: A.bonus, debt: A.debt, total, shares: A.shares, price: A.price };
    if (this.blind && p.treasures.length) p.result.appraised = p.treasures.map((x) => { const i = this.treasureItem(x.id); return { name: i.name, price: i.price, iconKey: i.iconKey }; }); // ここではじめて値段を発表する
    this.pending = { purpose: 'move', rule: null };
    this.effect('goal', p, { title: `${A.order}着でゴール`, amount: total - A.cash });
    this.show(p, { kind: 'goal', title: `${A.order}着で${this.def.goalPlace || '鎌倉駅'}に到着！`, tone: 'good', delta: total, text: '旅の終わりに、資産を精算しました', detail: { result: p.result } }, MS.goal);
    this.log(`${p.name}さんがゴール！（最終資産 ${this.cur.fmt(total)}）`);
  }

  // ---------- 待っている人の予想（お金も順位も動かない） ----------
  //   ほかの人が回す前に、数字が「1〜5」か「6〜10」かを選ぶ。何を選んだかは本人にだけ見せ、回し直しがあっても最初の数字で決める
  initState() { super.initState(); this.guess = null; this.guessScore = {}; }
  stateKeys() { return super.stateKeys().concat('guess', 'guessScore'); }
  canGuess(pid) { return this.phase === 'playing' && !!this.currentId && pid !== this.currentId && this.players.has(pid) && !!this.pending && this.pending.purpose === 'move'; }
  makeGuess(pid, key, askId) {
    if ((key !== 'low' && key !== 'high') || this.stage !== 'await_spin' || askId !== this.askId || !this.canGuess(pid)) return false;
    if (!this.guess || this.guess.ask !== askId) this.guess = { ask: askId, picks: {}, value: null };
    if (this.guess.picks[pid] === key) return false;
    this.guess.picks[pid] = key;
    this.emit();
    return true;
  }
  settleGuess(value) {
    const G = this.guess;
    if (!G || G.ask !== this.askId || G.value != null) return;
    G.value = value;
    for (const pid of Object.keys(G.picks)) { const s = this.guessScore[pid] = this.guessScore[pid] || { hit: 0, n: 0 }; s.n++; if (this.hitOf(G, pid)) s.hit++; }
  }
  hitOf(G, pid) { return (G.value <= 5 ? 'low' : 'high') === G.picks[pid]; }
  guessView(pid) {
    if (!this.canGuess(pid)) return null;
    const G = this.guess && this.guess.ask === this.askId ? this.guess : null, pick = (G && G.picks[pid]) || null, s = this.guessScore[pid] || { hit: 0, n: 0 };
    return { pick, ok: pick && G.value != null ? this.hitOf(G, pid) : null, hit: s.hit, n: s.n };
  }
  me(pid) { const m = super.me(pid); return m && Object.assign(m, { guess: this.guessView(pid) }); }
  // 結果発表で名前を出す、いちばん多く当てた人（同じ数なら全員）
  guessBest() {
    const l = this.order.filter((id) => this.guessScore[id]).map((id) => Object.assign({ id }, this.guessScore[id])), top = Math.max(0, ...l.map((x) => x.hit));
    return top ? l.filter((x) => x.hit === top) : [];
  }

  // ---------- 見え方 ----------
  assetsOf(p) {
    const a = super.assetsOf(Object.assign({}, p, { house: { resale: 0 } })), U = this.unsold(p);
    const list = this.owned(p).map((x) => {
      const t = this.priceTable(x.type, x.base);
      return { id: x.id, slot: x.slot, type: x.type, name: x.name, place: x.place, pricePaid: x.pricePaid, base: x.base, low: t[0].value, high: t[t.length - 1].value, table: t, maintenance: x.maintenance, checks: x.sold ? 0 : this.checksLeft(p), sold: x.sold, appraisal: x.appraisal };
    });
    const sum = (k) => list.filter((x) => !x.sold).reduce((s, x) => s + (x.appraisal ? x.appraisal.value : x[k]), 0);
    const rest = a.cash + a.treasure + a.stock - a.due - a.debt, house = U.length ? sum('base') : 0;
    return Object.assign(a, { house, properties: list, estimate: rest + house, low: rest + sum('low'), high: rest + sum('high') });
  }
  playerView(p) {
    const h = p.properties.primary, F = p.family, pub = (x) => x && { id: x.id, slot: x.slot, type: x.type, name: x.name, place: x.place, regionId: x.regionId, gradeId: x.gradeId, plotId: x.id, wall: x.wall, roof: x.roof, pricePaid: x.pricePaid, sold: x.sold, appraisal: x.appraisal };
    return Object.assign(super.playerView(p), {
      house: h && h.type === 'house' ? { owning: true, sold: h.sold, regionId: h.regionId, gradeId: h.gradeId, plotId: h.id, wall: h.wall, roof: h.roof } : null,
      properties: { primary: pub(h), villa: pub(p.properties.villa) }, family: F, married: F.relationship === 'married', kids: F.kids, arrival: p.arrival
    });
  }
  snapshot() {
    const left = {};
    for (const l of this.def.estate.listings) left[l.id] = this.freeUnits(l.id).length;
    return Object.assign(super.snapshot(), { estate: { left } }, this.phase === 'over' ? { guessBest: this.guessBest() } : null);
  }

  // ---------- 復元 ----------
  importState(o) {
    const ok = super.importState(o);
    if (ok) this.guardOffline();
    return ok;
  }
  // 暗号化した控えがないときだけ使う。画面に出ていた情報から戻し、価格と査定額は必ず盤面の定義から計算し直す
  restore(s) {
    this.warnings = [];
    const ok = super.restore(s);
    if (ok && this.warnings.length) { // 欠けた・食い違った記録は、だまって進めず大画面に出す
      for (const m of this.warnings) this.log(m);
      this.setToast(this.warnings[0]);
      this.emit();
    }
    return ok;
  }
  restorePlayer(p, q) {
    p.house = null;
    delete p.done.house;
    const warn = (m) => this.warnings.push(`${p.name}さん：${m}`), H = this.def.housing, P = q.properties || {}, roll = (v) => Number.isInteger(v) && v >= 1 && v <= 10;
    for (const slot of SLOTS) {
      const x = P[slot];
      if (!x || typeof x.id !== 'string') continue;
      const m = /^([a-z]+)-(\d)$/.exec(x.id), l = m && this.listing(m[1]), k = m ? Number(m[2]) : -1;
      let y = null, T, type;
      if (l && l.slot === slot && k < l.units) { T = this.listingTerms(l, k); type = l.type; y = { name: l.homes || l.unitNames ? `${l.place}・${this.unitName(l, k)}` : l.name, place: l.place, regionId: l.id }; }
      else if (m && slot === 'primary' && H.prices[m[1]] && H.prices[m[1]][x.gradeId] && k < H.plotsPerRegion) {
        const R = H.regions.find((z) => z.id === m[1]), g = H.grades.find((z) => z.id === x.gradeId), c = this.colorKey(`c:${x.wall}:${x.roof}`) || { wall: R.defaultWall, roof: R.defaultRoof };
        T = this.houseTerms(R.id, g.id); type = 'house'; y = { name: `${R.name}の${g.name}`, place: R.name, regionId: R.id, gradeId: g.id, wall: c.wall, roof: c.roof };
      }
      if (!y || this.taken(x.id)) { warn('住まいの記録に食い違いがあり、1件を戻せませんでした'); continue; }
      const paid = Number.isInteger(x.pricePaid) && x.pricePaid >= T.price - this.cardType('C11').amount && x.pricePaid <= T.price ? x.pricePaid : T.price;
      p.properties[slot] = Object.assign({ id: x.id, slot }, y, { type, price: T.price, pricePaid: paid, maintenance: T.maintenance, base: T.base, purchasedAtTileId: slot === 'villa' ? 'T56' : 'T47', sold: q.goaled === true, appraisal: null });
      p.done['buy:' + slot] = true;
      if (q.goaled === true && x.appraisal && roll(x.appraisal.roll)) { const pct = this.pctOf(type, x.appraisal.roll); p.properties[slot].appraisal = { roll: x.appraisal.roll, pct, value: this.valueOf(T.base, pct) }; }
    }
    const F = q.family || {};
    if (['met', 'partner', 'married'].includes(F.relationship)) { p.family.relationship = F.relationship; p.family.partner = (this.def.family.partners.find((x) => x.id === F.partner) || this.def.family.partners[0]).id; }
    if (Number.isInteger(F.kids)) p.family.kids = Math.max(0, Math.min(this.def.family.maxKids, F.kids));
    const A = q.arrival, n = (v) => Number.isSafeInteger(v) && v >= 0;
    if (!A || typeof A !== 'object') return;
    const good = [A.cash, A.shares, A.price, A.stock, A.treasure, A.debt, A.bonus].every(n) && Number.isInteger(A.order) && A.order > 0 && A.stock === A.shares * A.price && A.bonus === this.def.finishBonus[Math.min(A.order, this.def.finishBonus.length) - 1];
    if (!good) { warn('ゴール時の記録が読めませんでした。結果を確認してください'); if (!q.goaled) p.done.goal = false; return; }
    const rolls = {}, queue = SLOTS.filter((k) => p.properties[k]);
    for (const k of queue) if (A.rolls && roll(A.rolls[k])) rolls[k] = A.rolls[k];
    p.arrival = { order: A.order, cash: A.cash, shares: A.shares, price: A.price, stock: A.stock, treasure: A.treasure, debt: A.debt, bonus: A.bonus, queue, rolls, settled: q.goaled === true };
    if (q.goaled === true) {
      const sales = queue.filter((k) => p.properties[k].appraisal).map((k) => { const x = p.properties[k]; return Object.assign({ slot: k, id: x.id, type: x.type, name: x.name, base: x.base }, x.appraisal); });
      const sale = sales.reduce((s, x) => s + x.value, 0), total = A.cash + sale + A.treasure + A.stock + A.bonus - A.debt;
      if (total === p.money) p.result = { cash: A.cash, sale, sales, treasure: A.treasure, stock: A.stock, bonus: A.bonus, debt: A.debt, total, shares: A.shares, price: A.price };
      else warn('精算の内訳が合計と合わないため、内訳は表示しません');
      return;
    }
    // 査定の途中：着順と金額はそのまま。すでに決まった出目も引き直さない
    p.money = A.cash; p.finishOrder = A.order; p.done.goal = true;
  }
  resumeAt(p) {
    if (!p.arrival || p.arrival.settled) return false;
    const now = p.arrival.queue.filter((k) => p.arrival.rolls[k] != null);
    for (const k of now) this.appraise(p, k);
    this.nextAppraisal(p);
    this.emit();
    return true;
  }
}

module.exports = { EstateGame, MS, SLOTS, SLOT_NAME };
