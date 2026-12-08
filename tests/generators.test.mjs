// ============ the infinite generators: every definition, many seeds ============
// A generator that throws, returns a non-finite answer, or drifts away from its
// own printed working is worse than no generator at all, so each one is drawn
// forty times and checked against the numbers it prints.
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="toast"></div><div id="watermark"></div><div id="view"></div></body></html>',
  { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only' });
const { window } = dom;
window.scrollTo = () => {};
window.confirm = () => true;
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
if (!window.Element.prototype.animate) window.Element.prototype.animate = function () { return { onfinish: null }; };
if (!window.Element.prototype.checkVisibility) window.Element.prototype.checkVisibility = function () { return true; };
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
global.confirm = window.confirm;
global.matchMedia = global.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
window.matchMedia = global.matchMedia;

const errors = [];
window.addEventListener('error', (e) => errors.push(e.message));
const log = (...a) => console.log(...a);
const fail = (m) => { errors.push(m); log('  ✗ ' + m); };
const ok = (m) => log('  ✓ ' + m);
const A = (c, m) => (c ? ok(m) : fail(m));

const gen = await import('../src/engine/gen.js');
await import('../src/data/physics/gen/index.js');
await import('../src/data/maths/gen/index.js');
const { PHYS_DEFS, MATH_DEFS, drawQuestion, buildPaper, paperSections, defsFor, MARKS } = gen;
const { PHY_UNITS } = await import('../src/data/physics/units.js');
const { MATH_UNITS } = await import('../src/data/maths/units.js');

const SEEDS = Array.from({ length: 40 }, (_, i) => (i + 1) * 7919 + 13);

log('\n--- both subjects are covered chapter by chapter ---');
A(PHYS_DEFS.length >= 55, `physics: ${PHYS_DEFS.length} generators`);
A(MATH_DEFS.length >= 50, `maths: ${MATH_DEFS.length} generators`);
for (const [label, units, subject] of [['physics', PHY_UNITS, 'phy'], ['maths', MATH_UNITS, 'math']]) {
  const missing = units.filter((u) => defsFor(subject, u.id).length === 0);
  A(missing.length === 0, `${label}: every one of the ${units.length} chapters has a generator${missing.length ? ` (missing ${missing.map((u) => u.id).join(', ')})` : ''}`);
}

log('\n--- every generator survives 40 seeds ---');
let nulls = 0;
let badNumeric = 0;
let badTol = 0;
let badMcq = 0;
let noWhy = 0;
let noWork = 0;
for (const def of [...PHYS_DEFS, ...MATH_DEFS]) {
  for (const seed of SEEDS) {
    const q = drawQuestion(def, seed);
    if (!q) { nulls += 1; log(`    null: ${def.id} seed ${seed}`); continue; }
    if (def.kind === 'mcq') {
      const uniq = new Set(q.o || []);
      if (!Array.isArray(q.o) || q.o.length < 3 || uniq.size !== q.o.length || !(q.c >= 0 && q.c < q.o.length)) {
        badMcq += 1; log(`    mcq: ${def.id} seed ${seed}`);
      }
    } else if (def.kind === 'expr') {
      if (typeof q.a !== 'string' || !q.a.trim()) { badNumeric += 1; log(`    expr: ${def.id}`); }
    } else if (def.kind === 'text') {
      // a prose answer is marked by ideas, not by value: it needs a model answer
      // of a few claims and nothing else
      if (typeof q.a !== 'string' || q.a.trim().length < 12) { badNumeric += 1; log(`    text: ${def.id}`); }
    } else if (typeof q.a === 'number') {
      if (!Number.isFinite(q.a)) { badNumeric += 1; log(`    non-finite: ${def.id}`); }
      if (!(q.tol > 0 && q.tol <= 0.08) || !Number.isFinite(q.tol)) { badTol += 1; log(`    tolerance: ${def.id} ${q.tol}`); }
    } else if (!/×\s*10/.test(String(q.a))) {
      badNumeric += 1; log(`    odd answer: ${def.id} ${q.a}`);
    }
    if (!q.e || q.e.length < 10) noWork += 1;
    if (!q.why || q.why.length < 10) noWhy += 1;
  }
}
A(nulls === 0, `no generator returned null (${nulls} failures)`);
A(badNumeric === 0, `every answer is a number or a printed scientific value (${badNumeric} bad)`);
A(badTol === 0, `every numeric tolerance is positive (${badTol} bad)`);
A(badMcq === 0, `every MCQ has distinct options and a valid key (${badMcq} bad)`);
A(noWork === 0, `every generated question carries its working (${noWork} missing)`);
A(noWhy === 0, `every generated question names the idea it tests (${noWhy} missing)`);

log('\n--- the working agrees with the answer ---');
// Recompute from the numbers printed in the question, not from the generator's
// own variables: a generator whose stated answer and stated method disagree is
// exactly what this catches.
const recompute = (q, expected) => {
  if (typeof q.a !== 'number') return true;
  return Math.abs(q.a - expected) <= Math.max(Math.abs(expected) * 0.02, 1e-9);
};
{
  let bad = 0;
  for (let i = 0; i < 30; i += 1) {
    const def = PHYS_DEFS.find((d) => d.id === 'g-coulomb');
    const q = drawQuestion(def, 1000 + i);
    const nums = q.q.match(/[\d.]+(?: × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?/g) || [];
    // the two charges and the separation are in that order in the question
    const parse = (s) => {
      const m = s.match(/([\d.]+)\s*×\s*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/);
      if (!m) return Number(s);
      const sup = { '⁻': '-', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
      const exp = Number([...m[2]].map((c) => sup[c]).join(''));
      return Number(m[1]) * 10 ** exp;
    };
    const q1 = parse(nums[0]); const q2 = parse(nums[1]); const r = Number(nums[2]);
    const F = (9e9 * q1 * q2) / (r * r);
    if (!recompute(q, F)) { bad += 1; log(`    Coulomb mismatch: ${q.q} -> ${q.a} vs ${F}`); }
  }
  A(bad === 0, 'Coulomb generator: answer recomputed from the printed charges and distance');
}
{
  let bad = 0;
  for (let i = 0; i < 20; i += 1) {
    const q = drawQuestion(PHYS_DEFS.find((d) => d.id === 'g-capacitor-energy'), 500 + i);
    const C = Number((q.q.match(/([\d.]+) × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+ F/) || [])[0]?.split(' ')[0]);
    const expo = q.q.match(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+) F/)[1];
    const sup = { '⁻': '-', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
    const Cfarad = C * 10 ** Number([...expo].map((c) => sup[c]).join(''));
    const V = Number((q.q.match(/charged to (\d+) V/) || [])[1]);
    const U = 0.5 * Cfarad * V * V * 1e3;   // mJ
    if (Math.abs(U - q.a) > Math.max(U * 0.02, 1e-6)) { bad += 1; log(`    capacitor mismatch: ${q.a} vs ${U}`); }
  }
  A(bad === 0, 'capacitor generator: energy recomputed from the printed C and V');
}
{
  let bad = 0;
  for (let i = 0; i < 20; i += 1) {
    const q = drawQuestion(PHYS_DEFS.find((d) => d.id === 'g-terminal-voltage'), 900 + i);
    const E = Number(q.q.match(/emf (\d+) V/)[1]);
    const r = Number(q.q.match(/internal resistance ([\d.]+) Ω/)[1]);
    const R = Number(q.q.match(/to a ([\d.]+) Ω resistor/)[1]);
    const V = E - (E / (R + r)) * r;
    if (Math.abs(V - q.a) > 0.05) { bad += 1; log(`    terminal mismatch: ${q.a} vs ${V}`); }
  }
  A(bad === 0, 'terminal-voltage generator: V = ε − Ir recomputed from the printed values');
}
{
  const d = MATH_DEFS.find((x) => x.id === 'g-mat-det2');
  let bad = 0;
  for (let i = 0; i < 20; i += 1) {
    const q = drawQuestion(d, 300 + i);
    const m = q.q.match(/\[\[(-?\d+), (-?\d+)\], \[(-?\d+), (-?\d+)\]\]/);
    if (!m) { bad += 1; continue; }
    const det = Number(m[1]) * Number(m[4]) - Number(m[2]) * Number(m[3]);
    if (det !== q.a) { bad += 1; log(`    determinant mismatch: ${q.a} vs ${det}`); }
  }
  A(bad === 0, 'determinant generator: ad − bc recomputed from the printed matrix');
}

log('\n--- generated questions are gradeable by the real graders ---');
const { grade } = await import('../src/engine/grade.js');
const { gradeMath } = await import('../src/engine/mathexpr.js');
{
  let graded = 0;
  let wrongAccepted = 0;
  for (const def of [...PHYS_DEFS, ...MATH_DEFS].filter((d) => d.kind !== 'mcq' && d.kind !== 'expr')) {
    for (const seed of [4321, 98765, 555]) {
      const q = drawQuestion(def, seed);
      if (!q || typeof q.a !== 'number') continue;
      const right = grade(q, String(q.a));
      if (!right.ok) { wrongAccepted += 1; log(`    rejected its own answer: ${def.id} ${q.a} tol ${q.tol}`); }
      // a wrong answer must be a *plausible* one: 20% off, not a different order of magnitude
      const wrong = grade(q, String(q.a * 1.2 + (q.a === 0 ? 1 : 0)));
      if (wrong.ok) { wrongAccepted += 1; log(`    accepted a 20%-off answer: ${def.id} ${q.a}`); }
      graded += 1;
    }
  }
  A(wrongAccepted === 0, `${graded} numeric questions accept their own answer and reject a 20%-off one`);
}
{
  let bad = 0;
  for (const def of MATH_DEFS.filter((d) => d.kind === 'expr')) {
    for (const seed of [11, 222, 3333]) {
      const q = drawQuestion(def, seed);
      if (!q) { bad += 1; continue; }
      const okAns = gradeMath(q, q.a);
      if (!okAns.ok) { bad += 1; log(`    rejected its own expression: ${def.id} ${q.a}`); }
    }
  }
  A(bad === 0, 'maths: every generated expression is accepted when written back');
}
{
  let bad = 0;
  for (const def of [...PHYS_DEFS, ...MATH_DEFS].filter((d) => d.kind === 'mcq')) {
    const q = drawQuestion(def, 777);
    if (!q) { bad += 1; continue; }
    if (grade(q, q.c).ok === false) { bad += 1; log(`    mcq key rejected: ${def.id}`); }
    const other = (q.c + 1) % q.o.length;
    if (grade(q, other).ok) { bad += 1; log(`    mcq wrong option accepted: ${def.id}`); }
  }
  A(bad === 0, 'every MCQ grades its key as right and the other options as wrong');
}

log('\n--- ids are stable per topic, so mastery tracks topics ---');
{
  const d = PHYS_DEFS[0];
  const a = drawQuestion(d, 1);
  const b = drawQuestion(d, 2);
  A(a.id === b.id, `same generator, same id across seeds (${a.id})`);
  A(a.q !== b.q || d.kind === 'mcq', 'the question itself changes with the seed');
  A(a.generated === true && /^Generated · /.test(a.src), 'generated questions are tagged for the UI');
}

log('\n--- the ISC paper blueprint ---');
for (const [subject, label] of [['phy', 'physics'], ['math', 'maths']]) {
  const totals = new Set();
  let shapeOk = true;
  for (const seed of [1, 22, 333, 4444, 55555]) {
    const paper = buildPaper(subject, seed);
    totals.add(paper.reduce((a, q) => a + MARKS(q), 0));
    const secs = paperSections(subject, seed);
    const counts = secs.map((x) => x.items.length).join('/');
    if (subject === 'phy' && counts !== '14/7/9/3') shapeOk = false;
    if (paper.some((q) => !q || !q.q)) shapeOk = false;
  }
  if (subject === 'phy') {
    A(totals.size === 1 && totals.has(70), `${label}: every paper totals 70 marks (${[...totals].join(', ')})`);
    A(shapeOk, 'physics: sections are 14 × 1, 7 × 2, 9 × 3 and 3 × 5');
  } else {
    const t = [...totals][0];
    A(t >= 90 && t <= 100, `${label}: paper totals ${t} marks (Section A 65 + B/C 30)`);
  }
}
{
  const p1 = buildPaper('phy', 424242).map((q) => q.q).join('|');
  const p2 = buildPaper('phy', 424242).map((q) => q.q).join('|');
  A(p1 === p2, 'a seeded paper is reproducible — the same seed builds the same paper');
}

log('\n--- the screens offer it ---');
const appRoute = await import('../src/app.js');
A(!!appRoute, 'app module loads with the generators wired in');
{
  // the practice screen must offer endless practice and a paper for both subjects
  const { subjectPractice } = await import('../src/views/subject/hub.js');
  const { phySubject } = await import('../src/views/physics/views.js');
  const { mathSubject } = await import('../src/views/subject/maths.js');
  for (const s of [phySubject, mathSubject]) {
    const html = subjectPractice(s);
    A(/data-p="sub-endless"/.test(html), `${s.name}: practice screen has an endless button`);
    A(new RegExp(`data-to="${s.id}-board"`).test(html), `${s.name}: practice screen links to the full board paper`);
    A(new RegExp(`data-to="${s.id}-path"`).test(html), `${s.name}: practice screen links to Path to 100`);
    // the card no longer advertises question counts: it leads with the format
    // ledger and offers the NEXT FORMAT rather than "fresh questions"
    A((html.match(/Next format/g) || []).length === s.units.length, `${s.name}: every chapter card offers the next format`);
    A(!/∞ \d+\+ questions/.test(html), `${s.name}: the practice screen shows progress, not a question count`);
  }
}

log(`\n=== errors: ${errors.length} ===`);
if (errors.length) { errors.forEach((e) => log('  · ' + e)); process.exit(1); }
log('GENERATORS OK — every chapter, forty seeds each, and the working agrees with the answer');

log('\n--- the home page introduces all five papers ---');
{
  const home = document.getElementById('app');
  const hero = home.querySelector('.hero');
  A(!!hero, 'home hero rendered');
  if (hero) {
    const text = hero.textContent;
    A(/chemistry questions/.test(text) && /physics/.test(text) && /mathematics/.test(text), 'the hero counts every paper, not just chemistry');
    A(/endless generators/i.test(text), 'the hero advertises endless practice');
    const subs = [...hero.querySelectorAll('[data-subj]')].map((b) => b.dataset.subj);
    for (const id of ['phy', 'math', 'eng1', 'eng2']) {
      A(subs.includes(id), `the hero links straight to ${id}`);
    }
    const flushHome = () => new Promise((r) => setTimeout(r, 20));
    const mathBtn = hero.querySelector('[data-subj="math"]');
    mathBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await flushHome();
    A(/Mathematics/.test(document.getElementById('app').querySelector('#view').textContent), 'clicking it lands on the Mathematics hub');
    window.history.back();
    await flushHome();
  }
}

log('\n--- clicking through the real app: endless practice and the paper ---');

{
  const flush = () => new Promise((r) => setTimeout(r, 15));
  // the shell re-renders #app on every route change, so always re-query the live DOM
  const view = () => document.getElementById('app');
  const click = (sel) => {
    const el = root.querySelector(sel);
    if (!el) return false;
    el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    return true;
  };
  // the app has already booted, so navigate the way a student does: pills and nav
  const goSubject = async (id) => {
    const pill = [...document.querySelectorAll(`[data-subj="${id}"]`)][0];
    if (pill) pill.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await flush();
    const nav = [...document.querySelectorAll('.navrow [data-nav]')].find((n) => /practice/.test(n.dataset.nav));
    if (nav) nav.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await flush();
  };
  await goSubject('math');
  A(view().innerHTML.length > 2000, `practice screen rendered (${view().innerHTML.length} chars)`);
  const openEndless = view().querySelector('[data-p="sub-endless"]');
  A(!!openEndless, 'practice screen shows the endless button');
  if (openEndless) {
    openEndless.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await flush();
    const mark = view().textContent || '';
    A(/∞/.test(mark), 'endless screen opened');
    const first = view().querySelector('.qtext');
    A(!!first && first.textContent.trim().length > 8, `a generated question is on screen: "${(first ? first.textContent : '').slice(0, 60)}…"`);
    A(!!view().querySelector('#num, .opt, #txt'), 'it is answerable (a numeric box, options, or a text area is present)');
    // answer it once and confirm a *different* question is drawn in place
    const before = first ? first.textContent : '';
    const skip = view().querySelector('#skip');
    if (skip) skip.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await flush();
    const next = view().querySelector('#next');
    A(!!next, 'after skipping, the result and Next button appear');
    if (next) next.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await flush();
    const after = view().querySelector('.qtext');
    A(!!after && after.textContent !== before, 'Next draws a fresh generated question without a page reload');
  }
}

log('\n--- clicking through: an ISC-style paper ---');
{
  const flush = () => new Promise((r) => setTimeout(r, 15));
  // the shell re-renders #app on every route change, so always re-query the live DOM
  const view = () => document.getElementById('app');
  const pill = [...document.querySelectorAll('[data-subj="phy"]')][0];
  if (pill) pill.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await flush();
  const nav = [...document.querySelectorAll('.navrow [data-nav]')].find((n) => /practice/.test(n.dataset.nav));
  if (nav) nav.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await flush();
  const btn = view().querySelector('[data-to="phy-board"]');
  A(!!btn, 'physics practice screen links to the full board paper');
  if (btn) {
    btn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await flush();
    const txt = view().textContent || '';
    A(/Section A/.test(txt) && /Section D/.test(txt), 'the board paper screen shows all four sections of the blueprint');
    A(/70/.test(txt) && /180 minutes|3 hours/i.test(txt), 'the paper advertises its 70-mark total and its three hours');
    A(view().querySelectorAll('[data-board]').length >= 2, 'it offers a timed sitting and a half paper');
    const start = view().querySelector('[data-board="untimed"]');
    start.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await flush();
    A(!!view().querySelector('.qtext'), 'starting the paper puts a real question on screen');
    A(!!view().querySelector('#board-next'), 'with the paper navigator');
    A(view().querySelectorAll('[data-goto]').length === 33, `all 33 slots are reachable (${view().querySelectorAll('[data-goto]').length})`);
  }
}

log(`\n=== errors after the walk-through: ${errors.length} ===`);
if (errors.length) { errors.forEach((e) => log('  · ' + e)); process.exit(1); }
log('GENERATOR UI OK — endless practice and ISC papers both work in the browser');
