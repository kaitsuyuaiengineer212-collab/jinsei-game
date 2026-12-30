'use strict';
/* 確認ページ（/preview）：QRも名前入力もなしで、1つのブラウザの中で大画面とスマホが動くか */
const path = require('path'), fs = require('fs'), net = require('net');
const { spawn } = require('child_process');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, '..', 'screenshots', 'preview');
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) bad++; console.log((c ? '  ✔ ' : '  ✖ ') + m); };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await freePort(), B = 'http://localhost:' + port;
  const srv = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env: { ...process.env, PORT: String(port), FAST: '1' }, stdio: 'ignore' });
  const args = ['--use-gl=angle'];
  const br = await chromium.launch({ args }).catch(() => chromium.launch({ channel: 'chrome', args }));
  try {
    for (let i = 0; i < 50; i++) { if (await fetch(B + '/healthz').then((r) => r.ok, () => false)) break; await new Promise((r) => setTimeout(r, 100)); }
    const ctx = await br.newContext({ viewport: { width: 1440, height: 820 } }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    p.on('dialog', (d) => d.accept());
    const F = (name) => p.frame({ name });
    const players = () => F('jgpv-host').evaluate(() => __jg.state.players.map((x) => ({ id: x.id, name: x.name, on: x.connected })));
    const until = async (fn, ms = 20000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await Promise.resolve().then(fn).catch(() => false)) return true; await p.waitForTimeout(120); } return false; };
    const shot = (f) => p.screenshot({ path: path.join(OUT, f + '.png') });
    await p.goto(B + '/host3d'); await p.waitForFunction(() => window.__jg && __jg.state);
    const real = await p.evaluate(() => JSON.stringify(Object.keys(localStorage).filter((k) => /^jg_(hostkey|name|pid|joined)/.test(k)).map((k) => [k, localStorage[k]])));

    await p.goto(B + '/preview');
    ok(await until(async () => { const l = await players(); return l.length === 2 && l.every((x) => x.on); }), '開くだけで、スマホ2台が名前つきで参加する');
    ok(await until(() => F('jgpv-1').evaluate(() => !document.querySelector('#game').hidden)), 'スマホは参加画面を飛ばしてゲーム画面になる');
    ok(await F('jgpv-1').evaluate(() => innerWidth === 390 && innerHeight === 844) && await F('jgpv-host').evaluate(() => innerWidth === 1920 && innerHeight === 1080), '枠の中は実寸（390×844 と 1920×1080）');
    await until(() => F('jgpv-host').evaluate(() => !!__jg.view)); await p.waitForTimeout(800); await shot('1-lobby');
    const code = await F('jgpv-host').evaluate(() => __jg.state.code);

    await F('jgpv-host').click('#btnStart');
    ok(await until(() => F('jgpv-host').evaluate(() => __jg.state.phase === 'playing')), '大画面のボタンでゲームが始まる');
    ok(await until(async () => (await p.locator('.dev.now').count()) === 1), '操作する番のスマホが1台だけ光る');
    // 光っているスマホだけを、画面のボタンで操作して数手番進める
    const turn0 = await F('jgpv-host').evaluate(() => __jg.state.turnId);
    const moved = await until(async () => {
      await F('jgpv-host').evaluate(() => { const b = document.querySelector('#miniNext'); if (b && b.offsetHeight) setTimeout(() => b.click()); }).catch(() => {}); // 第2版の競技は、大画面の「次へ」で進む
      for (const nm of ['jgpv-1', 'jgpv-2']) {
        await F(nm).evaluate(() => { const s = __jg.state, b = document.querySelector('#spinBtn'); if (s && s.stage === 'await_spin' && !b.disabled) return b.click(); const o = document.querySelector('#sheet:not([hidden]) .main:not(:disabled)') || document.querySelector('#sheet:not([hidden]) button:not(:disabled)'); if (o) o.click(); }).catch(() => {});
      }
      return (await F('jgpv-host').evaluate(() => __jg.state.turnId)) >= turn0 + 4;
    }, 40000);
    ok(moved, 'スマホの画面のボタンと、大画面の「次へ」だけで手番が進む'); await p.waitForTimeout(500); await shot('2-playing');

    const ids = (await players()).map((x) => x.id).join();
    await p.reload();
    ok(await until(async () => { const l = await players(); return l.map((x) => x.id).join() === ids && l.every((x) => x.on); }) && await F('jgpv-host').evaluate(() => __jg.state.code) === code, '読み込み直しても、同じ部屋の続きに戻る');

    await p.selectOption('#count', '4');
    ok(await until(async () => (await players()).length === 4), '4台に増やせる'); await p.waitForTimeout(1200); await shot('3-four');
    const inside = () => p.evaluate(() => { const s = document.querySelector('#stage'), r = s.getBoundingClientRect(), d = [...document.querySelectorAll('.dev:not(.off)')].map((e) => e.getBoundingClientRect()); return d.every((a) => a.left >= r.left && a.right <= r.right + 1 && a.top >= r.top && a.bottom <= r.bottom + 1) && d.every((a, i) => d.every((b, j) => i >= j || a.right <= b.left + 1 || b.right <= a.left + 1 || a.bottom <= b.top + 1 || b.bottom <= a.top + 1)); });
    ok(await inside(), '4台でも、はみ出しと重なりがない');
    await p.selectOption('#count', '1');
    ok(await until(async () => (await players()).length === 1), '1台に減らすと、消した人は部屋からも外れる');
    ok(await inside(), '1台でも、はみ出しと重なりがない');
    await p.selectOption('#count', '2');
    ok(await until(async () => { const l = await players(); return l.length === 2 && l.every((x) => x.on); }), '一度外した台数を、もう一度増やせる');
    await p.selectOption('#size', '320x568'); ok(await until(() => F('jgpv-2').evaluate(() => innerWidth === 320)), 'スマホの大きさを切り替えられる');
    await p.click('[data-v=phones]'); await p.waitForTimeout(300); ok(await inside(), 'スマホだけの表示'); await shot('4-phones');
    await p.click('[data-v=host]'); await p.waitForTimeout(600); ok(await inside() && await F('jgpv-host').evaluate(() => innerWidth === 1920), '大画面だけの表示'); await shot('5-host');
    await p.click('[data-v=both]');

    await p.click('#fresh');
    ok(await until(async () => (await F('jgpv-host').evaluate(() => __jg.state.code)) !== code && (await players()).length === 2 && (await F('jgpv-host').evaluate(() => __jg.state.phase)) === 'lobby'), '新しい部屋で始め直せる');
    await p.setViewportSize({ width: 700, height: 800 }); await p.waitForTimeout(400); await shot('6-narrow');
    ok(await p.evaluate(() => document.querySelector('#stage').scrollWidth <= document.querySelector('#stage').clientWidth + 1), '狭い窓でも横にはみ出さない');
    const after = await p.evaluate(() => JSON.stringify(Object.keys(localStorage).filter((k) => /^jg_(hostkey|name|pid|joined)/.test(k)).map((k) => [k, localStorage[k]])));
    ok(after === real, 'ふだんの大画面・スマホの記録は変わらない');
    ok(errs.length === 0, 'コンソールエラーが0件' + (errs.length ? '：' + errs.slice(0, 3).join(' / ') : ''));
  } finally { await br.close(); srv.kill(); }
  console.log(bad ? `❌ ${bad} / ${n} 件失敗` : `✅ ${n} 件合格`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
