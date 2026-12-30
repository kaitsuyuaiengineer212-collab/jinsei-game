'use strict';
/*
 * 110マス・対戦パーティー版の、対戦・全員参加・乾杯の仕組み（PartyGame に混ぜて使う）。
 *   this.mini … 進行中の競技1つ。関数を持たないデータだけにして、保存・復元しても同じ競技の続きから再開する
 *     phase : pick（相手を選ぶ）→ invite（参加・パス）→ play（入力）→ reveal（途中の公開）→ result（結果）／ talk → vote（トーク）
 *     ids＝参加者、alive＝まだ残っている人、inputs＝今の回の提出（中身は結果が出るまで本人以外に出さない）
 *   約束ごと
 *     ・勝敗・配札・金額はすべてここで決める。端末からは「今の競技の・今の回の・自分の1回だけの入力」しか受け付けない
 *     ・対人の送金は、払う人の所持金まで。借り入れはしない。成立しなかった試合ではお金を動かさない
 *     ・第2版（rev2）には制限時間がない。全員が答えるか、大画面の「次へ」（next）でだけ進む。次へは、見ていた画面（phase・round）と一致したときだけ効き、
 *       まだ答えていない人がいるときは force（確認ずみ）がなければ進まない。答えていない人はパスとして扱い、勝者にはしない
 *     ・時計は1本（第1版だけ）。次に起きること（回の締切・公開の終わり・切断の待ち・全体の締切）のいちばん早い時刻に合わせる
 */
const T = require('./partyTopics.js');

const FAST = !!process.env.FAST;
const S = (ms) => (FAST ? Math.max(20, Math.round(ms / 60)) : ms);
const INVITE = S(20000), GRACE = S(6000), REVEAL = S(2600), RESULT = S(5200), RESULT_LONG = S(7000);
const HANDS = ['g', 'c', 'p'], HAND_NAME = { g: 'グー', c: 'チョキ', p: 'パー' }, beats = (a, b) => (a === 'g' && b === 'c') || (a === 'c' && b === 'p') || (a === 'p' && b === 'g');
const norm = (s) => String(s).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/[\s\p{P}\p{S}ー〜]/gu, '');
const cardName = (c) => ['♠', '♥', '♦', '♣'][c[1]] + ({ 11: 'J', 12: 'Q', 13: 'K', 14: 'A' }[c[0]] || c[0]);

/*
 * 競技の一覧。input: 画面の入力の種類 ／ ms: 1回の受付時間 ／ how: 遊び方（1〜2文） ／ topic: お題の種類
 *   shared: 勝った人全員に賞金（それ以外は1人だけが勝つ） ／ face: 対面で行い、申告とホストの判定で決める
 */
const GAMES = {
  janken: { name: 'じゃんけん', input: 'janken', ms: 25000, how: '同時に手を出して、最後まで残った人の勝ち。' },
  janken3: { name: 'じゃんけん3本勝負', input: 'janken', ms: 25000, how: '先に2回勝った人の勝ち。あいこはもう一度。' },
  janken1: { name: 'じゃんけん', input: 'janken', ms: 25000, how: '1回勝った人の勝ち。あいこはもう一度。' },
  unique: { name: '被っちゃダメゲーム', input: 'text', ms: 60000, topic: 'unique', shared: true, how: 'お題の答えを1つ書く。だれとも同じにならなかった人が全員勝ち。' },
  number: { name: '数字被り禁止ゲーム', input: 'number', ms: 45000, how: '1〜30から1つ選ぶ。だれとも同じにならなかった人の中で、いちばん小さい数の人が勝ち。' },
  minority: { name: '少数派ゲーム', input: 'binary', ms: 40000, topic: 'binary', shared: true, how: '2つのうち、少ない方を選んだ人が全員勝ち。' },
  majority: { name: '多数派ゲーム', input: 'binary', ms: 40000, topic: 'binary', shared: true, how: '2つのうち、多い方を選んだ人が全員勝ち。' },
  stopwatch: { name: '10秒ぴったり', input: 'watch', ms: 45000, how: '数字を見ないで、10秒ちょうどで止める。いちばん近い人の勝ち。' },
  atodashi: { name: '後出しじゃんけん', input: 'atodashi', ms: 60000, how: '出された手に「勝つ・負ける・あいこ」の指示どおりの手を出す。5問の正解がいちばん多い人の勝ち。' },
  highcard: { name: 'トランプ一発勝負', input: 'open', ms: 15000, how: '1枚ずつめくって、いちばん強いカードの人が勝ち。強さは A・K・Q・J・10…2 の順。' },
  poker: { name: 'インディアンポーカー', input: 'fight', ms: 45000, how: '自分のカードだけ見えない。勝負するか降りるかを選び、勝負した中でいちばん強い人の勝ち。' },
  highlow: { name: 'ハイ＆ロー', input: 'updown', ms: 25000, how: '次のカードが上か下かを当てる。3回の正解がいちばん多い人の勝ち。' },
  rankvote: { name: 'ランキング投票', input: 'person', ms: 45000, topic: 'rankvote', how: 'お題に合う人を1人選ぶ。だれが選んだかは出ません。' },
  popular: { name: '人気投票', input: 'person', ms: 45000, topic: 'popular', how: '1人を選ぶ。だれが選んだかは出ません。' },
  associate: { name: '10秒連想ゲーム', input: 'count', ms: 120000, topic: 'associate', how: '1人ずつ、お題から思いつく言葉を10秒で言う。言えた数を自分で入れて、いちばん多い人の勝ち。' },
  yamanote: { name: '山手線ゲーム', input: 'out', ms: 180000, topic: 'yamanote', face: true, how: 'お題の言葉を順番に言う。同じ言葉や、言えなかった人は抜けていき、最後の1人が勝ち。' },
  shiritori: { name: '高速しりとり', input: 'out', ms: 180000, topic: 'shiritori', face: true, how: '順番にすばやくしりとり。「ん」・同じ言葉・言えなかった人は抜けていき、最後の1人が勝ち。' },
  draw: { name: 'お絵描きクイズ', input: 'guess', ms: 180000, topic: 'draw', how: '1人が紙にお題の絵を描く。最初に当てた人の勝ち。' },
  talk: { name: '思い出トーク', input: 'rate', ms: 45000, how: '話を聞いて、4段階で評価する。だれが何を選んだかは出ません。' },
  look: { name: 'あっち向いてホイ', input: 'claim', ms: 90000, face: true, how: 'じゃんけんで勝った人が指をさし、相手が同じ方を向いたら勝ち。' },
  stare: { name: 'にらめっこ', input: 'claim', ms: 90000, face: true, how: '先に笑った人の負け。' },
  tongue: { name: '早口言葉', input: 'claim', ms: 90000, topic: 'tongue', face: true, how: '順番に3回ずつ言う。正しく速く言えた人の勝ち。' },
  thumbs: { name: '指スマ', input: 'claim', ms: 90000, face: true, how: '上がる親指の数を当てたら片手を抜く。先に両手が抜けた人の勝ち。' },
  // 第2版で、じゃんけんを使う競技の代わりに使う（手の出し合いや、あいこのくり返しがない）
  dice: { name: 'サイコロ勝負', input: 'roll', ms: 25000, how: 'サイコロを2個振って、合計がいちばん大きい人の勝ち。同点の人だけ、もう一度。' },
  tap: { name: '5秒連打', input: 'tap', ms: 45000, how: 'スタートを押してから5秒間、ボタンを連打。いちばん多く押した人の勝ち。' },
  toast: { name: '乾杯', input: 'toast', ms: 60000, how: '飲み物は自由。水でも、手を挙げるだけでもOK。' }
};
// 第2版で変わる遊び方：降りるのをやめ、カードの変更を1回だけできる
const POKER2 = '自分のカードだけ見えない。いちばん強いカードの人の勝ち。変更は1回。全員の選択後に勝負します。';
const FACE_DUEL = { yamanote: 1, shiritori: 1 }; // 2人のときは「勝った・負けた」の申告にする

