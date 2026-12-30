'use strict';
/*
 * ドル盤面（kamakura-82-v3）のゲーム進行。仕事・カード・家のルール（LifeGame）に、次の4つを足す。
 *   お宝     … 部屋全体で16個。残りの個数から等確率で引き、ゴールで一度だけ現金になる
 *   保険     … 生命・自動車・火災。加入は自由。対応する出費に自動で1回だけ使う
 *   株       … 共通の1銘柄。株マスで1株ずつ売り買いし、ゴールの時点の値で自動売却
 *   約束手形 … 必ず払うお金が足りないときだけ、$1,000 単位で自動の借り入れ。給料日に自動で返す
 *
 * 約束ごと（lifeGame.js に加えて）
 *   ・現金はマイナスにならない。マイナスになり得るのは、ゴールで精算した最終結果だけ
 *   ・お宝の中身・保険・株数・手形は本人だけに見せる（me）。全員には、現金と「獲得した」という事実、共通の株価だけを出す
 *   ・通過の効果は flow.tasks に入れる。選択や演出で止まっても、残りの移動はここから続ける
 */
const { LifeGame, MS: BASE } = require('./lifeGame.js');

const FAST = !!process.env.FAST;
const MS = Object.assign({}, BASE, FAST ? { trade: 3000, notice: 30, treasure: 40 } : { trade: 25000, notice: 2200, treasure: 3000 });
const TILE_ICON = { treasure: 'chest', insurance: 'shield', accident: 'alert', stock: 'stock' };

class AssetGame extends LifeGame {
  // ---------- 状態 ----------
  initState() {
    super.initState();
    const A = this.def.assets;
    this.market = { price: A.stock.start, history: [A.stock.start], last: null };
    this.treasureStock = Object.fromEntries(A.treasure.items.map((x) => [x.id, x.stock]));
    this.secret = null; // 今のイベントのうち、本人だけに見せる中身 { eventId, playerId, … }
  }
  resetPlayer(p) {
    super.resetPlayer(p);
    p.treasures = [];                                        // [{ id, tileId }]
    p.stock = { shares: 0, cost: 0, realized: 0, trades: 0 }; // cost は今持っている株の取得額の合計
    p.insurance = {};                                        // { life: 'active' | 'used' }
    p.debts = [];                                            // 約束手形 [{ id, tileId, principal, face, paid }]
    p.notes = [];                                            // 本人だけへの短い知らせ
  }
  stateKeys() { return super.stateKeys().concat('market', 'treasureStock', 'secret'); }
  doneKeys() { return super.doneKeys().concat('pass:'); }
  get moneyMin() { return 0; }
  get moneyMax() { return 9999999; }
  get lostNote() { return '手札・お宝・株・保険・約束手形は戻せませんでした'; }
  restoreShared(s) {
    const S = this.def.assets.stock, m = s.market, ok = (v) => Number.isInteger(v) && v >= S.min && v <= S.max;
    if (!m || !ok(m.price)) return;
    const h = Array.isArray(m.history) ? m.history.filter(ok).slice(-12) : [];
    this.market = { price: m.price, history: h.length ? h : [m.price], last: null };
  }
  insType(id) { return this.def.assets.insurance.types.find((x) => x.id === id); }
  treasureItem(id) { return this.def.assets.treasure.items.find((x) => x.id === id); }
  note(p, kind, title, text, amount) {
    p.notes.push({ id: this.nid(), turnId: this.turnId, kind, title, text, amount: amount || 0 });
    if (p.notes.length > 8) p.notes.shift();
  }
  beginTurn(pid) { this.secret = null; super.beginTurn(pid); }
  makeEvent(p, t, o) {
    const e = super.makeEvent(p, t, o);
    if (!(o && o.icon) && TILE_ICON[t.event.type]) e.icon = TILE_ICON[t.event.type];
    return e;
  }
  show(p, o, ms, after) {
    const { secret, ...pub } = o;
    super.show(p, pub, ms, after);
    this.secret = secret ? Object.assign({ eventId: this.event.id, playerId: p.id }, secret) : null;
  }
  ask(p, name, o, data) { this.secret = null; super.ask(p, name, o, data); }
  // 通過の途中で見せたもの（お宝・保険の適用など）を閉じたら、残りの移動を続ける
  advance() {
    if (this.flow && this.motion && this.current) { this.clearTimer(); this.secret = null; this.runFlow(); return; }
    super.advance();
  }

