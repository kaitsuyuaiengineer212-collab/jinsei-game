'use strict';
/*
 * スマホがつながったまま全員が放置しても、大画面のボタンだけで最後まで進められるか（約40秒）
 *   つながっている人の選択は、時間では進まない。どの種類の選択にも、押せる代理ボタンが画面の中にあることを確かめる
 *   node test/host-proxy.js [110]   110 を付けると110マス版（競技の「受付を締め切る」「次へ」・裁定も大画面から押す）
 */
const BOARD = process.argv[2] === '110' ? 'kamakura-110-party-' + (process.env.REV === '1' ? 'v1' : 'v2') : 'kamakura-86-v4', LIMIT = BOARD.includes('110') ? 100000 : 55000;
const { spawn } = require('child_process'), path = require('path'), net = require('net'), pw = require('playwright'), io = require('socket.io-client').io;
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
let pass = 0; const fails = [], kinds = new Set(); const ok = (c, m) => { if (c) pass++; else { fails.push(m); console.log('  ✘ ' + m); } };
(async () => {
  const port = await freePort(), B = 'http://localhost:' + port, srv = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env: { ...process.env, PORT: String(port), FAST: '1' }, stdio: 'ignore' });
  for (let i = 0; i < 100; i++) { if (await fetch(B + '/healthz').then((r) => r.ok, () => false)) break; await wait(50); }
  const br = await pw.chromium.launch().catch(() => pw.chromium.launch({ channel: 'chrome' }));
  async function game(n, w, h) {
    const p = await (await br.newContext({ viewport: { width: w, height: h } })).newPage(), errs = [], socks = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('dialog', (d) => d.accept());
    await p.addInitScript(() => { const st = window.setTimeout; window.setTimeout = (f, ms, ...a) => st(f, ms === 30000 ? 60 : ms, ...a); }); // 「代わりに回す」が出るまでの30秒だけを縮める
    await p.goto(B + '/host3d?mode=2d&board=' + BOARD); await p.waitForFunction(() => window.__jg && window.__jg.state); const code = await p.evaluate(() => window.__jg.state.code);
    for (let i = 0; i < 3; i++) {
      const s = io(B, { transports: ['websocket'], forceNew: true }); socks.push(s); await new Promise((r) => s.on('connect', r)); let me = null, st = null, used = 0;
      const r = await new Promise((q) => s.emit('player:join', { code, pid: ('' + n + i).repeat(12), name: '放置' + i }, q)), id = r.playerId;
      s.on('state', (x) => { st = x; }); // 手札を使うところだけは本人の操作（共同企画の相手などの場面を出すため）
      s.on('me', (m) => { me = m; const c = me.hand.find((x) => x.usable && !x.inPrompt); if (c && st && st.currentId === id && st.stage === 'await_spin' && used !== st.turnId) { used = st.turnId; const q = st.players.find((x) => x.id !== id && !x.goaled); s.emit('player:card', { iid: c.iid, target: q && q.id }); } });
    }
    await p.click('#btnStart'); await p.waitForFunction(() => window.__jg.state.phase === 'playing');
    const r = await p.evaluate(async (LIMIT) => {
      const seen = {}, bad = [], t0 = Date.now(); let last = '', since = Date.now();
      const wait = (ms) => new Promise((q) => setTimeout(q, ms)), inside = (e) => { const b = e.getBoundingClientRect(), x = (b.left + b.right) / 2, y = (b.top + b.bottom) / 2; return b.height > 0 && x > 0 && x < innerWidth && y > 0 && y < innerHeight && e.contains(document.elementFromPoint(x, y)); };
      while (window.__jg.state.phase === 'playing' && Date.now() - t0 < LIMIT && bad.length < 5) {
        const s = window.__jg.state, ev = s.event, k = [s.turnId, s.stage, s.askId, ev && ev.id, JSON.stringify(ev && ev.detail && [ev.detail.step, ev.detail.unit])].join();
        if (k !== last) { last = k; since = Date.now(); }
        if (s.stage === 'choice' || s.stage === 'event' || s.stage === 'await_spin') {
          const all = [...document.querySelectorAll('#eventCard button, #proxySpin')].filter((b) => !b.disabled && !b.hidden && b.offsetHeight), can = all.filter((b) => inside(b) && !/選び直す|戻る/.test(b.textContent));
          if (s.stage === 'choice') { const kk = ev.kind + (ev.detail && ev.detail.step ? ':' + ev.detail.step : ''); seen[kk] = seen[kk] || 0; if (can.length) seen[kk]++; }
          if (can.length) { can[Math.floor(Math.random() * can.length)].click(); await wait(12); } else if (Date.now() - since > 2500 && s.stage !== 'await_spin') { bad.push(s.stage + ' ' + (ev && ev.kind) + '：押せるボタンがない（画面外 ' + all.length + '）'); since = Date.now(); } else if (Date.now() - since > 34000) { bad.push('番が進まない'); }
        }
        if (s.stage === 'mini' && s.mini) { // 相手を選ぶところだけは「中止する」しかない。ほかは中止せずに進める
          const kk = 'mini:' + (s.mini.game || s.mini.kind) + ':' + s.mini.phase; seen[kk] = seen[kk] || 0;
          const all = [...document.querySelectorAll('#miniBox button')].filter((b) => b.offsetHeight), can = all.filter((b) => inside(b) && (!/中止/.test(b.textContent) || s.mini.phase === 'pick'));
          if (can.length || s.mini.phase === 'reveal') seen[kk]++; if (can.length) { can[Math.floor(Math.random() * can.length)].click(); await wait(30); }
        }
        await wait(12);
      }
      return { over: window.__jg.state.phase === 'over', seen, bad, ms: Date.now() - t0 };
    }, LIMIT);
    Object.keys(r.seen).forEach((k) => { if (r.seen[k]) kinds.add(k); });
    ok(r.over && !r.bad.length, `${w}×${h} ${n}：大画面だけで最後まで進む ${r.bad.join('・')}（${Math.round(r.ms / 1000)}秒）`); ok(Object.values(r.seen).every((v) => v > 0), `${n}：出てきた選択すべてに押せるボタンがある ` + JSON.stringify(r.seen)); ok(!errs.length, `${n}：エラーなし ` + errs); socks.forEach((s) => s.close()); await p.context().close();
  }
  await Promise.all([[1280, 720], [1366, 768], [1024, 768], [1920, 1080]].map(([w, h], i) => game(i + 1, w, h)));
  console.log('  出てきた選択：' + [...kinds].sort().join('・')); await br.close(); srv.kill();
  console.log(`大画面だけでの進行：${pass}件成功・${fails.length}件失敗`); process.exit(fails.length ? 1 : 0);
})();
