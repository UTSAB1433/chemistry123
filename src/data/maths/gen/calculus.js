// ============ generators: integrals, applications, differential equations, commerce ============
import { defineMath } from '../../../engine/gen.js';

/* ---------------- Integrals ---------------- */
defineMath({
  id: 'g-int-power', unit: 'm-integrals', marks: 2, kind: 'expr', topic: 'Integral of a power',
  build: (rnd, t) => {
    const a = t.int(2, 9), n = t.int(2, 6);
    // the coefficient is reduced the way a book writes it: (4/4)x⁴ → x⁴
    const g = (() => { let x = a, y = n + 1; while (y) { [x, y] = [y, x % y]; } return x || 1; })();
    const pn = a / g, pd = (n + 1) / g;
    const coefText = pd === 1 ? (pn === 1 ? '' : String(pn)) : `(${pn}/${pd})`;
    return {
      q: `Evaluate ∫ ${a}x^${n} dx.`,
      a: `${coefText}x^${n + 1} + C`,
      e: `∫ ${a}x^${n} dx = ${a}·x^${n + 1}/${n + 1} + C = ${coefText}x^${n + 1} + C.`,
      why: 'Raise the power by one and divide by the new power. The + C is part of the answer, not decoration.',
    };
  },
});

defineMath({
  id: 'g-int-definite', unit: 'm-integrals', marks: 3, kind: 'numeric', topic: 'Definite integral of a polynomial',
  build: (rnd, t) => {
    const a = t.pick([1, 2, 3]), b = t.pick([2, 3, 4]);
    const lo = t.int(0, 2), hi = lo + t.int(1, 3);
    const F = (x) => (a * x ** 3) / 3 + (b * x * x) / 2;
    const val = F(hi) - F(lo);
    return {
      q: `Evaluate ∫ from ${lo} to ${hi} of (${a}x² + ${b}x) dx.`,
      a: t.dec(val, 3), unit: '', tol: 0.002,
      e: `Antiderivative: ${a}x³/3 + ${b}x²/2. At x = ${hi}: ${t.dec(F(hi), 4)}; at x = ${lo}: ${t.dec(F(lo), 4)}. Difference = ${t.dec(val, 3)}.`,
      why: 'Substitute the upper limit minus the lower limit — writing F(a) − F(b) instead of F(b) − F(a) flips the sign.',
    };
  },
});

defineMath({
  id: 'g-int-subst', unit: 'm-integrals', marks: 3, kind: 'expr', topic: 'Integration by substitution',
  build: (rnd, t) => {
    const a = t.pick([2, 3, 4, 5]), n = t.pick([2, 3, 4]);
    return {
      q: `Evaluate ∫ x(${a}x² + 1)^${n} dx.`,
      a: `(${a}x^2+1)^${n + 1}/${2 * a * (n + 1)} + C`,
      e: `Put u = ${a}x² + 1, du = ${2 * a}x dx, so x dx = du/${2 * a}. The integral becomes (1/${2 * a})∫u^${n} du = u^${n + 1}/(${2 * a}(${n + 1})) + C = (${a}x² + 1)^${n + 1}/${2 * a * (n + 1)} + C.`,
      why: 'Substitution is reverse chain rule: look for a function and (a multiple of) its derivative sitting in the integrand.',
    };
  },
});

defineMath({
  id: 'g-int-trig', unit: 'm-integrals', marks: 2, kind: 'expr', topic: 'Integral of a standard trig form',
  build: (rnd, t) => {
    const a = t.pick([2, 3, 4, 5, 6]);
    const opts = [
      [`∫ sin(${a}x) dx`, `-cos(${a}x)/${a} + C`, `∫ sin(${a}x) dx = −cos(${a}x)/${a} + C — divide by the inner coefficient.`],
      [`∫ cos(${a}x) dx`, `sin(${a}x)/${a} + C`, `∫ cos(${a}x) dx = sin(${a}x)/${a} + C.`],
      [`∫ sec^2(${a}x) dx`, `tan(${a}x)/${a} + C`, `∫ sec²(${a}x) dx = tan(${a}x)/${a} + C.`],
      [`∫ e^(${a}x) dx`, `e^(${a}x)/${a} + C`, `∫ e^(${a}x) dx = e^(${a}x)/${a} + C.`],
    ];
    const [q, ans, why] = t.pick(opts);
    return { q: `Evaluate ${q}.`, a: ans, e: why, why: 'Every standard integral with an inner coefficient gets divided by that coefficient — the reverse of the chain rule.' };
  },
});

