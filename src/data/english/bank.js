// ============ English banks: Paper 1 (Language) and Paper 2 (Literature) ============
import { ENG1_UNITS, ENG2_UNITS } from './units.js';
import qGrammar from './q-grammar.js';
import qWriting, { qComprehension, qWritingFormats, qPrecis } from './q-writing.js';
import qMacbeth, { qMacbeth3, qMacbeth4, qMacbeth5 } from './q-macbeth.js';
import qPrism from './q-prism.js';
import qRhapsody from './q-rhapsody.js';
import { qComposition, qDirected, qGrammarSets, qComprehensionParts, qLitSectionA } from './q-isc-exam.js';
import { qIscPast, qIscCfq, qIscSpec } from './q-isc-past.js';

const shape = (list, unit, subject) => list.map((q) => ({
  ...q,
  unit,
  subject,
  type: q.type || 'text',
  e: q.e || '',
  tag: (q.src || 'PAPER 2').toUpperCase(),
}));

/* ---------------- Paper 1: Language ---------------- */
const ENG1_DECKS = {
  'e1-grammar': qGrammar,
  'e1-comprehension': qComprehension,
  'e1-writing': qWritingFormats,
  'e1-precise': qPrecis,
};

// blueprint-shaped items are appended to the unit they belong to, so the exam
// engine finds a 20-mark composition and a 15-mark directed task where it looks
// every item needs a one-line statement of what the examiner is testing, so the
// card can show "the idea being tested" the same way Physics and Maths do
const WITH_WHY = (q) => ({
  ...q,
  why: q.why || (q.e ? q.e.split('. ').slice(-1)[0] : 'The format earns marks as surely as the content does.'),
});

const ENG1_EXTRA = {
  'e1-writing': [...qComposition, ...qDirected],
  'e1-grammar': qGrammarSets,
  'e1-comprehension': qComprehensionParts,
};
export const ENG1_QUESTIONS = [
  ...Object.entries(ENG1_DECKS).flatMap(([unit, list]) => shape(list, unit, 'eng1')),
  ...Object.entries(ENG1_EXTRA).flatMap(([unit, list]) => shape(list, unit, 'eng1').map(WITH_WHY)),
];

/* ---------------- Paper 2: Literature ---------------- */
const ENG2_DECKS = {
  'e2-macbeth-3': qMacbeth3,
  'e2-macbeth-4': qMacbeth4,
  'e2-macbeth-5': qMacbeth5,
  'e2-prism-1': qPrism.filter((q) => q.id.startsWith('e2p1')),
  'e2-prism-2': qPrism.filter((q) => q.id.startsWith('e2p2')),
  'e2-prism-3': qPrism.filter((q) => q.id.startsWith('e2p3')),
  'e2-prism-4': qPrism.filter((q) => q.id.startsWith('e2p4')),
  'e2-prism-5': qPrism.filter((q) => q.id.startsWith('e2p5')),
  'e2-rhapsody-1': qRhapsody.filter((q) => q.id.startsWith('e2r1')),
  'e2-rhapsody-2': qRhapsody.filter((q) => q.id.startsWith('e2r2')),
  'e2-rhapsody-3': qRhapsody.filter((q) => q.id.startsWith('e2r3')),
  'e2-rhapsody-4': qRhapsody.filter((q) => q.id.startsWith('e2r4')),
  'e2-rhapsody-5': qRhapsody.filter((q) => q.id.startsWith('e2r5')),
};

export const ENG2_QUESTIONS = [
  ...Object.entries(ENG2_DECKS).flatMap(([unit, list]) => shape(list, unit, 'eng2')),
  // past-paper Section A and Section B from the current-syllabus improvement
  // papers — same treatment: unit carried on the item, subject stamped here
  ...qIscPast.map((q) => ({
    ...q,
    subject: 'eng2',
    type: q.type || 'text',
    e: q.e || '',
    tag: (q.src || 'PAPER 2').toUpperCase(),
  })),
  ...qIscCfq.map((q) => ({
    ...q,
    subject: 'eng2',
    type: q.type || 'text',
    e: q.e || '',
    tag: (q.src || 'PAPER 2').toUpperCase(),
  })),
  ...qIscSpec.map((q) => ({
    ...q,
    subject: 'eng2',
    type: q.type || 'text',
    e: q.e || '',
    tag: (q.src || 'PAPER 2').toUpperCase(),
  })),
  // Section A items carry their own unit, so each one strengthens its own text
  ...qLitSectionA.map((q) => ({
    ...q,
    subject: 'eng2',
    type: q.type || 'mcq',
    e: q.e || '',
    why: q.why || 'Section A rewards knowing the text closely enough to finish a sentence about it — the plot detail and the reason for it.',
    tag: (q.src || 'PAPER 2').toUpperCase(),
  })),
];

export const ENG1_BANK = { questions: ENG1_QUESTIONS, formulas: [], units: ENG1_UNITS };
export const ENG2_BANK = { questions: ENG2_QUESTIONS, formulas: [], units: ENG2_UNITS };

export { qWriting, qMacbeth };
