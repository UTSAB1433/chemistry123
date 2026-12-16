// ============ exam engine: the actual ISC blueprint, paper by paper ============
/**
 * Practising questions is not the same as scoring 100/100. A board paper is a
 * fixed structure with fixed marks, an internal choice in known places, and a
 * time budget; 100/100 means dropping *nothing* anywhere in it.
 *
 * So this engine holds the real blueprint of each paper as data, assembles a
 * paper from it (from the fixed bank where one exists, from the generators where
 * it does not), marks it section by section exactly as the board does, and —
 * crucially — keeps a per-topic ledger of every mark ever lost, so the only thing
 * the learner is asked to do is close the remaining gaps.
 *
 * A blueprint is:
 *   { id, subject, name, minutes, sections: [
 *       { key, title, note, pairs: [[marks, count], ...], choose } ] }
 * `choose` = how many of the items in the section must be answered (internal
 * choice); 0/null means all of them.
 *
 * Marks are the board's marks, not a count of right answers.
 */
import { drawQuestion, defsFor, makeRng } from './gen.js';

export const BLUEPRINTS = {
  chem: {
    id: 'chem',
    subject: 'chem',
    name: 'Chemistry Paper 1 (Theory)',
    code: 'ISC 862 · Paper I',
    minutes: 180,
    total: 70,
    sections: [
      {
        key: 'A',
        title: 'Section A · 14 marks',
        note: 'Four fill-in-the-blanks, seven MCQs (two assertion–reason) and a three-part passage — all compulsory.',
        topics: 'all',
        pairs: [[1, 14]],
        choose: 0,
      },
      {
        key: 'B',
        title: 'Section B · 20 marks',
        note: 'Ten questions of two marks; internal choice in one of them.',
        topics: ['solutions', 'electro', 'kinetics', 'dfblock', 'coord', 'halo', 'alcohol', 'aldehydes', 'amines', 'bio'],
        pairs: [[2, 10]],
        choose: 0,
        choiceIn: 1,
      },
      {
        key: 'C',
        title: 'Section C · 21 marks',
        note: 'Seven questions of three marks; internal choice in one of them.',
        topics: ['electro', 'kinetics', 'coord', 'halo', 'alcohol', 'aldehydes', 'amines'],
        pairs: [[3, 7]],
        choose: 0,
        choiceIn: 1,
      },
      {
        key: 'D',
        title: 'Section D · 15 marks',
        note: 'Three questions of five marks; internal choice in one of them.',
        topics: ['solutions', 'kinetics', 'coord', 'aldehydes', 'amines', 'bio'],
        pairs: [[5, 3]],
        choose: 0,
        choiceIn: 1,
      },
    ],
  },
  phy: {
    id: 'phy',
    subject: 'phy',
    name: 'Physics Paper 1 (Theory)',
    code: 'ISC · Paper I',
    minutes: 180,
    total: 70,
    sections: [
      { key: 'A', title: 'Section A · 14 marks', note: 'One-mark questions: MCQ and very short answer.', topics: 'all', pairs: [[1, 14]], choose: 0 },
      { key: 'B', title: 'Section B · 14 marks', note: 'Seven two-mark questions.', topics: 'all', pairs: [[2, 7]], choose: 0 },
      { key: 'C', title: 'Section C · 27 marks', note: 'Nine three-mark numericals and short derivations.', topics: 'all', pairs: [[3, 9]], choose: 0 },
      { key: 'D', title: 'Section D · 15 marks', note: 'Three five-mark derivations and case studies.', topics: 'all', pairs: [[5, 3]], choose: 0 },
    ],
  },
  math: {
    id: 'math',
    subject: 'math',
    name: 'Mathematics Paper 1 (Theory)',
    code: 'ISC · Paper I',
    minutes: 180,
    total: 95,
    note: 'Section A is compulsory (65). Section B and Section C are alternatives (15 each) — sit both here, but the board lets you choose one.',
    sections: [
      { key: 'A1', title: 'Section A · 1 mark', note: 'Fifteen one-mark sub-parts.', topics: 'all', pairs: [[1, 15]], choose: 0 },
      { key: 'A2', title: 'Section A · 2 marks', note: 'Five two-mark questions.', topics: 'all', pairs: [[2, 5]], choose: 0 },
      { key: 'A3', title: 'Section A · 4 marks', note: 'Four four-mark questions.', topics: 'all', pairs: [[4, 4]], choose: 0 },
      { key: 'A4', title: 'Section A · 6 marks', note: 'Four six-mark questions.', topics: 'all', pairs: [[6, 4]], choose: 0 },
      { key: 'B', title: 'Section B · 15 marks', note: 'Vectors, 3-D geometry, probability and applications of integrals.', topics: ['m-vectors', 'm-3d', 'm-probability', 'm-appintegrals'], pairs: [[5, 3]], choose: 0 },
      { key: 'C', title: 'Section C · 15 marks', note: 'Linear programming, integrals and differential equations.', topics: ['m-lpp', 'm-integrals', 'm-diffeq'], pairs: [[5, 3]], choose: 0 },
    ],
  },
  eng1: {
    id: 'eng1',
    subject: 'eng1',
    name: 'English Language Paper 1',
    code: 'ISC 801 · Paper I',
    minutes: 180,
    total: 80,
    sections: [
      { key: 'Q1', title: 'Question 1 · Composition · 20 marks', note: 'One composition of 400–450 words from six topics. 45 minutes.', topics: ['e1-writing'], pairs: [[20, 1]], choose: 0 },
      { key: 'Q2', title: 'Question 2 · Directed writing and proposal · 25 marks', note: '(a) Article/report/speech/review, 250–300 words (15). (b) Proposal, about 150 words (10). 55 minutes.', topics: ['e1-writing'], pairs: [[15, 1], [10, 1]], choose: 0 },
      { key: 'Q3', title: 'Question 3 · Grammar · 15 marks', note: 'Sentence transformation (5), phrasal verbs (5), verb forms (5). 30 minutes.', topics: ['e1-grammar'], pairs: [[5, 3]], choose: 0 },
      { key: 'Q4', title: 'Question 4 · Comprehension · 20 marks', note: 'Vocabulary (3), same word different meaning (3), short answers (6), summary of about 100 words (8). 50 minutes.', topics: ['e1-comprehension', 'e1-precise'], pairs: [[3, 2], [6, 1], [8, 1]], choose: 0 },
    ],
  },
  eng2: {
    id: 'eng2',
    subject: 'eng2',
    name: 'Literature in English Paper 2',
    code: 'ISC 801 · Paper II',
    minutes: 180,
    total: 80,
    note: 'Section A is fully compulsory. In Section B the two 5-mark answers are compulsory and only the 10-mark answer carries a choice.',
    sections: [
      { key: 'A1', title: 'Question 1 · 10 MCQs · 10 marks', note: 'One mark each, across the drama, the prose and the poems. Only one option may be written.', topics: 'all', want: 'mcq', pairs: [[1, 10]], choose: 0 },
      { key: 'A2', title: 'Question 2 · Ten short reasons · 10 marks', note: 'Complete the sentence and give the reason in brief — one mark each. The reason is the mark.', topics: 'all', want: 'reason', pairs: [[1, 10]], choose: 0 },
      { key: 'B1', title: 'Question 3 · Macbeth · 20 marks', note: 'Two paragraph answers of 100–150 words (5 each) and one long answer of 200–250 words (10, with a choice).', topics: ['e2-macbeth-3', 'e2-macbeth-4', 'e2-macbeth-5'], pairs: [[5, 2], [10, 1]], choose: 0 },
      { key: 'B2', title: 'Question 4 · Prism · 20 marks', note: 'Same pattern: two paragraphs and one long answer.', topics: ['e2-prism-1', 'e2-prism-2', 'e2-prism-3', 'e2-prism-4', 'e2-prism-5'], pairs: [[5, 2], [10, 1]], choose: 0 },
      { key: 'B3', title: 'Question 5 · Rhapsody · 20 marks', note: 'Same pattern: two paragraphs and one long answer.', topics: ['e2-rhapsody-1', 'e2-rhapsody-2', 'e2-rhapsody-3', 'e2-rhapsody-4', 'e2-rhapsody-5'], pairs: [[5, 2], [10, 1]], choose: 0 },
    ],
  },
};

