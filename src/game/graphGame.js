'use strict';
/*
 * 有向グラフ盤面（鎌倉72マス）のゲーム進行。サーバーが唯一の正。
 * 旧45マスの Game と同じ公開メソッド（addPlayer / start / doSpin / ack / choose / restore / snapshot …）を持つので、
 * server.js からは盤面の違いを意識せずに扱える。
 */
const crypto = require('crypto');
const { CONFIG } = require('../../public/shared/board.js');

const JOB_EMOJI = { J01: '🎨', J02: '🍳', J03: '🤝', J04: '🚃', J05: '📚', J06: '💻', J07: '🌿', J08: '✏️', J09: '🏪', J10: '🔬' };
const TYPE_EMOJI = { start: '🚉', money: '💴', talk: '💬', job: '💼', pay: '💰', fork: '🔀', chance: '🎲', training: '📈', house: '🏡', maintenance: '🔧', goal: '🏁' };
const PLOTS_PER_REGION = 8;
// テスト専用の出目注入（JG_TEST=1 のときだけ有効。本番では使わない）
//   JG_TEST_SPINS="10*" … 常に10 ／ "3,5,10" … 順に使い、尽きたら乱数
function testSpinSource() {
  if (process.env.JG_TEST !== '1' || !process.env.JG_TEST_SPINS) return null;
  const v = process.env.JG_TEST_SPINS.trim();
  if (/^\d+\*$/.test(v)) { const n = Math.max(1, Math.min(10, parseInt(v, 10))); return () => n; }
  const list = v.split(',').map((x) => Math.max(1, Math.min(10, parseInt(x, 10) || 1)));
  return () => list.shift();
}

const cleanName = (n) => Array.from(typeof n === 'string' ? n.replace(/[\u0000-\u001f\u007f]/g, '').trim() : '').slice(0, CONFIG.nameMax).join('');
const validPid = (p) => typeof p === 'string' && /^[A-Za-z0-9_-]{6,64}$/.test(p);

function chanceText(ev, cur) {
  if (cur && cur.usd) return `${ev.parity ? (ev.parity === 'odd' ? '奇数' : '偶数') + 'なら' : ev.threshold + '以上で'}成功 ${cur.signed(ev.win)} ／ 失敗 ${cur.signed(ev.lose)}`;
  if (ev.parity) return `${ev.parity === 'odd' ? '奇数' : '偶数'}なら成功（+${ev.win}万円）／失敗 ${ev.lose}万円`;
  return `${ev.threshold}以上で成功（+${ev.win}万円）／失敗 ${ev.lose}万円`;
}
function chanceWin(ev, v) {
  if (ev.parity) return ev.parity === 'odd' ? v % 2 === 1 : v % 2 === 0;
  return v >= ev.threshold;
}

class GraphGame {
  constructor(code, board, onChange) {
    this.code = code;
    this.board = board;
    this.def = board.def;
    this.onChange = onChange || (() => {});
    this.players = new Map();
    this.order = [];
    this.seq = 0;
    this.turnId = 0;
    this.logs = [];
    this.timer = null;
    this.testSpin = testSpinSource();
    this.initState();
  }

  initState() {
    this.phase = 'lobby';
    this.stage = 'await_spin';
    this.currentId = null;
    this.pending = { purpose: 'move', rule: null };
    this.spin = null;
    this.event = null;
    this.toast = null;
    this.motion = null;
    this.finishCount = 0;
    this.ranking = null;
    this.houseDraft = null;
  }

