// ============ written answers: graded on ideas, never on one keyword ============
// The phone reports that started this round:
//   • "COULD NOT READ THAT AS A NUMBER YET" on a theory question
//   • "You checking it only one keyword 'planar'??"
//   • "Wdym SN1 is read as 1"
//   • "my answer was 100% right" on a ranking, with the options missing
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

const { gradeText, optionsFor } = await import('../src/engine/textgrade.js');
const { FORMULAS } = await import('../src/data/formulas.js');
const { FORMATS_PER_FORMULA, drillFor } = await import('../src/data/formula-drills.js');
const { prettyNumber } = await import('../src/engine/grade.js');

const ok = (m) => console.log(`  ✓ ${m}`);

console.log('\n--- 1. a "why" answer is judged on its ideas ---');
const sn1 = {
  a: 'planar',
  steps: [
    'The carbocation intermediate is planar (sp²).',
    'The nucleophile can attack either face with equal probability, giving both enantiomers.',
  ],
  fmt: 'reasoning',
  accept: [/planar|both face|either face|sp2|sp²|both sides/i],
};
// the two answers the student actually typed
assert(gradeText(sn1, 't attacked from both sides').ok, 'typing only the second idea passes');
assert(gradeText(sn1, 'because it has planar carbocation').ok, 'typing only the first idea passes');
assert(gradeText(sn1, 'the intermediate is flat so either face is attacked equally').ok, 'a paraphrase of both ideas passes');
assert(!gradeText(sn1, 'planar').ok === false, '"planar" on its own is the expected keyword answer');
assert(!gradeText(sn1, 'zzz').ok, 'nonsense does not pass');
assert(!gradeText(sn1, 'SN2 has backside attack').ok, 'the opposite mechanism does not pass');
ok('multi-idea answers pass on either idea; contradictions and nonsense do not');

console.log('\n--- 1b. a formula does not have to be typed in the model layout ---');
const formulaQ = {
  a: 'CH₃CH=CH₂',
  fmt: 'inverse',
  steps: ['The Br sits on the middle carbon, so the double bond was between C1 and C2.', 'That is propene, CH₃–CH=CH₂.'],
};
for (const typed of ['CH3 - CH = CH2', 'CH3-CH=CH2', 'CH3CH=CH2', 'CH2=CHCH3', 'CH3CH=CH₂']) {
  assert(gradeText(formulaQ, typed).ok, `"${typed}" is accepted as propene`);
}
assert(gradeText(formulaQ, 'propene').ok, 'the name the model answer gives is accepted too');
assert(!gradeText(formulaQ, 'CH3CH2CH3').ok, 'a different molecule is still wrong');
assert(!gradeText(formulaQ, 'CH3CH2Br').ok, 'a bromoalkane is not propene');
ok('formulas are compared atom by atom, not character by character');

console.log('\n--- 1c. a one-word model answer does not demand that one word ---');
const peroxide = {
  a: 'weak',
  fmt: 'reasoning',
  steps: [
    'Only HBr has a weak enough H–Br bond for the radical chain to propagate.',
    'HCl and HI do not sustain the chain, so the ionic Markovnikov path always wins.',
  ],
};
// exactly what was typed on the phone
const userAnswer = 'HBr has a weak bond so the radical chain can propagate but HCl and HI do not sustain the chain';
assert(gradeText(peroxide, userAnswer).ok, 'a full explanation passes even though the model answer is one word');
assert(gradeText(peroxide, userAnswer.slice(0, 40)).ok, 'a shortened version of the same explanation passes');
assert(gradeText(peroxide, 'weak').ok, 'the model word itself still passes');
assert(!gradeText(peroxide, 'zzz').ok, 'nonsense still fails');
const opposite = gradeText(peroxide, 'so strong for the radical chain');
assert(!opposite.ok, 'the opposite of the model answer fails');
assert(/opposite/.test(opposite.why), 'and the verdict says it is the opposite');
ok('explanations are judged on the ideas in the worked solution, and contradiction is named');

console.log('\n--- 2. a ranking is compared item by item, not as text ---');
const rank = { a: 'CH₃Cl > CH₃CH₂Cl > (CH₃)₂CHCl > (CH₃)₃CCl', fmt: 'compare', steps: ['steric hindrance'] };
assert(gradeText(rank, 'CH3Cl > CH3CH2Cl > (CH3)2CHCl > (CH3)3CCl').ok, 'plain ASCII typing of the right order passes');
assert(gradeText(rank, 'CH3Cl>CH3CH2Cl>(CH3)2CHCl>(CH3)3CCl').ok, 'no spaces needed');
assert(gradeText(rank, 'CH₃Cl > CH₃CH₂Cl > (CH₃)₂CHCl > (CH₃)₃CCl').ok, 'subscripts pass');
assert(!gradeText(rank, 'CH3Cl > CH3CH2Cl > (CH3)3CCl > (CH3)2CHCl').ok, 'the wrong order fails');
assert(/item 3/.test(gradeText(rank, 'CH3Cl > CH3CH2Cl > (CH3)3CCl > (CH3)2CHCl').why), 'and it says which item is wrong');
ok('rankings grade order, and say exactly which item is out of place');

