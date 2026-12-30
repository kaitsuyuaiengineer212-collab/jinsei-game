'use strict';
/*
 * 110マス・対戦パーティー版の自動対戦（バランスと所要時間の検証）。時計は仮想なので、実時間では待たない。
 *   node tools/party-sim.js --games 1000 --players 8 [--minutes 90] [--table mixed|random|saver|investor|cards] [--rev 1|2|3] [--json]
 * 盤面は第3版（新しい部屋）が標準。--rev 1 / --rev 2 で、前の版（進行中の部屋のために残してある）
 * 人の動きの仮定（下の HUMAN）は、実際に遊んで測った値ではない。所要時間の結果はこの仮定に左右される。
 */
const { loadBoards } = require('../src/game/graphBoard.js');
const { PartyGame, GAMES } = require('../src/game/partyGame.js');
const all = loadBoards(), BOARDS = { 1: all.get('kamakura-110-party-v1'), 2: all.get('kamakura-110-party-v2'), 3: all.get('kamakura-110-party-v3') }, board = BOARDS[3];

// 1つの操作にかかる秒の仮定 [最短, 最長]
const HUMAN = { spin: [3, 9], ok: [1.5, 4], choose: [5, 15], buy: [12, 35], pick: [6, 16], join: [2, 8], input: [4, 16], face: [35, 85], faceAll: [70, 170], talk: [35, 90], toast: [8, 25], watch: [11, 14], tap: [7, 11], draw: [40, 150], next: [1.5, 5] }; // next … 大画面の「次へ」を押すまで

class SimGame extends PartyGame {
  constructor(code, seed, rev) { super(code, BOARDS[rev || 3], () => {}); this.t0 = 1e12; this.vt = 1e12; this.seed = (seed >>> 0) || 1; this.rng = (n) => 1 + Math.floor(this.rand() * n); }
  rand() { let x = this.seed; x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; this.seed = x; return x / 4294967296; }
  now() { return this.vt || 1e12; }
  later(ms, fn) { this.clearTimer(); this.timer = { at: this.now() + ms, fn }; }
  clearTimer() { this.timer = null; this.armed = null; }
  runClock() {}
  stopClock() {}
  // 次の自動の出来事まで時計を進める
  tick() { const t = this.timer; if (!t) return false; if (this.endsAt && t.at >= this.endsAt) { this.vt = this.endsAt; this.timer = null; this.expired(); return true; } this.vt = Math.max(this.vt, t.at); this.timer = null; t.fn(); return true; }
  wait(sec) { // 人が考えている間も、自動の出来事は起きる
    const to = this.vt + sec * 1000; let n = 0;
    while (this.timer && this.timer.at <= to && this.phase === 'playing' && n++ < 50) this.tick();
    this.vt = Math.max(this.vt, to); this.expired();
  }
}

const STYLES = {
  random: {}, // すべて気まぐれ
  saver: { house: 0, villa: 0, stock: 0, insure: 0, card: 0.5, career: 'keep' },
  investor: { house: 1, villa: 1, stock: 1, insure: 1, card: 0.5, career: 'best' },
  cards: { house: 0.5, villa: 0.3, stock: 0.3, insure: 0.5, card: 1, career: 'best' }
};
// 1人の判断。g.rand() だけを使うので、同じ種なら同じ結果になる
class Bot {
  constructor(g, id, style) { this.g = g; this.id = id; this.name = style; this.s = STYLES[style]; }
  yes(k) { const v = this.s[k]; return this.g.rand() < (v == null ? 0.5 : v); }
  one(l) { return l[Math.floor(this.g.rand() * l.length)]; }
  options(ev) { const g = this.g; return (ev.options || []).concat(g.prompt.priv).filter((o) => !o.disabled); }
  choose() {
    const g = this.g, ev = g.event, o = this.options(ev), n = g.prompt.name, has = (f) => o.find(f);
    if (n === 'house' || n === 'villa') {
      const want = this.yes(n), step = ev.detail && ev.detail.step;
      if (!want && has((x) => x.key === 'skip')) return 'skip';
      const buy = has((x) => x.key.startsWith('buy')); if (buy) return buy.key;
      const l = o.filter((x) => !['skip', 'back'].includes(x.key) && !x.key.startsWith('c:') && (step === 'homes' || !x.key.startsWith('u:')));
      if (l.length) return (this.name === 'investor' && step === 'grade' ? l[l.length - 1] : this.one(l)).key;
      return (has((x) => x.key === 'skip') || has((x) => x.key === 'back')).key;
    }
    if (n === 'stock' && g.prompt.data.byCash) { const b = has((x) => x.key === 'buy'), s = has((x) => x.key === 'sell'), x = b && this.yes('stock') ? b : s && g.rand() < 0.3 ? s : null; return x ? `${x.key}:${1 + Math.floor(g.rand() * x.max)}` : 'no'; }
    if (n === 'stock') { const b = has((x) => x.key === 'buy'); return b && this.yes('stock') ? 'buy' : 'no'; }
    if (n === 'insurance') { const l = o.filter((x) => x.key.startsWith('ins:')); return l.length && this.yes('insure') ? l[l.length - 1].key : 'no'; }
    if (n === 'review') { if (this.s.career === 'keep') return 'keep'; const l = o.filter((x) => x.key !== 'change'); return this.s.career === 'best' ? l.reduce((a, b) => ((b.net || 0) > (a.net || 0) ? b : a)).key : this.one(o).key; }
    if (n === 'change') return this.one(o).key;
    if (n === 'loss') { const c = o.filter((x) => x.key !== 'no'); return c.length ? this.one(c).key : 'no'; }
    if (n === 'sponsor') { const y = has((x) => x.key === 'yes'); return y && this.yes('card') ? 'yes' : 'no'; }
    if (n === 'counter') return has((x) => x.key === 'counter') ? 'counter' : 'no';
    if (n === 'again') { const c = has((x) => x.cardIid); return c && this.yes('card') ? c.key : 'no'; }
    if (n === 'use') { const l = o.filter((x) => x.key !== 'back'); return l.length ? this.one(l).key : 'back'; }
    return this.one(o).key;
  }
}