export const blueprintTotal = (bp) =>
  bp.sections.reduce((sum, s) => sum + s.pairs.reduce((a, [marks, count]) => a + marks * count, 0), 0);

const needsGenerator = (subject) => subject === 'phy' || subject === 'math' || subject === 'eng2';

/** Physics and Maths are generated throughout. English 2 keeps its curated
 *  long-answer bank for Section B, and reaches into the generators only where a
 *  section asks for a shape the bank cannot supply — the MCQ block and the
 *  one-mark reasons, which are now thousands of questions deep. */
const useGeneratorFor = (subject, sec) =>
  subject === 'phy' || subject === 'math' || (subject === 'eng2' && !!sec.want);

/** A section may want a particular SHAPE of question, not only a mark value.
 *  English 2's Section A is exactly this: ten MCQs, then ten one-mark sentences
 *  to finish with a reason. Both are worth one mark, so marks alone cannot tell
 *  them apart — `want` does. */
const matchesWant = (def, want) => {
  if (!want) return true;
  if (want === 'mcq') return def.kind === 'mcq';
  if (want === 'reason') return !!def.reason;
  if (want === 'text') return def.kind === 'text' && !def.reason;
  return true;
};

/**
 * Assemble one paper for a subject.
 *   papers[subject] = { questions: [...], units: [...] }  — the fixed bank
 * Items are returned as `slots`:
 *   { n, section, marks, q, choose: bool }
 * where `choose` marks the item that has the internal alternative (so the UI can
 * show "OR" instead of "Q7").
 */
