/*
 * 対戦・全員参加・乾杯の表示部品（大画面・スマホで共通）。大きさは置く場所の文字の大きさ（em）に合わせる
 * 勝敗・配札・金額はすべてサーバーが決めたものを並べるだけ。文字は必ず textContent で入れる
 */
(function () {
  'use strict';
  var J = window.JG, U = window.LifeUI, I = window.JGIcons, h = J.h, s = J.s;
  var off = 0; // サーバーの時計との差
  function sync(state) { if (state && state.now) off = state.now - Date.now(); }
  function left(at) { return Math.max(0, at - Date.now() - off); }
  // 競技の受付の残り（分:秒）
  function clock(at) { var t = Math.ceil(left(at) / 1000); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  // ゲーム全体の残り（分）
  function remain(state) {
    if (!state || !state.endsAt || state.phase !== 'playing') return '';
    var t = left(state.endsAt);
    return t > 60000 ? '残り' + Math.ceil(t / 60000) + '分' : t > 0 ? '残り1分' : 'まもなく終了';
  }
  // data-ends を持つ要素だけを、1秒ごとに書きかえる（画面全体は作り直さない）
  setInterval(function () { Array.prototype.forEach.call(document.querySelectorAll('[data-ends]'), function (e) { var t = clock(Number(e.dataset.ends)); if (e.textContent !== t) e.textContent = t; }); }, 500);
  function clockEl(at) { return at ? h('span', { class: 'pu-clock' }, '受付 あと', h('b', { dataset: { ends: at } }, clock(at))) : null; }

  var HAND = { g: ['rock', 'グー'], c: ['scissors', 'チョキ'], p: ['paper', 'パー'] };
  var SUIT = ['M12 2.500C9 6.500 4 9.300 4 13.600c0 2.500 1.900 4 3.900 4 1.300 0 2.400-.6 3.100-1.500-.1 2-.8 3.600-2.200 5.400h6.400c-1.400-1.800-2.100-3.400-2.200-5.400.7.9 1.800 1.500 3.100 1.500 2 0 3.900-1.500 3.900-4C20 9.300 15 6.500 12 2.500Z',
    'M12 21C7 16.500 3 13 3 8.700 3 5.800 5.200 3.800 7.700 3.800c1.800 0 3.400 1 4.300 2.700.9-1.700 2.500-2.700 4.300-2.700C18.800 3.800 21 5.800 21 8.700 21 13 17 16.500 12 21Z',
    'M12 2l7.500 10L12 22 4.500 12Z',
    'M12 2.500a4.300 4.300 0 0 1 3.700 6.500 4.300 4.300 0 1 1-2.400 7.300c.2 1.900.9 3.500 2.100 5.200H8.600c1.200-1.700 1.900-3.300 2.100-5.200A4.300 4.300 0 1 1 8.300 9 4.300 4.300 0 0 1 12 2.500Z'];
  var SUIT_NAME = ['スペード', 'ハート', 'ダイヤ', 'クラブ'], RANK = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
  function deck(c, cls) { // トランプ1枚。c がなければ裏
    if (!c) return h('span', { class: 'pu-card back ' + (cls || ''), role: 'img', 'aria-label': '裏向きのカード' });
    var r = RANK[c[0]] || String(c[0]);
    return h('span', { class: 'pu-card' + (c[1] === 1 || c[1] === 2 ? ' red' : '') + (cls ? ' ' + cls : ''), role: 'img', 'aria-label': SUIT_NAME[c[1]] + 'の' + r }, h('b', null, r), s('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, s('path', { d: SUIT[c[1]], fill: 'currentColor' })));
  }
  var PIP = { 1: [[12, 12]], 2: [[7, 7], [17, 17]], 3: [[6.5, 6.5], [12, 12], [17.5, 17.5]], 4: [[7, 7], [17, 7], [7, 17], [17, 17]], 5: [[6.5, 6.5], [17.5, 6.5], [12, 12], [6.5, 17.5], [17.5, 17.5]], 6: [[7, 6], [17, 6], [7, 12], [17, 12], [7, 18], [17, 18]] };
  function dice(d, cls) { // サイコロ2個。d がなければ、振る前の絵
    return h('span', { class: 'pu-dice ' + (cls || ''), role: 'img', 'aria-label': d ? 'サイコロの目 ' + d[0] + 'と' + d[1] : 'サイコロ2個' }, (d || [5, 2]).map(function (n) {
      return s('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, s('rect', { x: 1, y: 1, width: 22, height: 22, rx: 5, fill: '#fff', stroke: '#8d8b7c', 'stroke-width': 1.2 }), PIP[n].map(function (p) { return s('circle', { cx: p[0], cy: p[1], r: n === 1 ? 3.4 : 2.2, fill: n === 1 ? '#c8321f' : '#20302a' }); }));
    }));
  }
  function hand(k) { return h('span', { class: 'pu-hand', role: 'img', 'aria-label': HAND[k][1] }, I.svg(HAND[k][0])); }
  function person(state, id) { return J.findPlayer(state, id) || { id: id, name: '退出した人', color: '#999' }; }
  function who(state, id, my) { var p = person(state, id); return h('span', { class: 'pu-who' }, h('i', { style: { background: p.color } }), h('span', null, id === my ? 'あなた' : p.name)); }

  function kindText(m) { return m.kind === 'duel' ? '対戦' : m.kind === 'card' ? 'カードで対戦' : m.kind === 'toast' ? '乾杯' : m.kind === 'toastAll' ? '全員で乾杯' : m.withToast ? '全員参加＋乾杯' : '全員参加'; }
  function prizeText(m) {
    if (m.kind === 'duel' || m.kind === 'card') return '勝つと 相手から ' + U.yen(m.stake);
    if (m.kind !== 'group') return '';
    if (m.game === 'talk') return '評価に合わせて賞金';
    return m.shared ? '勝った人全員に ' + U.yen(m.prize) : '優勝 ' + U.yen(m.prize);
  }
  function topicView(m) {
    if (!m.topic) return null;
    if (Array.isArray(m.topic)) return h('div', { class: 'pu-two' }, m.topic.map(function (t) { return h('b', null, t); }));
    return h('div', { class: 'pu-topic' }, m.kind.indexOf('toast') === 0 ? null : h('small', null, 'お題'), h('b', null, m.topic));
  }

  // 途中の公開と結果の中身
  function reveal(state, m, my) {
    var r = m.reveal; if (!r) return null;
    var cls = function (x, more) { return 'pu-r' + (x.ok ? ' ok' : '') + (x.out || x.fold ? ' out' : '') + (x.id === my ? ' me' : '') + (more || ''); };
    if (r.hands) return h('div', { class: 'pu-tables' + (r.hands.length > 1 ? ' many' : '') }, r.hands.map(function (t) { return h('div', { class: 'pu-hands' }, t.map(function (x) { return h('div', { class: cls(x) }, hand(x.hand), who(state, x.id, my)); })); }));
    if (r.dice) return h('div', { class: 'pu-cards dice' + (r.dice.length > 6 ? ' many' : '') }, r.dice.map(function (x) { return h('div', { class: cls(x) }, dice(x.d), h('b', null, String(x.sum)), who(state, x.id, my)); }));
    if (r.cards) return h('div', { class: 'pu-cards' + (r.cards.length > 6 ? ' many' : '') }, r.cards.map(function (x) { return h('div', { class: cls(x) }, deck(x.card), who(state, x.id, my), x.fold ? h('small', null, '降りた') : x.swap ? h('small', null, 'カードを変更') : null); }));
    if (r.sides) { var top = Math.max(r.sides[0].n, r.sides[1].n), low = Math.min(r.sides[0].n, r.sides[1].n); return h('div', { class: 'pu-two res' }, r.sides.map(function (x) { return h('div', { class: top !== low && x.n === (m.game === 'minority' ? low : top) ? 'ok' : '' }, h('b', null, x.label), h('strong', null, x.n + '人')); })); }
    var list = r.answers ? h('div', { class: 'pu-list' + (r.answers.length > 5 ? ' two' : '') + (r.answers.length > 12 ? ' three' : '') }, r.answers.map(function (x) { return h('div', { class: cls(x) }, who(state, x.id, my), h('b', null, x.text)); })) : null;
    if (r.to) return h('div', null, h('div', { class: 'pu-flow' }, deck(r.from), h('span', null, r.up ? '上' : '下'), deck(r.to, 'new')), list);
    return list;
  }
  function names(state, ids, my) { return ids.map(function (id) { return id === my ? 'あなた' : person(state, id).name + 'さん'; }).join('・'); }
  function headline(state, m, my) {
    var r = m.result; if (!r) return '';
    if (r.grade) return names(state, r.win, my) + 'の話';
    if (r.win.length) return r.win.length > 4 ? r.win.length + '人の勝ち！' : names(state, r.win, my) + 'の勝ち！';
    return r.draw ? '引き分け' : '今回はなし';
  }
  function payOf(m, id) { var x = m.result && m.result.pay.filter(function (q) { return q.id === id; })[0]; return x ? x.amount : 0; }
  // 自分が、いま何か操作できるか（スマホ・確認ページで使う）
  function needs(state, me, my) {
    var m = state && state.stage === 'mini' && state.mini, x = me && me.mini;
    if (!m || !x || x.id !== m.id) return false;
    if (m.phase === 'pick' || m.phase === 'talk') return m.by === my;
    if (m.phase === 'invite') return !!x.invited && x.answer == null;
    if (m.phase !== 'play' && m.phase !== 'vote') return false;
    return (x.inn && !x.sent) || m.drawer === my;
  }
  window.PartyUI = { sync: sync, left: left, clockEl: clockEl, remain: remain, deck: deck, dice: dice, hand: hand, HAND: HAND, who: who, person: person, names: names, kindText: kindText, prizeText: prizeText, topicView: topicView, reveal: reveal, headline: headline, payOf: payOf, needs: needs };
})();
