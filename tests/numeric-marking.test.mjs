// ============ a right number must be marked right ============
/**
 * From a screenshot of a real sitting:
 *
 *   the question asked for the unique rate of 2A → 2B, [A] falling by
 *   0.03 mol L⁻¹ in 10 s; the student typed −0.0015 and was told “Not quite”,
 *   under a heading reading “1.5 × 10⁻³ mol L⁻¹ s⁻¹” with “also written
 *   0.0015 mol L⁻¹ s⁻¹” underneath.
 *
 * Three separate things were wrong, and none of them was the student's
 * arithmetic:
 *
 *   1. the sign — a rate of reaction is positive, and the marker said only
 *      “outside the accepted range”, which is no help at all;
 *   2. `tol` was read as a FRACTION of the answer, so a 0.001 window on an
 *      answer of 0.0005 became 5 × 10⁻⁷ and the exact right answer failed;
 *   3. the same value was printed twice in two different spellings, which
 *      reads as two different numbers and makes a correct answer look contested.
 */
import assert from 'node:assert/strict';

const { checkNumeric, parseNumber } = await import('../src/engine/grade.js');
const { gradeScience } = await import('../src/engine/scitext.js');
const { FORMULAS } = await import('../src/data/formulas.js');
const { drillFor, sci } = await import('../src/data/formula-drills.js');

const ok = (m) => console.log(`  ✓ ${m}`);
const problems = [];
const fail = (m) => { problems.push(m); console.log(`  ✗ ${m}`); };

/* ---------------------------------------------- 1. the screenshot, exactly */
console.log('\n--- the sitting in the screenshot ---');
{
  const q = { type: 'numeric', a: 0.0015, tol: 0.0005, unit: 'mol L⁻¹ s⁻¹' };
  const wrongSign = checkNumeric(q, '-0.0015');
  assert.equal(wrongSign.ok, false, 'a negative rate is not the answer');
  assert.ok(/sign is wrong/i.test(wrongSign.note), 'the feedback names the SIGN, not “outside the range”');
  assert.ok(/positive/i.test(wrongSign.note), 'and says why a rate is positive');
  for (const good of ['0.0015', '1.5e-3', '1.5 × 10⁻³', '0.0015 mol L-1 s-1', '1.5×10^-3']) {
    assert.equal(checkNumeric(q, good).ok, true, `“${good}” is accepted`);
  }
  ok('the sign slip is named, and every ordinary way of writing the value is accepted');
}

/* ------------------- 1b. every format the app advertises must actually work */
console.log('\n--- the formats the hint advertises ---');
{
  // src/app.js promises exactly these, so each one is a promise
  const FORMS = {
    '4.6e-6': 4.6e-6, '4.6E-6': 4.6e-6, '4.6×10⁻⁶': 4.6e-6, '4.6 x 10^-6': 4.6e-6,
    '4.6 X 10-6': 4.6e-6, '4.6x10-6': 4.6e-6, '0.0000046': 4.6e-6,
    '1/6': 1 / 6, '5%': 0.05, '0.0015 mol L⁻¹ s⁻¹': 0.0015, '−0.0015': -0.0015,
    '+0.0015': 0.0015, '1.5 × 10⁻³': 0.0015, '1.5e-3': 0.0015,
  };
  for (const [typed, want] of Object.entries(FORMS)) {
    const got = parseNumber(typed);
    if (got === null || Math.abs(got - want) > Math.abs(want) * 1e-9 + 1e-15) {
      fail(`“${typed}” parsed as ${got}, expected ${want}`);
    }
    // and through the marker, at that value
    const q = { type: 'numeric', a: want, tol: Math.abs(want) * 0.02 };
    if (!checkNumeric(q, typed).ok) fail(`“${typed}” was rejected as the answer ${want}`);
  }
  // an unreadable power of ten must be refused, never silently truncated
  for (const bad of ['1.5 x 103', '5 x 10']) {
    if (parseNumber(bad) !== null) fail(`“${bad}” is ambiguous and must be refused, not guessed`);
  }
  ok(`${Object.keys(FORMS).length} advertised formats parse and mark, ambiguous ones are refused`);
}

