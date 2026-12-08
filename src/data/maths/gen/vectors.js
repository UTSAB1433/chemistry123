// ============ generators: vectors, 3-D, LPP, regression, probability ============
import { defineMath } from '../../../engine/gen.js';

// a zero vector would make every projection, angle and cross product degenerate
const r3 = (t) => {
  const v = [t.int(-4, 5), t.int(-4, 5), t.int(-4, 5)];
  if (v.every((x) => x === 0)) v[0] = 1;
  return v;
};
/** two vectors that are guaranteed neither zero nor parallel, so a cross product
 *  and an angle between them are always well defined and worth marking */
const r3pair = (t) => {
  const u = r3(t);
  let v = r3(t);
  for (let i = 0; i < 12 && mag(cross(u, v)) < 1e-9; i += 1) v = r3(t);
  return [u, v];
};
const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const mag = (u) => Math.sqrt(dot(u, u));
// printed the way a book prints it: no "0i", no "1j", no "-1k"
const vec = (u) => {
  let out = '';
  ['i', 'j', 'k'].forEach((s, i) => {
    const c = u[i];
    if (!c) return;
    const body = `${Math.abs(c) === 1 ? '' : Math.abs(c)}${s}`;
    out += out ? ` ${c < 0 ? '−' : '+'} ${body}` : (c < 0 ? `−${body}` : body);
  });
  return out || '0';
};

/* ---------------- Vector Algebra ---------------- */
defineMath({
  id: 'g-vec-dot', unit: 'm-vectors', marks: 1, kind: 'numeric', topic: 'Dot product',
  build: (rnd, t) => {
    const [u, v] = r3pair(t);
    const d = dot(u, v);
    return {
      q: `If a = ${vec(u)} and b = ${vec(v)}, find a·b.`,
      a: d, unit: '', tol: 0.01,
      e: `a·b = (${u[0]})(${v[0]}) + (${u[1]})(${v[1]}) + (${u[2]})(${v[2]}) = ${d}.`,
      why: 'Multiply matching components and add. A zero result means the vectors are perpendicular — the most common follow-up question.',
    };
  },
});

defineMath({
  id: 'g-vec-cross-i', unit: 'm-vectors', marks: 2, kind: 'numeric', topic: 'Component of a cross product',
  build: (rnd, t) => {
    const [u, v] = r3pair(t);
    const c = cross(u, v);
    return {
      q: `If a = ${vec(u)} and b = ${vec(v)}, find the i-component of a × b.`,
      a: c[0], unit: '', tol: 0.01,
      e: `(a × b)_i = a₂b₃ − a₃b₂ = (${u[1]})(${v[2]}) − (${u[2]})(${v[1]}) = ${c[0]}.`,
      why: 'Cross product is the determinant of i, j, k against the two vectors. Write the determinant out — doing it in your head loses signs.',
    };
  },
});

defineMath({
  id: 'g-vec-angle', unit: 'm-vectors', marks: 2, kind: 'numeric', topic: 'Angle between two vectors',
  build: (rnd, t) => {
    const [u, v] = r3pair(t);
    const cos = Math.max(-1, Math.min(1, dot(u, v) / (mag(u) * mag(v))));
    const ang = (Math.acos(cos) * 180) / Math.PI;
    return {
      q: `Find the angle between a = ${vec(u)} and b = ${vec(v)} (give the answer in degrees to 2 decimal places).`,
      a: t.dec(ang, 2), unit: '°', tol: 0.5,
      e: `a·b = ${dot(u, v)}, |a| = ${t.dec(mag(u), 4)}, |b| = ${t.dec(mag(v), 4)}. cos θ = a·b/(|a||b|) = ${t.dec(cos, 4)}, so θ = ${t.dec(ang, 2)}°.`,
      why: 'The dot product gives cos θ, the cross product gives sin θ. Choose by what the question gives you.',
    };
  },
});

defineMath({
  id: 'g-vec-area', unit: 'm-vectors', marks: 3, kind: 'numeric', topic: 'Area of a triangle by vectors',
  build: (rnd, t) => {
    const [a, b] = r3pair(t);
    const c = cross(a, b);
    const area = 0.5 * mag(c);
    return {
      q: `Find the area of the triangle whose two adjacent sides are a = ${vec(a)} and b = ${vec(b)}.`,
      a: t.dec(area, 3), unit: 'sq units', tol: 0.002,
      e: `a × b = ${vec(c)}; |a × b| = ${t.dec(mag(c), 4)}. Area of the triangle = ½|a × b| = ${t.dec(area, 3)}. (The parallelogram would be twice this.)`,
      why: 'Triangle is HALF the parallelogram. Forgetting the ½ is the single most common error in this chapter.',
    };
  },
});

