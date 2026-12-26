'use strict';
/*
 * 8地域を同じ画角で撮影し、描画数・三角形数・FPS・可視マス数・車の画面位置を測る。
 *   node tools/areas.js <出力フォルダ> [盤面ID] [追加の query]
 * 自分でサーバーを起動し、終わったら止める。ゲームの状態は表示用の複製だけを書き換える（サーバーには送らない）。
 */
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs'), net = require('net');
const { chromium } = require('playwright');
const OUT = path.resolve(process.argv[2] || 'screenshots/areas'), BOARD = process.argv[3] || 'kamakura-82-v3', Q = process.argv[4] || '';
const AREAS = [['west', 'T03'], ['tebiro', 'T17'], ['ofuna', 'T25'], ['kitakamakura', 'T30'], ['yama', 'T39'], ['coastwest', 'T52'], ['shichiri', 'T58'], ['central', 'T66'], ['yamahouse', 'T47'], ['goal', 'T71']];
const freePort = () => new Promise((r) => { const s = net.createServer(); s.listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await freePort();
  const srv = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), stdio: 'ignore', env: Object.assign({}, process.env, { PORT: String(port) }) });
  let b;
  try {
    await new Promise((r) => setTimeout(r, 900));
    b = await chromium.launch({ args: ['--use-gl=angle'] }).catch(() => chromium.launch({ channel: 'chrome', args: ['--use-gl=angle'] }));
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    p.on('pageerror', (e) => console.log('ERR', String(e)));
    await p.goto(`http://localhost:${port}/host3d?board=${BOARD}${Q}`);
    await p.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.view, null, { timeout: 30000 });
    await p.addStyleTag({ content: '#lobby,.toast{display:none!important}' });
    const rows = [];
    for (const [name, tile] of AREAS) {
      await p.evaluate((tile) => {
        const v = window.__jg.view, colors = ['#e74c3c', '#3498db'];
        v.applySnapshot({ phase: 'playing', stage: 'await_spin', turnId: tile, currentId: 'a', timing: { stepMs: 380 }, players: colors.map((c, i) => ({ id: 'ab'[i], name: i ? 'けんた' : 'あおい', color: c, tileId: tile, forkChoices: {}, connected: true, house: null })) });
        v.cam.dist = 12; v.cam.lookK = 0.15; v.resetView();
      }, tile);
      await p.waitForTimeout(1500);
      const m = await p.evaluate(async () => {
        const v = window.__jg.view, d = v.lastDiag; let n = 0; const t0 = performance.now();
        await new Promise((r) => { const f = () => { n++; performance.now() - t0 < 1000 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); });
        const i = v.renderer.info.render;
        const cap = v.sun.castShadow; v.sun.castShadow = false; v.renderer.render(v.scene, v.camera); const seen = v.renderer.info.render.triangles, seenCalls = v.renderer.info.render.calls; v.sun.castShadow = cap; v.renderer.render(v.scene, v.camera);
        return { seen, seenCalls, fps: Math.round(n * 1000 / (performance.now() - t0)), calls: i.calls, tris: i.triangles, visible: d.visible, carX: d.carX, carY: d.carY, carW: d.carWpct, dist: d.dist };
      });
      rows.push(Object.assign({ area: name }, m));
      await p.screenshot({ path: path.join(OUT, name + '.png') });
    }
    console.table(rows);
    fs.writeFileSync(path.join(OUT, 'metrics.json'), JSON.stringify(rows, null, 1));
  } finally { if (b) await b.close(); srv.kill(); }
})();
