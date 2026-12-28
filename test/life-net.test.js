'use strict';
/*
 * 人生ルール（第2版の72マス・ドル資産の82マス・住まいと家族の86マス）の通信テスト（実際の Socket.IO 接続。FAST で早送り）
 *   1/2/4/8/20人の同時進行、手札と本人証明の秘匿、連打、他人の操作、ホスト代理、切断と復帰、
 *   サーバー再起動からの復元、外す、リセットを確かめる。
 *   node test/life-net.test.js
 */
const { spawn } = require('child_process');
const net = require('net');
const path = require('path');
const crypto = require('crypto');
const { io } = require('socket.io-client');

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((res) => { const s = net.createServer(); s.listen(0, () => { const p = s.address().port; s.close(() => res(p)); }); });
let passed = 0, failed = 0;
const ok = (c, m) => { if (c) { passed++; console.log('  ✔ ' + m); } else { failed++; console.log('  ✘ ' + m); } return c; };
async function until(fn, ms = 6000) { const t = Date.now(); while (Date.now() - t < ms) { if (fn()) return true; await wait(15); } return false; }
const servers = new Set();
async function serve(port) {
  const p = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: Object.assign({}, process.env, { FAST: '1', PORT: String(port), STATE_SECRET: 'test-secret-for-life-net' }), stdio: ['ignore', 'pipe', 'inherit'] });
  servers.add(p);
  await new Promise((r) => p.stdout.on('data', (d) => { if (String(d).includes('起動')) r(); }));
  return p;
}
process.on('exit', () => { for (const s of servers) s.kill(); }); // 途中で失敗しても、サーバーを残さない
// light：本物のスマホと同じく、変わった分だけを受け取って組み立てる（部品の正しさは wire.test.js で確かめる）
const { apply } = require('../public/shared/delta.js');
const connect = (url, light) => new Promise((r, j) => { const s = io(url, { transports: ['websocket'], forceNew: true, reconnection: false, auth: light ? { delta: 1 } : {} });
  if (light) for (const ch of ['state', 'me']) { let have = null; s.on(ch + '+', (m) => { if (!('f' in m) && (!have || have.s !== m.b)) { s.emit('sync'); return; } have = { s: m.s, v: 'f' in m ? m.f : apply(have.v, m.p) }; for (const f of s.listeners(ch)) f(have.v); }); }
  s.once('connect', () => r(s)); s.once('connect_error', j); });
const ask = (s, ev, d) => new Promise((r) => s.emit(ev, d, r));

