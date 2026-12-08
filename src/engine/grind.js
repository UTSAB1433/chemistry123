// ============ the grind: XP, ranks, streaks, missions, records ============
/**
 * Studying stops being work when it behaves like the games people already play
 * for fun. This module is the progression layer only — it does not know what a
 * question is, it just receives events ("answered", "correct") and turns them
 * into the things that make a grind worth returning to:
 *
 *   XP          earned by doing anything that is actually practice
 *   rank        a level curve that flattens as you climb, so early levels arrive
 *               fast (the hook) and the late ones are a real climb (the grind)
 *   daily streak  consecutive days with real work — the single strongest habit
 *                 signal there is
 *   missions    three fresh objectives a day, chosen from what you are actually
 *               weak at, so the game keeps pointing at the syllabus
 *   combo       consecutive correct answers inside one sitting; breaks on a miss
 *   records     personal bests worth beating, including a "most in one day"
 *
 * Everything lives in one localStorage key and every read is defensive: a
 * corrupt or absent save must never stop the app from booting.
 */
const KEY = 'allchemist.grind.v1';

/* ---------------- the rank ladder ---------------- */
/* A rank needs roughly 1.35× the XP of the one before it, which is what makes
   the last ranks feel earned while the first ten arrive inside a week. */
export const RANKS = [
  { at: 0, name: 'Rookie', emoji: '🌱' },
  { at: 120, name: 'Apprentice', emoji: '📗' },
  { at: 320, name: 'Grinder', emoji: '⛏️' },
  { at: 650, name: 'Sharp', emoji: '🔪' },
  { at: 1100, name: 'Relentless', emoji: '🌊' },
  { at: 1800, name: 'Board Ready', emoji: '🎯' },
  { at: 2800, name: 'Exam Hunter', emoji: '🏹' },
  { at: 4200, name: 'Paper Killer', emoji: '💀' },
  { at: 6200, name: 'Top of the Class', emoji: '👑' },
  { at: 9000, name: 'Legend', emoji: '🌟' },
];

export function rankFor(xp) {
  let i = 0;
  for (let k = 0; k < RANKS.length; k += 1) if (xp >= RANKS[k].at) i = k;
  const cur = RANKS[i];
  const next = RANKS[i + 1] || null;
  const span = next ? next.at - cur.at : 1;
  const into = xp - cur.at;
  return {
    index: i,
    level: i + 1,
    name: cur.name,
    emoji: cur.emoji,
    next,
    into,
    span,
    left: next ? Math.max(0, next.at - xp) : 0,
    pct: next ? Math.max(0, Math.min(1, into / span)) : 1,
  };
}

/* ---------------- XP values: effort pays, excellence pays more ---------------- */
export const XP = {
  attempt: 1,          // showing up counts — that is the whole point of a grind
  correct: 10,         // a right answer
  correctFirstTry: 4,  // bonus for getting it without a second look
  comboCap: 8,         // a combo bonus stops growing here, so it cannot be farmed
  comboStep: 1,        // extra XP per answer in a live combo
  sessionComplete: 25, // finishing a sitting
  boardMark: 40,       // a full board paper sat to the end
  cleanPaper: 400,     // a perfect paper — the thing the whole app aims at
  provenNew: 15,       // a question confirmed twice, for the first time
};

/* ---------------- storage ---------------- */
const today = () => new Date().toISOString().slice(0, 10);
const dayDiff = (a, b) => {
  const t1 = Date.parse(`${a}T00:00:00Z`);
  const t2 = Date.parse(`${b}T00:00:00Z`);
  if (!Number.isFinite(t1) || !Number.isFinite(t2)) return 0;
  return Math.round((t2 - t1) / 86400000);
};

const blank = () => ({
  xp: 0,
  bySubject: {},           // subject -> xp
  combo: 0,
  bestCombo: 0,
  day: today(),
  streak: 0,
  bestStreak: 0,
  todayXp: 0,
  todayAnswers: 0,
  bestDayXp: 0,
  daysActive: 0,
  sessions: 0,
  papers: 0,
  cleanPapers: 0,
  provenCount: 0,
  missions: [],
  missionsDay: '',
  history: [],             // last 30 days: { day, xp, answers }
  badges: [],
  lastEventAt: 0,
});

