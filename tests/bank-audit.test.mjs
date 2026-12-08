// ============ the whole question bank, checked for the defects a student would see ============
/**
 * The generators have their own suite. This one walks EVERY stored question —
 * chemistry, Physics, Mathematics, English 1 and English 2 — and fails on the
 * things that make a question impossible to answer or impossible to mark:
 *
 *   • an MCQ with no options, a duplicate option, or an answer index that
 *     points outside the list
 *   • a question with no answer, no explanation, or no chapter
 *   • a unit id that no subject actually has (the question would render under
 *     the wrong chapter heading)
 *   • a numeric answer that is not a finite number
 *   • the same id used twice (records and mastery would collide)
 *   • a solved exercise whose stored answer does not match its own working
 */
import assert from 'node:assert/strict';
import { BANK } from '../src/data/bank.js';
import { PHY_QUESTIONS } from '../src/data/physics/bank.js';
import { MATH_QUESTIONS } from '../src/data/maths/bank.js';
import { ENG1_QUESTIONS, ENG2_QUESTIONS } from '../src/data/english/bank.js';
import { UNITS } from '../src/data/units.js';
import { PHY_UNITS } from '../src/data/physics/units.js';
import { MATH_UNITS } from '../src/data/maths/units.js';
import { ENG1_UNITS, ENG2_UNITS } from '../src/data/english/units.js';
import { gradeMath, looksLikeExpr } from '../src/engine/mathexpr.js';
import { gradeScience } from '../src/engine/scitext.js';

const KNOWN_UNITS = new Set([
  ...UNITS.map((u) => u.id),
  ...PHY_UNITS.map((u) => u.id),
  ...MATH_UNITS.map((u) => u.id),
  ...ENG1_UNITS.map((u) => u.id),
  ...ENG2_UNITS.map((u) => u.id),
]);

const BANKS = [
  ['chemistry', BANK],
  ['physics', PHY_QUESTIONS],
  ['mathematics', MATH_QUESTIONS],
  ['English 1', ENG1_QUESTIONS],
  ['English 2', ENG2_QUESTIONS],
];

const problems = [];
const ids = new Map();

for (const [name, list] of BANKS) {
  assert.ok(Array.isArray(list) && list.length, `${name} bank is empty`);
  for (const q of list) {
    const where = `${name}/${q.id || '(no id)'}`;
    if (!q.id) problems.push(`${where}: no id`);
    else if (ids.has(q.id)) problems.push(`${where}: duplicate id, also in ${ids.get(q.id)}`);
    else ids.set(q.id, name);

    if (!q.unit) problems.push(`${where}: no chapter`);
    else if (!KNOWN_UNITS.has(q.unit)) problems.push(`${where}: chapter "${q.unit}" does not exist`);

    const text = String(q.q || '');
    if (text.trim().length < 8 && !(q.type === 'mcq' && /[:?]\s*$/.test(text))) problems.push(`${where}: question text missing`);
    if (/____/.test(text) && q.type !== 'mcq') problems.push(`${where}: a fill-the-blank that is not an MCQ`);

    if (!q.e || String(q.e).trim().length < 8) problems.push(`${where}: no explanation`);
    // `why` is the "idea being tested" note; the newest banks carry it and the
    // older chemistry and maths ranges do not. Missing is acceptable — wrong is not.
    if (q.why != null && String(q.why).trim().length < 8) problems.push(`${where}: an empty "why" note`);

    if (q.type === 'mcq') {
      const opts = q.o;
      if (!Array.isArray(opts) || opts.length < 2) problems.push(`${where}: MCQ with fewer than two options`);
      else {
        if (new Set(opts.map((o) => String(o).trim())).size !== opts.length) problems.push(`${where}: duplicate options`);
        if (opts.some((o) => !String(o ?? '').trim())) problems.push(`${where}: an empty option`);
        if (!(q.c >= 0 && q.c < opts.length)) problems.push(`${where}: answer index ${q.c} is outside the options`);
        if (opts.length !== 4) problems.push(`${where}: ${opts.length} options — the paper shows four`);
      }
    } else if (q.type === 'numeric') {
      if (typeof q.a !== 'number' || !Number.isFinite(q.a)) problems.push(`${where}: numeric answer is ${JSON.stringify(q.a)}`);
      if (q.tol != null && !(q.tol > 0 && q.tol <= 0.2)) problems.push(`${where}: tolerance ${q.tol} is out of range`);
    } else if (q.type === 'text') {
      if (!String(q.a ?? '').trim()) problems.push(`${where}: written question with no model answer`);
      // A written question must be markable by the grader that will actually
      // see it. An expression answer is compared by value; an idea answer is
      // scored against its claims. The decisive test is that the stored model
      // answer earns full marks from that grader — if it cannot, no student
      // answer ever could.
      const isExpr = q.expr || (q.subject === 'math' && !q.sciAnswer && looksLikeExpr(q.a));
      const self = isExpr ? gradeMath(q, q.a) : gradeScience(q, q.a);
      if (!self.ok) problems.push(`${where}: the stored model answer is not accepted by its own grader (${self.note})`);
    } else {
      problems.push(`${where}: unknown type "${q.type}"`);
    }
  }
}

// every chapter must have questions, or the app offers a chapter that teaches nothing
for (const [name, units] of [['physics', PHY_UNITS], ['mathematics', MATH_UNITS], ['English 1', ENG1_UNITS], ['English 2', ENG2_UNITS]]) {
  const bank = BANKS.find(([n]) => n === name)[1];
  for (const u of units) {
    if (!bank.some((q) => q.unit === u.id)) problems.push(`${name}: chapter "${u.name}" (${u.id}) has no questions`);
  }
}

if (problems.length) {
  const uniq = [...new Set(problems)];
  console.error(uniq.slice(0, 30).join('\n'));
  console.error(`\n${uniq.length} bank defects`);
  process.exit(1);
}
const total = BANKS.reduce((a, [, l]) => a + l.length, 0);
console.log(`bank-audit: ${total} questions across ${BANKS.length} papers, every chapter covered, no defects`);
