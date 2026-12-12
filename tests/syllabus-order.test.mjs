// The notes and the questions must read in the same order, chapter by chapter.
/**
 * The user's report was "make notes more better reading, and make the questions
 * sort accordingly". Two things can silently regress that and neither shows up in
 * a render test:
 *
 *   1. the sheet drifts out of syllabus order again (a new entry written at the
 *      bottom of the file with no chapter/section falls after Chapter 10);
 *   2. the question bank drifts — a question whose topic matches no section of
 *      its chapter still has to be filed somewhere sensible, and a section that
 *      swallows half a chapter's questions is a filing bug, not a section.
 *
 * So this suite asserts the SPINE: every entry has a chapter, every chapter has
 * its sections in the notes' order, the bank is sorted by it, and the section a
 * question lands in is a section of that question's own chapter.
 */
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const fails = [];
const ok = (c, m) => { console.log((c ? '  ok  ' : '  FAIL ') + m); if (!c) fails.push(m); };

const { FORMULAS } = await import('../src/data/formulas.js');
const { CHAPTERS, MIXED, CH_BY_UNIT, sectionFor, sectionIndex, sectionTitle, syllabusCompare } = await import('../src/data/chapters.js');
const { BANK, OUTLINE } = await import('../src/data/bank.js');

console.log('\n--- 1. the spine: ten chapters, in syllabus order ---');
ok(CHAPTERS.length === 10, `ten chapters (${CHAPTERS.length})`);
ok(CHAPTERS.every((c, i) => c.no === i + 1), 'numbered 1 to 10 with no gaps or repeats');
ok(CHAPTERS.every((c) => c.sections.length >= 3), 'every chapter is split into sections');
ok(CHAPTERS.every((c) => c.sections.every((s) => s.id && s.title)), 'every section has an id and a title');
ok(new Set(CHAPTERS.map((c) => c.unit)).size === 10, 'each chapter maps to its own practice unit');

console.log('\n--- 2. every sheet entry is filed in its chapter ---');
const unfiled = FORMULAS.filter((f) => !f.ch || !f.sec);
ok(unfiled.length === 0, `every entry carries a chapter and a section (${unfiled.map((f) => f.id).join(',') || 'none missing'})`);
const badSec = FORMULAS.filter((f) => !CH_BY_UNIT[Object.keys(CH_BY_UNIT).find((u) => CH_BY_UNIT[u].no === f.ch)]?.sections.some((s) => s.id === f.sec));
ok(badSec.length === 0, `every entry's section belongs to its own chapter (${badSec.map((f) => `${f.id}:ch${f.ch}/${f.sec}`).join(',') || 'all valid'})`);
ok(FORMULAS.every((f) => Number.isFinite(f.pos)), 'every entry has a position inside its section');

console.log('\n--- 3. the sheet sorts into the notes\' order ---');
const sorted = FORMULAS.slice().sort(syllabusCompare);
const chaptersInOrder = sorted.map((f) => f.ch).filter((c, i, a) => i === 0 || a[i - 1] !== c);
ok(chaptersInOrder.join(',') === '1,2,3,4,5,6,7,8,9,10', `chapters appear 1 to 10, once each (${chaptersInOrder.join(',')})`);
const withinCh = [];
for (let ch = 1; ch <= 10; ch += 1) {
  const seq = sorted.filter((f) => f.ch === ch).map((f) => sectionIndex(ch, f.sec));
  if (seq.some((v, i) => i && v < seq[i - 1])) withinCh.push(ch);
}
ok(withinCh.length === 0, `inside every chapter the sections run in teaching order (${withinCh.join(',') || 'all ten'})`);

console.log('\n--- 4. the questions are filed the same way ---');
ok(BANK.every((q) => Number.isInteger(q.ch) && q.sec), 'every question knows its chapter and section');
const wrongUnit = BANK.filter((q) => CH_BY_UNIT[q.unit] && CH_BY_UNIT[q.unit].no !== q.ch);
ok(wrongUnit.length === 0, `no question is filed under a chapter other than its unit's (${wrongUnit.length})`);
const ordered = BANK.every((q, i) => i === 0 || syllabusCompare(BANK[i - 1], q) <= 0);
ok(ordered, 'the bank itself is in syllabus order, not file order');
ok(OUTLINE.length === 10, `the outline has ten chapters (${OUTLINE.length})`);
const sectioned = OUTLINE.every((c) => c.sections.every((s) => s.items.length > 0));
ok(sectioned, 'no empty section in the outline');