  // ---------- 小物 ----------
  nid() { return ++this.seq; }
  emit() { this.onChange(this.snapshot()); }
  log(text) {
    this.logs.push({ id: this.nid(), text });
    if (this.logs.length > 50) this.logs.shift();
  }
  setToast(text) { this.toast = { id: this.nid(), text }; }
  clearTimer() { if (this.timer) { clearTimeout(this.timer); this.timer = null; } }
  later(ms, fn) {
    this.clearTimer();
    this.timer = setTimeout(() => { this.timer = null; fn(); }, ms);
  }
  // 演出の長さ。人数が多いときだけ短くする。画面にも同じ値を渡す（snapshot の timing）
  get timing() {
    const { spinMs, stepMs, resultHoldMs, crowd } = CONFIG, C = crowd.find((c) => this.players.size > c.over);
    if (!C) return { spinMs, stepMs, resultHoldMs };
    return { spinMs: Math.min(spinMs, C.spinMs), stepMs: Math.min(stepMs, C.stepMs), resultHoldMs: Math.min(resultHoldMs, C.resultHoldMs) };
  }
  get current() { return this.players.get(this.currentId) || null; }
  tile(id) { return this.board.tile(id); }
  salaryOf(p) { return p.job ? p.job.baseSalary + p.salaryBonus : 0; }
  jobView(p) {
    if (!p.job) return null;
    return { id: p.job.id, n: p.job.n, name: p.job.name, emoji: p.job.emoji, baseSalary: p.job.baseSalary, salary: this.salaryOf(p) };
  }
  makeJob(n) {
    const j = this.def.jobs[n - 1];
    return { id: j.id, n, name: j.name, emoji: JOB_EMOJI[j.id] || '💼', baseSalary: j.baseSalary };
  }

  resetPlayer(p) {
    p.tileId = this.board.start;
    p.progress = 0;
    p.money = this.def.startMoney;
    p.job = null;
    p.salaryBonus = 0;
    p.forkChoices = {};
    p.house = null;
    p.goaled = false;
    p.finishOrder = null;
  }

  // ---------- 参加者 ----------
  seats() { return this.players.size; }
  addPlayer(pid, name) {
    const existing = this.players.get(pid);
    if (existing) {
      if (name) existing.name = name;
      return { ok: true, player: existing, rejoined: true };
    }
    if (!name) return { ok: false, error: 'ニックネームを入れてね' };
    if (this.seats() >= CONFIG.maxPlayers) return { ok: false, error: `満員です（最大${CONFIG.maxPlayers}人）` };
    const used = new Set([...this.players.values()].map((p) => p.color));
    const color = CONFIG.playerColors.find((c) => !used.has(c)) || CONFIG.playerColors[this.players.size % CONFIG.playerColors.length];
    const p = { id: pid, name, color, connected: false, joinedAt: Date.now() };
    this.resetPlayer(p);
    this.players.set(pid, p);
    this.order.push(pid);
    this.log(`${name}さんが参加しました`);
    if (this.phase === 'playing') this.setToast(`🎉 ${name}さんが途中参加！`);
    return { ok: true, player: p, rejoined: false };
  }

  removePlayer(pid) {
    const p = this.players.get(pid);
    if (!p) return false;
    const idx = this.order.indexOf(pid);
    const wasCurrent = this.currentId === pid;
    this.players.delete(pid);
    this.order.splice(idx, 1);
    this.log(`${p.name}さんが退出しました`);
    if (this.phase === 'playing') {
      if (this.order.length === 0) {
        this.clearTimer();
        this.initState();
      } else if (wasCurrent) {
        this.clearTimer();
        this.spin = null;
        this.motion = null;
        this.nextFrom(idx - 1);
        return true;
      } else if (this.order.every((id) => this.players.get(id).goaled)) {
        this.finish();
        return true;
      }
    }
    this.emit();
    return true;
  }

  setConnected(pid, on) {
    const p = this.players.get(pid);
    if (!p || p.connected === on) return false;
    p.connected = on;
    return true;
  }

  // ---------- 進行 ----------
  start() {
    if (this.phase !== 'lobby' || this.order.length === 0) return false;
    this.clearTimer();
    for (const p of this.players.values()) this.resetPlayer(p);
    this.initState();
    this.phase = 'playing';
    this.log('ゲームスタート！ 西鎌倉駅から出発');
    this.beginTurn(this.order[0]);
    this.emit();
    return true;
  }

