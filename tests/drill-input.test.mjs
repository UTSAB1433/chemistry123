// A practice drill must keep working after a wrong answer: the next question
// starts with an empty box, the box accepts typing, and a background sync must
// never rebuild the page under the student's fingers.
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
global.confirm = window.confirm;

await import('../src/app.js');
const doc = window.document;
const $ = (s) => doc.querySelector(s);
const click = (el) => el && el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
const ok = (m) => console.log(`  ✓ ${m}`);
const type = (inp, v) => { inp.value = v; inp.dispatchEvent(new window.Event('input', { bubbles: true })); };

click($('[data-nav="formulas"]'));
const start = [...doc.querySelectorAll('[data-fpractice]')].find((b) => b.dataset.fpractice === 'o-grignard');
assert.ok(start, 'the Grignard formula can be drilled');
click(start);

// walk to the "explain why" format, answering correctly on the way
for (let i = 0; i < 14; i += 1) {
  const d = window.__fmDrill;
  if (d.currentFmt === 'reasoning') break;
  type($('#drill-in'), String(d.current.a));
  click($('#drill-check'));
  click($('#drill-next'));
}
assert.equal(window.__fmDrill.currentFmt, 'reasoning', 'reached the explain-why format');

// 1. a wrong answer leaves the typed answer visible and the verdict on screen
type($('#drill-in'), 'Primary');
click($('#drill-check'));
assert.match($('#drill-fb .vh').textContent, /Not quite/, 'the wrong answer is marked wrong');
assert.equal($('#drill-in').value, 'Primary', 'the answer typed is still in the box, not erased');
assert.ok($('#drill-fb #drill-next'), 'the Next button is there');

// 2. the next question starts clean and ready to type into
click($('#drill-next'));
let inp = $('#drill-in');
assert.ok(inp, 'the next question has an answer box');
assert.equal(inp.value, '', 'the next question starts with an empty box');
assert.equal(inp.disabled, false, 'the box accepts input immediately');
assert.ok(!$('#drill-fb .verdict'), 'the old verdict is not left behind');
assert.equal($('#drill-check').disabled, false, 'Check is live from the start (a dead button is what stuck a question)');

type(inp, 'Tertiary');
assert.equal($('#drill-in').value, 'Tertiary', 'typing actually lands in the box');
assert.equal($('#drill-check').disabled, false, 'Check is live');
click($('#drill-check'));
assert.ok($('#drill-fb .verdict'), 'the answer is graded');
assert.ok($('#drill-fb #drill-next'), 'and Next is offered again');

// 3. a sync finishing in the background must not rebuild the drill
type($('#drill-next') ? (click($('#drill-next')), $('#drill-in')) : $('#drill-in'), 'Secondary');
const before = $('#drill-in').value;
const cloud = await import('../src/engine/cloud.js');
cloud.signOutLocal();                     // emits a status change, like a sync finishing
assert.ok($('#drill-in'), 'the drill survives a cloud status change');
assert.equal($('#drill-in').value, before, 'the typed answer survives a cloud status change');
assert.ok($('#drill-next') === null, 'a fresh question is not answered yet');

// 4. tapping an option must submit: the Check button can never be left disabled.
//    (A ranking question is built by tapping items in order, so that case is
//    checked by its own rule: each tap appends, and the box follows.)
click($('#drill-next'));
for (let i = 0; i < 12; i += 1) {
  const opt = doc.querySelector('#drill-opts [data-opt]');
  if (opt) {
    const txt = opt.getAttribute('data-opt');
    const isRank = / > /.test(String(window.__fmDrill.current.a));
    click(opt);
    const box = $('#drill-in').value;
    if (isRank) assert.ok(box.includes(txt), 'tapping a ranking item appends it to the order');
    else assert.equal(box, txt, 'tapping an option fills the box');
    assert.equal($('#drill-check').disabled, false, 'Check stays live after a tap (it used to go dead here)');
    click($('#drill-check'));
    assert.ok($('#drill-fb .verdict'), 'a tapped answer is graded');
    assert.ok($('#drill-fb #drill-next'), 'and Next is offered — the drill cannot get stuck');
    break;
  }
  const inp = $('#drill-in');
  inp.value = String(window.__fmDrill.current.a);
  inp.dispatchEvent(new window.Event('input', { bubbles: true }));
  click($('#drill-check'));
  click($('#drill-next'));
}

