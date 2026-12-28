'use strict';
/*
 * 回数の制限：部屋の大量作成と、ルームコードの総当たりを止める
 *   ・同じ回線（IPアドレス）ごとに、1分あたりで数える
 *   ・間違ったコードは「回数」ではなく「種類の数」で数える。サーバーが再起動した直後は、同じWi-Fiの人たちが
 *     同じコードで何度も入り直すので、回数で数えると正しい参加者まで止めてしまう
 *   ・送信元は書き換えられることがあるので、部屋の総数にも上限を置く（server.js の MAX_ROOMS）
 *   ・このPCの中からの直接の接続（開発・テスト）は数えない
 */
const WINDOW = 60000, MAX = { create: 10, miss: 30 };

class Limits {
  constructor() { this.hits = new Map(); }
  box(kind, who) {
    const k = kind + '|' + who; let h = this.hits.get(k);
    if (!h || Date.now() - h.at >= WINDOW) { h = { at: Date.now(), set: new Set() }; this.hits.set(k, h); }
    return h.set;
  }
  // 止めるべきか。すでに数えたものと同じなら止めない
  blocked(kind, who, item) { if (!who) return false; const s = this.box(kind, who); return s.size >= MAX[kind] && !s.has(item); }
  // 1つ数える。上限に達したちょうどその回だけ true（記録を1度だけ残すため）
  add(kind, who, item) { if (!who) return false; const s = this.box(kind, who), n = s.size; if (n < MAX[kind]) s.add(item); return n < MAX[kind] && s.size === MAX[kind]; }
  sweep() { for (const [k, h] of this.hits) if (Date.now() - h.at >= WINDOW) this.hits.delete(k); }
}
const LOCAL = /^(::1$|127\.|::ffff:127\.)/;
// どの回線からか。公開環境では中継が元のアドレスを入れる。前者は中継が必ず上書きするので、あれば優先する
function whoOf(headers, address) {
  const f = headers && (headers['cf-connecting-ip'] || headers['x-forwarded-for']), ip = String(f || address || '').split(',')[0].trim();
  return !f && LOCAL.test(ip) ? null : ip.slice(0, 64) || 'unknown';
}
module.exports = { Limits, whoOf, MAX };