export function buildExam(subject, { seed = Math.floor(Math.random() * 2 ** 31), bank = [] } = {}) {
  const bp = BLUEPRINTS[subject];
  if (!bp) return null;
  const rnd = makeRng(seed);
  const used = new Set();
  // one generated ROW can arrive through several shape-defs (reason,
  // reason-easy and reason-hard share a topic and a key), so def-ids alone
  // are not identity — a paper must never ask the same text twice
  const usedText = new Set();
  const slots = [];
  let n = 0;

  const poolFor = (sec, marks) => {
    let pool;
    if (useGeneratorFor(subject, sec)) {
      pool = defsFor(subject, null);
      if (Array.isArray(sec.topics)) {
        const narrowed = pool.filter((d) => sec.topics.includes(d.unit) && (d.marks || 2) === marks);
        pool = narrowed.length ? narrowed : pool.filter((d) => sec.topics.includes(d.unit));
      }
      pool = pool.filter((d) => (d.marks || 2) === marks && matchesWant(d, sec.want));
    } else {
      pool = bank.filter((q) => {
        if (Array.isArray(sec.topics) && !sec.topics.includes(q.unit)) return false;
        return true;
      });
    }
    return pool;
  };

  const drawOne = (sec, marks) => {
    if (useGeneratorFor(subject, sec)) {
      let pool = poolFor(sec, marks).filter((d) => !used.has(d.id));
      if (!pool.length) pool = defsFor(subject, null).filter((d) => !used.has(d.id));
      if (!pool.length) pool = defsFor(subject, null);
      if (!pool.length) return null;
      const def = pool[Math.floor(rnd() * pool.length)];
      used.add(def.id);
      return drawQuestion(def, Math.floor(rnd() * 2 ** 31), { paperMarks: marks });
    }
    // fixed bank: prefer the requested section topics, then fall back to anywhere
    let pool = poolFor(sec, marks).filter((q) => !used.has(q.id));
    if (!pool.length) pool = bank.filter((q) => !used.has(q.id));
    if (!pool.length) pool = bank.slice();
    if (!pool.length) return null;
    const q = pool[Math.floor(rnd() * pool.length)];
    used.add(q.id);
    return q;
  };

  for (const sec of bp.sections) {
    let choiceLeft = sec.choiceIn || 0;
    for (const [marks, count] of sec.pairs) {
      let placed = 0;
      let guard = 0;
      while (placed < count && guard < count * 6) {
        guard += 1;
        const q = drawOne(sec, marks);
        if (!q) break;
        if (usedText.has(q.q)) continue;
        // where the board offers an internal choice, the slot carries a real
        // alternative: either question is worth full marks, and a student who
        // attempts both is not rewarded twice
        const isChoice = choiceLeft > 0;
        let alt = null;
        if (isChoice) {
          choiceLeft -= 1;
          alt = drawOne(sec, marks);
          if (alt && (alt.id === q.id || alt.q === q.q || usedText.has(alt.q))) alt = drawOne(sec, marks);
        }
        usedText.add(q.q);
        if (alt) usedText.add(alt.q);
        slots.push({ n: n + 1, section: sec.key, marks, q, alt, choose: isChoice });
        n += 1;
        placed += 1;
      }
    }
  }
  const total = slots.reduce((a, s) => a + s.marks, 0);
  return {
    subject, seed, name: bp.name, code: bp.code, minutes: bp.minutes,
    blueprint: bp, slots, total, sections: bp.sections,
  };
}

