// ============ the book's own exercise list, chapter by chapter ============
// Every exercise of Understanding ISC Mathematics Class 12 (M.L. Aggarwal) that
// a pure-maths candidate sits: Section A chapters 1-10, Section B chapters 1-3,
// and Linear Programming. Section C's Application of Calculus in Commerce and
// Linear Regression are applied-mathematics chapters and are deliberately absent.
//
// `ex` is [first, last] of the exercise numbers; `test` and `mcq` say whether the
// book also sets a Chapter Test and an MCQ set for that chapter.
const SITE = 'https://icsesolutions.com';

const SECTION_A = [
  { chap: 1, unit: 'm-relations', ex: [1, 6], test: true, mcq: true },
  { chap: 2, unit: 'm-inverse', ex: [1, 3], test: true, mcq: true },
  { chap: 3, unit: 'm-matrices', ex: [1, 5], test: true, mcq: true },
  { chap: 4, unit: 'm-determinants', ex: [1, 7], test: true, mcq: true },
  { chap: 5, unit: 'm-continuity', ex: [1, 14], test: true, mcq: true },
  { chap: 6, unit: 'm-continuity', ex: [1, 4], test: true, mcq: true, note: 'Indeterminate forms and L\u2019H\u00f4pital\u2019s rule' },
  { chap: 7, unit: 'm-appderiv', ex: [1, 9], test: true, mcq: true },
  { chap: 8, unit: 'm-integrals', ex: [1, 19], test: true, mcq: true },
  { chap: 9, unit: 'm-diffeq', ex: [1, 8], test: true, mcq: true },
  { chap: 10, unit: 'm-probability', ex: [1, 10], test: true, mcq: true },
];

const SECTION_B = [
  { chap: 1, unit: 'm-vectors', ex: [1, 5], test: true, mcq: true },
  { chap: 2, unit: 'm-3d', ex: [1, 8], test: true, mcq: true },
  { chap: 3, unit: 'm-appintegrals', ex: [1, 2], test: true, mcq: true },
];

// Linear Programming is a Section C chapter in the book but a syllabus unit in
// its own right, and it is pure mathematics.
const SECTION_C_PURE = [
  { chap: 3, unit: 'm-lpp', ex: [1, 2], test: true, mcq: true },
];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function build(section, list) {
  const out = [];
  for (const c of list) {
    const base = `${SITE}/ml-aggarwal-class-12-maths-solutions-section-${section}-chapter-${c.chap}`;
    const exercises = [];
    for (let n = c.ex[0]; n <= c.ex[1]; n++) {
      exercises.push({
        key: `Ex ${c.chap}.${n}`,
        no: n,
        url: `${base}-ex-${c.chap}-${n}/`,
      });
    }
    if (c.test) exercises.push({ key: 'Chapter Test', no: null, url: `${base}-chapter-test/` });
    if (c.mcq) exercises.push({ key: 'MCQs', no: null, url: `${base}-mcqs/` });
    out.push({
      unit: c.unit,
      section,
      bookChapter: c.chap,
      note: c.note || '',
      exercises,
      count: exercises.length,
    });
  }
  return out;
}

export const MATH_EXERCISES = [
  ...build('a', SECTION_A),
  ...build('b', SECTION_B),
  ...build('c', SECTION_C_PURE),
];

/**
 * The case-study sets. icsesolutions publishes four of them, grouped by section
 * rather than by chapter, so they cannot hang off one chapter's exercise list.
 * They are indexed against the chapters whose material they draw on: Section A
 * ch 1-7 and ch 8-10, Section B, and Section C.
 */
const CASE_STUDIES = [
  { unit: 'm-relations', key: 'Case studies · Section A ch 1–7', url: `${SITE}/ml-aggarwal-class-12-maths-solutions-case-study-based-questions-section-a-chapter-1-7/` },
  { unit: 'm-integrals', key: 'Case studies · Section A ch 8–10', url: `${SITE}/ml-aggarwal-class-12-maths-solutions-case-study-based-questions-section-a-chapter-8-10/` },
  { unit: 'm-vectors', key: 'Case studies · Section B', url: `${SITE}/ml-aggarwal-class-12-maths-solutions-case-study-based-questions-section-b/` },
  { unit: 'm-lpp', key: 'Case studies · Section C', url: `${SITE}/ml-aggarwal-class-12-maths-solutions-case-study-based-questions-section-c/` },
];

/** case-study sets that belong to one chapter of our map */
export const caseStudiesForUnit = (unitId) => CASE_STUDIES.filter((c) => c.unit === unitId);


/* ------------------------------------------------------------------ *
 * S.N. Dey, Class 12 — the West Bengal board book.
 * Same units, so these exercises sit beside M.L. Aggarwal's in each
 * chapter. The site carries them in Bengali; every title and every
 * solution here is in English. Pure mathematics only — no statistics
 * for arts, no business mathematics.
 * ------------------------------------------------------------------ */
const SN = 'https://anushilan.com';

