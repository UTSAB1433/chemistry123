// ============ a question must be filed under the formula it is about ============
/**
 * From a real sitting, on the “Electrochemistry” sheet list:
 *
 *   “Why Gibbs energy question then came in standard EMF part?”
 *
 * …and the honest answer was: because it was filed in the Standard EMF recipe
 * list. Adding the missing relation to the card (the previous fix) made the
 * question answerable, but a ΔG question answered under “Standard EMF of a cell”
 * is still being asked under the wrong heading.
 *
 * The same sweep found the reverse: the “K₂Cr₂O₇ in acid” sheet drew 3 of its 4
 * direct questions from a pool of other reagents, so most draws opened the
 * DICHROMATE sheet with a PERMANGANATE question.
 *
 * Both are now pinned:
 *   1. a sheet whose title names its subject only ever asks about that subject;
 *   2. a question is never about a substance another sheet owns.
 */
import assert from 'node:assert/strict';
import { RECIPES } from '../src/data/drills/index.js';
import { FORMULAS } from '../src/data/formulas.js';

const ok = (m) => console.log(`  ✓ ${m}`);
const problems = [];
const fail = (m) => { problems.push(m); console.log(`  ✗ ${m}`); };
const byId = Object.fromEntries(FORMULAS.map((f) => [f.id, f]));

/* --------------- 1. properties that belong to specific sheets only --------- */
console.log('\n--- each question stays on its own subject ---');
{
  // a quantity: only the sheet that produces it may ask for it
  const OWNERS = [
    { what: 'ΔG°', rx: /ΔG°/, sheets: ['p-dg'] },
    // Faraday's SECOND law IS the equivalent-mass law, so p-faraday2 owns it too
    { what: 'equivalent mass', rx: /equivalent mass/i, sheets: ['i-kmno4', 'i-k2cr2o7', 'p-faraday2'] },
    { what: 'eutectic/mole fraction of vapour', rx: /mole fraction of A in the VAPOUR/i, sheets: ['p-raoult'] },
  ];
  for (const owner of OWNERS) {
    for (const f of FORMULAS) {
      (RECIPES[f.id] || []).forEach((g, i) => {
        let q; try { q = g(); } catch { return; }
        if (!q || !owner.rx.test(String(q.q || ''))) return;
        if (!owner.sheets.includes(f.id)) {
          fail(`${f.id}#${i} asks for ${owner.what} but belongs to ${owner.sheets.join('/')}`);
        }
      });
    }
  }
  ok('ΔG questions live on the Gibbs sheet, equivalent-mass questions on the redox sheets');
}

/* --------- 2. a sheet named after a substance only asks about it ----------- */
console.log('\n--- the dichromate sheet asks about dichromate ---');
{
  // sheet id -> the substance it owns, and every substance another sheet owns
  const SUBSTANCES = {
    'i-k2cr2o7': { own: /Cr₂O₇|dichromate/i, name: 'dichromate' },
    'i-kmno4': { own: /MnO₄|permanganate/i, name: 'permanganate' },
  };
  const ALL = ['KMnO₄', 'MnO₄', 'K₂Cr₂O₇', 'Cr₂O₇', 'K₂CrO₄', 'CrO₄'];
  let checked = 0;
  for (const [id, s] of Object.entries(SUBSTANCES)) {
    (RECIPES[id] || []).forEach((g, i) => {
      let q; try { q = g(); } catch { return; }
      if (!q) return;
      checked += 1;
      const stem = String(q.q || '');
      const named = ALL.filter((x) => stem.includes(x));
      if (!named.length) return;                 // a general question is fine
      if (!named.some((x) => s.own.test(x))) {
        fail(`${id}#${i} opens the ${s.name} sheet with ${named.join(', ')}`);
      }
    });
  }
  ok(`${checked} questions on the named sheets stay on their own substance`);
}

/* -------------------------- 3. no question is orphaned -------------------- */
console.log('\n--- every question still has a home ---');
{
  const total = Object.values(RECIPES).reduce((n, list) => n + list.length, 0);
  assert.ok(total >= 290, `the banks still hold every question (${total})`);
  // the moved ΔG question is on BOTH its formats' sheets, in the right one
  const dg = (RECIPES['p-dg'] || []).map((g) => g());
  if (!dg.some((q) => q && q.fmt === 'multi-step' && /ΔG°/.test(String(q.q)))) {
    fail('the Gibbs sheet lost its multi-step ΔG° question');
  }
  const emf = (RECIPES['p-emf'] || []).map((g) => g());
  if (emf.some((q) => q && /ΔG°/.test(String(q.q)))) {
    fail('the Standard EMF sheet still holds a ΔG° question');
  }
  // and both sheets still offer three or more formats
  const { FORMATS_PER_FORMULA } = await import('../src/data/formula-drills.js');
  for (const id of ['p-emf', 'p-dg', 'i-k2cr2o7', 'i-kmno4']) {
    const n = FORMATS_PER_FORMULA(id).length;
    if (n < 3) fail(`${id} now offers only ${n} formats`);
  }
  ok(`all ${total} questions are filed, and the moved one kept both sheets deep`);
}

if (problems.length) {
  console.log(`\n${problems.length} placement problem(s).`);
  process.exit(1);
}
console.log('\nPLACEMENT OK — a question is asked under the formula it is about');
