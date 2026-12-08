// ============ solved: batch 3, mostly board-style full-mark questions ============
export const solvedRelations3 = [
  {
    id: 's-rel-15', ex: 'Ex 1.4 Q8', level: 4,
    check: () => {
      // f(x)=(4x+3)/(6x-4) is its own inverse: f(f(x)) = x
      const f = x => (4*x + 3) / (6*x - 4);
      return [0.3, 0.5, 1.5, 2].every(x => Math.abs(f(f(x)) - x) < 1e-9);
    },
    q: 'Show that f(x) = (4x + 3)/(6x − 4) is its own inverse, f∘f = I.',
    steps: [
      'Compute f(f(x)). Put y = f(x), so f(f(x)) = (4y + 3)/(6y − 4).',
      'Substitute y = (4x + 3)/(6x − 4): numerator 4(4x + 3)/(6x − 4) + 3 = (16x + 12 + 18x − 12)/(6x − 4) = 34x/(6x − 4).',
      'Denominator: 6(4x + 3)/(6x − 4) − 4 = (24x + 18 − 24x + 16)/(6x − 4) = 34/(6x − 4).',
      'Dividing, f(f(x)) = 34x/34 = x. So f is an involution and f⁻¹ = f.',
    ],
    ans: 'f(f(x)) = x, so f is its own inverse.',
    why: 'A function that is its own inverse is called an involution. Proving f⁻¹ = f is done by showing the composition is the identity — not by computing f⁻¹ separately.',
  },
  {
    id: 's-rel-16', ex: 'Chapter Test Q6', level: 4,
    check: () => {
      // smallest equivalence relation containing (1,2) on {1,2,3} adds (1,1),(2,2),(2,1)
      const base = [[1,1],[2,2],[3,3],[1,2],[2,1]];
      const has = (a,b) => base.some(([x,y]) => x === a && y === b);
      const reflexive = [1,2,3].every(v => has(v,v));
      const symmetric = base.every(([x,y]) => has(y,x));
      return reflexive && symmetric && has(1,2) && base.length === 5;
    },
    q: 'On A = {1, 2, 3}, find the smallest equivalence relation containing (1, 2).',
    steps: [
      'Every equivalence relation must be reflexive, so add (1,1), (2,2), (3,3).',
      'It must be symmetric, and (1, 2) is present, so add (2, 1).',
      'It must be transitive. With (1,2) and (2,1) present, transitivity forces (1,1) — already added — and (2,2), also added.',
      'No further pairs are needed, so the relation is {(1,1), (2,2), (3,3), (1,2), (2,1)}.',
    ],
    ans: '{(1,1), (2,2), (3,3), (1,2), (2,1)} — five pairs.',
    why: 'Adding one pair drags in others by closure: symmetry pulls in the reverse pair, transitivity pulls in composites. Track them until nothing new appears.',
  },
];

export const solvedInverseTrig3 = [
  {
    id: 's-it-11', ex: 'Ex 2.2 Q8', level: 4,
    check: () => {
      // tan^-1(1/2) + tan^-1(1/3) = pi/4
      return Math.abs(Math.atan(0.5) + Math.atan(1/3) - Math.PI/4) < 1e-12;
    },
    q: 'Prove that tan⁻¹(1/2) + tan⁻¹(1/3) = π/4.',
    steps: [
      'Here x = 1/2 and y = 1/3, with xy = 1/6 < 1, so the addition formula applies directly.',
      'tan(A + B) = (1/2 + 1/3)/(1 − 1/6) = (5/6)/(5/6) = 1.',
      'So A + B = tan⁻¹(1) = π/4, the principal value.',
    ],
    ans: 'tan⁻¹(1/2) + tan⁻¹(1/3) = π/4.',
    why: 'Check xy < 1 first. Here it is 1/6, so no branch correction is needed — but stating that check is part of the proof and earns a mark.',
  },
  {
    id: 's-it-12', ex: 'Chapter Test Q7', level: 5,
    check: () => {
      // solve sin^-1 x = 2 cos^-1 x ; x = 1/2 works: asin(0.5)=pi/6, 2 acos(0.5)=2pi/3? no
      // check the real solution numerically: sin^-1 x = 2 cos^-1 x
      const f = x => Math.asin(x) - 2*Math.acos(x);
      // bisect on [-1,1]
      let lo = -1, hi = 1;
      for (let i = 0; i < 200; i++) {
        const m = (lo + hi) / 2;
        if (f(lo) * f(m) <= 0) hi = m; else lo = m;
      }
      const root = (lo + hi) / 2;
      // the root must satisfy the original equation and equal sqrt(3)/2
      return Math.abs(f(root)) < 1e-9 && Math.abs(root - Math.sqrt(3)/2) < 1e-9;
    },
    q: 'Solve sin⁻¹x = 2cos⁻¹x.',
    steps: [
      'Let cos⁻¹x = θ, so x = cos θ and θ ∈ [0, π]. Then sin⁻¹x = 2θ.',
      'Take sine: x = sin(2θ) = 2 sin θ cos θ.',
      'Since x = cos θ, this is cos θ = 2 sin θ cos θ, so cos θ(1 − 2 sin θ) = 0.',
      'So either cos θ = 0 (which gives x = 0) or sin θ = 1/2.',
      'If x = 0: sin⁻¹0 = 0 but 2cos⁻¹0 = π, so reject. If sin θ = 1/2 with θ ∈ [0, π], and x = cos θ must satisfy sin⁻¹x = 2θ ≤ π/2, so θ ≤ π/4, forcing θ = π/6 and x = √3/2.',
    ],
    ans: 'x = √3/2.',
    why: 'Converting to one inverse function gives several candidate solutions, and most are spurious. Substituting each back into the original equation is the only reliable filter.',
  },
];

