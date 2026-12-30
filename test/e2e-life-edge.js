'use strict';
/*
 * ルール第2版：例外時の確認（実ブラウザ・早送り。約1分）
 *   スマホの切断と復帰、読み直し、番が来ても閲覧を閉じない、家の演出を再接続で繰り返さない、
 *   表札の情報、2D表示、軽量表示、動きを減らす設定、旧盤面の部屋に戻る、くり返しリセットしても資源が増えない
 *   node test/e2e-life-edge.js
 */
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const net = require('net');
const crypto = require('crypto');
const { chromium } = require('playwright');
const { io } = require('socket.io-client');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'screenshots', 'life-edge');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((res) => { const s = net.createServer(); s.listen(0, () => { const p = s.address().port; s.close(() => res(p)); }); });
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else fail++; console.log((c ? '  ✔ ' : '  ✘ ') + m); };

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await freePort(), BASE = `http://localhost:${port}`;
  const srv = spawn(process.execPath, ['server.js'], { cwd: ROOT, stdio: 'ignore', env: Object.assign({}, process.env, { PORT: String(port), FAST: '1', JG_TEST: '1', JG_TEST_SPINS: '10*' }) });
  await wait(900);
  let browser;
  try { browser = await chromium.launch({ args: ['--use-gl=angle'] }); } catch (e) { browser = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle'] }); }
  const errors = [];
  const watch = (p, tag) => { p.on('pageerror', (e) => errors.push(tag + ': ' + e)); p.on('console', (m) => { if (m.type() === 'error' && !/ERR_INTERNET_DISCONNECTED|WebSocket connection/.test(m.text())) errors.push(tag + ': ' + m.text()); }); };
  const hostPage = async (query, opt) => {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 1920, height: 1080 } }, opt)), p = await ctx.newPage();
    watch(p, 'host' + query);
    // 進行役：110マス版の第2版は、競技を時間では進めず、大画面の「次へ」で進める
    p.on('dialog', (d) => d.accept());
    await p.addInitScript(() => setInterval(() => { const b = document.querySelector('#miniNext'); if (b && b.offsetHeight) b.click(); }, 250));
    await p.goto(BASE + '/host3d' + query);
    await p.waitForFunction(() => window.__jg && window.__jg.state, null, { timeout: 20000 });
    return p;
  };
  // 言われた所まで進めて止まる参加者
  const bot = async (code, name) => {
    const s = io(BASE, { transports: ['websocket'], forceNew: true }), b = { s, name, on: false, st: null, me: null }; s.on('me', (m) => { b.me = m; act(); });
    await new Promise((r) => s.on('connect', r));
    const act = () => {
      const t = b.st, ev = t && t.event; if (!b.on || !t || t.phase !== 'playing') return;
      if (b.stop && b.stop(t)) { b.on = false; return; }
      if (t.hostAway) { b.k = null; return; } // 大画面の返事が途切れている間は、スマホと同じく押さずに待つ（重いマシンの早送りで起きる）
      const k = [t.turnId, t.stage, t.askId, ev && ev.id, ev && ev.detail && ev.detail.step].join(); if (k === b.k) return; if (t.stage === 'choice' && !ev.options.some((o) => !o.disabled && o.key !== 'back') && !(b.me && b.me.eventId === ev.id && b.me.options.length)) return; b.k = k;
      if (t.stage === 'await_spin' && t.currentId === b.id) s.emit('player:spin', { askId: t.askId });
      else if (t.stage === 'event' && ev.actorId === b.id) s.emit('player:ack', { eventId: ev.id });
      else if (t.stage === 'choice' && ev.actorId === b.id) s.emit('player:choose', { key: (ev.options.find((o) => o.key === 'buy' && !o.disabled) || ev.options.find((o) => !o.disabled && o.key !== 'back') || b.me.options.find((o) => !o.disabled)).key, eventId: ev.id });
    };
    s.on('state', (t) => { b.st = t; act(); });
    b.go = (stop) => { b.on = true; b.k = null; b.stop = stop; act(); };
    const r = await new Promise((q) => s.emit('player:join', { code, pid: crypto.randomBytes(12).toString('hex'), name }, q));
    b.id = r.playerId;
    return b;
  };
  const until = async (fn, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await fn()) return true; await wait(40); } return false; };
  try {
    // ---- 家の演出・表札・読み直し ----
    const houses = (async () => {
      const host = await hostPage(''), code = await host.evaluate(() => window.__jg.state.code);
      const a = await bot(code, 'いえもち');
      await host.waitForFunction(() => window.__jg.view);
      await host.evaluate(() => { const v = window.__jg.view; window.__plays = 0; const f = v.playHouse.bind(v); v.playHouse = (id) => { window.__plays++; return f(id); }; });
      await host.click('#btnStart');
      a.go((t) => t.players[0].house && t.stage === 'await_spin');
      ok(await until(() => a.st.players[0].house && a.st.stage === 'await_spin'), '家を買うところまで進む');
      await host.waitForFunction(() => window.__jg.state.players[0].house && window.__plays > 0, null, { timeout: 8000 }).catch(() => {});
      const pv = await host.evaluate(() => [window.__plays, !!window.__jg.view.visit]);
      ok(pv[0] === 1, '購入すると、建築の演出を1回だけ始める（早送りでは次の操作で切り上げ） ' + pv);
      ok(await host.waitForFunction(() => !window.__jg.view.visit, null, { timeout: 6000 }).then(() => true, () => false), '演出のあと、通常のカメラに戻る');
      await host.waitForFunction(() => { const v = window.__jg.view, d = v.diag(); return !v.cam.tween && d.tileId === window.__jg.state.players[0].tileId && Math.abs(d.carX - 0.5) < 0.1 && d.carY > 0.58; }, null, { timeout: 8000 }).catch(() => {});
      const d = await host.evaluate(() => window.__jg.view.diag());
      ok(d.carX > 0.4 && d.carX < 0.6 && d.carY > 0.58 && d.carY < 0.78, `戻ったあとの車の位置 X${d.carX} Y${d.carY}`);
      const colors = await host.evaluate(() => { const p = window.__jg.state.players[0]; return p.house; });
      await host.reload();
      await host.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.view);
      await wait(700);
      ok(await host.evaluate(() => !window.__jg.view.visit && document.querySelectorAll('.k3d-house').length === 1), '読み直しても家は残り、演出は繰り返さない');
      ok(JSON.stringify(await host.evaluate(() => window.__jg.state.players[0].house)) === JSON.stringify(colors), '読み直しても色・区画が同じ');
      await host.evaluate(() => document.querySelector('.k3d-house').click());
      const info = await host.textContent('#toast');
      ok(/いえもちさんの家：.+・.+/.test(info), '表札を押すと持ち主・地域・等級が出る：' + info);
      a.go();
      ok(await until(() => a.st.phase === 'over'), '続きから最後まで進む');
      // 描画が重いマシンでは、早送りの対戦に大画面が遅れてついてくる。大画面に結果が出てから調べる
      const shown = () => host.waitForFunction(() => window.__jg.state.phase === 'over' && !document.querySelector('#result').hidden, null, { timeout: 30000 }); await shown(); await wait(400);
      const sold = await host.evaluate(() => { const e = document.querySelector('.k3d-house'); return e ? e.className + ' ' + e.textContent : ''; });
      ok(/sold/.test(sold), 'ゴール後も家が残り、売却済みと分かる：' + sold);
      // 資源：リセットと新しい家を繰り返しても増え続けない
      // 人形は組み合わせごとに1つだけ作って使い回すので、遊ぶほど種類がそろう。場面にある物と人形を除いた「行き場のない部品」だけを数える
      const dolls = new Set(), mem = async () => { const r = await host.evaluate(() => { // 部品は初めて映ったときに数えられるので、隠れている物も含めて一度描いてから数える（カメラの向きや場面で結果が変わらない）
        const v = window.__jg.view, l = [], hid = []; v.scene.traverse((o) => { if (!o.visible) { o.visible = true; hid.push(o); } if (o.isMesh && o.frustumCulled) { o.frustumCulled = false; l.push(o); } });
        v.renderer.render(v.scene, v.camera); l.forEach((o) => { o.frustumCulled = true; }); hid.forEach((o) => { o.visible = false; });
        const i = v.renderer.info.memory, seen = new Set(), dolls = []; v.scene.traverse((o) => { if (o.geometry) seen.add(o.geometry.uuid); }); v.cars.forEach((c) => c.obj.userData.riders.forEach((r) => dolls.push(r.o.geometry.uuid)));
        return { all: i.geometries, tex: i.textures, seen: [...seen], dolls };
      }); r.dolls.forEach((d) => dolls.add(d)); return [r.all - new Set([...r.seen, ...dolls]).size, r.tex]; };
      const sizes = [];
      for (let i = 0; i < 4; i++) {
        await host.evaluate(() => { const b = document.querySelector('#resetGo'); if (b) b.click(); });
        a.on = false; const h2 = host; h2.on('dialog', (x) => x.accept().catch(() => {}));
        await host.waitForFunction(() => document.querySelector('#conn').hidden, null, { timeout: 30000 }); // 部品を数える重い描画のあいだに通信が切れることがある。「再接続中」に押した操作は届かない
        await host.evaluate(() => [...document.querySelectorAll('#result button')].find((b) => /もう一回/.test(b.textContent)).click());
        if (!await until(() => a.st.phase === 'lobby')) throw Error('「もう一回」を押しても、待合室に戻らない'); await host.waitForFunction(() => window.__jg.state.phase === 'lobby', null, { timeout: 30000 }); await wait(400); sizes.push((await mem()).join('/'));
        await host.click('#btnStart'); a.go(); await until(() => a.st.phase === 'over'); await shown(); await wait(300); await mem();
      }
      const grow = (k) => sizes[3].split('/')[k] - sizes[1].split('/')[k];
      ok(grow(0) <= 0 && grow(1) <= 0, '4回あそび直しても、行き場のない3Dの部品が増えない（形/画像 ' + sizes.join(' → ') + '）');
      a.s.close(); await host.context().close();
    })();

    // ---- スマホの切断・読み直し ----
    const phones = (async () => {
      const host = await hostPage('?q=low'), code = await host.evaluate(() => window.__jg.state.code);
      const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
      const ph = await ctx.newPage(); watch(ph, 'phone');
      await ph.addInitScript(() => { navigator.vibrate = () => { localStorage.setItem('vib', String(Number(localStorage.getItem('vib') || 0) + 1)); return true; }; });
      const vib = () => ph.evaluate(() => Number(localStorage.getItem('vib') || 0));
      await ph.goto(`${BASE}/play?room=${code}`); await ph.fill('#nameInput', 'スマホ'); await ph.click('#joinBtn'); await ph.waitForSelector('#game:not([hidden])');
      const b = await bot(code, 'ボット');
      await host.click('#btnStart');
      await ph.waitForFunction(() => window.__jg.state.phase === 'playing' && window.__jg.state.currentId === window.__jg.myId);
      await wait(200);
      ok(await vib() === 0, '番が来ても振動しない');
      await ph.reload(); await ph.waitForFunction(() => window.__jg && window.__jg.linked && window.__jg.state); await wait(300);
      ok(await ph.evaluate(() => window.__jg.state.currentId === window.__jg.myId), '読み直しても同じ人として戻る');
      const ask0 = await ph.evaluate(() => window.__jg.state.askId);
      await ctx.setOffline(true);
      await ph.waitForFunction(() => /オフライン|再接続/.test(document.querySelector('#conn').textContent), null, { timeout: 8000 });
      ok(await ph.evaluate(() => document.querySelector('#spinBtn').disabled), '切断中は操作ボタンが押せない：' + (await ph.textContent('#conn')));
      await ph.screenshot({ path: path.join(OUT, 'phone-offline.png') });
      await ph.click('#nav [data-view=status]'); ok(await ph.isVisible('#vwBody'), '切断中でもステータスは見られる'); await ph.click('#vwClose');
      await ph.evaluate(() => document.querySelector('#spinBtn').dispatchEvent(new MouseEvent('click', { bubbles: true })));
      await wait(200); await ctx.setOffline(false);
      ok(await ph.waitForFunction(() => window.__jg.linked && /接続中/.test(document.querySelector('#conn').textContent), null, { timeout: 12000 }).then(() => true, () => false), '電波が戻ると自動でつながる');
      await wait(400);
      ok(await ph.evaluate(() => window.__jg.state.askId) === ask0, '切断中に押した操作が、あとから送られない');
      ok(await ph.evaluate(() => !document.querySelector('#spinBtn').disabled), '復帰後は操作できる');
      // 番が来ても、見ている画面を勝手に閉じない
      await ph.click('#spinBtn', { force: true });
      await until(() => ph.evaluate(() => window.__jg.state.stage === 'choice'));
      while (await ph.evaluate(() => window.__jg.state.currentId === window.__jg.myId)) { await ph.evaluate(() => { const x = document.querySelector('#sheet:not([hidden]) .vs:not([disabled]), #sheet:not([hidden]) .sh-btns button:not([disabled])'); if (x) x.click(); }); await wait(80); }
      await ph.click('#nav [data-view=map]');
      b.go((t) => t.currentId !== b.id && t.stage === 'await_spin');
      await ph.waitForFunction(() => window.__jg.state.currentId === window.__jg.myId && window.__jg.state.stage === 'await_spin', null, { timeout: 10000 });
      await wait(250);
      ok(await ph.isVisible('#viewer') && await ph.isVisible('.mp-cv') && await ph.isVisible('#vwTurn'), '閲覧中に番が来ても閉じず、「ゲームに戻る」が出る');
      await ph.screenshot({ path: path.join(OUT, 'phone-view-turn.png') });
      ok(await vib() === 0, '次の番でも振動しない');
      const low = await host.evaluate(() => { const v = window.__jg.view; return { q: v.quality, r: v.renderer.getPixelRatio(), shadow: v.renderer.shadowMap.enabled && v.sun.castShadow }; });
      ok(low.q === 'low', '軽量表示：' + JSON.stringify(low));
      await host.screenshot({ path: path.join(OUT, 'host-low.png') });
      b.s.close(); await ctx.close(); await host.context().close();
    })();

    // ---- 2D表示・動きを減らす・旧盤面の部屋 ----
    const modes = async () => {
      const run = async (query, opt, name) => {
        const host = await hostPage(query, opt), code = await host.evaluate(() => window.__jg.state.code), a = await bot(code, 'あ'), c = await bot(code, 'い');
        await host.click('#btnStart'); a.go(); c.go();
        await until(() => a.st.event && a.st.event.kind === 'house');
        await host.screenshot({ path: path.join(OUT, name + '-house.png') });
        const end = await until(() => a.st.phase === 'over', 25000);
        await wait(500); await host.screenshot({ path: path.join(OUT, name + '-over.png') });
        const r = await host.evaluate(() => ({ view: !!window.__jg.view, still: window.__jg.view && window.__jg.view.still, conf: document.querySelectorAll('.confetti').length, res: !document.querySelector('#result').hidden }));
        a.s.close(); c.s.close();
        return { end, r, host };
      };
      const [flat, calm] = await Promise.all([run('?mode=2d', {}, 'flat'), run('', { reducedMotion: 'reduce' }, 'calm')]);
      ok(flat.end && !flat.r.view && flat.r.res, '2D表示でも、仕事・家・結果まで遊べる');
      ok(calm.end && calm.r.still === true && calm.r.res && calm.r.conf === 0, '「動きを減らす」設定では、揺れ・紙吹雪なしで最後まで遊べる（紙吹雪 ' + calm.r.conf + '）');
      await flat.host.context().close(); await calm.host.context().close();
      const old = await hostPage('?board=kamakura-72-v1'), oc = await old.evaluate(() => window.__jg.state.code);
      await old.goto(BASE + '/host3d?room=' + oc);
      await old.waitForFunction(() => window.__jg && window.__jg.state && window.__jg.view);
      ok(await old.evaluate((c) => window.__jg.state.code === c && window.__jg.state.boardId === 'kamakura-72-v1' && window.__jg.state.ruleset !== 'life', oc), '前からある第1版の部屋は、第1版のまま開く');
      const pp = await old.context().newPage(); await pp.goto(`${BASE}/play?room=${oc}`);
      ok(!(await pp.$('.play2')), '第1版の部屋のスマホは、従来の画面のまま');
      await old.context().close();
    };
    // ---- 絵文字がどの画面にも残っていない（入口・旧45マス・第1版） ----
    const plain = async () => {
      const left = [], find = (p) => p.evaluate(() => { const re = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{FE0F}\u{26F6}]/u, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), o = []; let n; while ((n = w.nextNode())) if (!n.parentElement.closest('[data-raw],script,style') && re.test(n.data)) o.push(n.data.trim().slice(0, 30)); return o; });
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), top = await ctx.newPage(); watch(top, 'top');
      await top.goto(BASE + '/'); await wait(300); (await find(top)).forEach((x) => left.push('入口:' + x));
      await top.screenshot({ path: path.join(OUT, 'top.png') });
      for (const [url, who] of [['/host', '45マス'], ['/host3d?board=kamakura-72-v1', '第1版']]) {
        const hp = await ctx.newPage(); watch(hp, who); await hp.goto(BASE + url); await hp.waitForFunction(() => window.__jg && window.__jg.state);
        const code = await hp.evaluate(() => window.__jg.state.code), pc = await browser.newContext({ viewport: { width: 390, height: 844 } }), pp = await pc.newPage(); watch(pp, who + 'スマホ');
        await pp.goto(`${BASE}/play?room=${code}`); await pp.fill('#nameInput', 'あ'); await pp.click('#joinBtn'); await pp.waitForSelector('#game:not([hidden])');
        await hp.click('#btnStart');
        await pp.evaluate(() => setInterval(() => { const b = document.querySelector('.sheet:not([hidden]) .sh-btns button:not([disabled])'), s = document.getElementById('spinBtn'); if (b) b.click(); else if (!s.disabled) s.click(); }, 90));
        for (let i = 0; i < 60; i++) { (await find(hp)).forEach((x) => left.push(who + ':' + x)); (await find(pp)).forEach((x) => left.push(who + 'スマホ:' + x)); if (await hp.evaluate(() => window.__jg.state.phase === 'over')) break; await wait(150); }
        await hp.close(); await pc.close();
      }
      ok(!left.length, '入口・旧45マス・第1版の画面にも絵文字が残っていない ' + [...new Set(left)].slice(0, 8).join('、'));
      await ctx.close();
    };
    await Promise.all([houses, phones]); await Promise.all([modes(), plain()]);
  } catch (e) { fail++; console.error('失敗:', e); } finally {
    ok(!errors.length, 'コンソールエラー ' + errors.length + '件 ' + [...new Set(errors)].slice(0, 6).join(' | '));
    await browser.close(); srv.kill();
  }
  console.log(fail ? `✘ ${fail} 件失敗・${pass} 件合格` : `${pass} 件合格`);
  process.exit(fail ? 1 : 0);
})();
