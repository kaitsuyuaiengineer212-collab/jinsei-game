'use strict';
/*
 * 110マス・対戦パーティー版（kamakura-110-party-v1 〜 v3）のゲーム進行。
 * 資産・住まい・保険・株・職業・キャリアは EstateGame までの仕組みをそのまま使い、次を足す・置き換える。
 *   給料     … 給料日マスはない。就職したあとの自分の番 3・6・9回目のはじめに、自動で支給（1人3回まで）
 *   通過処理 … お小遣い・決算・保険・自宅・株・別荘は、移動が終わってから通った順に1つずつ。1人1回だけ
 *   カード   … 新しい14種。相手や数字を選ぶ操作もサーバーが出す。やめればカードは減らない
 *   対戦・全員参加・乾杯 … partyMini.js。全員参加のマスは部屋で1回だけ（held）
 *   制限時間 … 時間になったら、その時点の所持金だけで順位を決める
 *   第2版（rev2）… 新しい部屋の決まり。お小遣いは専用ルーレット、キャリアの見直しは #81 で1回、競技に時間制限なし、数字の予想なし、結果は長めに表示。
 *                  第1版の部屋は、始めたときの決まりのまま続ける
 *   第3版 … 決まりは第2版と同じ（rev2）。違いは盤面のデータで決まる：お宝マス（値段はゴールまで秘密）、協賛（任意の支出）、出るカードを絞ったカードマス、10秒ぴったりの数字
 *   退出     … 本人の退出（left）は、回線切れとは別の状態。資産の記録は残し、同じゲームには戻れない
 *
 * 約束ごと（estateGame.js に加えて）
 *   ・時刻はすべてサーバーの now()。締切を過ぎた操作は、届いた順にかかわらず受け付けない
 *   ・ほかの人から受け取るお金は、払う人の所持金まで。約束手形を増やさない
 *   ・カードのID（C01〜C14）は前の盤面と意味が違う。前の盤面のカード処理は findCard が null を返して止める
 */
const crypto = require('crypto');
const { EstateGame, MS: BASE } = require('./estateGame.js');
const { Mini, GAMES } = require('./partyMini.js');

const FAST = !!process.env.FAST;
const MS = Object.assign({}, BASE, FAST ? { allow: 30, settle: 30, short: 30 } : { allow: 2000, settle: 3200, short: 1600 });
const RESUME_GRACE = FAST ? 400 : 30000; // 再起動のあと、みんながつながり直すまで競技の締切を延ばす時間
const REACTION = { C02: 1, C09: 1 };      // 1つの番に1枚の数に入れないカード
const COUNTERABLE = '相手のカードの対象になりました';

class PartyGame extends EstateGame {
  get reward() { return this.def.party.reward; }
  get rev2() { return this.def.party.version >= 2; }
  get ms() { return MS; }
  now() { return Date.now(); }
  no(id) { return this.tile(id).sequenceNo; }

  // ---------- 状態 ----------
  initState() {
    super.initState();
    this.stopClock();
    this.gameId = null; this.startedAt = null; this.endsAt = null; this.limitMin = null; this.endReason = null;
    this.held = {};        // 全員参加のマス { tileId: 'ACTIVE' | 'RESOLVED' | 'SKIPPED' }
    this.moved = {};       // 株価を動かした決算・株マス
    this.mini = null;
    this.usedTopics = {};
    if (this.rev == null) this.rev = 0;
  }
  resetPlayer(p) {
    super.resetPlayer(p);
    p.adultTurn = 0; p.salaryPaid = 0; p.reserve = { double: false, settle: false }; p.reviewed = false;
    p.left = false; p.leftAt = null; p.allowance = [];
    p.wheel = {}; p.review = 'none'; // 第2版：お小遣い { マス: { s: 'waiting' | 'rolled' | 'paid', roll, spinId } } ／ キャリアの見直し none・waiting・done
  }
  stateKeys() { return super.stateKeys().concat('gameId', 'startedAt', 'endsAt', 'limitMin', 'endReason', 'held', 'moved', 'mini', 'usedTopics', 'rev'); }
  doneKeys() { return super.doneKeys().concat('allow:', 'settle:'); }
  emit() { this.rev += 1; super.emit(); }
  seats() { return this.order.length; }

  // ---------- 制限時間 ----------
  stopClock() { if (this.clock) { clearTimeout(this.clock); this.clock = null; } }
  runClock() { this.stopClock(); if (this.endsAt) this.clock = setTimeout(() => this.timeUp(), Math.max(1, this.endsAt - this.now())); }
  dispose() { this.stopClock(); this.clearTimer(); }
  expired() {
    if (this.phase !== 'playing' || !this.endsAt || this.now() < this.endsAt) return false;
    this.timeUp();
    return true;
  }
  timeUp() { if (this.phase !== 'playing') return; this.endReason = 'time'; this.log('時間になりました'); this.finish(); }

  start(o) {
    if (this.phase !== 'lobby' || !this.order.length) return false;
    const R = this.def.party.rules, min = o && R.limits.includes(o.minutes) ? o.minutes : R.limits[0], ms = o && o.testMs ? o.testMs : min * 60000; // 0分は時間制限なし：全員がゴールしたら終わる
    this.clearTimer();
    for (const p of this.players.values()) this.resetPlayer(p);
    this.initState();
    this.phase = 'playing';
    this.gameId = crypto.randomBytes(8).toString('hex');
    this.limitMin = min; this.startedAt = this.now(); this.endsAt = ms ? this.startedAt + ms : null;
    this.runClock();
    this.log(`ゲームスタート！ 西鎌倉駅から出発${min ? `（制限時間 ${min}分）` : ''}`);
    for (const p of this.players.values()) this.grantStart(p);
    this.beginTurn(this.order[0]);
    this.emit();
    return true;
  }
  reset() {
    for (const p of [...this.players.values()]) if (p.left) this.players.delete(p.id); // 次のゲームには、また参加できる
    super.reset();
  }
  // 終わり：順位は所持金だけ。同じ額は同じ順位（最高額が並べば、そろって優勝）
  finish() {
    this.clearTimer(); this.stopClock();
    if (this.mini && this.held[this.mini.tileId] === 'ACTIVE') this.held[this.mini.tileId] = 'SKIPPED';
    this.mini = null; this.prompt = null; this.flow = null; this.after = null; this.review = null; this.secret = null; this.spin = null; this.event = null; this.motion = null;
    this.phase = 'over'; this.stage = 'await_spin'; this.currentId = null; this.pending = { purpose: 'move', rule: null };
    if (!this.endReason) this.endReason = this.order.length ? 'goal' : 'empty';
    const list = this.order.map((id) => this.players.get(id)), at = (p) => list.filter((q) => q.money > p.money).length + 1;
    this.ranking = list.map((p) => ({ rank: at(p), id: p.id, name: p.name, color: p.color, money: p.money, job: p.job ? this.job(p.job).name : '無職', finishOrder: p.finishOrder, goaled: p.goaled, debt: this.debtOf(p) })).sort((a, b) => a.rank - b.rank);
    const top = this.ranking.filter((r) => r.rank === 1);
    this.log(top.length ? `結果発表！ ${top.length > 1 ? '同率1位' : '1位'}は${top.map((r) => r.name + 'さん').join('、')}` : '参加者がいなくなったため、ゲームを終わりました');
    if (this.onFinish) this.onFinish(this);
    this.emit();
  }