export const solvedMatrices3 = [
  {
    id: 's-mx-15', ex: 'Ex 3.3 Q6', level: 4,
    check: () => {
      // A = [[1,2],[2,1]] symmetric; verify A^2 - 2A - 3I = 0
      const A = [[1,2],[2,1]];
      const mul = (X,Y) => X.map(r => Y[0].map((_, j) => r.reduce((a, v, k) => a + v*Y[k][j], 0)));
      const A2 = mul(A, A);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const v = A2[i][j] - 2*A[i][j] - (i === j ? 3 : 0);
        if (v !== 0) return false;
      }
      return true;
    },
    q: 'For A = [[1, 2], [2, 1]], verify A² − 2A − 3I = O.',
    steps: [
      'A² = [[1·1 + 2·2, 1·2 + 2·1], [2·1 + 1·2, 2·2 + 1·1]] = [[5, 4], [4, 5]].',
      '2A = [[2, 4], [4, 2]] and 3I = [[3, 0], [0, 3]].',
      'A² − 2A − 3I = [[5 − 2 − 3, 4 − 4 − 0], [4 − 4 − 0, 5 − 2 − 3]] = [[0, 0], [0, 0]].',
    ],
    ans: 'The result is the zero matrix, so the relation holds.',
    why: 'This is the characteristic equation of A, and rearranging gives A⁻¹ = (A − 2I)/3. That is usually the next part of the question.',
  },
  {
    id: 's-mx-16', ex: 'Chapter Test Q8', level: 5,
    check: () => {
      // only one x for which [[x,1],[1,x]] is singular: det = x^2 - 1 = 0 -> x = ±1 (two values)
      const det = x => x*x - 1;
      return det(1) === 0 && det(-1) === 0 && det(0) !== 0;
    },
    q: 'Find x if the matrix [[x, 1], [1, x]] is singular.',
    steps: [
      'A matrix is singular exactly when its determinant is zero.',
      'det = x·x − 1·1 = x² − 1.',
      'Set x² − 1 = 0, giving x = 1 or x = −1.',
      'Both values make the matrix singular; no other real x does.',
    ],
    ans: 'x = ±1.',
    why: 'A quadratic condition usually has two roots, and both must be reported. Giving only x = 1 is the common half-answer.',
  },
];

