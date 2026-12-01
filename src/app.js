// ============ CHEM 100 · app ============
import { UNITS, UNIT_BY_ID } from './data/units.js';
import { BANK, BY_ID as _byId } from './data/bank.js';
import { grade } from './engine/grade.js';
import {
  state, save, resetAll, record, mastery, unitMastery, overallMastery, weakUnits,
  unresolvedCount, pick, shuffled, stats, logRun, lifetimeMistakes, rec,
} from './engine/state.js';
import { esc, toast, ring, renderQuestion, unitOf, LETTERS, clearKeys } from './views/components.js';

const app = document.getElementById('app');
const root = () => document.getElementById('view');

const route = { name: 'home', unit: null, session: null };

const NAV = [
  ['home', 'Home'],
  ['practice', 'Practice'],
  ['gauntlet', '🔥 Gauntlet'],
  ['mistakes', 'Mistakes'],
  ['formulas', 'Formulas'],
  ['exam', 'Mock Paper'],
];

/* ---------------------------------------------------------------- shell */
function shell(inner) {
  return `
    <header class="topbar">
      <div class="brand"><span class="flask">⚗️</span> CHEM&nbsp;100 <small>ISC XII · Board Prep</small></div>
      <div class="spacer"></div>
      <nav class="navrow">
        ${NAV.map(([k, l]) => {
          const badge = k === 'mistakes' ? lifetimeMistakes().length : 0;
          const live = k === 'gauntlet' && gauntletActive();
          return `<button class="navbtn ${route.name === k ? 'on' : ''}" data-nav="${k}">${l}${badge ? `<span class="navbadge">${badge}</span>` : ''}${live ? '<span class="navbadge" style="background:#fbbf24">live</span>' : ''}</button>`;
        }).join('')}
      </nav>
    </header>
    <main class="shell" id="view">${inner}</main>
  `;
}

function gauntletActive() {
  const s = route.session;
  return route.name === 'gauntlet' && s?.gauntlet && s.i < s.ids.length;
}

function wireNav() {
  document.querySelectorAll('[data-nav]').forEach((b) => {
    b.onclick = () => {
      if (gauntletActive() && b.dataset.nav !== 'gauntlet') {
        toast('🔥 You have an unfinished Gauntlet run — finish it or walk away.', 2200);
        document.getElementById('ghost')?.classList.add('shake');
        return;
      }
      go(b.dataset.nav);
    };
  });
}

function go(name, extra = {}) {
  route.name = name;
  route.unit = extra.unit ?? null;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------------------------------------------------------- render */
function render() {
  let html = '';
  if (route.name === 'home') html = viewHome();
  else if (route.name === 'practice') html = viewPractice();
  else if (route.name === 'gauntlet') html = viewGauntlet();
  else if (route.name === 'mistakes') html = viewMistakes();
  else if (route.name === 'formulas') html = viewFormulas();
  else if (route.name === 'exam') html = viewExam();
  else if (route.name === 'run') html = viewRun();
  else html = viewHome();

  clearKeys();
  app.innerHTML = shell(html);
  wireNav();
  afterRender();
  if (route.name === 'home') wireHome();
  else if (route.name === 'practice') wirePractice();
  else if (route.name === 'run') wireRun();
  else if (route.name === 'gauntlet') wireGauntlet();
  else if (route.name === 'mistakes') wireMistakes();
  else if (route.name === 'exam') wireExam();
}

function afterRender() {
  // per-view wiring
  document.querySelectorAll('[data-act="start-unit"]').forEach((b) => {
    b.onclick = (e) => { e.stopPropagation(); startUnitRun(b.dataset.unit); };
  });
  document.querySelectorAll('[data-act="open-unit"]').forEach((el) => {
    el.onclick = () => { route.name = 'practice'; route.unit = el.dataset.unit; render(); window.scrollTo({top:0,behavior:'smooth'}); };
  });
  const reset = document.getElementById('reset-all');
  if (reset) reset.onclick = () => {
    if (confirm('Erase all progress, mastery and mistake history? This cannot be undone.')) {
      resetAll(); toast('Progress reset. Fresh start.'); render();
    }
  };
}

/* ---------------------------------------------------------------- HOME */
function viewHome() {
  const s = stats();
  const weak = weakUnits(3);
  const m = s.mastery;
  const hour = new Date().getHours();
  const greet = hour < 5 ? 'Still awake?' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const miss = unresolvedCount();

  return `
  <section class="hero">
    <div class="row" style="justify-content:space-between;align-items:flex-start;gap:20px">
      <div style="flex:1;min-width:260px">
        <span class="chip">🧪 Built from your AllChemist notes &amp; papers</span>
        <h1 style="margin-top:14px">${greet}.<br/><span class="grad">Zero gaps before the board paper.</span></h1>
        <p style="max-width:580px">${BANK.length} exam-grade questions across the nine chapters in your Drive folder. The engine watches every answer, drags your weak points back to the surface, and refuses to call a chapter “done” until you've nailed it twice in a row.</p>
        <div class="row" style="margin-top:6px">
          <button class="btn primary big" data-act="hero-drill">⚡ Adaptive drill</button>
          <button class="btn big" data-nav="gauntlet">🔥 Enter the Gauntlet</button>
          <button class="btn ghost big" data-act="share">🔗 Share with friends</button>
        </div>
      </div>
      <div class="card" style="min-width:220px;text-align:center;padding:26px">
        ${ring(m, m > 0.75 ? '#34d399' : m > 0.4 ? '#fbbf24' : '#7c5cff', 96)}
        <div class="tiny" style="margin-top:14px">Syllabus mastery</div>
        <div style="font-size:13px;color:var(--muted);margin-top:6px">${s.attempted}/${s.total} questions touched</div>
        <div class="bar" style="margin-top:14px"><i style="width:${Math.round(s.coverage * 100)}%"></i></div>
        <div class="tiny" style="margin-top:8px">coverage ${Math.round(s.coverage * 100)}%</div>
      </div>
    </div>

    <div class="hero-stats">
      <div class="stat"><div class="n">${Math.round(s.accuracy * 100)}%</div><div class="l">Accuracy</div></div>
      <div class="stat"><div class="n">${s.streak}</div><div class="l">Perfect streak</div></div>
      <div class="stat"><div class="n">${miss}</div><div class="l">Unlocked items</div></div>
      <div class="stat"><div class="n">${s.gauntletBest}</div><div class="l">Gauntlet best</div></div>
      <div class="stat"><div class="n">${s.clears}</div><div class="l">Gauntlet clears</div></div>
    </div>
  </section>

  ${miss > 0 ? `
  <div class="card" style="margin:18px 0;border-color:rgba(251,191,36,.32);background:rgba(251,191,36,.07)">
    <div class="row" style="justify-content:space-between">
      <div>
        <h3>🎯 ${miss} items still aren't locked in</h3>
        <p style="margin:0;font-size:13.5px">Weakest right now: ${weak.map((w) => `<b style="color:${w.u.accent}">${esc(w.u.name)}</b> (${Math.round(w.m * 100)}%)`).join(' · ')}</p>
      </div>
      <button class="btn primary" id="fix-weak">Fix the weak spots</button>
    </div>
  </div>` : `
  <div class="card" style="margin:18px 0;border-color:rgba(52,211,153,.32);background:rgba(52,211,153,.07)">
    <div class="row" style="justify-content:space-between">
      <div><h3>🏆 Every single item is locked in</h3><p style="margin:0;font-size:13.5px">Now prove it under pressure — clear the Gauntlet in one flawless run.</p></div>
      <button class="btn primary" data-nav="gauntlet">Run the Gauntlet</button>
    </div>
  </div>`}

  ${planCard(weak, s)}

  <h2 style="margin:26px 0 4px">The nine chapters</h2>
  <p style="font-size:13.5px">Ordered by what your notes say matters most. Bars = your mastery, not how much you've read.</p>
  <div class="grid g3">
    ${UNITS.map((u) => {
      const m2 = unitMastery(u.id);
      const n = BANK.filter((q) => q.unit === u.id).length;
      return `<div class="card hoverable unit-card" data-act="open-unit" data-unit="${u.id}">
        <div class="unit-head">
          <div class="unit-emoji">${u.emoji}</div>
          <div style="flex:1;min-width:0">
            <h3 style="margin:0;font-size:14.5px">${esc(u.name)}</h3>
            <div class="tiny" style="margin-top:3px">${esc(u.tag)}</div>
          </div>
        </div>
        <div class="bar"><i style="width:${Math.round(m2 * 100)}%;background:linear-gradient(90deg,${u.accent},${u.accent}88)"></i></div>
        <div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--dim)">
          <span>${n} questions</span><span>${Math.round(m2 * 100)}% mastery</span>
        </div>
      </div>`;
    }).join('')}
  </div>

  <div class="row" style="margin-top:26px;justify-content:space-between">
    <p class="tiny" style="margin:0">Sources: AllChemist Solution · Electrochemistry · Chemical Kinetics · d &amp; f Block · Coordination · Haloalkane · Alcohol/Phenol/Ether · Nitrogenous · Biomolecules + Paper I</p>
    <button class="btn ghost" id="reset-all" style="font-size:12px;padding:8px 12px">Reset progress</button>
  </div>
  `;
}

