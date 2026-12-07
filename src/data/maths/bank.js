// ============ Mathematics question bank ============
import { MATH_UNITS } from './units.js';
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
  'm-appintegrals': qAppIntegrals,
  'm-diffeq': qDiffEq,
  'm-vectors': qVectors,
  'm-3d': q3D,
  'm-lpp': qLPP,
  'm-probability': qProbability,
  'm-regression': qRegression,
  'm-commerce': qCommerce,
};

export const MATH_QUESTIONS = Object.entries(DECKS).flatMap(([unit, list]) => list.map((q) => ({
  ...q,
  unit,
  subject: 'math',
  type: q.type || 'text',
  e: q.e || '',
  tag: (q.src || 'QUESTION BANK').toUpperCase(),
})));

export const MATH_BY_ID = Object.fromEntries(MATH_QUESTIONS.map((q) => [q.id, q]));

export const MATH_BANK = {
  questions: MATH_QUESTIONS,
  formulas: MATH_FORMULAS,
  units: MATH_UNITS,
};