console.log('\n--- 3. options exist only where the answer really is a closed set ---');
const saySn1 = { q: 'Which mechanism does (CH₃)₃C–Br prefer: SN1, SN2, both or neither?', a: 'SN1', fmt: 'direct' };
assert.deepEqual(optionsFor(saySn1), ['SN1', 'SN2', 'both', 'neither'], 'a named 4-way choice offers its 4 answers');
const yesno = { q: 'Does CH₃CHO give a yellow precipitate with I₂/NaOH? Answer yes or no.', a: 'yes', fmt: 'direct' };
assert.deepEqual(optionsFor(yesno), ['yes', 'no'], 'yes/no offers yes and no');
const order = { q: 'Order these, fastest first: a, b, c.', a: 'a > b > c', fmt: 'compare' };
assert.deepEqual(optionsFor(order).sort(), ['a', 'b', 'c'], 'an ordering question offers its items');
const essay = { q: 'Why does phenol brominate without a catalyst?', a: 'because the OH activates the ring', fmt: 'reasoning', steps: ['the –OH lone pair donates electron density'] };
assert.deepEqual(optionsFor(essay), [], 'an explain-why question offers no chips at all');
ok('options appear for closed sets and rankings, and never on a prose answer');

console.log('\n--- 4. no question tells a theory answer it is not a number ---');
await import('../src/app.js');
const click = (el) => el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
click(document.querySelector('[data-nav="formulas"]'));
let checked = 0;
let warned = 0;
for (const f of FORMULAS) {
  const btn = [...document.querySelectorAll('[data-fpractice]')].find((b) => b.dataset.fpractice === f.id);
  if (!btn) continue;
  click(btn);
  for (let k = 0; k < 3; k += 1) {
    const d = window.__fmDrill;
    if (!d || !d.current) break;
    const cur = d.current;
    const input = document.querySelector('#drill-in');
    input.value = typeof cur.a === 'number' ? prettyNumber(cur.a) : String(cur.a);
    input.dispatchEvent(new window.Event('input'));
    const read = document.querySelector('#drill-read');
    if (read && /could not read/i.test(read.textContent)) warned += 1;
    click(document.querySelector('#drill-check'));
    const verdict = document.querySelector('#drill-fb .vh');
    assert(verdict && /Correct/.test(verdict.textContent),
      `${f.id}/${cur.fmt}: the model answer is accepted ("${String(cur.a).slice(0, 30)}")`);
    checked += 1;
    const next = document.querySelector('#drill-next');
    if (!next) break;
    click(next);
  }
  click(document.querySelector('#drill-exit'));
}
assert.equal(warned, 0, `no "could not read as a number" on any question (${warned})`);
console.log(`  ✓ ${checked} answers across all ${FORMULAS.length} formulas: accepted, and no number warning`);

console.log('\n--- 5. every template is internally consistent ---');
const broken = [];
const contradictions = new Map();
for (const f of FORMULAS) {
  for (const fmt of FORMATS_PER_FORMULA(f.id)) {
    for (let i = 0; i < 25; i += 1) {
      const r = drillFor(f, fmt)();
      if (!r) { broken.push(`${f.id}/${fmt} no question`); continue; }
      if (/\bundefined\b|\bNaN\b|\[object/.test(r.q) || (r.steps || []).some((s) => /\bundefined\b|\bNaN\b|\[object/.test(s))) broken.push(`${f.id}/${fmt} broken text`);
      if (typeof r.a === 'number' && !Number.isFinite(r.a)) broken.push(`${f.id}/${fmt} NaN answer`);
      if (typeof r.a === 'number' && r.a !== 0 && Math.abs(r.a) < 1e-12) broken.push(`${f.id}/${fmt} ~0 answer`);
      if (typeof r.a === 'string' && !gradeText(r, String(r.a)).ok) broken.push(`${f.id}/${fmt} rejects its own answer "${r.a}"`);
      const o = optionsFor(r);
      if (o.length === 1) broken.push(`${f.id}/${fmt} only one option`);
      if (o.length && !/ > /.test(String(r.a)) && !o.some((x) => gradeText(r, x).ok)) broken.push(`${f.id}/${fmt} no option is correct`);
      // a "no reaction" verdict must not be awarded to any answer that comes with it
      if (/^no reaction$/i.test(String(r.a))) {
        for (const wrong of ['CH₃CH₂I', 'CH₃CH₂CH₃', 'zzz']) {
          if (gradeText(r, wrong).ok) broken.push(`${f.id}/${fmt} accepts "${wrong}" for "no reaction"`);
        }
      }
      if (typeof r.a === 'string') {
        const key = `${f.id}|${r.q}`;
        if (contradictions.has(key) && contradictions.get(key) !== r.a) broken.push(`${f.id}/${fmt} same question, two answers`);
        contradictions.set(key, r.a);
      }
    }
  }
}
assert.equal(broken.length, 0, `no broken template:\n    ${[...new Set(broken)].slice(0, 10).join('\n    ')}`);
ok('every generated question is answerable, has steps, and never contradicts itself');

assert.equal(errors.length, 0, `no runtime errors (${errors.join('; ')})`);
console.log('\nWRITTEN ANSWERS OK — ideas, not keywords; options only where they belong');
