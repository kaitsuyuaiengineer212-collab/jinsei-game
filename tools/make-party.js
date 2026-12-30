'use strict';
/*
 * 110マス・対戦パーティー版の盤面を、86マス版（kamakura-86-v4）から作る。
 *   node tools/make-party.js          … public/shared/boards/kamakura-110-party-v1.json 〜 -v3.json を書き出す
 *   node tools/make-party.js --table  … 110マスの対応表（番号・旧ID・種類・効果）と集計を表示する（前の版は --v1 / --v2）
 *   ・第1版・第2版は、進行中の部屋のために残してある（内容は変えない）。第2版は第1版との違いを V2 に、第3版は第2版との違いを V3 に書く。マスの番号・ID・順番・座標は同じ
 *   ・既存86マスの物理IDと位置はそのまま。2つの分岐は、片方の枝を通ってからもう片方を戻る1本道につなぎ直す
 *   ・新しい24マス：分岐の中の連絡5マス（T86〜T90）＋旧ゴールの先の19マス（T91〜T109）
 *   ・マスの内容は設計書4章の表が正。金額・賞金はこのファイルの REWARD と TILES だけに書き、書き出した JSON は直接編集しない
 */
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '../public/shared/boards'), ID = 'kamakura-110-party-v3', idOf = (v) => 'kamakura-110-party-v' + v;
const seq = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => 'T' + String(a + i).padStart(2, '0'));

// 道の順（1〜110）
const ORDER = [].concat(seq(0, 12), ['T72', 'T13'], seq(14, 17), ['T86', 'T87'], seq(18, 21), ['T22', 'T82'], seq(23, 29), ['T73', 'T30', 'T74', 'T31', 'T32', 'T83', 'T75', 'T33', 'T34', 'T35', 'T84', 'T36'],
  seq(42, 46), ['T88', 'T89', 'T90'], seq(37, 41), ['T47', 'T48', 'T49', 'T76', 'T50', 'T51', 'T52', 'T77', 'T53', 'T54', 'T55', 'T78', 'T56', 'T85', 'T57', 'T58', 'T59', 'T79', 'T60', 'T61', 'T62', 'T63', 'T64', 'T65', 'T66', 'T80', 'T67', 'T81', 'T68', 'T69', 'T70', 'T71'], seq(91, 109));
const NEW_ZONE = (id) => (+id.slice(1) <= 87 ? 'tebiro' : +id.slice(1) <= 90 ? 'yama' : +id.slice(1) <= 101 ? 'central' : 'zushi');

// 賞金・送金・カードの金額（調整はここだけ）
const REWARD = {
  allowancePer: 2000,          // お小遣い：確定した出目 × これ（明示仕様。承認なく変えない）
  solo: 5000, shared: 1500,    // 全員参加：単独優勝／複数人が勝つ競技の1人あたり
  duel: 2500, gift: 150,       // 対戦の移動額／家族が増えたときの1人あたりのお祝い
  reversal: 10000,             // 人生逆転イベント
  talk: [{ key: '1', name: '普通', amount: 500 }, { key: '2', name: '面白い', amount: 2500 }, { key: '3', name: '大爆笑', amount: 5000 }, { key: '4', name: '伝説級', amount: 7500 }],
  richTax: 5000, treat: 5000, settleBonus: 5000, comeback: 10000
};
const RULES = {
  salaryTurns: [3, 6, 9],      // 成人してからの、自分の番の回数
  allowance: ['T07', 'T19'],   // 下で TILES から作り直す
  limits: [0, 60, 90, 120, 150], // 制限時間（分）。0 は時間制限なしで、全員がゴールするまで。先頭が初期値
  duelMs: 90000, groupMs: 180000, talkMs: 60000,
  segments: [[1, 19], [20, 39], [40, 50], [51, 79], [80, 109]]                    // 位置交換ができる区間
};

