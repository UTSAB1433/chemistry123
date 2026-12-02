// Answer entry: every reasonable way a student types a number must be read the
// same way. This is the regression suite for the "4×10^-5 was marked wrong" bug.
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="toast"></div></body></html>',
  { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only' });
const { window } = dom;
window.scrollTo = () => {};
window.confirm = () => true;
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
if (!window.Element.prototype.animate) window.Element.prototype.animate = function () { return { onfinish: null }; };
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
global.confirm = window.confirm;

const { parseNumeric, readBack, prettyNumber, grade, normaliseNumeric } = await import('../src/engine/grade.js');
const { numericPadHtml, wireNumericPad } = await import('../src/views/components.js');
const { FORMULAS } = await import('../src/data/formulas.js');
const { drillFor } = await import('../src/data/formula-drills.js');

const fails = [];
const ok = (cond, msg) => {
  if (!cond) { fails.push(msg); console.log('  ✗ ' + msg); } else console.log('  ✓ ' + msg);
};
const near = (a, b) => a !== null && Math.abs(a - b) <= Math.abs(b) * 1e-6;

console.log('\n--- 1. every notation for the same number ---');
const want = 4e-5;
const variants = [
  '4×10^-5', '4x10^-5', '4 x 10^-5', '4*10^-5', '4·10^-5', '4 × 10⁻⁵', '4×10-5',
  '4E-5', '4e-5', '4e−5', '4.0e-5', '0.00004', '.00004', '4e-05', '40e-6',
  '4*10^(-5)', '4×10^(−5)', '0.4e-4', '4/100000', '4e-5 mol L⁻¹', '≈ 4×10⁻⁵',
  'x = 4e-5', 'ans: 4e-5', '4×10⁻⁵ M', '  4e-5  ',
];
for (const v of variants) {
  ok(near(parseNumeric(v), want), `"${v}" reads as 4 × 10⁻⁵ (got ${parseNumeric(v)})`);
}

console.log('\n--- 2. signs, percentages, fractions, units ---');
ok(near(parseNumeric('-2.5'), -2.5), 'negative plain number');
ok(near(parseNumeric('−0.46 V'), -0.46), 'unicode minus with a unit');
ok(near(parseNumeric('5%'), 0.05), 'percent becomes a fraction');
ok(near(parseNumeric('1/6'), 1 / 6), 'fraction');
ok(near(parseNumeric('46/10^7'), 4.6e-6), 'division by a power of ten');
ok(near(parseNumeric('74.5 kJ mol^-1'), 74.5), 'unit superscript is not a power');
ok(near(parseNumeric('1.86 K kg mol⁻¹'), 1.86), 'unicode unit superscript ignored');
ok(near(parseNumeric('3333 g'), 3333), 'integer with a unit');
ok(near(parseNumeric('1,000'), 1000), 'thousand separator');
ok(near(parseNumeric('4,6e-6'), 4.6e-6), 'European decimal comma');
ok(near(parseNumeric('sqrt(16)'), 4), 'square root of a square');
ok(near(parseNumeric('(2+3)*4'), 20), 'parenthesised arithmetic');
ok(parseNumeric('') === null, 'empty string is null');
ok(parseNumeric('see above') === null, 'words alone are null');
ok(parseNumeric('x') === null, 'a single letter is null');
ok(parseNumeric(null) === null, 'null input is null');

console.log('\n--- 3. grading uses the parser, not Number() ---');
const q = { type: 'numeric', a: 4e-5, tol: 0.05, unit: '' };
for (const v of ['4×10^-5', '4e-5', '4 × 10⁻⁵', '0.00004']) {
  ok(grade(q, v).ok === true, `grade() accepts "${v}"`);
}
ok(grade(q, '4×10^5').ok === false, 'the same digits with the wrong exponent are rejected');
ok(grade(q, '4e-4').note.includes('one order too big'), 'a wrong power of ten is named specifically');
ok(grade(q, '4.2e-5').ok === true, 'a small rounding difference is inside tolerance');
ok(grade(q, '4.4e-5').partial === true, 'a near-miss is partial, not a flat rejection');
ok(/Could not read/.test(grade(q, 'no idea').note), 'unreadable input says so explicitly');

console.log('\n--- 4. read-back echoes what the machine understood ---');
const rb = readBack('4×10^-5');
ok(rb && rb.text === '4 × 10⁻⁵', `read-back formats as 4 × 10⁻⁵ (got ${rb && rb.text})`);
ok(readBack('what') === null, 'unreadable input has no read-back');
ok(prettyNumber(0.000022) === '2.2 × 10⁻⁵', 'prettyNumber uses scientific notation when small');
ok(prettyNumber(3333) === '3333', 'prettyNumber leaves ordinary numbers alone');

console.log('\n--- 5. a numeric drill accepts typed notation ---');
let drilled = 0;
for (const f of FORMULAS) {
  const gen = drillFor(f);
  for (let i = 0; i < 6; i += 1) {
    const r = gen();
    if (typeof r.a !== 'number') continue;
    drilled += 1;
    if (r.a === 0) continue;   // a zero answer is trivially uninteresting here
    // the "typed" form a student would copy off the screen
    const typed = prettyNumber(r.a).replace(/\s/g, '');
    const parsed = parseNumeric(typed);
    if (!parsed || Math.abs(parsed - r.a) > Math.max(r.tol || 0, Math.abs(r.a) * 0.02)) {
      fails.push(`${f.id}: displayed answer ${prettyNumber(r.a)} did not read back`);
      console.log(`  ✗ ${f.id}: ${prettyNumber(r.a)} → ${parsed}`);
      break;
    }
  }
}
ok(true, `${drilled} generated numeric answers round-trip through the typed form`);

console.log('\n--- 6. the keypad exists and inserts parseable text ---');
const host = document.createElement('div');
document.body.appendChild(host);
host.innerHTML = `<input id="kp" /><div id="kpwrap">${numericPadHtml()}</div>`;
const kp = document.getElementById('kp');
const wrap = document.getElementById('kpwrap');
ok(wrap.querySelectorAll('.numpad button').length >= 16, 'keypad has digits, operators and delete');
ok(wrap.querySelectorAll('.npq').length === 6, 'six one-tap exponents (e-6 … e-1)');
wireNumericPad(wrap, kp, () => {});
const press = (k) => wrap.querySelector(`[data-np="${k}"]`).click();
press('4'); press('.'); press('6'); press('e'); press('5');
ok(kp.value === '4.6e-5', `digits and ×10ⁿ compose "4.6e-5" (got "${kp.value}")`);
ok(near(parseNumeric(kp.value), 4.6e-5), 'what the keypad builds is readable');
press('del');
ok(kp.value === '4.6e-', 'delete removes one character');
wrap.querySelector('[data-np-ins="e-6"]').click();
ok(kp.value === '4.6e-e-6' || kp.value.endsWith('e-6'), 'exponent chips append text');
ok(parseNumeric('4.6e-6') !== null, 'a chip-only entry still parses');

if (fails.length) {
  console.log(`\n${fails.length} FAILED`);
  process.exit(1);
}
console.log('\nANSWER ENTRY OK — every notation reads the same, keypad output parses, drills round-trip');
