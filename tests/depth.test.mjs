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

/**
 * The format floor per paper. Physics, Mathematics and English Language have
 * enumerable spaces in the thousands, so a chapter there must offer at least a
 * hundred distinct formats. A prescribed text is different: a question can only
 * be asked about a moment that exists in the text, so the ceiling is set by the
 * material itself — but it is still a real, measured ceiling, not an excuse.
 */
const FORMAT_FLOOR = { phy: 100, math: 100, eng1: 100, eng2: 150 };

/**
 * English 2 has its own floor plus a per-shape one. The paper's Section A is ten
 * MCQs and ten sentences to finish with a reason, so a prescribed text that
 * cannot supply both is not examinable however many long answers it holds.
 * These numbers are measured, not aspirational: every chapter here clears them
 * by a wide margin.
 */
const ENG2_SHAPE_FLOOR = { mcq: 3000, twoMark: 800, reason: 600 };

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

console.log('\n--- the practice screen reports PROGRESS, not a question count ---');
{
  const { subjectPractice, subjectUnit } = await import('../src/views/subject/hub.js');
  const { phySubject } = await import('../src/views/physics/views.js');
  const { mathSubject } = await import('../src/views/subject/maths.js');
  const eng = await import('../src/views/subject/english.js');
  const G = await import('../src/engine/grind.js');
  const formatsModule = await import('../src/engine/patterns.js');

  for (const s of [phySubject, mathSubject, eng.eng1Subject, eng.eng2Subject]) {
    const html = subjectPractice(s);
    // the old screen printed "∞ N+ questions"; the new one must print formats
    assert.ok(!/∞ \d+\+ questions/.test(html), `${s.name}: the question count is still on the chapters`);
    const formats = [...html.matchAll(/(\d+) of (\d+) formats proved/g)];
    const withGen = s.units.filter((u) => defsFor(s.id, u.id).length).length;
    assert.equal(formats.length, withGen, `${s.name}: every chapter says how many formats are proved (${formats.length} of ${withGen})`);
    for (const m of formats) {
      const [, done, total] = m.map(Number);
      assert.ok(total > 0, `${s.name}: a chapter claims zero formats`);
      assert.ok(done <= total, `${s.name}: a chapter claims more proved formats than exist`);
    }

    // and the chapter page shows the same ledger, with a real denominator
    const u0 = s.units.find((u) => defsFor(s.id, u.id).length);
    const page = subjectUnit(s, u0.id);
    assert.ok(/formats proved/.test(page), `${s.name}: the chapter page must show the format ledger`);
    assert.ok(!/∞ \d+\+ questions/.test(page), `${s.name}: the chapter page still shows a question count`);
  }

  console.log('\n--- every chapter has enough FORMATS to grind, not just questions ---');
  for (const [subject, units] of SUBJECTS) {
    for (const u of units) {
      if (!defsFor(subject, u.id).length) continue;
      const prog = G.grindProgress(subject, u.id);
      assert.ok(prog.total >= FORMAT_FLOOR[subject],
        `${subject}/${u.name}: only ${prog.total} formats (floor ${FORMAT_FLOOR[subject]})`);
    }
    const total = units.reduce((a, u) => a + (defsFor(subject, u.id).length ? G.grindProgress(subject, u.id).total : 0), 0);
    console.log(`  ✓ ${subject}: ${total} distinct formats across ${units.filter((u) => defsFor(subject, u.id).length).length} chapters`);

    // English 2 is also measured by SHAPE, because the paper asks for three
    // different kinds of question and a total can hide an empty one
    if (subject === 'eng2') {
      const count = (pred) => {
        const P = formatsModule;
        let n = 0;
        for (const u of units) {
          for (const d of defsFor('eng2', u.id)) {
            if (!pred(d)) continue;
            const sp = P.patternsOfGenerator(d);
            n += sp ? sp.patterns.length : 0;
          }
        }
        return n;
      };
      const shapes = {
        mcq: count((d) => d.kind === 'mcq'),
        twoMark: count((d) => d.kind === 'text' && !d.reason && d.marks === 2),
        reason: count((d) => !!d.reason),
      };
      for (const [shape, n] of Object.entries(shapes)) {
        assert.ok(n >= ENG2_SHAPE_FLOOR[shape],
          `eng2: only ${n} ${shape} formats (floor ${ENG2_SHAPE_FLOOR[shape]})`);
      }
      assert.ok(total >= 4000, `eng2: only ${total} formats in total (floor 4000)`);
      console.log(`  ✓ eng2 by shape: ${shapes.mcq} MCQ · ${shapes.twoMark} two-mark · ${shapes.reason} reason · ${total} total`);
    }
  }

  console.log('\n--- every chapter has formats to prove, and the grind serves them ---');
  for (const [subject, units] of SUBJECTS) {
    for (const u of units) {
      const defs = defsFor(subject, u.id);
      if (!defs.length) continue;
      const prog = G.grindProgress(subject, u.id);
      assert.ok(prog.total > 0, `${subject}/${u.name}: no formats at all`);
      const next = G.nextGrindQuestion({ id: subject }, u.id);
      assert.ok(next && next.q && next.q.q, `${subject}/${u.name}: the grind served nothing`);
      assert.ok(next.key, `${subject}/${u.name}: the served question has no pattern key`);
    }
  }
  console.log('  ✓ the grind serves a real question for every chapter of all five papers');
}

if (problems.length) {
  console.error('\n' + problems.join('\n'));
  console.error(`\n${problems.length} chapters are too thin to practise`);
  process.exit(1);
}
console.log('\nDEPTH OK — every chapter of all five papers is deep enough to practise without repeats');
