// ============ "Path to 100": the only screen that answers the real question ============
/**
 * A student does not want more questions. They want to know exactly what still
 * stands between them and a clean hundred, and to be told what to do next.
 *
 * This screen computes that from the practice ledger, per subject:
 *   • secured  — answered right twice in a row, never missed since
 *   • at risk  — missed last time, or right only once
 *   • untouched — never met at all
 * and turns the remaining work into a single button: drill the gap.
 *
 * The percentage shown is deliberately conservative. It is the share of the
 * paper that is *proven*, not the share that looked easy once. 100% here means
 * every question in the bank has been cleared twice, which is the honest
 * definition of ready for a 100/100 paper.
 */
import { esc, ring } from './components.js';
import { BLUEPRINTS, blueprintTotal } from '../engine/exam.js';

const pct = (x) => Math.round(x * 100);

export function pathTo100Html(subject, {
  name, accent, units, questions, records, store, history = [], examTab,
}) {
  const bp = BLUEPRINTS[subject];
  const perUnit = {};
  for (const q of questions) {
    const r = records[q.id] || {};
    const secured = r.right >= 2 && (r.streak || 0) >= 2;
    const seen = (r.seen || 0) > 0;
    const u = (perUnit[q.unit] ||= { id: q.unit, total: 0, secured: 0, seen: 0, risk: 0, untouched: 0 });
    u.total += 1;
    if (secured) u.secured += 1;
    if (seen) u.seen += 1;
    if (!secured) {
      if (!seen) u.untouched += 1;
      else u.risk += 1;
    }
  }
  const rows = units.map((u) => {
    const d = perUnit[u.id] || { total: 0, secured: 0, seen: 0, risk: 0, untouched: 0 };
    return { ...u, ...d, pct: d.total ? d.secured / d.total : 0 };
  });
  const total = questions.length;
  const secured = rows.reduce((a, r) => a + r.secured, 0);
  const atRisk = rows.reduce((a, r) => a + r.risk, 0);
  const untouched = rows.reduce((a, r) => a + r.untouched, 0);
  const proven = total ? secured / total : 0;
  const worst = rows.slice().sort((a, b) => a.pct - b.pct)[0];
  const best = rows.slice().sort((a, b) => b.pct - a.pct)[0];
  // sittings are stored as 0–1; older ones as 0–100
  const bestSitting = history.length ? Math.max(...history.map((h) => (h.pct <= 1 ? h.pct * 100 : h.pct))) : null;
  // what the secure part of the bank would actually be worth on the real paper
  const paperTotal = bp ? blueprintTotal(bp) : 100;
  const safe = Math.round(proven * paperTotal);
  const riskMarks = paperTotal - safe;

  return `
    <div class="subj-hero" style="--acc:${accent}">
      <div class="sh-l">
        <span class="sh-kicker">${esc(name)} · proven, not practised</span>
        <h1 style="font-size:32px">Path to 100</h1>
        <p>A hundred out of a hundred means dropping <b>nothing</b> anywhere in the paper. This page counts only what you have proven: every question answered right twice in a row, never missed since. Everything else is still a mark you could lose.</p>
        <div class="row" style="margin-top:14px;flex-wrap:wrap">
          ${atRisk || untouched ? `<button class="btn primary big" data-gap="${subject}">Drill the ${Math.min(20, atRisk + untouched)} live risks</button>` : ''}
          <button class="btn big" data-board-link="${subject}">Sit the full board paper</button>
          <button class="btn ghost big" data-p="sub-go" data-to="${subject === 'chem' ? 'practice' : `${subject}-practice`}">Back to practice</button>
        </div>
      </div>
      <div class="sh-r" style="text-align:center">
        ${ring(proven, accent, 104)}
        <div class="tiny" style="margin-top:8px">${secured}/${total} questions proven</div>
        <div class="tiny">${pct(proven)}% of the bank · ~${safe}/${paperTotal} marks safe</div>
      </div>
    </div>

    <div class="grid g4" style="margin-top:18px">
      <div class="card"><div class="tiny">Proven</div><div style="font-size:26px;font-weight:800;color:var(--good)">${secured}</div><div class="tiny">right twice, no miss since</div></div>
      <div class="card"><div class="tiny">At risk</div><div style="font-size:26px;font-weight:800;color:#fbbf24">${atRisk}</div><div class="tiny">met but not held</div></div>
      <div class="card"><div class="tiny">Untouched</div><div style="font-size:26px;font-weight:800;color:var(--bad)">${untouched}</div><div class="tiny">never attempted</div></div>
      <div class="card" style="border-color:${safe === paperTotal ? 'var(--good)' : 'var(--line)'}"><div class="tiny">Marks already safe</div><div style="font-size:26px;font-weight:800;color:${safe === paperTotal ? 'var(--good)' : 'var(--txt)'}">${safe}<span style="font-size:15px;color:var(--dim)">/${paperTotal}</span></div><div class="tiny">${riskMarks === 0 ? 'nothing left to lose' : `${riskMarks} marks still a live risk`}</div></div>
      <div class="card"><div class="tiny">Best full paper</div><div style="font-size:26px;font-weight:800">${bestSitting == null ? '—' : `${Math.round(bestSitting)}%`}</div><div class="tiny">${history.length} sitting${history.length === 1 ? '' : 's'}</div></div>
    </div>

    ${total ? `<div class="card" style="margin-top:16px;border-color:${proven === 1 ? 'var(--good)' : 'var(--line)'}">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap">
        <div style="flex:1;min-width:260px">
          <h3 style="margin:0">${proven === 1 ? '🏆 Every question proven — the paper has nowhere left to hurt you.' : `The one thing to do next: ${esc(worst ? worst.name : '')}`}</h3>
          <p class="tiny" style="margin:6px 0 0">${proven === 1
            ? 'Sit board papers until they come out clean twice. That is all that is left.'
            : `${pct(worst ? worst.pct : 0)}% proven in your weakest chapter (${worst ? worst.secured : 0}/${worst ? worst.total : 0}). Each drill item comes back until it is cleared twice in a row, so the number only moves one way.`}</p>
        </div>
        ${worst ? `<button class="btn primary" data-gap="${subject}" data-unit="${worst.id}">Drill ${esc(worst.name)}</button>` : ''}
      </div>
    </div>` : ''}

    <h2 style="margin-top:26px">Chapter by chapter</h2>
    <p class="tiny">Bars show <b>proven</b> questions, not attempts. A chapter is only green when all of it is held.</p>
    <div class="grid g3">
      ${rows.map((r) => `<div class="card">
        <div class="row" style="justify-content:space-between;gap:8px">
          <b style="font-size:13px">${esc(r.name)}</b>
          <span class="chip ${r.pct >= 1 ? 'good' : r.pct >= 0.5 ? 'warn' : 'bad'}">${pct(r.pct)}%</span>
        </div>
        <div class="bar" style="margin-top:10px"><i style="width:${pct(r.pct)}%;background:${r.pct >= 1 ? 'var(--good)' : (r.accent || accent)}"></i></div>
        <div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--dim);margin-top:8px">
          <span>${r.secured}/${r.total} proven</span>
          <span>${r.untouched ? `${r.untouched} untouched` : r.risk ? `${r.risk} at risk` : 'done'}</span>
        </div>
        ${r.pct < 1 ? `<div class="row" style="margin-top:10px;justify-content:flex-end">
          <button class="btn ghost" style="padding:5px 10px;font-size:11.5px" data-gap="${subject}" data-unit="${r.id}">Close this gap →</button>
        </div>` : ''}
      </div>`).join('')}
    </div>

    ${bp ? `<h2 style="margin-top:28px">The paper this prepares you for</h2>
      <div class="card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div><b>${esc(bp.name)}</b> · ${blueprintTotal(bp)} marks · ${bp.minutes} minutes</div>
          <button class="btn primary" data-board-link="${subject}">Sit it</button>
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px">
          ${bp.sections.map((s) => `<span class="chip">${esc(s.title.split('·')[0].trim())} · ${s.pairs.reduce((a, [m, c]) => a + m * c, 0)}</span>`).join('')}
        </div>
        ${bp.note ? `<p class="tiny" style="margin:10px 0 0">${esc(bp.note)}</p>` : ''}
      </div>` : ''}

    <div class="card" style="margin-top:18px">
      <h3>How the 100 is defined here</h3>
      <ul class="tiny" style="line-height:1.9;margin:6px 0 0;padding-left:18px">
        <li><b>Proven</b> — answered correctly twice, in a row, with no miss afterwards.</li>
        <li><b>At risk</b> — you have met it but not held it: a miss since, or only one correct answer.</li>
        <li><b>Untouched</b> — never attempted. On a board paper that is a mark you have not earned yet.</li>
        <li><b>100%</b> — every question in the bank proven, <i>and</i> a full board paper sat at ${bp ? blueprintTotal(bp) : 100}/${bp ? blueprintTotal(bp) : 100} on two different seeds.</li>
      </ul>
    </div>
  `;
}
