'use strict';
/* phone-ui.js の場面の並び。撮影のたびに、はみ出し・押しやすさ・廃止した表示が残っていないかを調べる */
module.exports = async ({ run, ok, wait }) => {
  const one = async (w, hh) => {
    const c = await run(w, hh), { T, p, g, D, me, other, calls, shot, card, at, go, home, villa, roll } = c, $ = (f, a) => p.evaluate(f, a);
    const until = async (f, a) => { for (let i = 0; i < 60; i++) { if (await $(f, a)) return true; await wait(50); } return false; };
    const spin = (v) => { g.testSpin = () => v; g.stage = 'await_spin'; g.pending = { purpose: 'move' }; g.doSpin(me.id, false); g.testSpin = null; g.resolveSpin(); g.emit(); };
    const job = (ab) => D.jobs.find((j) => j.ability.id === ab).id;
    await shot('ロビー');
    g.start(); g.currentId = me.id; g.beginTurn(me.id); me.hand = []; g.emit();
    await shot('就職前・自分の番');
    ok(await $(() => document.querySelector('#meJob').hidden && document.querySelector('#meJob').getBoundingClientRect().height === 0), T + '就職前は職業の行がない');
    ok(await $(() => document.querySelector('#turnbox').innerText.trim() === 'あなたの番！'), T + '自分の番は「あなたの番！」だけ');
    const cardH = await $(() => document.querySelector('#me').offsetHeight);
    const nav = await $(() => { const b = [...document.querySelectorAll('#nav button')].map((x) => { const r = x.getBoundingClientRect(), i = x.querySelector('.vi').getBoundingClientRect(), l = x.querySelector('.vl').getBoundingClientRect(); return { t: x.innerText.replace(/\s+/g, ''), w: Math.round(r.width), h: Math.round(r.height), i: i.width, iy: Math.round(i.top), ly: Math.round(l.bottom), lh: l.height }; }), n = document.querySelector('#nav').getBoundingClientRect(), s = document.querySelector('#spinBtn').getBoundingClientRect(); return { b, h: n.height, gap: n.top - s.bottom, end: n.bottom, H: innerHeight }; });
    ok(nav.b.length === 3 && nav.b.map((x) => x.t).join() === 'ステータス,手札0/3,マップ', T + 'ナビは3項目 ' + nav.b.map((x) => x.t));
    ok(nav.b.every((x) => Math.abs(x.w - nav.b[0].w) <= 1 && x.h === nav.b[0].h && x.i === nav.b[0].i && x.iy === nav.b[0].iy && Math.abs(x.ly - nav.b[0].ly) <= 1 && x.lh < 24), T + 'ナビの幅・高さ・アイコン・文字の位置がそろう ' + JSON.stringify(nav.b));
    ok(nav.h >= 64 && nav.h <= 72 && nav.gap >= 8 && Math.abs(nav.end - nav.H) < 1, T + 'ナビは画面の下に固定され、「回す」に重ならない ' + JSON.stringify([nav.h, nav.gap, nav.end, nav.H]));
    g.beginTurn(other.id); g.emit(); await shot('就職前・相手の番');
    ok(await $(() => /次はあなた/.test(document.querySelector('#turnbox').innerText)), T + '相手の番の表示');

    // ---- A ----
    at('T01'); g.stage = 'await_spin'; g.askId = g.nid(); g.emit(); await shot('就職後・自分の番');
    ok(await $((n) => document.querySelector('#meJob').innerText === n, g.job(me.job).name), T + '就職後は職業名だけ');
    ok((await $(() => document.querySelector('#me').offsetHeight)) <= cardH + 12, T + '情報カードの高さ');
    go('T01'); await shot('A-収入');
    const sh = await $(() => { const s = getComputedStyle(document.querySelector('#sheet')), b = getComputedStyle(document.querySelector('#okBtn')), k = getComputedStyle(document.querySelector('#sheetBack')); return [s.backgroundColor, b.backgroundColor, k.backgroundColor, s.borderTopLeftRadius, document.querySelector('#okBtn').offsetHeight, document.activeElement.id, document.querySelector('#game').inert, document.querySelector('#sheet').getAttribute('aria-labelledby')]; });
    ok(sh[0] === 'rgb(255, 253, 247)' && sh[1] === 'rgb(36, 93, 64)' && sh[2] === 'rgba(0, 0, 0, 0.4)' && sh[3] === '18px' && sh[4] >= 48 && sh[4] <= 56, T + 'シートの色と寸法 ' + sh);
    ok(sh[5] === 'sheet' && sh[6] === true && sh[7] === 'shTitle', T + 'シートに読み上げと操作の位置が移り、後ろは押せない');
    const minus = D.tiles.find((t) => t.event.type === 'money' && t.event.delta < 0 && +t.id.slice(1) < 13); go(minus.id); await shot('A-支出');
    at('T01', { job: job('retryMove') }); me.uses = {}; spin(D.jobs.find((j) => j.id === job('retryMove')).ability.on[0]); await shot('A-出目と能力');
    go('T10'); await shot('A-給料');
    go(D.tiles.find((t) => t.event.type === 'talk').id); await shot('A-トーク');
    go(D.tiles.find((t) => t.event.type === 'chance' && t.event.threshold && +t.id.slice(1) > 24).id); await shot('A-チャンス');
    // ---- B ----
    go('T13', { unfork: ['T13'] }); await shot('B-分岐');
    const vs = await $(() => [...document.querySelectorAll('.vs')].map((x) => { const r = x.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.height), Math.round(r.width)]; }));
    ok(vs.length === 2 && String(vs[0]) === String(vs[1]), T + 'Bの2案は横並びで同じ大きさ ' + JSON.stringify(vs));
    // 地図を見て戻っても、選択はそのまま
    const ev0 = g.event.id; await p.click('[data-peek=map]'); await until(() => window.__jgmap && window.__jgmap.M.w > 0); await shot('選択中に開いたマップ', 700);
    ok(await $(() => !document.querySelector('#vwTurn').hidden), T + '選択待ちの間、マップに戻るボタンが出る');
    await p.click('#vwTurn'); await wait(120); ok(g.event.id === ev0 && await $(() => !document.querySelector('#sheet').hidden && document.querySelectorAll('.vs').length === 2), T + 'マップから戻ると同じ選択画面');
    const n0 = calls.choose; await $(() => { const b = document.querySelector('.vs'); b.click(); b.click(); b.click(); }); await wait(250);
    ok(calls.choose === n0 + 1, T + '続けて押しても送信は1回 ' + (calls.choose - n0));
    go('T10', { job: job('retryPay') , with: () => { me.uses = {}; } }, [D.jobs.find((j) => j.id === job('retryPay')).ability.on[0]]); await shot('B-給料の回し直し');
    // ---- C ----
    at('T01'); card('C02'); spin(6); await shot('C-寄り道チケット');
    ok(await $(() => { const t = document.querySelector('#sheet').innerText; return /出目は6/.test(t) && /出目を1減らして進む/.test(t) && /使って5マス進む/.test(t) && /カードを使わず6マス進む/.test(t) && !/回し直/.test(t); }), T + 'Cの文言が出目と効果に一致 ' + (await $(() => document.querySelector('#sheet').innerText.replace(/\n/g, '|'))));
    at('T01'); card('C02'); card('C03'); spin(6); await shot('C-カード2枚');
    go(minus.id, { with: () => card('C04') }); await shot('C-お守り');
    const cardTile = D.tiles.find((t) => t.event.type === 'card').id;
    go(cardTile); await shot('C-カード獲得');
    go(cardTile, { with: () => { card('C01'); card('C08'); card('C10'); } }); await shot('C-手札の入れ替え');
    const T_ = D.assets.treasure, S = T_.items.map((x) => g.treasureStock[x.id]);
    for (const [nm, it] of [['お宝', T_.items[1]], ['お宝（一点もの）', T_.items[7]]]) { me.treasures = []; for (const x of T_.items) g.treasureStock[x.id] = x.id === it.id ? 1 : 0; go('T75'); await shot('C-' + nm, it.stock === 1 ? 600 : 420); }
    T_.items.forEach((x, i) => { g.treasureStock[x.id] = S[i]; });
    // ---- 保険・株・約束手形 ----
    me.insurance = {}; go('T72'); await shot('保険の加入');
    const w0 = await $(() => { window.__mo = 0; new MutationObserver((l) => l.forEach((m) => { if (m.attributeName === 'hidden') window.__mo++; })).observe(document.querySelector('#sheet'), { attributes: true }); document.querySelectorAll('#sheet .pick')[0].click(); document.querySelectorAll('#sheet .pick')[1].click(); return document.querySelector('#confirmBtn').innerText; });
    ok(/\$650/.test(w0), T + '2つ選ぶと合計の保険料 ' + w0); await shot('保険を2つ選ぶ');
    ok(await $(() => window.__mo === 0), T + '選び直してもシートは閉じない');
    await p.click('#confirmBtn'); await wait(200); ok(me.insurance.life === 'active' && me.insurance.auto === 'active' && me.money === 4350, T + '保険に加入 ' + me.money);
    go('T76', {}, [1]); await shot('A-保険の適用');
    ok(await $(() => { const t = document.querySelector('#sheet').innerText; return /損失\s*−\$1,500/.test(t) && /自動車保険\s*\+\$1,200/.test(t) && /実際の支払い\s*−\$300/.test(t); }), T + '損失・保険・実際の支払いが1画面');
    home(); me.insurance.fire = undefined; go('T79', { money: 700 }, [1]); await shot('A-保険なし・約束手形');
    ok(g.owed(me).length === 2 && await $(() => /約束手形2枚/.test(document.querySelector('#sheet').innerText)), T + '足りない分は約束手形 ' + g.owed(me).length);
    me.properties = { primary: null, villa: null }; me.stock = { shares: 1, cost: 1000, realized: 0, trades: 1 }; go('T73'); await shot('株の取引');
    go('T78', {}, [8]); await shot('株価の変動と取引');
    ok(await $((v) => document.querySelector('#sheet').innerText.includes(v), '$' + g.market.price.toLocaleString('en-US')), T + '株価がサーバーと同じ');
    // ---- 仕事・家 ----
    me.job = null; go('T08', { job: null }); await shot('就職の候補');
    await $(() => document.querySelectorAll('#sheet .pick')[1].click()); await p.click('#confirmBtn'); await shot('就職の決定');
    go(D.tiles.find((t) => t.event.review).id); if (g.stage !== 'choice') { g.advance(); } await shot('キャリアの見直し');
    await $(() => { const b = document.querySelectorAll('#sheet .pick:not([disabled])'); b[Math.min(1, b.length - 1)].click(); }); await shot('キャリアを選んだところ');
    go(D.tiles.find((t) => t.event.type === 'training').id, { with: () => card('C06') }); await shot('C-研修');
    const pick = (key) => { const o = g.event.options.find((x) => !x.disabled && x.key.startsWith(key)); ok(o, T + '選べる：' + key + ' / ' + g.event.options.map((x) => x.key)); if (o) g.choose(me.id, false, o.key, g.event.id); g.emit(); };
    const text = () => $(() => document.querySelector('#sheet').innerText.replace(/\s+/g, ' ')), drain = () => { for (let i = 0; i < 6 && g.event && g.event.options; i++) { const o = g.event.options.find((x) => ['skip', 'none', 'no'].includes(x.key)); if (!o) break; g.choose(me.id, false, o.key, g.event.id); } g.emit(); };
    go('T47', { money: 30000 }); await shot('自宅-種類'); pick('k:house'); await shot('家-地域'); pick(''); await shot('家-大きさ'); pick(''); await shot('家-色と確認', 1500);
    go('T47', { money: 30000 }); pick('k:condo'); await shot('マンション-確認', 1500); pick('buy'); ok(me.properties.primary && me.properties.primary.type === 'condo' && me.money === 21000, T + 'マンションを買った ' + me.money); await shot('マンションを買った', 900);
    go('T56', { money: 5000 }); await shot('別荘-お金が足りない'); ok(!me.properties.villa && await $(() => /別荘は見送り：所持金が足りません/.test(document.body.innerText)), T + '足りないときは買えない理由が出る');
    go('T56', { money: 40000 }); await shot('別荘-種類'); pick('v:'); await shot('別荘-確認', 1500); pick('buy'); ok(me.properties.villa, T + '別荘を買った'); await shot('別荘を買ったあとの保険'); drain();
    // ---- 家族 ----
    me.family = { relationship: 'single', partner: null, kids: 0 }; const m0 = 5000;
    for (const [id, n] of [['T82', '出会い'], ['T83', '交際'], ['T84', '結婚'], ['T85', '家族']]) { go(id, { money: m0 }); await shot('家族-' + n); pick('yes'); if (g.stage === 'moving') { g.land(me); g.emit(); } await shot('家族-' + n + 'の結果'); }
    ok(me.family.relationship === 'married' && me.family.kids >= 1 && me.money === m0, T + '家族が増えてもお金は変わらない ' + me.money);
    // ---- 閲覧 ----
    at('T55', { money: 8200 }); home(); villa(); g.stage = 'await_spin'; g.askId = g.nid(); card('C01'); card('C04'); me.treasures = [{ id: 'R05', tileId: 'T75' }, { id: 'R02', tileId: 'T81' }]; me.insurance = { life: 'used', auto: 'active' }; me.stock = { shares: 2, cost: 2100, realized: 100, trades: 3 }; g.owed(me).length || me.debts.push({ id: 1, tileId: 'T54', principal: 1000, face: 1100, paid: false }); other.tileId = 'T55'; g.emit();
    await wait(150); await shot('自分の番・使えるカードあり');
    await p.click('#nav [data-view=status]'); await shot('ステータス（資産の内訳）');
    const a = g.assetsOf(me); ok(a.estimate === a.cash + a.house + a.treasure + a.stock - a.due - a.debt && await $((v) => document.querySelector('.facts .total').innerText.includes(v), '$' + a.estimate.toLocaleString('en-US')), T + '純資産の見込みが内訳の合計');
    await $(() => { document.querySelector('#vwBody').scrollTop = 420; }); await shot('ステータス（つづき）', 200);
    await p.click('.vw-tabs [data-view=hand]'); await shot('手札');
    const sent = JSON.stringify(calls);
    await p.click('.vw-tabs [data-view=map]'); await until(() => window.__jgmap && window.__jgmap.M.w > 0); await shot('マップ・全体', 500);
    const all = await $(() => { const m = window.__jgmap, M = m.M; return m.L.tiles.filter((t) => { const q = m.screen(t.id); return q[0] < 4 || q[1] < 4 || q[0] > M.w - 4 || q[1] > M.h - 4; }).map((t) => t.id); });
    ok(!all.length, T + '最初に全86マスが見える（外：' + all + '）');
    // すべてのマスを、拡大して実際に押して開く
    const opened = await $(async () => { const m = window.__jgmap, cv = document.querySelector('.mp-cv'), bad = []; m.zoomBy(3); for (const t of m.L.tiles) { m.close(); m.M.ox += m.M.w / 2 - m.screen(t.id)[0]; m.M.oz += m.M.h / 2 - m.screen(t.id)[1]; const r = cv.getBoundingClientRect(), q = m.screen(t.id), o = { bubbles: true, pointerId: 1, isPrimary: true, clientX: r.left + q[0] + 3, clientY: r.top + q[1] - 3 }; cv.dispatchEvent(new PointerEvent('pointerdown', o)); cv.dispatchEvent(new PointerEvent('pointerup', o)); const h = document.querySelector('.mp-panel h3'); if (m.M.sel !== t.id || !h || h.textContent !== t.event.title) bad.push(t.id + '→' + m.M.sel); } m.close(); m.fitAll(); return bad; });
    ok(!opened.length, T + '全マスを押して詳細が開く ' + opened.slice(0, 6));
    await p.click('.mp-tools button:nth-child(3)'); await shot('マップ・現在地', 250);
    ok(await $((id) => { const m = window.__jgmap, q = m.screen(id); return m.M.rel.at === id && Math.abs(q[0] - m.M.w / 2) < 2 && Math.abs(q[1] - m.M.h / 2) < 2; }, me.tileId), T + '現在地がサーバーの位置と一致');
    await p.click('.mp-tools button:nth-child(4)'); await $(() => document.querySelector('.mp-chip[data-kind=treasure]').click()); await shot('マップ・お宝で絞り込み', 250);
    await $(() => { const m = window.__jgmap; m.open('T81', null, true); }); await shot('マップ・お宝の詳細', 250);
    await $(() => { const m = window.__jgmap; document.querySelector('.mp-chip[data-kind=all]').click(); m.fitAll(); const q = m.screen('T59'), cv = document.querySelector('.mp-cv'), r = cv.getBoundingClientRect(), o = { bubbles: true, pointerId: 1, clientX: r.left + q[0] + 5, clientY: r.top + q[1] }; cv.dispatchEvent(new PointerEvent('pointerdown', o)); cv.dispatchEvent(new PointerEvent('pointerup', o)); }); await shot('マップ・近くの候補', 250);
    ok(await $(() => document.querySelectorAll('.mp-near button').length > 1), T + '小さい表示では近くのマスも候補に出る');
    // 指2本で拡大しても、縦横の比は変わらない
    const pin = await $(() => { const m = window.__jgmap, cv = document.querySelector('.mp-cv'), r = cv.getBoundingClientRect(), k0 = m.M.k, f = (t, id, x, y) => cv.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: id, clientX: r.left + x, clientY: r.top + y })); m.close(); f('pointerdown', 1, 100, 100); f('pointerdown', 2, 140, 140); f('pointermove', 1, 90, 90); f('pointermove', 1, 60, 60); f('pointermove', 2, 190, 190); f('pointerup', 1, 60, 60); f('pointerup', 2, 190, 190); const a = m.screen('T00'), b = m.screen('T30'), A = m.L.byId.get('T00').anchor, B = m.L.byId.get('T30').anchor; return [m.M.k / k0, Math.abs((b[0] - a[0]) / (B.x - A.x) - (b[1] - a[1]) / (B.z - A.z)), m.M.sel]; });
    ok(pin[0] > 1.5 && pin[1] < 1e-6 && pin[2] === null, T + '2本指で拡大・縦横比は固定・誤って開かない ' + pin);
    await p.click('.mp-list-btn'); await shot('マップ・一覧', 200); ok(await $(() => document.querySelectorAll('.mp-row').length === 86), T + '一覧に86マス'); await p.click('.mp-list-btn');
    await $(() => window.__jgmap.fitAll()); me.tileId = 'T56'; me.progress = g.board.progressOf('T56', me.forkChoices); g.emit(); ok(await until(() => window.__jgmap.M.rel.at === 'T56'), T + 'サーバーの位置が変わると地図も変わる');
    await c.ctx.setOffline(true); ok(await until(() => !document.querySelector('.mp-sync').hidden), T + '切断中は「未同期」'); await shot('マップ・未同期', 200); await c.ctx.setOffline(false); ok(await until(() => document.querySelector('.mp-sync').hidden), T + '再接続で消える');
    ok(JSON.stringify(calls) === sent, T + 'マップの操作はサーバーに何も送らない');
    await p.setViewportSize({ width: hh, height: w }); await wait(300); ok(await $(() => { const m = window.__jgmap; return m.M.w > m.M.h * 0.8 && m.M.w === Math.round(document.querySelector('.mp-stage').getBoundingClientRect().width); }), T + '横向きにしても地図が合う'); await p.setViewportSize({ width: w, height: hh }); await wait(200);
    // 古い保存（できごと）からの復帰
    await $(() => { const u = JSON.parse(localStorage.getItem('jg_ui')); u.view = 'log'; localStorage.setItem('jg_ui', JSON.stringify(u)); window.addEventListener('pagehide', () => 0); }); await p.reload(); ok(await until(() => window.__jg && window.__jg.state && document.querySelector('.vw-tabs [data-view=status]').getAttribute('aria-selected') === 'true' && !document.querySelector('#viewer').hidden), T + '以前の「できごと」の保存からはステータスに戻る'); await p.click('#vwClose');
    // ---- ゴールと結果 ----
    go('T71', { money: 8200 }); await shot('査定-はじめ'); ok(g.event.kind === 'appraisal' && await $(() => !document.querySelector('#spinBtn').disabled || /回/.test(document.querySelector('#sheet').innerText)), T + '査定のルーレットを自分で回せる');
    for (let n = 1; g.event && g.event.kind === 'appraisal'; n++) { const x = me.properties[g.event.detail.slot]; g.doSpin(me.id, false); g.emit(); await shot('査定' + n + '-回転', 900); g.resolveSpin(); g.emit(); await shot('査定' + n + '-結果', 900); ok((await text()).includes('$' + x.appraisal.value.toLocaleString('en-US')), T + '査定額がサーバーと同じ'); g.advance(); g.emit(); }
    await shot('ゴールの精算');
    ok(await $((v) => document.querySelector('.sh-num b').innerText === v, '$' + me.result.total.toLocaleString('en-US')), T + '精算の合計がサーバーと同じ');
    other.goaled = true; other.finishOrder = 2; other.result = { cash: 5000, sale: 0, treasure: 0, stock: 0, bonus: 1500, debt: 0, total: 6500 }; other.money = 6500; g.finish(); g.emit(); await shot('最終結果', 800);
    ok(await $(() => window.__vib === 0), T + '保存が残っていても振動しない');
    ok(!c.errs.length, T + 'エラーなし ' + c.errs.slice(0, 3));
  };
  await Promise.all([one(390, 844), one(320, 568), one(430, 932)]);
};