class Room {
  constructor(url, board = 'kamakura-86-v4') { this.url = url; this.board = board; this.players = []; this.leaks = new Set(); this.states = 0; this.tiles = new Set(); this.kinds = new Set(); this.cardsUsed = 0; }
  async host(attach) {
    this.h = await connect(this.url);
    this.h.on('state', (s) => { this.state = s; this.look(s, this.h, '大画面'); });
    this.h.on('host:vault', (v) => { this.vault = v; });
    this.h.on('me', () => this.leaks.add('大画面に手札が届いた'));
    const r = await ask(this.h, attach ? 'host:attach' : 'host:create', attach || { board: this.board });
    if (r.hostKey) this.key = r.hostKey;
    this.code = r.code;
    return r;
  }
  async join(name, pid) {
    const p = { name, pid: pid || crypto.randomBytes(12).toString('hex'), me: null };
    await this.link(p);
    this.players.push(p);
    return p;
  }
  async link(p) {
    p.s = await connect(this.url, this.light && this.players.length > 1); // 最初の2人は、全体を受け取る古い画面のまま
    p.s.on('state', (s) => { p.state = s; this.look(s, p.s, p.name); if (this.auto) this.play(p, s); });
    p.s.on('me', (m) => { if (p.id && m.playerId !== p.id) this.leaks.add(p.name + ' に他人の手札が届いた'); p.me = m; if (this.auto && p.state) this.play(p, p.state); });
    p.s.on('kicked', () => { p.kicked = true; });
    const r = await ask(p.s, 'player:join', { code: this.code, pid: p.pid, name: p.name });
    p.res = r; p.id = r.playerId;
    return r;
  }
  // 公開される状態に、本人証明(pid)や手札の中身が混ざっていないか
  look(s, _sock, who) {
    this.states++;
    const t = JSON.stringify(s), hands = this.players.map((p) => ((p.me && p.me.hand) || []).map((c) => c.iid).join()).join('|');
    if (t === this.sameT && hands === this.sameHands) return; // 直前の人に届いたものと、1文字も違わず、手札も同じなら調べ終えている
    this.sameT = t; this.sameHands = hands;
    for (const p of this.players) {
      if (t.includes(p.pid)) this.leaks.add(who + ' に本人証明が見えた');
      for (const c of (p.me && p.me.hand) || []) if (t.includes('"' + c.iid + '"')) this.leaks.add(who + ' に手札の番号が見えた');
    }
    for (const q of s.players) { this.tiles.add(q.tileId); if (q.hand || q.jobCandidates || q.pendingCard) this.leaks.add('公開状態に手札'); for (const k of ['treasures', 'insurance', 'stock', 'debts', 'notes', 'pid']) if (q[k] !== undefined) this.leaks.add('公開状態に資産 ' + k); }
    if (this.board !== 'kamakura-72-v2') for (const q of s.players) if (Object.keys(q.assets).join() !== 'cash') this.leaks.add('公開状態に資産の内訳');
    if (s.treasureStock) this.leaks.add('公開状態にお宝の残り');
    if (s.event) this.kinds.add(s.event.kind);
  }
  play(p, s) {
    const ev = s.event, k = [s.turnId, s.stage, s.askId, ev && ev.id, ev && ev.detail && ev.detail.step].join();
    if (s.phase !== 'playing' || p.last === k) return;
    if (s.stage === 'await_spin' && s.currentId === p.id) {
      if (!p.me || p.me.turnId !== s.turnId) return; // 手札が届いてから動く
      const c = p.me.hand.find((x) => x.usable && !x.inPrompt);
      if (c && p.cardTurn !== s.turnId) {
        p.cardTurn = s.turnId; this.cardsUsed++;
        const q = s.players.find((x) => x.id !== p.id && !x.goaled && x.connected);
        p.s.emit('player:card', { iid: c.iid, target: q && q.id });
        setTimeout(() => { if (p.state.stage === 'await_spin' && p.state.askId === s.askId) p.s.emit('player:spin', { askId: s.askId }); }, 60);
        return;
      }
      p.last = k; p.s.emit('player:spin', { askId: s.askId });
    } else if (s.stage === 'event' && ev.actorId === p.id) { p.last = k; p.s.emit('player:ack', { eventId: ev.id }); } else if (s.stage === 'choice' && ev.actorId === p.id) {
      if (!p.me || p.me.eventId !== ev.id) return;
      const priv = p.me.options;
      const all = ev.options.concat(priv).filter((o) => !o.disabled && o.key !== 'back' && !/^[cu]:/.test(o.key)); // 色や建物を選ぶだけの操作は、画面が進まないので選ばない
      if (!all.length) return;
      p.last = k; p.s.emit('player:choose', { key: all[Math.floor(Math.random() * all.length)].key, eventId: ev.id });
    }
  }
  run() { this.auto = true; for (const p of this.players) if (p.state) this.play(p, p.state); }
  close() { this.auto = false; for (const p of this.players) p.s.close(); this.h.close(); }
}

