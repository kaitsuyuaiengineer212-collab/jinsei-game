/*
 * ルール第2版の表示部品（スマホ・大画面で共通）：職業カード、手札、給料の表記、家の簡易図
 * 文字は必ず textContent で入れる。文字を画像に焼き込まない。
 */
(function () {
  'use strict';
  var J = window.JG, I = window.JGIcons, h = J.h, s = J.s;

  // 金額の表記は部屋の通貨に合わせる（J.setCurrency）
  var usd = J.usd, D = window.JGMoney && window.JGMoney.usd;
  function yen(n) { return usd() ? D.fmt(n) : (n < 0 ? '−' : '') + Math.abs(n) + '万円'; }
  function signed(n) { return usd() ? D.signed(n) : (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(n) + '万円'; }
  function short(n) { return usd() ? D.fmt(n) : n + '万'; }
  function salary(v) { return !v ? '給料なし' : usd() ? (v.type === 'fixed' ? D.fmt(v.amount) : D.fmt(v.bands[0]) + '〜' + D.fmt(v.bands[2])) : v.type === 'fixed' ? v.amount + '万円' : v.bands[0] + '〜' + v.bands[2] + '万円'; }
  function payType(v) { return !v ? '' : v.type === 'fixed' || v === 'fixed' ? '固定給' : '変動給'; }
  // 給料の見せ方：固定給は額を大きく1つ、変動給は「出目の範囲 → 基本給」の表
  function payTable(v) {
    if (v.type === 'fixed') return h('div', { class: 'pay-t' }, h('div', { class: 'pay-h' }, h('span', { class: 'jc-type' }, '固定給'), h('b', null, yen(v.amount))), h('p', null, '給料日ごとに受け取る'));
    return h('div', { class: 'pay-t' }, h('div', { class: 'pay-h' }, h('span', { class: 'jc-type' }, '変動給')), h('p', null, '給料日ごとにルーレットで決まる'),
      h('table', null, h('thead', null, h('tr', null, h('th', { scope: 'col' }, '出目'), h('th', { scope: 'col' }, '基本給'))),
        h('tbody', null, v.bands.map(function (b, k) { return h('tr', null, h('th', { scope: 'row' }, window.JGMoney.rollText(k)), h('td', null, yen(b))); }))));
  }
  function limitText(n) { return n == null ? '給料日のたび' : 'ゲーム中 ' + n + '回'; }

  // 職業カード（上：分野と職業名／中：図案／下：給料と能力）
  // o.after … 今の段階・昇給を含めた給料。o.used … この職業の能力を使った回数
  function jobCard(job, o) {
    o = o || {};
    var v = o.after || (job.payType === 'fixed' ? { type: 'fixed', amount: job.fixedSalary } : { type: 'variable', bands: job.payBands });
    var left = job.ability.limit == null ? null : Math.max(0, job.ability.limit - (o.used || 0));
    return h('article', { class: 'jobcard cat-' + job.category + (o.class ? ' ' + o.class : ''), 'aria-label': job.name },
      h('header', null, h('span', { class: 'jc-field' }, job.field), h('b', { class: 'jc-name' }, job.name)),
      h('div', { class: 'jc-art' }, I.svg(job.iconKey, { label: job.name + 'の図案' })),
      h('div', { class: 'jc-pay' }, payTable(v)),
      h('div', { class: 'jc-ability' }, h('b', null, job.ability.name), h('p', null, job.ability.text),
        h('span', { class: 'jc-limit' }, o.used ? '残り ' + left + '回' : limitText(job.ability.limit))));
  }

  // イベントカード
  function handCard(c, extra) {
    return h('article', { class: 'hcard kind-' + (KIND[c.kind] || 'move') + (c.usable || c.inPrompt ? ' usable' : '') },
      h('div', { class: 'hc-art' }, I.svg(c.iconKey)),
      h('div', { class: 'hc-body' }, h('div', { class: 'hc-head' }, h('b', null, c.name), h('span', { class: 'hc-kind' }, c.kind)),
        h('p', null, c.text), h('p', { class: 'hc-when' }, '使えるとき：' + c.when), extra || null));
  }
  var KIND = { '移動': 'move', '防御': 'guard', '住宅': 'home', 'キャリア': 'career', '収入': 'income', '予約': 'income', '対戦': 'chance', '攻撃': 'guard', '交流': 'social', 'チャンス': 'chance', '探索': 'local' };

  // 見出しと値の表
  function facts(rows) {
    return h('dl', { class: 'facts' }, rows.filter(Boolean).map(function (r) { return h('div', { class: r[2] || '' }, h('dt', null, r[0]), h('dd', null, r[1])); }));
  }

  // 家の簡易図（3Dを使えない端末用。等級で大きさ・棟数・庭が変わる）
  function houseSvg(gradeId, wall, roof) {
    var g = s('svg', { viewBox: '0 0 200 130', class: 'house-svg', role: 'img', 'aria-label': '家の見た目' });
    var dark = J.shade(wall, -0.12);
    function rect(x, y, w, hh, f) { g.appendChild(s('rect', { x: x, y: y, width: w, height: hh, rx: 2, fill: f })); }
    function poly(p, f) { g.appendChild(s('polygon', { points: p, fill: f, 'stroke-linejoin': 'round' })); }
    function block(x, y, w, hh, rh) {
      rect(x, y, w, hh, wall); rect(x + w - 8, y, 8, hh, dark);
      poly((x - 7) + ',' + (y + 2) + ' ' + (x + w / 2) + ',' + (y - rh) + ' ' + (x + w + 7) + ',' + (y + 2), roof);
    }
    function win(x, y) { rect(x, y, 13, 12, '#fff'); rect(x + 1.5, y + 1.5, 10, 9, '#6f9dbd'); }
    function tree(x, y, r) { rect(x - 2, y, 4, 12, '#8a6a4a'); g.appendChild(s('circle', { cx: x, cy: y - r * 0.5, r: r, fill: '#6aa65a' })); }
    g.appendChild(s('ellipse', { cx: 100, cy: 112, rx: 92, ry: 14, fill: '#cfe3b4' }));
    if (gradeId === 'compact') { block(66, 74, 62, 36, 24); win(76, 84); rect(100, 86, 13, 24, '#7a5236'); tree(148, 96, 9); }
    else if (gradeId === 'standard') { block(56, 48, 70, 62, 26); win(66, 58); win(100, 58); win(66, 84); block(112, 84, 34, 26, 14); rect(122, 90, 12, 20, '#7a5236'); tree(42, 94, 11); rect(150, 108, 34, 5, '#c9ccd0'); }
    else { block(38, 40, 84, 70, 30); win(48, 52); win(74, 52); win(98, 52); win(48, 82); block(104, 66, 56, 44, 22); win(114, 78); rect(138, 86, 13, 24, '#7a5236'); rect(20, 104, 30, 8, '#5f9e4e'); rect(160, 104, 26, 8, '#5f9e4e'); tree(26, 90, 12); tree(178, 92, 11); }
    return g;
  }
  // 株価の小さな折れ線（過去の数回）
  function spark(hist, w, hh) {
    w = w || 120; hh = hh || 40;
    var lo = Math.min.apply(null, hist), hi = Math.max.apply(null, hist), n = hist.length, g = s('svg', { viewBox: '0 0 ' + w + ' ' + hh, class: 'spark', role: 'img', 'aria-label': '株価の動き：' + hist.map(yen).join('、') });
    var P = hist.map(function (v, i) { return [n < 2 ? w - 6 : 6 + (w - 12) * i / (n - 1), hi === lo ? hh / 2 : hh - 6 - (hh - 12) * (v - lo) / (hi - lo)]; });
    if (n > 1) g.appendChild(s('polyline', { points: P.map(function (p) { return p.map(function (x) { return x.toFixed(1); }).join(','); }).join(' '), fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
    else g.appendChild(s('line', { x1: 6, x2: w - 6, y1: hh / 2, y2: hh / 2, stroke: 'currentColor', 'stroke-width': 2, 'stroke-dasharray': '3 5', 'stroke-linecap': 'round' }));
    g.appendChild(s('circle', { cx: P[n - 1][0], cy: P[n - 1][1], r: 4, fill: 'currentColor' }));
    return g;
  }
  // 前回からの動き（矢印の形と符号でも分かるようにする）
  function move(d) { return h('span', { class: 'mv ' + (d > 0 ? 'up' : d < 0 ? 'down' : 'flat') }, s('svg', { viewBox: '0 0 12 12', 'aria-hidden': 'true' }, s('path', { d: d > 0 ? 'M6 2l5 8H1Z' : d < 0 ? 'M6 10L1 2h10Z' : 'M1 5h10v2H1Z', fill: 'currentColor' })), d ? signed(d) : '変化なし'); }
  // 物件の購入条件と、ゴールの査定（出目・倍率・売値）の表
  function pct(p) { var d = p - 100; return d ? (d > 0 ? '＋' : '−') + Math.abs(d) + '％' : '基準どおり'; }
  function rollRange(r) { return r.from === r.to ? String(r.from) : r.from + '〜' + r.to; }
  function appraisalTable(rows, roll) {
    return h('table', { class: 'apr' }, h('thead', null, h('tr', null, h('th', { scope: 'col' }, '出目'), h('th', { scope: 'col' }, '査定'), h('th', { scope: 'col' }, '売値'))),
      h('tbody', null, rows.map(function (r) { return h('tr', { class: (r.pct > 100 ? 'up' : r.pct < 100 ? 'down' : '') + (roll >= r.from && roll <= r.to ? ' hit' : '') }, h('th', { scope: 'row' }, rollRange(r)), h('td', null, pct(r.pct)), h('td', null, yen(r.value))); })));
  }
  function termRows(q) {
    return [['購入額', yen(q.price), 'strong'], ['買ったあとの現金', q.balance < 0 ? 'あと ' + yen(-q.balance) : yen(q.balance), q.balance < 0 ? 'down' : ''], q.maintenance ? ['点検費', q.checks ? yen(q.maintenance) + ' × ' + q.checks + '回' : 'なし'] : null, ['基準査定額', yen(q.base)], ['ゴールの査定', yen(q.low) + '〜' + yen(q.high)]];
  }
  var SLOT = { primary: '自宅', villa: '別荘' };
  // 査定の結果：基準 → 変化 → 売値
  function appraisalView(d) {
    return h('div', { class: 'apr-v ' + (d.pct > 100 ? 'up' : d.pct < 100 ? 'down' : '') }, h('div', null, h('small', null, '基準'), h('b', null, yen(d.base))), h('i', { 'aria-hidden': 'true' }), h('div', null, h('small', null, '出目 ' + d.roll), h('b', null, pct(d.pct))), h('i', { 'aria-hidden': 'true' }), h('div', { class: 'sum' }, h('small', null, '売却'), h('b', null, yen(d.value))));
  }
  // 査定のたびの順位。前の並びから新しい並びへ、行がすべって入れ替わる
  function rankOf(l, id) { for (var i = 0; i < l.length; i++) if (l[i].id === id) return i + 1; return 0; }
  function rankText(d, id) {
    var a = rankOf(d.before, id), b = d.after ? rankOf(d.after, id) : a;
    return a === b ? (d.after ? b + '位のまま' : 'いま ' + b + '位') : a + '位 → ' + b + '位';
  }
  function standings(d, players, id) {
    if (!d.before || !d.after || d.after.length < 2) return null;
    var a = rankOf(d.before, id), b = rankOf(d.after, id), by = {};
    players.forEach(function (p) { by[p.id] = p; });
    // 11人以上：上位から順に、動く前と後の順位が両方入る範囲を出す（ふつう10行。それより大きく動いたときは、動いた範囲すべて）
    var N = d.after.length, hi = Math.min(N, Math.max(a, b) + 1), rows = Math.min(N, Math.max(10, Math.abs(a - b) + 2)), from = N > 10 ? Math.max(0, Math.min(Math.min(a, b) - 1, hi - rows)) : 0, to = N > 10 ? Math.min(N, from + rows) : N;
    return h('div', { class: 'std' + (N > 10 ? ' part' : '') },
      h('div', { class: 'std-h' + (b < a ? ' up' : b > a ? ' down' : '') }, h('b', null, rankText(d, id)), b < a && b === 1 ? h('span', null, 'いまトップ！') : null),
      h('div', { class: 'std-l' }, d.after.map(function (x, i) {
        if (i < from || i >= to) return null;
        var p = by[x.id] || { name: '', color: '#ccc' }, dy = rankOf(d.before, x.id) - 1 - i;
        return h('div', { class: 'std-w' }, h('i', null, String(i + 1)), h('div', { class: 'std-r' + (x.id === id ? ' me' : ''), style: { '--dy': dy } }, h('span', { class: 'std-c', style: { background: p.color } }), h('span', { class: 'std-n' }, p.name), p.goaled || x.id === id ? null : h('small', null, '旅の途中'), h('b', null, yen(x.v))));
      })),
      d.after.some(function (x) { return by[x.id] && !by[x.id].goaled && x.id !== id; }) ? h('p', null, '旅の途中の人は、現金と家だけの金額です') : null);
  }
  // マンション・別荘の簡易図（3Dを使えない端末用）
  function estateSvg(id) {
    var g = s('svg', { viewBox: '0 0 200 130', class: 'house-svg', role: 'img', 'aria-label': '建物の見た目' }), kind = String(id).split('-')[0], alt = /-1$/.test(id), up = /-2$/.test(id), top = /-3$/.test(id);
    function R(x, y, w, hh, f, r) { g.appendChild(s('rect', { x: x, y: y, width: w, height: hh, rx: r || 2, fill: f })); }
    g.appendChild(s('ellipse', { cx: 100, cy: 112, rx: 92, ry: 14, fill: kind === 'coast' ? '#eadfb8' : '#cfe3b4' }));
    if (kind === 'condo') { R(48, 18, 104, 92, '#efe6d4'); R(48, 14, 104, 6, '#8a6a52'); for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) { R(54 + x * 24, 26 + y * 20, 19, 10, '#6f9dbd'); R(53 + x * 24, 35 + y * 20, 21, 4, '#fff'); } R(90, 98, 20, 12, '#7a5236'); }
    else if (kind === 'coast' && up) { R(18, 66, 164, 40, '#f4e6cc'); R(70, 48, 84, 20, '#f4e6cc'); R(12, 61, 176, 6, '#5b7c86'); R(64, 43, 96, 6, '#5b7c86'); R(18, 67, 30, 39, '#c9824f'); R(58, 74, 116, 26, '#7fb4cf'); R(78, 52, 68, 9, '#7fb4cf'); R(8, 104, 184, 6, '#c79a63'); }
    else if (kind === 'coast' && top) { R(18, 72, 56, 34, '#fff8ea'); R(122, 52, 60, 54, '#fff8ea'); R(74, 34, 48, 72, '#fff8ea'); [[12, 72, 46, 60, 80], [116, 52, 152, 38, 188], [68, 34, 98, 16, 128]].forEach(function (q) { g.appendChild(s('polygon', { points: q[0] + ',' + q[1] + ' ' + (q[2] - 12) + ',' + q[3] + ' ' + (q[2] + 12) + ',' + q[3] + ' ' + q[4] + ',' + q[1], fill: '#c8643f' })); }); R(80, 48, 36, 52, '#7fb4cf'); R(26, 80, 40, 20, '#7fb4cf'); R(130, 60, 44, 14, '#7fb4cf'); R(130, 82, 44, 18, '#7fb4cf'); R(8, 104, 184, 6, '#e3d5b8'); }
    else if (kind === 'hill' && up) { R(40, 34, 30, 72, '#c08f5d'); g.appendChild(s('polygon', { points: '32,34 55,14 78,34', fill: '#56616a' })); R(45, 40, 20, 14, '#8fbcd0'); R(70, 62, 92, 34, '#8f5f3e'); g.appendChild(s('polygon', { points: '62,64 78,40 154,40 170,64', fill: '#56616a' })); R(84, 70, 56, 20, '#8fbcd0'); R(24, 94, 152, 5, '#c79a63'); [30, 74, 120, 166].forEach(function (x) { R(x, 98, 5, 12, '#5a3b28'); }); }
    else if (kind === 'hill' && top) { R(16, 72, 40, 34, '#efe5d2'); R(144, 72, 40, 34, '#efe5d2'); R(10, 64, 52, 10, '#36434a'); R(138, 64, 52, 10, '#36434a'); R(56, 76, 88, 30, '#b9b2a4'); R(56, 46, 88, 30, '#9b6a45'); g.appendChild(s('polygon', { points: '44,50 100,14 156,50', fill: '#36434a' })); g.appendChild(s('polygon', { points: '76,46 100,29 124,46', fill: '#8fbcd0' })); R(76, 50, 48, 54, '#8fbcd0'); R(24, 80, 24, 18, '#8fbcd0'); R(152, 80, 24, 18, '#8fbcd0'); R(28, 104, 144, 5, '#8a6a4a'); }
    else if (kind === 'coast') { R(40, 62, 110, 44, '#fbfaf4'); R(62, 34, 66, 30, '#f3f1e8'); R(36, 58, 118, 6, alt ? '#3f7fa6' : '#d8d2c2'); R(58, 30, 74, 6, alt ? '#3f7fa6' : '#d8d2c2'); R(48, 72, 58, 26, '#7fb4cf'); R(70, 42, 50, 17, '#7fb4cf'); R(28, 104, 144, 5, '#c79a63'); }
    else { R(42, 56, 104, 50, alt ? '#b9b2a4' : '#a97b52'); g.appendChild(s('polygon', { points: '32,58 94,22 156,58', fill: alt ? '#4a4f55' : '#3f5a48' })); R(54, 66, 60, 32, '#8fbcd0'); R(28, 104, 144, 5, '#8a6a4a'); }
    return g;
  }
  // ゴールの精算の内訳（0円の項目は出さない）
  function resultRows(r) {
    return [['現金', yen(r.cash)]].concat(r.sales ? r.sales.map(function (x) { return [SLOT[x.slot] + '（' + pct(x.pct) + '）', signed(x.value)]; }) : [r.sale ? ['住宅', signed(r.sale)] : null], [ r.treasure ? [r.appraised ? 'お宝の鑑定額（' + r.appraised.length + '個）' : 'お宝', signed(r.treasure)] : null, r.stock ? ['株', signed(r.stock)] : null, r.bonus ? ['着順ボーナス', signed(r.bonus)] : null, r.debt ? ['約束手形の返済', signed(-r.debt), 'down'] : null]);
  }
  // ゴールの精算で、はじめて値段を発表するお宝（同じものはまとめる）
  function treasures(list) {
    var by = {}, l = [];
    list.forEach(function (t) { if (by[t.name]) by[t.name].n++; else l.push(by[t.name] = { t: t, n: 1 }); });
    return h('ul', { class: 'trs' }, l.map(function (x) { return h('li', null, h('i', null, I.svg(x.t.iconKey)), h('span', null, x.t.name + (x.n > 1 ? '×' + x.n : '')), h('b', null, yen(x.t.price * x.n))); }));
  }
  function colorOf(def, kind, id) { var l = def.housing[kind]; return (l.filter(function (c) { return c.id === id; })[0] || l[0]); }

  window.LifeUI = { LATE: 'ゴールの前に時間が終わると、家や株は順位に入りません（現金だけで決まります）', yen: yen, short: short, spark: spark, move: move, resultRows: resultRows, treasures: treasures, signed: signed, salary: salary, payType: payType, payTable: payTable, appraisalTable: appraisalTable, appraisalView: appraisalView, standings: standings, rankText: rankText, termRows: termRows, estateSvg: estateSvg, pct: pct, SLOT: SLOT, limitText: limitText, jobCard: jobCard, handCard: handCard, facts: facts, houseSvg: houseSvg, colorOf: colorOf };
})();
