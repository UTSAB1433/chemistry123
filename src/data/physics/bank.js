// ============ Physics question bank ============
import { PHY_UNITS } from './units.js';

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


import { PHY_FORMULAS } from './formulas.js';
import electrostatics from './q-electrostatics.js';
import current from './q-current.js';
import moving from './q-moving.js';
import magnetism from './q-magnetism.js';
import emi from './q-emi.js';
import ac from './q-ac.js';
import emwaves from './q-emwaves.js';
import optics from './q-optics.js';
import waveoptics from './q-waveoptics.js';
import modern from './q-modern.js';

const DECKS = {
  'p-electrostatics': electrostatics,
  'p-current': current,
  'p-moving': moving,
  'p-magnetism': magnetism,
  'p-emi': emi,
  'p-ac': ac,
  'p-emwaves': emwaves,
  'p-optics': optics,
  'p-waveoptics': waveoptics,
};

// Modern physics is four short chapters in one file; split it by id prefix.
for (const q of modern) {
  const unit = q.id.startsWith('pd-') ? 'p-dual' : q.id.startsWith('pt-') ? 'p-atoms'
    : q.id.startsWith('pn-') ? 'p-nuclei' : 'p-semiconductors';
  (DECKS[unit] ||= []).push(q);
}

export const PHY_QUESTIONS = Object.entries(DECKS).flatMap(([unit, list]) => list.map((q) => ({
  ...q,
  unit,
  subject: 'phy',
  // every written answer is graded on ideas; a formula answer is graded on structure
  type: q.type || 'text',
  tol: fractionTolerance({ ...q, type: q.type || 'text' }),
  e: q.e || '',
  tag: (q.src || 'QUESTION BANK').toUpperCase(),
})));

export const PHY_BY_ID = Object.fromEntries(PHY_QUESTIONS.map((q) => [q.id, q]));

export const PHY_BANK = {
  questions: PHY_QUESTIONS,
  formulas: PHY_FORMULAS,
  units: PHY_UNITS,
};
