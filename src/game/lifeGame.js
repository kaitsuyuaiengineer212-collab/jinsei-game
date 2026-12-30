'use strict';
/*
 * 仕事・カード・家のルール（ruleset: 'life'）のゲーム進行。盤面 kamakura-72-v2 はこのクラスをそのまま使い、
 * ドル盤面 kamakura-82-v3 は、これを継承した assetGame.js（お宝・保険・株・約束手形）を使う。
 *   職業17種（固定給・変動給・固有能力）／キャリア4段階と見直し／イベントカード12種／地域別の住宅
 * 第1版の GraphGame を継承し、公開メソッド（doSpin / ack / choose …）の形は同じにしている。
 *
 * 約束ごと
 *   ・乱数、金額、移動、候補はすべてここで決める。クライアントは表示と入力だけ。
 *   ・待ち状態（this.prompt / this.flow / this.armed）は関数ではなくデータで持つ。
 *     → exportState() の JSON だけで、抽選済みの出目や候補を変えずに再開できる。
 *   ・お金の出入りは tx() を通す。key を付けたものは1人につき1回しか確定しない。
 *   ・手札の中身は snapshot()（全員向け）に入れず、me()（本人向け）だけで返す。
 */
const crypto = require('crypto');
const { CONFIG } = require('../../public/shared/board.js');
const Money = require('../../public/shared/money.js');
const { GraphGame, chanceText, chanceWin } = require('./graphGame.js');

const FAST = !!process.env.FAST;
const MS = FAST
  ? { event: 30, pay: 30, job: 40, house: 40, goal: 40, decide: 3000, swap: 3000, invite: 3000 }
  : { event: 1500, pay: 1500, job: 3200, house: 4600, goal: 4000, decide: 12000, swap: 25000, invite: 20000 };