defineMath({
  id: 'g-int-by-parts', unit: 'm-integrals', marks: 4, kind: 'expr', topic: 'Integration by parts',
  build: (rnd, t) => {
    const a = t.pick([1, 2, 3]);
    const twice = rnd() < 0.5;
    const lead = a === 1 ? '' : `${a}`;
    if (!twice) {
      return {
        q: `Evaluate ∫ ${lead}x e^x dx.`,
        a: `${a === 1 ? '' : a + '*'}(${'x'} - 1)*e^x + C`,
        e: `By parts with u = ${lead}x, dv = e^x dx: ∫ = ${lead}x e^x − ∫${a}e^x dx = ${lead}x e^x − ${a}e^x + C = ${a === 1 ? '' : a + '·'}(x − 1)e^x + C.`,
        why: 'Choose u as the polynomial so it differentiates away (the LIATE rule) — the other choice makes the integral worse.',
      };
    }
    return {
      q: `Evaluate ∫ ${lead}x^2 e^x dx.`,
      a: `${a === 1 ? '' : a + '*'}(${'x'}^2 - 2*x + 2)*e^x + C`,
      e: `First application: ∫x²e^x dx = x²e^x − 2∫x e^x dx. The inner integral is (x − 1)e^x, so ∫x²e^x dx = (x² − 2x + 2)e^x + C${a === 1 ? '' : `, and the constant ${a} multiplies the whole thing`}.`,
      why: 'Parts twice, each time differentiating the power and integrating the exponential; the polynomial eventually vanishes.',
    };
  },
});

defineMath({
  id: 'g-int-definite-area', unit: 'm-integrals', marks: 4, kind: 'numeric', topic: 'Definite integral giving an area',
  build: (rnd, t) => {
    const a = t.pick([1, 2, 3]);
    // area under y = a x² from 0 to b
    const b = t.pick([1, 2, 3]);
    const area = (a * b ** 3) / 3;
    return {
      q: `Find the area under the curve y = ${a}x² between x = 0 and x = ${b} and the x-axis.`,
      a: t.dec(area, 3), unit: 'sq units', tol: 0.002,
      e: `Area = ∫₀^${b} ${a}x² dx = [${a}x³/3]₀^${b} = ${a}(${b}³)/3 = ${t.dec(area, 3)}.`,
      why: 'A definite integral of a positive function over an interval measures the area between the curve and the axis.',
    };
  },
});

defineMath({
  id: 'g-int-mcq', unit: 'm-integrals', marks: 1, kind: 'mcq', topic: 'Standard integrals',
  build: (rnd, t) => {
    const bank = [
      ['∫ dx/x equals', 'ln|x| + C', ['1/x² + C', '−1/x + C', 'x ln x + C'], 'The modulus matters: the integral is ln|x|, defined on both sides of zero.'],
      ['∫ e^(tan x) sec²x dx equals', 'e^(tan x) + C', ['tan x·e^(tan x) + C', 'e^(sec x) + C', 'sec x·e^(tan x) + C'], 'Put u = tan x; then du = sec²x dx and the integral is ∫e^u du.'],
      ['∫ 1/(1 + x²) dx equals', 'tan⁻¹x + C', ['sin⁻¹x + C', 'ln(1 + x²) + C', 'sec⁻¹x + C'], 'This is the standard form for tan⁻¹.'],
      ['∫ sin x·cos x dx equals', 'sin²x/2 + C', ['sin 2x + C', '−cos²x/2 + C only', 'cos 2x/2 + C'], 'Put u = sin x; the result is sin²x/2 + C. (Equally correct: −cos²x/2 + C, since the two differ by a constant.)'],
      ['∫ from −a to a of an odd function f(x) dx equals', '0', ['2∫₀^a f(x)dx', 'a²', 'f(a) − f(−a)'], 'The two halves cancel: odd functions integrate to zero over a symmetric interval.'],
    ];
    const [stem, right, wrongs, why] = t.pick(bank);
    return { ...t.mcq(right, wrongs), q: stem, e: `${right}. ${why}`, why };
  },
});