  // ---------- 参加・退出 ----------
  addPlayer(pid, name) {
    const p = this.players.get(pid);
    if (p && p.left) return { ok: false, reason: 'left', error: 'このゲームからは退出済みです。次のゲームから参加できます' };
    return super.addPlayer(pid, name);
  }
  setConnected(pid, on) {
    const p = this.players.get(pid);
    if (!p || p.left) return false;
    if (!on && p.connected) p.offAt = this.now();
    const r = super.setConnected(pid, on);
    if (r) this.miniConnection();
    return r;
  }
  // 本人の退出。くり返し届いても1回分。準備中なら参加枠を空け、対戦中なら記録を残したまま順番から外す
  leave(pid) {
    const p = this.players.get(pid);
    if (!p) return { ok: true, already: true };
    if (p.left) return { ok: true, already: true };
    if (this.phase !== 'playing') { if (this.phase === 'lobby') super.removePlayer(pid); return { ok: true }; }
    this.takeOut(p);
    return { ok: true };
  }
  removePlayer(pid) { // ホストが外したとき
    const p = this.players.get(pid);
    if (!p) return false;
    if (this.phase !== 'playing') return super.removePlayer(pid);
    if (!p.left) this.takeOut(p);
    this.players.delete(pid);
    this.emit();
    return true;
  }
  takeOut(p) {
    const pid = p.id, idx = this.order.indexOf(pid), current = this.currentId === pid;
    p.left = true; p.leftAt = this.now(); p.connected = false;
    const Q = this.mods.queue;
    if (Q && !current) this.mods.queue = Q.filter((x) => x.pid !== pid);
    const skip = !!Q && !current && this.mods.who === pid; // 位置交換のあとの処理をしていた人が抜けた
    if (skip) { this.clearTimer(); this.prompt = null; this.review = null; this.spin = null; }
    if (this.prompt && this.prompt.actorId === pid && !current) this.pick('no', null, true); // 防御の返事を待っていた人なら「使わない」
    this.order.splice(this.order.indexOf(pid), 1);
    this.doneTurns = this.doneTurns.filter((id) => id !== pid);
    this.log(`${p.name}さんが退出しました`);
    this.setToast(`${p.name}さんが退出しました`);
    if (!this.order.length) { this.finish(); return; }
    const m = this.mini;
    if (m) {
      if (m.resume != null && idx <= m.resume) m.resume -= 1;
      if (current) { m.resume = idx - 1; this.currentId = null; }
      this.leaveMini(pid);
      if (this.mini === m) this.emit();
      return;
    }
    if (current) { this.clearTimer(); this.prompt = null; this.flow = null; this.after = null; this.review = null; this.secret = null; this.spin = null; this.motion = null; this.nextFrom(idx - 1); return; }
    if (this.order.every((id) => this.players.get(id).goaled)) { this.finish(); return; }
    if (skip) { this.runQueue(); return; }
    const u = this.prompt && this.prompt.name === 'use' && this.prompt.data, c = u && this.current.hand.find((x) => x.iid === u.iid);
    if (c && u.step === 'target') this.retarget(this.current, u, c);
    this.emit();
  }

  // ---------- 締切を過ぎた操作は受け付けない ----------
  doSpin(pid, isHost, askId) { return !this.expired() && super.doSpin(pid, isHost, askId); }
  ack(pid, isHost, id) {
    if (this.expired()) return false;
    if (this.rev2 && this.stage === 'event' && this.event && id == null) return false; // どの結果を閉じるのかが分からない操作は受け取らない
    return super.ack(pid, isHost, id);
  }
  // いま操作できる人：お小遣いのルーレットや、その結果は、番の人ではなく対象の本人
  actor() {
    if (this.rev2 && this.stage === 'await_spin' && this.pending && this.pending.purpose === 'allowance') return this.pending.actorId;
    if (this.rev2 && this.stage === 'event' && this.event) return this.event.actorId;
    return this.currentId;
  }
  canAct(pid, isHost) { return this.phase === 'playing' && !!this.currentId && (isHost || pid === this.actor()); }
  promptPlayer(q) { return this.rev2 && q.name === 'review' ? this.players.get(q.actorId) : super.promptPlayer(q); }
  // 切れている間に、代わりに決めない（第2版）。本人が戻るか、大画面の「代わりに」で進む
  guardPrompt() { if (!this.rev2) return super.guardPrompt(); }
  guardOffline() { if (!this.rev2) return super.guardOffline(); }
  // 結果を出しておく時間（第2版）：ふだんは5.5秒。もともと長い演出は短くしない。「OK」「次へ」は、出たときから押せる
  show(p, o, ms, after) {
    const { brief, ...v } = o, R = this.def.party.rules, t = (x) => (FAST ? Math.round(x / 60) : x);
    super.show(p, v, this.rev2 && ms ? (brief ? t(R.heldMs) : Math.max(ms, t(R.popupMs))) : ms, after);
  }
  choose(pid, isHost, key, id) { return !this.expired() && super.choose(pid, isHost, key, id); }
  // 数字の予想は第1版だけ。第2版は、古い端末から届いても受け取らず、数えない
  canGuess(pid) { return !this.rev2 && super.canGuess(pid); }
  makeGuess(pid, key, askId) { return !this.rev2 && !this.expired() && super.makeGuess(pid, key, askId); }
  settleGuess(value) { if (!this.rev2) super.settleGuess(value); }
  fire(name) { if (this.expired()) return; if (name === 'mini') return this.miniTick(); if (name === 'flow') return this.current && this.flow && this.runFlow(); return super.fire(name); }

  // ---------- 手番のはじめ：給料 → （1回目だけ）キャリアの見直し → ルーレット ----------
  beginTurn(pid) {
    super.beginTurn(pid);
    const p = this.players.get(pid);
    if (this.restoring) return;
    if (p.job) {
      p.adultTurn += 1;
      if (this.payDue(p)) { this.mods.begin = true; this.paySalary(p); return; }
    }
    if (this.rev2 && this.owes(p).length) { this.mods.queue = this.owes(p); this.runQueue(); } // 中断して残っていた分
  }
  payDue(p) { return !!p.job && p.salaryPaid < 3 && this.def.party.rules.salaryTurns[p.salaryPaid] <= p.adultTurn; }
  paysLeft(p) { return 3 - p.salaryPaid; }
  payTile(p) { return { id: 'S' + (p.salaryPaid + 1), event: { title: `${p.salaryPaid + 1}回目の給料` } }; }
  paySalary(p) {
    const j = this.jobOf(p), f = { landing: true, sum: 0, pay: null };
    if (j.payType === 'fixed') { this.salaryDone(p, f, null); return; }
    const r = this.roll10(), a = j.ability;
    if (a.id === 'retryPay' && a.on.includes(r) && this.abilityLeft(p) > 0) {
      this.ask(p, 'retryPay', {
        event: {
          kind: 'pay', icon: 'pay', title: `給与ルーレットは ${r}`, text: `このままだと給料は ${this.cur.fmt(this.salaryView(p).bands[r <= 3 ? 0 : r <= 7 ? 1 : 2])}`, note: '回し直したら、新しい結果で決まりです',
          options: [{ key: 'retry', label: `能力「${a.name}」で回し直す` }, { key: 'keep', label: 'このまま受け取る' }]
        }, def: 'keep', ms: MS.decide
      }, { r });
      return;
    }
    this.salaryDone(p, f, r);
  }
  on_retryPay(p, key, d) {
    let r = d.r;
    if (key === 'retry') { r = this.roll10(); this.useAbility(p); this.fireAbility(p, this.jobOf(p).ability, `給与ルーレットを回し直して ${r}`); }
    this.salaryDone(p, { landing: true, sum: 0, pay: null }, r);
    this.emit();
  }
  salaryDone(p, f, r) {
    const t = this.payTile(p), first = p.salaryPaid === 0;
    this.settlePay(p, t, f, r);          // 計算は支給前の段階で行う
    p.salaryPaid += 1;
    this.task_stage(p, { event: { stageUp: p.salaryPaid } });
    this.show(p, {
      kind: 'pay', icon: 'pay', title: `${t.event.title}！`, tone: 'good', delta: f.sum, text: r != null ? `給与ルーレットの出目は ${r}` : '給料を受け取った',
      note: f.pay.lines.map((l) => `${l.label} ${this.short(l.amount)}`).join(' ／ '), detail: { payNo: p.salaryPaid, of: 3, roll: r, lines: f.pay.lines, bands: r != null ? this.salaryView(p, null, null).bands : null }
    }, MS.pay, !this.rev2 && first && !p.reviewed ? 'review' : null); // 第2版の見直しは #81
  }
  // ルーレットの前に戻る（カードを使ったあと・やめたとき・給料のあと）
  toSpin(p) {
    this.clearTimer();
    this.prompt = null; this.event = null; this.flow = null; this.motion = null; this.after = null; this.secret = null;
    this.stage = 'await_spin'; this.pending = { purpose: 'move', rule: null };
  }
  advance() {
    if (this.expired()) return;
    const p = this.current, a = this.after;
    if (p && this.mods.begin) {
      this.clearTimer(); this.after = null; this.secret = null;
      if (a === 'review') { p.reviewed = true; this.startReview(p, true); } else {
        this.mods.begin = false;
        if (this.rev2 && this.owes(p).length) { this.mods.queue = this.owes(p); this.runQueue(); return; }
        this.toSpin(p);
      }
      this.emit(); return;
    }
    if (p && this.mods.queue) { this.clearTimer(); this.after = null; this.secret = null; this.runQueue(); return; }
    if (p && a === 'meet') { this.clearTimer(); this.after = null; this.askLife(p, 'meet'); this.emit(); return; }
    super.advance();
  }