// カード14種（同じ確率）。timing: preSpin＝自分の番のルーレットの前／loss＝支払いの前／after＝着地のあと／react＝自分が対象になったとき
const CARDS = [
  ['C01', 'ダブルアップカード', '予約', 'preSpin', '次に止まる収入マスの金額が2倍になる（お小遣い・給料・対戦・賞金は対象外）', '自分の番、ルーレットを回す前', 'p-double'],
  ['C02', '免除カード', '防御', 'loss', '出費マスの支払いをなくす（保険を使ったあとの残りに使う）', '出費マスで支払う前', 'p-free'],
  ['C03', 'もう一回カード', '移動', 'after', 'もう一度ルーレットを回して進む', '止まったマスの出来事が終わったあと', 'p-again'],
  ['C04', '指定進行カード', '移動', 'preSpin', '1〜6の好きな数だけ進む', '自分の番、ルーレットを回す前', 'p-steps'],
  ['C05', '位置交換カード', '移動', 'preSpin', '同じ区間にいる1人と場所を入れ替える', '自分の番、ルーレットを回す前', 'p-swap'],
  ['C06', '強制対戦カード', '対戦', 'preSpin', '1人を指名してじゃんけん。負けた人から勝った人へ$2,500', '自分の番、ルーレットを回す前', 'p-duel'],
  ['C07', '富裕税カード', '攻撃', 'preSpin', '自分以外で所持金がいちばん多い人から$5,000もらう', '自分の番、ルーレットを回す前', 'p-tax'],
  ['C08', 'カード泥棒', '攻撃', 'preSpin', '1人の手札から、ランダムで1枚もらう', '自分の番、ルーレットを回す前', 'p-steal'],
  ['C09', 'カウンターカード', '防御', 'react', '自分に向けられたカードの効果をなくす', 'ほかの人のカードの対象になったとき', 'p-counter'],
  ['C10', 'ごっつぁんカード', '収入', 'preSpin', 'すぐに$5,000もらえる', '自分の番、ルーレットを回す前', 'p-treat'],
  ['C11', '決算ボーナスカード', '予約', 'preSpin', '次の決算で$5,000もらえる', '自分の番、ルーレットを回す前', 'p-bonus'],
  ['C12', '大逆転カード', '収入', 'preSpin', '所持金が下から3人のときだけ、$10,000もらえる', '自分の番、ルーレットを回す前', 'p-comeback'],
  ['C13', '身代わりカード', '攻撃', 'loss', '出費マスの支払いを、1人に代わってもらう（その番のカードとして数える）', '出費マスで支払う前', 'p-proxy'],
  ['C14', 'カード交換カード', '交流', 'preSpin', '自分のカード1枚と、相手のランダム1枚を交換する', '自分の番、ルーレットを回す前', 'p-trade']
].map(([id, name, kind, timing, text, when, iconKey]) => ({ id, name, kind, timing, text, when, iconKey, weight: 1 }));

/*
 * 全110マス。[番号, 記号, 正式な名前, 盤面に書く行（1行5文字まで）, 効果]
 * 効果の書き方は下の event() を参照。
 */
