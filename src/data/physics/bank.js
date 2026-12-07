// ============ Physics question bank ============
import { PHY_UNITS } from './units.js';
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
  e: q.e || '',
  tag: (q.src || 'QUESTION BANK').toUpperCase(),
})));

export const PHY_BY_ID = Object.fromEntries(PHY_QUESTIONS.map((q) => [q.id, q]));

export const PHY_BANK = {
  questions: PHY_QUESTIONS,
  formulas: PHY_FORMULAS,
  units: PHY_UNITS,
};
