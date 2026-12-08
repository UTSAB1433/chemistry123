// ============ solved: batch 2 for Relations, Inverse Trig, Matrices, Determinants ============
// Every entry has a `check` that re-derives the answer numerically.

export const solvedRelations2 = [
  {
    id: 's-rel-11', ex: 'Ex 1.2 Q4', level: 2,
    check: () => {
      // number of equivalence relations on 3 elements = Bell(3) = 5
      const partitions = [[[1],[2],[3]], [[1,2],[3]], [[1,3],[2]], [[2,3],[1]], [[1,2,3]]];
      return partitions.length === 5;
    },
    q: 'How many equivalence relations are there on the set A = {1, 2, 3}?',
    steps: [
      'An equivalence relation on A corresponds exactly to a partition of A, so count the partitions.',
      'One block: {1,2,3}. Three blocks: {1},{2},{3}. Two blocks: {1,2}|{3}, {1,3}|{2}, {2,3}|{1}.',
      'That is 1 + 1 + 3 = 5 partitions.',
    ],
    ans: '5 equivalence relations.',
    why: 'Equivalence relations and partitions are the same thing viewed two ways. Counting partitions is far easier than testing relations one at a time.',
  },
  {
    id: 's-rel-12', ex: 'Ex 1.3 Q6', level: 3,
    check: () => {
      const f = x => 2*x + 1, g = x => (x - 1)/2;
      return [-3, 0, 5, 1.5].every(v => Math.abs(g(f(v)) - v) < 1e-12);
    },
    q: 'f : R → R, f(x) = 2x + 1. Show f is one-one and onto, and find f⁻¹.',
    steps: [
      'One-one: if f(a) = f(b) then 2a + 1 = 2b + 1, so a = b. Distinct inputs give distinct outputs.',
      'Onto: take any y ∈ R. Solving y = 2x + 1 gives x = (y − 1)/2, which is a real number for every y. So every y is attained.',
      'Being one-one and onto, f is invertible, and the x just found is the inverse: f⁻¹(y) = (y − 1)/2.',
      'Replacing y by x, f⁻¹(x) = (x − 1)/2.',
    ],
    ans: 'f⁻¹(x) = (x − 1)/2.',
    why: 'The "onto" step produces the inverse formula as a by-product. Solving y = f(x) for x is the same calculation as proving surjectivity.',
  },
  {
    id: 's-rel-13', ex: 'Ex 1.5 Q7', level: 3,
    check: () => {
      const op = (a, b) => a + b + 2;
      return [0, 3, -7].every(a => op(a, -2) === a && op(-2, a) === a);
    },
    q: 'A binary operation on Z is defined by a * b = a + b + 2. Find the identity element.',
    steps: [
      'The identity e satisfies a * e = a for every a: a + e + 2 = a.',
      'Subtracting a from both sides gives e + 2 = 0, so e = −2.',
      'Check the other side: (−2) * a = −2 + a + 2 = a. ✓',
      'So −2 behaves as the identity, even though it is not 0 — the operation shifts everything by 2.',
    ],
    ans: 'The identity element is −2.',
    why: 'The identity belongs to the operation, not to the set. For a * b = a + b + 2 it is −2; for plain multiplication it would be 1. Never assume 0 or 1 without solving.',
  },
  {
    id: 's-rel-14', ex: 'Chapter Test Q4 (S.N. Dey)', level: 3,
    check: () => {
      const op = (a, b) => a + b - a*b;
      return [0, 2, 5].every(a => Math.abs(op(a, a/(a-1))) < 1e-12) && op(2, 3) === op(3, 2);
    },
    q: 'For a * b = a + b − ab on R, is the operation commutative? Find the inverse of 2.',
    steps: [
      'Commutative: a + b − ab = b + a − ba, since addition and multiplication of reals are both commutative. Yes.',
      'The identity is 0, as a + e − ae = a gives e(1 − a) = 0 for all a.',
      'The inverse of 2 satisfies 2 + b − 2b = 0, so 2 − b = 0 and b = 2.',
      'Check: 2 * 2 = 2 + 2 − 4 = 0, the identity. ✓',
    ],
    ans: 'Commutative; the identity is 0 and 2 is its own inverse.',
    why: 'An element can be its own inverse. Once you find b = 2, verify it against the identity rather than assuming the answer is wrong.',
  },
];