const N = (delta, o) => Object.assign({ type: 'money', delta }, o), D = (game, o) => Object.assign({ type: 'duel', game }, o), A = (game, o) => Object.assign({ type: 'group', game }, o), M = (theme, o) => Object.assign({ type: 'toast', theme }, o), AM = (theme, o) => Object.assign({ type: 'groupToast', theme }, o);
const C = { type: 'card' }, CARD = ['カードを', 'ゲット！'];
const TILES = [
  [1, 'N+', 'スタート・新しい人生', ['新しい', '人生'], { type: 'start' }],
  [2, 'N+', 'お年玉をもらった', ['お年玉を', 'もらった'], N(500)],
  [3, 'A', '全員じゃんけん大会', ['全員', 'じゃんけん'], A('janken')],
  [4, 'N-', '江の島でトンビに食べ物を奪われる', ['トンビに', 'ごはんを', '取られる'], N(-500)],
  [5, 'D', 'じゃんけん3本勝負', ['じゃんけん', '3本勝負'], D('janken3')],
  [6, 'N+', '学校の大会で優勝する', ['学校の', '大会で優勝'], N(1000)],
  [7, 'A', '被っちゃダメゲーム', ['被っちゃ', 'ダメ'], A('unique')],
  [8, 'N+', 'お小遣い①', ['お小遣い'], { type: 'allowance', no: 1 }],
  [9, 'C', 'カードをゲット！', CARD, C],
  [10, 'A', 'お絵描きクイズ', ['お絵描き', 'クイズ'], A('draw')],
  [11, 'N+', '鶴岡八幡宮で大吉を引く', ['八幡宮で', '大吉'], N(2500)],
  [12, 'A', '山手線ゲーム大会', ['山手線', 'ゲーム大会'], A('yamanote')],
  [13, 'N-', '江ノ電の混雑で遅刻する', ['江ノ電が', '混んで', '遅刻'], N(-1000)],
  [14, 'D', 'あっち向いてホイ対決', ['あっち', '向いて', 'ホイ'], D('look')],
  [15, 'N+', '地元の友達が有名人になる', ['友達が', '有名人に'], N(5000)],
  [16, 'A', '数字被り禁止ゲーム', ['数字', '被り禁止'], A('number')],
  [17, 'C', 'カードをゲット！', CARD, C],
  [18, 'N-', '海にスマホを落とす', ['海に', 'スマホを', '落とす'], N(-2500)],
  [19, 'A', '10秒連想ゲーム', ['10秒', '連想'], A('associate')],
  [20, 'S', '進級決算', ['進級決算'], { type: 'settle' }],
  [21, 'N+', '七里ヶ浜で運命の出会い', ['運命の', '出会い'], N(2500, { family: 'meet' })],
  [22, 'A', '高速しりとり大会', ['高速', 'しりとり'], A('shiritori')],
  [23, 'N-', '七里ヶ浜で告白するも振られる', ['告白して', '振られる'], N(-2500)],
  [24, 'D', '早口言葉対決', ['早口言葉', '対決'], D('tongue')],
  [25, 'N+', 'お小遣い②', ['お小遣い'], { type: 'allowance', no: 2 }],
  [26, 'A', '少数派ゲーム', ['少数派', 'ゲーム'], A('minority')],
  [27, 'N+', 'SNSに投稿した動画がバズる', ['動画が', 'バズる'], N(5000)],
  [28, 'C', 'カードをゲット！', CARD, C],
  [29, 'N-', 'バイトの面接に寝坊する', ['バイトの', '面接に', '寝坊'], N(-2500)],
  [30, 'A', 'ランキング投票', ['ランキング', '投票'], A('rankvote')],
  [31, 'N+', '大学のコンテストで優勝する', ['コンテスト', 'で優勝'], N(1500)],
  [32, 'M', '右隣の人と乾杯', ['右隣と', '乾杯'], M('right')],
  [33, 'A', 'ストップウォッチ10秒ぴったり大会', ['10秒', 'ぴったり'], A('stopwatch')],
  [34, 'N-', '大学を留年する', ['大学を', '留年'], N(-2500)],
  [35, 'D', 'ストップウォッチ10秒ぴったり対決', ['10秒', 'ぴったり', '対決'], D('stopwatch')],
  [36, 'M', '左隣の人と乾杯', ['左隣と', '乾杯'], M('left')],
  [37, 'N+', '成人式のビンゴ大会で1等を当てる', ['ビンゴで', '1等'], N(2500)],
  [38, 'AM', '全員で地元に乾杯', ['地元に', '乾杯'], AM('hometown')],
  [39, 'M', '水分補給タイム', ['水分補給', 'タイム'], M('water')],
  [40, 'S', '大学生活の中間決算', ['中間決算'], { type: 'settle' }],
  [41, 'N-', '成人式で調子に乗りすぎる', ['成人式で', '調子に', '乗る'], N(-2500)],
  [42, 'N+', 'お小遣い③', ['お小遣い'], { type: 'allowance', no: 3 }],
  [43, 'D', '高速しりとり対決', ['しりとり', '対決'], D('shiritori')],
  [44, 'A', '後出しじゃんけん大会', ['後出し', 'じゃんけん'], A('atodashi')],
  [45, 'N+', '実家暮らしを続けて貯金に成功', ['貯金に', '成功'], N(5000)],
  [46, 'AM', '山手線ゲーム＋乾杯', ['山手線', 'ゲーム', '＋乾杯'], AM('yamanote', { game: 'yamanote' })],
  [47, 'C', 'カードをゲット！', CARD, C],
  [48, 'M', '今年の自分の頑張りに乾杯', ['頑張りに', '乾杯'], M('effort')],
  [49, 'N+', '第一志望の企業に内定する', ['第一志望', 'に内定'], N(5000)],
  [50, 'A', '多数派ゲーム', ['多数派', 'ゲーム'], A('majority')],
  [51, 'S', '社会人・職業選択', ['社会人', '職業選択'], { type: 'settle', step: 'job', stop: true }],
  [52, 'N+', '会社から臨時ボーナス', ['臨時', 'ボーナス'], N(2500)],
  [53, 'D', 'にらめっこ対決', ['にらめっこ', '対決'], D('stare')],
  [54, 'N+', '実家を観光客向けの民泊にする', ['実家を', '民泊に'], N(7500)],
  [55, 'C', 'カードをゲット！', CARD, C],
  [56, 'A', 'インディアンポーカー', ['インディ', 'アンポ', 'ーカー'], A('poker')],
  [57, 'N+', '小町通りで古民家カフェを開業', ['古民家', 'カフェ開業'], N(7500)],
  [58, 'M', '好きな人を指名して乾杯', ['指名して', '乾杯'], M('pick')],
  [59, 'N-', '保険の加入チャンス', ['保険の', '加入'], { type: 'insurance', timing: 'pass', offers: ['life', 'auto', 'fire'] }],
  [60, 'AM', '全員で今年一年に乾杯', ['今年一年', 'に乾杯'], AM('year')],
  [61, 'N+', '宝くじに当選する', ['宝くじに', '当選'], N(15000)],
  [62, 'D', '山手線ゲーム対決', ['山手線', '対決'], D('yamanote')],
  [63, 'N-', '自宅購入チャンス', ['自宅を', '買う？'], { type: 'house', timing: 'pass' }],
  [64, 'C', 'カードをゲット！', CARD, C],
  [65, 'M', '所持金1位の人と乾杯', ['1位と', '乾杯'], M('top')],
  [66, 'N+', '鎌倉の土地を相続する', ['土地を', '相続'], N(10000)],
  [67, 'A', 'トランプのハイ＆ロー', ['ハイ＆', 'ロー'], A('highlow')],
  [68, 'N-', '大船で終電を逃してタクシー帰宅', ['終電を', '逃して', 'タクシー'], N(-1500)],
  [69, 'N-', '原付で事故を起こす', ['原付で', '事故'], N(-5000, { insurance: 'auto' })],
  [70, 'AM', 'じゃんけん大会＋乾杯', ['じゃんけん', '大会', '＋乾杯'], AM('janken', { game: 'janken' })],
  [71, 'N+', '地元の友達と起業して大成功', ['起業して', '大成功'], N(10000)],
  [72, 'D', '指スマ対決', ['指スマ', '対決'], D('thumbs')],
  [73, 'M', '所持金最下位の人と乾杯', ['最下位と', '乾杯'], M('bottom')],
  [74, 'N-', '株の売買チャンス', ['株の', '売買'], { type: 'stock', timing: 'pass' }],
  [75, 'C', 'カードをゲット！', CARD, C],
  [76, 'N+', '株で大儲けする', ['株で', '大儲け'], N(10000)],
  [77, 'A', '学生時代の一番恥ずかしい黒歴史', ['学生時代', 'の黒歴史'], A('talk', { topic: 'school' })],
  [78, 'N-', '酔った勢いで高級時計を買う', ['勢いで', '高級時計'], N(-7500)],
  [79, 'M', '一番付き合いが長い友達と乾杯', ['長い友達', 'と乾杯'], M('longest')],
  [80, 'S', '人生の岐路・結婚', ['人生の', '岐路'], { type: 'settle', step: 'marry', stop: true }],
  [81, 'N+', '玉の輿に乗る', ['玉の輿に', '乗る'], N(7500, { alone: '思わぬ臨時収入' })],
  [82, 'D', 'トランプ一発勝負', ['トランプ', '一発勝負'], D('highcard')],
  [83, 'C', 'カードをゲット！', CARD, C],
  [84, 'N-', '結婚式に友達を呼びすぎる', ['友達を', '呼び', 'すぎる'], N(-5000, { alone: '大きな祝い会の出費' })],
  [85, 'N+', '家族が増えた', ['家族が', '増えた'], { type: 'gift', family: 'kids', alone: '友人とのお祝い' }],
  [86, 'A', 'トランプ一発勝負', ['トランプ', '一発勝負'], A('highcard')],
  [87, 'M', '小さなグラスで乾杯', ['小さな', 'グラスで', '乾杯'], M('glass')],
  [88, 'N-', '別荘購入チャンス', ['別荘を', '買う？'], { type: 'villa', timing: 'pass' }],
  [89, 'D', 'インディアンポーカー対決', ['ポーカー', '対決'], D('poker')],
  [90, 'N+', '鎌倉市長に当選する', ['市長に', '当選'], N(10000)],
  [91, 'AM', '全員で10年前の思い出を振り返って乾杯', ['10年前の', '思い出に', '乾杯'], AM('decade')],
  [92, 'N-', '鎌倉市長選挙に落選する', ['市長選挙', 'に落選'], N(-5000)],
  [93, 'C', 'カードをゲット！', CARD, C],
  [94, 'M', '昔の思い出を話して乾杯', ['思い出を', '話して', '乾杯'], M('memory')],
  [95, 'A', 'このメンバーとの一番面白かった思い出', ['みんなとの', '思い出'], A('talk', { topic: 'member' })],
  [96, 'N-', '会社をクビになる', ['会社を', 'クビに'], N(-7500, { insurance: 'life', covered: '休養・失職に伴う出費' })],
  [97, 'D', '2人を指名して3人でじゃんけん大会', ['3人で', 'じゃんけん'], D('janken', { three: true })],
  [98, 'N+', '旅行キャンペーンで賞金を獲得', ['旅行で', '賞金'], N(1500)],
  [99, 'M', '今日一番面白かった人と乾杯', ['面白い人', 'と乾杯'], M('funniest')],
  [100, 'A', '今までの恋愛で一番ダサかったエピソード', ['ダサい', '恋愛話'], A('talk', { topic: 'love' })],
  [101, 'N-', '起業するも半年で倒産する', ['半年で', '倒産'], N(-7500)],
  [102, 'C', 'カードをゲット！', CARD, C],
  [103, 'AM', '忘年会の記念撮影＋乾杯', ['記念撮影', '＋乾杯'], AM('photo')],
  [104, 'N-', '観光客の混雑に嫌気が差して引っ越す', ['混雑で', '引っ越す'], N(-2500)],
  [105, 'D', '2人を指名して3人でインディアンポーカー', ['3人で', 'ポーカー'], D('poker', { three: true })],
  [106, 'N-', '住宅・生活の点検費用', ['住宅・', '生活の点検'], N(-1500, { insurance: 'fire', needsHouse: true })],
  [107, 'A', '全員による人気投票', ['みんなの', '人気投票'], A('popular')],
  [108, 'M', '30秒間の乾杯スピーチ', ['30秒', 'スピーチ'], M('speech')],
  [109, 'A', '人生逆転イベント', ['人生', '逆転'], A('reversal')],
  [110, 'S', 'ゴール・最終決算', ['最終決算'], { type: 'goal', stop: true }]
];
// ---------- 第2版：第1版との違いだけ ----------
const V2 = {
  tiles: [
    // じゃんけんは、アプリでは手をそろえて出しにくく、あいこで長引くので使わない（#109 の人生逆転と、カードC06もサイコロ）
    [3, 'A', '全員連打大会', ['全員', '連打大会'], A('tap')],
    [5, 'D', 'サイコロ対決', ['サイコロ', '対決'], D('dice')],
    [14, 'D', '連打対決', ['連打', '対決'], D('tap')],
    [70, 'AM', 'サイコロ大会＋乾杯', ['サイコロ', '大会', '＋乾杯'], AM('dice', { game: 'dice' })],
    [97, 'D', '2人を指名して3人で連打対決', ['3人で', '連打対決'], D('tap', { three: true })],
    [19, 'N-', '部活の遠征費がかかる', ['部活の', '遠征費'], N(-1000)],
    [20, 'N+', '進級祝いをもらう', ['進級祝い'], N(1000)],
    [22, 'N-', '部活のユニフォームを買う', ['部活の', 'ユニ代'], N(-1500)],
    [39, 'M', '水分補給タイム！！！', ['水分補給', 'タイム'], M('refill')],
    [40, 'N-', '大学の教材費を支払う', ['大学の', '教材費'], N(-1500)],
    [44, 'N+', 'アルバイトの臨時ボーナス', ['バイトの', '臨時収入'], N(2000)],
    [103, 'AM', '忘年会の乾杯', ['忘年会の', '乾杯'], AM('yearEnd')]
  ],
  rules: {
    segments: [[1, 50], [51, 79], [80, 109]], // 決算が3か所になった分、位置交換の区間も3つ
    review: 81,                               // キャリアの見直し：前へ進んで通った・止まったとき、1人1回（下で物理IDに直す）
    popupMs: 5500, popupMinMs: 2500, heldMs: 2500 // 着地の結果を出しておく時間／「次へ」が効くまで／「開催済み」
  },
  cards: { C06: '1人を指名してサイコロ勝負。負けた人から勝った人へ$2,500' },
  careerChoices: ['keep', 'promotion', 'license', 'training'],
  regionNote: { tebiro: '落ち着いた住宅街' },
  // 別荘は1棟ごとに名前・グレード・価格・査定基準・点検費を持つ（モデルは 3D 側の同じID）
  homes: {
    coast: [['白いテラスの別荘', '標準', 10000, 11600, 500], ['青い屋根の別荘', '標準', 10000, 11600, 500], ['オーシャンテラス', '上級', 14000, 16200, 700], ['シーサイド・ヴィラ', '最上級', 18000, 20900, 900]],
    hill: [['大窓の山荘', '標準', 12000, 14100, 600], ['石積みの山荘', '標準', 12000, 14100, 600], ['展望の別荘', '上級', 16000, 18500, 800], ['鎌倉山レジデンス', '最上級', 22000, 25400, 1100]]
  }
};
// ---------- 第3版（新しい部屋はこちら）：第2版との違いだけ ----------
const TREASURE = ['お宝を', 'ゲット！'], T = { type: 'treasure', timing: 'land' };
const V3 = {
  tiles: [
    // お宝マス：止まった人が、自動で1個もらう。何度でも、何個でも。値段はゴールの精算まで出さない
    [3, 'T', 'お宝をゲット！', TREASURE, T], [43, 'T', 'お宝をゲット！', TREASURE, T], [46, 'T', 'お宝をゲット！', TREASURE, T], [62, 'T', 'お宝をゲット！', TREASURE, T], [86, 'T', 'お宝をゲット！', TREASURE, T], [97, 'T', 'お宝をゲット！', TREASURE, T],
    [12, 'M', '飲みマス', ['飲みマス'], M('free')],
    [14, 'D', '10秒ストップ対決', ['10秒', 'ストップ', '対決'], D('stopwatch')],
    [35, 'D', 'サイコロ対決', ['サイコロ', '対決'], D('dice')],
    [72, 'A', 'トランプ一発勝負', ['トランプ', '一発勝負'], A('highcard')],
    [91, 'N-', '花火大会に協賛する？', ['花火大会に', '協賛？'], { type: 'sponsor', cost: 2500 }],
    [108, 'C', 'カードをゲット！', CARD, { type: 'card', cards: ['C06', 'C07', 'C10', 'C11'] }] // 残り2マスでも使えるカードだけ
  ],
  rules: { watchShowMs: 3000 }, // 10秒ぴったり：数字を見せておく時間
  // 値段（$）と出やすさ（weight の合計は200）
  treasure: { R01: [2000, 40], R02: [2000, 40], R03: [5000, 35], R04: [5000, 35], R05: [8000, 20], R06: [8000, 20], R07: [15000, 5], R08: [15000, 5] }
};
const AGE = [[10, 'child', '幼少期〜小学校'], [20, 'middle', '中学校'], [30, 'high', '高校'], [50, 'university', '大学'], [110, 'adult', '社会人・大人']];
const CATEGORY = { 'N+': 'normal', 'N-': 'normal', D: 'duel', A: 'group', M: 'toast', AM: 'groupToast', C: 'card', T: 'treasure', S: 'settlement' };
const usd = (n) => '$' + Math.abs(n).toLocaleString('en-US');
const LABEL = {
  start: () => '$5,000を持って出発', allowance: () => '通ると、出目 × ' + usd(REWARD.allowancePer), card: () => 'カードを1枚もらう', treasure: () => 'お宝を1個もらう', sponsor: (e) => usd(e.cost) + 'でカード1枚（見送りもOK）', settle: (e) => (e.step === 'job' ? '必ず止まり、3つの候補から仕事を選ぶ' : e.step === 'marry' ? '必ず止まり、これからの生き方を選ぶ' : '通ると、所持金と順位を確認'), goal: () => '資産を現金にしてゴール',
  duel: (e) => (e.three ? '2人を指名して対戦' : '1人を指名して対戦'), group: () => '最初に止まった人から、全員で1回だけ', toast: () => '乾杯・パスは自由', groupToast: () => '最初に止まった人から、全員で1回だけ',
  insurance: () => '通ると、保険に入れる', house: () => '通ると、自宅を買える', villa: () => '通ると、別荘を買える', stock: () => '通ると、株を売り買いできる', gift: () => 'ほかの人から' + usd(REWARD.gift) + 'ずつ', money: (e) => (e.delta > 0 ? '収入' : e.insurance ? '出費（保険の対象）' : '出費')
};