defineMath({
  id: 'g-vec-projection', unit: 'm-vectors', marks: 2, kind: 'numeric', topic: 'Projection of a vector',
  build: (rnd, t) => {
    const u = r3(t), v = r3pair(t)[1];
    if (mag(v) < 1e-9) return null;
    const proj = dot(u, v) / mag(v);
    return {
      q: `Find the projection of a = ${vec(u)} on b = ${vec(v)}.`,
      a: t.dec(proj, 4), unit: '', tol: 0.002,
      e: `Projection of a on b = (a·b)/|b| = ${dot(u, v)}/${t.dec(mag(v), 4)} = ${t.dec(proj, 4)}.`,
      why: 'Projection is a scalar (length) in ISC; the vector projection is that number times the unit vector of b.',
    };
  },
});

defineMath({
  id: 'g-vec-mcq', unit: 'm-vectors', marks: 1, kind: 'mcq', topic: 'Vector basics',
  build: (rnd, t) => {
    const bank = [
      ['If a·b = 0 for non-zero vectors, then the vectors are', 'perpendicular', ['parallel', 'equal', 'collinear'], 'cos 90° = 0, so the dot product vanishes.'],
      ['If a × b = 0 for non-zero vectors, then the vectors are', 'parallel', ['perpendicular', 'orthogonal', 'equal in magnitude'], 'sin 0° = 0, so a zero cross product means the vectors are parallel or anti-parallel.'],
      ['The unit vector along i + j + k is', '(i + j + k)/√3', ['(i + j + k)/3', 'i + j + k', '(i + j + k)/√2'], '|i + j + k| = √3, so divide by √3.'],
      ['The scalar triple product [a b c] gives', 'the volume of the parallelepiped', ['the area of a triangle', 'the angle between the vectors', 'a vector'], 'Volume = |[a b c]|; it is zero when the three vectors are coplanar.'],
      ['The projection of i + j on i is', '1', ['√2', '2', '0'], 'Projection = (a·b)/|b| = 1/1 = 1.'],
    ];
    const [stem, right, wrongs, why] = t.pick(bank);
    return { ...t.mcq(right, wrongs), q: stem, e: `${right}. ${why}`, why };
  },
});

/* ---------------- Three Dimensional Geometry ---------------- */
defineMath({
  id: 'g-3d-distance', unit: 'm-3d', marks: 2, kind: 'numeric', topic: 'Distance between two points',
  build: (rnd, t) => {
    const [x1, y1, z1] = r3(t); const [x2, y2, z2] = r3(t);
    const d = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2);
    return {
      q: `Find the distance between the points (${x1}, ${y1}, ${z1}) and (${x2}, ${y2}, ${z2}).`,
      a: t.dec(d, 4), unit: '', tol: 0.002,
      e: `d = √((${x2 - x1})² + (${y2 - y1})² + (${z2 - z1})²) = √(${(x2 - x1) ** 2} + ${(y2 - y1) ** 2} + ${(z2 - z1) ** 2}) = ${t.dec(d, 4)}.`,
      why: 'The 3-D distance formula is Pythagoras applied twice — the order of subtraction never matters because the differences are squared.',
    };
  },
});

defineMath({
  id: 'g-3d-dc', unit: 'm-3d', marks: 2, kind: 'numeric', topic: 'Direction cosines',
  build: (rnd, t) => {
    const a = t.int(1, 4), b = t.int(1, 4), c = t.int(1, 4);
    const L = Math.sqrt(a * a + b * b + c * c);
    return {
      q: `Find the direction cosine l of the line with direction ratios ${a}, ${b}, ${c}.`,
      a: t.dec(a / L, 4), unit: '', tol: 0.002,
      e: `|r| = √(${a}² + ${b}² + ${c}²) = ${t.dec(L, 4)}. l = ${a}/${t.dec(L, 4)} = ${t.dec(a / L, 4)}. (Similarly m = ${t.dec(b / L, 4)}, n = ${t.dec(c / L, 4)}.)`,
      why: 'Direction cosines are the direction ratios divided by their magnitude; l² + m² + n² = 1 is the check.',
    };
  },
});

