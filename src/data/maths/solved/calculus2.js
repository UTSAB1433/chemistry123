// ============ solved: batch 2 for the calculus unit ============
export const solvedCalculus2 = [
  {
    id: 's-cd-9', ex: 'Ex 5.4 Q3', level: 2,
    check: () => {
      // f(x)=x^2 sin(1/x) style continuity is advanced; here check x sin x continuity at 0
      const f = x => (x === 0 ? 0 : x * Math.sin(1 / x));
      return Math.abs(f(0)) < 1e-12 && [1e-3, 1e-5].every(h => Math.abs(f(h)) <= h + 1e-12);
    },
    q: 'Is f(x) = x sin(1/x) for x ≠ 0, f(0) = 0, continuous at x = 0?',
    steps: [
      'For continuity at 0 we need lim(x→0) f(x) = f(0) = 0.',
      'Since |sin(1/x)| ≤ 1 for every x ≠ 0, we get |x sin(1/x)| ≤ |x|.',
      'As x → 0 the bound |x| → 0, so by the squeeze principle the limit is 0.',
      'That equals f(0), so f is continuous at 0.',
    ],
    ans: 'Yes — continuous at x = 0, because |f(x)| ≤ |x| squeezes it to 0.',
    why: 'The function oscillates infinitely near 0 but the amplitude shrinks. The squeeze principle is the only practical way to prove this; substituting x = 0 gives an undefined expression.',
  },
  {
    id: 's-cd-10', ex: 'Ex 5.6 Q4', level: 3,
    check: () => {
      // f(x)=|x-2| differentiable for x != 2; check derivative at 3 is 1
      const f = x => Math.abs(x - 2), d = (x) => (f(x + 1e-7) - f(x - 1e-7)) / 2e-7;
      return Math.abs(d(3) - 1) < 1e-5 && Math.abs(d(1) + 1) < 1e-5;
    },
    q: 'Find where f(x) = |x − 2| is not differentiable.',
    steps: [
      'For x > 2, f(x) = x − 2, so f′(x) = 1.',
      'For x < 2, f(x) = −(x − 2), so f′(x) = −1.',
      'At x = 2 the left derivative is −1 and the right derivative is +1. They disagree.',
      'So the derivative does not exist at x = 2; everywhere else it does.',
    ],
    ans: 'Not differentiable at x = 2 only.',
    why: 'A modulus creates a corner wherever the inside changes sign. Find that point, then compare the two one-sided derivatives there — nothing else needs checking.',
  },
  {
    id: 's-cd-11', ex: 'Ex 5.8 Q6', level: 3,
    check: () => {
      // d/dx [ln(sec x + tan x)] = sec x
      const f = x => Math.log(1/Math.cos(x) + Math.tan(x));
      const d = x => (f(x + 1e-7) - f(x - 1e-7)) / 2e-7;
      return [0.3, 0.7, 1.1].every(x => Math.abs(d(x) - 1/Math.cos(x)) < 1e-4);
    },
    q: 'Differentiate y = ln(sec x + tan x).',
    steps: [
      'Let u = sec x + tan x, so y = ln u and dy/dx = (1/u)(du/dx).',
      'du/dx = sec x tan x + sec²x = sec x(tan x + sec x) = sec x · u.',
      'So dy/dx = (1/u)(sec x · u) = sec x.',
    ],
    ans: 'dy/dx = sec x.',
    why: 'The factor u cancels, which is why this integral is standard. Recognising that cancellation is what makes ∫sec x dx = ln|sec x + tan x| plausible.',
  },
  {
    id: 's-cd-12', ex: 'Ex 5.10 Q5', level: 4,
    check: () => {
      // d2y/dx2 for y = x sin x is 2cos x - x sin x
      const y = x => x * Math.sin(x);
      const f2 = (x, h = 1e-4) => (y(x + h) - 2*y(x) + y(x - h)) / (h*h);
      return [0.4, 1.2, 2.1].every(x => Math.abs(f2(x) - (2*Math.cos(x) - x*Math.sin(x))) < 1e-4);
    },
    q: 'If y = x sin x, find d²y/dx².',
    steps: [
      'First derivative by the product rule: dy/dx = sin x + x cos x.',
      'Differentiate again: d/dx(sin x) = cos x, and d/dx(x cos x) = cos x − x sin x.',
      'Adding: d²y/dx² = cos x + cos x − x sin x = 2cos x − x sin x.',
    ],
    ans: 'd²y/dx² = 2cos x − x sin x.',
    why: 'The second derivative needs the product rule applied again, to the x cos x term. Differentiating sin x + x cos x as if it were a sum of single terms loses the −x sin x.',
  },
  {
    id: 's-cd-13', ex: 'Ex 5.14 Q3', level: 4,
    check: () => {
      // Rolle on f(x)=x^2-4x+3 on [1,3]: f(1)=f(3)=0, f'(2)=0
      const f = x => x*x - 4*x + 3, d = x => 2*x - 4;
      return f(1) === 0 && f(3) === 0 && d(2) === 0;
    },
    q: 'Verify Rolle\u2019s theorem for f(x) = x² − 4x + 3 on [1, 3].',
    steps: [
      'f is a polynomial, so it is continuous on [1, 3] and differentiable on (1, 3).',
      'Check the endpoints are equal: f(1) = 1 − 4 + 3 = 0 and f(3) = 9 − 12 + 3 = 0. ✓',
      'Rolle then guarantees some c in (1, 3) with f′(c) = 0.',
      'f′(x) = 2x − 4, which is zero at x = 2, and 2 ∈ (1, 3). ✓',
    ],
    ans: 'Rolle\u2019s theorem holds, with c = 2.',
    why: 'All three hypotheses must be stated and checked: continuity, differentiability, equal endpoints. Finding c alone does not verify the theorem.',
  },
  {
    id: 's-cd-14', ex: 'Chapter Test Q6', level: 4,
    check: () => {
      // L'Hopital: lim x->0 (e^x - 1 - x)/x^2 = 1/2
      const f = x => (Math.exp(x) - 1 - x) / (x*x);
      return Math.abs(f(1e-4) - 0.5) < 1e-3;
    },
    q: 'Evaluate lim(x→0) (eˣ − 1 − x)/x².',
    steps: [
      'Substituting x = 0 gives 0/0, so L\u2019H\u00f4pital\u2019s rule applies.',
      'First application: (eˣ − 1)/(2x). At x = 0 this is still 0/0.',
      'Apply again: eˣ/2.',
      'At x = 0 this is 1/2.',
    ],
    ans: '1/2.',
    why: 'One application is often not enough. Keep substituting after each step, and stop only when the form is no longer 0/0 or ∞/∞.',
  },
];

