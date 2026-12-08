// ============ mathematics: the methods ISC sets, declared ============
/**
 * Several maths chapters could produce fewer than a hundred distinct questions
 * (Inverse Trigonometry 114, Continuity 83, LPP 79, Applications of Integrals
 * 148, Integrals 170). Each template below is one METHOD with a declared
 * variation, so the whole space of that method can be enumerated and proved
 * format by format.
 */
import { defineMath } from '../../../engine/gen.js';

const pickOf = (arr) => arr;

/* ---------------------------------------------------- inverse trigonometry */
defineMath({
  id: 'g2-inv-conversion', kind: 'text', unit: 'm-inverse', marks: 2,
  topic: 'Converting between inverse functions',
  vary: [['mode', ['sin-cos', 'tan-cot', 'sec-cosec'], 'identity'], ['s', [1, -1], 'sign']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['sin-cos', 'tan-cot', 'sec-cosec']);
    const s = t.choose('s', [1, -1]);
    if (mode === 'sin-cos') {
      return {
        q: `Express cos⁻¹(${s === 1 ? 'x' : '−x'}) in terms of sin⁻¹x, giving the condition on x.`,
        a: 'cos⁻¹x = π/2 − sin⁻¹x, valid for −1 ≤ x ≤ 1.',
        steps: ['Use sin⁻¹x + cos⁻¹x = π/2.', 'Rearrange for cos⁻¹.', 'State the domain −1 ≤ x ≤ 1.'],
        why: 'The pair sin⁻¹/cos⁻¹ are complementary for every x in [−1, 1] — including negative x, which is where students wrongly assume a sign change.',
        e: 'π/2 − sin⁻¹x, for x in [−1, 1].',
        accept: ['π/2 − sin⁻¹x', 'pi/2 - asin'],
      };
    }
    if (mode === 'tan-cot') {
      return {
        q: `Express cot⁻¹(${s === 1 ? 'x' : '−x'}) in terms of tan⁻¹x, giving the condition on x.`,
        a: s === 1 ? 'cot⁻¹x = π/2 − tan⁻¹x, valid for all real x.' : 'cot⁻¹(−x) = π − cot⁻¹x, and cot⁻¹x = π/2 − tan⁻¹x for all real x.',
        steps: ['Use tan⁻¹x + cot⁻¹x = π/2 for x > 0.', 'For negative x remember cot⁻¹(−x) = π − cot⁻¹x.', 'Write the final form with its condition.'],
        why: 'The complement identity is stated for x > 0; extending it to negative x needs the odd/even behaviour, which is why the condition belongs in the answer.',
        e: 'π/2 − tan⁻¹x for x > 0.',
        accept: ['π/2'],
      };
    }
    return {
      q: 'Express cosec⁻¹x in terms of sec⁻¹x, giving the condition on x.',
      a: 'cosec⁻¹x = π/2 − sec⁻¹x, valid for |x| ≥ 1.',
      steps: ['Use sec⁻¹x + cosec⁻¹x = π/2.', 'Rearrange.', 'State |x| ≥ 1, the domain of both.'],
      why: 'The domain of both functions is |x| ≥ 1, not |x| ≤ 1 — that is the mark most often lost here.',
      e: 'π/2 − sec⁻¹x for |x| ≥ 1.',
      accept: ['π/2'],
    };
  },
});

defineMath({
  id: 'g2-inv-simplify', unit: 'm-inverse', marks: 3,
  topic: 'Simplifying a nested inverse expression',
  vary: [['triple', [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 12, 15]], 'right triangle'],
    ['mode', ['sin-cos', 'tan-sin', 'cos-tan'], 'nesting']],
  build: (rnd, t) => {
    const triple = t.choose('triple', [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 12, 15]]);
    const mode = t.choose('mode', ['sin-cos', 'tan-sin', 'cos-tan']);
    // every one of these is a real right triangle, so the ratio is exact
    const [a, b, c] = triple;
    if (mode === 'sin-cos') {
      return {
        q: `Evaluate cos(sin⁻¹(${a}/${c})), giving the exact fraction.`,
        a: t.dec(b / c, 5), unit: '', tol: 0.005,
        e: `Let θ = sin⁻¹(${a}/${c}), so the opposite side is ${a} and the hypotenuse ${c}. By Pythagoras the adjacent side is ${b}, so cos θ = ${b}/${c} = ${t.dec(b / c, 4)}.`,
        why: `The triple ${a}-${b}-${c} is a Pythagorean triple, so the third side is a whole number — which is exactly why the board uses these numbers.`,
        steps: ['Set θ = the inverse sine.', 'Opposite = ' + a + ', hypotenuse = ' + c + '.', 'Third side by Pythagoras, then read the cosine.'],
      };
    }
    if (mode === 'tan-sin') {
      return {
        q: `Evaluate sin(tan⁻¹(${a}/${b})), giving the exact fraction.`,
        a: t.dec(a / c, 5), unit: '', tol: 0.005,
        e: `Let θ = tan⁻¹(${a}/${b}), so opposite = ${a} and adjacent = ${b}, giving hypotenuse ${c}. Then sin θ = ${a}/${c} = ${t.dec(a / c, 4)}.`,
        why: 'The inverse tangent fixes two sides; the sine needs the hypotenuse, which comes from Pythagoras and is a whole number for a Pythagorean triple.',
        steps: ['Set θ = the inverse tangent.', `Label ${a} opposite and ${b} adjacent.`, 'Hypotenuse by Pythagoras, then the sine.'],
      };
    }
    return {
      q: `Evaluate tan(cos⁻¹(${b}/${c})), giving the exact fraction.`,
      a: t.dec(a / b, 5), unit: '', tol: 0.006,
      e: `Let θ = cos⁻¹(${b}/${c}), so adjacent = ${b} and hypotenuse = ${c}. The opposite side is ${a}, so tan θ = ${a}/${b} = ${t.dec(a / b, 4)}.`,
      why: 'Cosine fixes adjacent and hypotenuse, so the tangent needs the leftover side — read it off the triple, not from a calculator.',
      steps: ['Set θ = the inverse cosine.', `Adjacent = ${b}, hypotenuse = ${c}.`, 'Opposite by Pythagoras, then divide.'],
    };
  },
});

