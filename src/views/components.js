import { grade, readBack } from '../engine/grade.js';
import { record, rec, mastery } from '../engine/state.js';
import { awardAnswer, awardProven } from '../engine/grind.js';
import { gradeScience } from '../engine/scitext.js';
import { gradeMath, looksLikeExpr } from '../engine/mathexpr.js';
import { storeFor } from '../engine/subjectstore.js';
import { UNITS } from '../data/units.js';
import { PHY_UNIT_BY_ID } from '../data/physics/units.js';
import { ENG1_UNIT_BY_ID, ENG2_UNIT_BY_ID } from '../data/english/units.js';

const ENG_UNIT_BY_ID = { ...ENG1_UNIT_BY_ID, ...ENG2_UNIT_BY_ID };
import { OPTION_NOTES } from '../data/option-notes.js';

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const PHY_UNIT_FALLBACK = {
  id: 'p-electrostatics', no: 1, name: 'Physics', emoji: '\u{1F52C}', accent: '#0ea5e9',
};
export const unitOf = (id) => UNITS.find((u) => u.id === id)
  || PHY_UNIT_BY_ID[id]
  || ENG_UNIT_BY_ID[id]           // English generated questions carry an English unit
  || UNITS[0] || PHY_UNIT_FALLBACK;

/** the mastery store that owns this question's subject */
const storeOf = (q) => (q.subject && q.subject !== 'chem' ? storeFor(q.subject) : null);
const recOf = (q) => {
  const st = storeOf(q);
  if (st) return st.rec(q.id);
  try { return rec(q.id); } catch { return {}; }
};
const masteryOf = (q) => {
  const st = storeOf(q);
  if (st) return st.mastery(q);
  try { return mastery(q); } catch { return 0; }
};

export function toast(msg, ms = 1800) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), ms);
}

export function ring(pct, color = '#7c5cff', size = 54) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const off = circ * (1 - Math.max(0, Math.min(1, pct)));
  return `<div class="ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="4"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="4"
        stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${off}"
        style="transition:stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1)"/>
    </svg>
    <div class="val">${Math.round(pct * 100)}%</div>
  </div>`;
}

export const LETTERS = ['A', 'B', 'C', 'D'];

/** Full model answer for any question type: correct option, working, key points. */
const LETTER = ['A', 'B', 'C', 'D', 'E', 'F'];

/* A wrong option is explained by its SHAPE, not by a subject-wide label. The
   old text said “does not fit the chemistry in the question” for every subject
   and every option — which is not an explanation, it is a shrug. These read the
   option itself and name what is wrong with it. */

const STOPS = new Set('the a an of and or is are was were be to in on at for with by from that this it its as if then than so such into their there any all both each more most not no nor but do does did have has had will would can could should may might must which who whom what when where why how use used given answer therefore hence thus means because since while we you they he she'.split(/\s+/));

const contentWords = (x) => String(x).toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/)
  .filter((w) => w.length > 3 && !STOPS.has(w));