  reset() {
    this.clearTimer();
    this.initState();
    for (const p of this.players.values()) this.resetPlayer(p);
    this.log('最初からやり直します');
    this.emit();
  }

  canAct(pid, isHost) {
    return this.phase === 'playing' && !!this.currentId && (isHost || pid === this.currentId);
  }

  beginTurn(pid) {
    this.currentId = pid;
    this.turnId += 1;
    this.stage = 'await_spin';
    this.pending = { purpose: 'move', rule: null };
    this.event = null;
    this.motion = null;
    this.houseDraft = null;
    const p = this.players.get(pid);
    // 分岐で未選択のまま止まっている（復元直後など）なら、先に選んでもらう
    const t = p && this.tile(p.tileId);
    if (t && t.event.type === 'fork' && !p.forkChoices[t.id]) this.askFork(p, t);
  }

  nextTurn() {
    this.clearTimer();
    this.nextFrom(this.order.indexOf(this.currentId));
  }

  nextFrom(idx) {
    const n = this.order.length;
    for (let k = 1; k <= n; k++) {
      const id = this.order[(((idx + k) % n) + n) % n];
      if (!this.players.get(id).goaled) {
        this.beginTurn(id);
        this.emit();
        return;
      }
    }
    this.finish();
  }

  finish() {
    this.clearTimer();
    this.phase = 'over';
    this.stage = 'await_spin';
    this.currentId = null;
    this.event = null;
    this.motion = null;
    const list = this.order.map((id) => this.players.get(id));
    list.sort((a, b) => b.money - a.money || (a.finishOrder || 99) - (b.finishOrder || 99));
    this.ranking = list.map((p, i) => ({
      rank: i + 1, id: p.id, name: p.name, color: p.color, money: p.money,
      job: p.job ? p.job.name : '無職', finishOrder: p.finishOrder
    }));
    this.log(`結果発表！ 1位は${list[0].name}さん`);
    this.emit();
  }

  makeEvent(p, t, o) {
    const ev = t.event;
    return Object.assign({
      id: this.nid(), playerId: p.id, tileId: t.id, kind: ev.type,
      emoji: TYPE_EMOJI[ev.type] || '✨', title: ev.title, text: ev.tileLabel,
      tone: 'neutral', delta: 0, note: '', options: null, prompt: '', auto: false
    }, o);
  }

  // ---------- 操作 ----------
  doSpin(pid, isHost) {
    if (!this.canAct(pid, isHost) || this.stage !== 'await_spin') return false;
    const value = (this.testSpin && this.testSpin()) || crypto.randomInt(1, 11);
    this.spin = { id: this.nid(), value, purpose: this.pending.purpose, playerId: this.currentId };
    this.stage = 'spinning';
    this.event = null;
    this.later(this.timing.spinMs + this.timing.resultHoldMs, () => this.resolveSpin());
    this.emit();
    return true;
  }

  ack(pid, isHost, eventId) {
    if (!this.canAct(pid, isHost) || this.stage !== 'event' || !this.event || this.event.auto) return false;
    if (eventId != null && eventId !== this.event.id) return false;
    this.nextTurn();
    return true;
  }

  choose(pid, isHost, key, eventId) {
    if (!this.canAct(pid, isHost) || this.stage !== 'choice' || !this.event) return false;
    if (eventId != null && eventId !== this.event.id) return false;
    if (typeof key !== 'string' || !(this.event.options || []).some((o) => o.key === key)) return false;
    const p = this.current;
    const t = this.tile(p.tileId);
    const ev = t.event;
    if (ev.type === 'fork') {
      const opt = ev.options.find((o) => o.key === key);
      if (p.forkChoices[t.id]) return false; // 選び直しは不可
      p.forkChoices[t.id] = opt.to;
      this.log(`${p.name}さんは「${opt.label}」へ`);
      this.setToast(`🔀 ${p.name}さんは${opt.label}を選んだ！`);
      this.nextTurn(); // 分岐を選んだらターン終了
      return true;
    }
    if (ev.type === 'training') {
      if (key === 'no') { this.log(`${p.name}さんは研修を見送り`); this.nextTurn(); return true; }
      const room = ev.cap - p.salaryBonus;
      if (p.money < ev.cost || room <= 0) return false;
      const add = Math.min(ev.salaryBonus, room);
      p.money -= ev.cost;
      p.salaryBonus += add;
      this.stage = 'event';
      this.event = this.makeEvent(p, t, {
        title: '研修を受けた！', text: `これからの給料が +${add}万円`, tone: 'good', delta: -ev.cost,
        note: p.job ? `${p.job.name}の給料 ${this.salaryOf(p)}万円` : ''
      });
      this.log(`${p.name}さんが研修（-${ev.cost}万円・給料+${add}万円）`);
      this.emit();
      return true;
    }
    if (ev.type === 'house') return this.chooseHouse(p, t, key);
    return false;
  }

