// ============ generators: relations, inverse trig, matrices, determinants, calculus ============
// Written to the chapter order of M.L. Aggarwal (ISC) and S.N. Dey, so the
// endless drill always lands on a chapter the student is actually being taught.
import { defineMath } from '../../../engine/gen.js';

/* how a book prints a sum: 6 + (−3), never "6 + -3" */
const sumOf = (nums) => nums.map((n, i) => {
  if (i === 0) return String(n);
  return n < 0 ? ` − ${Math.abs(n)}` : ` + ${n}`;
}).join('');



/* ---------------- Relations and Functions ---------------- */
defineMath({
  id: 'g-rel-composite', unit: 'm-relations', marks: 2, kind: 'numeric', topic: 'Composite function value',
  build: (rnd, t) => {
    const a = t.int(2, 4), b = t.int(-5, 5), c = t.int(2, 4), d = t.int(-5, 5), x = t.int(-3, 4);
    const gx = c * x + d, fg = a * gx + b;
    return {
      q: `If f(x) = ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} and g(x) = ${c}x ${d < 0 ? '−' : '+'} ${Math.abs(d)}, find (f∘g)(${x}).`,
      a: fg, unit: '', tol: 0.01,
      e: `g(${x}) = ${c}(${x}) ${d < 0 ? '−' : '+'} ${Math.abs(d)} = ${gx}. Then f(${gx}) = ${a}(${gx}) ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${fg}.`,
      why: 'f∘g means apply g first. The order matters — (g∘f)(x) would have given a different number.',
    };
  },
});

defineMath({
  id: 'g-rel-inverse-value', unit: 'm-relations', marks: 2, kind: 'numeric', topic: 'Value of an inverse function',
  build: (rnd, t) => {
    const a = t.int(2, 5), b = t.int(-6, 6), y = t.int(-4, 5);
    const x = (y - b) / a;         // could be fractional
    const chosen = t.dec(x, 2);
    // round the input too: 3(−1.99) + 5 must print as −0.97, not −0.9699999999998
    const yb = t.dec(a * chosen + b, 2);
    return {
      q: `Let f(x) = ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}, defined on R. Find f⁻¹(${yb}).`,
      a: t.dec((yb - b) / a, 3), unit: '', tol: 0.001,
      e: `Put y = ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} and solve for x: x = (y ${b < 0 ? '+' : '−'} ${Math.abs(b)})/${a}. With y = ${yb}, f⁻¹(${yb}) = ${t.dec((yb - b) / a, 3)}.`,
      why: 'f⁻¹ undoes f. Swap x and y first, then make y the subject — writing f⁻¹(x) = 1/f(x) is the classic error.',
    };
  },
});

defineMath({
  id: 'g-rel-binary', unit: 'm-relations', marks: 2, kind: 'numeric', topic: 'Binary operation',
  build: (rnd, t) => {
    const a = t.int(2, 6), b = t.int(2, 6);
    const v = a + b - a * b;
    return {
      q: `A binary operation * on Z is defined by a * b = a + b − ab. Find ${a} * ${b}.`,
      a: v, unit: '', tol: 0.01,
      e: `${a} * ${b} = ${a} + ${b} − ${a}×${b} = ${a + b} − ${a * b} = ${v}.`,
      why: 'Substitute exactly as defined — do not "simplify" the operation. The identity element of this operation is 0 and 1 is its own inverse.',
    };
  },
});

defineMath({
  id: 'g-rel-mcq', unit: 'm-relations', marks: 1, kind: 'mcq', topic: 'Types of relations',
  build: (rnd, t) => {
    const bank = [
      ['The relation R = {(1,1), (2,2), (3,3), (1,2), (2,1)} on A = {1, 2, 3} is', 'reflexive, symmetric and transitive', ['only reflexive', 'only symmetric', 'neither reflexive nor symmetric'], 'Every (a,a) is present, (1,2) is matched by (2,1), and the only composite pairs are (2,1)(1,2) → (2,2) and (1,2)(2,1) → (1,1), both present. So R is an equivalence relation.'],
      ['The relation "is perpendicular to" on the set of lines in a plane is', 'symmetric but not reflexive', ['reflexive and symmetric', 'transitive', 'an equivalence relation'], 'A line is never perpendicular to itself, so it is not reflexive; if l ⊥ m then m ⊥ l, so it is symmetric.'],
      ['The number of relations from a set with 3 elements to a set with 2 elements is', '2⁶ = 64', ['2⁵ = 32', '3² = 9', '2³ = 8'], 'A relation is a subset of A × B, which has 3 × 2 = 6 elements, so there are 2⁶ relations.'],
      ['A function f: R → R given by f(x) = x² is', 'neither one-one nor onto', ['one-one and onto', 'one-one but not onto', 'onto but not one-one'], 'f(2) = f(−2) so it is not one-one, and negative numbers are never reached, so it is not onto.'],
      ['The relation R = {(x, y) : x + y is even} on the integers is', 'an equivalence relation', ['only reflexive', 'only symmetric', 'not transitive'], 'x + x = 2x is even (reflexive); x + y even gives y + x even (symmetric); x + y and y + z even make x + z even (transitive).'],
    ];
    const [stem, right, wrongs, why] = t.pick(bank);
    return { ...t.mcq(right, wrongs), q: stem, e: why, why };
  },
});

