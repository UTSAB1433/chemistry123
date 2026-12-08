// ============ legacy ISC Section C questions, refiled under live chapters ============
// Linear regression and commercial mathematics were the old ISC Section C.
// They are off the current syllabus, so their questions are filed under the
// chapter the same maths is examined in now: regression under Probability and
// marginal cost / revenue / break-even under Applications of Integrals.
export const qRegression = [
  {
    id: 'isc-reg-1', t: 'Regression coefficients', lvl: 2,
    q: 'For two variables x and y, σx = 4, σy = 6 and the coefficient of correlation r = 0.8. Find b_yx and b_xy and verify that their product is r².',
    a: 'b_yx = r σy/σx = 1.2 and b_xy = r σx/σy = 0.5333…, so b_yx × b_xy = 0.64 = r².',
    steps: ["b_yx = r × σy/σx = 0.8 × 6/4 = 1.2.", "b_xy = r × σx/σy = 0.8 × 4/6 = 0.5333.", "The product is 0.64, which equals r² = 0.8²."],
    e: 'b_yx = r(σy/σx) = 0.8 × 6/4 = 1.2; b_xy = r(σx/σy) = 0.8 × 4/6 = 0.5333… The product is 0.64 = (0.8)².',
    src: 'M.L. Aggarwal · ISC',
  },
  {
    id: 'isc-reg-2', t: 'Lines of best fit', lvl: 2,
    q: 'Distinguish between the two regression lines. Why are there two lines and not one?',
    a: 'The line of y on x minimises the sum of squares of the vertical deviations and is used to estimate y from x; the line of x on y minimises the horizontal deviations and is used to estimate x from y. They are not the same line unless r = ±1, because minimising vertical and horizontal distances gives different best fits.',
    e: 'y on x: y − ȳ = b_yx(x − x̄) with b_yx = r σy/σx. x on y: x − x̄ = b_xy(y − ȳ) with b_xy = r σx/σy. Both pass through (x̄, ȳ), and b_yx × b_xy = r² ≤ 1.',
    why: 'Only when the correlation is perfect do the two lines coincide; otherwise they form the "scissors" around the mean point.',
    src: 'M.L. Aggarwal · ISC',
  },
  {
    id: 'isc-reg-3', t: 'Regression line from sums', lvl: 3,
    q: 'For five observations, Σx = 20, Σy = 30, Σxy = 166, Σx² = 100 and Σy² = 220. Find the regression line of y on x.',
    a: 'x̄ = 4, ȳ = 6, b_yx = (Σxy − n x̄ȳ)/(Σx² − n x̄²) = (166 − 120)/(100 − 80) = 2.3, so y = 2.3x − 3.2.',
    e: 'x̄ = 20/5 = 4 and ȳ = 30/5 = 6. b_yx = (166 − 5·4·6)/(100 − 5·16) = 46/20 = 2.3. a = ȳ − b_yx x̄ = 6 − 9.2 = −3.2. The line is y = 2.3x − 3.2.',
    src: 'M.L. Aggarwal · ISC',
  },
  {
    id: 'isc-reg-4', t: 'Prediction from a line', lvl: 2,
    q: 'The regression line of y on x is y = 2.5x + 4. If x̄ = 10, find ȳ without any other data. What is the predicted y when x = 14?',
    a: 'ȳ = 2.5(10) + 4 = 29; when x = 14, y = 2.5(14) + 4 = 39.',
    e: 'Every regression line passes through (x̄, ȳ), so ȳ = 2.5 × 10 + 4 = 29. Substituting x = 14 gives y = 39.',
    why: 'The mean point always lies on both regression lines — that is the quickest way to find a missing mean.',
    src: 'M.L. Aggarwal · ISC',
  },
  {
    id: 'isc-reg-5', t: 'Correlation coefficient', lvl: 2,
    q: 'The two regression coefficients are b_yx = 0.9 and b_xy = 0.4. Find the coefficient of correlation and say whether the lines are close together.',
    a: 'r = √(b_yx × b_xy) = √0.36 = +0.6, and the lines are moderately spread because r is well below 1.',
    e: 'r = ±√(b_yx b_xy) = ±√(0.9 × 0.4) = ±0.6, with the sign of both coefficients (positive). Since 0.6 is only moderately high, the two lines are noticeably apart.',
    why: 'r is the geometric mean of the two regression coefficients; that is also the proof that b_yx b_xy ≤ 1.',
    src: 'M.L. Aggarwal · ISC',
  },
];

