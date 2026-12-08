// ============ every generated question must be fit to print ============
/**
 * A generator that prints "Infinity cm", a nucleus with mass number 7 and
 * atomic number 8, or a vector written "0i − 1j" is a bug the student sees
 * before anyone reads a test. This suite draws every generator many times and
 * fails on any of the defects below, so a new template cannot reintroduce them.
 */
import assert from 'node:assert/strict';
import '../src/data/physics/gen/index.js';
import '../src/data/maths/gen/index.js';
import '../src/data/english/gen/index.js';
import { ALL_DEFS, drawQuestion } from '../src/engine/gen.js';

const DRAW = Number(process.env.DRAW || 60);
const defs = ALL_DEFS();
assert.ok(defs.length >= 120, `expected the full generator set, found ${defs.length}`);

const TOKENS = /\bNaN\b|\bundefined\b|\bInfinity\b|\bnull\b/;   // ∞ is real mathematics
// "0i", "0j", "0k", and "1i", "1j", "1k" with no digit in front of them
const ZERO_COMP = /(?<![\d.])0[ijk](?![\w])/;
const ONE_COMP = /(?<![\d.])1[ijk](?![\w])/;
// a sign butted straight onto another sign: "= -2 D" applied to "+ -2"
const DOUBLE_SIGN = /[+\-−]\s*-\s*\d/;
// float noise, not a real constant: 1.007276 u and 0.05833 are values a book
// prints, while 3.9899999999999998 and 0.30000000000000004 are arithmetic slip
const FLOAT_NOISE = /\d\.\d{7,}|\d\.\d*(?:9999|99999|00001)\d*/;
const NEG_ZERO = /(?<![\d.])-0(?:\.0+)?(?![.\d])/;

const problems = [];
for (const def of defs) {
  for (let i = 0; i < DRAW; i += 1) {
    const q = drawQuestion(def);
    if (!q) continue;                       // a rejected draw is allowed
    const where = `${def.id}#${i}`;
    const text = `${q.q}\n${q.e || ''}\n${q.why || ''}`;
    if (TOKENS.test(text)) problems.push(`${where}: non-finite token in ${JSON.stringify(text.slice(0, 120))}`);
    if (q.q.length < 12) problems.push(`${where}: question is too short: ${JSON.stringify(q.q)}`);
    if (!q.e || q.e.length < 10) problems.push(`${where}: no worked solution`);
    if (def.subject === 'phy' || def.subject === 'math') {
      if (ZERO_COMP.test(text)) problems.push(`${where}: zero vector component: ${JSON.stringify(text.slice(0, 120))}`);
      if (ONE_COMP.test(text)) problems.push(`${where}: writes "1i"/"1j"/"1k": ${JSON.stringify(text.slice(0, 120))}`);
      if (DOUBLE_SIGN.test(text)) problems.push(`${where}: doubled sign: ${JSON.stringify(text.slice(0, 120))}`);
      if (FLOAT_NOISE.test(text)) problems.push(`${where}: unrounded float: ${JSON.stringify(text.slice(0, 120))}`);
      if (NEG_ZERO.test(text)) problems.push(`${where}: negative zero: ${JSON.stringify(text.slice(0, 120))}`);
    }
    if (def.kind === 'mcq') {
      assert.ok(Array.isArray(q.o) && q.o.length >= 2, `${where}: mcq needs options`);
      assert.ok(q.c >= 0 && q.c < q.o.length, `${where}: mcq answer index out of range`);
      assert.equal(new Set(q.o).size, q.o.length, `${where}: duplicate options ${JSON.stringify(q.o)}`);
      assert.ok(q.o.every((o) => String(o).trim().length), `${where}: empty option`);
    } else if (def.kind === 'numeric') {
      const num = typeof q.a === 'number' ? q.a : Number(q.a);
      if (!Number.isFinite(num) && !q.sciAnswer) problems.push(`${where}: numeric answer is ${JSON.stringify(q.a)}`);
      if (num === 0 && def.nonZero) problems.push(`${where}: degenerate zero answer`);
      if (!(q.tol > 0 && q.tol <= 0.08)) problems.push(`${where}: tolerance ${q.tol} out of range`);
    } else {
      assert.ok(String(q.a ?? '').trim().length, `${where}: text answer is empty`);
    }
  }
}

if (problems.length) {
  const uniq = [...new Set(problems)];
  console.error(uniq.slice(0, 25).join('\n'));
  console.error(`\n${uniq.length} unique generator defects over ${defs.length} templates`);
  process.exit(1);
}
console.log(`gen-quality: ${defs.length} generators × ${DRAW} draws are clean`);
