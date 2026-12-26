'use strict';
/*
 * 86マス版（住まいの査定・別荘・家族）のバランス検証。本物のゲーム処理を、シード固定で大量に対戦させる。
 *   node tools/balance.js [--games 10000] [--players 4 --players 8] [--table mixed --table both] [--set estate.listings.coast.purchase=15000] [--out 結果.json]
 *   table … mixed：1人ずつ作戦を割り当てる（作戦どうしの強さを比べる） ／ 作戦名：全員が同じ作戦（在庫の取り合いを見る）
 *   作戦 … home 自宅だけ ／ villa 別荘だけ ／ both 両方 ／ cash 何も買わない ／ stock 株だけ ／ random すべて同じ確率で選ぶ
 * 作戦は人の代わりをする簡単な決まりで、人が実際にどう選ぶかを示すものではない。
 */
const os = require('os');
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const PLANS = ['home', 'villa', 'both', 'cash', 'stock', 'random'];
function rngOf(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function work({ games, from, players, table, sets }) {
  const { loadBoards, GraphBoard } = require('../src/game/graphBoard.js'), { EstateGame } = require('../src/game/estateGame.js');
  const def = JSON.parse(JSON.stringify(loadBoards().get('kamakura-86-v4').def));
  for (const s of sets) { const [k, v] = s.split('='), ks = k.split('.'); let o = def; for (const x of ks.slice(0, -1)) o = Array.isArray(o) && isNaN(x) ? o.find((y) => y.id === x) : o[x]; o[ks[ks.length - 1]] = JSON.parse(v); }
  const board = new GraphBoard(def), H = def.housing, S = { games: 0, turns: 0, spins: 0, choices: 0, apps: 0, secs: 0, flips: 0, winFlips: 0, gap: [], money47: [], money56: [], all: [], plan: {}, prop: {}, why: {}, both: 0, canBoth: 0, soldGame: 0, loans: 0, loanN: 0, maint: 0, fees: 0, acc: 0, n: 0, first: 0, kids: 0, married: 0, bad: 0 };
  const inc = (o, k, v = 1) => { o[k] = (o[k] || 0) + v; };
  for (let i = 0; i < games; i++) {
    const r = rngOf((from + i) * 7919 + players), b = rngOf((from + i) * 104729 + 13), g = new EstateGame('SIM', board, null), rnd = (n) => Math.floor(b() * n);
    g.rng = (m) => 1 + Math.floor(r() * m); g.emit = () => {}; g.testSpin = null;
    let job = null; g.later = (ms, fn) => { g.clearTimer(); job = fn; fn.ms = ms; }; const ct = g.clearTimer; g.clearTimer = function () { ct.call(g); job = null; };
    let sold = false;
    for (let k = 0; k < players; k++) { const id = 'player' + k; g.addPlayer(id, 'P' + k); const p = g.players.get(id); p.connected = true; p.plan = table === 'mixed' ? PLANS[(k + i) % PLANS.length] : table; }
    g.onHouse = (p, h, slot, why) => { if (why) { inc(S.why, why); if (why === 'soldout') sold = true; } };
    g.onDebt = (p, what, n) => { if (what === 'loan') { S.loanN += n; p.sLoan = 1; } };
    g.onInsure = (p, x) => { if (x) S.fees += x.premium; };
    g.onAccident = (p, x, hit) => { if (hit) S.acc++; };
    g.start();
    const live = (o) => !o.disabled, cheap = (l) => l.slice().sort((x, y) => x.purchase - y.purchase)[0];
    while (g.phase === 'playing') {
      if (g.stage === 'await_spin') { if (g.pending.purpose === 'move') S.turns++; else if (g.pending.purpose === 'appraisal') S.apps++; S.spins++; g.doSpin(g.current.id, false); }
      else if (g.stage === 'choice') {
        S.choices++;
        const q = g.prompt, p = g.players.get(q.actorId), open = g.event.options.filter(live), priv = (q.priv || []).filter(live), all = open.concat(priv), P = p.plan, any = () => all[rnd(all.length)].key, d = q.data || {}; let key;
        if (P === 'random' && q.name !== 'swap') { const l = all.filter((o) => o.key !== 'back' && !/^(c:|u:)/.test(o.key)); key = l.length ? l[rnd(l.length)].key : any(); if (q.name === 'house' && d.step === 'kind') S.money47.push(p.money); if (q.name === 'villa' && d.step === 'list') S.money56.push(p.money); }
        else if (q.name === 'house') {
          const want = P === 'home' || P === 'both', buy = priv.find((o) => /^buy/.test(o.key)) || open.find((o) => o.key === 'buy');
          const terms = [...H.regions.flatMap((x) => H.grades.map((y) => Object.assign({ r: x.id, g: y.id }, H.prices[x.id][y.id])))].filter((t) => t.purchase <= p.money - (P === 'both' ? 0 : 0) && g.freePlot(t.r));
          const net = (t) => (t.base || t.resale) - t.purchase - 2 * t.maintenance;
          if (d.step === 'kind') {
            S.money47.push(p.money); const best = P === 'both' ? cheap(terms) : terms.sort((x, y) => net(y) - net(x))[0], condo = open.find((o) => o.key === 'k:condo');
            p.want = best; key = !want ? 'skip' : condo && (!best || b() < 1 / 3) ? 'k:condo' : best ? 'k:house' : 'skip';
          } else if (d.step === 'region') key = 'r:' + p.want.r; else if (d.step === 'grade') key = 'g:' + p.want.g; else key = buy.key;
        } else if (q.name === 'villa') {
          if (d.step === 'list') { S.money56.push(p.money); const l = all.filter((o) => o.key !== 'skip'); key = (P === 'villa' || P === 'both') && l.length ? l[rnd(l.length)].key : 'skip'; } else key = (priv.find((o) => /^buy/.test(o.key)) || open.find((o) => o.key === 'buy')).key;
        } else if (q.name === 'stock') { const by = priv.find((o) => o.key === 'buy'), sl = priv.find((o) => o.key === 'sell'); key = P === 'stock' && by ? 'buy' : P === 'stock' && sl && g.market.price >= 1500 ? 'sell' : 'no'; }
        else if (q.name === 'insurance') { const l = priv.filter((o) => o.key !== 'no'); key = l.length && p.money > 2500 && b() < 0.7 ? l[l.length - 1].key : 'no'; }
        else if (q.name === 'job') key = open[rnd(open.length)].key;
        else if (q.name === 'training') key = 'no';
        else if (q.name === 'postSpin') key = 'go';
        else if (q.name === 'swap') key = b() < 0.5 ? priv[rnd(priv.length)].key : 'no';
        else if (q.name === 'family') key = b() < 0.7 ? 'yes' : 'no';
        else if (q.name === 'review' || q.name === 'change') { const l = open.filter((o) => o.key !== 'back'); key = l[rnd(l.length)].key; }
        else key = priv.length ? priv[0].key : open[rnd(open.length)].key;
        if (!g.choose(q.actorId, false, key)) throw new Error('選択が通らない ' + q.name + ' ' + d.step + ' ' + key + ' / ' + all.map((o) => o.key));
      } else if (g.stage === 'event' && !job) { S.talks = (S.talks || 0) + 1; g.ack(g.currentId, false); } else { const f = job; job = null; S.secs += f.ms / 1000; f(); }
    }
    S.games++; if (sold) S.soldGame++;
    const L = [...g.players.values()], end = L.map((p) => p.money), base = L.map((p) => p.money - p.result.sales.reduce((s, x) => s + x.value - x.base, 0));
    for (let x = 0; x < L.length; x++) for (let y = x + 1; y < L.length; y++) { S.pairs = (S.pairs || 0) + 1; if ((end[x] - end[y]) * (base[x] - base[y]) < 0) S.flips++; }
    if (L.length > 1) { S.gap.push(Math.max(...end) - Math.min(...end)); if (end.indexOf(Math.max(...end)) !== base.indexOf(Math.max(...base))) S.winFlips++; }
    for (const p of L) {
      const w = p.result, rank = g.ranking.find((x) => x.id === p.id).rank, e = S.plan[p.plan] = S.plan[p.plan] || { n: 0, win: 0, m: [], ns: 0 };
      if (w.cash + w.sale + w.treasure + w.stock + w.bonus - w.debt !== p.money || w.sales.reduce((s, x) => s + x.value, 0) !== w.sale) S.bad++;
      S.n++; e.n++; e.win += rank === 1 ? 1 : 0; e.m.push(p.money - w.bonus); S.all.push(p.money); if (rank === 1 && p.finishOrder === 1) S.first++;
      if (p.sLoan) S.loans++; const A = p.properties.primary, V = p.properties.villa; if (A && V) S.both++; S.kids += p.family.kids ? 1 : 0; S.married += p.family.relationship === 'married' ? 1 : 0;
      for (const x of [A, V]) if (x) { const k = x.type === 'villa' ? x.id.split('-')[0] : x.type === 'condo' ? 'condo' : x.regionId + '/' + x.gradeId, o = S.prop[k] = S.prop[k] || { n: 0, gain: 0, q: 0 }, v = x.appraisal.value - x.pricePaid - x.maintenance * (x.slot === 'villa' ? 1 : 2); o.n++; o.gain += v; o.q += v * v; S.maint += x.maintenance * (x.slot === 'villa' ? 1 : 2); }
    }
  }
  return S;
}

if (!isMainThread) parentPort.postMessage(work(workerData));
else {
  const a = process.argv.slice(2), all = (k) => a.reduce((o, x, i) => (x === '--' + k ? o.concat(a[i + 1]) : o), []), get = (k, d) => all(k)[0] || d;
  const games = Number(get('games', 10000)), W = Math.max(1, Math.min(6, os.cpus().length - 2)), ps = (all('players').length ? all('players') : ['1', '2', '4', '8']).map(Number), tables = all('table').length ? all('table') : ['mixed', 'both'];
  const merge = (x, y) => { if (typeof x === 'number') return x + y; if (Array.isArray(x)) return x.concat(y); const o = Object.assign({}, x); for (const k in y) o[k] = k in o ? merge(o[k], y[k]) : y[k]; return o; };
  const M = (x) => (x < 0 ? '−$' : '$') + Math.round(Math.abs(x)).toLocaleString('en-US'), pc = (x, y) => (y ? 100 * x / y : 0).toFixed(1) + '%', Q = (l, qs) => { l.sort((x, y) => x - y); return qs.map((q) => l[Math.min(l.length - 1, Math.floor(l.length * q))]); }, avg = (l) => l.reduce((s, x) => s + x, 0) / l.length;
  const NAME = { home: '自宅だけ', villa: '別荘だけ', both: '両方', cash: '買わない', stock: '株だけ', random: 'おまかせ' };
  (async () => {
    const out = {};
    for (const table of tables) for (const players of ps) {
      const per = Math.ceil(games / W), t0 = Date.now();
      const S = (await Promise.all(Array.from({ length: W }, (_, i) => new Promise((ok, ng) => { const w = new Worker(__filename, { workerData: { games: per, from: i * per, players, table, sets: all('set') } }); w.on('message', ok); w.on('error', ng); })))).reduce(merge);
      const q = Q(S.all, [0.05, 0.25, 0.5, 0.75, 0.95]), rows = PLANS.filter((k) => S.plan[k]).map((k) => { const e = S.plan[k], z = Q(e.m, [0.1, 0.5, 0.9]); return { k, mean: avg(e.m), q: z, win: e.win / e.n }; });
      console.log(`\n==== ${table === 'mixed' ? '作戦まぜこぜ' : '全員「' + NAME[table] + '」'}・${players}人 × ${S.games}ゲーム（${((Date.now() - t0) / 1000).toFixed(1)}秒）====`);
      console.log(`最終資産 平均${M(avg(S.all))} 5/25/50/75/95%＝${q.map(M).join(' / ')} ／ 1位と最下位の差（中央）${S.gap.length ? M(Q(S.gap, [0.5])[0]) : '—'} ／ 精算の不一致 ${S.bad}件`);
      console.log(`査定で入れ替わった順位（2人の組）${pc(S.flips, S.pairs)} 優勝が変わった ${pc(S.winFlips, S.games)} ／ 1着の優勝 ${pc(S.first, S.games)} ／ 借りた人 ${pc(S.loans, S.n)}（平均${(S.loanN / S.n).toFixed(2)}枚）`);
      console.log(`所持金 自宅のマス 25/50/75%＝${Q(S.money47, [0.25, 0.5, 0.75]).map(M).join('/')} 別荘のマス（買える人）＝${S.money56.length ? Q(S.money56, [0.25, 0.5, 0.75]).map(M).join('/') : '—'} ／ 別荘でお金不足 ${pc(S.why.poor || 0, S.n)} 売り切れ ${pc(S.why.soldout || 0, S.n)} 売り切れのあったゲーム ${pc(S.soldGame, S.games)} ／ 2件持ち ${pc(S.both, S.n)}`);
      console.log('物件', Object.entries(S.prop).sort((x, y) => y[1].n - x[1].n).map(([k, o]) => `${k} 購入${pc(o.n, S.n)} 損益${M(o.gain / o.n)}±${Math.round(Math.sqrt(o.q / o.n - (o.gain / o.n) ** 2))}`).join(' ／ '));
      console.log('作戦', rows.map((x) => `${NAME[x.k]} 平均${M(x.mean)}（10/50/90%＝${x.q.map(M).join('/')}）勝率${(x.win * 100).toFixed(1)}%`).join(' ／ '));
      console.log(`1人あたり 手番${(S.turns / S.n).toFixed(1)} 選択${(S.choices / S.n).toFixed(1)} 査定${(S.apps / S.n).toFixed(2)} 点検費${M(S.maint / S.n)} 保険料${M(S.fees / S.n)} 事故${(S.acc / S.n).toFixed(2)}件 ／ 結婚 ${pc(S.married, S.n)} 子ども ${pc(S.kids, S.n)} ／ 時間の目安 ${((S.secs + S.spins * 2 + S.choices * 6 + S.talks * 15) / S.games / 60).toFixed(0)}分`);
      out[`${table}-${players}`] = { q, mean: avg(S.all), rows, prop: S.prop, flips: S.flips / S.pairs, winFlips: S.winFlips / S.games, games: S.games };
    }
    if (get('out')) require('fs').writeFileSync(get('out'), JSON.stringify(out));
  })();
}