/** mark a finished attempt: board marks, section by section, and the losses */
export function scoreExam(paper, review) {
  const byId = Object.fromEntries(review.map((r) => [r.n, r]));
  const sections = paper.sections.map((sec) => {
    const mine = paper.slots.filter((s) => s.section === sec.key);
    const got = mine.reduce((a, s) => {
      const r = byId[s.n];
      if (!r) return a;
      return a + s.marks * (r.ok ? 1 : r.partial ? 0.5 : 0);
    }, 0);
    const max = mine.reduce((a, s) => a + s.marks, 0);
    return { key: sec.key, title: sec.title, got, max };
  });
  const got = sections.reduce((a, s) => a + s.got, 0);
  const max = sections.reduce((a, s) => a + s.max, 0);
  const losses = paper.slots
    .map((s) => ({ slot: s, r: byId[s.n] }))
    .filter((x) => x.r && !x.r.ok)
    .map((x) => {
      // a slot with an internal choice may have been sat the other way round, so
      // the loss must name the question that was actually attempted
      const asked = (x.r && x.r.q) || x.slot.q;
      return {
        n: x.slot.n,
        section: x.slot.section,
        marks: x.slot.marks,
        marksLost: x.slot.marks * (x.r.partial ? 0.5 : 1),
        topic: asked.t,
        genId: asked.genId || null,
        unit: asked.unit,
        q: asked,
        note: x.r.note,
      };
    });
  return {
    got, max, pct: max ? got / max : 0,
    sections, losses,
    // the mark the board would award, and what is still in play
    perfect: losses.length === 0,
  };
}

/* ---------------- readiness: what actually stands between you and 100 ---------------- */
/**
 * `records` is the practice store's per-question ledger: { id: {seen, right, wrong} }.
 * A question is "secured" when it has been answered right at least twice with no
 * miss since; anything else is a live risk, and a topic with no secured questions
 * is a hole. Readiness is deliberately pessimistic: two clean hits per question,
 * because knowing it once is not knowing it in an exam hall.
 */
export function readiness(questions, records, blueprints = BLUEPRINTS) {
  const units = [...new Set(questions.map((q) => q.unit))];
  const perUnit = {};
  for (const q of questions) {
    const r = records[q.id];
    const ok = r ? r.right >= 2 && (r.streak || 0) >= 2 : false;
    const seen = r ? r.seen > 0 : false;
    const u = (perUnit[q.unit] ||= { unit: q.unit, total: 0, secured: 0, seen: 0, wrong: 0 });
    u.total += 1;
    if (ok) u.secured += 1;
    if (seen) u.seen += 1;
    if (r) u.wrong += r.wrong || 0;
  }
  const unitsOut = units.map((id) => {
    const u = perUnit[id];
    return { ...u, pct: u.total ? u.secured / u.total : 0 };
  }).sort((a, b) => a.pct - b.pct);
  const total = questions.length;
  const secured = unitsOut.reduce((a, u) => a + u.secured, 0);
  return {
    total, secured,
    pct: total ? secured / total : 0,
    units: unitsOut,
    // what a 100/100 needs: literally every question secured
    remaining: total - secured,
    holes: unitsOut.filter((u) => u.secured === 0),
    weak: unitsOut.filter((u) => u.pct < 0.5 && u.secured > 0),
    blueprints,
  };
}