  // ---------- 移動：動いている間は何も起こさず、通ったマスを控えておく ----------
  finalizeMove(p, raw, cut) { this.mods.raw = raw; super.finalizeMove(p, raw, cut); }
  isMilestone(ev) { return ev.type === 'allowance' || ev.type === 'settle' || ev.timing === 'pass'; }
  step() {
    const p = this.current, m = this.motion;
    if (!p || !m) return;
    p.tileId = m.plannedPath[m.cursor]; p.progress += 1; m.cursor += 1; m.remaining = m.plannedPath.length - m.cursor;
    const t = this.tile(p.tileId);
    m.passed = m.passed || [];
    if (this.isMilestone(t.event) || this.isReview(t.id)) m.passed.push(t.id);
    if (m.remaining) { this.arm('step', this.timing.stepMs); this.emit(); return; }
    this.mods.moved = true; this.mods.stop = !!t.event.stop;
    const tasks = [];
    for (const id of m.passed) {
      const ev = this.tile(id).event, add = (...l) => l.forEach((k) => tasks.push({ k, id }));
      if (this.isReview(id)) add('review');
      else if (ev.type === 'allowance') add('allowance');
      else if (ev.type === 'settle') add('market', 'settle', ...(ev.step ? [ev.step] : []));
      else if (ev.type === 'stock') add('market', 'stock');
      else if (ev.type === 'house') add('house', 'fireIns');
      else if (ev.type === 'villa') add('villa', 'fireIns');
      else add(ev.type);
    }
    if (t.event.type === 'goal' && p.reserve.settle) tasks.push({ k: 'settle', id: t.id });
    if (this.rev2) this.owe(p, m.passed);
    this.flow = { tasks, landing: false, sum: 0, pay: null, at: null, shown: {} };
    if (tasks.length) { this.arm('flow', Math.max(this.timing.stepMs, 60)); this.emit(); } else this.runFlow();
  }
  runFlow() {
    const p = this.current, f = this.flow;
    if (!f.tasks) return;
    while (f.tasks.length) {
      const { k, id } = f.tasks.shift();
      f.at = id; f.k = k; f.msg = null;
      if (this['task_' + k](p, this.tile(id), f) === 'wait') { f.shown[id] = true; this.emit(); return; }
      if (f.msg && id === p.tileId) f.last = f.msg;
    }
    f.at = null;
    this.stage = 'moving'; this.event = null; this.prompt = null; this.secret = null;
    this.arm('land', Math.max(this.timing.stepMs, 60));
    this.emit();
  }
  spot(p) { const f = this.flow; return f && f.at ? `${f.at}:${f.k}` : p.tileId; }
  makeEvent(p, t, o) { const f = this.flow, at = (f && f.at) || (this.mods && this.mods.at); return super.makeEvent(p, at ? this.tile(at) : t, o); }

  // ---------- 第2版：通ったら必ず1回ある2つ（お小遣いのルーレット・キャリアの見直し） ----------
  //   通った時点で「待ち」と記録し、終わるまで消さない。番や回線が途切れても、記録から続きを出す（位置からは推測しない）
  isReview(id) { return this.rev2 && id === this.def.party.rules.review; }
  owe(p, ids) {
    for (const id of ids) {
      if (this.tile(id).event.type === 'allowance') { if (!p.wheel[id]) p.wheel[id] = { s: 'waiting', roll: null }; } else if (this.isReview(id) && p.review === 'none') p.review = 'waiting';
    }
  }
  owes(p) {
    const l = this.def.party.rules.allowance.filter((id) => p.wheel[id] && p.wheel[id].s !== 'paid').map((id) => ({ pid: p.id, k: 'allowance', id }));
    return p.review === 'waiting' ? l.concat({ pid: p.id, k: 'review', id: this.def.party.rules.review }) : l;
  }
  // 移動の外（位置交換・中断のあと）で、対象の本人に順に行う。済んだら、もとの番のルーレットへ戻る
  runQueue() {
    const Q = this.mods.queue;
    while (Q.length) {
      const { pid, k, id } = Q.shift(), p = this.players.get(pid);
      if (!p || p.left || p.goaled) continue;
      this.mods.at = id; this.mods.who = pid;
      if (this['task_' + k](p, this.tile(id), {}) === 'wait') { this.emit(); return; }
    }
    const then = this.mods.then;
    for (const k of ['queue', 'at', 'who', 'then']) delete this.mods[k];
    if (then === 'next') { this.nextTurn(); return; }
    this.toSpin(this.current); this.askId = this.nid(); // お小遣いのルーレットを押した操作が、移動のルーレットに届かないように
    this.emit();
  }
  askAllowance(p, t) {
    this.clearTimer();
    this.prompt = null; this.after = null; this.secret = null; this.spin = null;
    this.stage = 'await_spin'; this.askId = this.nid();
    this.pending = { purpose: 'allowance', rule: null, actorId: p.id, tileId: t.id };
    this.event = this.makeEvent(p, t, { kind: 'allowanceSpin', icon: 'envelope', title: 'お小遣いルーレット', text: `出目 × ${this.cur.fmt(this.reward.allowancePer)}`, prompt: `${p.name}さんがルーレットを回します`, detail: { per: this.reward.allowancePer, no: this.def.party.rules.allowance.indexOf(t.id) + 1 } });
    return 'wait';
  }
  startSpin(purpose, again) {
    if (purpose !== 'allowance') return super.startSpin(purpose, again);
    const { actorId, tileId } = this.pending, p = this.players.get(actorId), w = p.wheel[tileId], ev = this.event;
    this.clearTimer();
    super.startSpin(purpose);
    if (w.roll == null) w.roll = this.spin.value; else this.spin.value = w.roll; // 決まった出目は二度と変えない
    w.s = 'rolled'; w.spinId = this.spin.id; this.spin.playerId = actorId; this.spin.tileId = tileId;
    this.event = ev;
  }
  resolveSpin() {
    if (!this.spin || this.spin.purpose !== 'allowance') return super.resolveSpin();
    const p = this.players.get(this.spin.playerId), t = this.tile(this.spin.tileId), roll = this.spin.value;
    if (!p || !this.current) return;
    const amount = this.allow(p, t, roll);
    p.wheel[t.id].s = 'paid';
    this.pending = { purpose: 'move', rule: null };
    this.show(p, { kind: 'allowance', icon: 'envelope', title: 'お小遣い', text: `出目 ${roll} × ${this.cur.fmt(this.reward.allowancePer)}`, tone: 'good', delta: amount, detail: { roll } }, MS.allow);
    this.emit();
  }
  task_review(p) {
    if (p.review === 'done' || !p.job) return;
    p.review = 'waiting';
    this.startReview(p, true);
    return 'wait';
  }
  endReview(p, choice, o) { if (this.rev2) { p.review = 'done'; p.reviewed = true; } super.endReview(p, choice, o); }

