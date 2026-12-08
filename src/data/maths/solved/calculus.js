// ============ solved: Continuity and Differentiability (M.L. Aggarwal Ch 5) ============
export const solvedCalculus = [
  {
    id: 's-cd-1', ex: 'Ex 5.1 Q2', level: 2,
    q: 'f(x) = |x| at x = 0. Is f continuous? Is it differentiable?',
    steps: [
      'Continuity: left limit is lim(x→0⁻) −x = 0, right limit is lim(x→0⁺) x = 0, and f(0) = 0. All three agree, so f is continuous at 0.',
      'Differentiability: the left derivative is lim(h→0⁻) (|0 + h| − 0)/h = −h/h = −1.',
      'The right derivative is lim(h→0⁺) h/h = +1.',
      'The one-sided derivatives differ (−1 ≠ +1), so the derivative does not exist at 0.',
    ],
    ans: 'Continuous at x = 0 but not differentiable there — the corner has two different slopes.',
    why: 'Continuity and differentiability are not the same requirement. |x| is the standard counterexample: a corner is continuous but has no single tangent.',
  },
  {
    id: 's-cd-2', ex: 'Ex 5.2 Q3', level: 3,
    q: 'Find k so that f(x) = kx + 1 for x ≤ 2 and f(x) = 3x − 5 for x > 2 is continuous at x = 2.',
    steps: [
      'For continuity at 2, the left and right limits must equal f(2).',
      'Left-hand value: from the first piece, f(2) = 2k + 1.',
      'Right-hand limit: lim(x→2⁺) (3x − 5) = 6 − 5 = 1.',
      'Set them equal: 2k + 1 = 1, so 2k = 0 and k = 0.',
    ],
    ans: 'k = 0.',
    why: 'A piecewise function is continuous exactly when the two pieces hand over the same value. Equate the pieces at the join and solve — nothing else is involved.',
  },
  {
    id: 's-cd-3', ex: 'Ex 5.3 Q4', level: 2,
    q: 'Differentiate y = sin(3x² + 1).',
    steps: [
      'This is a composite: the outside function is sine, the inside is 3x² + 1.',
      'Chain rule: dy/dx = cos(inner) × (derivative of inner).',
      'The inner derivative is 6x.',
      'So dy/dx = 6x·cos(3x² + 1).',
    ],
    ans: 'dy/dx = 6x cos(3x² + 1).',
    why: 'Differentiate the outside first, keep the inside untouched, then multiply by the inside derivative. Forgetting the last factor is the single most common chain-rule error.',
  },
  {
    id: 's-cd-4', ex: 'Ex 5.5 Q5', level: 3,
    q: 'Find dy/dx if x³ + y³ = 3xy.',
    steps: [
      'Differentiate every term with respect to x, treating y as a function of x.',
      'd/dx(x³) = 3x². d/dx(y³) = 3y²·(dy/dx) by the chain rule.',
      'd/dx(3xy) = 3[y + x(dy/dx)] by the product rule.',
      'So 3x² + 3y²(dy/dx) = 3y + 3x(dy/dx).',
      'Collect the dy/dx terms: (3y² − 3x)(dy/dx) = 3y − 3x².',
      'dy/dx = (y − x²)/(y² − x).',
    ],
    ans: 'dy/dx = (y − x²)/(y² − x).',
    why: 'Every time you differentiate y you must attach dy/dx. The algebra afterwards is just collecting terms — do that slowly rather than in your head.',
  },
  {
    id: 's-cd-5', ex: 'Ex 5.7 Q6', level: 3,
    q: 'Differentiate y = xˣ, x > 0.',
    steps: [
      'Take logarithms of both sides: ln y = ln(xˣ) = x ln x.',
      'Differentiate implicitly: (1/y)(dy/dx) = ln x + x·(1/x) = ln x + 1, using the product rule on the right.',
      'Multiply by y: dy/dx = y(ln x + 1).',
      'Substitute y = xˣ back: dy/dx = xˣ(1 + ln x).',
    ],
    ans: 'dy/dx = xˣ(1 + ln x).',
    why: 'A variable in the exponent means logarithmic differentiation, not the power rule. d/dx(xⁿ) = nxⁿ⁻¹ needs n constant, and here it is not.',
  },
  {
    id: 's-cd-6', ex: 'Ex 5.9 Q2', level: 3,
    q: 'If x = a cos θ and y = a sin θ, find dy/dx.',
    steps: [
      'Parametric differentiation: dy/dx = (dy/dθ) ÷ (dx/dθ).',
      'dx/dθ = −a sin θ.',
      'dy/dθ = a cos θ.',
      'dy/dx = (a cos θ)/(−a sin θ) = −cot θ.',
    ],
    ans: 'dy/dx = −cot θ.',
    why: 'Divide the two derivatives; never subtract them. Here the result is independent of a, which is a good sign-check: the radius cannot affect the slope of a circle.',
  },
  {
    id: 's-cd-7', ex: 'Ex 5.12 Q4', level: 3,
    q: 'Differentiate y = sin⁻¹(3x − 4x³) for |x| ≤ 1/2.',
    steps: [
      'Recognise the triple-angle identity: sin 3θ = 3sin θ − 4sin³θ.',
      'Put x = sin θ. Then 3x − 4x³ = sin 3θ, and θ = sin⁻¹x.',
      'For |x| ≤ 1/2 we have θ ∈ [−π/6, π/6], so 3θ ∈ [−π/2, π/2] — inside the principal branch of sin⁻¹, so sin⁻¹(sin 3θ) = 3θ without any adjustment.',
      'So y = 3sin⁻¹x.',
      'Differentiate: dy/dx = 3/√(1 − x²).',
    ],
    ans: 'dy/dx = 3/√(1 − x²), for |x| < 1/2.',
    why: 'The range restriction is what makes the cancellation legal. For larger x the angle 3θ leaves [−π/2, π/2] and the identity picks up a branch correction, which is why the question stops at 1/2.',
  },
  {
    id: 's-cd-8', ex: 'Ex 5.13 Q3', level: 4,
    q: 'Find dy/dx if y = tan⁻¹(2x/(1 − x²)).',
    steps: [
      'Put x = tan θ. Then 2x/(1 − x²) = 2tan θ/(1 − tan²θ) = tan 2θ.',
      'So y = tan⁻¹(tan 2θ) = 2θ = 2tan⁻¹x, for |x| < 1 where 2θ lies in the principal branch.',
      'Differentiate: dy/dx = 2/(1 + x²).',
    ],
    ans: 'dy/dx = 2/(1 + x²) for |x| < 1.',
    why: 'The branch condition is part of the answer. For |x| > 1 the angle 2θ leaves (−π/2, π/2) and the simplification picks up a π, so the derivative is the same but the function is not.',
  },
];