export const solvedDeterminants3 = [
  {
    id: 's-mx-17', ex: 'Ex 4.3 Q7', level: 4,
    check: () => {
      // 3x3 determinant with a zero row is zero
      const d = M => M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1]) - M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0]) + M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
      return d([[1,2,3],[0,0,0],[4,5,6]]) === 0;
    },
    q: 'Evaluate |1 2 3; 0 0 0; 4 5 6| without expanding.',
    steps: [
      'The second row is entirely zero.',
      'Expanding along any row multiplies each term by an entry of that row, so choosing the zero row gives three terms that are all zero.',
      'Hence the determinant is 0.',
    ],
    ans: '0 — a matrix with a zero row always has zero determinant.',
    why: 'Spotting a zero row (or column) before expanding saves several minutes. The same applies to a zero column and to proportional rows.',
  },
  {
    id: 's-mx-18', ex: 'Chapter Test Q9', level: 5,
    check: () => {
      // solve |x 1 1; 1 x 1; 1 1 x| = 0 : roots x = 2 and x = -1 (double)
      const d = x => {
        const M = [[x,1,1],[1,x,1],[1,1,x]];
        return M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1]) - M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0]) + M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
      };
      return Math.abs(d(1)) < 1e-12 && Math.abs(d(-2)) < 1e-12 && d(0) !== 0;
    },
    q: 'Solve |x 1 1; 1 x 1; 1 1 x| = 0.',
    steps: [
      'Apply C₁ → C₁ + C₂ + C₃. Each row now sums to x + 2, so the first column is (x + 2, x + 2, x + 2).',
      'Take (x + 2) out as a factor: the determinant becomes (x + 2)·|1 1 1; 1 x 1; 1 1 x|.',
      'Now R₂ → R₂ − R₁ and R₃ → R₃ − R₁ leave zeros in the first column beneath the top entry.',
      'Expanding: (x + 2)(x − 1)² = 0.',
      'Setting each factor to zero: x = −2, or x = 1 (a repeated root).',
    ],
    ans: 'x = 1 (double root) or x = −2.',
    why: 'The symmetrical matrix needs the column-sum trick; expanding straight away produces a cubic that is much harder. Look for symmetry before expanding.',
  },
];

export const solvedCalculus3 = [
  {
    id: 's-cd-15', ex: 'Ex 5.11 Q4', level: 3,
    check: () => {
      // d/dx (x^x + a^x) at x=1... simpler: d/dx a^x = a^x ln a
      const a = 2, f = x => Math.pow(a, x), d = x => (f(x+1e-7)-f(x-1e-7))/2e-7;
      return Math.abs(d(1.3) - Math.pow(a, 1.3)*Math.log(a)) < 1e-5;
    },
    q: 'Differentiate y = aˣ, where a > 0 is a constant.',
    steps: [
      'Write aˣ as e^{x ln a}, since a = e^{ln a}.',
      'Now the exponent is linear, so differentiate with the chain rule: dy/dx = e^{x ln a} · ln a.',
      'Replacing e^{x ln a} by aˣ gives dy/dx = aˣ ln a.',
    ],
    ans: 'dy/dx = aˣ ln a.',
    why: 'The ln a factor is what distinguishes this from the eˣ case, where ln e = 1. Forgetting it is the standard error.',
  },
  {
    id: 's-cd-16', ex: 'Chapter Test Q8', level: 5,
    check: () => {
      // continuity of piecewise: f(x) = ax+1 for x<2, x^2+1 for x>=2 -> a = 2 gives f(2)=5 both sides
      const a = 2;
      return (a*2 + 1) === (4 + 1);
    },
    q: 'Find all points where f(x) = x² + 1 for x < 2 and f(x) = ax + 1 for x ≥ 2 is continuous, in terms of a.',
    steps: [
      'Each piece is a polynomial, so continuity can only fail at the join x = 2.',
      'Left-hand limit: lim(x→2⁻)(x² + 1) = 5.',
      'Right-hand value: f(2) = 2a + 1.',
      'For continuity we need 2a + 1 = 5, so a = 2.',
    ],
    ans: 'f is continuous everywhere exactly when a = 2; otherwise it fails only at x = 2.',
    why: 'The answer is a condition on a, not a list of points. The pieces are individually continuous, so the join is the only place to check.',
  },
  {
    id: 's-cd-17', ex: 'Ex 5.13 Q6', level: 4,
    check: () => {
      // d/dx cos^-1(2x^2 - 1) for |x|<=1... derivative = 2/sqrt(1-x^2) with branch issues
      // use simpler: d/dx asin(2x sqrt(1-x^2)) = 2/sqrt(1-x^2) for |x|<=1/sqrt2
      const y = x => Math.asin(2*x*Math.sqrt(1 - x*x));
      const d = x => (y(x+1e-7) - y(x-1e-7))/2e-7;
      return [0.3, 0.5, 0.6].every(x => Math.abs(d(x) - 2/Math.sqrt(1 - x*x)) < 1e-4);
    },
    q: 'Differentiate y = sin⁻¹(2x√(1 − x²)) for |x| ≤ 1/√2.',
    steps: [
      'Put x = sin θ with θ ∈ [−π/4, π/4], so √(1 − x²) = cos θ.',
      'Then 2x√(1 − x²) = 2 sin θ cos θ = sin 2θ.',
      'For this range, 2θ ∈ [−π/2, π/2], inside the principal branch, so y = 2θ = 2 sin⁻¹x.',
      'Differentiate: dy/dx = 2/√(1 − x²).',
    ],
    ans: 'dy/dx = 2/√(1 − x²) for |x| < 1/√2.',
    why: 'The restriction |x| ≤ 1/√2 is exactly what keeps 2θ inside [−π/2, π/2]. Widen the domain and the substitution needs a branch correction.',
  },
];