  // お小遣い：確定した出目 × $2,000。回し直しは最後の出目、職業の追加歩数は含めない
  allow(p, t, roll) {
    const amount = roll * this.reward.allowancePer;
    if (!this.tx(p, amount, 'allow:' + t.id)) return 0;
    p.allowance.push({ tileId: t.id, roll, amount });
    if (this.onAllowance) this.onAllowance(p, t, amount);
    this.effect('money', p, { title: 'お小遣い', amount });
    this.log(`${p.name}さん：お小遣い ${this.cur.signed(amount)}（出目 ${roll}）`);
    return amount;
  }
  task_allowance(p, t) {
    if (this.rev2) { if (p.done['allow:' + t.id]) return; this.owe(p, [t.id]); return this.askAllowance(p, t); } // 移動の出目は使わず、本人がもう一度回す
    const amount = this.allow(p, t, this.mods.raw);
    if (!amount) return;
    this.show(p, { kind: 'allowance', icon: 'envelope', title: 'お小遣い', text: `出目 ${this.mods.raw} × ${this.cur.fmt(this.reward.allowancePer)}`, tone: 'good', delta: amount }, MS.allow);
    return 'wait';
  }
  // 決算：所持金と順位の確認。予約した決算ボーナスだけを渡す
  task_settle(p, t) {
    if (!this.once1(p, 'settle:' + t.id)) return;
    let bonus = 0;
    if (p.reserve.settle) { p.reserve.settle = false; bonus = this.reward.settleBonus; this.tx(p, bonus); this.effect('money', p, { title: '決算ボーナス', amount: bonus }); }
    if (this.onSettle) this.onSettle(p, t);
    const l = this.byMoney();
    this.log(`${p.name}さん：${t.event.title}（所持金 ${this.cur.fmt(p.money)}${bonus ? '・決算ボーナス ' + this.cur.signed(bonus) : ''}）`);
    if (t.event.type === 'goal' && !bonus) return;
    this.show(p, { kind: 'settle', icon: 'receipt', title: t.event.title, text: `所持金 ${this.cur.fmt(p.money)}・いま${this.rankOf(p)}位`, tone: bonus ? 'good' : 'neutral', delta: bonus, note: bonus ? '決算ボーナスカードの効果' : '', detail: { money: p.money, rank: this.rankOf(p), of: l.length, bonus } }, MS.settle);
    return 'wait';
  }
  once1(p, key) { if (p.done[key]) return false; p.done[key] = true; return true; }
  byMoney() { return this.order.map((id) => this.players.get(id)).sort((a, b) => b.money - a.money); }
  rankOf(p) { return this.order.filter((id) => this.players.get(id).money > p.money).length + 1; }
  poorest(n) { return this.order.slice().sort((a, b) => this.players.get(a).money - this.players.get(b).money).slice(0, n); } // 同じ額は参加した順
  task_market(p, t) { if (this.moved[t.id]) return; this.moved[t.id] = true; this.moveMarket(p, t); }

  // 住まい・保険（買い物は所持金だけ。足りなければ見送り）
  task_house(p, t, f) {
    if (!this.once(p, t) || p.properties.primary) return;
    const H = this.def.housing, min = Math.min(this.listing('condo').purchase, ...H.regions.flatMap((r) => H.grades.map((g) => H.prices[r.id][g.id].purchase)));
    if (p.money < min) { f.msg = `所持金が足りないので見送りました（${this.cur.fmt(min)}から）`; this.note(p, 'info', '自宅は見送り', f.msg); if (this.onHouse) this.onHouse(p, null, 'primary', 'poor'); return; }
    this.houseRegion(p);
    return 'wait';
  }
  on_house(p, key, d, card) {
    if (key !== 'skip') return super.on_house(p, key, d, card);
    if (this.onHouse) this.onHouse(p, null, 'primary');
    this.log(`${p.name}さんは自宅の購入を見送り`);
    this.runFlow();
  }
  task_fireIns(p) {
    const x = this.insType('fire');
    if (!this.hasHome(p) || p.insurance.fire || p.money < x.premium || !this.once1(p, 'fire:' + this.flow.at)) return;
    this.askInsurance(p, [x], '火災保険のご案内');
    return 'wait';
  }
  deadCards() { return {}; }

  // ---------- 仕事と、人生の選択 ----------
  task_job(p, t) { if (p.job) return; this.askJob(p, t); return 'wait'; }
  task_marry(p) { if (!this.once1(p, 'marry')) return; this.askLife(p, 'marry'); return 'wait'; }
  askLife(p, step) {
    const F = p.family, love = F.relationship === 'partner';
    const q = {
      meet: ['運命の出会い', '気の合う人と出会った。これからどうする？', '交際する', '友人のまま', 'heart'],
      marry: ['人生の岐路', love ? '大切な人と、これからどうする？' : 'これからの生き方を選ぼう', love ? 'プロポーズして結婚する' : '結婚する', love ? '今の関係を続ける' : '独身を楽しむ', 'ring'],
      kids: ['家族が増えた', '家族を迎える？ 友人とのお祝いでも、受け取る額は同じ', '家族を迎える', '友人とお祝いする', 'family']
    }[step];
    this.ask(p, 'life', { event: { kind: 'family', icon: q[4], title: q[0], text: q[1], options: [{ key: 'yes', label: q[2] }, { key: 'no', label: q[3] }], detail: { step, relationship: F.relationship, partner: F.partner } }, def: 'no', ms: MS.family }, { step });
  }
  on_life(p, key, d) {
    const F = p.family, D = this.def.family, yes = key === 'yes', had = F.relationship;
    let title, text, join = null, delta = 0;
    if (yes && !F.partner) F.partner = D.partners[this.rng(D.partners.length) - 1].id;
    if (d.step === 'meet') {
      if (yes) { F.relationship = 'partner'; join = 'partner'; } else if (had === 'single') F.relationship = 'met';
      [title, text] = yes ? ['交際スタート！', 'パートナーが車に乗った'] : ['友人のまま', 'これからも良い友人'];
    } else if (d.step === 'marry') {
      if (yes) { F.relationship = 'married'; join = 'married'; }
      [title, text] = yes ? ['結婚おめでとう！', 'ふたりの新しい生活がはじまった'] : had === 'partner' ? ['今の関係を続ける', 'ふたりのペースで歩んでいく'] : ['自分らしい毎日', '好きなことを大切に暮らしていく'];
    } else {
      if (yes) { F.kids = Math.min(D.maxKids, F.kids + (this.rng(10) <= D.twinRoll ? 2 : 1)); join = 'kids'; }
      for (const id of this.order) if (id !== p.id) { const q = this.players.get(id), a = Math.min(this.reward.gift, Math.max(0, q.money)); if (a) { this.tx(q, -a); this.tx(p, a); delta += a; } }
      if (this.onGift) this.onGift(p, delta);
      [title, text] = yes ? ['家族が増えた！', 'みんなからのお祝いを受け取った'] : [this.tile(p.tileId).event.alone, 'みんなからのお祝いを受け取った'];
    }
    if (this.onFamily) this.onFamily(p, d.step, key);
    if (join) this.effect('family', p, { title, join, partner: F.partner, kids: F.kids });
    this.log(`${p.name}さん：${title}${delta ? `（${this.cur.signed(delta)}）` : ''}`);
    this.show(p, { kind: 'familyDone', icon: { meet: 'heart', marry: 'ring', kids: 'family' }[d.step], title, text, tone: yes || delta ? 'good' : 'neutral', delta, detail: { step: d.step, join, relationship: F.relationship, partner: F.partner, kids: F.kids } }, join ? MS.familyJoin : MS.familyDone);
    this.emit();
  }

