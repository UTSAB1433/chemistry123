import { JSDOM } from 'jsdom';
const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="toast"></div></body></html>', { url: 'http://localhost/', pretendToBeVisual: true });
const { window } = dom;
window.scrollTo = () => {}; window.confirm = () => true;
if (!window.Element.prototype.animate) window.Element.prototype.animate = () => ({ onfinish: null });
global.window = window; global.document = window.document; global.localStorage = window.localStorage; global.confirm = window.confirm;
const errors = []; window.addEventListener('error', (e) => errors.push(e.message));
await import('../src/app.js');
const { BANK } = await import('../src/data/bank.js');
const $ = (s) => document.querySelector(s); const $$ = (s) => [...document.querySelectorAll(s)];
const log = (...a) => console.log(...a);

function currentQ() {
  const txt = $('.qtext')?.textContent?.trim();
  return BANK.find((q) => q.q.trim() === txt);
}
function playCorrect(scope) {
  const q = currentQ();
  if (!q) { log('  !! could not match question'); return false; }
  if (q.type === 'mcq') {
    const opts = $$(scope + ' .opt');
    opts[q.c].click();
  } else if (q.type === 'numeric') {
    const n = $(scope + ' #num'); n.value = String(q.a); n.dispatchEvent(new window.Event('input'));
  } else {
    const t = $(scope + ' #txt');
    t.value = q.a;  // paste the model answer
    t.dispatchEvent(new window.Event('input'));
  }
  const sb = $(scope + ' #submit'); if (!sb) { log('  !! no submit'); return false; }
  sb.click();
  const ok = $(scope + ' .verdict.ok');
  const nxt = $(scope + ' #next');
  if (nxt) nxt.click();
  return Boolean(ok);
}

log('--- perfect play: gauntlet sprint (8) ---');
$('[data-nav="gauntlet"]').click();
$('[data-g="8"]').click();
for (let i = 0; i < 9; i++) {
  if ($('#view').textContent.includes('Clean run')) break;
  const ok = playCorrect('#gq');
  log(`  q${i}: ${ok ? 'correct ✓' : 'MISS ✗'}`);
}
const won = $('#view').textContent.includes('Clean run');
log('  victory screen:', won);
log('  confetti nodes left:', $$('div[style*="position:fixed"]').length);

log('\n--- perfect play: full chapter deck (bio) ---');
$('[data-nav="practice"]').click();
const bio = $$('[data-act="open-unit"]').find((c) => c.dataset.unit === 'bio');
bio.click(); $('#deck').click();
let correct = 0;
for (let i = 0; i < 18; i++) {
  if ($('#view').textContent.includes('correct') && !$('#qhost')) break;
  if (playCorrect('#qhost')) correct++;
}
log('  correct:', correct, '| summary shows:', ($('#view h1')?.textContent || '').trim());
const redo = $('#redo-miss');
log('  re-drill button present:', Boolean(redo));
if (redo) { redo.click(); log('  re-drill mounted:', Boolean($('#qhost'))); }

log('\n--- text-answer estimate quality ---');
$('[data-nav="practice"]').click();
// find a text question by drilling until we hit one (any chapter)
let checked = 0;
document.querySelectorAll('[data-act="open-unit"]')[6].click(); // alcohol has text Qs
$('#deck').click();
for (let i = 0; i < 18 && checked < 3; i++) {
  const q = currentQ();
  if (q && q.type === 'text') {
    const t = $('#qhost #txt');
    // a deliberately hollow answer
    t.value = 'It is a reaction where phenol reacts and then something happens because of the acid and it gives a product which is important in chemistry for making things.';
    t.dispatchEvent(new window.Event('input'));
    $('#qhost #submit').click();
    log(`  [${q.id}] hollow answer -> ${$('#qhost .verdict').className.replace('verdict ','')}`);
    checked++;
    const nxt = $('#qhost #next'); if (nxt) nxt.click();
  } else {
    playCorrect('#qhost');
  }
}

log('\n--- persistence ---');
const raw = localStorage.getItem('chem100.v1');
const parsed = JSON.parse(raw);
log('  saved question records:', Object.keys(parsed.q).length);
log('  gauntlet clears:', parsed.gauntlet.clears, '| attempts:', parsed.gauntlet.attempts);
log('  runs logged:', parsed.runs.length);

log('\n=== errors: ' + errors.length + ' ===');
errors.forEach((e) => log('  ! ' + e));
if (!won) { log('FAIL: could not complete a clean gauntlet run'); process.exit(1); }