/* ---------------- Inverse Trigonometric Functions ---------------- */
defineMath({
  id: 'g-inv-tan-sum', unit: 'm-inverse', marks: 2, kind: 'numeric', topic: 'tan⁻¹x + tan⁻¹y',
  build: (rnd, t) => {
    const pairs = [[1, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 4]];
    const [x, y] = t.pick(pairs);
    const xy = x * y;
    const sum = xy > 1 ? Math.PI + Math.atan((x + y) / (1 - xy)) : Math.atan((x + y) / (1 - xy));
    return {
      q: `Evaluate tan⁻¹${x} + tan⁻¹${y} in degrees (principal value).`,
      a: t.dec((sum * 180) / Math.PI, 2), unit: '°', tol: 0.5,
      e: `tan⁻¹${x} + tan⁻¹${y} = tan⁻¹((${x} + ${y})/(1 − ${xy})). Since xy = ${xy} ${xy > 1 ? '> 1' : '< 1'}, the answer is ${t.dec((sum * 180) / Math.PI, 2)}°.`,
      why: 'When xy > 1 the formula gains an extra π (or −π if both are negative) — that correction is the whole trap in this question.',
      steps: [`xy = ${xy}.`, xy > 1 ? 'xy > 1, so add π to the principal value.' : 'xy < 1, so the plain formula applies.', 'Convert radians to degrees by × 180/π.'],
    };
  },
});

defineMath({
  id: 'g-inv-principal', unit: 'm-inverse', marks: 2, kind: 'numeric', topic: 'Principal value of a composite inverse',
  build: (rnd, t) => {
    const opts = [
      ['sin⁻¹(sin(150°))', 30, '150° is outside [−90°, 90°], so reduce: sin 150° = sin 30°, hence 30°.'],
      ['cos⁻¹(cos(240°))', 120, 'cos 240° = −1/2 and cos⁻¹(−1/2) = 120° in [0°, 180°].'],
      ['tan⁻¹(tan(120°))', -60, 'tan 120° = −√3 and tan⁻¹(−√3) = −60° in (−90°, 90°).'],
      ['sin⁻¹(sin(210°))', -30, 'sin 210° = −1/2 and sin⁻¹(−1/2) = −30°.'],
      ['cos⁻¹(cos(−60°))', 60, 'cos is even, so cos(−60°) = cos 60° = 1/2, hence 60°.'],
    ];
    const [expr, val, why] = t.pick(opts);
    return { q: `Find the principal value of ${expr}.`, a: val, unit: '°', tol: 0.01, e: `${expr} = ${val}°. ${why}`, why };
  },
});

defineMath({
  id: 'g-inv-identity', unit: 'm-inverse', marks: 2, kind: 'numeric', topic: 'Inverse trig identity',
  build: (rnd, t) => {
    const opts = [
      ['sin⁻¹x + cos⁻¹x', 90, 'For every x in [−1, 1], sin⁻¹x + cos⁻¹x = π/2.'],
      ['tan⁻¹x + cot⁻¹x', 90, 'Valid for all real x: tan⁻¹x + cot⁻¹x = π/2.'],
      ['sec⁻¹x + cosec⁻¹x', 90, 'For |x| ≥ 1, sec⁻¹x + cosec⁻¹x = π/2.'],
    ];
    const [expr, val, why] = t.pick(opts);
    return { q: `Evaluate ${expr} (give the value in degrees, valid for the whole domain).`, a: val, unit: '°', tol: 0.01, e: `${expr} = π/2 = ${val}°. ${why}`, why };
  },
});

