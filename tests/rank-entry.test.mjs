// ============ a ranking question must be correctable ============
/**
 * From a real sitting on a phone, on “Order these rate constants by reaction
 * order, highest first: … s⁻¹ … mol⁻¹ L s⁻¹ … mol L⁻¹ s⁻¹”:
 *
 *   “I selected the wrong order by mistake and when I wanted to correct it, I
 *    didn't have my options working anymore, as if they were for one time use
 *    only, neither could I remove the options, had to delete it and type it
 *    manually but even after correct option it is being shown wrong.”
 *
 * Three faults, and the third is the nasty one:
 *
 *   1. a tapped item was `disabled` for good — a ranking is built by trial and
 *      error, so every piece must be takeable back;
 *   2. there was no way to remove anything short of deleting the whole answer;
 *   3. typing the right order by hand was marked WRONG, because the model's
 *      “mol⁻¹” and the student's “mol^-1” normalised to two different strings
 *      (¹ ² ³ live outside the superscript range, and the caret was dropped).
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
const { gradeText, normText } = await import('../src/engine/textgrade.js');
const { drillFor, FORMATS_PER_FORMULA } = await import('../src/data/formula-drills.js');
const { FORMULAS } = await import('../src/data/formulas.js');

const doc = window.document;
const $ = (s) => doc.querySelector(s);
const all = (s) => [...doc.querySelectorAll(s)];
const click = (el) => el && el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
const ok = (m) => console.log(`  ✓ ${m}`);
const problems = [];
const fail = (m) => { problems.push(m); console.log(`  ✗ ${m}`); };

/* ---------------------- 1. the notation that was marked wrong forever --- */
console.log('\n--- “mol^-1” is the same unit as “mol⁻¹” ---');
{
  const pairs = [
    ['one with mol⁻¹ L s⁻¹', 'one with mol^-1 L s^-1'],
    ['one with mol⁻¹ L s⁻¹', 'one with mol^(-1) L s^(-1)'],
    ['s⁻¹', 's^-1'],
    ['10⁻³', '10^-3'],
    ['M²', 'M^2'],
  ];
  for (const [a, b] of pairs) {
    if (normText(a) !== normText(b)) fail(`“${a}” and “${b}” normalise differently (${normText(a)} vs ${normText(b)})`);
  }
  const cur = { a: 'one with mol⁻¹ L s⁻¹ > one with s⁻¹ > one with mol L⁻¹ s⁻¹' };
  const typed = 'one with mol^-1 L s^-1 > one with s^-1 > one with mol L^-1 s^-1';
  assert.equal(gradeText(cur, typed).ok, true, 'the right order typed by hand is marked CORRECT');
  assert.equal(gradeText(cur, 'one with s^-1 > one with mol^-1 L s^-1 > one with mol L^-1 s^-1').ok, false,
    'and a genuinely wrong order is still wrong');
  ok('typed powers, superscript powers and bracketed powers all read the same');
}

/* ----------------------------- 2. the real drill on screen, tapping ---- */
console.log('\n--- tapping a ranking, then changing your mind ---');
{
  click($('[data-nav="formulas"]'));
  const start = all('[data-fpractice]').find((b) => b.dataset.fpractice === 'p-order');
  assert.ok(start, 'the rate-order formula can be drilled');
  click(start);

  // walk to the compare/rank format
  for (let i = 0; i < 120 && window.__fmDrill.currentFmt !== 'compare'; i += 1) {
    const d = window.__fmDrill;
    if (!d.answered) {
      const inp = $('#drill-in');
      inp.value = typeof d.current.a === 'number' ? String(d.current.a) : String(d.current.a);
      inp.dispatchEvent(new window.Event('input', { bubbles: true }));
      click($('#drill-check'));
    } else click($('#drill-next'));
  }
  assert.equal(window.__fmDrill.currentFmt, 'compare', 'reached the compare/rank format');

  const d = () => window.__fmDrill;
  const opts = () => all('#drill-opts [data-opt]');
  const val = () => $('#drill-in').value;
  const item = (t) => opts().find((b) => b.dataset.opt === t);

  assert.ok(opts().length >= 3, 'the items are offered as buttons');
  if (opts().some((b) => b.disabled)) fail('an option was disabled before anything was tapped');

  // tap one item, then change your mind about it
  const first = opts()[0].dataset.opt;
  click(item(first));
  assert.equal(val(), first, 'the first tap places that item');
  if (item(first).hasAttribute('data-picked') === false) fail('the placed item is not marked as placed');

  // a second tap on the same item takes it back out — no dead end
  click(item(first));
  assert.equal(val(), '', 'tapping a placed item again removes it');

  // build a wrong order, take pieces back, rebuild it right
  const want = String(d().current.a).split('>').map((x) => x.trim());
  const wrong = want.slice().reverse();
  for (const w of wrong) click(item(w));
  assert.equal(val(), wrong.join(' > '), 'the wrong order is built by tapping');

  // remove the middle piece from the pill row
  click(all('[data-unpick]')[1]);
  const afterRemove = val();
  if (afterRemove.split('>').length !== 2) fail(`removing one piece left ${afterRemove.split('>').length} pieces`);

  // and starting over is one tap
  click($('#drill-rankclear'));
  assert.equal(val(), '', '“clear the order” empties the sequence');

  // no button was consumed along the way
  const dead = opts().filter((b) => b.disabled);
  if (dead.length) fail(`${dead.length} option(s) were disabled by tapping — options must not be one-use`);

  // now build it correctly and submit
  for (const w of want) click(item(w));
  assert.equal(val(), want.join(' > '), 'the full order is built again');
  click($('#drill-check'));
  const fb = $('#drill-fb').textContent;
  if (!/Correct/.test(fb)) fail(`the right order was not accepted: “${fb.replace(/\s+/g, ' ').slice(0, 80)}”`);
  ok('every tap is reversible, nothing is one-use, and the right order is accepted');
}

if (problems.length) {
  console.log(`\n${problems.length} ranking problem(s).`);
  process.exit(1);
}
console.log('\nRANKING OK — a ranking can be taken back, rebuilt and marked, in either notation');
