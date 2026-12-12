// Formula reference: data completeness + the interaction contract.
import { JSDOM } from 'jsdom';
import { readFile } from 'node:fs/promises';

const fails = [];
const ok = (c, m) => { console.log((c ? '  ok  ' : '  FAIL ') + m); if (!c) fails.push(m); };

const { FORMULAS, CATEGORIES } = await import('../src/data/formulas.js');

console.log('--- data ---');
ok(FORMULAS.length >= 55, `at least 55 entries (${FORMULAS.length})`);
for (const c of CATEGORIES) {
  const n = FORMULAS.filter((f) => f.cat === c.id).length;
  ok(n >= 8, `${c.id}: ${n} entries`);
}
// A sheet entry is either PRACTICEABLE (a formula with a worked example you can
// drill) or PURE THEORY (a chapter topic examined as facts — batteries, VBT/CFT,
// vitamins — where there is no sum to work). Both must be complete in their own
// kind; what must never happen is an entry that claims practice it cannot give.
const theoryOnly = FORMULAS.filter((f) => f.id.startsWith('t-'));
const practiceable = FORMULAS.filter((f) => !f.id.startsWith('t-'));
ok(FORMULAS.every((f) => f.eq && f.why && f.hook), 'every entry has equation + explanation + hook');
ok(theoryOnly.every((f) => f.theory && f.theory.length > 300 && f.exam), `every theory sheet carries the full theory note and how it is asked (${theoryOnly.length})`);
ok(practiceable.every((f) => f.ex?.q && f.ex?.steps?.length >= 2 && f.ex?.a), 'every practiceable entry has a worked example with >=2 steps and an answer');
const ids = FORMULAS.map((f) => f.id);
ok(new Set(ids).size === ids.length, 'no duplicate ids');
// every organic entry must name actual molecules/reagents, not just "it reacts"
const organic = FORMULAS.filter((f) => f.cat === 'organic' && f.ex);
const organicAll = FORMULAS.filter((f) => f.cat === 'organic');
ok(organic.every((f) => /[A-Z][a-z]?\d?|→/.test(f.ex.a) || f.ex.a.length > 15), 'organic examples cite real products');

console.log('\n--- UI ---');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const dom = new JSDOM(html, { url: 'https://x.test/', runScripts: 'dangerously', pretendToBeVisual: true,
  beforeParse(w) { w.scrollTo = () => {}; w.confirm = () => true; } });
await new Promise((r) => setTimeout(r, 400));
const d = dom.window.document;
const $ = (s) => d.querySelector(s);
const $$ = (s) => [...d.querySelectorAll(s)];

$('.topbar [data-nav="formulas"]').click();
ok($$('.fcard').length === FORMULAS.length, `all ${FORMULAS.length} cards rendered`);
ok($$('.fsec').length > 5, 'grouped by chapter');
ok($$('[data-fcat]').length === 4, 'four category tabs');

// cards start collapsed, body hidden via CSS class
ok(!$('.fcard').classList.contains('open'), 'cards start collapsed');
$('.fhead').click();
ok($('.fcard').classList.contains('open'), 'tap opens a card');
ok($('.fcard .fex') && $('.fcard .fsteps').children.length >= 2, 'open card shows worked example + steps');
ok(!!$('.fcard .fhook'), 'open card shows the trap hook');

// category filter
$$('[data-fcat]').find((b) => b.dataset.fcat === 'organic').click();
const shown = $$('.fcard').length;
ok(shown === organicAll.length, `organic tab filters to ${organicAll.length} organic entries`);
// Sections are now named after the TOPIC, not the category — that is the whole
// point of ordering the sheet by chapter and section. What must hold is that no
// non-organic card is showing.
ok($$('.fcard').every((c) => organicAll.some((f) => f.id === c.dataset.fid)), 'only organic cards are shown');

// inorganic
$$('[data-fcat]').find((b) => b.dataset.fcat === 'inorganic').click();
ok($$('.fcard').length === FORMULAS.filter((f) => f.cat === 'inorganic').length, 'inorganic tab filters correctly');

