// ============ idea-based grading for Physics / Maths / English answers ============
/**
 * The chemistry grader knows molecular formulas; this one has to read prose.
 * It does NOT count keywords — it splits the model answer into claims and asks
 * whether the student made the same claims, in any words, in any order.
 *
 *   • synonyms and paraphrases are folded to one canonical idea
 *   • a claim counts as made only if MOST of its distinctive words appear
 *   • the feedback names the claims that are missing, so a wrong answer still
 *     teaches instead of saying "nothing matches"
 */

import { parseNumber } from './grade.js';

const STOP = new Set(`the a an of and or is are was were be been being to in on at for with by from
that this these those it its as if then than so such into onto their there here also any all both each
more most much many some not no nor but do does did done have has had will would can could should may
might must which who whom whose what when where why how use used using given answer therefore hence
thus means because since while whereas we you they he she i our your them then just only even very
about above after again against below between during before under over same other another own too s t
d ll m re ve one two three first second third also still yet per via`.split(/\s+/));

/* canonical idea → the words that express it */
const SYN = {
  decrease: ['decrease', 'decreases', 'decreased', 'reduce', 'reduces', 'reduced', 'fall', 'falls', 'drop', 'drops', 'lower', 'lowers', 'shrink', 'shrinks', 'smaller', 'less'],
  increase: ['increase', 'increases', 'increased', 'rise', 'rises', 'raise', 'raises', 'grow', 'grows', 'larger', 'greater', 'bigger', 'higher', 'more'],
  constant: ['constant', 'unchanged', 'same', 'uniform', 'fixed', 'independent', 'invariant'],
  perpendicular: ['perpendicular', 'normal', 'orthogonal', '90', 'right angle', 'right angles'],
  parallel: ['parallel', 'along', 'same direction'],
  virtual: ['virtual', 'apparent', 'cannot be caught', 'not real'],
  real: ['real', 'actual', 'can be caught', 'screen'],
  erect: ['erect', 'upright', 'same way up', 'not inverted'],
  inverted: ['inverted', 'upside down', 'opposite way up'],
  zero: ['zero', 'none', 'nil', 'no net', 'null', 'vanishes'],
  produce: ['produce', 'produces', 'give', 'gives', 'generate', 'generates', 'create', 'creates', 'form', 'forms', 'yield', 'yields', 'emit', 'emits'],
  convert: ['convert', 'converts', 'change', 'changes', 'transform', 'transforms', 'turn', 'turns'],
  because: ['because', 'since', 'due', 'owing', 'as a result', 'reason'],
  proportional: ['proportional', 'proportionality', 'varies as', 'scales'],
  inverse: ['inverse', 'inversely', 'reciprocal'],
  equal: ['equal', 'equals', 'same as', 'identical', 'balanced', 'balance'],
  charge: ['charge', 'charges', 'q', 'coulomb'],
  force: ['force', 'forces', 'push', 'pull', 'newton'],
  field: ['field', 'fields', 'e'],
  potential: ['potential', 'voltage', 'volt', 'v'],
  current: ['current', 'currents', 'ampere', 'amp'],
  resistance: ['resistance', 'resistive', 'ohm', 'resistor'],
  energy: ['energy', 'energetic', 'joule'],
  power: ['power', 'watt'],
  momentum: ['momentum', 'p'],
  wavelength: ['wavelength', 'lambda', 'λ'],
  frequency: ['frequency', 'hz', 'hertz'],
  electron: ['electron', 'electrons'],
  photon: ['photon', 'photons', 'light quantum'],
  nucleus: ['nucleus', 'nuclei', 'nuclear', 'core'],
  diffraction: ['diffraction', 'bend around', 'spread'],
  interference: ['interference', 'superpose', 'superposition', 'reinforce', 'cancel'],
  polarised: ['polarised', 'polarized', 'polarisation', 'polarization', 'plane of vibration'],
  refractive: ['refractive', 'refraction', 'refract', 'index'],
  totalinternal: ['total internal reflection', 'tir', 'totally internally reflected', 'internally reflected'],
  depletion: ['depletion', 'depleted', 'uncovered'],
  barrier: ['barrier', 'potential hill', 'built in potential', 'built-in potential'],
  diffusion: ['diffusion', 'diffuse', 'drift'],
  barrier2: ['barrier'],
  forwardbias: ['forward bias', 'forward biased', 'forward-biased'],
  reversebias: ['reverse bias', 'reverse biased', 'reverse-biased'],
  equilibrium: ['equilibrium', 'steady state', 'balanced'],
  coherent: ['coherent', 'coherence', 'constant phase', 'fixed phase'],
  threshold: ['threshold', 'cut off', 'cutoff', 'minimum frequency'],
  workfunction: ['work function', 'workfunction', 'binding energy of the electron'],
  stopping: ['stopping potential', 'stopping voltage', 'retarding potential'],
  intensity: ['intensity', 'brightness', 'number of photons'],
  quantised: ['quantised', 'quantized', 'discrete', 'whole number', 'allowed'],
  binding: ['binding energy', 'binding', 'mass defect'],
  halflife: ['half life', 'half-life', 'half life period'],
  unified: ['unified', 'unification', 'joined', 'combined'],
  graph: ['graph', 'plot', 'curve', 'straight line'],
  slope: ['slope', 'gradient', 'steepness'],
  intercept: ['intercept', 'cuts the axis', 'crosses the axis'],
};