  // ---------- 住宅（地域 → 等級 → 確認） ----------
  houseRegionStep(p, t, note) {
    const H = this.def.housing;
    const cheapest = Math.min(...H.grades.map((g) => g.purchase));
    this.stage = 'choice';
    this.houseDraft = { step: 'region' };
    const can = !p.house && p.money >= cheapest;
    this.event = this.makeEvent(p, t, {
      title: '暮らす街を選ぶ', text: can ? '住宅を買う地域を選ぼう（見送りもOK）' : '今は住宅を買えません',
      note: note || `所持金 ${p.money}万円 ／ ${H.grades.map((g) => `${g.name.replace('住宅', '')}${g.purchase}万`).join('・')}`,
      options: (can ? H.regions.map((r) => ({ key: 'r:' + r.id, label: r.name + 'に住む' })) : []).concat({ key: 'skip', label: '今回は見送る' })
    });
  }
  houseGradeStep(p, t, regionId) {
    const H = this.def.housing;
    const region = H.regions.find((r) => r.id === regionId);
    this.houseDraft = { step: 'grade', regionId };
    this.event = this.makeEvent(p, t, {
      title: `${region.name}の住宅`, text: '住宅の種類を選ぼう',
      note: `所持金 ${p.money}万円 ／ 維持費はT54・T62で1回ずつ、ゴールで売却`,
      options: H.grades.filter((g) => p.money >= g.purchase)
        .map((g) => ({ key: 'g:' + g.id, label: `${g.name} ${g.purchase}万円（売却${g.resale}万）` }))
        .concat({ key: 'back', label: '地域を選び直す' })
    });
  }
  houseConfirmStep(p, t, regionId, gradeId) {
    const H = this.def.housing;
    const region = H.regions.find((r) => r.id === regionId);
    const grade = H.grades.find((g) => g.id === gradeId);
    this.houseDraft = { step: 'confirm', regionId, gradeId };
    this.event = this.makeEvent(p, t, {
      title: '購入の確認', text: `${region.name}の${grade.name}を${grade.purchase}万円で買う？`,
      note: `維持費 ${grade.maintenance}万円×2回 ／ ゴールで${grade.resale}万円で売却`,
      options: [{ key: 'buy', label: `買う（-${grade.purchase}万円）` }, { key: 'back', label: 'やめて選び直す' }]
    });
  }
  chooseHouse(p, t, key) {
    const d = this.houseDraft || { step: 'region' };
    const H = this.def.housing;
    if (key === 'skip') {
      this.log(`${p.name}さんは住宅購入を見送り`);
      this.houseDraft = null;
      this.nextTurn();
      return true;
    }
    if (key === 'back') { this.houseRegionStep(p, t); this.emit(); return true; }
    if (d.step === 'region' && key.startsWith('r:')) {
      const rid = key.slice(2);
      if (!H.regions.some((r) => r.id === rid)) return false;
      this.houseGradeStep(p, t, rid);
      this.emit();
      return true;
    }
    if (d.step === 'grade' && key.startsWith('g:')) {
      const g = H.grades.find((x) => x.id === key.slice(2));
      if (!g || p.money < g.purchase) return false;
      this.houseConfirmStep(p, t, d.regionId, g.id);
      this.emit();
      return true;
    }
    if (d.step === 'confirm' && key === 'buy') {
      const g = H.grades.find((x) => x.id === d.gradeId);
      const region = H.regions.find((r) => r.id === d.regionId);
      if (p.house || p.money < g.purchase) return false; // 二重購入・残高不足は拒否
      const used = new Set([...this.players.values()].filter((q) => q.house && q.house.regionId === region.id).map((q) => q.house.plotId));
      let k = 0;
      while (used.has(`${region.id}-${k}`) && k < PLOTS_PER_REGION - 1) k++;
      p.money -= g.purchase;
      p.house = { owning: true, regionId: region.id, gradeId: g.id, purchasedAtTileId: t.id, pricePaid: g.purchase, plotId: `${region.id}-${k}`, sold: false };
      this.houseDraft = null;
      this.stage = 'event';
      this.event = this.makeEvent(p, t, {
        emoji: '🏡', title: 'マイホーム購入！', text: `${region.name}に${g.name}を建てた！`, tone: 'good', delta: -g.purchase,
        note: `ゴールで${g.resale}万円で売却`
      });
      this.log(`${p.name}さんが${region.name}に${g.name}を購入（-${g.purchase}万円）`);
      this.emit();
      return true;
    }
    return false;
  }

