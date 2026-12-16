// ============ one practice engine, every subject ============
/**
 * Chemistry's questions, mastery and mistakes all came from a module that
 * imported the chemistry bank directly. Physics, Mathematics and the two English
 * papers need exactly the same behaviour over a different bank, so the engine is
 * generalised here: a bank in, adaptive selection and a mastery ratchet out.
 *
 * A "bank" is a list of questions shaped like the chemistry ones:
 *   { id, unit, t, lvl, type: 'mcq'|'numeric'|'text'|'order',
 *     q, o?, c?, a?, tol?, unit?, e, src? }
 * plus `formulas` (the teachable formulas of that subject) and `units` (the
 * chapters). Everything else is shared.
 */
const store = (() => {
  try {
    const k = '__practice_probe__';
    globalThis.localStorage.setItem(k, '1');
    globalThis.localStorage.removeItem(k);
    return globalThis.localStorage;
  } catch {
    const mem = new Map();
    return { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v), removeItem: (k) => mem.delete(k) };
  }
})();

function loadJson(key, fallback) {
  try {
    const raw = store.getItem(key);
    return raw ? JSON.parse(raw) : fallback();
  } catch {
    return fallback();
  }
}

let saveTimer = null;
function later(fn) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(fn, 220);
}

/**
 * Build a practice store for one subject.
 * @param {string} key        localStorage namespace, e.g. 'phy100.v1'
 * @param {() => object} bank  returns { questions, formulas, units }
 */