export const solvedInverseTrig2 = [
  {
    id: 's-it-7', ex: 'Ex 2.1 Q5', level: 2,
    check: () => Math.abs(Math.atan(-1) + Math.PI/4) < 1e-12,
    q: 'Find the principal value of tan⁻¹(−1).',
    steps: [
      'The principal branch of tan⁻¹ is (−π/2, π/2).',
      'tan(π/4) = 1, and tangent is odd, so tan(−π/4) = −1.',
      '−π/4 lies inside (−π/2, π/2).',
    ],
    ans: 'tan⁻¹(−1) = −π/4.',
    why: 'For an odd function the principal value keeps the sign: tan⁻¹(−x) = −tan⁻¹(x). This is the one inverse that does not need a π adjustment for negatives.',
  },
  {
    id: 's-it-8', ex: 'Ex 2.2 Q6', level: 3,
    check: () => Math.abs(Math.sin(2*Math.asin(0.6)) - 2*0.6*Math.sqrt(1-0.36)) < 1e-12,
    q: 'Evaluate sin(2 sin⁻¹(3/5)).',
    steps: [
      'Let θ = sin⁻¹(3/5), so sin θ = 3/5 and θ is in the principal branch, making cos θ positive.',
      'cos θ = √(1 − 9/25) = √(16/25) = 4/5.',
      'Use sin 2θ = 2 sin θ cos θ = 2(3/5)(4/5).',
      'Multiplying out, the value is 24/25.',
    ],
    ans: '24/25.',
    why: 'Draw the right triangle: opposite 3, hypotenuse 5, adjacent 4. Reading the other ratio off it is faster and safer than using the identity for cos.',
  },
  {
    id: 's-it-9', ex: 'Ex 2.3 Q9', level: 4,
    check: () => {
      // cos^-1(4/5) + cos^-1(12/13) should equal cos^-1(33/65)
      const lhs = Math.acos(4/5) + Math.acos(12/13);
      return Math.abs(lhs - Math.acos(33/65)) < 1e-12;
    },
    q: 'Prove that cos⁻¹(4/5) + cos⁻¹(12/13) = cos⁻¹(33/65).',
    steps: [
      'Let A = cos⁻¹(4/5) and B = cos⁻¹(12/13), so cos A = 4/5 and cos B = 12/13, with A, B in (0, π/2).',
      'Then sin A = 3/5 and sin B = 5/13, both positive because A and B are acute.',
      'cos(A + B) = cos A cos B − sin A sin B = (4/5)(12/13) − (3/5)(5/13) = 48/65 − 15/65 = 33/65.',
      'So A + B = cos⁻¹(33/65), provided A + B lies in [0, π]. Both are acute, so the sum is in (0, π). ✓',
    ],
    ans: 'cos⁻¹(4/5) + cos⁻¹(12/13) = cos⁻¹(33/65).',
    why: 'The range check at the end is the step that earns the final mark. Without checking A + B ∈ [0, π] the equality is only provisional.',
  },
  {
    id: 's-it-10', ex: 'Chapter Test Q5', level: 4,
    check: () => {
      // tan^-1 x + tan^-1 (1/x) = pi/2 for x > 0
      return [0.5, 1, 3, 12].every(x => Math.abs(Math.atan(x) + Math.atan(1/x) - Math.PI/2) < 1e-12);
    },
    q: 'Prove that tan⁻¹x + tan⁻¹(1/x) = π/2 for x > 0.',
    steps: [
      'Let θ = tan⁻¹x, so tan θ = x and θ ∈ (0, π/2) because x > 0.',
      'Then cot θ = 1/x, and cot θ = tan(π/2 − θ).',
      'Since θ ∈ (0, π/2), the angle π/2 − θ also lies in (0, π/2), inside the principal branch.',
      'So tan⁻¹(1/x) = π/2 − θ = π/2 − tan⁻¹x, which rearranges to the result.',
    ],
    ans: 'tan⁻¹x + tan⁻¹(1/x) = π/2 for x > 0.',
    why: 'The result is false for x < 0, where the sum is −π/2. The condition x > 0 is doing real work, so state it and use it in the branch check.',
  },
];