export const solvedAppDeriv2 = [
  {
    id: 's-ad-7', ex: 'Ex 7.1 Q3', level: 3,
    check: () => {
      // rate: area of circle A = pi r^2, dA/dt = 2 pi r dr/dt; r=5, dr/dt=2 -> 20pi
      const r = 5, dr = 2;
      return Math.abs(2 * Math.PI * r * dr - 20 * Math.PI) < 1e-12;
    },
    q: 'The radius of a circle increases at 2 cm/s. Find the rate of increase of the area when r = 5 cm.',
    steps: [
      'Area A = πr².',
      'Differentiate with respect to time: dA/dt = 2πr · (dr/dt).',
      'Substitute r = 5 and dr/dt = 2: dA/dt = 2π(5)(2) = 20π.',
      'The units follow the data: cm² per second.',
    ],
    ans: '20π cm²/s.',
    why: 'Chain rule connects the two rates: dA/dt = (dA/dr)(dr/dt). Substituting r before differentiating is the fatal error — r is a function of time.',
  },
  {
    id: 's-ad-8', ex: 'Ex 7.4 Q5', level: 4,
    check: () => {
      // normal to y=x^2 at (1,1): slope tangent 2, normal -1/2
      const m = 2 * 1, n = -1 / m;
      return m === 2 && Math.abs(n + 0.5) < 1e-12;
    },
    q: 'Find the equation of the normal to y = x² at (1, 1).',
    steps: [
      'dy/dx = 2x, so the tangent slope at x = 1 is 2.',
      'The normal is perpendicular, so its slope is −1/2.',
      'Point-slope form: y − 1 = (−1/2)(x − 1).',
      'Multiply by 2: 2y − 2 = −x + 1, so x + 2y = 3.',
    ],
    ans: 'x + 2y = 3.',
    why: 'The normal slope is the negative reciprocal of the tangent slope, not its negative. −1/2, not −2.',
  },
  {
    id: 's-ad-9', ex: 'Ex 7.7 Q4', level: 4,
    check: () => {
      // f(x)=x^3-6x^2+9x-8 : f'(x)=3x^2-12x+9=3(x-1)(x-3), min at 3 max at 1
      const f = x => x**3 - 6*x*x + 9*x - 8, d = x => 3*x*x - 12*x + 9;
      const d2 = x => 6*x - 12;
      return d(1) === 0 && d(3) === 0 && d2(1) < 0 && d2(3) > 0 && f(1) === -4 && f(3) === -8;
    },
    q: 'Find the local maximum and minimum of f(x) = x³ − 6x² + 9x − 8.',
    steps: [
      'f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3), so the critical points are x = 1 and x = 3.',
      'f″(x) = 6x − 12. At x = 1, f″ = −6 < 0, a local maximum. At x = 3, f″ = 6 > 0, a local minimum.',
      'Values: f(1) = 1 − 6 + 9 − 8 = −4; f(3) = 27 − 54 + 27 − 8 = −8.',
    ],
    ans: 'Local maximum −4 at x = 1; local minimum −8 at x = 3.',
    why: 'A local maximum can be numerically smaller than a local minimum elsewhere — here −4 > −8 only because of position. "Maximum" refers to the neighbourhood, not the number line.',
  },
  {
    id: 's-ad-10', ex: 'Chapter Test Q9', level: 5,
    check: () => {
      // cylinder open top, volume 100: minimise surface S = pi r^2 + 2V/r
      const V = 100;
      const S = r => Math.PI*r*r + 2*V/r;
      const r = Math.cbrt(V / Math.PI);
      const h = V / (Math.PI * r * r);
      return Math.abs(h - r) < 0.05 && S(r) < S(r*0.9) && S(r) < S(r*1.1);
    },
    q: 'An open cylindrical can of volume 100 cm³ is to be made. Find the radius that minimises the metal used.',
    steps: [
      'Let the radius be r and height h, with πr²h = 100, so h = 100/(πr²).',
      'An open can has surface S = πr² + 2πrh = πr² + 2πr·100/(πr²) = πr² + 200/r.',
      'Differentiate: dS/dr = 2πr − 200/r².',
      'Set to zero: 2πr³ = 200, so r³ = 100/π and r = (100/π)^{1/3} ≈ 3.17 cm.',
      'Check it is a minimum: d²S/dr² = 2π + 400/r³ > 0 for r > 0. ✓',
    ],
    ans: 'r = (100/π)^{1/3} ≈ 3.17 cm, at which point h = r — the can is as tall as it is wide.',
    why: 'Eliminating h first is what makes this a one-variable problem. The result h = r is a standard check that the algebra is right.',
  },
];

