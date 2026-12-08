// ============ English 2 · the MCQ block and the two-mark questions ============
/**
 * The paper's Section A is a multiple-choice block on the prescribed texts, and
 * the short-answer section is a run of two-mark questions. Between them they are
 * most of the paper's first half.
 *
 * These generators put every fact in the databank to work twice:
 *
 *   • as the MCQ it directly supports (detail, quote, device, inference), and
 *   • as a TWO-MARK question built from the same fact — usually "what does this
 *     reveal", which is precisely how the paper turns a fact into a mark.
 *
 * They are tagged by difficulty so the grind can serve easy → mediocre → hard
 * in that order, and each is a declared `vary` axis, so every row is a separate
 * format that has to be proved.
 */
import { defineEng } from '../../../engine/gen.js';
import { MACBETH_MCQ } from './mcq-macbeth.js';

const L2 = 2;

const several = (rnd, arr, k) => {
  const pool = [...arr];
  const out = [];
  while (out.length < k && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return out;
};

/* ---------------------------------------------------------------- Macbeth */
export const MACBETH_UNITS = {
  'e2-macbeth-3': ['Act III'],
  'e2-macbeth-4': ['Act IV'],
  'e2-macbeth-5': ['Act V'],
  'e2-macbeth-1': ['Act I'],
  'e2-macbeth-2': ['Act II'],
};

/* the databank does not label acts, so it is split by which act its content
   belongs to; anything about the play as a whole lands in Act III's chapter,
   where the paper's own "whole play" questions sit */
const ACT_OF = [
  [/Duncan|Cawdor|Glamis|Cumberland|Inverness|witches greet|heath|letter|unsex|milk of human|dagger|Amen|grooms|Porter|knell|bell invites|smoked|thane/i, 'e2-macbeth-1'],
  [/Banquo('s| is)? (killed|murdered|ghost)|ghost of Banquo|Fleance|banquet|blood will have blood|Hecate|cabined|murderers|"Thou hast it now"|smear|the body|Macduff discovers|faints|flee|Malcolm and Donalbain|becomes king after/i, 'e2-macbeth-2'],
  [/apparition|armed head|bloody child|crowned|Birnam|Fife|Lady Macduff|Malcolm test|credulous|Bleed, bleed|pretty ones|England/i, 'e2-macbeth-4'],
  [/sleepwalk|damned spot|out, damned|wife('s|'s)? death|tomorrow|walking shadow|soldiers|how does Macbeth die|Young Siward|Malcolm becomes|sere, the yellow|doctor|unnatural deeds|last speech|Macduff kills/i, 'e2-macbeth-5'],
];

/** Only Acts III, IV and V are prescribed, so a row about the play's setup has
 *  nowhere of its own to live. Those rows are not thrown away — they are the
 *  context the prescribed acts assume — but they are filed under Act III, the
 *  first prescribed chapter, rather than under a chapter that does not exist. */
const PRESCRIBED = new Set(['e2-macbeth-3', 'e2-macbeth-4', 'e2-macbeth-5']);

function actFor(row) {
  const all = `${row[2]} ${row[3]} ${(row[4] || []).join(' ')} ${row[5] || ''}`;
  for (const [re, unit] of ACT_OF) if (re.test(all)) return PRESCRIBED.has(unit) ? unit : 'e2-macbeth-3';
  return 'e2-macbeth-3';
}

/* ---- MCQ: every row is its own format, grouped by act ---- */
for (const [unit] of Object.entries(MACBETH_UNITS)) {
  const rows = MACBETH_MCQ.filter((r) => actFor(r) === unit);
  if (!rows.length) continue;
  defineEng({
    id: `${unit}-mcq-bank`, unit, marks: 1, kind: 'mcq', lvl: L2,
    topic: `MCQ · ${MACBETH_UNITS[unit][0]} from the databank`,
    vary: [['row', rows.map((_, i) => i), 'question']],
    build: (rnd, t) => {
      const [shape, lvl, q, right, wrongs, why] = t.choose('row', rows);
      return {
        q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why, lvl,
      };
    },
  });
}

/* ---- the same rows as TWO-MARK questions ----
   The paper's two-mark question is not "what happened" but "what does it show".
   These turn each fact into that question, which is the operation the exam does
   and the one a student has to practise. */
const TWO_MARK_SHAPES = [
  {
    id: 'reveal',
    ask: (q) => `What does this reveal — ${q.replace(/\?$/, '')}? Answer in two sentences: the fact, then what it shows.`,
    answer: (row) => `${String(row[3]).replace(/\.$/, '')}. This matters because ${lowerFirst(String(row[5]).replace(/\.$/, ''))}.`,
  },
  {
    id: 'significance',
    ask: (q) => `State the answer to this and give its significance: ${q.replace(/\?$/, '')}`,
    answer: (row) => `The answer is ${lowerFirst(String(row[3]).replace(/\.$/, ''))}. Its significance is that ${lowerFirst(String(row[5]).replace(/\.$/, ''))}.`,
  },
  {
    id: 'explain',
    ask: (q) => `Explain briefly, in two sentences, so that the point is clear: ${q.replace(/\?$/, '')}`,
    answer: (row) => `${String(row[3]).replace(/\.$/, '')}. Put plainly, ${lowerFirst(String(row[5]).replace(/\.$/, ''))}.`,
  },
  {
    id: 'evidence',
    ask: (q) => `Answer briefly and support it with detail from the play: ${q.replace(/\?$/, '')}`,
    answer: (row) => `${String(row[3]).replace(/\.$/, '')}. Support it with the detail that ${lowerFirst(String(row[5]).replace(/\.$/, ''))}.`,
  },
];

const lowerFirst = (s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);

for (const [unit] of Object.entries(MACBETH_UNITS)) {
  const rows = MACBETH_MCQ.filter((r) => actFor(r) === unit);
  if (!rows.length) continue;
  for (const shape of TWO_MARK_SHAPES) {
    defineEng({
      id: `${unit}-short-${shape.id}`, unit, marks: 2, kind: 'text', lvl: L2,
      topic: `2 marks · ${MACBETH_UNITS[unit][0]} (${shape.id})`,
      vary: [['row', rows.map((_, i) => i), 'question']],
      build: (rnd, t) => {
        const row = t.choose('row', rows);
        const [, lvl, q, right, wrongs, why] = row;
        return {
          q: shape.ask(q),
          key: q,
          a: shape.answer(row),
          steps: ['Answer the question in the first sentence — no preamble.', 'Then say what it shows, in one more sentence.', 'That second sentence is where the second mark lives.'],
          why,
          e: shape.answer(row),
          accept: [String(right).split(/[.,;:]/)[0]],
          lvl,
        };
      },
    });
  }
}

/* -------------------------------------------------- whole-play MCQ, all rows */
defineEng({
  id: 'e2-macbeth-all-mcq', unit: 'e2-macbeth-3', marks: 1, kind: 'mcq', lvl: 3,
  topic: 'MCQ · any line from the whole play',
  vary: [['row', MACBETH_MCQ.map((_, i) => i), 'question']],
  build: (rnd, t) => {
    const [shape, lvl, q, right, wrongs, why] = t.choose('row', MACBETH_MCQ);
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why, lvl };
  },
});

export { several };