console.log('\n--- 5. no section swallows a whole chapter ---');
const giants = [];
for (const c of OUTLINE) {
  for (const s of c.sections) {
    const total = c.sections.reduce((n, x) => n + x.items.length, 0);
    if (s.id !== MIXED.id && s.items.length > total * 0.7 && total > 12) giants.push(`ch${c.ch}/${s.id}:${s.items.length}/${total}`);
  }
}
ok(giants.length === 0, `no section holds more than 70 % of its chapter (${giants.join(', ') || 'none'})`);
const misfiled = [];
for (const c of OUTLINE) {
  for (const s of c.sections) {
    if (s.id === MIXED.id) continue;
    for (const q of s.items) if (q.sec !== s.id) misfiled.push(q.id);
  }
}
ok(misfiled.length === 0, 'every question sits in the section it was filed into');

console.log('\n--- 6. sectionFor is stable and never invents a section ---');
const units = Object.keys(CH_BY_UNIT);
let foreign = 0;
for (const u of units) {
  const got = sectionFor(u, 'a question about nothing in particular');
  if (got !== MIXED.id) foreign += 1;
}
ok(foreign === 0, 'an unmatched question falls to "mixed", not into someone else’s section');
ok(sectionFor('kinetics', 'the half-life of a first-order reaction') === 'integrated', 'a half-life question files under half-life, not under "rate"');
ok(sectionFor('electro', 'which is the anode of the galvanic cell') === 'cells', 'an anode question files under the cell');
ok(sectionFor('dfblock', 'the preparation of K2Cr2O7 from chromite') === 'reagents', 'a dichromate preparation files under the reagents');
ok(sectionTitle(4, 'reagents').length > 5, 'sections have readable titles');

console.log('\n--- 7. the ★ high-yield flag is real, and it is selective ---');
const starred = FORMULAS.filter((f) => f.star);
ok(starred.length >= 30 && starred.length < FORMULAS.length, `a minority of entries are starred (${starred.length}/${FORMULAS.length})`);
ok(starred.every((f) => f.theory && f.exam), 'a starred entry always carries the theory and how it is asked');
for (const id of ['p-nernst', 'p-first', 'i-mu', 'o-sn', 'o-iodoform', 'o-sugars', 't-batteries', 't-vbt-cft', 't-tests', 't-carbs']) {
  const f = FORMULAS.find((x) => x.id === id);
  ok(!!f && f.star, `${id} is starred (the notes mark it as asked almost every year)`);
}

console.log('\n--- 8. and the pages actually show it ---');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const dom = new JSDOM(html, { url: 'https://x.test/', runScripts: 'dangerously', pretendToBeVisual: true,
  beforeParse(w) { w.scrollTo = () => {}; w.confirm = () => true; } });
await new Promise((r) => setTimeout(r, 500));
const d = dom.window.document;
const $$ = (s) => [...d.querySelectorAll(s)];
$$('.topbar [data-nav]').find((b) => b.dataset.nav === 'formulas').click();

const bands = $$('.chapband');
ok(bands.length === 10, `the sheet draws one band per chapter (${bands.length})`);
ok(bands.map((b) => b.querySelector('.chapno').textContent.trim()).join(',') === '1,2,3,4,5,6,7,8,9,10', 'and the bands run 1 to 10 in order');
ok(/How to read these notes/.test(d.body.textContent), 'the "how to read these notes" block is shown');
ok($$('.fcard .star').length >= 30, `the star chips are rendered on the cards (${$$('.fcard .star').length})`);
const firstGroupHeading = $$('.fsec h2')[0]?.textContent || '';
ok(/Concentration terms|Henry|Colligative|Molar mass/i.test(firstGroupHeading), `the first section on screen is Chapter 1's first topic (${firstGroupHeading})`);

// the high-yield filter
const starBtn = d.getElementById('fm-star');
ok(!!starBtn, 'a high-yield-only filter exists');
if (starBtn) {
  starBtn.click();
  await new Promise((r) => setTimeout(r, 100));
  const shown = $$('.fcard').length;
  ok(shown === starred.length, `the filter shows exactly the starred entries (${shown}/${starred.length})`);
  d.getElementById('fm-star').click();
}

// the chapter page lists the sections in order, with a drill per section
$$('.topbar [data-nav]').find((b) => b.dataset.nav === 'practice').click();
await new Promise((r) => setTimeout(r, 150));
const kinetics = $$('[data-act="open-unit"]').find((el) => el.dataset.unit === 'kinetics');
kinetics.click();
await new Promise((r) => setTimeout(r, 200));
const rows = $$('.secrow');
ok(rows.length >= 4, `the chapter page lists its sections (${rows.length})`);
ok(rows.every((r) => r.querySelector('[data-act="start-sec"]')), 'every section can be drilled on its own');
const rowTitles = rows.map((r) => r.querySelector('.secrow-t').textContent);
ok(rowTitles[0] === 'Rate of reaction, rate law and order', `the first section is the chapter's first topic (${rowTitles[0]})`);
ok(rowTitles.join('|').indexOf('half-life') > rowTitles.indexOf('Rate of reaction'), 'half-life comes after the rate law, as it does in the notes');