defineMath({
  id: 'g-3d-angle-planes', unit: 'm-3d', marks: 3, kind: 'numeric', topic: 'Angle between two planes',
  build: (rnd, t) => {
    const n1 = r3(t);
    const n2 = r3(t);
    const cos = dot(n1, n2) / (mag(n1) * mag(n2));
    const ang = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
    return {
      q: `Find the acute angle between the planes ${n1[0]}x ${n1[1] < 0 ? '−' : '+'} ${Math.abs(n1[1])}y ${n1[2] < 0 ? '−' : '+'} ${Math.abs(n1[2])}z = 5 and ${n2[0]}x ${n2[1] < 0 ? '−' : '+'} ${Math.abs(n2[1])}y ${n2[2] < 0 ? '−' : '+'} ${Math.abs(n2[2])}z = 3.`,
      a: t.dec(Math.min(ang, 180 - ang), 2), unit: '°', tol: 0.5,
      e: `The angle between planes is the angle between their normals (${n1.join(', ')}) and (${n2.join(', ')}). cos θ = ${t.dec(cos, 4)} ⇒ θ = ${t.dec(ang, 2)}°; the acute angle is ${t.dec(Math.min(ang, 180 - ang), 2)}°.`,
      why: 'Plane equations give the normal vector directly as the coefficients of x, y, z — no conversion needed.',
    };
  },
});

defineMath({
  id: 'g-3d-point-plane', unit: 'm-3d', marks: 2, kind: 'numeric', topic: 'Distance of a point from a plane',
  build: (rnd, t) => {
    const a = t.int(1, 4), b = t.int(1, 4), c = t.int(1, 4);
    const d = t.pick([3, 6, 9, 12]);
    const [x0, y0, z0] = [t.int(-3, 4), t.int(-3, 4), t.int(-3, 4)];
    const dist = Math.abs(a * x0 + b * y0 + c * z0 - d) / Math.sqrt(a * a + b * b + c * c);
    return {
      q: `Find the distance of the point (${x0}, ${y0}, ${z0}) from the plane ${a}x + ${b}y + ${c}z = ${d}.`,
      a: t.dec(dist, 4), unit: '', tol: 0.002,
      e: `Distance = |ax₀ + by₀ + cz₀ − d|/√(a² + b² + c²) = |${a}(${x0}) + ${b}(${y0}) + ${c}(${z0}) − ${d}|/${t.dec(Math.sqrt(a * a + b * b + c * c), 4)} = ${t.dec(dist, 4)}.`,
      why: 'Bring the plane to the form ax + by + cz − d = 0 first, then substitute the point; the modulus makes the answer a distance.',
    };
  },
});

defineMath({
  id: 'g-3d-skew', unit: 'm-3d', marks: 6, kind: 'numeric', topic: 'Shortest distance between skew lines',
  build: (rnd, t) => {
    const a1 = [t.int(-2, 3), t.int(-2, 3), t.int(-2, 3)];
    const [b1, b2] = r3pair(t);     // never parallel, so the formula always applies
    const n = cross(b1, b2);
    const den = mag(n);
    // a2 is the known point of the second line; put it on a whole number grid
    // if the join is perpendicular to the common normal the lines intersect and
    // the distance is zero — not a skew-line question, so search for a second
    // point that is genuinely off the first line
    let a2 = null;
    let join = null;
    let num = 0;
    for (let i = 0; i < 40 && num < 1e-9; i += 1) {
      const cand = [t.int(-4, 5), t.int(-4, 5), t.int(-4, 5)];
      const j = [cand[0] - a1[0], cand[1] - a1[1], cand[2] - a1[2]];
      const d = Math.abs(dot(j, n));
      if (d >= 1e-9) { a2 = cand; join = j; num = d; }
    }
    if (a2 === null) return null;
    return {
      q: `Find the shortest distance between the lines r = ${vec(a1)} + λ(${vec(b1)}) and r = ${vec(a2)} + μ(${vec(b2)}).`,
      a: t.dec(num / den, 4), unit: '', tol: 0.004,
      e: `b₁ × b₂ = ${vec(n)}, so |b₁ × b₂| = ${t.dec(den, 4)}. The join of the two known points is a₂ − a₁ = ${vec(join)}, and its dot product with the normal is ${t.dec(num, 4)}. Distance = ${t.dec(num, 4)}/${t.dec(den, 4)} = ${t.dec(num / den, 4)}.`,
      why: 'Skew lines neither meet nor are parallel; the shortest distance is the projection of the join of any two points onto the common normal b₁ × b₂.',
      steps: ['Find the normal b₁ × b₂.', 'Project (a₂ − a₁) onto that normal.', 'Distance = |projection|.'],
    };
  },
});

