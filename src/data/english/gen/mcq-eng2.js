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
import { MACBETH_ROWS_BY_ACT, MACBETH_UNITS } from './mcq-macbeth.js';
import { softLower, badFromWrongs } from './mcq-eng2-bank.js';

const L2 = 2;

const several = (rnd, arr, k) => {
  const pool = [...arr];
  const out = [];
  while (out.length < k && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return out;
};

/* ---------------------------------------------------------------- Macbeth
 * The prescribed text is Acts III, IV and V. The databank labels every row
 * with the act it is about, so a chapter draws only from its own act — the act
 * a question belongs to is a property of the question, never a guess made from
 * its wording, and no row about Acts I or II exists to be filed anywhere.
 */
export { MACBETH_UNITS };

/* ---- MCQ: every row is its own format, grouped by act ---- */
for (const [unit, rows] of Object.entries(MACBETH_ROWS_BY_ACT)) {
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
    answer: (row) => `${String(row[3]).replace(/\.$/, '').replace(/^([a-z])/, (c) => c.toUpperCase())}. This matters because ${softLower(String(row[5]).replace(/\.$/, ''))}.`,
  },
  {
    id: 'significance',
    ask: (q) => `State the answer to this and give its significance: ${q.replace(/\?$/, '')}`,
    answer: (row) => `The answer is ${softLower(String(row[3]).replace(/\.$/, ''))}. Its significance is that ${softLower(String(row[5]).replace(/\.$/, ''))}.`,
  },
  {
    id: 'explain',
    ask: (q) => `Explain briefly, in two sentences, so that the point is clear: ${q.replace(/\?$/, '')}`,
    answer: (row) => `${String(row[3]).replace(/\.$/, '').replace(/^([a-z])/, (c) => c.toUpperCase())}. Put plainly, ${softLower(String(row[5]).replace(/\.$/, ''))}.`,
  },
  {
    id: 'evidence',
    ask: (q) => `Answer briefly and support it with detail from the play: ${q.replace(/\?$/, '')}`,
    answer: (row) => `${String(row[3]).replace(/\.$/, '').replace(/^([a-z])/, (c) => c.toUpperCase())}. Support it with the detail that ${softLower(String(row[5]).replace(/\.$/, ''))}.`,
  },
];

for (const [unit, rows] of Object.entries(MACBETH_ROWS_BY_ACT)) {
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
          keys: [String(right).replace(/\.$/, '').trim(), String(why).split(/(?<=\.)\s/)[0]],
          bad: badFromWrongs(wrongs),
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

export { several };