  // ---------- 着地 ----------
  land(p) {
    if (this.current !== p) return;
    const t = this.tile(p.tileId), ev = t.event, f = this.flow || { shown: {} };
    this.motion = null; this.flow = null; this.secret = null;
    if (this.onLand) this.onLand(p, t);
    switch (ev.type) {
      case 'money': if (ev.delta > 0) this.landPlus(p, t); else this.landLoss(p, t); break;
      case 'card': this.landCard(p, t); break;
      case 'treasure': this.landTreasure(p, t); break;
      case 'sponsor': this.askSponsor(p, t); break;
      case 'gift': if (p.family.kids >= this.def.family.maxKids) { this.stage = 'choice'; this.on_life(p, 'no', { step: 'kids' }); return; } this.askLife(p, 'kids'); break;
      case 'duel': this.startDuel(p, t); return;
      case 'toast': this.startToast(p, t); return;
      case 'group': case 'groupToast':
        if (!this.held[t.id]) { this.startGroup(p, t); return; }
        this.show(p, { kind: 'done', text: '開催済み', icon: 'check', brief: true }, MS.short);
        break;
      case 'goal': this.landGoal(p, t); break;
      default:
        if (f.shown[t.id]) { this.nextTurn(); return; }
        this.show(p, { text: f.last || (ev.type === 'stock' ? '今回の売り買いはなし' : 'ここでの出来事は、もう済んでいます'), brief: !f.last }, MS.short);
    }
    this.emit();
  }
  landKey(t) { return `land:${t.id}:${this.turnId}`; }
  titleOf(p, ev) { return ev.alone && p.family.relationship !== 'married' ? ev.alone : ev.title; }
  landPlus(p, t) {
    const ev = t.event, title = this.titleOf(p, ev), twice = p.reserve.double, d = ev.delta * (twice ? 2 : 1);
    if (!this.tx(p, d, this.landKey(t))) { this.nextTurn(); return; }
    if (twice) p.reserve.double = false;
    if (this.onMoney) this.onMoney(p, t, d);
    this.effect('money', p, { title, amount: d });
    this.show(p, { title, tone: 'good', icon: 'coin', delta: d, text: '', note: twice ? 'ダブルアップカードで2倍' : '' }, MS.event, ev.family === 'meet' && ['single', 'met'].includes(p.family.relationship) ? 'meet' : null);
    this.log(`${p.name}さん：${title}（${this.cur.signed(d)}）`);
  }
  landCard(p, t) {
    if (!this.once1(p, this.landKey(t))) { this.nextTurn(); return; }
    const ok = this.addCard(p, this.drawType(p, t.event.cards));
    this.effect('draw', p, { title: 'カードをもらった' });
    this.log(`${p.name}さんがカードを1枚もらった`);
    if (!ok) this.askSwap(p, 'land');
    else this.show(p, { title: 'カードをゲット！', text: '中身は本人のスマホで見られます', tone: 'good' }, MS.event);
  }

  // お宝：止まった人が自動で1個もらう。中身は本人だけ、値段は精算まで本人にも出さない
  landTreasure(p, t) {
    if (!this.once1(p, this.landKey(t))) { this.nextTurn(); return; }
    const l = this.def.assets.treasure.items; let r = this.rng(l.reduce((s, x) => s + x.weight, 0)), item = l[0];
    for (const x of l) { r -= x.weight; if (r <= 0) { item = x; break; } }
    p.treasures.push({ id: item.id, tileId: t.id });
    if (this.onTreasure) this.onTreasure(p, item);
    this.effect('treasure', p, { title: t.event.title });
    this.log(`${p.name}さんがお宝を1個もらった`);
    this.show(p, { kind: 'treasure', icon: 'chest', title: t.event.title, text: '中身は本人のスマホで見られます', tone: 'good', secret: { treasure: { id: item.id, name: item.name, iconKey: item.iconKey } } }, MS.treasure);
  }
  // 協賛：払うか見送るかは自由。足りないときは払えない（約束手形にはしない）
  askSponsor(p, t) {
    if (p.done[this.landKey(t)]) { this.nextTurn(); return; }
    const c = t.event.cost, poor = p.money < c;
    this.ask(p, 'sponsor', { event: { kind: 'sponsor', icon: 'job-firework', title: t.event.title, text: `${this.cur.fmt(c)}でカードを1枚もらえます`, note: poor ? 'お金が足りません' : '', options: [{ key: 'yes', label: `${this.cur.fmt(c)}を払って協賛する`, short: '協賛する', disabled: poor }, { key: 'no', label: '見送る' }] }, def: 'no', ms: MS.decide }, {});
  }
  on_sponsor(p, key) {
    const t = this.tile(p.tileId), c = t.event.cost;
    if (key === 'yes' && p.money >= c && this.tx(p, -c, this.landKey(t))) {
      if (this.onMoney) this.onMoney(p, t, -c);
      this.effect('money', p, { title: '花火大会に協賛', amount: -c });
      this.log(`${p.name}さんが花火大会に協賛（${this.cur.signed(-c)}）`);
      if (!this.addCard(p, this.drawType(p))) this.askSwap(p, 'land');
      else this.show(p, { kind: 'sponsorDone', icon: 'job-firework', title: '花火大会に協賛した！', tone: 'good', delta: -c, text: 'お礼にカードを1枚もらった' }, MS.event);
    } else { this.once1(p, this.landKey(t)); this.show(p, { kind: 'sponsorDone', icon: 'job-firework', title: t.event.title, text: '今回は見送った' }, MS.event); }
    this.emit();
  }

  // 出費：保険 → 免除・身代わり → 支払い（足りなければ約束手形）
  landLoss(p, t) {
    const ev = t.event, x = ev.insurance && this.insType(ev.insurance), loss = -ev.delta;
    let cover = 0;
    if (x && p.insurance[x.id] === 'active' && (!x.needsHouse || this.hasHome(p))) { p.insurance[x.id] = 'used'; cover = Math.min(loss, x.cover); if (this.onAccident) this.onAccident(p, x, true, true); }
    const L = this.mods.loss = { tileId: t.id, loss, cover, by: cover ? x.name : null, title: cover && ev.covered ? ev.covered : this.titleOf(p, ev) };
    if (cover) this.note(p, 'insurance', `${x.name}が使われた`, `${this.cur.signed(cover)}を補償`, cover);
    const rest = loss - cover, priv = [], c2 = p.hand.find((c) => c.type === 'C02'), c13 = this.canUseCard(p) && p.hand.find((c) => c.type === 'C13');
    if (rest > 0 && c2) priv.push({ key: 'free', cardIid: c2.iid, label: '「免除カード」で支払いをなくす', cost: 0 });
    if (rest > 0 && c13 && this.proxies(p).length) priv.push({ key: 'proxy', cardIid: c13.iid, label: '「身代わりカード」で代わってもらう' });
    if (!priv.length) { this.payLoss(p, {}); return; }
    this.ask(p, 'loss', { event: { kind: 'loss', icon: 'receipt', title: L.title, text: `支払い ${this.cur.fmt(rest)}`, options: [{ key: 'no', label: `そのまま${this.cur.fmt(rest)}払う` }] }, priv, def: 'no', ms: MS.decide }, {});
  }
  proxies(p) { return this.order.filter((id) => id !== p.id && this.players.get(id).money > 0); }
  on_loss(p, key, d, card) {
    if (key === 'free') { this.consume(p, card, '支払いを免除'); this.payLoss(p, { free: true }); } else if (key === 'proxy') this.askTarget(p, card, this.proxies(p), 'だれに代わってもらう？');
    else this.payLoss(p, {});
    this.emit();
  }
  payLoss(p, o) {
    const L = this.mods.loss, t = this.tile(L.tileId), q = o.proxy ? this.players.get(o.proxy) : null;
    let rest = L.loss - L.cover, byQ = 0;
    const lines = [{ label: '出費', amount: -L.loss }];
    if (L.cover) lines.push({ label: L.by, amount: L.cover });
    if (o.free) { lines.push({ label: '免除カード', amount: rest }); rest = 0; }
    if (q) { byQ = Math.min(rest, Math.max(0, q.money)); this.tx(q, -byQ); rest -= byQ; lines.push({ label: `${q.name}さんが肩代わり`, amount: byQ }); this.effect('money', q, { title: '身代わり', amount: -byQ }); this.note(q, 'info', `${p.name}さんの支払いを肩代わり`, this.cur.signed(-byQ), -byQ); }
    const before = this.owed(p).length;
    if (!this.tx(p, -rest, this.landKey(t))) { this.nextTurn(); return; }
    this.mods.loss = null;
    if (this.onMoney) this.onMoney(p, t, -rest);
    const loans = this.owed(p).length - before;
    if (rest) this.effect('money', p, { title: L.title, amount: -rest });
    this.log(`${p.name}さん：${L.title}（${rest ? this.cur.signed(-rest) : '支払いなし'}）${byQ ? `／${q.name}さんが${this.cur.fmt(byQ)}を肩代わり` : ''}`);
    this.show(p, { kind: 'accident', title: L.title, icon: 'receipt', tone: rest ? 'bad' : 'neutral', delta: -rest, text: rest ? '' : '支払いはありません', note: byQ ? `${q.name}さんが${this.cur.fmt(byQ)}を肩代わり` : '', secret: lines.length > 1 || loans ? { lines: lines.concat({ label: '実際の支払い', amount: -rest, total: true }), loans } : null }, lines.length > 1 ? MS.notice : MS.event);
  }