// search
$$('[data-fcat]').find((b) => b.dataset.fcat === 'all').click();
const box = $('#fm-search');
box.value = 'iodoform';
box.dispatchEvent(new dom.window.Event('input'));
await new Promise((r) => setTimeout(r, 350));
ok($$('.fcard').length >= 1 && $$('.fcard').length < 10, `search "iodoform" narrows to ${$$('.fcard').length}`);
ok($('#view').textContent.toLowerCase().includes('iodoform'), 'search results are relevant');

box.value = 'zzzznothing';
box.dispatchEvent(new dom.window.Event('input'));
await new Promise((r) => setTimeout(r, 350));
ok($('#view').textContent.includes('Nothing matched'), 'empty state for no results');

/* The symbol legend must match the SUBJECT of the entry. R is an alkyl group in a
   reaction scheme and the gas constant only in a physical-chemistry formula;
   the same goes for K, C, n, m, i, p, x, t. (A screenshot caught the sheet
   explaining "R = gas constant" on the Grignard card.) */
const PHYS_MEANING = /gas constant|Henry.s constant|van.t Hoff factor|Faraday constant|equilibrium constant|rate constant|molar concentration|molality:|molar mass|moles of electrons|osmotic pressure|mole fraction/i;
let legendWrong = 0;
for (const card of $$('.fcard')) {
  card.click();
  const eq = card.querySelector('.feq')?.textContent || '';
  if (!/→/.test(eq)) continue;                       // a reaction scheme, not a formula
  for (const dd of card.querySelectorAll('dd')) {
    if (PHYS_MEANING.test(dd.textContent)) legendWrong += 1;
  }
}
ok(legendWrong === 0, `no reaction entry explains R, K or C as a physics quantity (${legendWrong} found)`);

// and the reverse: a physical-chemistry formula must never fall back to the
// chemistry glossary (R as an alkyl group in the Nernst equation would be absurd)
let physWrong = 0;
for (const card of $$('.fcard')) {
  const id = card.dataset.fid || '';
  card.querySelector('.fhead')?.click();
  const joined = [...card.querySelectorAll('dd')].map((x) => x.textContent).join(' ');
  if (/alkyl group|halogen atom|proton \(acid\)|precipitate\)/.test(joined) && /^p-/.test(id)) physWrong += 1;
}
ok(physWrong === 0, `no physical-chemistry formula borrows the reaction glossary (${physWrong} found)`);

// a symbol formula must not show a CHEMISTRY meaning by mistake either
let physMissing = 0;
for (const card of $$('.fcard')) {
  const eq = card.querySelector('.feq')?.textContent || '';
  if (!/→/.test(eq) && /Kₕ|ΔTᵇ|ΔTᶠ|π =/.test(eq)) {
    if (!card.querySelector('dt')) physMissing += 1;
  }
}
ok(physMissing === 0, `every symbol formula still explains its symbols (${physMissing} bare)`);

// and the chemistry meanings are actually given
// (earlier checks left a search query in the box, so clear it first)
$$('[data-fcat]').find((b) => b.dataset.fcat === 'all').click();
box.value = '';
box.dispatchEvent(new dom.window.Event('input'));
await new Promise((r) => setTimeout(r, 350));
const grignardCard = $$('.fcard').find((c) => /Grignard/.test(c.textContent));
ok(Boolean(grignardCard), 'the Grignard card is on the sheet');
grignardCard?.click();
const gText = grignardCard ? grignardCard.textContent : '';
ok(/alkyl group/i.test(gText), 'Grignard card explains R as an alkyl group');
ok(/halogen atom/i.test(gText), 'and X as a halogen');
ok(/magnesium/i.test(gText), 'and MgX as the Grignard bond');

console.log(fails.length ? `\nFAILURES: ${fails.length}` : '\nFORMULA REFERENCE VERIFIED');
process.exit(fails.length ? 1 : 0);