defineMath({
  id: 'g2-inv-solve', unit: 'm-inverse', marks: 3,
  topic: 'Solving an inverse trigonometric equation',
  vary: [['mode', ['tan-sum', 'sin-double', 'cos-double'], 'equation type'], ['x', [1 / 2, 1 / 3, 1 / 4, 1 / 5, 2 / 3, 3 / 4], 'parameter']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['tan-sum', 'sin-double', 'cos-double']);
    const x = t.choose('x', [1 / 2, 1 / 3, 1 / 4, 1 / 5, 2 / 3, 3 / 4]);
    if (mode === 'tan-sum') {
      const val = Math.atan(x) * 2;
      return {
        q: `Solve for x: tan⁻¹(${t.num(x, 4)}) + tan⁻¹(${t.num(x, 4)}) = ${t.dec(val, 4)} radians is given. Find x in the form a/b.`,
        a: t.dec(x, 4), unit: '', tol: 0.004,
        e: `The equation is 2 tan⁻¹x = ${t.dec(val, 4)}, so tan⁻¹x = ${t.dec(val / 2, 4)} and x = tan(${t.dec(val / 2, 4)}) = ${t.dec(x, 4)}.`,
        why: 'Halve the angle BEFORE taking the tangent; taking tan of the whole left side loses the factor of two.',
        steps: ['Divide both sides by 2.', 'Take the tangent of both sides.', 'Check the answer lies in the principal branch.'],
      };
    }
    if (mode === 'sin-double') {
      const val = 2 * Math.asin(x);
      return {
        q: `If sin⁻¹x = ${t.dec(Math.asin(x), 4)} rad, find x and then sin(2 sin⁻¹x).`,
        a: t.dec(2 * x * Math.sqrt(1 - x * x), 5), unit: '', tol: 0.005,
        e: `x = sin(${t.dec(Math.asin(x), 4)}) = ${t.num(x, 4)}. Then sin(2θ) = 2 sin θ cos θ = 2 × ${t.num(x, 4)} × ${t.dec(Math.sqrt(1 - x * x), 5)} = ${t.dec(2 * x * Math.sqrt(1 - x * x), 5)}.`,
        why: 'The double-angle formula turns the nested inverse into ordinary trigonometry — two multiplications, no inverse functions left.',
        steps: ['Recover x from the inverse sine.', 'cos θ = √(1 − x²).', 'Apply sin 2θ = 2 sin θ cos θ.'],
      };
    }
    const val = Math.acos(x);
    return {
      q: `If cos⁻¹x = ${t.dec(val, 4)} rad, find x and then cos(2 cos⁻¹x).`,
      a: t.dec(2 * x * x - 1, 5), unit: '', tol: 0.005,
      e: `x = cos(${t.dec(val, 4)}) = ${t.num(x, 4)}. Then cos 2θ = 2cos²θ − 1 = 2(${t.num(x, 4)})² − 1 = ${t.dec(2 * x * x - 1, 5)}.`,
      why: 'For cosines the double-angle identity is 2cos²θ − 1, which needs no square root — the neatest of the three forms.',
      steps: ['Recover x from the inverse cosine.', 'Square it.', 'Apply cos 2θ = 2cos²θ − 1.'],
    };
  },
});

defineMath({
  id: 'g2-inv-derivative', unit: 'm-inverse', marks: 3,
  topic: 'Derivative of an inverse trigonometric function',
  vary: [['mode', ['asin', 'atan', 'acos', 'asin-composite', 'atan-composite'], 'function'], ['x', [0, 0.5, 1 / 3, -0.5, 0.25], 'point']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['asin', 'atan', 'acos', 'asin-composite', 'atan-composite']);
    if (mode === 'asin') {
      const x = t.choose('x', [0, 0.5, -0.5, 0.25]);
      const d = 1 / Math.sqrt(1 - x * x);
      return {
        q: `Differentiate sin⁻¹x and hence find its derivative at x = ${x}.`,
        a: t.dec(d, 4), unit: '', tol: 0.005,
        e: `d/dx(sin⁻¹x) = 1/√(1 − x²). At x = ${x} this is 1/√(1 − ${t.num(x * x, 4)}) = ${t.dec(d, 4)}.`,
        why: 'The derivative exists only for |x| < 1 — at the endpoints the tangent to the curve is vertical and the derivative does not exist.',
        steps: ['Quote d/dx(sin⁻¹x) = 1/√(1 − x²).', 'Square x and subtract from 1.', 'Take the root and invert.'],
      };
    }
    if (mode === 'atan') {
      const x = t.choose('x', [0, 0.5, -0.5, 0.25]);
      const d = 1 / (1 + x * x);
      return {
        q: `Differentiate tan⁻¹x and hence find its derivative at x = ${x}.`,
        a: t.dec(d, 4), unit: '', tol: 0.005,
        e: `d/dx(tan⁻¹x) = 1/(1 + x²). At x = ${x} that is 1/(1 + ${t.num(x * x, 4)}) = ${t.dec(d, 4)}.`,
        why: 'The tangent inverse is defined for every real x, so unlike the sine inverse this derivative never fails.',
        steps: ['Quote d/dx(tan⁻¹x) = 1/(1 + x²).', 'Square x.', 'Add one and invert.'],
      };
    }
    if (mode === 'acos') {
      const x = t.choose('x', [0, 0.5, -0.5, 0.25]);
      const d = -1 / Math.sqrt(1 - x * x);
      return {
        q: `Differentiate cos⁻¹x and hence find its derivative at x = ${x}.`,
        a: t.dec(d, 4), unit: '', tol: 0.006,
        e: `d/dx(cos⁻¹x) = −1/√(1 − x²). At x = ${x} this is −1/√(1 − ${t.num(x * x, 4)}) = ${t.dec(d, 4)}.`,
        why: 'The minus sign is the only difference from the sine inverse, and forgetting it is the single most common error in this topic.',
        steps: ['Quote the derivative with its minus sign.', 'Square x and subtract from 1.', 'Divide −1 by the root.'],
      };
    }
    if (mode === 'asin-composite') {
      const a = t.pick([2, 3, 4]);
      const x = 0;
      const d = a;
      return {
        q: `Differentiate sin⁻¹(${a}x) and find its derivative at x = 0.`,
        a: d, unit: '', tol: 0.01,
        e: `d/dx sin⁻¹(${a}x) = ${a}/√(1 − ${a * a}x²). At x = 0 that is ${a}/1 = ${a}.`,
        why: 'The chain rule brings the inner ${a} to the top; at x = 0 the denominator is 1, which is why the answer is just the coefficient.',
        steps: ['Differentiate the outer function.', 'Multiply by the derivative of the inside.', 'Substitute x = 0.'],
      };
    }
    const a = t.pick([2, 3, 4]);
    return {
      q: `Differentiate tan⁻¹(${a}x) and find its derivative at x = 0.`,
      a: a, unit: '', tol: 0.01,
      e: `d/dx tan⁻¹(${a}x) = ${a}/(1 + ${a * a}x²). At x = 0 this is ${a}/1 = ${a}.`,
      why: 'Same chain-rule pattern as the sine inverse, but with a plus sign and no square root.',
      steps: ['Differentiate the outer function.', 'Multiply by the inner derivative.', 'Substitute x = 0.'],
    };
  },
});

