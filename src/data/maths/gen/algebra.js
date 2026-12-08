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

/* ======================================================================
 * DEEPER: the inverse-trig identities, COMPUTED rather than picked
 * The four templates above draw from fixed lists of three to six items, so the
 * chapter could only ever show nineteen different questions. These build the
 * values from the identity itself, so every draw is a new angle.
 * ==================================================================== */

// tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1−xy)); the branch correction is the trap
defineMath({
  id: 'g-inv-sum-rad', unit: 'm-inverse', marks: 2, kind: 'numeric', topic: 'tan⁻¹x + tan⁻¹y with the branch correction',
  build: (rnd, t) => {
    const [x, y] = t.pick([[1, 2], [1, 3], [2, 3], [1, 4], [2, 5], [1 / 2, 1 / 3], [1 / 3, 1 / 4], [3, 4], [1 / 2, 2 / 3]]);
    const xy = x * y;
    const base = Math.atan((x + y) / (1 - xy));
    const sum = xy > 1 ? base + Math.PI : base;
    return {
      q: `Evaluate tan⁻¹(${t.num(x, 4)}) + tan⁻¹(${t.num(y, 4)}) in radians, as the principal value.`,
      a: t.dec(sum, 4), unit: 'rad', tol: 0.004,
      e: `tan⁻¹x + tan⁻¹y = tan⁻¹((x + y)/(1 − xy)) = tan⁻¹(${t.num((x + y) / (1 - xy), 4)}). Here xy = ${t.num(xy, 4)} ${xy > 1 ? '> 1' : '< 1'}, so the angle ${xy > 1 ? 'crosses π/2 and π must be added' : 'stays in the principal branch'}. The value is ${t.dec(sum, 4)} rad.`,
      why: 'Write the xy condition down before using the formula: above 1 the sum overshoots π/2 and the plain formula returns the angle minus π.',
      steps: [`Compute xy = ${t.num(xy, 4)}.`, xy > 1 ? 'xy > 1, so add π to the arctangent.' : 'xy < 1, so the plain formula applies.', `Answer ${t.dec(sum, 4)} rad.`],
    };
  },
});

// sin⁻¹x + cos⁻¹x = π/2 — the number inside is irrelevant, which is the lesson
defineMath({
  id: 'g-inv-complement', unit: 'm-inverse', marks: 1, kind: 'numeric', topic: 'Complementary inverse identities',
  build: (rnd, t) => {
    const v = t.pick([0.5, 1 / 3, 0.25, 2 / 3, 0.6, 0.8, -0.5, -0.6, 0, 1]);
    const mode = t.pick(['sincos', 'tancot', 'seccosec']);
    if (mode === 'tancot') {
      const k = t.pick([2, 3, 5, 1 / 2, 4]);
      return {
        q: `Evaluate tan⁻¹(${t.num(k, 4)}) + cot⁻¹(${t.num(k, 4)}) in radians.`,
        a: t.dec(Math.PI / 2, 4), unit: 'rad', tol: 0.004,
        e: 'tan⁻¹x + cot⁻¹x = π/2 for every x > 0. So the answer is π/2 = 1.5708 rad whatever x is.',
        why: 'tan⁻¹ and cot⁻¹ are complementary for all positive x, so the number inside the bracket never needs to be evaluated.',
        steps: ['Recall tan⁻¹x + cot⁻¹x = π/2.', 'The value of x is irrelevant while x > 0.', 'Answer π/2.'],
      };
    }
    if (mode === 'seccosec') {
      const k = t.pick([2, 3, 1.5, 4, -2]);
      return {
        q: `Evaluate sec⁻¹(${t.num(k, 4)}) + cosec⁻¹(${t.num(k, 4)}) in radians.`,
        a: t.dec(Math.PI / 2, 4), unit: 'rad', tol: 0.004,
        e: 'sec⁻¹x + cosec⁻¹x = π/2 for every x with |x| ≥ 1, so the answer is π/2 = 1.5708 rad.',
        why: 'The same complement pattern runs through all three pairs; only the domain changes (|x| ≥ 1 here).',
        steps: ['Recall sec⁻¹x + cosec⁻¹x = π/2.', 'Check |x| ≥ 1.', 'Answer π/2.'],
      };
    }
    return {
      q: `Evaluate sin⁻¹(${t.num(v, 4)}) + cos⁻¹(${t.num(v, 4)}) in radians.`,
      a: t.dec(Math.PI / 2, 4), unit: 'rad', tol: 0.004,
      e: 'sin⁻¹x + cos⁻¹x = π/2 for every x in [−1, 1], so the answer is π/2 = 1.5708 rad.',
      why: 'The identity holds for every value in the domain, including negative ones — that is what makes it worth memorising.',
      steps: ['Recall sin⁻¹x + cos⁻¹x = π/2.', 'Check x lies in [−1, 1].', 'Answer π/2.'],
    };
  },
});