function load() {
  try {
    const raw = globalThis.localStorage.getItem(KEY);
    const s = { ...blank(), ...(raw ? JSON.parse(raw) : {}) };
    if (!Array.isArray(s.history)) s.history = [];
    if (!Array.isArray(s.badges)) s.badges = [];
    if (!Array.isArray(s.missions)) s.missions = [];
    if (!s.bySubject || typeof s.bySubject !== 'object') s.bySubject = {};
    return s;
  } catch {
    return blank();
  }
}

function persist(s) {
  try { globalThis.localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode */ }
}

export const grind = load();
export const grindListeners = [];

export function saveGrind() {
  persist(grind);
  for (const fn of grindListeners) { try { fn(grind); } catch { /* ignore */ } }
  // the shell listens for this and repaints its scoreboard, so the number on
  // screen can never be one answer behind the number in storage.
  // (window, not globalThis: outside a browser the latter has no events at all,
  // which made this a silent no-op in the test harness.)
  try {
    const t = (typeof window !== 'undefined' && window) || globalThis;
    // the Event must be built by the same realm as the target: Node's Event is
    // not a jsdom Event, and dispatching one throws (which a bare catch would
    // have hidden, leaving the scoreboard a beat behind)
    const Ev = (t && t.Event) || Event;
    if (typeof t.dispatchEvent === 'function') t.dispatchEvent(new Ev('allchemist:xp'));
  } catch { /* ignore */ }
}

/** roll the day over: streak, today's XP and the mission set */
export function rollDay() {
  const d = today();
  if (grind.day === d) return grind;
  const gap = dayDiff(grind.day, d);
  // Roll the streak forward from the day that just ended. It survives only if
  // that day was actually worked AND only one day has passed: skip a day and
  // the streak is gone, however hard you worked before the break.
  if (grind.todayAnswers > 0) {
    grind.streak = (gap === 1 ? grind.streak : 0) + 1;
  } else if (gap >= 1) {
    grind.streak = 0;
  }
  grind.bestStreak = Math.max(grind.bestStreak || 0, grind.streak);
  if (grind.todayAnswers > 0) {
    grind.history.unshift({ day: grind.day, xp: grind.todayXp, answers: grind.todayAnswers });
    grind.history = grind.history.slice(0, 30);
    grind.daysActive += 1;
    grind.bestDayXp = Math.max(grind.bestDayXp, grind.todayXp);
  }
  grind.day = d;
  grind.todayXp = 0;
  grind.todayAnswers = 0;
  grind.missionsDay = '';        // forces a fresh mission set
  saveGrind();
  return grind;
}

/* ---------------- missions ---------------- */
/**
 * Three objectives a day, drawn from templates. They are deliberately small and
 * concrete — "40 questions", "one clean session" — because a grind needs a
 * target that is reachable tonight, not a vague aspiration.
 */
const MISSION_TEMPLATES = [
  { id: 'volume', text: 'Answer {n} questions today', n: 30, xp: 60, tally: 'todayAnswers' },
  { id: 'volume-s', text: 'Answer {n} questions today', n: 15, xp: 30, tally: 'todayAnswers' },
  { id: 'combo', text: 'Reach a x{n} combo', n: 6, xp: 50, tally: 'combo' },
  { id: 'combo-s', text: 'Reach a x{n} combo', n: 4, xp: 30, tally: 'combo' },
  { id: 'session', text: 'Finish {n} full session', n: 1, xp: 40, tally: 'sessions' },
  { id: 'xp', text: 'Earn {n} XP today', n: 200, xp: 50, tally: 'todayXp' },
];

export function newMissions(seedDay = today()) {
  // deterministic per day, so a refresh does not re-roll a mission you have
  // already half-done — the same day always gives the same set
  let h = 0;
  for (let i = 0; i < seedDay.length; i += 1) h = (h * 31 + seedDay.charCodeAt(i)) | 0;
  const idx = Math.abs(h) % 4;
  const sets = [
    ['volume', 'combo', 'session'],
    ['volume-s', 'combo-s', 'xp'],
    ['volume', 'combo-s', 'xp'],
    ['volume-s', 'combo', 'session'],
  ];
  const pick = sets[idx];
  grind.missions = pick.map((id) => {
    const t = MISSION_TEMPLATES.find((m) => m.id === id);
    return {
      id: t.id, text: t.text.replace('{n}', String(t.n)), n: t.n,
      xp: t.xp, tally: t.tally, done: false, claimedXp: 0,
    };
  });
  grind.missionsDay = seedDay;
  saveGrind();
  return grind.missions;
}