  // ---------- カード ----------
  findCard() { return null; } // 前の盤面のカード（同じIDで意味が違う）を呼び出さない
  canUseCard(p, card) { return !!(card && REACTION[card.type]) || p.usedCardTurn !== this.turnId; }
  consume(p, card, text) { const used = p.usedCardTurn; super.consume(p, card, text); if (REACTION[card.type]) p.usedCardTurn = used; }
  drawType(p, only) { const l = this.def.cards.types.filter((c) => !only || only.includes(c.id)); let r = this.rng(l.reduce((s, c) => s + c.weight, 0)); for (const c of l) { r -= c.weight; if (r <= 0) return c.id; } return l[0].id; }
  segment(id) { const n = this.no(id); return this.def.party.rules.segments.findIndex(([a, b]) => n >= a && n <= b); }
  // カードごとの対象になれる人
  targets(p, type) {
    const l = this.order.filter((id) => id !== p.id).map((id) => this.players.get(id));
    if (type === 'C05') return l.filter((q) => !q.goaled && !q.arrival && q.tileId !== p.tileId && this.segment(q.tileId) === this.segment(p.tileId)).map((q) => q.id);
    if (type === 'C06') return l.filter((q) => q.connected && !(this.mods.refused || []).includes(q.id)).map((q) => q.id);
    if (type === 'C07') { const top = Math.max(0, ...l.map((q) => q.money)); return top ? l.filter((q) => q.money === top).map((q) => q.id) : []; }
    if (type === 'C08' || type === 'C14') return l.filter((q) => q.hand.length).map((q) => q.id);
    return [];
  }
  cardState(p, c) {
    const ct = this.cardType(c.type), no = (reason) => ({ usable: false, reason });
    if (this.phase !== 'playing') return no('ゲーム中に使えます');
    if (this.prompt && this.prompt.actorId === p.id && this.prompt.priv.some((o) => o.cardIid === c.iid)) return { usable: false, inPrompt: true, reason: '今の選択肢から使えます' };
    if (ct.timing !== 'preSpin') return no(`${ct.when}に選べます`);
    if (p.goaled) return no('ゴールしたので使えません');
    if (this.currentId !== p.id) return no('自分の番に使えます');
    if (!this.canUseCard(p)) return no('この番はもうカードを使いました');
    if (this.stage !== 'await_spin' || this.pending.purpose !== 'move') return no('ルーレットを回す前に使えます');
    if (ct.id === 'C01' && p.reserve.double) return no('もう予約しています');
    if (ct.id === 'C11' && p.reserve.settle) return no('もう予約しています');
    if (ct.id === 'C12' && !this.poorest(3).includes(p.id)) return no('所持金が下から3人のときに使えます');
    if (ct.id === 'C14' && p.hand.length < 2) return no('交換に出せる別のカードがありません');
    if (['C05', 'C06', 'C07', 'C08', 'C14'].includes(ct.id) && !this.targets(p, ct.id).length) return no({ C05: '同じ区間に、入れ替われる人がいません', C06: '対戦できる人がいません', C07: '対象になる人がいません', C08: 'カードを持っている人がいません', C14: 'カードを持っている人がいません' }[ct.id]);
    return { usable: true, reason: '今使えます', needsTarget: false };
  }
  useCard(pid, iid) {
    if (this.expired() || !this.canAct(pid, false) || this.stage !== 'await_spin') return false;
    const p = this.current, c = p.hand.find((x) => x.iid === iid), R = this.reward;
    if (!c || !this.cardState(p, c).usable) return false;
    switch (c.type) {
      case 'C01': p.reserve.double = true; this.consume(p, c, '次の収入マスが2倍'); break;
      case 'C11': p.reserve.settle = true; this.consume(p, c, `次の決算で${this.cur.signed(R.settleBonus)}`); break;
      case 'C10': this.consume(p, c, this.cur.signed(R.treat)); this.gain(p, 'ごっつぁんカード', R.treat); break;
      case 'C12': this.consume(p, c, this.cur.signed(R.comeback)); this.gain(p, '大逆転カード', R.comeback); break;
      case 'C04': this.askUse(p, c, '何マス進む？', [1, 2, 3, 4, 5, 6].map((n) => ({ key: 'n:' + n, label: `${n}マス` })), 'steps'); break;
      case 'C14': this.askUse(p, c, 'どのカードを交換に出す？', p.hand.filter((x) => x !== c).map((x) => ({ key: 'o:' + x.iid, label: `「${this.cardType(x.type).name}」を出す`, iconKey: this.cardType(x.type).iconKey })), 'give'); break;
      case 'C07': { const l = this.targets(p, 'C07'); if (l.length === 1) this.aim(p, c, l[0], {}); else this.askTarget(p, c, l, '所持金が並んでいます。だれからもらう？'); break; }
      default: this.askTarget(p, c, this.targets(p, c.type), { C05: 'だれと場所を入れ替える？', C06: 'だれと対戦する？', C08: 'だれのカードをもらう？' }[c.type]);
    }
    this.emit();
    return true;
  }
  gain(p, title, amount) { this.tx(p, amount); this.effect('money', p, { title, amount }); }
  // 数字・カード・相手を選ぶ。使うカードの名前は、決まるまで本人にしか見せない
  askUse(p, c, text, priv, step, d) {
    const loss = this.mods.loss;
    this.ask(p, 'use', { event: { kind: 'cardUse', icon: 'card', title: 'カードを使おうとしています', text: '本人がスマホで選んでいます', options: [{ key: 'back', label: 'やめる' }] }, priv: priv.map((o) => Object.assign({ use: true }, o)), def: 'back', ms: MS.decide }, Object.assign({ iid: c.iid, step, loss: !!loss }, d));
    this.secret = { eventId: this.event.id, playerId: p.id, use: { card: this.cardType(c.type).name, iconKey: this.cardType(c.type).iconKey, text } };
  }
  askTarget(p, c, ids, text, d) { this.askUse(p, c, text, ids.map((id) => { const q = this.players.get(id); return { key: 'p:' + id, label: q.name, playerId: id, money: q.money, cards: q.hand.length, no: this.no(q.tileId) }; }), 'target', d); }
  on_use(p, key, d) {
    const c = p.hand.find((x) => x.iid === d.iid);
    if (key === 'back' || !c) { if (d.loss) this.landLossAgain(p); else this.toSpin(p); this.emit(); return; }
    if (d.step === 'steps') {
      const n = Number(key.slice(2));
      this.consume(p, c, `${n}マス進む`);
      this.mods.fixed = true;
      this.finalizeMove(p, n, 0);
      return;
    }
    if (d.step === 'give') { this.askTarget(p, c, this.targets(p, 'C14'), 'だれと交換する？', { give: key.slice(2) }); this.emit(); return; }
    const id = key.slice(2), ok = d.loss ? this.proxies(p) : this.targets(p, c.type);
    if (!ok.includes(id)) this.retarget(p, d, c); else this.aim(p, c, id, d);
    this.emit();
  }
  // 選んでいる間に相手が抜けた・切れた：今いる人だけで選び直す。だれもいなければ、使う前に戻る（カードは減らない）
  retarget(p, d, c) {
    const ids = d.loss ? this.proxies(p) : this.targets(p, c.type), text = this.secret && this.secret.use ? this.secret.use.text : '相手を選ぼう';
    if (ids.length) this.askTarget(p, c, ids, text, d.give ? { give: d.give } : null); else if (d.loss) this.landLossAgain(p); else { this.setToast('対象になる人がいなくなりました'); this.toSpin(p); }
  }
  landLossAgain(p) { // 身代わりをやめた：保険はもう使ってあるので、残りの額から選び直す
    const L = this.mods.loss, t = this.tile(L.tileId), keep = Object.assign({}, L), ins = p.insurance;
    p.insurance = {}; this.landLoss(p, t); p.insurance = ins;
    if (this.mods.loss) Object.assign(this.mods.loss, keep);
    if (this.prompt && this.prompt.name === 'loss') { const rest = keep.loss - keep.cover; this.event.title = keep.title; this.event.text = `支払い ${this.cur.fmt(rest)}`; this.event.options[0].label = `そのまま${this.cur.fmt(rest)}払う`; }
  }
  // 相手が決まった：カウンターを持っていれば、先に本人へ聞く（持っていなければ、そのまま効果）
  aim(p, c, id, d) {
    const q = this.players.get(id);
    if (c.type === 'C06') { this.startCardDuel(p, q, c.iid); return; } // 対戦のお誘いの画面で、参加・パス・カウンターを選ぶ
    if (!q.hand.some((x) => x.type === 'C09')) { this.hit(p, c, q, d); return; }
    this.ask(p, 'counter', {
      event: { actorId: q.id, kind: 'counter', icon: 'shield', title: `${q.name}さんが対象になりました`, text: `${p.name}さんが「${this.cardType(c.type).name}」を使用`, options: [{ key: 'no', label: 'そのまま受ける' }] },
      priv: [{ key: 'counter', label: '「カウンターカード」で効果をなくす' }], def: 'no', ms: MS.decide
    }, { iid: c.iid, target: id, give: d.give || null });
  }
  on_counter(p, key, d) {
    const c = p.hand.find((x) => x.iid === d.iid), q = this.players.get(d.target);
    if (!c || !q) { if (this.mods.loss) this.payLoss(p, {}); else this.toSpin(p); this.emit(); return; }
    const c9 = key === 'counter' && q.hand.find((x) => x.type === 'C09');
    if (!c9) { this.hit(p, c, q, d); this.emit(); return; }
    this.consume(p, c, `${q.name}さんを指名`);
    if (this.mods.loss) { this.consume(q, c9, `${p.name}さんのカードをふせいだ`); this.setToast(`${q.name}さんがカウンター！`); this.payLoss(p, {}); this.emit(); return; }
    this.counterDone(p, q, c9);
  }
  counterDone(p, q, c9) { this.consume(q, c9, `${p.name}さんのカードをふせいだ`); this.setToast(`${q.name}さんがカウンター！`); this.toSpin(p); this.emit(); }
  // カードの効果（1つのまとまりとして確定する）
  hit(p, c, q, d) {
    const nameOf = (x) => this.cardType(x.type).name, rnd = (l) => l[this.rng(l.length) - 1];
    if (c.type === 'C13') { this.consume(p, c, `${q.name}さんに代わってもらう`); this.payLoss(p, { proxy: q.id }); return; }
    if (c.type === 'C07') {
      const a = Math.min(this.reward.richTax, Math.max(0, q.money));
      this.consume(p, c, `${q.name}さんから${this.cur.fmt(a)}`);
      this.tx(q, -a); this.gain(p, '富裕税カード', a);
      this.effect('money', q, { title: '富裕税カード', amount: -a });
    } else if (c.type === 'C08') {
      const x = rnd(q.hand);
      this.consume(p, c, `${q.name}さんのカードを1枚`);
      q.hand = q.hand.filter((y) => y !== x); p.hand.push(x);
      this.note(p, 'card', `「${nameOf(x)}」をもらった`, `${q.name}さんから`); this.note(q, 'card', `「${nameOf(x)}」をとられた`, `${p.name}さんのカード泥棒`);
    } else if (c.type === 'C14') {
      const mine = p.hand.find((x) => x.iid === d.give && x !== c), x = q.hand.length && rnd(q.hand);
      if (!mine || !x) { this.toSpin(p); return; }
      this.consume(p, c, `${q.name}さんと1枚ずつ交換`);
      p.hand = p.hand.filter((y) => y !== mine).concat(x); q.hand = q.hand.filter((y) => y !== x).concat(mine);
      this.note(p, 'card', `「${nameOf(x)}」が届いた`, `「${nameOf(mine)}」と交換`); this.note(q, 'card', `「${nameOf(mine)}」が届いた`, `「${nameOf(x)}」と交換`);
    } else if (c.type === 'C05') {
      const a = { t: p.tileId, g: p.progress }, b = { t: q.tileId, g: q.progress };
      this.consume(p, c, `${q.name}さんと場所を入れ替え`);
      p.tileId = b.t; p.progress = b.g; q.tileId = a.t; q.progress = a.g;
      this.effect('swap', p, { title: '位置交換', other: q.id, from: a.t, to: b.t });
      if (this.rev2) { // 前へ進んだ人が飛びこえた、お小遣い・キャリアの見直し。本人が操作し、済んだらこの番のルーレットへ戻る
        const jobs = [];
        for (const [who, from, to] of [[p, a.g, b.g], [q, b.g, a.g]]) { this.owe(who, this.def.tiles.filter((t) => { const g = t.sequenceNo - 1; return g > from && g <= to; }).map((t) => t.id)); jobs.push(...this.owes(who)); }
        if (jobs.length) { this.mods.queue = jobs; this.runQueue(); return; }
      } else
      // 前へ進んだ人が、まだ受け取っていないお小遣いを飛びこえたら、その分だけ1〜10を引いて渡す
      for (const [who, from, to] of [[p, a.g, b.g], [q, b.g, a.g]]) for (const id of this.def.party.rules.allowance) { const g = this.no(id) - 1; if (g > from && g <= to) this.allow(who, this.tile(id), this.roll10()); }
    }
    this.toSpin(p);
  }