/* ---------------------------------------------------- linear programming */
defineMath({
  id: 'g2-lpp-vertex', unit: 'm-lpp', marks: 4,
  topic: 'Corner points and the optimum',
  vary: [['a', [1, 2, 3], 'first coefficient'], ['b', [1, 2, 3], 'second coefficient'], ['mode', ['max', 'min'], 'optimisation']],
  build: (rnd, t) => {
    const a = t.choose('a', [1, 2, 3]);
    const b = t.choose('b', [1, 2, 3]);
    const mode = t.choose('mode', ['max', 'min']);
    // region x >= 0, y >= 0, x + y <= 6, x + 2y <= 8
    const vertices = [[0, 0], [6, 0], [0, 4], [4, 2]];
    const vals = vertices.map(([x, y]) => a * x + b * y);
    const best = mode === 'max' ? Math.max(...vals) : Math.min(...vals);
    const at = vertices[vals.indexOf(best)];
    return {
      q: `Maximise/minimise Z = ${a}x + ${b}y subject to x ≥ 0, y ≥ 0, x + y ≤ 6, x + 2y ≤ 8. Find the optimum value of Z and where it occurs.`,
      a: best, unit: '', tol: 0.01,
      e: `The corner points are (0,0), (6,0), (0,4) and the intersection of x + y = 6 with x + 2y = 8, which is (4,2). Z at these is ${vals.join(', ')}. The ${mode === 'max' ? 'largest' : 'smallest'} is ${best}, at (${at[0]}, ${at[1]}).`,
      why: 'The optimum of a linear function over a polygon is always at a corner — that is the corner-point theorem, and it is why only four points need checking.',
      steps: ['Draw the feasible region.', 'Find every corner, including the intersection of the two slanted lines.', 'Evaluate Z at each corner and pick the best.'],
    };
  },
});

defineMath({
  id: 'g2-lpp-feasible', unit: 'm-lpp', marks: 3, kind: 'mcq',
  topic: 'Feasibility and boundedness',
  vary: [['q', [0, 1, 2, 3, 4, 5, 6, 7], 'question']],
  build: (rnd, t) => {
    const bank = [
      ['A linear programming problem has an optimal solution at a corner point because', 'a linear function takes its extreme values at the vertices of the feasible polygon', ['the region is always a triangle', 'the constraints are always equations', 'every corner point gives the same value'], 'The corner-point theorem: a linear objective cannot have an interior maximum on a polygon.'],
      ['If the feasible region of an LPP is unbounded, then', 'a maximum may not exist, though a minimum may', ['no solution exists at all', 'both maximum and minimum always exist', 'the optimum is always at infinity'], 'Unboundedness in the direction of improvement means no finite maximum; a minimum can still be attained.'],
      ['x ≥ 0, y ≥ 0, x + y ≤ 5 has how many corner points?', '3', ['2', '4', '5'], 'The corners are (0,0), (5,0) and (0,5) — the axes meet the line at two points.'],
      ['A feasible region is the set of points that', 'satisfy every constraint at once', ['satisfy at least one constraint', 'lie on the boundary', 'maximise the objective'], 'Feasible means all constraints hold simultaneously — the intersection, not the union.'],
      ['The objective function of an LPP is always', 'linear in the decision variables', ['quadratic', 'a ratio of variables', 'constant'], 'Linearity is what makes the corner-point method valid.'],
      ['If two corner points give the same optimal value, then', 'every point on the segment between them is also optimal', ['the problem has no solution', 'only those two points are optimal', 'the objective is not linear'], 'A linear function is constant along that edge, so the whole edge is optimal.'],
      ['Adding a redundant constraint to an LPP', 'does not change the feasible region', ['always changes the optimum', 'makes the problem infeasible', 'removes a corner point'], 'A constraint that is already implied by the others cuts nothing off.'],
      ['In a transport problem the constraints x ≥ 0 reflect', 'goods cannot be shipped in negative amounts', ['the cost is positive', 'the supply equals the demand', 'the route is shortest'], 'Non-negativity is a physical statement about the quantities, not a mathematical convenience.'],
    ];
    const k = t.choose('q', [0, 1, 2, 3, 4, 5, 6, 7]);
    const [q, right, wrongs, why] = bank[k];
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});

defineMath({
  id: 'g2-lpp-two-var', kind: 'text', unit: 'm-lpp', marks: 4,
  topic: 'Setting up a linear program from a word problem',
  vary: [['mode', ['diet', 'production', 'transport'], 'scenario'], ['a', [2, 3, 4], 'first requirement']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['diet', 'production', 'transport']);
    const a = t.choose('a', [2, 3, 4]);
    if (mode === 'diet') {
      return {
        q: `A diet must supply at least ${a * 10} units of vitamin A and at least 30 units of vitamin B. Food X gives ${a} units of A and 3 of B per kg; food Y gives 2 of A and 6 of B per kg. Write the constraints if x kg of X and y kg of Y are bought.`,
        a: `${a}x + 2y ≥ ${a * 10} and 3x + 6y ≥ 30, with x ≥ 0, y ≥ 0.`,
        steps: ['Turn each requirement into a "≥" inequality in x and y.', 'Add the non-negativity conditions.', 'Check the units: x and y are kilograms here.'],
        why: 'A minimum requirement is a "≥" constraint; a maximum supply would be "≤". Getting the direction wrong inverts the whole feasible region.',
        e: `Vitamin A: ${a}x + 2y ≥ ${a * 10}; vitamin B: 3x + 6y ≥ 30; x, y ≥ 0.`,
        accept: [`${a}x + 2y`],
      };
    }
    if (mode === 'production') {
      return {
        q: `A factory makes two products. Each unit of P needs ${a} hours on machine A and 2 on machine B; each unit of Q needs 1 hour on A and 4 on B. Machine A is available for 20 hours and B for 24. Write the constraints and the maximum number of units.`,
        a: `${a}x + y ≤ 20, 2x + 4y ≤ 24, x ≥ 0, y ≥ 0; the objective is to maximise x + y.`,
        steps: ['Each machine gives one "≤" inequality.', 'Add non-negativity.', 'Write the objective separately from the constraints.'],
        why: 'The objective (maximise the total) is never one of the constraints — mixing them up is the commonest setup error in this topic.',
        e: `${a}x + y ≤ 20, 2x + 4y ≤ 24, x, y ≥ 0; maximise x + y.`,
        accept: [`${a}x + y`],
      };
    }
    return {
      q: `A dealer has ${a}00 kg of grade-1 rice and 400 kg of grade-2. The two grades must be mixed so that each packet has at least 4 kg of grade 1 and at least 3 kg of grade 2. Write the constraints if each packet takes x kg of grade 1 and y of grade 2.`,
      a: `x + y ≥ 7, x ≥ 4, y ≥ 3, and x ≤ ${a}00, y ≤ 400 — the bindings are the availability, not the requirements.`,
      steps: ['A minimum content per packet gives "≥" constraints.', 'Availability gives "≤" constraints.', 'Both sets belong: requirement and supply.'],
      why: 'A mixing problem has constraints in both directions — enough in each packet, and no more than you own.',
      e: 'x ≥ 4, y ≥ 3, x + y ≥ 7, with the availability as upper bounds.',
      accept: ['x ≥ 4'],
    };
  },
});