  // ---------- 現金と約束手形 ----------
  tx(p, amount, key) {
    if (!Number.isSafeInteger(amount)) throw new Error('金額が整数ではない: ' + amount);
    if (key && p.done[key]) return false;
    if (p.money + amount < 0) this.borrow(p, -(p.money + amount));
    return super.tx(p, amount, key);
  }
  borrow(p, short) {
    const N = this.def.assets.note, n = Math.ceil(short / N.principal);
    for (let i = 0; i < n; i++) p.debts.push({ id: this.nid(), tileId: p.tileId, principal: N.principal, face: N.face, paid: false });
    p.money += n * N.principal;
    this.note(p, 'loan', `約束手形で${this.cur.fmt(n * N.principal)}を借りた`, `給料日に${this.cur.fmt(n * N.face)}を自動で返します`, n * N.principal);
    if (this.onDebt) this.onDebt(p, 'loan', n);
  }
  owed(p) { return p.debts.filter((d) => !d.paid); }
  debtOf(p) { return this.owed(p).reduce((s, d) => s + d.face, 0); }
  afterPay(p) {
    const N = this.def.assets.note;
    let n = 0, sum = 0;
    for (const d of this.owed(p)) {
      if (p.money - d.face < N.keepCash) break;
      p.money -= d.face; d.paid = true; n++; sum += d.face;
    }
    if (!n) return;
    this.note(p, 'repay', `約束手形を${n}枚返した`, `${this.cur.signed(-sum)} ／ 残り ${this.cur.fmt(this.debtOf(p))}`, -sum);
    if (this.onDebt) this.onDebt(p, 'repay', n);
  }

  // ---------- 通過・着地の効果 ----------
  addTasks(tasks, t, landing) {
    const ev = t.event;
    if (TILE_ICON[ev.type] && (ev.timing === 'pass' || landing)) tasks.push(ev.type);
  }
  once(p, t) {
    if (p.done['pass:' + t.id]) return false;
    p.done['pass:' + t.id] = true;
    return true;
  }
  spot(p) { return p.tileId; } // いま処理しているマス（二重に確定しないための印に使う）
  hasHome(p) { return !!p.house && !p.house.sold; }

  // お宝
  get blind() { return !!this.def.assets.treasure.secret; } // 値段をゴールの精算まで伏せる盤面（110マス版の第3版）
  task_treasure(p, t, f) {
    if (!this.once(p, t)) return;
    const T = this.def.assets.treasure, S = this.treasureStock, total = T.items.reduce((s, x) => s + S[x.id], 0);
    if (p.treasures.length >= T.maxPerPlayer) { f.msg = `お宝は${T.maxPerPlayer}個まで。今回は見送りです`; return; }
    if (total < 1) { f.msg = 'お宝はすべて出てしまいました'; return; }
    let r = this.rng(total), item = null;
    for (const x of T.items) { r -= S[x.id]; if (r <= 0) { item = x; break; } }
    S[item.id] -= 1;
    p.treasures.push({ id: item.id, tileId: t.id });
    if (this.onTreasure) this.onTreasure(p, item);
    this.effect('treasure', p, { title: 'お宝を獲得' });
    this.log(`${p.name}さんがお宝を1個獲得`);
    f.show = {
      kind: 'treasure', icon: 'chest', title: 'お宝を獲得！', text: 'ゴールで現金になります', tone: 'good', note: '中身は本人のスマホで見られます',
      secret: { treasure: { id: item.id, name: item.name, price: item.price, iconKey: item.iconKey, rare: item.stock === 1 } }
    };
    if (!f.landing) { this.show(p, f.show, MS.treasure); return 'wait'; }
  }

