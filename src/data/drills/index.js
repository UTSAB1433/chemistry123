// ============ the drill library: every formula × several distinct question formats ============
/**
 * Rounds 1–3 gave every formula ONE generator: same sentence, new numbers.
 * That is practice in arithmetic, not in chemistry. This library gives each
 * formula a set of genuinely different question FORMATS — direct substitution,
 * rearranging for a different unknown, a two- or three-step calculation,
 * ranking/comparison, and a "why" reasoning question — and mastery is
 * tracked per format, so a learner cannot tick a formula off by nailing only
 * the easiest shape of question.
 *
 * Every template returns:
 *   { fmt, q, a, unit, tol, steps: [..], check }    (check optional)
 */
import { CORE_INSIGHT } from './_helpers.js';
import { looksLikeFormula } from '../../engine/textgrade.js';
import solutions from './solutions.js';
import electro from './electro.js';
import organic from './organic.js';
import extra from './extra.js';
import extra2 from './extra2.js';
import extra3 from './extra3.js';
import theory, { WIDE_INSIGHT } from './theory.js';

const MERGED = {};
for (const src of [solutions, electro, organic, extra, extra2, extra3, theory]) {
  for (const [id, list] of Object.entries(src)) {
    MERGED[id] = (MERGED[id] || []).concat(list);
  }
}
export const RECIPES = MERGED;

/** human labels for the five formats */
export const FORMAT_LABEL = {
  direct: 'Direct',
  inverse: 'Rearranged',
  'multi-step': 'Multi-step',
  compare: 'Compare / rank',
  reasoning: 'Explain why',
};

/** How many correct answers in a row clear one format. */
export const FORMAT_TARGET = 2;

/** A formula is mastered only when every one of its formats is cleared. */
export const FORMATS = ['direct', 'inverse', 'multi-step', 'compare', 'reasoning'];

/** template list for a formula — always at least one, never empty */
export function templatesFor(formulaId) {
  return RECIPES[formulaId] || [];
}

const _fmtCache = new Map();
/** the distinct format names a formula actually offers, in canonical order */
export function formatsFor(formulaId) {
  if (_fmtCache.has(formulaId)) return _fmtCache.get(formulaId);
  const seen = [];
  // `fmt` is a fixed string on each template, so one probe draw per template
  // is enough to enumerate the formats; the result is cached.
  templatesFor(formulaId).forEach((t) => {
    let f = null;
    try { f = t().fmt; } catch { return; }
    if (f && !seen.includes(f)) seen.push(f);
  });
  const out = FORMATS.filter((f) => seen.includes(f));
  _fmtCache.set(formulaId, out);
  return out;
}

/** the last questions handed out, so the same sentence never appears twice running */
const _recent = new Map();

/** draw a question from a formula, optionally restricted to one format */
export function drawFor(formulaId, fmt) {
  const list = templatesFor(formulaId);
  if (!list.length) return null;
  const pool = fmt ? list.filter((t) => { try { return t().fmt === fmt; } catch { return false; } }) : list;
  const use = pool.length ? pool : list;
  const history = _recent.get(formulaId) || [];
  let fallback = null;
  for (let i = 0; i < 14; i += 1) {
    const t = use[Math.floor(Math.random() * use.length)];
    try {
      const r = t();
      if (!r || !r.q || r.a === undefined) continue;
      if (typeof r.a === 'number' && !Number.isFinite(r.a)) continue;
      /* every question carries the reasoning behind it, from the formula's own
         teaching note, so the feedback can explain WHY and not just repeat the
         answer. Shown only after grading. */
      if (!r.insight) {
        const core = CORE_INSIGHT[formulaId] || WIDE_INSIGHT[formulaId];
        if (core) r.insight = typeof core === 'function' ? core(r) : String(core);
      }
      /* When the model answer is itself a chemical formula, the question is
         asking for that molecule: grade the structure, not any key word that
         happens to appear in the worked solution. This is what let C2H5CHO be
         marked correct for acetone. A template may opt out with strict: false. */
      if (r.strict === undefined) r.strict = typeof r.a === 'string' && looksLikeFormula(r.a);
      fallback = r;
      // a fixed-wording question (a ranking or a "why") must not come straight
      // back — try again for a shape the learner has not just seen
      if (history.includes(r.q)) continue;
      history.push(r.q);
      if (history.length > 24) history.shift();
      _recent.set(formulaId, history);
      return r;
    } catch { /* redraw */ }
  }
  return fallback;
}

export const RECIPE_COUNT = Object.keys(RECIPES).length;
export const TEMPLATE_COUNT = Object.values(RECIPES).reduce((n, a) => n + a.length, 0);