/* ---------------- Application of Integrals ---------------- */
defineMath({
  id: 'g-appint-line', unit: 'm-appintegrals', marks: 4, kind: 'numeric', topic: 'Area between a line and the axes',
  build: (rnd, t) => {
    const a = t.pick([2, 3, 4]), b = t.pick([3, 4, 6]);
    const area = 0.5 * b * a * b;    // triangle under y = a x from 0 to b: ½ b (ab)
    return {
      q: `Find the area of the region bounded by the line y = ${a}x, the x-axis and the line x = ${b}.`,
      a: t.dec(area, 2), unit: 'sq units', tol: 0.02,
      e: `Area = ∫₀^${b} ${a}x dx = ${a}b²/2 = ${a}(${b}²)/2 = ${t.dec(area, 2)} (a triangle of base ${b} and height ${a * b}).`,
      why: 'Sketch it: half these questions reduce to a triangle or a parabola cap, and the sketch tells you which integral to write.',
    };
  },
});

defineMath({
  id: 'g-appint-parabola', unit: 'm-appintegrals', marks: 6, kind: 'numeric', topic: 'Area between a parabola and a line',
  build: (rnd, t) => {
    // y = x² and y = a x meet at 0 and a ; area = a³/6
    const a = t.pick([2, 3, 4, 5]);
    const area = a ** 3 / 6;
    return {
      q: `Find the area enclosed between the parabola y = x² and the line y = ${a}x.`,
      a: t.dec(area, 3), unit: 'sq units', tol: 0.002,
      e: `They meet at x = 0 and x = ${a}. On that interval ${a}x ≥ x², so area = ∫₀^${a}(${a}x − x²)dx = [${a}x²/2 − x³/3]₀^${a} = ${a}·${a ** 2}/2 − ${a ** 3}/3 = ${t.dec(area, 3)}.`,
      why: 'Always integrate (upper − lower). Work out the intersection points first; they are the limits.',
    };
  },
});

/* ---------------- Differential Equations ---------------- */
defineMath({
  id: 'g-de-variables', unit: 'm-diffeq', marks: 4, kind: 'numeric', topic: 'Separating the variables',
  build: (rnd, t) => {
    const c = t.pick([1, 2, 3]);
    // dy/dx = c y, y(0)=1 → y = e^(cx); find y(1)
    const y1 = Math.exp(c);
    return {
      q: `Solve dy/dx = ${c}y given y = 1 when x = 0, and hence find y when x = 1 (give 3 decimal places).`,
      a: t.dec(y1, 3), unit: '', tol: 0.002,
      e: `Separate: dy/y = ${c} dx ⇒ ln y = ${c}x + k. With y = 1 at x = 0, k = 0, so y = e^(${c}x). At x = 1, y = e^${c} = ${t.dec(y1, 3)}.`,
      why: 'Separate, integrate both sides, then use the initial condition to fix the constant — in that order.',
    };
  },
});

defineMath({
  id: 'g-de-order', unit: 'm-diffeq', marks: 1, kind: 'mcq', topic: 'Order and degree',
  build: (rnd, t) => {
    const bank = [
      ['The order of the differential equation d²y/dx² + (dy/dx)³ + y = 0 is', '2', ['1', '3', '0'], 'Order is the highest derivative present, which is d²y/dx².'],
      ['The degree of d²y/dx² + (dy/dx)³ = 0 is', '1', ['2', '3', '6'], 'The highest derivative appears to the power 1, so the degree is 1 — the cube on the first derivative does not matter.'],
      ['The differential equation dy/dx + y = e^x is', 'linear and of first order', ['non-linear', 'of second order', 'homogeneous'], 'y and dy/dx appear only to the first power and are not multiplied together.'],
      ['The general solution of dy/dx = 2x is', 'y = x² + C', ['y = 2x + C', 'y = x²/2 + C', 'y = 2 + C'], 'Integrate 2x with respect to x.'],
    ];
    const [stem, right, wrongs, why] = t.pick(bank);
    return { ...t.mcq(right, wrongs), q: stem, e: `${right}. ${why}`, why };
  },
});