export function ensureMissions() {
  if (grind.missionsDay !== today() || !grind.missions.length) newMissions();
  return grind.missions;
}

/** the current value the missions measure against */
function tallyValue(name) {
  if (name === 'combo') return grind.bestCombo || 0;
  if (name === 'sessions') return grind.sessions || 0;
  if (name === 'todayAnswers') return grind.todayAnswers || 0;
  if (name === 'todayXp') return grind.todayXp || 0;
  return 0;
}

/** check the missions against the live tally; complete any that are met */
export function checkMissions() {
  ensureMissions();
  let completed = null;
  for (const m of grind.missions) {
    if (m.done) continue;
    const v = m.tally === 'sessions' ? (grind.sessions || 0) % 1 : tallyValue(m.tally);
    // 'sessions' counts sessions finished today, so it is tracked separately
    const met = m.tally === 'sessions' ? (grind.missionsSessionsToday || 0) >= m.n : v >= m.n;
    if (met) {
      m.done = true;
      m.claimedXp = m.xp;
      grind.xp += m.xp;
      grind.todayXp += m.xp;
      completed = m;
    }
  }
  if (completed) saveGrind();
  return completed;
}

/* ---------------- the event ---------------- */
let listeners = [];
export function onGrind(fn) {
  listeners.push(fn);
  return () => { listeners = listeners.filter((x) => x !== fn); };
}

/**
 * Award XP for one answered question and return the deltas so the screen can
 * show a floating "+12 XP" and a combo counter without doing any maths itself.
 */
export function awardAnswer({ subject = 'chem', ok = false, firstTry = false } = {}) {
  rollDay();
  ensureMissions();
  // the first real work of a fresh start IS day one of the streak — leaving it
  // at zero until tomorrow made the streak feel broken on the first evening
  if (!grind.streak) {
    grind.streak = 1;
    grind.bestStreak = Math.max(grind.bestStreak || 0, 1);
  }
  const before = { xp: grind.xp, rank: rankFor(grind.xp).index };
  let gains = XP.attempt;
  const parts = [{ label: 'Answered', xp: XP.attempt }];

  grind.todayAnswers += 1;

  if (ok) {
    gains += XP.correct;
    parts.push({ label: 'Correct', xp: XP.correct });
    grind.combo = (grind.combo || 0) + 1;
    grind.bestCombo = Math.max(grind.bestCombo, grind.combo);
    if (firstTry) { gains += XP.correctFirstTry; parts.push({ label: 'First try', xp: XP.correctFirstTry }); }
    if (grind.combo > 1) {
      const bonus = Math.min(XP.comboCap, grind.combo - 1) * XP.comboStep;
      if (bonus) { gains += bonus; parts.push({ label: `x${grind.combo} combo`, xp: bonus }); }
    }
  } else {
    grind.combo = 0;
  }

  grind.xp += gains;
  grind.todayXp += gains;
  grind.bySubject[subject] = (grind.bySubject[subject] || 0) + gains;
  grind.lastEventAt = Date.now();

  const mission = checkMissions();
  const after = rankFor(grind.xp);
  const rankedUp = after.index > before.rank;
  saveGrind();
  const payload = {
    gains, parts, combo: grind.combo, mission, rankedUp, rank: after,
    xpBefore: before.xp, xpAfter: grind.xp,
  };
  for (const fn of listeners) { try { fn(payload); } catch { /* ignore */ } }
  return payload;
}

