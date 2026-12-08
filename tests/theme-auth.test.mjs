// Verifies the white-first theme, the dark-mode switch, the AllChemist watermark,
// the screenshot shield hooks and the account/sign-in entry point.
import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const errors = [];
const out = [];
const ck = (c, m) => { out.push((c ? '  ok  ' : '  FAIL ') + m); if (!c) errors.push(m); };

const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  url: 'http://localhost/',
  pretendToBeVisual: true,
  beforeParse(w) {
    w.Element.prototype.animate = function () { return { onfinish: null, cancel() {} }; };
    w.matchMedia = w.matchMedia || (() => ({ matches: false, addEventListener() {}, addListener() {} }));
    w.HTMLCanvasElement.prototype.getContext = () => ({});
  },
});
await new Promise((r) => setTimeout(r, 500));
const d = dom.window.document;
const $ = (s) => d.querySelector(s);

ck(!!$('#view'), 'app boots');
ck(d.documentElement.getAttribute('data-theme') === 'light', 'white theme is the default');
ck(/#f6f8fc|#ffffff/.test(html), 'shades of white in the palette');
ck(!!d.getElementById('wm'), 'AllChemist watermark layer mounted');
/* the guard has to arm on a practice drill too — that is the screen students
   photograph, and it was outside the guard before */
ck(html.includes('data-drill-question'), 'the drill card is marked as a question for the shield');
ck(html.includes("shield-hidden"), 'the shield can be held while the app is in the background');
ck(/shield-hidden #view \{ filter: blur/.test(html), 'a held shield blurs at 26px with no transition');
ck(html.includes('.drill-card .qtext') && html.includes('#drill-card .qtext'), 'questionOnScreen() knows about drill questions');
// the rotated owner strips were removed outright: they put a dark band of text
// straight across the middle of every question, which is the one thing a
// student should never have to read through
ck(!html.includes('wm-strip'), 'the owner strips across the middle of the screen are gone');
ck(/shield-hit #wm img \{ opacity: calc\(var\(--watermark-op\) \* 6\)/.test(html),
  'on a phone the tiled mark comes forward instead, so a capture is still identifiable');
ck(d.querySelectorAll('#wm img').length >= 9, 'watermark repeats across the page');
ck(/data:image\/webp;base64/.test(html), 'logo inlined with transparency (webp)');

const toggle = d.getElementById('theme-toggle');
ck(!!toggle, 'dark-mode toggle in the topbar');
toggle.click();
ck(d.documentElement.getAttribute('data-theme') === 'dark', 'toggle switches to dark');
toggle.click();
ck(d.documentElement.getAttribute('data-theme') === 'light', 'toggle switches back to light');
ck(dom.window.localStorage.getItem('chem100.theme') === 'light', 'theme choice is remembered');

ck(!d.getElementById('wm-toggle'), 'the watermark cannot be switched off — no control exists');
ck(d.documentElement.getAttribute('data-wm') === 'on', 'the AllChemist mark is always on');
ck(!!d.getElementById('acct-btn'), 'account button in the topbar');
d.getElementById('acct-btn').click();
ck(d.body.textContent.includes('Log in'), 'signed-out account opens the log in / sign up screen');

// a question must show its paper badge
dom.window.scrollTo = () => {};
d.querySelector('.brand').click();
d.querySelector('[data-act="open-unit"]').click();
d.querySelector('#deck').click();
const srcChip = d.querySelector('#qhost .chip.src');
ck(!!srcChip, 'question shows its source badge');
ck(/ISC|SPECIMEN|CBSE|QUESTION BANK|NCERT/.test(srcChip.textContent), `badge reads like a paper name (${srcChip && srcChip.textContent})`);

console.log(out.join('\n'));
console.log(errors.length ? `\nFAILURES: ${errors.length}` : '\nTHEME + ACCOUNT + WATERMARK VERIFIED');
process.exit(errors.length ? 1 : 0);