defineMath({
  id: 'g-de-linear', unit: 'm-diffeq', marks: 6, kind: 'numeric', topic: 'Linear differential equation',
  build: (rnd, t) => {
    const a = t.pick([1, 2, 3]);
    // dy/dx + a y = 0, y(0) = 2 → y(1)
    const y1 = 2 * Math.exp(-a);
    return {
      q: `Solve dy/dx + ${a}y = 0 with y = 2 at x = 0, and find y at x = 1.`,
      a: t.dec(y1, 4), unit: '', tol: 0.002,
      e: `Integrating factor e^(${a}x) turns it into d/dx(ye^(${a}x)) = 0, so ye^(${a}x) = C. Using y(0) = 2 gives C = 2, hence y = 2e^(−${a}x) and y(1) = ${t.dec(y1, 4)}.`,
      why: 'For dy/dx + Py = Q the integrating factor is e^∫P dx. Multiplying by it makes the left side one exact derivative.',
    };
  },
});

/* ---------------- Application of Calculus in Commerce ---------------- */
defineMath({
  id: 'g-com-cost', unit: 'm-appintegrals', marks: 5, kind: 'numeric', topic: 'Marginal cost and average cost',
  build: (rnd, t) => {
    const a = t.pick([2, 3, 4]), b = t.pick([10, 20, 30]), q = t.pick([5, 8, 10, 12]);
    const C = (x) => a * x * x + b * x + 100;
    const mc = 2 * a * q + b;
    const ac = C(q) / q;
    return {
      q: `The total cost of producing x units is C(x) = ${a}x² + ${b}x + 100 rupees. Find (i) the marginal cost and (ii) the average cost when x = ${q}.`,
      a: t.dec(mc, 2), unit: '₹ per unit', tol: 0.05,
      e: `MC = C′(x) = ${2 * a}x + ${b}; at x = ${q} it is ${t.dec(mc, 2)}. AC = C(x)/x = ${a}x + ${b} + 100/x; at x = ${q} it is ${t.dec(ac, 2)}.`,
      why: 'Marginal cost is the derivative, average cost is total divided by quantity — the derivative of AC vanishes where AC = MC, the minimum average cost point.',
    };
  },
});

defineMath({
  id: 'g-com-revenue', unit: 'm-appintegrals', marks: 5, kind: 'numeric', topic: 'Marginal revenue and profit',
  build: (rnd, t) => {
    const p = t.pick([50, 60, 80, 100]), b = t.pick([2, 3, 4]), q = t.pick([5, 10, 15]);
    const R = (x) => p * x - b * x * x;
    const mr = p - 2 * b * q;
    return {
      q: `The demand function of a firm is p = ${p} − ${b}x, where x is the number of units sold. Find the marginal revenue when x = ${q}.`,
      a: mr, unit: '₹ per unit', tol: 0.05,
      e: `R(x) = px = ${p}x − ${b}x², so MR = R′(x) = ${p} − ${2 * b}x. At x = ${q}: ${p} − ${2 * b}×${q} = ${mr}.`,
      why: 'Revenue is price × quantity; substitute the demand equation first, then differentiate. Differentiating p on its own gives the wrong slope.',
    };
  },
});

defineMath({
  id: 'g-com-breakeven', unit: 'm-appintegrals', marks: 5, kind: 'numeric', topic: 'Break-even point',
  build: (rnd, t) => {
    const cost = t.pick([20, 25, 30]), p = t.pick([35, 40, 45, 50]), fixed = t.pick([300, 450, 600]);
    const x = fixed / (p - cost);
    const xs = Math.round(x * 100) / 100;
    return {
      q: `A firm has fixed costs of ₹${fixed}, variable cost ₹${cost} per unit, and sells each unit at ₹${p}. Find the break-even quantity.`,
      a: xs, unit: 'units', tol: 0.05,
      e: `Profit = (${p} − ${cost})x − ${fixed}. Break-even means profit = 0, so x = ${fixed}/${p - cost} = ${xs}.`,
      why: 'Break-even is where total revenue equals total cost. Below that quantity the firm makes a loss, above it a profit; the margin per unit is the contribution.',
    };
  },
});