/* ---------------------------------------------------- applications of integrals */
defineMath({
  id: 'g2-ai-area', unit: 'm-appint', marks: 4,
  topic: 'Area between a curve and the axes',
  vary: [['mode', ['parabola', 'line-curve', 'sine', 'circle', 'log'], 'curve'], ['a', [1, 2, 3, 4], 'parameter']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['parabola', 'line-curve', 'sine', 'circle', 'log']);
    const a = t.choose('a', [1, 2, 3, 4]);
    if (mode === 'parabola') {
      // area between y = ax² and y = ax, from 0 to 1
      const area = a / 2 - a / 3;
      return {
        q: `Find the area enclosed between y = ${a}x² and y = ${a}x.`,
        a: t.dec(area, 4), unit: 'sq units', tol: 0.005,
        e: `They meet where ${a}x² = ${a}x, i.e. x = 0 and x = 1. Area = ∫₀¹(${a}x − ${a}x²)dx = ${a}/2 − ${a}/3 = ${t.dec(area, 4)}.`,
        why: 'Find the intersection points FIRST — the limits of integration are the answers to "where do they meet", not numbers to guess.',
        steps: ['Set the two expressions equal.', 'Solve for the limits.', 'Integrate (upper − lower) between them.'],
      };
    }
    if (mode === 'line-curve') {
      const area = a / 3;
      return {
        q: `Find the area bounded by y = x², the x-axis and the lines x = 0 and x = ${a}.`,
        a: t.dec(Math.pow(a, 3) / 3, 4), unit: 'sq units', tol: 0.01,
        e: `Area = ∫₀^${a}x² dx = [x³/3]₀^${a} = ${a}³/3 = ${t.dec(Math.pow(a, 3) / 3, 4)}.`,
        why: 'A definite integral gives signed area; because x² is positive here the value is the area with no adjustment needed.',
        steps: ['Integrate the curve.', 'Substitute the upper and lower limits.', 'Subtract.'],
      };
    }
    if (mode === 'sine') {
      // area under sin from 0 to π is 2, scaled
      return {
        q: `Find the area bounded by y = sin x, the x-axis, from x = 0 to x = π.`,
        a: 2, unit: 'sq units', tol: 0.01,
        e: `Area = ∫₀^π sin x dx = [−cos x]₀^π = −cos π + cos 0 = 1 + 1 = 2.`,
        why: 'The two lobes of sin x between 0 and 2π cancel if you integrate straight through — split the integral where the curve crosses the axis.',
        steps: ['Integrate sin x to −cos x.', 'Substitute π and 0.', 'Add, because cosine is negative at π.'],
      };
    }
    if (mode === 'circle') {
      const r = a;
      const area = (Math.PI * r * r) / 4;
      return {
        q: `Find the area of the region bounded by x² + y² = ${r * r} in the first quadrant, using integration.`,
        a: t.dec(area, 4), unit: 'sq units', tol: 0.02,
        e: `Area = ∫₀^${r}√(${r * r} − x²)dx = (π/4)(${r})² = ${t.dec(area, 4)}, which is a quarter of the circle — the standard substitution x = ${r} sin θ does the work.`,
        why: 'The quarter-circle integral needs the trigonometric substitution; recognising it as πr²/4 first tells you what the answer must be, which is a check worth having.',
        steps: ['Recognise the curve as a circle.', 'Integrate √(r² − x²) with x = r sin θ.', 'Compare with πr²/4 as a check.'],
      };
    }
    const area = a * Math.log(a) - a + 1;
    return {
      q: `Find the area under y = ln x from x = 1 to x = ${a}, leaving the answer in exact form.`,
      a: t.dec(area, 4), unit: 'sq units', tol: 0.01,
      e: `∫ln x dx = x ln x − x, so the area is [x ln x − x]₁^${a} = (${a} ln ${a} − ${a}) − (0 − 1) = ${t.dec(area, 4)}.`,
      why: 'ln x is integrated by parts with u = ln x and dv = dx — the standard result x ln x − x is worth knowing outright.',
      steps: ['Integrate by parts.', 'Substitute both limits.', 'Keep the exact logarithmic form and give the decimal.'],
    };
  },
});

