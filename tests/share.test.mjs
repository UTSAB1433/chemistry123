// The repo root must be a working website: index.html standalone + all share metadata.
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const fails = [];
const ok = (c, m) => { console.log((c ? '  ok  ' : '  FAIL ') + m); if (!c) fails.push(m); };

ok(!/<script[^>]+src=/.test(html), 'no external script tags');
ok(!/href="\.\/src/.test(html), 'no external stylesheet references');
ok(/<meta name="theme-color"/.test(html), 'theme-color for mobile chrome');
ok(/og:title/.test(html) && /og:description/.test(html), 'Open Graph tags for link previews');
ok(/rel="apple-touch-icon"/.test(html), 'apple-touch-icon for Add to Home Screen');
ok(/rel="manifest"/.test(html), 'web app manifest inlined');
ok(/width=device-width/.test(html), 'responsive viewport');

// must actually boot by itself
const errors = [];
const dom = new JSDOM(html, {
  url: 'https://example.com/index.html',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  beforeParse(w) {
    w.scrollTo = () => {}; w.confirm = () => true;
    w.fetch = () => { throw new Error('network'); };
    w.XMLHttpRequest = function () { throw new Error('network'); };
    w.addEventListener('error', (e) => errors.push(e.message));
  },
});
await new Promise((r) => setTimeout(r, 350));
const d = dom.window.document;
ok(!!d.querySelector('#view'), 'boots from index.html alone');
ok(d.querySelectorAll('.topbar [data-nav]').length === 6, 'full nav rendered');
ok(d.querySelectorAll('[data-act="open-unit"]').length === 9, 'all nine chapters present');
ok(!!d.querySelector('[data-act="share"]'), 'share button present');

console.log(fails.length ? `\nFAILURES: ${fails.length}` : '\nSHAREABLE ROOT BUILD VERIFIED');
process.exit(fails.length || errors.length ? 1 : 0);
