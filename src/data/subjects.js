// ============ the four papers on this one site ============
/**
 * CHEM 100 was a single-subject app. Class 12 is not a single subject: the same
 * student sits Paper 1 English, Paper 2 Literature, Physics and Mathematics in
 * one week, and a Chemistry-only trainer leaves three of those unpractised.
 *
 * Every subject therefore gets its own identity here — its own route prefix, its
 * own storage key, its own accent — while sharing one engine: the same adaptive
 * selection, the same written-answer grader, the same mastery ratchet, the same
 * account and sync. Nothing about chemistry is special-cased anywhere.
 */
export const SUBJECTS = [
  {
    id: 'chem',
    name: 'Chemistry',
    short: 'CHEM 100',
    emoji: '\u{1F9EA}',
    accent: '#7c5cff',
    board: 'ISC Class 12',
    blurb: '10 chapters · formula sheet · 291 question recipes',
    home: 'home',
  },
  {
    id: 'phy',
    name: 'Physics',
    short: 'PHY 100',
    emoji: '\u{1F52C}',
    accent: '#0ea5e9',
    board: 'ISC Class 12 · NCERT + Nootan',
    blurb: 'Derivations, numericals, graphs and ray/field tools',
    home: 'phy',
  },
  {
    id: 'math',
    name: 'Mathematics',
    short: 'MATH 100',
    emoji: '\u{1F4D0}',
    accent: '#f59e0b',
    board: 'ISC Class 12 · NCERT + ML Aggarwal',
    blurb: 'Calculus, algebra, vectors, probability — with method steps',
    home: 'math',
  },
  {
    id: 'eng1',
    name: 'English 1',
    short: 'ENG 100',
    emoji: '\u{1F4DD}',
    accent: '#ec4899',
    board: 'ISC Paper 1 · Language',
    blurb: 'Grammar, comprehension, every writing format, 1000+ story ideas',
    home: 'eng1',
  },
  {
    id: 'eng2',
    name: 'English 2',
    short: 'LIT 100',
    emoji: '\u{1F4DA}',
    accent: '#14b8a6',
    board: 'ISC Paper 2 · Literature',
    blurb: 'Macbeth III–V · Prism · Rhapsody, with model paragraphs',
    home: 'eng2',
  },
];

export const SUBJECT_BY_ID = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));
export const subjectOf = (id) => SUBJECT_BY_ID[id] || SUBJECT_BY_ID.chem;

/** the four non-chemistry subjects, in the order they are examined */
export const NEW_SUBJECTS = ['phy', 'math', 'eng1', 'eng2'];