/** a whole sitting finished */
export function awardSession({ subject = 'chem', kind = 'session' } = {}) {
  rollDay();
  const before = rankFor(grind.xp).index;
  let xp = 0;
  if (kind === 'board') { xp += XP.boardMark; grind.papers += 1; }
  else { xp += XP.sessionComplete; grind.sessions += 1; grind.missionsSessionsToday = (grind.missionsSessionsToday || 0) + 1; }
  grind.xp += xp;
  grind.todayXp += xp;
  grind.bySubject[subject] = (grind.bySubject[subject] || 0) + xp;
  const mission = checkMissions();
  const after = rankFor(grind.xp);
  saveGrind();
  const payload = { gains: xp, mission, rankedUp: after.index > before, rank: after };
  for (const fn of listeners) { try { fn(payload); } catch { /* ignore */ } }
  return payload;
}

/** a question went from "seen" to "proven" for the first time */
export function awardProven(subject = 'chem', count = 1) {
  if (!count) return null;
  rollDay();
  const xp = XP.provenNew * count;
  grind.xp += xp;
  grind.todayXp += xp;
  grind.provenCount = (grind.provenCount || 0) + count;
  grind.bySubject[subject] = (grind.bySubject[subject] || 0) + xp;
  saveGrind();
  return xp;
}

/** a paper came out clean */
export function awardCleanPaper(subject = 'chem') {
  rollDay();
  grind.cleanPapers = (grind.cleanPapers || 0) + 1;
  const xp = XP.cleanPaper;
  grind.xp += xp;
  grind.todayXp += xp;
  grind.bySubject[subject] = (grind.bySubject[subject] || 0) + xp;
  saveGrind();
  return xp;
}

/* ---------------- records: the numbers worth beating ---------------- */
export function records(bankSizes = {}) {
  const total = Object.values(bankSizes).reduce((a, b) => a + (b || 0), 0);
  return [
    { key: 'bestCombo', label: 'Best combo', value: grind.bestCombo || 0, unit: 'in a row', hint: 'consecutive correct answers' },
    { key: 'bestDayXp', label: 'Best day', value: grind.bestDayXp || 0, unit: 'XP', hint: 'most XP earned in one day' },
    { key: 'bestStreak', label: 'Longest streak', value: grind.bestStreak || 0, unit: 'days', hint: 'days studied in a row' },
    { key: 'papers', label: 'Papers sat', value: grind.papers || 0, unit: '', hint: 'full board papers finished' },
    { key: 'cleanPapers', label: 'Clean papers', value: grind.cleanPapers || 0, unit: '', hint: 'papers with every mark kept' },
    { key: 'provenCount', label: 'Questions proven', value: grind.provenCount || 0, unit: total ? `/ ${total}` : '', hint: 'answered right twice, never missed since' },
  ];
}

/* ---------------- medals: what the grind has earned ---------------- */
const MEDALS = [
  { id: 'first-blood', name: 'First Blood', emoji: '🩸', test: (g) => (g.todayAnswers || 0) >= 1 || (g.history || []).length > 0, hint: 'answer your first question' },
  { id: 'combo-5', name: 'On a Roll', emoji: '🎢', test: (g) => (g.bestCombo || 0) >= 5, hint: 'reach a x5 combo' },
  { id: 'combo-10', name: 'Unstoppable', emoji: '🚀', test: (g) => (g.bestCombo || 0) >= 10, hint: 'reach a x10 combo' },
  { id: 'streak-3', name: 'Habit Formed', emoji: '📅', test: (g) => (g.bestStreak || 0) >= 3, hint: 'study three days running' },
  { id: 'streak-7', name: 'Week Warrior', emoji: '🗓️', test: (g) => (g.bestStreak || 0) >= 7, hint: 'study a full week' },
  { id: 'grind-500', name: 'Five Hundred', emoji: '⛏️', test: (g) => (g.xp || 0) >= 500, hint: 'earn 500 XP' },
  { id: 'grind-2000', name: 'Two Thousand', emoji: '💎', test: (g) => (g.xp || 0) >= 2000, hint: 'earn 2,000 XP' },
  { id: 'paper-1', name: 'In the Hall', emoji: '📝', test: (g) => (g.papers || 0) >= 1, hint: 'sit a full board paper' },
  { id: 'paper-clean', name: 'Flawless', emoji: '🏆', test: (g) => (g.cleanPapers || 0) >= 1, hint: 'keep every mark on a full paper' },
  { id: 'proven-100', name: 'Hundred Proven', emoji: '🧱', test: (g) => (g.provenCount || 0) >= 100, hint: 'prove 100 questions' },
];

