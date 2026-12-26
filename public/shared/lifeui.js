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
  function salary(v) { return !v ? '給料なし' : usd() ? (v.type === 'fixed' ? D.fmt(v.amount) : D.list(v.bands)) : v.type === 'fixed' ? v.amount + '万円' : v.bands.join('／') + '万円'; }
  function payType(v) { return !v ? '' : v.type === 'fixed' || v === 'fixed' ? '固定給' : '変動給'; }
  function limitText(n) { return n == null ? '給料日のたび' : 'ゲーム中 ' + n + '回'; }

  // 職業カード（上：分野と職業名／中：図案／下：給料と能力）
  // o.after … 今の段階・昇給を含めた給料。o.used … この職業の能力を使った回数
  function jobCard(job, o) {
    o = o || {};
    var v = o.after || (job.payType === 'fixed' ? { type: 'fixed', amount: job.fixedSalary } : { type: 'variable', bands: job.payBands });
    var n = function (x) { return usd() ? D.fmt(x) : String(x); }, unit = function () { return usd() ? null : h('small', null, '万円'); };
    var left = job.ability.limit == null ? null : Math.max(0, job.ability.limit - (o.used || 0));
    return h('article', { class: 'jobcard cat-' + job.category + (o.class ? ' ' + o.class : ''), 'aria-label': job.name },
      h('header', null, h('span', { class: 'jc-field' }, job.field), h('b', { class: 'jc-name' }, job.name)),
      h('div', { class: 'jc-art' }, I.svg(job.iconKey, { label: job.name + 'の図案' })),
      h('div', { class: 'jc-pay' }, h('span', { class: 'jc-type' }, payType(v)),
        v.type === 'fixed' ? h('b', null, n(v.amount), unit())
          : h('span', { class: 'jc-bands' }, ['低', '中', '高'].map(function (t, i) { return h('span', null, h('i', null, t), h('b', null, n(v.bands[i]))); }), unit())),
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
  var KIND = { '移動': 'move', '防御': 'guard', '住宅': 'home', 'キャリア': 'career', '収入': 'income', '交流': 'social', 'チャンス': 'chance', '探索': 'local' };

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
  // ゴールの精算の内訳（0円の項目は出さない）
  function resultRows(r) {
    return [['現金', yen(r.cash)], r.sale ? ['住宅', signed(r.sale)] : null, r.treasure ? ['お宝', signed(r.treasure)] : null, r.stock ? ['株', signed(r.stock)] : null, r.bonus ? ['着順ボーナス', signed(r.bonus)] : null, r.debt ? ['約束手形の返済', signed(-r.debt), 'down'] : null];
  }
  function colorOf(def, kind, id) { var l = def.housing[kind]; return (l.filter(function (c) { return c.id === id; })[0] || l[0]); }

  window.LifeUI = { yen: yen, short: short, spark: spark, move: move, resultRows: resultRows, signed: signed, salary: salary, payType: payType, limitText: limitText, jobCard: jobCard, handCard: handCard, facts: facts, houseSvg: houseSvg, colorOf: colorOf };
})();