function play(o) {
  const g = new SimGame('SIMU', o.seed, o.rev), bots = new Map(), S = { minis: {}, landed: {}, steps: 0 }, hook = o.hook || (() => {}), R = (k) => { const [a, b] = HUMAN[k]; return a + g.rand() * (b - a); };
  const styles = o.table === 'mixed' ? ['investor', 'saver', 'cards', 'random'] : [o.table || 'random'];
  g.onMini = (m) => { const k = m.kind.startsWith('toast') ? m.kind : m.kind + ':' + m.game; const x = S.minis[k] = S.minis[k] || { n: 0, skip: 0, ms: 0, win: 0 }; x.n++; x.ms += g.vt - m.startedAt; if (m.result.skip) x.skip++; if (m.result.win.length) x.win++; };
  g.onSettle = (p, t) => { if (t.event.step === 'job') p.jobAt = g.vt; };
  g.money0 = {}; const flow = S.flow = {};
  const tx = g.tx.bind(g); g.tx = (p, a, k) => { const r = tx(p, a, k); if (r) { const c = k && /^(pay|allow|land|ins|trade|buy)/.exec(k) ? RegExp.$1 : g.mini ? 'mini' : 'other'; flow[c + (a >= 0 ? '+' : '-')] = (flow[c + (a >= 0 ? '+' : '-')] || 0) + a; } return r; };
  for (let i = 0; i < o.players; i++) { const id = 'player' + String(i).padStart(2, '0'); g.addPlayer(id, 'P' + i); g.setConnected(id, true); bots.set(id, new Bot(g, id, styles[(i + o.seed) % styles.length])); }
  g.start({ minutes: o.minutes });
  while (g.phase === 'playing') {
    if (++S.steps > 60000) throw new Error('終わらない: ' + JSON.stringify({ stage: g.stage, ev: g.event && g.event.kind, mini: g.mini && [g.mini.game, g.mini.phase] }));
    hook(g, S);
    if (g.phase !== 'playing') break;
    const p = g.current, b = p && bots.get(p.id);
    if (g.stage === 'await_spin') {
      const use = p.hand.filter((c) => g.cardState(p, c).usable);
      if (use.length && b.yes('card') && g.pending.purpose === 'move' && !g.mods.tried) { g.mods.tried = true; g.wait(R('choose')); const c = b.one(use); if (g.phase === 'playing' && g.stage === 'await_spin') { g.useCard(p.id, c.iid); S.cards = (S.cards || 0) + 1; } continue; }
      g.wait(R('spin')); if (g.phase === 'playing' && g.stage === 'await_spin') g.doSpin(g.actor(), false);
    } else if (g.stage === 'choice') {
      const a = bots.get(g.prompt.actorId), id = g.event.id; g.wait(R(['house', 'villa', 'review', 'job', 'stock', 'insurance'].includes(g.prompt.name) ? 'buy' : 'choose'));
      if (g.phase === 'playing' && g.stage === 'choice' && g.event.id === id) { const k = a.choose(); if (!g.choose(a.id, false, k, id)) throw new Error('選べない: ' + g.prompt.name + ' ' + k); }
    } else if (g.stage === 'mini') miniStep(g, bots, R);
    else if (g.stage === 'event') { const id = g.event.id; g.wait(R('ok')); if (g.phase === 'playing' && g.stage === 'event' && g.event && g.event.id === id) g.ack(g.actor(), false, id); }
    else if (!g.tick()) throw new Error('止まった: ' + g.stage);
  }
  S.minutes = (g.vt - g.t0) / 60000; S.game = g; S.bots = bots;
  return S;
}
function miniStep(g, bots, R) {
  const m = g.mini, r = () => g.rand(), one = (l) => l[Math.floor(r() * l.length)], inp = g.inputOf(m), send = (id, k, v, x) => g.miniInput(id, Object.assign({ id: m.id, round: m.round, k, v }, x));
  const live = () => g.mini === m && g.phase === 'playing';
  const next = (force) => { g.wait(R('next')); if (live()) g.miniHost({ id: m.id, act: 'next', phase: m.phase, round: m.round, force }); };
  if (g.rev2 && ['intro', 'reveal', 'result'].includes(m.phase)) { next(); return; }
  if (m.phase === 'pick') { g.wait(R('pick')); if (!live()) return; const c = g.duelCands(m); if (!c.length || r() < 0.03) { send(m.by, 'end'); return; } const n = m.three && c.length > 1 ? 2 : 1, l = []; while (l.length < n) { const x = one(c); if (!l.includes(x)) l.push(x); } send(m.by, 'pick', l); return; }
  if (m.phase === 'invite') { g.wait(R('join')); for (const id of Object.keys(m.invited)) if (live() && m.phase === 'invite') send(id, g.miniMe(id).counter ? 'counter' : r() < 0.93 ? 'join' : 'pass'); return; }
  if (m.phase === 'talk') { g.wait(R('talk')); if (live()) send(m.by, r() < 0.12 ? 'pass' : 'done'); return; }
  if (m.phase === 'reveal' || m.phase === 'result') { g.tick(); return; }
  const rnd = m.round, still = () => live() && (m.phase === 'play' || m.phase === 'vote') && m.round === rnd, val = { janken: () => one(['g', 'c', 'p']), text: () => 'こたえ' + Math.floor(r() * m.ids.length * 1.5), number: () => 1 + Math.floor(r() * r() * 30), binary: () => (r() < 0.55 ? 0 : 1), fight: () => (r() < 0.7 ? 'fight' : g.rev2 ? 'swap' : 'fold'), updown: () => (r() < 0.5 ? 'up' : 'down'), count: () => 2 + Math.floor(r() * 9), rate: () => one(['1', '2', '3', '4']) };
  if (inp === 'claim') { g.wait(R('face')); if (!still()) return; const w = one(m.alive), dr = r() < 0.08; for (const id of m.alive.slice()) if (still()) send(id, 'v', dr ? 'draw' : id === w ? 'win' : 'lose'); return; }
  if (inp === 'out') { const all = R('faceAll') * Math.min(1.4, 0.5 + m.alive.length / 12), n = m.alive.length - 1; for (let i = 0; i < n && still(); i++) { g.wait(all / n); if (still()) send(one(m.alive), 'out'); } return; }
  if (inp === 'guess') { g.wait(R('draw')); if (still()) send(one(m.alive), 'guess', m.data.answers[0]); return; }
  g.wait(R(inp === 'toast' ? 'toast' : inp === 'watch' ? 'watch' : inp === 'tap' ? 'tap' : 'input'));
  for (const id of m.alive.slice()) {
    if (!still()) return;
    if (m.inputs[id] !== undefined || !m.alive.includes(id)) continue;
    if (inp === 'toast') send(id, 'done');
    else if (inp === 'open') send(id, 'open');
    else if (inp === 'roll') send(id, 'roll');
    else if (inp === 'tap') { send(id, 'start'); m.data.at[id] = g.now() - 5000; send(id, 'stop', 20 + Math.floor(r() * 30)); }
    else if (inp === 'watch') { send(id, 'start'); m.data.at[id] = g.now() - 10000; send(id, 'stop', 9000 + Math.floor(r() * 2000)); }
    else if (inp === 'atodashi') while (still() && m.inputs[id] === undefined) send(id, 'v', one(['g', 'c', 'p']), { q: (m.data.ans[id] || []).length });
    else if (inp === 'person') send(id, 'v', one(g.votables(m).filter((x) => x !== id)));
    else if (!send(id, 'v', val[inp]()) && inp === 'fight') send(id, 'v', 'fight');
  }
  if (g.rev2 && inp === 'toast' && still()) next();
}
module.exports = { play, SimGame, Bot, board, BOARDS, HUMAN, STYLES, miniStep };

