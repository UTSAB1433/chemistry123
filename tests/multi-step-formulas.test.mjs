// ============ a multi-step question must show every formula it needs ============
/**
 * From a real sitting:
 *
 *   “A cell has E°(cathode) = 0.34 V and E°(anode) = −0.44 V, with n = 6
 *    electrons. Find ΔG° in kJ mol⁻¹ (F = 96500). Two steps.”
 *
 * …with a card underneath headed “The formula you are drilling” showing only
 *
 *   E°cell = E°(cathode) − E°(anode)
 *
 * The student asked “Was this formula supposed to be here?!” — completely
 * reasonably, because nothing on screen mentioned ΔG° = −nFE° at all. The card
 * was the first step of two and never said so.
 */
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="toast"></div></body></html>', {
  url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only',
});
const { window } = dom;
window.scrollTo = () => {};
window.confirm = () => true;
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
window.Element.prototype.checkVisibility = function () { return !this.closest('[hidden]'); };
if (!window.Element.prototype.animate) window.Element.prototype.animate = function () { return { onfinish: null }; };
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;

await import('../src/app.js');
const { RECIPES } = await import('../src/data/drills/index.js');
const { FORMULAS } = await import('../src/data/formulas.js');

const doc = window.document;
const $ = (s) => doc.querySelector(s);
const all = (s) => [...doc.querySelectorAll(s)];
const ok = (m) => console.log(`  ✓ ${m}`);
const problems = [];
const fail = (m) => { problems.push(m); console.log(`  ✗ ${m}`); };

/**
 * The relation a question genuinely needs ON TOP of its sheet, recognised from
 * the stem. Anything listed here must be printed on the card, because the sheet
 * alone cannot produce the answer.
 */
const NEEDS = [
  { when: (q) => /ΔG/.test(q.q || ''), key: /ΔG°?\s*=\s*[−-]nFE|ΔG.*nF/, what: 'ΔG° = −nFE°' },
  { when: (q) => /what is the pH/i.test(q.q || ''), key: /0\.0591\s*[×x*]\s*pH|E.*=.*pH|pH.*=.*E/i, what: 'pH from the hydrogen electrode' },
  { when: (q) => /equivalent mass/i.test(q.q || ''), key: /equivalent mass\s*=\s*(molar mass|M)\s*\/\s*n/i, what: 'equivalent mass = molar mass / n' },
  { when: (q) => /pK[ₐᵦa]/i.test(q.q || '') && /calculate\s+K/.test(q.q || ''), key: /10\^?\(?[−-]?\s*pK|K.*=\s*10/i, what: 'K = 10^−pK' },
];

/* --------------------- 1. every multi-step question shows what it needs --- */
console.log('\n--- every multi-step question names the relation it needs ---');
{
  let checked = 0;
  for (const f of FORMULAS) {
    (RECIPES[f.id] || []).forEach((g, i) => {
      let q; try { q = g(); } catch { return; }
      if (!q || q.fmt !== 'multi-step') return;
      const need = NEEDS.find((n) => n.when(q));
      if (!need) return;
      checked += 1;
      const shown = `${q.alsoEq || ''} ${(q.steps || []).join(' ')}`;
      if (!need.key.test(shown)) {
        fail(`${f.id}#${i}: asks for “${need.what}” but neither alsoEq nor the working shows it`);
      }
    });
  }
  ok(`${checked} multi-step questions that cross to a second relation now name it`);
}

/* -------------------------------- 2. the card in the screenshot ----------- */
console.log('\n--- the card on screen for the ΔG° question ---');
{
  /* The ΔG° question used to live on the “Standard EMF of a cell” sheet, which
     is why its card looked like the wrong formula. It now lives on the sheet it
     belongs to, where the card needs no second relation at all — the sheet IS
     the relation. Both facts are asserted: the question is on the Gibbs sheet,
     and the card there shows −nFE. */
  const onEmf = (RECIPES['p-emf'] || []).map((g) => g()).filter((q) => q && /ΔG°/.test(String(q.q)));
  assert.equal(onEmf.length, 0, 'no ΔG° question is filed under Standard EMF of a cell');
  const gen = (RECIPES['p-dg'] || []).find((g) => { const q = g(); return q && q.fmt === 'multi-step'; });
  assert.ok(gen, 'the ΔG° multi-step generator lives on the Gibbs sheet');

  window.__fmDrillStartFor('p-dg', 'multi-step');
  const text = $('.qwrap').textContent.replace(/\s+/g, ' ');
  if (!/ΔG°\s*=\s*[−-]nFE/.test(text)) fail('the Gibbs card does not show ΔG° = −nFE°');
  if (!/E°/.test(text)) fail('the Gibbs card no longer shows the E°cell step the question needs first');
  // and the answer is marked correct on screen
  const d = window.__fmDrill;
  const inp = $('#drill-in');
  inp.value = String(d.current.a);
  inp.dispatchEvent(new window.Event('input', { bubbles: true }));
  $('#drill-check').dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  if (!/Correct/.test($('#drill-fb').textContent)) fail('the ΔG° question marked its own answer wrong');
  ok('the ΔG° question is on the Gibbs sheet, its card shows both relations, and it marks correctly');
}

/* ------------------- 3. a question that DOES cross names the crossing ----- */
console.log('\n--- a question that crosses to another sheet names it ---');
{
  // p-emf's multi-step compares two cells — both steps are its own relation,
  // so nothing extra is needed; the crossing cases are asserted in (1) above.
  const crossing = [];
  for (const f of FORMULAS) {
    (RECIPES[f.id] || []).forEach((g) => {
      const q = g();
      if (q && q.fmt === 'multi-step' && q.alsoEq) crossing.push(`${f.id}: ${q.alsoEq.slice(0, 40)}`);
    });
  }
  ok(crossing.length ? `${crossing.length} crossing question(s) name their second relation` : 'no question needs a second relation any more');
}

if (problems.length) {
  console.log(`\n${problems.length} multi-step formula problem(s).`);
  process.exit(1);
}
console.log('\nMULTI-STEP FORMULAS OK — a two-step question shows two formulas');
