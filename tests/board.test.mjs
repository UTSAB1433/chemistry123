// ============ the board-paper engine: blueprints, marks, sittings, gaps ============
// A paper that scores itself wrongly is worse than no paper, so this suite
// checks the blueprint totals against the real board blueprints, marks a paper
// three ways (all right, all wrong, all half), and then walks a real sitting
// through the DOM for every one of the five papers.
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="toast"></div><div id="watermark"></div></body></html>',
  { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only' });
const { window } = dom;
window.scrollTo = () => {};
window.confirm = () => true;
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
if (!window.Element.prototype.animate) window.Element.prototype.animate = function () { return { onfinish: null }; };
if (!window.Element.prototype.checkVisibility) window.Element.prototype.checkVisibility = function () { return true; };
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
global.confirm = window.confirm;
global.matchMedia = global.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
window.matchMedia = global.matchMedia;

const errors = [];
window.addEventListener('error', (e) => errors.push(e.message));
const log = (...a) => console.log(...a);
const fail = (m) => { errors.push(m); log('  ✗ ' + m); };
const ok = (m) => log('  ✓ ' + m);
const A = (c, m) => (c ? ok(m) : fail(m));

await import('../src/data/physics/gen/index.js');
await import('../src/data/maths/gen/index.js');
// English 2's Section A is served by generators (the MCQ block and the one-mark
// reasons), so the blueprints cannot be assembled without them registered.
await import('../src/data/english/gen/index.js');
const E = await import('../src/engine/exam.js');
const { BANK } = await import('../src/data/bank.js');
const { PHY_QUESTIONS } = await import('../src/data/physics/bank.js');
const { MATH_QUESTIONS } = await import('../src/data/maths/bank.js');
const { ENG1_QUESTIONS, ENG2_QUESTIONS } = await import('../src/data/english/bank.js');
const { UNITS } = await import('../src/data/units.js');
const { PHY_UNITS } = await import('../src/data/physics/units.js');
const { MATH_UNITS } = await import('../src/data/maths/units.js');
const { ENG1_UNITS } = await import('../src/data/english/units.js');
const { ENG2_UNITS } = await import('../src/data/english/units.js');
const { gapQuestions, readiness } = E;

const BANKS = {
  chem: BANK, phy: PHY_QUESTIONS, math: MATH_QUESTIONS, eng1: ENG1_QUESTIONS, eng2: ENG2_QUESTIONS,
};

log('\n--- the blueprints are the board blueprints ---');
const EXPECTED = {
  // CISCE: Section A 14 × 1, B 10 × 2, C 7 × 3, D 3 × 5 = 70
  chem: { total: 70, shape: '14/10/7/3', minutes: 180 },
  // ISC Physics: 14 × 1, 7 × 2, 9 × 3, 3 × 5 = 70
  phy: { total: 70, shape: '14/7/9/3', minutes: 180 },
  // ISC Maths: Section A 15 × 1 + 5 × 2 + 4 × 4 + 4 × 6 = 65, then B and C at 15 each
  math: { total: 95, shape: '15/5/4/4/3/3', minutes: 180 },
  // ISC English Language: composition 20, directed 15 + proposal 10, grammar 5 × 3, comprehension 3+3+6+8
  eng1: { total: 80, shape: '1/2/3/4', minutes: 180 },
  // ISC Literature: Section A 10 + 10, then three 20-mark genre questions
  eng2: { total: 80, shape: '10/10/3/3/3', minutes: 180 },
};
for (const [subject, want] of Object.entries(EXPECTED)) {
  const bp = E.BLUEPRINTS[subject];
  A(!!bp, `${subject}: blueprint exists`);
  A(E.blueprintTotal(bp) === want.total, `${subject}: blueprint totals ${want.total} marks (${E.blueprintTotal(bp)})`);
  A(bp.minutes === want.minutes, `${subject}: ${want.minutes} minutes`);
  const paper = E.buildExam(subject, { seed: 4242, bank: BANKS[subject] });
  A(paper.slots.reduce((a, s) => a + s.marks, 0) === want.total, `${subject}: the assembled paper also totals ${want.total}`);
  A(paper.slots.length > 0, `${subject}: ${paper.slots.length} questions assembled`);
  if (subject === 'chem' || subject === 'phy' || subject === 'math') {
    const shape = paper.sections.map((sec) => paper.slots.filter((s) => s.section === sec.key).length).join('/');
    A(shape === want.shape, `${subject}: sections are ${want.shape} (${shape})`);
  }
}

log('\n--- no slot is empty, and choices land where the board puts them ---');
for (const subject of Object.keys(BANKS)) {
  let bad = 0;
  for (const seed of [1, 99, 12345]) {
    const paper = E.buildExam(subject, { seed, bank: BANKS[subject] });
    for (const s of paper.slots) {
      if (!s.q || !s.q.q || !s.q.type) bad += 1;
      if (!['mcq', 'numeric', 'text'].includes(s.q.type)) bad += 1;
    }
    // every question is asked once per paper
    const ids = paper.slots.map((s) => s.q.id);
    if (new Set(ids).size !== ids.length) bad += 1;
  }
  A(bad === 0, `${subject}: every slot holds a real, un-repeated question`);
}

log('\n--- marking: all right, all wrong, all half ---');
{
  const paper = E.buildExam('chem', { seed: 7, bank: BANK });
  const allRight = paper.slots.map((s) => ({ n: s.n, ok: true, partial: false }));
  const allWrong = paper.slots.map((s) => ({ n: s.n, ok: false, partial: false }));
  const half = paper.slots.map((s) => ({ n: s.n, ok: false, partial: true }));
  const r = E.scoreExam(paper, allRight);
  const w = E.scoreExam(paper, allWrong);
  const h = E.scoreExam(paper, half);
  A(r.got === 70 && r.perfect, `a perfect paper scores 70/70 (${r.got})`);
  A(w.got === 0 && w.losses.length === paper.slots.length, `a blank paper scores 0/70 and lists all ${w.losses.length} losses`);
  A(h.got === 35, `every-half-right paper scores 35/70 (${h.got}) — half marks, as the board gives them`);
  A(r.sections.length === 4 && r.sections.every((s) => s.got === s.max), 'section marks add up to the paper');
  const withLosses = E.scoreExam(paper, paper.slots.map((s) => ({ n: s.n, ok: s.n % 2 === 0, partial: false })));
  A(withLosses.losses.every((l) => l.topic && l.marks > 0 && l.q), 'every loss names its topic, its marks and the question');
  A(Math.abs(withLosses.got - 35) <= 15, `a half-right paper lands near half (${withLosses.got}/70)`);
}
{
  // a maths paper is out of 95, so 100% must mean 95/95
  const paper = E.buildExam('math', { seed: 11, bank: MATH_QUESTIONS });
  const r = E.scoreExam(paper, paper.slots.map((s) => ({ n: s.n, ok: true, partial: false })));
  A(r.got === 95, `a perfect mathematics paper scores 95/95 (${r.got})`);
}
{
  // unmarked slots count as zero, never as right
  const paper = E.buildExam('phy', { seed: 3 });
  const partialReview = paper.slots.slice(0, 5).map((s) => ({ n: s.n, ok: true, partial: false }));
  const r = E.scoreExam(paper, partialReview);
  A(r.got === partialReview.reduce((a, x) => a + (paper.slots.find((s) => s.n === x.n).marks), 0), 'unanswered questions earn nothing');
}

log('\n--- readiness and the gap list ---');
{
  const qs = BANK.slice(0, 40);
  const records = {};
  for (let i = 0; i < 10; i += 1) records[qs[i].id] = { seen: 3, right: 3, wrong: 0, streak: 3 };
  for (let i = 10; i < 20; i += 1) records[qs[i].id] = { seen: 2, right: 1, wrong: 1, streak: 0 };
  const r = readiness(qs, records);
  A(r.secured === 10, `readiness counts only questions proven twice (${r.secured}/40)`);
  A(r.pct === 0.25, `readiness is 25% when a quarter is proven (${r.pct})`);
  A(r.remaining === 30, `30 questions remain between here and 100 (${r.remaining})`);
  const gaps = gapQuestions(qs, records, 12);
  A(gaps.length === 12, `the gap list hands back the next ${gaps.length} live risks`);
  A(gaps.every((q) => !records[q.id] || (records[q.id].streak || 0) < 2), 'nothing already proven is ever put back in the gap list');
  // a question just missed is a known loss and must be drilled before an untouched one
  A(records[gaps[0].id] && records[gaps[0].id].streak === 0, 'the questions you actually just missed come first');
  // the bank is stored chapter by chapter, so take the whole bank to prove the spread
  const wide = gapQuestions(BANK, {}, 12);
  const wideUnits = new Set(wide.map((q) => q.unit));
  A(wideUnits.size >= 5, `a blank ledger produces a list spread across chapters, not piled into one (${wideUnits.size} chapters)`);
  // everything proven → nothing left to do
  const allProven = {};
  for (const q of qs) allProven[q.id] = { seen: 2, right: 2, wrong: 0, streak: 2 };
  A(readiness(qs, allProven).pct === 1, 'proving every question reads as 100%');
  // the ratchet has to actually ratchet: right-once questions must come back
  // before the session fills up with new ones, or "proven" can never move
  const onceLedger = {};
  const seen = BANK.slice(0, 60);
  seen.forEach((q) => { onceLedger[q.id] = { seen: 1, right: 1, wrong: 0, streak: 1 }; });
  const secondPass = gapQuestions(BANK, onceLedger, 12);
  const repeats = secondPass.filter((q) => onceLedger[q.id]).length;
  A(repeats >= 8, `a session re-tests what you only got right once before it introduces new questions (${repeats} of 12)`);
  A(secondPass.length === 12, 'the session is always full, so nothing is wasted');
  // when only two chapters have been met, those two are re-tested rather than the
  // drill wandering into chapters never seen — the ratchet has to turn
  const oneChapter = {};
  BANK.filter((q) => q.unit === 'solutions').slice(0, 30).forEach((q) => { oneChapter[q.id] = { seen: 1, right: 1, wrong: 0, streak: 1 }; });
  const local = gapQuestions(BANK, oneChapter, 12);
  A(local.filter((q) => oneChapter[q.id]).length >= 8, 'a mostly-empty ledger still spends most of the session confirming what it knows');
  A(gapQuestions(qs, allProven, 10).length === 0, 'and the gap list is empty');
}

log('\n--- a real sitting, in the browser, for every paper ---');
let appMod;
try {
  appMod = await import('../src/app.js');
  A(true, 'app boots with the board engine');
} catch (e) {
  fail(`app failed to boot: ${e.message}`);
}
const wait = (ms = 25) => new Promise((r) => setTimeout(r, ms));
const app = () => document.getElementById('app');
const clickEl = (el) => el && el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));