/* ---------------------------------- 2. tolerance is absolute, and clamped */
console.log('\n--- tolerance ---');
{
  const cases = [
    { a: 0.0005, tol: 0.001 },
    { a: 0.0001, tol: 0.01 },
    { a: 1.5e-5, tol: 0.001 },
    { a: 0.0015, tol: 0.0005 },
    { a: 42, tol: 0.5 },
  ];
  for (const c of cases) {
    const q = { type: 'numeric', ...c };
    assert.equal(checkNumeric(q, String(c.a)).ok, true, `the exact answer ${c.a} with tol ${c.tol} is accepted`);
    assert.equal(checkNumeric(q, String(-c.a)).ok, false, `the sign slip on ${c.a} is rejected`);
    // a tolerance may accept a coarse answer, but it must never accept one that
    // is a different power of ten, nor a value twice the answer
    assert.equal(checkNumeric(q, String(c.a * 10)).ok, false, `10× ${c.a} is rejected`);
    assert.equal(checkNumeric(q, String(c.a * 2)).ok, false, `2× ${c.a} is rejected`);
    // …and a near miss is still called a near miss, so a decent attempt is
    // not answered with a flat rejection
    const near = checkNumeric({ type: 'numeric', a: 4e-5, tol: 0.05 }, '4.4e-5');
    assert.equal(near.ok, false, '10 % off is not correct');
    assert.equal(near.partial, true, 'but it is marked as an arithmetic slip, not a flat rejection');
  }
  ok('an absolute window, small enough that a wrong sign or power of ten cannot slip through');
}

/* --------------------------- 3. every numeric drill accepts its own answer */
console.log('\n--- every numeric drill answers its own question ---');
{
  let audited = 0;
  for (const f of FORMULAS) {
    const gen = drillFor(f);
    if (!gen) continue;
    for (let i = 0; i < 25; i += 1) {
      const q = gen();
      if (!q || typeof q.a !== 'number') continue;
      audited += 1;
      const r = checkNumeric({ type: 'numeric', a: q.a, tol: q.tol }, String(q.a));
      if (!r.ok) fail(`${f.id}: its own answer ${q.a} (tol ${q.tol}) was marked wrong — “${String(q.q).slice(0, 50)}”`);
      const rn = checkNumeric({ type: 'numeric', a: q.a, tol: q.tol }, String(-q.a));
      if (rn.ok && q.a !== 0) fail(`${f.id}: the sign slip on ${q.a} was accepted`);
    }
  }
  if (!problems.length) ok(`${audited} numeric draws: the printed answer is always accepted, a sign slip never is`);
}

/* ------------------------------------------ 4. one value, one spelling pair */
console.log('\n--- a value is not printed two ways ---');
{
  for (const v of [0.0015, 0.000032, 0.42, 12.5]) {
    const shown = sci(v, 3);
    const also = String(Number(v.toPrecision(4)));
    if (/×/.test(shown)) {
      // when scientific form IS used, the second spelling must be offered
      assert.notEqual(shown, also, `${v}: the second spelling differs when scientific form is used`);
    } else {
      assert.equal(shown, also, `${v}: plain figures, so no “also written” line is needed`);
    }
  }
  assert.equal(sci(0.0015, 3), '0.0015', 'the screenshot value prints as 0.0015, not 1.5 × 10⁻³');
  ok('0.0015 prints as 0.0015, so the headline and the “also written” line cannot disagree');
}

/* --------------------- 5. a numeric item never falls into text marking --- */
console.log('\n--- a numeric item is not marked on its vocabulary ---');
{
  const q = { type: 'numeric', subject: 'phy', a: 0.0015, tol: 0.0005, q: 'Find the rate.' };
  for (const good of ['1.5 × 10⁻³', '1.5e-3', '0.0015']) {
    assert.equal(gradeScience(q, good).ok, true, `gradeScience accepts “${good}” as the same value`);
  }
  assert.equal(gradeScience(q, '-0.0015').ok, false, 'gradeScience rejects the sign slip');
  ok('the subject grader treats a number as a number');
}

if (problems.length) {
  console.log(`\n${problems.length} numeric-marking problem(s).`);
  process.exit(1);
}
console.log('\nNUMERIC MARKING OK — a right number is marked right, in any spelling, and a wrong sign is named');
