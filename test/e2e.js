'use strict';
/*
 * ブラウザでの通しテスト（Playwright）
 *   npm i --no-save playwright && node test/e2e.js
 * 大画面 1920×1080 ＋ スマホ 390×844 ×4 をつなぎ、
 * ロビー → スタート → スマホでスピン → 同じ出目 → イベント → OKで次の人へ を確認してスクリーンショットを撮る。
 */
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const OUT = path.join(__dirname, '..', process.env.URL ? 'screenshots/live' : 'screenshots');
// URL=https://〜 を付けると、起動済みのサーバー（本番など）に対してテストする
const PORT = 3990 + Math.floor(Math.random() * 9);
const BASE = process.env.URL || `http://localhost:${PORT}`;
const errors = [];
let server, browser;

function check(cond, msg) {
  if (!cond) throw new Error('NG: ' + msg);
  console.log('  ✔ ' + msg);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  if (!process.env.URL) {
    server = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: Object.assign({}, process.env, { PORT: String(PORT) }), stdio: ['ignore', 'pipe', 'inherit'] });
    await new Promise((r) => server.stdout.on('data', (d) => { if (String(d).includes('起動')) r(); }));
  }

  // ダウンロード済みのブラウザがなければ、インストール済みの Google Chrome を使う
  try { browser = await chromium.launch(); } catch (e) { browser = await chromium.launch({ channel: 'chrome' }); }
  const watch = (page, label) => {
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`[${label}] ${m.text()}`); });
    page.on('pageerror', (e) => errors.push(`[${label}] ${e.message}`));
  };
  const shot = (page, name) => page.screenshot({ path: path.join(OUT, name + '.png') });

  // 大画面
  const hostCtx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const host = await hostCtx.newPage();
  watch(host, 'host');
  await host.goto(BASE + '/host');
  await host.waitForFunction(() => /^[A-Z]{4}$/.test(document.getElementById('roomCode').textContent));
  const code = await host.textContent('#roomCode');
  check(new URL(host.url()).searchParams.get('room') === code, `ルーム ${code} を作成し、URLが /host?room=${code} になる`);

  // スマホ4台
  const names = ['たろう', 'はなこ', 'けんじ', 'さくら'];
  const phones = [];
  for (let i = 0; i < 4; i++) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    watch(page, names[i]);
    await page.goto(`${BASE}/play?room=${code}`);
    await page.fill('#nameInput', names[i]);
    if (i === 0) await shot(page, '01_phone_join');
    await page.click('#joinBtn');
    await page.waitForSelector('#game:not([hidden])');
    phones.push({ page, name: names[i], pid: await page.evaluate(() => window.__jg.pid) });
  }
  await host.waitForFunction(() => window.__jg.state && window.__jg.state.players.length === 4);
  await host.waitForFunction(() => document.getElementById('qrBig').complete && document.getElementById('qrBig').naturalWidth > 0);
  await host.waitForTimeout(500);
  check(true, '4人がロビーに表示される');
  await shot(host, '02_host_lobby');
  await shot(phones[0].page, '03_phone_waiting');

  // スタート
  await host.click('#btnStart');
  await host.waitForFunction(() => window.__jg.state.phase === 'playing');
  const st0 = await host.evaluate(() => window.__jg.state);
  const cur = phones.find((p) => p.pid === st0.currentId);
  check(!!cur, `ゲーム開始・最初の手番は ${cur.name}`);
  await cur.page.waitForFunction(() => !document.getElementById('spinBtn').disabled);
  const other = phones.find((p) => p !== cur);
  check(await other.page.isDisabled('#spinBtn'), '手番でない人のスピンボタンは押せない');
  await host.waitForTimeout(400);
  await shot(host, '04_host_start');
  await shot(cur.page, '05_phone_myturn');

  // スピン
  await cur.page.click('#spinBtn', { force: true }); // ボタンが脈打つアニメーション中のため
  await host.waitForFunction(() => window.__jg.state.stage === 'spinning');
  await host.waitForTimeout(1500);
  await shot(host, '06_host_spinning');
  await shot(cur.page, '07_phone_spinning');
  const spin = await host.evaluate(() => window.__jg.state.spin);
  const stopped = (id) => window.__jg.wheel.lastSpinId === id && !window.__jg.wheel.spinning && window.__jg.wheel.value != null;
  await host.waitForFunction(stopped, spin.id, { timeout: 10000 });
  for (const p of phones) await p.page.waitForFunction(stopped, spin.id, { timeout: 10000 });
  await host.waitForTimeout(150);
  await shot(host, '08_host_result');
  await shot(cur.page, '09_phone_result');

  const readWheel = (page) => page.evaluate(() => ({ value: window.__jg.wheel.value, pointing: window.__jg.wheel.pointing(), angle: ((window.__jg.wheel.rotation % 360) + 360) % 360 }));
  const hw = await readWheel(host);
  check(hw.value === spin.value && hw.pointing === spin.value, `大画面のルーレットが出目 ${spin.value} で止まる（針の位置も一致）`);
  for (const p of phones) {
    const w = await readWheel(p.page);
    check(w.value === spin.value && w.pointing === spin.value && Math.abs(w.angle - hw.angle) < 0.01,
      `${p.name}のスマホも同じ出目・同じ角度（${w.angle.toFixed(2)}°）`);
  }

  // イベントまで進める（就職マスならもう一度スピン）
  const waitStage = () => host.waitForFunction((pid) => {
    const s = window.__jg.state;
    return s.currentId !== pid || (s.event && (s.stage === 'event' || s.stage === 'choice' || s.stage === 'await_spin'));
  }, cur.pid, { timeout: 20000 });
  await waitStage();
  let st = await host.evaluate(() => window.__jg.state);
  if (st.stage === 'await_spin' && st.event) {
    await host.waitForTimeout(500);
    await shot(host, '10_host_job_prompt');
    await shot(cur.page, '11_phone_job_prompt');
    check(true, `${cur.name}が就職マスに止まり、職業ルーレットを促される`);
    await cur.page.click('.sheet button');
    await host.waitForFunction(() => window.__jg.state.stage === 'event', null, { timeout: 15000 });
    st = await host.evaluate(() => window.__jg.state);
  }
  check(st.stage === 'event' && st.event.playerId === cur.pid, `イベント「${st.event.title}」が表示される`);
  await host.waitForTimeout(600);
  await shot(host, '12_host_event');
  await cur.page.waitForSelector('#okBtn');
  await shot(cur.page, '13_phone_event_ok');
  await other.page.waitForSelector('.sheet .sh-wait');
  await shot(other.page, '14_phone_event_waiting');
  const hostCard = await host.textContent('#eventCard');
  check(hostCard.includes(st.event.title) && hostCard.includes(cur.name), '大画面のイベントカードにプレイヤー名とタイトルが出る');

  // OKで次の人へ
  await cur.page.click('#okBtn');
  await host.waitForFunction((pid) => window.__jg.state.currentId !== pid && window.__jg.state.stage === 'await_spin', cur.pid);
  const st2 = await host.evaluate(() => window.__jg.state);
  const next = phones.find((p) => p.pid === st2.currentId);
  check(!!next && next !== cur, `OKで次の人（${next.name}）の番になる`);
  await next.page.waitForFunction(() => !document.getElementById('spinBtn').disabled);
  await host.waitForTimeout(500);
  await shot(host, '15_host_next_turn');
  await shot(next.page, '16_phone_next_turn');
  const banner = await host.textContent('#banner');
  check(banner.includes(next.name), `バナーが「${banner}」になる`);

  // リロードしても同じIDで復帰
  await next.page.reload();
  await next.page.waitForSelector('#game:not([hidden])');
  await next.page.waitForFunction(() => !document.getElementById('spinBtn').disabled);
  const count = await host.evaluate(() => window.__jg.state.players.length);
  check(count === 4, 'スマホをリロードしても同じプレイヤーとして復帰（人数は4人のまま）');

  // 結果発表（FAST モードのサーバーでボットが最後まで進め、画面を撮る）
  if (!process.env.URL) await resultScreen(watch, shot);
  else {
    // 本番では、大画面に出ているQRコードの参加URLが公開URLになっていることも確認
    const joinUrl = await host.textContent('#joinUrlSmall');
    check(joinUrl === `${BASE}/play?room=${code}`, `QRコードの参加URLが公開URL（${joinUrl}）`);
  }

  console.log('\nコンソールエラー: ' + errors.length + '件');
  errors.forEach((e) => console.log('  ' + e));
  check(errors.length === 0, 'コンソールエラーが0件');
  console.log('\n✅ E2E テスト合格。スクリーンショット: ' + OUT);
}