const SN_DEY = [
  { unit: 'm-relations', title: 'Relation', slug: 'sn-dey-math-solution-of-class-12-chapter-1-relation' },
  { unit: 'm-relations', title: 'Mapping or Function', slug: 'sn-dey-solution-for-class-12-mapping-or-function' },
  { unit: 'm-relations', title: 'Binary Operation', slug: 'sn-dey-solution-for-class-12-binary-operation' },
  { unit: 'm-inverse', title: 'Inverse Circular Function', slug: 'sn-dey-solution-for-class-12-trigonometric-inverse-circular-function' },
  { unit: 'm-matrices', title: 'Elementary Theory of Matrices', slug: '' },
  { unit: 'm-determinants', title: 'Determinant, Exercise 2A', slug: '' },
  { unit: 'm-determinants', title: 'Determinant, Exercise 2B', slug: 'sn-dey-solution-for-class-12-determinant-exercise-2b' },
  { unit: 'm-determinants', title: 'Determinant, Exercise 2C', slug: 'sn-dey-solution-for-class-12-determinant-exercise-2c' },
  { unit: 'm-determinants', title: 'Adjoint and Inverse of a Matrix, and Solution of Simultaneous Linear Equations', slug: 'sn-dey-solution-for-class-12-adjoint-and-inverse-of-a-matrix-and-solution-of-simultaneous-linear-equations' },
  { unit: 'm-continuity', title: 'Limit', slug: 'sn-dey-solution-for-class-12-limit-%e0%a6%b8%e0%a7%80%e0%a6%ae%e0%a6%be' },
  { unit: 'm-continuity', title: 'Continuity and Differentiability', slug: 'sn-dey-solution-for-class-12-continuity-and-differentiability' },
  { unit: 'm-continuity', title: 'Differentiation and Derivatives', slug: 'sn-dey-solution-for-class-12-differentiation' },
  { unit: 'm-continuity', title: 'Second Order Derivative', slug: 'sn-dey-solution-for-class-12-second-order-derivative' },
  { unit: 'm-integrals', title: 'Indefinite Integration', slug: 'sn-dey-solution-for-class-12-indefinite-integration' },
  { unit: 'm-integrals', title: 'Integration by Substitution, Part A', slug: 'sn-dey-solution-for-class-12-integration-method-of-substitution' },
  { unit: 'm-integrals', title: 'Integration by Substitution, Part B', slug: 'sn-dey-solution-for-class-12-integration-method-of-substitution-2' },
  { unit: 'm-integrals', title: 'Integration by Parts', slug: 'sn-dey-solution-for-class-12-integration-by-parts' },
  { unit: 'm-integrals', title: 'Integration of Some Special Trigonometric Functions', slug: 'sn-dey-solution-for-class-12-integration-of-some-special-function' },
  { unit: 'm-integrals', title: 'Definite Integral, Exercise 9A', slug: 'sn-dey-solution-for-class-12-definite-integral-exercise-9a' },
  { unit: 'm-integrals', title: 'Definite Integral, Exercise 9B', slug: 'sn-dey-solution-for-class-12-definite-integral-exercise-9b' },
  { unit: 'm-diffeq', title: 'Differential Equation of the First Order and First Degree', slug: 'sn-dey-solution-for-class-12-differential-equation-of-the-first-order-and-first-degree' },
  { unit: 'm-appderiv', title: 'Tangent and Normal', slug: 'sn-dey-solution-for-class-12-tangent-and-normal' },
  { unit: 'm-appderiv', title: 'Increasing and Decreasing Function', slug: 'sn-dey-class-12-solution-increasing-and-decreasing-function' },
  { unit: 'm-appderiv', title: 'Maxima and Minima', slug: 'sn-dey-solution-for-class-12-maxima-minima' },
  { unit: 'm-appintegrals', title: 'Definite Integral as an Area', slug: 'sn-dey-solution-for-class-12-definite-integral-as-an-area' },
  { unit: 'm-vectors', title: 'Vector Algebra', slug: 'sn-dey-solution-for-class-12-vector-algebra' },
  { unit: 'm-vectors', title: 'Product of Two Vectors', slug: 'sn-dey-solution-for-class-12-vector-product' },
  { unit: 'm-3d', title: 'Direction Cosines and Direction Ratios', slug: 'sn-dey-solution-for-class-12-direction-cosines-and-direction-ratios' },
  { unit: 'm-3d', title: 'Straight Line', slug: 'straight-line-class-12-sn-dey-solution' },
  { unit: 'm-3d', title: 'Plane, Exercise 5A', slug: 'sn-dey-solution-for-class-12-plane' },
  { unit: 'm-3d', title: 'Plane, Exercise 5B', slug: 'sn-dey-solution-for-class-12-plane-exercise-5b' },
  { unit: 'm-lpp', title: 'Linear Programming Problem', slug: 'linear-programming-class-12-sn-dey-solution' },
  { unit: 'm-probability', title: 'Probability, Exercise 1A', slug: 'sn-dey-solution-class-12-probability-exercise-1a' },
  { unit: 'm-probability', title: 'Random Variable and Its Distribution', slug: 'sn-dey-solution-class-12-random-variable-and-its-distribution' },
  { unit: 'm-probability', title: 'Binomial Distribution', slug: 'sn-dey-solution-class-12-binomial-distribution' },
];

export const SN_DEY_CHAPTERS = SN_DEY.map((c) => ({
  ...c,
  url: c.slug ? `${SN}/${c.slug}/` : '',
}));

/** S.N. Dey's own chapters that belong to one chapter of our map */
export const snDeyForUnit = (unitId) => SN_DEY_CHAPTERS.filter((c) => c.unit === unitId);

/** every exercise that belongs to one chapter of our map */
export const exercisesForUnit = (unitId) => MATH_EXERCISES.filter((e) => e.unit === unitId);

/** the total exercise count, for the "all N exercises" line */
export const EXERCISE_TOTAL = MATH_EXERCISES.reduce((a, e) => a + e.count, 0);
