// ============ the pattern ledger: every format, proved ============
/**
 * "There are a million ways for a question to come — make me practise every one
 * of them." That is only honest if the app knows what the ways ARE.
 *
 * Each generator has a finite question space: the cross-product of the values it
 * chooses between (see `variationSources` in engine/gen.js). This module:
 *
 *   1. enumerates that space, so a chapter's size is a measured number;
 *   2. buckets each pattern by how difficult it is, from the data the question
 *      actually carries (a power of ten, a decimal answer, a sign flip is harder
 *      than a clean single-digit integer);
 *   3. records which patterns have been PROVED — answered right, twice, on
 *      separate days — in each subject's own store;
 *   4. hands out the next pattern to serve: unproved first, hardest bucket
 *      first, so the grind walks the space in a fixed order and nothing repeats.
 *
 * Progress is therefore "formats proved out of formats that exist", which is a
 * number the app can stand behind, unlike "20 questions".
 */
import { drawChoice, patternSpace, drawQuestion } from './gen.js';

const CAP = 240;            // patterns per generator we will enumerate
const DAY = 86400000;

/** every pattern of one generator, as pin sets plus the draw they produce */
export function patternsOfGenerator(def, cap = CAP) {
  const space = patternSpace(def, cap);
  if (!space) return null;
  const n = Math.min(space.total, cap);
  const out = [];
  for (let k = 0; k < n; k += 1) {
    // odometer over the axes: axis 0 is the slowest digit
    const pins = [];
    let rest = k;
    for (let i = space.axes.length - 1; i >= 0; i -= 1) {
      const ax = space.axes[i];
      pins[i] = ax.values[rest % ax.values.length];
      rest = Math.floor(rest / ax.values.length);
    }
    out.push({ k, pins, def });
  }
  return { space, patterns: out };
}

/**
 * How hard a drawn question is, from the question alone. Bucket 1 is a clean
 * integer anybody can get; bucket 4 needs a power of ten, a sign, or a chain of
 * two ideas. This is what orders the grind — easy formats first, so mastery
 * climbs instead of stalling.
 */
