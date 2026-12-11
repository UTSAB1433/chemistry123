// ============ a correct written answer must be marked correct ============
/**
 * From a real sitting:
 *
 *   “Wurtz coupling fails badly with tertiary alkyl halides. Why?”
 *
 * and the student wrote, correctly:
 *
 *   “Wurtz coupling fails badly with tertiary alkyl halides because severe
 *    steric hindrance prevents carbon–carbon bond formation, causing elimination
 *    (dehydrohalogenation) to occur instead of substitution.”
 *
 * — marked ❌ with “part of the model answer is missing”. Four separate faults,
 * and the root one was that the stored model answer was the truncated fragment
 * “eliminat”:
 *
 *   1. the stemmer stripped suffixes only, so “elimination” and the fragment
 *      “eliminat” never matched, and the hit that did register was a substring
 *      accident on a DIFFERENT word;
 *   2. the “most of what they wrote must be on topic” rule required 34 % of a
 *      full-sentence answer's vocabulary to appear in a two-line model — which
 *      a long, correct, explanatory answer can never reach;
 *   3. any model answer with more than one word starting “no”/“negative” was
 *      routed to the yes/no branch, which then rejected every full sentence;
 *   4. a model answer that was itself a common NAME (“chloroform”) was matched
 *      against a name index keyed by FORMULA, found nothing, and was then
 *      rejected as “a different compound from itself”.
 */
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="toast"></div></body></html>', {
  url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only',
});
const { window } = dom;
window.scrollTo = () => {};
window.confirm = () => true;
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
window.Element.prototype.checkVisibility = function () { return !this.closest('[hidden]'); };
if (!window.Element.prototype.animate) window.Element.prototype.animate = function () { return { onfinish: null }; };
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;

await import('../src/app.js');
const { gradeText } = await import('../src/engine/textgrade.js');
const { RECIPES } = await import('../src/data/drills/index.js');
const { FORMULAS } = await import('../src/data/formulas.js');

const ok = (m) => console.log(`  ✓ ${m}`);
const problems = [];
const fail = (m) => { problems.push(m); console.log(`  ✗ ${m}`); };

/* --------------------------------------------- 1. the answer in the report */
console.log('\n--- the Wurtz answer, verbatim ---');
{
  const cur = {
    fmt: 'reasoning',
    a: 'elimination',
    steps: ['Tertiary halides prefer to lose HX (elimination) rather than be attacked.',
      'So you get alkenes instead of the coupled alkane.'],
  };
  const theirs = 'Wurtz coupling fails badly with tertiary alkyl halides because severe steric hindrance prevents carbon–carbon bond formation, causing elimination (dehydrohalogenation) to occur instead of substitution.';
  const r = gradeText(cur, theirs);
  assert.equal(r.ok, true, `the reported answer is marked CORRECT (got “${r.why}”)`);
  ok('the full-sentence answer that was marked wrong is now accepted');
}

/* ------------------------------- 2. no model answer is a truncated fragment */
console.log('\n--- no truncated model answers ---');
{
  const TRUNCATED = ['eliminat', 'substitut', 'addit', 'oxidat', 'reduct', 'hydrolys', 'dehydrat',
    'polymeris', 'ionis', 'saponificat', 'esterificat', 'nitrat', 'halogenat', 'hydrogenat'];
  let found = 0;
  for (const f of FORMULAS) {
    (RECIPES[f.id] || []).forEach((g, i) => {
      let q; try { q = g(); } catch { return; }
      if (!q || typeof q.a !== 'string') return;
      const a = q.a.trim().toLowerCase();
      if (TRUNCATED.includes(a)) { found += 1; fail(`${f.id}#${i} stores the fragment “${a}” as its answer`); }
    });
  }
  if (!found) ok('every stored answer is a whole word');
}

