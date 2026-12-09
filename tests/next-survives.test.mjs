// ============ Next must work after any repaint, on every drill ============
/**
 * The report was "I cannot move to the next question in formula practice".
 * The cause was the same in two places: the Next button was wired only where it
 * was CREATED. Any repaint of the screen — a theme toggle, a cloud sync
 * finishing, coming back from another view — rebuilt the card and printed the
 * verdict again, but nothing re-attached the handler. The button was visible
 * and did nothing.
 *
 * This suite drives both drills and forces the repaint that used to break them:
 *   1. the chemistry formula drill (verdict built by gradeDrill / viewDrill)
 *   2. a subject formula drill (verdict built by renderQuestion)
 * and asserts the question actually changes, not merely that a button exists.
 */
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="toast"></div></body></html>',
  { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only' });
const { window } = dom;
window.scrollTo = () => {};
window.confirm = () => true;
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
window.Element.prototype.checkVisibility = () => true;
if (!window.Element.prototype.animate) window.Element.prototype.animate = () => ({ onfinish: null });
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
global.confirm = window.confirm;
global.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
window.matchMedia = global.matchMedia;

await import('../src/data/maths/gen/index.js');
await import('../src/data/physics/gen/index.js');
await import('../src/app.js');

const doc = window.document;
const $ = (s) => doc.querySelector(s);
const click = (el) => el && el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
const typeIn = (inp, v) => { inp.value = v; inp.dispatchEvent(new window.Event('input', { bubbles: true })); };
const ok = (m) => console.log(`  ✓ ${m}`);

/* -------------------------------------------------- 1. the chemistry drill */
console.log('\n--- chemistry formula drill ---');
{
  click($('[data-nav="formulas"]'));
  const start = [...doc.querySelectorAll('[data-fpractice]')][0];
  assert.ok(start, 'a formula has a Practice button');
  click(start);

  const answer = () => {
    const cur = window.__fmDrill.current;
    typeIn($('#drill-in'), String(cur.a));
    click($('#drill-check'));
  };
  const mustAdvance = (label) => {
    const before = window.__fmDrill.current.q;
    const nb = $('#drill-fb #drill-next');
    assert.ok(nb, `${label}: a Next button is on screen`);
    click(nb);
    assert.ok(window.__fmDrill && window.__fmDrill.current, `${label}: the drill stays open`);
    assert.notEqual(window.__fmDrill.current.q, before, `${label}: the question actually changes`);
  };

  answer();
  mustAdvance('straight after answering');
  answer();
  click($('#theme-toggle'));                 // a full repaint of the drill
  mustAdvance('after a theme repaint');
  answer();
  window.dispatchEvent(new window.Event('chem100:activity'));  // a sync tick
  mustAdvance('after a sync tick');
  answer();
  window.dispatchEvent(new window.Event('pagehide'));
  window.dispatchEvent(new window.Event('focus'));             // the app switcher
  mustAdvance('after an app-switcher round trip');
  ok('the chemistry drill advances after every repaint');
}

/* ------------------------------------------------ 2. a subject formula drill */
console.log('\n--- subject formula drill (Maths) ---');
{
  click($('[data-subj="math"]'));
  await new Promise((r) => setTimeout(r, 60));
  click([...doc.querySelectorAll('[data-nav]')].find((b) => b.dataset.nav === 'math-formulas'));
  await new Promise((r) => setTimeout(r, 60));
  const card = [...doc.querySelectorAll('[data-p="sub-formula"]')][0];
  assert.ok(card, 'maths has a formula card with practice');
  click(card);
  await new Promise((r) => setTimeout(r, 60));

  const host = $('#sub-formula-host');
  assert.ok(host, 'the drill mounted');
  typeIn(host.querySelector('input'), '99999');    // deliberately wrong, to see the verdict
  click(host.querySelector('#submit'));
  assert.ok(host.querySelector('.resultbar'), 'the verdict is shown');

  const q1 = host.querySelector('.qtext').textContent.trim();
  const next = host.querySelector('#next');
  assert.ok(next, 'there is a Next button');

  // what a repaint does: the node survives, the per-node handler does not
  next.onclick = null;
  click(next);
  await new Promise((r) => setTimeout(r, 30));
  const q2 = host.querySelector('.qtext').textContent.trim();
  assert.notEqual(q2, q1, 'the next question is a different question (delegation, not a per-node handler)');
  assert.ok(!host.querySelector('.resultbar'), 'the old verdict does not follow the student to the new question');
  ok('the subject drill advances even when the button lost its own handler');
}

console.log('\nNEXT SURVIVES OK — both drills advance after a repaint, on a sync, and after the app switcher');
