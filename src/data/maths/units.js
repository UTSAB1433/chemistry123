// ============ ISC Class 12 Mathematics — chapter map ============
// The chapter list is M.L. Aggarwal's own — the contents page of the ISC edition
// in two volumes — and the units are the seven the ISC syllabus carries marks
// against. Chapter numbers run 1-13 straight through, exactly as the book
// numbers them; the unit is the board's own heading for them.
export const MATH_UNITS = [
  // ---- Unit 1 · Relations and Functions — 10 marks ----
  {
    id: 'm-relations', no: 1, weight: 4, name: 'Relations and Functions', emoji: '\u{1F517}', accent: '#f59e0b',
    book: 'Unit 1 · Relations and Functions · Chapter 1',
    tag: 'Relation on a set A, identity / empty / universal relation, types of relation (reflexive, symmetric, transitive, equivalence), directed graph of a relation, partition of a set, equivalence classes, one-one and onto functions, composite function, inverse of a function, domain and range, sketching a function and its inverse',
    blurb: 'One-one and onto are two separate questions — answer both before you say invertible.',
  },
  {
    id: 'm-inverse', no: 2, weight: 3, name: 'Inverse Trigonometric Functions', emoji: '\u21BA', accent: '#eab308',
    book: 'Unit 1 · Relations and Functions · Chapter 2',
    tag: 'Definition, domain, range and the principal value branch, general and principal values, graphs, elementary properties, sin⁻¹x + cos⁻¹x = π/2, sin⁻¹x ± sin⁻¹y, cos⁻¹x ± cos⁻¹y, tan⁻¹x ± tan⁻¹y, formulae for 2 sin⁻¹x, 3 tan⁻¹x and their applications',
    blurb: 'The principal range is the whole chapter: pick the branch before you simplify.',
  },

  // ---- Unit 2 · Algebra — 10 marks ----
  {
    id: 'm-matrices', no: 3, weight: 5, name: 'Matrices', emoji: '\u{1F9EE}', accent: '#f97316',
    book: 'Unit 2 · Algebra · Chapter 3',
    tag: 'Concept, notation, order and equality of matrices, types of matrices (zero, identity, diagonal, scalar, triangular), operations and simple properties, multiplication with a scalar, non-commutativity of multiplication, transpose and its properties, symmetric and skew-symmetric matrices, existence of two non-zero matrices whose product is zero, invertible matrices, uniqueness of inverse',
    blurb: 'AB ≠ BA. Most errors here are multiplication-order errors.',
  },
  {
    id: 'm-determinants', no: 4, weight: 5, name: 'Determinants', emoji: '\u{1F522}', accent: '#ea580c',
    book: 'Unit 2 · Algebra · Chapter 4',
    tag: 'Determinant of a square matrix up to 3×3, order and expansion, minors and cofactors, properties of determinants, adjoint and inverse of a square matrix, applications in finding the area of a triangle, collinearity, consistency and number of solutions of a system of linear equations, solution in two or three variables by the inverse matrix method',
    blurb: 'Row operations change the determinant in known ways — use them, then fix the factor.',
  },

  // ---- Unit 3 · Calculus — 35 marks, the biggest unit by far ----
  {
    id: 'm-continuity', no: 5, weight: 6, name: 'Continuity and Differentiability', emoji: '\u{1F4C8}', accent: '#eab308',
    book: 'Unit 3 · Calculus · Chapter 5',
    tag: 'Continuity at a point and in an interval, algebra of continuous functions, removable discontinuity, continuity and differentiability of |x| and [x], derivatives of composite functions by the chain rule, exponential and logarithmic functions, logarithmic differentiation, derivatives of functions in parametric form, second order derivatives',
    blurb: 'Continuity needs three things to agree: the two limits and the value.',
  },
  {
    id: 'm-appderiv', no: 6, weight: 12, name: 'Applications of Derivatives', emoji: '\u{1F4D0}', accent: '#d97706',
    book: 'Unit 3 · Calculus · Chapter 6',
    tag: 'Rate of change, equation of tangent and normal, angle between two curves, increasing and decreasing functions, critical and stationary points, local and absolute maxima and minima, first and second derivative tests, optimisation problems in geometry and real-life situations',
    blurb: 'Name the family first — chain, implicit, parametric, logarithmic — then differentiate.',
  },
  {
    id: 'm-integrals', no: 7, weight: 6, name: 'Integrals', emoji: '\u{1F9F1}', accent: '#b45309',
    book: 'Unit 3 · Calculus · Chapter 7',
    tag: 'Integration as the inverse of differentiation, standard anti-derivatives, substitution, integrals of the form f′(x)[f(x)]ⁿ and f′(x)/f(x), integration by parts, partial fractions, definite integrals, fundamental theorem of calculus (without proof) and the properties of definite integrals',
    blurb: 'Substitute, then differentiate your substitution in your head before you commit.',
  },
  {
    id: 'm-appintegrals', no: 8, weight: 6, name: 'Applications of Integrals', emoji: '\u{1F4D0}', accent: '#f59e0b',
    book: 'Unit 3 · Calculus · Chapter 8',
    tag: 'Area under a curve, area bounded by a curve and the coordinate axes, area enclosed between two curves, simple curves — lines, circles, parabolas, ellipses, polynomials, modulus, exponential and logarithmic functions',
    blurb: 'Sketch it first — the limits of integration are the whole answer.',
  },
  {
    id: 'm-diffeq', no: 9, weight: 5, name: 'Differential Equations', emoji: '\u{1F300}', accent: '#ea580c',
    book: 'Unit 3 · Calculus · Chapter 9',
    tag: 'Definition, order and degree, formation of a differential equation by eliminating arbitrary constants, general and particular solutions, variable separable method, homogeneous equations of first order and first degree, linear form dy/dx + Py = Q with the integrating factor',
    blurb: 'Get it into dy/dx + Py = Q, then the integrating factor is mechanical.',
  },

  // ---- Unit 4 · Vector Algebra — 5 marks ----
  {
    id: 'm-vectors', no: 10, weight: 5, name: 'Vector Algebra', emoji: '\u{1F9ED}', accent: '#0ea5e9',
    book: 'Unit 4 · Vector Algebra · Chapter 10',
    tag: 'Vectors and scalars, magnitude and direction, direction cosines and direction ratios, types of vectors, components, î ĵ k̂ and expressing a vector in terms of the unit vectors, position vector, section formula, scalar (dot) product and its geometrical significance, projections, cross product, area of a triangle and parallelogram, collinearity',
    blurb: 'The cross product gives you area; the dot product gives you the angle.',
  },

  // ---- Unit 5 · Three-Dimensional Geometry — 6 marks ----
  {
    id: 'm-3d', no: 11, weight: 6, name: 'Three Dimensional Geometry', emoji: '\u{1F4D0}', accent: '#8b5cf6',
    book: 'Unit 5 · Three Dimensional Geometry · Chapter 11',
    tag: 'Direction cosines and direction ratios of a line joining two points, equations of the x, y and z axes, equation of a line and of a plane in Cartesian and vector form, coplanar and skew lines, shortest distance between two lines, angle between two lines, two planes, and a line and a plane, distance of a point from a line and from a plane, intersection of a line and a plane',
    blurb: 'Write the direction ratios down first — every formula after that is substitution.',
  },

  // ---- Unit 6 · Linear Programming — 5 marks ----
  {
    id: 'm-lpp', no: 12, weight: 5, name: 'Linear Programming', emoji: '\u{1F4CA}', accent: '#10b981',
    book: 'Unit 6 · Linear Programming · Chapter 12',
    tag: 'Introduction and terminology — constraints, objective function, optimisation, feasible and infeasible regions (bounded and unbounded), mathematical formulation, graphical method of solution for problems in two variables, optimal feasible solution, up to three non-trivial constraints',
    blurb: 'Corner points only. Shade the feasible region before you evaluate anything.',
  },

  // ---- Unit 7 · Probability — 9 marks ----
  {
    id: 'm-probability', no: 13, weight: 9, name: 'Probability', emoji: '\u{1F3B2}', accent: '#ec4899',
    book: 'Unit 7 · Probability · Chapter 13',
    tag: 'Conditional probability and the multiplication theorem, independent and dependent events, total probability, Bayes\u2019 theorem, laws of probability, addition theorem, random variable and its probability distribution, probability distribution function, mean and variance of a random variable, repeated trials and the binomial distribution',
    blurb: 'Bayes is just total probability run backwards — label the events before you start.',
  },
];

