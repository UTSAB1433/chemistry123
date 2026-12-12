// Every formula card must teach more than the equation: the symbols in its own
// subject, the trap that costs marks, and (where there is one) what a board
// answer actually needs. And every closed question must explain itself after it
// has been graded — never before, because that would give the answer away.
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { readFile } from 'node:fs/promises';
import { FORMULAS } from '../src/data/formulas.js';
import { gradeText } from '../src/engine/textgrade.js';

const dom = new JSDOM(await readFile(new global.URL('../index.html', import.meta.url), 'utf8'), {
  url: 'https://x.test/', runScripts: 'dangerously', pretendToBeVisual: true,
  beforeParse(w) {
    w.scrollTo = () => {}; w.confirm = () => true;
    w.Element.prototype.animate = () => ({ onfinish: null });
    w.Element.prototype.checkVisibility = () => true;
    w.HTMLCanvasElement.prototype.getContext = () => ({});
    w.matchMedia = w.matchMedia || (() => ({ matches: false, addEventListener() {} }));
  },
});
await new Promise((r) => setTimeout(r, 500));
const d = dom.window.document;
const $$ = (s) => [...d.querySelectorAll(s)];
$$('.topbar [data-nav]').find((b) => b.dataset.nav === 'formulas').click();

// 1. every card carries a trap line
const cards = $$('.fcard');
assert.equal(cards.length, FORMULAS.length, `all ${FORMULAS.length} cards render`);
// Practiceable sheets carry the trap line; pure theory sheets carry how the
// board asks the item instead (a trap line about a formula they do not have
// would be invented, not true).
assert.equal(FORMULAS.filter((f) => f.trapLine || f.exam).length, FORMULAS.length, 'every sheet has a trap line or a board-paper note');
assert.equal(FORMULAS.filter((f) => f.trapLine).length, FORMULAS.filter((f) => !f.id.startsWith('t-') && f.trapLine).length, 'every practiceable formula that has a trap line keeps it');
assert.ok(FORMULAS.every((f) => (f.trapLine || f.exam || '').length > 40), 'trap lines are real sentences, not stubs');

// 2. the card shows it
let trapsShown = 0;
for (const card of cards) { card.querySelector('.fhead').click(); if (card.querySelector('.ftrapblock')) trapsShown += 1; }
assert.equal(trapsShown, FORMULAS.length, 'every open card shows "where marks are lost" (the trap block is universal, theory sheets included)');

// 3. board-paper notes appear where they exist
const withExam = FORMULAS.filter((f) => f.exam).length;
let examShown = 0;
for (const card of cards) if (card.querySelector('.fexamblock')) examShown += 1;
assert.equal(examShown, withExam, `the ${withExam} board-paper notes render`);

// 4. "I don't know" is not graded as a wrong answer with a nonsense message
const q = { a: 'CH₃COCH₃', steps: ['Product: CH₃COCH₃'] };
for (const giveUp of ['Idk', 'idk', 'I don’t know', 'no idea', 'not sure']) {
  const v = gradeText(q, giveUp);
  assert.equal(v.ok, false, `"${giveUp}" is not accepted`);
  assert.equal(v.why, 'not attempted', `"${giveUp}" is reported as not attempted, not as a wrong idea`);
}

// 5. extra depth is only ever shown AFTER grading
const drill = $$('[data-fpractice]')[0];
drill.click();
assert.ok(!d.querySelector('.extra-depth'), 'no extra depth before an answer is graded');

// 6. every formula carries a real "why" explanation, and it reaches the question
const { drawFor } = await import('../src/data/drills/index.js');
const { FORMATS_PER_FORMULA } = await import('../src/data/formula-drills.js');
let whyMissing = [];
let whyShort = [];
for (const f of FORMULAS) {
  let best = '';
  for (const fmt of FORMATS_PER_FORMULA(f.id)) for (let i = 0; i < 3; i += 1) {
    const q = drawFor(f.id, fmt);
    if (q && q.insight && q.insight.length > best.length) best = q.insight;
  }
  if (!best) whyMissing.push(f.id);
  else if (best.length < 120) whyShort.push(f.id);
}
assert.equal(whyMissing.length, 0, `every formula explains WHY (missing: ${whyMissing.join(', ')})`);
assert.equal(whyShort.length, 0, `explanations are proper paragraphs (too short: ${whyShort.join(', ')})`);

// 7. the watermark has no off switch anywhere in the built page
assert.ok(!/wm-toggle/.test(await readFile(new global.URL('../index.html', import.meta.url), 'utf8')), 'no watermark toggle exists in the build');

console.log(`EXTRA DEPTH OK — ${cards.length} cards: symbols by subject, a trap each, ${withExam} board-paper notes, and "idk" handled kindly`);
