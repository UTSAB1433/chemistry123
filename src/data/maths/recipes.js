// ============ Mathematics: freshly-generated questions ============
/** same contract as the physics recipes: draw a new one, with working and the idea */
const R = (min, max) => Math.round(min + Math.random() * (max - min));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const sq = (n) => String(n);

const nq = (formulaId, make) => ({ formulaId, kind: 'numeric', make });

export const MATH_RECIPES = {
  'm-invtrig': [
    nq('m-invtrig', () => {
      const k = pick([2, 3, 4, 5]);
      const ans = 1 / k;
      return {
        q: `The principal value of sin⁻¹(${k === 2 ? '1/2' : `1/${k}`}) is (as a multiple of π, 3 d.p.).`,
        a: Number((Math.asin(ans) / Math.PI).toFixed(3)),
        unit: 'π', tol: 0.01,
        e: `sin⁻¹(1/${k}) = ${(Math.asin(ans) / Math.PI).toFixed(3)}π radians, which lies inside the principal branch [−π/2, π/2].`,
        why: 'The principal value is the angle inside the branch, not every angle with that sine.',
      };
    }),
  ],
  'm-determinant-props': [
    nq('m-determinant-props', () => {
      const n = pick([2, 3, 3, 4]);
      const d = R(2, 9);
      const k = R(2, 4);
      const ans = Math.pow(k, n) * d;
      return {
        q: `A is a ${n}×${n} matrix with |A| = ${d}. Find |${k}A|.`,
        a: ans, tol: 0.01, unit: '',
        e: `|kA| = kⁿ|A| = ${k}^${n} × ${d} = ${ans}.`,
        why: 'The factor appears once for every row, so it is raised to the order of the matrix.',
      };
    }),
    nq('m-determinant-props', () => {
      const n = pick([3, 3, 4]);
      const d = R(2, 6);
      const ans = Math.pow(d, n - 1);
      return {
        q: `A is a ${n}×${n} matrix with |A| = ${d}. Find |adj A|.`,
        a: ans, tol: 0.01, unit: '',
        e: `|adj A| = |A|ⁿ⁻¹ = ${d}^${n - 1} = ${ans}.`,
        why: 'A·adj A = |A|I, so taking determinants gives |A||adj A| = |A|ⁿ.',
      };
    }),
  ],
  'm-maxmin': [
    nq('m-maxmin', () => {
      const b = R(2, 8);
      const c = R(1, 20);
      const f = (x) => -x * x + 2 * b * x + c;
      const xm = b;
      return {
        q: `The maximum value of f(x) = −x² + ${2 * b}x + ${c} is:`,
        a: f(xm), tol: 0.01, unit: '',
        e: `f′(x) = −2x + ${2 * b} = 0 gives x = ${b}; f″ = −2 < 0, so this is a maximum. f(${b}) = ${f(xm)}.`,
        why: 'A negative leading coefficient means an upside-down parabola, so the turning point is a maximum.',
      };
    }),
  ],
  'm-definite-props': [
    nq('m-definite-props', () => {
      const a = pick([1, 2, 3]);
      return {
        q: `Evaluate ∫₀^${a} ${3 * a} x² dx.`,
        a: Number((a ** 3 * a).toFixed(4)), tol: 0.01, unit: '',
        e: `The antiderivative of ${3 * a}x² is ${3 * a}·x³/3 = ${a}x³. Substituting the limits gives ${a}·${a}³ − 0 = ${a ** 4}, so the value is ${a ** 4}.`,
        why: 'Divide by the new power first, then substitute the upper limit minus the lower — no constant of integration in a definite integral.',
      };
    }),
  ],
  'm-bayes': [
    nq('m-bayes', () => {
      const r1 = R(2, 6); const b1 = R(2, 6);
      const r2 = R(2, 6); const b2 = R(2, 6);
      const num = 0.5 * (r1 / (r1 + b1));
      const den = num + 0.5 * (r2 / (r2 + b2));
      return {
        q: `Bag 1 has ${r1} red and ${b1} black balls, bag 2 has ${r2} red and ${b2} black. A bag is chosen at random and a red ball drawn. Find P(bag 1 | red), to 3 d.p.`,
        a: Number((num / den).toFixed(3)), tol: 0.01, unit: '',
        e: `P(red) = ½·${r1}/${r1 + b1} + ½·${r2}/${r2 + b2} = ${den.toFixed(4)}. P(bag 1 and red) = ${num.toFixed(4)}. So the answer is ${(num / den).toFixed(3)}.`,
        why: 'The denominator is the TOTAL probability of red over both bags; leaving out the second bag is the classic Bayes error.',
      };
    }),
  ],
  'm-binomial': [
    nq('m-binomial', () => {
      const n = pick([4, 5, 6]);
      const p = pick([0.25, 0.4, 0.5]);
      const q1 = 1 - p;
      return {
        q: `X ~ B(${n}, ${p}). Find the variance.`,
        a: Number((n * p * q1).toFixed(3)), tol: 0.02, unit: '',
        e: `Variance = npq = ${n} × ${p} × ${q1} = ${(n * p * q1).toFixed(3)}.`,
        why: 'The mean is np and the variance is npq — the q is the part that gets dropped.',
      };
    }),
  ],
};

export const mathRecipeCount = (id) => (MATH_RECIPES[id] || []).length;

let lastMathKey = null;

/**
 * Draw a question for a formula.
 *
 * A recipe whose numbers are fixed returns the same sentence every time, so
 * pressing Next on the drill re-rendered an identical question — the student
 * concluded the button was dead. The draw now remembers what it last handed out
 * and refuses to hand out the same wording twice in a row for the same formula.
 */
export function drawMath(formulaId) {
  const list = MATH_RECIPES[formulaId] || [];
  if (!list.length) return null;
  const prev = lastMathKey;
  for (let attempt = 0; attempt < 24; attempt += 1) {
    const r = list[Math.floor(Math.random() * list.length)];
    const out = r.make();
    if (!out || !Number.isFinite(Number(out.a))) continue;
    const key = `${formulaId}|${out.q}`;
    if (key === prev) continue;
    lastMathKey = key;
    return { ...out, a: Number(out.a) };
  }
  const r = list[Math.floor(Math.random() * list.length)];
  const out = r.make();
  if (!out || !Number.isFinite(Number(out.a))) return null;
  lastMathKey = `${formulaId}|${out.q}`;
  return { ...out, a: Number(out.a) };
}