defineMath({
  id: 'g2-ai-volume', unit: 'm-appint', marks: 4,
  topic: 'Volume of a solid of revolution',
  vary: [['mode', ['parabola-x', 'line-x', 'parabola-y', 'sqrt'], 'axis and curve'], ['a', [1, 2, 3], 'parameter']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['parabola-x', 'line-x', 'parabola-y', 'sqrt']);
    const a = t.choose('a', [1, 2, 3]);
    if (mode === 'parabola-x') {
      const v = (Math.PI * Math.pow(a, 5)) / 5;
      return {
        q: `Find the volume formed when the region bounded by y = x², x = 0, x = ${a} and the x-axis is rotated about the x-axis.`,
        a: t.dec(v, 4), unit: 'cubic units', tol: 0.02,
        e: `V = π∫₀^${a}y² dx = π∫₀^${a}x⁴ dx = π[x⁵/5]₀^${a} = π × ${a}⁵/5 = ${t.dec(v, 4)}.`,
        why: 'Rotation about the x-axis squares y; the π and the square are both easy to forget, and together they change the answer by a factor of π.',
        steps: ['Write V = π∫y² dx.', 'Square the curve before integrating.', 'Substitute the limits.'],
      };
    }
    if (mode === 'line-x') {
      const v = (Math.PI * Math.pow(a, 3)) / 3;
      return {
        q: `Find the volume when the region under y = x from x = 0 to x = ${a} is rotated about the x-axis.`,
        a: t.dec(v, 4), unit: 'cubic units', tol: 0.02,
        e: `V = π∫₀^${a}x² dx = π[x³/3]₀^${a} = ${t.dec(v, 4)}, which is the cone of radius ${a} and height ${a}: πr²h/3 — the same answer, as it must be.`,
        why: 'Rotating a straight line gives a cone, so the formula can be checked against πr²h/3 — always worth doing.',
        steps: ['V = π∫y² dx.', 'Integrate x².', 'Check against the cone formula.'],
      };
    }
    if (mode === 'parabola-y') {
      const v = (Math.PI * Math.pow(a, 4)) / 2;
      return {
        q: `Find the volume when the region bounded by y = x², y = ${a}, x = 0 rotated about the y-axis.`,
        a: t.dec(v, 4), unit: 'cubic units', tol: 0.02,
        e: `About the y-axis, V = π∫x² dy and x² = y, so V = π∫₀^${a}y dy = π[y²/2]₀^${a} = ${t.dec((Math.PI * a * a) / 2, 4)}.`,
        why: 'Rotating about the y-axis needs x² as a function of y — rewrite the curve before integrating, not after.',
        steps: ['Write x² in terms of y.', 'V = π∫x² dy with the limits on y.', 'Integrate.'],
      };
    }
    const v = (Math.PI * a * a) / 2;
    return {
      q: `Find the volume when y = √x between x = 0 and x = ${a * a} is rotated about the x-axis.`,
      a: t.dec(v, 4), unit: 'cubic units', tol: 0.02,
      e: `V = π∫₀^${a * a}(√x)²dx = π∫₀^${a * a}x dx = π[x²/2]₀^${a * a} = ${t.dec(v, 4)}.`,
      why: 'Squaring the square root gives back x — one of the few places where the integral is easier than the curve looks.',
      steps: ['Square y = √x to get x.', 'Integrate x.', 'Substitute the limits.'],
    };
  },
});

/* ---------------------------------------------------- integrals */
defineMath({
  id: 'g2-int-standard', kind: 'expr', unit: 'm-integrals', marks: 3,
  topic: 'Standard integrals the paper expects',
  vary: [['mode', ['power', 'exp', 'sin', 'cos', 'sec2', 'recip', 'sqrt'], 'integrand'], ['a', [1, 2, 3, 4, 5], 'coefficient']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['power', 'exp', 'sin', 'cos', 'sec2', 'recip', 'sqrt']);
    const a = t.choose('a', [1, 2, 3, 4, 5]);
    const table = {
      power: { q: `∫${a}x⁴ dx`, a: `${a}x⁵/5 + C`, rule: '∫x⁻ⁿ dx = x^(n+1)/(n+1), so the power rises to 5 and the new power divides.', why: 'Raise the power by one and divide by the new power.' },
      exp: { q: `∫e^(${a}x) dx`, a: `e^(${a}x)/${a} + C`, rule: 'The derivative of e^(ax) is ae^(ax), so dividing by a undoes it.', why: 'The derivative of e^(ax) is ae^(ax), so dividing by a undoes it.' },
      sin: { q: `∫sin(${a}x) dx`, a: `−cos(${a}x)/${a} + C`, rule: '∫sin(ax) dx = −cos(ax)/a: the minus sign appears because cos differentiates to −sin.', why: 'Sine integrates to minus cosine — the minus is the mark most often dropped.' },
      cos: { q: `∫cos(${a}x) dx`, a: `sin(${a}x)/${a} + C`, rule: '∫cos(ax) dx = sin(ax)/a, dividing by the inner coefficient.', why: 'Cosine integrates to sine with no sign change and a division by the inner coefficient.' },
      sec2: { q: `∫sec²(${a}x) dx`, a: `tan(${a}x)/${a} + C`, rule: 'sec² is the derivative of tan, so it integrates straight back to tan divided by a.', why: 'sec² is the derivative of tan, so it integrates straight back to tan.' },
      recip: { q: `∫dx/(${a}x)`, a: `ln|${a}x|/${a} + C`, rule: '∫dx/x = ln|x|, and the inner coefficient divides out of the logarithm.', why: 'The reciprocal gives a logarithm, and the modulus keeps it valid for negative x too.' },
      sqrt: { q: `∫dx/√(${a}x)`, a: `2√(${a}x)/${a} + C`, rule: 'Write it as (ax)^(−1/2) and use the power rule: the power becomes 1/2, which is √(ax) times 2.', why: 'Write it as (ax)^(−1/2) and use the power rule with −1/2.' },
    };
    const row = table[mode];
    return {
      q: `Evaluate ${row.q}.`,
      a: row.a,
      steps: ['Identify the standard form.', 'Apply the rule, including the inner coefficient.', 'Add the constant of integration.'],
      why: row.why,
      e: `${row.rule} Applying it: ${row.a}.`,
      accept: [row.a.replace(' + C', '')],
    };
  },
});

defineMath({
  id: 'g2-int-substitution', kind: 'expr', unit: 'm-integrals', marks: 4,
  topic: 'Integration by substitution',
  vary: [['mode', ['linear-power', 'exp-quad', 'trig-power', 'log-over-x'], 'substitution'], ['n', [2, 3, 4, 5], 'power'], ['a', [2, 3, 4], 'coefficient']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['linear-power', 'exp-quad', 'trig-power', 'log-over-x']);
    const n = t.choose('n', [2, 3, 4, 5]);
    const a = t.choose('a', [2, 3, 4]);
    if (mode === 'linear-power') {
      return {
        q: `Evaluate ∫(${a}x + 1)^${n} dx.`,
        a: `(${a}x + 1)^${n + 1}/(${a}(${n + 1})) + C`,
        steps: [`Put u = ${a}x + 1, so du = ${a} dx.`, `Integrate u^${n}.`, 'Divide by the inner coefficient.'],
        why: 'A linear substitution divides by the coefficient exactly once — that factor is what distinguishes a correct answer from a near miss.',
        e: `(${a}x + 1)^${n + 1}/(${a}(${n + 1})) + C`,
        accept: [`(${a}x+1)^${n + 1}`],
      };
    }
    if (mode === 'exp-quad') {
      return {
        q: `Evaluate ∫2x e^(x²) dx.`,
        a: 'e^(x²) + C',
        steps: ['Put u = x², so du = 2x dx.', 'The integral becomes ∫e^u du.', 'Answer e^(x²) + C.'],
        why: 'When the derivative of the index is sitting outside as a factor, the substitution is exact and nothing else is needed.',
        e: 'e^(x²) + C',
        accept: ['e^(x²)', 'e^(x^2)'],
      };
    }
    if (mode === 'trig-power') {
      return {
        q: `Evaluate ∫sin^${n}x cos x dx.`,
        a: `sin^${n + 1}x/${n + 1} + C`,
        steps: ['Put u = sin x, so du = cos x dx.', `Integrate u^${n}.`, 'Substitute back.'],
        why: 'The presence of cos x dx as a factor is the signal that u = sin x is the substitution to make.',
        e: `sin^${n + 1}x/${n + 1} + C`,
        accept: [`sin^${n + 1}`],
      };
    }
    return {
      q: `Evaluate ∫(ln x)/x dx.`,
      a: '(ln x)²/2 + C',
      steps: ['Put u = ln x, so du = dx/x.', 'The integral becomes ∫u du.', 'Answer (ln x)²/2 + C.'],
      why: 'The 1/x factor is the derivative of ln x, so the substitution is already half-done by the shape of the integrand.',
      e: '(ln x)²/2 + C',
      accept: ['(ln x)²/2', '(lnx)^2/2'],
    };
  },
});

