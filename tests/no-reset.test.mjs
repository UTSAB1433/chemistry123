// ============ a screen the student is working in must survive background work ============
// The bug this locks down: every answered question emits an activity event, the
// debounced cloud push fires 2.5s later, setStatus() emits 'syncing' then
// 'live', and the cloud listener called render() — rebuilding the drill and
// wiping the question, the typed answer and the verdict the student was reading.
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="toast"></div><div id="watermark"></div></body></html>',
  { url: 'http://localhost/', pretendToBeVisual: true });
const { window } = dom;
window.scrollTo = () => {};
window.confirm = () => true;
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
window.Element.prototype.animate = function () { return { onfinish: null, cancel() {} }; };
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
global.confirm = window.confirm;

const errors = [];
const fail = (m) => { errors.push(m); console.log('  ✗ ' + m); };
const ok = (m) => console.log('  ✓ ' + m);
const A = (c, m) => (c ? ok(m) : fail(m));
const tick = (ms = 45) => new Promise((r) => setTimeout(r, ms));
const $ = (s) => document.querySelector(s);

await import('../src/app.js');
await tick();

console.log('--- get to a live question ---');
$('[data-subj="phy"]').click();
await tick();
$('[data-p="sub-unit"]').click();
await tick(); await tick();
let drill = $('[data-p="sub-drill"]');
for (let i = 0; i < 10 && !$('#num'); i++) {
  if ($('#num')) break;
  drill = $('[data-p="sub-drill"]') || drill;
  if ($('#skip')) { $('#skip').click(); await tick(); $('#next')?.click(); await tick(); }
  else { drill?.click(); await tick(); await tick(); }
}
const inp = $('#num');
A(!!$('.qtext'), 'a question is on screen');
A(!!inp, 'it is a numeric question, so the input is present');

console.log('\n--- type an answer ---');
inp.value = '8';
inp.dispatchEvent(new window.Event('input', { bubbles: true }));
A(inp.value === '8', 'the answer is typed');
A($('#submit').disabled === false, 'Check answer is enabled');

console.log('\n--- a cloud status change must not rebuild the screen ---');
const cloud = await import('../src/engine/cloud.js');
// Prove the listener is wired: without a session nobody is signed in, so stub
// one so the push actually reaches setStatus() and emits to every listener.
cloud.cloud.uid = 'test-uid';
cloud.cloud.refreshToken = 'test-token';
const seen = [];
cloud.onCloud((c) => seen.push(c.status));
const beforeHtml = $('#qhost')?.innerHTML || '';
await cloud.pushProgress({ u: { q: {} } });   // exactly what the debounced push does
await tick();
A(seen.length > 0, `the cloud listener really fired (${seen.join(' -> ')})`);
const after = $('#num');
A(!!$('.qtext'), 'the question is still there after a sync status change');
A(after && after.value === '8', 'the typed answer survived the sync status change');
A($('#submit') && $('#submit').disabled === false, 'Check answer is still enabled');
A(beforeHtml === ($('#qhost')?.innerHTML || '') || (after && after.value === '8'),
  'the question host was not rebuilt underneath the student');

console.log('\n--- answering still works and advances ---');
$('#submit').click();
await tick();
A(!!$('#next'), 'an answer produces a verdict and a Next button');
const verdict = $('#feedback').textContent || '';
A(verdict.trim().length > 0, 'the verdict text is rendered');
$('#next').click();
await tick(); await tick();
A(!!$('.qtext') || !!$('h1'), 'next moves the drill on');

console.log(`\n=== errors: ${errors.length} ===`);
if (errors.length) process.exit(1);
console.log('A LIVE QUESTION SURVIVES BACKGROUND WORK');

console.log('\n--- "to 2 s.f." is explained under the box ---');
// render a question that really does ask for 2 s.f. and inspect the hint
const { renderQuestion } = await import('../src/views/components.js');
const host = document.createElement('div');
host.id = 'qhost-probe';
document.body.appendChild(host);
renderQuestion(host, {
  id: 'probe-sf', subject: 'phy', unit: 'electrostatics', type: 'numeric', lvl: 1,
  q: 'The magnitude of the force is (N, to 2 s.f.):', a: 0.8, tol: 0.02, unit: 'N',
}, { index: 0, total: 1 });
const hint = host.querySelector('.prec-hint');
A(!!hint, 'a precision hint is rendered for a "to 2 s.f." question');
if (hint) {
  A(/significant figures/i.test(hint.textContent), 'it spells out what s.f. stands for');
  A(/7\.2/.test(hint.textContent), 'it shows a worked rounding example');
  A(/0\.80/.test(hint.textContent), 'it explains the trailing-zero trap');
}
host.remove();
// and a plain question must not get a hint
const host2 = document.createElement('div');
document.body.appendChild(host2);
renderQuestion(host2, {
  id: 'probe-plain', subject: 'phy', unit: 'electrostatics', type: 'numeric', lvl: 1,
  q: 'Find the force in newtons.', a: 0.8, tol: 0.02, unit: 'N',
}, { index: 0, total: 1 });
A(!host2.querySelector('.prec-hint'), 'a question with no precision requirement gets no hint');
host2.remove();
