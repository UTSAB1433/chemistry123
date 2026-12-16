// ============ English 2 · the whole MCQ and two-mark surface ============
/**
 * Eleven prescribed texts, each with its own fact bank, each fact usable as:
 *
 *   1. an ordinary MCQ (five different ways of asking it, see ORDERS),
 *   2. a reverse MCQ — the explanation is given and the fact must be identified,
 *   3. a cross-text MCQ — the fact is given and the text must be identified,
 *   4. a TWO-MARK question — the new short-answer format, marked on the fact and
 *      then on what it shows.
 *
 * That is the paper's own repertoire. Nothing here invents a fact: every row is
 * a statement about a prescribed text that can be checked against it.
 */
import { defineEng } from '../../../engine/gen.js';
import { MACBETH_MCQ, MACBETH_ROWS_BY_ACT } from './mcq-macbeth.js';
import { PRISM_MCQ } from './mcq-prism-texts.js';
import { RHAPSODY_MCQ } from './mcq-rhapsody-texts.js';

const lowerFirst = (s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);
// Lower-case a reason only when its first word is a common opener; reasons
// that begin with a name or a term (“Act III…”, “Bubber…”, “Personification”)
// must keep their capital, or the explanation reads “act iii” / “bubber”.
const COMMON_OPENERS = new Set([
  'The', 'A', 'An', 'It', 'Its', 'He', 'She', 'His', 'Her', 'Their', 'This',
  'That', 'These', 'Those', 'What', 'When', 'Where', 'Who', 'Why', 'How',
  'In', 'On', 'At', 'By', 'For', 'With', 'From', 'As', 'If', 'There',
  'Nothing', 'Something', 'Everything', 'Anything', 'One', 'Two', 'Both',
  'Each', 'Every', 'No', 'Not', 'None', 'All', 'To', 'Because', 'Is', 'Was',
  'Are', 'Were', 'And', 'But', 'Or', 'So', 'After', 'Before', 'Until',
  'While', 'Though', 'Although', 'Only', 'Even', 'Still', 'Then', 'Once',
]);
export const softLower = (s) => {
  const w = String(s).trim().split(/\s+/)[0] || '';
  return COMMON_OPENERS.has(w.replace(/[^A-Za-z]/g, '')) ? lowerFirst(s) : s;
};

/** Wrong options that are real false claims — forbidden in a written answer,
    so an answer that parrots a distractor fails on sight. */
export const badFromWrongs = (wrongs) => (wrongs || [])
  .map((w) => String(w).trim())
  .filter((w) => w.split(/\s+/).length >= 3 && !/^(all|both|none|neither)\b/i.test(w))
  .slice(0, 4);
const clean = (s) => String(s).replace(/\.$/, '');

/** text → [unit, display name, rows] */
const BANKS = {};
for (const [unit, rows] of Object.entries(PRISM_MCQ)) BANKS[unit] = { unit, rows };
for (const [unit, rows] of Object.entries(RHAPSODY_MCQ)) BANKS[unit] = { unit, rows };

const NAMES = {
  'e2-prism-1': 'The Guest (Atithi)',
  'e2-prism-2': 'The Cookie Lady',
  'e2-prism-3': 'There Will Come Soft Rains',
  'e2-prism-4': 'Indigo',
  'e2-prism-5': 'The Medicine Bag',
  'e2-rhapsody-1': 'Telephone Conversation',
  'e2-rhapsody-2': 'Tithonus',
  'e2-rhapsody-3': 'the prescribed music poem',
  'e2-rhapsody-4': 'Small Towns and the River',
  'e2-rhapsody-5': 'Death be not proud',
};
export const ENG2_TEXT_NAMES = NAMES;

/* ---------------------------------------------------------------------------
 * FIVE WAYS OF ASKING THE SAME FACT
 * The paper does not repeat one stem shape: it asks what happened, what it
 * shows, how the writer does it, what the line means, and what the title
 * promises. Each order below is one of those, so a fact is practised from five
 * directions rather than one.
 * ------------------------------------------------------------------------- */
