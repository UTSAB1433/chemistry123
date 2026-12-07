// ============ infinite question generators ============
/**
 * A fixed bank can be finished. Physics and Mathematics are numerical subjects,
 * so the honest way to practise them is to generate a new question every time —
 * with different numbers, a different wording, and a worked solution that is
 * computed from those same numbers (never a canned answer that can drift).
 *
 * Every generator is a small pure function:
 *   build(rnd) -> { q, a?, o?, c?, tol?, unit?, e, why, steps? }
 * where `rnd` is a seeded random source, so a given paper can be reproduced.
 *
 * A generated question is stored under the GENERATOR's id, not a fresh id, so
 * mastery and the mistake bank track the *topic* (e.g. "fringe width") instead of
 * filling localStorage with thousands of one-off entries.
 */
export function makeRng(seed = Date.now()) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SLUG = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

/** helpers handed to every build() so the generators stay short and safe */
export function tools(rnd) {
  const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const dec = (n, d) => Number(Number(n).toFixed(d));
  const sup = (n) => String(n).replace(/-/g, '⁻').replace(/[0-9]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
  const sci = (v, dp = 2) => {
    if (!Number.isFinite(v) || v === 0) return '0';
    const e = Math.floor(Math.log10(Math.abs(v)));
    if (e >= -2 && e <= 4) return String(Number(v.toPrecision(dp + 1)));
    return `${Number((v / 10 ** e).toPrecision(dp))} × 10${sup(e)}`;
  };
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  /** build a 4-option MCQ from a correct value and three distractors */
  const mcq = (correct, wrongs, fmt = (x) => String(x)) => {
    const opts = [correct, ...wrongs].map(fmt);
    const uniq = [];
    for (const o of opts) if (!uniq.includes(o)) uniq.push(o);
    const correctText = fmt(correct);
    const list = shuffle(uniq);
    return { o: list, c: list.indexOf(correctText) };
  };
  return { int, pick, dec, sup, sci, shuffle, mcq, rnd };
}

export const PHYS_DEFS = [];
export const MATH_DEFS = [];

function register(list, def) {
  if (!def.id || !def.unit || typeof def.build !== 'function') {
    throw new Error(`bad generator definition: ${def && def.id}`);
  }
  if (list.some((d) => d.id === def.id)) throw new Error(`duplicate generator id: ${def.id}`);
  list.push(def);
  return def;
}

export const definePhy = (def) => register(PHYS_DEFS, { subject: 'phy', marks: 2, kind: 'numeric', ...def });
export const defineMath = (def) => register(MATH_DEFS, { subject: 'math', marks: 2, kind: 'numeric', ...def });

export const ALL_DEFS = () => [...PHYS_DEFS, ...MATH_DEFS];
export const defsFor = (subject, unit) => ALL_DEFS().filter((d) => d.subject === subject && (!unit || d.unit === unit));
export const defById = (id) => ALL_DEFS().find((d) => d.id === id) || null;

const strip = (s) => String(s ?? '').toLowerCase()
  .replace(/[₀-₉]/g, (d) => String(d.charCodeAt(0) - 0x2080)).replace(/[^a-z0-9]/g, '');

/**
 * Turn one generator definition into a finished question object.
 * A numeric answer is accepted when it is within `tol` (absolute) or, if `pct`
 * is given, within that fraction of the answer.
 */
export function drawQuestion(def, seed = Math.floor(Math.random() * 2 ** 31), extra = {}) {
  if (!def) return null;
  const rnd = makeRng(seed);
  const t = tools(rnd);
  let out;
  try {
    out = def.build(rnd, t);
  } catch (e) {
    return null;
  }
  if (!out || !out.q) return null;
  const q = {
    id: `gen:${SLUG(def.unit)}:${SLUG(def.topic || def.id)}`,
    genId: def.id,
    unit: def.unit,
    subject: def.subject,
    t: def.topic || def.id,
    lvl: def.lvl || 2,
    type: def.kind === 'mcq' ? 'mcq' : def.kind === 'expr' ? 'text' : def.kind === 'text' ? 'text' : 'numeric',
    q: out.q,
    e: out.e || '',
    why: out.why || '',
    src: `Generated · ${def.topic || def.id}`,
    marks: def.marks || 2,
    generated: true,
    ...extra,
  };
  if (def.kind === 'mcq') {
    q.o = out.o;
    q.c = out.c;
    q.e = out.e ? `${out.o[out.c]}. ${out.e}` : `${out.o[out.c]}`;
  } else if (def.kind === 'expr') {
    q.a = out.a;
    q.expr = true;
  } else if (def.kind === 'text') {
    q.a = out.a;
    q.steps = out.steps || [];
  } else {
    // a generator may hand back a lazy value so it can print in scientific form
    const raw = typeof out.a === 'function' ? out.a() : out.a;
    const numeric = Number(raw);
    if (!Number.isFinite(numeric)) {
      // a value written in scientific form (2 × 10⁻⁷) cannot be typed as a
      // number by a student, so it is asked and marked as text instead
      q.a = String(raw);
      q.unit = out.unit || '';
      q.aText = out.aText || String(raw);
      q.steps = out.steps || [];
      q.type = 'numeric';
      q.sciAnswer = true;
      q.tol = out.tol != null ? Math.abs(out.tol) : Math.max(Math.abs(numeric) * 0.02, 1e-9);
      return q;
    }
    q.a = numeric;
    q.unit = out.unit || '';
    // the graders read `tol` as a FRACTION of the answer (chemistry has always
    // done it that way), so a generator's absolute tolerance is converted here
    // and then clamped: never tighter than 0.2%, never looser than 8%
    const abs = out.tol != null ? Math.abs(out.tol) : Math.abs(q.a) * (def.tolerance || 0.02);
    const frac = q.a ? abs / Math.abs(q.a) : 0.02;
    q.tol = Math.min(0.08, Math.max(0.002, Number.isFinite(frac) ? frac : 0.02));
    q.aText = out.aText;
  }
  // generated values are often irrational; accept the printed value as well as
  // the exact one, so a student who rounds the way the question prints it passes
  if (typeof q.a === 'number' && Number.isFinite(q.a)) {
    const printed = Number(q.a.toPrecision(4));
    if (printed !== q.a) q.aAlt = printed;
  }

  if (out.steps && !q.steps) q.steps = out.steps;
  if (out.passage) q.passage = out.passage;
  return q;
}

/** draw a question that has not been seen in this session yet */
export function drawFresh(defs, seen = new Set(), tries = 24) {
  if (!defs.length) return null;
  for (let i = 0; i < tries; i += 1) {
    const def = defs[Math.floor(Math.random() * defs.length)];
    const q = drawQuestion(def);
    if (!q) continue;
    const key = `${q.genId}|${strip(q.q)}`;
    if (!seen.has(key)) { seen.add(key); return q; }
  }
  const def = defs[Math.floor(Math.random() * defs.length)];
  return drawQuestion(def);
}

/**
 * Build an ISC-style paper from the generators.
 *   Physics: Section A 14×1 · B 7×2 · C 9×3 · D 3×5 = 70 marks
 *   Maths:   Section A 11×1 + 5×2 + 4×4 + 4×6 = 65, then Section B or C ≈15
 */
export function buildPaper(subject, seed = Math.floor(Math.random() * 2 ** 31)) {
  const rnd = makeRng(seed);
  const all = ALL_DEFS().filter((d) => d.subject === subject);
  const take = (marks, count, used) => {
    const pool = all.filter((d) => (d.marks || 2) === marks && !used.has(d.id));
    const chosen = [];
    for (let i = 0; i < count; i += 1) {
      const p = pool.length ? pool : all.filter((d) => !used.has(d.id));
      if (!p.length) break;
      const def = p[Math.floor(rnd() * p.length)];
      if (!def) break;
      used.add(def.id);
      const q = drawQuestion(def, Math.floor(rnd() * 2 ** 31), { paperMarks: marks });
      if (q) chosen.push(q);
    }
    return chosen;
  };
  const used = new Set();
  if (subject === 'phy') {
    const a = take(1, 14, used);
    const b = take(2, 7, used);
    const c = take(3, 9, used);
    const d = take(5, 3, used);
    return [...a, ...b, ...c, ...d];
  }
  // ISC Mathematics: Section A is compulsory and worth 65, then Section B or C (15)
  const a = [...take(1, 15, used), ...take(2, 5, used), ...take(4, 4, used), ...take(6, 4, used)];
  const b = take(5, 3, used);
  const c = take(5, 3, used);
  return [...a, ...b, ...c];
}

export const MARKS = (q) => q.paperMarks || q.marks || (q.type === 'text' ? 3 : 1);

/** a marked, ISC-shaped paper from the generators, grouped into sections */
export function paperSections(subject, seed) {
  const qs = buildPaper(subject, seed);
  const sizes = subject === 'phy' ? [14, 7, 9, 3] : [15, 5, 4, 4];
  const out = [];
  let at = 0;
  const marks = subject === 'phy' ? [1, 2, 3, 5] : [1, 2, 4, 6];
  sizes.forEach((n, i) => {
    const items = qs.slice(at, at + n);
    at += n;
    if (items.length) out.push({ title: `Section ${'ABCD'[i]} · ${marks[i]} mark${marks[i] > 1 ? 's' : ''}`, marks: marks[i], items });
  });
  if (subject === 'math') {
    const rest = qs.slice(at);       // Section B items, then the Section C alternative
    const half = Math.ceil(rest.length / 2);
    if (rest.length) out.push({ title: 'Section B · attempt any one of B or C', marks: 5, items: rest.slice(0, half) });
    if (rest.length > half) out.push({ title: 'Section C · the alternative', marks: 5, items: rest.slice(half) });
  }
  return out;
}