export const solvedIntegrals3 = [
  {
    id: 's-in-14', ex: 'Ex 8.9 Q5', level: 3,
    check: () => {
      // integral tan x dx = ln|sec x|
      const F = x => Math.log(Math.abs(1/Math.cos(x)));
      const d = x => (F(x+1e-6)-F(x-1e-6))/2e-6;
      return [0.3, 0.9, 1.2].every(x => Math.abs(d(x) - Math.tan(x)) < 1e-5);
    },
    q: 'Evaluate ∫ tan x dx.',
    steps: [
      'Write tan x = sin x/cos x.',
      'Put u = cos x, so du = −sin x dx, and the integral becomes −∫du/u.',
      '= −ln|cos x| + C = ln|sec x| + C.',
      'Both forms are correct because −ln|cos x| = ln|1/cos x| = ln|sec x|.',
    ],
    ans: 'ln|sec x| + C, equivalently −ln|cos x| + C.',
    why: 'Either form is accepted, but the modulus is not optional. Writing ln(sec x) without it is only valid where sec x > 0.',
  },
  {
    id: 's-in-15', ex: 'Ex 8.11 Q3', level: 4,
    check: () => {
      // integral dx/(x^2 + 4) = (1/2) atan(x/2)
      const F = x => 0.5*Math.atan(x/2);
      const d = x => (F(x+1e-6)-F(x-1e-6))/2e-6;
      return [0.5, 2, -1.5].every(x => Math.abs(d(x) - 1/(x*x + 4)) < 1e-6);
    },
    q: 'Evaluate ∫ dx/(x² + 4).',
    steps: [
      'This is the standard form ∫dx/(x² + a²) = (1/a)tan⁻¹(x/a) + C with a = 2.',
      'So the integral is (1/2)tan⁻¹(x/2) + C.',
      'Check by differentiating: (1/2)·(1/2)/(1 + x²/4) = 1/(4 + x²). ✓',
    ],
    ans: '(1/2)tan⁻¹(x/2) + C.',
    why: 'The 1/a factor in front and the /a inside are both easy to drop. Differentiating the answer back catches both in one line.',
  },
  {
    id: 's-in-16', ex: 'Ex 8.17 Q4', level: 5,
    check: () => {
      // integral_0^pi x sin x dx = pi
      const S = (f, a, b, n = 200000) => { const h = (b-a)/n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i*h) * (i % 2 ? 4 : 2); return s*h/3; };
      return Math.abs(S(x => x*Math.sin(x), 0, Math.PI) - Math.PI) < 1e-6;
    },
    q: 'Evaluate ∫₀^π x sin x dx.',
    steps: [
      'By parts with u = x and dv = sin x dx: ∫x sin x dx = −x cos x + ∫cos x dx = −x cos x + sin x.',
      'Apply the limits: [−x cos x + sin x]₀^π.',
      'At x = π: −π(−1) + 0 = π. At x = 0: 0 + 0 = 0.',
      'So the value is π − 0 = π.',
    ],
    ans: 'π.',
    why: 'Choosing u = x is what makes the second integral elementary. The sign on −x cos x is where most attempts go wrong — differentiate the antiderivative back to check.',
  },
  {
    id: 's-in-17', ex: 'Chapter Test Q6', level: 5,
    check: () => {
      // integral_0^{pi/2} dx/(1 + tan x) = pi/4
      const S = (f, a, b, n = 200000) => { const h = (b-a)/n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i*h) * (i % 2 ? 4 : 2); return s*h/3; };
      const f = x => 1/(1 + Math.tan(x));
      return Math.abs(S(f, 1e-9, Math.PI/2 - 1e-9) - Math.PI/4) < 1e-4;
    },
    q: 'Evaluate ∫₀^{π/2} dx/(1 + tan x).',
    steps: [
      'Write the integrand as cos x/(cos x + sin x).',
      'Let I be the integral. By the property ∫₀^a f(x) dx = ∫₀^a f(a − x) dx with a = π/2, we get I = ∫₀^{π/2} sin x/(sin x + cos x) dx.',
      'Adding the two forms: 2I = ∫₀^{π/2} (cos x + sin x)/(cos x + sin x) dx = ∫₀^{π/2} 1 dx = π/2.',
      'So I = π/4.',
    ],
    ans: 'π/4.',
    why: 'The trick is that the two forms have the same denominator, so they add to 1. This is the standard ISC six-mark definite-integral question.',
  },
];