for (const [subject, prefix] of [['chem', null], ['phy', 'phy'], ['math', 'math'], ['eng1', 'eng1'], ['eng2', 'eng2']]) {
  if (prefix) {
    clickEl([...app().querySelectorAll(`[data-subj="${prefix}"]`)][0]);
    await wait();
  }
  const navName = prefix ? `${prefix}-path` : 'path';
  const nav = [...app().querySelectorAll('.navrow [data-nav]')].find((n) => n.dataset.nav === navName);
  A(!!nav, `${subject}: the top bar offers Path to 100`);
  if (nav) {
    clickEl(nav);
    await wait();
    const txt = app().querySelector('#view').textContent;
    A(/Path to 100/.test(txt), `${subject}: the screen renders`);
    A(/proven/i.test(txt), `${subject}: it explains what "proven" means`);
    A(/Marks already safe/.test(txt), `${subject}: it converts proven questions into board marks`);
    A(/\/\d+/.test(txt) && /marks still a live risk|nothing left to lose/.test(txt), `${subject}: it names how many marks are still at risk`);
    A(app().querySelectorAll('[data-gap]').length > 0, `${subject}: it offers a way to close the gap`);
    const drill = app().querySelector('[data-gap]');
    clickEl(drill);
    await wait();
    A(!!app().querySelector('.qtext'), `${subject}: clicking it starts a drill on the live risks`);
  }
  // board paper: sit a short paper to the end
  const boardNavName = prefix ? `${prefix}-board` : 'board';
  const boardNav = [...app().querySelectorAll('.navrow [data-nav]')].find((n) => n.dataset.nav === boardNavName);
  A(!!boardNav, `${subject}: the top bar offers the board paper`);
  if (boardNav) {
    clickEl(boardNav);
    await wait();
    A(/blueprint/i.test(app().querySelector('#view').textContent), `${subject}: the setup screen shows the blueprint`);
    clickEl(app().querySelector('[data-board="half"]'));
    await wait();
    let guard = 0;
    while (app().querySelector('#board-next') && guard < 60) {
      guard += 1;
      const opt = app().querySelector('#board-zone .opt');
      if (opt) clickEl(opt);
      const inp = app().querySelector('#board-in');
      if (inp) { inp.value = '1'; inp.dispatchEvent(new window.Event('input')); }
      clickEl(app().querySelector('#board-next'));
      await wait(12);
    }
    const head = app().querySelector('#view').textContent.replace(/\s+/g, ' ');
    A(/\d+ \/ \d+/.test(head), `${subject}: a half paper runs to a marked result (${head.slice(0, 40)}… )`);
    A(/marks/i.test(head), `${subject}: the result is in board marks`);
    A(app().querySelectorAll('#board-clock').length === 0, `${subject}: the clock stops at submission`);
  }
}