/* ---------------- Linear Programming ---------------- */
defineMath({
  id: 'g-lpp-corners', unit: 'm-lpp', marks: 4, kind: 'numeric', topic: 'Corner-point method',
  build: (rnd, t) => {
    // maximise Z = a x + b y subject to x + y ≤ S, x ≥ 0, y ≥ 0  → max at whichever vertex is bigger
    const a = t.pick([2, 3, 4, 5]), b = t.pick([2, 3, 4, 5]);
    const S = t.pick([10, 12, 20]);
    const best = Math.max(a * S, b * S);
    const at = a >= b ? `(${S}, 0)` : `(0, ${S})`;
    return {
      q: `Maximise Z = ${a}x + ${b}y subject to x + y ≤ ${S}, x ≥ 0, y ≥ 0. Give the maximum value of Z.`,
      a: best, unit: '', tol: 0.01,
      e: `The feasible region is the triangle with vertices (0,0), (${S},0) and (0,${S}). Z at the vertices: 0, ${a * S} and ${b * S}. The maximum is ${best} at ${at}.`,
      why: 'For a linear objective the optimum is always at a corner of the feasible region — evaluate every vertex and compare, do not guess.',
    };
  },
});

defineMath({
  id: 'g-lpp-mixed', unit: 'm-lpp', marks: 4, kind: 'numeric', topic: 'Optimum at an interior vertex',
  build: (rnd, t) => {
    const S = t.pick([10, 12, 20]);
    const a = t.pick([2, 3, 4]), b = t.pick([2, 3, 4]);
    // constraints x + y ≤ S, x + 2y ≤ 2S → vertices (0,0),(S,0),(0,S)
    const vals = [[0, 0], [S, 0], [0, S]].map(([x, y]) => ({ x, y, z: a * x + b * y }));
    const top = vals.reduce((p, c) => (c.z > p.z ? c : p));
    return {
      q: `Maximise Z = ${a}x + ${b}y subject to x + y ≤ ${S}, x + 2y ≤ ${2 * S}, x ≥ 0, y ≥ 0. Give the maximum value of Z.`,
      a: top.z, unit: '', tol: 0.01,
      e: `Vertices: (0,0) gives 0; (${S},0) gives ${a * S}; (0,${S}) gives ${b * S}. The second constraint is not binding at these corners, so the maximum is ${top.z} at (${top.x}, ${top.y}).`,
      why: 'Only binding constraints move a corner. Solving the pairs of constraint lines for intersection points is what earns the method marks.',
    };
  },
});

defineMath({
  id: 'g-lpp-mcq', unit: 'm-lpp', marks: 1, kind: 'mcq', topic: 'LPP basics',
  build: (rnd, t) => {
    const bank = [
      ['The maximum of a linear objective function over a bounded feasible region occurs', 'at a corner of the region', ['at the centre', 'only on an edge', 'at the origin always'], 'The corner-point theorem: an optimum exists at a vertex, and if two vertices tie, every point on the segment between them is optimal.'],
      ['The constraints x ≥ 0, y ≥ 0 are called', 'non-negativity restrictions', ['objective functions', 'feasible solutions', 'slack variables'], 'They say the decision variables cannot be negative.'],
      ['A feasible region that can be enclosed in a circle is called', 'bounded', ['unbounded', 'infeasible', 'convex only'], 'Bounded regions always give a finite optimum for a linear objective.'],
      ['If a linear programming problem has no point satisfying all constraints, it is', 'infeasible', ['unbounded', 'optimal', 'degenerate'], 'No common region means there is nothing to optimise.'],
    ];
    const [stem, right, wrongs, why] = t.pick(bank);
    return { ...t.mcq(right, wrongs), q: stem, e: `${right}. ${why}`, why };
  },
});

