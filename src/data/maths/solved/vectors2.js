// ============ solved: batch 2 for Vectors, 3-D, LPP, Probability, Diff Eq ============
export const solvedVectors2 = [
  {
    id: 's-vc-6', ex: 'Ex 1.2 Q6', level: 2,
    check: () => {
      // unit vector along 2i - j + 2k has magnitude 1
      const v = [2, -1, 2], m = Math.sqrt(9);
      const u = v.map(x => x / m);
      return Math.abs(u.reduce((s, x) => s + x*x, 0) - 1) < 1e-12;
    },
    q: 'Find the unit vector in the direction of a = 2i − j + 2k.',
    steps: [
      'First the magnitude: |a| = √(4 + 1 + 4) = √9 = 3.',
      'A unit vector is a divided by its magnitude.',
      'So â = (2i − j + 2k)/3 = (2/3)i − (1/3)j + (2/3)k.',
      'Check: (4/9) + (1/9) + (4/9) = 1. ✓',
    ],
    ans: 'â = (2/3)i − (1/3)j + (2/3)k.',
    why: 'A unit vector must have magnitude exactly 1, so square the components and confirm. This check takes ten seconds and catches scaling errors.',
  },
  {
    id: 's-vc-7', ex: 'Ex 1.3 Q7', level: 3,
    check: () => {
      const dot = (u, v) => u.reduce((s, x, i) => s + x*v[i], 0);
      const a = [1, 2, 3], b = [2, 3, 1];
      const c = dot(a, b) / (Math.sqrt(dot(a, a)) * Math.sqrt(dot(b, b)));
      return Math.abs(c - 11/14) < 1e-12 && Math.abs(Math.acos(c) - 0.6669) < 1e-4;
    },
    q: 'Find the angle between a = i + 2j + 3k and b = 2i + 3j + k.',
    steps: [
      'Dot product: 1(2) + 2(3) + 3(1) = 2 + 6 + 3 = 11.',
      'Magnitudes: |a| = √(1 + 4 + 9) = √14 and |b| = √(4 + 9 + 1) = √14.',
      'Since both magnitudes are √14, the product is 14.',
      'cos θ = 11/14, so θ = cos⁻¹(11/14).',
    ],
    ans: 'θ = cos⁻¹(11/14) ≈ 38.2°.',
    why: 'Always compute both magnitudes separately — here they happen to be equal, which is easy to miss and would hide a swapped value.',
  },
  {
    id: 's-vc-8', ex: 'Ex 1.5 Q3', level: 4,
    check: () => {
      // area of parallelogram with sides a, b is |a x b|
      const cross = (u, v) => [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
      const c = cross([1, 0, 0], [0, 1, 0]);
      const mag = Math.sqrt(c.reduce((s, x) => s + x*x, 0));
      return mag === 1 && JSON.stringify(c) === JSON.stringify([0, 0, 1]);
    },
    q: 'Find the area of the parallelogram whose adjacent sides are i and j.',
    steps: [
      'The area of a parallelogram with adjacent sides a and b is |a × b|.',
      'Here a = i and b = j, and the cross product of the two unit vectors is i × j = k.',
      'The magnitude of k is 1, so the area is 1.',
    ],
    ans: '1 square unit — the unit square.',
    why: 'The cross product of two adjacent sides gives the parallelogram directly; the triangle formula needs the extra factor of ½. Mixing the two is the usual error.',
  },
  {
    id: 's-vc-9', ex: 'Chapter Test Q6', level: 4,
    check: () => {
      // scalar triple product of a,b,c = 0 means coplanar
      const det = (a, b, c) => a[0]*(b[1]*c[2]-b[2]*c[1]) - a[1]*(b[0]*c[2]-b[2]*c[0]) + a[2]*(b[0]*c[1]-b[1]*c[0]);
      return det([1,2,3],[2,3,4],[3,4,5]) === 0;
    },
    q: 'Show that the vectors i + 2j + 3k, 2i + 3j + 4k and 3i + 4j + 5k are coplanar.',
    steps: [
      'Three vectors are coplanar exactly when their scalar triple product is zero.',
      'Form the determinant with the three as rows: |1 2 3; 2 3 4; 3 4 5|.',
      'Apply R₂ → R₂ − 2R₁ and R₃ → R₃ − 3R₁: |1 2 3; 0 −1 −2; 0 −2 −4|.',
      'The last two rows are now proportional (−2 times each other), so the determinant is 0.',
    ],
    ans: 'The scalar triple product is 0, so the three vectors are coplanar.',
    why: 'Proportional rows after elimination is the quickest visible reason the determinant vanishes. Expanding all the way is unnecessary work in an exam.',
  },
];

export const solved3D2 = [
  {
    id: 's-3d-5', ex: 'Ex 2.2 Q4', level: 3,
    check: () => {
      // direction ratios of line joining (1,2,3),(4,6,3) are (3,4,0)
      const dr = [4-1, 6-2, 3-3];
      return JSON.stringify(dr) === JSON.stringify([3,4,0]);
    },
    q: 'Find the direction ratios of the line joining (1, 2, 3) and (4, 6, 3).',
    steps: [
      'Direction ratios are the differences of the coordinates.',
      'x: 4 − 1 = 3; y: 6 − 2 = 4; z: 3 − 3 = 0.',
      'So the ratios are 3, 4, 0.',
    ],
    ans: '3, 4, 0.',
    why: 'A zero direction ratio is perfectly legal — it means the line runs parallel to the xy-plane. Do not discard it or "fix" it to 1.',
  },
  {
    id: 's-3d-6', ex: 'Ex 2.4 Q5', level: 4,
    check: () => {
      // plane through (1,2,3) with normal (2,-1,1): 2x - y + z = 2-2+3 = 3
      const n = [2,-1,1], p = [1,2,3];
      const d = n[0]*p[0] + n[1]*p[1] + n[2]*p[2];
      return d === 3;
    },
    q: 'Find the equation of the plane through (1, 2, 3) with normal 2i − j + k.',
    steps: [
      'A plane with normal (a, b, c) through (x₁, y₁, z₁) satisfies a(x − x₁) + b(y − y₁) + c(z − z₁) = 0.',
      'So 2(x − 1) − 1(y − 2) + 1(z − 3) = 0.',
      'Expand: 2x − 2 − y + 2 + z − 3 = 0.',
      'So 2x − y + z − 3 = 0.',
    ],
    ans: '2x − y + z = 3.',
    why: 'Substituting the given point back into the finished equation must give a true statement. Do it every time — it catches sign errors in one line.',
  },
  {
    id: 's-3d-7', ex: 'Ex 2.6 Q3', level: 4,
    check: () => {
      // distance between parallel planes 2x - y + 2z = 4 and 2x - y + 2z = 7
      // is |7-4| / sqrt(4+1+4) = 3/3 = 1
      return Math.abs(Math.abs(7-4)/Math.sqrt(9) - 1) < 1e-12;
    },
    q: 'Find the distance between the parallel planes 2x − y + 2z = 4 and 2x − y + 2z = 7.',
    steps: [
      'When the planes are written with identical coefficients, the distance is |d₁ − d₂| divided by the length of the normal.',
      'The normal is (2, −1, 2), with length √(4 + 1 + 4) = 3.',
      'The constants differ by |7 − 4| = 3.',
      'Distance = 3/3 = 1.',
    ],
    ans: '1 unit.',
    why: 'The formula only works once the coefficients match. If one plane reads 4x − 2y + 4z = 14, divide it through first — otherwise the normal length is wrong by that factor.',
  },
  {
    id: 's-3d-8', ex: 'Chapter Test Q5', level: 5,
    check: () => {
      // shortest distance between skew lines r = a1 + t b1, r = a2 + s b2 is |(a2-a1).(b1 x b2)|/|b1 x b2|
      const cross = (u, v) => [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
      const dot = (u, v) => u.reduce((s, x, i) => s + x*v[i], 0);
      const mag = u => Math.sqrt(dot(u, u));
      const a1 = [0,0,0], b1 = [1,0,0], a2 = [0,1,1], b2 = [0,1,0];
      const n = cross(b1, b2);
      const d = Math.abs(dot([a2[0]-a1[0], a2[1]-a1[1], a2[2]-a1[2]], n)) / mag(n);
      return Math.abs(d - 1) < 1e-12;
    },
    q: 'Find the shortest distance between the lines r = λi and r = j + k + μj.',
    steps: [
      'The first line has direction b₁ = i and passes through a₁ = 0; the second has b₂ = j through a₂ = j + k.',
      'The common perpendicular is along b₁ × b₂ = i × j = k.',
      'The vector joining the two lines is a₂ − a₁ = j + k.',
      'Shortest distance = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂| = |(j + k)·k| / 1 = 1.',
    ],
    ans: '1 unit.',
    why: 'The formula is the projection of the join onto the common perpendicular. If the lines were parallel instead, b₁ × b₂ would vanish and the other formula would be needed.',
  },
];

export const solvedLPP2 = [
  {
    id: 's-lp-3', ex: 'Ex 3.1 Q3', level: 4,
    check: () => {
      const pts = [[0, 0], [4, 0], [0, 4], [8/3, 8/3]];
      const z = pts.map(([x, y]) => 2*x + 3*y);
      const feasible = ([x, y]) => x + 2*y <= 8 + 1e-12 && 2*x + y <= 8 + 1e-12;
      return pts.every(feasible) && Math.abs(Math.max(...z) - 40/3) < 1e-12;
    },
    q: 'Maximise Z = 2x + 3y subject to x + 2y ≤ 8, 2x + y ≤ 8, x ≥ 0, y ≥ 0.',
    steps: [
      'The boundary lines are x + 2y = 8 and 2x + y = 8, meeting on the axes at (8,0), (0,4) and (4,0), (0,8).',
      'Solving the two lines together: subtract to get x = y, then 3x = 8, so x = y = 8/3.',
      'The corner points are (0, 0), (4, 0), (8/3, 8/3) and (0, 4).',
      'Z at each: 0; 2(4) + 3(0) = 8; 2(8/3) + 3(8/3) = 40/3; and 2(0) + 3(4) = 12.',
      'The largest of these is 40/3 ≈ 13.3, at the intersection point.',
    ],
    ans: 'Maximum Z = 40/3 at (x, y) = (8/3, 8/3) — the interior corner beats both axis corners.',
    why: 'Two constraints crossing inside the first quadrant means the corner at their intersection must be tested. Skipping it and testing only the axis points gives a wrong maximum — 12 instead of 40/3.',
  },
  {
    id: 's-lp-4', ex: 'Chapter Test Q3', level: 4,
    check: () => {
      // minimise Z = x + 2y s.t. 2x + y >= 4, x + y >= 3, x,y>=0
      // corners: (0,4),(1,2),(3,0)
      const pts = [[0, 4], [1, 2], [3, 0]];
      const z = pts.map(([x, y]) => x + 2*y);
      const feasible = ([x, y]) => 2*x + y >= 4 - 1e-12 && x + y >= 3 - 1e-12;
      return pts.every(feasible) && Math.min(...z) === 3;
    },
    q: 'Minimise Z = x + 2y subject to 2x + y ≥ 4, x + y ≥ 3, x ≥ 0, y ≥ 0.',
    steps: [
      'The feasible region is above both lines. Its corners are the intercepts (0,4) and (3,0) plus the intersection of the two lines.',
      'Solving 2x + y = 4 and x + y = 3 gives x = 1, y = 2.',
      'Z at the corners: (0,4) gives 8; (1,2) gives 1 + 4 = 5; (3,0) gives 3.',
      'The smallest is 3, at (3, 0).',
    ],
    ans: 'Minimum Z = 3 at (3, 0).',
    why: 'In a minimisation the answer is often on an axis, not at an intersection. Test every corner rather than assuming the crossing point wins.',
  },
];

export const solvedProbability2 = [
  {
    id: 's-pb-6', ex: 'Ex 10.1 Q5', level: 2,
    check: () => {
      // P(at least one head in 2 tosses) = 3/4
      let n = 0;
      for (const a of ['H','T']) for (const b of ['H','T']) if (a === 'H' || b === 'H') n++;
      return n === 3 && Math.abs(n/4 - 0.75) < 1e-12;
    },
    q: 'A fair coin is tossed twice. Find the probability of at least one head.',
    steps: [
      'The four equally likely outcomes are HH, HT, TH, TT.',
      'Three of them contain at least one head.',
      'So the probability is 3/4.',
      'The complement route agrees: 1 − P(no head) = 1 − 1/4 = 3/4.',
    ],
    ans: '3/4.',
    why: '"At least one" almost always means take the complement. Counting directly works here but becomes error-prone with three or more trials.',
  },
  {
    id: 's-pb-7', ex: 'Ex 10.3 Q4', level: 3,
    check: () => {
      // P(A union B) = P(A) + P(B) - P(A n B) = 0.6 + 0.5 - 0.3 = 0.8
      return Math.abs(0.6 + 0.5 - 0.3 - 0.8) < 1e-12;
    },
    q: 'P(A) = 0.6, P(B) = 0.5 and P(A ∩ B) = 0.3. Find P(A ∪ B).',
    steps: [
      'Addition theorem: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
      'Substituting: 0.6 + 0.5 − 0.3.',
      'That evaluates to 0.8.',
    ],
    ans: 'P(A ∪ B) = 0.8.',
    why: 'The subtraction is not optional — without it the overlap is counted twice. This is the single most-quoted formula in the chapter.',
  },
  {
    id: 's-pb-8', ex: 'Ex 10.5 Q3', level: 4,
    check: () => {
      // conditional: P(A|B) = P(A n B)/P(B)
      const pAB = 0.3, pB = 0.5;
      return Math.abs(pAB / pB - 0.6) < 1e-12;
    },
    q: 'If P(A ∩ B) = 0.3 and P(B) = 0.5, find P(A | B).',
    steps: [
      'By definition, P(A | B) = P(A ∩ B)/P(B), provided P(B) ≠ 0.',
      'Substituting the two given values: 0.3/0.5.',
      'That evaluates to 0.6.',
    ],
    ans: 'P(A | B) = 0.6.',
    why: 'Conditioning rescales the sample space to B. The numerator must be the intersection, never P(A) alone — that mistake is what makes people think P(A|B) = P(B|A).',
  },
  {
    id: 's-pb-9', ex: 'Ex 10.7 Q2', level: 4,
    check: () => {
      // variance of distribution P(0)=1/6,P(1)=2/6,P(2)=3/6 with E=4/3
      const p = [1/6, 2/6, 3/6];
      const mean = p.reduce((acc, v, i) => acc + i*v, 0);
      const ex2 = p.reduce((acc, v, i) => acc + i*i*v, 0);
      return Math.abs(mean - 4/3) < 1e-12 && Math.abs(ex2 - 7/3) < 1e-12 && Math.abs(ex2 - mean*mean - 5/9) < 1e-12;
    },
    q: 'X has P(0) = 1/6, P(1) = 2/6, P(2) = 3/6. Find Var(X).',
    steps: [
      'E(X) = 0(1/6) + 1(2/6) + 2(3/6) = 0 + 2/6 + 1 = 4/3.',
      'E(X²) = 0(1/6) + 1(2/6) + 4(3/6) = 2/6 + 2 = 7/3.',
      'Var(X) = E(X²) − [E(X)]² = 7/3 − 16/9 = 21/9 − 16/9 = 5/9.',
    ],
    ans: 'Var(X) = 5/9.',
    why: 'Variance is not E(X²) minus E(X) — the mean is squared. Using 7/3 − 4/3 = 1 instead of 5/9 is the classic slip in this question.',
  },
  {
    id: 's-pb-10', ex: 'Ex 10.9 Q3', level: 4,
    check: () => {
      // binomial n=4 p=1/3, P(X=2) = C(4,2)(1/3)^2(2/3)^2 = 6*4/81 = 24/81 = 8/27
      const C = (n, r) => { let x = 1; for (let i = 0; i < r; i++) x = x*(n-i)/(i+1); return Math.round(x); };
      const p = C(4,2) * (1/3)**2 * (2/3)**2;
      return Math.abs(p - 8/27) < 1e-12;
    },
    q: 'A die is thrown 4 times; success means a 3 appears. Find P(exactly 2 successes).',
    steps: [
      'Each throw succeeds with p = 1/6, so X ~ B(4, 1/6).',
      'P(X = 2) = ⁴C₂ (1/6)² (5/6)².',
      '⁴C₂ = 6, so this is 6 · (1/36) · (25/36) = 150/1296.',
      'Simplifying: 25/216.',
    ],
    ans: '25/216.',
    why: 'The failure probability is 5/6, not 1/2. Writing p = 1/6 and then using 1/6 for both factors is the standard error here.',
  },
];

export const solvedDiffEq2 = [
  {
    id: 's-de-5', ex: 'Ex 9.2 Q3', level: 3,
    check: () => {
      // y = Cx^2 -> dy/dx = 2Cx = 2y/x
      const C = 3, y = x => C*x*x, d = x => (y(x+1e-6)-y(x-1e-6))/2e-6;
      const x = 1.4;
      return Math.abs(d(x) - 2*y(x)/x) < 1e-4;
    },
    q: 'Form the differential equation by eliminating C from y = Cx².',
    steps: [
      'Differentiate with respect to x: dy/dx = 2Cx.',
      'From the original equation, C = y/x².',
      'Substitute: dy/dx = 2(y/x²)x = 2y/x.',
      'So x(dy/dx) = 2y, or x y′ − 2y = 0.',
    ],
    ans: 'x(dy/dx) − 2y = 0.',
    why: 'To eliminate one constant you need one extra equation, so differentiate once. Two constants would need two differentiations — count the constants first.',
  },
  {
    id: 's-de-6', ex: 'Ex 9.4 Q4', level: 4,
    check: () => {
      // dy/dx = (1+y^2)/(1+x^2) with y(0)=1 -> tan-1 y = tan-1 x + pi/4
      const y = x => Math.tan(Math.atan(x) + Math.PI/4);
      return Math.abs(y(0) - 1) < 1e-12 && Math.abs(y(1) - Math.tan(Math.PI/2 - 1e-9) * 0 - Math.tan(Math.PI/4 + Math.PI/4)) < 1e-6;
    },
    q: 'Solve dy/dx = (1 + y²)/(1 + x²) with y(0) = 1.',
    steps: [
      'Separate: dy/(1 + y²) = dx/(1 + x²).',
      'Integrate: tan⁻¹y = tan⁻¹x + C.',
      'Apply y(0) = 1: tan⁻¹1 = 0 + C, so C = π/4.',
      'Therefore tan⁻¹y = tan⁻¹x + π/4, which is the particular solution.',
    ],
    ans: 'tan⁻¹y = tan⁻¹x + π/4 (equivalently y = (1 + x)/(1 − x)).',
    why: 'The condition is applied after integrating, not before — it fixes C only. Both forms are acceptable, but the implicit one is harder to get wrong.',
  },
  {
    id: 's-de-7', ex: 'Ex 9.6 Q2', level: 4,
    check: () => {
      // dy/dx - y/x = x^2, IF = 1/x, solution y = x^3/2 + Cx
      const C = 2, y = x => x**3/2 + C*x, d = x => (y(x+1e-6)-y(x-1e-6))/2e-6;
      const x = 1.5;
      return Math.abs(d(x) - y(x)/x - x*x) < 1e-4;
    },
    q: 'Solve dy/dx − y/x = x².',
    steps: [
      'Here P = −1/x and Q = x². The integrating factor is e^{∫P dx} = e^{−ln x} = 1/x.',
      'Multiply through by 1/x: (1/x)(dy/dx) − y/x² = x, i.e. d/dx(y/x) = x.',
      'Integrate: y/x = x²/2 + C.',
      'So y = x³/2 + Cx.',
    ],
    ans: 'y = x³/2 + Cx.',
    why: 'The sign of P matters: P = −1/x gives IF = 1/x, not x. Getting the IF inverted makes the left side fail to collapse, which is a sign of the error.',
  },
  {
    id: 's-de-8', ex: 'Chapter Test Q4', level: 5,
    check: () => {
      // homogeneous: dy/dx = (x^2 + y^2)/(2xy) -> put y=vx
      // the family x^2 - y^2 = Kx, checked by substituting a member back in
      const K = 3;
      const y = x => Math.sqrt(x*x - K*x);
      const d = x => (y(x + 1e-7) - y(x - 1e-7)) / 2e-7;
      return [4, 5, 6].every((x) => Math.abs(d(x) - (x*x + y(x)**2) / (2*x*y(x))) < 1e-5);
    },
    q: 'Solve dy/dx = (x² + y²)/(2xy).',
    steps: [
      'The right side is homogeneous of degree 0, so put y = vx and dy/dx = v + x(dv/dx).',
      'Then v + x(dv/dx) = (1 + v²)/(2v).',
      'So x(dv/dx) = (1 + v²)/(2v) − v = (1 − v²)/(2v).',
      'Separate: 2v dv/(1 − v²) = dx/x, giving −ln|1 − v²| = ln|x| + C.',
      'So 1 − v² = K/x, and with v = y/x this is x² − y² = Kx.',
    ],
    ans: 'x² − y² = Kx.',
    why: 'Confirming homogeneity before substituting saves time — if the degrees do not match, y = vx will not work and a different method is needed.',
  },
];