  // 保険の加入（1つの画面で、必要な分だけ選ぶ）
  insOffers(p, t) { return t.event.offers.map((id) => this.insType(id)).filter((x) => !p.insurance[x.id] && (!x.needsHouse || this.hasHome(p))); }
  task_insurance(p, t, f) {
    if (!this.once(p, t)) return;
    const list = this.insOffers(p, t);
    if (!list.length) { f.msg = '住宅を持っていないので対象外です'; return; }
    if (!list.some((x) => p.money >= x.premium)) { f.msg = '保険料に足りないので見送りました'; this.note(p, 'info', '保険は見送り', '保険料に所持金が足りませんでした'); return; }
    this.askInsurance(p, list, t.event.title);
    return 'wait';
  }
  askInsurance(p, list, title) {
    const priv = [];
    for (let m = 1; m < 1 << list.length; m++) {
      const s = list.filter((_, i) => m & (1 << i)), cost = s.reduce((a, x) => a + x.premium, 0), balance = p.money - cost;
      priv.push({ key: 'ins:' + s.map((x) => x.id).join('+'), label: `${s.map((x) => x.name).join('と')}に加入`, cost, balance, disabled: balance < 0, reason: balance < 0 ? `あと${this.cur.fmt(-balance)}足りません` : '' });
    }
    this.ask(p, 'insurance', {
      event: {
        kind: 'insurance', title, text: '対応する出費に1回だけ、自動で使われます', options: [{ key: 'no', label: '加入しない' }],
        detail: { offers: list.map(({ id, name, premium, loss, cover, event, iconKey }) => ({ id, name, premium, loss, cover, event, iconKey })) }
      }, priv, def: 'no', ms: MS.trade
    }, { ids: list.map((x) => x.id) });
  }
  on_insurance(p, key, d) {
    const f = this.flow;
    if (key !== 'no') {
      const s = key.slice(4).split('+').map((id) => this.insType(id)), cost = s.reduce((a, x) => a + x.premium, 0);
      if (s.some((x) => !d.ids.includes(x.id) || p.insurance[x.id]) || p.money < cost) return false; // 保険料は現金だけ。借り入れはしない
      this.tx(p, -cost, 'ins:' + this.spot(p));
      for (const x of s) { p.insurance[x.id] = 'active'; if (this.onInsure) this.onInsure(p, x, 'buy'); }
      f.sum -= cost;
      this.note(p, 'insurance', `${s.map((x) => x.name).join('・')}に加入`, this.cur.signed(-cost), -cost);
      f.msg = '保険の手続きをした';
    } else { f.msg = '保険には加入しなかった'; if (this.onInsure) this.onInsure(p, null, 'skip'); }
    this.log(`${p.name}さんが保険の窓口に寄った`);
    this.runFlow();
  }

  // 保険に対応する出費。1〜10を1回だけ引き、3以下で発生する
  task_accident(p, t, f) {
    if (!this.once(p, t)) return;
    const x = this.insType(t.event.insurance);
    if (x.needsHouse && !this.hasHome(p)) { f.msg = '住宅を持っていないので影響なし'; return; }
    const hit = this.roll10() <= this.def.assets.insurance.hitMax;
    if (this.onAccident) this.onAccident(p, x, hit, p.insurance[x.id] === 'active');
    if (!hit) { f.msg = '何ごともなく通過した'; if (!f.landing) this.setToast(`${p.name}さん ${t.event.title}：何もなし`); return; }
    if (p.insurance[x.id] === 'active') { p.insurance[x.id] = 'used'; return this.settleAccident(p, t, f, x, x.cover, 0); }
    // 未加入で、このマスに止まったときだけ、お守りのカードを選べる
    const c = f.landing && this.findCard(p, 'C04');
    if (c) {
      const cut = Math.min(this.cardType('C04').amount, x.loss);
      this.askCard(p, 'accidentCard', c, `${t.event.title}：${this.cur.signed(-x.loss)}`, `支払いを ${this.cur.fmt(x.loss - cut)}にへらす`, 'そのまま払う');
      return 'wait';
    }
    return this.settleAccident(p, t, f, x, 0, 0);
  }
  on_accidentCard(p, key, d, card) {
    const t = this.tile(p.tileId), x = this.insType(t.event.insurance), cut = card ? Math.min(this.cardType('C04').amount, x.loss) : 0;
    if (card) this.consume(p, card, `支払いを${this.cur.fmt(cut)}へらした`);
    this.settleAccident(p, t, this.flow, x, 0, cut);
    this.runFlow();
  }
  settleAccident(p, t, f, x, cover, cut) {
    const net = x.loss - cover - cut, lines = [{ label: '損失', amount: -x.loss }];
    if (cover) lines.push({ label: x.name, amount: cover });
    if (cut) lines.push({ label: 'お守り', amount: cut });
    const before = this.owed(p).length;
    this.tx(p, -net, 'acc:' + t.id);
    f.sum -= net;
    if (cover) this.note(p, 'insurance', `${x.name}が使われた`, `${this.cur.signed(cover)}を補償`, cover);
    this.effect('money', p, { title: t.event.title, amount: -net });
    this.log(`${p.name}さん：${t.event.title}（${this.cur.signed(-net)}）`);
    f.show = { kind: 'accident', title: t.event.title, text: x.event, tone: 'bad', delta: -net, secret: { lines: lines.concat({ label: '実際の支払い', amount: -net, total: true }), loans: this.owed(p).length - before } };
    if (!f.landing) { this.show(p, f.show, MS.notice); return 'wait'; }
  }