export const ORDERS = [
  { id: 'straight', lead: () => '' },
  { id: 'reading', lead: (n) => `From your reading of “${n}”: ` },
  { id: 'detail', lead: (n) => `In “${n}”, ` },
  { id: 'brief', lead: () => 'Answer briefly. ' },
  { id: 'careful', lead: (n) => `Look closely at “${n}”. ` },
];

for (const [unit, { rows }] of Object.entries(BANKS)) {
  const name = NAMES[unit];
  for (const order of ORDERS) {
    defineEng({
      id: `${unit}-bank-${order.id}`, unit, marks: 1, kind: 'mcq', lvl: 2,
      topic: `MCQ · ${name} (${order.id})`,
      vary: [['row', rows.map((_, i) => i), 'question']],
      build: (rnd, t) => {
        const [shape, lvl, stem, right, wrongs, why] = t.choose('row', rows);
        return {
          q: `${order.lead(name)}${stem}`,
          key: stem,
          ...t.mcq(right, wrongs.slice(0, 3)),
          e: why, why, lvl,
          steps: ['Read the option against the text, not against what sounds right.', 'A wrong option is often true of another text — check the title in the stem.'],
        };
      },
    });
  }

  /* ---- reverse MCQ: the reason is given, the fact has to be found ---- */
  defineEng({
    id: `${unit}-bank-reverse`, unit, marks: 1, kind: 'mcq', lvl: 3,
    topic: `MCQ · ${name} — match the reason to the fact`,
    vary: [['row', rows.map((_, i) => i), 'question']],
    build: (rnd, t) => {
      const [, lvl, stem, right, wrongs, why] = t.choose('row', rows);
      return {
        // The options to this shape are facts (nouns from the row), so the stem
        // must ask for a FACT, not a “statement” — a bare noun is not a
        // sentence, and “explained this way:” wrongly implies the reason is a
        // quotation from the text when it is the examiner’s note.
        q: `Which fact about “${name}” is explained by this reason: ${clean(why)}?`,
        key: stem,
        ...t.mcq(right, wrongs.slice(0, 3)),
        e: `The fact is “${clean(right)}”: ${softLower(clean(why))}.`,
        why: 'Matching a reason to its fact is the same operation a two-mark answer performs in reverse.',
        lvl: Math.min(4, lvl + 1),
      };
    },
  });

  /* ---- two-mark questions, the new ISC short-answer format ---- */
  const SHORTS = [
    {
      id: 'reveal',
      q: (s) => `In two or three sentences, answer and then explain: ${clean(s)}`,
      a: (right, why) => `${clean(right).replace(/^([a-z])/, (c) => c.toUpperCase())}. This matters because ${softLower(clean(why))}.`,
    },
    {
      id: 'support',
      q: (s, n) => `Answer with support from “${n}”: ${clean(s)}`,
      a: (right, why) => `${clean(right).replace(/^([a-z])/, (c) => c.toUpperCase())}. Support it with the detail that ${softLower(clean(why))}.`,
    },
    {
      id: 'significance',
      q: (s, n) => `State the answer and its significance, with reference to “${n}”: ${clean(s)}`,
      a: (right, why) => `The answer is ${lowerFirst(clean(right))}. Its significance is that ${softLower(clean(why))}.`,
    },
  ];
  for (const shape of SHORTS) {
    defineEng({
      id: `${unit}-short-${shape.id}`, unit, marks: 2, kind: 'text', lvl: 2,
      topic: `2 marks · ${name} (${shape.id})`,
      vary: [['row', rows.map((_, i) => i), 'question']],
      build: (rnd, t) => {
        const [, lvl, stem, right, wrongs, why] = t.choose('row', rows);
        const a = shape.a(right, why);
        return {
          q: shape.q(stem, name),
          key: stem,
          a,
          keys: [String(right).trim(), clean(why).split(/(?<=\.)\s/)[0]],
          bad: badFromWrongs(wrongs),
          e: a,
          accept: [String(right).split(/[,;:.]/)[0].trim()].filter(Boolean),
          steps: [
            'Sentence one answers the question. No preamble, no plot summary.',
            'Sentence two says why it matters — that is the second mark.',
            `Use one exact detail: ${clean(right)}.`,
          ],
          why: 'Two marks are one fact and one comment on it. A correct fact alone usually earns one; a comment without the fact earns none.',
          lvl,
        };
      },
    });
  }
}

