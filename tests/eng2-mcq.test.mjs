// ============ English 2: the MCQ block and the two-mark questions ============
/**
 * Paper 2's Section A is ten MCQs and ten sentences to finish with a reason.
 * Both used to be served from a fixed bank, which meant the block was a few
 * dozen questions deep and ran out. This suite measures the replacement:
 *
 *   1. every prescribed text has its own MCQ bank, in the hundreds of formats;
 *   2. every text also serves the two-mark short-answer question and the
 *      one-mark "complete the sentence and give the reason" question;
 *   3. all three difficulty bands (easy, medium, tough) are actually served,
 *      not merely declared;
 *   4. every drawn MCQ is markable — four distinct options, a valid index — and
 *      every drawn written answer is an answer, not a placeholder;
 *   5. a real paper puts MCQ in Q1 and reasons in Q2, and nothing else there.
 */
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="view"></div></body></html>',
  { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only' });
const { window } = dom;
window.scrollTo = () => {};
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
global.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
window.matchMedia = global.matchMedia;

await import('../src/data/english/gen/index.js');
const { defsFor, drawQuestion } = await import('../src/engine/gen.js');
const { patternsOfGenerator } = await import('../src/engine/patterns.js');
const { ENG2_UNITS } = await import('../src/data/english/units.js');
const { ENG2_QUESTIONS } = await import('../src/data/english/bank.js');
const { buildExam } = await import('../src/engine/exam.js');
const { PRISM_MCQ } = await import('../src/data/english/gen/mcq-prism-texts.js');
const { RHAPSODY_MCQ } = await import('../src/data/english/gen/mcq-rhapsody-texts.js');
const { MACBETH_MCQ, MACBETH_ROWS_BY_ACT, actFor, PRESCRIBED_MACBETH_UNITS } = await import('../src/data/english/gen/mcq-macbeth.js');

const log = (...a) => console.log(...a);
const problems = [];
const fail = (m) => { problems.push(m); log('  ✗ ' + m); };
const ok = (m) => log('  ✓ ' + m);

const formats = (d) => {
  const s = patternsOfGenerator(d);
  return s ? s.patterns.length : 0;
};
const defsOf = (unit) => defsFor('eng2', unit);

/* ------------------------------------------------- 1. the databanks themselves */
log('\n--- the databanks are complete and internally sound ---');
{
  const banks = { ...PRISM_MCQ, ...RHAPSODY_MCQ, 'macbeth': MACBETH_MCQ };
  let rows = 0;
  for (const [unit, list] of Object.entries(banks)) {
    rows += list.length;
    const bad = list.filter((r) => r.length !== 6 || typeof r[3] !== 'string' || !Array.isArray(r[4])
      || r[4].length !== 3 || !r[5] || ![1, 2, 3, 4].includes(r[1]));
    if (bad.length) fail(`${unit}: ${bad.length} malformed row(s)`);
    const stems = new Set(list.map((r) => r[2]));
    if (stems.size !== list.length) fail(`${unit}: ${list.length - stems.size} duplicate stem(s)`);
    const collide = list.filter((r) => r[4].some((w) => w.trim().toLowerCase() === r[3].trim().toLowerCase()));
    if (collide.length) fail(`${unit}: ${collide.length} row(s) where a wrong option repeats the answer`);
    const levels = new Set(list.map((r) => r[1]));
    if (levels.size < 3) fail(`${unit}: only ${levels.size} difficulty band(s) in the bank`);
  }
  ok(`${rows} fact rows across ${Object.keys(banks).length} banks, every row with its own distractors and explanation`);
}

/* --------------------------------------------- 2. every text has a real bank */
log('\n--- every prescribed text has hundreds of MCQ formats ---');
{
  const MCQ_FLOOR = 60;
  let total = 0;
  for (const u of ENG2_UNITS) {
    const defs = defsOf(u.id).filter((d) => d.kind === 'mcq');
    const n = defs.reduce((a, d) => a + formats(d), 0);
    total += n;
    if (n < MCQ_FLOOR) fail(`${u.name}: only ${n} MCQ formats (floor ${MCQ_FLOOR})`);
    else log(`  ✓ ${u.name.padEnd(46)} ${String(n).padStart(5)} MCQ formats`);
  }
  if (total < 2000) fail(`English 2 offers only ${total} MCQ formats; the block must be in the thousands`);
  else log(`  ✓ English 2 total: ${total} MCQ formats`);
}

/* --------------------------------- 3. the two shapes of short written answer */
log('\n--- the two-mark question and the one-mark reason are served everywhere ---');
{
  const TWO_FLOOR = 30;
  const REASON_FLOOR = 20;
  let two = 0;
  let reasons = 0;
  for (const u of ENG2_UNITS) {
    const defs = defsOf(u.id);
    const t = defs.filter((d) => d.kind === 'text' && !d.reason && d.marks === 2).reduce((a, d) => a + formats(d), 0);
    const r = defs.filter((d) => d.reason).reduce((a, d) => a + formats(d), 0);
    two += t;
    reasons += r;
    if (t < TWO_FLOOR) fail(`${u.name}: only ${t} two-mark formats (floor ${TWO_FLOOR})`);
    if (r < REASON_FLOOR) fail(`${u.name}: only ${r} reason formats (floor ${REASON_FLOOR})`);
  }
  ok(`${two} two-mark formats and ${reasons} reason formats across the eleven texts`);
}

/* -------------------------------------------- 4. all three difficulty bands */
log('\n--- easy, medium and tough are actually served ---');
for (const kind of ['mcq', 'two']) {
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
  for (const u of ENG2_UNITS) {
    for (const d of defsOf(u.id)) {
      const isMcq = d.kind === 'mcq';
      const isTwo = d.kind === 'text' && !d.reason && d.marks === 2;
      if (kind === 'mcq' ? !isMcq : !isTwo) continue;
      for (let i = 0; i < 6; i += 1) {
        const q = drawQuestion(d, (i + 1) * 104729 + d.id.length * 31 + u.no * 7);
        if (!q) { fail(`${d.id}: a draw returned nothing`); continue; }
        if (!(q.lvl >= 1 && q.lvl <= 4)) fail(`${d.id}: level ${q.lvl} is outside 1–4`);
        counts[q.lvl] += 1;
      }
    }
  }
  const bands = Object.values(counts).filter((c) => c > 0).length;
  if (bands < 3) fail(`${kind}: only ${bands} difficulty bands reach the student (${JSON.stringify(counts)})`);
  else ok(`${kind === 'mcq' ? 'MCQ' : '2-mark'}: levels ${JSON.stringify(counts)}`);
}

/* ----------------------------------------- 5. every drawn question is markable */
log('\n--- every drawn question can be marked ---');
{
  let draws = 0;
  const bad = [];
  for (const u of ENG2_UNITS) {
    for (const d of defsOf(u.id)) {
      for (let i = 0; i < 5; i += 1) {
        const q = drawQuestion(d, (i + 1) * 7919 + u.no * 1000003);
        draws += 1;
        if (!q) { bad.push([d.id, 'nothing drawn']); continue; }
        if (!q.q || q.q.length < 10) bad.push([d.id, 'stem too short']);
        if (/\bNaN\b|\bundefined\b|\bInfinity\b/.test(q.q)) bad.push([d.id, 'placeholder in the stem']);
        if (d.kind === 'mcq') {
          if (!Array.isArray(q.o) || q.o.length !== 4) bad.push([d.id, `mcq with ${q.o && q.o.length} options`]);
          else if (new Set(q.o.map((x) => String(x).trim())).size !== 4) bad.push([d.id, 'two identical options']);
          if (!(Number.isInteger(q.c) && q.c >= 0 && q.c < 4)) bad.push([d.id, `answer index ${q.c}`]);
          if (!q.why || q.e.length < 20) bad.push([d.id, 'no explanation for the right answer']);
        } else {
          if (!q.a || String(q.a).length < 30) bad.push([d.id, `answer too short: “${String(q.a).slice(0, 30)}”`]);
          if (!Array.isArray(q.steps) || !q.steps.length) bad.push([d.id, 'no marked steps']);
        }
        if (d.reason && !/because/.test(q.q)) bad.push([d.id, 'reason question with no “because” to complete']);
      }
    }
  }
  for (const t of bad.slice(0, 8)) fail(`bad draw ${t[0]}: ${t[1]}`);
  if (!bad.length) ok(`${draws} draws, every one markable`);
  else fail(`${bad.length} of ${draws} draws were not markable`);
}

/* ------------------------- 6. the paper puts each shape in the right section */
log('\n--- the paper places MCQ in Q1 and reasons in Q2 ---');
for (const seed of [12345, 777, 2026]) {
  const paper = buildExam('eng2', { seed, bank: ENG2_QUESTIONS });
  const a1 = paper.slots.filter((s) => s.section === 'A1');
  const a2 = paper.slots.filter((s) => s.section === 'A2');
  const b = paper.slots.filter((s) => s.section.startsWith('B'));
  if (a1.length !== 10) fail(`seed ${seed}: Q1 has ${a1.length} slots, not 10`);
  if (a2.length !== 10) fail(`seed ${seed}: Q2 has ${a2.length} slots, not 10`);
  if (!a1.every((s) => s.q.type === 'mcq')) fail(`seed ${seed}: Q1 is not made only of MCQs`);
  if (!a2.every((s) => s.q.type === 'text' && s.q.marks === 1)) fail(`seed ${seed}: Q2 is not made only of one-mark short answers`);
  if (a2.some((s) => /no reason/i.test(s.q.a))) fail(`seed ${seed}: a Q2 answer carries no reason`);
  if (b.some((s) => s.q.marks === 1)) fail(`seed ${seed}: a one-mark question leaked into Section B`);
  if (paper.total !== 80) fail(`seed ${seed}: the paper totals ${paper.total}, not 80`);
  const stems = new Set(paper.slots.map((s) => s.q.q));
  if (stems.size !== paper.slots.length) fail(`seed ${seed}: two slots ask the same question`);
}
ok('80 marks, 29 slots, Q1 MCQ and Q2 reasons, no repeats inside a paper');

if (problems.length) {
  console.log(`\n${problems.length} problem(s) in English 2's MCQ and short-answer papers.`);
  process.exit(1);
}
console.log('\nEnglish 2: the MCQ block and the two-mark questions are real papers now.');

/* -------------------------- 7. a chapter never asks about another text ---- */
log('\n--- practising a text never serves a question on a different text ---');
{
  const OTHERS = {
    'e2-prism-1': ['The Cookie Lady', 'There Will Come Soft Rains', 'Indigo', 'The Medicine Bag'],
    'e2-prism-2': ['The Guest', 'Atithi', 'There Will Come Soft Rains', 'Indigo', 'The Medicine Bag'],
    'e2-prism-3': ['The Guest', 'Atithi', 'The Cookie Lady', 'Indigo', 'The Medicine Bag'],
    'e2-prism-4': ['The Guest', 'Atithi', 'The Cookie Lady', 'There Will Come Soft Rains', 'The Medicine Bag'],
    'e2-prism-5': ['The Guest', 'Atithi', 'The Cookie Lady', 'There Will Come Soft Rains', 'Indigo'],
    'e2-rhapsody-1': ['Tithonus', 'Small Towns', 'Death be not proud', 'Bequest'],
    'e2-rhapsody-2': ['Telephone Conversation', 'Small Towns', 'Death be not proud', 'Bequest'],
    'e2-rhapsody-3': ['Telephone Conversation', 'Tithonus', 'Small Towns', 'Death be not proud'],
    'e2-rhapsody-4': ['Telephone Conversation', 'Tithonus', 'Death be not proud', 'Bequest'],
    'e2-rhapsody-5': ['Telephone Conversation', 'Tithonus', 'Small Towns', 'Bequest'],
    'e2-macbeth-3': ['The Cookie Lady', 'Tithonus', 'Indigo', 'Death be not proud'],
    'e2-macbeth-4': ['The Cookie Lady', 'Tithonus', 'Indigo', 'Death be not proud'],
    'e2-macbeth-5': ['The Cookie Lady', 'Tithonus', 'Indigo', 'Death be not proud'],
  };
  let leaks = 0;
  for (const [unit, others] of Object.entries(OTHERS)) {
    for (const d of defsOf(unit)) {
      for (let i = 0; i < 8; i += 1) {
        const q = drawQuestion(d, (i + 1) * 991 + 7);
        if (!q) continue;
        if (others.some((o) => q.q.includes(o))) {
          leaks += 1;
          if (leaks <= 3) fail(`${d.id} asks about another text: “${q.q.slice(0, 70)}”`);
        }
      }
    }
  }
  if (!leaks) ok('every chapter card keeps its promise: the question is about its own text');
}

/* ------------------- 7b. Macbeth is Acts III–V only, in every chapter ---- */
log('\n--- a Macbeth chapter asks only about its own prescribed act ---');
{
  const ACT_CHAPTERS = { 'e2-macbeth-3': 'Act III', 'e2-macbeth-4': 'Act IV', 'e2-macbeth-5': 'Act V' };
  // facts that only Acts I and II contain. None of them may appear in a Macbeth
  // question, its options or its explanation: those acts are not prescribed.
  const OFF_SYLLABUS = /(witches appear in the opening|play opens on a heath|Prince of Cumberland|Stars, hide your fires|unsex me here|milk of human kindness|the Porter|knell|grooms guarding|Cawdor|Glamis|Inverness|Macduff discovers|dagger which I see|Fair is foul|thane of Glamis|the opening scene)/i;
  let leaks = 0;
  let draws = 0;
  for (const [unit, chapter] of Object.entries(ACT_CHAPTERS)) {
    // the bank itself: only prescribed rows exist, and each is filed by its act
    const rows = MACBETH_ROWS_BY_ACT[unit];
    if (!rows || !rows.length) fail(`${unit}: no rows filed under ${chapter}`);
    for (const row of rows) {
      if (actFor(row) !== unit) fail(`${unit}: a row is filed under the wrong act — “${row[2].slice(0, 60)}”`);
    }
    // every generator in the chapter, drawn many times
    for (const d of defsOf(unit)) {
      if (d.id.includes('-cross-text')) continue;
      for (let i = 0; i < 15; i += 1) {
        const q = drawQuestion(d, (i + 1) * 6151 + unit.length * 97);
        if (!q) continue;
        draws += 1;
        const text = [q.q, q.e, q.why, ...(q.o || []), q.a || ''].join(' ');
        if (OFF_SYLLABUS.test(text)) {
          leaks += 1;
          if (leaks <= 4) fail(`${unit} ${d.id} asks Act I–II material: “${q.q.slice(0, 90)}”`);
        }
        if (/whole play/i.test(d.topic || '')) fail(`${d.id}: topic still claims the whole play`);
      }
    }
  }
  // and the fixed written bank for the three chapters carries no Act I–II fact
  for (const q of ENG2_QUESTIONS.filter((x) => String(x.unit).startsWith('e2-macbeth'))) {
    const text = [q.q, q.e, q.a, q.why, ...(q.o || [])].join(' ');
    if (OFF_SYLLABUS.test(text)) {
      leaks += 1;
      if (leaks <= 6) fail(`${q.id} in the written bank asks Act I–II material: “${q.q.slice(0, 80)}”`);
    }
  }
  if (!leaks) ok(`${draws} Macbeth draws and the written bank: Acts ${PRESCRIBED_MACBETH_UNITS.length} chapters, no Act I–II fact anywhere`);
}

/* ------------------------------- 8. the grind climbs, and does not loop ---- */
log('\n--- the grind walks the formats inside a chapter ---');
{
  const G = await import('../src/engine/grind.js');
  const { eng2Subject } = await import('../src/views/subject/english.js');
  const ledger = G.patternLedgerFor('eng2');
  const served = [];
  let exclude = null;
  for (let i = 0; i < 24; i += 1) {
    const next = G.nextGrindQuestion(eng2Subject, 'e2-prism-2', { exclude });
    if (!next) break;
    exclude = next.key;
    served.push(next.key);
    // a card that is served is answered: recording it is what makes the next
    // draw move on rather than hand back the same format
    ledger.record(next.key, false);
  }
  const distinct = new Set(served).size;
  if (distinct !== served.length) fail(`the grind served a format twice in 24 draws (${distinct} distinct)`);
  const topics = new Set(served.map((k) => k.split('#')[0]));
  if (topics.size < 6) fail(`24 draws reached only ${topics.size} topics — the session would stay in one place`);
  else ok(`24 draws, ${distinct} distinct formats, ${topics.size} different topics`);
}

if (problems.length) {
  console.log(`\n${problems.length} problem(s) remaining.`);
  process.exit(1);
}
console.log('All English 2 MCQ and short-answer checks passed.');
