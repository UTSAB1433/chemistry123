// ============ English 1 and English 2 subject descriptors ============
import { makePractice } from '../../engine/practice.js';
import { registerStore } from '../../engine/subjectstore.js';
import { ENG1_QUESTIONS, ENG2_QUESTIONS } from '../../data/english/bank.js';
import { ENG1_UNITS, ENG2_UNITS } from '../../data/english/units.js';
import { STORY_IDEAS, GENRES } from '../../data/english/story-ideas.js';
import { esc } from '../components.js';
import { defsFor } from '../../engine/gen.js';
import { patternsOfGenerator } from '../../engine/patterns.js';

export const eng1 = registerStore('eng1', makePractice('eng1100.v1', () => ({
  questions: ENG1_QUESTIONS, formulas: [], units: ENG1_UNITS,
})));
export const eng2 = registerStore('eng2', makePractice('eng2100.v1', () => ({
  questions: ENG2_QUESTIONS, formulas: [], units: ENG2_UNITS,
})));

export const eng1Subject = {
  id: 'eng1',
  name: 'English 1',
  accent: '#ec4899',
  kicker: 'English Paper 1 · Language · ISC',
  units: ENG1_UNITS,
  questions: ENG1_QUESTIONS,
  formulas: [],
  groups: {},
  store: eng1,
  sheet: null,
  drills: false,
  endless: true,
  blurb: `${ENG1_QUESTIONS.length} questions on grammar, comprehension, every writing format the paper can ask for, and precis — plus a library of ${STORY_IDEAS.length} story ideas you can read before the paper. Every written answer is marked on the ideas it contains, not on words it happens to share.`,
  extraTabs: [{ to: 'eng1-stories', label: `Story ideas (${STORY_IDEAS.length})` }, { to: 'eng1-mistakes', label: 'Mistakes' }],
};

/* The MCQ block and the one-mark reasons are served from generators, so the
   paper's real depth is a format count, not a question count. It is computed
   once — the number must not move, and it must not be retyped by hand. */
let eng2Shape = null;
function eng2Counts() {
  if (eng2Shape) return eng2Shape;
  const P = patternsOfGenerator;
  let mcq = 0, two = 0, reason = 0;
  for (const d of defsFor('eng2')) {
    const s = P(d);
    const n = s ? s.patterns.length : 0;
    if (d.kind === 'mcq') mcq += n;
    else if (d.reason) reason += n;
    else if (d.marks === 2) two += n;
  }
  eng2Shape = { mcq, two, reason };
  return eng2Shape;
}

export const eng2Subject = {
  id: 'eng2',
  name: 'English 2',
  accent: '#14b8a6',
  kicker: 'English Paper 2 · Literature · ISC',
  units: ENG2_UNITS,
  questions: ENG2_QUESTIONS,
  formulas: [],
  groups: {},
  store: eng2,
  sheet: null,
  drills: false,
  endless: true,
  blurb: (() => {
    const c = eng2Counts();
    return `${ENG2_QUESTIONS.length} written questions plus ${c.mcq.toLocaleString('en-IN')} MCQ formats, ${c.two.toLocaleString('en-IN')} two-mark questions and ${c.reason.toLocaleString('en-IN')} “complete the sentence and give the reason” questions, across Macbeth (Acts III–V), the five Prism stories and the five Rhapsody poems. The MCQ block and the one-mark reasons are what Section A actually asks; every one is drawn from a checked fact about the text, with its own explanation. Section B keeps the model paragraphs — claim, evidence, effect — with the quotations a marker expects.`;
  })(),
  extraTabs: [{ to: 'eng2-mistakes', label: 'Mistakes' }],
};

/* ---------------- the story-idea library screen ---------------- */
export function storyLibrary(filter = '') {
  const list = filter ? STORY_IDEAS.filter((s) => s.genre === filter) : STORY_IDEAS;
  return `
    <div class="subj-hero" style="--acc:#ec4899;padding:20px 24px">
      <div class="sh-l">
        <span class="sh-kicker">English Paper 1 · Story-writing library</span>
        <h2 style="margin:6px 0 6px;font-size:26px">${STORY_IDEAS.length} story ideas</h2>
        <p>Read three before an exam and you will never face a blank page. Each one gives you a situation,
        a character who wants something, the turn, and the line to aim for at the end. Borrow the structure,
        write your own people.</p>
      </div>
    </div>
    <div class="row" style="margin:6px 0 18px;flex-wrap:wrap;gap:6px">
      <button class="subj-pill ${filter ? '' : 'on'}" data-story-genre="" style="--acc:#ec4899">All</button>
      ${GENRES.map((g) => `<button class="subj-pill ${filter === g ? 'on' : ''}" data-story-genre="${esc(g)}" style="--acc:#ec4899">${esc(g)}</button>`).join('')}
    </div>
    <div class="grid g2">
      ${list.map((s) => `<div class="card" style="padding:16px">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <b style="font-size:14.5px">${esc(s.title)}</b>
          <span class="chip">${esc(s.genre)}</span>
        </div>
        <div style="font-size:13.4px;line-height:1.62"><b>The situation.</b> ${esc(s.spark)}</div>
        <div style="font-size:13.4px;line-height:1.62;margin-top:6px"><b>What the character wants.</b> ${esc(s.want)}</div>
        <div style="font-size:13.4px;line-height:1.62;margin-top:6px"><b>The turn.</b> ${esc(s.turn)}</div>
        <div style="font-size:13.4px;line-height:1.62;margin-top:6px;color:var(--muted)"><b>The last line to aim for.</b> ${esc(s.ending)}</div>
        <div class="tiny" style="margin-top:8px;line-height:1.55">Theme: ${esc(s.theme)}</div>
      </div>`).join('')}
    </div>`;
}