const sum = (r) => r.cash + r.sale + (r.treasure || 0) + (r.stock || 0) + r.bonus - (r.debt || 0);
async function full(url, n, board) {
  const r = new Room(url, board); r.light = n > 8; const tag = board ? `（${board.slice(9, 11)}マス）` : '';
  await r.host();
  for (let i = 0; i < n; i++) await r.join('人' + (i + 1));
  if (n === 20) { const x = await r.join('21人目'); ok(!x.res.ok, '20人の部屋に21人目は入れない'); r.players.pop(); x.s.close(); }
  r.h.emit('host:start');
  await until(() => r.state && r.state.phase === 'playing');
  r.run();
  // 長さは人数に比例する（20人は約340手番）ので、全体の秒数ではなく「10秒間、何も進まない」で止まったと判断する
  let mark = '', at = Date.now(); const stuck = () => { const s = r.state, k = [s.turnId, s.stage, s.askId, s.event && s.event.id, s.motion && s.motion.cursor].join(); if (k !== mark) { mark = k; at = Date.now(); } return Date.now() - at > 10000; };
  await until(() => r.state.phase === 'over' || stuck(), 120000); const end = r.state.phase === 'over';
  const s = r.state;
  ok(end && s.ranking.length === n && s.players.every((p) => p.goaled), `${n}人${tag}：最後まで進み、全員がゴールして順位が出る`);
  if (!end) console.log('    止まった場面', JSON.stringify({ stage: s.stage, ev: s.event, cur: s.currentId }).slice(0, 500));
  ok(!r.leaks.size, `${n}人：公開状態 ${r.states} 件に、手札や本人証明が混ざらない ${[...r.leaks].join('・')}`);
  const homes = (p) => (p.properties ? Object.values(p.properties).filter(Boolean).map((x) => Object.assign({ plotId: x.id }, x)) : p.house ? [p.house] : []), plots = s.players.flatMap((p) => homes(p).map((x) => x.plotId));
  if (s.players[0].properties) ok(s.players.every((p) => (p.result.sales || []).reduce((q, x) => q + x.value, 0) === p.result.sale && homes(p).every((x) => x.appraisal)), `${n}人：物件ごとに査定され、売却額の合計が精算と一致する`);
  ok(new Set(plots).size === plots.length && s.players.every((p) => homes(p).every((x) => x.sold)), `${n}人${tag}：住まい ${plots.length} 件の区画が重ならず、ゴールで売却済みになる`);
  ok(s.players.every((p) => p.money >= 0 && p.result && sum(p.result) === p.result.total && p.result.total === p.money), `${n}人${tag}：精算の内訳が最終金額と一致する`);
  // リセットすると全員残ったまま受付に戻る
  r.auto = false;
  r.h.emit('host:reset');
  ok(await until(() => r.state.phase === 'lobby' && r.state.players.length === n && r.state.players.every((p) => !p.job && !p.house && !(p.properties && (p.properties.primary || p.properties.villa)) && !(p.family && p.family.kids) && p.handCount === 0)), `${n}人：もう一度あそぶと、全員残して最初に戻る`);
  r.close();
  return r;
}

// 連打・他人の操作・古い番号
async function rapid(url) {
  const r = new Room(url);
  await r.host();
  const a = await r.join('連打'), b = await r.join('よこどり');
  r.h.emit('host:start');
  await until(() => r.state.phase === 'playing' && r.state.stage === 'await_spin');
  const why = []; let bad = 0, spins = 0, lastSpin = null, turns = 0;
  r.h.on('state', (s) => { if (s.spin && s.spin.id !== lastSpin) { lastSpin = s.spin.id; spins++; } });
  const t0 = Date.now(); let lastTurn = null;
  while (r.state.phase === 'playing' && Date.now() - t0 < 25000) {
    const s = r.state, me = s.currentId === a.id ? a : b, other = me === a ? b : a, ev = s.event;
    if (s.turnId !== lastTurn) { lastTurn = s.turnId; turns++; }
    const act = ev ? (ev.actorId === a.id ? a : b) : me, oth = act === a ? b : a;
    const before = JSON.stringify([s.stage, s.askId, ev && ev.id, s.turnId]);
    if (s.stage === 'await_spin') { for (let i = 0; i < 3; i++) other.s.emit('player:spin', { askId: s.askId }); await wait(6); if (JSON.stringify([r.state.stage, r.state.askId, r.state.event && r.state.event.id, r.state.turnId]) !== before) { bad++; why.push(before + '→' + JSON.stringify([r.state.stage, r.state.askId, r.state.event && [r.state.event.id, r.state.event.kind], r.state.turnId, r.state.pending]) + ' 手番=' + (me === a ? 'a' : 'b') + ' 抽選者=' + (r.state.spin && r.state.spin.playerId === a.id ? 'a' : 'b')); } for (let i = 0; i < 6; i++) me.s.emit('player:spin', { askId: s.askId }); } else if (s.stage === 'event' && !ev.autoMs) { for (let i = 0; i < 6; i++) act.s.emit('player:ack', { eventId: ev.id }); } else if (s.stage === 'choice') {
      const o = ev.options.filter((x) => !x.disabled && x.key !== 'back'), pick = o.find((x) => /^(r:|g:|buy)/.test(x.key)) || o[0];
      oth.s.emit('player:choose', { key: pick.key, eventId: ev.id }); act.s.emit('player:choose', { key: pick.key, eventId: ev.id - 1 });
      await wait(6); if (r.state.stage === 'choice' && r.state.event.id !== ev.id && !ev.timeoutMs) { bad++; why.push('選択 ' + ev.kind + ' ' + pick.key + '→' + r.state.event.kind); }
      for (let i = 0; i < 6; i++) act.s.emit('player:choose', { key: pick.key, eventId: ev.id });
    }
    // 正規の操作が反映されるまで待つ（遅れて届いた反映を、次の「他人の操作」のせいにしない）
    await until(() => r.state.phase !== 'playing' || JSON.stringify([r.state.stage, r.state.askId, r.state.event && r.state.event.id, r.state.turnId, r.state.event && r.state.event.detail && r.state.event.detail.step]) !== JSON.stringify([s.stage, s.askId, ev && ev.id, s.turnId, ev && ev.detail && ev.detail.step]), 1500);
    await wait(10);
  }
  ok(r.state.phase === 'over', '6連打しながらでも最後まで進む');
  ok(bad === 0, '他人のスマホや古い番号からの操作では進まない ' + why.join(' / '));
  ok(r.state.players.every((p) => p.result && sum(p.result) === p.money && p.money >= 0), `連打してもお金が二重に動かない（${turns}番・抽選${spins}回）`);
  r.close();
}