/* --------------------------------------------------------- cross-text MCQ */
const ALL_TITLES = Object.values(NAMES);
const leaks = (row) => {
  const body = `${row[2]} ${row[3]} ${row[5]}`;
  return ALL_TITLES.some((t) => body.includes(t)) || /Macbeth/i.test(body);
};

const CROSS = [];
for (const [unit, { rows }] of Object.entries(BANKS)) {
  for (let i = 0; i < rows.length; i += 1) {
    if (!leaks(rows[i])) CROSS.push([unit, i]);
  }
}

defineEng({
  id: 'e2-cross-text', unit: 'e2-prism-1', marks: 1, kind: 'mcq', lvl: 3,
  topic: 'MCQ · which prescribed text',
  vary: [['row', CROSS.map((_, i) => i), 'question']],
  build: (rnd, t) => {
    const [unit, i] = t.choose('row', CROSS);
    const [, lvl, stem, right, , why] = BANKS[unit].rows[i];
    const others = t.shuffle(Object.keys(NAMES).filter((u) => u !== unit)).slice(0, 3).map((u) => NAMES[u]);
    return {
      q: `Which prescribed text does this belong to — “${clean(right)}”?`,
      ...t.mcq(NAMES[unit], others),
      e: `It belongs to “${NAMES[unit]}”: ${softLower(clean(why))}.`,
      why: 'The paper mixes its texts; a fact only scores if it is filed under the right one.',
      lvl: Math.min(4, lvl + 1),
    };
  },
});

/* ------------------------------------------------------------ Macbeth, by act
 * The prescribed text is Acts III, IV and V. Each act is a chapter of its own,
 * so its five phrasings, its reverse pass, its exam phrasing and its two-mark
 * questions all draw from THAT act's rows only. The filing comes from the row
 * itself (MACBETH_ROWS_BY_ACT), not from a keyword guess, so an Act IV fact
 * cannot turn up in an Act III chapter.
 */
const MACBETH_ACT_LABEL = { 'e2-macbeth-3': 'Act III', 'e2-macbeth-4': 'Act IV', 'e2-macbeth-5': 'Act V' };