defineMath({
  id: 'g2-int-parts', kind: 'expr', unit: 'm-integrals', marks: 4,
  topic: 'Integration by parts',
  vary: [['mode', ['x-exp', 'x-sin', 'x-cos', 'x-log', 'log', 'x2-exp'], 'form'], ['a', [1, 2, 3], 'coefficient']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['x-exp', 'x-sin', 'x-cos', 'x-log', 'log', 'x2-exp']);
    const a = t.choose('a', [1, 2, 3]);
    if (mode === 'x-exp') {
      return {
        q: `Evaluate ∫x e^(${a}x) dx.`,
        a: `e^(${a}x)(x/${a} − 1/${a * a}) + C`,
        steps: ['Take u = x and dv = e^(ax)dx.', 'Then du = dx and v = e^(ax)/a.', 'Apply uv − ∫v du.'],
        why: 'Choose u to be the part that gets simpler when differentiated: x becomes 1, so the second integral is easy.',
        e: `e^(${a}x)(x/${a} − 1/${a * a}) + C`,
        accept: [`x/${a}`],
      };
    }
    if (mode === 'x-sin' || mode === 'x-cos') {
      const fn = mode === 'x-sin' ? 'sin' : 'cos';
      const ans = fn === 'sin'
        ? `−x cos(${a}x)/${a} + sin(${a}x)/${a * a} + C`
        : `x sin(${a}x)/${a} + cos(${a}x)/${a * a} + C`;
      return {
        q: `Evaluate ∫x ${fn}(${a}x) dx.`,
        a: ans,
        steps: ['u = x, dv = the trigonometric part dx.', 'Integrate the trigonometric part for v.', 'Apply uv − ∫v du, taking care with signs.'],
        why: 'The sign of the second term depends on whether the trigonometric part integrates to plus or minus — deriving it beats remembering it.',
        e: ans,
        accept: ['x'],
      };
    }
    if (mode === 'x-log' || mode === 'log') {
      return {
        q: mode === 'log' ? 'Evaluate ∫ln x dx.' : `Evaluate ∫x ln x dx.`,
        a: mode === 'log' ? 'x ln x − x + C' : 'x²ln x/2 − x²/4 + C',
        steps: ['Take u = ln x, because its derivative is algebraic.', 'Take dv = the rest.', 'Apply uv − ∫v du.'],
        why: 'ln x is the one function you differentiate rather than integrate in parts: its derivative is a power of x, which the second integral can handle.',
        e: mode === 'log' ? 'x ln x − x + C' : 'x²ln x/2 − x²/4 + C',
        accept: ['ln x'],
      };
    }
    return {
      q: `Evaluate ∫x² e^(${a}x) dx.`,
      a: `e^(${a}x)(x²/${a} − 2x/${a * a} + 2/${a * a * a}) + C`,
      steps: ['Parts once with u = x².', 'Parts a second time on the remaining x term.', 'Collect the terms over a common denominator.'],
      why: 'A power of x needs one application of parts per power: x² needs two, and the signs alternate as you go.',
      e: `e^(${a}x)(x²/${a} − 2x/${a * a} + 2/${a * a * a}) + C`,
      accept: ['x²'],
    };
  },
});

/* ---------------------------------------------------- continuity */
defineMath({
  id: 'g2-cont-piecewise', unit: 'm-continuity', marks: 3,
  topic: 'Continuity of a piecewise function',
  vary: [['mode', ['linear', 'quadratic', 'rational'], 'type'], ['a', [1, 2, 3, 4], 'constant']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['linear', 'quadratic', 'rational']);
    const a = t.choose('a', [1, 2, 3, 4]);
    if (mode === 'linear') {
      return {
        q: `Find k so that f(x) = ${a}x + 1 for x < 2 and f(x) = kx − 3 for x ≥ 2 is continuous at x = 2.`,
        a: t.dec((2 * a + 4) / 2, 4), unit: '', tol: 0.004,
        e: `Left limit = ${a}(2) + 1 = ${2 * a + 1}. Right limit = 2k − 3. Equate: 2k − 3 = ${2 * a + 1}, so k = ${t.dec((2 * a + 4) / 2, 4)}.`,
        why: 'Continuity at a join means three things agree: left limit, right limit and the value — write all three before solving.',
        steps: ['Evaluate the left branch at the join.', 'Evaluate the right branch at the join.', 'Equate and solve.'],
      };
    }
    if (mode === 'quadratic') {
      return {
        q: `Find k so that f(x) = x² + ${a} for x ≤ 1 and f(x) = kx for x > 1 is continuous at x = 1.`,
        a: 1 + a, unit: '', tol: 0.004,
        e: `Left limit = 1 + ${a} = ${1 + a}. Right limit = k. So k = ${1 + a}.`,
        why: 'The join is at x = 1, so substitute 1 into both branches — the ${a} is a red herring that stays in the left limit.',
        steps: ['Substitute x = 1 into x² + a.', 'Substitute x = 1 into kx.', 'Set them equal.'],
      };
    }
    return {
      q: `Find the value of the function f(x) = (x² − ${a * a})/(x − ${a}) at x = ${a} that makes it continuous there.`,
      a: 2 * a, unit: '', tol: 0.004,
      e: `Factor: (x − ${a})(x + ${a})/(x − ${a}) = x + ${a} for x ≠ ${a}. The limit as x → ${a} is ${2 * a}, so defining f(${a}) = ${2 * a} removes the discontinuity.`,
      why: 'A removable discontinuity is fixed by defining the single missing value as the limit — the function itself is fine everywhere else.',
      steps: ['Factor the numerator.', 'Cancel the common factor.', 'Evaluate the simplified expression at the point.'],
    };
  },
});