const TILE_ICON_KEY = { start: 'station', money: 'coin', talk: 'talk', job: 'job', pay: 'pay', fork: 'fork', chance: 'dice', training: 'study', house: 'house', maintenance: 'wrench', goal: 'flag', card: 'card' };
const TRACK_NAME = { startup: '起業', sideJob: '副業', independent: '独立' };
const signed = (n) => (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(n);
const bandOf = Money.bandOf;
const avgBands = (b) => b.reduce((s, x, k) => s + x * (Money.PAY_ROLLS[k][1] - Money.PAY_ROLLS[k][0] + 1), 0) / 10;
const clone = (o) => JSON.parse(JSON.stringify(o));

class LifeGame extends GraphGame {
  constructor(code, board, onChange) {
    super(code, board, onChange);
    this.rng = (n) => crypto.randomInt(1, n + 1); // 1〜n。テストでは差し替える
    this.cur = Money.make(this.def.currency);     // 金額の書き方（盤面の通貨に合わせる）
  }

  initState() {
    super.initState();
    this.armed = null;       // 動いているタイマー { name, ms }
    this.prompt = null;      // 選択待ち { name, actorId, data, priv, def }
    this.flow = null;        // 通過・着地で処理中の効果 { tasks, landing, sum, pay }
    this.after = null;       // イベントを閉じたあと：'review' | 'option' | null
    this.review = null;      // 見直し中 { optional, candidates }
    this.mods = {};          // この手番だけの補正
    this.askId = 0;
    this.doneTurns = [];     // 通常手番を終えた順
    this.fx = [];            // 演出用の確定結果（クライアントは id で1回だけ再生）
  }

  // ---------- 小物 ----------
  clearTimer() { super.clearTimer(); this.armed = null; }
  arm(name, ms) {
    this.later(ms, () => { this.armed = null; this.fire(name); });
    this.armed = { name, ms };
  }
  fire(name) {
    if (name === 'resolveSpin') return this.resolveSpin();
    if (name === 'step') return this.step();
    if (name === 'land') return this.current && this.land(this.current);
    if (name === 'autoNext') return this.stage === 'event' && this.advance();
    if (name === 'promptTimeout' && this.stage === 'choice' && this.prompt && this.prompt.def) return this.pick(this.prompt.def, null, true);
  }
  short(n) { return this.cur.usd ? this.cur.signed(n) : signed(n); } // 内訳の1行（旧盤面は単位を省く）
  roll10() { return this.rng(10); }
  job(id) { return this.def.jobs.find((j) => j.id === id) || null; }
  jobOf(p) { return p.job ? this.job(p.job) : null; }
  cardType(id) { return this.def.cards.types.find((c) => c.id === id); }
  effect(type, p, o) {
    this.fx.push(Object.assign({ id: this.nid(), type, playerId: p.id, turnId: this.turnId }, o));
    if (this.fx.length > 16) this.fx.shift();
  }
  // お金の確定。key があれば二重に確定しない
  tx(p, amount, key) {
    if (key) { if (p.done[key]) return false; p.done[key] = true; }
    p.money += amount;
    return true;
  }
  raiseOf(p) { return Math.min(this.def.career.raiseCap, p.raise.promo + p.raise.common); }
  roomOf(p) { return this.def.career.raiseCap - p.raise.promo - p.raise.common; }
  addOf(p) { return this.def.career.stages[p.stage].add + this.raiseOf(p); }
  salaryView(p, jobId, add) {
    const j = this.job(jobId || p.job);
    if (!j) return null;
    const a = add == null ? this.addOf(p) : add;
    if (j.payType === 'fixed') return { type: 'fixed', amount: j.fixedSalary + a, avg: j.fixedSalary + a };
    const b = j.payBands.map((x) => x + a);
    return { type: 'variable', bands: b, avg: Math.round(avgBands(b) * 10) / 10 };
  }
  salaryText(v) { return !v ? '給料なし' : v.type === 'fixed' ? `固定給 ${this.cur.fmt(v.amount)}` : `変動給 ${this.cur.fmt(v.bands[0])}〜${this.cur.fmt(v.bands[2])}`; }
  jobCard(id) {
    const j = this.job(id);
    return {
      id: j.id, name: j.name, field: j.field, category: j.category, iconKey: j.iconKey, payType: j.payType,
      fixedSalary: j.fixedSalary, payBands: j.payBands, ability: { name: j.ability.name, text: j.ability.text, limit: j.ability.limit }
    };
  }
  abilityLeft(p) {
    const j = this.jobOf(p);
    if (!j) return 0;
    return j.ability.limit === null ? Infinity : j.ability.limit - (p.uses[j.id] || 0);
  }
  useAbility(p) { const j = this.jobOf(p); p.uses[j.id] = (p.uses[j.id] || 0) + 1; }
  canPay(p, cost) { return cost <= 0 || p.money >= cost; } // 所持金がマイナスでも、無料の選択はできる
  paysLeft(p) { return this.def.tiles.filter((t) => t.event.type === 'pay' && !p.done['pay:' + t.id]).length; }
  tileNo(id) { return Number(id.slice(1)); }

  resetPlayer(p) {
    super.resetPlayer(p);
    delete p.salaryBonus;
    p.job = null;             // 職業ID
    p.stage = 0;
    p.raise = { promo: 0, common: 0 };
    p.license = false;
    p.track = null;           // { type, left }
    p.uses = {};              // 職業IDごとの能力の使用回数（転職しても残す）
    p.bonusReady = false;     // 会社員のボーナス予約
    p.jobTurns = 0;
    p.payNo = 0;
    p.lastNormal = null;
    p.lastPay = null;
    p.jobChanges = 0;
    p.reviews = [];
    p.hand = [];
    p.pendingCard = null;
    p.usedCardTurn = 0;
    p.done = {};
    p.result = null;
  }

  // ---------- 参加者 ----------
  addPlayer(pid, name) {
    const r = super.addPlayer(pid, name);
    if (r.ok && !r.rejoined && this.phase === 'playing') { this.setToast(`${r.player.name}さんが途中参加！`); this.grantStart(r.player); }
    return r;
  }
  removePlayer(pid) {
    // 企画に誘われている人が抜けたら、断られたのと同じ扱いにして進める
    if (this.prompt && this.prompt.actorId === pid && this.currentId !== pid) this.pick('no', null, true);
    if (this.currentId === pid) { this.prompt = null; this.flow = null; this.after = null; this.review = null; }
    this.doneTurns = this.doneTurns.filter((id) => id !== pid);
    return super.removePlayer(pid);
  }

  // ---------- 進行 ----------
  start() {
    if (this.phase !== 'lobby' || this.order.length === 0) return false;
    this.clearTimer();
    for (const p of this.players.values()) this.resetPlayer(p);
    this.initState();
    this.phase = 'playing';
    this.log('ゲームスタート！ 西鎌倉駅から出発');
    for (const p of this.players.values()) this.grantStart(p);
    this.beginTurn(this.order[0]);
    this.emit();
    return true;
  }
  grantStart(p) {
    if (p.done['grant:start']) return;
    p.done['grant:start'] = true;
    this.addCard(p, this.drawType(p));
  }
  beginTurn(pid) {
    this.prompt = null; this.flow = null; this.after = null; this.review = null; this.mods = {};
    this.askId = this.nid();
    super.beginTurn(pid);
  }
  nextTurn() {
    const id = this.currentId;
    if (id) this.doneTurns = this.doneTurns.filter((x) => x !== id).concat(id);
    super.nextTurn();
  }
  makeEvent(p, t, o) {
    const e = super.makeEvent(p, t, o);
    delete e.emoji;
    e.icon = (o && o.icon) || TILE_ICON_KEY[t.event.type] || 'star';
    e.actorId = (o && o.actorId) || p.id;
    return e;
  }
  // 結果を見せて、ms 後に自動で次へ（本人かホストの OK で早送りできる）。ms なしなら OK を待つ
  show(p, o, ms, after) {
    this.clearTimer();
    this.prompt = null;
    this.stage = 'event';
    this.event = this.makeEvent(p, this.tile(p.tileId), o);
    this.after = after || null;
    if (ms) { this.event.autoMs = ms; this.arm('autoNext', ms); }
  }
  advance() {
    this.clearTimer();
    const p = this.current, a = this.after;
    this.after = null;
    if (p && a) { this.startReview(p, a === 'option'); this.emit(); return; }
    this.nextTurn();
  }
  // 選択待ち。priv は本人にだけ見せる選択肢（手札を使うものなど）
  ask(p, name, o, data) {
    this.clearTimer();
    this.stage = 'choice';
    this.after = null;
    this.event = this.makeEvent(p, this.tile(p.tileId), Object.assign({ options: [] }, o.event));
    this.prompt = { name, actorId: this.event.actorId, data: data || {}, priv: o.priv || [], def: o.def || null, ms: o.ms || 0 };
    this.guardPrompt();
  }
  // 返事を待つ時間（ms のある選択だけ）。スマホがつながっている間は、いつまでも待つ。切れている間だけ数え、過ぎたら何もしない方（def）を選ぶ。
  // つながっているのに長く動かないときは、大画面の代理ボタンで進められる。
  guardPrompt() {
    const q = this.prompt, ev = this.event;
    if (this.stage !== 'choice' || !q || !q.ms || !ev) return;
    const a = this.players.get(q.actorId);
    if (a && a.connected) {
      if (this.armed && this.armed.name === 'promptTimeout') this.clearTimer();
      delete ev.timeoutMs; delete ev.deadline;
    } else if (!this.armed) {
      ev.timeoutMs = q.ms; ev.deadline = Date.now() + q.ms;
      this.arm('promptTimeout', q.ms);
    }
  }
  setConnected(pid, on) {
    const r = super.setConnected(pid, on);
    if (r && this.prompt && pid === this.prompt.actorId) this.guardPrompt();
    return r;
  }

  // ---------- 操作 ----------
  doSpin(pid, isHost, askId) {
    if (!this.canAct(pid, isHost) || this.stage !== 'await_spin') return false;
    if (askId != null && askId !== this.askId) return false; // 前の番の操作が遅れて届いた
    this.startSpin(this.pending.purpose);
    this.emit();
    return true;
  }
  startSpin(purpose, again) {
    const value = (this.testSpin && this.testSpin()) || this.roll10();
    this.spin = { id: this.nid(), value, purpose, playerId: this.currentId, again: !!again };
    this.stage = 'spinning';
    this.event = null;
    this.prompt = null;
    this.arm('resolveSpin', this.timing.spinMs + this.timing.resultHoldMs);
  }
  ack(pid, isHost, eventId) {
    if (!this.canAct(pid, isHost) || this.stage !== 'event' || !this.event) return false;
    if (eventId != null && eventId !== this.event.id) return false;
    this.advance();
    return true;
  }
  choose(pid, isHost, key, eventId) {
    if (this.phase !== 'playing' || this.stage !== 'choice' || !this.prompt || !this.event) return false;
    if (typeof key !== 'string') return false;
    if (eventId != null && eventId !== this.event.id) return false;
    if (!isHost && pid !== this.prompt.actorId) return false;
    const mine = isHost ? null : this.prompt.priv.find((o) => o.key === key && !o.disabled);
    const opt = mine || (this.event.options || []).find((o) => o.key === key && !o.disabled)
      || (this.prompt.name === 'house' && this.colorKey(key) ? { key } : null)
      || (!isHost && this.amountKey(key) ? { key } : null);
    if (!opt) return false;
    return this.pick(key, opt, false);
  }
  amountKey() { return false; }                       // 「何株」のような数つきの答え（盤面ごとの追加ルールで使う）
  promptPlayer() { return this.current; }             // 選んだ結果を受ける人
  pick(key, opt, timedOut) {
    const q = this.prompt, p = q && this.promptPlayer(q);
    if (!q || !p) return false;
    const card = opt && opt.cardIid ? p.hand.find((c) => c.iid === opt.cardIid) : null;
    if (opt && opt.cardIid && (!card || !this.canUseCard(p, card))) return false;
    const h = 'on_' + q.name;
    this.clearTimer();
    const r = this[h](p, key, q.data, card, timedOut);
    // 受け付けられなかったときは、同じ選択のまま待つ（切れている人の分は数え直す）
    if (r === false && this.prompt === q) this.guardPrompt();
    return r !== false;
  }

  // ---------- カード ----------
  canUseCard(p) { return p.usedCardTurn !== this.turnId; }
  findCard(p, typeId) { return this.canUseCard(p) ? p.hand.find((c) => c.type === typeId) || null : null; }
  consume(p, card, text) {
    p.hand = p.hand.filter((c) => c.iid !== card.iid);
    p.usedCardTurn = this.turnId;
    p.cardsUsed = (p.cardsUsed || 0) + 1;
    const ct = this.cardType(card.type);
    this.effect('card', p, { cardId: ct.id, title: ct.name, text });
    this.log(`${p.name}さんがカード「${ct.name}」を使用（${text}）`);
    if (this.onCard) this.onCard(p, ct.id, 'use');
  }
  // もう使う場面が残っていないカードと、すでに持っている種類は抽選から外す
  drawType(p) {
    const dead = this.deadCards(p);
    const list = this.def.cards.types.filter((c) => !dead[c.id] && !p.hand.some((h) => h.type === c.id));
    const sum = list.reduce((a, c) => a + c.weight, 0);
    let r = this.rng(sum);
    for (const c of list) { r -= c.weight; if (r <= 0) return c.id; }
    return list[list.length - 1].id;
  }
  deadCards(p) {
    const at = this.tileNo(p.tileId);
    return { C04: at >= 69, C05: p.house ? at >= 62 : at >= 47, C06: at >= 45, C07: at >= 45, C10: at >= 60, C11: at >= 47 || !!p.house, C12: at >= 66 };
  }
  // ---------- 盤面ごとの追加ルールを差し込む場所（第2版では何もしない） ----------
  addTasks() {}
  afterPay() {}
  landOther(p) { this.show(p, {}, MS.event); }
  stateKeys() { return ['phase', 'stage', 'currentId', 'pending', 'spin', 'event', 'toast', 'motion', 'finishCount', 'ranking', 'seq', 'turnId', 'logs', 'armed', 'prompt', 'flow', 'after', 'review', 'mods', 'askId', 'doneTurns', 'fx', 'order']; }
  doneKeys() { return ['pay:', 'maint:', 'grant:']; }
  restoreShared() {}
  restorePlayer() {}
  resumeAt() { return false; }
  get moneyMin() { return -99999; }
  get moneyMax() { return 99999; }
  get lostNote() { return '手札は戻せませんでした'; }
  addCard(p, type) {
    const c = { iid: 'c' + this.nid(), type };
    if (this.onCard) this.onCard(p, type, 'get');
    if (p.hand.length < this.def.cards.handMax) { p.hand.push(c); return true; }
    p.pendingCard = c;
    return false;
  }
  askSwap(p, from) {
    this.ask(p, 'swap', {
      event: { kind: 'card', icon: 'card', title: 'カードをもらった', text: '手札がいっぱい。入れ替えるカードを選んでいます', options: [{ key: 'no', label: '受け取らない' }] },
      priv: p.hand.map((c) => ({ key: 'swap:' + c.iid, label: `「${this.cardType(c.type).name}」と入れ替える` })),
      def: 'no', ms: MS.swap
    }, { from });
  }
  on_swap(p, key, d) {
    const nw = p.pendingCard;
    p.pendingCard = null;
    let text = 'カードは受け取らなかった';
    if (key.startsWith('swap:') && nw) {
      const i = p.hand.findIndex((c) => c.iid === key.slice(5));
      if (i >= 0) { p.hand[i] = nw; text = 'カードを1枚入れ替えた'; }
    }
    this.log(`${p.name}さん：${text}`);
    if (d.from === 'flow') return this.runFlow();
    this.show(p, { title: this.tile(p.tileId).event.title, text }, MS.event);
    this.emit();
  }

  // 回す前に使うカード（C01 / C08 / C09）と、チャンスの前に使う C10
  useCard(pid, iid, targetId) {
    if (!this.canAct(pid, false) || this.stage !== 'await_spin') return false;
    const p = this.current;
    const c = p.hand.find((x) => x.iid === iid);
    if (!c || !this.cardState(p, c).usable) return false;
    const ct = this.cardType(c.type);
    if (ct.id === 'C01') { this.mods.moveAdd = ct.steps; this.consume(p, c, `この番の出目に +${ct.steps}`); }
    else if (ct.id === 'C08') { this.tx(p, ct.amount); this.consume(p, c, `+${this.cur.fmt(ct.amount)}`); }
    else if (ct.id === 'C10') { this.mods.chanceGuard = ct.amount; this.consume(p, c, `失敗の損を最大${this.cur.fmt(ct.amount)}へらす`); }
    else if (ct.id === 'C09') {
      const others = this.order.filter((id) => id !== p.id && !this.players.get(id).goaled);
      if (!others.length) { this.tx(p, ct.amount); this.consume(p, c, `ひとりで企画 +${this.cur.fmt(ct.amount)}`); }
      else {
        const q = this.players.get(targetId);
        if (!q || q === p || q.goaled || !q.connected) return false;
        this.mods.invited = true;
        this.ask(p, 'invite', {
          event: {
            actorId: q.id, kind: 'invite', icon: 'handshake', title: '共同企画のおさそい', tone: 'party',
            text: `${p.name}さんから${q.name}さんへ。いっしょにやると2人とも +${this.cur.fmt(ct.amount)}`,
            options: [{ key: 'yes', label: `いっしょにやる（+${this.cur.fmt(ct.amount)}）` }, { key: 'no', label: '今回はやめておく' }]
          }, def: 'no', ms: MS.invite
        }, { iid: c.iid, target: q.id });
      }
    } else return false;
    this.emit();
    return true;
  }
  on_invite(p, key, d, _c, timedOut) {
    const q = this.players.get(d.target), c = p.hand.find((x) => x.iid === d.iid), ct = this.cardType('C09');
    if (key === 'yes' && q && c) {
      this.tx(p, ct.amount); this.tx(q, ct.amount);
      this.consume(p, c, `${q.name}さんと共同企画。2人とも +${this.cur.fmt(ct.amount)}`);
    } else {
      this.setToast(timedOut ? '返事がなかったので、カードは手元に残りました' : `${q ? q.name + 'さん' : '相手'}は見送り。カードは手元に残りました`);
    }
    // 元の「ルーレットを回す前」に戻る
    this.prompt = null; this.event = null; this.stage = 'await_spin';
    this.pending = { purpose: 'move', rule: null };
    this.emit();
  }

  // 手札1枚の「今使えるか」と、その理由（本人向け）
  cardState(p, c) {
    const ct = this.cardType(c.type), no = (reason) => ({ usable: false, reason });
    if (this.phase !== 'playing') return no('ゲーム中に使えます');
    if (p.goaled) return no('ゴールしたので使えません');
    if (this.prompt && this.prompt.actorId === p.id && this.prompt.priv.some((o) => o.cardIid === c.iid)) return { usable: false, inPrompt: true, reason: '今の選択肢から使えます' };
    if (this.currentId !== p.id) return no('自分の番に使えます');
    if (!this.canUseCard(p)) return no('この番はもうカードを使いました');
    if (ct.timing === 'preSpin') {
      if (this.stage !== 'await_spin' || this.pending.purpose !== 'move') return no('ルーレットを回す前に使えます');
      if (ct.id === 'C09') {
        const others = this.order.map((id) => this.players.get(id)).filter((q) => q !== p && !q.goaled);
        if (others.length && this.mods.invited) return no('さそえるのは1回の番につき1人です');
        if (others.length && !others.some((q) => q.connected)) return no('さそえる人が今いません');
      }
      return { usable: true, reason: '今使えます', needsTarget: ct.id === 'C09' && this.order.some((id) => id !== p.id && !this.players.get(id).goaled) };
    }
    if (ct.timing === 'chance') return this.stage === 'await_spin' && this.pending.purpose === 'gamble' ? { usable: true, reason: '今使えます' } : no('チャンスのルーレットの前に使えます');
    return no(`${ct.when}に選べます`);
  }

  // ---------- ルーレットの結果 ----------
  resolveSpin() {
    const p = this.current;
    if (!p || !this.spin) return;
    const { value, purpose, again } = this.spin;
    if (purpose === 'move') {
      this.log(`${p.name}さんが ${value} を出した`);
      if (!again && this.askPostSpin(p, value)) { this.emit(); return; }
      this.finalizeMove(p, value, 0);
      return;
    }
    // チャンス
    const t = this.tile(p.tileId), ev = t.event;
    const win = chanceWin(ev, value);
    let d = win ? ev.win : ev.lose, note = `出目 ${value}（${chanceText(ev, this.cur)}）`;
    if (!win && this.mods.chanceGuard) {
      const cut = Math.min(this.mods.chanceGuard, -d);
      d += cut;
      note += ` ／ 応援券で ${this.cur.fmt(cut)}へらした`;
    }
    this.tx(p, d, 'land:' + t.id);
    this.show(p, {
      title: win ? `${ev.title}：成功！` : `${ev.title}：残念…`, text: win ? 'やったね！' : 'ドンマイ！次があるさ。',
      tone: win ? 'good' : 'bad', delta: d, note
    }, MS.event, ev.careerOption ? 'option' : null);
    this.log(`${p.name}さんの${ev.title}：${win ? '成功' : '失敗'}（${this.cur.signed(d)}）`);
    this.emit();
  }
  askPostSpin(p, value) {
    const j = this.jobOf(p), opts = [{ key: 'go', label: `${value + (this.mods.moveAdd || 0)}マス進む` }], priv = [];
    if (j && j.ability.id === 'retryMove' && this.abilityLeft(p) > 0 && j.ability.on.includes(value)) opts.push({ key: 'ability', label: `能力「${j.ability.name}」で回し直す` });
    const c2 = value > 1 && this.findCard(p, 'C02'), c3 = this.findCard(p, 'C03');
    if (c2) priv.push({ key: 'card:' + c2.iid, cardIid: c2.iid, label: `「寄り道チケット」で ${value - 1}マス進む` });
    if (c3) priv.push({ key: 'card:' + c3.iid, cardIid: c3.iid, label: '「再挑戦チケット」で回し直す' });
    if (opts.length === 1 && !priv.length) return false;
    this.ask(p, 'postSpin', {
      event: { kind: 'postSpin', icon: 'wheel', title: `出目は ${value}`, text: 'このまま進む？', note: '回し直したら、新しい出目で決まりです', options: opts },
      priv, def: 'go', ms: MS.decide
    }, { value });
    return true;
  }
  on_postSpin(p, key, d, card) {
    if (key === 'ability' || (card && card.type === 'C03')) {
      if (key === 'ability') {
        this.useAbility(p);
        this.effect('ability', p, { title: this.jobOf(p).ability.name, text: '移動ルーレットを回し直す' });
      } else this.consume(p, card, '移動ルーレットを回し直す');
      this.startSpin('move', true);
      this.emit();
      return;
    }
    if (card) { this.consume(p, card, `出目 ${d.value} を ${d.value - 1} に`); this.finalizeMove(p, d.value, -1); return; }
    this.finalizeMove(p, d.value, 0);
  }
  // 出目が確定：能力（加減算する前の出目で判定）→ 移動
  finalizeMove(p, raw, cut) {
    const j = this.jobOf(p);
    let steps = Math.max(1, raw + cut) + (this.mods.moveAdd || 0);
    if (j) {
      const a = j.ability;
      if (!this.mods.again) p.jobTurns += 1; // 同じ番の追加移動は、番の数に入れない
      const hit = this.abilityLeft(p) > 0 && ((a.on && a.trigger === 'move' && !this.mods.fixed && a.on.includes(raw)) || (a.turns && !this.mods.again && a.turns.includes(p.jobTurns)));
      if (hit && a.id === 'bonus' && !p.bonusReady) {
        p.bonusReady = true; this.useAbility(p);
        this.fireAbility(p, a, '次の給料が2倍');
      } else if (hit && (a.id === 'moveMoney' || a.id === 'turnMoney')) {
        this.useAbility(p); this.tx(p, a.amount);
        this.fireAbility(p, a, `+${this.cur.fmt(a.amount)}`, a.amount);
      } else if (hit && a.id === 'moveStep' && !this.mods.moveAdd && !cut) {
        // 移動を増減するカードと同じ番には重ねない（能力の回数は減らさない）
        this.useAbility(p); steps += a.steps;
        this.fireAbility(p, a, `さらに${a.steps}マス進む`);
      }
    }
    this.moveSteps(p, steps);
  }
  fireAbility(p, a, text, amount) {
    this.effect('ability', p, { title: a.name, text, amount: amount || 0 });
    this.setToast(`${p.name}さんの能力「${a.name}」！ ${text}`);
    this.log(`${p.name}さんの能力「${a.name}」：${text}`);
    if (this.onAbility) this.onAbility(p, p.job);
  }

  // ---------- 移動 ----------
  moveSteps(p, steps) {
    const path = this.board.plan(p.tileId, steps, p.forkChoices);
    this.stage = 'moving';
    this.event = null;
    this.prompt = null;
    this.flow = null;
    if (!path.length) { this.land(p); return; }
    this.motion = { id: this.nid(), playerId: p.id, requestedSteps: steps, plannedPath: path, from: p.tileId, cursor: 0, remaining: path.length };
    this.arm('step', this.timing.stepMs);
    this.emit();
  }
  step() {
    const p = this.current, m = this.motion;
    if (!p || !m) return;
    p.tileId = m.plannedPath[m.cursor];
    p.progress += 1;
    m.cursor += 1;
    m.remaining = m.plannedPath.length - m.cursor;
    const t = this.tile(p.tileId), tasks = [];
    if (t.event.type === 'pay') tasks.push('pay');
    if (t.event.stageUp) tasks.push('stage');
    if (this.def.cards.passGrantTiles.includes(t.id)) tasks.push('grant');
    if (t.event.type === 'maintenance') tasks.push('maint');
    this.addTasks(tasks, t, m.remaining === 0);
    this.flow = { tasks, landing: m.remaining === 0, sum: 0, pay: null };
    this.runFlow();
  }
  // 通過・着地で必ず起きる効果を順に処理する。選択が必要なら止まり、選んだあとここへ戻る
  runFlow() {
    const p = this.current, f = this.flow, t = this.tile(p.tileId);
    while (f.tasks.length) {
      if (this['task_' + f.tasks.shift()](p, t, f) === 'wait') { this.emit(); return; }
    }
    this.stage = 'moving';
    this.event = null;
    this.prompt = null;
    this.arm(f.landing ? 'land' : 'step', f.landing ? Math.max(this.timing.stepMs, 60) : this.timing.stepMs);
    this.emit();
  }
  task_pay(p, t, f) {
    if (p.done['pay:' + t.id]) return;
    const j = this.jobOf(p);
    if (!j) { p.done['pay:' + t.id] = true; return; }
    if (j.payType === 'fixed') { this.settlePay(p, t, f, null); return; }
    const r = this.roll10(), a = j.ability;
    if (a.id === 'retryPay' && a.on.includes(r) && this.abilityLeft(p) > 0) {
      const add = this.addOf(p);
      this.ask(p, 'retryPay', {
        event: {
          kind: 'pay', icon: 'pay', title: `給与ルーレットは ${r}`, text: `このままだと給料は ${this.cur.fmt(j.payBands[bandOf(r)] + add)}`,
          note: '回し直したら、新しい結果で決まりです',
          options: [{ key: 'retry', label: `能力「${a.name}」で回し直す` }, { key: 'keep', label: 'このまま受け取る' }]
        }, def: 'keep', ms: MS.decide
      }, { r });
      return 'wait';
    }
    this.settlePay(p, t, f, r);
  }
  on_retryPay(p, key, d) {
    let r = d.r;
    if (key === 'retry') {
      r = this.roll10();
      this.useAbility(p);
      this.fireAbility(p, this.jobOf(p).ability, `給与ルーレットを回し直して ${r}`);
    }
    this.settlePay(p, this.tile(p.tileId), this.flow, r);
    this.runFlow();
  }
  settlePay(p, t, f, r) {
    const j = this.jobOf(p), a = j.ability, K = this.def.career;
    const normal = (r == null ? j.fixedSalary : j.payBands[bandOf(r)]) + this.addOf(p);
    const lines = [{ label: '給料', amount: normal }];
    p.payNo += 1;
    if (p.bonusReady) { p.bonusReady = false; lines.push({ label: 'ボーナス', amount: normal }); }
    const left = this.abilityLeft(p) > 0;
    let bonus = 0;
    if (a.id === 'allowance' && left && p.payNo === a.payNo) bonus = a.amount;
    else if (a.id === 'everyPay') bonus = a.amount;
    else if (a.id === 'payRoll' && left && a.on.includes(r)) bonus = a.amount;
    else if (a.id === 'linkPay' && left && p.payNo === a.payNo) {
      const qid = [...this.doneTurns].reverse().find((id) => id !== p.id && this.players.has(id));
      const q = qid && this.players.get(qid);
      bonus = Math.min(a.max, Math.floor((q && q.lastNormal != null ? q.lastNormal : normal) / 2));
      if (!bonus) this.useAbility(p);
    }
    if (bonus) {
      if (a.id !== 'everyPay') this.useAbility(p);
      lines.push({ label: a.name, amount: bonus });
      if (this.onAbility) this.onAbility(p, p.job);
    }
    if (p.track) {
      const tr = p.track;
      if (tr.type === 'independent' && !tr.ended) lines.push({ label: '独立', amount: K.independent.bands[bandOf(this.roll10())] });
      else if (tr.left > 0) {
        tr.left -= 1;
        lines.push(tr.type === 'startup' ? { label: '事業', amount: K.startup.bands[bandOf(this.roll10())] } : { label: '副業', amount: K.sideJob.amount });
      }
    }
    const total = lines.reduce((s, l) => s + l.amount, 0);
    this.tx(p, total, 'pay:' + t.id);
    p.lastNormal = normal;
    p.lastPay = { tileId: t.id, roll: r, normal, total, lines };
    f.sum += total;
    f.pay = p.lastPay;
    this.effect('pay', p, { title: t.event.title, amount: total, roll: r, lines });
    this.afterPay(p, t, f);
    const detail = lines.length > 1 ? `（${lines.map((l) => l.label + this.short(l.amount)).join('・')}）` : '';
    if (!f.landing) this.setToast(`${p.name}さん 給料日！ ${this.cur.signed(total)}`);
    this.log(`${p.name}さん：${t.event.title} ${this.cur.signed(total)}${detail}`);
  }
  task_stage(p, t) {
    if (p.stage >= t.event.stageUp) return;
    p.stage = t.event.stageUp;
    const s = this.def.career.stages[p.stage];
    this.effect('stage', p, { title: `${s.name}になった`, text: `次の給料から 段階加算 +${this.cur.fmt(s.add)}` });
    this.log(`${p.name}さんが「${s.name}」に（次の給料から段階加算 +${this.cur.fmt(s.add)}）`);
  }
  task_grant(p, t) {
    if (p.done['grant:' + t.id]) return;
    p.done['grant:' + t.id] = true;
    this.effect('draw', p, { title: 'カードをもらった' });
    this.log(`${p.name}さんがカードを1枚もらった`);
    if (!this.addCard(p, this.drawType(p))) { this.askSwap(p, 'flow'); return 'wait'; }
  }
  task_maint(p, t, f) {
    const h = p.house;
    if (!h || h.sold || p.done['maint:' + t.id]) return;
    const c = this.findCard(p, 'C05');
    if (c) {
      this.askCard(p, 'maintCard', c, `住宅の点検費 ${this.cur.fmt(h.maintenance)}`, `${this.cur.fmt(Math.max(0, h.maintenance - this.cardType('C05').amount))}にへらす`, `${this.cur.fmt(h.maintenance)}を払う`);
      return 'wait';
    }
    this.payMaint(p, t, f, 0);
  }
  on_maintCard(p, key, d, card) {
    const t = this.tile(p.tileId);
    let cut = 0;
    if (card) { cut = Math.min(this.cardType('C05').amount, p.house.maintenance); this.consume(p, card, `点検費を${this.cur.fmt(cut)}へらした`); }
    this.payMaint(p, t, this.flow, cut);
    this.runFlow();
  }
  payMaint(p, t, f, cut) {
    const m = Math.max(0, p.house.maintenance - cut);
    if (!this.tx(p, -m, 'maint:' + t.id)) return;
    f.sum -= m;
    f.maint = true;
    if (!f.landing) this.setToast(`${p.name}さん 住宅の点検費 −${this.cur.fmt(m)}`);
    this.effect('money', p, { title: '住宅の点検', amount: -m });
    this.log(`${p.name}さん：住宅の点検費（−${this.cur.fmt(m)}）`);
  }
  // 「カードを使う？」の短い確認。カード名は本人だけに見せる
  askCard(p, name, c, title, useLabel, skipLabel, data) {
    this.ask(p, name, {
      event: { title, text: '支払いや受け取りを確認しています', options: [{ key: 'no', label: skipLabel }] },
      priv: [{ key: 'card:' + c.iid, cardIid: c.iid, label: `「${this.cardType(c.type).name}」で${useLabel}` }],
      def: 'no', ms: MS.decide
    }, data);
  }

  // ---------- 着地 ----------
  land(p) {
    if (this.current !== p) return;
    const t = this.tile(p.tileId), ev = t.event;
    const f = this.flow || { sum: 0, pay: null };
    this.motion = null;
    this.flow = null;
    switch (ev.type) {
      case 'money': {
        const typeId = ev.delta < 0 ? 'C04' : (ev.tags || []).includes('local') ? 'C12' : null;
        const c = typeId && this.findCard(p, typeId);
        if (c) {
          const n = this.cardType(typeId).amount;
          if (ev.delta < 0) this.askCard(p, 'moneyCard', c, `${ev.title}：${this.cur.fmt(ev.delta)}`, `支払いを ${this.cur.fmt(Math.max(0, -ev.delta - n))}にへらす`, 'そのまま払う');
          else this.askCard(p, 'moneyCard', c, `${ev.title}：+${this.cur.fmt(ev.delta)}`, `報酬を ${this.cur.fmt(ev.delta + n)}にふやす`, 'そのまま受け取る');
          break;
        }
        this.landMoney(p, t, 0);
        break;
      }
      case 'talk':
        this.show(p, { tone: 'party', text: ev.prompt || ev.tileLabel, note: '話してもパスしてもOK。飲み物の強制はなし！' }, 0);
        this.log(`${p.name}さん：トーク「${ev.title}」`);
        break;
      case 'pay':
        this.show(p, {
          title: ev.title + '！', tone: 'good', delta: f.sum,
          text: f.pay && f.pay.roll != null ? `給与ルーレットの出目は ${f.pay.roll}（${Money.rollText(bandOf(f.pay.roll))}）` : '給料を受け取った',
          note: f.pay ? f.pay.lines.map((l) => `${l.label} ${this.short(l.amount)}`).join(' ／ ') : ''
        }, MS.pay, ev.review ? 'review' : null);
        break;
      case 'maintenance':
        this.show(p, { tone: f.sum ? 'bad' : 'neutral', delta: f.sum, note: p.house ? '所有住宅の点検費' : '住宅を持っていないので支払いなし' }, MS.event);
        break;
      case 'card': {
        const ok = p.done['land:' + t.id] || ((p.done['land:' + t.id] = true) && this.addCard(p, this.drawType(p)));
        this.effect('draw', p, { title: 'カードをもらった' });
        this.log(`${p.name}さんがカードを1枚もらった（${ev.title}）`);
        if (!ok) this.askSwap(p, 'land');
        else this.show(p, { title: ev.title, text: 'イベントカードを1枚もらった！', tone: 'good', note: '中身は本人のスマホで見られます' }, MS.event);
        break;
      }
      case 'job': this.askJob(p, t); break;
      case 'chance': {
        this.stage = 'await_spin';
        this.askId = this.nid();
        this.pending = { purpose: 'gamble', rule: { chance: t.id } };
        this.event = this.makeEvent(p, t, { text: chanceText(ev, this.cur), prompt: 'ルーレットを回して結果を決めよう！' });
        break;
      }
      case 'fork': this.askFork(p, t); break;
      case 'training': this.askTraining(p, t); break;
      case 'house':
        if (p.house) this.show(p, { note: 'すでに住宅を持っています' }, MS.event);
        else this.houseRegion(p);
        break;
      case 'goal': this.landGoal(p, t); break;
      default: this.landOther(p, t, f);
    }
    this.emit();
  }
  on_moneyCard(p, key, d, card) {
    const t = this.tile(p.tileId);
    let adj = 0;
    if (card) {
      const n = this.cardType(card.type).amount;
      adj = t.event.delta < 0 ? Math.min(n, -t.event.delta) : n;
      this.consume(p, card, t.event.delta < 0 ? `支払いを${this.cur.fmt(adj)}へらした` : `報酬を${this.cur.fmt(adj)}ふやした`);
    }
    this.landMoney(p, t, adj);
    this.emit();
  }
  landMoney(p, t, adj) {
    const ev = t.event, d = ev.delta + adj;
    this.tx(p, d, 'land:' + t.id);
    this.show(p, { tone: ev.delta >= 0 ? 'good' : 'bad', icon: ev.delta >= 0 ? 'coin' : 'receipt', delta: d, note: adj ? `カードの効果 +${this.cur.fmt(adj)}ぶん` : '' }, MS.event, ev.careerOption ? 'option' : null);
    this.log(`${p.name}さん：${ev.title}（${this.cur.signed(d)}）`);
  }
  landGoal(p, t) {
    this.finishCount += 1;
    p.finishOrder = this.finishCount;
    p.goaled = true;
    const fb = this.def.finishBonus, bonus = fb[Math.min(this.finishCount, fb.length) - 1];
    const cash = p.money;
    let sale = 0;
    if (p.house && !p.house.sold) { sale = p.house.resale; p.house.sold = true; }
    this.tx(p, bonus + sale, 'goal');
    p.result = { cash, sale, bonus, total: p.money };
    this.effect('goal', p, { title: `${this.finishCount}着でゴール`, amount: bonus + sale });
    this.show(p, {
      title: `${this.finishCount}着で${this.def.goalPlace || '鎌倉駅'}に到着！`, tone: 'good', delta: bonus + sale,
      text: '旅の終わりに、資産を精算しました', note: `着順ボーナス +${this.cur.fmt(bonus)}` + (sale ? ` ／ 住宅売却 +${this.cur.fmt(sale)}` : '')
    }, MS.goal);
    this.log(`${p.name}さんが${this.finishCount}着でゴール！（最終 ${this.cur.fmt(p.money)}）`);
  }

  // ---------- 分岐 ----------
  askFork(p, t) {
    this.ask(p, 'fork', { event: { text: 'どちらのコースへ進む？（選ぶとターン終了）', options: t.event.options.map((o) => ({ key: o.key, label: o.label, to: o.to })) } });
  }
  on_fork(p, key) {
    const t = this.tile(p.tileId), opt = t.event.options.find((o) => o.key === key);
    if (!opt || p.forkChoices[t.id]) return false;
    p.forkChoices[t.id] = opt.to;
    this.log(`${p.name}さんは「${opt.label}」へ`);
    this.setToast(`${p.name}さんは${opt.label}を選んだ！`);
    this.nextTurn();
  }

  // ---------- 就職・転職 ----------
  draw3(exclude) {
    const pool = this.def.jobs.map((j) => j.id).filter((id) => id !== exclude), out = [];
    while (out.length < 3) out.push(pool.splice(this.rng(pool.length) - 1, 1)[0]);
    return out;
  }
  askJob(p) {
    const c = this.draw3(null);
    this.ask(p, 'job', {
      event: { kind: 'jobPick', icon: 'job', title: 'どの仕事にする？', text: '3つの候補から1つ選ぼう', options: c.map((id) => ({ key: 'j:' + id, label: this.job(id).name })), detail: { jobs: c.map((id) => this.jobCard(id)) } }
    }, { candidates: c });
    if (this.onOffer) this.onOffer(p, c);
  }
  on_job(p, key, d) {
    const id = key.slice(2);
    if (p.job || !d.candidates.includes(id)) return false;
    this.setJob(p, id);
    const v = this.salaryView(p);
    this.effect('job', p, { title: `${this.job(id).name}に就職`, jobId: id });
    this.show(p, { kind: 'jobDone', icon: this.job(id).iconKey, title: `${this.job(id).name}に就職！`, text: this.salaryText(v), tone: 'good', note: `能力「${this.job(id).ability.name}」：${this.job(id).ability.text}`, detail: { job: this.jobCard(id) } }, MS.job);
    this.log(`${p.name}さんが${this.job(id).name}に就職（${this.salaryText(v)}）`);
    this.emit();
  }
  setJob(p, id) { p.job = id; p.jobTurns = 0; p.payNo = 0; p.bonusReady = false; }

  // ---------- キャリア見直し ----------
  startReview(p, optional) {
    this.review = { optional, candidates: null };
    this.askReview(p);
  }
  // 各コースの費用・効果・選べない理由（表示用の比較も一緒に返す）
  careerOptions(p) {
    const K = this.def.career, n = this.paysLeft(p), room = this.roomOf(p), j = this.jobOf(p), now = this.salaryView(p);
    const opt = (key, label, o) => {
      const cost = o.cost || 0;
      const reason = o.reason || (!this.canPay(p, cost) ? `お金が足りません（${this.cur.fmt(cost)}必要）` : '');
      return { key, label, cost, balance: p.money - cost, text: o.text, after: o.after || now, net: Math.round(o.net || 0), disabled: !!reason, reason };
    };
    const up = (r) => this.salaryView(p, null, this.addOf(p) + Math.min(r, room));
    const plus = (r) => this.cur.fmt(room > 0 ? Math.min(r, room) : r); // 実際に上がる額（上限の残りまで）
    const cap = room <= 0 ? '昇給は上限です' : '';
    const keep = (t) => (K.choices ? '' : t); // 転職のない盤面では、転職したときの説明も出さない
    const trackNo = p.track ? `「${TRACK_NAME[p.track.type]}」を選択済み（1ゲーム1つ）` : n < 1 ? '残りの給料日がありません' : '';
    const avg = avgBands;
    const list = [
      opt('keep', '今のまま続ける', { text: '何も変えずに進む' }),
      opt('promotion', '昇進', { cost: K.promotion.cost || 0, text: `役職が上がり、給料 +${plus(K.promotion.raise)}${keep('（転職すると外れる）')}`, after: up(K.promotion.raise), net: Math.min(K.promotion.raise, room) * n - (K.promotion.cost || 0), reason: p.stage < K.promotion.minStage ? '若手になると選べます' : cap }),
      opt('license', '資格取得', { cost: K.license.cost, text: `給料 +${plus(K.license.raise)}${keep('（転職しても残る）')}`, after: up(K.license.raise), net: Math.min(K.license.raise, room) * n - K.license.cost, reason: p.license ? '資格は取得済みです' : cap }),
      opt('training', '研修', { cost: K.training.cost, text: `給料 +${plus(K.training.raise)}${keep('（転職しても残る）')}`, after: up(K.training.raise), net: Math.min(K.training.raise, room) * n - K.training.cost, reason: cap })
    ];
    if (K.choices) return list.filter((o) => K.choices.includes(o.key));
    const cc = p.jobChanges ? K.jobChange.laterCost : K.jobChange.firstCost;
    return list.concat([
      opt('change', '転職', { cost: cc, text: '別の3つの候補から選ぶ（今の仕事も選べる）' }),
      opt('startup', '起業', { cost: K.startup.cost, text: `仕事はそのまま。次の${K.startup.pays}回の給料日に事業の損益 ${this.cur.signedList(K.startup.bands)}`, net: avg(K.startup.bands) * Math.min(n, K.startup.pays) - K.startup.cost, reason: trackNo }),
      opt('sideJob', '副業', { cost: K.sideJob.cost, text: `仕事はそのまま。次の${K.sideJob.pays}回の給料日に +${this.cur.fmt(K.sideJob.amount)}`, net: K.sideJob.amount * Math.min(n, K.sideJob.pays) - K.sideJob.cost, reason: trackNo }),
      opt('independent', '独立', { cost: K.independent.cost, text: `これからの給料が毎回 ${this.cur.signedList(K.independent.bands)} 変動する`, net: avg(K.independent.bands) * n - K.independent.cost, reason: trackNo || (j.payType !== 'fixed' ? '固定給の仕事で選べます' : '') })
    ]);
  }
  askReview(p) {
    const list = this.careerOptions(p), priv = [];
    for (const [key, cid] of [['license', 'C07'], ['training', 'C06']]) {
      const c = this.findCard(p, cid), o = list.find((x) => x.key === key);
      if (!c) continue;
      const cost = Math.max(0, o.cost - this.cardType(cid).amount);
      if (o.disabled && !(o.reason.startsWith('お金') && this.canPay(p, cost))) continue;
      priv.push(Object.assign({}, o, { key: `${key}:${c.iid}`, base: key, cardIid: c.iid, cost, balance: p.money - cost, net: o.net + o.cost - cost, disabled: false, reason: '', label: `${o.label}（「${this.cardType(cid).name}」で ${this.cur.fmt(cost)}）` }));
    }
    this.ask(p, 'review', {
      event: {
        kind: 'career', icon: 'career', title: this.review.optional ? 'キャリアを見直す？（自由参加）' : 'キャリアの見直し',
        text: 'これからの働き方を1つ選ぼう。今のままでもOK', options: list,
        detail: { now: this.salaryView(p), paysLeft: this.paysLeft(p), money: p.money }
      }, priv
    });
  }
  on_review(p, key, d, card) {
    const K = this.def.career, base = key.split(':')[0];
    if (K.choices && !K.choices.includes(base)) return false;
    if (base === 'change') {
      if (!this.review.candidates) { this.review.candidates = this.draw3(p.job); if (this.onOffer) this.onOffer(p, this.review.candidates, true); }
      this.askChange(p);
      this.emit();
      return;
    }
    const o = this.careerOptions(p).find((x) => x.key === base);
    const cut = card ? this.cardType(card.type).amount : 0;
    const cost = Math.max(0, o.cost - cut);
    if (!this.canPay(p, cost) || (o.disabled && !(card && o.reason.startsWith('お金')))) return false;
    if (card) this.consume(p, card, `費用を${this.cur.fmt(o.cost - cost)}へらした`);
    this.tx(p, -cost);
    const room = this.roomOf(p);
    let title = '今の仕事を続ける', text = this.salaryText(this.salaryView(p));
    if (base === 'promotion') { p.raise.promo += Math.min(K.promotion.raise, room); title = '昇進した！'; }
    if (base === 'license') { p.license = true; p.raise.common += Math.min(K.license.raise, room); title = '資格を取得！'; }
    if (base === 'training') { p.raise.common += Math.min(K.training.raise, room); title = '研修を修了！'; }
    if (['startup', 'sideJob', 'independent'].includes(base)) {
      p.track = { type: base, left: base === 'independent' ? null : K[base].pays };
      title = `${TRACK_NAME[base]}をはじめた！`;
      text = o.text;
    } else if (base !== 'keep') text = `これからは ${this.salaryText(this.salaryView(p))}`;
    this.endReview(p, base, { title, text, tone: base === 'keep' ? 'neutral' : 'good', delta: -cost });
  }
  endReview(p, choice, o) {
    p.reviews.push({ tileId: p.tileId, choice });
    this.review = null;
    this.effect('career', p, { title: o.title, text: o.text });
    if (this.onReview) this.onReview(p, choice);
    this.log(`${p.name}さんのキャリア：${o.title}${o.delta ? `（${this.cur.signed(o.delta)}）` : ''}`);
    this.show(p, Object.assign({ kind: 'career', icon: 'career' }, o), choice === 'keep' ? MS.event : MS.job);
    this.emit();
  }
  askChange(p) {
    const cost = p.jobChanges ? this.def.career.jobChange.laterCost : this.def.career.jobChange.firstCost;
    const add = this.def.career.stages[p.stage].add + Math.min(this.def.career.raiseCap, p.raise.common);
    const lost = [];
    if (p.raise.promo) lost.push(`昇進の +${this.cur.fmt(p.raise.promo)}`);
    if (p.bonusReady) lost.push('まだ受け取っていないボーナス');
    if (p.track && p.track.type === 'independent') lost.push('独立の変動');
    this.ask(p, 'change', {
      event: {
        kind: 'jobPick', icon: 'job', title: '転職する？', text: `候補から選ぶと、次の給料から新しい仕事に${cost ? `（費用 ${this.cur.fmt(cost)}）` : '（費用なし）'}`,
        options: this.review.candidates.map((id) => ({ key: 'j:' + id, label: this.job(id).name, after: this.salaryView(p, id, add) })).concat({ key: 'back', label: `${this.jobOf(p).name}のまま（ほかの道を見る）` }),
        detail: {
          jobs: this.review.candidates.map((id) => Object.assign(this.jobCard(id), { after: this.salaryView(p, id, add), abilityUsed: p.uses[id] || 0 })),
          current: Object.assign(this.jobCard(p.job), { after: this.salaryView(p), abilityUsed: p.uses[p.job] || 0 }),
          cost, keeps: ['キャリア段階'].concat(p.raise.common ? [`資格・研修の +${this.cur.fmt(p.raise.common)}`] : [], p.track && p.track.type !== 'independent' ? [TRACK_NAME[p.track.type]] : []), loses: lost
        }
      }
    }, {});
  }
  on_change(p, key) {
    if (key === 'back') { this.askReview(p); this.emit(); return; }
    const id = key.slice(2), cost = p.jobChanges ? this.def.career.jobChange.laterCost : this.def.career.jobChange.firstCost;
    if (!this.review.candidates.includes(id) || !this.canPay(p, cost)) return false;
    this.tx(p, -cost);
    p.jobChanges += 1;
    p.raise.promo = 0;
    if (p.track && p.track.type === 'independent') p.track = { type: 'independent', left: 0, ended: true };
    this.setJob(p, id);
    this.effect('job', p, { title: `${this.job(id).name}に転職`, jobId: id });
    this.endReview(p, 'change', { kind: 'jobDone', icon: this.job(id).iconKey, title: `${this.job(id).name}に転職！`, text: this.salaryText(this.salaryView(p)), note: `能力「${this.job(id).ability.name}」：${this.job(id).ability.text}`, tone: 'good', delta: -cost, detail: { job: this.jobCard(id) } });
  }
  // T25 の研修（任意）
  askTraining(p) {
    const o = this.careerOptions(p).find((x) => x.key === 'training'), c = this.findCard(p, 'C06'), priv = [];
    const cost = Math.max(0, o.cost - this.cardType('C06').amount);
    if (c && this.roomOf(p) > 0 && this.canPay(p, cost)) priv.push(Object.assign({}, o, { key: 'yes:' + c.iid, cardIid: c.iid, cost, balance: p.money - cost, net: o.net + o.cost - cost, disabled: false, reason: '', label: `研修を受ける（「研修応援券」で ${this.cur.fmt(cost)}）` }));
    if (o.disabled && !priv.length) { this.show(p, { note: o.reason }, MS.event); return; }
    this.ask(p, 'training', {
      event: { text: o.text, note: `所持金 ${this.cur.fmt(p.money)} ／ 残りの給料日 ${this.paysLeft(p)}回`, options: [Object.assign({}, o, { key: 'yes', label: `研修を受ける（−${this.cur.fmt(o.cost)}）` }), { key: 'no', label: '受けない' }], detail: { now: this.salaryView(p), paysLeft: this.paysLeft(p), money: p.money } }, priv
    });
  }
  on_training(p, key, d, card) {
    const K = this.def.career.training;
    if (key === 'no') { this.log(`${p.name}さんは研修を見送り`); this.nextTurn(); return; }
    const cost = Math.max(0, K.cost - (card ? this.cardType('C06').amount : 0)), room = this.roomOf(p);
    if (!this.canPay(p, cost) || room <= 0) return false;
    if (card) this.consume(p, card, `研修費を${this.cur.fmt(K.cost - cost)}へらした`);
    this.tx(p, -cost);
    p.raise.common += Math.min(K.raise, room);
    this.show(p, { title: '研修を受けた！', text: `これからは ${this.salaryText(this.salaryView(p))}`, tone: 'good', delta: -cost }, MS.event);
    this.log(`${p.name}さんが研修（−${this.cur.fmt(cost)}・給料+${this.cur.fmt(Math.min(K.raise, room))}）`);
    this.emit();
  }

  // ---------- 住宅（地域 → 等級 → 色と確認） ----------
  colorKey(key) {
    const m = /^c:([a-z]+):([a-z]+)$/.exec(key), H = this.def.housing;
    return m && H.wallColors.some((c) => c.id === m[1]) && H.roofColors.some((c) => c.id === m[2]) ? { wall: m[1], roof: m[2] } : null;
  }
  freePlot(regionId) {
    const used = new Set([...this.players.values()].filter((q) => q.house && q.house.regionId === regionId).map((q) => q.house.plotId));
    for (let k = 0; k < this.def.housing.plotsPerRegion; k++) if (!used.has(`${regionId}-${k}`)) return `${regionId}-${k}`;
    return null;
  }
  quote(p, regionId, gradeId) {
    const v = this.def.housing.prices[regionId][gradeId];
    return { regionId, gradeId, price: v.purchase, maintenance: v.maintenance, resale: v.resale, profit: v.resale - v.purchase - 2 * v.maintenance, balance: p.money - v.purchase };
  }
  houseRegion(p) {
    const H = this.def.housing, c = this.findCard(p, 'C11'), cut = c ? this.cardType('C11').amount : 0, priv = [];
    const options = H.regions.map((r) => {
      const min = Math.min(...H.grades.map((g) => H.prices[r.id][g.id].purchase)), free = this.freePlot(r.id);
      const reason = !free ? '空いている宅地がありません' : p.money < min ? `お金が足りません（${this.cur.fmt(min)}から）` : '';
      const o = { key: 'r:' + r.id, label: r.name, text: `${r.note}・${this.cur.fmt(min)}から`, disabled: !!reason, reason };
      if (free && reason && p.money + cut >= min) priv.push(Object.assign({}, o, { disabled: false, reason: '', text: o.text + '（新生活応援券で買える）' }));
      return o;
    }).concat({ key: 'skip', label: '今回は見送る' });
    this.ask(p, 'house', {
      event: { kind: 'house', icon: 'house', title: '暮らす街を選ぶ', text: '家を買う？ 見送ってもOK', note: `所持金 ${this.cur.fmt(p.money)}`, options, detail: { step: 'region', money: p.money, prices: H.prices } }, priv
    }, { step: 'region' });
  }
  houseGrade(p, regionId) {
    const H = this.def.housing, r = H.regions.find((x) => x.id === regionId), c = this.findCard(p, 'C11'), cut = c ? this.cardType('C11').amount : 0, priv = [];
    const options = H.grades.map((g) => {
      const q = this.quote(p, regionId, g.id), reason = q.balance < 0 ? `お金が足りません（あと${this.cur.fmt(-q.balance)}）` : '';
      const o = { key: 'g:' + g.id, label: `${g.name} ${this.cur.fmt(q.price)}`, quote: q, disabled: !!reason, reason };
      if (reason && q.balance + cut >= 0) priv.push(Object.assign({}, o, { disabled: false, reason: '', label: o.label + '（応援券で買える）' }));
      return o;
    }).concat({ key: 'back', label: '地域を選び直す' });
    this.ask(p, 'house', {
      event: { kind: 'house', icon: 'house', title: `${r.name}の住宅`, text: '大きさを選ぼう', note: '点検は2回、ゴールで売却', options, detail: { step: 'grade', regionId, money: p.money } }, priv
    }, { step: 'grade', regionId });
  }
  houseDesign(p, d) {
    const H = this.def.housing, r = H.regions.find((x) => x.id === d.regionId), g = H.grades.find((x) => x.id === d.gradeId), q = this.quote(p, r.id, g.id);
    const c = this.findCard(p, 'C11'), cut = c ? Math.min(q.price, this.cardType('C11').amount) : 0;
    const priv = c && p.money >= q.price - cut ? [{ key: 'buy:' + c.iid, cardIid: c.iid, label: `「新生活応援券」で ${this.cur.fmt(q.price - cut)}で買う`, cost: q.price - cut, balance: p.money - q.price + cut }] : [];
    this.ask(p, 'house', {
      event: {
        kind: 'house', icon: 'house', title: `${r.name}・${g.name}`, text: '色を選んで、購入を確認しよう',
        note: `購入 ${this.cur.fmt(q.price)} ／ 点検 ${this.cur.fmt(q.maintenance)}×2回 ／ ゴールで売却 ${this.cur.fmt(q.resale)}`,
        options: [{ key: 'buy', label: `${this.cur.fmt(q.price)}で買う`, cost: q.price, balance: q.balance, disabled: q.balance < 0, reason: q.balance < 0 ? 'お金が足りません' : '' }, { key: 'back', label: '選び直す' }],
        detail: { step: 'design', regionId: r.id, gradeId: g.id, wall: d.wall, roof: d.roof, quote: q, money: p.money }
      }, priv
    }, Object.assign({}, d, { step: 'design' }));
  }
  on_house(p, key, d, card) {
    const H = this.def.housing;
    if (key === 'skip') { if (this.onHouse) this.onHouse(p, null); this.log(`${p.name}さんは住宅購入を見送り`); this.nextTurn(); return; }
    if (key === 'back') { if (d.step === 'design') this.houseGrade(p, d.regionId); else this.houseRegion(p); this.emit(); return; }
    if (d.step === 'region' && key.startsWith('r:')) { this.houseGrade(p, key.slice(2)); this.emit(); return; }
    if (d.step === 'grade' && key.startsWith('g:')) {
      const r = H.regions.find((x) => x.id === d.regionId);
      this.houseDesign(p, { regionId: r.id, gradeId: key.slice(2), wall: r.defaultWall, roof: r.defaultRoof });
      this.emit();
      return;
    }
    if (d.step !== 'design') return false;
    const col = this.colorKey(key);
    if (col) {
      // 色だけの変更は同じ選択画面のまま（イベントIDを変えない）
      const id = this.event.id;
      this.houseDesign(p, Object.assign({}, d, col));
      this.event.id = id;
      this.emit();
      return;
    }
    const q = this.quote(p, d.regionId, d.gradeId), cut = card ? Math.min(q.price, this.cardType('C11').amount) : 0, plot = this.freePlot(d.regionId);
    if (p.house || !plot || p.money < q.price - cut) return false;
    const r = H.regions.find((x) => x.id === d.regionId), g = H.grades.find((x) => x.id === d.gradeId);
    if (card) this.consume(p, card, `購入額を${this.cur.fmt(cut)}わりびき`);
    if (!this.tx(p, -(q.price - cut), 'house')) return false;
    p.house = { owning: true, sold: false, regionId: r.id, gradeId: g.id, plotId: plot, wall: d.wall, roof: d.roof, price: q.price, pricePaid: q.price - cut, maintenance: q.maintenance, resale: q.resale, defVersion: H.definitionVersion, purchasedAtTileId: p.tileId };
    if (this.onHouse) this.onHouse(p, p.house);
    this.effect('house', p, { title: `${p.name}さんの家`, regionId: r.id, gradeId: g.id, plotId: plot });
    this.show(p, { kind: 'houseDone', title: 'マイホーム購入！', text: `${r.name}に${g.name}が建った`, tone: 'good', delta: -(q.price - cut), note: `ゴールで${this.cur.fmt(q.resale)}で売却`, detail: { plotId: plot } }, MS.house);
    this.log(`${p.name}さんが${r.name}に${g.name}を購入（−${this.cur.fmt(q.price - cut)}）`);
    this.emit();
  }

  // ---------- 見え方 ----------
  me(pid) {
    const p = this.players.get(pid);
    if (!p) return null;
    const view = (c) => Object.assign({ iid: c.iid }, this.cardType(c.type), this.cardState(p, c));
    const mine = this.prompt && this.prompt.actorId === pid;
    return {
      playerId: pid, turnId: this.turnId, eventId: this.event ? this.event.id : null,
      hand: p.hand.map(view), handMax: this.def.cards.handMax,
      pendingCard: mine && p.pendingCard ? Object.assign({ iid: p.pendingCard.iid }, this.cardType(p.pendingCard.type)) : null,
      options: mine ? this.prompt.priv : []
    };
  }
  turnsUntil(id) {
    if (this.phase !== 'playing' || !this.currentId) return null;
    const alive = this.order.filter((x) => x === this.currentId || !this.players.get(x).goaled);
    const a = alive.indexOf(this.currentId), b = alive.indexOf(id);
    return b < 0 ? null : (b - a + alive.length) % alive.length;
  }
  playerView(p) {
    const t = this.tile(p.tileId), total = this.board.totalSteps, j = this.jobOf(p), st = this.def.career.stages[p.stage], h = p.house;
    const due = h && !h.sold ? this.def.tiles.filter((x) => x.event.type === 'maintenance' && !p.done['maint:' + x.id]).length * h.maintenance : 0;
    const resale = h && !h.sold ? h.resale : 0;
    return {
      id: p.id, name: p.name, color: p.color, money: p.money, tileId: p.tileId, tileTitle: t.event.title, zone: t.zone,
      progress: p.progress, pos: p.progress, left: total - p.progress, turnsUntil: this.turnsUntil(p.id),
      job: j ? Object.assign(this.jobCard(j.id), { salary: this.salaryView(p), used: p.uses[j.id] || 0, ready: p.bonusReady, turns: p.jobTurns }) : null,
      career: { stage: p.stage, stageName: j ? st.name : '就職前', stageAdd: j ? st.add : 0, promo: p.raise.promo, common: p.raise.common, raise: this.raiseOf(p), raiseCap: this.def.career.raiseCap, license: p.license, track: p.track ? Object.assign({ name: TRACK_NAME[p.track.type] }, p.track) : null, paysLeft: this.paysLeft(p) },
      assets: { cash: p.money, house: resale, due, estimate: p.money + resale - due },
      lastPay: p.lastPay, handCount: p.hand.length, forkChoices: p.forkChoices, house: h, result: p.result,
      married: false, kids: 0, goaled: p.goaled, finishOrder: p.finishOrder, connected: p.connected
    };
  }
  snapshot() {
    const ev = this.event && this.event.deadline ? Object.assign({}, this.event, { timeoutMs: Math.max(0, this.event.deadline - Date.now()) }) : this.event;
    if (this.phase === 'over' && this.ranking) {
      for (const r of this.ranking) { const p = this.players.get(r.id); if (p) { r.job = p.job ? this.job(p.job).name : '無職'; r.result = p.result; } }
    }
    return {
      code: this.code, boardId: this.board.id, boardVersion: this.board.version, ruleset: 'life',
      goalTileId: this.board.goal, totalSteps: this.board.totalSteps, turnId: this.turnId, askId: this.askId,
      phase: this.phase, stage: this.stage, currentId: this.currentId, pending: this.pending, mods: { moveAdd: this.mods.moveAdd || 0, chanceGuard: this.mods.chanceGuard || 0 },
      spin: this.spin, event: ev, motion: this.motion, toast: this.toast, fx: this.fx, log: this.logs.slice(-12),
      players: this.order.map((id) => this.playerView(this.players.get(id))),
      ranking: this.phase === 'over' ? this.ranking : null,
      timing: this.timing, maxPlayers: CONFIG.maxPlayers
    };
  }

  // ---------- 保存と復元 ----------
  // 手札や抽選済みの候補を含む全状態。サーバーの外へ出すときは必ず暗号化する（stateVault.js）
  exportState() {
    const o = { v: 1, code: this.code, boardId: this.board.id };
    for (const k of this.stateKeys()) o[k] = this[k];
    o.players = [...this.players.values()];
    return clone(o);
  }
  importState(o) {
    if (!o || o.v !== 1 || o.boardId !== this.board.id || o.code !== this.code || !Array.isArray(o.players)) return false;
    this.clearTimer();
    this.initState();
    const s = clone(o);
    this.players = new Map(s.players.map((p) => [p.id, Object.assign(p, { connected: false })]));
    for (const k of Object.keys(s)) if (!['v', 'code', 'boardId', 'players'].includes(k)) this[k] = s[k];
    this.seq += 1000;
    this.log('サーバーが再起動したため、続きから再開しました');
    const a = this.armed;
    this.armed = null;
    if (this.prompt && !this.prompt.ms && this.event && this.event.timeoutMs) this.prompt.ms = this.event.timeoutMs; // 前の版の控え
    if (a) {
      this.arm(a.name, a.ms);
      if (this.event && this.event.deadline) this.event.deadline = Date.now() + a.ms;
    } else this.guardPrompt();
    this.emit();
    return true;
  }
  // 暗号化した状態がないときの控え：全員向けの状態から復元する（手札は戻せないので空になる）
  restore(s) {
    if (!s || typeof s !== 'object' || s.boardId !== this.board.id) return false;
    const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : d);
    const within = (v, lo, hi, d) => Math.max(lo, Math.min(hi, num(v, d)));
    this.clearTimer();
    this.players.clear();
    this.order = [];
    this.initState();
    this.restoreShared(s);
    const H = this.def.housing;
    const src = (Array.isArray(s.players) ? s.players : []).slice(0, CONFIG.maxPlayers);
    for (const q of src) {
      if (!q || typeof q.id !== 'string' || !/^[A-Za-z0-9_-]{6,64}$/.test(q.id)) continue;
      const r = super.addPlayer(q.id, typeof q.name === 'string' ? Array.from(q.name.trim()).slice(0, CONFIG.nameMax).join('') || 'プレイヤー' : 'プレイヤー');
      if (!r.ok || r.rejoined) continue;
      const p = r.player, C = q.career || {};
      for (const t of this.def.tiles) if (t.event.type === 'fork' && q.forkChoices && t.next.includes(q.forkChoices[t.id])) p.forkChoices[t.id] = q.forkChoices[t.id];
      if (this.board.has(q.tileId) && this.board.isReachableWith(q.tileId, p.forkChoices)) p.tileId = q.tileId;
      p.progress = this.board.progressOf(p.tileId, p.forkChoices) || 0;
      p.money = within(q.money, q.goaled === true ? -this.moneyMax : this.moneyMin, this.moneyMax, this.def.startMoney);
      if (q.job && this.job(q.job.id)) { p.job = q.job.id; p.uses[p.job] = within(q.job.used, 0, 99, 0); p.jobTurns = within(q.job.turns, 0, 99, 0); p.bonusReady = q.job.ready === true; }
      p.stage = within(C.stage, 0, 3, 0);
      p.raise = { promo: within(C.promo, 0, this.def.career.raiseCap, 0), common: within(C.common, 0, this.def.career.raiseCap, 0) };
      p.license = C.license === true;
      if (C.track && TRACK_NAME[C.track.type]) p.track = { type: C.track.type, left: C.track.left == null ? null : within(C.track.left, 0, 3, 0), ended: C.track.ended === true };
      for (const t of this.def.tiles) {
        const pr = this.board.progressOf(t.id, p.forkChoices);
        if (pr == null || pr > p.progress) continue;
        for (const k of this.doneKeys()) p.done[k + t.id] = true;
        if (t.id !== p.tileId) p.done['land:' + t.id] = true;
      }
      p.done['grant:start'] = true;
      p.payNo = this.def.tiles.filter((t) => t.event.type === 'pay' && p.done['pay:' + t.id]).length;
      const h = q.house;
      if (h && H.prices[h.regionId] && H.prices[h.regionId][h.gradeId]) {
        const v = H.prices[h.regionId][h.gradeId], R = H.regions.find((x) => x.id === h.regionId), col = this.colorKey(`c:${h.wall}:${h.roof}`) || { wall: R.defaultWall, roof: R.defaultRoof };
        const plotId = typeof h.plotId === 'string' && new RegExp(`^${h.regionId}-[0-7]$`).test(h.plotId) && ![...this.players.values()].some((x) => x.house && x.house.plotId === h.plotId) ? h.plotId : this.freePlot(h.regionId);
        p.house = { owning: true, sold: h.sold === true, regionId: h.regionId, gradeId: h.gradeId, plotId, wall: col.wall, roof: col.roof, price: v.purchase, pricePaid: within(h.pricePaid, 0, v.purchase, v.purchase), maintenance: v.maintenance, resale: v.resale, defVersion: H.definitionVersion, purchasedAtTileId: 'T47' };
        p.done.house = true;
      }
      if (q.goaled === true) { p.goaled = true; p.tileId = this.board.goal; p.progress = this.board.totalSteps; p.finishOrder = Math.max(1, num(q.finishOrder, 1)); p.done.goal = true; }
      this.restorePlayer(p, q);
    }
    this.finishCount = Math.max(0, ...[...this.players.values()].map((p) => p.finishOrder || 0));
    this.turnId = Math.max(0, num(s.turnId, 0));
    this.seq = Math.max(this.seq, num(s.askId, 0), ...[s.spin, s.event, s.toast, s.motion].map((o) => (o ? num(o.id, 0) : 0))) + 1000;
    this.logs = [];
    this.log('サーバーが再起動したため、ゲームを復元しました（' + this.lostNote + '）');
    if (!this.order.length || (s.phase !== 'playing' && s.phase !== 'over')) return true;
    this.phase = 'playing';
    if (s.phase === 'over' || this.order.every((id) => this.players.get(id).goaled)) { this.finish(); return true; }
    const p = this.players.get(s.currentId);
    if (!p || p.goaled) { this.nextFrom(-1); return true; }
    this.beginTurn(p.id);
    if (this.stage === 'choice') { this.emit(); return true; }
    if (this.resumeAt(p, s)) return true;
    const t = this.tile(p.tileId);
    const waiting = s.stage === 'choice' || (['await_spin', 'spinning'].includes(s.stage) && s.pending && s.pending.purpose === 'gamble');
    // 見直しマスでは、給料の表示中や移動の直後に止まった場合も、見直しをまだ終えていなければ必ず出す
    if (t.event.review && s.stage !== 'await_spin' && !(s.stage === 'event' && s.event && ['career', 'jobDone'].includes(s.event.kind))) { this.startReview(p, false); this.emit(); return true; }
    if (waiting && ['job', 'house', 'training', 'chance'].includes(t.event.type) && !(t.event.type === 'job' && p.job)) { this.land(p); return true; }
    // 着いた直後で効果がまだ出ていない、または職業が決まっていないなら、着地からやり直す
    if ((s.stage === 'moving' && s.motion && s.motion.remaining === 0) || (t.event.type === 'job' && !p.job)) { this.land(p); return true; }
    if (s.stage === 'await_spin') { this.emit(); return true; }
    this.nextTurn(); // 確定済みの位置から次の人へ（済んだ給料などは繰り返さない）
    return true;
  }
}

module.exports = { LifeGame, bandOf, avgBands, MS, TRACK_NAME };
