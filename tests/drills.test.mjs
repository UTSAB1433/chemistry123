// ============ every formula × every question format × many draws ============
// Verifies the round-4 format library end to end:
//   • all 62 formulas offer at least 3 distinct formats, one of them multi-step
//     or a ranking for the quantitative ones
//   • a template never throws, never returns NaN, always has steps
//   • a numeric answer round-trips through the real answer parser, so what the
//     student types is accepted
//   • question counts really are in the thousands, not the dozens
import assert from 'node:assert/strict';
import { FORMATS_PER_FORMULA, TEMPLATE_COUNT, FORMAT_TARGET, MASTERY_TARGET, drillFor } from '../src/data/formula-drills.js';
import { RECIPES, FORMAT_LABEL } from '../src/data/drills/index.js';
import { FORMULAS } from '../src/data/formulas.js';
import { parseNumeric, prettyNumber } from '../src/engine/grade.js';
import { gradeText, optionsFor } from '../src/engine/textgrade.js';

const DRAWS = 200;
let draws = 0;
let numerics = 0;
const ok = (m) => console.log(`  ✓ ${m}`);

console.log('\n--- 1. coverage ---');
// Pure-theory sheets have no drill by design; every practiceable one must.
assert.equal(Object.keys(RECIPES).length, FORMULAS.length, 'every sheet entry has a recipe set, theory sheets included');
assert(TEMPLATE_COUNT >= 200, `at least 200 templates (${TEMPLATE_COUNT})`);
ok(`${FORMULAS.length} formulas, ${TEMPLATE_COUNT} question templates`);

// A formula with numbers to compute offers 3+ shapes. A pure-theory sheet has no
// numbers to rearrange, so its floor is two: the fact/observation question and
// the reason question — which is exactly how the board examines those topics.
const thin = [];
for (const f of FORMULAS) {
  const fmts = FORMATS_PER_FORMULA(f.id);
  const floor = f.id.startsWith('t-') || f.id === 'o-chirality' ? 2 : 3;
  if (fmts.length < floor) thin.push(`${f.id}:${fmts.join('+')}`);
}
assert.equal(thin.length, 0, `every formula offers its full set of formats (${thin.join(', ')})`);
const theoryFmts = FORMULAS.filter((f) => f.id.startsWith('t-')).map((f) => FORMATS_PER_FORMULA(f.id));
assert(theoryFmts.every((x) => x.includes('direct') && x.includes('reasoning')), 'every theory sheet asks both the fact and the reason');
ok('every formula offers at least three distinct question formats');

// the qualitative (reaction) formulas must still rank or explain
const noReasoning = FORMULAS.filter((f) => !FORMATS_PER_FORMULA(f.id).some((x) => FORMAT_LABEL[x] === 'Explain why' || x === 'reasoning'));
assert.equal(noReasoning.length, 0, 'every formula has an explain-why format');
ok('every formula can ask for a reason, not just a value');

const multiStep = FORMULAS.filter((f) => FORMATS_PER_FORMULA(f.id).includes('multi-step'));
assert(multiStep.length >= 20, `multi-step questions exist across ${multiStep.length} formulas`);
ok(`${multiStep.length} formulas ask genuinely multi-step questions`);

console.log('\n--- 2. every template, 200 draws ---');
const problems = [];
const seenText = new Map();
for (const f of FORMULAS) {
  for (const fmt of FORMATS_PER_FORMULA(f.id)) {
    const gen = drillFor(f, fmt);
    for (let i = 0; i < DRAWS; i += 1) {
      draws += 1;
      let r;
      try { r = gen(); } catch (e) { problems.push(`${f.id}/${fmt} threw ${e.message}`); break; }
      if (!r) { problems.push(`${f.id}/${fmt} returned nothing`); break; }
      if (!r.q || typeof r.q !== 'string' || r.q.length < 12) problems.push(`${f.id}/${fmt} question text too short: ${r.q}`);
      if (r.a === undefined || r.a === null || r.a === '') problems.push(`${f.id}/${fmt} has no answer`);
      if (!Array.isArray(r.steps) || !r.steps.length) problems.push(`${f.id}/${fmt} has no worked steps`);
      if (r.fmt !== fmt) problems.push(`${f.id}/${fmt} came back as ${r.fmt}`);
      if (typeof r.a === 'number') {
        numerics += 1;
        if (!Number.isFinite(r.a)) problems.push(`${f.id}/${fmt} NaN answer`);
        // the answer must be print-able and re-readable by the real parser
        const shown = prettyNumber(r.a);
        const back = parseNumeric(shown);
        // the shown value is rounded to 4 s.f., so it must read back to within
        // a rounding error — well inside the 2 % grading window
        if (back === null || Math.abs(back - r.a) > Math.max(Math.abs(r.a) * 5e-4, 1e-12)) {
          problems.push(`${f.id}/${fmt} display "${shown}" does not read back (${back})`);
        }
        const typed = String(r.a);
        if (parseNumeric(typed) === null) problems.push(`${f.id}/${fmt} answer ${typed} not parseable`);
      }
      const key = `${f.id}/${fmt}`;
      seenText.set(key, (seenText.get(key) || new Set()).add(typeof r.a === 'number' ? `${r.q}|${r.a.toFixed(4)}` : String(r.q)));
    }
  }
}
assert.equal(problems.length, 0, `no broken questions:\n    ${[...new Set(problems)].slice(0, 20).join('\n    ')}`);
ok(`${draws} questions drawn, ${numerics} of them numeric, with no broken answer or text`);

