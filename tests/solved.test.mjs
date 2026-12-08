// ============ every worked solution must prove itself ============
// Each solution in src/data/maths/solved carries a `check` function. This suite
// runs all of them. A solution without a check fails, so nothing can be added
// without being verified.
import { MATH_UNITS } from '../src/data/maths/units.js';
import { solvedForUnit } from '../src/data/maths/solved/index.js';

let errors = 0;
const fail = (m) => { errors++; console.log('  ✗ ' + m); };
const ok = (m) => console.log('  ✓ ' + m);

const tick = () => new Promise((r) => setTimeout(r, 0));

console.log('--- every solution is well formed ---');
const all = [];
for (const u of MATH_UNITS) {
  for (const s of solvedForUnit(u.id)) all.push({ ...s, unit: u.id });
}
console.log(`  ${all.length} solutions across ${MATH_UNITS.length} chapters`);

for (const s of all) {
  if (!s.id || !s.q || !s.ans || !s.why) fail(`${s.id}: missing a required field`);
  if (!Array.isArray(s.steps) || s.steps.length < 3) fail(`${s.id}: needs at least three steps`);
  if (s.steps.some((st) => !st || st.trim().length < 10)) fail(`${s.id}: a step is not a sentence`);
  if (!s.ex || !/^(Ex \d|Chapter Test)/.test(s.ex)) fail(`${s.id}: needs an exercise reference`);
  if (/[\u0980-\u09FF]/.test(s.q + s.ans + s.why + s.steps.join(''))) fail(`${s.id}: contains Bengali`);
  if (typeof s.check !== 'function') fail(`${s.id}: has no numeric check`);
}
ok('structure checked');

console.log('\n--- ids are unique ---');
const ids = new Set();
for (const s of all) {
  if (ids.has(s.id)) fail(`${s.id}: duplicate id`);
  ids.add(s.id);
}
ok(`${ids.size} unique ids`);

console.log('\n--- every check passes ---');
let checked = 0;
for (const s of all) {
  if (typeof s.check !== 'function') continue;
  let passed = false;
  try {
    passed = (await s.check()) === true;
  } catch (e) {
    fail(`${s.id}: check threw — ${e.message}`);
    continue;
  }
  if (!passed) fail(`${s.id}: the numbers in this solution are wrong`);
  checked++;
  await tick();
}
ok(`${checked} solutions re-derived numerically`);

console.log('\n--- chapter coverage ---');
for (const u of MATH_UNITS) {
  const n = solvedForUnit(u.id).length;
  if (!n) fail(`${u.name}: no worked solutions`);
}
ok('every chapter has worked solutions');

console.log(`\n=== errors: ${errors} ===`);
if (errors) process.exit(1);
console.log('ALL SOLUTIONS VERIFIED');
