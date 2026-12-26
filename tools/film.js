'use strict';
/*
 * 場面の録画：本物のサーバーとルールで場面を進め、大画面の表示をそのまま動画（mp4・通常速度）にする
 *   node tools/film.js <出力フォルダ> [旗,家族,査定,景観]
 */
const path = require('path'), fs = require('fs'), net = require('net'), crypto = require('crypto');
const { chromium } = require('playwright');
const OUT = path.resolve(process.argv[2] || 'screenshots/film'), WANT = (process.argv[3] || '旗,家族,査定,景観').split(','), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); process.env.PORT = String(await freePort());
  const log = console.log; console.log = () => {}; const { rooms, server } = require('../server.js'); await wait(400); console.log = log;
  const BASE = 'http://localhost:' + process.env.PORT, io = require('socket.io-client').io;
  const br = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle'] });
  for (const name of WANT) {
    const p = await br.newPage({ viewport: { width: 1600, height: 900 } }); p.on('pageerror', (e) => console.log('ERR', name, e.message));
    await p.goto(BASE + '/host3d'); await p.waitForFunction(() => window.__jg && window.__jg.view && /^[A-Z0-9]{4}$/.test(document.querySelector('#roomCode').textContent)); await wait(1200);
    const code = await p.evaluate(() => document.querySelector('#roomCode').textContent), g = rooms.get(code).game, D = g.board.def, P = [], socks = [];
    for (const n of ['あおい', 'けんた', 'さくら']) { const s = io(BASE, { transports: ['websocket'], forceNew: true }); await new Promise((r) => s.on('connect', r)); const r = await new Promise((r) => s.emit('player:join', { code, pid: crypto.randomBytes(12).toString('hex'), name: n }, r)); P.push(g.players.get(r.playerId)); socks.push(s); }
    const me = P[0]; g.later = () => g.clearTimer(); g.start(); g.currentId = me.id; g.beginTurn(me.id); P.forEach((x, i) => { x.hand = []; g.setJob(x, ['J02', 'J05', 'J09'][i]); }); P.slice(1).forEach((x, i) => { x.tileId = ['T20', 'T33'][i]; x.progress = g.board.progressOf(x.tileId, x.forkChoices); });
    const at = (id, money) => { Object.assign(g, { phase: 'playing', currentId: me.id, flow: null, prompt: null, event: null, motion: null, spin: null, after: null, mods: {}, stage: 'await_spin' }); me.done = {}; me.hand = []; me.forkChoices = { T13: 'T14', T36: 'T37' }; me.tileId = id; me.progress = g.board.progressOf(id, me.forkChoices); if (money) me.money = money; g.pending = { purpose: 'move' }; g.turnId++; g.askId = g.nid(); g.emit(); };
    const go = async (n, dst) => { // 実際の移動と同じ間隔で1マスずつ進める
      const plan = []; let t = me.tileId; while (plan.length < n) { t = me.forkChoices[t] || D.tiles.find((x) => x.id === t).next[0]; plan.push(t); } g.stage = 'moving'; g.motion = { id: g.nid(), playerId: me.id, requestedSteps: n, plannedPath: plan, from: me.tileId, cursor: 0, remaining: n }; g.emit();
      for (let i = 0; i < n && g.stage === 'moving'; i++) { await wait(380); g.step(); g.emit(); } if (g.stage === 'moving') { await wait(380); g.land(me); g.emit(); } };
    const pick = (k) => { const o = g.event && g.event.options && g.event.options.find((x) => !x.disabled && x.key.startsWith(k)); if (!o) { console.log('選べない', name, k, g.stage, g.event && g.event.kind); return false; } g.choose(me.id, false, o.key, g.event.id); g.emit(); return true; };
    at({ 旗: 'T53', 家族: 'T80', 査定: 'T70', 景観: 'T00' }[name], 40000); if (name === '旗') at('T78', 40000); await wait(2500);
    // 画面の収録の許可がいらないよう、ブラウザが描いたコマ（時刻つき）を受け取り、あとで同じ間隔の動画にまとめる
    const cdp = await p.context().newCDPSession(p), frames = []; cdp.on('Page.screencastFrame', (f) => { frames.push([f.metadata.timestamp * 1000, f.data]); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: 1600, maxHeight: 900, everyNthFrame: 1 });
    await wait(700);
    if (name === '旗') {
      const cur = D.tiles.find((t) => t.next.includes('T56')).id; at(cur); await wait(1500); await go(1); await wait(2200); pick('v:coast'); await wait(1800); pick('buy'); await wait(7000);
    } else if (name === '家族') {
      for (const id of ['T82', 'T83', 'T84', 'T85']) { at(D.tiles.find((t) => t.next.includes(id)).id, 20000); await wait(1700); await go(1); await wait(1500); if (g.event && g.event.options && g.event.options.length) { pick('yes'); await wait(120); if (g.stage === 'moving') { g.land(me); g.emit(); } } await wait(5200); }
      at(me.tileId); await wait(1500); await go(3); await wait(2500);
    } else if (name === '査定') {
      at(D.tiles.find((t) => t.next.includes('T47')).id, 60000); await go(1); pick('k:condo'); pick('buy'); at(D.tiles.find((t) => t.next.includes('T56')).id, 60000); await go(1); pick('v:hill'); pick('buy'); at('T70', 8200); await wait(3500);
      await go(1); await wait(2600); while (g.event && g.event.kind === 'appraisal') { g.doSpin(me.id, true); g.emit(); await wait(5000); g.resolveSpin(); g.emit(); await wait(4200); g.advance(); g.emit(); await wait(2600); } await wait(3500);
    } else {
      await p.addStyleTag({ content: '#hud,.hud,.k3d-lab,.k3d-estate{visibility:hidden!important}' });
      await p.evaluate(async (shots0) => {
        const v = window.__jg.view, rd = v.renderer.render.bind(v.renderer); let cam = null; v.renderer.render = (s, c) => { if (cam) { const fv = c.fov; c.position.set(...cam.p); c.fov = 42; c.updateProjectionMatrix(); c.lookAt(...cam.a); c.updateMatrixWorld(); rd(s, c); c.fov = fv; c.updateProjectionMatrix(); } else rd(s, c); };
        const shots = shots0, ease = (t) => t * t * (3 - 2 * t);
        for (const [c, r0, r1, a0, a1, h0, h1, ms] of shots) { const t0 = performance.now(); await new Promise((ok) => { const f = () => { const t = Math.min(1, (performance.now() - t0) / ms), q = ease(t), a = (a0 + (a1 - a0) * q) * Math.PI / 180, r = r0 + (r1 - r0) * q; cam = { a: c, p: [c[0] + Math.cos(a) * r, c[1] + h0 + (h1 - h0) * q, c[2] + Math.sin(a) * r] }; t < 1 ? requestAnimationFrame(f) : ok(); }; f(); }); }
      }, [[[-4, 0.3, 8], 9, 6, 60, 110, 3.2, 1.6, 6000], [[-8, 0.8, 5], 6, 5, 40, 130, 2.4, 1.8, 5000], [[4.95, 0.9, -1], 6.4, 3.6, 118, 72, 3.4, 2.2, 6000], [[4.95, 1.2, -1.6], 3.6, 3.8, 72, 122, 2.2, 3, 5000], [[-3.5, 1, -16.5], 5, 4.4, 100, 30, 2.6, 1.8, 5000], [[-3, 0, -4], 17, 15, 60, 120, 11, 8, 6000]]);
    }
    await cdp.send('Page.stopScreencast'); const span = (frames[frames.length - 1][0] - frames[0][0]) / 1000; await p.close();
    const e = await br.newPage(); await e.goto(BASE + '/healthz'); await e.evaluate(() => { window.__f = []; }); for (let i = 0; i < frames.length; i += 60) await e.evaluate((l) => { window.__f.push(...l); }, frames.slice(i, i + 60));
    const d = await e.evaluate(async () => {
      const F = window.__f, c = document.createElement('canvas'); c.width = 1600; c.height = 900; const x = c.getContext('2d'), img = async ([, b]) => createImageBitmap(await (await fetch('data:image/jpeg;base64,' + b)).blob());
      const ty = ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t)), r = new MediaRecorder(c.captureStream(60), { mimeType: ty, videoBitsPerSecond: 4e6 }), ch = []; r.ondataavailable = (v) => ch.push(v.data);
      const buf = new Map(); let ahead = 0; const fill = async (n) => { while (ahead < Math.min(F.length, n + 40)) { const k = ahead++; buf.set(k, await img(F[k])); } }; await fill(0); x.drawImage(buf.get(0), 0, 0, 1600, 900); r.start();
      const t0 = performance.now(); let k = 0, busy = false; await new Promise((ok) => { const f = () => { const t = performance.now() - t0 + F[0][0]; let n = k; while (n + 1 < F.length && F[n + 1][0] <= t && buf.has(n + 1)) n++; if (n !== k) { for (let q = k; q < n; q++) { buf.get(q).close(); buf.delete(q); } k = n; x.drawImage(buf.get(k), 0, 0, 1600, 900); } if (!busy) { busy = true; fill(k).then(() => { busy = false; }); } k >= F.length - 1 ? ok() : requestAnimationFrame(f); }; f(); });
      await new Promise((o) => { r.onstop = o; r.stop(); }); const f = new FileReader(); return new Promise((o) => { f.onload = () => o([r.mimeType, f.result.split(',')[1]]); f.readAsDataURL(new Blob(ch)); });
    }); await e.close();
    const file = path.join(OUT, name + (d[0].includes('mp4') ? '.mp4' : '.webm')); fs.writeFileSync(file, Buffer.from(d[1], 'base64')); console.log(file, (fs.statSync(file).size / 1e6).toFixed(1) + 'MB', span.toFixed(1) + '秒', Math.round(frames.length / span) + 'コマ/秒');
    socks.forEach((s) => s.close());
  }
  await br.close(); server.close(); process.exit(0);
})().catch((e) => { console.log(String(e.stack || e).slice(0, 900)); process.exit(1); });
