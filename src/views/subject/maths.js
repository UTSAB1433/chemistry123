// ============ Mathematics subject descriptor + wiring ============
import { makePractice, makeSheet } from '../../engine/practice.js';
import { registerStore } from '../../engine/subjectstore.js';
import { MATH_QUESTIONS } from '../../data/maths/bank.js';
import { MATH_UNITS } from '../../data/maths/units.js';
import { MATH_FORMULAS } from '../../data/maths/formulas.js';
import { MATH_GROUPS, MATH_UNIT_GROUPS, mathUnitOf } from '../../data/maths/units.js';
import { drawMath } from '../../data/maths/recipes.js';

export const math = registerStore('math', makePractice('math100.v1', () => ({
  questions: MATH_QUESTIONS, formulas: MATH_FORMULAS, units: MATH_UNITS,
})));

export const mathSheet = makeSheet('math100.formulas.v1');

export const mathSubject = {
  id: 'math',
  name: 'Mathematics',
  accent: '#f59e0b',
  kicker: 'Mathematics · ISC Class 12 · M.L. Aggarwal',
  units: MATH_UNITS,
  questions: MATH_QUESTIONS,
  formulas: MATH_FORMULAS,
  groups: MATH_GROUPS,
  store: math,
  sheet: mathSheet,
  drills: true,
  endless: true,
  draw: drawMath,
  blurb: `${MATH_QUESTIONS.length} questions across ${MATH_UNITS.length} chapters, ${MATH_FORMULAS.length} formulas with traps and board-paper notes, and a generator that builds a fresh numerical on any formula. Expressions are graded by value, so (x+1)(x−1), x²−1 and -1+x^2 all count as the same answer.`,
  extraTabs: [{ to: 'math-mistakes', label: 'Mistakes' }],
  // the chapters are drawn under their real unit headings — Unit 1 Relations and
  // Functions, Unit 2 Algebra, Unit 3 Calculus, Unit 4 Probability — because
  // that is how the ISC / M.L. Aggarwal book presents the course
  unitGroups: MATH_UNIT_GROUPS.map((g) => ({ ...g, of: (u) => (mathUnitOf(u.id) || {}).id })),
};