  // 株
  moveMarket(p, t) {
    const S = this.def.assets.stock, r = this.roll10(), d = S.moves.find((m) => r <= m[0])[1], from = this.market.price;
    const to = Math.max(S.min, Math.min(S.max, from + d));
    this.market.price = to;
    this.market.history = this.market.history.concat(to).slice(-12);
    this.market.last = { id: this.nid(), from, to, delta: to - from };
    this.effect('market', p, { title: S.name, from, to, amount: to - from });
    this.setToast(to === from ? `${S.name}は ${this.cur.fmt(to)} のまま` : `${S.name} ${to > from ? '上昇' : '下落'} ${this.cur.fmt(from)} → ${this.cur.fmt(to)}`);
    this.log(`${S.name}：${this.cur.fmt(from)} → ${this.cur.fmt(to)}`);
    if (this.onMarket) this.onMarket(p, t, to);
  }
  task_stock(p, t, f) {
    if (!this.once(p, t)) return;
    const S = this.def.assets.stock;
    if (t.event.update) this.moveMarket(p, t);
    if (S.limit === 'cash') return this.askTrade(p, t, f);
    const price = this.market.price, n = p.stock.shares, canBuy = n < S.maxShares && p.money >= price;
    if (!canBuy && !n) { f.msg = `株価は ${this.cur.fmt(price)}。所持金が足りず見送りました`; this.note(p, 'info', '株は見送り', `株価 ${this.cur.fmt(price)} に所持金が足りませんでした`); if (this.onTrade) this.onTrade(p, t, 'poor'); return; }
    const priv = [
      { key: 'buy', label: '1株買う', cost: price, balance: p.money - price, shares: n + 1, disabled: !canBuy, reason: n >= S.maxShares ? `${S.maxShares}株まで持てます` : !canBuy ? '所持金が足りません' : '' },
      { key: 'sell', label: '1株売る', cost: -price, balance: p.money + price, shares: n - 1, disabled: !n, reason: n ? '' : '株を持っていません' }
    ];
    this.ask(p, 'stock', {
      event: { kind: 'stock', title: S.name, text: t.event.tileLabel, options: [{ key: 'no', label: '何もしない' }], detail: { price, history: this.market.history, last: t.event.update ? this.market.last : null } },
      priv, def: 'no', ms: MS.trade
    }, { price });
    return 'wait';
  }
  // 所持金で買えるだけ買える盤面：株数を選んで、買う・売る・見送るのどれか1つを1回だけ
  maxBuy(p) { return Math.floor(Math.max(0, p.money) / this.market.price); } // いま持っている株の数は関係ない
  askTrade(p, t, f) {
    const S = this.def.assets.stock, price = this.market.price, n = p.stock.shares, max = this.maxBuy(p);
    if (!max && !n) { f.msg = `株価は ${this.cur.fmt(price)}。所持金が足りず見送りました`; this.note(p, 'info', '株は見送り', `株価 ${this.cur.fmt(price)} に所持金が足りませんでした`); if (this.onTrade) this.onTrade(p, t, 'poor'); return; }
    this.ask(p, 'stock', {
      event: { kind: 'stock', title: S.name, text: '買う・売る・見送るを1回だけ選べます', options: [{ key: 'no', label: '見送る' }], detail: { price, history: this.market.history, last: null, byCash: true } },
      priv: [{ key: 'buy', label: '買う', max, disabled: !max, reason: max ? '' : '所持金が足りません' }, { key: 'sell', label: '売る', max: n, disabled: !n, reason: n ? '' : '株を持っていません' }], def: 'no', ms: MS.trade
    }, { price, byCash: true });
    return 'wait';
  }
  tradeOf(key) { const m = /^(buy|sell):([1-9]\d{0,8})$/.exec(key), n = m && Number(m[2]); return m && Number.isSafeInteger(n) ? { act: m[1], n } : null; }
  amountKey(key) { return !!this.prompt && this.prompt.name === 'stock' && !!this.prompt.data.byCash && !!this.tradeOf(key); }
  choose(pid, isHost, key, eventId) { // 株の注文は、どの画面で決めたものかが分からなければ受け取らない
    if (this.prompt && this.prompt.name === 'stock' && this.prompt.data.byCash && eventId == null) return false;
    return super.choose(pid, isHost, key, eventId);
  }
  trade(p, key) {
    const o = this.tradeOf(key), price = this.market.price, k = p.stock;
    if (!o || o.n > (o.act === 'buy' ? this.maxBuy(p) : k.shares)) return false; // 買い越し・売り越し・株数なしは受け取らない
    const total = o.n * price;
    if (!Number.isSafeInteger(total) || !this.tx(p, o.act === 'buy' ? -total : total, 'trade:' + this.spot(p))) return false;
    if (o.act === 'buy') { k.shares += o.n; k.cost += total; this.flow.sum -= total; } else {
      const base = o.n === k.shares ? k.cost : Math.round(k.cost * o.n / k.shares); // 取得額は株数の割合で減らす。全部売れば 0
      k.shares -= o.n; k.cost -= base; k.realized += total - base; this.flow.sum += total;
    }
    k.trades += 1;
    this.note(p, 'stock', `株を${o.n}株${o.act === 'buy' ? '買った' : '売った'}`, `${this.cur.signed(o.act === 'buy' ? -total : total)} ／ 持ち株 ${k.shares}株`, o.act === 'buy' ? -total : total);
    return true;
  }
  on_stock(p, key, d) {
    const f = this.flow, S = this.def.assets.stock, price = this.market.price, k = p.stock;
    if (price !== d.price) return false;
    if (d.byCash) {
      if (key !== 'no' && !this.trade(p, key)) return false;
      if (this.onTrade) this.onTrade(p, this.tile(p.tileId), key);
      f.msg = `株価は ${this.cur.fmt(price)}`;
      this.log(`${p.name}さんが株の取引を終えた`);
      this.runFlow();
      return;
    }
    if (key === 'buy') {
      if (k.shares >= S.maxShares || p.money < price) return false; // 借り入れでは買えない
      this.tx(p, -price, 'trade:' + this.spot(p));
      k.shares += 1; k.cost += price; f.sum -= price;
    } else if (key === 'sell') {
      if (k.shares < 1) return false;
      const base = Math.round(k.cost / k.shares);
      this.tx(p, price, 'trade:' + this.spot(p));
      k.shares -= 1; k.cost -= base; k.realized += price - base; f.sum += price;
    }
    if (key !== 'no') { k.trades += 1; this.note(p, 'stock', key === 'buy' ? '株を1株買った' : '株を1株売った', `${this.cur.signed(key === 'buy' ? -price : price)} ／ 持ち株 ${k.shares}株`, key === 'buy' ? -price : price); }
    if (this.onTrade) this.onTrade(p, this.tile(p.tileId), key);
    f.msg = `株価は ${this.cur.fmt(price)}`;
    this.log(`${p.name}さんが株の取引を終えた`);
    this.runFlow();
  }