export function difficultyOf(q) {
  if (!q) return 1;
  const text = String(q.q || '');
  let d = 1;
  if (/×\s*10|⁻[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(text)) d += 1.2;          // scientific notation
  if (/[−-]/.test(String(q.a ?? ''))) d += 0.4;                // a negative answer
  if (typeof q.a === 'number' && !Number.isInteger(q.a)) d += 0.5; // a decimal answer
  if (q.type === 'text' || q.type === 'mcq') d += 0.3;         // reasoning rather than arithmetic
  if ((text.match(/\b(find|calculate|show|derive|hence|prove|explain|analyse|examine|compare)\b/gi) || []).length >= 2) d += 0.6;
  if (text.length > 220) d += 0.4;                             // a stem with data in it
  if (/\d/.test(text) === false) d += 0.3;                     // no numbers at all: theory
  return Math.max(1, Math.min(4, Math.round(d)));
}

/** a stable key for a pattern, used in the ledger */
export const patternKey = (def, k) => `${def.id}#${k}`;

/**
 * The ledger for one subject. It stores, per pattern key, { r, days, seen }:
 * right answers, the days on which it was proved, and attempts. "Proved" means
 * two right answers on two different days — the same rule the rest of the app
 * uses for a locked-in question, applied to the format rather than the wording.
 */
export function makePatternLedger(subject, store) {
  const KEY = `allchemist:pats:${subject}`;
  const load = () => {
    try { return JSON.parse(store.getItem(KEY) || '{}'); } catch { return {}; }
  };
  let db = load();
  let writeTimer = null;
  const write = () => { try { store.setItem(KEY, JSON.stringify(db)); } catch { /* quota */ } };
  const writeSoon = () => { clearTimeout(writeTimer); writeTimer = setTimeout(write, 250); };

  const today = () => Math.floor(Date.now() / DAY);

  const get = (key) => db[key] || { r: 0, days: [], seen: 0 };
  /**
   * Proved = right twice, and not both times today. A student who gets a format
   * right twice in one sitting has shown it once — the second proof has to
   * survive a night, which is the whole point of spaced repetition.
   */
  const proved = (key) => { const r = get(key); return r.r >= 2 && (r.days || []).length >= 2; };
  /** the looser state used to order the grind: has it been seen at all */
  const touched = (key) => { const r = get(key); return r.seen > 0 && r.r > 0; };

  function record(key, ok) {
    const r = (db[key] ||= { r: 0, days: [], seen: 0 });
    r.seen += 1;
    if (ok) {
      r.r += 1;
      const d = today();
      if (!r.days.includes(d)) r.days.push(d);
    } else {
      r.r = 0;
      r.days = [];
    }
    writeSoon();
    return r;
  }

  return {
    get, proved, touched, record,
    provedCount: (keys) => keys.filter(proved).length,
    snapshot: () => db,
    merge: (other) => { db = { ...db, ...(other || {}) }; write(); },
    reset: () => { db = {}; write(); },
  };
}

/**
 * Serve the next pattern for a chapter: every unproved pattern, hardest bucket
 * first is wrong — we want the EASY formats proved first — then by generator so
 * the chapter is walked systematically rather than randomly.
 */
export function nextPattern(defs, ledger, opts = {}) {
  const { preferGenerator = null, hardFirst = false, seed = Math.floor(Math.random() * 1e9) } = opts;
  const pool = [];
  for (const def of defs) {
    const pack = patternsOfGenerator(def);
    if (!pack) continue;
    for (const p of pack.patterns) {
      const key = patternKey(def, p.k);
      if (ledger.proved(key)) continue;
      pool.push({ def, ...p, key });
    }
  }
  if (!pool.length) return null;
  // draw the questions once so we can rank them
  const withQ = pool.map((p) => {
    const q = drawChoice(p.def, p.pins, seed + p.k);
    return q ? { ...p, q, d: difficultyOf(q) } : null;
  }).filter(Boolean);
  if (!withQ.length) return null;
  if (preferGenerator) {
    const mine = withQ.filter((x) => x.def.id === preferGenerator);
    if (mine.length) { mine.sort((a, b) => (hardFirst ? b.d - a.d : a.d - b.d)); return mine[0]; }
  }
  withQ.sort((a, b) => (hardFirst ? b.d - a.d || a.k - b.k : a.d - b.d || a.k - b.k));
  return withQ[0];
}

/** how many patterns a chapter holds, and how many are proved */
export function unitCoverage(defs, ledger) {
  let total = 0; let done = 0;
  const buckets = [0, 0, 0, 0, 0];
  for (const def of defs) {
    const pack = patternsOfGenerator(def);
    if (!pack) {
      // a generator with no axes is one format: it still has to be proved
      total += 1;
      if (ledger.proved(`${def.id}#0`)) done += 1;
      continue;
    }
    for (const p of pack.patterns) {
      total += 1;
      if (ledger.proved(patternKey(def, p.k))) done += 1;
    }
  }
  return { total, done, pct: total ? done / total : 0, buckets };
}

/** for the screen: total patterns across every subject, cheaply cached */
const invCache = new Map();
export function inventoryFor(subject, defs) {
  const key = `${subject}|${defs.length}|${defs.map((d) => d.id).join(',')}`;
  if (invCache.has(key)) return invCache.get(key);
  let total = 0;
  const per = [];
  for (const def of defs) {
    const pack = patternsOfGenerator(def);
    const n = pack ? pack.patterns.length : 1;
    total += n;
    per.push({ id: def.id, unit: def.unit, n });
  }
  const inv = { total, per };
  invCache.set(key, inv);
  return inv;
}

export { drawQuestion };