  // ---------- もう一回カード：着地の出来事がすべて終わったあと ----------
  nextTurn() {
    const p = this.current, M = this.mods, c = p && p.hand.find((x) => x.type === 'C03');
    if (this.phase === 'playing' && c && !p.left && !p.goaled && !p.arrival && this.canUseCard(p) && M.moved && !M.stop && !M.declined) {
      this.motion = null; this.flow = null;
      this.ask(p, 'again', { event: { kind: 'again', icon: 'wheel', title: '次の人に進む？', text: '本人が確認しています', options: [{ key: 'no', label: '番を終える' }] }, priv: [{ key: 'card:' + c.iid, cardIid: c.iid, label: '「もう一回カード」でもう一度回す' }], def: 'no', ms: MS.decide }, {});
      this.emit();
      return;
    }
    super.nextTurn();
  }
  on_again(p, key, d, card) {
    if (!card) { this.mods.declined = true; this.nextTurn(); return; }
    this.consume(p, card, 'もう一度ルーレットを回す');
    this.mods = { again: true };
    this.askId = this.nid();
    this.toSpin(p);
    this.emit();
  }

  // ---------- 見え方 ----------
  ageOf(id) { const n = this.no(id); return this.def.party.ages.find((a) => n >= a.from && n <= a.to); }
  playerView(p) {
    const v = super.playerView(p), a = this.ageOf(p.tileId);
    return Object.assign(v, { no: this.no(p.tileId), age: a.id, ageLabel: a.label, adultTurn: p.adultTurn, salaryPaid: p.salaryPaid, nextPay: p.job && p.salaryPaid < 3 ? this.def.party.rules.salaryTurns[p.salaryPaid] - p.adultTurn : null, effects: Object.assign({}, p.reserve), done: Object.assign({ allowance: p.allowance.length, reviewed: p.reviewed, married: !!p.done.marry }, this.rev2 ? { wheel: p.wheel, review: p.review } : null) });
  }
  snapshot() {
    return Object.assign(super.snapshot(), {
      gameId: this.gameId, rev: this.rev, now: this.now(), startedAt: this.startedAt, endsAt: this.endsAt, limitMin: this.limitMin, endReason: this.endReason,
      begin: !!this.mods.begin, held: this.held, moved: this.moved, mini: this.miniView(), gone: [...this.players.values()].filter((p) => p.left).map((p) => p.id)
    });
  }
  me(pid) {
    const m = super.me(pid), p = this.players.get(pid);
    if (!m) return null;
    return Object.assign(m, { left: p.left, reserve: p.reserve, salaryPaid: p.salaryPaid, adultTurn: p.adultTurn, mini: this.miniMe(pid) });
  }