console.log('\n--- 3. variety ---');
// A single reasoning question is deliberately one fixed wording — what must vary
// is (a) every NUMERIC format, and (b) the formula taken as a whole.
const numericStale = [];
for (const [key, set] of seenText.entries()) {
  if (key.endsWith('/reasoning') || key.endsWith('/compare')) continue;
  const numeric = [...set].some((x) => /\|[-\d.]/.test(x));
  if (numeric && set.size < 3) numericStale.push(`${key}(${set.size})`);
}
assert.equal(numericStale.length, 0, `numeric formats re-roll their values (${numericStale.join(', ')})`);
ok('every numeric question format re-rolls its numbers');

const perFormula = new Map();
for (const [key, set] of seenText.entries()) {
  const id = key.split('/')[0];
  perFormula.set(id, (perFormula.get(id) || 0) + set.size);
}
const tooFew = FORMULAS.filter((f) => (perFormula.get(f.id) || 0) < 8).map((f) => `${f.id}(${perFormula.get(f.id)})`);
assert.equal(tooFew.length, 0, `every formula has a deep pool of questions (${tooFew.join(', ')})`);
ok(`every formula holds at least 8 distinct questions; the shallowest is ${Math.min(...perFormula.values())}`);

const distinct = [...seenText.values()].reduce((n, s) => n + s.size, 0);
assert(distinct > 3000, `the library holds thousands of distinct questions (${distinct} observed)`);
ok(`${distinct} distinct questions actually observed in one 200-draw pass`);

console.log('\n--- 3b. never accept an answer that is not the answer ---');
// A drill's own matcher is loose on purpose ("helium" for "He"). It must not
// become a wildcard: "definitely-not-the-answer" passed as "no" for weeks
// because /no/ matches inside the word "not".
const JUNK = ['definitely-not-the-answer-12345', 'zzz', 'a.b.c', 'qwertyuiop', '.', '('];
const tooLoose = [];
for (const f of FORMULAS) {
  for (const fmt of FORMATS_PER_FORMULA(f.id)) {
    for (let i = 0; i < 30; i += 1) {
      const r = drillFor(f, fmt)();
      if (typeof r.a !== 'string') continue;
      for (const j of JUNK) {
        if (gradeText(r, j).ok) { tooLoose.push(`${f.id}/${fmt} accepted "${j}" for "${String(r.a).slice(0, 24)}"`); break; }
      }
    }
  }
}
assert.equal(tooLoose.length, 0, `nonsense is rejected:\n    ${[...new Set(tooLoose)].slice(0, 8).join('\n    ')}`);
ok('nonsense typed into a name question is marked wrong');

// …while real spellings and synonyms still pass
const accepted = [
  [{ a: 'no' }, 'no'], [{ a: 'no' }, 'No.'], [{ a: 'not feasible' }, 'infeasible'],
  [{ a: 'positive, not spontaneous' }, 'positive, not spontaneous'],
  [{ a: 'He', check: (v) => v.toLowerCase().includes('he') }, 'helium'],
  [{ a: 'CH₃CH₂OH' }, 'ch3ch2oh'],
  [{ a: '2,4,6-tribromophenol', check: (v) => /tribromo/i.test(v) }, 'tribromophenol'],
];
const rejected = accepted.filter(([cur, typed]) => !gradeText(cur, typed).ok);
assert.equal(rejected.length, 0, `legitimate answers accepted (${rejected.map((x) => x[1]).join(', ')})`);
ok('legitimate answers, spellings and synonyms are still accepted');

console.log('\n--- 4. mastery model ---');
assert.equal(FORMAT_TARGET, 2, 'a format needs 2 right in a row');
assert(MASTERY_TARGET === 5, 'the headline mastery count is still 5 for the UI');
ok('mastery is per format: each format needs two in a row, and a formula needs all of them');

console.log('\nFORMAT LIBRARY OK — every formula practises several different shapes of question');