defineMath({
  id: 'g-inv-mcq', unit: 'm-inverse', marks: 1, kind: 'mcq', topic: 'Principal value branches',
  build: (rnd, t) => {
    const bank = [
      ['The principal value branch of sin⁻¹ has range', '[−π/2, π/2]', ['[0, π]', '(−π/2, π/2)', '[−π, π]'], 'sin⁻¹ gives the angle in [−π/2, π/2], where sin is one-one.'],
      ['The value of sin⁻¹(−1/2) is', '−π/6', ['5π/6', '−π/3', '7π/6'], 'The principal branch is [−π/2, π/2], so the answer is −π/6, not 5π/6.'],
      ['The domain of cos⁻¹(2x) is', '[−1/2, 1/2]', ['[−2, 2]', '[0, 1]', 'R'], 'Require −1 ≤ 2x ≤ 1, so −1/2 ≤ x ≤ 1/2.'],
      ['tan⁻¹(1) + tan⁻¹(2) + tan⁻¹(3) equals', 'π', ['π/2', '3π/4', '0'], 'tan⁻¹1 + tan⁻¹2 = tan⁻¹(−3) + π = 3π/4, and adding tan⁻¹3 gives π.'],
      ['The value of cos⁻¹(cos(7π/6)) is', '5π/6', ['7π/6', 'π/6', '−7π/6'], '7π/6 is outside [0, π]; cos(7π/6) = −√3/2 and cos⁻¹(−√3/2) = 5π/6.'],
    ];
    const [stem, right, wrongs, why] = t.pick(bank);
    return { ...t.mcq(right, wrongs), q: stem, e: why, why };
  },
});

/* ---------------- Matrices ---------------- */
defineMath({
  id: 'g-mat-det2', unit: 'm-matrices', marks: 1, kind: 'numeric', topic: 'Determinant of a 2 × 2 matrix',
  build: (rnd, t) => {
    const a = t.int(-5, 6), b = t.int(-5, 6), c = t.int(-5, 6), d = t.int(-5, 6);
    const det = a * d - b * c;
    return {
      q: `If A = [[${a}, ${b}], [${c}, ${d}]], find |A|.`,
      a: det, unit: '', tol: 0.01,
      e: `|A| = (${a})(${d}) − (${b})(${c}) = ${a * d} − (${b * c}) = ${det}.`,
      why: 'Main diagonal product minus the other diagonal. Keep the brackets: the second term is a product with its own sign.',
    };
  },
});

defineMath({
  id: 'g-mat-element', unit: 'm-matrices', marks: 2, kind: 'numeric', topic: 'Element of a matrix product',
  build: (rnd, t) => {
    const r = () => t.int(-3, 4);
    const [a11, a12, a21, a22] = [r(), r(), r(), r()];
    const [b11, b12, b21, b22] = [r(), r(), r(), r()];
    const e21 = a21 * b11 + a22 * b21;
    return {
      q: `A = [[${a11}, ${a12}], [${a21}, ${a22}]] and B = [[${b11}, ${b12}], [${b21}, ${b22}]]. Find the element in the 2nd row, 1st column of AB.`,
      a: e21, unit: '', tol: 0.01,
      e: `(AB)₂₁ = (row 2 of A)·(column 1 of B) = (${a21})(${b11}) + (${a22})(${b21}) = ${sumOf([a21 * b11, a22 * b21])} = ${e21}.`,
      why: 'Row times column, and the index tells you which: 2nd row of the LEFT matrix, 1st column of the RIGHT one.',
    };
  },
});

defineMath({
  id: 'g-mat-mcq', unit: 'm-matrices', marks: 1, kind: 'mcq', topic: 'Properties of matrices',
  build: (rnd, t) => {
    const bank = [
      ['If A and B are symmetric matrices of the same order, then AB − BA is', 'skew-symmetric', ['symmetric', 'zero', 'neither symmetric nor skew-symmetric'], 'Transpose: (AB − BA)ᵀ = BᵀAᵀ − AᵀBᵀ = BA − AB = −(AB − BA).'],
      ['A square matrix A is skew-symmetric if', 'Aᵀ = −A', ['Aᵀ = A', 'A² = A', 'A⁻¹ = A'], 'The diagonal of a skew-symmetric matrix must be zero.'],
      ['Every square matrix can be written uniquely as', 'the sum of a symmetric and a skew-symmetric matrix', ['a product of two symmetric matrices', 'a symmetric matrix only', 'a diagonal matrix'], 'A = ½(A + Aᵀ) + ½(A − Aᵀ), and the two halves are symmetric and skew-symmetric.'],
      ['If A is a 3 × 4 matrix and B is a 4 × 2 matrix, the order of AB is', '3 × 2', ['4 × 4', '2 × 3', 'undefined'], 'The inner orders (4 and 4) must match; the answer takes the outer ones: 3 × 2.'],
      ['If A is a non-singular symmetric matrix, then A⁻¹ is', 'symmetric', ['skew-symmetric', 'singular', 'not defined'], '(A⁻¹)ᵀ = (Aᵀ)⁻¹ = A⁻¹, so A⁻¹ is symmetric too.'],
    ];
    const [stem, right, wrongs, why] = t.pick(bank);
    return { ...t.mcq(right, wrongs), q: stem, e: why, why };
  },
});