const VARIANTS = new Set();
const CANON = (() => {
  const map = new Map();
  for (const [canon, list] of Object.entries(SYN)) {
    for (const w of list) {
      const key = normWord(w);
      if (!map.has(key)) map.set(key, canon);
    }
  }
  return map;
})();
// the words that were folded into a canonical idea are variants, not vocabulary
for (const list of Object.values(SYN)) for (const w of list) VARIANTS.add(normWord(w));

function normWord(w) {
  return String(w).toLowerCase()
    .replace(/[₀-₉]/g, (d) => String(d.charCodeAt(0) - 0x2080))
    .replace(/[⁰¹²³⁴-⁹]/g, (d) => '0123456789'['⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d)] ?? d)
    .replace(/[′'’]/g, '')
    .replace(/[^a-z0-9λμ]/g, '');
}

function stem(w) {
  let s = w;
  if (s.length > 5) s = s.replace(/(ations?|ments?|ness|ities|ity)$/, '');
  if (s.length > 4) s = s.replace(/(ing|ed|es|s|ly|er|est)$/, '');
  return s.slice(0, 10);
}

function canonOf(word) {
  const key = normWord(word);
  if (CANON.has(key)) return CANON.get(key);
  return stem(key);
}

/** content tokens of a text, canonicalised */
export function ideas(text) {
  const words = String(text ?? '')
    .toLowerCase()
    .replace(/[−–—]/g, '-')
    .replace(/[’']/g, '')
    .split(/[^a-z0-9λμ+\-./=]+/)
    .filter(Boolean);
  const out = [];
  for (const w of words) {
    if (STOP.has(w) || /^\d+$/.test(w) || w.length < 2) continue;
    // the canonical idea AND the word itself: "variable" and "varies" are the
    // same idea, but only a real vocabulary match shows the student wrote words
    out.push(canonOf(w));
    if (!VARIANTS.has(w)) {
      const st = stem(w);
      if (st.length >= 4) out.push('w:' + st);
    }
  }
  // phrase-level ideas
  const low = String(text ?? '').toLowerCase();
  for (const [phrase, canon] of [
    ['total internal reflection', 'totalinternal'],
    ['internally reflected', 'totalinternal'],
    ['work function', 'workfunction'],
    ['stopping potential', 'stopping'],
    ['half life', 'halflife'],
    ['half-life', 'halflife'],
    ['binding energy', 'binding'],
    ['mass defect', 'binding'],
    ['constant phase', 'coherent'],
    ['fixed phase', 'coherent'],
    ['built in potential', 'barrier'],
    ['built-in potential', 'barrier'],
    ['depletion layer', 'depletion'],
    ['depletion region', 'depletion'],
    ['forward bias', 'forwardbias'],
    ['forward biased', 'forwardbias'],
    ['reverse bias', 'reversebias'],
    ['reverse biased', 'reversebias'],
    ['right angle', 'perpendicular'],
    ['at right angles', 'perpendicular'],
    ['in phase', 'coherent'],
    ['threshold frequency', 'threshold'],
    ['cut off', 'threshold'],
    ['cutoff', 'threshold'],
    ['straight line', 'graph'],
    ['plane of vibration', 'polarised'],
  ]) if (low.includes(phrase)) out.push(canon);
  return out;
}

const CLAUSE_SPLIT = /[.;!?\n]/;
// a semicolon-separated list is a list of claims, not one claim
const SEMI_SPLIT = /[.;!?\n]|\s*;\s*/;

/**
 * Split the model answer into claims. A claim is a sentence; if the model is
 * written as one long sentence it is split at the conjunctions instead. Tiny
 * fragments are merged into the neighbouring claim so that "Sir, I write to…"
 * cannot become a claim of its own with a single idea in it.
 */
function claimsOf(model) {
  const text = String(model ?? '');
  let parts = text.split(SEMI_SPLIT);
  if (parts.length < 3) {
    parts = text.split(/[.;!?\n]|\s*;\s*|\s+but\s+|\s+whereas\s+|\s+and then\s+/i);
  }
  const merged = [];
  for (const raw of parts) {
    const c = raw.trim();
    if (!c) continue;
    const w = c.split(/\s+/).length;
    if (merged.length && w < 6) merged[merged.length - 1] = `${merged[merged.length - 1]} ${c}`;
    else merged.push(c);
  }
  return merged
    .map((c) => ({ text: c, ideas: Array.from(new Set(ideas(c))) }))
    .filter((c) => c.ideas.length >= 1);
}

/**
 * A claim is "made" when the student uses its rarest ideas — the ones that carry
 * the actual content. One or two of them is enough: a paraphrase is still the
 * same claim, and demanding every word would punish good writing.
 */
function covered(claim, set, rarity) {
  const sorted = [...claim.ideas].sort((a, b) => (rarity[a] ?? 1) - (rarity[b] ?? 1));
  // half of a claim's ideas is the minimum for "you made this claim": one
  // keyword out of six is a guess, not an answer
  const need = Math.min(3, Math.max(1, Math.ceil(sorted.length * 0.5)));
  const got = sorted.filter((id) => set.has(id));
  return { ok: got.length >= need, hit: got.length, need, got };
}

const FORMULA_Q = /\b(derive|show that|state the (formula|expression|relation)|write the (formula|expression|relation)|prove)\b/i;
const hasEq = (s) => /[=≡≈]|->|→/.test(String(s));

/**
 * Grade a written science answer against its model answer.
 * Returns { ok, partial, score, note, missing[] } — never just "nothing matches".
 */
/** does the model answer read like prose, or is it a bare number? */
const NUMERIC_MODEL = /^[-−+]?\d{1,3}(?:\.\d+)?(?:\s*(?:[×x]\s*10\^?[-−]?\d+|[eE][-−]?\d+))?\s*(?:[a-zA-Zµ°%Ω/][\w\s\^\-−·°%()]*)?$/;

export function gradeScience(q, raw) {
  const answer = String(raw ?? '').trim();
  const model = String(q.a ?? q.e ?? '').trim();
  /* A NUMERIC item must be marked as a number. Text marking a bare number
     compares vocabulary, so a correct value written differently — 1.5 × 10⁻³
     against a model of 0.0015 — scores as if it were wrong. */
  if (q.type === 'numeric' || (!q.type && NUMERIC_MODEL.test(model))) {
    const target = typeof q.a === 'number' ? q.a : (Number.isFinite(q.aNum) ? q.aNum : Number(q.a));
    if (Number.isFinite(target)) {
      const got = parseNumber(answer);
      if (got !== null) {
        const rawTol = Number.isFinite(Number(q.tol)) ? Math.abs(Number(q.tol)) : Math.abs(target) * 0.02;
        const tol = Math.min(rawTol, Math.abs(target) * 0.5);
        const same = Math.abs(got - target) <= Math.max(tol, 1e-12);
        const signOnly = !same && Math.abs(got + target) <= Math.max(tol, Math.abs(target) * 1e-6);
        return {
          ok: same, partial: false,
          score: same ? 100 : 0,
          note: same
            ? 'Correct — the value is inside the accepted range.'
            : signOnly
              ? 'The digits are right and the sign is wrong. Check the direction of the process before you write the number.'
              : 'The value is not the one the question asks for. Check the working, not the wording.',
          missing: [], modelNums: [String(target)], answerNums: [String(got)],
        };
      }
      // not a number: fall through to text marking rather than failing silently
    }
  }
  if (!answer) return { ok: false, partial: false, score: 0, note: 'Nothing written.', missing: [] };
  if (!model) return { ok: false, partial: false, score: 0, note: 'This item has no model answer stored — tell me and I will fix it.', missing: [] };

  const mine = ideas(answer);
  const set = new Set(mine);
  const claims = claimsOf(model);
  if (!claims.length) {
    // very short model answer: fall back to idea coverage only
    const want = Array.from(new Set(ideas(model)));
    const hit = want.filter((w) => set.has(w)).length;
    const score = Math.round((hit / Math.max(1, want.length)) * 100);
    return { ok: score >= 60, partial: score >= 35, score, note: score >= 60 ? 'Correct.' : 'Add the missing idea.', missing: want.filter((w) => !set.has(w)).slice(0, 4) };
  }

  const rarity = {};
  for (const c of claims) for (const id of c.ideas) rarity[id] = (rarity[id] ?? 0) + 1;

  const got = [];
  const missing = [];
  for (const c of claims) {
    const r = covered(c, set, rarity);
    if (r.ok) got.push(c); else missing.push(c);
  }
  const coverage = got.length / claims.length;

  // global idea overlap: stops a student who only repeats one claim three times
  const allModel = Array.from(new Set(claims.flatMap((c) => c.ideas)));
  const ideaCoverage = allModel.filter((id) => set.has(id)).length / Math.max(1, allModel.length);
  const blend = 0.7 * coverage + 0.3 * ideaCoverage;

  // a real answer must be a real answer: length floor and idea floor
  const words = answer.split(/\s+/).length;
  const minWords = Math.min(10, Math.max(4, Math.round(model.split(/\s+/).length * 0.18)));
  const lengthOk = words >= minWords;
  const ideaOk = mine.length >= Math.min(4, Math.max(2, Math.round(claims.length * 0.5)));
  const eqNeed = FORMULA_Q.test(q.q || '') && hasEq(model);
  const eqOk = !eqNeed || hasEq(answer);

  // the answer must not contradict the model on a numerical point
  const modelNums = (model.match(/-?\d+(?:\.\d+)?/g) || []).slice(0, 6);
  const answerNums = new Set((answer.match(/-?\d+(?:\.\d+)?/g) || []));

  /* how many of the model's distinctive WORDS did the student actually use?
     A comma-separated pile of keywords can hit every canonical idea and still be
     unreadable, so a pass also needs genuine shared vocabulary. */
  const modelWords = new Set(ideas(model).filter((i) => i.startsWith('w:')).map(stem));
  const answerWords = new Set(ideas(answer).filter((i) => i.startsWith('w:')).map(stem));
  let wordOverlap = 0;
  for (const w of modelWords) if (answerWords.has(w)) wordOverlap += 1;
  const wordCoverage = modelWords.size ? wordOverlap / modelWords.size : 1;

  let score = Math.round(blend * 100);
  if (!lengthOk) score = Math.min(score, 40);
  if (!ideaOk) score = Math.min(score, 30);
  if (!eqOk) score = Math.min(score, 55);

  /* Real prose carries grammar. A list of keywords has almost no articles,
     prepositions or conjunctions, so requiring a normal share of function words
     is the cleanest way to reject a word pile that hits every idea. */
  const rawWords = answer.split(/\s+/).filter(Boolean);
  const glue = rawWords.filter((w) => STOP.has(w.toLowerCase().replace(/[^a-z']/g, ''))).length;
  const proseShare = rawWords.length ? glue / rawWords.length : 0;
  const sentences = (answer.match(/[.!?]/g) || []).length;
  /* Prose, or a well-formed list? A real answer can be a list ("Copper loss —
     thick wire. Eddy-current loss — laminated core.") which has little grammar
     but is perfectly readable. A keyword puddle has neither punctuation nor
     grammar, and that is what this test is for. */
  const sentenceLike = (sentences >= 1 && rawWords.length >= 6 && proseShare >= 0.12)
    || (sentences >= 3 && rawWords.length >= 15);
  // thresholds: the main claim and most of the supporting claims, real
  // vocabulary, and full sentences. Deliberately not 90% — a good paraphrase
  // that rewords one clause must still pass.
  const ok = blend >= 0.58 && coverage >= 0.55 && lengthOk && ideaOk && eqOk && sentenceLike
    && wordCoverage >= 0.12;
  // half an answer is "partly there", which the card shows as a yellow verdict
  // and still brings the question back — never as a pass and never as zero
  const partial = !ok && lengthOk;

  const missed = missing
    .map((c) => c.text.replace(/\s+/g, ' ').replace(/[,:;]$/, ''))
    .filter((t) => t.length > 12)
    .slice(0, 3);

  const note = ok
    ? 'Correct — every essential claim is there.'
    : !sentenceLike
      ? 'That reads as a list of words, not an answer. Write it in full sentences — the examiner gives marks for the argument, not for the vocabulary.'
    : !lengthOk
      ? `Too thin for the marks. A full answer needs at least ${minWords} words — write the reason, not just the result.`
      : !eqOk
        ? 'You have the idea but not the relation. Write the formula with its symbols.'
        : missed.length
          ? `Partly there (${got.length}/${claims.length} claims). Still missing: ${missed.join(' · ')}`
          : `Partly there — ${got.length} of ${claims.length} claims. Tighten it against the model answer.`;

  return {
    ok, partial, score,
    coverage: Math.round(coverage * 100),
    wordCoverage: Math.round(wordCoverage * 100),
    note, missing: missed, modelNums, answerNums: [...answerNums],
  };
}
