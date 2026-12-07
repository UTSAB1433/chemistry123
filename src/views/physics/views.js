// ============ Physics: store, descriptor and the drawing tools ============
import { PHY_UNITS } from '../../data/physics/units.js';
import { PHY_FORMULAS, PHY_GROUPS } from '../../data/physics/formulas.js';
import { PHY_QUESTIONS } from '../../data/physics/bank.js';
import { drawPhy } from '../../data/physics/recipes.js';
import { makePractice, makeSheet } from '../../engine/practice.js';
import { registerStore } from '../../engine/subjectstore.js';
import { toolBlock, mountTool, UNIT_TOOLS } from './tools.js';

export const phy = registerStore('phy', makePractice('phy100.v1', () => ({
  questions: PHY_QUESTIONS, formulas: PHY_FORMULAS, units: PHY_UNITS,
})));
export const phySheet = makeSheet('phy100.formulas.v1');

/* ------------------------------------------------------------------ descriptor */
/**
 * Physics now uses the same hub / practice / chapter / formula screens as the
 * other papers — one implementation, so a fix to a card fixes every subject.
 * Only what is genuinely physics-specific lives here: the drawing tools.
 */
export const phySubject = {
  id: 'phy',
  name: 'Physics',
  accent: '#0ea5e9',
  kicker: 'Physics · ISC & CBSE Class 12',
  units: PHY_UNITS,
  questions: PHY_QUESTIONS,
  formulas: PHY_FORMULAS,
  groups: PHY_GROUPS,
  store: phy,
  sheet: phySheet,
  drills: true,
  endless: true,
  draw: drawPhy,
  blurb: `${PHY_QUESTIONS.length} questions across ${PHY_UNITS.length} chapters, ${PHY_FORMULAS.length} formulas with what each one says, why it is true, the trap and the board-paper phrasing, live ray/field/circuit tools, and a generator that builds a fresh numerical every time you open a formula.`,
  extraTabs: [{ to: 'phy-tools', label: 'Interactive tools' }, { to: 'phy-mistakes', label: 'Mistakes' }],
  unitExtra: (unitId) => {
    const tools = UNIT_TOOLS[unitId] || [];
    if (!tools.length) return '';
    return `<h2 style="margin-top:26px">Try it — ${tools.length === 1 ? 'the tool' : 'the tools'} for this chapter</h2>
      ${tools.map((t) => toolBlock(t)).join('')}`;
  },
};

/* ------------------------------------------------------------------ tools page */
export function phyTools() {
  const ids = ['ray-bench', 'prism', 'tir', 'ydse', 'lcr', 'em', 'field', 'pn'];
  return `<h1 style="font-size:32px">Physics tools</h1>
    <p>Drag the sliders. Every reading recalculates from the formula, so you can see the relationship instead of
    memorising it — and you can predict before you drag.</p>
    ${ids.map((id) => toolBlock(id)).join('')}`;
}

/** mount every tool on the current page */
export function mountTools(rootEl) {
  if (!rootEl) return;
  rootEl.querySelectorAll('.tool[data-tool]').forEach((el) => mountTool(el));
}

export { toolBlock };