/* ---------------- Determinants ---------------- */
defineMath({
  id: 'g-det3', unit: 'm-determinants', marks: 3, kind: 'numeric', topic: 'Determinant of a 3 × 3 matrix',
  build: (rnd, t) => {
    const v = () => t.int(-4, 5);
    const [a, b, c, d, e, f, g, h, i] = [v(), v(), v(), v(), v(), v(), v(), v(), v()];
    const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
    return {
      q: `Evaluate the determinant |${a} ${b} ${c}; ${d} ${e} ${f}; ${g} ${h} ${i}| (rows separated by semicolons).`,
      a: det, unit: '', tol: 0.01,
      e: `Expanding along the first row: (${a})[(${e})(${i}) − (${f})(${h})] − (${b})[(${d})(${i}) − (${f})(${g})] + (${c})[(${d})(${h}) − (${e})(${g})] = ${det}.`,
      why: 'The signs along the first row are + − +. Dropping that middle minus sign is the most common mistake in this question.',
    };
  },
});

defineMath({
  id: 'g-det-area', unit: 'm-determinants', marks: 2, kind: 'numeric', topic: 'Area of a triangle by determinants',
  build: (rnd, t) => {
    const x1 = t.int(-3, 3), y1 = t.int(-3, 3);
    const x2 = x1 + t.int(1, 4), y2 = y1 + t.int(-2, 3);
    const x3 = x1 + t.int(-2, 3), y3 = y1 + t.int(2, 5);
    const det = x1 * (y2 - y3) - y1 * (x2 - x3) + (x2 * y3 - x3 * y2);
    const area = Math.abs(det) / 2;
    return {
      q: `Find the area of the triangle with vertices (${x1}, ${y1}), (${x2}, ${y2}) and (${x3}, ${y3}).`,
      a: t.dec(area, 2), unit: 'sq units', tol: 0.01,
      e: `Area = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)| = ½|(${x1})(${y2 - y3}) + (${x2})(${y3 - y1}) + (${x3})(${y1 - y2})| = ½|${sumOf([x1 * (y2 - y3), x2 * (y3 - y1), x3 * (y1 - y2)])}| = ½|${det}| = ${t.dec(area, 2)}.`,
      why: 'The area is always positive, so take the modulus. If the determinant comes out zero the three points are collinear.',
    };
  },
});

defineMath({
  id: 'g-det-cramer', unit: 'm-determinants', marks: 3, kind: 'numeric', topic: 'Solving a 2 × 2 system by determinants',
  build: (rnd, t) => {
    const x = t.int(-4, 5), y = t.int(-4, 5);
    const a = t.pick([1, 2, 3, 4]), b = t.pick([1, 2, 3, -1, -2]);
    const c = t.pick([1, 2, 3, -3, -1]), d = t.pick([2, 3, 4, -2, 5]);
    const det = a * d - b * c;
    // The new edit_file
    if (!det) return null;      // D = 0: no unique solution, so not a one-answer question
    const e1 = a * x + b * y, e2 = c * x + d * y;
    return {
      q: `Solve ${a}x + (${b})y = ${e1} and ${c}x + (${d})y = ${e2} for x.`,
      a: x, unit: '', tol: 0.001,
      e: `D = (${a})(${d}) − (${b})(${c}) = ${det}, D_x = (${e1})(${d}) − (${b})(${e2}) = ${e1 * d - b * e2}. x = D_x/D = ${x}.`,
      why: 'Cramer’s rule replaces one column with the constants. Check by substituting back — it takes five seconds and catches every sign error.',
    };
  },
});

