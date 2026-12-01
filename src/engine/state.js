// ============ adaptive engine + persistence ============
import { BANK, BY_ID, BY_UNIT } from '../data/bank.js';
import { UNITS } from '../data/units.js';

const KEY = 'chem100.v1';

/* localStorage can be blocked inside sandboxed iframes — fall back to memory */
const store = (() => {
  try {
    const k = '__chem100_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return window.localStorage;
  } catch {
    const mem = new Map();
    return {
      getItem: (k) => (mem.has(k) ? mem.get(k) : null),
      setItem: (k, v) => mem.set(k, v),
      removeItem: (k) => mem.delete(k),
    };
  }
})();

const blank = () => ({
  created: Date.now(),
  q: {},            // id -> { seen, right, wrong, streak, last, lvl }
  runs: [],         // session results
  gauntlet: { best: 0, clears: 0, attempts: 0 },
  streak: 0,        // perfect-answer streak across the app
  dailyCount: 0,
  lastDay: new Date().toDateString(),
  seed: Math.floor(Math.random() * 1e9),
});

function load() {
  try {
    const raw = store.getItem(KEY);
    if (!raw) return blank();
    const s = { ...blank(), ...JSON.parse(raw) };
    s.q ||= {};
    s.runs ||= [];
    return s;
  } catch {
    return blank();
  }
}

export const state = load();

