'use strict';
/*
 * 参加画面の読み込みがうまくいかないときも、参加できるか（だめなときは案内が出るか）
 *   ① 部品の読み込みが何回か失敗する  ② 読み込みが遅いうちに押す  ③ ずっと失敗したあと、電波が戻って押し直す
 *   ④ 返事が来ないまま止まる  ⑤ ふつうのとき、余計な読み込みをしない
 * 以前は、押すとページが部屋番号なしで開き直され、何も起きないように見えた。
 */
const path = require('path'), fs = require('fs'), net = require('net');
const { spawn } = require('child_process');
const { chromium, webkit, devices } = require('playwright');
const { io } = require('socket.io-client');
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) bad++; console.log((c ? '  ✔ ' : '  ✖ ') + m); };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (fn, ms = 10000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await Promise.resolve().then(fn).catch(() => false)) return Date.now() - t + 1; await wait(50); } return 0; };

(async () => {
  const port = await freePort(), B = 'http://localhost:' + port;
  const srv = spawn(process.execPath, ['server.js'], { cwd: path.join(__dirname, '..'), env: { ...process.env, PORT: String(port), FAST: '1' }, stdio: 'ignore' });
  const { defaultBrowserType, ...IPHONE } = devices['iPhone 13'], errs = [], socks = [], brs = [];
  // 部屋を1つ用意し、スマホを1台開く。hook で読み込みを邪魔する
  const open = async (br, board, hook) => {
    const h = io(B, { transports: ['websocket'], forceNew: true }), r = { names: [] }; socks.push(h);
    h.on('state', (s) => { r.names = s.players.map((p) => p.name); }); await new Promise((f) => h.on('connect', f));
    r.code = (await new Promise((f) => h.emit('host:create', { board }, f))).code;
    const cx = await br.newContext(IPHONE), p = r.p = await cx.newPage(); r.cx = cx;
    p.on('pageerror', (e) => errs.push(String(e)));
    if (hook) await hook(p, r);
    await p.goto(`${B}/play?room=${r.code}`, { waitUntil: 'commit' }); await p.waitForSelector('#joinBtn');
    r.press = async (name) => { if (name) await p.fill('#nameInput', name); await p.click('#joinBtn'); };
    r.kept = () => p.url().includes('room=' + r.code);
    r.msg = () => p.evaluate(() => { const e = document.querySelector('#joinError'); return e.hidden ? '' : e.textContent; });
    return r;
  };
  const failing = (file, times) => async (p, r) => { r.left = times; r.tried = 0; await p.route((u) => u.pathname.endsWith(file), (q) => { r.tried++; return r.left-- > 0 ? q.abort() : q.continue(); }); };
  const cases = [];
  const add = (label, f) => cases.push(async () => { try { await f(label); } catch (e) { ok(false, `${label}：途中で止まった ${String(e.message).slice(0, 120)}`); } });
  try {
    const boot = ['play.html', 'play2.html'].map((f) => (/window\.JGBoot = [\s\S]*?<\/script>/.exec(fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8')) || [f])[0]);
    ok(boot[0] === boot[1], '新旧2つの参加画面の見張り役が同じ中身');
    if (!await until(() => fetch(B + '/healthz').then((r) => r.ok))) throw new Error('サーバーが起動しない');
    const wk = await webkit.launch(); brs.push(wk);
    const cr = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' })); brs.push(cr);
    const P110 = 'kamakura-110-party-v1', OLD = 'classic-45';
    for (const [b, br, board] of [['Safari系', wk, P110], ['Chrome', cr, P110], ['Safari系・45マス', wk, OLD]]) {
      const last = board === OLD ? '/play.js' : '/play2.js';
      for (const file of ['/socket.io.js', '/common.js', last]) add(`${b}：${file} が2回失敗`, async (l) => {
        const r = await open(br, board, failing(file, 2)); await r.press('あおい');
        ok(await until(() => r.names.join() === 'あおい', 15000) && r.kept(), `${l}しても、押したまま待てば参加できる`);
      });
      add(`${b}：読み込みが遅い`, async (l) => {
        const r = await open(br, board, (p) => p.route((u) => u.pathname.endsWith('/socket.io.js'), async (q) => { await wait(2500); await q.continue().catch(() => {}); }));
        await r.press('けんた'); await wait(300);
        ok(r.kept() && /つないでいます/.test(await r.p.textContent('#joinBtn')), `${l}うちに押すと「つないでいます…」になる`);
        ok(await until(() => r.names.join() === 'けんた', 12000), `${l}ときも、つながりしだい参加できる`);
      });
      add(`${b}：書きかけの名前`, async (l) => {
        const r = await open(br, board, async (p) => { await p.addInitScript(() => { try { localStorage.jg_name = '前の名前'; } catch (e) { /* noop */ } }); await p.route((u) => u.pathname.endsWith(last), async (q) => { await wait(1500); await q.continue().catch(() => {}); }); });
        await r.p.fill('#nameInput', '新しい名前'); await r.p.waitForFunction(() => window.__jg);
        ok(await r.p.inputValue('#nameInput') === '新しい名前', `${l}が、読み込みの終わりで消えない`);
      });
      add(`${b}：ずっと失敗`, async (l) => {
        const r = await open(br, board, failing('/socket.io.js', 1e9)); await r.press('みさき');
        ok(await until(async () => /電波/.test(await r.msg()) && await r.p.isEnabled('#joinBtn'), 40000) && r.kept(), `${l}したら案内が出て、もう一度押せる（${await r.msg()}）`);
        ok((await r.p.textContent('#roomShow')).includes(r.code) && await r.p.isHidden('#roomField'), `${l}している間も、部屋番号が見えている`);
        ok(r.tried <= 12, `${l}しても、読み直しを繰り返しすぎない（${r.tried}回）`);
        r.left = 0; await r.press(); ok(await until(() => r.names.join() === 'みさき', 12000), `${l}したあと電波が戻れば、押し直して参加できる`);
      });
      add(`${b}：返事が来ない`, async (l) => {
        let hang = true; const r = await open(br, board, (p) => p.route((u) => u.pathname.endsWith('/socket.io.js'), (q) => { if (!hang) return q.continue(); }));
        await r.press('たろう'); ok(await until(async () => /電波/.test(await r.msg()) && await r.p.isEnabled('#joinBtn'), 30000), `${l}ときも、案内が出る（${await r.msg()}）`);
        hang = false; await r.p.click('#joinBtn'); await until(() => r.p.evaluate(() => !!window.__jg)); 
        ok(r.kept() && await r.p.inputValue('#nameInput') === 'たろう', `${l}あと押し直すと、部屋番号と名前を残して読み直す`);
        await until(async () => r.names.length || (await r.p.isEnabled('#joinBtn'))); if (!r.names.length) await r.p.click('#joinBtn');
        ok(await until(() => r.names.join() === 'たろう'), `${l}あとでも参加できる`);
      });
      add(`${b}：ふつうのとき`, async (l) => {
        const got = {}; const r = await open(br, board, (p) => p.on('request', (q) => { if (/\.js$/.test(new URL(q.url()).pathname)) { const k = new URL(q.url()).pathname; got[k] = (got[k] || 0) + 1; } }));
        await r.press('さくら'); ok(await until(() => r.names.join() === 'さくら'), `${l}、参加できる`);
        ok(Object.keys(got).length >= 6 && Object.values(got).every((x) => x === 1), `${l}、部品は1回ずつしか読まない`);
      });
    }
    for (let i = 0; i < cases.length; i += 6) await Promise.all(cases.slice(i, i + 6).map((f) => f()));
    ok(errs.length === 0, 'ページのエラーが0件' + (errs[0] ? `：${errs.length}件 ` + [...new Set(errs)].slice(0, 3).join(' / ') : ''));
  } finally { for (const b of brs) await b.close(); for (const s of socks) s.close(); srv.kill(); }
  console.log(bad ? `❌ ${bad} / ${n} 件失敗` : `✅ ${n} 件合格`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
