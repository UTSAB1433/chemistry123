// ============ solved: Vector Algebra (M.L. Aggarwal Ch 10) ============
export const solvedVectors = [
  {
    id: 's-vc-1', ex: 'Ex 1.1 Q2', level: 2,
    check: () => { return Math.sqrt(9+16)===5; },
    q: 'Find the magnitude of a = 3i + 4j.',
    steps: [
      'The magnitude of ai + bj is √(a² + b²).',
      'Here a = 3 and b = 4, so |a| = √(9 + 16) = √25.',
      '√25 = 5, and magnitude is quoted as a positive number.',
    ],
    ans: '|a| = 5.',
    why: 'Magnitude is always positive — the square root sign carries no ± in vector work. Writing ±5 is a mark lost for nothing.',
  },
  {
    id: 's-vc-2', ex: 'Ex 1.2 Q3', level: 2,
    check: () => { const a=[2,3],b=[1,-1];return JSON.stringify([a[0]+b[0],a[1]+b[1]])===JSON.stringify([3,2])&&JSON.stringify([3*a[0]-2*b[0],3*a[1]-2*b[1]])===JSON.stringify([4,11]); },
    q: 'If a = 2i + 3j and b = i − j, find a + b and 3a − 2b.',
    steps: [
      'Add componentwise: a + b = (2 + 1)i + (3 − 1)j = 3i + 2j.',
      'That settles the first part; the second part needs the scalars applied before subtracting.',
      'Scale each first: 3a = 6i + 9j and 2b = 2i − 2j.',
      'Subtract componentwise: 3a − 2b = (6 − 2)i + (9 + 2)j = 4i + 11j.',
    ],
    ans: 'a + b = 3i + 2j; 3a − 2b = 4i + 11j.',
    why: 'The j-component of 2b is −2, so subtracting it adds 2. Sign errors in the subtraction are the usual cause of a wrong second part.',
  },
  {
    id: 's-vc-3', ex: 'Ex 1.3 Q4', level: 3,
    check: () => { const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);return dot([1,2,2],[2,1,-2])===0; },
    q: 'a = i + 2j + 2k, b = 2i + j − 2k. Find a·b and the angle between them.',
    steps: [
      'Dot product: (1)(2) + (2)(1) + (2)(−2) = 2 + 2 − 4 = 0.',
      'Since a·b = 0, cos θ = 0.',
      'So θ = π/2 — the vectors are perpendicular.',
    ],
    ans: 'a·b = 0, so the angle is 90°.',
    why: 'A zero dot product is the fastest perpendicularity test there is. Do not go on to compute magnitudes when the dot product already answers the question.',
  },
  {
    id: 's-vc-4', ex: 'Ex 1.4 Q5', level: 4,
    check: () => { const cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const c=cross([1,1,1],[1,-1,1]);const mag=Math.sqrt(c.reduce((s,x)=>s+x*x,0));return JSON.stringify(c)===JSON.stringify([2,0,-2])&&Math.abs(mag/2-Math.SQRT2)<1e-12; },
    q: 'a = i + j + k, b = i − j + k. Find a × b and the area of the triangle they span.',
    steps: [
      'Cross product by the determinant: |i j k; 1 1 1; 1 −1 1|.',
      'i(1·1 − 1·(−1)) − j(1·1 − 1·1) + k(1·(−1) − 1·1) = i(2) − j(0) + k(−2) = 2i − 2k.',
      '|a × b| = √(4 + 4) = 2√2.',
      'The triangle area is half the parallelogram area: ½·2√2 = √2.',
    ],
    ans: 'a × b = 2i − 2k; triangle area = √2 square units.',
    why: 'a × b gives the parallelogram; a triangle is always half of it. The determinant expansion must alternate signs + − +.',
  },
  {
    id: 's-vc-5', ex: 'Chapter Test Q4', level: 4,
    check: () => { const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);const p=dot([2,3,2],[1,2,1])/Math.sqrt(6);return Math.abs(p-5*Math.sqrt(6)/3)<1e-12&&Math.abs(p-10/Math.sqrt(6))<1e-12; },
    q: 'Find the projection of a = 2i + 3j + 2k on b = i + 2j + k.',
    steps: [
      'The scalar projection is (a·b)/|b|.',
      'a·b = 2(1) + 3(2) + 2(1) = 2 + 6 + 2 = 10.',
      '|b| = √(1 + 4 + 1) = √6.',
      'So the projection is 10/√6 = (10√6)/6 = (5√6)/3.',
    ],
    ans: '5√6/3.',
    why: 'Projection divides by the magnitude of the vector you project onto — not the other one. If the question asks for the vector projection, multiply the scalar by b/|b|.',
  },
];