async function resultScreen(watch, shot) {
  const { io } = require('socket.io-client');
  const port = PORT + 20;
  const fast = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: Object.assign({}, process.env, { PORT: String(port), FAST: '1' }), stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => fast.stdout.on('data', (d) => { if (String(d).includes('起動')) r(); }));
  const base = `http://localhost:${port}`;
  try {
    const hostCtx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const host = await hostCtx.newPage();
    watch(host, 'host(fast)');
    await host.goto(base + '/host');
    await host.waitForFunction(() => /^[A-Z]{4}$/.test(document.getElementById('roomCode').textContent));
    const code = await host.textContent('#roomCode');
    // ボット3人＋スマホ画面1台（スマホは画面のボタンを自動で押す）
    const names = ['はなこ', 'けんじ', 'さくら'];
    const bots = [];
    for (let i = 0; i < 3; i++) {
      const s = io(base, { transports: ['websocket'], forceNew: true });
      const pid = 'e2ebot' + i + 'x' + Math.random().toString(36).slice(2, 8);
      await new Promise((r) => s.emit('player:join', { code, pid, name: names[i] }, r));
      const seen = new Set();
      s.on('state', (st) => {
        if (st.phase !== 'playing' || st.currentId !== pid) return;
        const k = st.stage + (st.event ? st.event.id : '') + ':' + (st.spin ? st.spin.id : '');
        if (seen.has(k)) return;
        if (st.stage === 'await_spin') { seen.add(k); s.emit('player:spin'); }
        else if (st.stage === 'event' && st.event && !st.event.auto) { seen.add(k); s.emit('player:ack'); }
        else if (st.stage === 'choice') { seen.add(k); s.emit('player:choose', { key: 'yes' }); }
      });
      bots.push(s);
    }
    const phoneCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const phone = await phoneCtx.newPage();
    watch(phone, 'phone(fast)');
    await phone.goto(`${base}/play?room=${code}`);
    await phone.fill('#nameInput', 'たろう');
    await phone.click('#joinBtn');
    await phone.waitForSelector('#game:not([hidden])');
    await phone.evaluate(() => {
      setInterval(() => {
        const b = document.querySelector('.sheet:not([hidden]) .sh-btns button:not([disabled])');
        if (b) b.click();
        else if (!document.getElementById('spinBtn').disabled) document.getElementById('spinBtn').click();
      }, 60);
    });
    await host.waitForFunction(() => window.__jg.state.players.length === 4);
    await host.click('#btnStart');
    // ゲーム途中：家族を乗せた車がボードに並んでいる様子
    await host.waitForFunction(() => window.__jg.state.phase === 'over' || (window.__jg.state.players.some((p) => p.kids > 0) && window.__jg.state.players.some((p) => p.married)), null, { timeout: 120000 });
    await shot(host, '17_host_family_cars');
    await shot(phone, '17_phone_family_cars');
    await host.waitForFunction(() => window.__jg.state.phase === 'over', null, { timeout: 120000 });
    const n = await host.evaluate(() => window.__jg.state.ranking.length);
    await host.waitForTimeout((n - 1) * 900 + 2600);
    await shot(host, '18_host_ranking');
    await phone.waitForSelector('#result:not([hidden])');
    await phone.waitForTimeout(700);
    await shot(phone, '19_phone_ranking');
    check(true, `ゲーム終了で結果発表（${n}人）が大画面とスマホに出る`);
    bots.forEach((b) => b.close());
  } finally {
    fast.kill();
  }
}

main()
  .then(async () => { await browser.close(); if (server) server.kill(); process.exit(0); })
  .catch(async (e) => {
    console.error('❌ ' + (e.stack || e));
    errors.forEach((x) => console.error('  ' + x));
    if (browser) await browser.close();
    if (server) server.kill();
    process.exit(1);
  });