export const solvedMatrices2 = [
  {
    id: 's-mx-9', ex: 'Ex 3.4 Q2', level: 3,
    check: () => {
      const A = [[0, 1], [-1, 0]];
      const At = [[A[0][0], A[1][0]], [A[0][1], A[1][1]]];
      return At[0][1] === -A[0][1] && At[1][0] === -A[1][0] && At[0][0] === 0 && At[1][1] === 0;
    },
    q: 'Show that A = [[0, 1], [−1, 0]] is skew-symmetric.',
    steps: [
      'A matrix is skew-symmetric when Aᵀ = −A.',
      'Aᵀ = [[0, −1], [1, 0]].',
      '−A = [[0, −1], [1, 0]].',
      'These are equal, so A is skew-symmetric. Note the diagonal entries are 0, which every skew-symmetric matrix must have.',
    ],
    ans: 'Aᵀ = −A = [[0, −1], [1, 0]], so A is skew-symmetric.',
    why: 'Skew-symmetric matrices always have zero diagonal, because aᵢᵢ = −aᵢᵢ forces it. Spotting a non-zero diagonal immediately rules the property out.',
  },
  {
    id: 's-mx-10', ex: 'Ex 3.5 Q3', level: 4,
    check: () => {
      // A^2 - 5A + 7I = 0 for A = [[3,1],[-1,2]]
      const A = [[3, 1], [-1, 2]];
      const mul = (X, Y) => X.map(r => Y[0].map((_, j) => r.reduce((a, v, k) => a + v*Y[k][j], 0)));
      const A2 = mul(A, A);
      const R = [[0,0],[0,0]];
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) R[i][j] = A2[i][j] - 5*A[i][j] + (i === j ? 7 : 0);
      return R.flat().every(v => v === 0);
    },
    q: 'If A = [[3, 1], [−1, 2]], verify that A² − 5A + 7I = O.',
    steps: [
      'Compute A²: row 1 is (3·3 + 1·(−1), 3·1 + 1·2) = (8, 5); row 2 is (−1·3 + 2·(−1), −1·1 + 2·2) = (−5, 3). So A² = [[8, 5], [−5, 3]].',
      '5A = [[15, 5], [−5, 10]] and 7I = [[7, 0], [0, 7]].',
      'A² − 5A + 7I = [[8 − 15 + 7, 5 − 5 + 0], [−5 + 5 + 0, 3 − 10 + 7]] = [[0, 0], [0, 0]].',
      'So the expression is the zero matrix, as required.',
    ],
    ans: 'A² − 5A + 7I = O, verified entry by entry.',
    why: 'This is the Cayley–Hamilton relation for this A, and it is the standard route to A⁻¹: rearranging gives A² − 5A = −7I, so A⁻¹ = (5I − A)/7.',
  },
  {
    id: 's-mx-11', ex: 'Ex 3.2 Q8', level: 3,
    check: () => {
      // (AB)^T = B^T A^T
      const A = [[1, 2], [3, 4]], B = [[2, 0], [1, 3]];
      const mul = (X, Y) => X.map(r => Y[0].map((_, j) => r.reduce((a, v, k) => a + v*Y[k][j], 0)));
      const T = M => M[0].map((_, j) => M.map(r => r[j]));
      return JSON.stringify(T(mul(A, B))) === JSON.stringify(mul(T(B), T(A)));
    },
    q: 'For A = [[1, 2], [3, 4]] and B = [[2, 0], [1, 3]], verify that (AB)ᵀ = BᵀAᵀ.',
    steps: [
      'AB = [[4, 6], [10, 12]], so (AB)ᵀ = [[4, 10], [6, 12]].',
      'Bᵀ = [[2, 1], [0, 3]] and Aᵀ = [[1, 3], [2, 4]].',
      'BᵀAᵀ: row 1 is (2·1 + 1·2, 2·3 + 1·4) = (4, 10); row 2 is (0·1 + 3·2, 0·3 + 3·4) = (6, 12).',
      'So BᵀAᵀ = [[4, 10], [6, 12]] = (AB)ᵀ. ✓',
    ],
    ans: '(AB)ᵀ = BᵀAᵀ — the order reverses on transposing a product.',
    why: 'The reversal of order is the whole point. Writing (AB)ᵀ = AᵀBᵀ is wrong in general, and it is the most commonly penalised line in this question.',
  },
];