log('\n--- a sitting is remembered ---');
{
  const { examHistory } = await import('../src/views/exam.js');
  const chemHist = examHistory('chem');
  A(Array.isArray(chemHist), 'sitting history is readable');
  if (chemHist.length) {
    const h = chemHist[0];
    A(typeof h.got === 'number' && typeof h.max === 'number' && typeof h.pct === 'number', 'a sitting stores its mark, total and percentage');
    A(typeof h.at === 'number', 'and when it happened');
  }
  clickEl([...app().querySelectorAll('[data-subj="math"]')][0]);
  await wait();
  const b = [...app().querySelectorAll('.navrow [data-nav]')].find((n) => n.dataset.nav === 'math-board');
  clickEl(b);
  await wait();
  A(/best sitting/i.test(app().querySelector('#view').textContent), 'the setup screen shows your best sitting');
}

log('\n--- internal choice: the board offers two questions, you sit one ---');
{
  const paper = E.buildExam('chem', { seed: 21, bank: BANK });
  const choices = paper.slots.filter((x) => x.choose);
  A(choices.length === 3, `three internal choices, one in each of sections B, C and D (${choices.length})`);
  A(choices.every((x) => x.alt && x.alt.id !== x.q.id), 'every choice slot carries a real, different alternative');
  A(choices.every((x) => x.alt.q && x.alt.q.length > 8), 'the alternative has its own question text, not a placeholder');

  // in the browser: open the first choice slot, switch to the alternative, and
  // check the question on screen is the alternative — then that the swap clears
  // a stale answer so marks are never credited to the wrong question
  // this block is about the chemistry paper, so get back to chemistry first
  const chemPill = [...app().querySelectorAll('[data-subj="chem"]')][0];
  if (chemPill) { clickEl(chemPill); await wait(40); }
  const nav = [...app().querySelectorAll('.navrow [data-nav]')].find((n) => n.dataset.nav === 'board');
  if (nav) {
    clickEl(nav);
    await wait();
    clickEl(app().querySelector('[data-board="untimed"]'));
    await wait();
    const target = choices[0].n - 1;               // index in the navigator
    clickEl(app().querySelector(`[data-goto="${target}"]`));
    await wait(40);
    A(/internal choice/.test(app().querySelector('#view').textContent), 'the paper flags the slot as an internal choice (' + app().querySelector('#view').textContent.replace(/\s+/g, ' ').slice(0, 120) + ')');
    // the app builds its own paper from its own seed, so compare the screen to
    // itself: the alternative must differ from the question it replaces
    const firstText = app().querySelector('.qtext').textContent.trim();
    A(firstText.length > 8, `the set question is on screen (${firstText.slice(0, 44)}…)`);
    const altBtn = [...app().querySelectorAll('[data-either="1"]')][0];
    A(!!altBtn, 'the choice slot offers the alternative');
    const altPreview = app().querySelector('#view').textContent;
    A(/Alternative:/.test(altPreview), 'the alternative question is readable before you commit to it');
    // answer something first, so we can prove the swap clears it
    const opt = app().querySelectorAll('#board-zone .opt')[0];
    if (opt) clickEl(opt);
    const inp = app().querySelector('#board-in');
    if (inp) { inp.value = 'something'; inp.dispatchEvent(new window.Event('input')); }
    clickEl(altBtn);
    await wait(40);
    const secondText = app().querySelector('.qtext').textContent.trim();
    A(secondText !== firstText, `switching shows a different question (${secondText.slice(0, 44)}…)`);
    A(/alternative selected/.test(app().querySelector('#view').textContent), 'the paper says which one is being sat');
    const cleared = app().querySelector('#board-zone .opt.sel') === null
      && (!app().querySelector('#board-in') || app().querySelector('#board-in').value === '');
    A(cleared, 'swapping clears the answer, so nothing is marked against the wrong question');
    clickEl([...app().querySelectorAll('[data-either="0"]')][0]);
    await wait(40);
    A(app().querySelector('.qtext').textContent.trim() === firstText, 'and it can be swapped back to the original');
    // leave the paper clean for the next section of the suite
    clickEl(app().querySelector('#board-quit'));
    await wait();
  }
}