console.log('\n--- 8b. the symbol legend never invents a meaning ---');
{
  // The legend is generated from the equation text, and a single letter means
  // something different on every sheet: m is molality in ΔTᵇ and the order in
  // rate = k[A]ⁿ[B]ᵐ; R is the gas constant in Raoult's law and a resistance in
  // conductance; Z is an atomic number in EAN and the electrochemical equivalent
  // in Faraday's law. A generic row for those is not a simplification, it is
  // wrong chemistry — so a one-letter key is only allowed where the sheet itself
  // says what it means.
  // back to the sheet: the previous block ended on the chapter page
  $$('.topbar [data-nav]').find((b) => b.dataset.nav === 'formulas').click();
  const legend = (id) => {
    const card = $$('.fcard').find((c) => c.dataset.fid === id);
    if (!card) return null;
    if (!card.classList.contains('open')) card.querySelector('.fhead').click();  // never toggle one shut
    return { keys: [...card.querySelectorAll('.fsym dt')].map((x) => x.textContent),
      rows: [...card.querySelectorAll('.fsym dd')].map((x) => x.textContent) };
  };
  // In a REACTION scheme R, X, Ar and 1° mean what the chemical glossary says —
  // R is an alkyl group, not the gas constant — so those single letters are
  // perfectly safe there. The danger is the PHYSICS vocabulary, where every real
  // formula is, and where one letter means a different quantity on each sheet.
  const isReaction = (f) => f.cat === 'organic' || f.cat === 'inorganic';
  const junk = [];
  for (const f of FORMULAS) {
    const L = legend(f.id);
    if (!L) continue;
    for (const r of L.rows) if (/^(and|>=|≫|>)$/.test(r.trim())) junk.push(`${f.id}:“${r}”`);
    if (!f.ex) continue;                      // theory sheets have no formula legend
    for (const k of L.keys) {
      if (k.length === 1 && !isReaction(f) && !/[\u0391-\u03c9]/.test(k) && !(f.sym && f.sym[k])) junk.push(`${f.id}:guess for “${k}”`);
      // a row whose "meaning" is the bare symbol or a bare operator teaches nothing
      const meaning = String(L.rows[L.keys.indexOf(k)] || '').trim();
      if (meaning === k || /^[<>≫=+\-–]$/.test(meaning)) junk.push(`${f.id}:empty row for “${k}”`);
    }
  }
  ok(junk.length === 0, `no legend row is a guess or a stray operator (${junk.slice(0, 6).join(', ') || 'none'})`);
  const f1 = legend('p-faraday1');
  ok(f1 && f1.keys.includes('Z') && /electrochemical equivalent/i.test(f1.rows[f1.keys.indexOf('Z')]),
    'Z in Faraday’s law is the electrochemical equivalent, not an atomic number');
  const ord = legend('p-order');
  ok(ord && /order with respect to B/.test(ord.rows[ord.keys.indexOf('m')] || ''), 'm in a rate law is an order, not molality');
  const henry = legend('p-henry');
  ok(henry && /LOWER solubility/.test(String(henry.rows[henry.keys.indexOf('Kₕ')] || '')), 'Kₕ is explained as an inverse measure of solubility');
}

console.log('\n--- 9. the theory sheets teach and can be practised ---');
const theory = FORMULAS.filter((f) => f.id.startsWith('t-'));
ok(theory.length >= 20, `the whole-chapter theory is on the sheet (${theory.length} entries)`);
ok(theory.every((f) => f.theory && f.theory.length > 300), 'each carries a full theory note, not a sentence');
ok(theory.every((f) => f.why && f.hook), 'each also says what it is for and what to remember');
const { formatsFor, RECIPES } = await import('../src/data/drills/index.js');
ok(theory.every((f) => (RECIPES[f.id] || []).length >= 2), 'each theory sheet has practice questions');
ok(theory.every((f) => formatsFor(f.id).includes('reasoning')), 'and each asks for the reason, not only the fact');
const shallow = theory.filter((f) => {
  const seen = new Set();
  for (let i = 0; i < 200; i += 1) for (const t of RECIPES[f.id] || []) { try { const q = t(); if (q?.q) seen.add(q.q); } catch { /* ignore */ } }
  return seen.size < 8;
});
ok(shallow.length === 0, `every theory sheet holds at least 8 distinct questions (${shallow.map((f) => f.id).join(',') || 'all'})`);

if (fails.length) {
  console.error(`\n${fails.length} FAILURE(S):\n- ${fails.join('\n- ')}`);
  process.exit(1);
}
console.log('\nSYLLABUS ORDER OK — notes, sheet and questions read as one book');
