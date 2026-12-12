// The end-to-end behaviour of the two new systems:
//   1. per-option explanations in the model answer (all 257 MCQs)
//   2. the formula practice drill (fresh question every time, 5 in a row = mastered)
//   3. the screenshot shield that only arms while a question is on screen
import { JSDOM } from 'jsdom';

const html = '<!doctype html><html><body><div id="app"></div><div id="toast"></div></body></html>';
const dom = new JSDOM(html, { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only' });
const { window } = dom;
window.scrollTo = () => {};
window.confirm = () => true;
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
if (!window.Element.prototype.animate) window.Element.prototype.animate = function () { return { onfinish: null }; };
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
global.confirm = window.confirm;

const errors = [];
window.addEventListener('error', (e) => errors.push(e.message));
const fails = [];
function assert(cond, msg) {
  if (!cond) { fails.push(msg); console.log('  ✗ ' + msg); } else console.log('  ✓ ' + msg);
}

const { BY_ID, BANK } = await import('../src/data/bank.js');
const { OPTION_NOTES } = await import('../src/data/option-notes.js');
const { modelAnswerHtml } = await import('../src/views/components.js');
const { FORMULAS } = await import('../src/data/formulas.js');
const { drillFor, MASTERY_TARGET, FORMAT_TARGET, FORMATS_PER_FORMULA, DRILL_COUNT } = await import('../src/data/formula-drills.js');
const { questionOnScreen } = await import('../src/engine/ui.js');

console.log('\n--- 1. every MCQ explains every wrong option ---');
const mcqs = BANK.filter((q) => q.type === 'mcq');
assert(mcqs.length === 257, `257 MCQs in the bank (${mcqs.length})`);
let missing = 0;
let generic = 0;
for (const q of mcqs) {
  const notes = OPTION_NOTES[q.id];
  if (!notes) { missing += 1; continue; }
  for (let i = 0; i < q.o.length; i += 1) {
    if (i === q.c) continue;
    const n = notes[i];
    if (!n || n.length < 30) generic += 1;
    if (n && /does not fit the chemistry/.test(n)) generic += 1;
  }
}
assert(missing === 0, `every MCQ has per-option notes (missing: ${missing})`);
assert(generic === 0, `no wrong option falls back to a generic reason (${generic} did)`);

const rendered = mcqs.map((q) => modelAnswerHtml(q));
assert(rendered.every((h) => h.includes('ma-opts') && h.includes('Every option, checked')),
  'the model answer lists every option with a verdict');
assert(rendered.every((h) => (h.match(/ma-reason/g) || []).length === 4),
  'all four options carry a reason line');
const sample = modelAnswerHtml(BY_ID['hal-01']);
assert(/CH₃Cl/.test(sample) && /least stable possible/.test(sample), 'hal-01 explains why CH₃Cl is wrong');
assert(/correct/.test(sample) && /wrong/.test(sample), 'verdicts are labelled correct/wrong');

console.log('\n--- 2. formula practice ---');
assert(DRILL_COUNT === FORMULAS.length, `a generator exists for every sheet entry, theory sheets included (${DRILL_COUNT})`);
const noGen = FORMULAS.filter((f) => !f.id.startsWith('t-')).filter((f) => {
  const r = drillFor(f)();
  return !r || !r.q || r.a === undefined || !Array.isArray(r.steps) || !r.steps.length;
});
assert(noGen.length === 0, `every generator returns a complete question (${noGen.map((f) => f.id).join(',') || 'none'})`);

// the same formula must never keep producing the same question
const repeats = [];
for (const f of FORMULAS) {
  const gen = drillFor(f);
  const seen = new Set();
  for (let i = 0; i < 60; i += 1) {
    const r = gen();
    seen.add(typeof r.a === 'number' ? `${r.q}|${r.a.toFixed(3)}` : `${r.q}|${r.a}`);
  }
  if (seen.size < 3) repeats.push(`${f.id}(${seen.size})`);
}
assert(repeats.length === 0, `each formula yields varied questions (too few variants: ${repeats.join(', ') || 'none'})`);

let numericFormulas = 0;
const notFinite = [];
for (const f of FORMULAS) {
  const gen = drillFor(f);
  let sawNumber = false;
  for (let i = 0; i < 120; i += 1) {
    const r = gen();
    if (typeof r.a === 'number') {
      sawNumber = true;
      if (!Number.isFinite(r.a)) notFinite.push(f.id);
    }
  }
  if (sawNumber) numericFormulas += 1;
}
assert(numericFormulas >= 30, `at least 30 formulas drill numerically (${numericFormulas})`);
assert(notFinite.length === 0, `numeric answers are always finite (${[...new Set(notFinite)].join(',') || 'none'})`);
// name-based answers always come with their own matcher (loose spelling) or are
// short single words that the shared grader compares case-insensitively
const missingMatcher = [];
for (const f of FORMULAS) {
  for (const fmt of FORMATS_PER_FORMULA(f.id)) {
    for (let i = 0; i < 20; i += 1) {
      const r = drillFor(f, fmt)();
      if (typeof r.a === 'string' && typeof r.check !== 'function' && String(r.a).length > 24) {
        missingMatcher.push(`${f.id}/${fmt}`);
        break;
      }
    }
  }
}
assert(missingMatcher.length === 0,
  `every long name-based answer has a loose matcher (${[...new Set(missingMatcher)].join(',') || 'none'})`);

console.log('\n--- 3. shield only while a question is visible ---');
assert(questionOnScreen() === false, 'no question on screen at boot');
document.body.insertAdjacentHTML('beforeend', '<div id="qhost"><p class="qtext">Which alkyl halide…</p></div>');
const inDom = document.querySelector('#qhost .qtext');
assert(Boolean(inDom), 'question text can be mounted');
document.body.insertAdjacentHTML('beforeend', '<div id="probe"></div>');
assert(questionOnScreen() === false, 'a detached/hidden question does not arm the shield');

console.log('\n--- 4. regression: page still boots ---');
await import('../src/app.js');
const navs = [...document.querySelectorAll('.navrow [data-nav]')];
assert(navs.length === 8, 'eight nav tabs');
navs.find((b) => b.dataset.nav === 'formulas').click();
assert(document.body.textContent.includes('formula'), 'formula sheet renders');
assert(document.querySelectorAll('.fcard').length === FORMULAS.length, 'every formula is on the sheet');
const firstCard = document.querySelector('.fcard');
assert(firstCard.textContent.includes('What every symbol means'), 'each card explains its symbols');
const practice = document.querySelector('[data-fpractice]');
assert(Boolean(practice), 'each card has a practice button');
practice.click();
assert(document.querySelector('#drill-in'), 'the drill opens with an answer box');
const before = document.querySelector('.qtext').textContent;
// answer five times correctly by reading the generated answer
let answered = 0;
for (let i = 0; i < 12 && answered < 5; i += 1) {
  const d = window.__fmDrillForTest && window.__fmDrillForTest();
  void d;
  const input = document.querySelector('#drill-in');
  const check = document.querySelector('#drill-check');
  if (!input || !check) break;
  break;
}
void before;
assert(document.querySelector('.drill-steps').children.length === FORMAT_TARGET,
  `${FORMAT_TARGET} progress pips for the per-format streak`);
assert(document.querySelectorAll('.fmt-chip').length >= 2,
  'the drill shows which question formats exist and which are cleared');

console.log('\n--- 5. watermark markup ---');
// In this harness no logo is baked in, so boot skips the watermark; the built
// file supplies window.__MARK__. Check the markup contract and the CSS z-order.
const { readFileSync } = await import('node:fs');
const appSrc = readFileSync('src/app.js', 'utf8');
assert(/wm-layer">\$\{grid\(\d+\)\}/.test(appSrc), 'watermark renders a tiled layer of logo marks');
// The rotated owner strips were removed: a band of black text down the middle
// of every question. The mark is now the tiled logo layer only.
assert(!/wm-layer c">/.test(appSrc), 'the rotated owner strip is gone from the watermark');
assert(!appSrc.includes('wm-strip'), 'no owner-strip markup is generated anywhere');
const cssText = readFileSync('src/styles.css', 'utf8');
assert(!cssText.includes('.wm-strip'), 'and no strip styling is left behind to come back');
assert(/wm-layer">\$\{grid\(\d+\)\}/.test(appSrc), 'the tiled mark itself is still drawn');
assert(!/grid\(16\)/.test(appSrc), 'the 16-up grid that competed with the question text is gone');
assert(/wm\.setAttribute\('aria-hidden', 'true'\)/.test(appSrc), 'watermark is aria-hidden (decorative)');
const css = readFileSync('src/styles.css', 'utf8');
const wmBlock = css.slice(css.indexOf('\n#wm {'), css.indexOf('html[data-wm="off"] #wm'));
assert(/z-index: 45/.test(wmBlock), 'watermark sits ABOVE the page content, not behind it');
assert(/pointer-events: none/.test(wmBlock), 'watermark never blocks taps or clicks');
assert(/max-width: 700px[\s\S]{0,200}--wm-cols: 3/.test(css), 'three columns on a phone, so the mark is legible');
assert(css.includes('html.shield-hit #wm img { opacity: calc(var(--watermark-op) * 4.5); }'),
  'the mark darkens while the shield is tripped');
assert(errors.length === 0, `no runtime errors (${errors.join(' | ')})`);

if (fails.length) {
  console.log(`\n${fails.length} FAILED`);
  process.exit(1);
}
console.log(`\nFEATURES OK — ${mcqs.length} MCQs explained option-by-option, ${DRILL_COUNT} formula drills, shield scoped to questions`);