  // ---------- 保存と復元 ----------
  importState(o) {
    const now = this.now();
    this.importing = true;
    const ok = super.importState(o);
    this.importing = false;
    if (!ok) return false;
    for (const p of this.players.values()) p.offAt = now + RESUME_GRACE;
    const m = this.mini;
    if (m && this.phase === 'playing') { // 全員がつながり直すまで待つ。提出ずみの内容はそのまま
      for (const k of ['roundAt', 'deadlineAt', 'nextAt']) if (m[k] != null) m[k] = Math.max(m[k], now + RESUME_GRACE + (k === 'deadlineAt' ? 1000 : 0));
      this.miniArm();
    }
    if (this.phase === 'playing' && !this.expired()) this.runClock();
    return true;
  }
  restoreShared(s) {
    super.restoreShared(s);
    const at = (v) => (Number.isSafeInteger(v) && v > 0 ? v : null), R = this.def.party.rules;
    this.restoring = true;
    if (s.phase === 'playing') {
      this.gameId = typeof s.gameId === 'string' ? s.gameId.slice(0, 32) : null; this.startedAt = at(s.startedAt); this.limitMin = R.limits.includes(s.limitMin) ? s.limitMin : R.limits[0];
      this.endsAt = this.limitMin ? Math.min(at(s.endsAt) || Infinity, this.now() + this.limitMin * 60000) : at(s.endsAt); // 時間制限なしなら null のまま
    }
    for (const t of this.def.tiles) { const v = s.held && s.held[t.id]; if (v && t.scope === 'roomOnce') this.held[t.id] = v === 'RESOLVED' ? v : 'SKIPPED'; if (s.moved && s.moved[t.id] === true) this.moved[t.id] = true; }
    this.rev = Number.isSafeInteger(s.rev) ? s.rev + 1 : 0;
  }
  restorePlayer(p, q) {
    super.restorePlayer(p, q);
    const n = (v, max) => (Number.isInteger(v) && v >= 0 ? Math.min(max, v) : 0), g = p.progress;
    p.salaryPaid = n(q.salaryPaid, 3); p.adultTurn = n(q.adultTurn, 999); p.payNo = Math.min(p.payNo, p.salaryPaid) || p.salaryPaid;
    for (let k = 1; k <= p.salaryPaid; k++) p.done['pay:S' + k] = true;
    const D = q.done || {}, E = q.effects || {};
    if (this.rev2) this.restoreOwed(p, D); else p.reviewed = D.reviewed === true || p.salaryPaid > 0;
    if (D.married === true) p.done.marry = true;
    p.reserve = { double: E.double === true, settle: E.settle === true };
    if (!this.rev2) for (const id of this.def.party.rules.allowance) if (this.no(id) - 1 <= g) p.allowance.push({ tileId: id, roll: null, amount: null });
  }
  // 第2版：お小遣いと見直しは、記録だけを信じる。通りすぎているのに記録がなければ「まだ」として、もう一度出す
  restoreOwed(p, D) {
    const W = D.wheel && typeof D.wheel === 'object' ? D.wheel : {}, R = this.def.party.rules, ok = (v) => Number.isInteger(v) && v >= 1 && v <= 10;
    for (const id of R.allowance) {
      const w = W[id]; delete p.done['allow:' + id];
      if (w && w.s === 'paid' && ok(w.roll)) { p.done['allow:' + id] = true; p.wheel[id] = { s: 'paid', roll: w.roll }; p.allowance.push({ tileId: id, roll: w.roll, amount: w.roll * this.reward.allowancePer }); }
      else if (w || (this.no(id) - 1 <= p.progress && !p.goaled)) p.wheel[id] = { s: w && ok(w.roll) ? 'rolled' : 'waiting', roll: w && ok(w.roll) ? w.roll : null };
    }
    p.review = D.review === 'done' ? 'done' : D.review === 'waiting' || (this.no(R.review) - 1 <= p.progress && !p.goaled) ? 'waiting' : 'none';
    p.reviewed = p.review === 'done';
  }
  restore(s) {
    const ok = super.restore(s);
    this.restoring = false;
    if (ok && this.phase === 'playing') {
      for (const id of Array.isArray(s.gone) ? s.gone.slice(0, 60) : []) if (typeof id === 'string' && /^[A-Za-z0-9_-]{6,64}$/.test(id) && !this.players.has(id)) { const p = { id, name: '退出した人', color: '#888888', connected: false, joinedAt: 0 }; this.resetPlayer(p); p.left = true; this.players.set(id, p); }
      if (!this.expired()) this.runClock();
    }
    return ok;
  }
  resumeAt(p, s) {
    if (super.resumeAt(p, s)) { this.restoring = false; return true; }
    this.restoring = false;
    const t = this.tile(p.tileId), ev = t.event, left = this.rev2 ? this.owes(p) : [], M = s.motion, arrived = !!M && M.remaining === 0 && M.playerId === p.id;
    // 必ず選ぶ2つのマスで、まだ選び終えていなければ、そこからやり直す
    if (ev.type === 'settle' && ev.stop && ((ev.step === 'job' && !p.job) || (ev.step === 'marry' && !p.done.marry))) {
      this.mods.moved = true; this.mods.stop = true;
      this.motion = { id: this.nid(), playerId: p.id, requestedSteps: 0, plannedPath: [t.id], from: t.id, cursor: 1, remaining: 0, passed: [] };
      this.flow = { tasks: left.concat({ k: ev.step, id: t.id }), landing: false, sum: 0, pay: null, at: null, shown: {} };
      this.runFlow();
      return true;
    }
    if ((left.length || (this.rev2 && arrived)) && s.begin !== true) {
      if (arrived) { // 着いたあと、着地の前で止まっていた：残りを済ませてから着地する
        this.mods.moved = true; this.mods.stop = !!ev.stop;
        this.motion = { id: this.nid(), playerId: p.id, requestedSteps: 0, plannedPath: [t.id], from: t.id, cursor: 1, remaining: 0, passed: [] };
        this.flow = { tasks: left, landing: false, sum: 0, pay: null, at: null, shown: {} };
        this.runFlow();
      } else { this.mods.queue = left; if (s.stage !== 'await_spin') this.mods.then = 'next'; this.runQueue(); }
      return true;
    }
    if (s.begin === true) { if (this.payDue(p)) { this.mods.begin = true; this.paySalary(p); } this.emit(); return true; } // 給料の途中：未払いなら払い、ルーレットの前から
    if (s.stage === 'await_spin') { this.emit(); return true; }
    super.nextTurn(); // 移動・競技・選択の途中：確定ずみの位置と所持金から、次の人へ
    return true;
  }
}
Object.assign(PartyGame.prototype, Mini);
module.exports = { PartyGame, MS, GAMES };
