// ============ English 2 · Question 2: complete the sentence, give the reason ====
/**
 * The board paper's second question is ten sentences to finish, one mark each:
 *
 *   “In Act III Scene iv of Macbeth, Macbeth says “The table's full” because …”
 *
 * The mark is not for the completion. It is for the REASON, in one or two
 * sentences. The 2026 paper sets ten of these, so it is ten marks of the paper
 * and the easiest place in Section A to lose them — students write the fact and
 * stop, when the fact is the half they were given.
 *
 * Every row that can CARRY a reason becomes one of these. The sentence is
 * built from the row's own stem, and the reason from the row's own
 * explanation, so nothing is invented and every reason is checkable. A row
 * whose stem is a bare fact question (“Who wrote …?”, “Where did he go?”)
 * cannot take a “because ……” — forcing one produces nonsense like
 * “the answer is John Donne, because …” — so those rows stay in the MCQ
 * shapes where they belong.
 *
 * These are tagged `reason: true` so a paper (or the grind) can find them and
 * give them the right section.
 */
import { defineEng } from '../../../engine/gen.js';
import { MACBETH_MCQ, MACBETH_ROWS_BY_ACT } from './mcq-macbeth.js';
import { PRISM_MCQ } from './mcq-prism-texts.js';
import { RHAPSODY_MCQ } from './mcq-rhapsody-texts.js';

const clean = (s) => String(s).replace(/\.$/, '');

/**
 * Which capitalised words are NAMES.
 *
 * De-capitalising the first word of an answer is right for “the statement is
 * true” and wrong for “Bubber returns anyway”. There is no reliable rule from
 * the word alone, so the answer comes from the data: a word the banks
 * themselves use with a capital in the MIDDLE of a sentence is a proper noun
 * (Macbeth, Tarapada, Aurora, Act, Prism…) and keeps its capital wherever it
 * appears. Everything else is an ordinary word and is lower-cased.
 */
const NAMES = new Set(['I', 'Act', 'Scene']);
/** words that are capitalised for grammatical reasons, never because they name */
const NEVER_A_NAME = new Set(('The That This These Those It Its What Which Who How Why When While After Before '
  + 'There Then Thus So And But Or If As Not No Yes One Two Three Many Most Some All Both Each Every Another Other '
  + 'His Her Their He She They We You My Your Our In On At For From With By To Of Act Scene').split(' '));