defineMath({
  id: 'g-com-maxprofit', unit: 'm-appintegrals', marks: 6, kind: 'numeric', topic: 'Maximum profit',
  build: (rnd, t) => {
    const p = t.pick([100, 120, 150]), b = t.pick([2, 3, 4]), c = t.pick([10, 20, 30]);
    // P(x) = (p − c)x − b x²  → max at x = (p−c)/(2b)
    const x = (p - c) / (2 * b);
    const Pm = (p - c) * x - b * x * x;
    return {
      q: `A firm sells x units at a price given by p = ${p} − ${b}x and has a constant cost of ₹${c} per unit. Find the output that maximises profit and the maximum profit.`,
      a: t.dec(x, 2), unit: 'units', tol: 0.05,
      e: `P(x) = x(${p} − ${b}x) − ${c}x = ${p - c}x − ${b}x². P′(x) = ${p - c} − ${2 * b}x = 0 ⇒ x = ${t.dec(x, 2)}. P″ = −${2 * b} < 0, so it is a maximum, and P = ₹${t.dec(Pm, 2)}.`,
      why: 'Write profit as a single function of x before differentiating — and check the second derivative to prove it is a maximum, not a minimum.',
    };
  },
});

/* ======================================================================
 * DEEPER: differential equations (M.L. Aggarwal Ch 9)
 * Three templates and ten distinct questions for an eight-exercise chapter is
 * not practice. These cover the methods the paper actually sets: variable
 * separable, linear with an integrating factor, homogeneous, and the
 * formation of an equation by eliminating constants.
 * ==================================================================== */

// dy/dx = f(x)g(y) → separate and integrate
defineMath({
  id: 'g-de-separable', unit: 'm-diffeq', marks: 3, kind: 'numeric', topic: 'Variable separable with a condition',
  build: (rnd, t) => {
    const k = t.pick([1, 2, 3, 4]);
    const a = t.pick([1, 2, 3]);
    const b = t.pick([0, 1, 2]);
    // dy/dx = k(a y + b): separate to dy/(ay+b) = k dx, so ln|ay+b|/a = kx + C
    const x0 = t.pick([0, 1]);
    const y0 = t.pick([1, 2, 3]);
    const lnShift = Math.log(a * y0 + b);
    const K = lnShift - a * k * x0;
    const x1 = x0 + t.pick([1, 2]);
    const y1 = (Math.exp(a * k * x1 + K) - b) / a;
    return {
      q: `Solve dy/dx = ${k}(${a}y${b ? ` + ${b}` : ''}) given that y = ${y0} when x = ${x0}. Find y when x = ${x1}.`,
      a: t.dec(y1, 3), unit: '', tol: 0.004,
      e: `Separate: dy/(${a}y${b ? ` + ${b}` : ''}) = ${k} dx, so ln|${a}y${b ? ` + ${b}` : ''}|/${a} = ${k}x + C. Using y = ${y0} at x = ${x0} gives C = ${t.num(K, 4)}. At x = ${x1} the solution gives y = ${t.dec(y1, 3)}.`,
      why: 'Separate BEFORE integrating, and solve for the constant at once — carrying C to the end and then substituting is where most marks are lost.',
      steps: ['Separate the variables.', 'Integrate both sides.', `Apply y = ${y0} at x = ${x0} to find the constant.`, `Substitute x = ${x1} for the answer.`],
    };
  },
});

// dy/dx + Py = Q with the integrating factor
defineMath({
  id: 'g-de-linear-if', unit: 'm-diffeq', marks: 5, kind: 'numeric', topic: 'Linear equation and integrating factor',
  build: (rnd, t) => {
    const p = t.pick([2, 3, 4, 1]);
    const q = t.pick([1, 2, 3]);
    // dy/dx + p y = q x  → IF = e^{px}; y = (q/p)x − q/p² + C e^{−px}
    const y0 = t.pick([1, 2]);
    const C = y0 + q / (p * p);
    const x1 = t.pick([1, 2]);
    const y1 = (q / p) * x1 - q / (p * p) + C * Math.exp(-p * x1);
    return {
      q: `Solve dy/dx + ${p}y = ${q}x given y = ${y0} when x = 0. Find y when x = ${x1} (3 s.f.).`,
      a: t.dec(y1, 3), unit: '', tol: 0.006,
      e: `Here P = ${p}, so the integrating factor is e^(${p}x). Multiplying through and integrating gives y·e^(${p}x) = ∫${q}x e^(${p}x) dx = ${q}x e^(${p}x)/${p} − ${q} e^(${p}x)/${p}² + C. Dividing by the integrating factor: y = ${q}x/${p} − ${q}/${p * p} + C e^(−${p}x). With y = ${y0} at x = 0, C = ${t.num(C, 4)}, so at x = ${x1}, y = ${t.dec(y1, 3)}.`,
      why: 'The integrating factor turns the left side into the derivative of a product — that is the whole method, and multiplying without it is the commonest error.',
      steps: [`Identify P = ${p} and write the integrating factor e^(${p}x).`, 'Multiply the whole equation by it and integrate the right side by parts.', 'Divide by the integrating factor to isolate y.', 'Use the condition to find C, then substitute.'],
    };
  },
});

