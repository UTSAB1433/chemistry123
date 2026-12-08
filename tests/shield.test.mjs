// ============ the screenshot shield must never trap the student ============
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
const html = () => document.documentElement.className;

await import('../src/app.js');
await tick();
$('[data-subj="phy"]').click();
await tick();
$('[data-p="sub-unit"]').click();
await tick(); await tick();
let drill = $('[data-p="sub-drill"]');
for (let i = 0; i < 10 && !$('#num'); i++) {
  if ($('#num')) break;
  if ($('#skip')) { $('#skip').click(); await tick(); $('#next')?.click(); await tick(); }
  else { ($('[data-p="sub-drill"]') || drill)?.click(); await tick(); await tick(); }
}

const { ui, wireScreenshotGuard } = await import('../src/engine/ui.js');
wireScreenshotGuard();
// jsdom has no layout engine, so offsetParent is always null and the guard would
// never consider a question "on screen". The real browser has layout; here we
// only need the guard's class bookkeeping, so give the element a parent.
Object.defineProperty(window.HTMLElement.prototype, 'offsetParent', { get() { return document.body; }, configurable: true });
console.log('--- shield on a live question ---');
A(!!$('.qtext'), 'a question is on screen');

console.log('\n--- a hide/show round trip clears itself quickly ---');
document.dispatchEvent(new window.Event('visibilitychange'));
await tick();
console.log('   while hidden:', html() || '(clean)');
document.dispatchEvent(new window.Event('visibilitychange'));
await tick(900);
A(!/shield-hidden/.test(html()), 'the hard blur is gone as soon as the page returns');
A(!/shield-hit/.test(html()), 'the soft blur has cleared within a second (was 2.5s)');

console.log('\n--- a hold that never gets a release cannot stick ---');
// simulate a browser that hides the page and never fires the return events
Object.defineProperty(window.document, 'hidden', { value: true, configurable: true });
window.dispatchEvent(new window.Event('pagehide'));
await tick();
A(/shield-hidden/.test(html()), 'the page hides itself while in the background');
// now the browser silently comes back WITHOUT firing visibilitychange/pageshow
Object.defineProperty(window.document, 'hidden', { value: false, configurable: true });
await tick(400);
A(!/shield-hidden/.test(html()) || !!$('#shield-clear'),
  'either the shield lifted on its own, or there is a button to clear it');

console.log('\n--- there is always a way out by hand ---');
const clear = $('#shield-clear');
A(!!clear, 'the blur note carries a "Show the question" button');
if (clear) {
  clear.click();
  await tick();
  A(!/shield-/.test(html()), 'tapping it removes every shield class');
  A(!!$('.qtext'), 'the question is visible again');
}
A(!/shield-/.test(html()), 'no shield class is left behind');

console.log(`\n=== errors: ${errors.length} ===`);
if (errors.length) process.exit(1);
console.log('THE SHIELD CANNOT TRAP THE STUDENT');