  askFork(p, t) {
    this.stage = 'choice';
    this.event = this.makeEvent(p, t, {
      text: 'どちらのコースへ進む？（選ぶとターン終了）',
      options: t.event.options.map((o) => ({ key: o.key, label: o.label }))
    });
  }

  askSpin(p, t, purpose, rule, o) {
    this.stage = 'await_spin';
    this.pending = { purpose, rule: rule || null };
    const prompt = purpose === 'job' ? 'ルーレットを回して職業を決めよう！' : 'ルーレットを回して結果を決めよう！';
    this.event = this.makeEvent(p, t, Object.assign({ prompt }, o));
  }

  resolveSpin() {
    const p = this.current;
    if (!p || !this.spin) return;
    const { value, purpose } = this.spin;
    const t = this.tile(p.tileId);
    if (purpose === 'move') {
      this.log(`${p.name}さんが ${value} を出した`);
      this.moveSteps(p, value);
      return;
    }
    if (purpose === 'job') {
      const before = p.job;
      p.job = this.makeJob(value);
      this.stage = 'event';
      this.event = this.makeEvent(p, t, {
        emoji: p.job.emoji, title: `${p.job.name}に${before ? '転職' : '就職'}！`,
        text: `給料日にもらえる給料は ${this.salaryOf(p)}万円。`, tone: 'good', note: `出目 ${value}`
      });
      this.log(`${p.name}さんが${p.job.name}に就職（給料${this.salaryOf(p)}万円）`);
    } else if (purpose === 'gamble') {
      const ev = t.event;
      const win = chanceWin(ev, value);
      const d = win ? ev.win : ev.lose;
      p.money += d;
      this.stage = 'event';
      this.event = this.makeEvent(p, t, {
        title: win ? `${ev.title}：成功！` : `${ev.title}：残念…`,
        text: win ? 'やったね！' : 'ドンマイ！次があるさ。',
        tone: win ? 'good' : 'bad', delta: d, note: `出目 ${value}（${chanceText(ev)}）`
      });
      this.log(`${p.name}さんの${ev.title}：${win ? '成功' : '失敗'}（${d > 0 ? '+' : ''}${d}万円）`);
    }
    this.emit();
  }