// 切断した人の番をホストが代わりに進める・復帰・外す
async function proxy(url) {
  const r = new Room(url);
  await r.host();
  const a = await r.join('のこる'), b = await r.join('きえる'), c = await r.join('はずす');
  r.h.emit('host:start');
  await until(() => r.state.phase === 'playing' && c.me && c.me.hand);
  const hand = b.me.hand.map((x) => x.iid);
  b.s.close();
  ok(await until(() => r.state.players.find((p) => p.id === b.id).connected === false), '切断が全員に伝わる');
  let k = '';
  const byHost = () => {
    const s = r.state, ev = s.event, key = [s.turnId, s.stage, s.askId, ev && ev.id, ev && ev.detail && ev.detail.step].join();
    if (s.phase !== 'playing' || k === key) return; k = key;
    if (s.stage === 'await_spin') r.h.emit('host:spin', { askId: s.askId });
    else if (s.stage === 'event') r.h.emit('host:next', { eventId: ev.id });
    else if (s.stage === 'choice') r.h.emit('host:choose', { key: ev.options.filter((o) => !o.disabled && o.key !== 'back' && !/^[cu]:/.test(o.key))[0].key, eventId: ev.id });
  };
  r.h.on('state', byHost); byHost();
  await until(() => r.state.players.find((p) => p.id === b.id).progress > 0, 8000);
  ok(r.state.players.find((p) => p.id === b.id).progress > 0, 'いない人の番も大画面から進められる');
  await r.link(b);
  ok(b.res.ok && b.res.rejoined && b.id === b.res.playerId && await until(() => b.me && b.me.playerId === b.id), '戻ってきた人は同じ参加者として続けられる');
  const now = b.me.hand.map((x) => x.iid);
  ok(hand.length > 0 && hand.every((x) => now.includes(x)), `戻った人に、切断前の手札（${hand.length}枚）が届く`);
  r.h.emit('host:kick', { pid: c.id, away: true }); await wait(300);
  ok(!c.kicked && r.state.players.length === 3, '帰った人を外す操作では、つながっている人は外れない');
  r.h.emit('host:kick', { pid: c.id });
  ok(await until(() => c.kicked && r.state.players.length === 2), '大画面から外すと、その人だけがいなくなる');
  ok(await until(() => r.state.phase === 'over', 25000), '残りの人で最後まで進む');
  ok(!r.leaks.size, '代理・復帰のあいだも手札が漏れない');
  r.close();
}

