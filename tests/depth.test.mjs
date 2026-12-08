// ============ no chapter may be a demo ============
/**
 * A chapter card used to say "20 questions", which reads as a finished chapter
 * even though the generators behind it could serve hundreds. Worse, a few
 * chapters genuinely were thin: Electromagnetic Waves and Atoms had two
 * templates each and could only ever produce eight and nine distinct
 * questions, and Differential Equations ten — a student would meet the same
 * question twice in one sitting.
 *
 * This suite does two things:
 *   1. it measures how deep each chapter actually is, and fails if any chapter
 *      falls below the floor;
 *   2. it checks the practice screen reports that depth honestly, rather than
 *      the size of the written bank.
 */
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="view"></div></body></html>',
  { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only' });
const { window } = dom;
window.scrollTo = () => {};
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
global.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
window.matchMedia = global.matchMedia;

await import('../src/data/physics/gen/index.js');
await import('../src/data/maths/gen/index.js');
await import('../src/data/english/gen/index.js');
const { defsFor, drawQuestion } = await import('../src/engine/gen.js');
const { PHY_UNITS } = await import('../src/data/physics/units.js');
const { MATH_UNITS } = await import('../src/data/maths/units.js');
const { ENG1_UNITS, ENG2_UNITS } = await import('../src/data/english/units.js');

const SUBJECTS = [
  ['phy', PHY_UNITS],
  ['math', MATH_UNITS],
  ['eng1', ENG1_UNITS],
  ['eng2', ENG2_UNITS],
];

/** how many DIFFERENT question texts a chapter can produce in a fixed sample */
function depth(subject, unit, draws = 240) {
  const defs = defsFor(subject, unit);
  if (!defs.length) return { templates: 0, distinct: 0 };
  const seen = new Set();
  for (let i = 0; i < draws; i += 1) {
    for (const d of defs) {
      const q = drawQuestion(d);
      if (q) seen.add(q.q);
    }
  }
  return { templates: defs.length, distinct: seen.size };
}

// Below this, a student meets the same question twice in one practice session.
// English is prose, so its chapters are measured on the same rule but reach the
// floor through different material rather than different numbers.
const FLOOR = 40;

const problems = [];
console.log('\n--- every chapter, measured ---');
for (const [subject, units] of SUBJECTS) {
  for (const u of units) {
    const { templates, distinct } = depth(subject, u.id);
    const ok = distinct >= FLOOR;
    console.log(`  ${ok ? '✓' : '✗'} ${subject} ${u.name.padEnd(42)} ${String(templates).padStart(2)} templates · ${String(distinct).padStart(4)} distinct`);
    if (!ok) problems.push(`${subject}/${u.name}: only ${distinct} distinct questions from ${templates} templates (floor ${FLOOR})`);
  }
}

console.log('\n--- the practice screen reports the real depth ---');
{
  const { subjectPractice, subjectUnit } = await import('../src/views/subject/hub.js');
  const { phySubject } = await import('../src/views/physics/views.js');
  const { mathSubject } = await import('../src/views/subject/maths.js');
  for (const s of [phySubject, mathSubject, (await import('../src/views/subject/english.js')).eng1Subject, (await import('../src/views/subject/english.js')).eng2Subject]) {
    const html = subjectPractice(s);
    // every chapter with generators must advertise depth, not the bank size
    const shallow = s.units.filter((u) => defsFor(s.id, u.id).length && !new RegExp(`data-unit="${u.id}"`).test(html));
    assert.equal(shallow.length, 0, `${s.name}: a chapter card is missing`);
    const claimed = [...html.matchAll(/∞ (\d+)\+ questions/g)].map((m) => Number(m[1]));
    const withGen = s.units.filter((u) => defsFor(s.id, u.id).length).length;
    assert.equal(claimed.length, withGen, `${s.name}: every generated chapter must show a depth figure (${claimed.length} of ${withGen})`);
    assert.ok(claimed.every((c) => c > 0), `${s.name}: a depth figure came out as zero`);
    // and the figure must never exceed what the templates can actually produce
    for (let i = 0; i < s.units.length; i += 1) {
      const u = s.units[i];
      if (!defsFor(s.id, u.id).length) continue;
      const real = depth(s.id, u.id).distinct;
      const shown = claimed[i];
      assert.ok(shown <= real, `${s.name}/${u.name}: card claims ${shown}+ but only ${real} exist`);
    }
    // the chapter page makes the same claim
    const u0 = s.units.find((u) => defsFor(s.id, u.id).length);
    const page = subjectUnit(s, u0.id);
    assert.ok(/∞ \d+\+ questions/.test(page), `${s.name}: the chapter page must show the depth too`);
  }
}

if (problems.length) {
  console.error('\n' + problems.join('\n'));
  console.error(`\n${problems.length} chapters are too thin to practise`);
  process.exit(1);
}
console.log('\nDEPTH OK — every chapter of all five papers is deep enough to practise without repeats');