  landOther(p, t, f) {
    if (!TILE_ICON[t.event.type]) { super.landOther(p, t, f); return; }
    if (f.show) { this.show(p, f.show, f.show.kind === 'treasure' ? MS.treasure : MS.notice); return; }
    this.show(p, { text: f.msg || t.event.tileLabel, delta: f.sum || 0 }, MS.event);
  }

  // ---------- カードの抽選：この先のマスで使う場面が残っているかで決める ----------
  deadCards(p) {
    const ev = this.board.ahead(p.tileId, p.forkChoices).map((t) => t.event), has = (fn) => ev.some(fn);
    const career = has((e) => e.review || e.careerOption), house = !p.house && has((e) => e.type === 'house');
    return {
      C04: !has((e) => e.type === 'money' && e.delta < 0),
      C05: !(this.hasHome(p) ? has((e) => e.type === 'maintenance') : house),
      C06: !career && !has((e) => e.type === 'training'), C07: !career,
      C10: !has((e) => e.type === 'chance'), C11: !house,
      C12: !has((e) => e.type === 'money' && (e.tags || []).includes('local'))
    };
  }

  // ---------- ゴール：現金・家・お宝・株・着順・手形を、1回でまとめて精算する ----------
  landGoal(p) {
    if (p.done.goal) return;
    p.done.goal = true;
    this.finishCount += 1;
    p.finishOrder = this.finishCount;
    p.goaled = true;
    const fb = this.def.finishBonus, bonus = fb[Math.min(this.finishCount, fb.length) - 1], cash = p.money, price = this.market.price;
    const sale = this.hasHome(p) ? p.house.resale : 0, treasure = p.treasures.reduce((s, x) => s + this.treasureItem(x.id).price, 0);
    const shares = p.stock.shares, stock = shares * price, debt = this.debtOf(p), total = cash + sale + treasure + stock + bonus - debt;
    if (this.hasHome(p)) p.house.sold = true;
    p.stock.realized += stock - p.stock.cost; p.stock.shares = 0; p.stock.cost = 0;
    for (const d of p.debts) d.paid = true;
    p.money = total;
    p.result = { cash, sale, treasure, stock, bonus, debt, total, shares, price };
    this.effect('goal', p, { title: `${this.finishCount}着でゴール`, amount: total - cash });
    this.show(p, { kind: 'goal', title: `${this.finishCount}着で${this.def.goalPlace || '鎌倉駅'}に到着！`, tone: 'good', delta: total, text: '旅の終わりに、資産を精算しました', detail: { result: p.result } }, MS.goal);
    this.log(`${p.name}さんが${this.finishCount}着でゴール！（最終資産 ${this.cur.fmt(total)}）`);
  }

