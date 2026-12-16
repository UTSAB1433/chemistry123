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

/**
 * Read back a printed scientific value: "2.5 × 10¹⁰" → 2.5e10.
 * The generator prints in scientific form when a number is too large or too
 * small to type, and the marker still needs the value to compare against.
 */
export function sciToNumber(text) {
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  // "10¹⁰" must be read as 10^10 BEFORE the superscripts are turned into digits,
  // otherwise "2.5 × 10¹⁰" collapses into the nonsense "2.5*1010"
  const s = String(text ?? '')
    .replace(/\s*[\u00d7x]\s*10\s*([\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079\u207b]+)/g,
      (whole, exp) => `*10^${[...exp].map((d) => (d === '\u207b' ? '-' : SUP.indexOf(d))).join('')}`)
    .replace(/\u00d7/g, '*')
    .replace(/\s+/g, '');
  const m = s.match(/^([-+]?\d*\.?\d+)(?:\*10\^(-?\d+))?$/);
  if (!m) return NaN;
  const mant = Number(m[1]);
  const exp = m[2] ? Number(m[2]) : 0;
  return Number.isFinite(mant) ? mant * 10 ** exp : NaN;
}

/* The slug is part of a question's identity, so it must not be so short that two
   different questions of the same topic collide — English 2's topics are long
   (“1 mark · The Cookie Lady — complete the sentence and give the reason”) and
   at 40 characters a batch of them truncated to the same string, which made the
   paper engine think a fresh question was a repeat. */
const SLUG = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 90);

/** helpers handed to every build() so the generators stay short and safe */
const sameValue = (a, b) => a === b || (a && b && typeof a === 'object' && typeof b === 'object' && JSON.stringify(a) === JSON.stringify(b));

