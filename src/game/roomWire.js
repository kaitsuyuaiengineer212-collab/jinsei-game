'use strict';
/*
 * 部屋の状態を届ける係
 *   ・対応した画面には、前に送った内容との差だけを送る（state+ / me+）。番号がつながらない相手には全体を送る
 *   ・対応していない画面には、これまでどおり全体を送る（state / me）
 *   ・大画面に預ける控えは、圧縮のうえ、続けざまの変更をまとめて送る
 */
const { diff } = require('../../public/shared/delta.js');

const plain = (v) => JSON.parse(JSON.stringify(v));
class Channel { // 1つの内容（全員向けの状態、または本人向けの手札など）の、最後に送った版
  constructor(name) { this.name = name; this.seq = 0; this.last = null; }
  push(value, sockets) {
    const next = plain(value), base = this.seq, patch = this.last ? diff(this.last, next) : null, small = !!this.last && JSON.stringify(patch).length < JSON.stringify(next).length * 0.7;
    this.last = next; this.seq = base + 1;
    for (const s of sockets) {
      if (!s.wire) { s.emit(this.name, next); continue; }
      const m = small && s.wire.get(this) === base ? { b: base, s: this.seq, p: patch } : { s: this.seq, f: next };
      s.wire.set(this, this.seq); s.emit(this.name + '+', m);
    }
  }
  // 1台だけに全体を送る（つないだ直後・取り直し）。次の変更からは差だけになる
  full(s, value) {
    const next = plain(value), same = this.last && !diff(this.last, next);
    if (!s.wire) { s.emit(this.name, next); return; }
    s.wire.set(this, same ? this.seq : -1); s.emit(this.name + '+', { s: same ? this.seq : -1, f: next });
  }
}
class RoomWire {
  constructor(vaultMs) { this.state = new Channel('state'); this.mine = new Map(); this.vaultMs = vaultMs; this.vaultAt = 0; this.timer = null; this.saver = null; }
  me(id) { if (!this.mine.has(id)) this.mine.set(id, new Channel('me')); return this.mine.get(id); }
  forget(id) { this.mine.delete(id); }
  // 控え：すぐ1通送り、間隔をあけて最後の状態をもう1通。save は「その時点の」状態を暗号化して送る関数
  vault(save, now) {
    this.saver = save;
    if (now) this.vaultAt = 0;
    if (this.timer) { if (!now) return; clearTimeout(this.timer); this.timer = null; }
    const left = this.vaultAt + this.vaultMs - Date.now();
    if (left <= 0) { this.vaultAt = Date.now(); this.saver = null; save(); return; }
    this.timer = setTimeout(() => this.flush(), left);
  }
  flush() { clearTimeout(this.timer); this.timer = null; const f = this.saver; this.saver = null; if (f) { this.vaultAt = Date.now(); f(); } }
  close() { clearTimeout(this.timer); this.timer = null; this.saver = null; }
}
module.exports = { RoomWire };