  // ---------- 見え方 ----------
  dueOf(p) { return this.hasHome(p) ? this.def.tiles.filter((x) => x.event.type === 'maintenance' && !p.done['maint:' + x.id]).length * p.house.maintenance : 0; }
  assetsOf(p) {
    const price = this.market.price, k = p.stock, house = this.hasHome(p) ? p.house.resale : 0, due = this.dueOf(p), debt = this.debtOf(p);
    const treasures = p.treasures.map((x) => { const i = this.treasureItem(x.id); return { id: i.id, name: i.name, price: this.blind && !p.goaled ? null : i.price, iconKey: i.iconKey, rare: i.stock === 1 }; }); // 値段を伏せている間は、本人にも送らない
    const treasure = p.goaled ? 0 : treasures.reduce((s, x) => s + x.price, 0), value = k.shares * price;
    return {
      cash: p.money, house, treasure, stock: value, due, debt, estimate: p.money + house + treasure + value - due - debt,
      treasures, shares: k.shares, cost: k.cost, gain: value - k.cost, realized: k.realized, notes: this.owed(p).length,
      insurance: this.def.assets.insurance.types.map((x) => ({ id: x.id, name: x.name, state: p.insurance[x.id] || 'none', cover: x.cover }))
    };
  }
  me(pid) {
    const m = super.me(pid), p = this.players.get(pid);
    if (!m) return null;
    const s = this.secret && this.event && this.secret.eventId === this.event.id && this.secret.playerId === pid ? this.secret : null;
    return Object.assign(m, { assets: this.assetsOf(p), secret: s, notes: p.notes });
  }
  playerView(p) {
    return Object.assign(super.playerView(p), { assets: { cash: p.money } }); // 資産の内訳は本人だけ
  }
  snapshot() {
    const S = this.def.assets.stock;
    return Object.assign(super.snapshot(), { currency: 'USD', market: { name: S.name, price: this.market.price, history: this.market.history, last: this.market.last } });
  }
}

module.exports = { AssetGame, MS };