let saveTimer = null;
export function save(now = false) {
  const write = () => {
    try { store.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  };
  if (now) return write();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(write, 220);
}

/* ---------- whole-state snapshot for cloud sync ---------- */
export function snapshotState() {
  return {
    q: { ...state.q },
    runs: state.runs.slice(0, 80),
    gauntlet: { ...state.gauntlet },
    streak: state.streak,
    created: state.created,
  };
}

/** Merge a cloud snapshot into this device: per-question attempts add up? No —
 * we keep whichever record has more evidence, so switching devices never wipes work. */
export function mergeState(remote) {
  if (!remote || typeof remote !== 'object') return false;
  let touched = false;
  const rq = remote.q || {};
  for (const [id, r] of Object.entries(rq)) {
    if (!r) continue;
    const mine = state.q[id];
    if (!mine) { state.q[id] = { ...r }; touched = true; continue; }
    const mineScore = (mine.right || 0) + (mine.wrong || 0);
    const theirScore = (r.right || 0) + (r.wrong || 0);
    if (theirScore > mineScore) { state.q[id] = { ...r }; touched = true; }
    else if (theirScore === mineScore && (r.last || 0) > (mine.last || 0)) {
      state.q[id] = { ...r }; touched = true;
    }
  }
  if (Array.isArray(remote.runs) && remote.runs.length) {
    const seen = new Set(state.runs.map((r) => `${r.at}|${r.title}`));
    const add = remote.runs.filter((r) => !seen.has(`${r.at}|${r.title}`));
    if (add.length) { state.runs = [...state.runs, ...add].sort((a, b) => b.at - a.at).slice(0, 80); touched = true; }
  }
  if (remote.gauntlet) {
    state.gauntlet.best = Math.max(state.gauntlet.best || 0, remote.gauntlet.best || 0);
    state.gauntlet.clears = Math.max(state.gauntlet.clears || 0, remote.gauntlet.clears || 0);
    state.gauntlet.attempts = Math.max(state.gauntlet.attempts || 0, remote.gauntlet.attempts || 0);
  }
  if (typeof remote.streak === 'number') state.streak = Math.max(state.streak || 0, remote.streak);
  if (touched) save(true);
  return touched;
}

export function resetAll() {
  const s = blank();
  Object.keys(state).forEach((k) => delete state[k]);
  Object.assign(state, s);
  save(true);
}

/* ---------- per-question record ---------- */
export function rec(id) {
  return (state.q[id] ||= { seen: 0, right: 0, wrong: 0, streak: 0, last: 0, lvl: 0 });
}

export function record(id, ok, partial = false) {
  const r = rec(id);
  r.seen += 1;
  r.last = Date.now();
  if (ok) { r.right += 1; r.wrong = 0; r.streak += 1; r.lvl = Math.min(3, r.lvl + 1); state.streak += 1; }
  else {
    r.wrong += 1; r.streak = 0;
    r.lvl = partial ? Math.max(0, r.lvl - 1) : 0;
    if (!partial) state.streak = 0;
  }
  save();
  try { window.dispatchEvent(new Event('chem100:activity')); } catch { /* ignore */ }
}

/* ---------- mastery ---------- */
export function mastery(q) {
  const r = state.q[q.id];
  if (!r) return 0;
  const attempts = r.seen;
  const acc = attempts ? r.right / attempts : 0;
  const base = 0.55 * acc + 0.45 * Math.min(1, r.streak / 2);
  const penalty = Math.min(0.35, (r.wrong || 0) * 0.12);
  return Math.max(0, Math.min(1, base - penalty));
}

export function unitMastery(unitId) {
  const qs = BY_UNIT[unitId] || [];
  if (!qs.length) return 0;
  const total = qs.reduce((a, q) => a + mastery(q), 0);
  return total / qs.length;
}

export function overallMastery() {
  return UNITS.reduce((a, u) => a + unitMastery(u.id) * u.weight, 0) /
    UNITS.reduce((a, u) => a + u.weight, 0);
}

export function weakUnits(n = 3) {
  return UNITS.map((u) => ({ u, m: unitMastery(u.id) }))
    .sort((a, b) => a.m - b.m)
    .slice(0, n);
}

export function unresolvedCount() {
  return BANK.filter((q) => {
    const r = state.q[q.id];
    if (!r) return true;
    return !(r.seen >= 2 && r.streak >= 2);
  }).length;
}

/* ---------- selection weighted for adaptation ---------- */
export function pick(unitIds, opts = {}) {
  const { exclude = [], count = 1, biasWeak = true, lvlMax = 9 } = opts;
  let pool = BANK.filter((q) => (!unitIds || unitIds.includes(q.unit)) && !exclude.includes(q.id));
  if (!pool.length) pool = BANK.filter((q) => !exclude.includes(q.id));
  if (!pool.length) pool = BANK.slice();
  const scored = pool.map((q) => {
    const r = state.q[q.id];
    const m = mastery(q);
    const weak = 1 - m;
    const unseen = r && r.seen ? 0 : 1;
    // prioritise weak + unseen, but never fully flat: small random jitter for variety
    const w = (biasWeak ? 1 + 2.6 * weak : 1) * (1 + 1.5 * unseen) + Math.random() * 0.9;
    const overLevel = (q.lvl || 1) > lvlMax ? 0.35 : 1;
    return { q, w: w * overLevel };
  });
  const out = [];
  const used = new Set(exclude);
  for (let i = 0; i < count; i++) {
    const live = scored.filter((s) => !used.has(s.q.id));
    if (!live.length) break;
    const totalW = live.reduce((a, s) => a + s.w, 0);
    let r = Math.random() * totalW;
    let chosen = live[live.length - 1];
    for (const s of live) { r -= s.w; if (r <= 0) { chosen = s; break; } }
    used.add(chosen.q.id);
    out.push(chosen.q);
  }
  return count === 1 ? out[0] : out;
}

export function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- summary stats ---------- */
export function stats() {
  let seen = 0, right = 0, wrong = 0;
  for (const q of BANK) {
    const r = state.q[q.id];
    if (!r) continue;
    seen += r.seen; right += r.right; wrong += r.wrong;
  }
  const attempted = BANK.filter((q) => state.q[q.id]?.seen).length;
  return {
    total: BANK.length,
    attempted,
    coverage: attempted / BANK.length,
    accuracy: seen ? right / (right + wrong || 1) : 0,
    mastery: overallMastery(),
    streak: state.streak,
    gauntletBest: state.gauntlet.best,
    clears: state.gauntlet.clears,
  };
}

export function logRun(entry) {
  state.runs.unshift({ ...entry, at: Date.now() });
  state.runs = state.runs.slice(0, 80);
  save();
}

export function lifetimeMistakes() {
  return BANK
    .filter((q) => (state.q[q.id]?.wrong || 0) > 0)
    .sort((a, b) => (state.q[b.id].wrong - state.q[b.id].right) - (state.q[a.id].wrong - state.q[a.id].right));
}

export { BANK, BY_ID, BY_UNIT, UNITS };