/** the number a string denotes, understanding 2.5 × 10⁻⁷ as well as 2.5e-7 */
function valueOf(x) {
  const raw = String(x).replace(/\s/g, '');
  const sci = raw.match(/^(-?\d+(?:\.\d+)?)×10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/);
  if (sci) {
    const exp = Number(sci[2].replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (d) => (d === '⁻' ? '-' : String('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d)))));
    return Number(sci[1]) * 10 ** exp;
  }
  const plain = raw.match(/^-?\d+(?:\.\d+)?(?:e-?\d+)?$/i);
  return plain ? Number(raw) : null;
}

const sup = (n) => String(n).replace(/-/g, '⁻').replace(/[0-9]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);

/**
 * Why this option is wrong, said in terms of the option itself. The rules run
 * from the most specific evidence to the least: a number that is off by a
 * power of ten says something different from a sentence in the wrong word
 * order, and neither should be answered with a generic shrug.
 */
function distanceNote(q, text, right) {
  const t = String(text).trim();
  const r = String(right).trim();

  /* ---- 1. numbers: the answer is a value, so the error is in the value ---- */
  const a = valueOf(t);
  const b = valueOf(r);
  if (a != null && b != null && a !== b) {
    const ratio = Math.abs(a / b);
    if (a === -b) return 'has the right size and the wrong sign — check which direction the quantity points';
    const log = b !== 0 && ratio > 0 ? Math.log10(ratio) : null;
    if (log != null && Math.abs(log - Math.round(log)) < 0.02 && Math.round(log) !== 0) {
      return `is ${Math.round(log) > 0 ? 'too large' : 'too small'} by a factor of 10${sup(Math.abs(Math.round(log)))} — a units or power-of-ten slip rather than an arithmetic one`;
    }
    if (Math.abs(a - b) < Math.abs(b) * 0.12) return 'is too close to be a different method: one factor was doubled, or a single term was dropped';
    if (ratio < 1) return 'is too small, which is what happens when a quantity is divided that should have been multiplied';
    return 'is too large, which is what happens when a factor is used twice or a denominator is inverted';
  }

  /* ---- 2. wordy options: same words in the wrong order, or the wrong link ---- */
  const tw = contentWords(t);
  const rw = contentWords(r);
  const sortedSame = tw.length >= 3 && tw.slice().sort().join(' ') === rw.slice().sort().join(' ');
  if (sortedSame) {
    return 'uses the same words as the right option in a different order — this question is testing word order, and only one order is grammatical';
  }
  if (/\bthan\b/i.test(r) && !/\bthan\b/i.test(t) && tw.length >= 3) {
    return 'pairs the opening with the wrong link word; this construction takes “than”, not “when”, “then” or “that”';
  }
  if (/no sooner|hardly|scarcely|not only|little|never|seldom/i.test(r) && tw.length >= 3) {
    const opening = t.split(/\s+/).slice(0, 3).join(' ');
    if (!/\b(had|did|does|do|is|was|were|are|has|have)\b/i.test(opening)) {
      return 'keeps the ordinary statement order; this construction reverses subject and auxiliary, and without that reversal the sentence is ungrammatical';
    }
    if (/\b(rang|sang|began|went|came|took|wrote|spoke)\b/i.test(t)) {
      return 'uses the simple past after the auxiliary, but the tense that goes with this construction is the past perfect (“had rung”)';
    }
  }

  /* ---- 3. theory options: a claim made too strong, or a definition reversed ---- */
  if (/\bonly\b/i.test(t) && !/\bonly\b/i.test(r)) return 'adds “only”, which shrinks a general rule into a special case and makes the statement false as written';
  if (/\b(always|every|all|never|none|impossible|cannot)\b/i.test(t) && !/\b(always|every|all|never|none|impossible|cannot)\b/i.test(r)) {
    const word = t.match(/\b(always|every|all|never|none|impossible|cannot)\b/i)[0].toLowerCase();
    return `states an absolute (“${word}”) where the truth has conditions — the right option keeps the condition in`;
  }
  if (/\bnot\b/i.test(t) && !/\bnot\b/i.test(r)) return 'negates a statement that should be affirmative, which reverses its meaning';
  if (!/\bnot\b/i.test(t) && /\bnot\b/i.test(r)) return 'drops the negation the right option relies on, so it says the opposite thing';

  /* ---- 4. last resort: name the idea this option leaves out ---- */
  const missing = rw.filter((w) => !tw.includes(w)).slice(0, 2);
  if (missing.length) {
    return `leaves out ${missing.map((w) => `“${w}”`).join(' and ')}, which is the part of the answer this question is actually marking`;
  }
  return 'is a restatement rather than an answer — it repeats the question instead of resolving it';
}

export function optionNotes(q) {
  const stored = OPTION_NOTES[q.id];
  const right = q.o[q.c];
  return q.o.map((text, i) => {
    if (i === q.c) return null;
    if (stored && stored[i]) return stored[i];
    const note = distanceNote(q, text, right);
    return note.endsWith('.') ? note.charAt(0).toUpperCase() + note.slice(1) : `It ${note}.`;
  });
}

/**
 * The full model answer for any item:
 *   .ma-head   the right answer, stated plainly
 *   .ma-why    why it is right
 *   .ma-opts   every option, marked right/wrong, each wrong one explained
 *   details    for written items — the points the checker looks for
 */

/** The keypad markup a phone student needs; also used by the formula drill. */
export function numericPadHtml() {
  const keys = [
    ['7', '8', '9', '\u00f7'],
    ['4', '5', '6', '\u00d7'],
    ['1', '2', '3', '\u2212'],
    ['.', '0', 'e', '^'],
    ['\u207b\u00b9', '(', ')', 'del'],
  ];
  return `<div class="numpad">
    ${keys.map((row) => row.map((k) => {
      const label = k === 'del' ? '\u232b' : k === 'e' ? '\u00d710\u207f' : k;
      const cls = /^[0-9.]$/.test(k) ? 'np-digit' : k === 'del' ? 'np-del' : 'np-op';
      return `<button type="button" class="${cls}" data-np="${k}">${label}</button>`;
    }).join('')).join('')}
  </div>
  <div class="np-quick">
    ${['e-6', 'e-5', 'e-4', 'e-3', 'e-2', 'e-1'].map((x) => `<button type="button" class="npq" data-np-ins="${x}">${x}</button>`).join('')}
  </div>`;
}

/** Wire a keypad inside `host` to `inp`, reporting every change through `onChange`. */
export function wireNumericPad(host, inp, onChange) {
  if (!inp) return;
  const insert = (text) => {
    const at = inp.selectionStart ?? inp.value.length;
    const end = inp.selectionEnd ?? inp.value.length;
    inp.value = inp.value.slice(0, at) + text + inp.value.slice(end);
    const caret = at + text.length;
    inp.focus();
    inp.setSelectionRange?.(caret, caret);
    if (onChange) onChange();
  };
  host.querySelectorAll('[data-np]').forEach((b) => {
    b.onclick = () => {
      const k = b.dataset.np;
      if (k === 'del') {
        const at = inp.selectionStart ?? inp.value.length;
        const end = inp.selectionEnd ?? inp.value.length;
        if (at !== end) inp.value = inp.value.slice(0, at) + inp.value.slice(end);
        else if (at > 0) inp.value = inp.value.slice(0, at - 1) + inp.value.slice(at);
        inp.focus();
        inp.setSelectionRange?.(Math.max(0, at - 1), Math.max(0, at - 1));
        if (onChange) onChange();
        return;
      }
      if (k === 'e') return insert('e-');
      if (k === '\u00f7') return insert('/');
      if (k === '\u00d7') return insert('*');
      if (k === '\u2212') return insert('-');
      if (k === '\u207b\u00b9') return insert('^-1');
      return insert(k);
    };
  });
  host.querySelectorAll('[data-np-ins]').forEach((b) => {
    b.onclick = () => insert(b.getAttribute('data-np-ins') || '');
  });
}

export function modelAnswerHtml(q) {
  if (q.type === 'mcq') {
    const notes = optionNotes(q);
    const rows = q.o.map((text, i) => {
      const ok = i === q.c;
      return `<li class="ma-opt ${ok ? 'ok' : 'no'}">
        <span class="ma-k">${LETTER[i]}</span>
        <span class="ma-ot">${esc(text)}</span>
        <span class="ma-verdict">${ok ? 'correct' : 'wrong'}</span>
        <span class="ma-reason">${ok ? 'the right answer — the reasoning is above' : esc(notes[i])}</span>
      </li>`;
    }).join('');
    return `
      <div class="ma-head">${LETTER[q.c]}) ${esc(q.o[q.c])}</div>
      <div class="ma-why">${esc(q.e || '')}</div>
      <div class="ma-opts-head">Every option, checked</div>
      <ul class="ma-opts">${rows}</ul>`;
  }
  if (q.type === 'numeric') {
    return `
      <div class="ma-head">${esc(String(q.a))}${q.unit ? ' ' + esc(q.unit) : ''}</div>
      <div class="ma-why">${esc(q.e || '')}</div>`;
  }
  const keys = (q.keys || []).map((k) => `<li>${esc(k)}</li>`).join('');
  // Physics / Maths / English items carry a worked solution in `e` and the idea
  // being tested in `why`; show both so the answer teaches rather than restates.
  const model = q.subject && q.subject !== 'chem';
  const steps = Array.isArray(q.steps) && q.steps.length
    ? `<div class="ma-steps">${q.steps.map((x, i) => `<div><b>${i + 1}</b>${esc(x)}</div>`).join('')}</div>`
    : '';
  return `
    <div class="ma-why">${esc(model ? (q.e || q.a || '') : (q.a || ''))}</div>
    ${model && q.a && q.e ? `<div class="ma-alt"><b>The model answer, in exam words</b><div>${esc(q.a)}</div></div>` : ''}
    ${steps}
    ${model && q.why ? `<div class="ma-idea"><b>The idea being tested</b><div>${esc(q.why)}</div></div>` : ''}
    ${keys ? `<details class="ma-more"><summary>Key points the checker looks for</summary>
      <ul class="ma-list ma-keys">${keys}</ul></details>` : ''}`;
}

/* one live keyboard handler at a time */
let keyHandler = null;
export function clearKeys() {
  if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
}


/**
 * "to 2 s.f." means "write the answer rounded to two significant figures" -
 * two digits that carry meaning, counting from the first non-zero digit.
 * The phrase lives in the question, so it needs decoding right under the box.
 */
function precisionHintHtml(q) {
  const text = String(q.q || '');
  const sf = /to (\d) s\.?f\.?/i.exec(text);
  const dp = /to (\d) d\.?p\.?/i.exec(text);
  if (!sf && !dp) return '';
  if (sf) {
    return `<div class="prec-hint"><b>${sf[1]} s.f.</b> = ${sf[1]} significant figures — the first ${sf[1]} digits that carry meaning, counted from the first non-zero one.
      Type e.g. <b>7.2</b> not 7.200; <b>0.80</b> not 0.8, because the 0 after the 8 is the second figure.
      Anything within the tolerance is accepted, so an exact value never costs you.</div>`;
  }
  return `<div class="prec-hint"><b>${dp[1]} d.p.</b> = ${dp[1]} decimal places after the point. Type e.g. <b>7.25</b>.</div>`;
}

/**
 * Renders one question into `host` and handles answering.
 * onDone(ok, partial) called after the learner confirms & sees feedback.
 */
/** a floating "+12 XP" on the question card — the reward has to be visible */
function paintXpPop(host, award) {
  if (!award || !host || !host.isConnected) return;
  const pop = document.createElement('div');
  pop.className = 'xp-pop';
  pop.innerHTML = `+${award.gains} XP${award.combo > 1 ? `<span class="xp-combo">x${award.combo}</span>` : ''}`;
  host.appendChild(pop);
  setTimeout(() => { if (pop.isConnected) pop.remove(); }, 1300);

}

/**
 * The Next button inside a question card used to be wired only where the card
 * was CREATED (`nb.onclick = …` in finish()). Any repaint of the screen — a
 * theme toggle, a cloud sync finishing, returning from another view — rebuilt
 * the card and printed the verdict again without re-attaching the handler, so
 * the student was left with a Next button that did nothing. The same bug hit
 * the formula drill. It is wired by DELEGATION here, once, so a button rebuilt
 * by any repaint still works.
 *
 * `onDone` is kept on the host element, because the handler that survives the
 * repaint is not the closure that rendered this particular card.
 */
const REGISTERED = new Set();
function wireNextDelegation() {
  if (wireNextDelegation.done) return;
  wireNextDelegation.done = true;
  document.addEventListener('click', (e) => {
    const hit = e.target && e.target.closest ? e.target.closest('button#next') : null;
    if (!hit) return;
    // the host is whatever registerQuestion() last rendered into
    const registered = [...REGISTERED].filter((h) => h.isConnected).pop();
    const hostEl = hit.closest('[data-on-done]') || registered;
    const cb = hostEl && hostEl.__onDone;
    if (typeof cb !== 'function') return;
    e.preventDefault();
    // one advance per card, whichever path fired first
    if (hit.dataset.done === '1') return;
    hit.dataset.done = '1';
    cb(hit.dataset.ok === '1', hit.dataset.partial === '1');
  }, true);
}

export function renderQuestion(host, q, { onDone, index, total, autoFocus = true, onExit } = {}) {
  // the repaint-proof path: the callback travels with the host element
  if (host) {
    host.__onDone = typeof onDone === 'function' ? onDone : null;
    REGISTERED.add(host);
    if (host.__onDone) host.setAttribute('data-on-done', '1');
  }
  wireNextDelegation();
  const u = unitOf(q.unit);
  const r = recOf(q) || {};
  host.innerHTML = `
    <div class="qmeta">
      <span class="chip" style="color:${u.accent};border-color:${u.accent}44;background:${u.accent}18">${u.emoji} ${esc(u.name)}</span>
      <span class="chip">${esc(q.t || 'Recall')}</span>
      ${q.tag ? `<span class="chip src" title="Source">${esc(q.tag)}</span>` : ''}
      <span class="chip">L${q.lvl || 1}</span>
      ${r.wrong && !r.streak ? '<span class="chip bad">⚠ previously missed</span>' : ''}
      ${r.streak >= 2 ? '<span class="chip good">✓ locked in</span>' : ''}
      <span style="flex:1"></span>
      ${total ? `<span class="dim-lock mono">${index + 1} / ${total}</span>` : ''}
    </div>
    <p class="qtext">${esc(q.q)}</p>
    <div id="answer-zone"></div>
    <div id="feedback"></div>
    <div class="row" style="margin-top:18px">
      <button class="btn primary" id="submit">Check answer</button>
      <button class="btn ghost" id="skip">Skip / show answer</button>
      <span style="flex:1"></span>
      <button class="btn ghost" id="reveal">Show model answer</button>
      ${onExit ? '<button class="btn ghost" id="q-exit">Exit</button>' : ''}
    </div>
    <div id="after"></div>
  `;

  const zone = host.querySelector('#answer-zone');
  const fb = host.querySelector('#feedback');
  const after = host.querySelector('#after');
  const submit = host.querySelector('#submit');
  let value = null;
  let answered = false;

  if (q.type === 'mcq') {
    zone.innerHTML = `<div class="opts">${q.o
      .map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${LETTERS[i]}</span><span>${esc(o)}</span></button>`)
      .join('')}</div>`;
    zone.querySelectorAll('.opt').forEach((b) => {
      b.onclick = () => {
        if (answered) return;
        zone.querySelectorAll('.opt').forEach((x) => x.classList.remove('sel'));
        b.classList.add('sel');
        value = Number(b.dataset.i);
        submit.disabled = false;
      };
    });
    submit.disabled = true;
  } else if (q.type === 'numeric') {
    zone.innerHTML = `
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <input class="inp numeric" id="num" inputmode="text" placeholder="Your answer — any format" style="max-width:320px" ${autoFocus ? 'autofocus' : ''}/>
        <span class="chip">${esc(q.unit || 'no unit')}</span>
      </div>
      <div class="readback" id="num-read"></div>
      ${numericPadHtml()}
      ${precisionHintHtml(q)}
      <p class="tiny" style="margin-top:8px">
        All of these are accepted: <b>4.6e-6</b> · <b>4.6×10⁻⁶</b> · <b>4.6 x 10^-6</b> · <b>0.0000046</b> · <b>1/6</b> · <b>5%</b>.
        Units are optional; sign matters.
      </p>`;
    const inp = zone.querySelector('#num');
    const read = zone.querySelector('#num-read');
    const liveRead = () => {
      if (!read) return;
      const raw = inp.value.trim();
      if (!raw) { read.className = 'readback'; read.textContent = ''; return; }
      const back = readBack(raw);
      if (!back) { read.className = 'readback bad'; read.textContent = '\u26a0\ufe0f Not a number we can read yet'; return; }
      read.className = 'readback ok';
      read.innerHTML = `<span class="rb-arrow">\u2192</span> read as <b>${esc(back.text)}</b>`;
    };
    inp.oninput = () => { value = inp.value; submit.disabled = !inp.value.trim(); liveRead(); };
    inp.onkeydown = (e) => { if (e.key === 'Enter' && inp.value.trim()) submit.click(); };
    wireNumericPad(zone, inp, liveRead);
    submit.disabled = true;
  } else {
    const keyChips = (q.keys || []).slice(0, 6).map((k) => {
      const short = String(k).split(/[.,;:]/)[0].slice(0, 42);
      return `<button type="button" class="nbw" data-add="${esc(short)}">${esc(short)}</button>`;
    }).join('');
    zone.innerHTML = `<textarea class="inp" id="txt" rows="6" placeholder="Write your answer the way you would in the board paper — include the equation, condition or reason." ${autoFocus ? 'autofocus' : ''}></textarea>
      <div class="row" style="margin-top:8px;gap:10px">
        <span class="tiny" id="txt-count">0 characters</span>
        <span class="tiny dim-lock">Estimated checker: it scores your key points and vocabulary against the model answer.</span>
      </div>
      ${keyChips ? `<div class="namebank" style="margin-top:10px"><span class="nb-label">Ideas the answer should mention — tap to drop one in</span>${keyChips}</div>` : ''}`;
    const ta = zone.querySelector('#txt');
    const count = zone.querySelector('#txt-count');
    ta.oninput = () => {
      value = ta.value;
      submit.disabled = ta.value.trim().length < 2;
      if (count) count.textContent = `${ta.value.length} characters · ${ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0} words`;
    };
    zone.querySelectorAll('[data-add]').forEach((b) => {
      b.onclick = () => {
        const sep = ta.value && !/\s$/.test(ta.value) ? ' ' : '';
        ta.value += sep + b.getAttribute('data-add');
        ta.focus();
        ta.oninput();
      };
    });
  }

  function lockUi() {
    answered = true;
    submit.disabled = true;
    const row = submit.closest('.row');
    if (row) row.style.display = 'none';
    const inp = zone.querySelector('input, textarea');
    if (inp) inp.disabled = true;
    if (q.type === 'mcq') {
      zone.querySelectorAll('.opt').forEach((b, i) => {
        b.disabled = true;
        if (i === q.c) b.classList.add('ok');
        if (b.classList.contains('sel') && i !== q.c) b.classList.add('no');
      });
    }
  }

  function showModel() {
    fb.innerHTML = `<div class="verdict partial">
      <div class="vh">📘 Model answer${q.type === 'mcq' ? ' & reason' : ''}</div>
      <div class="vb">${modelAnswerHtml(q)}</div>
    </div>`;
  }

  function finish(ok, partial, note, score) {
    lockUi();
    const cls = ok ? 'ok' : partial ? 'partial' : 'no';
    const icon = ok ? '\u2705' : partial ? '\u{1F7E1}' : '\u274C';
    const head = ok ? 'Correct' : partial ? 'Almost \u2014 partly right' : 'Not yet';
    const label = q.type === 'mcq' ? 'Model answer & reason' : q.type === 'numeric' ? 'Working & value' : 'Model answer';
    const m = Math.round(masteryOf(q) * 100);
    // one compact result banner instead of two stacked boxes repeating "Correct"
    fb.innerHTML = `
      <div class="resultbar ${cls}">
        <span class="rb-icon">${icon}</span>
        <div class="rb-body">
          <div class="rb-head">${head}${q.type === 'text' && typeof score === 'number' ? ` \u00b7 estimated ${score}%` : ''}</div>
          ${note ? `<div class="rb-note">${esc(note)}</div>` : ''}
        </div>
        <div class="rb-chips">
          ${q.src ? `<span class="chip src">${esc(q.src)}</span>` : ''}
          <span class="chip ${m > 70 ? 'good' : m > 35 ? 'warn' : 'bad'}">mastery ${m}%</span>
        </div>
      </div>
      <div class="verdict ${ok ? 'ok' : partial}">
        <div class="vh">\u{1F4D8} ${label}</div>
        <div class="vb">${modelAnswerHtml(q)}</div>
      </div>
      <div class="row nextrow">
        <button class="btn big primary" id="next">${ok ? 'Next \u2192' : 'Got it \u2192 next'}</button>
        ${ok ? '' : '<span class="dim-lock">This item comes back until you get it twice in a row.</span>'}
      </div>`;
    // The button carries the RESULT on itself, so the delegated handler knows
    // whether the answer was right even if the card was rebuilt by a repaint and
    // this closure is no longer the one on screen.
    const nb = fb.querySelector('#next');
    if (nb) {
      nb.dataset.ok = ok ? '1' : '0';
      nb.dataset.partial = partial ? '1' : '0';
      nb.dataset.done = '0';
    }
    return ok;
  }

  submit.onclick = () => {
    if (answered) return;
    let res;
    if (q.type === 'text' && q.subject && q.subject !== 'chem') {
      // a maths answer is an expression: compare values, don't count words
      const exprQuestion = q.expr || (q.subject === 'math' && !q.sciAnswer && looksLikeExpr(q.a));
      res = exprQuestion ? gradeMath(q, value) : gradeScience(q, value);
    } else {
      res = grade(q, value);
    }
    const st = storeOf(q);
    const before = recOf(q) || {};
    const wasNew = !before.seen;
      if (st) st.record(q.id, res.ok, res.partial, q);
      else record(q.id, res.ok, res.partial);
    const after = recOf(q) || {};
    // XP is earned here, where a real question was just answered — one place,
    // so no subject can quietly stop paying out
    const award = awardAnswer({ subject: q.subject || 'chem', ok: res.ok, firstTry: wasNew || (before.streak || 0) === 0 });
    if (res.ok && (after.right || 0) >= 2 && (after.streak || 0) >= 2 && !(before.right >= 2 && (before.streak || 0) >= 2)) {
      awardProven(q.subject || 'chem', 1);
    }
    finish(res.ok, res.partial, res.note, res.score);
    paintXpPop(host, award);
  };

  host.querySelector('#skip').onclick = () => {
    if (answered) return;
    const st0 = storeOf(q);
    if (st0) st0.record(q.id, false, false, q); else record(q.id, false, false);
    const awardSkip = awardAnswer({ subject: q.subject || 'chem', ok: false });
    finish(false, false, 'Skipped. Learn the model answer, then it comes back.', undefined);
    paintXpPop(host, awardSkip);
  };

  host.querySelector('#reveal').onclick = () => { if (!answered) showModel(); };
  const exitBtn = host.querySelector('#q-exit');
  if (exitBtn && onExit) exitBtn.onclick = () => onExit();

  /* keyboard: 1-4 / a-d to pick, Enter to check or advance */
  clearKeys();
  keyHandler = (e) => {
    if (!host.isConnected) { clearKeys(); return; }
    if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) {
      if (e.key === 'Enter') {
        if (!answered) { if (!submit.disabled) submit.click(); }
        else host.querySelector('#next')?.click();
      }
      return;
    }
    if (q.type === 'mcq' && !answered) {
      const idx = /^[1-4]$/.test(e.key) ? Number(e.key) - 1 : /^[a-d]$/i.test(e.key) ? 'abcd'.indexOf(e.key.toLowerCase()) : -1;
      if (idx >= 0) {
        const b = zone.querySelectorAll('.opt')[idx];
        if (b) { b.click(); e.preventDefault(); }
      }
    }
    if (e.key === 'Enter') {
      if (!answered && !submit.disabled) { submit.click(); e.preventDefault(); }
      else if (answered) { host.querySelector('#next')?.click(); e.preventDefault(); }
    }
  };
  document.addEventListener('keydown', keyHandler);

  return { lockUi, showModel };
}