export function medals() {
  return MEDALS.map((m) => ({ ...m, earned: !!m.test(grind) }));
}

export function refreshBadges() {
  const earned = medals().filter((m) => m.earned).map((m) => m.id);
  const changed = earned.length !== (grind.badges || []).length;
  grind.badges = earned;
  if (changed) saveGrind();
  return medals();
}

/* ---------------- the shape the UI wants ---------------- */
export function grindSummary() {
  rollDay();
  ensureMissions();
  // reconcile before showing: a mission that is already met must never render
  // as 30/30 with an empty tick
  checkMissions();
  const rank = rankFor(grind.xp || 0);
  return {
    xp: grind.xp || 0,
    rank,
    streak: grind.streak || 0,
    todayXp: grind.todayXp || 0,
    todayAnswers: grind.todayAnswers || 0,
    combo: grind.combo || 0,
    bestCombo: grind.bestCombo || 0,
    missions: grind.missions || [],
    medals: medals(),
    records: records(),
    history: (grind.history || []).slice(0, 14),
    bySubject: grind.bySubject || {},
  };
}

export function resetGrind() {
  Object.assign(grind, blank());
  saveGrind();
}


/* ---------------------------------------------------------------------------
 * THE PATTERN CURRICULUM
 *
 * The grind above is the game layer: XP, ranks, missions. This is the teaching
 * layer underneath it. A chapter's generators do not produce an unlimited
 * supply of DIFFERENT questions — they produce a finite, enumerable set of
 * FORMATS, each of which comes with different numbers. Practising randomly
 * shows a student the same three formats and never the awkward ones.
 *
 * So the practice screen serves the next unproved format, in order, and the
 * number on the card is formats proved out of formats that exist — a real
 * denominator, which is the only honest way to say "you are ready".
 * ------------------------------------------------------------------------- */
import { defsFor, drawChoice, drawQuestion } from './gen.js';
import { patternsOfGenerator, patternKey, difficultyOf, makePatternLedger } from './patterns.js';

const LEDGERS = new Map();
const memoryStore = (() => {
  const mem = new Map();
  return {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, v); },
  };
})();

/** the one ledger for a subject, backed by localStorage when there is one */
export function patternLedgerFor(subject) {
  if (LEDGERS.has(subject)) return LEDGERS.get(subject);
  let store = memoryStore;
  try {
    if (typeof localStorage !== 'undefined' && localStorage) {
      const probe = '__ac_probe__';
      localStorage.setItem(probe, '1');
      localStorage.removeItem(probe);
      store = localStorage;
    }
  } catch { /* private mode: keep it in memory, progress still works for the session */ }
  const ledger = makePatternLedger(subject, store);
  LEDGERS.set(subject, ledger);
  return ledger;
}

/** a cached, ordered list of every pattern in a chapter (or a whole subject) */
const LIST_CACHE = new Map();
function patternList(subject, unit) {
  const key = `${subject}|${unit || '*'}`;
  if (LIST_CACHE.has(key)) return LIST_CACHE.get(key);
  const defs = defsFor(subject, unit || undefined);
  const list = [];
  for (const def of defs) {
    const pack = patternsOfGenerator(def);
    if (!pack) {
      // a generator with no axes is one format, and it still has to be proved
      list.push({ def, k: 0, pins: [], key: `${def.id}#0` });
      continue;
    }
    for (const p of pack.patterns) {
      list.push({ def, k: p.k, pins: p.pins, key: patternKey(def, p.k) });
    }
  }
  LIST_CACHE.set(key, list);
  return list;
}

/** formats proved / formats that exist, for a chapter or a whole subject */
export function grindProgress(subject, unit) {
  const ledger = patternLedgerFor(subject);
  const list = patternList(subject, unit);
  let done = 0;
  for (const p of list) if (ledger.proved(p.key)) done += 1;
  return { done, total: list.length, pct: list.length ? done / list.length : 0 };
}

