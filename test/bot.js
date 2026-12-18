'use strict';
/*
 * ボット3人で1ゲームを最後まで通すテスト
 *   node test/bot.js              … FAST=1 でサーバーを起動してテスト
 *   URL=http://localhost:3000 node test/bot.js … 起動済みのサーバーでテスト
 */
const { spawn } = require('child_process');
const path = require('path');
const { io } = require('socket.io-client');

// 本番サーバー（URL指定）では演出が通常速度なので長めに待つ
const TIMEOUT_MS = process.env.URL ? 20 * 60 * 1000 : 180000;
let server = null;

function fail(msg) {
  console.error('❌ ' + msg);
  if (server) server.kill();
  process.exit(1);
}
function assert(cond, msg) { if (!cond) fail(msg); else console.log('  ✔ ' + msg); }
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// 条件が満たされるまで待つ（ネット越しでも遅延に左右されないように）
async function until(fn, ms = 8000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { try { if (fn()) return true; } catch (e) { /* まだ */ } await wait(50); }
  return false;
}
const emitAck = (s, ev, data) => new Promise((r) => s.emit(ev, data, r));

function startServer(port) {
  if (process.env.URL) return Promise.resolve(process.env.URL);
  port = port || 4100 + Math.floor(Math.random() * 500);
  return new Promise((resolve, reject) => {
    server = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
      env: Object.assign({}, process.env, { FAST: '1', PORT: String(port) }),
      stdio: ['ignore', 'pipe', 'inherit']
    });
    server.stdout.on('data', (d) => { if (String(d).includes('起動')) resolve(`http://localhost:${port}`); });
    server.on('exit', (c) => reject(new Error('server exited ' + c)));
  });
}

function connect(url, reconnection) {
  return new Promise((resolve, reject) => {
    const s = io(url, { transports: ['websocket'], forceNew: true, reconnection: !!reconnection, reconnectionDelay: 200, reconnectionDelayMax: 500 });
    s.once('connect', () => resolve(s));
    s.once('connect_error', reject);
  });
}