export function makePractice(key, bankFn) {
  const state = {
    created: Date.now(),
    q: {},
    runs: [],
    streak: 0,
    lastDay: new Date().toDateString(),
    dailyCount: 0,
    ...loadJson(key, () => ({})),
  };
  state.q ||= {};
  state.missed ||= {};
  state.runs ||= [];

  const bank = () => bankFn();
  const save = (now = false) => {
    const write = () => {
      try { store.setItem(key, JSON.stringify(state)); } catch { /* ignore */ }
    };
    if (now) return write();
    later(write);
  };

  const byId = () => {
    const m = {};
    for (const q of bank().questions) m[q.id] = q;
    return m;
  };

  function rec(id) {
    return (state.q[id] ||= { seen: 0, right: 0, wrong: 0, streak: 0, last: 0, lvl: 0 });
  }

  /**
   * Record an answer. A correct answer CLEARS the miss, so the mistakes page
   * only ever holds what is genuinely unresolved.
   *
   * `question` is the card itself. A GENERATED question exists nowhere but on
   * that card, so without a copy the mistakes page could count the miss yet
   * never show or re-drill it — which is exactly how generated English misses
   * used to vanish.
   */
  function record(id, ok, partial = false, question = null) {
    const r = rec(id);
    r.seen += 1;
    r.last = Date.now();
    // remember which chapter this record belongs to, so endless practice moves
    // the chapter's bar even though generated ids are not in the bank
    if (question && question.id === id && question.unit && !r.unit) r.unit = question.unit;
    if (ok) {
      r.right += 1;
      r.wrong = 0;
      r.streak += 1;
      r.lvl = Math.min(3, r.lvl + 1);
      state.streak += 1;
      delete state.missed[id];
    } else {
      r.wrong += 1;
      r.streak = 0;
      r.lvl = partial ? Math.max(0, r.lvl - 1) : 0;
      if (!partial) state.streak = 0;
      const q = question && question.id === id ? question : null;
      if (q) {
        const last = q.e ? String(q.e).split('. ').slice(-1)[0] : '';
        if (last) r.why = last;
        // a bank question can always be rebuilt from code; a generated one cannot
        if (!byId()[id]) stash(q);
      }
    }
    save();
    try { globalThis.dispatchEvent(new Event('allchemist:activity')); } catch { /* ignore */ }
  }

  /** keep a JSON-safe copy of a generated question so it can be shown and re-drilled later */
  function stash(q) {
    try {
      const copy = JSON.parse(JSON.stringify(q));
      if (!copy || !copy.id) return;
      state.missed ||= {};
      state.missed[copy.id] = copy;
      // localStorage is one shared, capped shelf: the newest misses win
      const ids = Object.keys(state.missed);
      if (ids.length > 400) delete state.missed[ids[0]];
    } catch { /* a question that cannot round-trip is simply not stashed */ }
  }

  /** 0…1: accuracy, recency of consecutive right answers, minus a miss penalty */
  function mastery(q) {
    const r = state.q[q.id];
    if (!r) return 0;
    const attempts = r.seen;
    const acc = attempts ? r.right / attempts : 0;
    const base = 0.55 * acc + 0.45 * Math.min(1, r.streak / 2);
    const penalty = Math.min(0.35, (r.wrong || 0) * 0.12);
    return Math.max(0, Math.min(1, base - penalty));
  }

  function unitMastery(unitId) {
    const qs = bank().questions.filter((q) => q.unit === unitId);
    let sum = 0;
    let n = 0;
    const seen = new Set();
    for (const q of qs) { sum += mastery(q); n += 1; seen.add(q.id); }
    // generated practice belongs to its chapter too: without counting it here,
    // an endless grind never moves the bar the student is watching. The id of
    // a generated question starts with gen:<unit-slug>:, so records written
    // before unit stamping still resolve to the right chapter.
    const su = String(unitId).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    for (const [id, r] of Object.entries(state.q)) {
      if (seen.has(id)) continue;
      const belongs = r.unit === unitId || (!r.unit && id.startsWith(`gen:${su}:`));
      if (!belongs) continue;
      sum += mastery({ id });
      n += 1;
    }
    return n ? sum / n : 0;
  }

  function overallMastery() {
    const units = bank().units || [];
    if (!units.length) return 0;
    const w = units.reduce((a, u) => a + (u.weight || 1), 0);
    return units.reduce((a, u) => a + unitMastery(u.id) * (u.weight || 1), 0) / w;
  }

  function weakUnits(n = 3) {
    return (bank().units || []).map((u) => ({ u, m: unitMastery(u.id) })).sort((a, b) => a.m - b.m).slice(0, n);
  }

  function unresolvedCount() {
    return bank().questions.filter((q) => {
      const r = state.q[q.id];
      if (!r) return true;
      return !(r.seen >= 2 && r.streak >= 2);
    }).length;
  }

  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /** weakness-weighted random draw; the same policy the chemistry engine used */
  function pick(unitIds, opts = {}) {
    const { exclude = [], count = 1, biasWeak = true, lvlMax = 9, tagged = null } = opts;
    const all = bank().questions;
    let pool = all.filter((q) => (!unitIds || unitIds.includes(q.unit)) && !exclude.includes(q.id));
    if (tagged) pool = pool.filter(tagged);
    if (!pool.length) pool = all.filter((q) => !exclude.includes(q.id));
    if (!pool.length) pool = all.slice();
    const scored = pool.map((q) => {
      const r = state.q[q.id];
      const m = mastery(q);
      const weak = 1 - m;
      const unseen = r && r.seen ? 0 : 1;
      const w = (biasWeak ? 1 + 2.6 * weak : 1) * (1 + 1.5 * unseen) + Math.random() * 0.9;
      const overLevel = (q.lvl || 1) > lvlMax ? 0.35 : 1;
      return { q, w: w * overLevel };
    });
    const out = [];
    const used = new Set(exclude);
    for (let i = 0; i < count; i += 1) {
      const live = scored.filter((s) => !used.has(s.q.id));
      if (!live.length) break;
      const totalW = live.reduce((a, s) => a + s.w, 0);
      let r = Math.random() * totalW;
      let chosen = live[live.length - 1];
      for (const s of live) {
        r -= s.w;
        if (r <= 0) { chosen = s; break; }
      }
      used.add(chosen.q.id);
      out.push(chosen.q);
    }
    return count === 1 ? out[0] : out;
  }

  function stats() {
    const qs = bank().questions;
    let seen = 0;
    let right = 0;
    let wrong = 0;
    for (const q of qs) {
      const r = state.q[q.id];
      if (!r) continue;
      seen += r.seen;
      right += r.right;
      wrong += r.wrong;
    }
    const attempted = qs.filter((q) => state.q[q.id]?.seen).length;
    return {
      total: qs.length,
      attempted,
      coverage: qs.length ? attempted / qs.length : 0,
      accuracy: right + wrong ? right / (right + wrong) : 0,
      mastery: overallMastery(),
      streak: state.streak,
    };
  }

  function logRun(entry) {
    state.runs.unshift({ ...entry, at: Date.now() });
    state.runs = state.runs.slice(0, 60);
    save();
  }

  /**
   * Every question still unresolved: the bank's wrong ones, plus generated
   * questions whose stashed copy survived — they are not in the bank, so the
   * copy is the only thing the mistakes page can show or re-drill.
   */
  function mistakes() {
    const m = byId();
    const out = bank().questions
      .filter((q) => (state.q[q.id]?.wrong || 0) > 0)
      .map((q) => m[q.id] || q);
    for (const [id, snap] of Object.entries(state.missed || {})) {
      if (m[id]) continue; // the bank copy is the better copy
      if ((state.q[id]?.wrong || 0) <= 0) continue;
      out.push(snap);
    }
    return out.sort((a, b) => {
      const ra = state.q[a.id] || {};
      const rb = state.q[b.id] || {};
      return ((rb.wrong || 0) - (rb.right || 0)) - ((ra.wrong || 0) - (ra.right || 0));
    });
  }

  /** the stashed copy of a generated miss — lets a re-drill resolve an id the bank has never heard of */
  function missedById(id) {
    return (state.missed || {})[id] || null;
  }

  function reset() {
    for (const k of Object.keys(state)) delete state[k];
    Object.assign(state, { created: Date.now(), q: {}, missed: {}, runs: [], streak: 0, lastDay: new Date().toDateString(), dailyCount: 0 });
    save(true);
  }

  function snapshot() {
    return { q: { ...state.q }, missed: { ...(state.missed || {}) }, runs: state.runs.slice(0, 60), streak: state.streak, created: state.created };
  }

  function merge(remote) {
    if (!remote || typeof remote !== 'object') return false;
    let touched = false;
    for (const [id, r] of Object.entries(remote.q || {})) {
      if (!r) continue;
      const mine = state.q[id];
      if (!mine) { state.q[id] = { ...r }; touched = true; continue; }
      const a = (mine.right || 0) + (mine.wrong || 0);
      const b = (r.right || 0) + (r.wrong || 0);
      if (b > a || (b === a && (r.last || 0) > (mine.last || 0))) { state.q[id] = { ...r }; touched = true; }
    }
    // stashed generated misses travel with the records, or a synced device
    // would count them (via q) while showing an empty card
    if (remote.missed && typeof remote.missed === 'object') {
      state.missed ||= {};
      for (const id of Object.keys(remote.missed)) {
        const snap = remote.missed[id];
        if (snap && snap.id === id && !state.missed[id]) { state.missed[id] = snap; touched = true; }
      }
    }
    if (Array.isArray(remote.runs) && remote.runs.length) {
      const seen = new Set(state.runs.map((x) => `${x.at}|${x.title}`));
      const add = remote.runs.filter((x) => !seen.has(`${x.at}|${x.title}`));
      if (add.length) { state.runs = [...state.runs, ...add].sort((x, y) => y.at - x.at).slice(0, 60); touched = true; }
    }
    if (touched) save(true);
    return touched;
  }

  return {
    key, state, save, rec, record, mastery, unitMastery, overallMastery, weakUnits,
    unresolvedCount, pick, shuffled: shuffle, stats, logRun, mistakes, missedById, reset, snapshot, merge, byId,
  };
}

/** a small per-formula mastery store, used by the Physics and Maths formula sheets */
export function makeSheet(key) {
  const data = () => loadJson(key, () => ({}));
  let db = data();
  const write = () => { try { store.setItem(key, JSON.stringify(db)); } catch { /* ignore */ } };
  const saveSoon = () => later(write);
  return {
    get: (id) => db[id] || { streak: 0, clears: 0, wrong: 0, right: 0 },
    all: () => db,
    bump(id, ok) {
      const r = (db[id] ||= { streak: 0, clears: 0, wrong: 0, right: 0 });
      if (ok) { r.streak += 1; r.right += 1; } else { r.streak = 0; r.wrong += 1; }
      saveSoon();
      return r;
    },
    reset() { db = {}; write(); },
  };
}