/**
 * The seven units exactly as the ISC syllabus prints them, with the marks its
 * weightage table gives each one. This is the order the board paper draws in.
 */
export const MATH_UNIT_GROUPS = [
  { id: 'unit-1', no: 1, name: 'Relations and Functions', marks: 10, accent: '#f59e0b' },
  { id: 'unit-2', no: 2, name: 'Algebra', marks: 10, accent: '#ea580c' },
  { id: 'unit-3', no: 3, name: 'Calculus', marks: 35, accent: '#d97706' },
  { id: 'unit-4', no: 4, name: 'Vector Algebra', marks: 5, accent: '#0ea5e9' },
  { id: 'unit-5', no: 5, name: 'Three Dimensional Geometry', marks: 6, accent: '#8b5cf6' },
  { id: 'unit-6', no: 6, name: 'Linear Programming', marks: 5, accent: '#10b981' },
  { id: 'unit-7', no: 7, name: 'Probability', marks: 9, accent: '#ec4899' },
];

/** the unit a chapter belongs to, or null when it is not under one */
export function mathUnitOf(unitId) {
  const u = MATH_UNITS.find((x) => x.id === unitId);
  if (!u) return null;
  const m = /Unit (\d+)/.exec(u.book || '');
  if (!m) return null;
  return MATH_UNIT_GROUPS.find((g) => String(g.no) === m[1]) || null;
}

export const MATH_UNIT_BY_ID = Object.fromEntries(MATH_UNITS.map((u) => [u.id, u]));

/** formula groups for the sheet */
export const MATH_GROUPS = {
  sets: 'Relations, functions and inverse trig',
  alg: 'Matrices, determinants and equations',
  calc: 'Limits, derivatives and applications',
  integ: 'Integration and its applications',
  deq: 'Differential equations',
  vec: 'Vectors, 3-D geometry',
  opt: 'Linear programming and probability',
  isc: 'ISC only: regression and commercial mathematics',
};