if (require.main === module) {
  const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
  const G = Number(arg('games', 200)), N = Number(arg('players', 8)), table = arg('table', 'mixed'), rev = Number(arg('rev', 3)), min = Number(arg('minutes', 0)) || undefined, seed0 = Number(arg('seed', 7));
  const q = (l, p) => { const s = l.slice().sort((a, b) => a - b); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * p))] : null; }, avg = (l) => l.reduce((a, b) => a + b, 0) / (l.length || 1), r1 = (v) => (v == null ? null : Math.round(v * 10) / 10);
  const D = { time: [], end: {}, money: [], win: [], last: [], gap: [], goaled: [], adult: [], pay: [], pos: [], style: {}, minis: {}, once: [], turns: [], flow: {}, debt: [], jobAt: [], winShare: [], first: 0, cards: [], tie: 0 };
  for (let k = 0; k < G; k++) {
    const S = play({ seed: seed0 * 1000003 + k * 7919, players: N, table, minutes: min, rev }), g = S.game, rk = g.ranking, P = g.order.map((id) => g.players.get(id));
    D.time.push(S.minutes); D.end[g.endReason] = (D.end[g.endReason] || 0) + 1; D.turns.push(g.turnId / N); D.cards.push(S.cards || 0);
    D.money.push(...rk.map((r) => r.money)); D.win.push(rk[0].money); D.last.push(rk[rk.length - 1].money); if (rk.filter((r) => r.rank === 1).length > 1) D.tie++;
    D.goaled.push(P.filter((p) => p.goaled).length / N); D.adult.push(P.filter((p) => p.job).length / N); D.pay.push(...P.map((p) => p.salaryPaid)); D.pos.push(...P.map((p) => p.progress + 1)); D.debt.push(...rk.map((r) => r.debt)); D.once.push(Object.keys(g.held).length);
    for (const p of P) if (p.jobAt) D.jobAt.push((p.jobAt - g.t0) / 60000);
    for (const r of rk) { const s = S.bots.get(r.id).name, x = D.style[s] = D.style[s] || { n: 0, win: 0, money: 0 }; x.n++; x.money += r.money; if (r.rank === 1) x.win += 1 / rk.filter((y) => y.rank === 1).length; }
    if (rk[0].id === g.order[0]) D.first++;
    for (const [n, x] of Object.entries(S.minis)) { const y = D.minis[n] = D.minis[n] || { n: 0, skip: 0, ms: 0, win: 0 }; for (const z of Object.keys(y)) y[z] += x[z]; }
    for (const [n, v] of Object.entries(S.flow)) D.flow[n] = (D.flow[n] || 0) + v / N / G;
  }
  const out = {
    版: rev, 人数: N, 回数: G, 打ち手: table, 制限時間: min || 'なし',
    所要分: { 平均: r1(avg(D.time)), 中央: r1(q(D.time, 0.5)), 上位10: r1(q(D.time, 0.9)) }, 終わり方: D.end, 一人の手番: r1(avg(D.turns)),
    ゴールした割合: r1(avg(D.goaled) * 100), 就職した割合: r1(avg(D.adult) * 100), 就職までの分: r1(avg(D.jobAt)), 給料の回数: r1(avg(D.pay)), 到達マス: { 平均: r1(avg(D.pos)), 下位10: q(D.pos, 0.1) },
    所持金: { 平均: Math.round(avg(D.money)), 中央: q(D.money, 0.5), 下位10: q(D.money, 0.1), 上位10: q(D.money, 0.9), 一位平均: Math.round(avg(D.win)), 最下位平均: Math.round(avg(D.last)) },
    借入のある人: r1(D.debt.filter((x) => x > 0).length / D.debt.length * 100), 同率一位: r1(D.tie / G * 100), 最初の人の勝率: r1(D.first / G * 100), 公平なら: r1(100 / N), 全員参加の開催数: r1(avg(D.once)), カード使用: r1(avg(D.cards)),
    打ち手別: Object.fromEntries(Object.entries(D.style).map(([k, v]) => [k, { 勝率: r1(v.win / G * 100), 参加比: r1(v.n / G / N * 100), 平均所持金: Math.round(v.money / v.n) }])),
    お金の流れ: Object.fromEntries(Object.entries(D.flow).map(([k, v]) => [k, Math.round(v)]))
  };
  if (process.argv.includes('--minis')) out.競技 = Object.fromEntries(Object.entries(D.minis).sort().map(([k, v]) => [k, `${r1(v.n / G)}回 不成立${Math.round(v.skip / v.n * 100)}% 平均${Math.round(v.ms / v.n / 1000)}秒`]));
  console.log(JSON.stringify(out, null, 1));
}