export const qCommerce = [
  {
    id: 'isc-com-1', t: 'Marginal and average cost', lvl: 2,
    q: 'The total cost function is C(x) = 2x² + 30x + 200 rupees. Find the marginal cost and the average cost when x = 10, and state the relation between them there.',
    a: 'MC = 4x + 30, so MC(10) = ₹70; AC = 2x + 30 + 200/x = ₹90. Here AC > MC, so average cost is still falling.',
    e: 'C′(x) = 4x + 30 ⇒ MC(10) = 70. AC(x) = C(x)/x = 2x + 30 + 200/x ⇒ AC(10) = 20 + 30 + 20 = 90.',
    why: 'When AC > MC, producing one more unit pulls the average down; AC is minimised exactly where AC = MC.',
    src: 'M.L. Aggarwal · ISC',
  },
  {
    id: 'isc-com-2', t: 'Revenue and demand', lvl: 3,
    q: 'A firm’s demand function is p = 120 − 4x. Find the total revenue, the marginal revenue at x = 10, and the output at which revenue is maximum.',
    a: 'R(x) = 120x − 4x², MR = 120 − 8x so MR(10) = 40, and revenue is maximum at x = 15.',
    steps: ["Total revenue R(x) = price × quantity = 120x − 4x².", "Marginal revenue MR = R′ = 120 − 8x, so MR(10) = 40.", "R′ = 0 gives x = 15, and R″ = −8 < 0, so revenue is maximum there."],
    e: 'R = px = 120x − 4x². MR = R′ = 120 − 8x ⇒ MR(10) = 40. R′ = 0 gives x = 15, and R″ = −8 < 0, so it is a maximum (R = ₹900).',
    why: 'MR falls twice as fast as price because selling extra units also lowers the price on all the units already being sold.',
    src: 'M.L. Aggarwal · ISC',
  },
  {
    id: 'isc-com-3', t: 'Break-even point', lvl: 2,
    q: 'Fixed costs are ₹1,200, the variable cost is ₹15 per unit and each unit sells for ₹35. Find the break-even quantity and the profit when 100 units are sold.',
    a: 'Break-even at x = 1200/20 = 60 units; at 100 units the profit is ₹800.',
    e: 'Contribution per unit = 35 − 15 = ₹20, so x = 1200/20 = 60 units. Profit at 100 units = 20(100) − 1200 = ₹800.',
    why: 'Break-even quantity is fixed cost divided by contribution per unit; everything above it is profit at ₹20 a unit.',
    src: 'M.L. Aggarwal · ISC',
  },
  {
    id: 'isc-com-4', t: 'Maximum profit', lvl: 3,
    q: 'The cost function is C(x) = 40x + 300 and the demand function is p = 100 − 2x. Find the output that maximises profit and the maximum profit.',
    a: 'Write profit as one function before differentiating: P(x) = revenue − cost = (100 − 2x)x − (40x + 300) = −2x² + 60x − 300. Setting P′ = −4x + 60 = 0 gives x = 15, and P″ = −4 < 0 confirms a maximum. The maximum profit is P(15) = −450 + 900 − 300 = ₹150.',
    steps: ['Profit = revenue − cost, written as one function.', 'Differentiate and solve P′ = 0: x = 15.', 'Check P″ < 0, then evaluate P(15) = ₹150.'],
    e: 'Profit = revenue − cost = (100 − 2x)x − (40x + 300) = −2x² + 60x − 300. P′ = −4x + 60 = 0 ⇒ x = 15; P″ = −4 < 0 (a maximum). P(15) = −450 + 900 − 300 = ₹150.',
    why: 'Write profit as one function before differentiating; and always confirm with P″ that the stationary point is a maximum.',
    src: 'M.L. Aggarwal · ISC',
  },
  {
    id: 'isc-com-5', t: 'Elasticity of demand', lvl: 3,
    q: 'For the demand function p = 50 − 2x, find the elasticity of demand at x = 10. (ISC definition: η = −(p/x)·(dx/dp).)',
    a: 'x = (50 − p)/2, so dx/dp = −1/2; at x = 10, p = 30 and η = (30/10)(1/2) = 1.5.',
    e: 'From p = 50 − 2x, dx/dp = −1/2. At x = 10, p = 30, so η = −(p/x)(dx/dp) = −(30/10)(−1/2) = 1.5. Demand is elastic there (η > 1).',
    why: 'Elasticity greater than 1 means a price cut raises revenue; that is the commercial use of this derivative.',
    src: 'ISC 2017',
  },
];