export const solvedIntegrals2 = [
  {
    id: 's-in-9', ex: 'Ex 8.3 Q5', level: 2,
    check: () => {
      const F = x => Math.exp(2*x) / 2;
      const d = x => (F(x + 1e-6) - F(x - 1e-6)) / 2e-6;
      return Math.abs(d(0.7) - Math.exp(1.4)) < 1e-4;
    },
    q: 'Evaluate ∫ e²ˣ dx.',
    steps: [
      'Guess e²ˣ and differentiate: d/dx(e²ˣ) = 2e²ˣ, which is twice what we want.',
      'So divide by 2: the antiderivative is e²ˣ/2.',
      'Differentiating e²ˣ/2 gives e²ˣ, confirming it.',
    ],
    ans: 'e²ˣ/2 + C.',
    why: 'For e^{kx} the antiderivative is e^{kx}/k. Test it by differentiating rather than memorising, and the constant appears automatically.',
  },
  {
    id: 's-in-10', ex: 'Ex 8.6 Q4', level: 3,
    check: () => {
      // integral x/(1+x^2) = ln(1+x^2)/2
      const F = x => Math.log(1 + x*x) / 2;
      const d = x => (F(x + 1e-6) - F(x - 1e-6)) / 2e-6;
      return [0.5, 1.4, 2.3].every(x => Math.abs(d(x) - x/(1 + x*x)) < 1e-5);
    },
    q: 'Evaluate ∫ x/(1 + x²) dx.',
    steps: [
      'Put u = 1 + x², so du = 2x dx, which gives x dx = du/2.',
      'The integral becomes (1/2)∫du/u = (1/2)ln|u| + C.',
      'Substituting back: (1/2)ln(1 + x²) + C.',
      'The modulus is unnecessary here because 1 + x² > 0 always.',
    ],
    ans: '(1/2)ln(1 + x²) + C.',
    why: 'When the numerator is a constant multiple of the denominator\u2019s derivative, the answer is a log. Check that ratio before trying anything heavier.',
  },
  {
    id: 's-in-11', ex: 'Ex 8.8 Q6', level: 4,
    check: () => {
      // integral sin^3 x = -cos x + cos^3 x/3
      const F = x => -Math.cos(x) + Math.cos(x)**3 / 3;
      const d = x => (F(x + 1e-6) - F(x - 1e-6)) / 2e-6;
      return [0.3, 1.0, 2.0].every(x => Math.abs(d(x) - Math.sin(x)**3) < 1e-5);
    },
    q: 'Evaluate ∫ sin³x dx.',
    steps: [
      'Write sin³x = sin x · sin²x = sin x(1 − cos²x).',
      'Put u = cos x, so du = −sin x dx and the integral becomes −∫(1 − u²) du.',
      '= −(u − u³/3) + C = −cos x + cos³x/3 + C.',
    ],
    ans: '−cos x + (cos³x)/3 + C.',
    why: 'An odd power of sine lets you keep one sin for du and convert the rest using sin² = 1 − cos². Even powers need the double-angle identity instead.',
  },
  {
    id: 's-in-12', ex: 'Ex 8.12 Q5', level: 4,
    check: () => {
      // integral sec^2 x / (1 + tan x) = ln|1 + tan x|
      const F = x => Math.log(Math.abs(1 + Math.tan(x)));
      const d = x => (F(x + 1e-7) - F(x - 1e-7)) / 2e-7;
      return [0.2, 0.6].every(x => Math.abs(d(x) - (1/Math.cos(x))**2/(1 + Math.tan(x))) < 1e-4);
    },
    q: 'Evaluate ∫ sec²x/(1 + tan x) dx.',
    steps: [
      'Put u = 1 + tan x, so du = sec²x dx — exactly the numerator.',
      'The integral becomes ∫du/u = ln|u| + C.',
      'Substituting back: ln|1 + tan x| + C.',
    ],
    ans: 'ln|1 + tan x| + C.',
    why: 'The derivative of tan x is sec²x, so the numerator is the substitution\u2019s du. Recognising that pair turns the question into a one-line log.',
  },
  {
    id: 's-in-13', ex: 'Ex 8.16 Q4', level: 5,
    check: () => {
      const S = (f, a, b, n = 400000) => { const h = (b-a)/n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i*h) * (i % 2 ? 4 : 2); return s*h/3; };
      return Math.abs(S(x => x*Math.exp(x), 0, 1) - 1) < 1e-6;
    },
    q: 'Evaluate ∫₀¹ x eˣ dx.',
    steps: [
      'By parts with u = x and dv = eˣ dx: ∫x eˣ dx = x eˣ − eˣ + C.',
      'Apply the limits: [x eˣ − eˣ]₀¹.',
      'At x = 1: e − e = 0. At x = 0: 0 − 1 = −1.',
      'Subtracting: 0 − (−1) = 1.',
    ],
    ans: '1.',
    why: 'A definite integral needs the limits applied to the whole antiderivative. Substituting x = 1 into only one of the two terms is a common way to lose the answer.',
  },
];

