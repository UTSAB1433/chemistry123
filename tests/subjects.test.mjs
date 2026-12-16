// ============ every subject: banks complete, screens render, grading honest ============
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="toast"></div><div id="watermark"></div></body></html>',
  { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only' });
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
const log = (...a) => console.log(...a);
const fail = (m) => { errors.push(m); log('  ✗ ' + m); };
const ok = (m) => log('  ✓ ' + m);
const A = (c, m) => (c ? ok(m) : fail(m));

/* ---------------- 1. the data itself, before any DOM ---------------- */
const [{ PHY_QUESTIONS }, { MATH_QUESTIONS }, { ENG1_QUESTIONS, ENG2_QUESTIONS }] = await Promise.all([
  import('../src/data/physics/bank.js'),
  import('../src/data/maths/bank.js'),
  import('../src/data/english/bank.js'),
]);
const { gradeScience } = await import('../src/engine/scitext.js');
const { gradeMath } = await import('../src/engine/mathexpr.js');
const { grade } = await import('../src/engine/grade.js');
const { STORY_IDEAS } = await import('../src/data/english/story-ideas.js');

log('\n--- banks ---');
const ALL = [
  ['physics', PHY_QUESTIONS], ['maths', MATH_QUESTIONS],
  ['english 1', ENG1_QUESTIONS], ['english 2', ENG2_QUESTIONS],
];
for (const [name, list] of ALL) {
  A(list.length >= 25, `${name}: ${list.length} questions`);
  A(list.every((q) => q.q && q.t && q.unit && q.e), `${name}: every item has a question, a title, a unit and a worked answer`);
  A(list.every((q) => q.type !== 'mcq' || (Array.isArray(q.o) && q.o.length >= 3 && q.c >= 0 && q.c < q.o.length)), `${name}: every MCQ has a valid answer index`);
  A(list.every((q) => q.type !== 'numeric' || typeof q.a === 'number'), `${name}: every numerical has a numeric answer`);
  A(list.every((q) => q.why || q.subject === 'math'), `${name}: every written item says which idea it tests`);
  const ids = list.map((q) => q.id);
  A(new Set(ids).size === ids.length, `${name}: ids are unique`);
}
A(STORY_IDEAS.length >= 60, `story library: ${STORY_IDEAS.length} ideas`);
A(STORY_IDEAS.every((s) => s.title && s.spark && s.want && s.turn && s.ending && s.genre), 'every story idea has all five fields');

log('\n--- own answers grade correct ---');
let selfFail = 0;
for (const q of [...PHY_QUESTIONS, ...ENG1_QUESTIONS, ...ENG2_QUESTIONS]) {
  if (q.type !== 'text') continue;
  if (!gradeScience(q, q.a).ok) { selfFail += 1; fail(`model answer rejected: ${q.id}`); }
}
for (const q of MATH_QUESTIONS) {
  if (q.type === 'numeric' && !grade(q, String(q.a)).ok) { selfFail += 1; fail(`numerical rejected: ${q.id}`); }
  if (q.type === 'text' && q.expr && !gradeMath(q, q.a).ok) { selfFail += 1; fail(`expression rejected: ${q.id}`); }
}
A(selfFail === 0, 'every model answer and every numerical grades itself correct');

log('\n--- nonsense is rejected ---');
let leaks = 0;
const junk = ['I do not know this one at all.', 'It is a very good poem about nature and life.', 'The answer is yes because it happens.'];
for (const q of [...PHY_QUESTIONS, ...ENG1_QUESTIONS, ...ENG2_QUESTIONS]) {
  if (q.type !== 'text') continue;
  for (const j of junk) if (gradeScience(q, j).ok) { leaks += 1; fail(`junk accepted for ${q.id}`); }
}
A(leaks === 0, 'no written question accepts a filler answer');

log('\n--- equivalent maths answers are accepted, wrong ones are not ---');
const same = [['x^2-1', '(x+1)(x-1)'], ['x^2-1', 'x² − 1'], ['2x+3', '2*x+3'], ['e^x', 'exp(x)'],
  ['tan^-1(x)', 'atan(x)'], ['x^2/2', '0.5x^2'], ['-x/y', '-x/y'], ['1/(x+1)', '(x+1)^-1'],
  ['2x*e^x + x^2*e^x', 'xe^x(2+x)']];
const diff = [['x^2-1', 'x^2+1'], ['-x/y', 'x/y'], ['x^2-1', 'x-1'], ['2x*e^x + x^2*e^x', '2x*e^x']];
const { sameExpr } = await import('../src/engine/mathexpr.js');
A(same.every(([a, b]) => sameExpr(a, b).ok), `${same.length} different layouts of the same answer all accepted`);
A(diff.every(([a, b]) => !sameExpr(a, b).ok), `${diff.length} genuinely different answers all rejected`);

/* ---------------- 2. the screens ---------------- */
log('\n--- screens ---');
await import('../src/app.js');
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

for (const id of ['phy', 'math', 'eng1', 'eng2']) {
  const pill = $(`[data-subj="${id}"]`);
  A(!!pill, `${id}: subject pill present`);
  if (!pill) continue;
  pill.click();
  A($('#view').textContent.trim().length > 200, `${id}: hub renders`);
  const navs = $$('.navrow [data-nav]');
  A(navs.length >= 3, `${id}: ${navs.length} nav items`);
  for (const n of navs) {
    n.click();
    A($('#view').textContent.trim().length > 40, `${id}: route ${n.dataset.nav} renders`);
  }
}

log('\n--- every chapter opens ---');
for (const id of ['math', 'eng2']) {
  $(`[data-subj="${id}"]`).click();
  const prac = $$('.navrow [data-nav]').find((n) => /practice/.test(n.dataset.nav));
  prac.click();
  const cards = $$('[data-p="sub-unit"]').filter((c) => c.classList.contains('unit-card'));
  A(cards.length >= 12, `${id}: ${cards.length} chapter cards`);
  for (const c of cards) {
    c.click();
    if ($('#view').textContent.trim().length < 200) fail(`${id}: chapter ${c.dataset.unit} is empty`);
    prac.click();
  }
  ok(`${id}: all ${cards.length} chapters open`);
}

log('\n--- maths follows the M.L. Aggarwal contents page ---');
const tick = () => new Promise((r) => setTimeout(r, 30));
$('[data-subj="math"]').click();
await tick();
$$('.navrow [data-nav]').find((n) => /practice/.test(n.dataset.nav)).click();
for (let i = 0; i < 20 && !$$('.unit-group-head').length; i++) await tick();
const heads = $$('.unit-group-head').map((h) => h.textContent.replace(/\s+/g, ' ').trim());
const iscUnits = ['Relations and Functions', 'Algebra', 'Calculus', 'Vector Algebra',
  'Three Dimensional Geometry', 'Linear Programming', 'Probability'];
A(heads.length === iscUnits.length, `math: ${heads.length} unit headings, one per ISC unit`);
iscUnits.forEach((name, i) => A(heads[i].startsWith(`Unit ${i + 1} ${name}`), `math: "Unit ${i + 1} ${name}"`));
const { MATH_UNITS, MATH_UNIT_GROUPS } = await import('../src/data/maths/units.js');
A(MATH_UNITS.length === 13, `math: ${MATH_UNITS.length} chapters, the book's own 13`);
A(MATH_UNITS.map((u) => u.no).join(',') === Array.from({ length: 13 }, (_, i) => i + 1).join(','),
  'math: chapters numbered 1..13 straight through, the way the book numbers them');
const names = ['Relations and Functions', 'Inverse Trigonometric Functions', 'Matrices', 'Determinants',
  'Continuity and Differentiability', 'Applications of Derivatives', 'Integrals',
  'Applications of Integrals', 'Differential Equations', 'Vector Algebra',
  'Three Dimensional Geometry', 'Linear Programming', 'Probability'];
A(MATH_UNITS.map((u) => u.name).join('|') === names.join('|'), 'math: chapter names are M.L. Aggarwal\'s exactly');
A(MATH_UNIT_GROUPS.reduce((a, g) => a + g.marks, 0) === 80, 'math: ISC units add up to the 80-mark paper');
const hubText = $('#view').textContent;
A($$('.unit-group-head').length === MATH_UNIT_GROUPS.length, 'math: every unit heading is drawn on the hub');
A(!/NCERT|Nootan|CBSE/i.test(hubText), 'math: no other textbook is referenced on the hub');

log('\n--- maths exercises and worked solutions ---');
const { MATH_EXERCISES, SN_DEY_CHAPTERS } = await import('../src/data/maths/exercises.js');
const { solvedForUnit, SOLVED_TOTAL } = await import('../src/data/maths/solved/index.js');
const unitIds = new Set(MATH_UNITS.map((u) => u.id));
A(MATH_EXERCISES.every((e) => unitIds.has(e.unit)), 'exercises: every exercise belongs to a live chapter');
A(SN_DEY_CHAPTERS.every((c) => unitIds.has(c.unit)), 'S.N. Dey: every chapter belongs to a live chapter');
A(MATH_EXERCISES.every((e) => e.exercises.every((x) => /^https:\/\/icsesolutions\.com\//.test(x.url))),
  'exercises: every M.L. Aggarwal link points at the solution site');
A(SN_DEY_CHAPTERS.every((c) => !c.url || /^https:\/\/anushilan\.com\//.test(c.url)),
  'S.N. Dey: every link points at the solution site');
A(SN_DEY_CHAPTERS.every((c) => !/[\u0980-\u09FF]/.test(c.title)), 'S.N. Dey: every title is in English, not Bengali');
const mlTotal = MATH_EXERCISES.reduce((a, e) => a + e.count, 0);
A(mlTotal === 130, `exercises: ${mlTotal} exercise pages indexed from M.L. Aggarwal`);
for (const u of MATH_UNITS) {
  const list = solvedForUnit(u.id);
  if (!list.length) continue;
  A(list.every((s2) => s2.q && s2.steps.length >= 3 && s2.ans && s2.why),
    `solved: every ${u.name} solution has a question, 3+ steps, an answer and a reason`);
  A(list.every((s2) => !/[\u0980-\u09FF]/.test(s2.q + s2.ans + s2.steps.join(' '))), `solved: ${u.name} is in English only`);
}
A(SOLVED_TOTAL >= 134, `solved: ${SOLVED_TOTAL} questions worked out so far`);
A(MATH_UNITS.every((u) => solvedForUnit(u.id).length > 0), 'solved: every one of the 13 chapters has worked solutions');
const allSolved = MATH_UNITS.flatMap((u) => solvedForUnit(u.id));
A(new Set(allSolved.map((s2) => s2.id)).size === allSolved.length, 'solved: no solution is listed twice');
$('[data-subj="math"]').click();
await tick();
$$('.navrow [data-nav]').find((n) => /practice/.test(n.dataset.nav)).click();
for (let i = 0; i < 20 && !$$('.unit-card').length; i++) await tick();
$$('.unit-card').find((c) => c.dataset.unit === 'm-relations').click();
await tick(); await tick();
A($$('#view details').length >= 8, 'chapter page: worked solutions are rendered');
A($$('#view a[href*="icsesolutions.com"]').length >= 8, 'chapter page: the exercise index is rendered');

log('\n--- physics tools actually redraw ---');
$('[data-subj="phy"]').click();
$$('.navrow [data-nav]').find((n) => n.dataset.nav === 'phy-tools').click();
const tools = $$('.tool');
A(tools.length === 8, `${tools.length} interactive tools mounted`);
A($$('.tool-svg').length === 8, 'every tool drew an SVG');
const rng = $('.tool input[type=range]');
rng.value = String(Number(rng.max) - Number(rng.step));
rng.dispatchEvent(new window.Event('input', { bubbles: true }));
A($$('.tool-svg').length === 8, 'dragging a slider redraws without crashing');
A($('.tool-read') && $('.tool-read').textContent.length > 30, 'each tool prints a numeric readout');

log('\n--- the story library filters ---');
$('[data-subj="eng1"]').click();
$$('.navrow [data-nav]').find((n) => n.dataset.nav === 'eng1-stories').click();
const allCards = $$('.card').length;
const genreBtns = $$('[data-story-genre]');
A(allCards >= 60, `${allCards} story cards on the library`);
genreBtns[2].click();
const filtered = $$('.card').length;
A(filtered > 0 && filtered < allCards, `genre filter narrows the library to ${filtered}`);

log('\n--- chemistry is untouched ---');
$('[data-subj="chem"]').click();
$$('.navrow [data-nav]').find((n) => n.dataset.nav === 'practice').click();
A($$('[data-act="open-unit"]').length === 10, 'chemistry still lists its ten chapters');

log('\n--- generated misses are stored, shown and re-drillable ---');
const { makePractice } = await import('../src/engine/practice.js');
const missStore = makePractice('eng2-miss-test.v1', () => ({ questions: ENG2_QUESTIONS, formulas: [], units: [] }));
const genMiss = {
  id: 'gen:e2-prism-2:theme:pattern-42', subject: 'eng2', unit: 'e2-prism-2', type: 'mcq',
  t: 'Theme', q: 'Which idea does the table scene most directly carry?',
  o: ['Greed', 'Loyalty', 'Fear', 'Pride'], c: 0,
  e: 'The table scene turns greed into a public verdict.', why: 'Greed is staged, not hidden.',
};
missStore.record(genMiss.id, false, false, genMiss);
const missList = missStore.mistakes();
A(missList.some((q) => q.id === genMiss.id), 'a wrong generated question lands on the mistakes list');
A((missList.find((q) => q.id === genMiss.id) || {}).q === genMiss.q, 'the listed copy carries the wording, not a blank');
A(missStore.missedById(genMiss.id)?.e === genMiss.e, 'missedById serves the copy a re-drill needs');
const shot = missStore.snapshot();
A(!!(shot.missed && shot.missed[genMiss.id]), 'snapshot() carries stashed misses across sync');
const missStore2 = makePractice('eng2-miss-test-b.v1', () => ({ questions: ENG2_QUESTIONS, formulas: [], units: [] }));
missStore2.merge(shot);
A(missStore2.mistakes().some((q) => q.id === genMiss.id), 'merge() restores them on the other side');
const bankMiss = ENG2_QUESTIONS[10];
missStore.record(bankMiss.id, false, false, bankMiss);
A(missStore.mistakes().some((q) => q.id === bankMiss.id), 'bank misses still land on the list');
missStore.record(genMiss.id, true, false, genMiss);
A(!missStore.mistakes().some((q) => q.id === genMiss.id), 'answering it right clears it again');
const { eng2Subject } = await import('../src/views/subject/english.js');
const { subjectMistakes } = await import('../src/views/subject/hub.js');
eng2Subject.store.record(genMiss.id, false, false, genMiss);
A(subjectMistakes(eng2Subject).includes(genMiss.q), 'the mistakes page renders the generated question');
eng2Subject.store.record(genMiss.id, true, false, genMiss);

log(`\n=== errors: ${errors.length} ===`);
if (errors.length) {
  errors.slice(0, 12).forEach((e) => log('  ! ' + e));
  process.exit(1);
}
console.log('ALL SUBJECT CHECKS PASSED');
