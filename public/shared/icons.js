/*
 * 本作独自のアイコン・図案（すべて手書きのベクター）。OS の絵文字は使わない。
 *   JGIcons.svg(name, {size, color, label})   … <svg> 要素を作る
 *   JGIcons.draw(ctx, name, x, y, size, color) … canvas に描く（3D盤面のマスで使用）
 *   JGIcons.autoReplace(root)                 … 旧画面の文章に混じる絵文字を、同じ意味のアイコンに置き換える
 * 図形は [パス, 塗り, 線の色, 線の太さ]。'ink' は呼び出し側の文字色になる。
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.JGIcons = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function C(x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0Z'; }
  function E(x, y, a, b) { return 'M' + (x - a) + ' ' + y + 'a' + a + ' ' + b + ' 0 1 0 ' + 2 * a + ' 0a' + a + ' ' + b + ' 0 1 0 ' + -2 * a + ' 0Z'; }
  function R(x, y, w, h, r) {
    r = Math.min(r || 0, w / 2, h / 2);
    return 'M' + (x + r) + ' ' + y + 'h' + (w - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + r + 'v' + (h - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + -r + ' ' + r + 'h' + -(w - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + -r + ' ' + -r + 'v' + -(h - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + -r + 'Z';
  }
  function L(d, w) { return [d, null, 'ink', w || 2]; }  // 線
  function F(d) { return [d, 'ink']; }                    // 塗り

  // ---------- 画面用（24マス・単色） ----------
  var UI = {
    station: [L(R(5, 3, 14, 14, 3)), L('M5 11h14M12 4v7M8 21l2-4M16 21l-2-4'), F(C(8.5, 14, 1.2)), F(C(15.5, 14, 1.2))],
    coin: [L(C(12, 12, 8.5)), L('M8.5 7.5l3.5 5 3.5-5M12 12.5v4.5M9 13h6M9 15.4h6', 1.8)],
    receipt: [L('M6 3h12v18l-3-2-3 2-3-2-3 2Z'), L('M9 8h6M9 12h6', 1.8)],
    talk: [L('M4 5h16v11h-8l-5 4v-4H4Z'), F(C(8.5, 10.5, 1.2)), F(C(12, 10.5, 1.2)), F(C(15.5, 10.5, 1.2))],
    job: [L(R(3, 8, 18, 12, 2.5)), L('M9 8V5h6v3M3 13h18M12 12v3')],
    pay: [L(R(2.5, 6, 19, 12, 2)), L(C(12, 12, 2.8)), F(C(5.8, 12, 1)), F(C(18.2, 12, 1))],
    fork: [L('M12 21v-7M12 14C12 9 6 10 6 4M12 14c0-5 6-4 6-10M3.5 6.5L6 4l2.5 2.5M15.5 6.5L18 4l2.5 2.5')],
    dice: [L(R(4, 4, 16, 16, 4)), F(C(8.5, 8.5, 1.5)), F(C(15.5, 15.5, 1.5)), F(C(12, 12, 1.5))],
    study: [L('M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v14')],
    house: [L('M3.5 11.5L12 4l8.5 7.5M6 10v10h12V10M10 20v-6h4v6')],
    wrench: [L('M20 7.5a5 5 0 0 1-6.6 4.7L7 18.6a2.1 2.1 0 0 1-3-3l6.4-6.4A5 5 0 0 1 16.5 4l-2.8 3 2.8 2.8Z')],
    flag: [L('M6 21V4M6 5h12l-3 4 3 4H6')],
    card: [L(R(4, 5, 11, 15, 2)), L('M9 5l1-1.5 10 3-3.5 12-1.5-.4'), F('M9.5 9l1 2.3 2.4.2-1.8 1.6.5 2.4-2.1-1.3-2.1 1.3.5-2.4-1.8-1.6 2.4-.2Z')],
    wheel: [L(C(12, 13, 8)), L('M12 13V5M12 13l7 4M12 13l-7 4', 1.8), F('M9.5 1.5h5L12 6Z')],
    handshake: [L('M2 8l4-2 6 3 6-3 4 2M4 14l3 3 2-1 2 2 2-1 2 1 2-2 2-1M12 9l-3 3c1 1.6 3 1 4-.5l4 4')],
    star: [L('M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8Z')],
    career: [L('M3 20h5v-4h5v-4h5V8h3'), L('M4 11l7-7M6.5 4H11v4.5')],
    sound: [L('M4 9.5v5h3.5L12 18.5v-13L7.5 9.5ZM15 9a4 4 0 0 1 0 6M17.5 6.5a8 8 0 0 1 0 11')],
    mute: [L('M4 9.5v5h3.5L12 18.5v-13L7.5 9.5ZM15.5 9.5l5 5M20.5 9.5l-5 5')],
    vibrate: [L(R(8, 4, 8, 16, 2)), L('M4.5 8v8M19.5 8v8M2 10v4M22 10v4', 1.8)],
    vibrateOff: [L(R(8, 4, 8, 16, 2)), L('M3 3l18 18')],
    online: [F(C(12, 18, 1.8)), L('M8 14.5a5.6 5.6 0 0 1 8 0M5 11a10 10 0 0 1 14 0M2.2 7.6a14 14 0 0 1 19.6 0')],
    offline: [F(C(12, 18, 1.8)), L('M8 14.5a5.6 5.6 0 0 1 8 0M5 11a10 10 0 0 1 14 0M3 3l18 18')],
    sync: [L('M20 11a8 8 0 0 0-14.5-3.6M4 4v4h4M4 13a8 8 0 0 0 14.5 3.6M20 20v-4h-4')],
    trophy: [L('M7 4h10v6a5 5 0 0 1-10 0ZM7 6H3.5c0 4 1.5 5 3.8 5M17 6h3.5c0 4-1.5 5-3.8 5M12 15v3M8 20.5h8M9.5 18h5')],
    pin: [L('M12 21c5-6 7-8.500 7-11.500a7 7 0 0 0-14 0C5 12.500 7 15 12 21Z'), L(C(12, 9.5, 2.3))],
    map: [L('M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2ZM9 4v14M15 6v14')],
    full: [L('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5')],
    redo: [L('M19 5v5h-5M18.500 10A7.500 7.500 0 1 0 19.500 14')],
    close: [L('M6 6l12 12M18 6L6 18', 2.4)],
    check: [L('M4.500 12.500l5 5L19.500 7', 2.6)],
    lock: [L(R(5, 10.500, 14, 10, 2)), L('M8 10.500V8a4 4 0 0 1 8 0v2.500')],
    user: [L(C(12, 8, 4)), L('M4 20.500c1-5 4-6.500 8-6.500s7 1.500 8 6.500')],
    users: [L(C(9, 8.500, 3.500)), L('M2.500 20c.8-4.500 3-6 6.500-6s5.700 1.500 6.500 6M15.500 5.500a3.500 3.500 0 0 1 0 6.500M17.500 14.500c2.500.6 3.600 2.500 4 5.500')],
    phone: [L(R(7, 2.500, 10, 19, 2.500)), L('M10.500 18.500h3')],
    screen: [L(R(2.500, 4, 19, 13, 2)), L('M8 21h8M12 17v4')],
    car: [L('M3 16v-4l3-1 2-4h8l2.500 4 2.500 1v4ZM8.500 11h7.500'), F(C(7.500, 16.500, 2)), F(C(16.500, 16.500, 2))],
    ability: [L('M13 2.500L5 13.500h6L10.500 21.500 19 10h-6Z')],
    next: [L('M5 5l7 7-7 7M12 5l7 7-7 7')],
    prev: [L('M19 5l-7 7 7 7M12 5l-7 7 7 7')],
    ring: [L(C(12, 15, 6)), L('M9 4h6l1.500 2.500L12 9.500 7.500 6.500Z', 1.8)],
    baby: [L(C(12, 13, 7.500)), F(C(9.300, 12.500, 1.100)), F(C(14.700, 12.500, 1.100)), L('M9.500 16c1.500 1.200 3.500 1.200 5 0M12 5.500c0-2 2.500-2.500 2.500-.8', 1.8)],
    gift: [L(R(4, 10, 16, 10.500, 1.500)), L('M3 7h18v3H3ZM12 7v13.500M12 7C8 7 7 3 9.500 3S12 7 12 7s0-4 2.500-4S16 7 12 7')],
    cup: [L('M5 5h11v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2ZM16 8h2.500a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H16M8.500 9.500v6M12.500 9.500v6')],
    mic: [L(R(9, 2.500, 6, 11, 3)), L('M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500v4M8.500 21.500h7')],
    ticket: [L('M3 7h18v3.500a1.800 1.800 0 0 0 0 3.500V17H3v-3a1.800 1.800 0 0 0 0-3.500ZM14.500 7v2M14.500 11v2M14.500 15v2')],
    heart: [L('M12 20C5 15 3.500 11.500 3.500 8.800A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8.500 1.800C20.500 11.500 19 15 12 20Z')],
    chapel: [L('M12 2v5M10 4h4M6 21v-9l6-5 6 5v9ZM10 21v-4a2 2 0 0 1 4 0v4')],
    box: [L('M3.500 7.500L12 3.500l8.500 4v9L12 20.500l-8.500-4ZM3.500 7.500L12 12l8.500-4.500M12 12v8.500')],
    horse: [L('M6 21c0-6 1-8 3-10L7 8l5-5 1 2c4 0 6.500 4 6.500 8 0 3-1 5-1.500 8M12 13l-3 2'), F(C(12.500, 8, 1))],
    mask: [L('M4 5c5 2 11 2 16 0v7c0 5-4 8.500-8 9-4-.5-8-4-8-9ZM8 10.500c1-.8 2-.8 3 0M13 10.500c1-.8 2-.8 3 0M8.500 15c2 2 5 2 7 0')],
    rocket: [L('M12 2.500c4 3 5 7 4 13H8c-1-6 0-10 4-13ZM8 11l-3.500 4.500L8 16M16 11l3.500 4.500L16 16M10.500 18.500L12 21.500l1.500-3'), L(C(12, 9.500, 1.800))],
    rainbow: [L('M3 18a9 9 0 0 1 18 0M6.500 18a5.500 5.500 0 0 1 11 0M10 18a2 2 0 0 1 4 0')],
    photo: [L(R(3, 7, 18, 13, 2.500)), L(C(12, 13.500, 3.800)), L('M8 7l1.500-3h5L16 7')],
    plug: [L('M8 3v5M16 3v5M5.500 8h13v3a6.500 6.500 0 0 1-13 0ZM12 17.500V21')],
    chart: [L('M4 4v16h16M7.500 16l3.500-5 3.500 2.500L20 7')],
    plane: [L('M2.500 13l3-1 4 2 4-3-6-6 2.500-.8 8 4.500 2.500-1.500c2-1 3 .8 1.500 2l-11 7.500-3.500.3Z')],
    guitar: [L(C(8.500, 15.500, 5)), L(C(8.500, 15.500, 1.500)), L('M12 12l7-7M17.500 3.500l3 3')],
    video: [L(R(2.500, 6, 13, 12, 2.500)), L('M15.500 11l6-3.500v9l-6-3.500')],
    temple: [L('M3 9l9-6 9 6ZM5 21h14M6.500 9.500V18M10.200 9.500V18M13.800 9.500V18M17.500 9.500V18M5 18h14')],
    stethoscope: [L('M5 3v6a4.500 4.500 0 0 0 9 0V3M9.500 13.500V16a5 5 0 0 0 10 0v-2.500'), L(C(19.500, 11.500, 2))],
    tie: [L('M9.500 3h5l-1 4 3 9-4.500 5-4.500-5 3-9Z')],
    drum: [L(E(12, 6, 7, 3)), L('M5 6v12c0 1.700 3 3 7 3s7-1.300 7-3V6M5 12c0 1.700 3 3 7 3s7-1.300 7-3')],
    laptop: [L(R(4.500, 5, 15, 10.500, 1.500)), L('M2 19h20')],
    pan: [L(C(9.500, 13, 6.500)), L('M14.500 9l6.500-5'), F(C(9.500, 13, 2.200))],
    leaf: [L('M5 19C4 9 10 4 20 4c0 10-5 16-13 14ZM5 21c1-5 4-9 9-11')],
    pencil: [L('M4 20l1-5L16 4l4 4L9 19ZM13.500 6.500l4 4')],
    shop: [L('M4 9.500V20h16V9.500M3 9.500L5 4h14l2 5.500M3 9.500a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9.500 20v-5h5v5')],
    flask: [L('M9 3h6M10 3v6L4.500 18.500A1.800 1.800 0 0 0 6 21h12a1.800 1.800 0 0 0 1.500-2.500L14 9V3M7.500 15h9')],
    palette: [L('M12 3.500a8.500 8.500 0 0 0 0 17c2 0 2-1.500 1.500-2.500-.8-1.500 0-3 2-3H18c1.700 0 2.500-1.200 2.500-3 0-4.500-4-8.500-8.500-8.500Z'), F(C(8, 11, 1.300)), F(C(11, 7.500, 1.300)), F(C(15.500, 8.500, 1.300))],
    envelope: [L(R(3, 5.500, 18, 13, 2)), L('M3.500 7l8.500 6.500L20.500 7')],
    party: [L('M4 20.500L8.500 8.500l7 7ZM13 8c0-2 1-3 0-5M16 11c2 0 3-1 5 0M15.500 7.500l3-3'), F(C(19.500, 7.500, 1.100)), F(C(10, 4, 1.100))]
  };

  // ---------- 職業カードの図案（64マス・多色） ----------
  var K = '#2b2f3a', W = '#ffffff';
  function S(d, f) { return [d, f, K, 2.2]; } // 塗り＋輪郭
  function P(d, f) { return [d, f]; }
  function N(d, c, w) { return [d, null, c || K, w || 2.4]; }
  var JOBS = {
    'job-office': [S('M23 20v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v5h-4v-5H27v5Z', '#7a4b2a'), S(R(8, 19, 48, 33, 6), '#c98245'), P('M10 24a4 4 0 0 1 4-4h36a4 4 0 0 1 4 4v9c-14 6-30 6-44 0Z', '#e09a5b'), N('M9 33c15 6 31 6 46 0'), S(R(27, 31, 10, 9, 2), '#ffd86b')],
    'job-doctor': [N('M17 9v13c0 9 5 15 12 15s12-6 12-15V9', '#2f6fb0', 5), N('M29 37v6c0 8 5 13 12 13s11-5 11-12v-4', '#2f6fb0', 5), S(C(52, 35, 7), '#ffd86b'), P(C(52, 35, 3), W), S(R(12, 6, 9, 6, 3), K), S(R(37, 6, 9, 6, 3), K), P(C(29, 22, 7), '#ff8f8f'), N('M29 18v8M25 22h8', W, 3)],
    'job-research': [S('M25 8h14v4h-2v13l15 25a5 5 0 0 1-4 8H16a5 5 0 0 1-4-8l15-25V12h-2Z', '#eaf7ff'), P('M21 37h22l8 14a3 3 0 0 1-3 5H16a3 3 0 0 1-3-5Z', '#53c7a5'), P(C(26, 47, 3), W), P(C(36, 43, 2.2), W), P(C(39, 51, 2.6), W), N('M27 12v13L12 50a5 5 0 0 0 4 8h32a5 5 0 0 0 4-8L37 25V12M23 8h18'), S(C(48, 15, 4), '#ffd86b'), S(C(54, 25, 2.600), '#ff9f7a')],
    'job-professor': [S('M17 30v14c8 7 22 7 30 0V30Z', '#5a6fc0'), S('M32 12L5 25l27 13 27-13Z', '#7488dc'), N('M32 25l19 7v13', '#e3a322', 3), S(R(48, 44, 6, 10, 2), '#ffd86b'), P('M32 16l-17 8 17 8Z', '#93a4ec')],
    'job-teacher': [S(R(6, 9, 52, 36, 4), '#b87b46'), P(R(10, 13, 44, 28, 2), '#2f7d62'), N('M16 21h14M16 28h22', W, 2.6), N('M42 30l4-10 4 10M43.500 27h5', '#ffe08a', 2.4), S(R(14, 45, 36, 5, 2), '#d99a60'), P(R(20, 43, 10, 3, 1), W), P(R(34, 43, 7, 3, 1), '#ff9f7a'), N('M20 50l-4 8M44 50l4 8')],
    'job-lawyer': [N('M32 10v42M18 54h28', '#8a5a2b', 4), N('M12 18h40', '#8a5a2b', 4), S(C(32, 11, 4), '#ffd86b'), N('M14 19L6 36M14 19l8 17M50 19l-8 17M50 19l8 17', K, 1.8), S('M4 36h20c0 6-4 9-10 9S4 42 4 36Z', '#f0b84a'), S('M40 36h20c0 6-4 9-10 9s-10-3-10-9Z', '#f0b84a'), S(R(20, 51, 24, 6, 3), '#a9713c')],
    'job-animator': [S(R(7, 13, 44, 34, 4), '#fff7e2'), P(R(7, 13, 44, 7, 3), '#f27d9d'), P(R(11, 15, 5, 3, 1), W), P(R(20, 15, 5, 3, 1), W), P(R(29, 15, 5, 3, 1), W), P(R(38, 15, 5, 3, 1), W), S(C(23, 34, 8), '#ffe08a'), P(C(20.500, 33, 1.400), K), P(C(25.500, 33, 1.400), K), N('M20 37c2 1.800 4 1.800 6 0', K, 1.800), S('M57 22l-20 26-3 9 9-4 20-26Z', '#59b9e8'), P('M37 48l-3 9 9-4Z', '#ffd9a8')],
    'job-designer': [S('M32 8C17 8 6 18 6 32s11 23 23 23c5 0 5-4 4-7-2-5 1-8 6-8h9c6 0 10-4 10-10C58 17 47 8 32 8Z', '#fff1d6'), S(C(19, 27, 5), '#ff7f7f'), S(C(32, 18, 5), '#ffd04f'), S(C(46, 25, 5), '#59b9e8'), S(C(18, 41, 5), '#6cc88c'), N('M60 38L43 58', '#8a5a2b', 5), P('M45 52l5 5-9 4Z', '#f27d9d')],
    'job-talent': [P('M32 3l4 7 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1Z', '#ffd86b'), S(R(23, 17, 18, 27, 9), '#f27d9d'), N('M24 26h16M24 32h16', W, 2), N('M16 33c0 11 7 17 16 17s16-6 16-17M32 50v7', K, 3.200), S(R(20, 55, 24, 5, 2.500), '#9aa3b5')],
    'job-dancer': [S('M12 12c8 4 12 13 14 24 1 7-2 13-8 13S8 44 9 37c1-9 2-16 3-25Z', '#ff9fb8'), S('M52 12c-8 4-12 13-14 24-1 7 2 13 8 13s10-5 9-12c-1-9-2-16-3-25Z', '#ff9fb8'), N('M12 28l14 8M26 28L11 38M52 28l-14 8M38 28l15 10', '#c94f78', 2.600), P('M32 48l2.500 5 5.500.800-4 3.800 1 5.400-5-2.600-5 2.600 1-5.400-4-3.800 5.500-.800Z', '#ffd86b'), P('M14 12l-6-7M50 12l6-7', '#c94f78'), N('M14 13l-5-7M50 13l5-7', '#c94f78', 2.600)],
    'job-actor': [S(R(7, 25, 50, 30, 4), '#3f4658'), P(R(12, 31, 40, 4, 2), '#fff'), P(R(12, 39, 26, 4, 2), '#aab3c6'), P(R(12, 47, 18, 4, 2), '#aab3c6'), S('M6 17L54 6l2 9L8 26Z', W), P('M12 16l7 8 8-2-7-8ZM28 12.300l7 8 8-1.800-7-8ZM44 8.500l7 8 4-1-1.500-9Z', K), S(C(46, 45, 6), '#ffd86b')],
    'job-video': [S(R(6, 14, 38, 34, 8), '#ff7a66'), P('M19 23v16l14-8Z', W), S('M44 26l14-8v26l-14-8Z', '#ffc3b8'), P(C(13, 20, 2.500), W), S('M50 49c5 0 9 2 9 5s-4 4-9 4-9-1-9-4 4-5 9-5Z', '#ffd86b'), N('M46 54h8', K, 2)],
    'job-soccer': [S(C(32, 32, 25), W), S('M32 21l10 7.500-4 12H26l-4-12Z', K), N('M32 21V8M42 28.500l13-4M38 40.500l8 11M26 40.500l-8 11M22 28.500l-13-4', K, 2.600), P('M24 8.500l8 4 8-4a25 25 0 0 0-16 0ZM55 23l-3 9 5 5a25 25 0 0 0-2-14ZM9 23l3 9-5 5a25 25 0 0 1 2-14ZM44 53l-9-1-3 5a25 25 0 0 0 12-4ZM20 53l9-1 3 5a25 25 0 0 1-12-4Z', '#59708f')],
    'job-patissier': [S('M8 36h48v14a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5Z', '#ffd9a8'), P('M9 43h46v5H9Z', '#f6a4b8'), S('M8 37c0-11 10-17 24-17s24 6 24 17c-3 5-7 4-9 0-3 5-7 5-10 0-3 5-7 5-10 0-3 4-7 5-10 0-2 4-6 5-9 0Z', '#fff6e8'), S(C(32, 14, 7), '#f05d6b'), N('M33 7c1-3 4-4 7-3', '#4a9a57', 3), P(C(29.500, 12, 1.800), W)],
    'job-firework': [N('M32 26V6M32 26v20M32 26H12M32 26h20M32 26L18 12M32 26l14-14M32 26L18 40M32 26l14 14', '#ff8f4f', 4), P(C(32, 6, 3.600), '#ffd04f'), P(C(12, 26, 3.600), '#59b9e8'), P(C(52, 26, 3.600), '#59b9e8'), P(C(18, 12, 3.600), '#f27d9d'), P(C(46, 12, 3.600), '#f27d9d'), P(C(18, 40, 3.600), '#6cc88c'), P(C(46, 40, 3.600), '#6cc88c'), S(C(32, 26, 6), '#ffe48f'), S(R(25, 45, 14, 14, 3), '#7a5fb8'), N('M25 51h14', '#ffd86b', 2.600)],
    'job-astronaut': [S('M32 4c11 8 14 21 11 36H21C18 25 21 12 32 4Z', '#f4f7fb'), P('M32 4c5 4 8 8 9.500 13h-19C24 12 27 8 32 4Z', '#f05d6b'), S(C(32, 25, 5.500), '#59b9e8'), S('M20 27L10 40l11 1ZM44 27l10 13-11 1Z', '#f05d6b'), S(R(24, 40, 16, 5, 2), '#9aa3b5'), P('M25 46h14l-7 15Z', '#ffb02e'), P('M28.500 46h7L32 54Z', '#fff0a8'), P(C(9, 13, 2), '#ffd04f'), P(C(55, 17, 2.500), '#ffd04f'), P(C(13, 53, 2), '#ffd04f')],
    'job-investor': [N('M8 7v46a3 3 0 0 0 3 3h47', K, 3), S(R(15, 38, 9, 14, 2), '#8fd6b4'), S(R(28, 29, 9, 23, 2), '#59b9e8'), S(R(41, 20, 9, 32, 2), '#7488dc'), N('M14 30l13-11 9 5 16-15M43 8h10v10', '#f05d6b', 3.600), S(C(52, 47, 9), '#ffd86b'), N('M48.500 42l3.500 5 3.500-5M52 47v5.500M49 48.500h6', '#8a5a00', 2)]
  };

  // ---------- イベントカードの図案（64マス・多色） ----------
  var CARDS = {
    'card-c01': [S(R(8, 12, 48, 38, 7), '#59b9e8'), P(R(13, 18, 17, 13, 3), '#eaf7ff'), P(R(34, 18, 17, 13, 3), '#eaf7ff'), P(R(8, 36, 48, 5, 0), W), S(C(19, 51, 6), K), S(C(45, 51, 6), K), P(C(19, 51, 2.200), W), P(C(45, 51, 2.200), W)],
    'card-c02': [N('M14 58c0-14 34-12 34-26S20 24 20 8', '#c98a4b', 11), N('M14 58c0-14 34-12 34-26S20 24 20 8', '#ffe0b0', 6), S('M48 5c5 0 9 4 9 8.500C57 19 48 28 48 28s-9-9-9-14.500C39 9 43 5 48 5Z', '#f05d6b'), P(C(48, 13.500, 3.400), W)],
    'card-c03': [N('M50 21A21 21 0 1 0 53 36', '#7a5fb8', 7), P('M56 8v20H36Z', '#7a5fb8'), S(R(22, 22, 20, 20, 5), W), P(C(28, 28, 2.400), K), P(C(36, 36, 2.400), K), P(C(32, 32, 2.400), '#f05d6b')],
    'card-c04': [N('M32 5c-6 0-7 8 0 11 7-3 6-11 0-11Z', '#e3a322', 3), S('M19 17h26l6 9v28a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5V26Z', '#f05d6b'), S(R(23, 27, 18, 25, 3), '#fff3d1'), P('M32 32l2.500 5 5 .700-3.700 3.500 1 5-4.800-2.500-4.800 2.500 1-5-3.700-3.500 5-.700Z', '#e3a322')],
    'card-c05': [S('M6 32L30 11l24 21-4 4v19H10V36Z', '#ffe0b0'), P('M6 32L30 11l24 21-4 4-20-17-20 17Z', '#5a8f6b'), P(R(18, 38, 10, 17, 2), '#a9713c'), S('M59 32a9 9 0 0 1-11.500 8.500L36 52a4 4 0 0 1-6-6l11.500-11.500A9 9 0 0 1 51 24l-4 6 4.500 4.500Z', '#aab3c6')],
    'card-c06': [S('M32 17C25 11 15 11 6 14v36c9-3 19-3 26 3 7-6 17-6 26-3V14c-9-3-19-3-26 3Z', '#fff7e2'), N('M32 17v36', K, 2.400), N('M12 23c5-1 9-1 14 1M12 31c5-1 9-1 14 1M38 24c5-2 9-2 14-1', '#9aa3b5', 2.600), S('M40 28h14v22l-7-5-7 5Z', '#59b9e8')],
    'card-c07': [S(R(6, 10, 52, 36, 4), '#fff7e2'), N('M14 20h26M14 27h20M14 34h14', '#9aa3b5', 2.800), P('M40 41l-3 19 9-5 9 5-3-19Z', '#5a6fc0'), S(C(46, 36, 10), '#ffd04f'), P(C(46, 36, 5), '#fff0b8')],
    'card-c08': [S(R(11, 12, 42, 29, 4), '#7488dc'), P(R(15, 16, 34, 21, 2), '#eaf0ff'), S('M4 45h56l-4 8H8Z', '#aab3c6'), S(C(32, 27, 9), '#ffd86b'), N('M28.500 22l3.500 5 3.500-5M32 27v5.500M29 28.500h6', '#8a5a00', 2)],
    'card-c09': [S('M8 20h15c-3-9 12-9 9 0h0v11c9-3 9 12 0 9v14H8Z', '#ff9f7a'), S('M56 54H41c3-7-9-7-6 0h-3V40c9 3 9-12 0-9V20h24Z', '#53c7a5'), N('M32 20v11M32 40v14', K, 2)],
    'card-c10': [N('M12 58V8', '#8a5a2b', 5), S('M14 10c12-6 20 6 38 0v24c-18 6-26-6-38 0Z', '#ff8f4f'), P('M33 14l2.500 5 5.500.800-4 3.800 1 5.400-5-2.600-5 2.600 1-5.400-4-3.800 5.500-.800Z', W), N('M52 44l6 4M50 51l2 7M58 38l3-2', '#ffd04f', 3)],
    'card-c11': [S('M12 30L32 12l20 18v24H12Z', '#fff1d6'), P('M8 31L32 9l24 22-4 4-20-18-20 18Z', '#f05d6b'), S(C(27, 38, 6), '#ffd04f'), P(C(27, 38, 2.200), W), N('M32 41l14 9M41 47l3-4M46 50l3-4', '#e3a322', 4)],
    'card-c12': [S('M9 26h46v29H9Z', '#fff1d6'), P('M7 12h50l3 14H4Z', '#53c7a5'), P('M17.700 12h9.500l-1 14H15ZM37 12h9.500l3 14H38Z', W), N('M7 12h50l3 14H4Z', K, 2.200), P('M32 50c-8-5-10-9-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 3-2 7-10 12Z', '#f27d9d')]
  };

  var ALL = {};
  [[UI, 24], [JOBS, 64], [CARDS, 64]].forEach(function (g) { Object.keys(g[0]).forEach(function (k) { ALL[k] = { box: g[1], shapes: g[0][k] }; }); });

  // ---------- 描画 ----------
  var NS = 'http://www.w3.org/2000/svg';
  function svg(name, o) {
    o = o || {};
    var ic = ALL[name] || ALL.star;
    var el = document.createElementNS(NS, 'svg');
    el.setAttribute('viewBox', '0 0 ' + ic.box + ' ' + ic.box);
    el.setAttribute('class', 'jgi' + (o.class ? ' ' + o.class : ''));
    if (o.size) { el.setAttribute('width', o.size); el.setAttribute('height', o.size); }
    if (o.label) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', o.label); } else el.setAttribute('aria-hidden', 'true');
    ic.shapes.forEach(function (s) {
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', s[0]);
      p.setAttribute('fill', s[1] ? (s[1] === 'ink' ? 'currentColor' : s[1]) : 'none');
      if (s[2]) { p.setAttribute('stroke', s[2] === 'ink' ? 'currentColor' : s[2]); p.setAttribute('stroke-width', s[3]); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); }
      el.appendChild(p);
    });
    if (o.color) el.style.color = o.color;
    return el;
  }
  function markup(name, color) {
    var ic = ALL[name] || ALL.star, c = color || '#1d3a2a';
    return '<svg xmlns="' + NS + '" viewBox="0 0 ' + ic.box + ' ' + ic.box + '">' + ic.shapes.map(function (s) {
      return '<path d="' + s[0] + '" fill="' + (s[1] ? (s[1] === 'ink' ? c : s[1]) : 'none') + '"' + (s[2] ? ' stroke="' + (s[2] === 'ink' ? c : s[2]) + '" stroke-width="' + s[3] + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>';
    }).join('') + '</svg>';
  }
  function draw(ctx, name, x, y, size, color) {
    var ic = ALL[name] || ALL.star;
    ctx.save();
    ctx.translate(x - size / 2, y - size / 2);
    ctx.scale(size / ic.box, size / ic.box);
    ctx.lineCap = ctx.lineJoin = 'round';
    ic.shapes.forEach(function (s) {
      var p = new Path2D(s[0]);
      if (s[1]) { ctx.fillStyle = s[1] === 'ink' ? color : s[1]; ctx.fill(p); }
      if (s[2]) { ctx.strokeStyle = s[2] === 'ink' ? color : s[2]; ctx.lineWidth = s[3]; ctx.stroke(p); }
    });
    ctx.restore();
  }

  // ---------- 旧データの絵文字 → アイコン ----------
  var EMOJI = {
    '🎉': 'party', '🎊': 'party', '🔄': 'sync', '💰': 'pay', '💴': 'coin', '🎲': 'dice', '✨': 'star', '🌟': 'star', '🚉': 'station', '🏁': 'flag', '💬': 'talk', '💼': 'job', '🔀': 'fork',
    '🏡': 'house', '🏠': 'house', '📈': 'chart', '📊': 'chart', '🔧': 'wrench', '🎨': 'palette', '🍳': 'pan', '🤝': 'handshake', '🚃': 'station', '📚': 'study', '💻': 'laptop', '🌿': 'leaf', '✏': 'pencil',
    '🏪': 'shop', '🔬': 'flask', '🧾': 'receipt', '🔊': 'sound', '🔇': 'mute', '✕': 'close', '📱': 'phone', '🏆': 'trophy', '🎡': 'wheel', '🖥': 'screen', '🚙': 'car', '🚗': 'car', '📍': 'pin', '👥': 'users',
    '⛶': 'full', '🗺': 'map', '🎸': 'guitar', '📹': 'video', '🏛': 'temple', '🩺': 'stethoscope', '👔': 'tie', '🛢': 'drum', '🧧': 'envelope', '🍻': 'cup', '🎤': 'mic', '🎫': 'ticket', '🎰': 'dice', '🥰': 'heart',
    '⏩': 'next', '⏪': 'prev', '💒': 'chapel', '🎁': 'gift', '📦': 'box', '👶': 'baby', '🏇': 'horse', '🎭': 'mask', '🚀': 'rocket', '🌈': 'rainbow', '📸': 'photo', '🔌': 'plug', '✈': 'plane', '💍': 'ring',
    '↺': 'redo', '▶': 'next'
  };
  var RE = new RegExp('(' + Object.keys(EMOJI).join('|') + ')\\uFE0F?', 'u');
  function swap(node) {
    var t = node.nodeValue, m, par = node.parentNode;
    if (!t || !par || !RE.test(t) || par.nodeName === 'SCRIPT' || par.nodeName === 'STYLE' || (par.closest && par.closest('[data-raw]')) || par.namespaceURI === NS) return;
    var f = document.createDocumentFragment();
    while ((m = RE.exec(t))) {
      if (m.index) f.appendChild(document.createTextNode(t.slice(0, m.index)));
      f.appendChild(svg(EMOJI[m[1]], { class: 'inl' }));
      t = t.slice(m.index + m[0].length);
    }
    if (t) f.appendChild(document.createTextNode(t));
    par.replaceChild(f, node);
  }
  function walk(n) {
    if (n.nodeType === 3) return swap(n);
    if (n.nodeType !== 1 || n.namespaceURI === NS) return;
    Array.prototype.slice.call(n.childNodes).forEach(walk);
  }
  function autoReplace(rootEl) {
    walk(rootEl);
    new MutationObserver(function (list) {
      list.forEach(function (m) { if (m.type === 'characterData') swap(m.target); else m.addedNodes.forEach(walk); });
    }).observe(rootEl, { childList: true, characterData: true, subtree: true });
  }

  return { svg: svg, draw: draw, markup: markup, names: Object.keys(ALL), has: function (k) { return !!ALL[k]; }, EMOJI: EMOJI, autoReplace: autoReplace, JOBS: Object.keys(JOBS), CARDS: Object.keys(CARDS) };
});
