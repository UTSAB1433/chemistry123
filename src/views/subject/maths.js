// ============ Mathematics subject descriptor + wiring ============
import { makePractice, makeSheet } from '../../engine/practice.js';
import { registerStore } from '../../engine/subjectstore.js';
import { MATH_QUESTIONS } from '../../data/maths/bank.js';
import { MATH_UNITS } from '../../data/maths/units.js';
import { MATH_FORMULAS } from '../../data/maths/formulas.js';
import { MATH_GROUPS, MATH_UNIT_GROUPS, mathUnitOf } from '../../data/maths/units.js';
import { drawMath } from '../../data/maths/recipes.js';
import { exercisesForUnit, snDeyForUnit, caseStudiesForUnit } from '../../data/maths/exercises.js';
import { solvedForUnit } from '../../data/maths/solved/index.js';
import { esc } from '../components.js';

export const math = registerStore('math', makePractice('math100.v1', () => ({
  questions: MATH_QUESTIONS, formulas: MATH_FORMULAS, units: MATH_UNITS,
})));

export const mathSheet = makeSheet('math100.formulas.v1');


/**
 * The book's own exercise list for one chapter, plus S.N. Dey's chapters that
 * cover the same ground. This is an index, not a copy: each row opens the
 * exercise on the site that publishes it.
 */
function exerciseIndexHtml(unitId) {
  const ml = exercisesForUnit(unitId);
  const sn = snDeyForUnit(unitId);
  const cases = caseStudiesForUnit(unitId);
  if (!ml.length && !sn.length) return '';

  const mlTotal = ml.reduce((a, e) => a + e.count, 0);
  const rows = ml.map((block) => {
    const label = block.section === 'c' ? 'Section C' : `Section ${block.section.toUpperCase()}`;
    return `
      <div style="margin-bottom:14px">
        <div class="tiny" style="margin-bottom:7px">
          <b>${esc(label)} · Chapter ${block.bookChapter}</b>${block.note ? ` · ${esc(block.note)}` : ''}
        </div>
        <div class="row" style="gap:7px;flex-wrap:wrap">
          ${block.exercises.map((ex) => `<a class="btn ghost" style="padding:5px 11px;font-size:11.5px;text-decoration:none"
             href="${esc(ex.url)}" target="_blank" rel="noopener noreferrer">${esc(ex.key)}</a>`).join('')}
        </div>
      </div>`;
  }).join('');

  const caseRows = cases.length ? `
    <div class="tiny" style="margin:18px 0 8px"><b>Case-study questions</b> — the book's applied sets over this material</div>
    <div class="row" style="gap:7px;flex-wrap:wrap">
      ${cases.map((c) => `<a class="btn ghost" style="padding:5px 11px;font-size:11.5px;text-decoration:none"
         href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.key)}</a>`).join('')}
    </div>` : '';

  const snRows = sn.length ? `
    <div class="tiny" style="margin:18px 0 8px">
      <b>S.N. Dey</b> — the same ground in the West Bengal book, in English
    </div>
    <div class="row" style="gap:7px;flex-wrap:wrap">
      ${sn.map((c) => c.url
        ? `<a class="btn ghost" style="padding:5px 11px;font-size:11.5px;text-decoration:none"
             href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.title)}</a>`
        : `<span class="chip" title="This chapter is in the book; the site does not publish a standalone page for it.">${esc(c.title)}</span>`).join('')}
    </div>` : '';

  return `
    <h2 style="margin-top:30px">Exercises in this chapter</h2>
    <div class="card" style="padding:16px 18px">
      <div class="tiny" style="margin-bottom:14px">
        ${mlTotal} exercise${mlTotal === 1 ? '' : 's'} in M.L. Aggarwal${sn.length ? ` · ${sn.length} S.N. Dey chapter${sn.length === 1 ? '' : 's'}` : ''}
      </div>
      ${rows}${caseRows}${snRows}
    </div>`;
}


/** solved questions written out in full — the part that is ours, not a link */
function solvedHtml(unitId) {
  const list = solvedForUnit(unitId);
  if (!list.length) return '';
  return `
    <h2 style="margin-top:30px">Worked solutions</h2>
    <div class="tiny" style="margin-bottom:12px">${list.length} question${list.length === 1 ? '' : 's'} worked out in full, with the reasoning that earns the marks.</div>
    ${list.map((s2) => `
      <details class="card" style="padding:14px 18px;margin-bottom:10px">
        <summary style="cursor:pointer;font-weight:600;font-size:13.5px">
          <span class="chip" style="margin-right:8px">${esc(s2.ex)}</span>${esc(s2.q)}
        </summary>
        <ol style="margin:14px 0 0;padding-left:20px;font-size:13px;line-height:1.75">
          ${s2.steps.map((st) => `<li style="margin-bottom:7px">${esc(st)}</li>`).join('')}
        </ol>
        <div class="resultbar" style="margin-top:14px;padding:10px 14px">
          <div class="rb-body"><div class="rb-head">Answer</div><div class="rb-note">${esc(s2.ans)}</div></div>
        </div>
        <div class="tiny" style="margin-top:10px">${esc(s2.why)}</div>
      </details>`).join('')}`;
}

export const mathSubject = {
  id: 'math',
  name: 'Mathematics',
  accent: '#f59e0b',
  kicker: 'Mathematics · ISC Class 12 · M.L. Aggarwal',
  units: MATH_UNITS,
  questions: MATH_QUESTIONS,
  formulas: MATH_FORMULAS,
  groups: MATH_GROUPS,
  store: math,
  sheet: mathSheet,
  drills: true,
  endless: true,
  draw: drawMath,
  blurb: `${MATH_QUESTIONS.length} questions across ${MATH_UNITS.length} chapters, ${MATH_FORMULAS.length} formulas with traps and board-paper notes, and a generator that builds a fresh numerical on any formula. Expressions are graded by value, so (x+1)(x−1), x²−1 and -1+x^2 all count as the same answer.`,
  extraTabs: [{ to: 'math-mistakes', label: 'Mistakes' }],
  // the chapters are drawn under their real unit headings — Unit 1 Relations and
  // Functions, Unit 2 Algebra, Unit 3 Calculus, Unit 4 Probability — because
  // that is how the ISC / M.L. Aggarwal book presents the course
  unitGroups: MATH_UNIT_GROUPS.map((g) => ({ ...g, of: (u) => (mathUnitOf(u.id) || {}).id })),
  unitExtra: (id) => solvedHtml(id) + exerciseIndexHtml(id),
};
