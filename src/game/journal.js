'use strict';
/*
 * 障害を調べるための記録（1行＝1つの出来事のJSON。Render のログにそのまま出る）
 * 名前・ルームコード・鍵・席のURL・IPアドレスは残さない。部屋は、元に戻せない短い印で区別する。
 */
const crypto = require('crypto');
const SALT = crypto.randomBytes(8);
const tag = (code) => crypto.createHash('sha256').update(SALT).update(String(code)).digest('hex').slice(0, 8);
const counts = {};
const note = (event, data) => console.log(JSON.stringify(Object.assign({ t: new Date().toISOString(), event }, data)));
const fail = (event, e, data) => console.error(JSON.stringify(Object.assign({ t: new Date().toISOString(), event, error: String((e && e.stack) || e).slice(0, 1200) }, data)));
const count = (k) => { counts[k] = (counts[k] || 0) + 1; };
// 10分ごとのまとめ。何もなかったときは出さない
function summary(extra) { if (!Object.keys(counts).length) return; note('summary', Object.assign({}, extra, { counts: Object.assign({}, counts) })); for (const k of Object.keys(counts)) delete counts[k]; }
module.exports = { note, fail, count, summary, tag };
