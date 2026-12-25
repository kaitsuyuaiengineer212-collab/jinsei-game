'use strict';
/*
 * 3Dカメラの画面レビュー（設計書 7.4 / V01）
 *   9地点の READY 画面を 1920×1080 で撮影し、診断値（車の画面位置・幅、可視マス数、先の可視マス数、FOV/pitch/距離）を記録する。
 *   node test/k3d-shots.js            … ローカルでサーバーを起動して撮影
 *   SIZES=1366x768,1440x1080 node test/k3d-shots.js … 別解像度も
 */
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const net = require('net');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'screenshots', 'k3d');
const POINTS = ['T00', 'T06', 'T13', 'T25', 'T36', 'T47', 'T56', 'T68', 'T71'];
const SIZES = (process.env.SIZES || '1920x1080').split(',').map((s) => s.split('x').map(Number));
const COLORS = ['#ff5c8a', '#ffd23f', '#3ddcff', '#7cff6b'];

const freePort = () => new Promise((res) => { const s = net.createServer(); s.listen(0, () => { const p = s.address().port; s.close(() => res(p)); }); });

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await freePort();
  const srv = spawn(process.execPath, ['server.js'], { cwd: ROOT, env: Object.assign({}, process.env, { PORT: String(port) }), stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 900));
  let browser;
  try { browser = await chromium.launch({ args: ['--use-gl=angle', '--enable-gpu'] }); } catch (e) { browser = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle'] }); }
  const rows = [];
  try {
    for (const [w, h] of SIZES) {
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      const errors = [];
      page.on('pageerror', (e) => errors.push(String(e)));
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      await page.goto(`http://localhost:${port}/host3d`);
      await page.waitForFunction(() => window.__jg && window.__jg.view && window.__jg.state, null, { timeout: 20000 });
      await page.waitForTimeout(800);
      // ロビー画面も記録
      if (w === 1920) await page.screenshot({ path: path.join(OUT, `00_lobby_${w}x${h}.png`) });
      let turn = 100;
      for (const tile of POINTS) {
        const n = tile === 'T47' ? 3 : tile === 'T71' ? 2 : 1;
        await page.evaluate(({ tile, n, turn, COLORS }) => {
          document.getElementById('lobby').hidden = true;
          const forks = { T13: undefined, T36: undefined };
          const fc = {};
          const num = +tile.slice(1);
          if (num > 13) fc.T13 = num >= 18 && num <= 21 ? 'T18' : 'T14';
          if (num > 36) fc.T36 = num >= 42 && num <= 46 ? 'T42' : 'T37';
          const players = [];
          for (let k = 0; k < n; k++) players.push({ id: 'p' + k, name: ['あおい', 'けんた', 'みさき', 'りょう'][k], color: COLORS[k], tileId: tile, tileTitle: '', left: 10, money: 100, job: null, forkChoices: fc, house: null, connected: true, goaled: false });
          window.__jg.view.applySnapshot({ phase: 'playing', stage: 'await_spin', currentId: 'p0', turnId: turn, players, timing: { stepMs: 380 }, event: null }, {});
        }, { tile, n, turn: turn++, COLORS });
        await page.waitForTimeout(4500);
        const d = await page.evaluate(() => window.__jg.view.diag());
        const file = `${tile}_${w}x${h}.png`;
        await page.screenshot({ path: path.join(OUT, file) });
        rows.push(Object.assign({ size: `${w}x${h}`, point: tile, file }, d));
      }
      if (errors.length) console.log('console errors:', errors);
      await page.close();
    }
  } finally {
    await browser.close();
    srv.kill();
  }
  const head = ['size', 'point', 'carX', 'carY', 'carWpx', 'carWpct', 'visible', 'ahead', 'fov', 'pitch', 'dist', 'lookK'];
  const lines = [head.join('\t')].concat(rows.map((r) => head.map((k) => r[k]).join('\t')));
  fs.writeFileSync(path.join(OUT, 'diag.tsv'), lines.join('\n') + '\n');
  console.log(lines.join('\n'));
  // 合格判定（設計書 C01 / 7.1）
  let ng = 0;
  for (const r of rows) {
    const bad = [];
    if (!(r.carX >= 0.4 && r.carX <= 0.6)) bad.push('carX');
    if (!(r.carY >= 0.6 && r.carY <= 0.76)) bad.push('carY');
    if (r.size.startsWith('1920') && !(r.carWpct >= 2 && r.carWpct <= 4)) bad.push('carW');
    if (!(r.visible >= 14 && r.visible <= 45)) bad.push('visible');
    if (bad.length) { ng++; console.log(`  ✘ ${r.size} ${r.point}: ${bad.join(', ')}`); }
  }
  console.log(ng ? `\n${ng} 件が目安外` : '\n✅ 全地点が目安内');
})().catch((e) => { console.error(e); process.exit(1); });