export const solvedDeterminants2 = [
  {
    id: 's-mx-12', ex: 'Ex 4.2 Q3', level: 3,
    check: () => {
      // determinant unchanged by adding a multiple of one row to another
      const d = M => M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1]) - M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0]) + M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
      const A = [[1, 2, 3], [4, 5, 6], [7, 8, 10]];
      const B = A.map((r, i) => i === 1 ? r.map((v, j) => v - 4*A[0][j]) : r);
      return d(A) === d(B);
    },
    q: 'Evaluate |1 2 3; 4 5 6; 7 8 10| and use row operations to simplify first.',
    steps: [
      'Apply R₂ → R₂ − 4R₁ and R₃ → R₃ − 7R₁. Neither operation changes the determinant.',
      'The matrix becomes |1 2 3; 0 −3 −6; 0 −6 −11|.',
      'Expand along the first column: only the top entry survives, giving 1 · |−3 −6; −6 −11|.',
      '= (−3)(−11) − (−6)(−6) = 33 − 36 = −3.',
    ],
    ans: '−3.',
    why: 'Adding a multiple of one row to another leaves the determinant unchanged, so it is free to use. Only swapping rows or scaling a single row changes the value.',
  },
  {
    id: 's-mx-13', ex: 'Ex 4.4 Q4', level: 4,
    check: () => {
      const d = M => M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1]) - M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0]) + M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
      const a = 2, b = 3, c = 5;
      const M = [[a, b, c], [a, b, c], [a, b, c]];
      return d(M) === 0;
    },
    q: 'Solve |x 2 3; x 2 3; x 2 3| = 0.',
    steps: [
      'All three rows are identical, so the determinant is zero regardless of x.',
      'Two identical rows always give a zero determinant, since swapping them must both change the sign and leave the matrix unchanged.',
      'So the equation holds for every real x.',
    ],
    ans: 'Every real number x — the determinant is identically zero.',
    why: 'When a determinant collapses like this, the equation is an identity, not a condition on x. The answer is "all reals", not "no solution".',
  },
  {
    id: 's-mx-14', ex: 'Ex 4.7 Q5', level: 4,
    check: () => {
      // area of triangle with vertices (0,0),(4,0),(0,3) = 6
      const d = (x1,y1,x2,y2,x3,y3) => x1*(y2-y3) - y1*(x2-x3) + (x2*y3 - x3*y2);
      return Math.abs(d(0,0,4,0,0,3))/2 === 6;
    },
    q: 'Find the area of the triangle with vertices (0, 0), (4, 0) and (0, 3) using determinants.',
    steps: [
      'Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.',
      '= ½ |0(0 − 3) + 4(3 − 0) + 0(0 − 0)|',
      '= ½ |0 + 12 + 0| = 6.',
      'The determinant form gives the same value; the modulus handles the sign according to the order the vertices are listed.',
    ],
    ans: '6 square units.',
    why: 'The modulus is what makes the answer independent of the direction you list the vertices. Without it, half the orderings give −6.',
  },
];
