// ============ a sheet must teach the theory its questions test ============
/**
 * Reported from the app:
 *
 *   “In some formulas, some questions are coming that are not being told under
 *    the formula section explanation part … formulas are not just only for
 *    formulas, but also for theories to remember.”
 *
 * Exactly right. A sheet could hold four question formats while its explanation
 * covered only the equation: you would be asked to ORDER four alkyl halides by
 * SN2 rate with nothing on the page stating which way that order runs, or to
 * explain the peroxide effect with the page never mentioning peroxide. The
 * questions were teaching theory the sheet never taught.
 *
 * This test holds the sheet to the standard the questions set:
 *   1. every sheet carries a theory note, not only an equation;
 *   2. every sheet that asks a COMPARISON question states the ranking;
 *   3. the note is real prose (a sentence that explains, not a label).
 */
import assert from 'node:assert/strict';

const { RECIPES } = await import('../src/data/drills/index.js');
const { FORMULAS } = await import('../src/data/formulas.js');

const ok = (m) => console.log(`  ✓ ${m}`);
const problems = [];
const fail = (m) => { problems.push(m); console.log(`  ✗ ${m}`); };

/* ------------------------------------------- 1. every sheet has the theory */
console.log('\n--- every sheet teaches theory, not only an equation ---');
{
  for (const f of FORMULAS) {
    if (!f.theory || typeof f.theory !== 'string') { fail(`${f.id} has no theory note`); continue; }
    const words = f.theory.trim().split(/\s+/).length;
    if (words < 25) fail(`${f.id}: the theory note is only ${words} words — that is a label, not an explanation`);
    if (!/[.!?]$/.test(f.theory.trim())) fail(`${f.id}: the theory note is not a finished sentence`);
  }
  ok(`${FORMULAS.length} sheets carry a written theory note`);
}

/* ------------------------------- 2. comparison questions state the ranking */
console.log('\n--- a comparison question has its ranking on the sheet ---');
{
  const COMPARE = /order these|which .*first|most easily|highest first|best first|fastest first|largest first/i;
  const RANKED = / > |\bfirst\b|\bmore\b.*\bthan\b|\bfalls?\b|\brises?\b|\bhigh(er|est)\b|\blower\b|\branked\b/i;
  let checked = 0;
  for (const f of FORMULAS) {
    const qs = (RECIPES[f.id] || []).map((g) => { try { return g(); } catch { return null; } }).filter(Boolean);
    const compares = qs.filter((q) => COMPARE.test(String(q.q || '')));
    if (!compares.length) continue;
    checked += 1;
    if (!RANKED.test(f.theory || '')) {
      fail(`${f.id} asks ${compares.length} comparison question(s) but never states the order`);
    }
  }
  ok(`${checked} sheets that ask “which wins” state the rule`);
}

/* ------------------------ 3. the concepts the questions actually test ------ */
console.log('\n--- the big cross-sheet concepts are explained where they are tested ---');
{
  // these are the ideas a student is marked on, per sheet family
  const MUST = [
    ['o-sn', /back side|SN2|SN1/i],
    ['o-markov', /peroxide|carbocation/i],
    ['o-wurtz', /tertiary|primary/i],
    ['o-dehydration', /3° > 2° > 1°|carbocation|Zaitsev|more substituted/i],
    ['o-lucas', /instant|5|tertiary/i],
    ['o-iodoform', /CH₃CO|methyl ketone/i],
    ['i-kmno4', /medium|acid|alkali/i],
    ['i-k2cr2o7', /six|6/i],
    ['i-spin-config', /colour|color|Δ₀/i],
    ['p-rate', /positive|sign/i],
    ['p-order', /experimental/i],
    ['p-first', /half-life/i],
  ];
  for (const [id, rx] of MUST) {
    const f = FORMULAS.find((x) => x.id === id);
    if (!f) { fail(`${id} is missing from the sheet`); continue; }
    const sheet = [f.why, f.theory || '', f.hook || '', f.trapLine || '', f.exam || ''].join(' ');
    if (!rx.test(sheet)) fail(`${id}: the concept its questions test is not in the explanation`);
  }
  ok(`${MUST.length} load-bearing concepts are explained on their own sheet`);
}

/* --------------------------------- 4. the theory is searchable ------------ */
console.log('\n--- the theory is findable from the search box ---');
{
  const search = (q) => FORMULAS.filter((f) =>
    [f.t, f.eq, f.group, f.why, f.theory || '', f.ex?.q, f.ex?.a, f.hook || ''].join(' ').toLowerCase().includes(q));
  for (const [q, id] of [['zaitsev', 'o-dehydration'], ['phosgene', 'o-chloroform'], ['carbocation', null], ['peroxide', 'o-markov']]) {
    const hits = search(q);
    if (!hits.length) fail(`searching “${q}” finds nothing`);
    else if (id && !hits.some((f) => f.id === id)) fail(`searching “${q}” does not find ${id}`);
  }
  ok('theory words find their sheet');
}

if (problems.length) {
  console.log(`\n${problems.length} theory problem(s).`);
  process.exit(1);
}
console.log('\nSHEET THEORY OK — every sheet teaches the theory its questions test');
