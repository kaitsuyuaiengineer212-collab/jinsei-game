'use strict';
/*
 * ドル資産の82マス（仕事・カード・家・保険・株・お宝）の通し確認（実ブラウザ）
 *   大画面 1920×1080 ＋ スマホ2台（390px・320px。どちらも画面を実際に押して遊ぶ）
 *   すべての選択画面で、横はみ出し・押しにくいボタン・絵文字の残りを調べ、場面ごとに撮影する。
 *   node test/e2e-life.js            … 本番と同じ速さ（約3〜4分）
 *   FAST=1 node test/e2e-life.js     … 早送り（約1分）
 *   PHONES=2 …                      … 画面幅を 360px・430px にする
 *   PICK=1 …                         … 分岐・候補で2番目を選ぶ（別の経路を通す）
 */
const on86 = (u) => (/[?&](board|room)=/.test(u) ? u : u + (u.includes('?') ? '&' : '?') + 'board=kamakura-86-v4'); // 86マス版の画面の確認（いまの既定は110マス版：party-ui.js）
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const net = require('net');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const PICK = Number(process.env.PICK || 0);
const OUT = path.join(ROOT, 'screenshots', 'life-e2e' + (process.env.FAST ? '-fast' : '') + (PICK ? '-p' + PICK : '') + (process.env.PHONES ? '-w' : ''));
const freePort = () => new Promise((res) => { const s = net.createServer(); s.listen(0, () => { const p = s.address().port; s.close(() => res(p)); }); });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const problems = new Set();
const seen = new Set();