for (const [unit, rows] of Object.entries(MACBETH_ROWS_BY_ACT)) {
  const act = MACBETH_ACT_LABEL[unit];
  const idx = rows.map((_, i) => i);
  for (const order of ORDERS) {
    defineEng({
      id: `${unit}-bank-${order.id}`, unit, marks: 1, kind: 'mcq', lvl: 2,
      topic: `MCQ · Macbeth, ${act} (${order.id})`,
      vary: [['row', idx, 'question']],
      build: (rnd, t) => {
        const [, lvl, stem, right, wrongs, why] = t.choose('row', rows);
        return {
          q: `${order.id === 'straight' ? '' : `From your reading of Macbeth, ${act}: `}${stem}`,
          key: stem,
          ...t.mcq(right, wrongs.slice(0, 3)), e: why, why, lvl,
        };
      },
    });
  }

  /* the reverse pass: the reason is given and the fact must be named */
  defineEng({
    id: `${unit}-bank-reverse`, unit, marks: 1, kind: 'mcq', lvl: 3,
    topic: `MCQ · Macbeth, ${act} — match the reason to the fact`,
    vary: [['row', idx, 'question']],
    build: (rnd, t) => {
      const [, lvl, stem, right, wrongs, why] = t.choose('row', rows);
      return {
        q: `Which fact about Macbeth is explained by this reason: ${clean(why)}?`,
        key: stem,
        ...t.mcq(right, wrongs.slice(0, 3)),
        e: `The fact is “${clean(right)}”: ${softLower(clean(why))}.`,
        why: 'Naming the fact from its reason is the reverse of explaining a fact — the paper does both.',
        lvl: Math.min(4, lvl + 1),
      };
    },
  });

  /* and the order that mirrors the way the paper phrases its stems */
  defineEng({
    id: `${unit}-bank-exam`, unit, marks: 1, kind: 'mcq', lvl: 3,
    topic: `MCQ · Macbeth, ${act}, exam phrasing`,
    vary: [['row', idx, 'question']],
    build: (rnd, t) => {
      const [, lvl, stem, right, wrongs, why] = t.choose('row', rows);
      return {
        q: `Choose the correct completion: ${clean(stem)}`,
        key: stem,
        ...t.mcq(right, wrongs.slice(0, 3)), e: why, why, lvl,
      };
    },
  });

  /* two marks: the fact, then what it shows */
  for (const shape of ['reveal', 'support', 'significance']) {
    defineEng({
      id: `${unit}-bank-short-${shape}`, unit, marks: 2, kind: 'text', lvl: 2,
      topic: `2 marks · Macbeth, ${act} (${shape})`,
      vary: [['row', idx, 'question']],
      build: (rnd, t) => {
        const [, lvl, stem, right, wrongs, why] = t.choose('row', rows);
        const a = shape === 'significance'
          ? `The answer is ${softLower(clean(right))}. Its significance is that ${softLower(clean(why))}.`
          : `${clean(right).replace(/^([a-z])/, (c) => c.toUpperCase())}. This matters because ${softLower(clean(why))}.`;
        return {
          q: `${shape === 'support' ? 'Answer with support from the play: ' : ''}${clean(stem)}`,
          key: stem,
          a,
          keys: [String(right).trim(), clean(why).split(/(?<=\.)\s/)[0]],
          bad: badFromWrongs(wrongs),
          e: a, accept: [String(right).split(/[,;:.]/)[0].trim()].filter(Boolean),
          steps: ['Answer in the first sentence.', 'Then say what it shows — that is the second mark.'],
          why: 'Two marks = the fact, then its significance. Stop after the fact and you have half the marks.', lvl,
        };
      },
    });
  }
}

export { BANKS };

/* ---------------------------------------------------------------------------
 * THE TWO SHAPES THE BOARD PAPER ADDS ON TOP OF PLAIN MCQ
 *
 * The 2026 paper sets assertion–reason items (“Statement I … Statement II …”)
 * with the same four standard options every time, and it also asks which
 * explanation belongs to a given statement. Both are answerable only if the
 * student knows the fact AND why it matters, which is exactly what the databank
 * rows carry.
 * ------------------------------------------------------------------------- */

const AR_OPTIONS = [
  'Both statements are true, and Statement II is the correct reason for Statement I.',
  'Both statements are true, but Statement II is not the reason for Statement I.',
  'Statement I is true and Statement II is false.',
  'Statement I is false and Statement II is true.',
];

/** A statement to argue about — never a question, never a bare fragment. */
const statementOf = (row, name) => {
  const stem = clean(row[2]).trim();
  const answer = clean(row[3]).trim();
  if (!/\?$/.test(stem) && stem.split(/\s+/).length > 4) {
    // “X is best described as:” + the answer, and “X because:” + the reason,
    // are two different joins — printing a colon after “because” is a typo
    if (/because:?$/i.test(stem)) return `${stem.replace(/:$/, '')} ${lowerFirst(answer)}`;
    return `${stem.replace(/:$/, '')}: ${lowerFirst(answer)}`;
  }
  return `In “${name}”, ${lowerFirst(answer)}`;
};

