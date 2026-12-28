/*
 * 状態の「変わったところだけ」を作る・当てはめる部品（サーバーとブラウザで共通）
 *   diff(前, 今)  … 同じなら null。違えば { r: 丸ごと } か { s: 置きかえ, n: 中の変更, x: 消えた項目 }
 *   apply(前, 差) … 今の状態を返す。前の状態は書き換えない
 * どちらも JSON にできる値だけを扱う。
 */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.JGDelta = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var has = Object.prototype.hasOwnProperty;
  function box(v) { return v !== null && typeof v === 'object'; }
  function diff(a, b) {
    if (a === b) return null;
    if (!box(a) || !box(b) || Array.isArray(a) !== Array.isArray(b) || (Array.isArray(a) && a.length !== b.length)) return { r: b };
    var out = {}, any = false, k, d;
    for (k in b) {
      if (!has.call(b, k)) continue;
      if (!has.call(a, k)) { (out.s = out.s || {})[k] = b[k]; any = true; continue; }
      d = diff(a[k], b[k]);
      if (!d) continue;
      any = true;
      if (has.call(d, 'r')) (out.s = out.s || {})[k] = b[k]; else (out.n = out.n || {})[k] = d;
    }
    for (k in a) if (has.call(a, k) && !has.call(b, k)) { (out.x = out.x || []).push(k); any = true; }
    return any ? out : null;
  }
  function apply(a, d) {
    if (!d) return a;
    if (has.call(d, 'r')) return d.r;
    var o = Array.isArray(a) ? a.slice() : Object.assign({}, a), k;
    for (k in d.s) if (has.call(d.s, k)) o[k] = d.s[k];
    for (k in d.n) if (has.call(d.n, k)) o[k] = apply(a[k], d.n[k]);
    (d.x || []).forEach(function (q) { delete o[q]; });
    return o;
  }
  return { diff: diff, apply: apply };
});