for (const rows of [...Object.values({ ...PRISM_MCQ, ...RHAPSODY_MCQ }), MACBETH_MCQ]) {
  for (const row of rows) {
    for (const text of [row[2], row[3], row[5], ...(row[4] || [])]) {
      // a capital after a colon, a dash or a comma is not evidence of a name
      for (const sentence of String(text).split(/(?<=[.!?:;—–])\s+/)) {
        const tokens = sentence.split(/\s+/);
        for (let i = 1; i < tokens.length; i += 1) {
          const m = tokens[i].match(/^[“"'(]?([A-Z][a-z]+)/);
          if (m && !NEVER_A_NAME.has(m[1])) NAMES.add(m[1]);
        }
      }
    }
  }
}

/** Lower the first letter only when it is an ordinary word, never a name. */
const lowerFirst = (s) => {
  if (!s) return s;
  const head = s.split(/\s+/)[0];
  const word = head.replace(/[^A-Za-z']+$/, '').replace(/^[^A-Za-z']+/, '').replace(/'s$/i, '');
  if (!word || !/^[A-Z]/.test(word)) return s;
  if (NAMES.has(word)) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
};

/**
 * The board's Q2 gives a SITUATION and asks for the cause. A databank row gives
 * a stem and its answer, so the situation has to be rebuilt from those two
 * without changing either. Two families cover every row in the banks:
 *
 *   • a stem that trails into a blank (“…is best described as:”) supplies a
 *     sentence to finish, which is exactly the board's shape;
 *   • any other stem is a question, so the row's answer is stated and the
 *     student has to explain WHY it is true — the same mark, asked directly.
 */
function asCompletion(stem, answer) {
  const s = clean(stem).trim();
  const a = lowerFirst(clean(answer).trim());
  // a stem that already ends “because:” wants the cause itself, not another
  // “because ……”, so the blank moves to the other side of the sentence
  if (/\bbecause:?$/i.test(s)) {
    const head = s.replace(/:$/, '').replace(/\s*because$/i, '').replace(/[,;—\s]+$/, '');
    return `Complete the sentence and give the reason: ${head} because ……`;
  }
  // a stem that already gives its own cause cannot be finished with another
  if (/:$/.test(s) && !/\bbecause\b/i.test(s)) {
    return `${s.replace(/:$/, '')} ${a}, because ……`;
  }
  // a stem that already carries quotations (a title, a line) gets no second
  // pair of quote marks around it
  const said = /[“"]/.test(s) ? s.replace(/\?$/, '') : `“${s.replace(/\?$/, '')}”`;
  return `Complete the sentence and give the reason: ${said} — the answer is ${a}, because ……`;
}

/** the reason a marker is looking for — the row's own explanation, in one sentence */
const reasonFor = (why) => {
  const first = clean(why).split(/(?<=\.)\s/)[0];
  // the first sentence usually carries its own full stop — adding another
  // prints “does nothing evil..” — and its capital must survive, because the
  // explanation prints it at the start of a sentence
  return /\.$/.test(first) ? first : `${first}.`;
};

const BANKS = { ...PRISM_MCQ, ...RHAPSODY_MCQ };
const SHAPES = [['reason', 2], ['reason-hard', 3], ['reason-easy', 1]];

/**
 * Can this stem be finished with “because ……”? Why/How questions qualify
 * (the answer IS the reason), so do What/Which questions (the row's answer
 * plus its explanation reads as fact + cause), stems that already contain
 * “because”, stems ending on a colon, and anything that is not a question.
 * Bare Who/Whom/When/Where are pure identity — “Who wrote X — because …”
 * is nonsense — so those rows stay in the MCQ shapes where they belong.
 */
const carriesReason = (stem) => {
  const s = String(stem || '').trim();
  if (!s) return false;
  if (/^(Who|Whom|When|Where)\b/i.test(s)) return false;
  if (/^(Why|How)\b/i.test(s)) return true;
  if (/\bbecause\b/i.test(s)) return true;
  if (/:$/.test(s)) return true;
  if (/^(What|Which)\b/i.test(s)) return true;
  return !/\?\s*$/.test(s);
};

function make(rows, unit, name, shapeId, lvlCap) {
  rows = rows.filter((r) => carriesReason(r[2]));
  if (!rows.length) return;
  defineEng({
    id: `${unit}-${shapeId}`, unit, marks: 1, kind: 'text', lvl: lvlCap,
    topic: `1 mark · ${name} — complete the sentence and give the reason`,
    reason: true,
    vary: [['row', rows.map((_, i) => i), 'sentence']],
    build: (rnd, t) => {
      const [, rowLvl, stem, right, wrongs, why] = t.choose('row', rows);
      const completion = asCompletion(stem, right);
      const reason = reasonFor(why);
      const lvl = scoreLevel(rowLvl, shapeId);
      return {
        q: completion,
        key: stem,
        keys: [String(right).trim(), reason],
        bad: (wrongs || []).filter((w) => String(w).split(/\s+/).length >= 3 && !/^(all|both|none)\b/i.test(String(w))).slice(0, 4),
        a: `${clean(right).replace(/^([a-z])/, (c) => c.toUpperCase())} — because ${lowerFirst(reason)}`,
        e: `The sentence finishes with the fact; the REASON is what earns the mark. ${reason}`,
        accept: [String(right).split(/[,;:.]/)[0].trim()].filter(Boolean),
        steps: [
          'Finish the sentence with the fact in as few words as possible.',
          'Then give the reason in a separate clause — the reason is the mark.',
          'One sentence is enough. Do not write a paragraph for one mark.',
        ],
        why: 'The board gives the situation and asks for the cause. A student who only repeats the situation has written the half they were given.',
        lvl,
      };
    },
  });
}

/** the row's own level decides the band, so easy/medium/tough are all served */
function scoreLevel(rowLvl, shapeId) {
  const base = shapeId === 'reason-easy' ? Math.min(rowLvl, 2) : shapeId === 'reason-hard' ? Math.max(rowLvl, 3) : rowLvl;
  return Math.max(1, Math.min(4, base));
}

for (const [unit, rows] of Object.entries(BANKS)) {
  const name = {
    'e2-prism-1': 'The Guest (Atithi)', 'e2-prism-2': 'The Cookie Lady',
    'e2-prism-3': 'There Will Come Soft Rains', 'e2-prism-4': 'Indigo',
    'e2-prism-5': 'The Medicine Bag', 'e2-rhapsody-1': 'Telephone Conversation',
    'e2-rhapsody-2': 'Tithonus', 'e2-rhapsody-3': 'the prescribed music poem',
    'e2-rhapsody-4': 'Small Towns and the River', 'e2-rhapsody-5': 'Death be not proud',
  }[unit];
  for (const [shapeId, lvl] of SHAPES) make(rows, unit, name, shapeId, lvl);
}

/* Macbeth is prescribed in Acts III, IV and V only, so its reasons are filed by
   the act each row belongs to — the databank carries that fact on the row, and
   the chapters are named after the acts, so no row can be filed into a chapter
   it is not about. */
for (const [unit, rows] of Object.entries(MACBETH_ROWS_BY_ACT)) {
  for (const [shapeId, lvl] of SHAPES) make(rows, unit, 'Macbeth', shapeId, lvl);
}

export { asCompletion, reasonFor };
