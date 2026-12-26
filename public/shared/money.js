/*
 * 金額の表記（サーバーとブラウザの共通部品）。盤面の currency で切り替える。
 *   'USD'  … $5,000 ／ +$600 ／ −$500（新しい標準盤面 kamakura-82-v3）
 *   その他 … 80万円 ／ +6万円 ／ −5万円（旧盤面。値の単位は万円）
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.JGMoney = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var comma = function (n) { return String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  function make(currency) {
    if (currency === 'USD') {
      return {
        usd: true,
        fmt: function (n) { return (n < 0 ? '−' : '') + '$' + comma(n); },
        signed: function (n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + '$' + comma(n); },
        list: function (a) { return a.map(function (n) { return (n < 0 ? '−' : '') + '$' + comma(n); }).join('／'); },
        signedList: function (a) { return a.map(this.signed).join('／'); }
      };
    }
    var sg = function (n) { return (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(n); };
    return {
      usd: false,
      fmt: function (n) { return n + '万円'; },
      signed: function (n) { return sg(n) + '万円'; },
      list: function (a) { return a.join('／') + '万円'; },
      signedList: function (a) { return a.map(sg).join('／') + '万円'; }
    };
  }
  // 給与ルーレットの区切り。支払い（サーバー）と表（画面）が同じ定義を使う
  var PAY_ROLLS = [[1, 3], [4, 7], [8, 10]];
  var bandOf = function (r) { return r <= PAY_ROLLS[0][1] ? 0 : r <= PAY_ROLLS[1][1] ? 1 : 2; };
  var rollText = function (k) { return PAY_ROLLS[k][0] + '〜' + PAY_ROLLS[k][1]; };
  return { make: make, usd: make('USD'), yen: make('JPY'), PAY_ROLLS: PAY_ROLLS, bandOf: bandOf, rollText: rollText };
});
