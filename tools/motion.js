'use strict';
/*
 * 動きの録画と計測：コマ（1・5・10マス、直角・分岐・坂）とモノレール（折り返し）
 *   node tools/motion.js <プロジェクトのフォルダ> <出力フォルダ> [盤面ID] [録画なしは norec]
 * 同じ通知を同じ間隔（1マス0.38秒＋通信の揺れ0〜120ミリ秒）で画面に渡すので、改修の前後を同じ条件で比べられる。
 * 録画は Chrome が描いた 3D の画面そのもの（60コマ/秒・通常速度）。録画中の負荷を含むので、コマの間隔は録画なしでも測る。
 */
const { spawn } = require('child_process'), path = require('path'), fs = require('fs'), net = require('net'), os = require('os');
const { chromium } = require('playwright');
const ROOT = path.resolve(process.argv[2] || '.'), OUT = path.resolve(process.argv[3] || 'screenshots/motion'), BOARD = process.argv[4] || 'kamakura-86-v4', REC = process.argv[5] !== 'norec';
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await freePort(), srv = spawn(process.execPath, ['server.js'], { cwd: ROOT, stdio: 'ignore', env: { ...process.env, PORT: String(port) } });
  await wait(1000);
  const b = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle'] }), res = { root: path.basename(ROOT), board: BOARD, machine: os.cpus()[0].model + ' / ' + Math.round(os.totalmem() / 2 ** 30) + 'GB', browser: 'Chrome ' + b.version(), screen: '1920×1080 標準画質', rec: REC };
  try {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', (e) => console.log('ERR', e.message));
    await p.goto(`http://localhost:${port}/host3d?board=${BOARD}`); await p.waitForFunction(() => window.__jg && window.__jg.view); await p.addStyleTag({ content: '#lobby,.toast{display:none!important}' }); await wait(1200);
    await p.evaluate(() => {
      const v = window.__jg.view, W = window.__m = { log: [], on: false, cam: null, off: 0 };
      const up = v.props.update; v.props.update = (t) => up.call(v.props, t + W.off);
      const rd = v.renderer.render.bind(v.renderer); v.renderer.render = (s, c) => { if (W.cam) { c.position.copy(W.cam.pos); c.lookAt(W.cam.aim); c.updateMatrixWorld(); } rd(s, c); };
      const o = v.update.bind(v); let last = performance.now(); v.update = (dt) => { const t0 = performance.now(); o(dt); const c = v.cars.get('a'); if (W.on) W.log.push({ dt: t0 - last, cpu: performance.now() - t0, c: c && [c.pos.x, c.pos.y, c.pos.z, c.obj.rotation.y], q: W.o && [W.o.position.x, W.o.position.y, W.o.position.z, W.o.rotation.y] }); last = t0; };
      // 動く乗り物のうち、ずっと高い所を走るもの＝モノレール（路面電車は地面まで下りる）
      const g = v.props.group.children, low = g.map(() => 1e9), a0 = g.map((x) => x.position.clone()), mv = new Set(); for (let t = 0; t < 60; t += 2) { up.call(v.props, t); g.forEach((x, i) => { low[i] = Math.min(low[i], x.position.y); if (x.position.distanceTo(a0[i]) > 0.3) mv.add(i); }); } W.o = g[[...mv].sort((x, y) => low[y] - low[x])[0]];
      W.start = async (name, rec) => { W.log = []; W.on = true; if (!rec) return; const st = v.renderer.domElement.captureStream(60), ty = ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9'].find((x) => MediaRecorder.isTypeSupported(x)); W.r = new MediaRecorder(st, { mimeType: ty, videoBitsPerSecond: 8e6 }); W.ch = []; W.r.ondataavailable = (e) => W.ch.push(e.data); W.r.start(); };
      W.stop = async () => { W.on = false; if (!W.r) return null; await new Promise((r) => { W.r.onstop = r; W.r.stop(); }); const bl = new Blob(W.ch, { type: W.r.mimeType }); W.r = null; return await new Promise((r) => { const f = new FileReader(); f.onload = () => r([bl.type, f.result.split(',')[1]]); f.readAsDataURL(bl); }); };
    });
    const save = async (name) => { const r = await p.evaluate(() => window.__m.stop()); if (r) fs.writeFileSync(path.join(OUT, name + (r[0].includes('mp4') ? '.mp4' : '.webm')), Buffer.from(r[1], 'base64')); return p.evaluate(() => window.__m.log); };
    const next = await p.evaluate(() => Object.fromEntries(window.__jg.view.L.tiles.map((t) => [t.id, t.next]))), FK = { T13: 'T14', T36: 'T37' };
    let turn = 0, seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const show = (tile, stage, motion) => p.evaluate(([tile, stage, motion, turn, FK]) => window.__jg.view.applySnapshot({ phase: 'playing', stage, turnId: 'm' + turn, currentId: 'a', timing: { stepMs: 380 }, motion, players: [['a', 'あおい', '#e74c3c', tile], ['b', 'けんた', '#3498db', 'T05'], ['c', 'さくら', '#f2b63c', 'T05']].map(([id, name, color, tileId]) => ({ id, name, color, tileId, forkChoices: FK, connected: true, house: null })) }), [tile, stage, motion, turn, FK]);
    const drive = async (from, n) => { let at = from; const plan = []; while (plan.length < n) { at = FK[at] || next[at][0]; plan.push(at); } const id = 'mv' + ++turn; let t = Date.now(); await show(from, 'moving', { id, playerId: 'a', plannedPath: plan, from, cursor: 0, remaining: n, requestedSteps: n }); for (let i = 0; i < n; i++) { t += 380; await wait(Math.max(0, t - Date.now() + rnd() * 120)); await show(plan[i], 'moving', { id, playerId: 'a', plannedPath: plan, from, cursor: i + 1, remaining: n - i - 1, requestedSteps: n }); } await wait(500); await show(at, 'await_spin', null); await wait(900); return at; };
    const pct = (a, q) => { const s = [...a].sort((x, y) => x - y); return +s[Math.min(s.length - 1, Math.floor(s.length * q))].toFixed(2); };
    const pace = (l) => ({ コマ数: l.length, 中央値fps: +(1000 / pct(l.map((x) => x.dt), 0.5)).toFixed(1), 間隔p95ms: pct(l.map((x) => x.dt), 0.95), 最長ms: pct(l.map((x) => x.dt), 1), 処理中央ms: pct(l.map((x) => x.cpu), 0.5) });
    // 速さはコマごとの移動量÷時間。止まりかけを除いて、急な変化・後戻り・引っかかり（動いている途中で位置が変わらないコマ）を数える
    const smooth = (l, k) => { const v = [], out = { 引っかかり: 0, 後戻り: 0, 最大加速度: 0, 最大向き変化: 0, 最大移動: 0, 最大横すべり度: 0 }; const step = l.slice(1).map((x, i) => { const a = l[i][k], b2 = x[k]; return { d: Math.hypot(b2[0] - a[0], b2[1] - a[1], b2[2] - a[2]), dx: b2[0] - a[0], dz: b2[2] - a[2], dt: x.dt / 1000, h: a[3], r: Math.abs(Math.atan2(Math.sin(b2[3] - a[3]), Math.cos(b2[3] - a[3]))) * 57.3 }; }); step.forEach((s, i) => { v.push(s.d / s.dt); out.最大移動 = Math.max(out.最大移動, s.d); out.最大向き変化 = Math.max(out.最大向き変化, s.r); if (k === 'c' && s.d > 0.012) { const q = Math.atan2(s.dx, s.dz) - s.h; out.最大横すべり度 = Math.max(out.最大横すべり度, Math.abs(Math.atan2(Math.sin(q), Math.cos(q))) * 57.3); } if (i && s.d < 1e-5 && step.slice(Math.max(0, i - 6), i).some((q) => q.d > 0.004) && step.slice(i + 1, i + 7).some((q) => q.d > 0.004)) out.引っかかり++; if (i && s.d > 0.002 && step[i - 1].d > 0.002 && s.dx * step[i - 1].dx + s.dz * step[i - 1].dz < 0) out.後戻り++; if (i) out.最大加速度 = Math.max(out.最大加速度, Math.abs(v[i] - v[i - 1]) / Math.max(s.dt, 0.012)); }); for (const q in out) out[q] = +out[q].toFixed(3); return out; };
    if (process.env.ONLY !== 'mono') {
    // 1. コマ
    await show('T00', 'await_spin', null); await wait(1500); await p.evaluate((r) => window.__m.start('car', r), REC);
    let at = await drive('T00', 1); at = await drive(at, 5); at = await drive(at, 10); const la = await save('car'); if (process.env.RAW) { fs.writeFileSync(path.join(OUT, 'raw.json'), JSON.stringify(la)); return; } res.コマ = { ...pace(la), ...smooth(la, 'c') };
    // 2. 分岐から山道（坂）
    await show('T34', 'await_spin', null); await wait(1800); await p.evaluate((r) => window.__m.start('hill', r), REC); at = await drive('T34', 10); at = await drive(at, 5); const lb = await save('hill'); res.坂と分岐 = { ...pace(lb), ...smooth(lb, 'c') };
    }
    // 3. モノレール：折り返しの前後を、固定カメラで
    await p.evaluate(() => { const v = window.__jg.view, W = window.__m, P = v.props, V = W.o.position.constructor, end = [9, 0], hit = []; for (let t = 0; t < 90; t += 0.1) { P.update(t); if (W.o.position.x < end[0]) { end[0] = W.o.position.x; end[1] = W.o.position.z; } } // 西の終点（いちばん西まで行った所）
      W.off = 0; for (let t = 5; t < 80; t += 0.1) { P.update(t); if (Math.hypot(W.o.position.x - end[0], W.o.position.z - end[1]) < 0.3) hit.push(t); else if (hit.length) break; } W.turn = (hit[0] + hit[hit.length - 1]) / 2; W.cam = { aim: new V(-16.6, 2.2, 3.6), pos: new V(-22.2, 6.4, -0.6) }; });
    await p.evaluate((r) => { const v = window.__jg.view, W = window.__m; const pu = v.props.update; let set = false; v.props.update = (t) => { if (!set) { set = true; W.off = W.turn - 8 - t; v.props.update = pu; } pu(t); }; return new Promise((q) => setTimeout(q, 600)).then(() => W.start('mono', r)); }, REC);
    await wait(16000); const lc = await save('monorail'); await p.screenshot({ path: path.join(OUT, 'monorail.jpg'), type: 'jpeg', quality: 85 }); res.モノレール = { ...pace(lc), ...smooth(lc, 'q') };
    console.log(JSON.stringify(res, null, 1)); fs.writeFileSync(path.join(OUT, REC ? 'rec.json' : 'measure.json'), JSON.stringify(res, null, 1));
  } catch (e) { console.log('失敗', e.message); process.exitCode = 1; } finally { await b.close(); srv.kill(); }
})();