// forming a differential equation by eliminating constants
defineMath({
  id: 'g-de-form', unit: 'm-diffeq', marks: 3, kind: 'mcq', topic: 'Forming a differential equation',
  build: (rnd, t) => {
    const bank = [
      ['The differential equation of the family y = A e^(2x), A arbitrary, is', 'dy/dx − 2y = 0', ['dy/dx + 2y = 0', 'dy/dx − 2y = 2', 'd²y/dx² − 2y = 0'], 'Differentiate: dy/dx = 2A e^(2x) = 2y, so dy/dx − 2y = 0, and A has disappeared.'],
      ['The differential equation of the family y = mx + c, m and c arbitrary, is', 'd²y/dx² = 0', ['dy/dx = m', 'dy/dx = c', 'd²y/dx² = 1'], 'Two arbitrary constants need two differentiations; the second derivative kills both m and c.'],
      ['The differential equation of the family x² + y² = a² is', 'x + y dy/dx = 0', ['x − y dy/dx = 0', 'dy/dx = x/y', 'x² + y² = 2a dy/dx'], 'Differentiate implicitly: 2x + 2y dy/dx = 0, so x + y dy/dx = 0.'],
      ['The order and degree of d²y/dx² + (dy/dx)³ + y = 0 are', 'order 2, degree 3', ['order 3, degree 2', 'order 2, degree 1', 'order 1, degree 3'], 'Order is the highest derivative (2); degree is the power of that derivative once the equation is a polynomial in it (3 comes from the first derivative, not the second — check carefully).'],
      ['The order and degree of (dy/dx)² + dy/dx = y are', 'order 1, degree 2', ['order 2, degree 1', 'order 1, degree 1', 'order 2, degree 2'], 'Only first derivatives appear, so the order is 1; the highest power of dy/dx is 2, so the degree is 2.'],
      ['dy/dx = x + y is', 'a first-order, first-degree equation', ['second order', 'third degree', 'not a differential equation'], 'One first derivative, to the first power: order 1, degree 1.'],
      ['The general solution of dy/dx = x² is', 'y = x³/3 + C', ['y = x² + C', 'y = 2x + C', 'y = x³ + C'], 'Integrate x² once: x³/3, plus the single arbitrary constant a first-order equation needs.'],
      ['The differential equation of y = A cos x + B sin x is', 'd²y/dx² + y = 0', ['dy/dx + y = 0', 'd²y/dx² − y = 0', 'dy/dx = y'], 'Differentiate twice: y″ = −A cos x − B sin x = −y, so y″ + y = 0.'],
    ];
    const [q, right, wrongs, why] = t.pick(bank);
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});

// homogeneous equation: dy/dx = f(y/x), substitute y = vx
defineMath({
  id: 'g-de-xdy', unit: 'm-diffeq', marks: 4, kind: 'mcq', topic: 'Homogeneous equations',
  build: (rnd, t) => {
    const bank = [
      ['The substitution that solves dy/dx = (x + y)/x is', 'y = vx', ['y = v + x', 'y = v/x', 'x = vy²'], 'The right side depends only on y/x, so it is homogeneous: put y = vx, then dy/dx = v + x dv/dx.'],
      ['dy/dx = (2x + 3y)/(x) is solved by putting', 'y = vx', ['y = v − x', 'y = x²v', 'y = v/x'], 'Dividing numerator and denominator by x leaves a function of y/x, so the substitution is y = vx.'],
      ['For a homogeneous equation, dy/dx becomes', 'v + x dv/dx', ['v + dv/dx', 'x dv/dx', 'v − dv/dx'], 'With y = vx, differentiating by parts gives dy/dx = v + x dv/dx — the term x dv/dx is the part students forget.'],
      ['A first-order equation is called homogeneous when', 'it can be written as a function of y/x', ['all its terms are of odd degree', 'it has no constant term', 'its degree equals its order'], 'The working test is whether every term has the same total degree, which lets it be written as f(y/x).'],
    ];
    const [q, right, wrongs, why] = t.pick(bank);
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});
