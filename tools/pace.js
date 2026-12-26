'use strict';
/* 大画面だけ・確認ページ（スマホ2台・4台）で、実際に遊びながらコマの間隔を測る： node tools/pace.js （約1分） */
const { spawn } = require('child_process'), path = require('path'), net = require('net'), { chromium } = require('playwright');
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
(async () => {
  const port = await freePort(), B = 'http://localhost:' + port, srv = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), stdio: 'ignore', env: { ...process.env, PORT: String(port) } });
  await new Promise((r) => setTimeout(r, 1000)); const b = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle'] });
  try {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('dialog', (d) => d.accept());
    for (const n of [2, 4, 1]) {
      await p.goto(B + '/preview'); await p.waitForTimeout(2500); await p.selectOption('#count', String(n)); await p.waitForTimeout(1500);
      const h = p.frame({ name: 'jgpv-host' }); await h.waitForFunction(() => window.__jg && __jg.view && __jg.state); if (n === 1) await p.click('[data-v=host]');
      await h.waitForFunction((n) => __jg.state.players.length === n, n); if (await h.evaluate(() => __jg.state.phase) === 'lobby') await h.click('#btnStart'); await p.waitForTimeout(1500);
      for (const f of p.frames().filter((x) => /jgpv-\d/.test(x.name()))) await f.evaluate(() => setInterval(() => { const s = window.__jg && __jg.state, q = document.querySelector('#spinBtn'); if (!s) return; if (s.stage === 'await_spin' && !q.disabled) return q.click(); const o = document.querySelector('#sheet:not([hidden]) .sh-btns .main:not(:disabled)') || document.querySelector('#sheet:not([hidden]) button:not(:disabled)'); if (o) o.click(); }, 500)).catch(() => {});
      const l = await h.evaluate(() => new Promise((r) => { const a = []; let t = performance.now(); const t0 = t, f = () => { const q = performance.now(); a.push(q - t); t = q; q - t0 < 12000 ? requestAnimationFrame(f) : r(a); }; requestAnimationFrame(f); }));
      l.sort((x, y) => x - y); const q = (k) => +l[Math.min(l.length - 1, Math.floor(l.length * k))].toFixed(1);
      console.log(n === 1 ? '大画面だけの表示' : `確認ページ・スマホ${n}台`, JSON.stringify({ 中央値fps: +(1000 / q(0.5)).toFixed(1), p95ms: q(0.95), 最長ms: q(1), コマ: l.length, 画質: await h.evaluate(() => __jg.view.quality), ターン: await h.evaluate(() => __jg.state.turnId) })); if (n !== 1) await p.click('#fresh'); await p.waitForTimeout(500);
    }
  } finally { await b.close(); srv.kill(); }
})().catch((e) => { console.error(e.message); process.exit(1); });
