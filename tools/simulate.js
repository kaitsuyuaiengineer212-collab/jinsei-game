'use strict';
/*
 * バランス検証：実際のゲーム処理（LifeGame）をそのまま使い、シード固定で大量に対戦させる。
 *   node tools/simulate.js --games 10000 --players 4 [--players 8] [--policy sensible|random] [--set career.training.cost=4] [--out 結果.json]
 * policy は人の代わりをする簡単な判断モデル。「人が実際にどう選ぶか」を示すものではない。
 *   random   … 就職・見直し・住宅をすべて同じ確率で選ぶ（職業や選択肢そのものの強さを見る）
 *   sensible … 見込みの得を重んじて選ぶ（表示される損得で選んだときの偏りを見る）
 */
const os = require('os');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

function rngOf(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function work({ games, from, players, policy, sets }) {
  const { loadBoards, GraphBoard } = require('../src/game/graphBoard.js');
  const { LifeGame } = require('../src/game/lifeGame.js');
  const def = JSON.parse(JSON.stringify(loadBoards().get('kamakura-72-v2').def));
  for (const s of sets) { const [k, v] = s.split('='); const ks = k.split('.'); let o = def; for (const x of ks.slice(0, -1)) o = Array.isArray(o) && isNaN(x) ? o.find((y) => y.id === x) : o[x]; o[ks[ks.length - 1]] = JSON.parse(v); }
  const board = new GraphBoard(def);
  const S = { games: 0, n: 0, sum: 0, sq: 0, jobs: {}, offer: {}, pickJob: {}, review: {}, reviewAll: 0, cards: {}, house: { none: 0 }, houseMoney: [], canBuy: 0, canPremium: 0, turns: 0, spins: 0, choices: 0, talks: 0, events: 0, negative: 0, negEnd: 0, first: 0, winHouse: 0, houseGain: {}, fork: {}, abil: {}, seat: Array(players).fill(0), reviewMoney: {}, left: 0, afford: {} };
  const inc = (o, k, v = 1) => { o[k] = (o[k] || 0) + v; };
  const st = (o, k, v, w) => { const e = o[k] = o[k] || { n: 0, s: 0, q: 0, w: 0 }; e.n++; e.s += v; e.q += v * v; e.w += w; };
  for (let i = 0; i < games; i++) {
    const r = rngOf((from + i) * 7919 + players), b = rngOf((from + i) * 104729 + 13);
    const g = new LifeGame('SIM', board, null);
    g.rng = (m) => 1 + Math.floor(r() * m); g.emit = () => {}; g.testSpin = null;
    let job = null; g.later = (ms, fn) => { g.clearTimer(); job = fn; }; const ct = g.clearTimer; g.clearTimer = function () { ct.call(g); job = null; };
    for (let k = 0; k < players; k++) { const id = 'player' + k; g.addPlayer(id, 'P' + k); g.players.get(id).connected = true; }
    g.onCard = (p, id, what) => { const c = S.cards[id] = S.cards[id] || { get: 0, use: 0, left: 0 }; c[what]++; };
    g.onOffer = (p, c, change) => { if (!change) c.forEach((x) => inc(S.offer, x)); };
    g.onAbility = (p, id) => inc(S.abil, id);
    g.onReview = (p, c) => { inc(S.review, c); S.reviewAll++; p.firstReview = p.firstReview || c; };
    g.onHouse = (p, h) => { if (h) { inc(S.house, h.regionId + '/' + h.gradeId); } else S.house.none++; };
    const rnd = (n) => Math.floor(b() * n);
    const soft = (os2, val, temp) => { const w = os2.map((o) => Math.exp(val(o) / temp)); let x = b() * w.reduce((a, c) => a + c, 0); for (let k = 0; k < w.length; k++) { x -= w[k]; if (x <= 0) return os2[k]; } return os2[os2.length - 1]; };
    const worth = (p, n) => { const path = board.plan(p.tileId, n, p.forkChoices), t = path.length && board.tile(path[path.length - 1]).event; if (!t) return 0; return t.type === 'money' ? t.delta : t.type === 'chance' ? (t.win + t.lose) / 2 : t.type === 'card' ? 4 : 0; };
    g.start();
    while (g.phase === 'playing') {
      if (g.stage === 'await_spin') {
        const p = g.current; let used = false;
        for (const c of p.hand) { if (!g.cardState(p, c).usable) continue; if (c.type === 'C01' && b() > 0.35) continue; const t = g.order.filter((id) => id !== p.id && !g.players.get(id).goaled)[0]; used = g.useCard(p.id, c.iid, t); break; }
        if (!used) { S.spins++; if (g.pending.purpose === 'move') { S.turns++; } g.doSpin(p.id, false); }
      } else if (g.stage === 'choice') {
        S.choices++;
        const q = g.prompt, p = g.players.get(q.actorId), open = g.event.options.filter((o) => !o.disabled), priv = q.priv; let key;
        if (q.name === 'fork') { key = open[rnd(2)].key; inc(S.fork, key); }
        else if (q.name === 'job') { const o = policy === 'random' ? open[rnd(3)] : soft(open, (x) => g.salaryView(p, x.key.slice(2), 0).avg, 1.5); key = o.key; inc(S.pickJob, key.slice(2)); }
        else if (q.name === 'review') { const all = open.filter((o) => !priv.some((x) => x.base === o.key)).concat(priv); S.reviewMoney.n = (S.reviewMoney.n || 0) + 1; S.reviewMoney.s = (S.reviewMoney.s || 0) + p.money; open.forEach((o) => inc(S.afford, o.key)); key = (policy === 'random' ? all[rnd(all.length)] : soft(all, (o) => (o.key === 'change' ? 0 : o.net), 2.5)).key; }
        else if (q.name === 'change') key = policy === 'random' ? open[rnd(3)].key : soft(open, (o) => (o.key === 'back' ? -99 : o.after.avg), 1.5).key;
        else if (q.name === 'training') { const o = priv[0] || open[0]; key = policy === 'random' ? open.concat(priv)[rnd(open.length + priv.length)].key : o.net + (b() - 0.5) * 6 > 0 && !o.disabled ? o.key : 'no'; }
        else if (q.name === 'house') {
          const d = q.data;
          if (d.step === 'region') {
            const can = open.filter((o) => o.key !== 'skip').concat(priv); S.houseMoney.push(p.money); if (can.length) S.canBuy++; if (p.money >= 170) S.canPremium++;
            if (!can.length || b() < 0.15) key = 'skip';
            else if (policy === 'random') key = can[rnd(can.length)].key;
            else { const prof = (o) => { const rr = o.key.slice(2); return Math.max(...def.housing.grades.map((x) => { const v = def.housing.prices[rr][x.id]; return p.money - v.purchase >= -8 ? v.resale - v.purchase - 2 * v.maintenance : -99; })); }; key = soft(can, prof, 2.5).key; }
          } else if (d.step === 'grade') { const can = open.filter((o) => o.key !== 'back').concat(priv); key = (policy === 'random' ? can[rnd(can.length)] : soft(can, (o) => o.quote.profit - (o.quote.balance < 15 ? 3 : 0), 2.5)).key; }
          else key = (priv[0] || open.find((o) => o.key === 'buy')).key;
        } else if (q.name === 'postSpin') {
          const v = q.data.value; const c = (t) => priv.find((o) => p.hand.find((x) => x.iid === o.cardIid).type === t); key = 'go';
          const now = worth(p, v); const ab = open.find((o) => o.key === 'ability');
          if (ab && now < 5) key = 'ability'; else if (c('C03') && now < -3) key = c('C03').key; else if (c('C02') && worth(p, v - 1) - now >= 5) key = c('C02').key;
        } else if (q.name === 'retryPay') key = 'retry';
        else if (q.name === 'invite') key = b() < 0.9 ? 'yes' : 'no';
        else if (q.name === 'swap') key = b() < 0.5 ? priv[rnd(priv.length)].key : 'no';
        else key = priv.length ? priv[0].key : open[0].key;
        if (!g.choose(q.actorId, false, key)) throw new Error('選択が通らない ' + q.name + ' ' + key);
        for (const x of g.players.values()) if (x.money < 0) x.wasNeg = true;
      } else if (g.stage === 'event' && !job) { S.talks++; g.ack(g.currentId, false); } else { if (g.stage === 'event') S.events++; const f = job; job = null; f(); for (const x of g.players.values()) if (x.money < 0) x.wasNeg = true; }
    }
    S.games++;
    for (const x of g.ranking) {
      const p = g.players.get(x.id), win = x.rank === 1 ? 1 : 0, wealth = p.money - p.result.bonus;
      S.n++; S.sum += p.money; S.sq += p.money * p.money; if (p.wasNeg) S.negative++; if (p.money < 0) S.negEnd++;
      if (win && p.finishOrder === 1) S.first++;
      if (win) S.seat[g.order.indexOf(p.id)]++;
      const only = !p.jobChanges; if (only) st(S.jobs, p.job, wealth, win);
      st(S.houseGain, p.house ? p.house.regionId + '/' + p.house.gradeId : 'none', wealth, win);
      p.hand.forEach((c) => { S.cards[c.type].left++; });
    }
  }
  S.houseMoney.sort((a, c) => a - c); S.moneyQ = [0.1, 0.25, 0.5, 0.75, 0.9].map((q) => S.houseMoney[Math.floor(S.houseMoney.length * q)]); S.houseMoneyN = S.houseMoney.length; delete S.houseMoney;
  return S;
}

if (!isMainThread) parentPort.postMessage(work(workerData));
else {
  const a = process.argv.slice(2), get = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; }, all = (k) => a.reduce((o, x, i) => (x === '--' + k ? o.concat(a[i + 1]) : o), []);
  const games = Number(get('games', 10000)), W = Math.min(Number(get('workers', Math.max(1, os.cpus().length - 2))), games), policies = all('policy').length ? all('policy') : ['sensible'], ps = (all('players').length ? all('players') : ['4']).map(Number);
  const merge = (x, y) => { if (typeof x === 'number') return x + y; if (Array.isArray(x)) return x.map((v, i) => v + y[i]); const o = Object.assign({}, x); for (const k in y) o[k] = k in o ? merge(o[k], y[k]) : y[k]; return o; };
  (async () => {
    const out = {};
    for (const policy of policies) for (const players of ps) {
      const per = Math.ceil(games / W), t0 = Date.now();
      const rs = await Promise.all(Array.from({ length: W }, (_, i) => new Promise((ok, ng) => { const w = new Worker(__filename, { workerData: { games: per, from: i * per, players, policy, sets: all('set') } }); w.on('message', ok); w.on('error', ng); })));
      const q = rs.reduce((m, r) => m.map((v, i) => v + r.moneyQ[i] / W), [0, 0, 0, 0, 0]);
      const S = rs.reduce(merge), names = require('../public/shared/boards/kamakura-72-v2.json').jobs.reduce((o, j) => ((o[j.id] = j.name), o), {}), pc = (x, y) => (100 * x / y).toFixed(1) + '%';
      const avg = S.sum / S.n, sd = Math.sqrt(S.sq / S.n - avg * avg);
      console.log(`\n==== ${policy} ${players}人 × ${S.games}ゲーム（${((Date.now() - t0) / 1000).toFixed(1)}秒）====`);
      console.log(`最終資産 平均${avg.toFixed(1)} 標準偏差${sd.toFixed(1)} ／ 途中で赤字 ${pc(S.negative, S.n)} 最終赤字 ${pc(S.negEnd, S.n)} ／ 1着の優勝率 ${pc(S.first, S.games)} ／ 手番順の優勝率 ${S.seat.map((x) => pc(x, S.games)).join(' ')}`);
      console.log(`1人あたり 手番${(S.turns / S.n).toFixed(1)} 選択${(S.choices / S.n).toFixed(1)} トーク${(S.talks / S.n).toFixed(1)} 自動イベント${(S.events / S.n).toFixed(1)}`);
      const J = Object.entries(S.jobs).map(([k, e]) => ({ k, n: e.n, m: e.s / e.n, sd: Math.sqrt(e.q / e.n - (e.s / e.n) ** 2), w: e.w / e.n })).sort((x, y) => y.m - x.m), jm = J.reduce((s2, x) => s2 + x.m, 0) / J.length;
      console.log('職業（着順ボーナスを除く最終資産・転職なしの人）平均' + jm.toFixed(1)); for (const x of J) console.log(`  ${x.k} ${names[x.k].padEnd(9, '　')} ${x.m.toFixed(1)} (${(x.m - jm >= 0 ? '+' : '') + (x.m - jm).toFixed(1)}) SD${x.sd.toFixed(0)} 勝率${(x.w * 100).toFixed(1)}% 候補から選択${pc(S.pickJob[x.k], S.offer[x.k])} 能力${(S.abil[x.k] || 0) && (S.abil[x.k] / x.n).toFixed(2)}`);
      console.log('見直し', Object.entries(S.review).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${pc(v, S.reviewAll)}`).join(' ／ '));
      console.log(`住宅マスでの所持金 10/25/50/75/90% = ${q.map((x) => x.toFixed(0)).join('/')} ／ 1軒でも買える ${pc(S.canBuy, S.houseMoneyN)} ／ ゆとり(170〜)が買える ${pc(S.canPremium, S.houseMoneyN)}`);
      console.log('購入', Object.entries(S.house).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${pc(v, S.houseMoneyN)}`).join(' ／ '));
      console.log('カード 配布/使用率/手元に残った率', Object.entries(S.cards).sort().map(([k, c]) => `${k} ${(c.get / S.n).toFixed(2)}枚 ${pc(c.use, c.get)} ${pc(c.left, c.get)}`).join(' ／ '));
      out[`${policy}-${players}`] = Object.assign({}, S, { avg, sd, moneyQ: q, jobTable: J });
    }
    if (get('out')) require('fs').writeFileSync(get('out'), JSON.stringify(out));
  })();
}