async function main() {
  const url = await startServer();
  console.log('サーバー: ' + url);
  const timer = setTimeout(() => fail('タイムアウト'), TIMEOUT_MS);

  // HTTP エンドポイント
  const qr = await fetch(url + '/qr.svg?u=' + encodeURIComponent('http://example.com/play?room=ABCD'));
  assert(qr.ok && (await qr.text()).includes('<svg'), 'QRコードがSVGで返る');
  const bad = await fetch(url + '/qr.svg?u=' + encodeURIComponent('javascript:alert(1)'));
  assert(bad.status === 400, 'http(s)以外のURLは拒否される');
  const info = await (await fetch(url + '/api/info')).json();
  assert(Array.isArray(info.ips), '/api/info がIP一覧を返す');

  // ホスト
  const host = await connect(url);
  let hostState = null;
  host.on('state', (st) => { hostState = st; });
  const created = await emitAck(host, 'host:create', {});
  assert(created.ok && /^[A-HJ-NP-Z]{4}$/.test(created.code), `ルーム作成 (${created.code})`);
  const code = created.code;

  // ホストの再接続
  const host2 = await connect(url);
  const att = await emitAck(host2, 'host:attach', { code, hostKey: created.hostKey });
  assert(att.ok, 'hostKey で同じルームに戻れる');
  const att2 = await emitAck(host2, 'host:attach', { code, hostKey: 'wrong' });
  assert(!att2.ok, '違う hostKey は拒否される');
  host2.close();

  // ボット
  const names = ['たろう', 'はなこ', 'じろう'];
  const bots = [];
  for (let i = 0; i < 3; i++) {
    const s = await connect(url);
    const pid = 'botpid' + i + Math.random().toString(36).slice(2, 8);
    const res = await emitAck(s, 'player:join', { code, pid, name: names[i] });
    assert(res.ok, `${names[i]} が参加`);
    bots.push({ s, pid, name: names[i], state: null });
  }
  const bad1 = await emitAck(bots[0].s, 'player:join', { code: 'ZZZZ', pid: bots[0].pid, name: 'x' });
  assert(!bad1.ok, '存在しないルームには参加できない');
  const longName = await connect(url);
  const ln = await emitAck(longName, 'player:join', { code, pid: 'longname01', name: 'あいうえおかきくけこさしすせそ' });
  assert(ln.ok && ln.name.length === 12, '名前は12文字に切り詰められる');
  host.emit('host:kick', { pid: 'longname01' });
  longName.close();
  assert(await until(() => hostState.players.length === 3), 'ホストが参加者を外せる');

  // 同じIDで再参加（スリープ・リロードの想定）
  bots[1].s.close();
  assert(await until(() => hostState.players.find((p) => p.id === bots[1].pid).connected === false), '切断したプレイヤーはオフライン表示');
  bots[1].s = await connect(url);
  const re = await emitAck(bots[1].s, 'player:join', { code, pid: bots[1].pid, name: '' });
  assert(re.ok && re.rejoined && re.name === 'はなこ', '同じIDで再参加できる（名前も復元）');
  assert(await until(() => hostState.players.length === 3 && hostState.players.every((p) => p.connected)), '再参加後も3人・全員オンライン');

  // 2つ目の接続（同じID）が生きていれば、片方が切れてもオフラインにならない
  const dup = await connect(url);
  await emitAck(dup, 'player:join', { code, pid: bots[2].pid, name: '' });
  dup.close();
  await wait(1500);
  assert(hostState.players.find((p) => p.id === bots[2].pid).connected === true, '同じIDの別接続が生きていればオンラインのまま');

  // ゲーム開始
  let done;
  const finished = new Promise((r) => { done = r; });
  let spins = 0, events = 0, choices = 0, illegalTried = false;
  const handled = new Set();

  for (const bot of bots) {
    bot.s.on('state', (st) => {
      bot.state = st;
      if (st.phase === 'over') { done(st); return; }
      if (st.phase !== 'playing') return;
      if (st.currentId !== bot.pid) {
        // 手番でない人の操作は無視されることを1回だけ確認
        if (!illegalTried && st.stage === 'await_spin') {
          illegalTried = true;
          bot.s.emit('player:spin');
          setTimeout(() => {
            const cur = bot.state;
            if (cur.stage === 'spinning' && cur.spin && cur.spin.playerId === bot.pid) fail('手番でない人のスピンが通ってしまった');
          }, 10);
        }
        return;
      }
      const key = `${st.stage}:${st.event ? st.event.id : ''}:${st.spin ? st.spin.id : ''}`;
      if (handled.has(key)) return;
      if (st.stage === 'await_spin') {
        handled.add(key); spins++;
        setTimeout(() => bot.s.emit('player:spin'), 5);
      } else if (st.stage === 'event' && st.event && !st.event.auto && st.event.playerId === bot.pid) {
        handled.add(key); events++;
        setTimeout(() => bot.s.emit('player:ack'), 5);
      } else if (st.stage === 'choice' && st.event) {
        handled.add(key); choices++;
        const opts = st.event.options;
        setTimeout(() => bot.s.emit('player:choose', { key: opts[Math.floor(Math.random() * opts.length)].key }), 5);
      }
    });
  }

  host.emit('host:start');
  const t0 = Date.now();
  const final = await finished;
  clearTimeout(timer);

  console.log(`\nゲーム終了（${((Date.now() - t0) / 1000).toFixed(1)}秒・スピン${spins}回・イベント${events}回・選択${choices}回）`);
  console.log('\n🏆 結果');
  for (const r of final.ranking) console.log(`  ${r.rank}位 ${r.name.padEnd(5, '　')} ${String(r.money).padStart(5)}万円  （${r.job}・${r.finishOrder}着）`);

  assert(final.ranking.length === 3, '3人分の順位が出る');
  assert(final.players.every((p) => p.goaled && p.pos === final.goal), '全員ゴールしている');
  assert(final.players.every((p) => p.job), '全員が就職している');
  const sorted = final.ranking.every((r, i, a) => i === 0 || a[i - 1].money >= r.money);
  assert(sorted, '所持金順に並んでいる');

  // やり直し
  host.emit('host:reset');
  assert(await until(() => hostState.phase === 'lobby' && hostState.players.length === 3 && hostState.players.every((p) => p.pos === 0 && p.money === 50)), 'やり直しで参加者を残して初期状態に戻る');

  for (const b of bots) b.s.close();
  host.close();
  if (!process.env.URL) await restartScenario(url);

  console.log('\n✅ すべてのテストに合格しました');
  if (server) server.kill();
  process.exit(0);
}

