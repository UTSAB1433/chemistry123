import { grade } from '../engine/grade.js';
import { record, rec, mastery } from '../engine/state.js';
import { UNITS } from '../data/units.js';
import { OPTION_NOTES } from '../data/option-notes.js';

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const unitOf = (id) => UNITS.find((u) => u.id === id) || UNITS[0];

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

/* Last-resort reasons, so no option is ever left without a specific line.
   These describe the most common ways a wrong option fails in that unit. */
const FALLBACK = {
  solutions: 'contradicts the colligative relationship the question is testing',
  electro: 'gets the electrode, sign or Nernst term wrong',
  kinetics: 'misreads the rate law or the order',
  dfblock: 'misstates the configuration or oxidation state',
  coord: 'gets the coordination number, field strength or hybridisation wrong',
  halo: 'gets the mechanism, its stereochemistry or the reagent wrong',
  alcohol: 'gets the reagent, the product or the order of reactivity wrong',
  aldehydes: 'gets the product, the reagent or the oxidation level wrong',
  amines: 'gets the class of amine, the reagent or the basicity order wrong',
  bio: 'gets the biomolecule, its linkage or its property wrong',
};

function optionNotes(q) {
  const stored = OPTION_NOTES[q.id];
  return q.o.map((text, i) => {
    if (i === q.c) return null;
    if (stored && stored[i]) return stored[i];
    const why = FALLBACK[q.unit] || 'does not fit the chemistry in the question';
    return `“${text}” ${why}.`;
  });
}

/**
 * The full model answer for any item:
 *   .ma-head   the right answer, stated plainly
 *   .ma-why    why it is right
 *   .ma-opts   every option, marked right/wrong, each wrong one explained
 *   details    for written items — the points the checker looks for
 */
export function modelAnswerHtml(q) {
  if (q.type === 'mcq') {
    const notes = optionNotes(q);
    const rows = q.o.map((text, i) => {
      const ok = i === q.c;
      return `<li class="ma-opt ${ok ? 'ok' : 'no'}">
        <span class="ma-k">${LETTER[i]}</span>
        <span class="ma-ot">${esc(text)}</span>
        <span class="ma-verdict">${ok ? '\u2713 correct' : '\u2717 wrong'}</span>
        <span class="ma-reason">${ok ? 'This is the answer — see the reasoning above.' : esc(notes[i])}</span>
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
  return `
    <div class="ma-why">${esc(q.a || '')}</div>
    ${keys ? `<details class="ma-more"><summary>Key points the checker looks for</summary>
      <ul class="ma-list ma-keys">${keys}</ul></details>` : ''}`;
}

/* one live keyboard handler at a time */
let keyHandler = null;
export function clearKeys() {
  if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
}

/**
 * Renders one question into `host` and handles answering.
 * onDone(ok, partial) called after the learner confirms & sees feedback.
 */
export function renderQuestion(host, q, { onDone, index, total, autoFocus = true, onExit } = {}) {
  const u = unitOf(q.unit);
  const r = rec(q.id);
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
        <input class="inp numeric" id="num" inputmode="decimal" placeholder="Type the value… e.g. 2.5e5" style="max-width:320px" ${autoFocus ? 'autofocus' : ''}/>
        <span class="chip">${esc(q.unit || 'no unit')}</span>
      </div>
      <p class="tiny" style="margin-top:10px">Scientific notation allowed: 2.5e5 or 2.5x10^5. Sign matters.</p>`;
    const inp = zone.querySelector('#num');
    inp.oninput = () => { value = inp.value; submit.disabled = !inp.value.trim(); };
    inp.onkeydown = (e) => { if (e.key === 'Enter' && inp.value.trim()) submit.click(); };
    submit.disabled = true;
  } else {
    zone.innerHTML = `<textarea class="inp" id="txt" rows="6" placeholder="Write your answer the way you would in the board paper — include the equation, condition or reason." ${autoFocus ? 'autofocus' : ''}></textarea>
      <p class="tiny" style="margin-top:10px">Estimated checker: it scores your key points and vocabulary against the model answer.</p>`;
    const ta = zone.querySelector('#txt');
    ta.oninput = () => { value = ta.value; submit.disabled = ta.value.trim().length < 2; };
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
    const icon = ok ? '✅' : partial ? '🟡' : '❌';
    const head = ok ? 'Correct' : partial ? 'Almost' : 'Not yet';
    const label = q.type === 'mcq' ? 'Model answer & reason' : q.type === 'numeric' ? 'Working & value' : 'Model answer';
    fb.innerHTML = `
      <div class="verdict ${cls}">
        <div class="vh">${icon} ${head}${q.type === 'text' && typeof score === 'number' ? ` · estimated ${score}%` : ''}</div>
        <div class="vb">${esc(note || '')}</div>
      </div>
      <div class="verdict ${ok ? 'ok' : 'partial'}">
        <div class="vh">📘 ${label}</div>
        <div class="vb">${modelAnswerHtml(q)}</div>
      </div>
      ${ok ? '' : `<div class="row" style="margin-top:14px">
        <button class="btn big primary" id="next">Got it → next</button>
        <span class="dim-lock">This item will come back to you until you get it twice in a row.</span>
      </div>`}
      ${ok ? `<div class="row" style="margin-top:14px"><button class="btn big primary" id="next">Next →</button></div>` : ''}
    `;
    const nb = fb.querySelector('#next');
    if (nb) nb.onclick = () => onDone && onDone(ok, partial);
    renderMark(host, q);
    return ok;
  }

  function renderMark(container, question) {
    const m = mastery(question);
    const div = document.createElement('div');
    div.className = 'row';
    div.style.marginTop = '14px';
    div.innerHTML = `<span class="chip">${question.src ? '📄 ' + esc(question.src) : ''}</span>
      <span class="chip ${m > 0.7 ? 'good' : m > 0.35 ? 'warn' : 'bad'}">mastery ${Math.round(m * 100)}%</span>`;
    container.appendChild(div);
  }

  submit.onclick = () => {
    if (answered) return;
    let res;
    if (q.type === 'mcq') res = grade(q, value);
    else res = grade(q, value);
    record(q.id, res.ok, res.partial);
    finish(res.ok, res.partial, res.note, res.score);
  };

  host.querySelector('#skip').onclick = () => {
    if (answered) return;
    record(q.id, false, false);
    finish(false, false, 'Skipped. Learn the model answer, then it comes back.', undefined);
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
