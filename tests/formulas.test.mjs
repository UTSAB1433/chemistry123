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
ok(FORMULAS.every((f) => f.eq && f.why && f.hook), 'every entry has equation + explanation + hook');
ok(FORMULAS.every((f) => f.ex?.q && f.ex?.steps?.length >= 2 && f.ex?.a), 'every entry has a worked example with >=2 steps and an answer');
const ids = FORMULAS.map((f) => f.id);
ok(new Set(ids).size === ids.length, 'no duplicate ids');
// every organic entry must name actual molecules/reagents, not just "it reacts"
const organic = FORMULAS.filter((f) => f.cat === 'organic');
ok(organic.every((f) => /[A-Z][a-z]?\d?|→|→/.test(f.ex.a) || f.ex.a.length > 15), 'organic examples cite real products');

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
ok(shown === organic.length, `organic tab filters to ${organic.length} organic entries`);
ok($$('.fsec').every((s) => s.textContent.includes('Organic')), 'only organic sections shown');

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

console.log(fails.length ? `\nFAILURES: ${fails.length}` : '\nFORMULA REFERENCE VERIFIED');
process.exit(fails.length ? 1 : 0);