// ゲームの途中でサーバーを止めて起動し直し、大画面の持っていた状態から復元できるか
async function restartScenario(url) {
  console.log('\n— サーバー再起動からの復帰 —');
  const port = Number(new URL(url).port);
  const host = await connect(url, true);
  let hs = null, restored = false;
  host.on('state', (st) => { hs = st; });
  const c = await emitAck(host, 'host:create', {});
  host.on('connect', async () => {
    const r = await emitAck(host, 'host:attach', { code: c.code, hostKey: c.hostKey, snapshot: hs });
    if (r.restored) restored = true;
  });

  let paused = false, done;
  const over = new Promise((r) => { done = r; });
  const bots = [];
  for (const name of ['あきら', 'みゆき']) {
    const s = await connect(url, true);
    const bot = { s, pid: 'rsbot' + Math.random().toString(36).slice(2, 10), name, st: null, seen: new Set(), spins: 0 };
    const join = () => s.emit('player:join', { code: c.code, pid: bot.pid, name }, (res) => { if (!res.ok) setTimeout(join, 200); });
    bot.act = () => {
      const st = bot.st;
      if (!st || paused) return;
      if (st.phase === 'over') return done(st);
      if (st.phase !== 'playing' || st.currentId !== bot.pid) return;
      const k = st.stage + ':' + (st.event ? st.event.id : '') + ':' + (st.spin ? st.spin.id : '');
      if (bot.seen.has(k)) return;
      if (st.stage === 'await_spin') { bot.seen.add(k); bot.spins++; s.emit('player:spin'); }
      else if (st.stage === 'event' && st.event && !st.event.auto) { bot.seen.add(k); s.emit('player:ack'); }
      else if (st.stage === 'choice') { bot.seen.add(k); s.emit('player:choose', { key: 'yes' }); }
    };
    s.on('state', (st) => { bot.st = st; bot.act(); });
    s.on('connect', join);
    join();
    bots.push(bot);
  }
  await wait(150);
  host.emit('host:start');

  // 何手か進めて、誰かがルーレットを待っている状態で止める
  while (bots[0].spins + bots[1].spins < 6) await wait(20);
  paused = true;
  // ボットが止まったあと、状態が落ち着く（誰かの操作待ちになる）まで待つ
  const stable = () => hs.phase === 'playing' && (hs.stage === 'await_spin' || hs.stage === 'choice' || (hs.stage === 'event' && !hs.event.auto));
  if (!(await until(stable, 15000))) fail('状態が落ち着かない');
  await wait(300);
  const before = JSON.parse(JSON.stringify(hs));
  const sig = (st) => st.players.map((p) => [p.id, p.name, p.pos, p.money, p.job && p.job.n, p.married, p.kids, p.house, p.goaled].join(',')).join('|');

  server.kill();
  await new Promise((r) => server.once('exit', r));
  console.log('  （サーバーを停止 → 再起動）');
  await startServer(port);
  const t0 = Date.now();
  while (!(restored && hs && hs.players.length === 2 && hs.players.every((p) => p.connected))) {
    if (Date.now() - t0 > 15000) fail('再起動後に復帰できなかった');
    await wait(50);
  }
  assert(sig(hs) === sig(before), '再起動後も全員の位置・所持金・職業がそのまま');
  assert(hs.currentId === before.currentId && hs.stage === before.stage && hs.phase === 'playing', `再起動後も同じ人の同じ場面（${before.stage}）から再開`);
  assert(hs.code === before.code, '同じルームコードのまま（QRコードを読み直さなくてよい）');

  paused = false;
  // 再起動後のスナップショットは新しいIDで始まるので、ボットの「処理済み」記録を消してから再開
  bots.forEach((b) => { b.seen.clear(); b.act(); });
  const fin = await Promise.race([over, wait(60000).then(() => null)]);
  if (!fin) fail('再起動後のゲームが終わらなかった');
  assert(fin.ranking.length === 2, '再起動をはさんでも最後まで遊べる');
  bots.forEach((b) => b.s.close());
  host.close();
}

main().catch((e) => fail(e.stack || String(e)));
