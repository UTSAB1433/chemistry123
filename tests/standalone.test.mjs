// Verify the built single-file app boots, with NO network and from a file:// URL.
import { JSDOM } from 'jsdom';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../chem100.html', import.meta.url), 'utf8');
const errors = [];
const dom = new JSDOM(html, {
  url: 'file:///Users/someone/Downloads/chem100.html',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  beforeParse(w) {
    w.scrollTo = () => {};
    w.confirm = () => true;
    // hard block: any network attempt throws
    w.fetch = () => { throw new Error('NETWORK USED'); };
    w.XMLHttpRequest = function () { throw new Error('NETWORK USED'); };
    w.addEventListener('error', (e) => errors.push(e.message));
  },
});
const { window } = dom;
await new Promise((r) => setTimeout(r, 400));
const d = window.document;
const $ = (s) => d.querySelector(s);
const $$ = (s) => [...d.querySelectorAll(s)];
const out = [];
const ck = (c, m) => { out.push((c ? '  ok  ' : '  FAIL ') + m); if (!c) errors.push(m); };

ck(!!$('#view'), 'app booted from file:// with no server');
ck($$('.navrow [data-nav]').length === 7, 'nav rendered');
ck(!!$('.topbar .brand[data-nav]'), 'brand logo links home');
ck(d.body.textContent.includes('ten chapters') || d.body.textContent.includes('Syllabus mastery'), 'home content rendered');
ck(!!d.getElementById('wm'), 'AllChemist watermark present offline');
ck(d.documentElement.getAttribute('data-theme') === 'light', 'white theme offline');
ck($$('[data-act="open-unit"]').length === 10, 'ten chapter cards');
ck(d.body.textContent.includes('488'), 'question count surfaced');
ck(!!$('.brand img'), 'AllChemist logo in topbar');
ck($$('img[alt="AllChemist"]').length >= 2, 'logo also in footer/hero');

// play 2 questions
$('[data-nav="practice"]').click();
$('[data-act="open-unit"]').click();
$('#deck').click();
ck(!!$('#qhost'), 'question renders');
$('#qhost .opt')?.click() || (() => { const n=$('#qhost #num'); if(n){n.value='1';n.dispatchEvent(new window.Event('input'));} })();
$('#qhost #submit')?.click();
ck(!!$('#qhost .verdict'), 'grading works offline');

console.log(out.join('\n'));
console.log(errors.length ? `\nFAILURES: ${errors.length}` : '\nSTANDALONE BUILD VERIFIED — zero network requests');
process.exit(errors.length ? 1 : 0);
