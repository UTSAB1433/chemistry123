// ============ the same molecule in another layout is right; a different one is not ============
// The phone report that started this round:
//   "C2H5CHO" typed for CH3MgBr + CH3COCl was marked ✅ Correct, because the old
//   grader compared the molecular formula only — and acetone and propanal are
//   BOTH C3H6O. A formula answer must therefore be judged on its structure.
import assert from 'node:assert/strict';
import { gradeText, molecularFormula, hydrogenProfile, sameFormula } from '../src/engine/textgrade.js';
import { drawFor } from '../src/data/drills/index.js';

const ok = (m) => console.log(`  ✓ ${m}`);

console.log('\n--- 1. acetone is not propanal ---');
const acetone = { a: 'CH₃COCH₃', steps: ['Product: CH₃COCH₃', 'an acid chloride gives a ketone'] };
assert(!gradeText(acetone, 'C2H5CHO').ok, 'C2H5CHO is NOT acetone');
assert(!gradeText(acetone, 'CH3CH2CHO').ok, 'propanal is not acetone');
assert(!gradeText(acetone, 'C3H6O').ok, 'the bare molecular formula is not the structure');
assert(gradeText(acetone, 'CH3COCH3').ok, 'the right formula still passes');
assert(gradeText(acetone, 'CH3-CO-CH3').ok, 'the same molecule with dashes passes');
assert(gradeText(acetone, 'CH3COCH3 ').ok, 'a trailing space passes');
assert(gradeText(acetone, 'propanone').ok, 'the correct NAME passes');
assert(gradeText(acetone, 'acetone').ok, 'the common name passes');
assert(!gradeText(acetone, 'propanal').ok, 'the wrong name fails');
ok('a formula question is graded on the structure, and on names of that structure');

console.log('\n--- 2. the same molecule, typed differently ---');
for (const typed of ['C2H5OH', 'CH3CH2OH', 'CH3-CH2-OH', 'CH3CH2OH']) {
  assert(gradeText({ a: 'C₂H₅OH' }, typed).ok, `${typed} is ethanol`);
}
assert(gradeText({ a: 'CH₃CH(OH)CH₃' }, 'CH3CH(OH)CH3').ok, 'propan-2-ol passes');
assert(gradeText({ a: 'CH₃CH=CH₂' }, 'CH2=CHCH3').ok, 'propene written from the other end passes');
assert(gradeText({ a: 'CH₃CH₂CH₂Br' }, 'CH3–CH2–CH2Br').ok, 'en-dashes pass');
assert(gradeText({ a: '(CH₃)₃COH' }, '(CH3)3COH').ok, 'brackets pass');
assert(gradeText({ a: 'CH₃CH₂OH' }, 'ethanol').ok, 'the name passes');
assert(!gradeText({ a: 'CH₃CH₂OH' }, 'CH3OCH3').ok, 'its isomer does not (C2H6O both)');
assert(!gradeText({ a: 'CH₃CH₂OH' }, 'C2H6O').ok, 'the molecular formula alone is not the answer');
ok('layout, spaces, dashes, brackets and atom order do not decide the mark');

console.log('\n--- 3. names never collide ---');
assert(gradeText({ a: 'CH₃CH₂CHO' }, 'propanal').ok, 'propanal is CH3CH2CHO');
assert(!gradeText({ a: 'CH₃CH₂CHO' }, 'propanone').ok, 'propanone is the other C3H6O');
assert(gradeText({ a: 'CH₃CHO' }, 'acetaldehyde').ok, 'acetaldehyde is CH3CHO');
assert(gradeText({ a: 'CHCl₃' }, 'chloroform').ok, 'chloroform is CHCl3');
assert(!gradeText({ a: 'CHCl₃' }, 'CCl2').ok, 'the carbene is not the reagent');
assert(gradeText({ a: '2,4,6-tribromophenol', check: (v) => /tribromo/i.test(v) }, 'tribromophenol').ok, 'a locant-free name still passes');
ok('common names are matched to the compound, not to a substring');

console.log('\n--- 4. every strict question still accepts its own answer ---');
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
const ascii = (s) => s.replace(/[₀-₉]/g, (c) => SUB[c]).replace(/[–—]/g, '-');
let checked = 0;
for (const id of ['o-grignard', 'o-markov', 'o-wurtz', 'o-williamson', 'o-ether-cleav', 'o-iodoform', 'o-reimer', 'o-gabriel', 'o-hofmann', 'o-lucas']) {
  for (let i = 0; i < 40; i += 1) {
    const r = drawFor(id);
    if (!r || !r.strict || typeof r.a !== 'string') continue;
    checked += 1;
    for (const typed of [r.a, ascii(r.a), ascii(r.a).replace(/[\s-]/g, '')]) {
      const v = gradeText(r, typed);
      assert(v.ok, `${id}: its own answer ${r.a} must pass when typed as ${typed} (${v.why})`);
    }
  }
}
assert(checked > 100, `enough strict questions were actually drawn (${checked})`);
ok(`${checked} strict questions accept their own answer in every layout`);

console.log('\n--- 5. nonsense is still nonsense ---');
for (const junk of ['zzz', 'qwertyuiop', 'a.b.c', '(', 'C99H99']) {
  assert(!gradeText(acetone, junk).ok, `"${junk}" is not acetone`);
}
for (const junk of ['nothing', 'no idea']) {
  assert(!gradeText(acetone, junk).ok, `"${junk}" is not acetone`);
}
ok('junk is rejected, and "I do not know" is not an attempt');

console.log('\n--- 6. the parses underneath ---');
assert.equal(molecularFormula('CH3CH2OH').hill, 'C2H6O');
assert.equal(molecularFormula('CH3CHO').hill, 'C2H4O');
assert.equal(molecularFormula('(CH3)3COH').hill, 'C4H10O');
assert.equal(hydrogenProfile('CH3COCH3'), 'C0 C3 C3 O0');
assert.equal(hydrogenProfile('CH3CH2CHO'), 'C1 C2 C3 O0');
assert(sameFormula('CH3CH2OH', 'C2H5OH'));
assert(!sameFormula('CH3COCH3', 'CH3CH2CHO'));
ok('molecular formula and hydrogen profile are both correct for the classroom examples');

console.log('\nFORMULA IDENTITY OK — same molecule, any layout; different molecule, never');