// 5. fifteen questions in a row on several formulas: never stuck, never the same sentence twice
const formulas = ['o-finkelstein', 'o-grignard', 'p-henry', 'p-nernst'];
for (const id of formulas) {
  click(doc.querySelector('[data-nav="formulas"]'));
  const card = [...doc.querySelectorAll('[data-fpractice]')].find((b) => b.dataset.fpractice === id);
  assert.ok(card, `${id} can be drilled`);
  click(card);
  let prev = null;
  for (let i = 0; i < 15; i += 1) {
    const d = window.__fmDrill;
    assert.notEqual(d.current.q, prev, `${id}: question ${i + 1} is a new question, not a repeat`);
    prev = d.current.q;
    const opt = doc.querySelector('#drill-opts [data-opt]');
    if (opt) click(opt);
    else {
      const inp = doc.querySelector('#drill-in');
      inp.value = String(d.current.a);
      inp.dispatchEvent(new window.Event('input', { bubbles: true }));
    }
    click(doc.querySelector('#drill-check'));
    const next = doc.querySelector('#drill-next');
    assert.ok(next, `${id}: Next is offered after answering question ${i + 1}`);
    click(next);
  }
  click(doc.querySelector('#drill-exit'));
}
ok('15 straight questions on 4 formulas: never stuck, never a repeated sentence');

/* ---------------------------------------------------------------------------
 * The Next button must survive every repaint.
 *
 * It used to be wired only inside gradeDrill(), where the verdict was inserted.
 * Any other repaint — a theme toggle, a cloud sync finishing, coming back from
 * another screen, a pagehide/focus cycle — rebuilt the drill from state and
 * printed the verdict again WITHOUT re-attaching the handler. The student saw a
 * Next button that did nothing, which is the "I cannot move to the next
 * question" report. It is wired by delegation now, and this walks every one of
 * those repaints.
 * ------------------------------------------------------------------------- */
console.log('\n--- Next survives a repaint ---');
{
  const fs = await import('../src/data/formulas.js');
  const id = fs.FORMULAS[0].id;
  click(doc.querySelector('[data-nav="formulas"]'));
  const b = [...doc.querySelectorAll('[data-fpractice]')].find((x) => x.dataset.fpractice === id);
  assert.ok(b, `${id} has a practice button`);
  click(b);

  const answer = () => {
    const d = window.__fmDrill;
    const inp2 = doc.querySelector('#drill-in');
    inp2.value = String(d.current.a);
    inp2.dispatchEvent(new window.Event('input', { bubbles: true }));
    click(doc.querySelector('#drill-check'));
  };
  const movesOn = (label) => {
    const before = window.__fmDrill.current.q;
    const nb = doc.querySelector('#drill-fb #drill-next');
    assert.ok(nb, `${label}: there is a Next button`);
    click(nb);
    assert.ok(window.__fmDrill && window.__fmDrill.current, `${label}: the drill is still open`);
    assert.notEqual(window.__fmDrill.current.q, before, `${label}: Next actually moves to a different question`);
  };

  answer();
  movesOn('straight after answering');

  answer();
  click(doc.querySelector('#theme-toggle'));
  assert.ok(doc.querySelector('#drill-fb #drill-next'), 'the verdict survives a theme repaint');
  movesOn('after a theme toggle');

  answer();
  window.dispatchEvent(new window.Event('chem100:activity'));
  movesOn('after a sync event');

  answer();
  window.dispatchEvent(new window.Event('pagehide'));
  window.dispatchEvent(new window.Event('focus'));
  movesOn('after pagehide + focus (the app switcher)');

  // and the keyboard path: Enter goes on. On a phone the box is disabled once
  // answered, so the caret is put on the Next button itself; Enter there is the
  // browser's own activation, and Enter in the box does the same thing.
  answer();
  const nextBtn = doc.querySelector('#drill-fb #drill-next');
  assert.equal(doc.activeElement, nextBtn, 'after answering, the caret sits on Next so Enter works');
  const before = window.__fmDrill.current.q;
  nextBtn.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
  click(nextBtn);
  assert.notEqual(window.__fmDrill.current.q, before, 'Enter / activation moves on as well');
  ok('Next works after answering, a theme toggle, a sync, and an app-switcher round trip');
}

console.log('DRILL INPUT OK — wrong answer → next question → typing works, and a background sync cannot eat the answer');
