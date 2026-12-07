// ============ the board-exam screen: paper, timer, marks, gaps ============
/**
 * A real sitting: the whole paper in order, a countdown, a question navigator,
 * flags for review, and no feedback until the three hours are up (or you submit).
 * Marks are the board's marks, section by section, and the result ends with the
 * one list that matters — every mark you dropped, with the topic that dropped it.
 *
 * The screen is generated from the blueprint in engine/exam.js, so a paper for
 * Chemistry, Physics, Maths, English 1 and English 2 all look and score the same
 * way, and each can be re-sat as many times as the learner wants.
 */
import { esc, LETTERS } from './components.js';
import { buildExam, scoreExam, BLUEPRINTS, blueprintTotal } from '../engine/exam.js';

const pad = (n) => String(n).padStart(2, '0');
const clock = (secs) => {
  const s = Math.max(0, Math.round(secs));
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
};
const mmssHour = (secs) => `${Math.floor(secs / 3600)}:${pad(Math.floor((secs % 3600) / 60))}:${pad(secs % 60)}`;

/* ---------------- history: every sitting is kept, so progress is provable ---------------- */
const HISTORY_KEY = 'allchemist.board.v1';
function readHistory() {
  try {
    const raw = globalThis.localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function writeHistory(h) {
  try { globalThis.localStorage.setItem(HISTORY_KEY, JSON.stringify(h)); } catch { /* ignore */ }
}
export const examHistory = (subject) => (readHistory()[subject] || []);
export function logSitting(subject, entry) {
  const h = readHistory();
  const list = (h[subject] ||= []);
  list.unshift(entry);
  h[subject] = list.slice(0, 40);
  writeHistory(h);
}

/* ---------------- setup screen ---------------- */
export function examSetupHtml(subject, { questions, records, accent, name }) {
  const bp = BLUEPRINTS[subject];
  if (!bp) return '<p>No board blueprint for this paper.</p>';
  const hist = examHistory(subject);
  const best = hist.length ? Math.round(Math.max(...hist.map((h) => (h.pct <= 1 ? h.pct * 100 : h.pct)))) : 0;
  const last = hist[0];
  const total = blueprintTotal(bp);
  return `
    <div class="subj-hero" style="--acc:${accent};padding:20px 24px">
      <div class="sh-l">
        <span class="sh-kicker">${esc(bp.code)}</span>
        <h2 style="margin:6px 0 6px;font-size:26px">${esc(bp.name)}</h2>
        <p>Exactly the board's structure: <b>${total} marks</b> in <b>${bp.minutes} minutes</b>, every section, every internal choice. Nothing is revealed until you submit — and every mark you drop is logged against the topic that dropped it.</p>
      </div>
      <div class="sh-r" style="text-align:center">
        <div style="font-size:34px;font-weight:800">${best ? `${best}%` : '—'}</div>
        <div class="tiny">best sitting</div>
        ${last ? `<div class="tiny" style="margin-top:6px">last: ${last.got}/${last.max} (${Math.round(last.pct <= 1 ? last.pct * 100 : last.pct)}%)${last.losses ? ` · ${last.losses} marks lost` : ''}</div>` : ''}
      </div>
    </div>

    <div class="grid g2" style="margin-top:16px">
      <div class="card">
        <h3>⏱ Full paper, exam conditions</h3>
        <p style="font-size:13px">${total} marks · ${bp.minutes} minutes · countdown running · no feedback until the end. This is the sitting that tells the truth.</p>
        <div class="row">
          <button class="btn primary big" data-board="timed">Start the ${bp.minutes} minutes</button>
          <button class="btn big" data-board="untimed">Same paper, no timer</button>
        </div>
      </div>
      <div class="card">
        <h3>🎯 Half paper</h3>
        <p style="font-size:13px">Sections A and B only, half the marks and half the time — the right length for a school night.</p>
        <div class="row"><button class="btn big" data-board="half">Start the half paper</button></div>
      </div>
    </div>

    <h2 style="margin-top:26px">The blueprint</h2>
    <div class="grid g3">
      ${bp.sections.map((s) => {
        const marks = s.pairs.reduce((a, [m, c]) => a + m * c, 0);
        return `<div class="card">
          <div class="row" style="justify-content:space-between"><b style="font-size:13.5px">${esc(s.title)}</b><span class="chip">${marks} marks</span></div>
          <p class="tiny" style="margin:8px 0 0">${esc(s.note || '')}</p>
        </div>`;
      }).join('')}
    </div>

    ${hist.length ? `<h2 style="margin-top:26px">Your sittings</h2>
      <div class="card" style="padding:0;overflow:hidden">
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead><tr style="text-align:left;color:var(--dim);font-size:11.5px">
            <th style="padding:10px 14px">When</th><th>Mark</th><th>%</th><th>Dropped</th><th>Weakest section</th></tr></thead>
          <tbody>
            ${hist.slice(0, 8).map((h) => `<tr style="border-top:1px solid var(--line)">
              <td style="padding:9px 14px">${new Date(h.at).toLocaleDateString()} ${new Date(h.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
              <td><b>${h.got}/${h.max}</b></td>
              <td>${h.pct}%</td>
              <td>${h.losses} question${h.losses === 1 ? '' : 's'}</td>
              <td class="tiny">${esc(h.weakest || '—')}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>` : ''}
  `;
}

/* ---------------- the runner ---------------- */
export function createRunner() {
  return { paper: null, i: 0, review: [], answers: {}, flagged: new Set(), alt: new Set(), endsAt: 0, timer: null, timed: true };
}

/** HTML for the current question of a sitting */
export function examRunHtml(run, { accent }) {
  const { paper } = run;
  const slot = paper.slots[run.i];
  if (!slot) return '<p>No question.</p>';
  const sec = paper.sections.find((s) => s.key === slot.section);
  const done = Object.keys(run.answers).length;
  const left = run.timed ? Math.max(0, run.endsAt - Date.now()) / 1000 : null;
  return `
    <div class="qwrap">
      <div class="hud">
        <button class="btn ghost" id="board-quit" style="padding:8px 12px;font-size:12.5px">← Abandon</button>
        <span class="pill">${esc(paper.name)}</span>
        ${run.timed ? `<span class="pill" id="board-clock">${mmssHour(left * 1000 / 1000)}</span>` : '<span class="pill">no timer</span>'}
        <span style="flex:1"></span>
        <span class="chip">${done}/${paper.slots.length} answered</span>
        <span class="mono dim-lock">Q${slot.n}</span>
      </div>
      <div class="bar" style="margin-bottom:18px"><i style="width:${((run.i + 1) / paper.slots.length) * 100}%"></i></div>

      <div class="qmeta">
        <span class="chip" style="color:${accent};border-color:${accent}44;background:${accent}18">${esc(sec ? sec.title.split('·')[0].trim() : '')}</span>
        <span class="chip">${slot.marks} mark${slot.marks === 1 ? '' : 's'}</span>
        <span class="chip">${esc(currentQuestion(run, slot).t || '')}</span>
        ${slot.choose ? `<span class="chip warn">OR — internal choice${run.alt && run.alt.has(slot.n) ? ' · alternative selected' : ''}</span>` : ''}
        <span style="flex:1"></span>
        <button class="btn ghost" id="board-flag" style="padding:6px 10px;font-size:12px">${run.flagged.has(slot.n) ? '⚑ flagged' : '⚐ flag for review'}</button>
      </div>
      ${slot.choose && slot.alt ? `<div class="card" style="margin:10px 0 14px;border-style:dashed">
        <div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center">
          <span class="tiny" style="text-transform:uppercase;letter-spacing:.08em">OR — answer either one, not both</span>
          <div class="row" style="gap:6px">
            <button class="btn ghost" data-either="0" style="padding:5px 10px;font-size:11.5px"${!run.alt || !run.alt.has(slot.n) ? ` id="either-current"` : ''}>the question above</button>
            <button class="btn ghost" data-either="1" style="padding:5px 10px;font-size:11.5px"${run.alt && run.alt.has(slot.n) ? ` id="either-current"` : ''}>this alternative</button>
          </div>
        </div>
        <p class="tiny" style="margin:8px 0 0">${run.alt && run.alt.has(slot.n)
          ? 'You are being marked on the alternative below.'
          : `Alternative: ${esc(slot.alt.q)}`}</p>
      </div>` : ''}
      <p class="qtext">${esc(currentQuestion(run, slot).q)}</p>
      <div id="board-zone"></div>
      <div class="row" style="margin-top:18px">
        <button class="btn" id="board-prev" ${run.i === 0 ? 'disabled' : ''}>← Back</button>
        <button class="btn primary" id="board-next">${run.i === paper.slots.length - 1 ? 'Finish & submit' : 'Save & next →'}</button>
        <span style="flex:1"></span>
        <button class="btn ghost" id="board-submit">Submit now</button>
      </div>
      <div class="card" style="margin-top:22px">
        <div class="row" style="justify-content:space-between;align-items:center">
          <span class="tiny">Question navigator — answer anything in any order.</span>
          <span class="tiny">⚑ flagged · ● answered · ○ untouched</span>
        </div>
        <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:10px">
          ${paper.slots.map((s, idx) => {
            const answered = run.answers[s.n] !== undefined && run.answers[s.n] !== '';
            const flag = run.flagged.has(s.n);
            const on = idx === run.i;
            return `<button class="btn ghost" data-goto="${idx}" style="padding:5px 9px;font-size:11.5px;${on ? `border-color:${accent};color:${accent}` : ''}">${flag ? '⚑' : answered ? '●' : '○'} ${s.n}</button>`;
          }).join('')}
        </div>
      </div>
    </div>`;
}

/** the question being sat: an internal-choice slot can be answered either way */
export function currentQuestion(run, slot) {
  if (slot && slot.choose && slot.alt && run && run.alt && run.alt.has(slot.n)) return slot.alt;
  return slot ? slot.q : {};
}

/** the answer box for the current slot — same shapes the graders understand */
export function examZoneHtml(slot, value) {
  const q = slot.q;
  if (q.type === 'mcq') {
    return `<div class="opts">${q.o.map((o, i) => `<button class="opt ${Number(value) === i ? 'sel' : ''}" data-i="${i}"><span class="k">${LETTERS[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  }
  if (q.type === 'numeric') {
    return `<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
      <input class="inp numeric" id="board-in" inputmode="decimal" placeholder="Your answer — any format" style="max-width:320px" value="${esc(String(value || ''))}"/>
      <span class="chip">${esc(q.unit || 'no unit')}</span>
    </div>`;
  }
  return `<textarea class="inp" id="board-in" rows="7" placeholder="Write the answer the way you would in the answer booklet.">${esc(String(value || ''))}</textarea>`;
}

/* ---------------- result ---------------- */
export function examResultHtml(paper, score, { accent, subject }) {
  const pct = Math.round(score.pct * 100);
  const bySection = score.sections.map((s) => ({ ...s, pct: s.max ? s.got / s.max : 0 }));
  const weakest = bySection.slice().sort((a, b) => a.pct - b.pct)[0];
  const cls = pct >= 100 ? 'ok' : pct >= 85 ? 'good' : pct >= 60 ? 'warn' : 'bad';
  return `
    <div style="max-width:860px;margin:0 auto">
      <div style="text-align:center;padding:14px 0 22px">
        <div style="font-size:46px">${pct === 100 ? '🏆' : pct >= 85 ? '🎯' : pct >= 60 ? '📈' : '🧱'}</div>
        <h1 style="font-size:38px;margin:6px 0">${score.got} / ${score.max}</h1>
        <p style="font-size:15px;margin:0"><b>${pct}%</b> · ${score.losses.length} question${score.losses.length === 1 ? '' : 's'} cost you marks</p>
        <p style="max-width:600px;margin:10px auto 0">${pct === 100
          ? 'A clean hundred on a full board paper. Repeat it once more tomorrow and it is yours for real.'
          : pct >= 85 ? 'Close. The list below is exactly what stands between you and 100 — nothing else matters today.'
          : pct >= 60 ? 'A real base, but the board would not call this 100. Work the loss list top to bottom; each item comes back until it is secured twice.'
          : 'Do not sit another paper yet — close this list first, then re-sit. Same paper, better ledger.'}</p>
        <div class="row" style="justify-content:center;margin-top:16px">
          ${score.losses.length ? `<button class="btn primary big" id="board-drill">Drill every mark I dropped (${score.losses.length})</button>` : ''}
          <button class="btn big" data-board="again">Sit another paper</button>
          <button class="btn ghost big" data-nav="${subject === 'chem' ? 'home' : `${subject}-practice`}">Back to practice</button>
        </div>
      </div>

      <h2>Section by section</h2>
      <div class="grid g2">
        ${bySection.map((s) => `<div class="card">
          <div class="row" style="justify-content:space-between"><b style="font-size:13px">${esc(s.title)}</b>
            <span class="chip ${s.pct >= 0.999 ? 'good' : s.pct >= 0.6 ? 'warn' : 'bad'}">${Math.round(s.got * 2) / 2}/${s.max}</span></div>
          <div class="bar" style="margin-top:10px"><i style="width:${Math.round(s.pct * 100)}%;background:${s.pct >= 0.999 ? 'var(--good)' : s.pct >= 0.6 ? '#fbbf24' : 'var(--bad)'}"></i></div>
        </div>`).join('')}
      </div>

      ${score.losses.length ? `<h2 style="margin-top:26px">Every mark you dropped</h2>
        <p class="tiny">Marks are the board's, not a count of questions — a half-right answer scores half. These ${Math.round(score.losses.reduce((a, l) => a + l.marksLost, 0) * 10) / 10} marks <b>are</b> the gap: close them all and the same paper is ${score.max}/${score.max}. Each row is queued for drilling.</p>
        ${score.losses.map((l) => `<div class="mistake">
          <div class="mnum" style="color:${accent}">−${l.marksLost}</div>
          <div style="flex:1">
            <div class="row" style="gap:8px;margin-bottom:6px;flex-wrap:wrap">
              <span class="chip">${esc(l.topic || '')}</span>
              <span class="chip">${l.marks} mark${l.marks === 1 ? '' : 's'}</span>
              ${l.note ? `<span class="tiny">${esc(l.note)}</span>` : ''}
            </div>
            <div style="font-size:13.6px;color:var(--txt);line-height:1.55">${esc(l.q.q)}</div>
            <div style="font-size:12.8px;color:var(--good);margin-top:8px;line-height:1.6">✓ ${esc(l.q.type === 'mcq' ? l.q.o[l.q.c] : (l.q.a ?? ''))}${l.q.unit ? ` ${esc(l.q.unit)}` : ''}</div>
            ${l.q.e ? `<div class="tiny" style="margin-top:6px">${esc(l.q.e)}</div>` : ''}
          </div>
        </div>`).join('')}` : `<div class="card" style="text-align:center;padding:26px;margin-top:20px">
          <div style="font-size:34px">✨</div><b>Full marks. Nothing dropped, nothing left to learn on this paper.</b>
          <p class="tiny" style="margin-top:8px">Sit it again with a new seed — the questions change, the blueprint does not.</p>
        </div>`}
    </div>`;
}

export { scoreExam, buildExam, BLUEPRINTS };
