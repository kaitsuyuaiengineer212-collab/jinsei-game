'use strict';
/*
 * スマホ画面の場面ごとの確認と撮影（実ブラウザ＋本物のサーバー。約1分）
 *   場面はサーバーの中のゲームを直接その状態にして作る。画面・通信・ルールは本番と同じもの。
 *   node test/phone-ui.js          … 390×844・320×568・430×932 を同時に
 */
const path = require('path'), fs = require('fs'), net = require('net'), crypto = require('crypto');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, '..', 'screenshots', 'phone');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else { fails.push(m); console.log('  ✘ ' + m); } };
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });

const inspect = () => {
  const out = [], W = innerWidth, H = innerHeight, vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  if (document.documentElement.scrollWidth > W) out.push('横にはみ出し');
  for (const e of document.querySelectorAll('.sheet *, .viewer *, .game *, .result *')) {
    if (!vis(e) || e.closest('svg') || e.closest('.wheel-box')) continue;
    const r = e.getBoundingClientRect(), strip = e.closest('.mp-legend, .mp-near');
    if (!strip && !e.closest('.burst') && (r.right > W + 1 || r.left < -1)) out.push('画面外 ' + e.className);
    if (e.tagName === 'BUTTON' && (r.height < 43.5 || r.width < 43.5)) out.push('小さいボタン ' + (e.id || e.className || e.textContent) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
    if (!e.children.length && e.textContent.trim() && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow === 'hidden' && !/name|on|oj|rn/.test(e.className)) out.push('文字が切れる ' + e.textContent.slice(0, 20));
  }
  const text = document.body.innerText;
  if (/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text)) out.push('絵文字');
  if (/残り\s*\d+\s*秒|できごと|振動|仕事はこれから|回してね/.test(text)) out.push('廃止した文言');
  if (/\d万|円/.test(text)) out.push('円の表記 ' + (text.match(/.{0,8}(\d万|円).{0,5}/) || [''])[0]);
  if (document.querySelector('.sh-time, .prog, #btnVib, [data-view=log], progress')) out.push('廃止した部品');
  const sh = document.querySelector('#sheet');
  if (!sh.hidden && document.querySelector('#viewer').hidden) {
    const b = sh.querySelector('.sh-btns button:not([disabled]), .vs, .paper button');
    if (b) { const r = b.getBoundingClientRect(); if (r.bottom > H + 1 || r.top < 0) out.push('主な操作が画面の外'); }
    if (sh.getBoundingClientRect().bottom > H + 1) out.push('シートが下にはみ出し');
  }
  return out;
};

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  process.env.PORT = String(await freePort());
  const log = console.log; console.log = () => {}; const { rooms, server } = require('../server.js'); await wait(400); console.log = log;
  const BASE = 'http://localhost:' + process.env.PORT, br = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' })), io = require('socket.io-client').io;

  async function run(width, height) {
    const T = `${width}×${height} `, shotDir = path.join(OUT, width + 'x' + height); fs.mkdirSync(shotDir);
    const host = io(BASE, { transports: ['websocket'], forceNew: true }); await new Promise((r) => host.on('connect', r));
    const code = (await new Promise((r) => host.emit('host:create', { board: 'kamakura-86-v4' }, r))).code, g = rooms.get(code).game, D = g.board.def;
    const mate = io(BASE, { transports: ['websocket'], forceNew: true }); await new Promise((r) => mate.on('connect', r));
    const ctx = await br.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error' && !/INTERNET_DISCONNECTED|WebSocket/.test(m.text())) errs.push(m.text()); });
    await p.addInitScript(() => { window.__vib = 0; navigator.vibrate = () => { window.__vib++; return true; }; localStorage.setItem('jg_vib', 'on'); });
    await p.goto(BASE + '/play?room=' + code); await p.fill('#nameInput', 'あおい'); await p.click('#joinBtn'); await p.waitForSelector('#game:not([hidden])');
    const mr = await new Promise((r) => mate.emit('player:join', { code, pid: crypto.randomBytes(12).toString('hex'), name: 'けんた' }, r));
    const me = [...g.players.values()].find((x) => x.id !== mr.playerId), other = g.players.get(mr.playerId);
    const calls = { choose: 0, spin: 0, ack: 0, useCard: 0 }; for (const [k, f] of [['choose', 'choose'], ['spin', 'doSpin'], ['ack', 'ack'], ['useCard', 'useCard']]) { const o = g[f].bind(g); g[f] = (...a) => { calls[k]++; return o(...a); }; }
    const later = g.later.bind(g); let frozen = false; g.later = (ms, fn) => { if (!frozen) return later(ms, fn); g.clearTimer(); };
    let k = 0; const seen = [];
    const shot = async (name, ms = 420) => { await wait(ms); await p.screenshot({ path: path.join(shotDir, String(++k).padStart(2, '0') + '-' + name + '.png') }); const bad = await p.evaluate(inspect); ok(!bad.length, T + name + '：' + [...new Set(bad)].slice(0, 4).join(' ／ ')); seen.push(name); };
    // 場面づくり
    const card = (type) => { const c = { iid: 'c' + g.nid(), type }; me.hand.push(c); return c; };
    const at = (id, o = {}) => { frozen = true; g.clearTimer(); g.phase = 'playing'; g.currentId = me.id; g.flow = null; g.prompt = null; g.event = null; g.motion = null; g.spin = null; g.mods = {}; g.after = null; me.done = {}; me.hand = []; me.pendingCard = null; me.debts = []; me.tileId = id; me.forkChoices = Object.assign({ T13: 'T14', T36: 'T37' }, o.fork); for (const f of o.unfork || []) delete me.forkChoices[f]; me.progress = g.board.progressOf(id, me.forkChoices); if (o.job !== null) { if (me.job !== (o.job || 'J02')) g.setJob(me, o.job || 'J02'); } me.money = o.money == null ? 5000 : o.money; g.pending = { purpose: 'move' }; g.turnId++; };
    const roll = (l) => { const base = g.rng; g.rng = (m) => (m === 10 && l.length ? l.shift() : base(m)); };
    // 1つ手前から進めて、着地（または通過）の処理を本物のルールで動かす
    const go = (id, o = {}, dice) => { const fk = Object.assign({ T13: 'T14', T36: 'T37' }, o.fork), prev = D.tiles.find((t) => t.next.includes(id) && (t.next.length === 1 || fk[t.id] === id)).id; at(prev, o); if (o.with) o.with(); if (dice) roll(dice.slice()); g.stage = 'moving'; g.motion = { id: g.nid(), playerId: me.id, requestedSteps: 1, plannedPath: o.passing ? [id, g.board.tile(id).next[0]] : [id], from: prev, cursor: 0, remaining: 1 }; g.step(); if (g.stage === 'moving' && !o.passing) g.land(me); g.emit(); };
    const home = () => { const v = D.housing.prices.west.compact; me.properties = { primary: { id: 'west-0', slot: 'primary', type: 'house', name: '西鎌倉のコンパクト', place: '西鎌倉', regionId: 'west', gradeId: 'compact', plotId: 'west-0', wall: 'ivory', roof: 'charcoal', price: v.purchase, pricePaid: v.purchase, maintenance: v.maintenance, base: v.base || v.resale, sold: false, appraisal: null }, villa: null }; };
    const villa = () => { me.properties.villa = { id: 'coast-0', slot: 'villa', type: 'villa', name: '七里ヶ浜・白いテラスの別荘', place: '七里ヶ浜', price: 15000, pricePaid: 15000, maintenance: 300, base: 17500, sold: false, appraisal: null }; };
    return { T, p, g, D, me, other, calls, shot, card, at, roll, go, home, villa, errs, host, mate, ctx, code, BASE, seen, freeze: (v) => { frozen = v; }, width, height };
  }
  try { await require('./phone-scenes.js')({ run, ok, wait, OUT }); } catch (e) { fails.push(String(e && e.stack || e)); }
  await br.close(); server.close();
  console.log(`スマホ画面：${pass}件成功・${fails.length}件失敗`); for (const f of fails) console.log('  ✘ ' + f);
  process.exit(fails.length ? 1 : 0);
})();