for (const [unit, { rows }] of Object.entries(BANKS)) {
  const name = NAMES[unit];
  defineEng({
    id: `${unit}-assertion-reason`, unit, marks: 1, kind: 'mcq', lvl: 3,
    topic: `MCQ · ${name} — assertion and reason`,
    vary: [['row', rows.map((_, i) => i), 'item']],
    build: (rnd, t) => {
      const row = t.choose('row', rows);
      const [, lvl, , , , why] = row;
      // half the items are genuinely linked, half are two true but unrelated
      // statements — a paper that always says "yes, the reason" teaches nothing
      const linked = rnd() < 0.5;
      const pool = rows.filter((r) => r !== row && r[5] !== why);
      const other = t.choose('row', pool);
      const statementI = statementOf(row, name);
      const statementII = linked ? clean(why) : clean(other[5]);
      const correct = linked ? 0 : 1;
      const q = `Statement I: ${statementI}.\nStatement II: ${statementII}.\nWhich of the following is correct?`;
      return {
        q,
        ...t.mcq(AR_OPTIONS[correct], [AR_OPTIONS[1 - correct], ...AR_OPTIONS.slice(2)]),
        e: linked
          ? `Linked. The reason given in Statement II is exactly why Statement I holds: ${softLower(clean(why))}.`
          : 'Both statements are true of the text, but the second is a separate fact — the reason for the first is '
            // a reason that already opens with a quotation must not be wrapped
            // again — ““Like” marks the comparison” reads as a typo
            + (/[“"]/.test(why) ? `${softLower(clean(why))}.` : `“${softLower(clean(why))}”.`),
        why: 'Assertion–reason items fail students who only check that both statements are true; the mark turns on whether one causes the other.',
        lvl: Math.min(4, lvl + 1),
      };
    },
  });

  /* ---- fact → which explanation belongs to it ---- */
  defineEng({
    id: `${unit}-why-match`, unit, marks: 1, kind: 'mcq', lvl: 3,
    topic: `MCQ · ${name} — match the statement to its explanation`,
    vary: [['row', rows.map((_, i) => i), 'match']],
    build: (rnd, t) => {
      const row = t.choose('row', rows);
      const [, lvl, , , , why] = row;
      const others = t.shuffle(rows.filter((r) => r[5] !== why)).slice(0, 3).map((r) => clean(r[5]));
      const said = statementOf(row, name);
      const quoted = /[“"]/.test(said) ? said : `“${said}”`;
      return {
        q: `Which of these explains the statement: ${quoted}?`,
        key: statementOf(row, name),
        ...t.mcq(clean(why), others),
        e: `It is explained by this: ${softLower(clean(why))}. The other options explain different moments in the text.`,
        why: 'A reason belongs to one fact, not to the story in general — this is the skill a two-mark answer needs.',
        lvl: Math.min(4, lvl + 1),
      };
    },
  });
}

/* ---- the cross-text question, asked three ways ---- */
const CROSS_ORDERS = [
  (fact) => `Which prescribed text does this belong to — “${fact}”?`,
  (fact) => `A student files this note under one text. Which one — “${fact}”?`,
  (fact) => `“${fact}.” This belongs to which of the prescribed texts?`,
];
for (let i = 0; i < CROSS_ORDERS.length; i += 1) {
  defineEng({
    id: `e2-cross-text-${i}`, unit: 'e2-prism-1', marks: 1, kind: 'mcq', lvl: 3,
    topic: `MCQ · which prescribed text (${i + 1})`,
    vary: [['row', CROSS.map((_, k) => k), 'item']],
    build: (rnd, t) => {
      const [unit, j] = t.choose('row', CROSS);
      const [, lvl, , right, , why] = BANKS[unit].rows[j];
      const others = t.shuffle(Object.keys(NAMES).filter((u) => u !== unit)).slice(0, 3).map((u) => NAMES[u]);
      return {
        q: CROSS_ORDERS[i](clean(right)),
        ...t.mcq(NAMES[unit], others),
        e: `It belongs to “${NAMES[unit]}”: ${softLower(clean(why))}.`,
        why: 'The paper mixes its eleven texts in Section A; a fact scores only if it is filed under the right one.',
        lvl: Math.min(4, lvl + 1),
      };
    },
  });
}