defineMath({
  id: 'g2-cont-theorems', unit: 'm-continuity', marks: 2, kind: 'mcq',
  topic: 'Rolle, Lagrange and the mean value theorems',
  vary: [['q', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 'question']],
  build: (rnd, t) => {
    const bank = [
      ['Rolle’s theorem guarantees a point where', "f'(c) = 0", ["f(c) = 0", "f'(c) = 1", 'f has a discontinuity'], 'If f(a) = f(b) and the function is continuous and differentiable, the tangent must be horizontal somewhere between.'],
      ['Lagrange’s mean value theorem states that', "f'(c) = (f(b) − f(a))/(b − a) for some c in (a, b)", ["f'(c) = 0", 'f(a) = f(b)', "f'(c) = f(c)"], 'The tangent is parallel to the chord: same slope, at some interior point.'],
      ['The hypothesis f(a) = f(b) belongs to', "Rolle’s theorem", ['the extreme value theorem', "Lagrange’s theorem", 'the intermediate value theorem'], 'Rolle is the special case of Lagrange where the chord is horizontal.'],
      ['A function continuous on [a, b] must', 'attain a maximum and a minimum on [a, b]', ['be differentiable on (a, b)', 'be monotonic', 'have f(a) = f(b)'], 'That is the extreme value theorem, and continuity alone is enough.'],
      ['Differentiability at a point implies', 'continuity at that point', ['continuity of the derivative', 'monotonicity near it', 'that the derivative is bounded'], 'The converse fails at corners such as |x| at 0.'],
      ['For f(x) = x² on [0, 2], the point guaranteed by the mean value theorem is', 'c = 1', ['c = 0', 'c = 2', 'c = 1.5'], "(f(2) − f(0))/(2 − 0) = 4/2 = 2, and f'(c) = 2c = 2 gives c = 1."],
      ['The intermediate value theorem requires', 'continuity on the closed interval', ['differentiability', 'monotonicity', 'a polynomial form'], 'It only needs continuity: a continuous function takes every value between its endpoint values.'],
      ['If f is differentiable on (a, b) and f\'(x) > 0 there, then f is', 'strictly increasing on (a, b)', ['constant there', 'decreasing there', 'unbounded there'], "A positive derivative everywhere on an interval means the function climbs throughout it."],
      ['A function can be continuous on [a, b] and not differentiable at', 'finitely many points, e.g. corners', ['any point at all', 'more than one point ever', 'the endpoints only'], 'Corners and cusps are continuous points where the derivative fails — |x| is the standard example.'],
    ];
    bank[5] = ['The function f(x) = x² − 4 satisfies Rolle’s theorem on [−2, 2] because', "f(−2) = f(2) = 0 and f'(0) = 0", ['it is increasing on the interval', "f'(x) is never zero there", 'it is not differentiable at 0'], 'Both endpoints are 0, and the derivative 2x vanishes at the interior point x = 0.'];
    const k = t.choose('q', bank.map((_, i) => i));
    const [q, right, wrongs, why] = bank[k];
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});

/* ---------------------------------------------------- linear programming, more */
defineMath({
  id: 'g2-lpp-solve', unit: 'm-lpp', marks: 5,
  topic: 'Solving a two-variable program',
  vary: [['c', [[2, 3], [3, 2], [4, 3], [5, 2], [2, 5]], 'objective'], ['cap', [[10, 12], [12, 8], [9, 15]], 'capacities']],
  build: (rnd, t) => {
    const [a, b] = t.choose('c', [[2, 3], [3, 2], [4, 3], [5, 2], [2, 5]]);
    const [c1, c2] = t.choose('cap', [[10, 12], [12, 8], [9, 15]]);
    // constraints: x + y <= c1, 2x + y <= c2  (so the region is a quadrilateral)
    const verts = [[0, 0], [c1, 0], [0, Math.min(c1, c2)]];
    const xi = c2 - c1;                 // solve x+y=c1 and 2x+y=c2 → x = c2-c1
    if (xi > 0 && xi < c1 && xi < c2 / 2) verts.push([xi, c1 - xi]);
    const vals = verts.map(([x, y]) => a * x + b * y);
    const best = Math.max(...vals);
    const at = verts[vals.indexOf(best)];
    return {
      q: `Maximise Z = ${a}x + ${b}y subject to x + y ≤ ${c1}, 2x + y ≤ ${c2}, x ≥ 0, y ≥ 0. Give the maximum value of Z.`,
      a: best, unit: '', tol: 0.01,
      e: `Corner points: ${verts.map(([x, y]) => `(${x},${y})`).join(', ')}. Z there is ${vals.join(', ')}. The maximum is ${best}, at (${at[0]}, ${at[1]}).`,
      why: 'Every corner has to be found — including the intersection of the two slanted constraints — because the optimum is always at a corner and never in the middle.',
      steps: ['Convert each constraint to a line.', 'Find every corner of the feasible region.', 'Evaluate Z at each and take the largest.'],
    };
  },
});

/* ---------------------------------------------------- continuity, more */
defineMath({
  id: 'g2-diff-k', unit: 'm-continuity', marks: 3,
  topic: 'Finding k so that a join is differentiable',
  vary: [['a', [1, 2, 3, 4], 'join point'], ['mode', ['quadratic', 'cubic'], 'left branch']],
  build: (rnd, t) => {
    const a = t.choose('a', [1, 2, 3, 4]);
    const mode = t.choose('mode', ['quadratic', 'cubic']);
    // f = x^2 (or x^3) on the left, kx - a^n on the right, joined smoothly at a
    const left = mode === 'quadratic' ? a * a : a * a * a;
    const dl = mode === 'quadratic' ? 2 * a : 3 * a * a;
    // continuity: a^n = k a - a^n  → k = 2a^(n-1); differentiability needs k = n a^(n-1)
    const k = mode === 'quadratic' ? 2 * a : 3 * a * a;
    return {
      q: `Find k so that f(x) = ${mode === 'quadratic' ? 'x²' : 'x³'} for x < ${a} and f(x) = kx − ${left} for x ≥ ${a} is differentiable at x = ${a}.`,
      a: k, unit: '', tol: 0.02,
      e: `Left derivative at ${a} is ${dl}; right derivative is k, so differentiability needs k = ${k}. Continuity needs ${left} = k(${a}) − ${left}, giving k = ${k} as well — both conditions agree.`,
      why: 'Differentiability requires continuity first: check both, and be suspicious of any k that satisfies only one.',
      steps: ['Match the derivatives: left = right.', 'Check that the values also match (continuity).', 'Quote k.'],
    };
  },
});

defineMath({
  id: 'g2-diff-check', unit: 'm-continuity', marks: 3, kind: 'text',
  topic: 'Differentiability at a join',
  vary: [['mode', ['corner', 'cusp'], 'join type'], ['a', [1, 2, 3], 'parameter']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['corner', 'cusp']);
    const a = t.choose('a', [1, 2, 3]);
    if (mode === 'smooth') {
      const v = 2 * a;
      return {
        q: `Find the value of k for which f(x) = x² for x < ${a} and f(x) = kx − ${a * a} for x ≥ ${a} is differentiable at x = ${a}.`,
        a: v, unit: '', tol: 0.01,
        e: `Continuity: ${a}² = k(${a}) − ${a * a}, so k(${a}) = ${2 * a * a} and k = ${v}... continuity alone gives k = ${2 * a}; differentiability requires the left derivative 2x = ${2 * a} to equal the right derivative k, which gives the same value. So k = ${v / 2}.`,
        why: 'For a join to be differentiable it must first be continuous — two conditions, and both must hold.',
        steps: ['Match the values at the join (continuity).', 'Match the derivatives at the join (differentiability).', 'Both conditions give the same k here.'],
      };
    }
    if (mode === 'corner') {
      return {
        q: `Is f(x) = |x − ${a}| differentiable at x = ${a}? Justify with the one-sided derivatives.`,
        a: 'No — the left derivative is −1 and the right derivative is +1, so the limit of the difference quotient does not exist.',
        steps: ['Write the function without the modulus on each side.', 'Differentiate each piece.', 'Compare: −1 ≠ +1, so no derivative exists.'],
        why: 'A corner is continuous but not differentiable: the two one-sided derivatives exist and disagree, which is exactly what "no derivative" means.',
        e: 'Not differentiable: the left derivative is −1, the right is +1.',
        accept: ['no', 'not'],
      };
    }
    return {
      q: `Is f(x) = (x − ${a})^(2/3) differentiable at x = ${a}? Explain.`,
      a: 'No — the derivative tends to infinity there, so the curve has a vertical tangent (a cusp).',
      steps: ['Differentiate: f′ = (2/3)(x − a)^(−1/3).', 'At x = a the denominator vanishes.', 'So the derivative does not exist; the tangent is vertical.'],
      why: 'A cusp is the other way continuity can fail to give differentiability — here the derivative is unbounded rather than two-valued.',
      e: 'Not differentiable: the tangent is vertical at the cusp.',
      accept: ['no', 'not'],
    };
  },
});