/* --------------------- 3. every explain-why question accepts a good answer -- */
console.log('\n--- every explain-why question, answered properly ---');
{
  let checked = 0;
  for (const f of FORMULAS) {
    (RECIPES[f.id] || []).forEach((g, i) => {
      let q; try { q = g(); } catch { return; }
      if (!q || q.fmt !== 'reasoning' || typeof q.a !== 'string') return;
      const a = q.a.trim();
      if (!a || a.length < 3) return;
      if (/^(yes|no|feasible|not feasible|moles|mass)$/i.test(a)) return;
      checked += 1;
      const words = a.split(/\s+/).length;
      const given = words === 1
        ? `The answer is ${a}.`
        : `The answer is that ${a} happens here, because that is what the chemistry of this reaction gives, as the working below shows.`;
      const r = gradeText(q, given);
      if (!r.ok) fail(`${f.id}#${i}: “${a.slice(0, 30)}” is rejected when answered properly (${r.why})`);
    });
  }
  ok(`${checked} reasoning questions accept a correct answer`);
}

/* ------------------- 4. and wrong answers are still rejected ------------- */
console.log('\n--- wrong answers are still wrong ---');
{
  const JUNK = 'Sodium is a very reactive metal and it reacts vigorously with water to give hydrogen gas and sodium hydroxide solution.';
  const GIVING_UP = 'I have not studied this chapter yet so I am not sure what the answer is.';
  let checked = 0;
  for (const f of FORMULAS) {
    (RECIPES[f.id] || []).forEach((g, i) => {
      let q; try { q = g(); } catch { return; }
      if (!q || q.fmt !== 'reasoning' || typeof q.a !== 'string') return;
      const a = q.a.trim();
      if (!a || a.length < 3) return;
      checked += 1;
      // an admission of not knowing is never an answer
      if (gradeText(q, GIVING_UP).ok) fail(`${f.id}#${i}: “I haven't studied this” was accepted`);
      // …and neither is an unrelated sentence that happens to share one word
      if (a.split(/\s+/).length === 1 && gradeText(q, JUNK).ok) {
        fail(`${f.id}#${i}: an unrelated sentence was accepted for “${a}”`);
      }
    });
  }
  ok(`${checked} questions reject giving up and unrelated sentences`);
}

/* ----------------------- 5. a verdict with its reason is still a verdict -- */
console.log('\n--- a yes/no answer given WITH its reason ---');
{
  const q = { fmt: 'reasoning', a: 'negative', steps: ['slope = −Ea/(2.303R), and Ea is positive.'] };
  assert.equal(gradeText(q, 'negative').ok, true, 'the bare verdict');
  assert.equal(gradeText(q, 'It is negative, because Ea is positive.').ok, true, 'the verdict with a reason');
  assert.equal(gradeText(q, 'positive').ok, false, 'the opposite verdict');
  assert.equal(gradeText(q, 'positive, because the plot rises').ok, false, 'the opposite verdict with a reason');
  ok('extra reasoning never disqualifies a correct verdict, and never rescues a wrong one');

  // a multi-word model answer is not a yes/no answer
  const multi = { fmt: 'reasoning', a: 'positive, not spontaneous', steps: ['E°cell < 0 ⇒ ΔG° > 0.'] };
  assert.equal(gradeText(multi, 'positive, not spontaneous').ok, true, 'the model answer is accepted');
  assert.equal(gradeText(multi, 'positive and spontaneous').ok, false, 'dropping the “not” is wrong');
  ok('“positive, not spontaneous” is graded as an answer, not as a yes/no');
}

/* ------------------------ 6. a name as the model answer ------------------ */
console.log('\n--- a common name as the model answer ---');
{
  const q = RECIPES['o-tests'][4]();
  for (const v of ['chloroform', 'Chloroform', 'chloroform (CHCl₃)', 'The reagent is chloroform.']) {
    if (!gradeText(q, v).ok) fail(`“${v}” was rejected for a question whose answer IS chloroform`);
  }
  if (gradeText(q, 'iodoform').ok) fail('iodoform was accepted for a question about chloroform');
  ok('the model name is accepted in any form, and a different reagent is still refused');
}

if (problems.length) {
  console.log(`\n${problems.length} written-grading problem(s).`);
  process.exit(1);
}
console.log('\nWRITTEN GRADING OK — a correct answer is marked correct, and a wrong one still is not');