// 画面の作りの検査（スマホ）
const inspect = () => {
  const out = [], W = innerWidth, vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  if (document.documentElement.scrollWidth > W) out.push('横にはみ出し ' + document.documentElement.scrollWidth + '>' + W);
  for (const e of document.querySelectorAll('.sheet *, .viewer *, .game *, .result *')) {
    if (!vis(e) || e.closest('svg') || e.closest('.wheel-box')) continue;
    const r = e.getBoundingClientRect();
    if (!e.closest('.mp-legend, .mp-near') && (r.right > W + 1 || r.left < -1)) out.push('画面外: ' + e.tagName + '.' + e.className + ' ' + Math.round(r.left) + '〜' + Math.round(r.right));
    if (e.tagName === 'BUTTON' && (r.height < 43.5 || r.width < 43.5)) out.push('小さいボタン: ' + (e.id || e.className) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  }
  return out.concat(window.__emoji());
};
const emojiFn = () => {
  window.__emoji = () => {
    const re = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}\u{FE0F}]/u, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), out = [];
    let n; while ((n = w.nextNode())) { const p = n.parentElement; if (p && !p.closest('[data-raw],script,style,noscript') && re.test(n.data)) out.push('絵文字: ' + n.data.trim().slice(0, 40)); }
    return out;
  };
};

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const port = await freePort(), BASE = `http://localhost:${port}`;
  const srv = spawn(process.execPath, ['server.js'], { cwd: ROOT, stdio: 'ignore', env: Object.assign({}, process.env, { PORT: String(port), JG_TEST: '1', JG_TEST_SPINS: process.env.JG_TEST_SPINS || '10*' }) });
  await wait(900);
  let browser;
  try { browser = await chromium.launch({ args: ['--use-gl=angle'] }); } catch (e) { browser = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle'] }); }
  const errors = [];
  const watch = (page, tag) => { page.on('pageerror', (e) => errors.push(tag + ': ' + e)); page.on('console', (m) => { if (m.type() === 'error') errors.push(tag + ': ' + m.text()); }); };
  let done = false;
  const shot = async (page, name) => { if (seen.has(name)) return false; seen.add(name); await page.screenshot({ path: path.join(OUT, name + '.png') }); return true; };
  try {
    const host = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    await host.addInitScript(emojiFn);
    watch(host, 'host');
    await host.goto(on86(BASE + '/host3d'));
    await host.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.view, null, { timeout: 20000 });
    const code = await host.evaluate(() => window.__jg.state.code);
    const phones = [];
    for (const [name, width, height] of (process.env.PHONES === '2' ? [['あおい', 360, 740], ['けんた', 430, 932]] : [['あおい', 390, 844], ['けんた', 320, 568]])) {
      const ctx = await browser.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
      const page = await ctx.newPage();
      await page.addInitScript(emojiFn);
      await page.addInitScript(() => { window.__vib = 0; navigator.vibrate = () => { window.__vib++; return true; }; });
      watch(page, name);
      await page.goto(`${BASE}/play?room=${code}`);
      await shot(page, `p${width}-00-join`);
      await page.fill('#nameInput', name);
      await page.click('#joinBtn');
      await page.waitForSelector('#game:not([hidden])');
      await wait(200);
      await shot(page, `p${width}-01-lobby`);
      phones.push({ name, width, page, turns: new Set(), views: new Set() });
    }
    const st = () => host.evaluate(() => window.__jg.state);
    await host.waitForFunction(() => window.__jg.state.players.length === 2);
    await wait(500);
    await shot(host, 'h-00-lobby');
    await host.click('#btnStart');
    await host.waitForFunction(() => window.__jg.state.phase === 'playing');

    // 大画面の見張り：場面が変わるたびに撮影し、絵文字の残りを調べる
    const hostLoop = (async () => {
      while (!done) {
        const s = await st().catch(() => null);
        if (!s) break;
        const ev = s.event;
        let k = s.phase === 'over' ? 'over' : ev ? [s.stage, ev.kind || 'tile', ev.detail && ev.detail.step, ''].filter(Boolean).join('-') : s.stage;
        if (!seen.has('h-' + k)) {
          await wait(process.env.FAST ? 60 : s.stage === 'moving' ? 700 : 900);
          await shot(host, 'h-' + k);
          seen.add('ok-' + k);
          if (ev && ev.kind === 'houseDone' && !process.env.FAST) { if (!(await host.evaluate(() => !!window.__jg.view.visit))) problems.add('大画面で家の演出が流れていない'); }
          if (ev && ev.kind === 'houseDone') for (const [i, ms] of [[1, 500], [2, 1100], [3, 1500], [4, 1500]]) { await wait(ms); await shot(host, 'h-' + k + '-' + i); }
          if (!process.env.FAST && s.stage === 'await_spin' && s.turnId % 3 === 0 && await host.evaluate(() => document.querySelectorAll('#fxLayer .confetti').length)) problems.add('紙吹雪が残っている');
          for (const x of await host.evaluate(() => window.__emoji())) problems.add('大画面 ' + k + ' ' + x);
        }
        await wait(60);
      }
    })();

    // スマホの操作役
    const drive = async (ph) => {
      const { page, width } = ph, W = 'p' + width;
      const check = async (name) => { if (await shot(page, W + '-' + name)) for (const x of await page.evaluate(inspect)) problems.add(W + ' ' + name + ' ' + x); };
      while (!done) {
        const s = await page.evaluate(() => { const j = window.__jg, s = j.state; if (!s) return null; const e = s.event, sh = document.querySelector('#sheet'); return { phase: s.phase, stage: s.stage, turnId: s.turnId, mine: s.currentId === j.myId, purpose: s.pending && s.pending.purpose, sheet: !sh.hidden, ev: e && { id: e.id, kind: e.kind, step: e.detail && e.detail.step, title: e.title }, hand: j.me ? j.me.hand.length : 0, usable: j.me ? j.me.hand.filter((c) => c.usable && !c.inPrompt).length : 0 }; });
        if (!s) { await wait(50); continue; }
        if (s.phase === 'over') { await wait(500); await check('90-result'); break; }
        if (s.mine) ph.turns.add(s.turnId);
        if (s.sheet && s.ev) {
          const name = ['30', s.stage, s.ev.kind || 'tile', s.ev.step].filter(Boolean).join('-');
          if (!seen.has(W + '-' + name)) { await wait(process.env.FAST ? 0 : 450); await check(name); }
          // 大画面の撮影が済むまで待つ（人が考える時間のかわり）
          if (!process.env.FAST && s.stage !== 'event') { const hk = [s.stage, s.ev.kind || 'tile', s.ev.step].filter(Boolean).join('-'), t = Date.now(); while (!seen.has('ok-' + hk) && Date.now() - t < 3500) await wait(60); }
          const press = async (sel, n) => { const b = page.locator(sel); if (await b.count() > n) await b.nth(n).click({ timeout: 1500 }).catch(() => {}); };
          if (s.stage === 'choice' && ['jobPick', 'career'].includes(s.ev.kind)) {
            const rows = page.locator('#sheet .pick:not([disabled])'), n = await rows.count();
            await press('#sheet .pick:not([disabled])', Math.min(n - 1, PICK + (s.ev.kind === 'career' ? 1 : 0)));
            await wait(60);
            await check(name + '-picked');
            await press('#confirmBtn:not([disabled])', 0);
          } else if (s.stage === 'choice' && s.ev.kind === 'house' && s.ev.step !== 'design' && ph.poor) { await press('#sheet .sh-btns .alt', 0); // お金が足りない家だけだった：地域まで戻って見送る
          } else if (s.stage === 'choice' && s.ev.kind === 'house' && s.ev.step !== 'design') {
            const n = await page.locator('#sheet .pick:not([disabled])').count();
            if (n) await press('#sheet .pick:not([disabled])', Math.min(n - 1, width >= 360 && width < 400 ? 1 : 0)); else await press('#sheet .sh-btns button:not([disabled])', 0);
          } else if (s.stage === 'choice' && s.ev.kind === 'house') {
            if (!ph.colored) { ph.colored = true; await press('#sheet .sws >> nth=1 >> .sw', 3); await wait(700); await check(name + '-colored'); }
            if (await page.locator('#confirmBtn:not([disabled])').count()) await press('#confirmBtn:not([disabled])', 0); else { ph.poor = true; await press('#sheet .sh-btns .alt', 0); }
          } else if (s.stage === 'choice' && s.ev.kind === 'insurance') { // 1人目は全部入る、2人目は入らない
            if (width >= 360 && width < 400) { for (const i of [0, 1]) await press('#sheet .pick:not([disabled])', i); await wait(60); await check(name + '-picked'); if (!(await page.locator('#confirmBtn:not([disabled])').count())) await press('#sheet .sh-btns .alt', 0); await press('#confirmBtn:not([disabled])', 0); } else await press('#sheet .sh-btns .alt', 0);
          } else if (s.stage === 'choice' && await page.locator('#sheet .vs:not([disabled])').count()) { const n = await page.locator('#sheet .vs:not([disabled])').count(); await press('#sheet .vs:not([disabled])', Math.min(n - 1, PICK));
          } else if (s.stage === 'choice' && await page.locator('#sheet .paper button:not([disabled])').count()) { ph.cards = (ph.cards || 0) + 1; await press('#sheet .paper button:not([disabled])', 0);
          } else {
            const n = await page.locator('#sheet .sh-btns button:not([disabled])').count();
            if (n) await press('#sheet .sh-btns button:not([disabled])', s.stage === 'choice' ? Math.min(n - 1, PICK) : 0);
          }
        } else if (s.mine && s.stage === 'await_spin') {
          await check('10-turn');
          if (s.usable && ph.cardTurn !== s.turnId) { // 手札から使う（2段階の確認を通る）
            ph.cardTurn = s.turnId;
            await page.click('[data-view=hand]').catch(() => {}); await wait(120); await check('21-hand-usable');
            const b = page.locator('#vwBody .hbtns .main').first();
            if (await b.count()) { await b.click().catch(() => {}); await wait(60); await check('22-hand-confirm'); const c = page.locator('#vwBody .hbtns .main').first(); if (await c.count()) await c.click({ timeout: 1000 }).catch(() => {}); ph.cards = (ph.cards || 0) + 1; }
            if (await page.locator('#viewer:not([hidden])').count()) await page.click('#vwClose').catch(() => {});
          } else await page.click('#spinBtn', { timeout: 1000, force: true }).catch(() => {});
        } else if (!s.mine && s.stage === 'moving') {
          await check('11-watching');
          for (const v of ['status', 'hand', 'map']) {
            const key = v + (s.hand ? '-some' : '-none');
            if (ph.views.has(key) || seen.has(W + '-20-' + key)) continue;
            ph.views.add(key);
            await page.click(`#nav [data-view=${v}]`, { timeout: 800 }).catch(() => {}); await wait(v === 'map' ? 500 : 80); await check('20-' + key); await page.click('#vwClose', { timeout: 800 }).catch(() => {});
            break;
          }
        }
        await wait(70);
      }
    };
    const guard = (async () => {
      let last = '', at = Date.now();
      while (!done) {
        const s = await st().catch(() => null); if (!s) break;
        const k = s.stage + s.seq + (s.event ? s.event.id + JSON.stringify(s.event.detail || 0) : '') + s.currentId + s.phase;
        if (k !== last || s.phase === 'over') { last = k; at = Date.now(); }
        if (Date.now() - at > (process.env.FAST ? 8000 : 25000)) { done = true; for (const p of phones) await p.page.screenshot({ path: path.join(OUT, 'zz-stuck-' + p.width + '.png') }); await host.screenshot({ path: path.join(OUT, 'zz-stuck-host.png') }); throw new Error('進行が止まった: ' + JSON.stringify({ stage: s.stage, cur: s.currentId, ev: s.event, pending: s.pending }).slice(0, 900)); }
        await wait(500);
      }
    })();
    await Promise.race([Promise.all(phones.map(drive)), guard]);
    await wait(process.env.FAST ? 500 : 5000);
    await shot(host, 'h-over-final');
    for (const x of await host.evaluate(() => window.__emoji())) problems.add('大画面 結果 ' + x);
    done = true; await hostLoop; await guard;
    const s = await st();
    console.log('順位:', s.ranking.map((r) => `${r.rank}位 ${r.name} $${r.money}（${r.job}）`).join(' / '));
    console.log('家:', s.players.map((p) => p.name + ':' + (p.house ? p.house.regionId + '/' + p.house.gradeId + '/' + p.house.roof + (p.house.sold ? '/売却' : '') : 'なし')).join('  '), ' 大画面の家:', await host.evaluate(() => document.querySelectorAll('.k3d-house').length));
    for (const ph of phones) { const v = await ph.page.evaluate(() => window.__vib); console.log(ph.name, '番', ph.turns.size, '回 / 振動', v, '回 / カード', ph.cards || 0, '枚'); if (v) problems.add(ph.name + ' 振動が残っている ' + v); }
    console.log('撮影', seen.size, '枚 →', path.relative(ROOT, OUT));
  } catch (e) { console.error('失敗:', e.message); process.exitCode = 1; } finally {
    done = true;
    console.log('コンソールエラー:', errors.length); [...new Set(errors)].slice(0, 12).forEach((e) => console.log('  ' + e));
    console.log('画面の問題:', problems.size); [...problems].slice(0, 40).forEach((e) => console.log('  ' + e));
    if (errors.length || problems.size) process.exitCode = 1;
    await browser.close(); srv.kill();
  }
})();
