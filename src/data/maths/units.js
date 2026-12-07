// ============ ISC / CBSE Class 12 Mathematics — chapter map ============
// Ordered as the NCERT and M.L. Aggarwal books present the course, because ISC
// and CBSE both follow that sequence and revision happens in book order.
export const MATH_UNITS = [
  {
    id: 'm-relations', no: 1, weight: 4, name: 'Relations and Functions', emoji: '\u{1F517}', accent: '#f59e0b',
    book: 'NCERT Ch 1 · M.L. Aggarwal Ch 1',
    tag: 'Types of relations (reflexive, symmetric, transitive, equivalence), types of functions (one-one, onto, bijective), composition, invertible functions, binary operations',
    blurb: 'Every proof here starts by writing the definition and substituting.',
  },
  {
    id: 'm-inverse', no: 2, weight: 3, name: 'Inverse Trigonometric Functions', emoji: '\u21BA', accent: '#fbbf24',
    book: 'NCERT Ch 2 · M.L. Aggarwal Ch 2',
    tag: 'Principal value branches, domain and range, sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + tan⁻¹y, identities, simplifying expressions, solving equations',
    blurb: 'The principal range is the whole chapter: pick the branch before you simplify.',
  },
  {
    id: 'm-matrices', no: 3, weight: 6, name: 'Matrices', emoji: '\u{1F9EE}', accent: '#f97316',
    book: 'NCERT Ch 3 · M.L. Aggarwal Ch 3',
    tag: 'Order, types of matrices, addition, scalar multiplication, matrix multiplication and its non-commutativity, transpose, symmetric and skew-symmetric matrices, elementary operations, inverse by elementary operations',
    blurb: 'AB ≠ BA. Most errors here are multiplication-order errors.',
  },
  {
    id: 'm-determinants', no: 4, weight: 7, name: 'Determinants', emoji: '\u{1F522}', accent: '#ea580c',
    book: 'NCERT Ch 4 · M.L. Aggarwal Ch 4',
    tag: 'Determinant of order 2 and 3, properties, area of a triangle, minors and cofactors, adjoint, inverse by adjoint, singular matrices, consistency and solution of linear equations, Cramer’s rule',
    blurb: 'Row operations change the determinant in known ways — use them, then fix the factor.',
  },
  {
    id: 'm-continuity', no: 5, weight: 8, name: 'Continuity and Differentiability', emoji: '\u{1F4C8}', accent: '#eab308',
    book: 'NCERT Ch 5 · M.L. Aggarwal Ch 5–6',
    tag: 'Continuity at a point and on an interval, algebra of continuous functions, differentiability, chain rule, derivatives of inverse trig and implicit functions, logarithmic differentiation, Rolle’s and Lagrange’s mean value theorems',
    blurb: 'Continuity needs three things to agree: the two limits and the value.',
  },
  {
    id: 'm-appderiv', no: 6, weight: 8, name: 'Application of Derivatives', emoji: '\u26A1', accent: '#d97706',
    book: 'NCERT Ch 6 · M.L. Aggarwal Ch 7',
    tag: 'Rate of change, increasing and decreasing functions, maxima and minima (first and second derivative tests), absolute extrema on a closed interval, tangents and normals, approximations',
    blurb: 'Sign of f′ decides direction; sign of f″ decides which turning point.',
  },
  {
    id: 'm-integrals', no: 7, weight: 10, name: 'Integrals', emoji: '\u222B', accent: '#f59e0b',
    book: 'NCERT Ch 7 · M.L. Aggarwal Ch 8–9',
    tag: 'Integration as inverse of differentiation, standard integrals, by substitution, by parts, partial fractions, definite integrals and their properties, evaluation by substitution and parts, limit of a sum',
    blurb: 'Recognise the family before you start: substitution, by parts or partial fractions.',
  },
  {
    id: 'm-appintegrals', no: 8, weight: 6, name: 'Application of Integrals', emoji: '\u{1F4D0}', accent: '#fb923c',
    book: 'NCERT Ch 8 · M.L. Aggarwal Ch 10',
    tag: 'Area under simple curves, area bounded by a line and a circle, parabola and ellipse, area between two curves, sketch-then-integrate method',
    blurb: 'Draw first. The limits come from the intersection points, not from memory.',
  },
  {
    id: 'm-diffeq', no: 9, weight: 7, name: 'Differential Equations', emoji: '\u{1F30A}', accent: '#fbbf24',
    book: 'NCERT Ch 9 · M.L. Aggarwal Ch 11',
    tag: 'Order and degree, general and particular solutions, variable separable, homogeneous equations, linear differential equations and integrating factor, applications to growth and decay',
    blurb: 'Classify the equation first — the method follows from the class.',
  },
  {
    id: 'm-vectors', no: 10, weight: 7, name: 'Vector Algebra', emoji: '\u27A1', accent: '#f97316',
    book: 'NCERT Ch 10 · M.L. Aggarwal Ch 12',
    tag: 'Types of vectors, addition, components, section formula, scalar (dot) product, projection, vector (cross) product, area of a triangle and parallelogram, scalar triple product',
    blurb: 'i, j, k do the work — write every vector in components and the geometry becomes algebra.',
  },
  {
    id: 'm-3d', no: 11, weight: 6, name: 'Three Dimensional Geometry', emoji: '\u{1F4E6}', accent: '#ea580c',
    book: 'NCERT Ch 11 · M.L. Aggarwal Ch 13',
    tag: 'Direction cosines and ratios, equations of a line in space, angle between lines, shortest distance between skew lines, equations of a plane, angle between planes and between a line and a plane, distance of a point from a plane',
    blurb: 'Direction ratios first; every angle and distance formula eats them.',
  },
  {
    id: 'm-lpp', no: 12, weight: 5, name: 'Linear Programming', emoji: '\u{1F4CA}', accent: '#d97706',
    book: 'NCERT Ch 12 · M.L. Aggarwal Ch 14',
    tag: 'Objective function, constraints, feasible region, graphical solution, corner-point method, bounded and unbounded regions, optimisation word problems',
    blurb: 'The optimum is at a corner. List the corners, then test them all.',
  },
  {
    id: 'm-probability', no: 13, weight: 9, name: 'Probability', emoji: '\u{1F3B2}', accent: '#f59e0b',
    book: 'NCERT Ch 13 · M.L. Aggarwal Ch 15',
    tag: 'Conditional probability, multiplication theorem, independent events, total probability, Bayes’ theorem, random variables, probability distribution, mean and variance, Bernoulli trials and the binomial distribution',
    blurb: 'Write the conditioning event down before you multiply.',
  },
  {
    id: 'm-regression', no: 14, weight: 6, name: 'Linear Regression', emoji: '\u{1F4C9}', accent: '#f97316',
    book: 'ISC Section C · M.L. Aggarwal (ISC) Ch 12',
    tag: 'Scatter diagrams, lines of best fit, regression coefficients b_yx and b_xy, regression lines of y on x and x on y, coefficient of correlation, relation b_yx × b_xy = r², estimating one variable from the other',
    blurb: 'Two lines, not one: y on x to predict y, x on y to predict x.',
  },
  {
    id: 'm-commerce', no: 15, weight: 5, name: 'Application of Calculus in Commerce', emoji: '\u{1F4B0}', accent: '#d97706',
    book: 'ISC Section C · M.L. Aggarwal (ISC) Ch 13',
    tag: 'Cost, average cost and marginal cost; revenue, demand function and marginal revenue; profit and marginal profit; break-even analysis; maxima and minima of cost, revenue and profit functions',
    blurb: 'Every "marginal" is a derivative and every "average" is a division.',
  },
];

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
