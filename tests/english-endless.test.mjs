// ============ English 1 and English 2 are infinite, like Physics and Maths ============
/**
 * The two English papers used to be a fixed bank of 100 questions: a student
 * could finish them and then have nothing left to practise. This suite proves
 * the generators are there, that they cover every chapter of both papers, that
 * every generated item can be answered and marked, and that the endless screen
 * actually draws a fresh English question each time in the real app.
 */
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const errors = [];
const A = (cond, msg) => { if (cond) console.log(`  ✓ ${msg}`); else { errors.push(msg); console.log(`  ✗ ${msg}`); } };
const log = console.log;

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
// jsdom has no layout, so "is this element visible" is always false unless stubbed
Object.defineProperty(window.HTMLElement.prototype, 'offsetParent', { configurable: true, get() { return this.ownerDocument.body; } });

await import('../src/data/english/gen/index.js');
const { defsFor, drawQuestion, ALL_DEFS } = await import('../src/engine/gen.js');
const { grade } = await import('../src/engine/grade.js');
const { gradeScience } = await import('../src/engine/scitext.js');
const { checkNumeric } = await import('../src/engine/grade.js');
const { ENG1_UNITS, ENG2_UNITS } = await import('../src/data/english/units.js');

log('\n--- the generators exist and cover both papers ---');
{
  const e1 = defsFor('eng1');
  const e2 = defsFor('eng2');
  A(e1.length >= 10, `English 1 has ${e1.length} generators`);
  A(e2.length >= 6, `English 2 has ${e2.length} generators`);
  for (const u of ENG1_UNITS) {
    A(e1.some((d) => d.unit === u.id), `English 1: "${u.name}" has generated questions`);
  }
  for (const u of ENG2_UNITS) {
    A(e2.some((d) => d.unit === u.id), `English 2: "${u.name}" has generated questions`);
  }
  // English varies its content rather than its numbers, so the meaningful figure
  // is how many DIFFERENT question texts the templates can produce between them
  const seen = new Set();
  for (let i = 0; i < 600; i += 1) {
    for (const d of [...e1, ...e2]) {
      const q = drawQuestion(d);
      if (q) seen.add(q.q);
    }
  }
  A(seen.size >= 400, `${seen.size} distinct English questions from one pass over the templates`);
}

log('\n--- every generated question can be answered and marked ---');
{
  let mcq = 0; let text = 0; let numeric = 0; let wrongIndex = 0; let unmarkable = 0;
  for (const d of [...defsFor('eng1'), ...defsFor('eng2')]) {
    for (let i = 0; i < 40; i += 1) {
      const q = drawQuestion(d);
      if (!q) { unmarkable += 1; continue; }
      if (q.type === 'mcq') {
        mcq += 1;
        if (!(q.c >= 0 && q.c < q.o.length)) wrongIndex += 1;
        else if (!grade(q, q.c).ok) unmarkable += 1;
        // marking a different option must be wrong unless the text is identical
        const other = q.c === 0 ? 1 : 0;
        if (q.o[other] !== q.o[q.c] && grade(q, other).ok) unmarkable += 1;
      } else if (q.type === 'numeric') {
        numeric += 1;
        // a number is marked as a number: gradeScience reads prose, so feeding it
        // a bare value proves nothing about whether the question can be marked
        if (!checkNumeric(q, q.aText ?? q.a).ok) unmarkable += 1;
      } else {
        text += 1;
        // the model answer must earn the mark — otherwise no student answer could
        if (!gradeScience(q, q.a).ok) unmarkable += 1;
      }
    }
  }
  A(mcq > 500, `${mcq} generated options questions, all with a valid answer index`);
  A(text > 200, `${text} generated written questions, each with a model answer`);
  A(numeric > 0, `${numeric} generated numeric questions, each marked by value`);
  A(wrongIndex === 0, 'no generated MCQ points outside its options');
  A(unmarkable === 0, `every generated English question is markable by the app (${unmarkable} were not)`);
}

log('\n--- the endless screen runs in the real app ---');
{
  await import('../src/app.js');
  const flush = () => new Promise((r) => setTimeout(r, 20));
  const view = () => document.getElementById('app');
  const click = (el) => el && el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));

  for (const id of ['eng1', 'eng2']) {
    const pill = [...document.querySelectorAll(`[data-subj="${id}"]`)][0];
    A(!!pill, `${id}: the subject pill is on the page`);
    click(pill);
    await flush();
    const nav = [...document.querySelectorAll('.navrow [data-nav]')].find((n) => /practice/.test(n.dataset.nav));
    click(nav);
    await flush();
    const btn = view().querySelector('[data-p="sub-endless"]');
    A(!!btn, `${id}: the practice screen offers endless questions`);
    if (!btn) continue;
    click(btn);
    await flush();
    const q = view().querySelector('.qtext');
    A(!!q && q.textContent.trim().length > 8, `${id}: a generated English question is on screen`);
    A(!!view().querySelector('#num, .opt, #txt'), `${id}: it is answerable in the app`);
    for (let i = 0; i < 6; i += 1) {
      const skip = view().querySelector('#skip');
      if (!skip) break;
      click(skip);
      await flush();
      const next = view().querySelector('#next');
      if (!next) break;
      click(next);
      await flush();
    }
    const later = view().querySelector('.qtext');
    A(!!later, `${id}: the round keeps drawing questions after six answers`);
    A(!!view().querySelector('.chip') && /gen|Generated|∞/i.test(view().textContent), `${id}: it is still inside endless practice`);
  }
}

log(`\n=== errors: ${errors.length} ===`);
if (errors.length) { errors.forEach((e) => log('  · ' + e)); process.exit(1); }
log('ENGLISH ENDLESS OK — both papers are infinite, markable, and live in the app');