  // 通過・着地のどちらでも1回だけ効く効果（給料・維持費）。戻り値は金額
  commitPassEffects(p, t, landing) {
    const ev = t.event;
    if (ev.type === 'pay') {
      const s = this.salaryOf(p);
      p.money += s;
      if (!landing) this.setToast(`💰 ${p.name}さん ${ev.title}を通過！ +${s}万円`);
      this.log(`${p.name}さん：${ev.title}（+${s}万円）`);
      return s;
    }
    if (ev.type === 'maintenance' && p.house && p.house.owning && !p.house.sold) {
      const g = this.def.housing.grades.find((x) => x.id === p.house.gradeId);
      const m = g ? g.maintenance : 0;
      p.money -= m;
      if (!landing) this.setToast(`🔧 ${p.name}さん ${ev.title}：住宅の維持費 -${m}万円`);
      this.log(`${p.name}さん：住宅の維持費（-${m}万円）`);
      return -m;
    }
    return 0;
  }

  moveSteps(p, steps) {
    const path = this.board.plan(p.tileId, steps, p.forkChoices);
    this.stage = 'moving';
    this.event = null;
    if (!path.length) { this.land(p, 0); return; }
    this.motion = { id: this.nid(), playerId: p.id, requestedSteps: steps, plannedPath: path, from: p.tileId, cursor: 0, remaining: path.length };
    let applied = 0;
    const step = () => {
      if (this.current !== p || !this.motion) return;
      const id = this.motion.plannedPath[this.motion.cursor];
      p.tileId = id;
      p.progress += 1;
      this.motion.cursor += 1;
      this.motion.remaining = this.motion.plannedPath.length - this.motion.cursor;
      const landing = this.motion.remaining === 0;
      applied = this.commitPassEffects(p, this.tile(id), landing);
      this.emit();
      if (landing) this.later(Math.max(this.timing.stepMs, 60), () => this.land(p, applied));
      else this.later(this.timing.stepMs, step);
    };
    this.later(this.timing.stepMs, step);
    this.emit();
  }

  land(p, applied) {
    if (this.current !== p) return;
    const t = this.tile(p.tileId);
    const ev = t.event;
    const E = (o) => this.makeEvent(p, t, o);
    this.stage = 'event';
    switch (ev.type) {
      case 'money':
        p.money += ev.delta;
        this.event = E({ emoji: ev.delta >= 0 ? '💴' : '🧾', tone: ev.delta >= 0 ? 'good' : 'bad', delta: ev.delta });
        this.log(`${p.name}さん：${ev.title}（${ev.delta > 0 ? '+' : ''}${ev.delta}万円）`);
        break;
      case 'talk':
        this.event = E({ tone: 'party', text: ev.prompt || ev.tileLabel, note: '話してもパスしてもOK。飲み物の強制はなし！' });
        this.log(`${p.name}さん：トーク「${ev.title}」`);
        break;
      case 'pay':
        this.event = E({
          title: ev.title + '！', tone: applied ? 'good' : 'neutral', delta: applied,
          note: p.job ? `${p.job.name}の給料` : 'まだ職業がないので給料はなし…'
        });
        break;
      case 'maintenance':
        this.event = E({
          tone: applied ? 'bad' : 'neutral', delta: applied,
          note: p.house && !p.house.sold ? '所有住宅の維持費' : '住宅を持っていないので支払いなし'
        });
        break;
      case 'job':
        this.askSpin(p, t, 'job', null, { text: '職業ルーレットで将来の仕事を決めよう！' });
        break;
      case 'chance':
        this.askSpin(p, t, 'gamble', { chance: t.id }, { text: chanceText(ev) });
        break;
      case 'fork':
        this.askFork(p, t);
        break;
      case 'training': {
        const room = ev.cap - p.salaryBonus;
        if (room <= 0 || p.money < ev.cost) {
          this.event = E({ note: room <= 0 ? '研修による昇給は上限に達しています' : `研修費（${ev.cost}万円）が足りないので受けられません` });
        } else {
          this.stage = 'choice';
          this.event = E({
            text: `${ev.cost}万円で研修を受けると、給料が +${Math.min(ev.salaryBonus, room)}万円`,
            note: `所持金 ${p.money}万円`,
            options: [{ key: 'yes', label: `研修を受ける（-${ev.cost}万円）` }, { key: 'no', label: '受けない' }]
          });
        }
        break;
      }
      case 'house':
        if (p.house) { this.event = E({ note: 'すでに住宅を持っています' }); break; }
        this.houseRegionStep(p, t);
        break;
      case 'goal': {
        this.finishCount += 1;
        p.finishOrder = this.finishCount;
        p.goaled = true;
        const fb = this.def.finishBonus;
        const bonus = fb[Math.min(this.finishCount, fb.length) - 1];
        let sale = 0;
        if (p.house && p.house.owning && !p.house.sold) {
          const g = this.def.housing.grades.find((x) => x.id === p.house.gradeId);
          sale = g ? g.resale : 0;
          p.house.sold = true;
        }
        p.money += bonus + sale;
        this.event = E({
          title: `${this.finishCount}着で${this.def.goalPlace || '鎌倉駅'}に到着！`, tone: 'good', delta: bonus + sale,
          note: `着順ボーナス +${bonus}万円` + (sale ? ` ／ 住宅売却 +${sale}万円` : '')
        });
        this.log(`${p.name}さんが${this.finishCount}着でゴール！`);
        break;
      }
      default:
        this.event = E({});
    }
    this.motion = null;
    this.emit();
  }