// the doubling and tripling formulae, evaluated
defineMath({
  id: 'g-inv-multiple', unit: 'm-inverse', marks: 2, kind: 'numeric', topic: '2 tan⁻¹x and 3 tan⁻¹x',
  build: (rnd, t) => {
    const mode = t.pick(['double', 'triple', 'sin2']);
    if (mode === 'double') {
      const x = t.pick([1 / 7, 1 / 3, 1 / 2, 1 / 4, 2 / 3]);
      const v = (2 * x) / (1 - x * x);
      return {
        q: `Express 2 tan⁻¹(${t.num(x, 4)}) as tan⁻¹ of a single number, then give the value in radians.`,
        a: t.dec(Math.atan(v), 4), unit: 'rad', tol: 0.004,
        e: `2 tan⁻¹x = tan⁻¹(2x/(1 − x²)) while |x| < 1. So 2 tan⁻¹(${t.num(x, 4)}) = tan⁻¹(${t.num(v, 4)}) = ${t.dec(Math.atan(v), 4)} rad.`,
        why: 'Attach the condition |x| < 1 to the doubling formula: above it the doubled angle leaves the principal branch and the formula returns the wrong value.',
        steps: ['Apply 2 tan⁻¹x = tan⁻¹(2x/(1−x²)).', `Substitute x = ${t.num(x, 4)}.`, 'Evaluate in radians.'],
      };
    }
    if (mode === 'triple') {
      const x = t.pick([1 / 2, 1 / 3, 1 / 7, 1 / 4]);
      const sa = Math.atan(x);
      return {
        q: `Evaluate 3 tan⁻¹(${t.num(x, 4)}) in radians.`,
        a: t.dec(sa * 3, 4), unit: 'rad', tol: 0.004,
        e: `Find one angle first: tan⁻¹(${t.num(x, 4)}) = ${t.dec(sa, 4)} rad. Then 3 × ${t.dec(sa, 4)} = ${t.dec(sa * 3, 4)} rad. The triple-angle form tan⁻¹((3x − x³)/(1 − 3x²)) gives the same angle.`,
        why: 'The multiple-angle formulae for inverse tangents are only needed when the answer must be a single tan⁻¹; for a value, multiply the angle.',
        steps: ['Evaluate the single inverse tangent.', 'Multiply by 3.', 'Check the result is inside the principal branch.'],
      };
    }
    // p must be smaller than q so the sine of the angle is a proper fraction
    const [p, q2] = t.pick([[1, 2], [3, 5], [2, 3], [4, 5], [1, 3], [2, 5], [3, 4], [5, 13]]);
    const val = (2 * p * Math.sqrt(q2 * q2 - p * p)) / (q2 * q2);
    return {
      q: `Evaluate sin(2 sin⁻¹(${p}/${q2})).`,
      a: t.dec(val, 4), unit: '', tol: 0.004,
      e: `Let θ = sin⁻¹(${p}/${q2}), so sin θ = ${p}/${q2} and cos θ = ${t.dec(Math.sqrt(q2 * q2 - p * p) / q2, 4)} by Pythagoras. Then sin 2θ = 2 sin θ cos θ = ${t.dec(val, 4)}.`,
      why: 'Convert the inverse function into a right triangle first — sin⁻¹(p/q) means opposite p, hypotenuse q — and the double-angle formula does the rest.',
      steps: ['Draw the triangle for the inverse sine.', 'Read off sin θ and cos θ.', 'Apply sin 2θ = 2 sin θ cos θ.'],
    };
  },
});

