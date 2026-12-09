// ============ a numeric answer is a number, however it is spelled ============
/**
 * From a real sitting on a phone:
 *
 *   “The rate constant of a reaction has units mol L⁻¹ s⁻¹. What is the order
 *    of the reaction?”   typed: 0   →   ❌ Not quite
 *   “THAT IS TOO SHORT TO CHECK — WRITE THE IDEA IN A FEW WORDS.”
 *
 * The answer is literally zero. The model answer is stored as the WORD “zero”,
 * and the content-word pass throws away anything shorter than two characters as
 * noise, so “0” never reached the comparison. The same question accepted
 * “zero” and rejected “0”, which is indefensible.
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
const { gradeText, assertedNumber } = await import('../src/engine/textgrade.js');
const { RECIPES } = await import('../src/data/drills/index.js');
const { FORMULAS } = await import('../src/data/formulas.js');

const doc = window.document;
const $ = (s) => doc.querySelector(s);
const all = (s) => [...doc.querySelectorAll(s)];
const click = (el) => el && el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
const ok = (m) => console.log(`  ✓ ${m}`);
const problems = [];
const fail = (m) => { problems.push(m); console.log(`  ✗ ${m}`); };

const ORDER_ZERO = {
  fmt: 'reasoning', unit: 'mol L⁻¹ s⁻¹', a: 'zero',
  q: 'The rate constant of a reaction has units mol L⁻¹ s⁻¹. What is the order of the reaction?',
  steps: ['Units of k for order n are (mol L⁻¹)^(1−n) s⁻¹.', 'A plain mol L⁻¹ s⁻¹ means 1 − n = 1, so n = 0.'],
};

/* ---------------------------------------- 1. the question in the screenshot */
console.log('\n--- the question in the screenshot ---');
{
  for (const good of ['0', 'zero', '0th order', 'zeroth order', 'zero order', 'order 0', 'order is zero']) {
    const r = gradeText(ORDER_ZERO, good);
    if (!r.ok) fail(`“${good}” was rejected for a question whose answer IS zero (${r.why})`);
  }
  for (const bad of ['1', 'order 1', 'first order', '2', 'second order']) {
    const r = gradeText(ORDER_ZERO, bad);
    if (r.ok) fail(`“${bad}” was accepted for a question whose answer is zero`);
    if (/too short/i.test(r.why)) fail(`“${bad}” was answered with “too short” instead of naming the number`);
  }
  if (/too short/i.test(gradeText(ORDER_ZERO, '0').why)) fail('a bare 0 must never be called “too short”');
  ok('0 and zero and every “order 0” phrasing pass; a wrong order is named, never called too short');
}

/* ------------------------------- 2. a number and its word are one answer */
console.log('\n--- “3” and “three” are the same answer ---');
{
  for (const [a, other] of [['3', 'three'], ['zero', '0'], ['2', 'two'], ['five', '5'], ['6', 'six'], ['0', 'zero']]) {
    const cur = { fmt: 'direct', a, steps: [] };
    if (!gradeText(cur, a).ok) fail(`the model answer “${a}” does not even accept itself`);
    if (!gradeText(cur, other).ok) fail(`“${a}” rejects “${other}” — the same number`);
  }
  // assertedNumber must not be fooled by an ordinal suffix on a real word
  if (assertedNumber('first') !== 1) fail('“first” should read as 1 (the ordinal suffix ate the word)');
  if (assertedNumber('nth') !== null) fail('“nth” is not a number');
  if (assertedNumber('he') !== null) fail('“he” is not a number');
  ok('digits, words and ordinals all read as one number');
}

/* --------------------- 3. every numeric-word answer in every drill bank --- */
console.log('\n--- every numeric answer in the banks ---');
{
  const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const NAMES = { 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten' };
  let checked = 0;
  for (const f of FORMULAS) {
    (RECIPES[f.id] || []).forEach((g, i) => {
      let q; try { q = g(); } catch { return; }
      if (!q || typeof q.a !== 'string') return;
      const a = q.a.trim().toLowerCase();
      const digit = WORDS.includes(a) ? String(WORDS.indexOf(a)) : (NAMES[a] != null ? NAMES[a] : null);
      if (digit === null) return;
      checked += 1;
      if (!gradeText(q, digit).ok) fail(`${f.id}[${i}]: answer “${a}” rejects “${digit}”`);
      if (!gradeText(q, a).ok) fail(`${f.id}[${i}]: answer “${a}” rejects its own word`);
      // a different number must fail
      const other = String((Number(digit) + 1) % 10);
      if (gradeText(q, other).ok) fail(`${f.id}[${i}]: answer “${a}” also accepts “${other}”`);
    });
  }
  ok(`${checked} numeric answers accept both spellings and reject another number`);
}

/* -------------------------- 4. the hint text matches the answer's shape --- */
console.log('\n--- the hint under the box ---');
{
  click($('[data-nav="formulas"]'));
  const start = all('[data-fpractice]').find((b) => b.dataset.fpractice === 'p-order');
  assert.ok(start, 'the rate-order formula can be drilled');
  click(start);
  for (let i = 0; i < 120 && window.__fmDrill.currentFmt !== 'reasoning'; i += 1) {
    const d = window.__fmDrill;
    if (!d.answered) {
      const inp = $('#drill-in');
      inp.value = String(d.current.a);
      inp.dispatchEvent(new window.Event('input', { bubbles: true }));
      click($('#drill-check'));
    } else click($('#drill-next'));
  }
  const d = window.__fmDrill;
  assert.equal(d.currentFmt, 'reasoning', 'reached the explain-why format');
  const hint = $('.qwrap .tiny').textContent.replace(/\s+/g, ' ');
  if (/own words/.test(hint) && /^-?\d+$|^(zero|one|two|three|four|five|six)$/i.test(String(d.current.a).trim())) {
    fail(`the hint says “write it in your own words” under a one-word answer: “${hint.slice(0, 70)}”`);
  }

  // and the box takes the digit and is marked right on screen
  const inp = $('#drill-in');
  inp.value = '0';
  inp.dispatchEvent(new window.Event('input', { bubbles: true }));
  click($('#drill-check'));
  const fb = $('#drill-fb').textContent.replace(/\s+/g, ' ');
  if (!/Correct/.test(fb)) fail(`typing 0 was marked wrong on screen: “${fb.slice(0, 90)}”`);
  ok('the hint describes a one-word answer, and typing 0 is accepted on screen');
}

if (problems.length) {
  console.log(`\n${problems.length} number-answer problem(s).`);
  process.exit(1);
}
console.log('\nNUMBER ANSWERS OK — a number is a number, in digits, words or an order');
