// ============ Mathematics question bank ============
import { MATH_UNITS } from './units.js';

/**
 * The grader reads `tol` as a FRACTION of the answer (the chemistry bank was
 * always written that way). The Physics and Mathematics decks store the
 * tolerance they mean in ABSOLUTE units — ±5 pF, ±0.3 N — so it is converted
 * here, once, at the boundary. Without this, "a: 177, tol: 5" accepted
 * anything within 885 pF and marked plainly wrong answers right.
 */
const fractionTolerance = (q) => {
  if (q.type !== 'numeric' || q.tol == null) return q.tol;
  const abs = Math.abs(Number(q.a));
  if (!Number.isFinite(abs) || abs === 0) return q.tol;
  const frac = Math.abs(q.tol) / abs;
  // a figure already under 0.2 is a fraction that was written correctly
  if (frac > 0.2 && q.tol <= 0.2) return q.tol;
  return Math.min(0.08, Math.max(0.002, frac));
};


import { MATH_FORMULAS } from './formulas.js';
import { qRelations, qInverseTrig, qMatrices } from './q-algebra.js';
import { qDeterminants, qContinuity, qAppDeriv } from './q-calculus.js';
import { qIntegrals, qDiffEq, qAppIntegrals } from './q-integration.js';
import { qVectors, q3D, qLPP, qProbability } from './q-vectors.js';
import { qRegression, qCommerce } from './q-isc.js';

const DECKS = {
  'm-relations': qRelations,
  'm-inverse': qInverseTrig,
  'm-matrices': qMatrices,
  'm-determinants': qDeterminants,
  'm-continuity': qContinuity,
  'm-appderiv': qAppDeriv,
  'm-integrals': qIntegrals,
  'm-appintegrals': [...qAppIntegrals, ...qCommerce],
  'm-diffeq': qDiffEq,
  'm-vectors': qVectors,
  'm-3d': q3D,
  'm-lpp': qLPP,
  'm-probability': [...qProbability, ...qRegression],
};

export const MATH_QUESTIONS = Object.entries(DECKS).flatMap(([unit, list]) => list.map((q) => ({
  ...q,
  unit,
  subject: 'math',
  type: q.type || 'text',
  tol: fractionTolerance({ ...q, type: q.type || 'text' }),
  e: q.e || '',
  tag: (q.src || 'QUESTION BANK').toUpperCase(),
})));

export const MATH_BY_ID = Object.fromEntries(MATH_QUESTIONS.map((q) => [q.id, q]));

export const MATH_BANK = {
  questions: MATH_QUESTIONS,
  formulas: MATH_FORMULAS,
  units: MATH_UNITS,
};
