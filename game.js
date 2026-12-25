'use strict';
/*
 * ゲーム進行ロジック。状態はすべてこのクラスが持つ（サーバー側が正）。
 * 状態が変わるたびに onChange(snapshot) を呼ぶ。
 */
const crypto = require('crypto');
const { BOARD, JOBS, CONFIG, ruleText } = require('./public/shared/board.js');

const GOAL = BOARD.length - 1;
const cleanName = (n) => Array.from(typeof n === 'string' ? n.replace(/[\u0000-\u001f\u007f]/g, '').trim() : '').slice(0, CONFIG.nameMax).join('');
const validPid = (p) => typeof p === 'string' && /^[A-Za-z0-9_-]{6,64}$/.test(p);

class Game {
  constructor(code, onChange) {
    this.code = code;
    this.onChange = onChange || (() => {});
    this.players = new Map();
    this.order = [];
    this.seq = 0;
    this.logs = [];
    this.timer = null;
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
    this.finishCount = 0;
    this.ranking = null;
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
  get current() { return this.players.get(this.currentId) || null; }
  others(p) { return this.order.filter((id) => id !== p.id).map((id) => this.players.get(id)); }

  resetPlayer(p) {
    p.pos = 0;
    p.money = CONFIG.startMoney;
    p.job = null;
    p.married = false;
    p.kids = 0;
    p.house = false;
    p.goaled = false;
    p.finishOrder = null;
  }

  // ---------- 参加者 ----------
  addPlayer(pid, name) {
    const existing = this.players.get(pid);
    if (existing) {
      if (name) existing.name = name;
      return { ok: true, player: existing, rejoined: true };
    }
    if (!name) return { ok: false, error: 'ニックネームを入れてね' };
    if (this.players.size >= CONFIG.maxPlayers) return { ok: false, error: `満員です（最大${CONFIG.maxPlayers}人）` };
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
    this.log('ゲームスタート！');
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
    this.stage = 'await_spin';
    this.pending = { purpose: 'move', rule: null };
    this.event = null;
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
    const list = this.order.map((id) => this.players.get(id));
    list.sort((a, b) => b.money - a.money || (a.finishOrder || 99) - (b.finishOrder || 99));
    this.ranking = list.map((p, i) => ({
      rank: i + 1, id: p.id, name: p.name, color: p.color, money: p.money,
      job: p.job ? p.job.name : '無職', finishOrder: p.finishOrder
    }));
    this.log(`結果発表！ 1位は${list[0].name}さん`);
    this.emit();
  }

  makeEvent(p, square, o) {
    return Object.assign({
      id: this.nid(), playerId: p.id, square: square.i, emoji: square.emoji,
      title: square.title, text: square.text, tone: 'neutral', delta: 0,
      note: '', options: null, prompt: '', auto: false
    }, o);
  }

  // ---------- 操作 ----------
  doSpin(pid, isHost) {
    if (!this.canAct(pid, isHost) || this.stage !== 'await_spin') return false;
    const value = crypto.randomInt(1, 11);
    this.spin = { id: this.nid(), value, purpose: this.pending.purpose, playerId: this.currentId };
    this.stage = 'spinning';
    this.event = null;
    this.later(CONFIG.spinMs + CONFIG.resultHoldMs, () => this.resolveSpin());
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
    if (!(this.event.options || []).some((o) => o.key === key)) return false;
    const p = this.current;
    const sq = BOARD[p.pos];
    if (key === 'no') {
      this.log(`${p.name}さんは「${sq.title}」を見送り`);
      this.nextTurn();
      return true;
    }
    if (sq.choice === 'jobchange') {
      this.log(`${p.name}さんが転職に挑戦！`);
      this.askSpin(p, sq, 'job', null, { title: '転職活動', emoji: '🔄', text: '新しい職業をルーレットで決めよう！' });
    } else if (sq.choice === 'house') {
      p.money -= CONFIG.houseCost;
      p.house = true;
      this.stage = 'event';
      this.event = this.makeEvent(p, sq, {
        title: 'マイホーム購入！', text: '夢のマイホームを手に入れた！', tone: 'good',
        delta: -CONFIG.houseCost, note: `ゴールすると${CONFIG.houseSell}万円で売れるよ`
      });
      this.log(`${p.name}さんがマイホームを購入（-${CONFIG.houseCost}万円）`);
    } else if (sq.choice === 'stock') {
      this.log(`${p.name}さんが株を購入！`);
      this.askSpin(p, sq, 'gamble', sq.rule, { title: '株の値動きは…？', text: ruleText(sq.rule) });
    }
    this.emit();
    return true;
  }

  askSpin(p, sq, purpose, rule, o) {
    this.stage = 'await_spin';
    this.pending = { purpose, rule: rule || null };
    const prompt = purpose === 'job' ? 'ルーレットを回して職業を決めよう！' : 'ルーレットを回して運命を決めよう！';
    this.event = this.makeEvent(p, sq, Object.assign({ prompt }, o));
  }

  resolveSpin() {
    const p = this.current;
    if (!p || !this.spin) return;
    const { value, purpose } = this.spin;
    const sq = BOARD[p.pos];
    if (purpose === 'move') {
      this.log(`${p.name}さんが ${value} を出した`);
      this.moveSteps(p, value, false);
      return;
    }
    if (purpose === 'job') {
      const job = JOBS[value - 1];
      const before = p.job;
      p.job = job;
      this.stage = 'event';
      this.event = this.makeEvent(p, sq, {
        emoji: job.emoji, title: `${job.name}に${before ? '転職' : '就職'}！`,
        text: `給料日にもらえるお給料は ${job.salary}万円。`, tone: 'good', note: `出目 ${value}`
      });
      this.log(`${p.name}さんが${job.name}に${before ? '転職' : '就職'}（給料${job.salary}万円）`);
    } else if (purpose === 'gamble') {
      const rule = this.pending.rule;
      const win = rule.kind === 'even' ? value % 2 === 0 : value >= rule.n;
      const d = win ? rule.win : rule.lose;
      p.money += d;
      this.stage = 'event';
      this.event = this.makeEvent(p, sq, {
        title: win ? `${sq.title}で大当たり！` : `${sq.title}はハズレ…`,
        text: win ? 'やったね！' : 'ドンマイ！次があるさ。',
        tone: win ? 'good' : 'bad', delta: d, note: `出目 ${value}（${ruleText(rule)}）`
      });
      this.log(`${p.name}さんの${sq.title}：${win ? '勝ち' : '負け'}（${d > 0 ? '+' : ''}${d}万円）`);
    }
    this.emit();
  }

  // 1マスずつ移動する。viaMove = 進む／戻るマスの効果による移動
  moveSteps(p, steps, viaMove) {
    this.stage = 'moving';
    this.event = null;
    const dir = steps > 0 ? 1 : -1;
    let remaining = Math.abs(steps);
    const step = () => {
      if (this.current !== p) return;
      p.pos = Math.max(0, Math.min(GOAL, p.pos + dir));
      remaining--;
      const sq = BOARD[p.pos];
      const stopHere = remaining <= 0 || sq.type === 'goal' || p.pos === 0 || (dir > 0 && sq.stop);
      if (!stopHere && dir > 0 && sq.type === 'pay') {
        const salary = p.job ? p.job.salary : 0;
        p.money += salary;
        this.setToast(`💰 ${p.name}さん 給料日を通過！ +${salary}万円`);
        this.log(`${p.name}さんが給料日を通過（+${salary}万円）`);
      }
      this.emit();
      if (stopHere) this.later(Math.max(CONFIG.stepMs, 60), () => this.land(p, sq, viaMove));
      else this.later(CONFIG.stepMs, step);
    };
    this.later(CONFIG.stepMs, step);
    this.emit();
  }

  land(p, sq, viaMove) {
    if (this.current !== p) return;
    const E = (o) => this.makeEvent(p, sq, o);
    this.stage = 'event';
    switch (sq.type) {
      case 'money':
        p.money += sq.value;
        this.event = E({ tone: sq.value >= 0 ? 'good' : 'bad', delta: sq.value });
        this.log(`${p.name}さん：${sq.title}（${sq.value > 0 ? '+' : ''}${sq.value}万円）`);
        break;
      case 'party':
        this.event = E({ tone: 'party', note: 'みんなで盛り上がろう！' });
        this.log(`${p.name}さん：お題「${sq.title}」`);
        break;
      case 'pay': {
        const salary = p.job ? p.job.salary : 0;
        p.money += salary;
        this.event = E({
          title: sq.title + '！', tone: salary ? 'good' : 'neutral', delta: salary,
          note: p.job ? `${p.job.name}のお給料` : '無職なのでお給料はなし…'
        });
        this.log(`${p.name}さん：${sq.title}（+${salary}万円）`);
        break;
      }
      case 'job':
        this.askSpin(p, sq, 'job', null, {});
        break;
      case 'marry':
      case 'kid': {
        const others = this.others(p);
        for (const o of others) o.money -= sq.value;
        const total = sq.value * others.length;
        p.money += total;
        if (sq.type === 'marry') p.married = true; else p.kids += 1;
        this.event = E({
          tone: 'party', delta: total,
          note: others.length ? `全員から${sq.value}万円ずつ（${others.length}人）` : 'ひとりなのでお祝いはなし…'
        });
        this.log(`${p.name}さん：${sq.title}！全員から${sq.value}万円ずつ`);
        break;
      }
      case 'gamble':
        this.askSpin(p, sq, 'gamble', sq.rule, { text: sq.text + ' ' + ruleText(sq.rule) });
        break;
      case 'move':
        if (viaMove) {
          this.event = E({ text: '連続では動けません。ここでひと休み。', note: '' });
        } else {
          this.event = E({ auto: true, note: '自動で移動します' });
          this.log(`${p.name}さん：${sq.title}`);
          this.later(CONFIG.autoEventMs, () => this.moveSteps(p, sq.value, true));
        }
        break;
      case 'choice': {
        const labels = {
          jobchange: ['転職する', '今の仕事を続ける'],
          house: [`買う（${CONFIG.houseCost}万円）`, '買わない'],
          stock: ['買う', '買わない']
        }[sq.choice];
        this.stage = 'choice';
        this.event = E({ options: [{ key: 'yes', label: labels[0] }, { key: 'no', label: labels[1] }] });
        break;
      }
      case 'goal': {
        this.finishCount += 1;
        p.finishOrder = this.finishCount;
        p.goaled = true;
        const bonus = CONFIG.goalBonus[this.finishCount - 1] != null ? CONFIG.goalBonus[this.finishCount - 1] : CONFIG.goalBonusRest;
        const sale = p.house ? CONFIG.houseSell : 0;
        p.money += bonus + sale;
        this.event = E({
          title: `${this.finishCount}着でゴール！`, tone: 'good', delta: bonus + sale,
          note: `着順ボーナス +${bonus}万円` + (sale ? ` ／ マイホーム売却 +${sale}万円` : '')
        });
        this.log(`${p.name}さんが${this.finishCount}着でゴール！`);
        break;
      }
      default:
        this.event = E({});
    }
    this.emit();
  }

  // ---------- サーバー再起動からの復元 ----------
  // 大画面が持っていた最後のスナップショットからゲームを組み立て直す。
  // 中身はクライアントから来るので、すべて検証してから使う。
  restore(s) {
    if (!s || typeof s !== 'object') return false;
    if (s.boardId && s.boardId !== 'classic-45') return false; // 別の盤面の保存は旧版へ変換しない
    const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : d);
    const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
    this.clearTimer();
    this.players.clear();
    this.order = [];
    this.initState();
    let maxId = 0;
    const seeId = (v) => { maxId = Math.max(maxId, num(v, 0)); };

    const used = new Set();
    for (const q of (Array.isArray(s.players) ? s.players : []).slice(0, CONFIG.maxPlayers)) {
      if (!q || !validPid(q.id) || this.players.has(q.id)) continue;
      let color = CONFIG.playerColors.includes(q.color) && !used.has(q.color) ? q.color : CONFIG.playerColors.find((c) => !used.has(c));
      used.add(color);
      const job = q.job && JOBS.find((j) => j.n === num(q.job.n, 0));
      const p = {
        id: q.id, name: cleanName(q.name) || 'プレイヤー', color, connected: false, joinedAt: Date.now(),
        pos: Math.max(0, Math.min(GOAL, num(q.pos, 0))), money: Math.max(-99999, Math.min(99999, num(q.money, CONFIG.startMoney))),
        job: job || null, married: q.married === true, kids: Math.max(0, Math.min(20, num(q.kids, 0))), house: q.house === true,
        goaled: q.goaled === true, finishOrder: null
      };
      if (p.goaled) { p.pos = GOAL; p.finishOrder = Math.max(1, num(q.finishOrder, 1)); }
      this.players.set(p.id, p);
      this.order.push(p.id);
    }
    this.finishCount = Math.max(0, ...[...this.players.values()].map((p) => p.finishOrder || 0));
    for (const l of (Array.isArray(s.log) ? s.log : []).slice(-50)) {
      if (l && typeof l.text === 'string') { this.logs.push({ id: num(l.id, 0), text: str(l.text, 120) }); seeId(l.id); }
    }
    for (const o of [s.spin, s.event, s.toast]) if (o) seeId(o.id);
    this.seq = maxId + 1000; // 端末側の「表示済みID」とぶつからないように
    this.log('サーバーが再起動したため、ゲームを復元しました');

    if (this.order.length === 0 || (s.phase !== 'playing' && s.phase !== 'over')) return true; // ロビー
    if (s.phase === 'over' || this.order.every((id) => this.players.get(id).goaled)) { this.phase = 'playing'; this.finish(); return true; }

    this.phase = 'playing';
    const p = this.players.get(s.currentId);
    if (!p || p.goaled) { this.nextFrom(-1); return true; }
    this.beginTurn(p.id);
    const sq = BOARD[p.pos];
    const purpose = s.pending && ['job', 'gamble'].includes(s.pending.purpose) ? s.pending.purpose : 'move';
    const ev = s.event && typeof s.event === 'object' ? s.event : null;
    if (s.stage === 'await_spin' || s.stage === 'spinning') {
      // 回転中だった場合は、もう一度回してもらう
      if (purpose === 'job') {
        this.askSpin(p, sq, 'job', null, sq.type === 'choice' ? { title: '転職活動', emoji: '🔄', text: '新しい職業をルーレットで決めよう！' } : {});
      } else if (purpose === 'gamble' && sq.rule) {
        this.askSpin(p, sq, 'gamble', sq.rule, { text: (sq.type === 'choice' ? '' : sq.text + ' ') + ruleText(sq.rule) });
      }
    } else if (s.stage === 'choice' && sq.type === 'choice') {
      this.land(p, sq, false);
      return true;
    } else if (s.stage === 'event' && ev && !ev.auto) {
      // 効果は所持金に反映済み。表示だけ戻して、OKを待つ
      this.stage = 'event';
      this.event = this.makeEvent(p, sq, {
        emoji: str(ev.emoji, 8) || sq.emoji, title: str(ev.title, 60) || sq.title, text: str(ev.text, 200),
        tone: ['good', 'bad', 'party', 'neutral'].includes(ev.tone) ? ev.tone : 'neutral',
        delta: Math.max(-99999, Math.min(99999, num(ev.delta, 0))), note: str(ev.note, 200)
      });
    } else {
      // 移動中などは、その人の番を終えて次の人へ
      this.nextTurn();
      return true;
    }
    this.emit();
    return true;
  }

  // ---------- 配信用スナップショット ----------
  snapshot() {
    return {
      code: this.code,
      boardId: 'classic-45',
      phase: this.phase,
      stage: this.stage,
      currentId: this.currentId,
      pending: this.pending,
      spin: this.spin,
      event: this.event,
      toast: this.toast,
      log: this.logs.slice(-8),
      players: this.order.map((id) => {
        const p = this.players.get(id);
        return {
          id: p.id, name: p.name, color: p.color, pos: p.pos, money: p.money,
          job: p.job, married: p.married, kids: p.kids, house: p.house,
          goaled: p.goaled, finishOrder: p.finishOrder, connected: p.connected
        };
      }),
      ranking: this.phase === 'over' ? this.ranking : null,
      timing: { spinMs: CONFIG.spinMs, stepMs: CONFIG.stepMs, resultHoldMs: CONFIG.resultHoldMs },
      maxPlayers: CONFIG.maxPlayers,
      goal: GOAL
    };
  }
}

module.exports = { Game, cleanName, validPid };
