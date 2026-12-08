// ============ solved: Inverse Trigonometric Functions (M.L. Aggarwal Ch 2) ============
export const solvedInverseTrig = [
  {
    id: 's-it-1', ex: 'Ex 2.1 Q1', level: 1,
    check: () => { return Math.abs(Math.asin(0.5)-Math.PI/6)<1e-12; },
    q: 'Find the principal value of sin⁻¹(1/2).',
    steps: [
      'The principal value branch of sin⁻¹ is [−π/2, π/2].',
      'We need the angle in that range whose sine is 1/2.',
      'sin(π/6) = 1/2, and π/6 lies in [−π/2, π/2].',
    ],
    ans: 'sin⁻¹(1/2) = π/6.',
    why: 'Sine takes 1/2 at infinitely many angles; the bracket is what singles out one. Quote the branch in the first line — it is a mark on its own.',
  },
  {
    id: 's-it-2', ex: 'Ex 2.1 Q3', level: 2,
    check: () => { return Math.abs(Math.acos(-0.5)-2*Math.PI/3)<1e-12; },
    q: 'Find the principal value of cos⁻¹(−1/2).',
    steps: [
      'The principal branch of cos⁻¹ is [0, π].',
      'cos(π/3) = 1/2, so by the even symmetry of cosine, cos(π − π/3) = cos(2π/3) = −1/2.',
      '2π/3 lies in [0, π].',
    ],
    ans: 'cos⁻¹(−1/2) = 2π/3.',
    why: 'For a negative argument, cos⁻¹ answers π − (the positive answer). Doing the same trick on sin⁻¹ gives the wrong sign.',
  },
  {
    id: 's-it-3', ex: 'Ex 2.2 Q2', level: 3,
    check: () => { return Math.abs(Math.atan(1)+Math.atan(2)+Math.atan(3)-Math.PI)<1e-12; },
    q: 'Evaluate tan⁻¹1 + tan⁻¹2 + tan⁻¹3.',
    steps: [
      'Use tan⁻¹x + tan⁻¹y = tan⁻¹((x + y)/(1 − xy)) only when xy < 1. Here 2 × 3 = 6 > 1, so that formula would give the wrong branch.',
      'Group the pair that is safe: tan⁻¹1 + tan⁻¹2, with 1 × 2 = 2 > 1 too — so add π instead: tan⁻¹1 + tan⁻¹2 = π + tan⁻¹((1+2)/(1−2)) = π + tan⁻¹(−3) = π − tan⁻¹3.',
      'Now add the third: π − tan⁻¹3 + tan⁻¹3 = π.',
    ],
    ans: 'tan⁻¹1 + tan⁻¹2 + tan⁻¹3 = π.',
    why: 'This is the question ISC sets precisely to test the xy > 1 branch. Applying the plain formula gives −π/4, which is the standard trap.',
  },
  {
    id: 's-it-4', ex: 'Ex 2.3 Q4', level: 3,
    check: () => { return [-1,-0.7,0,0.3,1].every(x=>Math.abs(Math.asin(x)+Math.acos(x)-Math.PI/2)<1e-12); },
    q: 'Prove that sin⁻¹x + cos⁻¹x = π/2 for x ∈ [−1, 1].',
    steps: [
      'Let θ = sin⁻¹x, so sin θ = x and θ ∈ [−π/2, π/2].',
      'Then cos(π/2 − θ) = sin θ = x.',
      'We need π/2 − θ ∈ [0, π] for cos⁻¹ to accept it. Since θ ∈ [−π/2, π/2], π/2 − θ ∈ [0, π]. ✓',
      'So cos⁻¹x = π/2 − θ = π/2 − sin⁻¹x, giving sin⁻¹x + cos⁻¹x = π/2.',
    ],
    ans: 'sin⁻¹x + cos⁻¹x = π/2 for all x ∈ [−1, 1].',
    why: 'The range check is not decoration — it is the step that makes cos⁻¹ well defined at that argument, and the step most answers leave out.',
  },
  {
    id: 's-it-5', ex: 'Ex 2.3 Q7', level: 3,
    check: () => { return [-1.2,-0.4,0,0.6,1.3].every(x=>Math.abs(Math.atan(Math.cos(x)/(1+Math.sin(x)))-(Math.PI/4-x/2))<1e-12); },
    q: 'Simplify tan⁻¹((cos x)/(1 + sin x)) for −π/2 < x < π/2.',
    steps: [
      'Write cos x = sin(π/2 − x) and 1 + sin x = 1 + cos(π/2 − x) = 2cos²((π/2 − x)/2).',
      'Also sin(π/2 − x) = 2 sin((π/2 − x)/2) cos((π/2 − x)/2).',
      'Dividing, the expression becomes tan((π/2 − x)/2).',
      'So tan⁻¹ of the original is (π/2 − x)/2 = π/4 − x/2.',
    ],
    ans: 'π/4 − x/2.',
    why: 'Half-angle identities turn the fraction into a single tangent. Once it is one tangent, the tan⁻¹ cancels it — provided the angle is inside the principal branch, which the given range ensures.',
  },
  {
    id: 's-it-6', ex: 'Chapter Test Q3', level: 4,
    check: () => { const f=x=>Math.atan(2*x)+Math.atan(3*x);return Math.abs(f(1/6)-Math.PI/4)<1e-12&&Math.abs(f(-1)+3*Math.PI/4)<1e-12; },
    q: 'Solve tan⁻¹(2x) + tan⁻¹(3x) = π/4.',
    steps: [
      'Here 2x · 3x = 6x², and for a solution near the answer this is below 1, so the addition formula applies: tan⁻¹((2x + 3x)/(1 − 6x²)) = π/4.',
      'Take tan of both sides: 5x/(1 − 6x²) = 1.',
      'So 5x = 1 − 6x², giving 6x² + 5x − 1 = 0.',
      'Factor: (6x − 1)(x + 1) = 0, so x = 1/6 or x = −1.',
      'Check x = 1/6: 6x² = 1/6 < 1. ✓  Check x = −1: 6x² = 6 > 1, so the addition formula is invalid there. Directly, tan⁻¹(−2) + tan⁻¹(−3) = −(tan⁻¹2 + tan⁻¹3) = −3π/4, not π/4. Reject.',
    ],
    ans: 'x = 1/6 only.',
    why: 'Solving the quadratic gives two roots but the tangent formula is only valid while the product is below 1. Testing each root against that condition is where the marks are lost.',
  },
];
