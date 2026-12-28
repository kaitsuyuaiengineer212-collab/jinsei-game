'use strict';
/*
 * ゲームの全状態（手札・抽選済みの候補を含む）を暗号化して、大画面のブラウザに預けるための部品。
 * サーバーが再起動すると記憶が消えるため、大画面が持っている控えを受け取って続きから再開する。
 * 大画面からは中身を読めず、書き換えると復号に失敗する（AES-256-GCM）。
 *
 * 鍵は環境変数 STATE_SECRET から作る。未設定のときは部屋の hostKey だけから作るので、
 * 大画面の開発者ツールを使えば理屈のうえでは復号できる。本番では STATE_SECRET を設定すること。
 */
const crypto = require('crypto');
const zlib = require('zlib');

const SECRET = process.env.STATE_SECRET || '';
const keyFor = (hostKey) => crypto.createHash('sha256').update(`jinsei-vault|${SECRET}|${hostKey}`).digest();

function seal(state, hostKey) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', keyFor(hostKey), iv);
  // 先頭の1バイトが 1 なら圧縮あり（圧縮を始める前の控えは「{」から始まるので見分けられる）
  const body = Buffer.concat([c.update(Buffer.concat([Buffer.from([1]), zlib.deflateRawSync(Buffer.from(JSON.stringify(state), 'utf8'))])), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]).toString('base64');
}
function open(text, hostKey) {
  if (typeof text !== 'string' || text.length > 400000) return null;
  try {
    const b = Buffer.from(text, 'base64');
    const d = crypto.createDecipheriv('aes-256-gcm', keyFor(hostKey), b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    const raw = Buffer.concat([d.update(b.subarray(28)), d.final()]);
    return JSON.parse((raw[0] === 1 ? zlib.inflateRawSync(raw.subarray(1), { maxOutputLength: 4e6 }) : raw).toString('utf8'));
  } catch (e) {
    return null;
  }
}

module.exports = { seal, open, hasSecret: !!SECRET };