// the branch rule, asked as multiple choice with computed options
defineMath({
  id: 'g-inv-branch', unit: 'm-inverse', marks: 1, kind: 'mcq', topic: 'Principal value intervals',
  build: (rnd, t) => {
    const bank = [
      ['The principal value branch of sin⁻¹x is', '[−π/2, π/2]', ['[0, π]', '(−π/2, π/2)', '[−π, π]'], 'sin⁻¹ inverts the sine restricted to [−π/2, π/2], the only interval where sine is one-one.'],
      ['The principal value branch of cos⁻¹x is', '[0, π]', ['[−π/2, π/2]', '(−π/2, π/2)', '[−π, π]'], 'cos⁻¹ inverts the cosine restricted to [0, π].'],
      ['The principal value branch of tan⁻¹x is', '(−π/2, π/2)', ['[0, π]', '[−π/2, π/2]', '[−π, π]'], 'The interval is open because tan is not defined at its endpoints.'],
      ['The value of sin⁻¹(sin 5π/6) is', 'π/6', ['5π/6', '−5π/6', 'π/3'], 'sin 5π/6 = 1/2, and the principal value of sin⁻¹(1/2) is π/6 — 5π/6 lies outside the branch.'],
      ['The value of cos⁻¹(cos 7π/6) is', '5π/6', ['7π/6', 'π/6', '−π/6'], 'cos 7π/6 = −√3/2, and cos⁻¹(−√3/2) inside [0, π] is 5π/6.'],
      ['The value of tan⁻¹(tan 3π/4) is', '−π/4', ['3π/4', 'π/4', '−3π/4'], 'tan 3π/4 = −1, and the principal value of tan⁻¹(−1) is −π/4.'],
      ['sin⁻¹x is defined for', 'x in [−1, 1]', ['x in [0, 1]', 'every real x', 'x in (−1, 1) only'], 'Sine only takes values between −1 and 1, so its inverse only accepts those.'],
      ['cos⁻¹(2x) is defined when', 'x in [−1/2, 1/2]', ['x in [−1, 1]', 'x in [0, 1/2]', 'every real x'], 'The argument must lie in [−1, 1], so −1 ≤ 2x ≤ 1.'],
      ['tan⁻¹(1/x) equals cot⁻¹x when', 'x > 0', ['x < 0', 'every x', '|x| = 1'], 'For negative x an extra π is needed, which is why the condition is part of the identity.'],
    ];
    const [q, right, wrongs, why] = t.pick(bank);
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});

// domain of a composite inverse — always the same double inequality
defineMath({
  id: 'g-inv-domain', unit: 'm-inverse', marks: 2, kind: 'numeric', topic: 'Domain of a composite inverse',
  build: (rnd, t) => {
    const a = t.pick([2, 3, 4, 5]);
    const b = t.pick([1, 2, 3, 0]);
    const lo = (-1 + b) / a;
    const hi = (1 + b) / a;
    const mode = t.pick(['length', 'upper']);
    if (mode === 'upper') {
      return {
        q: `Find the largest value of x for which sin⁻¹(${a}x − ${b}) is defined.`,
        a: t.dec(hi, 4), unit: '', tol: 0.004,
        e: `The argument must lie in [−1, 1]: −1 ≤ ${a}x − ${b} ≤ 1, so ${t.num(lo, 4)} ≤ x ≤ ${t.num(hi, 4)}. The largest value is ${t.dec(hi, 4)}.`,
        why: 'Every domain question for an inverse function is the same double inequality; solve it once and read off whichever endpoint is asked for.',
        steps: ['Write −1 ≤ argument ≤ 1.', 'Add the constant and divide by the coefficient.', 'Read off the endpoint.'],
      };
    }
    return {
      q: `Find the length of the domain of f(x) = sin⁻¹(${a}x − ${b}).`,
      a: t.dec(hi - lo, 4), unit: '', tol: 0.004,
      e: `−1 ≤ ${a}x − ${b} ≤ 1 gives ${t.num(lo, 4)} ≤ x ≤ ${t.num(hi, 4)}. The length is ${t.num(hi, 4)} − (${t.num(lo, 4)}) = ${t.dec(hi - lo, 4)}.`,
      why: 'The length of the domain is the distance between the two solutions of the double inequality — a useful shortcut worth knowing.',
      steps: ['Write −1 ≤ argument ≤ 1.', 'Solve for x.', 'Subtract the endpoints.'],
    };
  },
});

/* ======================================================================
 * DEEPER: continuity and differentiability (M.L. Aggarwal Ch 5 and 6)
 * The chapter had four templates and fifty-one distinct questions. These add
 * the shapes ISC actually sets: continuity at a point with two constants,
 * differentiability from first principles, and L'Hôpital's rule.
 * ==================================================================== */

defineMath({
  id: 'g-cont-two-constants', unit: 'm-continuity', marks: 4, kind: 'numeric', topic: 'Continuity with two unknowns',
  build: (rnd, t) => {
    const a = t.pick([1, 2, 3]);
    // f(x) = x² + a for x < 2 ; bx + 1 for x ≥ 2, continuous at 2 and f(2) = 4a - 1
    const left = 4 * 1 + a;
    const target = left;                     // value at the join
    const b = (target - 1) / 2;
    return {
      q: `The function f(x) = x² + ${a} for x < 2 and f(x) = bx + 1 for x ≥ 2 is continuous at x = 2. Find b.`,
      a: t.dec(b, 4), unit: '', tol: 0.002,
      e: `Left limit = 2² + ${a} = ${target}. Right limit = 2b + 1. Continuity needs them equal: 2b + 1 = ${target}, so b = ${t.dec(b, 4)}.`,
      why: 'Write the left limit, the right limit and the value, then equate — three lines, and the third line is the one students forget.',
      steps: ['Evaluate the left-hand branch at the join.', 'Evaluate the right-hand branch at the join.', 'Equate and solve for the unknown.'],
    };
  },
});

defineMath({
  id: 'g-diff-first-principles', unit: 'm-continuity', marks: 3, kind: 'numeric', topic: 'Derivative from first principles',
  build: (rnd, t) => {
    const a = t.pick([2, 3, 4]);
    const x0 = t.pick([1, 2, 3]);
    // f(x) = ax² → f'(x) = 2ax
    const d = 2 * a * x0;
    return {
      q: `Using first principles, find the derivative of f(x) = ${a}x² at x = ${x0}.`,
      a: d, unit: '', tol: 0.01,
      e: `f′(x) = lim(h→0) [${a}(x + h)² − ${a}x²]/h = lim(h→0) [${2 * a}xh + ${a}h²]/h = ${2 * a}x. At x = ${x0} that is ${d}.`,
      why: 'The h must cancel before you set h = 0; substituting h = 0 first gives 0/0 and no marks, even if the answer is right.',
      steps: ['Write the difference quotient.', 'Expand and cancel h.', 'Only then put h = 0, and substitute x.'],
    };
  },
});

defineMath({
  id: 'g-lhopital', unit: 'm-continuity', marks: 3, kind: 'numeric', topic: 'L’Hôpital’s rule',
  build: (rnd, t) => {
    const mode = t.pick(['sin', 'exp', 'log']);
    if (mode === 'sin') {
      const a = t.pick([2, 3, 4, 5]);
      return {
        q: `Evaluate lim(x→0) sin(${a}x)/x.`,
        a, unit: '', tol: 0.01,
        e: `Both the numerator and the denominator tend to 0, so the form is 0/0 and L’Hôpital applies: differentiate top and bottom to get ${a}cos(${a}x)/1, which tends to ${a} as x → 0.`,
        why: 'Check the form before applying the rule: L’Hôpital on a limit that is not 0/0 or ∞/∞ gives a wrong answer that looks like working.',
        steps: ['Confirm the 0/0 form.', 'Differentiate numerator and denominator separately.', 'Substitute x = 0.'],
      };
    }
    if (mode === 'exp') {
      const a = t.pick([1, 2, 3]);
      return {
        q: `Evaluate lim(x→0) (e^(${a}x) − 1)/x.`,
        a, unit: '', tol: 0.01,
        e: `The form is 0/0, so differentiate: ${a}e^(${a}x)/1, which tends to ${a} as x → 0.`,
        why: 'This is the definition of the derivative of e^(ax) at 0, which is why the answer is exactly a.',
        steps: ['Confirm the 0/0 form.', 'Differentiate once.', 'Substitute x = 0.'],
      };
    }
    const a = t.pick([1, 2, 3]);
    return {
      q: `Evaluate lim(x→0) ln(1 + ${a}x)/x.`,
      a, unit: '', tol: 0.01,
      e: `The form is 0/0. Differentiating gives (${a}/(1 + ${a}x))/1, which tends to ${a} as x → 0.`,
      why: 'The logarithm tends to ln 1 = 0, so the numerator vanishes with the denominator; that is what makes it an indeterminate form.',
      steps: ['Confirm the 0/0 form.', 'Differentiate numerator and denominator.', 'Substitute x = 0.'],
    };
  },
});

defineMath({
  id: 'g-cont-mcq-2', unit: 'm-continuity', marks: 1, kind: 'mcq', topic: 'Continuity and differentiability: the statements',
  build: (rnd, t) => {
    const bank = [
      ['A function continuous at x = a', 'need not be differentiable at a', ['must be differentiable at a', 'must have a corner at a', 'must be constant near a'], 'Continuity is necessary but not sufficient: |x| is continuous at 0 and has no derivative there.'],
      ['A function differentiable at x = a', 'must be continuous at a', ['need not be continuous at a', 'must have a maximum at a', 'must be a polynomial near a'], 'Differentiability is the stronger condition, so it implies continuity — never the other way round.'],
      ['f(x) = |x| at x = 0 is', 'continuous but not differentiable', ['differentiable but not continuous', 'both continuous and differentiable', 'neither'], 'The left derivative is −1 and the right derivative is +1, so the limit of the difference quotient does not exist.'],
      ['The number of points at which f(x) = |x − 1| + |x + 1| is not differentiable is', '2', ['0', '1', '3'], 'The expression has corners at x = 1 and x = −1, and nowhere else.'],
      ['Rolle’s theorem requires f to be', 'continuous on [a, b], differentiable on (a, b) and f(a) = f(b)', ['continuous and increasing on [a, b]', 'differentiable but not continuous', 'a polynomial on [a, b]'], 'All three conditions are hypotheses of the theorem; drop one and the conclusion can fail.'],
      ['If f is continuous on [a, b] then it', 'attains its maximum and minimum on [a, b]', ['must be differentiable', 'must be increasing', 'must be constant'], 'That is the extreme-value theorem, and it is why optimisation problems have solutions.'],
      ['lim(x→0) (sin x)/x equals', '1', ['0', '∞', '−1'], 'A 0/0 form; one application of L’Hôpital gives cos x/1 → 1.'],
      ['A function has a removable discontinuity at a when', 'the limit exists but does not equal f(a)', ['the left and right limits differ', 'the function is unbounded near a', 'the function is differentiable at a'], 'Redefining the single value f(a) removes the discontinuity, which is what makes it removable.'],
    ];
    const [q, right, wrongs, why] = t.pick(bank);
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});