const Mini = {
  // ---------- 開始 ----------
  openMini(o) {
    this.clearTimer();
    this.prompt = null; this.event = null; this.flow = null; this.motion = null; this.after = null;
    this.stage = 'mini';
    this.mini = Object.assign({
      id: this.nid(), kind: 'group', game: null, tileId: null, title: '', by: null, phase: 'play', ids: [], alive: [], entered: [], inputs: {}, round: 0, redo: 0, score: {}, data: {}, topic: null, secretTopic: null,
      stake: 0, prize: 0, declined: [], invited: {}, startedAt: this.now(), deadlineAt: null, roundAt: null, nextAt: null, nextAct: null, reveal: null, result: null, resume: null, warn: ''
    }, o);
    return this.mini;
  },
  gameOf(m) { return GAMES[m.game]; },
  others(id) { return this.order.filter((x) => x !== id); },
  online(ids) { return ids.filter((id) => { const p = this.players.get(id); return p && !p.left && p.connected; }); },
  topicFor(m) {
    const k = this.gameOf(m).topic; if (!k) return;
    const l = T[k], used = this.usedTopics[k] = this.usedTopics[k] || [], left = l.map((_, i) => i).filter((i) => !used.includes(i)), i = (left.length ? left : l.map((_, j) => j))[this.rng(left.length || l.length) - 1];
    if (!left.length) used.length = 0;
    used.push(i);
    if (k === 'draw') { m.secretTopic = l[i][0]; m.data.answers = [l[i][0]].concat(l[i][1]).map(norm); } else m.topic = k === 'shiritori' ? `「${l[i]}」から始める` : l[i];
  },
  startDuel(p, t) {
    const ev = t.event;
    if (!this.others(p.id).length) { this.show(p, { kind: 'info', text: '対戦できる人がいないので、パスします' }, this.ms.event); this.emit(); return; }
    this.openMini({ kind: 'duel', game: ev.game, three: !!ev.three, tileId: t.id, title: ev.title, by: p.id, phase: 'pick', stake: this.reward.duel, nextAt: null });
    this.miniArm(); this.emit();
  },
  startGroup(p, t) {
    const ev = t.event, talk = ev.game === 'talk', rev = ev.game === 'reversal';
    this.held[t.id] = 'ACTIVE';
    const game = ev.type === 'groupToast' && !ev.game ? 'toast' : rev ? (this.rev2 ? 'dice' : 'janken') : ev.game;
    let ids = this.online(this.order);
    if (rev) ids = this.poorest(3).filter((id) => this.players.get(id).connected);
    const m = this.openMini({ kind: ev.type === 'groupToast' && !ev.game ? 'toastAll' : 'group', game, tileId: t.id, title: ev.title, by: p.id, ids: ids.slice(), alive: ids.slice(), prize: rev ? this.reward.reversal : GAMES[game].shared ? this.reward.shared : this.reward.solo, reversal: rev, withToast: ev.type === 'groupToast' });
    this.log(`${t.event.title}がはじまった`);
    if (m.kind === 'toastAll') { m.topic = T.toast[ev.theme]; return this.beginRound(m); }
    if (ids.length < 2) return this.closeMini(m, { skip: true, text: '参加できる人が2人に満たないので、今回はなし' });
    if (!this.rev2) m.deadlineAt = this.now() + S(this.def.party.rules.groupMs);
    if (talk) {
      m.phase = 'talk'; m.data.topics = T.talk[ev.topic]; m.data.k = 0; m.topic = m.data.topics[0]; m.alive = ids.filter((id) => id !== p.id);
      if (!this.rev2) { m.nextAt = this.now() + S(this.def.party.rules.talkMs * 2); m.nextAct = 'vote'; }
      if (!ids.includes(p.id)) return this.closeMini(m, { skip: true, text: '話す人がいないので、今回はなし' });
      this.miniArm(); this.emit(); return;
    }
    if (game === 'draw') { m.alive = ids.filter((id) => id !== p.id); m.data.drawer = p.id; if (!ids.includes(p.id)) return this.closeMini(m, { skip: true, text: '描く人がいないので、今回はなし' }); }
    this.openRound(m);
  },
  // 第2版：遊び方の説明を出して待ち、大画面の「次へ」で始める
  openRound(m) {
    if (!this.rev2) return this.beginRound(m);
    m.phase = 'intro'; m.nextAt = null; m.nextAct = null;
    this.miniArm(); this.emit();
  },
  startPlay(m) {
    if (m.kind === 'group' && !m.reversal) for (const id of this.online(this.order)) if (!m.ids.includes(id) && !(m.data.passed || []).includes(id) && id !== m.data.drawer) { m.ids.push(id); m.alive.push(id); } // 説明の間につながった人も入る
    if (m.alive.length < (m.game === 'draw' ? 1 : 2)) return this.closeMini(m, { skip: true, text: '参加できる人が2人に満たないので、今回はなし' });
    this.beginRound(m);
  },
  startToast(p, t) {
    const th = t.event.theme, plain = th === 'refill' || th === 'free', m = this.openMini({ kind: 'toast', game: 'toast', tileId: t.id, title: t.event.title, by: p.id, ids: [p.id], alive: [p.id], topic: plain ? null : T.toast[th], plain });
    const i = this.order.indexOf(p.id), n = this.order.length, at = (d) => this.order[(i + d + n) % n], money = this.order.map((id) => this.players.get(id).money);
    const best = th === 'top' ? Math.max(...money) : th === 'bottom' ? Math.min(...money) : null, tops = best == null ? [] : this.order.filter((id) => this.players.get(id).money === best && id !== p.id);
    // 相手の候補（決まりきった人がいればその人。自分が当てはまるときと、友人関係のお題は、自由に選ぶかパス）
    m.data.to = null;
    m.data.cands = n < 2 ? [] : th === 'right' ? [at(1)] : th === 'left' ? [at(-1)] : tops.length ? tops : ['pick', 'longest', 'funniest', 'top', 'bottom'].includes(th) ? this.others(p.id) : [];
    if (m.data.cands.length === 1) m.data.to = m.data.cands[0];
    this.beginRound(m);
  },
  // カードC06：相手の返事を待つところから始める
  startCardDuel(p, q, iid) {
    this.openMini({ kind: 'card', game: this.rev2 ? 'dice' : 'janken1', title: '強制対戦カード', by: p.id, phase: 'invite', stake: this.reward.duel, card: iid, invited: { [q.id]: null } });
    this.askInvite(this.mini); this.emit();
  },
  askInvite(m) { m.phase = 'invite'; if (this.rev2) { this.miniArm(); return; } m.nextAt = this.now() + INVITE; m.nextAct = 'inviteEnd'; this.miniArm(); },
  resolveInvite(m) {
    const yes = Object.keys(m.invited).filter((id) => m.invited[id] === 'join'), no = Object.keys(m.invited).filter((id) => m.invited[id] !== 'join');
    m.declined.push(...no);
    if (!yes.length) {
      if (m.kind === 'card') { this.mini = null; this.mods.refused = (this.mods.refused || []).concat(no); this.setToast('対戦は見送り。カードは手元に残りました'); this.toSpin(this.current); this.emit(); return; }
      m.invited = {}; m.phase = 'pick'; m.nextAt = null; m.nextAct = null; m.warn = '相手がパスしました。別の人を選ぶか、対戦を終えられます';
      if (!this.duelCands(m).length) return this.closeMini(m, { skip: true, text: '対戦できる人がいないので、パスします' });
      this.miniArm(); this.emit(); return;
    }
    if (m.kind === 'card') { const p = this.players.get(m.by), c = p.hand.find((x) => x.iid === m.card); if (c) this.consume(p, c, `${this.players.get(yes[0]).name}さんと${this.rev2 ? 'サイコロ' : 'じゃんけん'}勝負`); }
    m.ids = [m.by].concat(yes); m.alive = m.ids.slice(); m.invited = {}; m.warn = '';
    if (m.game === 'janken' && m.ids.length === 2) m.game = 'janken1';
    if (!this.rev2) m.deadlineAt = this.now() + S(this.def.party.rules.duelMs);
    this.openRound(m);
  },
  duelCands(m) { return this.others(m.by).filter((id) => !m.declined.includes(id) && this.players.get(id).connected); },
  inputOf(m) { return m.kind !== 'group' && FACE_DUEL[m.game] ? 'claim' : this.gameOf(m).input; },

  beginRound(m) {
    const G = this.gameOf(m), first = !m.round;
    m.round += 1; m.inputs = {}; m.phase = 'play'; m.reveal = null; m.nextAt = null; m.nextAct = null;
    if (!this.rev2) {
      m.roundAt = this.now() + S(m.kind === 'duel' && G.ms > 90000 ? 90000 : G.ms);
      if (!m.deadlineAt) m.deadlineAt = m.roundAt + S(1000);
    }
    if (first || (m.redo && ['unique', 'binary', 'associate'].includes(G.topic))) this.topicFor(m);
    const D = m.data;
    if (m.game === 'highcard' || m.game === 'poker') {
      // 第2版のポーカーは、同点の再戦まで1組の山札を使い続ける（配ったカードも、変更で手放したカードも戻さない）。20人でも、20＋変更20＋再戦4で足りる
      const keep = this.rev2 && m.game === 'poker', deck = keep && D.deck ? D.deck : [];
      if (!deck.length) for (let s = 0; s < 4; s++) for (let r = 2; r <= 14; r++) deck.push([r, s]);
      if (keep) { D.deck = deck; D.swapped = D.swapped || {}; }
      D.cards = {}; for (const id of m.alive) D.cards[id] = deck.splice(this.rng(deck.length) - 1, 1)[0];
    }
    if (m.game === 'highlow') { if (!D.card) D.card = [this.rng(13) + 1, this.rng(4) - 1]; do D.nextCard = [this.rng(13) + 1, this.rng(4) - 1]; while (D.nextCard[0] === D.card[0]); }
    if (m.game === 'atodashi') { D.q = Array.from({ length: m.redo ? 1 : 5 }, () => [HANDS[this.rng(3) - 1], ['win', 'lose', 'draw'][this.rng(3) - 1]]); D.ans = {}; }
    if (m.game === 'stopwatch' || m.game === 'tap') D.at = {};
    if (m.game === 'janken' && m.alive.length > 4) { // 大人数では3種類の手が必ず出そろうので、3〜4人ずつの組に分けて同時に行う
      const l = m.alive.slice(), mix = []; while (l.length) mix.push(l.splice(this.rng(l.length) - 1, 1)[0]);
      const k = Math.ceil(mix.length / 4); D.tables = Array.from({ length: k }, () => []); mix.forEach((id, i) => D.tables[i % k].push(id));
    } else D.tables = null;
    this.miniArm(); this.emit();
  },

  // ---------- 時計 ----------
  silent(m) { return m.alive.filter((id) => m.inputs[id] === undefined); }, // まだ答えていない人（切れている人も含む）
  waiting(m) { if (this.rev2) return this.silent(m); const now = this.now(); return m.alive.filter((id) => { const p = this.players.get(id); return p && !p.left && m.inputs[id] === undefined && (p.connected || now < (p.offAt || 0) + GRACE); }); },
  miniArm() {
    const m = this.mini; if (!m) return;
    if (this.rev2) { this.clearTimer(); return; } // 時間では何も進まない
    const l = [m.deadlineAt, m.nextAt, m.phase === 'play' || m.phase === 'vote' ? m.roundAt : null], now = this.now();
    if (m.phase === 'play' || m.phase === 'vote') for (const id of m.alive) { const p = this.players.get(id); if (p && !p.connected && m.inputs[id] === undefined && p.offAt && now < p.offAt + GRACE) l.push(p.offAt + GRACE); }
    if (m.phase === 'pick' && !this.players.get(m.by).connected) l.push((this.players.get(m.by).offAt || now) + INVITE);
    const at = Math.min(...l.filter((x) => x != null));
    this.clearTimer();
    if (Number.isFinite(at)) this.arm('mini', Math.max(1, at - now));
  },
  miniTick() {
    const m = this.mini, now = this.now(); if (!m || this.rev2) return;
    if (m.nextAt != null && now >= m.nextAt - 1) {
      const act = m.nextAct; m.nextAt = null; m.nextAct = null;
      if (act === 'inviteEnd') { for (const id of Object.keys(m.invited)) if (m.invited[id] == null) m.invited[id] = 'pass'; return this.resolveInvite(m); }
      if (act === 'round') return this.beginRound(m);
      if (act === 'end') return this.endMini();
      if (act === 'vote') return this.startVote(m);
    }
    if (m.phase === 'result') return this.miniArm();
    if (m.phase === 'pick' && !this.players.get(m.by).connected) return this.closeMini(m, { skip: true, text: '対戦はなしになりました' });
    if (m.deadlineAt != null && now >= m.deadlineAt - 1) return this.miniDeadline(m);
    if ((m.phase === 'play' || m.phase === 'vote') && m.roundAt != null && now >= m.roundAt - 1) return this.resolveRound(m, true);
    if (m.phase === 'play' || m.phase === 'vote') return this.checkRound(m);
    this.miniArm();
  },
  checkRound(m) {
    if (this.rev2 && this.inputOf(m) === 'toast') { this.emit(); return; } // 乾杯は、大画面の「次へ」でだけ終わる
    if (['out', 'claim', 'guess'].includes(this.inputOf(m)) ? !this.canGoOn(m) : !this.waiting(m).length) return this.resolveRound(m, false);
    this.miniArm(); this.emit();
  },
  canGoOn(m) { return (this.rev2 ? m.alive : this.online(m.alive)).length > (this.inputOf(m) === 'guess' ? 0 : 1); },
  // 全体の締切：勝ち残りの途中なら残った人で分け、決めようがないものはなしにする
  miniDeadline(m) {
    if (m.phase === 'vote' || (m.phase === 'play' && !['out', 'claim', 'guess', 'janken'].includes(this.inputOf(m)))) return this.resolveRound(m, true, true);
    if (m.kind === 'group' && m.game === 'janken' && m.entered.length > 1 && m.alive.length) return this.award(m, m.alive, '時間になったので、残った人で分けました');
    if (m.kind === 'toast' || m.kind === 'toastAll') return this.closeMini(m, { text: '' });
    this.closeMini(m, { skip: true, text: '時間になったので、今回はなし' });
  },

  // ---------- 端末からの入力 ----------
  miniInput(pid, d) {
    const m = this.mini;
    if (this.expired() || this.phase !== 'playing' || this.stage !== 'mini' || !m || !d || d.id !== m.id) return false;
    const p = this.players.get(pid), k = d.k, v = d.v;
    if (!p || p.left || !this.order.includes(pid)) return false;
    if (m.phase === 'pick') {
      if (pid !== m.by) return false;
      if (k === 'end') { this.closeMini(m, { skip: true, text: '対戦はしませんでした' }); return true; }
      const c = this.duelCands(m), l = Array.isArray(v) ? [...new Set(v)] : [];
      if (k !== 'pick' || !l.length || l.length > (m.three ? 2 : 1) || !l.every((id) => c.includes(id))) return false;
      m.warn = ''; m.invited = Object.fromEntries(l.map((id) => [id, null]));
      this.askInvite(m); this.emit(); return true;
    }
    if (m.phase === 'invite') {
      if (pid === m.by && k === 'end') { for (const id of Object.keys(m.invited)) m.invited[id] = 'pass'; if (m.kind === 'card') this.resolveInvite(m); else this.closeMini(m, { skip: true, text: '対戦はしませんでした' }); return true; }
      if (!(pid in m.invited) || m.invited[pid] != null) return false;
      if (k === 'counter' && m.kind === 'card') {
        const c9 = p.hand.find((x) => x.type === 'C09'), by = this.players.get(m.by), c = by.hand.find((x) => x.iid === m.card); if (!c9 || !c) return false;
        this.mini = null; this.consume(by, c, `${p.name}さんを指名`); this.counterDone(by, p, c9); return true;
      }
      if (k !== 'join' && k !== 'pass') return false;
      m.invited[pid] = k;
      if (Object.values(m.invited).every((x) => x != null)) this.resolveInvite(m); else this.emit();
      return true;
    }
    if (m.phase === 'talk') {
      if (pid !== m.by) return false;
      if (k === 'topic') { m.data.k = (m.data.k + 1) % m.data.topics.length; m.topic = m.data.topics[m.data.k]; this.emit(); return true; }
      if (k === 'done') { this.startVote(m); return true; }
      if (k === 'pass') { this.closeMini(m, { skip: true, text: '今回は話さないことにしました' }); return true; }
      return false;
    }
    if (m.phase === 'intro') { // はじまる前のパス
      if (k !== 'pass' || !m.alive.includes(pid)) return false;
      if (m.kind !== 'group') { this.closeMini(m, { skip: true, text: '対戦はなしになりました' }); return true; }
      (m.data.passed = m.data.passed || []).push(pid);
      m.ids = m.ids.filter((x) => x !== pid); m.alive = m.alive.filter((x) => x !== pid);
      if (m.alive.length < 2) this.closeMini(m, { skip: true, text: '参加できる人が2人に満たないので、今回はなし' }); else this.emit();
      return true;
    }
    if (m.phase !== 'play' && m.phase !== 'vote') return false;
    if (d.round !== m.round) return false; // 前の回の入力が遅れて届いた
    const G = this.gameOf(m), inp = this.inputOf(m);
    if (m.game === 'draw' && pid === m.data.drawer) {
      if (k === 'hit' && m.alive.includes(v)) { this.enter(m, v); this.award(m, [v], `答えは「${m.secretTopic}」`); return true; }
      if (k === 'pass') { this.closeMini(m, { skip: true, text: `今回は正解なし。答えは「${m.secretTopic}」` }); return true; }
      return false;
    }
    if (!m.alive.includes(pid)) { // 受付中につながり直した人は、最初の回なら参加できる
      if (m.kind !== 'group' || m.reversal || m.round !== 1 || m.phase !== 'play' || m.ids.includes(pid) || (m.data.passed || []).includes(pid) || m.data.cards || m.data.tables) return false;
      m.ids.push(pid); m.alive.push(pid);
    }
    if (m.inputs[pid] !== undefined) return false; // 1回につき1度だけ
    if (inp === 'toast') {
      if (k === 'to' && m.kind === 'toast' && m.data.cands.includes(v)) { m.data.to = v; this.emit(); return true; }
      if (k !== 'done' && k !== 'pass') return false;
      m.inputs[pid] = 1; this.checkRound(m); return true; // 乾杯したか、パスしたかは記録しない
    }
    if (k === 'pass') {
      if (m.kind !== 'group' && m.entered.includes(pid)) return false;
      if (m.kind !== 'group') { this.closeMini(m, { skip: true, text: '対戦はなしになりました' }); return true; }
      this.drop(m, pid); return true;
    }
    if (inp === 'out') { if (k !== 'out') return false; for (const id of m.alive) this.enter(m, id); this.knock(m, pid); return true; }
    if (inp === 'guess') {
      if (k !== 'guess' || typeof v !== 'string') return false;
      const a = norm(v.slice(0, 40)); if (!a) return false;
      this.enter(m, pid); this.enter(m, m.data.drawer);
      if (m.data.answers.includes(a)) this.award(m, [pid], `答えは「${m.secretTopic}」`); else { m.data.miss = (m.data.miss || 0) + 1; m.data.last = pid; this.emit(); }
      return true;
    }
    if (inp === 'atodashi') {
      const a = m.data.ans[pid] = m.data.ans[pid] || [];
      if (!HANDS.includes(v) || d.q !== a.length) return false;
      a.push(v); this.enter(m, pid);
      if (a.length < m.data.q.length) { this.emit(); return true; }
      m.inputs[pid] = a.filter((x, i) => { const [h, o] = m.data.q[i]; return o === 'draw' ? x === h : o === 'win' ? beats(x, h) : beats(h, x); }).length;
      this.checkRound(m); return true;
    }
    if (inp === 'watch') {
      if (k === 'start') { if (m.data.at[pid]) return false; m.data.at[pid] = this.now(); this.enter(m, pid); this.emit(); return true; }
      if (k !== 'stop' || !m.data.at[pid] || !Number.isInteger(v) || v < 0 || v > 600000) return false;
      const real = this.now() - m.data.at[pid];
      m.inputs[pid] = Math.abs(real - v) > 3000 ? real : v; // 通信の遅れは数えない。ただし、かけ離れた値は受け取らずサーバーの計測を使う
      this.checkRound(m); return true;
    }
    if (inp === 'tap') { // 数えるのはスマホ。計りはじめてから3秒もたっていないものと、ありえない回数は受け取らない
      if (k === 'start') { m.data.at[pid] = this.now(); this.enter(m, pid); this.emit(); return true; } // 開き直したら、はじめから
      if (k !== 'stop' || !m.data.at[pid] || !Number.isInteger(v) || v < 0 || v > 1000 || this.now() - m.data.at[pid] < 3000) return false;
      m.inputs[pid] = Math.min(v, 150);
      this.checkRound(m); return true;
    }
    let x;
    if (inp === 'roll') x = k === 'roll' ? [this.rng(6), this.rng(6)] : undefined; // 目はサーバーが決める
    else if (inp === 'janken') x = HANDS.includes(v) ? v : undefined;
    else if (inp === 'text') { x = typeof v === 'string' ? Array.from(v.replace(/[\u0000-\u001f\u007f]/g, '').trim()).slice(0, 20).join('') : ''; if (!norm(x)) x = undefined; } else if (inp === 'number') x = Number.isInteger(v) && v >= 1 && v <= 30 ? v : undefined;
    else if (inp === 'binary') x = v === 0 || v === 1 ? v : undefined;
    else if (inp === 'open') x = 1;
    else if (inp === 'fight') x = v === 'fight' || (this.rev2 ? v === 'swap' && !m.data.swapped[pid] : v === 'fold') ? v : undefined;
    else if (inp === 'updown') x = v === 'up' || v === 'down' ? v : undefined;
    else if (inp === 'person') x = this.votables(m).includes(v) && v !== pid ? v : undefined;
    else if (inp === 'count') x = Number.isInteger(v) && v >= 0 && v <= 60 ? v : undefined;
    else if (inp === 'rate') x = this.reward.talk.some((r) => r.key === v) ? Number(v) : undefined;
    else if (inp === 'claim') x = ['win', 'lose', 'draw'].includes(v) ? v : undefined;
    if (x === undefined) return false;
    m.inputs[pid] = x; this.enter(m, pid);
    if (inp === 'claim') this.checkClaims(m); else this.checkRound(m);
    return true;
  },
  enter(m, id) { if (!m.entered.includes(id)) m.entered.push(id); },
  votables(m) { return m.data.only || m.ids; },
  // 辞退：その人を待たない
  drop(m, id) { m.alive = m.alive.filter((x) => x !== id); delete m.inputs[id]; if (m.alive.length < 1) this.resolveRound(m, false); else this.checkRound(m); },
  knock(m, id) { m.alive = m.alive.filter((x) => x !== id); if (m.alive.length <= 1) this.resolveRound(m, false); else { this.miniArm(); this.emit(); } },
  checkClaims(m) {
    const n = m.alive.length, c = m.inputs, l = Object.keys(c);
    if (l.length < n) { this.miniArm(); this.emit(); return; }
    const win = l.filter((id) => c[id] === 'win');
    if (l.every((id) => c[id] === 'draw')) return this.closeMini(m, { draw: true, text: '引き分け。お金は動きません' });
    if (win.length === 1 && l.every((id) => id === win[0] || c[id] === 'lose')) return this.award(m, win, '');
    m.inputs = {}; m.warn = '申告が食い違っています。もう一度選ぶか、大画面で判定してください'; this.miniArm(); this.emit();
  },

  // ---------- ホスト（賞金の額は変えられない） ----------
  miniHost(d) {
    const m = this.mini;
    if (this.expired() || this.phase !== 'playing' || this.stage !== 'mini' || !m || !d || d.id !== m.id) return false;
    if (this.rev2 && (d.phase !== m.phase || d.round !== m.round)) return false; // 前の画面で押したものが遅れて届いた
    if (this.rev2 && d.act === 'next') return this.miniNext(m, d.force === true);
    if (d.act === 'next' && m.phase === 'result') { this.endMini(); return true; }
    if (m.phase === 'result') return false;
    if (d.act === 'cancel') { if (m.kind === 'card' && m.phase === 'invite') { for (const id of Object.keys(m.invited)) m.invited[id] = 'pass'; this.resolveInvite(m); } else this.closeMini(m, { skip: true, text: '大画面で中止しました' }); return true; }
    if (d.act === 'close' && !this.rev2) { if (m.phase === 'talk') { this.startVote(m); return true; } if (m.phase !== 'play' && m.phase !== 'vote') return false; if (['out', 'claim', 'guess'].includes(this.inputOf(m))) return false; this.resolveRound(m, true); return true; }
    if (m.phase !== 'play') return false;
    const judge = this.gameOf(m).face || m.game === 'associate' || m.game === 'draw';
    if (!judge) return false;
    if (d.act === 'draw' && m.kind !== 'group') { this.closeMini(m, { draw: true, text: '引き分け。お金は動きません' }); return true; }
    if (d.act === 'out' && this.inputOf(m) === 'out' && m.alive.includes(d.v)) { for (const id of m.alive) this.enter(m, id); this.knock(m, d.v); return true; }
    if (d.act === 'win' && m.alive.includes(d.v)) { for (const id of m.alive) this.enter(m, id); this.award(m, [d.v], m.secretTopic ? `答えは「${m.secretTopic}」` : ''); return true; }
    return false;
  },

  // 大画面の「次へ」（第2版）。決まっていないことがあるときは、確認（force）がなければ進まない
  miniNext(m, force) {
    if (m.phase === 'result') { this.endMini(); return true; }
    if (m.phase === 'reveal') { this.beginRound(m); return true; }
    if (m.phase === 'intro') { this.startPlay(m); return true; }
    if (m.phase === 'talk') { this.startVote(m); return true; }
    const toast = m.phase === 'play' && this.inputOf(m) === 'toast';
    if (toast) { this.closeMini(m, { text: '' }); return true; }
    if (!force) return false;
    if (m.phase === 'pick') { this.closeMini(m, { skip: true, text: '対戦はしませんでした' }); return true; }
    if (m.phase === 'invite') { for (const id of Object.keys(m.invited)) if (m.invited[id] == null) m.invited[id] = 'pass'; this.resolveInvite(m); return true; } // 返事のない人はパス。だれもいなければ選び直しへ
    if (['out', 'claim', 'guess'].includes(this.inputOf(m))) { this.closeMini(m, { skip: true, text: m.secretTopic ? `今回は正解なし。答えは「${m.secretTopic}」` : '勝者が決まらなかったので、今回はなし' }); return true; }
    this.resolveRound(m, true); return true;
  },

  // ---------- 判定 ----------
  resolveRound(m, late, final) {
    const G = this.gameOf(m), inp = this.inputOf(m), I = m.inputs, group = m.kind === 'group';
    if (inp === 'toast') return this.closeMini(m, { text: '' });
    if (inp === 'watch' && !this.rev2) for (const id of m.alive) if (I[id] === undefined && late && m.data.at[id]) I[id] = this.now() - m.data.at[id]; // 止め忘れ
    if (inp === 'open' && !this.rev2) for (const id of m.alive) if (I[id] === undefined && this.players.get(id).connected) { I[id] = 1; this.enter(m, id); } // めくり忘れは自動で開く
    if (inp === 'rate') return this.settleTalk(m);
    if (inp === 'claim') return this.closeMini(m, { skip: true, text: '結果が決まらなかったので、お金は動きません' });
    if (inp === 'out' || inp === 'guess') {
      if (inp === 'out' && m.alive.length === 1 && m.entered.length > 1) return this.award(m, m.alive, '');
      return this.closeMini(m, { skip: true, text: '勝者が決まらなかったので、今回はなし' });
    }
    // 出さなかった人は、ここで抜ける
    const inn = m.alive.filter((id) => I[id] !== undefined);
    if (!group && inn.length < m.alive.length) return this.closeMini(m, { skip: true, text: '返事がなかったので、対戦はなしになりました' });
    m.alive = inn;
    if (!inn.length && m.data.only) return this.award(m, m.data.only, '同じ票数なので、賞金を分けました');
    if (m.entered.length < 2 || !inn.length) return this.closeMini(m, { skip: true, text: '参加した人が2人に満たないので、今回はなし' });
    if (this.rev2 && late && inn.length < 2 && inp !== 'person') return this.closeMini(m, { skip: true, text: '答えた人が2人に満たないので、賞金はなし' });
    if (inn.length === 1 && m.round > 1 && !['person', 'text', 'binary'].includes(inp)) return this.award(m, inn, '');
    const top = (f) => { const b = Math.max(...inn.map(f)); return inn.filter((id) => f(id) === b); };
    if (inp === 'janken') return this.resolveJanken(m, inn, final);
    if (inp === 'text') {
      const n = {}; for (const id of inn) { const a = norm(I[id]); n[a] = (n[a] || 0) + 1; }
      const win = inn.filter((id) => n[norm(I[id])] === 1);
      m.reveal = { answers: inn.map((id) => ({ id, text: I[id], ok: win.includes(id) })) };
      return win.length ? this.award(m, win, '') : this.closeMini(m, { draw: true, text: '全員だれかと被りました' });
    }
    if (inp === 'number') {
      const n = {}; for (const id of inn) n[I[id]] = (n[I[id]] || 0) + 1;
      const u = inn.filter((id) => n[I[id]] === 1).sort((a, b) => I[a] - I[b]);
      m.reveal = { answers: inn.map((id) => ({ id, text: String(I[id]), ok: id === u[0] })).sort((a, b) => a.text - b.text) };
      return u.length ? this.award(m, [u[0]], `${I[u[0]]}で勝利`) : this.redo(m, inn, '全員被ったので、もう一度', () => this.closeMini(m, { draw: true, text: '勝者なし' }));
    }
    if (inp === 'binary') {
      const a = inn.filter((id) => I[id] === 0), b = inn.filter((id) => I[id] === 1), few = m.game === 'minority';
      m.reveal = { sides: [{ label: m.topic[0], n: a.length }, { label: m.topic[1], n: b.length }] };
      if (a.length === b.length || (few && (!a.length || !b.length))) return this.redo(m, inn, '決まらなかったので、もう一度', () => this.closeMini(m, { draw: true, text: '今回は勝者なし' }));
      const win = few === a.length < b.length ? a : b;
      return this.award(m, win, `「${m.topic[win === a ? 0 : 1]}」が${few ? '少数派' : '多数派'}`);
    }
    if (inp === 'watch') {
      const f = (id) => -Math.abs(I[id] - 10000), l = inn.slice().sort((a, b) => f(b) - f(a));
      // ふだんは1/100秒まで。見た目の差が同じなのに勝ち負けが分かれるときだけ、1/1000秒まで出す
      const near = (id) => Math.abs(Math.round(I[id] / 10) - 1000), fine = l.some((id) => f(id) !== f(l[0]) && near(id) === near(l[0])) ? near(l[0]) : -1;
      m.reveal = { answers: l.map((id) => ({ id, text: (I[id] / 1000).toFixed(near(id) === fine ? 3 : 2) + '秒', ok: f(id) === f(l[0]) })) };
      return this.one(m, top(f), '');
    }
    if (inp === 'roll') {
      const f = (id) => I[id][0] + I[id][1], w = top(f);
      m.reveal = { dice: inn.map((id) => ({ id, d: I[id], sum: f(id), ok: w.includes(id) })).sort((a, b) => b.sum - a.sum) };
      if (w.length === 1) return this.award(m, w, `合計${f(w[0])}で勝利`);
      m.alive = w; return this.nextRound(m, `${w.length}人が同点。もう一度`); // 決まるまで、同点の人だけで
    }
    if (inp === 'atodashi' || inp === 'count' || inp === 'tap') {
      const w = top((id) => I[id]);
      m.reveal = { answers: inn.slice().sort((a, b) => I[b] - I[a]).map((id) => ({ id, text: I[id] + (inp === 'count' ? '個' : inp === 'tap' ? '回' : '問正解'), ok: w.includes(id) })) };
      return this.one(m, w, '');
    }
    if (inp === 'open') { const C = m.data.cards, w = top((id) => C[id][0]); m.reveal = { cards: inn.map((id) => ({ id, card: C[id], ok: w.includes(id) })).sort((a, b) => b.card[0] - a.card[0]) }; return this.one(m, w, ''); }
    if (inp === 'fight' && this.rev2) { // 全員の選択がそろってから、変更する人のカードを山札の残りから一斉に引き直して勝負
      const D = m.data, C = D.cards, swap = inn.filter((id) => I[id] === 'swap');
      for (const id of swap) { D.swapped[id] = true; C[id] = D.deck.splice(this.rng(D.deck.length) - 1, 1)[0]; }
      const w = top((id) => C[id][0]);
      m.reveal = { cards: inn.map((id) => ({ id, card: C[id], swap: swap.includes(id), ok: w.includes(id) })).sort((x, y) => y.card[0] - x.card[0]) };
      return this.one(m, w, '');
    }
    if (inp === 'fight') {
      const C = m.data.cards, on = inn.filter((id) => I[id] === 'fight'), b = Math.max(0, ...on.map((id) => C[id][0])), w = on.filter((id) => C[id][0] === b);
      m.reveal = { cards: inn.map((id) => ({ id, card: C[id], fold: I[id] === 'fold', ok: w.includes(id) })).sort((x, y) => x.fold - y.fold || y.card[0] - x.card[0]) };
      if (!on.length) return this.redo(m, inn, '全員が降りたので、もう一度', () => this.closeMini(m, { draw: true, text: '全員が降りたので、勝者なし' }));
      return this.one(m, w, on.length === 1 ? 'ほかの人は全員降りました' : '');
    }
    if (inp === 'updown') {
      const D = m.data, up = D.nextCard[0] > D.card[0];
      for (const id of inn) m.score[id] = (m.score[id] || 0) + ((I[id] === 'up') === up ? 1 : 0);
      const last = m.redo ? true : m.round >= 3 || final, w = top((id) => m.score[id]);
      m.reveal = { from: D.card, to: D.nextCard, up, answers: inn.slice().sort((a, b) => m.score[b] - m.score[a]).map((id) => ({ id, text: m.score[id] + '回正解', ok: w.includes(id) })) };
      D.card = D.nextCard;
      return last ? this.one(m, w, '') : this.nextRound(m, '');
    }
    if (inp === 'person') {
      const n = {}; for (const id of inn) n[I[id]] = (n[I[id]] || 0) + 1;
      const b = Math.max(...Object.values(n)), w = m.ids.filter((id) => n[id] === b);
      m.reveal = { votes: b, voters: inn.length };
      if (w.length > 1 && !m.redo && !final) { m.data.only = w; m.alive = this.online(m.ids).filter((id) => w.some((x) => x !== id)); return this.redo(m, m.alive, `${w.length}人が同じ票数。その中から決めます`, null); }
      return this.award(m, w, `「${m.topic}」に${b}票`);
    }
  },
  resolveJanken(m, inn, final) {
    const I = m.inputs, best = m.game === 'janken3' ? 2 : 1, tables = m.data.tables ? m.data.tables.map((t) => t.filter((id) => inn.includes(id))).filter((t) => t.length) : [inn], lose = [], win = [];
    for (const t of tables) { const kinds = [...new Set(t.map((id) => I[id]))]; if (kinds.length !== 2) continue; const w = beats(kinds[0], kinds[1]) ? kinds[0] : kinds[1]; for (const id of t) (I[id] === w ? win : lose).push(id); }
    m.reveal = { hands: tables.map((t) => t.map((id) => ({ id, hand: I[id], ok: win.includes(id), out: lose.includes(id) }))) };
    if (m.kind !== 'group' && inn.length === 2) { // 1対1は先取
      if (!win.length) return this.nextRound(m, 'あいこ。もう一度');
      m.score[win[0]] = (m.score[win[0]] || 0) + 1;
      return m.score[win[0]] >= best ? this.award(m, win, '') : this.nextRound(m, `${m.score[win[0]]}勝`);
    }
    m.alive = inn.filter((id) => !lose.includes(id));
    if (m.alive.length === 1) return this.award(m, m.alive, '');
    if (final) return m.kind === 'group' ? this.award(m, m.alive, '時間になったので、残った人で分けました') : this.closeMini(m, { skip: true, text: '決着がつかなかったので、お金は動きません' });
    this.nextRound(m, lose.length ? `あと${m.alive.length}人` : 'あいこ。もう一度');
  },
  nextRound(m, text) { m.phase = 'reveal'; m.warn = text; if (this.rev2) { this.miniArm(); this.emit(); return; } m.nextAt = this.now() + REVEAL; m.nextAct = 'round'; m.roundAt = null; this.miniArm(); this.emit(); },
  // 同点：1回だけやり直す
  redo(m, ids, text, give) { if (m.redo && give) return give(); m.redo = 1; m.alive = ids.slice(); if (m.game === 'highlow') m.score = {}; this.nextRound(m, text); },
  one(m, win, text) {
    if (win.length === 1) return this.award(m, win, text);
    this.redo(m, win, `${win.length}人が同点。もう一度`, () => (m.kind === 'group' ? this.award(m, win, '同点なので、賞金を分けました') : this.closeMini(m, { draw: true, text: '同点。お金は動きません' })));
  },
  // 賞金・送金の確定（競技1つにつき1回だけ）
  award(m, win, text) {
    if (m.result) return;
    const pay = [];
    if (m.kind === 'group') {
      const G = this.gameOf(m), each = G.shared ? m.prize : Math.floor(m.prize / win.length), rest = G.shared ? 0 : m.prize - each * win.length;
      this.order.filter((id) => win.includes(id)).forEach((id, i) => pay.push({ id, amount: each + (i < rest ? 1 : 0) }));
      for (const x of pay) this.tx(this.players.get(x.id), x.amount);
    } else {
      const w = this.players.get(win[0]); let sum = 0;
      for (const id of m.ids) if (id !== win[0]) { const q = this.players.get(id), a = Math.min(m.stake, Math.max(0, q.money)); this.tx(q, -a); pay.push({ id, amount: -a }); sum += a; }
      this.tx(w, sum); pay.unshift({ id: win[0], amount: sum });
    }
    this.closeMini(m, { win, pay, text });
  },
  startVote(m) { m.phase = 'vote'; m.round += 1; m.inputs = {}; m.alive = this.online(m.ids).filter((id) => id !== m.by); m.nextAt = null; m.nextAct = null; m.roundAt = this.rev2 ? null : this.now() + S(GAMES.talk.ms); this.checkRound(m); },
  settleTalk(m) {
    const l = Object.values(m.inputs).sort((a, b) => a - b);
    if (!l.length) return this.closeMini(m, { skip: true, text: '評価がなかったので、賞金はなし' });
    const r = this.reward.talk[l[Math.floor((l.length - 1) / 2)] - 1]; // 中央値。真ん中が2つに割れたら低い方
    this.tx(this.players.get(m.by), r.amount);
    this.closeMini(m, { win: [m.by], pay: [{ id: m.by, amount: r.amount }], text: `みんなの評価は「${r.name}」`, grade: r.key });
  },
  closeMini(m, r) {
    if (m.result) return;
    const nm = (id) => this.players.get(id).name;
    m.result = Object.assign({ win: [], pay: [], text: '', draw: false, skip: false }, r);
    if (this.held[m.tileId] === 'ACTIVE') this.held[m.tileId] = m.result.skip ? 'SKIPPED' : 'RESOLVED';
    if (m.result.win.length) this.log(`${m.title}：${m.result.win.map(nm).join('さん・')}さんの勝ち（${m.result.pay.filter((x) => m.result.win.includes(x.id)).map((x) => this.cur.signed(x.amount)).slice(0, 1)}）`);
    else if (!m.kind.startsWith('toast')) this.log(`${m.title}：${m.result.text}`);
    for (const x of m.result.pay) if (x.amount) this.effect('money', this.players.get(x.id), { title: m.title, amount: x.amount });
    if (this.onMini) this.onMini(m);
    if (m.kind.startsWith('toast')) return this.endMini();
    m.phase = 'result'; m.nextAt = this.rev2 ? null : this.now() + (m.reveal || m.result.win.length > 1 ? RESULT_LONG : m.result.skip ? this.ms.notice : RESULT); m.nextAct = 'end'; m.roundAt = null; m.deadlineAt = null; m.warn = '';
    this.miniArm(); this.emit();
  },
  endMini() {
    const m = this.mini;
    this.clearTimer(); this.mini = null;
    if (m.resume != null) { this.nextFrom(m.resume); return; } // 発動した人が途中で退出した
    if (m.kind === 'card') { this.toSpin(this.current); this.emit(); return; }
    this.nextTurn();
  },
  // 退出した人を競技から外す
  leaveMini(pid) {
    const m = this.mini; if (!m || m.phase === 'result') return;
    const had = m.ids.includes(pid) || pid in m.invited;
    m.ids = m.ids.filter((x) => x !== pid); m.alive = m.alive.filter((x) => x !== pid); m.entered = m.entered.filter((x) => x !== pid); delete m.inputs[pid];
    if (m.data.only) m.data.only = m.data.only.filter((x) => x !== pid);
    for (const id of Object.keys(m.inputs)) if (m.inputs[id] === pid) delete m.inputs[id]; // いなくなった人への票は入れ直し
    if (m.data.to === pid) m.data.to = null;
    if (m.data.cands) m.data.cands = m.data.cands.filter((x) => x !== pid);
    if (m.kind !== 'group' && m.kind !== 'toastAll') {
      if (pid === m.by) return this.closeMini(m, { skip: true, text: '退出した人がいるので、対戦はなしになりました' });
      if (pid in m.invited) { delete m.invited[pid]; if (Object.values(m.invited).every((x) => x != null)) return this.resolveInvite(m); return; }
      if (had && m.phase !== 'pick' && m.ids.length < 2) return this.closeMini(m, { skip: true, text: '退出した人がいるので、対戦はなしになりました' });
    } else if (pid === m.by && (m.phase === 'talk' || m.phase === 'vote' || m.game === 'draw')) return this.closeMini(m, { skip: true, text: '発表する人が退出したので、今回はなし' });
    if (m.kind === 'group' && m.reversal && m.ids.length < 2) return this.closeMini(m, { skip: true, text: '参加できる人が2人に満たないので、今回はなし' });
    if (had && (m.phase === 'play' || m.phase === 'vote')) this.checkRound(m);
  },
  miniConnection() {
    const m = this.mini; if (!m || this.stage !== 'mini') return;
    this.miniArm();
  },

  // ---------- 見え方 ----------
  // 全員向け：提出は人数だけ。手・票・札・お題の答えは、結果が出るまで出さない
  miniView() {
    const m = this.mini; if (!m) return null;
    const W = this.def.party.rules.watchShowMs || 0, G0 = this.gameOf(m), G = this.rev2 && m.game === 'poker' ? Object.assign({}, G0, { how: POKER2 }) : m.plain ? Object.assign({}, G0, { how: '' }) : m.game === 'stopwatch' && W ? Object.assign({}, G0, { how: `数字が見えるのは最初の${W / 1000}秒だけ。10秒ちょうどで止める。いちばん近い人の勝ち。` }) : G0, n = m.alive.filter((id) => m.inputs[id] !== undefined).length, end = m.phase === 'invite' ? m.nextAt : m.phase === 'play' || m.phase === 'vote' ? Math.min(m.roundAt || Infinity, m.deadlineAt || Infinity) : null;
    const secret = m.game === 'draw' && m.phase !== 'result';
    return {
      id: m.id, kind: m.kind, game: m.game, name: G.name, how: m.kind !== 'group' && FACE_DUEL[m.game] ? G.how.replace('抜けていき、最後の1人が勝ち', '負け') : G.how, input: this.inputOf(m), face: !!G.face, tileId: m.tileId, title: m.title, by: m.by, phase: m.phase, round: m.round, redo: m.redo, three: !!m.three,
      free: this.rev2, plain: !!m.plain, watchShowMs: W, left: this.rev2 && (m.phase === 'play' || m.phase === 'vote') ? this.silent(m) : null,
      topic: m.topic, ids: m.ids, alive: m.alive, done: n, need: m.alive.length, invited: Object.keys(m.invited).map((id) => ({ id, ok: m.invited[id] })), stake: m.stake, prize: m.prize, shared: !!G.shared, withToast: !!m.withToast, reversal: !!m.reversal,
      endsAt: Number.isFinite(end) ? end : null, now: this.now(), warn: m.warn, reveal: m.phase === 'reveal' || m.phase === 'result' ? m.reveal : null, result: m.result, score: m.game === 'highlow' || m.game === 'janken3' ? m.score : null,
      card: m.game === 'highlow' ? m.data.card : null, to: m.data.to || null, tables: m.data.tables && m.phase === 'play' ? m.data.tables : null, drawer: m.data.drawer || null, only: m.data.only || null, miss: secret ? m.data.miss || 0 : 0, lastMiss: secret ? m.data.last || null : null
    };
  },
  // 本人向け
  miniMe(pid) {
    const m = this.mini, p = this.players.get(pid); if (!m || !p) return null;
    const inn = m.alive.includes(pid), o = { id: m.id, round: m.round, phase: m.phase, role: pid === m.by ? 'by' : 'other', inn, sent: m.inputs[pid] !== undefined, value: m.inputs[pid] === undefined ? null : m.inputs[pid], canPass: m.kind === 'group' || !m.entered.includes(pid) };
    if (m.phase === 'pick' && pid === m.by) { o.cands = this.duelCands(m); o.max = m.three ? 2 : 1; }
    if (m.phase === 'invite' && pid in m.invited) { o.invited = true; o.answer = m.invited[pid]; o.counter = m.kind === 'card' && p.hand.some((c) => c.type === 'C09'); }
    if (m.phase === 'play' && m.game === 'poker' && inn && this.rev2) o.canSwap = !m.data.swapped[pid];
    if (m.phase === 'play' && m.game === 'poker' && inn) o.cards = m.alive.filter((id) => id !== pid).map((id) => ({ id, card: m.data.cards[id] }));
    if (m.phase === 'play' && m.game === 'highcard' && inn && o.sent) o.card = m.data.cards[pid];
    if (m.phase === 'play' && m.game === 'dice' && inn && o.sent) o.dice = m.inputs[pid];
    if (m.phase === 'play' && m.game === 'atodashi' && inn) { const k = (m.data.ans[pid] || []).length; o.q = k; o.of = m.data.q.length; o.quiz = m.data.q[k] || null; }
    if (m.phase === 'play' && m.game === 'stopwatch' && inn) o.running = !!m.data.at[pid] && !o.sent;
    if (m.game === 'draw' && pid === m.data.drawer) o.secret = m.secretTopic;
    if (m.phase === 'play' && this.inputOf(m) === 'person') o.cands = this.votables(m).filter((id) => id !== pid);
    if (m.kind === 'toast' && pid === m.by) o.cands = m.data.cands;
    if ((m.data.passed || []).includes(pid)) o.passed = true;
    return o;
  }
};
module.exports = { Mini, GAMES, GRACE, HAND_NAME, norm, cardName };