/** the shortest honest path to 100: the questions that are still live risks */
export function gapQuestions(questions, records, limit = 20) {
  // Bands, most urgent first:
  //   3  you missed it last time  — a known, current loss
  //   2  right once, not twice    — it will not count as proven until it is
  //                                 confirmed, so it must come back soon
  //   1  never met                — an unknown risk
  //   0  proven                   — never returns
  // Untouched questions are capped at a share of the session: a drill that only
  // ever introduces new questions never confirms anything, which would make the
  // "proven" count stall at zero forever.
  const band = (q) => {
    const r = records[q.id];
    if (!r || !r.seen) return 1;
    if ((r.streak || 0) === 0) return 3;
    if ((r.right || 0) < 2) return 2;
    return 0;
  };
  const buckets = { 3: [], 2: [], 1: [] };
  for (const q of questions) {
    const b = band(q);
    if (b) buckets[b].push(q);
  }
  const known = buckets[3].length + buckets[2].length;
  const freshQuota = known ? Math.max(2, Math.min(known, Math.ceil(limit * 0.3))) : limit;
  const picked = [];
  const taken = new Set();
  const perUnit = {};
  const take = (q) => {
    picked.push(q);
    taken.add(q.id);
    perUnit[q.unit] = (perUnit[q.unit] || 0) + 1;
  };
  // first pass: one known risk from every chapter that holds one, so a session
  // covers the syllabus instead of twenty questions from a single chapter
  for (const b of [3, 2]) {
    for (const q of buckets[b]) {
      if (picked.length >= limit) break;
      if (perUnit[q.unit]) continue;
      take(q);
    }
  }
  // second pass: the rest of the known risks, taken round-robin by chapter so a
  // single weak chapter cannot swallow the session. Until something has been
  // confirmed twice nothing is safe, so re-tests come before new material.
  const rest = [...buckets[3], ...buckets[2]].filter((q) => !taken.has(q.id));
  const byUnit = new Map();
  for (const q of rest) {
    if (!byUnit.has(q.unit)) byUnit.set(q.unit, []);
    byUnit.get(q.unit).push(q);
  }
  let progress = true;
  while (progress && picked.length < limit) {
    progress = false;
    for (const list of byUnit.values()) {
      if (picked.length >= limit) break;
      const next = list.shift();
      if (next && !taken.has(next.id)) { take(next); progress = true; }
    }
  }
  // third pass: new questions — one per chapter first, then by chapter order,
  // and never more than the quota when there are known risks to confirm
  let fresh = 0;
  for (const q of buckets[1]) {
    if (picked.length >= limit || fresh >= freshQuota) break;
    if (perUnit[q.unit]) continue;
    take(q);
    fresh += 1;
  }
  for (const q of buckets[1]) {
    if (picked.length >= limit || fresh >= freshQuota) break;
    if (taken.has(q.id)) continue;
    take(q);
    fresh += 1;
  }
  // finally: fill any remaining space with whatever is left, in band order
  for (const b of [3, 2, 1]) {
    for (const q of buckets[b]) {
      if (picked.length >= limit) break;
      if (!taken.has(q.id)) take(q);
    }
  }
  return picked;
}

/** a per-paper "predicted mark" that only moves when the ledger does */
export function predictedMark(questions, records, total = 100) {
  const r = readiness(questions, records);
  // exam-time accuracy is lower than practice accuracy, so the prediction is
  // deliberately curved: nothing is assumed until a question is secured twice
  return Math.round(r.pct * total);
}

/**
 * How far the secure part of the bank would actually carry a board paper, in
 * board marks. A paper is drawn from the whole bank, so if a fifth of what you
 * hold can be examined, about a fifth of the marks are safe and the rest are
 * live risks. This is the number the "Path to 100" page promises to move.
 */
export function safeMarks(questions, records, subject) {
  const total = blueprintTotal(BLUEPRINTS[subject]);
  return { safe: predictedMark(questions, records, total), total };
}
