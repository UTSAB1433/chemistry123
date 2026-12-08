// ============ solved: Matrices and Determinants (M.L. Aggarwal Ch 3, 4) ============
export const solvedMatrices = [
  {
    id: 's-mx-1', ex: 'Ex 3.1 Q2', level: 1,
    q: 'A = [[1, 2], [3, 4]]. Find A + Aᵀ and A − Aᵀ.',
    steps: [
      'Aᵀ swaps rows and columns: Aᵀ = [[1, 3], [2, 4]].',
      'A + Aᵀ = [[1+1, 2+3], [3+2, 4+4]] = [[2, 5], [5, 8]].',
      'A − Aᵀ = [[0, −1], [1, 0]].',
    ],
    ans: 'A + Aᵀ = [[2, 5], [5, 8]] is symmetric; A − Aᵀ = [[0, −1], [1, 0]] is skew-symmetric.',
    why: 'Every square matrix splits as A = ½(A + Aᵀ) + ½(A − Aᵀ) — a symmetric part plus a skew part. That decomposition is the point of the question, not the arithmetic.',
  },
  {
    id: 's-mx-2', ex: 'Ex 3.2 Q4', level: 2,
    q: 'A = [[1, 2], [3, 4]] and B = [[2, 0], [1, 3]]. Find AB and BA.',
    steps: [
      'AB: row of A against column of B. Entry (1,1) = 1(2) + 2(1) = 4. Entry (1,2) = 1(0) + 2(3) = 6.',
      'Entry (2,1) = 3(2) + 4(1) = 10. Entry (2,2) = 3(0) + 4(3) = 12. So AB = [[4, 6], [10, 12]].',
      'BA: (1,1) = 2(1) + 0(3) = 2. (1,2) = 2(2) + 0(4) = 4. (2,1) = 1(1) + 3(3) = 10. (2,2) = 1(2) + 3(4) = 14. So BA = [[2, 4], [10, 14]].',
    ],
    ans: 'AB = [[4, 6], [10, 12]] and BA = [[2, 4], [10, 14]] — different, so multiplication does not commute.',
    why: 'Row-times-column, always left to right. Most lost marks in this chapter are order-of-multiplication errors, not arithmetic ones.',
  },
  {
    id: 's-mx-3', ex: 'Ex 3.3 Q3', level: 3,
    q: 'Find x and y if [[x + 2, 3], [4, y − 1]] = [[5, 3], [4, 2y − 3]].',
    steps: [
      'Two matrices are equal only when every corresponding entry is equal.',
      'Top-left: x + 2 = 5, so x = 3.',
      'Bottom-right: y − 1 = 2y − 3, so −1 + 3 = 2y − y, giving y = 2.',
      'The other two entries already agree (3 = 3 and 4 = 4).',
    ],
    ans: 'x = 3, y = 2.',
    why: 'Equality of matrices is entry-by-entry — no determinant, no rank. It is the easiest mark in the chapter if you write all four equations before solving any.',
  },
  {
    id: 's-mx-4', ex: 'Ex 4.1 Q2', level: 2,
    q: 'Evaluate the determinant |1 2; 3 4|.',
    steps: [
      'For a 2×2 determinant |a b; c d| the value is ad − bc.',
      'Here ad = 1 × 4 = 4 and bc = 2 × 3 = 6.',
      '4 − 6 = −2.',
    ],
    ans: '−2.',
    why: 'Keep the order ad − bc. Writing bc − ad flips every sign and silently ruins the rest of a cofactor question.',
  },
  {
    id: 's-mx-5', ex: 'Ex 4.3 Q5', level: 3,
    q: 'Evaluate |2 3 1; 4 1 2; 3 5 3|.',
    steps: [
      'Expand along the first row: 2·|1 2; 5 3| − 3·|4 2; 3 3| + 1·|4 1; 3 5|.',
      '|1 2; 5 3| = 1(3) − 2(5) = 3 − 10 = −7.',
      '|4 2; 3 3| = 4(3) − 2(3) = 12 − 6 = 6.',
      '|4 1; 3 5| = 4(5) − 1(3) = 20 − 3 = 17.',
      'Total: 2(−7) − 3(6) + 1(17) = −14 − 18 + 17 = −15.',
    ],
    ans: '−15.',
    why: 'The signs along the first row are + − +. Getting that alternating pattern wrong is the single most common error in a 3×3 expansion.',
  },
  {
    id: 's-mx-6', ex: 'Ex 4.5 Q4', level: 3,
    q: 'Show that |a b c; a b c; a b c| = 0 without expanding.',
    steps: [
      'Two rows of the determinant are identical (all three rows are the same).',
      'Swapping two identical rows changes the sign of the determinant but leaves the matrix unchanged.',
      'So D = −D, which forces D = 0.',
    ],
    ans: 'The determinant is 0 because two rows are identical.',
    why: 'When a question says "without expanding", it wants a property. Any repeated row, or a row that is a multiple of another, gives zero immediately.',
  },
  {
    id: 's-mx-7', ex: 'Ex 4.6 Q2', level: 4,
    q: 'A = [[2, 3], [1, 2]]. Find A⁻¹ and use it to solve 2x + 3y = 8, x + 2y = 5.',
    steps: [
      '|A| = 2(2) − 3(1) = 1. Since |A| ≠ 0, A⁻¹ exists.',
      'For a 2×2 matrix, A⁻¹ = (1/|A|)·[[d, −b], [−c, a]] = 1·[[2, −3], [−1, 2]] = [[2, −3], [−1, 2]].',
      'Write the system as AX = B with X = [x, y]ᵀ and B = [8, 5]ᵀ, so X = A⁻¹B.',
      'x = 2(8) + (−3)(5) = 16 − 15 = 1.',
      'y = (−1)(8) + 2(5) = −8 + 10 = 2.',
    ],
    ans: 'A⁻¹ = [[2, −3], [−1, 2]]; x = 1, y = 2.',
    why: 'The 2×2 inverse swaps the diagonal and negates the off-diagonal. Note it is [[d, −b], [−c, a]] — swapping and negating are different operations and both are needed.',
  },
  {
    id: 's-mx-8', ex: 'Chapter Test Q6', level: 4,
    q: 'For which values of k does the system kx + 2y = 3, 3x + 6y = 9 have infinitely many solutions?',
    steps: [
      'Write the coefficient matrix A = [[k, 2], [3, 6]]. |A| = 6k − 6 = 6(k − 1).',
      'Infinitely many solutions require |A| = 0 first, so k = 1.',
      'With k = 1 the equations become x + 2y = 3 and 3x + 6y = 9. The second is exactly three times the first, so it adds no new information.',
      'The two equations are therefore the same line: infinitely many (x, y) on it.',
    ],
    ans: 'k = 1.',
    why: '|A| = 0 only says the system is not uniquely solvable — it could be none or infinitely many. Checking that the equations are consistent is the step that decides which.',
  },
];
