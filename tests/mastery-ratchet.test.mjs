// ============ mastery already earned is never taken away ============
// The bug the student hit: a formula that showed 5/5 (mastered under the old
// five-in-a-row rule) came back as "not mastered" after the round-4 upgrade,
// because mastery moved to per-format progress and there was no ratchet.
// This test seeds real old-format progress in localStorage and checks that
//   • the formula still reads as mastered
//   • a cleared format stays cleared after a wrong answer
//   • the drill has no word-chip bank (the "stack all the words" complaint)
//   • a text answer is never told "could not read that as a number"
import assert from 'node:assert/strict';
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

const { FORMULAS } = await import('../src/data/formulas.js');
const { FORMATS_PER_FORMULA, FORMAT_TARGET } = await import('../src/data/formula-drills.js');
const { prettyNumber } = await import('../src/engine/grade.js');

// ---- seed progress exactly as the shipped round-3 app stored it ----
const legacyId = 'p-raoult';
const legacy = {
  [legacyId]: { seen: 7, right: 6, wrong: 1, streak: 5, best: 5, formats: {} },   // 5/5, old rule
  'p-henry': { seen: 9, right: 8, wrong: 1, streak: 0, best: 4, formats: { direct: { streak: 0, best: 2, seen: 4 } } },
};
window.localStorage.setItem('chem100.formulas.v1', JSON.stringify(legacy));

await import('../src/app.js');
const click = (el) => el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));

const navFormulas = document.querySelector('[data-nav="formulas"]');
assert(navFormulas, 'formulas tab exists');
click(navFormulas);

const card = document.querySelector(`.fcard[data-fid="${legacyId}"]`);
assert(card, 'the seeded formula card renders');
assert(card.classList.contains('mastered'), 'a formula mastered under the old rule is STILL mastered');
assert(/mastered/i.test(card.textContent), 'the card says mastered');
console.log('  ✓ old 5/5 progress reads as mastered after the upgrade');

// a previously cleared format is still counted
const henry = document.querySelector('.fcard[data-fid="p-henry"]');
assert(/1\/2 formats/i.test(henry.textContent) || /of \d+ formats cleared/i.test(henry.textContent),
  `part-cleared progress is shown as a format count (${(henry.textContent.match(/\d+ (of \d+ )?formats[^·]*/) || ['?'])[0].trim()})`);
console.log('  ✓ cleared formats survive the upgrade');

// ---- the ratchet: answer wrongly and nothing earned is lost ----
const startBtn = [...document.querySelectorAll('[data-fpractice]')].find((b) => b.dataset.fpractice === legacyId);
assert(startBtn, 'practice button exists for the mastered formula');
click(startBtn);
assert(document.querySelector('#drill-in'), 'drill opened');

const recordOf = () => JSON.parse(window.localStorage.getItem('chem100.formulas.v1') || '{}')[legacyId];
const beforeMastered = recordOf().mastered;

// wrong answer on purpose
document.querySelector('#drill-in').value = 'zzz';
click(document.querySelector('#drill-check'));
assert(recordOf().mastered === true && beforeMastered !== false,
  'a wrong answer does not un-master a mastered formula');

// now answer correctly several times, then miss, and check no format is lost
function answerVisible() {
  const d = window.__fmDrill;
  const a = d.current.a;
  const input = document.querySelector('#drill-in');
  input.value = typeof a === 'number' ? prettyNumber(a) : String(a);
  click(document.querySelector('#drill-check'));
}
const fmtsNow = FORMATS_PER_FORMULA(legacyId).length;
void fmtsNow;
for (let i = 0; i < 3; i += 1) {
  answerVisible();
  const next = document.querySelector('#drill-next');
  if (!next) break;
  click(next);
}
const clearedBefore = Object.values(recordOf().formats).filter((x) => (x.best || 0) >= FORMAT_TARGET).length;
// force a miss
document.querySelector('#drill-in').value = 'zzz';
click(document.querySelector('#drill-check'));
const clearedAfter = Object.values(recordOf().formats).filter((x) => (x.best || 0) >= FORMAT_TARGET).length;
assert(clearedAfter === clearedBefore, `a miss does not delete a cleared format (${clearedBefore} → ${clearedAfter})`);
assert(Object.values(recordOf().formats).some((x) => (x.best || 0) >= 2) || clearedBefore === 0,
  'best-ever streaks are kept, not just the current one');
console.log('  ✓ a wrong answer costs nothing that was already earned');

// ---- no word bank, no number warning on a text question ----
assert(document.querySelectorAll('.nbw, [data-nb]').length === 0, 'no word-chip bank in the drill');
assert(!window.document.body.textContent.includes('WORDS YOU MAY NEED'), 'the word-bank heading is gone');
console.log('  ✓ the word bank is gone — nothing to stack into the answer box');

const d = window.__fmDrill;
if (typeof d.current.a !== 'number') {
  const read = document.querySelector('#drill-read');
  document.querySelector('#drill-in').value = 'nucleophilic substitution';
  document.querySelector('#drill-in').dispatchEvent(new window.Event('input'));
  assert(!/could not read/i.test(read.textContent), 'a text answer is never called "unreadable as a number"');
  console.log('  ✓ text answers are not measured with a number rule');
} else {
  console.log('  · (this draw was numeric — string warning check skipped)');
}

assert(errors.length === 0, `no runtime errors (${errors.join('; ')})`);
console.log('\nMASTERY RATCHET OK — progress is permanent, the word bank is gone');