/* ---------------- Linear Regression (ISC, Section C) ---------------- */
defineMath({
  id: 'g-reg-line-yonx', unit: 'm-probability', marks: 6, kind: 'numeric', topic: 'Regression line of y on x',
  build: (rnd, t) => {
    const n = 5;
    const xs = [1, 2, 3, 4, 5];
    const m = t.pick([2, 3, 4]), c = t.pick([1, 2, 3, 5]);
    // residual pattern that keeps Σ(R−R̄)(x−x̄) = 0 so the fitted line is exactly y = mx + c
    const y = xs.map((x, i) => m * x + c + [1, -1, 1, -1, 0][i]);
    const mx = 3, my = y.reduce((a, b) => a + b, 0) / n;
    const sxy = xs.reduce((a, x, i) => a + (x - mx) * (y[i] - my), 0);
    const sxx = xs.reduce((a, x) => a + (x - mx) ** 2, 0);
    const byx = sxy / sxx;
    const a0 = my - byx * mx;
    return {
      q: `For the data (x, y) = ${xs.map((x, i) => `(${x}, ${y[i]})`).join(', ')}, fit the regression line of y on x and hence estimate y when x = 6.`,
      a: t.dec(byx * 6 + a0, 3), unit: '', tol: 0.05,
      e: `x̄ = 3, ȳ = ${t.dec(my, 3)}. Σ(x − x̄)(y − ȳ) = ${t.dec(sxy, 3)}, Σ(x − x̄)² = ${sxx}. b_yx = ${t.dec(sxy, 3)}/${sxx} = ${t.dec(byx, 3)} and a = ȳ − b x̄ = ${t.dec(a0, 3)}. The line is y = ${t.dec(byx, 3)}x + ${t.dec(a0, 3)}, so at x = 6, y = ${t.dec(byx * 6 + a0, 3)}.`,
      why: 'y on x estimates y from x and uses b_yx = Σ(x−x̄)(y−ȳ)/Σ(x−x̄)². The other line (x on y) has a different slope — they are not inverses of each other.',
      steps: ['Find x̄ and ȳ.', 'Compute Σ(x−x̄)(y−ȳ) and Σ(x−x̄)².', 'b_yx = the ratio; a = ȳ − b x̄.', 'Substitute x = 6 into the line.'],
    };
  },
});

defineMath({
  id: 'g-reg-coeff', unit: 'm-probability', marks: 5, kind: 'numeric', topic: 'Regression coefficients and correlation',
  build: (rnd, t) => {
    const sdx = t.pick([2, 3, 4, 5]);
    const sdy = t.pick([3, 4, 6, 8]);
    const r = t.pick([0.6, 0.7, 0.8, 0.9]);
    const byx = r * sdy / sdx;
    const bxy = r * sdx / sdy;
    return {
      q: `For two variables, σx = ${sdx}, σy = ${sdy} and the coefficient of correlation r = ${r}. Find the regression coefficient b_yx and verify that b_yx × b_xy = r².`,
      a: t.dec(byx, 4), unit: '', tol: 0.002,
      e: `b_yx = r σy/σx = ${r} × ${sdy}/${sdx} = ${t.dec(byx, 4)}. Also b_xy = r σx/σy = ${t.dec(bxy, 4)}, and their product is r² = ${t.dec(r * r, 4)}.`,
      why: 'b_yx and b_xy always have the same sign as r, and their geometric mean is r. If sign(b_yx) ≠ sign(r) something has gone wrong.',
    };
  },
});

defineMath({
  id: 'g-reg-xony', unit: 'm-probability', marks: 5, kind: 'numeric', topic: 'Regression line of x on y',
  build: (rnd, t) => {
    const mx = t.pick([4, 5, 6]), my = t.pick([8, 10, 12]);
    const bxy = t.pick([0.5, 0.8, 1.2, 1.5]);
    const yq = my + t.pick([2, 4, 6]);
    const xq = mx + bxy * (yq - my);
    return {
      q: `The means are x̄ = ${mx}, ȳ = ${my} and the regression coefficient b_xy = ${bxy}. Find the estimated value of x when y = ${yq}.`,
      a: t.dec(xq, 3), unit: '', tol: 0.02,
      e: `The line of x on y passes through (x̄, ȳ): x − x̄ = b_xy(y − ȳ). So x = ${mx} + ${bxy}(${yq} − ${my}) = ${t.dec(xq, 3)}.`,
      why: 'Both regression lines pass through the mean point (x̄, ȳ) — that single fact lets you write the equation without computing a intercept.',
    };
  },
});

/* ---------------- Probability ---------------- */
defineMath({
  id: 'g-prob-conditional', unit: 'm-probability', marks: 2, kind: 'numeric', topic: 'Conditional probability',
  build: (rnd, t) => {
    const pA = t.pick([0.4, 0.5, 0.6, 0.8]);
    const pB = t.pick([0.3, 0.5, 0.25]);
    const pAB = t.dec(pA * pB * t.pick([0.5, 1, 0.8]), 3);
    const pAgB = pAB / pB;
    return {
      q: `Given P(A) = ${pA}, P(B) = ${pB} and P(A ∩ B) = ${pAB}, find P(A|B).`,
      a: t.dec(pAgB, 4), unit: '', tol: 0.002,
      e: `P(A|B) = P(A ∩ B)/P(B) = ${pAB}/${pB} = ${t.dec(pAgB, 4)}.`,
      why: 'Conditioning on B shrinks the sample space to B, so you divide by P(B) — never by P(A).',
    };
  },
});