function planCard(weak, s) {
  const w = weak[0];
  const steps = [
    {
      done: unitMastery(w.u.id) > 0.8,
      t: `Drill your weakest chapter — ${w.u.name} (${Math.round(w.m * 100)}%)`,
      a: `data-act="plan-unit" data-unit="${w.u.id}"`,
      b: 'Open drill',
    },
    {
      done: s.clears > 0,
      t: 'Clear one Gauntlet sprint — 8 flawless in a row',
      a: 'data-nav="gauntlet"',
      b: 'Enter Gauntlet',
    },
    {
      done: s.attempted / s.total > 0.9,
      t: `Touch every question once — ${s.total - s.attempted} still unseen`,
      a: 'data-act="hero-drill"',
      b: 'Adaptive drill',
    },
  ];
  return `
  <div class="card" style="margin-top:18px">
    <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:14px">
      <h2 style="margin:0">Tonight's order of operations</h2>
      <span class="chip">${steps.filter((x) => x.done).length}/3 done</span>
    </div>
    <div class="grid" style="gap:10px">
      ${steps.map((st, i) => `<div class="row" style="justify-content:space-between;gap:12px;padding:11px 14px;border-radius:13px;border:1px solid ${st.done ? 'rgba(52,211,153,.3)' : 'var(--line)'};background:${st.done ? 'rgba(52,211,153,.08)' : 'rgba(255,255,255,.03)'}">
        <div style="display:flex;gap:12px;align-items:center;min-width:0">
          <span class="mono" style="color:${st.done ? 'var(--good)' : 'var(--dim)'};font-weight:800">${st.done ? '✓' : i + 1}</span>
          <span style="font-size:13.5px;color:${st.done ? 'var(--muted)' : 'var(--txt)'};text-decoration:${st.done ? 'line-through' : 'none'}">${esc(st.t)}</span>
        </div>
        <button class="btn ghost" ${st.a} style="padding:7px 12px;font-size:12.5px;flex:0 0 auto">${st.b}</button>
      </div>`).join('')}
    </div>
    <p class="tiny" style="margin:12px 0 0">Keyboard: <span class="kbd">1</span>–<span class="kbd">4</span> pick an option · <span class="kbd">Enter</span> check / advance.</p>
  </div>`;
}

async function shareApp() {
  const url = location.href.split('#')[0];
  const data = {
    title: 'CHEM 100 — ISC XII Chemistry board prep',
    text: '171 questions across all nine chapters, adaptive drilling, and a Gauntlet that resets the run on one miss.',
    url,
  };
  try {
    if (navigator.share) { await navigator.share(data); return; }
    await navigator.clipboard.writeText(url);
    toast('Link copied — paste it in your group chat.', 2400);
  } catch {
    // clipboard blocked (http, permissions) — show it instead of failing silently
    showModal(`<h2 style="margin-bottom:8px">Share the link</h2>
      <p style="font-size:13.5px">Copy this and send it to whoever needs it. Their progress is saved separately on their own device.</p>
      <input class="inp" value="${esc(url)}" readonly onclick="this.select()" style="font-family:var(--mono);font-size:13px" />
      <div class="row" style="margin-top:16px"><button class="btn primary" id="okshare">Got it</button></div>`);
    document.getElementById('okshare').onclick = closeModal;
  }
}

function wireHome() {
  if (route.name !== 'home') return;
  const sh = document.querySelector('[data-act="share"]');
  if (sh) sh.onclick = shareApp;
  document.querySelectorAll('[data-act="plan-unit"]').forEach((b) => {
    b.onclick = () => startUnitRun(b.dataset.unit);
  });
  const drill = document.querySelector('[data-act="hero-drill"]');
  if (drill) drill.onclick = () => startAdaptive();
  const fix = document.getElementById('fix-weak');
  if (fix) fix.onclick = () => startAdaptive();
}