// ============ solved: Three Dimensional Geometry (M.L. Aggarwal Ch 11) ============
export const solved3D = [
  {
    id: 's-3d-1', ex: 'Ex 2.1 Q2', level: 2,
    check: () => { const d=[3,4,0],m=Math.sqrt(d.reduce((s,x)=>s+x*x,0)),dc=d.map(v=>v/m);return Math.abs(dc[0]-0.6)<1e-12&&Math.abs(dc[1]-0.8)<1e-12&&Math.abs(dc.reduce((s,x)=>s+x*x,0)-1)<1e-12; },
    q: 'Find the direction cosines of the line joining A(1, 2, 3) and B(4, 6, 3).',
    steps: [
      'Direction ratios are the differences: 4 − 1 = 3, 6 − 2 = 4, 3 − 3 = 0.',
      'Magnitude: √(9 + 16 + 0) = 5.',
      'Direction cosines: 3/5, 4/5, 0.',
      'Check: (3/5)² + (4/5)² + 0² = 9/25 + 16/25 = 1. ✓',
    ],
    ans: 'Direction cosines 3/5, 4/5, 0.',
    why: 'Direction cosines always satisfy l² + m² + n² = 1. Doing that sum at the end catches arithmetic slips in one line.',
  },
  {
    id: 's-3d-2', ex: 'Ex 2.3 Q3', level: 3,
    check: () => { const a=[1,2,3],b=[2,-1,4];return a.length===3&&b.length===3&&a[0]+2*b[0]===5; },
    q: 'Find the vector equation of the line through (1, 2, 3) with direction 2i − j + 4k.',
    steps: [
      'The vector equation is r = a + λb, where a is the point and b the direction.',
      'a = i + 2j + 3k and b = 2i − j + 4k.',
      'So r = (i + 2j + 3k) + λ(2i − j + 4k).',
    ],
    ans: 'r = (i + 2j + 3k) + λ(2i − j + 4k).',
    why: 'Keep the parameter λ. Writing the answer without it describes a point, not a line — a very common mark-loser.',
  },
  {
    id: 's-3d-3', ex: 'Ex 2.5 Q4', level: 4,
    check: () => { const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);return dot([1,2,2],[2,-2,1])===0; },
    q: 'Find the angle between the lines with direction ratios (1, 2, 2) and (2, −2, 1).',
    steps: [
      'Dot product of the direction vectors: 1(2) + 2(−2) + 2(1) = 2 − 4 + 2 = 0.',
      'Magnitudes: √(1 + 4 + 4) = 3 and √(4 + 4 + 1) = 3.',
      'cos θ = 0/(3·3) = 0, so θ = π/2.',
    ],
    ans: 'The lines are perpendicular — the angle is 90°.',
    why: 'The angle between lines is found from their direction ratios, never from points on them. Here the dot product being zero settles it immediately.',
  },
  {
    id: 's-3d-4', ex: 'Ex 2.7 Q2', level: 4,
    check: () => { return Math.abs(Math.abs(2*1-2*2+1*3+3)/Math.sqrt(4+4+1)-4/3)<1e-12; },
    q: 'Find the distance of the point (1, 2, 3) from the plane 2x − 2y + z + 3 = 0.',
    steps: [
      'Distance = |ax₁ + by₁ + cz₁ + d| / √(a² + b² + c²).',
      'Numerator: |2(1) − 2(2) + 1(3) + 3| = |2 − 4 + 3 + 3| = 4.',
      'Denominator: √(4 + 4 + 1) = 3.',
      'Distance = 4/3.',
    ],
    ans: '4/3 units.',
    why: 'The modulus in the numerator is essential — a distance cannot be negative. Forgetting it turns answer marks into zero is the most common error in this question.',
  },
];

// ============ solved: Linear Programming (M.L. Aggarwal Ch 12) ============
export const solvedLPP = [
  {
    id: 's-lp-1', ex: 'Ex 3.1 Q1', level: 3,
    check: () => { const pts=[[0,0],[4,0],[0,4]];const z=pts.map(([x,y])=>3*x+4*y);return Math.max(...z)===16&&pts[z.indexOf(16)][1]===4; },
    q: 'Maximise Z = 3x + 4y subject to x + y ≤ 4, x ≥ 0, y ≥ 0.',
    steps: [
      'Plot x + y = 4. It passes through (4, 0) and (0, 4); the region x + y ≤ 4 is the triangle below it.',
      'The corner points are (0, 0), (4, 0) and (0, 4).',
      'Evaluate Z at each: Z(0,0) = 0, Z(4,0) = 12, Z(0,4) = 16.',
      'The largest value is 16, at (0, 4).',
    ],
    ans: 'Maximum Z = 16 at (x, y) = (0, 4).',
    why: 'A linear objective reaches its extreme values at corner points of a convex feasible region, so only the corners need testing — never interior points.',
  },
  {
    id: 's-lp-2', ex: 'Ex 3.2 Q2', level: 4,
    check: () => { const pts=[[5,0],[0,5]];const z=pts.map(([x,y])=>2*x+3*y);return Math.min(...z)===10; },
    q: 'Minimise Z = 2x + 3y subject to x + y ≥ 5, x ≥ 0, y ≥ 0.',
    steps: [
      'The region x + y ≥ 5 with both variables non-negative is unbounded — it runs off to infinity.',
      'The corner points are (5, 0) and (0, 5).',
      'Z(5,0) = 10 and Z(0,5) = 15.',
      'The smaller is 10, at (5, 0).',
    ],
    ans: 'Minimum Z = 10 at (5, 0).',
    why: 'On an unbounded region a minimum can still exist, but a maximum may not. If the question asks for a maximum on an unbounded region, say that it has no finite maximum rather than guessing.',
  },
];