log('\n--- a dropped mark names the right question, even on an internal choice ---');
{
  const paper = E.buildExam('chem', { seed: 21, bank: BANK });
  const choice = paper.slots.find((x) => x.choose);
  // sit the alternative, and get it wrong: the loss must name the alternative
  const review = paper.slots.map((x) => (x === choice
    ? { n: x.n, ok: false, partial: false, note: 'wrong', q: x.alt }
    : { n: x.n, ok: true, partial: false }));
  const score = E.scoreExam(paper, review);
  const loss = score.losses.find((l) => l.n === choice.n);
  A(!!loss, 'the wrong answer is recorded as a loss');
  A(loss.q.id === choice.alt.id, 'the loss names the alternative that was attempted, not the question that was skipped');
  A(loss.topic === choice.alt.t, 'and the topic is the alternative\'s topic, so drilling opens the right chapter');
  A(score.got === 70 - choice.marks, `the paper scores exactly ${choice.marks} short (${score.got}/70)`);
}

log('\n--- the ratchet actually turns: drill a gap six times and watch it close ---');
{
  // simulate what the screen does: build the gap list, answer everything right,
  // record it in the same ledger the app uses, and repeat.
  let ledger = {};
  const claims = [];
  for (let round = 1; round <= 6; round += 1) {
    const ids = gapQuestions(BANK, ledger, 12);
    A(ids.length === 12, `round ${round}: twelve questions drawn`);
    A(ids.every((q) => {
      const r = ledger[q.id];
      return !r || !(r.right >= 2 && (r.streak || 0) >= 2);
    }), `round ${round}: no already-proven question is served again`);
    for (const q of ids) {
      const prev = ledger[q.id] || { seen: 0, right: 0, wrong: 0, streak: 0 };
      ledger[q.id] = { ...prev, seen: prev.seen + 1, right: prev.right + 1, wrong: 0, streak: prev.streak + 1 };
    }
    const r = readiness(BANK, ledger);
    claims.push(r.secured);
  }
  // "proven" means right twice, so a question drawn fresh in one round is
  // confirmed in the next: the count holds, then climbs, and never falls.
  A(claims.every((c, i) => i === 0 || c >= claims[i - 1]), `the proven count never falls: ${claims.join(' → ')}`);
  A(claims[1] === 12 && claims[3] === 24 && claims[5] === 36, `two rounds of twelve prove twelve questions (${claims.join(' → ')})`);
  const marks = Math.round((claims[5] / BANK.length) * 70);
  A(marks === 5, `thirty-six proven questions are worth about ${marks} of the 70 board marks — the number on the screen, not a slogan`);
}

log(`\n=== errors: ${errors.length} ===`);
if (errors.length) { errors.forEach((e) => log('  · ' + e)); process.exit(1); }
log('BOARD PAPERS OK — five blueprints, board marks, and a gap list that only moves one way');