/* ---------------------------------------------------------------- PRACTICE landing */
function viewPractice() {
  const u = route.unit ? UNIT_BY_ID[route.unit] : null;
  if (u) {
    const qs = BANK.filter((q) => q.unit === u.id);
    const m = unitMastery(u.id);
    return `
      <div style="margin:8px 0 20px">
        <button class="btn ghost" data-nav="practice" style="margin-bottom:16px">← All chapters</button>
        <div class="row" style="gap:14px;align-items:center">
          <div class="unit-emoji" style="font-size:26px;width:56px;height:56px">${u.emoji}</div>
          <div>
            <h1 style="font-size:32px;margin:0">${esc(u.name)}</h1>
            <div class="tiny">${esc(u.tag)} · ${qs.length} questions · ${Math.round(m * 100)}% mastery</div>
          </div>
        </div>
        <p style="margin-top:14px;max-width:620px">${esc(u.blurb)}</p>
        <p class="tiny">📄 from: ${esc(u.drive)}</p>
        <div class="row" style="margin-top:8px">
          <button class="btn primary big" data-act="start-unit" data-unit="${u.id}">Start 10-question drill</button>
          <button class="btn" id="deck">Study all ${qs.length} in order</button>
        </div>
      </div>
      <h2 style="margin-top:26px">Question map</h2>
      <p style="font-size:13px">Green = locked in (2 correct in a row). Red = still shaky. Tap to see the model answer.</p>
      <div class="grid g2">
        ${qs.map((q) => {
          const r = state.q[q.id] || {};
          const c = !r.seen ? '' : r.streak >= 2 ? 'good' : 'bad';
          return `<div class="card" style="padding:14px">
            <div class="row" style="justify-content:space-between;margin-bottom:8px">
              <span class="chip ${c}">${!r.seen ? 'new' : r.streak >= 2 ? 'locked in' : `w${r.wrong || 0}/r${r.right || 0}`}</span>
              <span class="chip">${esc(q.t)}</span>
            </div>
            <div style="font-size:13.5px;line-height:1.5;color:var(--muted)">${esc(q.q.slice(0, 130))}${q.q.length > 130 ? '…' : ''}</div>
            <details style="margin-top:10px"><summary style="cursor:pointer;font-size:12.5px;color:var(--brand-2);font-weight:700">Show answer</summary>
              <div style="font-size:13px;margin-top:8px;color:#cbd5e1;line-height:1.6">${esc(q.type === 'numeric' ? q.e : q.a)}</div>
            </details>
          </div>`;
        }).join('')}
      </div>`;
  }

  return `
    <h1 style="font-size:34px">Practice</h1>
    <p>Pick a chapter, or let the engine decide. Every answer updates your mastery and reshapes what you see next.</p>
    <div class="row" style="margin:18px 0 26px">
      <button class="btn primary big" data-act="hero-drill">⚡ Adaptive drill (all chapters, weighted to your weaknesses)</button>
    </div>
    <div class="grid g3">
      ${UNITS.map((u2) => {
        const m = unitMastery(u2.id);
        const n = BANK.filter((q) => q.unit === u2.id).length;
        return `<div class="card hoverable unit-card" data-act="open-unit" data-unit="${u2.id}">
          <div class="unit-head"><div class="unit-emoji">${u2.emoji}</div>
            <div style="flex:1;min-width:0"><h3 style="margin:0;font-size:14.5px">${esc(u2.name)}</h3><div class="tiny" style="margin-top:3px">${esc(u2.tag)}</div></div>
          </div>
          <div class="bar"><i style="width:${Math.round(m * 100)}%;background:linear-gradient(90deg,${u2.accent},${u2.accent}88)"></i></div>
          <div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--dim)"><span>${n} Qs</span><span>${Math.round(m * 100)}%</span></div>
        </div>`;
      }).join('')}
    </div>`;
}

function wirePractice() {
  if (route.name !== 'practice') return;
  const deck = document.getElementById('deck');
  if (deck && route.unit) {
    deck.onclick = () => {
      const ids = BANK.filter((q) => q.unit === route.unit).map((q) => q.id);
      beginRun(ids, { title: `${UNIT_BY_ID[route.unit].name} · full deck`, unit: route.unit });
    };
  }
  const drill = document.querySelector('[data-act="hero-drill"]');
  if (drill) drill.onclick = () => startAdaptive();
}

/* ---------------------------------------------------------------- RUN (adaptive drill) */
function startUnitRun(unitId) {
  const qs = [];
  for (let i = 0; i < 10; i++) {
    const q = pick([unitId], { exclude: qs.map((x) => x.id), biasWeak: true });
    if (!q) break;
    qs.push(q);
  }
  beginRun(qs.map((q) => q.id), { title: `${UNIT_BY_ID[unitId].name} · 10-question drill`, unit: unitId });
}

function startAdaptive() {
  const weak = weakUnits(4).map((w) => w.u.id);
  const qs = [];
  for (let i = 0; i < 12; i++) {
    const q = pick(i < 8 ? weak : null, { exclude: qs.map((x) => x.id), biasWeak: true });
    if (!q) break;
    qs.push(q);
  }
  beginRun(qs.map((q) => q.id), { title: 'Adaptive drill · weakness weighted', unit: null, adaptive: true });
}

function beginRun(ids, meta) {
  route.name = 'run';
  route.session = { ids, i: 0, right: 0, done: 0, meta, mistakes: [], started: Date.now() };
  render();
}

function viewRun() {
  const s = route.session;
  if (!s) return '<p>No session.</p>';
  if (s.i >= s.ids.length) return viewRunSummary(s);
  const q = _byId[s.ids[s.i]];
  return `
    <div class="qwrap">
      <div class="hud">
        <button class="btn ghost" id="quit" style="padding:8px 12px;font-size:12.5px">← Exit</button>
        <span class="pill">${esc(s.meta.title)}</span>
        <span class="pill">✅ ${s.right}</span>
        <span style="flex:1"></span>
        <span class="mono dim-lock">${s.i + 1}/${s.ids.length}</span>
      </div>
      <div class="bar" style="margin-bottom:22px"><i style="width:${(s.i / s.ids.length) * 100}%"></i></div>
      <div id="qhost"></div>
    </div>`;
}

function viewRunSummary(s) {
  const pct = s.ids.length ? s.right / s.ids.length : 0;
  return `
    <div class="qwrap" style="text-align:center;padding:30px 0">
      <div style="font-size:52px">${pct === 1 ? '🏆' : pct >= 0.7 ? '🎯' : '📚'}</div>
      <h1 style="font-size:36px">${s.right} / ${s.ids.length} correct</h1>
      <p>${pct === 1 ? 'Flawless run. That chapter is board-ready.' : pct >= 0.7 ? 'Solid. The misses are already queued to come back.' : 'Rough one — but now the engine knows exactly where to hit.'}</p>
      <div class="row" style="justify-content:center;margin-top:18px">
        ${s.mistakes.length ? `<button class="btn primary big" id="redo-miss">Re-drill the ${s.mistakes.length} I missed</button>` : ''}
        <button class="btn big" data-nav="home">Back home</button>
        <button class="btn big ghost" id="again">Another round</button>
      </div>
      ${s.mistakes.length ? `<div style="text-align:left;max-width:640px;margin:34px auto 0">
        <h2>Missed items</h2>
        ${s.mistakes.map((id) => {
          const q = _byId[id];
          return `<div class="mistake"><div class="mnum">${esc(q.unit)}</div><div>
            <div style="font-size:13.5px;color:#dbe3f5;line-height:1.5">${esc(q.q)}</div>
            <div style="font-size:12.5px;color:var(--good);margin-top:8px">✓ ${esc(q.type === 'numeric' ? q.e : q.a)}</div>
          </div></div>`;
        }).join('')}
      </div>` : ''}
    </div>`;
}

