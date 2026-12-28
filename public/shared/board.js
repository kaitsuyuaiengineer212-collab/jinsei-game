/*
 * ボード・職業・設定（サーバーとブラウザで共通 / UMD形式）
 *  - Node.js:  const { BOARD, JOBS, CONFIG } = require('./public/shared/board.js')
 *  - ブラウザ:  window.JG_BOARD.BOARD など
 *
 * カスタマイズするときはこのファイルだけ書き換えればOKです。
 *  - CONFIG : 初期所持金・演出時間・ゴールボーナスなど
 *  - JOBS   : ルーレットの出目(1〜10) → 職業
 *  - BOARD  : マス（0〜44）。種類・絵文字・ラベル・説明・値
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.JG_BOARD = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CONFIG = {
    startMoney: 50,        // 初期所持金（万円）
    spinMs: 4200,          // ルーレットの回転演出（ms）
    resultHoldMs: 1000,    // 止まってから次の場面に進むまで（ms）。サーバーは spinMs + resultHoldMs 待つ
    stepMs: 380,           // 1マス進む時間（ms）
    autoEventMs: 2200,     // 進む／戻るマスのイベントが自動で進むまで（ms）
    maxPlayers: 20,
    // 待ち時間が延びすぎないように、人数が多いときはルーレットと移動だけ短くする（10人までは上の値のまま）
    crowd: [
      { over: 15, spinMs: 2200, resultHoldMs: 600, stepMs: 220 }, // 16人以上
      { over: 10, spinMs: 2800, resultHoldMs: 700, stepMs: 270 }  // 11〜15人
    ],
    nameMax: 12,
    goalBonus: [50, 30, 20], // 1着・2着・3着
    goalBonusRest: 10,       // 4着以降
    houseCost: 60,
    houseSell: 120,
    playerColors: ['#ff5c8a', '#3ec7ff', '#ffd23f', '#5ce07a', '#b98bff', '#ff9a3c', '#2ee6c9', '#f472b6', '#5b74e8', '#b5835a',
      '#e2412e', '#3c9a4e', '#f1ecf4', '#c04bd8', '#1f9a9a',
      '#c3f52a', '#d2b4c3', '#a173a1', '#a89d1e', '#8296ac'],
    wheelColors: ['#d9503a', '#ec8b33', '#f2b830', '#93b83c', '#3f9a5f', '#2c8f8c', '#3a7fb5', '#4c62ab', '#8a589f', '#c94f7c']
  };

  // 出目 → 職業
  var JOBS = [
    { n: 1, name: 'バンドマン', emoji: '🎸', salary: 8 },
    { n: 2, name: 'フリーター', emoji: '🏪', salary: 12 },
    { n: 3, name: 'YouTuber', emoji: '📹', salary: 15 },
    { n: 4, name: '会社員', emoji: '💼', salary: 20 },
    { n: 5, name: '公務員', emoji: '🏛️', salary: 22 },
    { n: 6, name: 'デザイナー', emoji: '🎨', salary: 25 },
    { n: 7, name: 'エンジニア', emoji: '💻', salary: 28 },
    { n: 8, name: '医者', emoji: '🩺', salary: 45 },
    { n: 9, name: '社長', emoji: '👔', salary: 50 },
    { n: 10, name: '石油王', emoji: '🛢️', salary: 70 }
  ];

  // マスの種類ごとの名前と色
  var TYPES = {
    start:  { name: 'スタート', color: '#38bdf8' },
    money:  { name: 'お金',     color: '#facc15' },
    party:  { name: 'お題',     color: '#fb7185' },
    job:    { name: '就職',     color: '#60a5fa' },
    pay:    { name: '給料日',   color: '#4ade80' },
    gamble: { name: 'ギャンブル', color: '#c084fc' },
    move:   { name: '移動',     color: '#2dd4bf' },
    marry:  { name: '結婚',     color: '#f9a8d4' },
    kid:    { name: '子ども',   color: '#fdba74' },
    choice: { name: '選択',     color: '#a5b4fc' },
    goal:   { name: 'ゴール',   color: '#fbbf24' }
  };

  function S(type, emoji, label, text, extra) {
    var s = { type: type, emoji: emoji, label: label, title: label, text: text, value: 0, stop: false };
    if (extra) for (var k in extra) s[k] = extra[k];
    return s;
  }
  function PAY(label) {
    return S('pay', '💰', label || '給料日', '今月もおつかれさま！職業のお給料がもらえるよ。');
  }

  var BOARD = [
    S('start', '🏁', 'スタート', '人生のはじまり！みんなでカンパーイ！'),
    S('money', '🧧', 'お年玉', '親戚のおばちゃんからお年玉をもらった！', { value: 10 }),
    S('party', '🍻', '全員で乾杯', '全員で乾杯しよう！（ソフトドリンクでもOK）'),
    S('job', '💼', '就職活動', 'いよいよ社会人デビュー！ルーレットで職業が決まるよ。', { stop: true }),
    S('money', '🚃', '終電逃す', '終電を逃してタクシーで帰宅…。', { value: -5 }),
    PAY(),
    S('party', '🎤', 'すべらない話', '最近いちばん笑った話をしてね！'),
    S('money', '🎫', '宝くじ', '宝くじが当たった！', { value: 20 }),
    S('money', '📱', '画面バキバキ', 'スマホを落として画面がバキバキに…。', { value: -10 }),
    S('gamble', '🎰', 'パチンコ', '運試し！偶数なら大勝ち、奇数なら負け。', { rule: { kind: 'even', win: 30, lose: -20 } }),
    PAY(),
    S('party', '🥰', 'ほめ殺し', '右隣の人のいいところを3つ言おう！'),
    S('move', '⏩', '3マス進む', '絶好調！3マス進む。', { value: 3 }),
    S('money', '🧾', '幹事の立替', '幹事を引き受けたら立て替えが戻ってこない…。', { value: -15 }),
    S('marry', '💒', '結婚', 'おめでとう！全員からご祝儀をもらおう。', { value: 10, stop: true }),
    S('money', '🎁', 'ボーナス', 'がんばりが認められてボーナス支給！', { value: 15 }),
    PAY(),
    S('choice', '🔄', '転職する？', '新しい仕事に挑戦する？ルーレットで職業を決め直すよ。', { choice: 'jobchange' }),
    S('party', '🌟', '子どもの夢を発表', '子どものころの夢を発表しよう！'),
    S('money', '📦', '引っ越し', '引っ越しで出費がかさんだ…。', { value: -20 }),
    S('kid', '👶', '子ども誕生', '子どもが生まれた！全員からお祝いをもらおう。', { value: 5 }),
    S('move', '⏪', '2マス戻る', '忘れ物に気づいた！2マス戻る。', { value: -2 }),
    PAY(),
    S('gamble', '🏇', '競馬', '7以上で的中！', { rule: { kind: 'gte', n: 7, win: 50, lose: -20 } }),
    S('money', '💻', '副業ヒット', '週末の副業が大当たり！', { value: 30 }),
    S('party', '🍻', '全員で乾杯', '全員で乾杯しよう！（ソフトドリンクでもOK）'),
    S('choice', '🏠', 'マイホーム', 'マイホームを買う？60万円で買って、ゴールで120万円で売れるよ。', { choice: 'house', value: 60 }),
    S('money', '🚗', '車が故障', '車が故障して修理代が…。', { value: -30 }),
    PAY(),
    S('party', '🎭', 'モノマネ', '誰かのモノマネを披露しよう！'),
    S('money', '📈', '投資が好調', 'コツコツ投資がじわじわ増えた！', { value: 25 }),
    S('gamble', '🚀', '起業', '8以上で大成功！', { rule: { kind: 'gte', n: 8, win: 100, lose: -30 } }),
    S('money', '🌈', '推し活', '推しのグッズを大人買い！', { value: -10 }),
    S('kid', '👶', '子ども誕生', '子どもが生まれた！全員からお祝いをもらおう。', { value: 5 }),
    PAY(),
    S('move', '⏩', '2マス進む', '追い風！2マス進む。', { value: 2 }),
    S('party', '📸', '今年の思い出', '今年いちばんの思い出を話そう！'),
    S('money', '🔌', '家電全滅', '冷蔵庫も洗濯機も同時に壊れた…。', { value: -25 }),
    S('choice', '📊', '株を買う？', '株を買う？偶数で+60万円、奇数で-40万円。', { choice: 'stock', rule: { kind: 'even', win: 60, lose: -40 } }),
    S('money', '🎊', '退職金', '長年おつかれさまでした！退職金ゲット。', { value: 40 }),
    PAY('最後の給料日'),
    S('party', '🎤', '締めの一言', '今日の飲み会の締めの一言をどうぞ！'),
    S('money', '✈️', '老後の旅行', '老後は夫婦で世界一周！', { value: -20 }),
    S('gamble', '🎲', '最後の大勝負', '人生最後の大勝負！偶数で勝ち。', { rule: { kind: 'even', win: 50, lose: -50 } }),
    S('goal', '🏆', 'ゴール', 'ゴール！おつかれさまでした！')
  ];
  for (var i = 0; i < BOARD.length; i++) BOARD[i].i = i;

  // ギャンブルの条件を文章にする
  function ruleText(rule) {
    if (!rule) return '';
    var cond = rule.kind === 'even' ? '偶数で勝ち' : (rule.n + '以上で勝ち');
    return cond + '（勝ち +' + rule.win + '万円／負け ' + rule.lose + '万円）';
  }

  // マスに表示する短い金額などの表記
  function squareAmount(s) {
    switch (s.type) {
      case 'money': return (s.value >= 0 ? '+' : '') + s.value + '万';
      case 'gamble': return '+' + s.rule.win + '/' + s.rule.lose;
      case 'pay': return '給料';
      case 'marry': case 'kid': return '全員から' + s.value + '万';
      case 'move': return s.value > 0 ? '▶ ' + s.value + 'マス' : '◀ ' + (-s.value) + 'マス';
      case 'choice':
        if (s.choice === 'house') return '-' + s.value + '万';
        if (s.choice === 'stock') return '+' + s.rule.win + '/' + s.rule.lose;
        return 'ルーレット';
      case 'job': return 'ルーレット';
      default: return '';
    }
  }

  return { CONFIG: CONFIG, JOBS: JOBS, TYPES: TYPES, BOARD: BOARD, ruleText: ruleText, squareAmount: squareAmount };
});
