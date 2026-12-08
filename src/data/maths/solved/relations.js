// ============ solved: Relations and Functions (M.L. Aggarwal Ch 1) ============
// Written out in English notation and checked by hand or by script. Nothing here
// is copied from the solution sites — those pages carry half their working as
// images, so the text that survives is mangled.
export const solvedRelations = [
  {
    id: 's-rel-1', ex: 'Ex 1.1 Q1 (i)', level: 2,
    q: 'On A = {1, 2, 3, …, 10}, a relation is defined by R = {(x, y) : 2x − y = 0}. Is R reflexive, symmetric, transitive?',
    steps: [
      'First find what R actually contains. From 2x − y = 0 we get y = 2x, so the pairs inside A are (1, 2), (2, 4), (3, 6), (4, 8), (5, 10).',
      'Reflexive: 1 ∈ A, but 2(1) − 1 = 1 ≠ 0, so (1, 1) ∉ R. One counterexample is enough — R is not reflexive.',
      'Symmetric: (1, 2) ∈ R, but 2(2) − 1 = 3 ≠ 0, so (2, 1) ∉ R. R is not symmetric.',
      'Transitive: (1, 2) ∈ R and (2, 4) ∈ R, but 2(1) − 4 = −2 ≠ 0, so (1, 4) ∉ R. R is not transitive.',
    ],
    ans: 'R is none of the three — not reflexive, not symmetric, not transitive.',
    why: 'Disproving a property needs exactly one counterexample. Proving one needs the general argument for every element; that is why the three checks cost very different amounts of time.',
  },
  {
    id: 's-rel-2', ex: 'Ex 1.1 Q1 (ii)', level: 2,
    q: 'On Z, R = {(x, y) : x − y is an integer}. Show that R is an equivalence relation.',
    steps: [
      'Reflexive: for every x ∈ Z, x − x = 0, and 0 is an integer, so (x, x) ∈ R.',
      'Symmetric: suppose (x, y) ∈ R, so x − y = n for some n ∈ Z. Then y − x = −n, and −n ∈ Z because Z is closed under negation. So (y, x) ∈ R.',
      'Transitive: suppose (x, y) ∈ R and (y, z) ∈ R, so x − y = m and y − z = n with m, n ∈ Z. Adding, x − z = m + n, and Z is closed under addition, so (x, z) ∈ R.',
      'All three hold, so R is an equivalence relation. In fact every pair of integers is related, so R = Z × Z.',
    ],
    ans: 'R is reflexive, symmetric and transitive — an equivalence relation, and the coarsest one on Z.',
    why: 'Each step has to name why the resulting number is still an integer. "It is obviously an integer" is worth a mark less than "Z is closed under addition".',
  },
  {
    id: 's-rel-3', ex: 'Ex 1.1 Q2', level: 2,
    q: 'On A = {1, 2, 3, 4, 5, 6}, R = {(x, y) : y is divisible by x}. Write R in roster form and test the three properties.',
    steps: [
      'Work through each x and list the y it divides. 1 divides everything: (1,1) … (1,6). 2 divides 2, 4, 6. 3 divides 3, 6. 4 divides 4. 5 divides 5. 6 divides 6.',
      'So R = {(1,1),(1,2),(1,3),(1,4),(1,5),(1,6),(2,2),(2,4),(2,6),(3,3),(3,6),(4,4),(5,5),(6,6)} — fourteen pairs.',
      'Reflexive: every x divides itself, so (x, x) ∈ R for all x. Yes.',
      'Symmetric: (2, 4) ∈ R because 4 is divisible by 2, but (4, 2) ∉ R because 2 is not divisible by 4. No.',
      'Transitive: if y is divisible by x and z is divisible by y, then z = ky = k(mx) = (km)x, so z is divisible by x. Yes.',
    ],
    ans: '14 pairs. R is reflexive and transitive, but not symmetric — so not an equivalence relation.',
    why: 'Divisibility is a partial order, not an equivalence. The missing symmetry is exactly what separates the two ideas.',
  },
  {
    id: 's-rel-4', ex: 'Ex 1.1 Q3', level: 3,
    q: 'On N, R = {(x, y) : x, y ∈ N, 2x + y = 41}. Find the domain and range, and test the properties.',
    steps: [
      'Make y the subject: y = 41 − 2x. For y to stay in N we need 41 − 2x ≥ 1, so 2x ≤ 40, giving x = 1, 2, …, 20.',
      'The pairs are (1, 39), (2, 37), (3, 35), …, (19, 3), (20, 1).',
      'Domain = {1, 2, …, 20}. Range = {1, 3, 5, …, 39} — the odd numbers up to 39.',
      'Reflexive: (1, 1) would need 2(1) + 1 = 3 = 41, which is false. No.',
      'Symmetric: (1, 39) ∈ R, but 2(39) + 1 = 79 ≠ 41, so (39, 1) ∉ R. No.',
      'Transitive: (11, 19) ∈ R since 22 + 19 = 41, and (19, 3) ∈ R since 38 + 3 = 41, but (11, 3) needs 22 + 3 = 25 ≠ 41. No.',
    ],
    ans: 'Domain {1,…,20}, range {1, 3, …, 39}; R is none of reflexive, symmetric, transitive.',
    why: 'The range is odd because 41 − 2x is odd for every integer x. Spotting that saves listing all twenty pairs to describe it.',
  },
  {
    id: 's-rel-5', ex: 'Ex 1.2 Q1', level: 2,
    q: 'A has 3 elements and B has 2. How many relations are there from A to B, and how many of them are functions?',
    steps: [
      'A × B has 3 × 2 = 6 elements. A relation is any subset of A × B.',
      'A set with 6 elements has 2⁶ subsets, so there are 2⁶ = 64 relations.',
      'A function must send each of the 3 elements of A to exactly one element of B — two independent choices per element.',
      'So there are 2 × 2 × 2 = 2³ = 8 functions.',
    ],
    ans: '64 relations, of which 8 are functions.',
    why: 'The count is 2^(|A|·|B|) for relations but |B|^|A| for functions. Mixing the two is the standard slip.',
  },
  {
    id: 's-rel-6', ex: 'Ex 1.3 Q2', level: 2,
    q: 'f : R → R, f(x) = x². Is f one-one? Is it onto?',
    steps: [
      'One-one: f(2) = 4 and f(−2) = 4, yet 2 ≠ −2. Two different inputs share an output, so f is not one-one.',
      'Onto: take −1 ∈ R (the codomain). x² = −1 has no real solution, so −1 is never reached. f is not onto.',
      'The same function read as f : R → [0, ∞) would be onto, because every non-negative number is a square — but it would still fail one-one.',
    ],
    ans: 'Neither one-one nor onto as a map R → R.',
    why: 'One-one is about the domain (do two inputs collide?) and onto is about the codomain (is every output hit?). They are independent questions and the mark scheme wants both answered separately.',
  },
  {
    id: 's-rel-7', ex: 'Ex 1.4 Q3', level: 3,
    q: 'f(x) = 2x + 3 and g(x) = x². Find (f∘g)(x) and (g∘f)(x). Are they equal?',
    steps: [
      '(f∘g)(x) = f(g(x)) = f(x²) = 2x² + 3.',
      '(g∘f)(x) = g(f(x)) = g(2x + 3) = (2x + 3)² = 4x² + 12x + 9.',
      'These differ — for instance at x = 1 the first gives 5 and the second gives 25.',
    ],
    ans: '(f∘g)(x) = 2x² + 3 and (g∘f)(x) = 4x² + 12x + 9; they are not equal, so composition does not commute.',
    why: 'f∘g means "do g first". Reading the symbol right to left is the whole trick, and it is why the order can never be swapped.',
  },
  {
    id: 's-rel-8', ex: 'Ex 1.5 Q4', level: 3,
    q: 'f : R → R, f(x) = (3x + 2)/5. Show f is invertible and find f⁻¹.',
    steps: [
      'Write y = (3x + 2)/5 and solve for x: 5y = 3x + 2, so 3x = 5y − 2 and x = (5y − 2)/3.',
      'Every y gives exactly one x, so the rule defines a function from R to R; it is the inverse.',
      'Swap the names back: f⁻¹(x) = (5x − 2)/3.',
      'Check: f⁻¹(f(x)) = (5·(3x+2)/5 − 2)/3 = ((3x + 2) − 2)/3 = x. ✓',
    ],
    ans: 'f⁻¹(x) = (5x − 2)/3.',
    why: 'f⁻¹(x) is not 1/f(x). The superscript −1 means "undo", and the composition check is what proves it.',
  },
  {
    id: 's-rel-9', ex: 'Ex 1.6 Q2', level: 3,
    q: 'A binary operation on R is defined by a * b = a + b − ab. Find the identity element and the inverse of a under *.',
    steps: [
      'The identity e satisfies a * e = a for every a: a + e − ae = a.',
      'So e − ae = 0, i.e. e(1 − a) = 0. For this to hold for every a, e = 0.',
      'Check the other side too: 0 * a = 0 + a − 0 = a. ✓',
      'For the inverse b of a we need a * b = e = 0: a + b − ab = 0.',
      'Rearrange: b(1 − a) = −a, so b = a/(a − 1), valid for a ≠ 1.',
      'When a = 1 the equation becomes 1 + b − b = 1 ≠ 0, which is impossible — 1 has no inverse.',
    ],
    ans: 'Identity is 0; the inverse of a is a/(a − 1) for a ≠ 1, and 1 has no inverse.',
    why: 'Setting a * e = a and solving is always the method. Watch for the element that makes the division illegal — that one has no inverse, and saying so earns the mark.',
  },
  {
    id: 's-rel-10', ex: 'Chapter Test Q5', level: 3,
    q: 'On Z, a R b means a − b is divisible by 5. Show R is an equivalence relation and describe its equivalence classes.',
    steps: [
      'Reflexive: a − a = 0 = 5·0, divisible by 5. ✓',
      'Symmetric: if a − b = 5k then b − a = 5(−k), still a multiple of 5. ✓',
      'Transitive: if a − b = 5k and b − c = 5m, then a − c = (a − b) + (b − c) = 5(k + m). ✓',
      'Two integers are related exactly when they leave the same remainder on division by 5.',
      'So the classes are [0], [1], [2], [3], [4] — five of them, and every integer lies in exactly one.',
    ],
    ans: 'R is an equivalence relation, and Z splits into the five classes [0], [1], [2], [3], [4] modulo 5.',
    why: 'An equivalence relation always partitions the set. Naming the partition is usually the part of the question worth the last mark.',
  },
];
