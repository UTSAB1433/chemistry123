import { JSDOM } from 'jsdom';
const html = '<!doctype html><html><body><div id="app"></div><div id="toast"></div></body></html>';
const dom = new JSDOM(html, { url: 'http://localhost/', pretendToBeVisual: true, runScripts: 'outside-only' });
const { window } = dom;

// minimal shims
window.scrollTo = () => {};
window.confirm = () => true;
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
if (!window.Element.prototype.animate) window.Element.prototype.animate = function(){ return { onfinish: null }; };

global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
/* navigator provided by node */
global.confirm = window.confirm;

const errors = [];
window.addEventListener('error', (e) => errors.push(e.message));

await import('../src/app.js');

const log = (...a) => console.log(...a);
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

function assert(cond, msg) { if (!cond) { errors.push('ASSERT: ' + msg); log('  ✗ ' + msg); } else log('  ✓ ' + msg); }

log('\n--- boot ---');
assert($('#view'), 'app rendered a view');
assert($$('.navrow [data-nav]').length === 8, 'eight nav buttons present (home, practise, Path to 100, Board Paper, Grind, Gauntlet, mistakes, formulas)');
assert(document.body.textContent.includes('CHEM'), 'brand rendered');

// go to practice
log('\n--- practice ---');
$('[data-nav="practice"]').click();
assert($$('[data-act="open-unit"]').length === 10, 'ten chapter cards');
$('[data-act="open-unit"]').click();
assert($('#deck'), 'chapter page has full-deck button');
$('#deck').click();
assert($('#qhost'), 'question host rendered for run');

// answer loop: answer 3 questions correctly where possible
log('\n--- question answering ---');
function answerCurrent(){
  const opts = $$('#qhost .opt');
  const num = $('#qhost #num');
  const txt = $('#qhost #txt');
  if (opts.length){
    // click each until one is right (we don't know the answer; click first, then check)
    opts[0].click();
  } else if (num){
    num.value = '123'; num.dispatchEvent(new window.Event('input'));
  } else if (txt){
    txt.value = 'some answer text here that is reasonably long and talks about the point'; txt.dispatchEvent(new window.Event('input'));
  }
  const sb = $('#qhost #submit');
  assert(sb && !sb.disabled, 'submit enabled after input');
  sb.click();
  assert($('#qhost .verdict'), 'verdict shown');
  const nxt = $$('#qhost #next')[0];
  return Boolean(nxt);
}
for (let i=0;i<3;i++){
  answerCurrent();
  const nxt = $$('#qhost #next')[0] || $$('#feedback #next')[0];
  if (nxt) nxt.click(); else break;
}
assert(true, 'survived 3 questions');

// go to gauntlet
log('\n--- gauntlet ---');
$('[data-nav="gauntlet"]').click();
assert($$('[data-g]').length === 4, 'four gauntlet modes');
$('[data-g="8"]').click();
assert($('#ghost'), 'gauntlet run mounted');
assert($$('.life').length === 8, '8 life pips');

// answer wrong deliberately: pick a wrong option
log('\n--- gauntlet wrong answer resets ---');
const qopts = $$('#ghost .opt');
if (qopts.length) {
  // find the correct one by checking after submit; just pick last option
  qopts[qopts.length-1].click();
  $('#gq #submit').click();
  const verdict = $('#gq .verdict');
  assert(verdict, 'gauntlet verdict shown');
  const isWrong = verdict.className.includes('no');
  if (isWrong) {
    $('#gq #next').click();
    assert($('#ghost'), 'still in gauntlet after reset');
  } else {
    log('  (answered correctly by luck; skipping reset assertion)');
  }
}

// walk away modal
log('\n--- walk away ---');
$('#walk').click();
assert($('#modal-bg'), 'walk-away modal opens');
$('#stay').click();
assert(!$('#modal-bg'), 'modal closes on keep going');

log('\n--- nav is blocked while a run is live ---');
$('[data-nav="formulas"]').click();
assert($('#ghost'), 'cannot navigate away mid-gauntlet');

log('\n--- leaving requires an explicit walk-away ---');
$('#walk').click();
$('#leave').click();
assert(!$('#ghost'), 'walked away, run abandoned');

// mistakes page
log('\n--- mistakes ---');
$('[data-nav="mistakes"]').click();
assert($('#view').textContent.includes('Mistake bank'), 'mistake bank renders');

// formulas
log('\n--- formulas ---');
$('[data-nav="formulas"]').click();
assert($$('.fcard').length > 55, 'formula sheet has many entries ('+$$('.fcard').length+')');
$('.fhead').click();
assert($('.fcard').classList.contains('open'), 'formula cards expand');

// exam
log('\n--- exam ---');
// the old practice "Mock paper" is now the real board paper with its own blueprint
$('[data-nav="board"]').click();
assert($('[data-board="half"]'), 'board paper setup mounted');
$('[data-board="half"]').click();
assert($('#board-next'), 'board paper question mounted');
for (let i=0;i<40;i++){
  const o = $$('#board-zone .opt');
  const n = $('#board-in');
  if (o.length) o[0].click();
  else if (n){ n.value='1'; n.dispatchEvent(new window.Event('input')); }
  const b = $('#board-next');
  if (!b) break;
  b.click();
}
assert(/\d+ \/ \d+/.test($('#view').textContent), 'board paper result rendered with a mark out of the total');
log('  result text: ' + ($('#view h1')?.textContent || '').trim());

// home after everything
log('\n--- home ---');
$('[data-nav="home"]').click();
assert($('#view').textContent.includes('Syllabus mastery'), 'home renders with mastery');

log('\n=== errors: ' + errors.length + ' ===');
if (errors.length) { errors.forEach(e=>log('  ! '+e)); process.exit(1); }
log('ALL DOM CHECKS PASSED');