/** per-generator breakdown, for the chapter page */
export function grindBreakdown(subject, unit) {
  const ledger = patternLedgerFor(subject);
  const defs = defsFor(subject, unit || undefined);
  return defs.map((def) => {
    const list = patternList(subject, unit).filter((p) => p.def.id === def.id);
    const done = list.filter((p) => ledger.proved(p.key)).length;
    return { id: def.id, topic: def.topic || def.id, done, total: list.length };
  }).sort((a, b) => (a.done / Math.max(1, a.total)) - (b.done / Math.max(1, b.total)));
}

/**
 * The next question to serve: the first unproved format, ranked by how hard the
 * drawn question is so the easy ones come first. If everything in the chapter is
 * proved, it returns null and the caller offers the board paper instead.
 */
export function nextGrindQuestion(s, unit, opts = {}) {
  const ledger = patternLedgerFor(s.id);
  const list = patternList(s.id, unit);
  const { exclude = null } = opts;
  // the pattern just served is not served twice in a row: missing it puts it
  // back in the queue for later, not for the very next card
  const pending = list.filter((p) => !ledger.proved(p.key) && p.key !== exclude);
  if (!pending.length) return null;
  // Rank a SAMPLE, not the whole list: drawing thousands of questions to pick
  // one would make the button slow. The sample is built round-robin by
  // GENERATOR, not taken from the head of the list. Formats are grouped by
  // generator, and one generator can hold hundreds of them, so a window taken
  // from the head would drill a single topic — one story, one device — for a
  // whole session and never reach the rest of the chapter. Taking a few from
  // each generator keeps every text and every difficulty in view, so the
  // "easiest first" ranking below still means something.
  const SAMPLE = 60;
  const byGen = new Map();
  for (const p of pending) {
    if (!byGen.has(p.def.id)) byGen.set(p.def.id, []);
    byGen.get(p.def.id).push(p);
  }
  const queues = [...byGen.values()];
  const window = [];
  // depth = how many formats we take from each generator, so the sample is
  // 'DEEP-AND-NARROWED' across topics: one from every topic, then two, then
  // three. Taking the FIRST format of every topic would keep offering the same
  // card, because a topic's first format is always its first format.
  for (let depth = 0; window.length < SAMPLE && depth < 8; depth += 1) {
    for (const q of queues) {
      if (q[depth]) window.push(q[depth]);
      if (window.length >= SAMPLE) break;
    }
    if (queues.every((q) => q.length <= depth + 1)) break;
  }
  // sort the sample so the card served does not depend on generator order:
  // a stable hash of the pattern key spreads topics, so consecutive draws from
  // one topic are never neighbours in the window
  const rank = (p) => {
    let h = 0;
    for (let i = 0; i < p.key.length; i += 1) h = (h * 31 + p.key.charCodeAt(i)) % 100003;
    return h;
  };
  window.sort((a, b) => rank(a) - rank(b));
  const drawn = [];
  for (const p of window) {
    const q = drawChoice(p.def, p.pins, 1 + p.k * 7919);
    if (q) drawn.push({ ...p, q, d: difficultyOf(q) });
  }
  if (!drawn.length) {
    // every pattern in the window is degenerate; fall back to a plain draw
    const defs = defsFor(s.id, unit || undefined);
    for (const def of defs) {
      const q = drawQuestion(def);
      if (q) return { q, key: `${def.id}#0` };
    }
    return null;
  }
  // A format not yet attempted always comes before one already met, otherwise
  // the grind answers the same two cards forever: 'proved' needs two right
  // answers on two days, and in between a format is neither proved nor new, so
  // a rule that only looks at difficulty keeps handing back what it just gave.
  // Then easiest first, so mastery climbs; then the hashed key, so two topics
  // of equal difficulty alternate instead of one of them owning the session.
  const seen = (p) => (ledger.get(p.key).seen || 0) > 0;
  drawn.sort((a, b) => Number(seen(a)) - Number(seen(b)) || a.d - b.d || rank(a) - rank(b));
  return drawn[0];
}

/** every pattern of a chapter, for the "what is left" list on the unit page */
export function remainingFormats(subject, unit, limit = 12) {
  const ledger = patternLedgerFor(subject);
  const list = patternList(subject, unit).filter((p) => !ledger.proved(p.key));
  return list.slice(0, limit).map((p) => ({ id: p.def.id, topic: p.def.topic || p.def.id }));
}
