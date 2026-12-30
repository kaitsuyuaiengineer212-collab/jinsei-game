'use strict';
/*
 * 110マス版を、本物の大画面と4台のスマホ（iPhoneと同じ WebKit）で、スタートから結果まで遊び切る（約1分）
 *   スマホは画面に出ているボタンだけを押す。途中で1台を開き直し、1台を圏外にし、大画面も開き直す。 node test/e2e-party.js
 */
const { spawn } = require('child_process'), path = require('path'), net = require('net'), pw = require('playwright');
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
let pass = 0; const fails = []; const ok = (c, m) => { if (c) { pass++; console.log('  ✔ ' + m); } else { fails.push(m); console.log('  ✘ ' + m); } };
const play = () => { // 画面の中だけで動く「人」。見えて押せるものだけを押す
  if (window.__auto) return; window.__auto = 1; window.__seen = {};
  const inside = (e) => { const b = e.getBoundingClientRect(), x = (b.left + b.right) / 2, y = (b.top + b.bottom) / 2; return b.height > 0 && !e.disabled && e.contains(document.elementFromPoint(x, y)); }, one = (l) => l[Math.floor(Math.random() * l.length)];
  setInterval(() => {
    const J = window.__jg, s = J && J.state; if (!s || s.phase !== 'playing') return; const sh = document.querySelector('#sheet');
    if (sh && !sh.hidden && sh.classList.contains('in')) {
      const k = s.stage === 'mini' && s.mini ? 'mini:' + (s.mini.game || s.mini.kind) + ':' + s.mini.phase : s.stage + ':' + (s.event && s.event.kind); window.__seen[k] = 1;
      const t = sh.querySelector('input'); if (t && !t.value) { t.value = one(['海', '山', '電車', '大仏', '江ノ電', 'しらす']); t.dispatchEvent(new Event('input', { bubbles: true })); return; }
      const pick = [...sh.querySelectorAll('button.pick')].filter((b) => !b.disabled), on = pick.filter((b) => b.getAttribute('aria-checked') === 'true' || b.getAttribute('aria-pressed') === 'true' || b.classList.contains('on')); if (pick.length && !on.length) { const e = one(pick); e.scrollIntoView({ block: 'center' }); e.click(); return; }
      const l = [...sh.querySelectorAll('button')].filter((b) => inside(b) && !b.dataset.view && !b.dataset.peek && !b.closest('.sh-nav')), go = l.filter((b) => !/パス|やめる|取り消す|別のお題/.test(b.textContent)), e = one(go.length && Math.random() < 0.9 ? go : l); if (e) e.click(); return;
    }
    const spin = document.querySelector('#spinBtn'); if (spin && inside(spin)) spin.click();
  }, 60);
};
// 進行役：第2版は、説明・公開・結果・話し終わりを、大画面の「次へ」で進める。答えがそろわないまま2.5秒たったら、確認つきで進める
const lead = () => { if (window.__lead) return; window.__lead = 1; let k = '', t = 0; setInterval(() => { const s = window.__jg && window.__jg.state, m = s && s.stage === 'mini' && s.mini, b = document.querySelector('#miniNext'); if (!m || !b || !b.offsetHeight) return; const n = [m.id, m.phase, m.round, m.done].join(); if (n !== k) { k = n; t = Date.now(); return; } if (Date.now() - t > (['intro', 'reveal', 'result', 'talk'].includes(m.phase) ? 200 : 2500)) { k = ''; b.click(); } }, 80); };
(async () => {
  const port = await freePort(), B = 'http://localhost:' + port, srv = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env: { ...process.env, PORT: String(port), FAST: '1' }, stdio: ['ignore', 'ignore', 'inherit'] });
  for (let i = 0; i < 100; i++) { if (await fetch(B + '/healthz').then((r) => r.ok, () => false)) break; await wait(50); }
  const chrome = await pw.chromium.launch({ channel: 'chrome' }), webkit = await pw.webkit.launch(), errs = [], watch = (p, n) => { p.on('pageerror', (e) => errs.push(n + ' ' + e)); };
  try {
    const hc = await chrome.newContext({ viewport: { width: 1280, height: 720 } }); let H = await hc.newPage(); watch(H, '大画面'); H.on('dialog', (d) => d.accept()); await H.goto(B + '/host3d?mode=2d'); await H.waitForFunction(() => window.__jg && window.__jg.state); const code = await H.evaluate(() => window.__jg.state.code);
    const ph = []; for (const [i, [w, h]] of [[390, 844], [320, 568], [430, 932], [844, 390]].entries()) { const cx = await webkit.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true }), p = await cx.newPage(); watch(p, 'スマホ' + i); await p.goto(B + '/play?room=' + code); await p.fill('#nameInput', ['あおい', 'けんた', 'みさき', 'たろう'][i]); await p.click('#joinBtn'); await p.waitForSelector('#game:not([hidden])'); ph.push({ cx, p }); }
    await H.click('#btnStart'); await H.waitForFunction(() => window.__jg.state.phase === 'playing'); const gid = await H.evaluate(() => window.__jg.state.gameId); await H.evaluate(lead); for (const x of ph) await x.p.evaluate(play);
    const prog = () => H.evaluate(() => Math.max(...window.__jg.state.players.map((p) => p.no || 0))), reach = async (n) => { for (let i = 0; i < 1500; i++) { if (await prog() >= n || await H.evaluate(() => window.__jg.state.phase === 'over')) return; await wait(60); } };
    const id1 = await ph[0].p.evaluate(() => window.__jg.myId), seen = {}, keep = async (p) => Object.assign(seen, await p.evaluate(() => window.__seen).catch(() => ({})));
    await reach(18); await keep(ph[0].p); await ph[0].p.reload(); await ph[0].p.waitForFunction(() => window.__jg && window.__jg.me, null, { timeout: 8000 }); ok(await ph[0].p.evaluate(() => window.__jg.myId) === id1, '途中で開き直したスマホは、同じ席に戻る'); await ph[0].p.evaluate(play);
    await reach(35); await ph[1].cx.setOffline(true); await wait(2500); await ph[1].cx.setOffline(false); await ph[1].p.waitForFunction(() => window.__jg.linked, null, { timeout: 20000 }); ok(true, '圏外から戻ったスマホは、自動でつながる');
    await reach(55); await H.reload(); await H.waitForFunction(() => (window.__jg && window.__jg.state) || [...document.querySelectorAll('button')].some((b) => b.offsetHeight && /続き|再開/.test(b.textContent)), null, { timeout: 15000 });
    if (!(await H.evaluate(() => window.__jg && window.__jg.state))) { await H.locator('button', { hasText: /続き|再開/ }).first().click(); await H.waitForFunction(() => window.__jg && window.__jg.state, null, { timeout: 15000 }); }
    ok(await H.evaluate(() => [window.__jg.state.code, window.__jg.state.gameId].join()) === code + ',' + gid, '大画面を開き直しても、同じ部屋・同じゲーム'); ok((await (await fetch(B + '/healthz')).json()).rooms === 1, '部屋は1つのまま');
    await H.evaluate(lead); let last = '', since = Date.now(); const t0 = Date.now();
    while (Date.now() - t0 < 100000) { const s = await H.evaluate(() => { const s = window.__jg.state; return { over: s.phase === 'over', k: [s.turnId, s.stage, s.event && s.event.id, s.mini && [s.mini.id, s.mini.phase, s.mini.round, s.mini.done]].join(), what: [s.stage, s.event && s.event.kind, s.mini && s.mini.game, s.mini && s.mini.phase].join() }; }); if (s.over) break; if (s.k !== last) { last = s.k; since = Date.now(); } if (Date.now() - since > 9000) { ok(false, '進行が止まった ' + s.what); break; } await wait(100); }
    const e = await H.evaluate(() => { const s = window.__jg.state; return { over: s.phase === 'over', why: s.endReason, n: s.ranking && s.ranking.length, r: s.ranking && s.ranking.map((x) => x.money), p: s.players.map((x) => [x.no, x.money, x.job ? 1 : 0, x.salaryPaid]), held: Object.values(s.held).filter((x) => x === 'ACTIVE').length }; });
    ok(e.over && e.n === 4, '結果まで進む ' + JSON.stringify(e)); ok(!!e.r && e.r.every((x, i, a) => x >= 0 && (!i || a[i - 1] >= x)), '現金の多い順に並び、マイナスがない'); ok(!e.held, '開催中のまま残った全員参加マスがない'); ok(e.p.every((x) => (x[3] || 0) <= 3), '給料は1人3回まで');
    await wait(1200); for (const [i, x] of ph.entries()) { await keep(x.p); ok(await x.p.evaluate(() => window.__jg.state.phase === 'over' && /位/.test(document.body.innerText)), `スマホ${i + 1}にも結果が出る`); }
    ok(!errs.length, 'ページのエラーなし ' + errs.slice(0, 3)); console.log('  出てきた画面 ' + Object.keys(seen).length + '種：' + Object.keys(seen).sort().join('・'));
  } catch (e) { ok(false, '途中で止まった ' + e.stack.slice(0, 400)); }
  await chrome.close(); await webkit.close(); srv.kill(); console.log(`\n110マス版の通し ${pass}件成功 ${fails.length}件失敗`); process.exit(fails.length ? 1 : 0);
})();