export const solvedAppIntegrals2 = [
  {
    id: 's-ai-4', ex: 'Ex 3.2 Q3', level: 4,
    check: () => {
      // area between y = sqrt(x) and y = x: meet at 0 and 1, area = 1/6
      const S = (f, a, b, n = 200000) => { const h = (b-a)/n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i*h) * (i % 2 ? 4 : 2); return s*h/3; };
      return Math.abs(S(x => Math.sqrt(x) - x, 0, 1) - 1/6) < 1e-9;
    },
    q: 'Find the area enclosed between y = √x and y = x.',
    steps: [
      'They meet where √x = x, so x = x², giving x = 0 and x = 1.',
      'On (0, 1) the square root is above the line: at x = 1/4, √x = 0.5 and x = 0.25.',
      'Area = ∫₀¹ (√x − x) dx = [2x^{3/2}/3 − x²/2]₀¹.',
      '= 2/3 − 1/2 = 1/6.',
    ],
    ans: '1/6 square units.',
    why: 'Test a point between the intersections to decide which curve is on top. Guessing the order is how the sign goes wrong even when the algebra is right.',
  },
  {
    id: 's-ai-5', ex: 'Chapter Test Q4', level: 5,
    check: () => {
      // area of ellipse x^2/a^2 + y^2/b^2 = 1 is pi a b; check quadrant = pi a b / 4
      const a = 2, b = 3;
      const S = (f, lo, hi, n = 200000) => { const h = (hi-lo)/n; let s = f(lo) + f(hi); for (let i = 1; i < n; i++) s += f(lo + i*h) * (i % 2 ? 4 : 2); return s*h/3; };
      const quarter = S(x => b*Math.sqrt(1 - x*x/(a*a)), 0, a);
      return Math.abs(quarter - Math.PI*a*b/4) < 1e-5;
    },
    q: 'Find by integration the area of the ellipse x²/4 + y²/9 = 1.',
    steps: [
      'Solve for y: y = 3√(1 − x²/4), and the ellipse spans x from −2 to 2.',
      'By symmetry the total area is 4 × the first-quadrant part: A = 4∫₀² 3√(1 − x²/4) dx.',
      'Put x = 2 sin θ, dx = 2 cos θ dθ; the limits become 0 and π/2, and the integrand becomes 3·2cos θ.',
      'A = 24∫₀^{π/2} cos²θ dθ = 24 · π/4 = 6π.',
      'Check against the formula πab with a = 2, b = 3: π·6 = 6π. ✓',
    ],
    ans: '6π square units.',
    why: 'The symmetry factor of 4 is easy to drop. Using πab as a check at the end catches it immediately, which is why the formula is worth memorising even when integration is required.',
  },
];