  // ---------- サーバー再起動からの復元 ----------
  restore(s) {
    if (!s || typeof s !== 'object') return false;
    if (s.boardId !== this.board.id) return false; // 版が違うものは復元しない
    const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : d);
    const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
    this.clearTimer();
    this.players.clear();
    this.order = [];
    this.initState();
    let maxId = 0;
    const seeId = (v) => { maxId = Math.max(maxId, num(v, 0)); };
    const H = this.def.housing;
    const used = new Set();
    for (const q of (Array.isArray(s.players) ? s.players : []).slice(0, CONFIG.maxPlayers)) {
      if (!q || !validPid(q.id) || this.players.has(q.id)) continue;
      const color = CONFIG.playerColors.includes(q.color) && !used.has(q.color) ? q.color : CONFIG.playerColors.find((c) => !used.has(c));
      used.add(color);
      const forkChoices = {};
      for (const t of this.def.tiles) {
        if (t.event.type !== 'fork') continue;
        const c = q.forkChoices && q.forkChoices[t.id];
        if (typeof c === 'string' && t.next.includes(c)) forkChoices[t.id] = c;
      }
      let tileId = typeof q.tileId === 'string' && this.board.has(q.tileId) && this.board.isReachableWith(q.tileId, forkChoices) ? q.tileId : this.board.start;
      const jn = q.job && num(q.job.n, 0);
      let house = null;
      if (q.house && typeof q.house === 'object') {
        const g = H.grades.find((x) => x.id === q.house.gradeId);
        const r = H.regions.find((x) => x.id === q.house.regionId);
        if (g && r) house = { owning: true, regionId: r.id, gradeId: g.id, purchasedAtTileId: 'T47', pricePaid: g.purchase, plotId: /^[a-z]+-[0-7]$/.test(q.house.plotId) ? q.house.plotId : `${r.id}-0`, sold: q.house.sold === true };
      }
      const p = {
        id: q.id, name: cleanName(q.name) || 'プレイヤー', color, connected: false, joinedAt: Date.now(),
        tileId, progress: 0, money: Math.max(-99999, Math.min(99999, num(q.money, this.def.startMoney))),
        job: jn >= 1 && jn <= 10 ? this.makeJob(jn) : null,
        salaryBonus: Math.max(0, Math.min(8, num(q.salaryBonus, 0))), forkChoices, house,
        goaled: q.goaled === true, finishOrder: null
      };
      if (p.goaled) { p.tileId = this.board.goal; p.finishOrder = Math.max(1, num(q.finishOrder, 1)); }
      p.progress = this.board.progressOf(p.tileId, p.forkChoices) || 0;
      this.players.set(p.id, p);
      this.order.push(p.id);
    }
    this.finishCount = Math.max(0, ...[...this.players.values()].map((p) => p.finishOrder || 0));
    for (const l of (Array.isArray(s.log) ? s.log : []).slice(-50)) {
      if (l && typeof l.text === 'string') { this.logs.push({ id: num(l.id, 0), text: str(l.text, 120) }); seeId(l.id); }
    }
    for (const o of [s.spin, s.event, s.toast, s.motion]) if (o) seeId(o.id);
    this.seq = maxId + 1000;
    this.turnId = Math.max(0, num(s.turnId, 0));
    this.log('サーバーが再起動したため、ゲームを復元しました');