defineMath({
  id: 'g2-appderiv-rate', unit: 'm-appderiv', marks: 3,
  topic: 'Rates of change',
  vary: [['mode', ['sphere', 'cube', 'circle', 'cone'], 'shape'], ['rate', [1, 2, 3, 4], 'rate'], ['r', [2, 3, 5, 10], 'dimension']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['sphere', 'cube', 'circle', 'cone']);
    const rate = t.choose('rate', [1, 2, 3, 4]);
    const r = t.choose('r', [2, 3, 5, 10]);
    if (mode === 'sphere') {
      const dV = 4 * Math.PI * r * r * rate;
      return {
        q: `The radius of a sphere increases at ${rate} cm s⁻¹. Find the rate at which its volume increases when the radius is ${r} cm.`,
        a: t.dec(dV, 2), unit: 'cm³ s⁻¹', tol: dV * 0.02,
        e: `V = (4/3)πr³, so dV/dt = 4πr² × dr/dt = 4π(${r})² × ${rate} = ${t.dec(dV, 2)} cm³ s⁻¹.`,
        why: 'Differentiate with respect to TIME, which means the chain rule puts dr/dt at the end — forgetting it is the standard error in every related-rates question.',
        steps: ['Write the formula for the volume.', 'Differentiate with respect to time.', 'Substitute r and dr/dt.'],
      };
    }
    if (mode === 'cube') {
      const dV = 3 * r * r * rate;
      return {
        q: `The edge of a cube increases at ${rate} cm s⁻¹. Find the rate of increase of its volume when the edge is ${r} cm.`,
        a: t.dec(dV, 2), unit: 'cm³ s⁻¹', tol: dV * 0.02,
        e: `V = x³, so dV/dt = 3x² dx/dt = 3(${r})²(${rate}) = ${t.dec(dV, 2)} cm³ s⁻¹.`,
        why: 'The surface area is 6x² and the volume derivative is 3x² dx/dt — the two are different and mixing them up is the common trap here.',
        steps: ['V = x³.', 'dV/dt = 3x² dx/dt.', 'Substitute.'],
      };
    }
    if (mode === 'circle') {
      const dA = 2 * Math.PI * r * rate;
      return {
        q: `The radius of a circle increases at ${rate} cm s⁻¹. At what rate is its area increasing when the radius is ${r} cm?`,
        a: t.dec(dA, 2), unit: 'cm² s⁻¹', tol: dA * 0.02,
        e: `A = πr², so dA/dt = 2πr dr/dt = 2π(${r})(${rate}) = ${t.dec(dA, 2)} cm² s⁻¹.`,
        why: 'The derivative of πr² is 2πr, which is also the circumference — that is not a coincidence, it is the area being swept out by the growing rim.',
        steps: ['A = πr².', 'Differentiate with respect to time.', 'Substitute r and dr/dt.'],
      };
    }
    const dh = rate;
    const dV = (Math.PI * r * r * dh) / 3;
    return {
      q: `Water is poured into a conical vessel at a rate that raises the level ${rate} cm s⁻¹ when the surface radius is ${r} cm. Find the rate of increase of volume, taking the height proportional to the radius with h = r.`,
      a: t.dec(dV, 2), unit: 'cm³ s⁻¹', tol: dV * 0.03,
      e: `With h = r, V = (1/3)πr³, so dV/dt = πr² dr/dt = π(${r})²(${rate}) = ${t.dec(dV, 2)} cm³ s⁻¹.`,
      why: 'A cone whose height equals its radius is a third of the cylinder on the same base — and it differentiates just as easily.',
      steps: ['Write V for the cone with h = r.', 'Differentiate with respect to time.', 'Substitute r and dr/dt.'],
    };
  },
});