defineMath({
  id: 'g-prob-bayes', unit: 'm-probability', marks: 4, kind: 'numeric', topic: 'Bayes’ theorem',
  build: (rnd, t) => {
    const p1 = t.pick([0.3, 0.4, 0.5, 0.6]);
    const p2 = t.dec(1 - p1, 2);
    const d1 = t.pick([0.01, 0.02, 0.05]);
    const d2 = t.pick([0.02, 0.03, 0.04]);
    const num = p1 * d1;
    const den = p1 * d1 + p2 * d2;
    const ans = num / den;
    return {
      q: `Two machines produce ${t.dec(p1 * 100, 0)}% and ${t.dec(p2 * 100, 0)}% of a factory’s output. Their defect rates are ${t.dec(d1 * 100, 0)}% and ${t.dec(d2 * 100, 0)}%. A randomly chosen item is defective. What is the probability that it came from the first machine?`,
      a: t.dec(ans, 4), unit: '', tol: 0.003,
      e: `By Bayes: P(M₁|D) = P(M₁)P(D|M₁) / [P(M₁)P(D|M₁) + P(M₂)P(D|M₂)] = (${p1}×${d1}) / (${p1}×${d1} + ${p2}×${d2}) = ${t.dec(num, 5)}/${t.dec(den, 5)} = ${t.dec(ans, 4)}.`,
      why: 'Bayes reverses the conditioning: you know the effect (defective) and want the cause (which machine). The denominator is the total probability of the effect.',
    };
  },
});

defineMath({
  id: 'g-prob-binomial', unit: 'm-probability', marks: 3, kind: 'numeric', topic: 'Binomial distribution',
  build: (rnd, t) => {
    const n = t.pick([3, 4, 5]);
    const p = t.pick([1 / 2, 1 / 3, 1 / 4, 1 / 6]);
    const k = t.pick([1, 2]);
    const comb = (a, b) => { let r = 1; for (let i = 0; i < b; i += 1) r = (r * (a - i)) / (i + 1); return Math.round(r); };
    const prob = comb(n, k) * p ** k * (1 - p) ** (n - k);
    return {
      q: `A die is thrown ${n} times. What is the probability of getting exactly ${k} successes if the probability of success in one throw is p = ${t.dec(p, 4)}?`,
      a: t.dec(prob, 4), unit: '', tol: 0.002,
      e: `P(X = ${k}) = C(${n}, ${k}) p^${k} (1 − p)^${n - k} = ${comb(n, k)} × ${t.dec(p, 4)}^${k} × ${t.dec(1 - p, 4)}^${n - k} = ${t.dec(prob, 4)}.`,
      why: 'Binomial needs a fixed number of independent trials with two outcomes and constant p — state those conditions before using the formula.',
    };
  },
});

defineMath({
  id: 'g-prob-mean-var', unit: 'm-probability', marks: 4, kind: 'numeric', topic: 'Mean and variance of a distribution',
  build: (rnd, t) => {
    const xs = [0, 1, 2, 3];
    const raw = [t.int(1, 4), t.int(1, 5), t.int(1, 5), t.int(1, 3)];
    const S = raw.reduce((a, b) => a + b, 0);
    const ps = raw.map((r) => r / S);
    const mean = xs.reduce((a, x, i) => a + x * ps[i], 0);
    const ex2 = xs.reduce((a, x, i) => a + x * x * ps[i], 0);
    const varr = ex2 - mean * mean;
    return {
      q: `A random variable X takes the values 0, 1, 2, 3 with probabilities ${ps.map((p) => t.dec(p, 3)).join(', ')}. Find the variance of X.`,
      a: t.dec(varr, 4), unit: '', tol: 0.003,
      e: `E(X) = Σx P(x) = ${t.dec(mean, 4)} and E(X²) = Σx² P(x) = ${t.dec(ex2, 4)}. Variance = E(X²) − [E(X)]² = ${t.dec(varr, 4)}.`,
      why: 'Never subtract the mean before squaring; use Var = E(X²) − (E(X))² so the arithmetic stays in one pass.',
    };
  },
});