    if (this.order.length === 0 || (s.phase !== 'playing' && s.phase !== 'over')) return true;
    if (s.phase === 'over' || this.order.every((id) => this.players.get(id).goaled)) { this.phase = 'playing'; this.finish(); return true; }

    this.phase = 'playing';
    const p = this.players.get(s.currentId);
    if (!p || p.goaled) { this.nextFrom(-1); return true; }
    this.beginTurn(p.id);
    if (this.stage === 'choice') { this.emit(); return true; } // 未選択の分岐
    const t = this.tile(p.tileId);
    const purpose = s.pending && ['job', 'gamble'].includes(s.pending.purpose) ? s.pending.purpose : 'move';
    const ev = s.event && typeof s.event === 'object' ? s.event : null;
    if (s.stage === 'await_spin' || s.stage === 'spinning') {
      if (purpose === 'job' && t.event.type === 'job') this.askSpin(p, t, 'job', null, { text: '職業ルーレットで将来の仕事を決めよう！' });
      else if (purpose === 'gamble' && t.event.type === 'chance') this.askSpin(p, t, 'gamble', { chance: t.id }, { text: chanceText(t.event) });
    } else if (s.stage === 'choice' && ['training', 'house', 'fork'].includes(t.event.type)) {
      this.land(p, 0);
      return true;
    } else if (s.stage === 'event' && ev && !ev.auto) {
      this.stage = 'event';
      this.event = this.makeEvent(p, t, {
        emoji: str(ev.emoji, 8) || TYPE_EMOJI[t.event.type], title: str(ev.title, 60) || t.event.title, text: str(ev.text, 200),
        tone: ['good', 'bad', 'party', 'neutral'].includes(ev.tone) ? ev.tone : 'neutral',
        delta: Math.max(-99999, Math.min(99999, num(ev.delta, 0))), note: str(ev.note, 200)
      });
    } else {
      // 移動中などは、確定済みの位置からその人の番を終えて次の人へ（済んだ給料などは再実行しない）
      this.nextTurn();
      return true;
    }
    this.emit();
    return true;
  }

  // ---------- 配信用スナップショット ----------
  snapshot() {
    const total = this.board.totalSteps;
    return {
      code: this.code,
      boardId: this.board.id,
      boardVersion: this.board.version,
      goalTileId: this.board.goal,
      totalSteps: total,
      turnId: this.turnId,
      phase: this.phase,
      stage: this.stage,
      currentId: this.currentId,
      pending: this.pending,
      spin: this.spin,
      event: this.event,
      motion: this.motion,
      toast: this.toast,
      log: this.logs.slice(-8),
      players: this.order.map((id) => {
        const p = this.players.get(id);
        const t = this.tile(p.tileId);
        return {
          id: p.id, name: p.name, color: p.color, money: p.money,
          tileId: p.tileId, tileTitle: t.event.title, zone: t.zone, progress: p.progress, pos: p.progress, left: total - p.progress,
          job: this.jobView(p), salaryBonus: p.salaryBonus, forkChoices: p.forkChoices,
          house: p.house, married: false, kids: 0,
          goaled: p.goaled, finishOrder: p.finishOrder, connected: p.connected
        };
      }),
      ranking: this.phase === 'over' ? this.ranking : null,
      timing: this.timing,
      maxPlayers: CONFIG.maxPlayers
    };
  }
}

module.exports = { GraphGame, chanceText, chanceWin, TYPE_EMOJI, JOB_EMOJI };
