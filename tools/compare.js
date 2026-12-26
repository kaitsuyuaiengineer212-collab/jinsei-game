'use strict';
/*
 * 盤面の改修前後を、同じ画角・同じ場所で撮影する。
 *   node tools/compare.js <出力フォルダ> [アプリのフォルダ] [名前の絞り込み] [追加の query]
 *   盤面は BOARD で選ぶ（既定は kamakura-86-v4）
 *   例：改修前のコピーを撮る → BOARD=kamakura-72-v2 node tools/compare.js out/before /path/to/before
 * tile：そのマスに車を置いたときの通常カメラ ／ cam：世界座標で固定したカメラ（前後で完全に同じ位置）
 * 表示用の状態だけを書き換える（サーバーには送らない）。
 */
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs'), net = require('net');
const { chromium } = require('playwright');
const OUT = path.resolve(process.argv[2] || 'screenshots/compare'), ROOT = path.resolve(process.argv[3] || path.join(__dirname, '..')), ONLY = process.argv[4] ? new RegExp(process.argv[4]) : null, Q = process.argv[5] || '';
const N = Math.PI, SHOTS = [
  ['tile-T01-west', { tile: 'T01' }], ['tile-T03-west', { tile: 'T03' }], ['tile-T06-west', { tile: 'T06' }], ['tile-T10-west', { tile: 'T10' }],
  ['tile-T13-fork', { tile: 'T13' }], ['tile-T16-tebiro', { tile: 'T16' }], ['tile-T19-tebiro', { tile: 'T19' }], ['tile-T22-merge', { tile: 'T22' }], ['tile-T25-ofuna', { tile: 'T25' }],
  ['tile-T30-kita', { tile: 'T30' }], ['tile-T34-yama', { tile: 'T34' }], ['tile-T36-fork', { tile: 'T36' }], ['tile-T38-up', { tile: 'T38' }], ['tile-T39-ridge', { tile: 'T39' }], ['tile-T40-ridge', { tile: 'T40' }], ['tile-T41-down', { tile: 'T41' }], ['tile-T43-east', { tile: 'T43' }],
  ['tile-T47-house', { tile: 'T47' }], ['tile-T50-coast', { tile: 'T50' }], ['tile-T53-coast', { tile: 'T53' }], ['tile-T58-coast', { tile: 'T58' }], ['tile-T62-central', { tile: 'T62' }], ['tile-T66-central', { tile: 'T66' }], ['tile-T71-goal', { tile: 'T71' }],
  ['cam-west', { cam: [-12.2, 0.4, -1.6], yaw: N, dist: 14 }], ['cam-tebiro', { cam: [-11.0, 0.4, -10.8], yaw: N, dist: 14 }], ['cam-ofuna', { cam: [-6.0, 0.4, -14.8], yaw: N, dist: 14 }], ['cam-kita', { cam: [-0.6, 0.6, -11.6], yaw: N, dist: 14 }],
  ['cam-yama', { cam: [-4.6, 0.8, -4.2], yaw: N, dist: 14 }], ['cam-yama-west', { cam: [-5.6, 0.8, -4.6], yaw: N / 2, dist: 11 }], ['cam-yama-east', { cam: [-5.0, 0.8, -4.6], yaw: -N / 2, dist: 11 }],
  ['cam-coastwest', { cam: [-11.4, 0.4, 4.2], yaw: N, dist: 14 }], ['cam-shichiri', { cam: [-5.6, 0.3, 7.6], yaw: N, dist: 14 }], ['cam-central', { cam: [2.6, 0.4, 4.0], yaw: N, dist: 14 }],
  ['cam-far', { cam: [-6.0, 0.4, -5.0], yaw: N, dist: 34 }], ['zoom-T03', { tile: 'T03', dDist: -3.5 }], ['turn-T39', { tile: 'T39', dYaw: 1.5 }], ['far-T39', { tile: 'T39', dDist: 6 }]
].filter(([n]) => !ONLY || ONLY.test(n));
const freePort = () => new Promise((r) => { const s = net.createServer(); s.listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await freePort();
  const srv = spawn(process.execPath, ['server.js'], { cwd: ROOT, stdio: 'ignore', env: Object.assign({}, process.env, { PORT: String(port) }) });
  let b;
  try {
    await new Promise((r) => setTimeout(r, 900));
    b = await chromium.launch({ args: ['--use-gl=angle'] }).catch(() => chromium.launch({ channel: 'chrome', args: ['--use-gl=angle'] }));
    const LANES = Math.min(3, SHOTS.length), rows = [];
    let next = 0;
    await Promise.all(Array.from({ length: LANES }, async () => {
      const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
      p.on('pageerror', (e) => console.log('ERR', String(e)));
      await p.goto(`http://localhost:${port}/host3d?board=${process.env.BOARD || 'kamakura-86-v4'}${Q}`);
      await p.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.view, null, { timeout: 60000 });
      await p.addStyleTag({ content: '#lobby,.toast,.hud,.hud-right-col,.hud-left-col{display:none!important}' });
      await p.evaluate(() => document.fonts.ready);
      while (next < SHOTS.length) {
        const [name, o] = SHOTS[next++];
        await p.evaluate((o) => {
          const v = window.__jg.view, at = o.tile || 'T00', cars = ['#e74c3c', '#3498db'];
          v.applySnapshot({ phase: o.tile ? 'playing' : 'lobby', stage: 'await_spin', turnId: at + Math.random(), currentId: o.tile ? 'a' : null, timing: { stepMs: 380 }, players: cars.map((c, i) => ({ id: 'ab'[i], name: i ? 'けんた' : 'あおい', color: c, tileId: at, forkChoices: {}, connected: true, house: null })) });
          v.resetView(); v.cam.pitch = 59; v.cam.dist = o.dist || 12; v.cam.lookK = o.tile ? 0.15 : 0;
          v.debugCam = o.cam ? { x: o.cam[0], y: o.cam[1], z: o.cam[2], yaw: o.yaw, dist: o.dist } : null;
          if (o.tile) v.cam.tween = null;
        }, o);
        await p.waitForTimeout(250);
        await p.evaluate((o) => { const v = window.__jg.view; if (o.dDist) v.cam.manualZoom(o.dDist); if (o.dYaw) v.cam.manualRotate(o.dYaw, 0); v.cam.snap(); }, o);
        await p.waitForTimeout(1300);
        if (o.cam) { await p.evaluate(() => window.__jg.view.cam.snap()); await p.waitForTimeout(120); }
        const d = await p.evaluate(() => { const v = window.__jg.view, i = v.renderer.info.render; return Object.assign({ calls: i.calls, tris: i.triangles }, v.lastDiag); });
        rows.push({ name, visible: d.visible, carX: d.carX, carY: d.carY, dist: d.dist, calls: d.calls, tris: d.tris });
        await p.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 88 });
      }
    }));
    fs.writeFileSync(path.join(OUT, 'metrics.json'), JSON.stringify(rows.sort((a, c) => a.name.localeCompare(c.name)), null, 1));
    console.log(rows.length + '枚 → ' + OUT);
  } catch (e) { console.error('失敗', e.message); process.exitCode = 1; } finally { if (b) await b.close(); srv.kill(); }
})();