function build(version = 3) {
  const over = [V2, V3].slice(0, version - 1).reverse(), tiles = TILES.map((t) => over.reduce((r, v) => r || v.tiles.find((x) => x[0] === t[0]), null) || t);
  const def = JSON.parse(fs.readFileSync(path.join(DIR, 'kamakura-86-v4.json'), 'utf8')), by = new Map(def.tiles.map((t) => [t.id, t]));
  Object.assign(def, { boardId: idOf(version), boardVersion: version, title: '鎌倉人生ゲーム', goalTileId: ORDER[109], party: { version, reward: REWARD, rules: Object.assign({}, RULES) } });
  def.tiles = ORDER.map((id, i) => {
    const [no, mark, title, short, ev] = tiles[i], old = by.get(id), e = Object.assign({ title, short, tileLabel: LABEL[ev.type](ev) }, ev), cat = CATEGORY[mark];
    if (no !== i + 1) throw new Error('番号がずれています：' + no);
    const pass = ev.timing === 'pass' || ev.type === 'allowance' || (ev.type === 'settle' && !ev.stop);
    return Object.assign({ id, sequenceNo: no, agePhase: AGE.find((a) => no <= a[0])[1], category: cat }, cat === 'normal' ? { normalPolarity: mark === 'N+' ? 'plus' : 'minus' } : null, {
      trigger: no === 1 ? 'start' : no === 110 ? 'goal' : ev.stop ? 'forcedStop' : pass ? 'passOrLand' : 'land',
      scope: cat === 'group' || cat === 'groupToast' ? 'roomOnce' : pass || ev.stop || no === 1 ? 'playerOnce' : 'playerRepeat',
      eventKey: ev.type + ':' + no, zone: old ? old.zone : NEW_ZONE(id), anchor: old ? old.anchor : { x: 0, z: 0 }, next: i < 109 ? [ORDER[i + 1]] : [], landmarkMotifs: old ? old.landmarkMotifs : []
    }, no === 1 || no === 110 ? { visualScale: 2.6 } : ev.stop ? { visualScale: 2 } : null, { event: e });
  });
  def.zones.push({ id: 'zushi', label: '逗子', season: '夏' }); def.goalPlace = '逗子の海辺';
  for (const z of def.zones) z.tileIds = def.tiles.filter((t) => t.zone === z.id).map((t) => t.id);
  def.party.rules.allowance = def.tiles.filter((t) => t.event.type === 'allowance').map((t) => t.id);
  def.party.ages = AGE.map(([to, id, label], i) => ({ id, label, from: i ? AGE[i - 1][0] + 1 : 1, to }));
  def.cards = { version: 2, handMax: 3, passGrantTiles: [], types: CARDS };
  // お宝の定義は残す（新盤面には配布マスがないので、新しく手に入ることはない）
  if (version >= 2) second(def);
  if (version >= 3) third(def);
  return def;
}
function second(def) {
  const R = def.party.rules; for (const k of ['duelMs', 'groupMs', 'talkMs']) delete R[k]; // 競技・投票・トークに時間制限はない
  Object.assign(R, V2.rules, { review: ORDER[V2.rules.review - 1] });
  def.cards.types = def.cards.types.map((c) => (V2.cards[c.id] ? Object.assign({}, c, { text: V2.cards[c.id] }) : c)); // 第1版と共有しているので、写しを直す
  def.career.choices = V2.careerChoices; for (const k of ['jobChange', 'startup', 'sideJob', 'independent']) delete def.career[k];
  for (const r of def.housing.regions) if (V2.regionNote[r.id]) r.note = V2.regionNote[r.id];
  delete def.assets.stock.maxShares; def.assets.stock.limit = 'cash'; // 買える数は所持金だけで決まる
  for (const l of def.estate.listings) {
    const H = V2.homes[l.id]; if (!H) continue;
    l.homes = H.map(([name, grade, purchase, base, maintenance], i) => ({ id: l.id + '-' + i, name, grade, purchase, base, maintenance }));
    l.units = H.length; for (const k of ['purchase', 'base', 'maintenance', 'unitNames']) delete l[k]; // 地域の共通価格は持たない
  }
}
function third(def) {
  Object.assign(def.party.rules, V3.rules); delete def.party.rules.popupMinMs; // 結果の「OK」「次へ」は、出たときから押せる
  def.assets.treasure = { secret: true, items: def.assets.treasure.items.map(({ id, name, iconKey }) => ({ id, name, price: V3.treasure[id][0], weight: V3.treasure[id][1], iconKey })) };
}
// 新しいマスの抽象座標は、描画の道筋（routes.js）と同じ場所にする
async function finish(def) {
  const { ROUTES } = await import('../src/3d/routes.js'), R = ROUTES[def.boardId].tiles;
  for (const t of def.tiles) if (!t.anchor.x && !t.anchor.z) t.anchor = { x: R[t.id].at[0], z: R[t.id].at[1] };
  return def;
}
function tally(def) {
  const n = (f) => def.tiles.filter(f).length, c = (k) => (t) => t.category === k;
  return { total: def.tiles.length, normal: n(c('normal')), plus: n((t) => t.normalPolarity === 'plus'), minus: n((t) => t.normalPolarity === 'minus'), duel: n(c('duel')), group: n(c('group')), toast: n(c('toast')), groupToast: n(c('groupToast')), card: n(c('card')), treasure: n(c('treasure')), settlement: n(c('settlement')) };
}
module.exports = { build, finish, tally, ORDER, TILES, V2, V3, REWARD, RULES, ID, idOf };
if (require.main === module) (async () => {
  if (process.argv.includes('--table')) {
    const def = await finish(build([1, 2].find((v) => process.argv.includes('--v' + v)) || 3)), mark = Object.fromEntries(Object.entries(CATEGORY).map(([k, v]) => [v, k]));
    for (const t of def.tiles) { const e = t.event; console.log([t.sequenceNo, t.id, +t.id.slice(1) <= 85 ? '既存' : '追加', t.agePhase, t.category === 'normal' ? (t.normalPolarity === 'plus' ? 'N+' : 'N-') : mark[t.category], e.title, e.type === 'money' ? (e.delta > 0 ? '+' : '−') + usd(e.delta) : e.tileLabel].join('\t')); }
    console.log(JSON.stringify(tally(def)));
    return;
  }
  for (const v of [1, 2, 3]) {
    const def = await finish(build(v)), out = path.join(DIR, def.boardId + '.json');
    fs.writeFileSync(out, JSON.stringify(def, null, 1) + '\n');
    console.log('書き出し', path.relative(process.cwd(), out), JSON.stringify(tally(def)));
  }
})();
