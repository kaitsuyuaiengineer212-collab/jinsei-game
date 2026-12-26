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
  return { make: make, usd: make('USD'), yen: make('JPY') };
});