/* ---------------- Continuity and Differentiability ---------------- */
defineMath({
  id: 'g-cont-limit', unit: 'm-continuity', marks: 2, kind: 'numeric', topic: 'Limit by factorising',
  build: (rnd, t) => {
    const a = t.int(1, 6);
    const v = 2 * a;                      // lim (x²−a²)/(x−a) = 2a
    return {
      q: `Evaluate lim(x→${a}) (x² − ${a * a})/(x − ${a}).`,
      a: v, unit: '', tol: 0.01,
      e: `Factorise: (x² − ${a * a}) = (x − ${a})(x + ${a}), so the fraction is x + ${a} for x ≠ ${a}. The limit is ${a} + ${a} = ${v}.`,
      why: '0/0 is not an answer — cancel the common factor first, then substitute.',
    };
  },
});

defineMath({
  id: 'g-cont-k', unit: 'm-continuity', marks: 3, kind: 'numeric', topic: 'Continuity: finding k',
  build: (rnd, t) => {
    const a = t.int(1, 4);
    // f(x) = x² + 1 for x < a and kx for x ≥ a: continuity needs a² + 1 = ka
    const kk = (a * a + 1) / a;
    return {
      q: `The function f(x) = x² + 1 for x < ${a} and f(x) = kx for x ≥ ${a} is continuous at x = ${a}. Find k.`,
      a: t.dec(kk, 4), unit: '', tol: 0.001,
      e: `Left-hand limit = ${a}² + 1 = ${a * a + 1}. Right-hand limit = ${a === 1 ? '' : a}k. For continuity the two must agree, so k = ${a * a + 1}/${a} = ${t.dec(kk, 4)}.`,
      why: 'Continuity at a point means the left limit, the right limit and the value all agree — write all three, then equate.',
    };
  },
});

defineMath({
  id: 'g-cont-derivative', unit: 'm-continuity', marks: 2, kind: 'numeric', topic: 'Derivative at a point',
  build: (rnd, t) => {
    const a = t.pick([1, 2, 3]);
    const b = t.pick([2, 3, 4, 5]);
    const x0 = t.pick([1, 2, -1]);
    const dy = 3 * a * x0 * x0 + 2 * b * x0;   // y = a x³ + b x²
    return {
      q: `If y = ${a}x³ + ${b}x², find dy/dx at x = ${x0}.`,
      a: dy, unit: '', tol: 0.01,
      e: `dy/dx = ${3 * a}x² + ${2 * b}x. At x = ${x0}: ${3 * a}(${x0 * x0}) + ${2 * b}(${x0}) = ${dy}.`,
      why: 'Differentiate first and substitute second — substituting before differentiating is the mark that disappears.',
    };
  },
});

defineMath({
  id: 'g-cont-mcq', unit: 'm-continuity', marks: 1, kind: 'mcq', topic: 'Continuity and differentiability',
  build: (rnd, t) => {
    const bank = [
      ['The function f(x) = |x| at x = 0 is', 'continuous but not differentiable', ['differentiable but not continuous', 'both continuous and differentiable', 'neither'], 'The graph has no break (continuous) but a corner, so the left and right derivatives are −1 and 1.'],
      ['If f is differentiable at x = a, then f is', 'continuous at x = a', ['not necessarily continuous', 'necessarily discontinuous', 'unbounded'], 'Differentiability implies continuity; the converse fails (|x| at 0).'],
      ['The derivative of sin(x²) with respect to x is', '2x cos(x²)', ['cos(x²)', '2x sin(x²)', 'x² cos(x²)'], 'Chain rule: bring down 2x, then differentiate the sine.'],
      ['d/dx (x^x) equals', 'x^x(1 + ln x)', ['x·x^(x−1)', 'x^x ln x', 'x^x'], 'Write x^x = e^(x ln x) and use the chain and product rules.'],
      ['The function f(x) = [x] (greatest integer) at x = 1 is', 'discontinuous', ['continuous', 'differentiable', 'constant'], 'The value jumps from 0 to 1 at x = 1.'],
    ];
    const [stem, right, wrongs, why] = t.pick(bank);
    return { ...t.mcq(right, wrongs), q: stem, e: why, why };
  },
});

