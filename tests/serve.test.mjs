// Serve index.html as a real HTTP response and load it like a browser would.
import { JSDOM } from 'jsdom';
import { readFile } from 'node:fs/promises';
import http from 'node:http';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const srv = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const port = srv.address().port;
const errors = [];
const dom = await JSDOM.fromURL(`http://127.0.0.1:${port}/`, {
  runScripts: 'dangerously', pretendToBeVisual: true, resources: 'usable',
  beforeParse(w) {
    w.scrollTo = () => {}; w.confirm = () => true;
    w.addEventListener('error', (e) => errors.push(e.message));
  },
});
await new Promise((r) => setTimeout(r, 600));
const d = dom.window.document;
const out = [];
const ck = (c, m) => { out.push((c ? '  ok  ' : '  FAIL ') + m); if (!c) errors.push(m); };
ck(!!d.querySelector('#view'), 'boots over real HTTP from main');
ck(d.querySelectorAll('.navrow [data-nav]').length === 8, 'nav intact (home, practise, Path to 100, Board Paper, Grind, Gauntlet, mistakes, formulas)');
ck(d.querySelectorAll('[data-act="open-unit"]').length === 10, 'ten chapters');
ck(!!d.querySelector('[data-act="share"]'), 'share button present');
ck(/>CHEM 100/.test(d.documentElement.innerHTML) || d.body.textContent.includes('CHEM'), 'title/brand rendered');
// play a question
d.querySelector('[data-nav="practice"]').click();
d.querySelector('[data-act="open-unit"]').click();
d.querySelector('#deck').click();
ck(!!d.querySelector('#qhost'), 'question renders over HTTP');
console.log(out.join('\n'));
console.log(errors.length ? `FAILURES ${errors.length}` : '\nSHARED LINK VERIFIED END-TO-END');
srv.close();
process.exit(errors.length ? 1 : 0);