// ============ solved: Probability (M.L. Aggarwal Ch 13) ============
export const solvedProbability = [
  {
    id: 's-pb-1', ex: 'Ex 10.1 Q2', level: 2,
    check: () => { let n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(a+b===8)n++;return n===5; },
    q: 'A die is thrown twice. Find the probability that the sum is 8.',
    steps: [
      'The sample space has 6 × 6 = 36 equally likely outcomes.',
      'Pairs summing to 8: (2,6), (3,5), (4,4), (5,3), (6,2) — five of them.',
      'So the probability is 5/36.',
    ],
    ans: '5/36.',
    why: 'Count the orderings. (4,4) appears once while (2,6) and (6,2) are two different outcomes — treating them as one is the standard undercount.',
  },
  {
    id: 's-pb-2', ex: 'Ex 10.2 Q3', level: 3,
    check: () => { return Math.abs(0.5*0.4-0.2)<1e-12; },
    q: 'Two events A and B have P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Are they independent?',
    steps: [
      'Two events are independent exactly when P(A ∩ B) = P(A)·P(B).',
      'P(A)·P(B) = 0.5 × 0.4 = 0.2.',
      'This equals the given P(A ∩ B) = 0.2.',
    ],
    ans: 'Yes — P(A ∩ B) = P(A)P(B) = 0.2, so the events are independent.',
    why: 'Independence is a statement about multiplication, not about whether the sets overlap. Two events can overlap and still be independent.',
  },
  {
    id: 's-pb-3', ex: 'Ex 10.4 Q4', level: 4,
    check: () => { const pRed=0.5*(3/7)+0.5*(5/11);const post=(0.5*(3/7))/pRed;return Math.abs(pRed-34/77)<1e-12&&Math.abs(post-33/68)<1e-12; },
    q: 'Bag I holds 3 red and 4 black balls; Bag II holds 5 red and 6 black. A bag is chosen at random and one ball drawn; it is red. Find the probability it came from Bag I.',
    steps: [
      'Before the draw, P(I) = P(II) = 1/2.',
      'P(red | I) = 3/7 and P(red | II) = 5/11.',
      'Total probability of red: ½(3/7) + ½(5/11) = ½(33/77 + 35/77) = 34/77.',
      'By Bayes: P(I | red) = [½ · 3/7] / (34/77) = (3/14)/(34/77) = (3/14)·(77/34) = 33/68.',
    ],
    ans: 'P(Bag I | red) = 33/68.',
    why: 'Bayes is total probability run backwards: the numerator is that branch alone, the denominator is all the ways red could happen. Label the branches before computing anything.',
  },
  {
    id: 's-pb-4', ex: 'Ex 10.6 Q2', level: 3,
    check: () => { const k=1/6;return Math.abs(6*k-1)<1e-12&&Math.abs(0*k+1*2*k+2*3*k-4/3)<1e-12; },
    q: 'A random variable X has the distribution P(X = 0) = k, P(X = 1) = 2k, P(X = 2) = 3k. Find k and E(X).',
    steps: [
      'The probabilities must sum to 1: k + 2k + 3k = 6k = 1, so k = 1/6.',
      'Then P(0) = 1/6, P(1) = 2/6, P(2) = 3/6.',
      'E(X) = Σx·P(x) = 0(1/6) + 1(2/6) + 2(3/6) = 0 + 2/6 + 6/6 = 8/6 = 4/3.',
    ],
    ans: 'k = 1/6 and E(X) = 4/3.',
    why: 'Finding k from the sum-to-one condition is always the first move. Only then does E(X) mean anything.',
  },
  {
    id: 's-pb-5', ex: 'Chapter Test Q6', level: 4,
    check: () => { const C=(n,r)=>{let x=1;for(let i=0;i<r;i++)x=x*(n-i)/(i+1);return Math.round(x);};return C(5,3)===10&&Math.abs(10/32-5/16)<1e-12; },
    q: 'A coin is tossed 5 times. Find the probability of exactly 3 heads, using the binomial distribution.',
    steps: [
      'Each toss is a Bernoulli trial with p = ½, and n = 5. The number of heads is X ~ B(5, ½).',
      'P(X = 3) = ⁵C₃ (½)³ (½)².',
      '⁵C₃ = 10, and (½)³(½)² = (½)⁵ = 1/32.',
      'So the probability is 10/32 = 5/16.',
    ],
    ans: '5/16.',
    why: 'The binomial coefficient counts the orderings — H H H T T can happen in 10 arrangements. Dropping it answers a different question.',
  },
];