/* ---------------- Application of Derivatives ---------------- */
defineMath({
  id: 'g-app-tangent', unit: 'm-appderiv', marks: 2, kind: 'numeric', topic: 'Slope of the tangent',
  build: (rnd, t) => {
    const a = t.int(1, 3), x0 = t.int(-2, 3);
    // a non-zero linear term keeps the curve a genuine quadratic with a slope
    // that depends on both coefficients
    let b = t.int(-4, 4);
    for (let i = 0; i < 6 && b === 0; i += 1) b = t.int(-4, 4);
    if (b === 0) b = 2;
    const slope = 2 * a * x0 + b;
    return {
      q: `Find the slope of the tangent to the curve y = ${t.poly([[a, 'x²'], [b, 'x']])} at x = ${x0}.`,
      a: slope, unit: '', tol: 0.01,
      e: `dy/dx = ${t.poly([[2 * a, 'x'], [b, '']])}. At x = ${x0} the slope is ${2 * a}(${x0}) ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${slope}.`,
      why: 'The derivative IS the slope of the tangent. For the normal, take the negative reciprocal.',
    };
  },
});

defineMath({
  id: 'g-app-rate', unit: 'm-appderiv', marks: 3, kind: 'numeric', topic: 'Rate of change',
  build: (rnd, t) => {
    const r = t.pick([2, 3, 4, 5]);
    const dr = t.pick([0.1, 0.2, 0.5]);
    const dV = 4 * Math.PI * r * r * dr;
    return {
      q: `The radius of a sphere is increasing at ${dr} cm s⁻¹. Find the rate at which its volume is increasing when the radius is ${r} cm.`,
      a: t.dec(dV, 2), unit: 'cm³ s⁻¹', tol: Math.abs(dV) * 0.02,
      e: `V = (4/3)πr³ ⇒ dV/dt = 4πr²(dr/dt) = 4π(${r})²(${dr}) = ${t.dec(dV, 2)} cm³ s⁻¹.`,
      why: 'Related rates: differentiate the relation between the quantities with respect to time, then substitute the instant asked for.',
    };
  },
});

defineMath({
  id: 'g-app-max', unit: 'm-appderiv', marks: 3, kind: 'numeric', topic: 'Maximum and minimum values',
  build: (rnd, t) => {
    const a = t.pick([1, 2, 3]);
    const b = t.pick([-9, -6, -3]);
    // y = a x³ + b x → critical at x = ±sqrt(-b/(3a))
    const xc = Math.sqrt(-b / (3 * a));
    const ymin = a * xc ** 3 + b * xc;
    return {
      q: `Find the maximum value of y = ${a}x³ ${b < 0 ? '−' : '+'} ${Math.abs(b)}x for x < 0 (local maximum), giving the value of y at the critical point.`,
      a: t.dec(Math.abs(ymin), 3), unit: '', tol: Math.abs(ymin) * 0.02,
      e: `dy/dx = ${3 * a}x² ${b < 0 ? '−' : '+'} ${Math.abs(b)} = 0 ⇒ x = ±${t.dec(xc, 4)}. The second derivative 6ax is negative at the negative root, so that is the local maximum. y = ${t.dec(Math.abs(ymin), 3)}.`,
      why: 'A stationary point is only classified once you test it: f″ < 0 is a maximum, f″ > 0 a minimum, f″ = 0 inconclusive.',
    };
  },
});

defineMath({
  id: 'g-app-mcq', unit: 'm-appderiv', marks: 1, kind: 'mcq', topic: 'Increasing and decreasing functions',
  build: (rnd, t) => {
    const bank = [
      ['The function f(x) = x² − 4x + 3 is increasing on', '(2, ∞)', ['(−∞, 2)', '(−∞, ∞)', '(0, 4)'], 'f′(x) = 2x − 4 > 0 when x > 2.'],
      ['The maximum value of f(x) = −x² + 6x − 5 is', '4', ['1', '5', '9'], 'f′(x) = −2x + 6 = 0 gives x = 3, and f(3) = 4 (concave down, so a maximum).'],
      ['The curve y = x³ − 3x has a local minimum at', 'x = 1', ['x = −1', 'x = 0', 'x = 3'], 'f′ = 3x² − 3 = 0 gives x = ±1; f″ = 6x > 0 at x = 1, a minimum.'],
      ['If the rate of change of a quantity is zero at a point, then the point is', 'a stationary point', ['always a maximum', 'always a minimum', 'a point of discontinuity'], 'Zero derivative means a horizontal tangent; whether it is a max, a min or a point of inflection needs the second derivative.'],
      ['The function f(x) = e^x is', 'increasing everywhere', ['decreasing everywhere', 'increasing only for x > 0', 'constant'], 'f′(x) = e^x > 0 for every x.'],
    ];
    const [stem, right, wrongs, why] = t.pick(bank);
    return { ...t.mcq(right, wrongs), q: stem, e: why, why };
  },
});
