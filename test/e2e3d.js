'use strict';
/*
 * 鎌倉72マス 3D の通し確認（実ブラウザ）
 *   大画面 1920×1080 ＋ スマホ1台（画面操作）＋ ボット1人（Socket.IO）で最後まで遊び、
 *   READY・ルーレット・移動中・イベント・分岐・住宅・地図・結果を撮影する。
 *   出目はテスト注入（JG_TEST=1, JG_TEST_SPINS）で固定し、毎回同じ経路を通る。
 *   node test/e2e3d.js
 */
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const net = require('net');
const { chromium } = require('playwright');
const { io } = require('socket.io-client');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'screenshots', 'k3d-e2e');
const freePort = () => new Promise((res) => { const s = net.createServer(); s.listen(0, () => { const p = s.address().port; s.close(() => res(p)); }); });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0;
const ok = (m) => { passed++; console.log('  ✔ ' + m); };

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  for (const f of fs.readdirSync(OUT)) fs.unlinkSync(path.join(OUT, f));
  const port = await freePort();
  const BASE = `http://localhost:${port}`;
  const srv = spawn(process.execPath, ['server.js'], {
    cwd: ROOT, stdio: 'ignore',
    env: Object.assign({}, process.env, { PORT: String(port), JG_TEST: '1', JG_TEST_SPINS: process.env.JG_TEST_SPINS || '10*' })
  });
  await wait(900);
  let browser;
  try { browser = await chromium.launch({ args: ['--use-gl=angle'] }); } catch (e) { browser = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle'] }); }
  const errors = [];
  const watch = (page, tag) => {
    page.on('pageerror', (e) => errors.push(tag + ': ' + e));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(tag + ': ' + m.text()); });
  };
  const bot = { sock: null };
  try {
    const host = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    watch(host, 'host');
    await host.goto(BASE + '/host3d?board=kamakura-72-v1');
    await host.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.view, null, { timeout: 20000 });
    const code = await host.evaluate(() => window.__jg.state.code);
    const st = () => host.evaluate(() => window.__jg.state);
    ok('3D大画面が起動（WebGL）・ルーム ' + code);
    await wait(600);
    await host.screenshot({ path: path.join(OUT, '01_lobby.png') });

    // スマホ（画面操作）
    const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    watch(phone, 'phone');
    await phone.goto(`${BASE}/play?room=${code}`);
    await phone.fill('#nameInput', 'あおい');
    await phone.click('#joinBtn');
    await phone.waitForSelector('#game:not([hidden])');

    // ボット
    bot.sock = io(BASE, { transports: ['websocket'] });
    await new Promise((r) => bot.sock.on('connect', r));
    const botPid = 'bot' + Date.now();
    await new Promise((r) => bot.sock.emit('player:join', { code, pid: botPid, name: 'けんた' }, r));
    const seen = new Set();
    bot.sock.on('state', (s) => {
      if (s.phase !== 'playing' || s.currentId !== botPid) return;
      const k = s.stage + ':' + (s.event ? s.event.id : '') + ':' + (s.spin ? s.spin.id : '');
      if (s.hostAway) { seen.delete(k); return; } // 待機中は、スマホと同じく押さずに待つ
      if (seen.has(k)) return;
      seen.add(k);
      setTimeout(() => {
        if (s.stage === 'await_spin') bot.sock.emit('player:spin');
        else if (s.stage === 'event' && !s.event.auto) bot.sock.emit('player:ack', { eventId: s.event.id });
        else if (s.stage === 'choice') {
          const o = s.event.options;
          const pick = o.find((x) => ['community', 'business', 'r:yama', 'g:standard', 'buy', 'yes'].includes(x.key)) || o[0];
          bot.sock.emit('player:choose', { key: pick.key, eventId: s.event.id });
        }
      }, 700);
    });
    await host.waitForFunction(() => window.__jg.state.players.length === 2);
    await host.screenshot({ path: path.join(OUT, '02_lobby_joined.png') });
    await host.click('#btnStart');
    await host.waitForFunction(() => window.__jg.state.phase === 'playing');
    await wait(1800);
    await host.screenshot({ path: path.join(OUT, '03_ready_T00.png') });
    const d0 = await host.evaluate(() => window.__jg.view.diag());
    console.log('    READY T00 診断:', JSON.stringify(d0));
    if (!(d0.carX >= 0.4 && d0.carX <= 0.6 && d0.carY >= 0.6 && d0.carY <= 0.76)) throw new Error('車の画面位置が目安外');
    ok('READY：車が下寄り中央（X ' + d0.carX + ' / Y ' + d0.carY + '）、可視マス ' + d0.visible);

    // スマホ操作ループ
    const shots = { spin: false, moving: false, job: false, fork: false, forkPhone: false, house: false, housePhone: false, built: false, map: false, chance: false, pay: false };
    const t0 = Date.now();
    let lastStage = '';
    let stuckKey = '', stuckAt = Date.now();
    while (Date.now() - t0 < 8 * 60 * 1000) {
      const s = await st();
      const sk = s.stage + (s.event ? s.event.id : '') + (s.spin ? s.spin.id : '') + s.currentId;
      if (sk !== stuckKey) { stuckKey = sk; stuckAt = Date.now(); }
      else if (Date.now() - stuckAt > 25000) {
        await host.screenshot({ path: path.join(OUT, 'zz_stuck_host.png') });
        await phone.screenshot({ path: path.join(OUT, 'zz_stuck_phone.png') });
        throw new Error('進行が止まった: ' + JSON.stringify({ stage: s.stage, cur: s.currentId, ev: s.event, pending: s.pending }));
      }
      if (s.phase === 'over') break;
      const mine = s.currentId && s.players.find((p) => p.id === s.currentId).name === 'あおい';
      const key = s.stage + (s.event ? s.event.id : '') + (s.spin ? s.spin.id : '');
      if (s.stage === 'spinning' && !shots.spin) { await wait(1800); await host.screenshot({ path: path.join(OUT, '04_roulette.png') }); shots.spin = true; continue; }
      if (s.stage === 'moving' && !shots.moving) {
        await host.waitForFunction(() => { const m = window.__jg.state.motion; return m && m.cursor >= 3; }, null, { timeout: 8000 }).catch(() => {});
        await wait(120);
        await host.screenshot({ path: path.join(OUT, '05_moving.png') });
        const dm = await host.evaluate(() => window.__jg.view.diag());
        console.log('    FOLLOW 診断:', JSON.stringify(dm));
        shots.moving = true; continue;
      }
      if (s.stage === 'await_spin' && s.event && s.event.kind === 'job' && !shots.job) { await wait(700); await host.screenshot({ path: path.join(OUT, '06_job_event.png') }); shots.job = true; }
      if (s.stage === 'choice' && s.event.kind === 'fork' && !shots.fork) {
        await wait(1500);
        await host.screenshot({ path: path.join(OUT, '07_fork_choice.png') });
        const labels = await host.$$eval('.k3d-fork', (els) => els.filter((e) => !e.hidden).map((e) => e.textContent));
        if (labels.length !== 2) throw new Error('分岐ラベルが2つ出ていない: ' + labels);
        ok('分岐：3D上に2つのコース名（' + labels.join('／') + '）');
        shots.fork = true;
      }
      if (s.stage === 'event' && s.event.kind === 'chance' && !shots.chance) { await wait(500); await host.screenshot({ path: path.join(OUT, '08_chance_result.png') }); shots.chance = true; }
      if (s.stage === 'choice' && s.event.kind === 'house' && !shots.house) { await wait(1200); await host.screenshot({ path: path.join(OUT, '09_house_choice.png') }); shots.house = true; }
      if (!shots.built && s.players.some((p) => p.house && p.house.owning)) {
        await wait(1200);
        await host.screenshot({ path: path.join(OUT, '10_house_built.png') });
        const n = await host.evaluate(() => window.__jg.view.houses.size);
        if (n < 1) throw new Error('購入住宅が3Dに出ていない');
        ok('住宅：購入した家が区画に出現');
        shots.built = true;
      }
      if (!shots.map && mine && s.stage === 'event' && s.players.some((p) => p.progress > 25)) {
        await host.click('#miniWrap');
        await wait(400);
        await host.screenshot({ path: path.join(OUT, '11_map_popup.png') });
        const before = JSON.stringify((await st()).players.map((p) => p.tileId));
        await host.keyboard.press('Escape');
        const after = JSON.stringify((await st()).players.map((p) => p.tileId));
        if (before !== after || !(await host.$eval('#mapPop', (e) => e.hidden))) throw new Error('地図の開閉でゲーム状態が変わった/閉じない');
        ok('全体地図：開閉してもゲーム状態は不変、Escで閉じる');
        shots.map = true;
      }
      // スマホ側の操作
      if (mine && key !== lastStage) {
        if (s.stage === 'await_spin') {
          await phone.waitForSelector('#spinBtn:not([disabled])', { timeout: 5000 }).catch(() => {});
          // イベントシートが出ているときはシートのボタン、なければルーレット下のボタン
          const sheetBtn = await phone.$('#sheet .sh-btns button:not([disabled])');
          if (sheetBtn && await sheetBtn.isVisible()) await sheetBtn.click();
          else await phone.click('#spinBtn', { force: true });
          lastStage = key;
        } else if (s.stage === 'choice') {
          await phone.waitForSelector('#sheet .sh-btns button:not([disabled])', { timeout: 5000 });
          if (s.event.kind === 'fork' && !shots.forkPhone) { await phone.screenshot({ path: path.join(OUT, 'p1_phone_fork.png') }); shots.forkPhone = true; }
          if (s.event.kind === 'house' && !shots.housePhone) { await phone.screenshot({ path: path.join(OUT, 'p2_phone_house.png') }); shots.housePhone = true; }
          const want = { fork: s.event.tileId === 'T13' ? '創作挑戦' : '自然活用', house: '西鎌倉', training: '研修を受ける' }[s.event.kind];
          const labels = s.event.options.map((o) => o.label);
          let idx = want ? labels.findIndex((l) => l.includes(want)) : -1;
          if (idx < 0) idx = labels.findIndex((l) => /^(スタンダード|コンパクト|買う)/.test(l));
          if (idx < 0) idx = 0;
          await phone.locator('#sheet .sh-btns button').nth(idx).click();
          lastStage = key;
        } else if (s.stage === 'event') {
          await phone.waitForSelector('#okBtn:not([disabled])', { timeout: 5000 }).catch(() => {});
          await phone.click('#okBtn').catch(() => {});
          lastStage = key;
        }
      }
      await wait(150);
    }
    const end = await st();
    if (end.phase !== 'over') throw new Error('時間内に終わらなかった');
    for (const p of end.players) if (p.tileId !== 'T71' || p.progress !== 62) throw new Error('ゴール位置が不正 ' + p.name);
    const me = end.players.find((p) => p.name === 'あおい'), bt = end.players.find((p) => p.name === 'けんた');
    if (me.forkChoices.T13 !== 'T18' || me.forkChoices.T36 !== 'T37') throw new Error('スマホで選んだ分岐が反映されていない');
    if (bt.forkChoices.T13 !== 'T14' || bt.forkChoices.T36 !== 'T42') throw new Error('ボットの分岐が反映されていない');
    ok('最後まで進行（全員 T71・進捗62、分岐はそれぞれの選択どおり）');
    await wait(5500);
    await host.screenshot({ path: path.join(OUT, '12_result.png') });
    await phone.screenshot({ path: path.join(OUT, 'p3_phone_result.png') });
    ok('結果発表：大画面・スマホ');

    // 2D退避表示
    const flat = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    watch(flat, '2d');
    await flat.goto(`${BASE}/host3d?mode=2d`);
    await flat.waitForFunction(() => window.__jg && window.__jg.state);
    await wait(800);
    if (await flat.$eval('#fallback', (e) => e.hidden)) throw new Error('2D退避表示が出ていない');
    await flat.screenshot({ path: path.join(OUT, '13_fallback_2d_1366.png') });
    ok('WebGLなしの2D退避表示（同じ72データ）');
  } finally {
    if (bot.sock) bot.sock.close();
    await browser.close();
    srv.kill();
  }
  if (errors.length) { console.log('コンソールエラー:', errors); process.exit(1); }
  ok('コンソールエラー 0件');
  console.log(`\n✅ ${passed} 件合格（画像: screenshots/k3d-e2e/）`);
})().catch((e) => { console.error('✘', e); process.exit(1); });