export function tools(rnd, chosen = null) {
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
  /**
   * A number as a human writes it: no float noise (3.9999999998 → 4), no
   * "-0", and an optional fixed number of decimals.
   */
  const num = (v, dp) => {
    if (!Number.isFinite(v)) return '0';
    const r = dp == null ? Math.round(v * 1e6) / 1e6 : Number(v.toFixed(dp));
    return String(Object.is(r, -0) ? 0 : r);
  };
  /** A coefficient that may be ±1, used in front of a symbol: 1x → x, -1x → −x */
  const coef = (n) => (n === 1 ? '' : n === -1 ? '\u2212' : String(n));
  /**
   * A polynomial from [coefficient, 'x²'] pairs, written the way a textbook does:
   * 2x² + 3x − 4 — zero terms disappear and the sign is never doubled.
   */
  const poly = (terms) => {
    let out = '';
    for (const [c, sym] of terms) {
      if (!c) continue;
      const sign = c < 0 ? '\u2212' : '+';
      const body = `${Math.abs(c) === 1 && sym ? '' : Math.abs(c)}${sym || ''}`;
      out += out ? ` ${sign} ${body}` : (c < 0 ? `\u2212${body}` : body);
    }
    return out || '0';
  };
  /**
   * A 3-D vector in i, j, k form, skipping zero components and never writing
   * "1i" or "-1j". (-2, 0, 3) → −2i + 3k ; (0, -1, 0) → −j
   */
  const vec3 = (u) => {
    let out = '';
    ['i', 'j', 'k'].forEach((s, i) => {
      const c = u[i];
      if (!c) return;
      const body = `${Math.abs(c) === 1 ? '' : Math.abs(c)}${s}`;
      out += out ? ` ${c < 0 ? '\u2212' : '+'} ${body}` : (c < 0 ? `\u2212${body}` : body);
    });
    return out || '0';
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
  /**
   * Read a declared variation axis. Generators with a `vary` list use this so
   * the same code can be driven by a seed (practice) or by a pinned pattern
   * (asking for the exact question you have not proved yet).
   */
  const choose = (name, values) => {
    if (chosen && name in chosen) {
      // a pinned value only applies when the generator is actually offering it:
      // asking for "upper = 2" on the Paschen series is not a question at all
      const want = chosen[name];
      const hit = values.find((v) => sameValue(v, want));
      if (hit !== undefined) return hit;
    }
    return values[Math.floor(rnd() * values.length)];
  };
  return { int, pick, dec, sup, sci, shuffle, mcq, num, coef, poly, vec3, rnd, choose };
}

export const PHYS_DEFS = [];
export const MATH_DEFS = [];
export const ENG_DEFS = [];

function register(list, def) {
  if (!def.id || !def.unit || typeof def.build !== 'function') {
    throw new Error(`bad generator definition: ${def && def.id}`);
  }
  if (list.some((d) => d.id === def.id)) throw new Error(`duplicate generator id: ${def.id}`);
  list.push(def);
  return def;
}

export const definePhy = (def) => register(PHYS_DEFS, { marks: 2, kind: 'numeric', ...def, subject: 'phy' });
export const defineMath = (def) => register(MATH_DEFS, { marks: 2, kind: 'numeric', ...def, subject: 'math' });
/** English is marked on ideas, so its questions are MCQ (exact) or text (model answer) */
export const defineEng = (def) => register(ENG_DEFS, {
  marks: 2,
  kind: 'text',
  ...def,
  // a unit id already says which paper it belongs to: e1-* is Language, e2-* is Literature
  subject: String(def.unit || '').startsWith('e2') ? 'eng2' : 'eng1',
});

export const ALL_DEFS = () => [...PHYS_DEFS, ...MATH_DEFS, ...ENG_DEFS];
export const defsFor = (subject, unit) => ALL_DEFS().filter((d) => d.subject === subject && (!unit || d.unit === unit));
export const defById = (id) => ALL_DEFS().find((d) => d.id === id) || null;

const strip = (s) => String(s ?? '').toLowerCase()
  .replace(/[₀-₉]/g, (d) => String(d.charCodeAt(0) - 0x2080)).replace(/[^a-z0-9]/g, '');

/**
 * Turn one generator definition into a finished question object.
 * A numeric answer is accepted when it is within `tol` (absolute) or, if `pct`
 * is given, within that fraction of the answer.
 */
/* ---------------------------------------------------------------------------
 * DECLARED VARIATION
 *
 * A generator that declares `vary` knows the axes its questions vary over, and
 * reads them through `t.choose(axisName, values)` instead of a blind pick. That
 * buys two things the practice screen needs:
 *
 *   • the question space is a finite, known list — so "master every format" is
 *     a real number of items, not a guess;
 *   • any single pattern can be drawn on demand, so the app can serve the one
 *     pattern you have not proved yet instead of a random one.
 *
 * Generators without `vary` behave exactly as before.
 * ------------------------------------------------------------------------- */
function axesOf(def) {
  if (!def || !Array.isArray(def.vary) || !def.vary.length) return null;
  return def.vary.map(([name, values, label]) => ({ name, label: label || name, values }));
}

export function patternsOf(def) {
  const axes = axesOf(def);
  if (!axes) return null;
  return { axes, total: enumeratePatterns(def)?.length ?? 0 };
}

/** every pattern of a generator, as one concrete parameter set per pattern */
export function enumeratePatterns(def) {
  const axes = axesOf(def);
  if (!axes) return null;
  const spec = { axes };
  const out = [];
  const walk = (i, acc) => {
    if (i === spec.axes.length) {
      // a combination the generator itself rejects is not a pattern it can ask
      if (typeof def.valid === 'function' && !def.valid(acc)) return;
      out.push({ ...acc });
      return;
    }
    const ax = spec.axes[i];
    for (const v of ax.values) { acc[ax.name] = v; walk(i + 1, acc); }
  };
  walk(0, {});
  return out;
}

/** draw one specific pattern by index — the same question every time */
export function drawPattern(def, index, extra = {}) {
  const list = enumeratePatterns(def);
  if (!list || !list.length) return null;
  const params = list[((index % list.length) + list.length) % list.length];
  return drawQuestion(def, 1 + (index * 7919), { ...extra, pattern: params });
}

/* ---------------------------------------------------------------------------
 * DERIVED VARIATION
 *
 * A generator does not have to declare its axes for them to be known. Running
 * its build once with an instrumented toolbox records every place it chooses a
 * value — each `pick([...])` list, each `int(a, b)` range, each declared axis.
 * That ordered list IS the generator's question space: index it, pin one value
 * per entry, and you can ask for pattern number 4,317 on demand.
 *
 * This is what makes "prove every format" a real instruction rather than a
 * slogan: the app can enumerate the space, count it, and serve the formats you
 * have not proved yet — in order, with nothing repeated.
 * ------------------------------------------------------------------------- */
export function variationSources(def) {
  if (!def) return [];
  const sources = [];
  const record = (kind, values) => { sources.push({ kind, values }); };
  const stub = {
    int: (a, b) => { record('int', Array.from({ length: Math.max(1, b - a + 1) }, (_, i) => a + i)); return a; },
    pick: (arr) => { record('pick', arr); return arr[0]; },
    choose: (name, values) => { record('pick', values); return values[0]; },
    dec: (n, d) => Number(Number(n).toFixed(d)),
    sup: (n) => String(n),
    sci: (v) => String(v),
    shuffle: (a) => a,
    mcq: (c, w) => ({ o: [String(c), ...w.map(String)], c: 0 }),
    num: (v) => String(v),
    coef: (n) => String(n),
    poly: () => '0',
    vec3: () => '0',
    rnd: () => 0,
  };
  try { def.build(() => 0, stub); } catch (e) { return []; }
  // a source with one value adds nothing: it is not an axis
  return sources.filter((s) => s.values && s.values.length > 1);
}

/** how many patterns a generator can emit, and the axes that make them up */
export function patternSpace(def, cap = 20000) {
  const sources = variationSources(def);
  if (!sources.length) return null;
  const axes = sources.map((s, i) => ({ index: i, label: `choice ${i + 1}`, values: s.values }));
  let total = 1;
  for (const a of axes) { total *= a.values.length; if (total > cap) { total = cap; break; } }
  return { axes, total, capped: total >= cap };
}

/** pin the k-th choice a generator makes, leaving every later choice random */
export function drawChoice(def, pins, seed = 1, extra = {}) {
  if (!def) return null;
  const rnd = makeRng(seed);
  const t = tools(rnd);
  let nth = -1;
  const origPick = t.pick;
  const origChoose = t.choose;
  const origInt = t.int;
  const pinFor = (values) => {
    nth += 1;
    const want = pins[nth];
    if (want === undefined) return undefined;
    const hit = values.find((v) => sameValue(v, want));
    return hit;
  };
  t.pick = (arr) => {
    const pinned = pinFor(arr);
    return pinned !== undefined ? pinned : origPick(arr);
  };
  t.choose = (name, values) => t.pick(values);
  t.int = (a, b) => {
    const vals = Array.from({ length: Math.max(1, b - a + 1) }, (_, i) => a + i);
    const pinned = pinFor(vals);
    return pinned !== undefined ? pinned : origInt(a, b);
  };
  const out = safeBuild(def, t);
  if (!out) return null;
  return finish(def, out, extra);
}

export function drawQuestion(def, seed = Math.floor(Math.random() * 2 ** 31), extra = {}) {
  if (!def) return null;
  const rnd = makeRng(seed);
  const pinned = (extra && extra.pattern) || null;
  const t = tools(rnd, pinned);
  const out = safeBuild(def, t);
  if (!out) return null;
  return finish(def, out, extra);
}

function safeBuild(def, t) {
  try {
    return def.build(t.rnd || Math.random, t);
  } catch (e) {
    return null;
  }
}

function finish(def, out, extra) {
  if (!out || !out.q) return null;
  // A generator that produces a non-finite or undefined answer has hit a
  // degenerate case (parallel lines, equal powers, a zero denominator). Such a
  // question can never be marked, so it is thrown away and re-drawn instead of
  // being shown with "Infinity" printed in the working.
  if (out.a !== undefined && typeof out.a !== 'function') {
    const probe = Number(out.a);
    if (typeof out.a === 'number' && !Number.isFinite(out.a)) return null;
    if (out.a === null || out.a === '') return null;
    if (typeof out.a === 'number' && probe === 0 && def.nonZero) return null;
  }
  if (def.kind === 'mcq' && (!Array.isArray(out.o) || out.o.length < 2 || !(out.c >= 0) || out.c >= out.o.length)) return null;
  // A stray "NaN", "undefined" or "Infinity" in the wording is always a
  // generator bug; the student must never see it.
  if (/\bNaN\b|\bundefined\b|\bInfinity\b|\bnull\b/.test(String(out.q))) return null;
  const q = {
    // A databank generator serves many different questions under one topic, so
    // the topic alone is not an identity — two different rows would collide and
    // a paper would think a fresh question was a repeat. `out.key` is the row's
    // own stable key (its stem), so the same question always keeps the same id
    // and different questions never share one.
    id: out.key
      ? `gen:${SLUG(def.unit)}:${SLUG(def.topic || def.id)}:${SLUG(out.key).slice(0, 60)}`
      : `gen:${SLUG(def.unit)}:${SLUG(def.topic || def.id)}`,
    genId: def.id,
    unit: def.unit,
    subject: def.subject,
    t: def.topic || def.id,
    // a databank generator sets difficulty per row, so the row's level wins
    // over the generator's default — that is what makes easy/medium/tough real
    lvl: (out && out.lvl) || def.lvl || 2,
    type: def.kind === 'mcq' ? 'mcq' : def.kind === 'expr' ? 'text' : def.kind === 'text' ? 'text' : 'numeric',
    q: out.q,
    // a model answer may be handed back as a function so it can print in
    // scientific form; resolve it here, where every other answer is resolved
    e: (typeof out.e === 'function' ? String(out.e()) : out.e) || '',
    why: out.why || '',
    // key points and forbidden claims travel with a generated text question —
    // the estimated checker scores against them
    ...(Array.isArray(out.keys) && out.keys.length ? { keys: out.keys } : {}),
    ...(Array.isArray(out.bad) && out.bad.length ? { bad: out.bad } : {}),
    src: `Generated · ${def.topic || def.id}`,
    marks: def.marks || 2,
    generated: true,
    ...extra,
  };
  if (def.kind === 'mcq') {
    q.o = out.o;
    q.c = out.c;
    // don't stack a second full stop when the chosen option already ends with
    // one (the assertion–reason options are whole sentences) — “I.. Linked”
    q.e = out.e
      ? `${out.o[out.c]}${/\.$/.test(out.o[out.c]) ? '' : '.'} ${out.e}`
      : `${out.o[out.c]}`;
  } else if (def.kind === 'expr') {
    q.a = out.a;
    q.expr = true;
  } else if (def.kind === 'text') {
    q.a = out.a;
    q.steps = out.steps || [];
    // curated synonyms: the marker accepts these outright
    if (out.accept) q.accept = out.accept;
  } else if (def.kind === 'expr') {
    // an expression answer is compared by value, so it stays a string
    q.a = typeof out.a === 'function' ? out.a() : out.a;
    q.expr = true;
    q.steps = out.steps || [];
    if (out.accept) q.accept = out.accept;
  } else if (typeof out.a !== 'number' && typeof out.a !== 'function') {
    /* A generator declared `kind: 'text'` returns prose — but a generator with
       no kind declared and a string answer was previously fed to the numeric
       branch, where Number("tan(4x)/4 + C") is NaN and the whole question was
       thrown away. An answer that is not a number IS text, so say so. */
    q.a = String(out.a);
    q.steps = out.steps || [];
    if (out.accept) q.accept = out.accept;
    if (out.unit) q.unit = out.unit;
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
      // the value behind the printed form, so the marker has something to compare
      const value = sciToNumber(q.a);
      if (!Number.isFinite(value)) return null;
      q.aNum = value;
      // ...and the tolerance is a FRACTION of it, exactly as for every other
      // numeric question (checkNumeric multiplies by the answer)
      const sAbs = out.tol != null ? Math.abs(out.tol) : Math.abs(value) * 0.02;
      const sFrac = value ? sAbs / Math.abs(value) : 0.02;
      q.tol = Math.min(0.08, Math.max(0.002, Number.isFinite(sFrac) ? sFrac : 0.02));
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