function wireRun() {
  const s = route.session;
  if (!s || route.name !== 'run') return;

  if (s.i >= s.ids.length) {
    if (!s.logged) { logRun({ title: s.meta.title, right: s.right, total: s.ids.length }); s.logged = true; }
    const redo = document.getElementById('redo-miss');
    if (redo) redo.onclick = () => beginRun(s.mistakes, { title: 'Mistake re-drill', unit: s.meta.unit });
    const again = document.getElementById('again');
    if (again) again.onclick = () => s.meta.adaptive ? startAdaptive() : (s.meta.unit ? startUnitRun(s.meta.unit) : startAdaptive());
    return;
  }

  const q = _byId[s.ids[s.i]];
  const host = document.getElementById('qhost');
  if (!host) return;
  renderQuestion(host, q, {
    index: s.i,
    total: s.ids.length,
    onDone: (ok) => {
      s.done += 1;
      if (ok) s.right += 1; else s.mistakes.push(q.id);
      s.i += 1;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  });

  const quit = document.getElementById('quit');
  if (quit) quit.onclick = () => {
    if (s.done) logRun({ title: s.meta.title + ' (abandoned)', right: s.right, total: s.done });
    go('practice');
  };
}

/* ---------------------------------------------------------------- GAUNTLET */
function viewGauntlet() {
  if (route.session?.gauntlet) return viewGauntletRun(route.session);
  const g = state.gauntlet;
  return `
    <div style="max-width:720px;margin:0 auto;text-align:center;padding-top:20px">
      <div style="font-size:54px">🔥</div>
      <h1 style="font-size:38px">The Gauntlet</h1>
      <p style="max-width:560px;margin:0 auto 8px">A clean sweep of every chapter. There are no lives and no partial credit: <b style="color:#fecdd3">one wrong answer resets the entire run</b>. You finish when you've gone the whole way without a single miss.</p>
      <p class="tiny">clears: ${g.clears} · best run: ${g.best} · attempts: ${g.attempts}</p>

      <div class="grid g2" style="margin-top:28px;text-align:left">
        <div class="card">
          <h3>🥉 Sprint · 8 questions</h3>
          <p style="font-size:13px">All nine chapters, one question each from the core. The warm-up gate.</p>
          <button class="btn primary" data-g="8" style="width:100%">Begin</button>
        </div>
        <div class="card">
          <h3>🥈 Standard · 14 questions</h3>
          <p style="font-size:13px">Mixed difficulty, weighted towards whatever you're weakest at right now.</p>
          <button class="btn primary" data-g="14" style="width:100%">Begin</button>
        </div>
        <div class="card">
          <h3>🥇 Full paper · 22 questions</h3>
          <p style="font-size:13px">The whole syllabus in one sitting. Finish this clean and you can walk into the hall calm.</p>
          <button class="btn" data-g="22" style="width:100%">Begin</button>
        </div>
        <div class="card">
          <h3>💀 Hell · 22 + no hints</h3>
          <p style="font-size:13px">Every run is rebuilt from your mistakes first. Model answers stay hidden until the run breaks.</p>
          <button class="btn bad" data-g="22" data-hard="1" style="width:100%">I'm ready</button>
        </div>
      </div>
    </div>`;
}

function wireGauntlet() {
  if (route.name !== 'gauntlet') return;
  if (route.session?.gauntlet) return wireGauntletRun();
  document.querySelectorAll('[data-g]').forEach((b) => {
    b.onclick = () => startGauntlet(Number(b.dataset.g), b.dataset.hard === '1');
  });
}

function startGauntlet(n, hard) {
  const ids = [];
  // first pass: weakest items across all chapters
  const pool = BANK.slice().sort((a, b) => mastery(a) - mastery(b));
  const seedCount = Math.min(Math.ceil(n * 0.4), pool.length);
  for (let i = 0; i < seedCount; i++) ids.push(pool[i].id);
  while (ids.length < Math.min(n, BANK.length)) {
    const q = pick(null, { exclude: ids, biasWeak: false });
    if (!q) break;
    ids.push(q.id);
  }
  state.gauntlet.attempts += 1;
  save();
  route.name = 'gauntlet';
  route.session = {
    gauntlet: true, hard: Boolean(hard),
    ids: shuffled(ids.map((id) => id)), i: 0, right: 0, mistakes: [],
    run: 1, furthest: 0, started: Date.now(),
  };
  render();
}

function viewGauntletRun(s) {
  if (s.i >= s.ids.length) return gauntletVictory(s);
  const q = _byId[s.ids[s.i]];
  const left = s.ids.length - s.i;
  return `
    <div class="gauntlet-shell">
      <div class="gtop">
        <button class="btn ghost" id="walk" style="padding:8px 12px;font-size:12.5px">🚪 Walk away</button>
        <div class="row" style="gap:8px">
          <span class="pill">Run ${s.run}</span>
          <span class="pill">${left} to go</span>
          <div class="lives">${s.ids.map((_, k) => `<div class="life ${k < s.i ? 'dead' : ''}"></div>`).join('')}</div>
        </div>
      </div>
      <div class="card" style="border-color:rgba(251,113,133,.3);background:linear-gradient(180deg,rgba(251,113,133,.08),rgba(255,255,255,.045));padding:26px" id="ghost">
        <div class="tiny" style="color:#fda4af;margin-bottom:14px">one miss ends the run</div>
        <div id="gq"></div>
      </div>
      <p class="dim-lock" style="text-align:center;margin-top:16px">Furthest you've reached: ${s.furthest}/${s.ids.length}</p>
    </div>`;
}

function gauntletVictory(s) {
  confetti();
  state.gauntlet.clears += 1;
  state.gauntlet.best = Math.max(state.gauntlet.best, s.ids.length);
  save(true);
  return `
    <div style="text-align:center;max-width:640px;margin:40px auto">
      <div style="font-size:70px;animation:rise .5s">🏆</div>
      <h1 style="font-size:36px">Clean run. ${s.ids.length}/${s.ids.length}.</h1>
      <p>You just went the whole distance without a single miss. That is the standard for tomorrow.</p>
      <div class="row" style="justify-content:center;margin-top:8px">
        <button class="btn primary big" id="gagain">Go again</button>
        <button class="btn big" data-nav="exam">Sit a full mock paper</button>
        <button class="btn big ghost" data-nav="home">Home</button>
      </div>
      <p class="tiny" style="margin-top:26px">total clears: ${state.gauntlet.clears}</p>
    </div>`;
}

function wireGauntletRun() {
  const s = route.session;
  if (s.i >= s.ids.length) {
    const ga = document.getElementById('gagain');
    if (ga) ga.onclick = () => startGauntlet(s.ids.length, s.hard);
    return;
  }
  const q = _byId[s.ids[s.i]];
  const host = document.getElementById('gq');
  if (!host) return;
  renderQuestion(host, q, {
    index: s.i,
    total: s.ids.length,
    onDone: (ok) => {
      if (ok) {
        s.i += 1;
        s.right += 1;
        s.furthest = Math.max(s.furthest, s.i);
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // run breaks
        s.run += 1;
        s.i = 0;
        s.right = 0;
        s.furthest = Math.max(s.furthest, 0);
        // reshuffle, pushing the missed item forward
        const rest = shuffled(s.ids.filter((x) => x !== q.id));
        s.ids = shuffled([q.id, ...rest]);
        save();
        render();
        setTimeout(() => {
          const h = document.getElementById('ghost');
          if (h) { h.classList.add('shake'); }
          toast('💥 Run reset. One miss is all it takes.', 2400);
        }, 40);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
  });
  // hide model answer reveal in hard mode before answering (cosmetic: remove reveal button)
  const reveal = document.querySelector('#qhost #reveal, #gq #reveal');
  if (reveal) {
    reveal.onclick = () => {
      if (s.hard) { toast('Not in Hell mode. Think it through.', 1500); return; }
      const f = document.getElementById('feedback');
      if (f && !f.innerHTML) {
        f.innerHTML = `<div class="verdict partial"><div class="vh">📘 Model answer</div><div class="vb">${esc(q.type === 'numeric' ? q.e : q.a)}</div></div>`;
      }
    };
  }
  const walk = document.getElementById('walk');
  if (walk) walk.onclick = () => {
    const furthest = s.furthest;
    showModal(`
      <h2 style="margin-bottom:8px">Walk away?</h2>
      <p style="font-size:13.5px">You're ${s.ids.length - s.i} questions from a clean run. Your furthest attempt was <b>${furthest}/${s.ids.length}</b>.</p>
      <p style="font-size:13px;color:#fda4af">The Gauntlet only counts when it's flawless — leaving just resets the streak.</p>
      <div class="row" style="margin-top:18px">
        <button class="btn primary" id="stay">Keep going</button>
        <button class="btn ghost" id="leave">Walk away anyway</button>
      </div>`);
    document.getElementById('stay').onclick = closeModal;
    document.getElementById('leave').onclick = () => {
      closeModal();
      state.gauntlet.best = Math.max(state.gauntlet.best, s.furthest);
      logRun({ title: `Gauntlet · walked away at ${s.furthest}/${s.ids.length}`, right: s.furthest, total: s.ids.length });
      save(true);
      route.session = null;
      toast('Run abandoned. The Gauntlet is still undefeated.', 2400);
      go('gauntlet');
    };
  };
}

/* ---------------------------------------------------------------- MISTAKES */
function viewMistakes() {
  const list = lifetimeMistakes();
  const runs = state.runs.slice(0, 6);
  return `
    <h1 style="font-size:34px">Mistake bank</h1>
    <p>Everything you've ever got wrong, sorted by how badly it's beating you. This is the highest-value page in the app.</p>
    ${list.length ? `
      <div class="row" style="margin:16px 0 22px">
        <button class="btn primary big" id="drill-miss">⚡ Drill all ${list.length} mistakes</button>
        <button class="btn" id="drill-top">Drill the top 8</button>
      </div>
      ${list.map((q) => {
        const r = state.q[q.id];
        const u = unitOf(q.unit);
        return `<div class="mistake">
          <div class="mnum">${u.emoji}</div>
          <div style="flex:1">
            <div class="row" style="gap:8px;margin-bottom:6px">
              <span class="chip" style="color:${u.accent};border-color:${u.accent}44">${esc(u.name)}</span>
              <span class="chip bad">✗ ${r.wrong}</span>
              <span class="chip good">✓ ${r.right}</span>
              <span class="chip">${esc(q.t)}</span>
              ${r.streak >= 2 ? '<span class="chip good">now locked</span>' : ''}
            </div>
            <div style="font-size:14px;color:#dbe3f5;line-height:1.55">${esc(q.q)}</div>
            <details style="margin-top:10px"><summary style="cursor:pointer;font-size:12.5px;color:var(--brand-2);font-weight:700">Fix it — show the answer</summary>
              <div style="font-size:13.5px;margin-top:8px;color:#cbd5e1;line-height:1.65">${esc(q.type === 'numeric' ? q.e : q.a)}</div>
            </details>
          </div>
        </div>`;
      }).join('')}
    ` : `<div class="card" style="text-align:center;padding:40px;margin-top:20px">
        <div style="font-size:44px">🫧</div>
        <h2 style="margin-top:10px">Nothing in here yet</h2>
        <p>Answer a few questions and anything you drop will land here automatically.</p>
        <button class="btn primary" data-nav="practice">Start practising</button>
      </div>`}

    ${runs.length ? `<h2 style="margin-top:34px">Recent sessions</h2>
      <div class="grid g2">
        ${runs.map((r) => `<div class="card" style="padding:14px">
          <div style="font-size:13.5px;font-weight:700">${esc(r.title)}</div>
          <div class="tiny" style="margin-top:4px">${new Date(r.at).toLocaleString()}</div>
          <div class="bar" style="margin-top:10px"><i style="width:${(r.right / Math.max(1, r.total)) * 100}%"></i></div>
          <div class="tiny" style="margin-top:6px">${r.right}/${r.total} correct</div>
        </div>`).join('')}
      </div>` : ''}
  `;
}

function wireMistakes() {
  if (route.name !== 'mistakes') return;
  const all = document.getElementById('drill-miss');
  if (all) all.onclick = () => {
    const ids = lifetimeMistakes().map((q) => q.id);
    beginRun(ids.slice(0, 20), { title: 'Mistake drill', unit: null });
  };
  const top = document.getElementById('drill-top');
  if (top) top.onclick = () => {
    const ids = lifetimeMistakes().slice(0, 8).map((q) => q.id);
    beginRun(ids, { title: 'Top 8 mistakes', unit: null });
  };
}

/* ---------------------------------------------------------------- FORMULAS */
const FORMULAS = {
  solutions: [
    ['Henry\u2019s law', 'p = K\u2095 \u00b7 x', 'Higher K\u2095 = lower solubility. Gas solubility falls as T rises (exothermic).'],
    ['Raoult\u2019s law', 'p\u2081 = x\u2081p\u2081\u00b0 ;  P = x\u2081p\u2081\u00b0 + x\u2082p\u2082\u00b0', 'Ideal solutions obey this at all compositions.'],
    ['Relative lowering of VP', '(p\u00b0 \u2212 p)/p\u00b0 = x(solute) = n\u2082/(n\u2081+n\u2082)', 'One of the four colligative properties.'],
    ['Elevation of boiling point', '\u0394Tb = i\u00b7Kb\u00b7m', 'Kb for water = 0.52 K kg mol\u207b\u00b9.'],
    ['Depression of freezing point', '\u0394Tf = i\u00b7Kf\u00b7m', 'Kf for water = 1.86 K kg mol\u207b\u00b9.'],
    ['Osmotic pressure', '\u03c0 = iCRT', 'Isotonic \u21d2 equal iC. R = 0.0821 L atm K\u207b\u00b9mol\u207b\u00b9.'],
    ['van\u2019t Hoff factor', 'i = observed / normal = 1 + (n\u22121)\u03b1', 'Association: i < 1. Dissociation: i > 1.'],
    ['Molar mass from \u0394Tf', 'M\u2082 = 1000\u00b7Kf\u00b7w\u2082 / (w\u2081\u00b7\u0394Tf)', 'w in grams, w\u2081 = mass of solvent.'],
  ],
  electro: [
    ['Standard EMF', 'E\u00b0cell = E\u00b0cathode \u2212 E\u00b0anode', 'Positive E\u00b0cell \u21d2 spontaneous.'],
    ['Nernst (298 K)', 'E = E\u00b0 \u2212 (0.0591/n) log Q', 'Q = [products]/[reactants], solids = 1.'],
    ['Gibbs energy', '\u0394G\u00b0 = \u2212nFE\u00b0cell', 'F = 96500 C mol\u207b\u00b9. Negative \u0394G = feasible.'],
    ['Equilibrium constant', 'log Kc = nE\u00b0cell / 0.0591', 'At 298 K.'],
    ['Molar conductivity', '\u039bm = 1000\u03ba / M', '\u03ba in S cm\u207b\u00b9, M in mol L\u207b\u00b9.'],
    ['Kohlrausch law', '\u039b\u00b0m = \u03bd\u208a\u03bb\u00b0\u208a + \u03bd\u208b\u03bb\u00b0\u208b', 'Used to get \u039b\u00b0m for weak electrolytes.'],
    ['Degree of dissociation', '\u03b1 = \u039bm / \u039b\u00b0m', 'Then Ka = C\u03b1\u00b2/(1\u2212\u03b1).'],
    ['Faraday\u2019s first law', 'm = (E\u00b7I\u00b7t) / 96500', 'E = equivalent mass. Cell constant = \u03baR.'],
  ],
  kinetics: [
    ['Rate of reaction', 'rate = \u2212\u0394[R]/\u0394t = +\u0394[P]/\u0394t', 'Divide by stoichiometric coefficient for a unique rate.'],
    ['Rate law', 'rate = k[A]\u207f[B]\u1d50', 'Order = n + m (experimental).'],
    ['Zero order', '[A] = [A]\u2080 \u2212 kt ;  t\u00bd = [A]\u2080/2k', 'Linear [A] vs t, slope \u2212k. Finishes in finite time.'],
    ['First order', 'kt = 2.303 log([A]\u2080/[A])', 'k = 0.693/t\u00bd. t\u00bd independent of [A]\u2080.'],
    ['Arrhenius', 'k = A e^(\u2212Ea/RT)', 'log k = log A \u2212 Ea/(2.303RT).'],
    ['Two temperatures', 'log(k\u2082/k\u2081) = (Ea/2.303R)(T\u2082\u2212T\u2081)/(T\u2081T\u2082)', 'Classic 10 K \u2192 double rate question.'],
    ['Units of k', 'mol\u00b9\u207b\u207f L\u207f\u207b\u00b9 s\u207b\u00b9', 'Use units to infer the order.'],
  ],
  dfblock: [
    ['Spin-only moment', '\u00b5 = \u221an(n+2) BM', 'n = unpaired electrons.'],
    ['Mn in KMnO\u2084', 'Mn = +7', 'd\u2070 \u21d2 colourless Mn(VII) is actually purple due to charge transfer.'],
    ['Cr in K\u2082Cr\u2082O\u2087', 'Cr = +6', 'Orange in acid, yellow chromate in base.'],
    ['Lanthanoid contraction', '4f poor shielding \u21d2 radius falls', 'Causes Zr\u2248Hf, Nb\u2248Ta.'],
  ],
  coord: [
    ['Oxidation state', 'x + \u03a3(ligand charges) = overall charge', 'CN\u207b = \u22121, NH\u2083/en/H\u2082O = 0, Cl\u207b = \u22121.'],
    ['CFSE (octahedral)', 'CFSE = (\u22120.4 n(t\u2082g) + 0.6 n(e\u2089))\u0394\u2080', 'High spin vs low spin decided by \u0394\u2080 vs pairing energy.'],
    ['Splitting', '\u0394\u2080 = 10 Dq', 'Strong field ligand \u21d2 large \u0394\u2080 \u21d2 low spin.'],
    ['EAN', 'EAN = Z \u2212 ox. state + 2\u00d7CN', 'Stable at 36 (Kr) / 54 (Xe).'],
    ['Spectrochemical series', 'I\u207b < Br\u207b < Cl\u207b < F\u207b < H\u2082O < NH\u2083 < en < NO\u2082\u207b < CN\u207b < CO', 'Memorise left to right.'],
  ],
  halo: [
    ['SN1 order', '3\u00b0 > 2\u00b0 > 1\u00b0 > CH\u2083 (and Ar\u2013X inert)', 'Carbocation stability. Racemisation.'],
    ['SN2 order', 'CH\u2083 > 1\u00b0 > 2\u00b0 > 3\u00b0', 'Steric hindrance. Inversion (Walden).'],
    ['Finkelstein', 'R\u2013X + NaI (dry acetone) \u2192 R\u2013I', 'NaCl/NaBr insoluble \u21d2 equilibrium driven right.'],
    ['Swarts', 'R\u2013X + AgF/Hg\u2082F\u2082 \u2192 R\u2013F', 'Metal fluorides.'],
    ['Grignard', 'R\u2013X + Mg (dry ether) \u2192 R\u2013MgX', 'Then + HCHO \u2192 1\u00b0 alcohol, + RCHO \u2192 2\u00b0, + ketone \u2192 3\u00b0.'],
  ],
  alcohol: [
    ['Lucas test', '3\u00b0 immediate, 2\u00b0 ~5 min, 1\u00b0 on heating', 'ZnCl\u2082 + conc. HCl.'],
    ['Reimer\u2013Tiemann', 'Phenol + CHCl\u2083/NaOH \u2192 salicylaldehyde', 'Via dichlorocarbene.'],
    ['Kolbe', 'Sodium phenoxide + CO\u2082 \u2192 salicylic acid', '398\u2013413 K, then H\u207a.'],
    ['Williamson', 'R\u2013ONa + R\u2032\u2013X \u2192 R\u2013O\u2013R\u2032', 'SN2, best with 1\u00b0 halides.'],
    ['Acidity', 'picric > p-nitrophenol > phenol > cresol > ethanol', '\u2212NO\u2082 stabilises phenoxide.'],
    ['Dehydration order', '3\u00b0 > 2\u00b0 > 1\u00b0', 'Carbocation mechanism (E1).'],
  ],
  amines: [
    ['Basicity in water', '2\u00b0 > 1\u00b0 > 3\u00b0 > NH\u2083 \u226b aniline', 'Gas phase: 3\u00b0 > 2\u00b0 > 1\u00b0 > NH\u2083.'],
    ['Hoffmann bromamide', 'RCONH\u2082 + Br\u2082 + 4KOH \u2192 RNH\u2082', 'One carbon is lost.'],
    ['Gabriel', 'Phthalimide-K + R\u2013X \u2192 N-alkyl \u2192 RNH\u2082', 'Only 1\u00b0 aliphatic amines (no aryl).'],
    ['Carbylamine', 'RNH\u2082 + CHCl\u2083 + 3KOH \u2192 RNC', 'Only 1\u00b0 amines, foul smell.'],
    ['Hinsberg', '1\u00b0 \u2192 soluble in KOH; 2\u00b0 \u2192 insoluble; 3\u00b0 \u2192 no reaction', 'Benzenesulphonyl chloride.'],
    ['Diazotisation', 'ArNH\u2082 + NaNO\u2082 + 2HCl (273\u2013278 K)', 'ArN\u2082\u207aCl\u207b.'],
    ['Coupling', 'pH 9\u201310 with phenol (orange); pH 4\u20135 with aniline (yellow)', 'Azo dye formation.'],
  ],
  bio: [
    ['Reducing sugars', 'Glucose, fructose, maltose, lactose', 'Sucrose is non-reducing (no free anomeric C).'],
    ['Glucose + HI', '\u2192 n-hexane', 'Proves the straight 6-carbon chain.'],
    ['Glucose + Br\u2082 water', '\u2192 gluconic acid', 'Proves the aldehyde group.'],
    ['Proteins', '1\u00b0 sequence \u2192 2\u00b0 helix/sheet \u2192 3\u00b0 shape \u2192 4\u00b0 subunits', 'Denaturation destroys 2\u00b0 and 3\u00b0 only.'],
    ['DNA helix', '3.4 nm per turn, 10 bp, A\u2013T (2 H-bonds), G\u2013C (3 H-bonds)', 'Antiparallel strands.'],
  ],
};

function viewFormulas() {
  return `
    <h1 style="font-size:34px">Formula &amp; reaction sheet</h1>
    <p>Everything you need to have in your head by tomorrow morning, compressed per chapter.</p>
    ${UNITS.map((u) => `
      <div class="card" style="margin-top:16px">
        <div class="row" style="gap:10px;margin-bottom:14px">
          <div class="unit-emoji">${u.emoji}</div>
          <div><h2 style="margin:0">${esc(u.name)}</h2><div class="tiny">${esc(u.tag)}</div></div>
        </div>
        ${(FORMULAS[u.id] || []).map(([name, f, d]) => `
          <div class="formula">
            <div style="font-size:12px;color:var(--dim);font-weight:700;letter-spacing:.06em;text-transform:uppercase">${esc(name)}</div>
            <div class="f" style="margin-top:6px">${esc(f)}</div>
            ${d ? `<div class="d">${esc(d)}</div>` : ''}
          </div>`).join('')}
      </div>`).join('')}
  `;
}

/* ---------------------------------------------------------------- EXAM (mock paper) */
function viewExam() {
  if (route.session?.exam) return viewExamRun(route.session);
  return `
    <h1 style="font-size:34px">Mock paper</h1>
    <p>A no-feedback sitting modelled on the AllChemist Paper I: one mark per question, mixed chapters, nothing revealed until the end.</p>
    <div class="grid g3" style="margin-top:22px">
      <div class="card">
        <h3>⚡ Quick paper · 10 Q</h3>
        <p style="font-size:13px">Ten minutes. A confidence check.</p>
        <button class="btn primary" style="width:100%" data-exam="10">Sit it</button>
      </div>
      <div class="card">
        <h3>📝 Half paper · 20 Q</h3>
        <p style="font-size:13px">Covers all nine chapters roughly evenly.</p>
        <button class="btn primary" style="width:100%" data-exam="20">Sit it</button>
      </div>
      <div class="card">
        <h3>🎓 Full paper · 30 Q</h3>
        <p style="font-size:13px">Board-length. Do this only when you feel ready.</p>
        <button class="btn" style="width:100%" data-exam="30">Sit it</button>
      </div>
    </div>
    <p class="tiny" style="margin-top:22px">Paper I topics: Haloalkanes &amp; Haloarenes · Alcohols, Phenols &amp; Ethers · Biomolecules · Coordination Compounds — all included, plus the numericals chapters.</p>`;
}

function wireExam() {
  if (route.name !== 'exam') return;
  if (route.session?.exam) return wireExamRun();
  document.querySelectorAll('[data-exam]').forEach((b) => {
    b.onclick = () => startExam(Number(b.dataset.exam));
  });
}

function startExam(n) {
  const ids = [];
  // balanced: round-robin over units
  const byUnit = UNITS.map((u) => shuffled(BANK.filter((q) => q.unit === u.id)));
  let k = 0;
  while (ids.length < n && byUnit.some((l) => l.length)) {
    const list = byUnit[k % byUnit.length];
    const q = list.shift();
    if (q) ids.push(q.id);
    k++;
  }
  const finalIds = shuffled(ids);
  route.name = 'exam';
  route.session = { exam: true, ids: finalIds, i: 0, answers: {}, review: [], started: Date.now() };
  render();
}

function viewExamRun(s) {
  if (s.i >= s.ids.length) return viewExamResult(s);
  const q = _byId[s.ids[s.i]];
  return `
    <div class="qwrap">
      <div class="hud">
        <button class="btn ghost" id="quit-exam" style="padding:8px 12px;font-size:12.5px">Abandon</button>
        <span class="pill">Mock paper · no feedback</span>
        <span style="flex:1"></span>
        <span class="mono dim-lock">${s.i + 1}/${s.ids.length}</span>
      </div>
      <div class="bar" style="margin-bottom:22px"><i style="width:${(s.i / s.ids.length) * 100}%"></i></div>
      <div class="qmeta">
        <span class="chip">${unitOf(q.unit).emoji} ${esc(unitOf(q.unit).name)}</span>
        <span class="chip">${esc(q.t)}</span>
      </div>
      <p class="qtext">${esc(q.q)}</p>
      <div id="ezone"></div>
      <div class="row" style="margin-top:18px">
        <button class="btn primary" id="enext">Next →</button>
        <span class="dim-lock">Answers are stored; nothing is revealed until the paper ends.</span>
      </div>
    </div>`;
}

function wireExamRun() {
  const s = route.session;
  if (s.i >= s.ids.length) {
    if (!s.logged) { logRun({ title: 'Mock paper', right: s.review.filter((r) => r.ok).length, total: s.ids.length }); s.logged = true; }
    wireExamResult();
    return;
  }
  const q = _byId[s.ids[s.i]];
  const zone = document.getElementById('ezone');
  let value = null;
  const btn = document.getElementById('enext');
  btn.disabled = true;

  if (q.type === 'mcq') {
    zone.innerHTML = `<div class="opts">${q.o.map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${LETTERS[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
    zone.querySelectorAll('.opt').forEach((b) => {
      b.onclick = () => {
        zone.querySelectorAll('.opt').forEach((x) => x.classList.remove('sel'));
        b.classList.add('sel');
        value = Number(b.dataset.i);
        btn.disabled = false;
      };
    });
  } else if (q.type === 'numeric') {
    zone.innerHTML = `<input class="inp numeric" id="enum" inputmode="decimal" placeholder="Value…" style="max-width:320px" autofocus/>`;
    const i2 = zone.querySelector('#enum');
    i2.oninput = () => { value = i2.value; btn.disabled = !i2.value.trim(); };
    i2.onkeydown = (e) => { if (e.key === 'Enter' && i2.value.trim()) btn.click(); };
  } else {
    zone.innerHTML = `<textarea class="inp" id="etxt" rows="6" placeholder="Write your full answer…" autofocus></textarea>`;
    const t = zone.querySelector('#etxt');
    t.oninput = () => { value = t.value; btn.disabled = t.value.trim().length < 2; };
  }

  btn.onclick = () => {
    const res = grade(q, value);
    record(q.id, res.ok, res.partial);
    s.review.push({ id: q.id, ok: res.ok, partial: res.partial, value, note: res.note, score: res.score });
    s.i += 1;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const qq = document.getElementById('quit-exam');
  if (qq) qq.onclick = () => { if (confirm('Abandon the paper? Answers so far are kept in your stats.')) go('exam'); };
}

function viewExamResult(s) {
  const right = s.review.filter((r) => r.ok).length;
  const partial = s.review.filter((r) => r.partial).length;
  const total = s.ids.length;
  const pct = Math.round((right / total) * 100);
  const bad = s.review.filter((r) => !r.ok);
  if (pct >= 90) confetti();
  return `
    <div style="max-width:760px;margin:0 auto">
      <div style="text-align:center;padding:18px 0 26px">
        <div style="font-size:54px">${pct >= 90 ? '🥇' : pct >= 70 ? '📈' : '🧠'}</div>
        <h1 style="font-size:38px;margin:8px 0">${right} / ${total}</h1>
        <p style="font-size:15px">${pct}% · ${partial} partial · ${total - right - partial} clearly wrong</p>
        <p style="max-width:520px;margin:0 auto">${pct >= 90 ? 'Board-ready. Keep the Gauntlet warm tonight and sleep.' : pct >= 70 ? 'Good base. The misses below are your only job for the next hour.' : 'Plenty of room — but every one of these is fixable tonight. Start with the list below.'}</p>
        <div class="row" style="justify-content:center;margin-top:10px">
          <button class="btn primary big" id="fix-paper">Drill every miss (${bad.length})</button>
          <button class="btn big" data-nav="exam">Another paper</button>
        </div>
      </div>
      ${bad.length ? `<h2>What went wrong</h2>${bad.map((r) => {
        const q = _byId[r.id];
        return `<div class="mistake"><div class="mnum">${unitOf(q.unit).emoji}</div><div style="flex:1">
          <div class="row" style="gap:8px;margin-bottom:6px">
            <span class="chip">${esc(unitOf(q.unit).name)}</span>
            <span class="chip ${r.partial ? 'warn' : 'bad'}">${r.partial ? 'partial' : 'wrong'}</span>
          </div>
          <div style="font-size:14px;color:#dbe3f5;line-height:1.55">${esc(q.q)}</div>
          <div style="font-size:13px;color:var(--good);margin-top:8px;line-height:1.6">✓ ${esc(q.type === 'numeric' ? q.e : q.a)}</div>
        </div></div>`;
      }).join('')}` : `<div class="card" style="text-align:center;padding:30px"><div style="font-size:40px">✨</div><h2>Not a single miss</h2><p>Now go clear the Gauntlet so nobody can say it was luck.</p></div>`}
    </div>`;
}

function wireExamResult() {
  const s = route.session;
  const fix = document.getElementById('fix-paper');
  if (fix) fix.onclick = () => {
    const ids = s.review.filter((r) => !r.ok).map((r) => r.id);
    route.session = null;
    beginRun(ids, { title: 'Mock-paper corrections', unit: null });
  };
}

/* ---------------------------------------------------------------- modal + confetti */
function showModal(html) {
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.id = 'modal-bg';
  bg.innerHTML = `<div class="modal">${html}</div>`;
  bg.onclick = (e) => { if (e.target === bg) closeModal(); };
  document.body.appendChild(bg);
}
function closeModal() {
  document.getElementById('modal-bg')?.remove();
}

function confetti() {
  const n = 90;
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div');
    const c = ['#7c5cff', '#22d3ee', '#34d399', '#fbbf24', '#fb7185'][i % 5];
    d.style.cssText = `position:fixed;z-index:300;top:-20px;left:${Math.random() * 100}vw;width:${5 + Math.random() * 7}px;height:${6 + Math.random() * 8}px;background:${c};border-radius:2px;pointer-events:none;opacity:.95;transform:rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(d);
    const dur = 1600 + Math.random() * 1800;
    d.animate(
      [
        { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
        { transform: `translateY(${window.innerHeight + 60}px) rotate(${720 + Math.random() * 720}deg)`, opacity: 0.15 },
      ],
      { duration: dur, easing: 'cubic-bezier(.25,.6,.4,1)', delay: Math.random() * 500 }
    ).onfinish = () => d.remove();
  }
}

/* ---------------------------------------------------------------- boot */
window.addEventListener('beforeunload', (e) => {
  if (gauntletActive()) {
    e.preventDefault();
    e.returnValue = 'Your Gauntlet run will be lost.';
    return e.returnValue;
  }
});

render();