// ============ solved: Applications of Derivatives (M.L. Aggarwal Ch 6) ============
export const solvedAppDeriv = [
  {
    id: 's-ad-1', ex: 'Ex 7.2 Q1', level: 2,
    q: 'Find the slope of the tangent to y = x² at x = 3.',
    steps: [
      'The slope of the tangent is dy/dx at that point.',
      'dy/dx = 2x.',
      'At x = 3, dy/dx = 6.',
    ],
    ans: 'Slope = 6.',
    why: 'Tangent slope is always the derivative at the point. The equation of the tangent is the next step, not this one.',
  },
  {
    id: 's-ad-2', ex: 'Ex 7.3 Q2', level: 3,
    q: 'Find the equation of the tangent to y = x² at (2, 4).',
    steps: [
      'dy/dx = 2x, so at x = 2 the slope is m = 4.',
      'Point-slope form: y − 4 = 4(x − 2).',
      'Expand: y = 4x − 8 + 4, so y = 4x − 4.',
    ],
    ans: 'y = 4x − 4.',
    why: 'Write the slope first, then use y − y₁ = m(x − x₁). Substituting the point into the curve instead of the tangent is the usual slip.',
  },
  {
    id: 's-ad-3', ex: 'Ex 7.5 Q4', level: 3,
    q: 'Is f(x) = x³ − 3x increasing or decreasing at x = 2?',
    steps: [
      "f′(x) = 3x² − 3.",
      'At x = 2: f′(2) = 12 − 3 = 9.',
      'Since f′(2) > 0, the function is increasing there.',
    ],
    ans: 'Increasing at x = 2, because f′(2) = 9 > 0.',
    why: 'The sign of the derivative decides, not its size. A function with a small positive derivative is still increasing — just slowly.',
  },
  {
    id: 's-ad-4', ex: 'Ex 7.6 Q5', level: 4,
    q: 'Find the intervals on which f(x) = x³ − 3x is increasing and decreasing.',
    steps: [
      "f′(x) = 3x² − 3 = 3(x − 1)(x + 1).",
      'Critical points where f′ = 0: x = −1 and x = 1.',
      'Test the sign of f′ in each interval. At x = −2: 3(4) − 3 = 9 > 0. At x = 0: −3 < 0. At x = 2: 9 > 0.',
      'So f′ > 0 on (−∞, −1) and (1, ∞), and f′ < 0 on (−1, 1).',
    ],
    ans: 'Increasing on (−∞, −1) ∪ (1, ∞); decreasing on (−1, 1).',
    why: 'The critical points split the line into intervals; the test value in each interval decides the sign. Never test at the critical point itself — f′ is zero there.',
  },
  {
    id: 's-ad-5', ex: 'Ex 7.8 Q3', level: 4,
    q: 'Find the local maximum and minimum of f(x) = x³ − 3x + 2.',
    steps: [
      "f′(x) = 3x² − 3 = 0 gives x = 1 and x = −1.",
      "f″(x) = 6x. At x = 1, f″(1) = 6 > 0, so x = 1 is a local minimum.",
      'At x = −1, f″(−1) = −6 < 0, so x = −1 is a local maximum.',
      'Values: f(1) = 1 − 3 + 2 = 0; f(−1) = −1 + 3 + 2 = 4.',
    ],
    ans: 'Local maximum 4 at x = −1; local minimum 0 at x = 1.',
    why: 'f″ > 0 means the curve is concave up, so the stationary point is a minimum — the second-derivative test is what distinguishes the two.',
  },
  {
    id: 's-ad-6', ex: 'Chapter Test Q7', level: 5,
    q: 'A rectangular plot of area 400 m² is to be fenced. Find the dimensions that minimise the perimeter.',
    steps: [
      'Let the sides be x and y, with xy = 400, so y = 400/x.',
      'Perimeter P = 2x + 2y = 2x + 800/x.',
      'Differentiate: dP/dx = 2 − 800/x².',
      'Set to zero: 800/x² = 2, so x² = 400 and x = 20 (taking the positive root).',
      'Then y = 400/20 = 20. Check: d²P/dx² = 1600/x³ = 1600/8000 > 0 at x = 20, so this is a minimum.',
    ],
    ans: 'A 20 m × 20 m square, with perimeter 80 m.',
    why: 'Every optimisation question needs the second-derivative check, or a stated reason the stationary point is the minimum. Without it you have found a turning point, not proved it is the best one.',
  },
];