// サーバー再起動：預けた控えから、手札・仕事・家・お金・効果まで戻る
async function restart(board) {
  const port = await freePort(), url = `http://localhost:${port}`;
  let srv = await serve(port);
  const r = new Room(url, board);
  await r.host();
  for (const n of ['一', '二', '三']) await r.join(n);
  r.h.emit('host:start');
  await until(() => r.state.phase === 'playing');
  r.run();
  await until(() => r.state.players.some((p) => (p.properties ? p.properties.primary && !p.properties.primary.sold && r.state.players.some((q) => q.family.relationship !== 'single') : p.house && !p.house.sold)), 20000);
  r.auto = false;
  await wait(150);
  await until(() => ['await_spin', 'choice'].includes(r.state.stage), 3000);
  await wait(120);
  const pick = (s) => JSON.stringify(s.players.map((p) => [p.id, p.money, p.tileId, p.job && p.job.id, p.career && p.career.stage, p.house, p.properties, p.family, p.arrival, p.handCount, p.goaled]));
  const before = pick(r.state), own = (p) => JSON.stringify([p.me.hand.map((c) => c.iid), p.me.assets && Object.assign({}, p.me.assets)]), hands = r.players.map(own), snap = r.state, vault = r.vault, old = r.state.stage;
  srv.kill(); await wait(200);
  srv = await serve(port);
  const early = await connect(url);
  ok((await ask(early, 'player:join', { code: r.code, pid: r.players[0].pid, name: '一' })).reason === 'no_room', '大画面が戻る前は「待つ」合図が返る');
  early.close();
  const res = await r.host({ code: r.code, hostKey: r.key, snapshot: snap, vault, board });
  ok(res.ok && res.restored, '再起動後、大画面が同じコードの部屋を戻す');
  for (const p of r.players) { p.me = null; p.last = null; await r.link(p); }
  await until(() => r.players.every((p) => p.me) && r.state);
  ok(pick(r.state) === before, `お金・位置・仕事・家・手札の枚数が再起動の前と同じ（${old}→${r.state.stage}）`);
  ok(r.players.every((p, i) => own(p) === hands[i]), '手札・保険・お宝・株・手形の中身も本人だけに戻る');
  r.run();
  ok(await until(() => r.state.phase === 'over', 30000), '復元した部屋を最後まで遊べる');
  ok(!r.leaks.size, '復元のあとも手札が漏れない');
  // 控えを書き換えても受け付けない
  const h2 = await connect(url), code2 = r.code === 'ABCD' ? 'ABCE' : 'ABCD';
  const forged = await ask(h2, 'host:attach', { code: code2, hostKey: crypto.randomBytes(16).toString('hex'), snapshot: null, vault, board });
  ok(forged.ok && forged.code === code2, '別の部屋の控えを渡しても壊れない（新しい部屋として始まる）');
  h2.close(); r.close(); srv.kill();
}

(async () => {
  const kill = setTimeout(() => { console.log('時間切れ'); for (const s of servers) s.kill(); process.exit(1); }, 150000);
  const port = await freePort(), url = `http://localhost:${port}`;
  await serve(port);
  if (process.env.RAPID) { // 連打の検査だけを何部屋も回す（たまにしか起きない問題を探す用）
    for (let i = 0; i < Number(process.env.RAPID); i += 10) await Promise.all(Array.from({ length: 10 }, () => rapid(url)));
    for (const s of servers) s.kill();
    console.log(`${passed} 件合格・${failed} 件失敗`); process.exit(failed ? 1 : 0);
  }
  const rs = (await Promise.all([full(url, 1), full(url, 2), full(url, 4), full(url, 8), full(url, 20), full(url, 4), full(url, 2, 'kamakura-72-v2'), full(url, 4, 'kamakura-72-v2'), full(url, 2, 'kamakura-82-v3'), full(url, 4, 'kamakura-82-v3'), rapid(url), proxy(url), restart('kamakura-86-v4'), restart('kamakura-82-v3'), restart('kamakura-72-v2')])).filter(Boolean);
  const tiles = new Set(rs.flatMap((r) => [...r.tiles])), all = Object.keys(require('../public/shared/boards/kamakura-86-v4.json').tiles.reduce((o, t) => (o[t.id] = 1, o), {}));
  console.log('  通ったマス ' + tiles.size + '/' + all.length + '、カード使用 ' + rs.reduce((n, r) => n + r.cardsUsed, 0) + ' 枚、場面 ' + [...new Set(rs.flatMap((r) => [...r.kinds]))].join('・'));
  ok(all.every((id) => tiles.has(id)), '分岐の両方を含む全マスを通った ' + all.filter((id) => !tiles.has(id)).join());
  for (const s of servers) s.kill();
  clearTimeout(kill);
  console.log(failed ? `✘ ${failed} 件失敗・${passed} 件合格` : `${passed} 件合格`);
  process.exit(failed ? 1 : 0);
})();
