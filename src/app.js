// ============ CHEM 100 · app ============
import { UNITS, UNIT_BY_ID, UNITS_BY_SECTION, SECTIONS } from './data/units.js';
import { BANK, BY_ID as _byId } from './data/bank.js';
import { grade, parseNumeric, readBack, prettyNumber } from './engine/grade.js';
import { gradeText, optionsFor } from './engine/textgrade.js';
import {
  state, save, resetAll, record, mastery, unitMastery, overallMastery, weakUnits,
  unresolvedCount, pick, shuffled, stats, logRun, lifetimeMistakes, rec,
  snapshotState, mergeState,
} from './engine/state.js';
import { esc, toast, ring, renderQuestion, unitOf, LETTERS, clearKeys, numericPadHtml, wireNumericPad } from './views/components.js';
import { CATEGORIES, FORMULAS } from './data/formulas.js';
import { CHAPTERS, MIXED, sectionIndex, sectionTitle, syllabusCompare } from './data/chapters.js';
import { drillFor, MASTERY_TARGET, FORMAT_TARGET, FORMAT_LABEL, FORMATS_PER_FORMULA, TEMPLATE_COUNT, sci } from './data/formula-drills.js';
import { initUi, ui, toggleTheme, wireScreenshotGuard, setTheme } from './engine/ui.js';
import { SUBJECTS, subjectOf } from './data/subjects.js';
import { PHY_QUESTIONS } from './data/physics/bank.js';
import { PHY_UNIT_BY_ID } from './data/physics/units.js';
import { phy, phySubject, phyTools, mountTools } from './views/physics/views.js';
import { math, mathSubject } from './views/subject/maths.js';
import { MATH_QUESTIONS } from './data/maths/bank.js';
import { ENG2_UNIT_BY_ID, ENG2_UNITS } from './data/english/units.js';
import { ENG1_QUESTIONS, ENG2_QUESTIONS } from './data/english/bank.js';
import { eng1, eng2, eng1Subject, eng2Subject, storyLibrary } from './views/subject/english.js';
import {
  subjectHub, subjectPractice, subjectUnit, subjectFormulas, subjectMistakes, runView, endlessView,
} from './views/subject/hub.js';
import {
  BLUEPRINTS, blueprintTotal, buildExam, scoreExam, gapQuestions,
} from './engine/exam.js';
import {
  examSetupHtml, examRunHtml, examZoneHtml, examResultHtml, createRunner, logSitting, examHistory,
  currentQuestion,
} from './views/exam.js';
import { pathTo100Html } from './views/path.js';
import { BRAND } from './data/brand.js';
import { grindViewHtml, grindHudHtml } from './views/grind.js';
import { awardAnswer, awardSession, awardProven, awardCleanPaper, grindSummary, refreshBadges, resetGrind, patternLedgerFor, nextGrindQuestion, grindProgress } from './engine/grind.js';
import { gradeScience } from './engine/scitext.js';
import { gradeMath, looksLikeExpr } from './engine/mathexpr.js';
import './data/physics/gen/index.js';
import './data/maths/gen/index.js';
import './data/english/gen/index.js';
import { drawQuestion, defsFor, buildPaper, paperSections, MARKS, makeRng } from './engine/gen.js';
import {
  cloud, onCloud, rememberedAccount, forgetAccount, signIn, signUp,
  restoreSession, pushProgress, pullProgress, pushProfile, signOutLocal, friendlyAuthError,
  hasApiKey, saveApiKey, loadApiKey, runSelfCheck, detectDatabase,
} from './engine/cloud.js';

const app = document.getElementById('app');

// an answer inside a question component awards XP; the scoreboard in the shell
// follows it immediately. Registered at boot, so the first answer of a session
// is already live rather than one event behind.
if (typeof window !== 'undefined') {
  window.addEventListener('allchemist:xp', () => {
    const strip = document.querySelector('.grind-strip');
    if (strip) strip.innerHTML = grindHudHtml();
  });
}
const root = () => document.getElementById('view');

// The AllChemist logo is inlined as a base64 data URI by the build (window.__LOGO__),
// so it renders even when the page is opened from file:// with no network.
const LOGO_SRC = (typeof window !== 'undefined' && window.__LOGO__) || '';
function logoImg(size = 40, cls = '', compact = false) {
  const src = compact
    ? ((typeof window !== 'undefined' && window.__MARK__) || LOGO_SRC)
    : LOGO_SRC;
  if (!src) return '';
  return `<img src="${src}" alt="AllChemist" class="${cls}" width="${size}" height="${size}" style="width:${size}px;height:${size}px;object-fit:contain;flex:0 0 auto" />`;
}

/* The AllChemist flask belongs to Chemistry alone. Every other subject shows
   its own emoji in its own accent where the logo would have been. */
function sectionLogo(size = 34) {
  if (route.subject === 'chem') return logoImg(size, '', true);
  const s = subjectOf(route.subject);
  const r = Math.round(size * 0.6);
  return `<span aria-hidden="true" style="width:${size}px;height:${size}px;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;font-size:${r}px;border-radius:9px;background:${s.accent}1f;border:1px solid ${s.accent}44;line-height:1">${s.emoji}</span>`;
}

const route = { name: 'home', unit: null, session: null, subject: 'chem' };

const NAV_CHEM = [
  ['home', 'Home'],
  ['practice', 'Practice'],
  ['path', '🎯 Path to 100'],
  ['board', '📝 Board Paper'],
  ['grind', '⚡ Grind'],
  ['gauntlet', '🔥 Gauntlet'],
  ['mistakes', 'Mistakes'],
  ['formulas', 'Formulas'],
];
const NAV_MATH = [
  ['math', 'Home'],
  ['math-practice', 'Practice'],
  ['math-path', '🎯 Path to 100'],
  ['math-board', '📝 Board Paper'],
  ['math-grind', '⚡ Grind'],
  ['math-formulas', 'Formulas'],
  ['math-mistakes', 'Mistakes'],
];
const NAV_ENG1 = [
  ['eng1', 'Home'],
  ['eng1-practice', 'Practice'],
  ['eng1-path', '🎯 Path to 100'],
  ['eng1-board', '📝 Board Paper'],
  ['eng1-grind', '⚡ Grind'],
  ['eng1-stories', 'Story ideas'],
  ['eng1-mistakes', 'Mistakes'],
];
const NAV_ENG2 = [
  ['eng2', 'Home'],
  ['eng2-practice', 'Practice'],
  ['eng2-path', '🎯 Path to 100'],
  ['eng2-board', '📝 Board Paper'],
  ['eng2-macbeth', 'Macbeth'],
  ['eng2-prism', 'Prism'],
  ['eng2-grind', '⚡ Grind'],
  ['eng2-rhapsody', 'Rhapsody'],
  ['eng2-mistakes', 'Mistakes'],
];
const NAV_PHY = [
  ['phy', 'Home'],
  ['phy-practice', 'Practice'],
  ['phy-path', '🎯 Path to 100'],
  ['phy-board', '📝 Board Paper'],
  ['phy-grind', '⚡ Grind'],
  ['phy-formulas', 'Formulas'],
  ['phy-tools', 'Tools'],
  ['phy-mistakes', 'Mistakes'],
];
/** screens that belong to a subject other than chemistry */
const SUBJECT_ROUTES = {
  phy: 'phy', 'phy-practice': 'phy', 'phy-formulas': 'phy', 'phy-tools': 'phy', 'phy-mistakes': 'phy',
  'phy-board': 'phy', 'phy-path': 'phy',
  math: 'math', 'math-practice': 'math', 'math-formulas': 'math', 'math-mistakes': 'math',
  'math-board': 'math', 'math-path': 'math',
  eng1: 'eng1', 'eng1-practice': 'eng1', 'eng1-writing': 'eng1', 'eng1-stories': 'eng1', 'eng1-mistakes': 'eng1',
  'eng1-board': 'eng1', 'eng1-path': 'eng1',
  eng2: 'eng2', 'eng2-practice': 'eng2', 'eng2-macbeth': 'eng2', 'eng2-prism': 'eng2', 'eng2-rhapsody': 'eng2',
  'eng2-mistakes': 'eng2', 'eng2-board': 'eng2', 'eng2-path': 'eng2',
  board: 'chem', path: 'chem', grind: 'chem',
  'phy-grind': 'phy', 'math-grind': 'math', 'eng1-grind': 'eng1', 'eng2-grind': 'eng2',
};
const NAV_BY_SUBJECT = { phy: NAV_PHY, math: NAV_MATH, eng1: NAV_ENG1, eng2: NAV_ENG2 };
const navFor = () => NAV_BY_SUBJECT[route.subject] || NAV_CHEM;

const sectionName = (id) => (SECTIONS.find((x) => x.id === id) || {}).name || '';
const sectionLetter = (id) => (SECTIONS.find((x) => x.id === id) || {}).letter || '';

/* ---------------------------------------------------------------- shell */
function shell(inner) {
  return `
    <header class="topbar">
      <div class="brand" data-nav="home" style="cursor:pointer" title="${esc(subjectOf(route.subject).short)} \u00b7 ${BRAND.name} \u00b7 Class 12">
        ${sectionLogo(34)}
        <span>
          <span class="bname">${esc(subjectOf(route.subject).short)}</span>
          <small>${route.subject === 'chem' ? BRAND.chemLabel : esc(subjectOf(route.subject).name)} \u00b7 Class 12</small>
        </span>
      </div>
      <div class="subj-switch" role="tablist" aria-label="Subjects">
        ${SUBJECTS.map((s2) => `<button class="subj-pill ${route.subject === s2.id ? 'on' : ''}" data-subj="${s2.id}" style="--acc:${s2.accent}" title="${esc(s2.board)}">${s2.emoji} ${esc(s2.name)}</button>`).join('')}
      </div>
      <div class="spacer"></div>
      ${accountChip()}
      <button class="iconbtn" id="theme-toggle" title="${ui.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}" aria-label="Toggle dark mode">${ui.theme === 'dark' ? '\u2600\ufe0f' : '\u{1F319}'}</button>
      <nav class="navrow">
        ${navFor().map(([k, l]) => {
          const badge = k === 'mistakes' ? lifetimeMistakes().length : 0;
          const live = k === 'gauntlet' && gauntletActive();
          return `<button class="navbtn ${route.name === k ? 'on' : ''}" data-nav="${k}">${l}${badge ? `<span class="navbadge">${badge}</span>` : ''}${live ? '<span class="navbadge" style="background:#fbbf24">live</span>' : ''}</button>`;
        }).join('')}
      </nav>
    </header>
    <div class="grind-strip">${grindHudHtml()}</div>
    <main class="shell" id="view">${inner}</main>
    <footer class="foot">
      ${sectionLogo(38)}
      <div style="flex:1;min-width:180px">
        <div style="font-size:13px;font-weight:700;color:var(--txt)">${BRAND.name} — ${BRAND.tagline}</div>
        <div class="tiny" style="margin-top:2px">Notes, question banks and papers by Arijit Sir. This trainer is built directly from them.</div>
      </div>
      <div class="row" style="gap:6px">
        <span class="tiny">${route.subject === 'phy' ? PHY_QUESTIONS.length : BANK.length} questions \u00b7 ISC Class 12 syllabus</span>
      </div>
    </footer>
  `;
}

function accountChip() {
  if (!cloud.uid) {
    return `<button class="iconbtn" id="acct-btn" title="Sign in to sync progress" aria-label="Account">\u{1F464}</button>`;
  }
  const initial = (cloud.name || cloud.email || '?').trim().charAt(0).toUpperCase();
  const dot = cloud.status === 'live' ? 'live' : cloud.status === 'err' ? 'err' : cloud.status === 'syncing' ? 'sync' : '';
  return `<button class="acct" id="acct-btn" title="${esc(cloud.email || '')} — click for account" style="background:transparent;border:0;cursor:pointer;color:var(--txt)">
    <span class="avatar">${esc(initial)}</span>
    <span class="sync-dot ${dot}"></span>
  </button>`;
}

/** Repaint only the account dot, without touching the view underneath it. */
function paintAccountDot() {
  const old = document.getElementById('acct-btn');
  if (!old) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = accountChip();
  const fresh = wrap.firstElementChild;
  if (!fresh) return;
  old.replaceWith(fresh);
  wireChrome();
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
      if (b.dataset.nav !== 'formulas') fmState.drill = null;
      go(b.dataset.nav);
    };
  });
}

function go(name, extra = {}) {
  route.name = name;
  if (SUBJECT_ROUTES[name]) route.subject = SUBJECT_ROUTES[name];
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
  else if (route.name === 'auth') html = viewAuth();
  else if (route.name === 'drill') html = viewDrill();
  else if (route.name === 'phy') html = subjectHub(phySubject);
  else if (route.name === 'phy-practice') html = subjectPractice(phySubject);
  else if (route.name === 'phy-formulas') html = subjectFormulas(phySubject);
  else if (route.name === 'phy-tools') html = phyTools();
  else if (route.name === 'phy-unit') html = subjectUnit(phySubject, route.unit);
  else if (route.name === 'phy-mistakes') html = subjectMistakes(phySubject);
  else if (route.name === 'math') html = subjectHub(mathSubject);
  else if (route.name === 'math-practice') html = subjectPractice(mathSubject);
  else if (route.name === 'math-formulas') html = subjectFormulas(mathSubject);
  else if (route.name === 'math-mistakes') html = subjectMistakes(mathSubject);
  else if (route.name === 'math-unit') html = subjectUnit(mathSubject, route.unit);
  else if (route.name === 'phy-board' || route.name === 'math-board' || route.name === 'eng1-board' || route.name === 'eng2-board') html = boardView();
  else if (route.name === 'phy-path' || route.name === 'math-path' || route.name === 'eng1-path' || route.name === 'eng2-path') html = pathView();
  else if (route.name === 'sub-run') html = runView(descriptor(route.session && route.session.subject) || mathSubject, route.session);
  else if (route.name === 'sub-paper') html = subPaperView(descriptor(route.subject) || mathSubject);
  else if (route.name === 'sub-endless') html = endlessView(descriptor(route.subject) || mathSubject, route.session || {});
  else if (route.name === 'board') html = boardView();
  else if (route.name === 'grind' || /-grind$/.test(route.name)) html = grindViewHtml({ subjectName: subjectOf(route.subject).name });
  else if (route.name === 'path') html = pathView();
  else if (route.name === 'eng1') html = subjectHub(eng1Subject);
  else if (route.name === 'eng1-practice') html = subjectPractice(eng1Subject);
  else if (route.name === 'eng1-stories') html = storyLibrary(route.unit || '');
  else if (route.name === 'eng1-mistakes') html = subjectMistakes(eng1Subject);
  else if (route.name === 'eng1-unit') html = subjectUnit(eng1Subject, route.unit);
  else if (route.name === 'eng2') html = subjectHub(eng2Subject);
  else if (route.name === 'eng2-practice') html = subjectPractice(eng2Subject);
  else if (route.name === 'eng2-macbeth') html = eng2Section('e2-macbeth', 'Macbeth, Acts III–V');
  else if (route.name === 'eng2-prism') html = eng2Section('e2-prism', 'Prism — the five stories');
  else if (route.name === 'eng2-rhapsody') html = eng2Section('e2-rhapsody', 'Rhapsody — the five poems');
  else if (route.name === 'eng2-mistakes') html = subjectMistakes(eng2Subject);
  else if (route.name === 'eng2-unit') html = subjectUnit(eng2Subject, route.unit);
  else if (route.name === 'phy-run') html = viewPhyRun();
  else if (route.name === 'run') html = viewRun();
  else html = viewHome();

  clearKeys();
  app.innerHTML = shell(html);
  wireNav();
  wireChrome();
  afterRender();
  if (route.name === 'home') wireHome();
  else if (route.name === 'practice') wirePractice();
  else if (route.name === 'run') wireRun();
  else if (route.name === 'gauntlet') wireGauntlet();
  else if (route.name === 'mistakes') wireMistakes();
  else if (route.name === 'exam') wireExam();
  else if (route.name === 'formulas') wireFormulas();
  else if (route.name === 'auth') wireAuth();
  else if (route.name === 'drill') wireDrill();
  else if (route.name === 'phy-run') wirePhyRun();
  else if (route.name === 'sub-run') wireSubRun();
  else if (route.name === 'sub-endless') wireEndless();
  else if (route.name === 'board') wireBoard();
  else if (route.name === 'grind' || /-grind$/.test(route.name)) wireGrind();
  else if (route.name === 'path') wirePath();
  else if (/-board$/.test(route.name)) wireBoard();
  else if (/-path$/.test(route.name)) wirePath();
  // subject screens, and the generated paper screen, all use the subject wiring
  if (/^(phy|math|eng1|eng2|sub-paper)/.test(route.name)) wireSubjectViews();
  wirePhysics();
}

function afterRender() {
  // per-view wiring
  document.querySelectorAll('[data-act="start-unit"]').forEach((b) => {
    b.onclick = (e) => { e.stopPropagation(); startUnitRun(b.dataset.unit); };
  });
  document.querySelectorAll('[data-act="open-unit"]').forEach((el) => {
    el.onclick = () => { route.name = 'practice'; route.unit = el.dataset.unit; render(); window.scrollTo({top:0,behavior:'smooth'}); };
  });
  // "keep grinding" appears on the grind screen too, so the adaptive drill is
  // wired centrally — a button that only works on one screen is a dead button
  repaintGrindHud();
  const kick = document.querySelector('[data-act="hero-drill"]');
  if (kick && !kick.onclick) {
    kick.onclick = () => {
      if (gauntletActive()) { toast('🔥 Finish the Gauntlet first.', 1800); return; }
      startAdaptive();
    };
  }
  const reset = document.getElementById('reset-all');
  if (reset) reset.onclick = () => {
    if (confirm('Erase all progress, mastery and mistake history? This cannot be undone.')) {
      resetAll(); toast('Progress reset. Fresh start.'); render();
    }
  };
}


// the headline is a measurement, not a slogan: it moves as marks become safe
function headlineGap() {
  const papers = [
    { q: BANK, rec: state.q }, { q: PHY_QUESTIONS, rec: phy.state.q },
    { q: MATH_QUESTIONS, rec: math.state.q }, { q: ENG1_QUESTIONS, rec: eng1.state.q },
    { q: ENG2_QUESTIONS, rec: eng2.state.q },
  ];
  let total = 0; let secured = 0;
  for (const p of papers) {
    total += p.q.length;
    for (const q of p.q) {
      const r = p.rec[q.id];
      if (r && r.right >= 2 && (r.streak || 0) >= 2) secured += 1;
    }
  }
  if (!secured) return 'Five board papers. One measured path to full marks.';
  const left = total - secured;
  if (!left) return 'Every question proven twice. Now sit a clean paper, twice.';
  return `${left} question${left === 1 ? '' : 's'} still standing between you and 100.`;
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
        <span class="chip" style="display:inline-flex;align-items:center;gap:7px">${logoImg(18)} ${BRAND.name} \u00b7 ${BRAND.tagline}</span>
        <h1 style="margin-top:14px">${greet}.<br/><span class="grad">${headlineGap()}</span></h1>
        <p style="max-width:580px">Five papers in one place: <b>${BANK.length}</b> chemistry questions, <b>${PHY_QUESTIONS.length}</b> physics, <b>${MATH_QUESTIONS.length}</b> mathematics, plus English 1 language and English 2 literature. Physics and Maths also run <b>endless generators</b> — 123 question families that write a new numerical every time — and a fresh <b>ISC-style paper</b> on the board blueprint. The engine watches every answer and drags your weak points back until a chapter is nailed twice in a row. Every answer also pays <b>XP</b> — ranks, daily streaks, missions, combos and medals, so the grind has something to win.</p>
        <div class="row" style="margin-top:6px">
          <button class="btn primary big" data-act="hero-drill">⚡ Adaptive drill</button>
          <button class="btn big" data-subj="phy">🔬 Physics</button>
          <button class="btn big" data-subj="math">📐 Mathematics</button>
          <button class="btn big" data-subj="eng1">📝 English 1</button>
          <button class="btn big" data-subj="eng2">📚 English 2</button>
          <button class="btn big" data-nav="grind">⚡ The Grind</button>
          <button class="btn big" data-p="sub-go" data-to="path">🎯 Path to 100</button>
          <button class="btn big ghost" data-p="sub-go" data-to="board">📝 Sit a board paper</button>
          <button class="btn ghost big" data-nav="gauntlet">🔥 Enter the Gauntlet</button>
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

  <h2 style="margin:26px 0 4px">The five papers — where the 100 stands</h2>
  <p style="font-size:13.5px">A question counts only when you have answered it right twice in a row and not missed it since. That is the honest distance to a clean hundred.</p>
  <div class="grid g3">${papersBoardHtml()}</div>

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

  <h2 style="margin:26px 0 4px">Contents</h2>
  <p style="font-size:13.5px">Chemistry: exactly the ten chapters of the book, in order. Bars = your mastery, not how much you've read. The other four papers are one tap away in the bar above.</p>
  ${UNITS_BY_SECTION.map((sec) => `
    <div class="secbar">
      <span class="seckey" style="background:${sec.accent}1f;color:${sec.accent};border-color:${sec.accent}55">SECTION ${sec.letter}</span>
      <span class="secname">${esc(sec.name)}</span>
      <span class="secline"></span>
    </div>
    <div class="grid g3">
      ${sec.units.map((u) => {
        const m2 = unitMastery(u.id);
        const n = BANK.filter((q) => q.unit === u.id).length;
        return `<div class="card hoverable unit-card" data-act="open-unit" data-unit="${u.id}">
          <div class="unit-head">
            <div class="unit-no" style="color:${u.accent};border-color:${u.accent}44;background:${u.accent}14">${u.no}</div>
            <div style="flex:1;min-width:0">
              <h3 style="margin:0;font-size:14.5px">${esc(u.name)}</h3>
              <div class="tiny" style="margin-top:3px">Chapter ${u.no}</div>
            </div>
          </div>
          <div class="bar"><i style="width:${Math.round(m2 * 100)}%;background:linear-gradient(90deg,${u.accent},${u.accent}88)"></i></div>
          <div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--dim)">
            <span>${n} questions</span><span>${Math.round(m2 * 100)}% mastery</span>
          </div>
        </div>`;
      }).join('')}
    </div>`).join('')}

  </div>

  <div class="row" style="margin-top:26px;justify-content:space-between">
    <button class="btn ghost" id="reset-all" style="font-size:12px;padding:8px 12px">Reset progress</button>
  </div>
  `;
}


/* ---------------- the five-paper board: where the 100 stands, right now ---------------- */
function papersBoardHtml() {
  const rows = [
    { id: 'chem', name: 'Chemistry', accent: '#7c5cff', questions: BANK, records: state.q, to: 'path' },
    { id: 'phy', name: 'Physics', accent: '#0ea5e9', questions: PHY_QUESTIONS, records: phy.state.q, to: 'phy-path' },
    { id: 'math', name: 'Mathematics', accent: '#f59e0b', questions: MATH_QUESTIONS, records: math.state.q, to: 'math-path' },
    { id: 'eng1', name: 'English 1', accent: '#ec4899', questions: ENG1_QUESTIONS, records: eng1.state.q, to: 'eng1-path' },
    { id: 'eng2', name: 'English 2', accent: '#14b8a6', questions: ENG2_QUESTIONS, records: eng2.state.q, to: 'eng2-path' },
  ];
  return rows.map((r) => {
    // an older build stored percentages as 0–1; both shapes are read correctly
    const total = r.questions.length || 1;
    let secured = 0;
    for (const q of r.questions) {
      const rec = r.records[q.id];
      if (rec && rec.right >= 2 && (rec.streak || 0) >= 2) secured += 1;
    }
    const pct = Math.round((secured / total) * 100);
    const sittings = examHistory(r.id);
    const best = sittings.reduce((a, h) => Math.max(a, h.pct <= 1 ? h.pct * 100 : h.pct), 0);
    return `<div class="card hoverable" data-p="sub-go" data-to="${r.to}">
      <div class="row" style="justify-content:space-between">
        <b style="font-size:13.5px;color:${r.accent}">${esc(r.name)}</b>
        <span class="chip ${pct === 100 ? 'good' : pct >= 50 ? 'warn' : 'bad'}">${pct}%</span>
      </div>
      <div class="bar" style="margin-top:10px"><i style="width:${pct}%;background:linear-gradient(90deg,${r.accent},${r.accent}88)"></i></div>
      <div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--dim);margin-top:8px">
        <span>${secured}/${total} proven</span><span>${best ? `best paper ${Math.round(best)}%` : 'no sitting yet'}</span>
      </div>
    </div>`;
  }).join('');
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
    title: 'CHEM 100 \u2014 ISC Class 12 Chemistry board prep',
    text: `${BANK.length} questions across all ten ISC chapters, adaptive drilling, and a Gauntlet that resets the run on one miss.`,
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
  // the hero sends you straight into any of the other four papers
  wireSubjectPills();
  document.querySelectorAll('[data-act="plan-unit"]').forEach((b) => {
    b.onclick = () => startUnitRun(b.dataset.unit);
  });
  const drill = document.querySelector('[data-act="hero-drill"]');
  if (drill) drill.onclick = () => startAdaptive();
  const fix = document.getElementById('fix-weak');
  if (fix) fix.onclick = () => startAdaptive();
}

/* ---------------------------------------------------------------- PRACTICE landing */
/** The sections of one chapter, with what lives in each and how well it is known.
 *
 * The chapter page used to be a flat list of every question it held. A chapter
 * is not a flat list — it is Concept, then the four properties, then the
 * numericals — and the notes are written that way. This block is the bridge:
 * the same section headings as the sheet, each with its count and its mastery,
 * so the student can see WHICH PART of the chapter is weak, then drill just it.
 */
function chapterSections(u, qs) {
  const ch = CHAPTERS.find((c) => c.no === Number(u.no));
  if (!ch) return '';
  const rows = [];
  for (const q of qs) {
    let r = rows.find((x) => x.id === q.sec);
    if (!r) { r = { id: q.sec, items: [] }; rows.push(r); }
    r.items.push(q);
  }
  rows.sort((a, b) => sectionIndex(ch.no, a.id) - sectionIndex(ch.no, b.id));
  if (rows.length < 2) return '';
  return `<div class="card" style="margin-top:18px;padding:16px 18px">
    <div class="fblabel" style="margin-bottom:10px">This chapter in the order it is taught</div>
    ${rows.map((r, i) => {
      const m = r.items.reduce((acc, q) => acc + mastery(q.id), 0) / r.items.length;
      const lvl = m >= 0.8 ? 'good' : m >= 0.4 ? 'mid' : 'bad';
      return `<div class="secrow">
        <span class="secrow-no">${sectionIndex(ch.no, r.id) + 1}</span>
        <div style="flex:1;min-width:0">
          <div class="secrow-t">${esc(sectionTitle(ch.no, r.id) || (r.id === MIXED.id ? MIXED.title : r.id))}</div>
          <div class="bar" style="margin-top:6px"><i style="width:${Math.round(m * 100)}%;background:${lvl === 'good' ? 'var(--good)' : lvl === 'mid' ? 'var(--warn)' : 'var(--bad)'}"></i></div>
        </div>
        <span class="tiny" style="flex:none">${r.items.length} Q</span>
        <button class="btn ghost" style="flex:none" data-act="start-sec" data-unit="${u.id}" data-sec="${esc(r.id)}">Drill</button>
      </div>`;
    }).join('')}
  </div>`;
}

function viewPractice() {
  const u = route.unit ? UNIT_BY_ID[route.unit] : null;
  if (u) {
    const qs = BANK.filter((q) => q.unit === u.id);
    const m = unitMastery(u.id);
    return `
      <div style="margin:8px 0 20px">
        <button class="btn ghost" data-nav="practice" style="margin-bottom:16px">← All chapters</button>
        <div class="row" style="gap:14px;align-items:center">
          <div class="unit-no" style="width:52px;height:52px;font-size:20px;color:${u.accent};border-color:${u.accent}44;background:${u.accent}14">${u.no}</div>
          <div>
            <div class="tiny" style="margin-bottom:4px">${esc(sectionName(u.section))} · Chapter ${u.no}</div>
            <h1 style="font-size:31px;margin:0">${esc(u.name)}</h1>
            <div class="tiny" style="margin-top:6px">${qs.length} questions · ${Math.round(m * 100)}% mastery</div>
          </div>
        </div>
        <p style="margin-top:14px;max-width:680px;font-size:13.5px;line-height:1.7">${esc(u.tag)}</p>
        <p style="margin-top:2px;max-width:680px;font-size:13.5px;color:var(--muted)">${esc(u.blurb)}</p>
        <div class="row" style="margin-top:8px">
          <button class="btn primary big" data-act="start-unit" data-unit="${u.id}">Start 10-question drill</button>
          <button class="btn" id="deck">Study all ${qs.length} in order</button>
        </div>
      </div>
      ${chapterSections(u, qs)}
      <h2 style="margin-top:26px">Question map</h2>
      <p style="font-size:13px">Green = locked in (2 correct in a row). Red = still shaky. Tap to see the model answer. The map is in the order the chapter is taught, the same order as the notes.</p>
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
              <div style="font-size:13px;margin-top:8px;color:var(--muted);line-height:1.6">${esc(q.type === 'numeric' ? q.e : q.a)}</div>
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
    ${UNITS_BY_SECTION.map((sec) => `
      <div class="secbar">
        <span class="seckey" style="background:${sec.accent}1f;color:${sec.accent};border-color:${sec.accent}55">SECTION ${sec.letter}</span>
        <span class="secname">${esc(sec.name)}</span>
        <span class="secline"></span>
      </div>
      <div class="grid g3">
        ${sec.units.map((u2) => {
          const m = unitMastery(u2.id);
          const n = BANK.filter((q) => q.unit === u2.id).length;
          return `<div class="card hoverable unit-card" data-act="open-unit" data-unit="${u2.id}">
            <div class="unit-head">
              <div class="unit-no" style="color:${u2.accent};border-color:${u2.accent}44;background:${u2.accent}14">${u2.no}</div>
              <div style="flex:1;min-width:0"><h3 style="margin:0;font-size:14.5px">${esc(u2.name)}</h3><div class="tiny" style="margin-top:3px">Chapter ${u2.no}</div></div>
            </div>
            <div class="bar"><i style="width:${Math.round(m * 100)}%;background:linear-gradient(90deg,${u2.accent},${u2.accent}88)"></i></div>
            <div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--dim)"><span>${n} Qs</span><span>${Math.round(m * 100)}%</span></div>
          </div>`;
        }).join('')}
      </div>`).join('')}
    </div>`;
}

function wirePractice() {
  if (route.name !== 'practice') return;
  const deck = document.getElementById('deck');
  if (deck && route.unit) {
    deck.onclick = () => {
      // BANK is already in syllabus order, so the deck now reads like the chapter.
      const ids = BANK.filter((q) => q.unit === route.unit).map((q) => q.id);
      beginRun(ids, { title: `${UNIT_BY_ID[route.unit].name} · full deck`, unit: route.unit });
    };
  }
  document.querySelectorAll('[data-act="start-sec"]').forEach((b) => {
    b.onclick = (e) => {
      e.stopPropagation();
      const pool = BANK.filter((q) => q.unit === b.dataset.unit && q.sec === b.dataset.sec);
      if (!pool.length) return;
      const ids = pool.slice(0, 12).map((q) => q.id);
      beginRun(ids, { title: `${UNIT_BY_ID[b.dataset.unit].name} · ${sectionTitle(Number(UNIT_BY_ID[b.dataset.unit].no), b.dataset.sec)}`, unit: b.dataset.unit });
    };
  });
  const drill = document.querySelector('[data-act="hero-drill"]');
  if (drill) drill.onclick = () => startAdaptive();
}

/* ---------------------------------------------------------------- RUN (adaptive drill) */
/**
 * A chapter drill, walked in SYLLABUS ORDER.
 *
 * The engine's weakness weighting is right for the adaptive drill, but wrong for
 * a chapter drill: it hopped around the chapter (an occult "order of basicity"
 * item, then a question from the properties section, then back), so the student
 * never got the chapter as a sequence. This keeps the weakness weighting only
 * for WHICH section to favour — the questions themselves are drawn in the order
 * the notes teach them, one section at a time, so the drill reads like the book.
 */
function startUnitRun(unitId) {
  const pool = BANK.filter((q) => q.unit === unitId);   // already syllabus-sorted
  if (!pool.length) return;
  const qs = [];
  const bySec = [];
  for (const q of pool) {
    let g = bySec.find((x) => x.id === q.sec);
    if (!g) { g = { id: q.sec, items: [] }; bySec.push(g); }
    g.items.push(q);
  }
  // weak or unseen sections first, but inside each section keep the order
  const weight = (g) => g.items.reduce((acc, q) => acc + (1 - mastery(q.id)), 0) / g.items.length
    + (g.items.some((q) => !(state.q[q.id] || {}).seen) ? 0.35 : 0);
  const secs = bySec.slice().sort((a, b) => (weight(b) - weight(a)) || sectionIndex(UNIT_BY_ID[unitId].no, a.id) - sectionIndex(UNIT_BY_ID[unitId].no, b.id));
  for (const g of secs) {
    const ordered = g.items.slice().sort((a, b) => mastery(a.id) - mastery(b.id) || a.pos - b.pos);
    for (const q of ordered) {
      if (qs.length >= 10) break;
      if (!qs.includes(q)) qs.push(q);
    }
    if (qs.length >= 10) break;
  }
  // fill from anything not yet used, again in syllabus order
  for (const q of pool) { if (qs.length >= 10) break; if (!qs.includes(q)) qs.push(q); }
  qs.sort(syllabusCompare);   // one reading order, even after the weak-first pick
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

/* ---------------------------------------------------------------- physics run */
function phyBeginRun(ids, meta) {
  route.name = 'phy-run';
  route.session = { ids, i: 0, right: 0, done: 0, meta, mistakes: [], started: Date.now(), store: 'phy' };
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function phyStartUnit(unitId, count = 10) {
  const ids = [];
  for (let i = 0; i < count; i += 1) {
    const q = phy.pick([unitId], { exclude: ids });
    if (!q) break;
    ids.push(q.id);
  }
  phyBeginRun(ids, { title: PHY_UNIT_BY_ID[unitId].name + ' · ' + ids.length + '-question drill', unit: unitId });
}

function phyStartAdaptive(count = 12) {
  const weak = phy.weakUnits(4).map((w) => w.u.id);
  const ids = [];
  for (let i = 0; i < count; i += 1) {
    const q = phy.pick(i < Math.round(count * 0.7) ? weak : null, { exclude: ids });
    if (!q) break;
    ids.push(q.id);
  }
  phyBeginRun(ids, { title: 'Physics · adaptive drill', unit: null, adaptive: true });
}

function phyById(id) { return PHY_QUESTIONS.find((q) => q.id === id); }

function viewPhyRun() {
  const s = route.session;
  if (!s) return '<p>No session.</p>';
  if (s.i >= s.ids.length) return viewPhySummary(s);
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

function viewPhySummary(s) {
  const p = s.ids.length ? s.right / s.ids.length : 0;
  return `
    <div class="qwrap" style="text-align:center;padding:30px 0">
      <div style="font-size:52px">${p === 1 ? '🏆' : p >= 0.7 ? '🎯' : '📚'}</div>
      <h1 style="font-size:34px">${s.right} / ${s.ids.length} correct</h1>
      <p>${p === 1 ? 'Flawless — that chapter is board-ready.' : p >= 0.7 ? 'Strong. The misses are queued to come back.' : 'Rough round, but now the engine knows exactly what to hit.'}</p>
      <div class="row" style="justify-content:center;margin-top:18px">
        ${s.mistakes.length ? `<button class="btn primary big" id="redo-miss">Re-drill the ${s.mistakes.length} I missed</button>` : ''}
        <button class="btn big" data-nav="phy">Physics home</button>
        <button class="btn big ghost" id="again">Another round</button>
      </div>
      ${s.mistakes.length ? `<div style="text-align:left;max-width:660px;margin:34px auto 0">
        <h2>Missed items, with the full working</h2>
        ${s.mistakes.map((id) => {
          const q = phyById(id) || {};
          return `<div class="mistake"><div class="mnum">${esc(q.t || '')}</div><div>
            <div style="font-size:13.5px;color:var(--txt);line-height:1.55">${esc(q.q || '')}</div>
            <div style="font-size:12.8px;color:var(--good);margin-top:8px;line-height:1.6">✓ ${esc(q.e || q.a || '')}</div>
            ${q.why ? `<div style="font-size:12.4px;color:var(--muted);margin-top:6px">${esc(q.why)}</div>` : ''}
          </div></div>`;
        }).join('')}
      </div>` : ''}
    </div>`;
}

function wirePhyRun() {
  const s = route.session;
  if (!s || route.name !== 'phy-run') return;
  if (s.i >= s.ids.length) {
    if (!s.logged) { phy.logRun({ title: s.meta.title, right: s.right, total: s.ids.length }); s.logged = true; awardSession({ subject: 'phy' }); refreshBadges(); }
    const redo = document.getElementById('redo-miss');
    if (redo) redo.onclick = () => phyBeginRun(s.mistakes, { title: 'Physics · mistake re-drill', unit: s.meta.unit });
    const again = document.getElementById('again');
    if (again) again.onclick = () => (s.meta.adaptive ? phyStartAdaptive() : s.meta.unit ? phyStartUnit(s.meta.unit) : phyStartAdaptive());
    return;
  }
  const q = phyById(s.ids[s.i]);
  const host = document.getElementById('qhost');
  if (!host || !q) return;
  renderQuestion(host, q, {
    index: s.i, total: s.ids.length,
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
    if (s.done) phy.logRun({ title: `${s.meta.title} (abandoned)`, right: s.right, total: s.done });
    go('phy-practice');
  };
}

function phyMistakes() {
  const list = phy.mistakes();
  return `
    <h1 style="font-size:32px">Physics mistakes</h1>
    <p>${list.length ? `${list.length} questions have been missed at least once. Each one comes back until it is right twice in a row.` : 'Nothing here yet — miss a few and they will pile up here with the full working.'}</p>
    ${list.length ? `<div class="row" style="margin:16px 0 20px"><button class="btn primary" id="phy-fix">Re-drill all ${Math.min(list.length, 12)}</button></div>` : ''}
    <div class="grid g2">
      ${list.map((q) => `<div class="card" style="padding:16px">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <span class="chip bad">missed ${phy.rec(q.id).wrong || 0}×</span><span class="chip">${esc(q.t)}</span>
        </div>
        <div style="font-size:13.5px;line-height:1.55">${esc(q.q)}</div>
        <details style="margin-top:10px"><summary style="cursor:pointer;font-size:12.5px;font-weight:700;color:#0ea5e9">Full working</summary>
          <div style="font-size:13px;margin-top:8px;color:var(--muted);line-height:1.65">${esc(q.e || '')}${q.why ? `<div style="margin-top:6px">${esc(q.why)}</div>` : ''}</div>
        </details>
      </div>`).join('')}
    </div>`;
}

function wirePhysics() {
  const isPhy = route.name.startsWith('phy');
  if (!isPhy) {
    // subject pills are global, so wire them everywhere
    wireSubjectPills();
    return;
  }
  document.querySelectorAll('[data-p="phy-go"]').forEach((b) => {
    b.onclick = () => go(b.dataset.to);
  });
  document.querySelectorAll('[data-p="phy-unit"]').forEach((b) => {
    b.onclick = () => { route.name = 'phy-unit'; route.unit = b.dataset.unit; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  });
  document.querySelectorAll('[data-p="phy-drill"]').forEach((b) => {
    b.onclick = () => phyStartUnit(b.dataset.unit);
  });
  document.querySelectorAll('[data-p="phy-deck"]').forEach((b) => {
    b.onclick = () => {
      const ids = PHY_QUESTIONS.filter((q) => q.unit === b.dataset.unit).map((q) => q.id);
      phyBeginRun(ids, { title: PHY_UNIT_BY_ID[b.dataset.unit].name + ' · full deck', unit: b.dataset.unit });
    };
  });
  const ad = document.querySelector('[data-p="phy-adaptive"]');
  if (ad) ad.onclick = () => phyStartAdaptive();
  document.querySelectorAll('[data-p="phy-formula"]').forEach((b) => {
    b.onclick = () => {
      const host = document.createElement('div');
      host.id = 'phy-formula-host';
      const wrap = document.getElementById('view');
      wrap.innerHTML = `<button class="btn ghost" data-p="phy-go" data-to="formulas" style="margin-bottom:16px">← Formula sheet</button>
        <div id="phy-formula-mount"><div id="phy-formula-host"></div></div>`;
      wirePhysics();
      phyFormulaDrill(b.dataset.f, 'phy-formula-host');
    };
  });
  const fix = document.getElementById('phy-fix');
  if (fix) fix.onclick = () => {
    const ids = phy.mistakes().slice(0, 12).map((q) => q.id);
    phyBeginRun(ids, { title: 'Physics · mistake re-drill', unit: null });
  };
  mountTools(document.getElementById('view'));
  wireSubjectPills();
}

function wireSubjectPills() {
  document.querySelectorAll('[data-subj]').forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.subj;
      const s = subjectOf(id);
      if (gauntletActive()) { toast('🔥 Finish the Gauntlet first.', 1800); return; }
      route.subject = id;
      route.unit = null;
      go(s.home === 'home' ? 'home' : s.home);
    };
  });
}

/* ---------------------------------------------------------------- generic subject engine */
const DESCRIPTORS = { phy: phySubject, math: mathSubject, eng1: eng1Subject, eng2: eng2Subject };
const ENG2_UNITS_FILTER = (prefix) => ENG2_UNITS.filter((u) => u.id.startsWith(prefix));
const descriptor = (id) => DESCRIPTORS[id] || null;

function subGo(id, to) { route.subject = id; go(to); }

function subStartUnit(s, unitId, count = 10) {
  const ids = [];
  for (let i = 0; i < count; i += 1) {
    const q = s.store.pick([unitId], { exclude: ids });
    if (!q) break;
    ids.push(q.id);
  }
  subBeginRun(s, ids, { title: `${(s.units.find((u) => u.id === unitId) || {}).name} · ${ids.length}-question drill`, unit: unitId });
}

function subStartAdaptive(s, count = 12) {
  const weak = s.store.weakUnits(4).map((w) => w.u.id);
  const ids = [];
  for (let i = 0; i < count; i += 1) {
    const q = s.store.pick(i < Math.round(count * 0.7) ? weak : null, { exclude: ids });
    if (!q) break;
    ids.push(q.id);
  }
  subBeginRun(s, ids, { title: `${s.name} · adaptive drill`, unit: null, adaptive: true });
}

function subBeginRun(s, ids, meta) {
  route.name = 'sub-run';
  route.subject = s.id;
  route.session = { ids, i: 0, right: 0, done: 0, meta, mistakes: [], started: Date.now(), subject: s.id };
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function wireSubRun() {
  if (route.name !== 'sub-run') return;
  const s = descriptor(route.session && route.session.subject);
  const ses = route.session;
  if (!s || !ses) return;
  const byId = Object.fromEntries(s.questions.map((q) => [q.id, q]));
  if (ses.i >= ses.ids.length) {
    if (!ses.logged) { s.store.logRun({ title: ses.meta.title, right: ses.right, total: ses.ids.length }); ses.logged = true; awardSession({ subject: s.id }); refreshBadges(); }
    const redo = document.getElementById('redo-miss');
    if (redo) redo.onclick = () => subBeginRun(s, ses.mistakes, { title: `${s.name} · mistake re-drill`, unit: ses.meta.unit });
    const again = document.getElementById('again');
    if (again) again.onclick = () => (ses.meta.adaptive ? subStartAdaptive(s) : ses.meta.unit ? subStartUnit(s, ses.meta.unit) : subStartAdaptive(s));
    return;
  }
  const gen = (ses.generated || []).find((g) => g.id === ses.ids[ses.i]);
  // a re-drill of generated misses resolves from the store's stashed copies
  const q = byId[ses.ids[ses.i]]
    || gen
    || (s.store.missedById && s.store.missedById(ses.ids[ses.i]));
  const host = document.getElementById('qhost');
  if (!host || !q) return;
  renderQuestion(host, q, {
    index: ses.i, total: ses.ids.length,
    onDone: (ok) => {
      ses.done += 1;
      if (ok) ses.right += 1; else ses.mistakes.push(q.id);
      ses.i += 1;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  });
  const quit = document.getElementById('quit');
  if (quit) quit.onclick = () => {
    if (ses.done) s.store.logRun({ title: `${ses.meta.title} (abandoned)`, right: ses.right, total: ses.done });
    go(`${s.id}-practice`);
  };
}

function subFormulaDrill(s, formulaId, mountId) {
  const f = s.formulas.find((x) => x.id === formulaId);
  const host = document.getElementById(mountId);
  if (!f || !host) return;
  const q = s.draw ? s.draw(formulaId) : null;
  if (!q) {
    host.innerHTML = `<div class="card"><b>${esc(f.t)}</b><div class="eq">${esc(f.eq)}</div>
      <p class="tiny" style="margin-top:10px">No generated question for this formula yet — study the notes above, then use the chapter drill.</p>
      <div class="row" style="margin-top:10px"><button class="btn ghost" data-p="sub-go" data-to="${s.id}-formulas">← Formula sheet</button></div></div>`;
    wireSubjectViews();
    return;
  }
  const item = {
    id: `gen-${formulaId}-${Date.now()}`,
    unit: f.unit, subject: s.id, t: f.t, lvl: 2, type: 'numeric',
    q: q.q, a: q.a, tol: q.tol || Math.max(0.01, Math.abs(q.a) * 0.03),
    e: q.e, why: q.why, src: f.t,
  };
  renderQuestion(host, item, {
    onDone: (ok) => { s.sheet.bump(formulaId, ok); subFormulaDrill(s, formulaId, mountId); },
  });
}

/* ---------------- endless generated practice and ISC-style papers ---------------- */
/**
 * Physics and Mathematics are numerical subjects, so a fixed bank can be
 * finished. These helpers draw a brand-new question from the generators with
 * the same shape as a bank question, so the whole drill/answer/mastery pipeline
 * works unchanged: only `generated: true` and `src: 'Generated · …'` differ.
 */
const GEN_SEEN = {
  phy: new Set(),
  math: new Set(),
};

function genQuestion(s, opts = {}) {
  const { unit = null, count = 1, seen = GEN_SEEN[s.id] || new Set(), pickWeak = true } = opts;
  const pool = defsFor(s.id, unit);
  if (!pool.length) return count === 1 ? null : [];
  // prefer topics whose *topic id* has been missed or never met
  const weight = (def) => {
    const rec = s.store.rec(`gen:${def.unit.replace(/^[pm]-/, '')}:${(def.topic || def.id).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}`);
    if (!pickWeak) return 1 + Math.random();
    const m = rec && rec.seen ? Math.min(1, rec.right / Math.max(1, rec.seen)) : 0;
    return (1 + 2.4 * (1 - m)) * (rec && rec.seen ? 1 : 1.6) + Math.random() * 0.8;
  };
  const out = [];
  const usedKeys = new Set();
  for (let i = 0; i < count; i += 1) {
    let chosen = null;
    for (let tries = 0; tries < 30; tries += 1) {
      const total = pool.reduce((a, d) => a + weight(d), 0);
      let r = Math.random() * total;
      let d = pool[pool.length - 1];
      for (const cand of pool) { r -= weight(cand); if (r <= 0) { d = cand; break; } }
      const q = drawQuestion(d);
      if (!q) continue;
      const key = `${q.genId}|${q.q}`;
      if (usedKeys.has(key) || seen.has(key)) continue;
      usedKeys.add(key);
      chosen = q;
      break;
    }
    if (!chosen) continue;
    seen.add(`${chosen.genId}|${chosen.q}`);
    out.push({ ...chosen, paperMarks: opts.paperMarks });
  }
  GEN_SEEN[s.id] = seen;
  return count === 1 ? out[0] : out;
}

function subStartEndless(s, opts = {}) {
  const count = opts.count || 10;
  const qs = genQuestion(s, { unit: opts.unit || null, count });
  if (!qs.length) { toast('No generated questions for that chapter yet'); return; }
  const unitName = opts.unit ? (s.units.find((u) => u.id === opts.unit) || {}).name : 'all chapters';
  const list = Array.isArray(qs) ? qs : [qs];
  if (opts.paper) {
    route.name = 'sub-run';
    route.subject = s.id;
    route.session = {
      ids: list.map((q) => q.id), i: 0, right: 0, done: 0, mistakes: [], started: Date.now(),
      subject: s.id, generated: list,
      meta: { title: opts.title || 'Generated paper', unit: opts.unit || null },
    };
  } else {
    route.name = 'sub-endless';
    route.subject = s.id;
    route.session = {
      subject: s.id, unit: opts.unit || null, right: 0, done: 0, mistakes: [],
      title: opts.title || (opts.unit ? `${unitName} · endless` : `${s.name} · endless practice`),
    };
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** the current endless question, re-drawn in place — no page reload, no lost state */
function endlessNext(s, host) {
  const ses = route.session || {};
  // the grind walks the chapter's PATTERNS in order: the next question is the
  // one whose format has not been proved yet, not another random draw
  const picked = nextGrindQuestion(s, ses.unit || null, { exclude: ses.lastPattern });
  if (!picked || !host) { toast('Every format in this chapter is proved. Try the board paper.'); return; }
  ses.pattern = picked.key;
  ses.lastPattern = picked.key;
  renderGenQuestion(s, picked.q, host);
}

function wireEndless() {
  const ses = route.session;
  const s = ses && descriptor(ses.subject);
  if (!s) return;
  const host = document.getElementById('qhost');
  const quit = document.getElementById('quit');
  if (quit) quit.onclick = () => {
    if (ses.done) s.store.logRun({ title: `${ses.title} (endless)`, right: ses.right, total: ses.done });
    go(`${s.id}-practice`);
  };
  if (!host || host.dataset.live) return;
  host.dataset.live = '1';
  endlessNext(s, host);
}

/** render a generated (not in the bank) question and keep the round going */
function renderGenQuestion(s, q, host, onDone) {
  const ses = route.session;
  renderQuestion(host, q, {
    index: ses && ses.done ? ses.done : 0,
    onDone: (ok) => {
      if (ses) {
        ses.done = (ses.done || 0) + 1;
        if (ok) ses.right = (ses.right || 0) + 1; else (ses.mistakes ||= []).push(q.id);
        // the format itself is what gets proved, not the wording that happened to appear
        if (ses.pattern) patternLedgerFor(s.id).record(ses.pattern, ok);
      }
      if (onDone) { onDone(ok); return; }
      endlessNext(s, host);
    },
  });
  const hud = document.getElementById('endless-hud');
  if (hud && ses) {
    const prog = grindProgress(s, ses.unit || null);
    hud.innerHTML = `<span class="chip good">✓ ${ses.right}</span><span class="chip">${ses.done} done</span>
      <span class="chip" title="formats proved out of the formats this chapter holds">🧩 ${prog.done}/${prog.total} formats</span>`;
  }
}

function startPaper(s) {
  const seed = Math.floor(Math.random() * 2 ** 31);
  const secs = paperSections(s.id, seed);
  route.name = 'sub-paper';
  route.subject = s.id;
  route.paper = {
    seed, sections: secs, subject: s.id,
    total: buildPaper(s.id, seed).reduce((a, q) => a + MARKS(q), 0),
    title: `${s.name} · ISC-style paper`,
  };
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function subPaperView(s) {
  const p = route.paper;
  if (!p || p.subject !== s.id) return '<p>No paper generated yet.</p>';
  let n = 0;
  const totalQ = p.sections.reduce((a, x) => a + x.items.length, 0);
  return `
    <div class="qwrap">
      <div class="row" style="gap:10px;align-items:center;margin-bottom:6px">
        <span class="sh-kicker">${esc(s.kicker || s.name)}</span>
        <span style="flex:1"></span>
        <span class="chip">${p.total} marks</span>
        <span class="chip">${totalQ} questions</span>
      </div>
      <h1 style="font-size:28px;margin:4px 0 2px">${esc(p.title)}</h1>
      <p class="tiny">Built from the same blueprint the board uses — every question is generated fresh, so no two papers repeat. Answers and full working appear only after you attempt each one.</p>
      ${p.sections.map((sec) => `
        <h2 style="margin-top:26px">${esc(sec.title)}</h2>
        ${sec.items.map((q) => {
          n += 1;
          return `<div class="card" style="margin-bottom:10px">
            <div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px">
              <div style="flex:1">
                <div class="tiny">Q${n} · ${esc(q.t)} · ${MARKS(q)} mark${MARKS(q) > 1 ? 's' : ''}</div>
                <div style="font-size:13.6px;line-height:1.6;margin-top:6px">${esc(q.q)}</div>
              </div>
              <button class="btn ghost" data-p="paper-q" data-i="${p.sections.flatMap((x) => x.items).indexOf(q)}">Attempt</button>
            </div>
          </div>`;
        }).join('')}
      `).join('')}
      <div class="row" style="margin-top:22px">
        <button class="btn primary big" data-p="paper-again" data-subject="${s.id}">New paper 🎲</button>
        <button class="btn big" data-p="paper-sit" data-subject="${s.id}">Sit the whole paper</button>
        <button class="btn ghost big" data-p="sub-go" data-to="${s.id}-practice">← Practice</button>
      </div>
    </div>`;
}

function subSitPaper(s) {
  const p = route.paper;
  if (!p) return;
  const list = p.sections.flatMap((x) => x.items);
  route.name = 'sub-run';
  route.subject = s.id;
  route.session = {
    ids: list.map((q) => q.id), i: 0, right: 0, done: 0, mistakes: [], started: Date.now(),
    subject: s.id, generated: list, paper: true,
    meta: { title: `${p.title} · ${p.total} marks`, unit: null },
  };
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function wireSubjectViews() {
  document.querySelectorAll('[data-p="sub-go"]').forEach((b) => {
    b.onclick = () => go(b.dataset.to);
  });
  document.querySelectorAll('[data-p="sub-unit"]').forEach((b) => {
    b.onclick = () => {
      route.name = `${route.subject}-unit`;
      route.unit = b.dataset.unit;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });
  document.querySelectorAll('[data-p="sub-drill"]').forEach((b) => {
    b.onclick = () => { const s = descriptor(b.dataset.subject); if (s) subStartUnit(s, b.dataset.unit); };
  });
  // Section A MCQ drill: the board's one-mark machine, shuffled, 20 at a time
  document.querySelectorAll('[data-p="sub-mcq"]').forEach((b) => {
    const s = descriptor(b.dataset.subject);
    if (!s) return;
    b.onclick = () => {
      const ids = s.questions.filter((q) => q.type === 'mcq').map((q) => q.id);
      for (let i = ids.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      if (!ids.length) { toast('No MCQs here yet'); return; }
      subBeginRun(s, ids.slice(0, 20), { title: `${s.name} · MCQ drill`, unit: null });
    };
  });
  document.querySelectorAll('[data-p="sub-deck"]').forEach((b) => {
    const s = descriptor(b.dataset.subject);
    if (!s) return;
    b.onclick = () => {
      const ids = s.questions.filter((q) => q.unit === b.dataset.unit).map((q) => q.id);
      subBeginRun(s, ids, { title: `${(s.units.find((u) => u.id === b.dataset.unit) || {}).name} · full deck`, unit: b.dataset.unit });
    };
  });
  document.querySelectorAll('[data-p="sub-adaptive"]').forEach((b) => {
    const s = descriptor(b.dataset.subject);
    b.onclick = () => { if (s) subStartAdaptive(s); };
  });
  document.querySelectorAll('[data-p="sub-endless"]').forEach((b) => {
    const s = descriptor(b.dataset.subject);
    if (!s) return;
    b.onclick = (e) => {
      // the fresh-question button sits inside a chapter card; do not also open the chapter
      if (e && e.stopPropagation) e.stopPropagation();
      subStartEndless(s, { unit: b.dataset.unit || null, count: Number(b.dataset.count || 10), title: b.dataset.title || '' });
    };
  });
  document.querySelectorAll('[data-p="sub-paper"]').forEach((b) => {
    const s = descriptor(b.dataset.subject);
    if (s) b.onclick = () => startPaper(s);
  });
  document.querySelectorAll('[data-p="paper-again"]').forEach((b) => {
    const s = descriptor(b.dataset.subject);
    if (s) b.onclick = () => startPaper(s);
  });
  document.querySelectorAll('[data-p="paper-sit"]').forEach((b) => {
    const s = descriptor(b.dataset.subject);
    if (s) b.onclick = () => subSitPaper(s);
  });
  document.querySelectorAll('[data-p="paper-q"]').forEach((b) => {
    const s = descriptor(route.subject);
    if (!s) return;
    b.onclick = () => {
      const p = route.paper;
      const list = p.sections.flatMap((x) => x.items);
      const q = list[Number(b.dataset.i)];
      if (!q) return;
      route.name = 'sub-run';
      route.session = {
        ids: list.map((x) => x.id), i: Number(b.dataset.i), right: 0, done: 0, mistakes: [], started: Date.now(),
        subject: s.id, generated: list, paper: true,
        meta: { title: `${p.title} · from Q${Number(b.dataset.i) + 1}`, unit: null },
      };
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });
  document.querySelectorAll('[data-p="sub-fix"]').forEach((b) => {
    const s = descriptor(b.dataset.subject);
    if (!s) return;
    b.onclick = () => subBeginRun(s, s.store.mistakes().slice(0, 12).map((q) => q.id), { title: `${s.name} · mistake re-drill`, unit: null });
  });
  document.querySelectorAll('[data-p="sub-formula"]').forEach((b) => {
    const s = descriptor(b.dataset.subject);
    if (!s) return;
    b.onclick = () => {
      const wrap = document.getElementById('view');
      wrap.innerHTML = `<button class="btn ghost" data-p="sub-go" data-to="${s.id}-formulas" style="margin-bottom:16px">← Formula sheet</button>
        <div id="sub-formula-host"></div>`;
      const s2 = descriptor(b.dataset.subject);
      route.subject = s2.id;
      wireSubjectViews();
      wireSubjectPills();
      subFormulaDrill(s2, b.dataset.f, 'sub-formula-host');
    };
  });
  // story-idea genre filter repaints only the library, not the whole app
  document.querySelectorAll('[data-story-genre]').forEach((b) => {
    b.onclick = () => {
      route.unit = b.dataset.storyGenre || null;
      if (route.name === 'eng1-stories') {
        const wrap = document.getElementById('view');
        if (wrap) { wrap.innerHTML = storyLibrary(route.unit || ''); wireSubjectViews(); }
      }
    };
  });
  wireSubjectPills();
}

/** the three literature sections, each listing its chapters */
function eng2Section(prefix, title) {
  const units = ENG2_UNITS_FILTER(prefix);
  return `
    <div class="subj-hero" style="--acc:#14b8a6;padding:20px 24px">
      <div class="sh-l">
        <span class="sh-kicker">English Paper 2 · Literature</span>
        <h2 style="margin:6px 0 6px;font-size:26px">${esc(title)}</h2>
        <p>Each chapter below has its own question set. Answers are model paragraphs — claim, evidence, effect — with the quotations a marker is looking for.</p>
      </div>
    </div>
    <div class="grid g2">
      ${units.map((u) => {
        const m = eng2.unitMastery(u.id);
        const n = ENG2_QUESTIONS.filter((q) => q.unit === u.id).length;
        return `<div class="card hoverable unit-card" data-p="sub-unit" data-unit="${u.id}">
          <div class="unit-head">
            <div class="unit-no" style="color:${u.accent};border-color:${u.accent}44;background:${u.accent}14">${u.no}</div>
            <div style="flex:1;min-width:0"><h3 style="margin:0;font-size:14.5px">${esc(u.name)}</h3>
              <div class="tiny" style="margin-top:3px">${esc(u.book)}</div></div>
          </div>
          <div class="bar"><i style="width:${Math.round(m * 100)}%;background:linear-gradient(90deg,${u.accent},${u.accent}88)"></i></div>
          <div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--dim)"><span>${n} questions</span><span>${Math.round(m * 100)}%</span></div>
        </div>`;
      }).join('')}
    </div>`;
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
            <div style="font-size:13.5px;color:var(--txt);line-height:1.5">${esc(q.q)}</div>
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
    if (!s.logged) { logRun({ title: s.meta.title, right: s.right, total: s.ids.length }); s.logged = true; awardSession({ subject: 'chem' }); refreshBadges(); }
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
      <p style="max-width:560px;margin:0 auto 8px">A clean sweep of every chapter. There are no lives and no partial credit: <b style="color:var(--bad)">one wrong answer resets the entire run</b>. You finish when you've gone the whole way without a single miss.</p>
      <p class="tiny">clears: ${g.clears} · best run: ${g.best} · attempts: ${g.attempts}</p>

      <div class="grid g2" style="margin-top:28px;text-align:left">
        <div class="card">
          <h3>🥉 Sprint · 8 questions</h3>
          <p style="font-size:13px">All ten chapters, one question each from the core. The warm-up gate.</p>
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
      <div class="card" style="border-color:rgba(225,29,72,.28);background:linear-gradient(180deg,rgba(225,29,72,.06),var(--panel));padding:26px" id="ghost">
        <div class="tiny" style="color:var(--bad);margin-bottom:14px">one miss ends the run</div>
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
      <p style="font-size:13px;color:var(--bad)">The Gauntlet only counts when it's flawless — leaving just resets the streak.</p>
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
            <div style="font-size:14px;color:var(--txt);line-height:1.55">${esc(q.q)}</div>
            <details style="margin-top:10px"><summary style="cursor:pointer;font-size:12.5px;color:var(--brand-2);font-weight:700">Fix it — show the answer</summary>
              <div style="font-size:13.5px;margin-top:8px;color:var(--muted);line-height:1.65">${esc(q.type === 'numeric' ? q.e : q.a)}</div>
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
const fmState = { cat: 'all', q: '', open: {}, drill: null, masteredOnly: false, starredOnly: false };
// exposed only so the test harness can read the answer it should type
try { Object.defineProperty(window, '__fmDrill', { get: () => fmState.drill, configurable: true }); } catch { /* ignore */ }
/* test hook: open a drill on a named format without walking the whole
   sequence — the tests drive real screens, not internals, wherever they can */
try {
  Object.defineProperty(window, '__fmDrillStartFor', {
    value: (id, fmt) => {
      startFormulaDrill(id);
      const f = FORMULAS.find((x) => x.id === id);
      const q = f ? drillFor(f, fmt)() : null;
      if (!q) return null;
      fmState.drill.current = q;
      fmState.drill.currentFmt = q.fmt || fmt;
      render();
      return q;
    },
    configurable: true,
  });
} catch { /* ignore */ }

/* ---------- formula practice: 5 to master, then endless fresh questions ----------
 * Every formula has a generator, so each practice run builds NEW questions with
 * new numbers/molecules. Mastery is tracked per formula in its own store so it
 * survives a reload and syncs with the account like everything else. */
const FM_KEY = 'chem100.formulas.v1';
function fmLoad() {
  try { return JSON.parse(window.localStorage.getItem(FM_KEY) || '{}') || {}; } catch { return {}; }
}
function fmSave(all) {
  try { window.localStorage.setItem(FM_KEY, JSON.stringify(all)); } catch { /* ignore */ }
  try { window.dispatchEvent(new Event('chem100:activity')); } catch { /* ignore */ }
}
/**
 * Progress is kept PER FORMAT and is a RATCHET: once something has been
 * earned it is never taken away again.
 *   { seen, right, wrong, best, mastered, formats: { direct: {streak, best, seen}, … } }
 * `streak` is not persisted — it lives in memory while the drill is open, so a
 * wrong answer breaks the run but cannot delete a cleared format.
 */
const FM_REC_VERSION = 2;
const fmBlank = () => ({ v: FM_REC_VERSION, seen: 0, right: 0, wrong: 0, streak: 0, best: 0, mastered: false, formats: {} });
function fmFmt(r, fmt) {
  if (!r.formats) r.formats = {};
  return r.formats[fmt] || (r.formats[fmt] = { streak: 0, best: 0, seen: 0 });
}
function fmRecord(id, ok, fmt) {
  const all = fmLoad();
  const r = all[id] || (all[id] = fmBlank());
  if (!r.formats) r.formats = {};
  if (typeof r.mastered !== 'number' && typeof r.mastered !== 'boolean') r.mastered = Boolean(r.mastered);
  r.seen += 1;
  if (ok) { r.right += 1; r.streak += 1; r.best = Math.max(r.best || 0, r.streak); }
  else { r.wrong += 1; r.streak = 0; }
  if (fmt) {
    const f = fmFmt(r, fmt);
    f.seen += 1;
    if (ok) { f.streak = (f.streak || 0) + 1; f.best = Math.max(f.best || 0, f.streak); }
    else f.streak = 0;
  }
  // the ratchet: mastery, once earned, is permanent
  if (fmMasteredFrom(r, id)) r.mastered = true;
  r.v = FM_REC_VERSION;
  fmSave(all);
  return r;
}
const fmRec = (id) => {
  const all = fmLoad();
  const r = all[id];
  if (!r) return fmBlank();
  if (!r.formats) r.formats = {};
  return r;
};
/** a format is cleared after FORMAT_TARGET correct answers in a row (best ever) */
const fmtCleared = (r, fmt) => (r.formats?.[fmt]?.best || 0) >= FORMAT_TARGET;
const everStreak = (r) => Math.max(r?.best || 0, r?.streak || 0);
/** every format of the formula cleared => the formula is mastered */
function fmMasteredFrom(r, id) {
  if (r.mastered) return true;
  // Migration: records written before per-format mastery earned their badge by
  // five in a row. Losing that badge on upgrade is unacceptable, so honour it
  // for ever and simply write it down as mastered.
  if (r.v !== FM_REC_VERSION && (r.best || 0) >= MASTERY_TARGET) return true;
  const fmts = FORMATS_PER_FORMULA(id);
  if (!fmts.length) return everStreak(r) >= MASTERY_TARGET;
  return fmts.every((f) => fmtCleared(r, f));
}
function fmMastered(id) { return fmMasteredFrom(fmRec(id), id); }
/** 0..1 = fraction of the formula's formats already cleared */
function fmProgress(id) {
  const fmts = FORMATS_PER_FORMULA(id);
  const r = fmRec(id);
  if (r.mastered) return 1;
  if (!fmts.length) return Math.min(1, everStreak(r) / MASTERY_TARGET);
  return fmts.filter((f) => fmtCleared(r, f)).length / fmts.length;
}
/** the format the learner has not cleared yet (or the weakest one), then random */
function fmNextFormat(id) {
  const fmts = FORMATS_PER_FORMULA(id);
  if (!fmts.length) return null;
  const r = fmRec(id);
  const open = fmts.filter((f) => !fmtCleared(r, f));
  if (open.length) {
    // prefer the format with the fewest visits so all shapes get airtime
    const min = Math.min(...open.map((f) => r.formats?.[f]?.seen || 0));
    const least = open.filter((f) => (r.formats?.[f]?.seen || 0) === min);
    return least[Math.floor(Math.random() * least.length)];
  }
  return fmts[Math.floor(Math.random() * fmts.length)];
}

/** the streak of the formula being drilled — kept in memory, never persisted */
function fmRunStreak() { return (fmState.drill && fmState.drill.run ? fmState.drill.run.streak : 0) || 0; }

/** how many of a formula's question formats are cleared */
function clearedCount(id) {
  const r = fmRec(id);
  return FORMATS_PER_FORMULA(id).filter((f) => fmtCleared(r, f)).length;
}

/** little row of format chips: cleared / in progress / untouched / current */
function fmtChips(id, currentFmt) {
  const fmts = FORMATS_PER_FORMULA(id);
  const r = fmRec(id);
  return fmts.map((fmt) => {
    const st = r.formats?.[fmt];
    const done = fmtCleared(r, fmt);
    const cls = [done ? 'done' : st && st.best ? 'mid' : '', fmt === currentFmt ? 'cur' : ''].join(' ').trim();
    const t = `${FORMAT_LABEL[fmt] || fmt}: ${done ? 'cleared' : st && st.best ? `best ${st.best}/${FORMAT_TARGET} in a row` : 'not started yet'}`;
    return `<span class="fmt-chip ${cls}" title="${esc(t)}">${done ? '\u2713 ' : ''}${esc(FORMAT_LABEL[fmt] || fmt)}</span>`;
  }).join('');
}

function formulaCard(f) {
  const isOpen = fmState.open[f.id];
  const rec = fmRec(f.id);
  const done = fmMastered(f.id);
  const pct = Math.round(fmProgress(f.id) * 100);
  return `
    <div class="fcard ${isOpen ? 'open' : ''} ${done ? 'mastered' : ''}" data-fid="${f.id}">
      <button class="fhead" data-ftoggle="${f.id}">
        <div style="flex:1;min-width:0;text-align:left">
          <div class="fgroup">${esc(f.group)}${f.star ? ' <span class="star" title="the board asks it almost every year">\\u2605 high-yield</span>' : ''}</div>
          <div class="ftitle">${esc(f.t)}</div>
          <div class="feqline">${esc(String(f.eq).split('\n')[0])}</div>
        </div>
        <div class="fstate">
          ${done
            ? '<span class="fm-badge done">✓ mastered</span>'
            : rec.seen
              ? `<span class="fm-badge">${clearedCount(f.id)}/${FORMATS_PER_FORMULA(f.id).length} formats</span>`
              : '<span class="fm-badge new">new</span>'}
          <span class="fchev">${isOpen ? '\u2212' : '+'}</span>
        </div>
      </button>
      <div class="fbody">
        <div class="feq">${esc(f.eq)}</div>

        <div class="fblock">
          <div class="fblabel">What it says</div>
          <p class="fwhy">${esc(f.why)}</p>
        </div>

        <div class="fblock">
          <div class="fblabel">What every symbol means</div>
          <dl class="fsym">${symbolRows(f)}</dl>
        </div>

        ${f.ex ? `<div class="fex">
          <div class="fexlabel">\u{1F4DD} Worked example</div>
          <div class="fexq">${esc(f.ex.q)}</div>
          <ol class="fsteps">${f.ex.steps.map((st) => `<li>${esc(st)}</li>`).join('')}</ol>
          <div class="fans"><span>\u2713</span> ${esc(f.ex.a)}</div>
        </div>` : ''}

        ${f.theory ? `<div class="fblock ftrapblock" style="border-color:rgba(124,92,255,.35);background:rgba(124,92,255,.06)">
          <div class="fblabel">\u{1F4D8} The theory you must be able to say</div>
          <p class="fwhy">${esc(f.theory)}</p>
        </div>` : ''}

        ${f.hook ? `<div class="fhook"><span>\u{1F4A1}</span> ${esc(f.hook)}</div>` : ''}

        ${f.trapLine ? `<div class="fblock ftrapblock">
          <div class="fblabel">\u26a0\ufe0f Where marks are lost</div>
          <p class="fwhy">${esc(f.trapLine)}</p>
        </div>` : ''}

        ${f.exam ? `<div class="fblock fexamblock">
          <div class="fblabel">\u{1F4DD} How to write it in the board paper</div>
          <p class="fwhy">${esc(f.exam)}</p>
        </div>` : ''}

        ${FORMATS_PER_FORMULA(f.id).length === 0 ? `<div class="fdrill">
          <div style="flex:1;min-width:0">
            <div class="fblabel">Theory sheet \u2014 nothing to drill</div>
            <div class="fdrilltext">
              This entry has no formula to compute with, so it carries no drill. What it carries is what gets asked:
              the facts, the comparison, the order, the reason \u2014 stated so you can write them straight down.
              The questions on it live in Chapter ${f.ch}.
            </div>
          </div>
        </div>` : `<div class="fdrill">
          <div style="flex:1;min-width:0">
            <div class="fblabel">Practice till you own it</div>
            <div class="fdrilltext">
              ${done
                ? `Mastered \u2014 it stays mastered. New runs still mix fresh questions${clearedCount(f.id) < FORMATS_PER_FORMULA(f.id).length ? `, and you have cleared ${clearedCount(f.id)} of ${FORMATS_PER_FORMULA(f.id).length} formats under the new drills` : ' from every format'}.`
                : `${FORMATS_PER_FORMULA(f.id).length} question formats, ${TEMPLATE_COUNT} templates in all \u2014 clear each format (${FORMAT_TARGET} right in a row) and the formula is yours. A miss never deletes what you earned.`}
              <div class="fmbar-mini"><i style="width:${pct}%"></i></div>
              <div class="fmt-chips">${fmtChips(f.id)}</div>
              <span class="tiny">${clearedCount(f.id)} of ${FORMATS_PER_FORMULA(f.id).length} formats cleared \u00b7 ${rec.seen || 0} attempted \u00b7 mastery is permanent once earned</span>
            </div>
          </div>
          <button class="btn primary" data-fpractice="${f.id}">${done ? 'Practice again' : rec.streak ? 'Resume practice' : 'Practice \u2192'}</button>
        </div>`}
      </div>
    </div>`;
}

/* Plain-language legend for the symbols in an equation.
 *
 * The generic legend (R = gas constant, K = equilibrium constant, …) belongs to
 * PHYSICAL CHEMISTRY only. In a reaction scheme R is an alkyl group, X is a
 * halogen, Δ is heat, K is potassium and C is carbon — showing the physical
 * meanings there is not a typo, it is wrong chemistry. So:
 *   1. a general symbol seen in a reaction is explained in its REACTION sense;
 *   2. a lesson can override any symbol with `f.sym = { 'R': '…' }`;
 *   3. a reaction scheme that needs no glossary says so instead of inventing one.
 */
const CHEM_SYM = {
  'R': 'an alkyl group — a carbon chain of any length (R′ is a second one)',
  'R′': 'a second alkyl group, different from R',
  'Ar': 'an aryl group — a benzene ring attached to the rest of the molecule',
  'X': 'a halogen atom: F, Cl, Br or I',
  'Nu': 'a nucleophile — the species that attacks the carbon',
  'E⁺': 'an electrophile — the species that accepts a pair of electrons',
  'MgX': 'the magnesium–halogen bond of a Grignard reagent',
  'HX': 'a hydrogen halide: HF, HCl, HBr or HI',
  'OH⁻': 'hydroxide ion',
  'H⁺': 'a proton (acid)',
  'Δ': 'heat — warm or reflux the mixture',
  'hν': 'light — the reaction is photochemical',
  '↓': 'the product separates out as a solid (precipitate)',
  '↑': 'the product escapes as a gas',
  '1°': 'primary — the functional group sits on a carbon bonded to one other carbon',
  '2°': 'secondary — the functional carbon is bonded to two others',
  '3°': 'tertiary — the functional carbon is bonded to three others',
  'aq': 'aqueous — dissolved in water',
  'alc': 'alcoholic — dissolved in ethanol or methanol',
  'conc.': 'concentrated',
  'dil.': 'dilute',
  'excess': 'the reagent is in excess, so it reacts more than once',
  'KOH': 'potassium hydroxide — the base',
  'NaOH': 'sodium hydroxide — the base',
  'Z': 'atomic number of the central metal',
  'Σ': 'sum of everything that follows',
  'EAN': 'effective atomic number \u2014 electrons around the metal once the ligands have donated (18 or 36 means a stable shell)',
  'CFSE': 'crystal field stabilisation energy \u2014 the net energy gain from splitting the d orbitals',
  '\u0394\u2080': 'the crystal-field splitting of the d orbitals (10 Dq)',
  't\u2082g': 'the lower three d orbitals of an octahedral complex',
  'e\u2089': 'the upper two d orbitals of an octahedral complex',
  '\u226b': 'much, much greater than \u2014 a difference of several powers of ten',
  '>': 'greater than \u2014 the order of the ranking, strongest first (read from left: strongest or largest first)',
  '≫': 'much greater than \u2014 this one is not close; it is several powers of ten apart',
  'radii': 'atomic or ionic radius',
  'reducing': 'reducing sugar \u2014 it has a free aldehyde/ketone group and reduces Fehling\u2019s or Tollens\u2019 reagent',
  'non-reducing': 'no free aldehyde/ketone group, so it does not reduce those reagents',
};
const PHYS_SYM = {
  'K\u2095': 'Henry\u2019s constant \u2014 pressure units; bigger K\u2095 means the gas is LESS soluble',
  'x': 'mole fraction of the solute in the liquid',
  'p': 'partial pressure of the gas above the solution',
  '\u03c0': 'osmotic pressure \u2014 always in the same units as the gas constant you use',
  'C': 'molar concentration in mol L\u207b\u00b9',
  'R': 'gas constant: 0.0821 L atm K\u207b\u00b9 mol\u207b\u00b9, or 8.314 J K\u207b\u00b9 mol\u207b\u00b9',
  'T': 'absolute temperature in kelvin \u2014 never \u00b0C',
  'i': 'van\u2019t Hoff factor \u2014 particles actually present per formula unit',
  'm': 'molality: moles of solute per kilogram of SOLVENT',
  'M': 'molar mass in g mol\u207b\u00b9 (or molarity, depending on the formula)',
  '\u0394T': 'the shift in boiling or freezing point, in K (\u00b0C steps are the same size)',
  '\u0394T\u1d47': 'elevation of boiling point \u2014 how much the boiling point rises',
  '\u0394T\u1da0': 'depression of freezing point \u2014 how much the freezing point falls',
  'K\u1d47': 'ebullioscopic constant of the solvent (water: 0.512 K kg mol\u207b\u00b9)',
  'K\u1da0': 'cryoscopic constant of the solvent (water: 1.86 K kg mol\u207b\u00b9)',
  'P\u209c\u2092\u209c': 'total vapour pressure above the mixture',
  'p\u2081\u00b0': 'vapour pressure of the pure solvent (or of pure component 1)',
  'n\u2081': 'moles of component 1 \u2014 the solvent',
  'n\u2082': 'moles of the solute',
  'w\u2081': 'mass of the solvent, in grams in these formulas',
  'w\u2082': 'mass of the solute, in grams in these formulas',
  'M\u2082': 'molar mass of the solute \u2014 the unknown these formulas find',
  'V': 'volume of solution, in litres',
  'K\u1d9c': 'equilibrium constant written in concentrations',
  'k\u2032': 'the observed (pseudo) rate constant',
  '[A]': 'concentration of A at that moment',
  '[B]': 'concentration of B at that moment',
  '[A]\u2080': 'starting concentration of A',
  '\u0394[A]': 'change in the concentration of A',
  't\u00bd': 'half-life \u2014 the time for half the reactant to be used up',
  'Q': 'reaction quotient \u2014 the equilibrium expression filled with the current concentrations',
  '\u03bd\u208a': 'number of cations one formula unit gives',
  '\u03bb\u208a': 'limiting ionic conductivity of the cation',
  '\u03bb\u208b': 'limiting ionic conductivity of the anion',
  '\u03ba': 'conductivity of the solution',
  '\u03c1': 'resistivity of the material',
  'G': 'conductance, in siemens',
  'Z': 'atomic number of the central metal',
  'Ea': 'activation energy \u2014 the barrier the reaction must climb',
  'A': 'frequency factor (pre-exponential factor) in the Arrhenius equation',
  'E': 'electrode or cell potential in volts',
  'E\u00b0': 'standard potential: 1 M, 1 atm, 298 K',
  'n': 'moles of electrons transferred, or number of unpaired electrons',
  'F': 'Faraday constant, 96500 C mol\u207b\u00b9',
  '\u0394G\u00b0': 'standard Gibbs energy change in J or kJ mol\u207b\u00b9',
  'K': 'equilibrium constant, or a rate constant \u2014 check the units',
  't': 'time in seconds unless the question says otherwise',
  'k': 'rate constant \u2014 its units tell you the order',
  '\u03bb': 'wavelength in metres (convert nm first)',
  '\u00b5': 'spin-only magnetic moment in Bohr magnetons',
  '\u039b': 'molar conductivity in S cm\u00b2 mol\u207b\u00b9',
  '\u03b1': 'degree of dissociation \u2014 a fraction between 0 and 1',
};
/* A reaction scheme or a ranking is not a symbol formula: the physical legend
   has nothing to say about it. Decided by the chapter, not by the presence of an
   arrow — a kinetics formula can contain one ("rate = k'[A][B] → rate = k[A]"). */
const IS_REACTION = (f) => f.cat === 'organic' || f.cat === 'inorganic';

function symbolRows(f) {
  const eq = String(f.eq || '');
  if (IS_REACTION(f)) {
    const own = f.sym && typeof f.sym === 'object' ? f.sym : {};
    const keys = Object.keys(own);
    const found = keys.filter((k) => eq.includes(k));
    if (found.length) return found.slice(0, 6).map((k) => `<dt>${esc(k)}</dt><dd>${esc(own[k])}</dd>`).join('');
    /* Only symbols the entry really uses, longest first (so "MgX" wins over "X"),
       and a single capital letter is only a symbol when it is not part of a
       word: R in "R–X" yes, the R of "Radical" no. */
    const usable = Object.keys(CHEM_SYM)
      .filter((k) => (k.length > 1 ? eq.includes(k) : new RegExp(`(^|[^A-Za-z])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^A-Za-z]|$)`).test(eq)))
      .sort((a, b) => b.length - a.length);
    if (usable.length) {
      return usable.slice(0, 8).map((k) => `<dt>${esc(k)}</dt><dd>${esc(CHEM_SYM[k])}</dd>`).join('');
    }
    return '<dd class="fsym-none">This entry is a rule or a ranking, not a symbol-based formula \u2014 what to remember is the order it gives and the reason for it.</dd>';
  }
  const own = f.sym && typeof f.sym === 'object' ? f.sym : {};
  /* A theory sheet has no equation whose symbols need a legend — it is prose, a
     table of observations or an order to remember. Matching PHYS_SYM against its
     text produced nonsense rows ("t: time in seconds" from the letter t inside a
     word, "and: and"), so say what the entry is instead of inventing a legend. */
  if (!f.ex) {
    return '<dd class="fsym-none">This entry is the theory of the topic \u2014 a comparison, a table of observations, or an order with a reason. There is no formula here whose symbols need a legend; what has to be written is in the theory note below.</dd>';
  }
  /* Same rule as the reaction branch: a key only counts when the entry really uses
     it, and a single letter only when it stands alone and is not part of a word. */
  /* A key counts when the entry really uses it. One-letter keys must be a whole
     token, so the m of "mol" and the C of "C–C" do not invite a legend for
     molality or conductance; Greek keys (π, κ, ρ) are never part of a word, so
     they only need to appear. */
  const GREEK = /^[\u0391-\u03c9\u0394\u03bc\u03bd\u03c0\u03c3\u03bb\u03ba\u03c1\u03b1\u03b2]$/;
  const uses = (k) => {
    if (k.length > 1) return eq.includes(k);
    if (GREEK.test(k)) return eq.includes(k);
    return new RegExp(`(^|[^A-Za-z0-9])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^A-Za-z0-9]|$)`).test(eq);
  };
  /* Longest key first: "ΔG°" must win over a bare "G" (which would otherwise be
     explained as CONDUCTANCE in an energy formula), and "E°cell" over "E". */
  /* A single LATIN letter means something different on every sheet: R is the gas
     constant in Raoult's law and a resistance in conductance; A is the Arrhenius
     factor and an area; m is molality in ΔTᵇ = iKᵇm and the order with respect to
     B in rate = k[A]ⁿ[B]ᵐ; E is a potential in EMF and the equivalent mass in
     Faraday's second law. A generic glossary cannot know which, so single letters
     are only explained when the sheet says what they mean (SYM_OWN below).
     Multi-character keys and Greek letters are unambiguous and stay automatic. */
  const found = Object.keys(PHYS_SYM)
    .filter((k) => (k.length > 1 || GREEK.test(k)) && uses(k))
    .sort((a, b) => b.length - a.length);
  /* the sheet's own meanings come first, then the unambiguous generic ones */
  const mine = Object.keys(own).filter((k) => eq.includes(k))
    .sort((a, b) => eq.indexOf(a) - eq.indexOf(b))
    .map((k) => `<dt>${esc(k)}</dt><dd>${esc(own[k])}</dd>`);
  const rest = found.filter((k) => !(k in own))
    .map((k) => `<dt>${esc(k)}</dt><dd>${esc(PHYS_SYM[k])}</dd>`);
  const rows = [...mine, ...rest].slice(0, Math.max(6, mine.length)).join('');
  if (rows) return rows;
  return '<dd class="fsym-none">Every quantity here is named in the formula itself.</dd>';
}

function viewFormulas() {
  const q = fmState.q.toLowerCase();
  const masteredCount = FORMULAS.filter((f) => fmMastered(f.id)).length;
  const list = FORMULAS.filter((f) => {
    if (fmState.cat !== 'all' && f.cat !== fmState.cat) return false;
    if (fmState.masteredOnly && !fmMastered(f.id)) return false;
    if (fmState.starredOnly && !f.star) return false;
    if (!q) return true;
    return [f.t, f.eq, f.group, f.why, f.theory || '', f.ex?.q, f.ex?.a, f.hook || ''].join(' ').toLowerCase().includes(q);
  });
  const counts = (id) => FORMULAS.filter((f) => f.cat === id).length;
  const activeCat = CATEGORIES.find((c) => c.id === fmState.cat);

  /* The sheet used to be grouped by category (Physical / Inorganic / Organic),
     which scattered a chapter across three places and put Aldehydes after
     Biomolecules because that is the order the entries happened to be written
     in. It is now grouped the way the notes and the question bank are grouped:
     chapter 1 to 10, and inside a chapter the sections of that chapter, in the
     order the topic is actually taught. */
  const groups = [];
  for (const f of list.slice().sort(syllabusCompare)) {
    const key = `${f.ch}|${f.sec}`;
    let g = groups.find((x) => x.key === key);
    if (!g) { g = { key, ch: f.ch, sec: f.sec, cat: f.cat, items: [] }; groups.push(g); }
    g.items.push(f);
  }

  return `
    <div class="fmhero">
      <div>
        <h1 style="font-size:32px;margin-bottom:6px">Formula, reaction &amp; theory sheet</h1>
        <p style="margin:0;max-width:620px">Every entry is a whole topic, not just an equation: the reaction, what each symbol stands for, <b>the theory you must be able to say</b> — why it happens and what wins when two cases are compared — a worked example, the trap, and a practice run that builds fresh questions until you have it.</p>
      </div>
      <div class="fmhero-stat">
        <div class="n">${masteredCount}<span>/${FORMULAS.length}</span></div>
        <div class="l">topics mastered</div>
      </div>
    </div>

    <div class="fmbar">
      <input class="inp" id="fm-search" placeholder="Search \u2014 try \u201cNernst\u201d, \u201cidoform\u201d, \u201chalf-life\u201d\u2026" value="${esc(fmState.q)}" />
      <button class="btn ${fmState.starredOnly ? 'primary' : ''}" id="fm-star">${fmState.starredOnly ? '\u2713 high-yield only' : '\u2605 Show high-yield only'}</button>
      <button class="btn ${fmState.masteredOnly ? 'primary' : ''}" id="fm-only">${fmState.masteredOnly ? '\u2713 showing mastered only' : 'Show mastered only'}</button>
    </div>

    <div class="fmtabs">
      <button class="fmtab ${fmState.cat === 'all' ? 'on' : ''}" data-fcat="all">All <span>${FORMULAS.length}</span></button>
      ${CATEGORIES.map((c) => `<button class="fmtab ${fmState.cat === c.id ? 'on' : ''}" data-fcat="${c.id}">${c.emoji} ${esc(c.name)} <span>${counts(c.id)}</span></button>`).join('')}
    </div>

    ${activeCat ? `<div class="card" style="margin-bottom:18px;padding:15px 18px;border-color:rgba(124,92,255,.3);background:rgba(124,92,255,.07)">
      <div style="font-size:13.5px"><b>${esc(activeCat.name)} chemistry</b> \u2014 ${esc(activeCat.blurb)}</div>
      <div style="font-size:13px;color:var(--muted);margin-top:5px">${esc(activeCat.hint)}</div>
    </div>` : `<div class="card" style="margin-bottom:18px;padding:15px 18px;border-color:rgba(124,92,255,.3);background:rgba(124,92,255,.05)">
      <div class="fblabel" style="margin-bottom:8px">How to read these notes</div>
      <div class="row" style="gap:18px;flex-wrap:wrap;font-size:12.8px;color:var(--muted)">
        <div style="flex:1;min-width:190px"><b style="color:var(--txt)">Read in chapter order</b><br/>The sheet follows the paper: Chapter 1 Solutions to Chapter 10 Biomolecules, and inside each chapter the topics in the order they are taught. The questions in Practice sit under the same headings, so what you read is what you are asked.</div>
        <div style="flex:1;min-width:190px"><b style="color:var(--txt)">\\u2605 means every year</b><br/>An entry marked <b class="star">\\u2605 high-yield</b> is one the board asks almost every year. Read it twice, and be able to write it with the card closed.</div>
        <div style="flex:1;min-width:190px"><b style="color:var(--txt)">Write three things</b><br/>Every reaction needs its condition and must balance. Every "why" needs the reason, not the observation. Every numerical needs the formula, the substitution, then the answer with its unit.</div>
      </div>
    </div>
    <div class="card" style="margin-bottom:18px;padding:15px 18px">
      <div class="fblabel" style="margin-bottom:8px">How the practice works</div>
      <div class="row" style="gap:18px;flex-wrap:wrap">
        <div style="flex:1;min-width:180px;font-size:12.8px;color:var(--muted)"><b style="color:var(--txt)">1 \u00b7 Pick a formula</b><br/>Open any card and read the legend, the example and the trap.</div>
        <div style="flex:1;min-width:180px;font-size:12.8px;color:var(--muted)"><b style="color:var(--txt)">2 \u00b7 Practice</b><br/>Each formula has several question formats \u2014 clear them all to master it. A wrong answer never deletes progress.</div>
        <div style="flex:1;min-width:180px;font-size:12.8px;color:var(--muted)"><b style="color:var(--txt)">3 \u00b7 Stay sharp</b><br/>After mastery you can still drill it \u2014 the question is never the same twice.</div>
      </div>
    </div>`}

    ${list.length === 0 ? `<div class="card" style="text-align:center;padding:40px"><div style="font-size:40px">\u{1F50D}</div><h2 style="margin-top:8px">Nothing matched${fmState.q ? ` \u201c${esc(fmState.q)}\u201d` : ''}</h2><p>${fmState.masteredOnly ? 'You have not mastered any formula with this filter yet \u2014 practice one first.' : fmState.starredOnly ? 'No high-yield entry matches this filter yet \u2014 clear the filter or search a different word.' : 'Try a reagent (Nernst, Lucas), a chapter, or a word from the description.'}</p></div>` : ''}

    ${groups.map((g, gi) => {
      const prev = groups[gi - 1];
      const newChapter = !prev || prev.ch !== g.ch;
      const chMeta = CHAPTERS.find((c) => c.no === g.ch);
      const hue = g.cat === 'physical' ? '#7c5cff' : g.cat === 'inorganic' ? '#22d3ee' : '#34d399';
      const qn = BANK.filter((q) => q.ch === g.ch).length;
      return `${newChapter ? `<div class="chapband">
        <div class="chapno" style="color:${hue};border-color:${hue}44;background:${hue}14">${g.ch}</div>
        <div style="flex:1;min-width:0">
          <h2 style="margin:0;font-size:19px">${esc(chMeta ? chMeta.name : 'Chapter ' + g.ch)}</h2>
          <div class="tiny" style="margin-top:3px">${g.items.length === 1 ? '1 sheet' : ''}${chMeta ? '' : ''}${qn} questions filed here · in the order the chapter is taught</div>
        </div>
      </div>` : ''}
      <div class="fsec">
        <div class="fsechead">
          <span class="fsecchip" style="color:${hue};border-color:${hue}44;background:${hue}18">${sectionIndex(g.ch, g.sec) + 1}</span>
          <h2 style="margin:0;font-size:16px">${esc(sectionTitle(g.ch, g.sec) || g.sec)}</h2>
          <span class="tiny">${g.items.length} ${g.items.length === 1 ? 'entry' : 'entries'}</span>
        </div>
        ${g.items.map(formulaCard).join('')}
      </div>`;
    }).join('')}
  `;
}

/* ------------------------------------------------ formula practice (the drill) */
function startFormulaDrill(id) {
  const f = FORMULAS.find((x) => x.id === id);
  if (!f) return;
  fmState.drill = {
    id,
    n: 0,
    right: 0,
    streak: 0,
    started: Date.now(),
    masteredBefore: fmMastered(id),
    current: null,
    currentFmt: null,
    answered: false,
    lastOk: null,
    run: { streak: 0 },   // in memory only: resets freely, nothing is lost
  };
  route.name = 'drill';
  nextDrillQuestion();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Painting the whole drill view again replaces the input element, so whatever
   was typed and however far the page had been scrolled are lost. On a phone the
   input then has to be re-focused, and typing goes nowhere — the "it is not
   taking any input after a wrong answer" report. So the drill view is only
   repainted when it has to be: after an answer (verdict shown) or on a new
   question. Any repaint puts the caret back in the box. */
function paintDrill(opts = {}) {
  render();
  const inp = document.getElementById('drill-in');
  if (inp && !inp.disabled) {
    if (opts.focus !== false) inp.focus({ preventScroll: true });
    const at = inp.value.length;
    try { inp.setSelectionRange(at, at); } catch { /* not a text input */ }
  }
}

function nextDrillQuestion() {
  const d = fmState.drill;
  if (!d) return;
  const f = FORMULAS.find((x) => x.id === d.id);
  // pick the shape first: an uncleared format gets priority, so the learner
  // cannot tick a formula off by only ever meeting its easiest question.
  const prevQ = d.current && d.current.q;
  const fmt0 = fmNextFormat(d.id);
  /* Pressing Next must visibly move on. If the preferred format only holds the
     question that is already on screen, try that format again a few times and
     then the formula's other formats, rather than re-showing the same sentence. */
  const order = [fmt0, ...FORMATS_PER_FORMULA(d.id).filter((x) => x !== fmt0)];
  let fmt = fmt0;
  let q = null;
  for (const cand of order) {
    const gen = drillFor(f, cand || undefined);
    let best = null;
    for (let tries = 0; tries < 6; tries += 1) {
      const attempt = gen();
      if (!prevQ || attempt.q !== prevQ) { best = attempt; break; }
      if (!best) best = attempt;
    }
    if (best && (!prevQ || best.q !== prevQ)) { fmt = cand; q = best; break; }
    if (!q && best) { fmt = cand; q = best; }
  }
  if (!q) q = drillFor(f, fmt0 || undefined)();
  /* A format can hold one question (a fixed "why", a ranking) — then every
     press of Next legitimately shows the same wording. Tell the student, so it
     never feels like the Next button is broken. */
  d.onlyOne = Boolean(prevQ && q.q === prevQ);
  d.current = q;
  d.currentFmt = d.current.fmt || fmt || 'direct';
  d.answered = false;
  d.lastOk = null;
  d.typed = '';        // a new question starts with an empty box, always
  d.wrongOnce = false;
  d.justCleared = false;
  d.justMastered = false;
  /* The feedback should always teach something. When a question's own solution is a
     single short line, the card's "what it says" paragraph is shown underneath it —
     display only, never part of the grading reference. */
  const thin = !(q.steps || []).length || ((q.steps || []).length === 1 && String(q.steps[0]).trim().split(/\s+/).length < 8);
  d.extraWhy = thin && f && f.why ? String(f.why) : '';
}

/**
 * The sequence built so far, for a ranking question.
 *
 * Tapping used to be one-way: a tapped item was disabled for good and the only
 * way back was to delete the whole answer and retype it. A ranking is built by
 * trial and error, so the pieces have to be takeable back — each one shows its
 * position and can be removed, the last one with a single tap.
 */
function rankTrailHtml(parts) {
  if (!parts.length) return '';
  const top = parts[parts.length - 1];
  return `<div class="ranktrail" id="drill-rank">
    <span class="nb-label">Your order so far \u2014 tap one to take it back</span>
    <div class="rankpicks">${parts.map((p, i) => `
      <button type="button" class="rankpick" data-unpick="${esc(p)}" title="Remove \u201c${esc(p)}\u201d from the order">
        <span class="rankn">${i + 1}</span>${esc(p)}<span class="rankx">\u00d7</span>
      </button>`).join('<span class="ranksepc">\u203a</span>')}
    </div>
    <div class="tiny" style="margin-top:6px">
      <button type="button" class="btn ghost" id="drill-unlast" style="padding:5px 10px;font-size:12px">\u21b6 Take back \u201c${esc(top)}\u201d</button>
      <button type="button" class="btn ghost" id="drill-rankclear" style="padding:5px 10px;font-size:12px;margin-left:6px">Clear the order</button>
    </div>
  </div>`;
}

/**
 * What the box below actually wants.
 *
 * This used to say “write the answer in your own words — the ideas in it are
 * what is checked” under a question whose answer is a single number, so a
 * student typing “0” into a question about reaction order was told their answer
 * was too short to check. The hint now follows the kind of answer, not the kind
 * of question.
 */
function answerHint(cur) {
  if (typeof cur.a === 'number') {
    return 'Any format works: <b>4.6e-6</b>, <b>4.6×10⁻⁶</b>, <b>4.6 x 10^-6</b>, <b>0.0000046</b>, <b>1/6</b>, <b>5%</b>. Units are optional.';
  }
  const a = String(cur.a ?? '').trim();
  if (/\s>\s/.test(a)) return 'Tap the items in order above, or type them with <b>&gt;</b> between \u2014 any order you build can be taken back.';
  if (/^-?\d+$/.test(a) || /^(zero|one|two|three|four|five|six|seven|eight|nine|ten)$/i.test(a)
      || /^(yes|no)$/i.test(a) || /^(no reaction|reaction)$/i.test(a)) {
    return 'A single <b>number or word</b> is the whole answer here \u2014 <b>0</b> and <b>zero</b> both count.';
  }
  if (optionsFor(cur).length) return 'Tap an option above, or type it \u2014 spelling is matched loosely.';
  return 'Write the answer in your own words \u2014 the ideas in it are what is checked, not one keyword.';
}

/** a closed-set question gets real options; an open one gets nothing fake */
function drillOptionsHtml(cur) {
  const opts = optionsFor(cur);
  if (!opts.length) return '';
  const isRank = Boolean(cur.a && /\s>\s/.test(String(cur.a)));
  if (!isRank) {
    return `<div class="optrow" id="drill-opts">
      <span class="nb-label">Choose one</span>
      <div class="optlist">${opts.map((o) => `<button type="button" class="opt" data-opt="${esc(o)}">${esc(o)}</button>`).join('')}</div>
    </div>`;
  }
  /* A rank stays usable after the sequence is complete: the next tap starts a
     new order rather than being swallowed silently. */
  const parts = String(fmState.drill?.typed || '').split('>').map((x) => x.trim()).filter(Boolean);
  const used = new Set(parts);
  /* once the answer is graded the row is the ANSWER, not a set of buttons */
  const locked = fmState.drill && fmState.drill.answered;
  return `<div class="optrow${locked ? ' locked' : ''}" id="drill-opts" data-full="${opts.length}">
    <span class="nb-label" id="drill-ranklabel">${rankLabel(parts.length, opts.length)}</span>
    <div class="optlist">${opts.map((o) => `<button type="button" class="opt${used.has(o) ? ' used' : ''}" data-opt="${esc(o)}"${used.has(o) ? ' data-picked="1"' : ''}><span class="optn"${used.has(o) ? '' : ' hidden'}>\u2713</span>${esc(o)}</button>`).join('')}</div>
    <div id="drill-rankwrap">${rankTrailHtml(parts)}</div>
  </div>`;
}

function rankLabel(taken, total) {
  if (!taken) return 'Tap the items in order \u2014 start with the first';
  if (taken >= total) return 'That is the full order \u2014 tap any item to start again, or press Check';
  return `Tap the next one \u2014 ${total - taken} left`;
}

function viewDrill() {
  const d = fmState.drill;
  if (!d) return viewFormulas();
  const f = FORMULAS.find((x) => x.id === d.id);
  const rec = fmRec(d.id);
  const done = fmMastered(d.id);
  const cur = d.current || {};
  const curFmtStreak = fmRunStreak();
  return `
    <div class="qwrap" id="drill-card" data-drill-question>
      <div class="hud">
        <button class="btn ghost" id="drill-exit" style="padding:8px 12px;font-size:12.5px">\u2190 Exit</button>
        <span class="pill" title="${esc(f.t)}">\u{1F9EA} ${esc(f.t)}</span>
        <span class="pill fmt">${esc(FORMAT_LABEL[d.currentFmt] || 'Direct')}</span>
        <span class="pill ${d.lastOk === true ? 'good' : d.lastOk === false ? 'bad' : ''}" title="A format is cleared after ${FORMAT_TARGET} correct answers in a row">format streak ${Math.min(curFmtStreak, FORMAT_TARGET)}/${FORMAT_TARGET}</span>
        <span style="flex:1"></span>
        <span class="mono dim-lock">${d.n} answered</span>
      </div>
      <div class="drill-steps">${Array.from({ length: FORMAT_TARGET }, (_, i) =>
        `<i class="${i < curFmtStreak ? 'on' : ''}"></i>`).join('')}</div>
      <div class="fmt-chips" style="margin-top:8px">${fmtChips(d.id, d.currentFmt)}</div>

      <div class="card" style="margin-top:16px">
        <div class="drill-tag">${esc(FORMAT_LABEL[d.currentFmt] || 'Direct')} question \u00b7 ${done ? '\u2713 mastered, staying sharp' : `question ${d.n + 1}`}</div>
        ${d.onlyOne && !d.answered ? '<div class="tiny" style="margin:-6px 0 10px">This format has a single question \u2014 answer it correctly twice in a row to clear it.</div>' : ''}
        <p class="qtext" style="margin:10px 0 14px">${esc(cur.q || '')}</p>
        ${typeof cur.a === 'number' ? '' : drillOptionsHtml(cur)}
        <div class="row" style="align-items:flex-start;margin-top:12px">
          <input class="inp" id="drill-in" placeholder="${typeof cur.a === 'number' ? 'Your answer' : 'Write your answer'}" autocomplete="off" spellcheck="false"
                 value="${esc(d.typed || '')}" ${d.answered ? 'disabled' : ''}
                 inputmode="${typeof cur.a === 'number' ? 'text' : 'text'}" style="flex:1;min-width:180px" />
          <button class="btn primary" id="drill-check">Check</button>
        </div>
        <div class="readback" id="drill-read"></div>
        <div class="tiny" style="margin-top:6px">${answerHint(cur)}</div>
        ${typeof cur.a !== 'number' && cur.a ? '<button class="btn ghost" id="drill-hint" style="margin-top:10px;padding:7px 12px;font-size:12.5px">\u{1F4A1} Hint</button><div id="drill-hintbox" class="hintbox"></div>' : ''}
        <div id="drill-fb" style="margin-top:14px">${d.answered ? verdictHtml(d) : ''}</div>
      </div>

      <div class="card" style="margin-top:14px;padding:13px 16px">
        <div class="fblabel" style="margin-bottom:6px">${cur.alsoEq ? 'The formulas in this question' : 'The formula you are drilling'}</div>
        <div class="feq" style="margin:0">${esc(f.eq)}</div>
        ${cur.alsoEq ? `<div class="feq" style="margin:8px 0 0;padding-top:8px;border-top:1px dashed var(--line)">${esc(cur.alsoEq)}</div>
        <div class="tiny" style="margin-top:6px">This question needs BOTH relations — the sheet you are practising is the first one.</div>` : ''}
      </div>
    </div>`;
}

function similarity(a, b) {
  if (!a.length || !b.length) return 0;
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;
  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return 1 - dp[m][n] / Math.max(m, n);
}

const WHY_TEXT = {
  empty: 'Type something first.',
  'says the opposite of the model answer (it is weak, not this)': 'You have given the opposite of the model answer — check the direction of the comparison.',
  'nothing in the answer matches the model answer': 'Nothing you wrote appears in the model answer \u2014 check the idea, not the wording.',
  'missing a key idea': 'Part of the model answer is missing. Compare the numbered steps below.',
  'too short': 'That is too short to check \u2014 write the idea in a few words.',
  'not a yes/no answer': 'This one needs a plain yes or no.',
  'no yes/no verdict found': 'Start the answer with yes or no.',
  'yes/no does not match': 'The yes/no answer is the other way round.',
  'a ranking needs': 'This is an order question \u2014 tap the items in sequence or type them with > between.',
  'item ': 'One item is in the wrong place. Check the reasoning, not the spelling.',
  'contradicts the answer': 'That contradicts the chemistry in the model answer.',
  'not attempted': 'No answer yet — have a go, even a rough guess you can correct. The worked solution below shows the reasoning.',
};

/* Optional depth attached to a question or to the formula being drilled: extra
   teaching that only appears AFTER the answer has been graded, so it can never
   give the answer away. */
function cardExtra(cur, d) {
  const f = FORMULAS.find((x) => x.id === d.id) || {};
  const blocks = [];
  const push = (label, text) => { if (text) blocks.push(`<div class="tiny" style="margin-top:8px"><b style="color:var(--txt)">${label}</b> ${esc(String(text))}</div>`); };
  if (cur.insight) push('\u{1F4A1} Why this is the answer:', cur.insight);
  if (cur.trap) push('\u26a0\ufe0f Trap:', cur.trap);
  if (cur.exam) push('\u{1F4DD} Board-answer note:', cur.exam);
  if (f.exam) push(`\u{1F4DD} In the exam (${esc(f.t)}):`, f.exam);
  if (f.trapLine) push('\u26a0\ufe0f Careful:', f.trapLine);
  return blocks.length ? `<div class="extra-depth" style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--line)">${blocks.join('')}</div>` : '';
}

/* The verdict block: one definition. It is used when an answer is graded AND
   when the drill view is repainted afterwards, so a repaint can never leave the
   student looking at an empty box with no verdict and no Next button. */
function verdictHtml(d) {
  const cur = d.current || {};
  const ok = Boolean(d.lastOk);
  return `
    <div class="verdict ${ok ? 'ok' : 'no'}">
      <div class="vh">${ok ? '\u2705 Correct' : '\u274C Not quite'}</div>
      ${ok || typeof cur.a === 'number' ? '' : `<div class="tiny" style="margin:-4px 0 8px">${esc(cur._why || '')}</div>`}
      <div class="vb">
        <div class="ma-head">${esc(typeof cur.a === 'number' ? `${sci(cur.a, 3)}${cur.unit ? ' ' + cur.unit : ''}` : String(cur.a))}</div>
        ${typeof cur.a === 'number' ? `<div class="tiny" style="margin-top:6px">${(() => {
          // only offer the second spelling when it is a DIFFERENT spelling —
          // printing “1.5 × 10⁻³” and then “also written 0.0015” reads like two
          // different answers and makes a correct value look contested
          const shown = sci(cur.a, 3);
          const plain = String(Number(cur.a.toPrecision(4)));
          return shown === plain ? '' : `Also written ${esc(plain)}${cur.unit ? ' ' + esc(cur.unit) : ''}. `;
        })()}Your answer is accepted within 2 % either way.</div>` : ''}
        <ol class="fsteps">${(cur.steps || []).map((st) => `<li>${esc(st)}</li>`).join('')}</ol>
        ${d.extraWhy ? `<div class="tiny" style="margin-top:8px">${esc(d.extraWhy)}</div>` : ''}
        ${cardExtra(cur, d)}
        ${ok ? '' : `<div class="tiny">A wrong answer resets this format's streak \u2014 that is deliberate. The same format comes back with different numbers. Your answer stays in the box above.</div>`}
      </div>
    </div>
    ${d.justCleared && !d.justMastered ? `<div class="clear-banner">\u2713 <b>${esc(FORMAT_LABEL[d.currentFmt] || d.currentFmt)}</b> format cleared. Next: a shape you have not done yet.</div>` : ''}
    ${d.justMastered ? `<div class="mastered-banner">\u{1F3C6} Formula mastered \u2014 every question format cleared. Keep drilling; the questions stay fresh.</div>` : ''}
    <div class="row" style="margin-top:14px">
      <button class="btn primary big" id="drill-next">Next question \u2192</button>
      <button class="btn ghost" id="drill-stop">Back to the sheet</button>
    </div>`;
}

/**
 * The Next button used to be wired only where it was CREATED — inside
 * gradeDrill(), immediately after the verdict was inserted. Any other repaint
 * re-renders the drill from state, and `viewDrill()` prints the verdict again
 * from `d.answered`, but nothing re-attached the handler: the student was left
 * with a visible Next button that did nothing. That is exactly the "I cannot
 * move to the next question" report — the theme toggle, a cloud sync finishing,
 * or returning from another screen was enough to produce it.
 *
 * So the verdict buttons are wired by DELEGATION, once, on the document. A
 * button rebuilt by any repaint works because the listener is not on the button.
 */
function wireDrillDelegation() {
  if (wireDrillDelegation.done) return;
  wireDrillDelegation.done = true;
  document.addEventListener('click', (e) => {
    const hit = e.target && e.target.closest ? e.target.closest('#drill-next, #drill-stop') : null;
    if (!hit || route.name !== 'drill' || !fmState.drill) return;
    // a repaint may have rebuilt the button, so trust the state, not the node
    if (hit.id === 'drill-next') {
      if (!fmState.drill.answered) return;
      e.preventDefault();
      nextDrillQuestion();
      paintDrill();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      e.preventDefault();
      fmState.drill = null;
      route.name = 'formulas';
      render();
    }
  }, true);
}

function gradeDrill() {
  const d = fmState.drill;
  if (!d || d.answered) return;
  const inp = document.getElementById('drill-in');
  const fb = document.getElementById('drill-fb');
  if (!inp || !fb) return;
  const val = inp.value.trim();
  if (!val) { inp.focus({ preventScroll: true }); toast('Write your answer first.', 1200); return; }
  d.typed = inp.value;
  const cur = d.current;
  let ok;
  // A numeric answer ALWAYS goes through the shared parser — a generator's own
  // check can never quietly use Number() and reject "4×10^-5".
  if (typeof cur.a === 'number') {
    const parsed = parseNumeric(val);
    ok = parsed !== null && Math.abs(parsed - cur.a) <= Math.max(cur.tol || 0, Math.abs(cur.a) * 0.02);
  } else {
    // every written answer goes through the same grader: synonyms first, then
    // real overlap with the model answer and its worked steps
    const verdict = gradeText(cur, val);
    ok = verdict.ok;
    /* Every verdict says what was wrong with THIS answer, in the student's own
       terms — never a bare "not quite". */
    cur._why = WHY_TEXT[verdict.why]
      || (verdict.why.startsWith('that is order') ? `${verdict.why[0].toUpperCase()}${verdict.why.slice(1)}. Read the units of k: (mol L⁻¹)^(1−n) s⁻¹.` : '')
      || (verdict.why.startsWith('that is not the order') ? `${verdict.why[0].toUpperCase()}${verdict.why.slice(1)}.` : '')
      || (verdict.why.startsWith('that is ') ? `${verdict.why[0].toUpperCase()}${verdict.why.slice(1).replace(/; the answer is /, ' — the answer is ')}.` : '')
      || (verdict.why.startsWith('says the opposite') ? 'You have given the opposite of the model answer — check the direction of the comparison.' : '')
      || (verdict.why.startsWith('item') ? WHY_TEXT['item '] : '')
      || (verdict.why.startsWith('the atoms are right') ? `${verdict.why[0].toUpperCase()}${verdict.why.slice(1)}. Count the hydrogens on each carbon: which one carries none?` : '')
      || (verdict.why.startsWith('that is') ? `${verdict.why[0].toUpperCase()}${verdict.why.slice(1)}. Build the skeleton first, then add the hydrogens.` : '')
      || (verdict.why.includes('is a different compound') ? `${verdict.why[0].toUpperCase()}${verdict.why.slice(1)}. Check which functional group the reaction makes.` : '')
      || (verdict.why.startsWith('named') ? '' : '');
  }
  d.answered = true;
  d.lastOk = ok;
  d.n += 1;
  if (ok) d.right += 1;
  const beforeMastered = fmMastered(d.id);
  if (!d.run) d.run = { streak: 0 };
  d.run.streak = ok ? d.run.streak + 1 : 0;
  const rec = fmRecord(d.id, ok, d.currentFmt);
  d.streak = d.run.streak;
  const curFmtNow = { streak: d.run.streak };
  const justCleared = ok && d.run.streak === FORMAT_TARGET;
  const justMastered = ok && !beforeMastered && fmMastered(d.id);
  d.justCleared = justCleared;
  d.justMastered = justMastered;
  inp.disabled = true;
  fb.innerHTML = verdictHtml(d);
  // show the streak immediately: pips and the pill update in place
  document.querySelectorAll('.drill-steps i').forEach((el, i) => el.classList.toggle('on', i < curFmtNow.streak));
  document.querySelectorAll('.fmt-chips').forEach((row) => { row.outerHTML = `<div class="fmt-chips" style="margin-top:8px">${fmtChips(d.id, d.currentFmt)}</div>`; });
  const pill = document.querySelector('.hud .pill.good, .hud .pill.bad, .hud .pill:nth-of-type(3)');
  if (pill) {
    pill.textContent = `format streak ${Math.min(curFmtNow.streak, FORMAT_TARGET)}/${FORMAT_TARGET}`;
    pill.classList.toggle('good', ok);
    pill.classList.toggle('bad', !ok);
  }

  // the buttons are wired by delegation (see wireDrillDelegation), so a later
  // repaint can never leave them without a handler
  focusDrillNext();
}

/**
 * After an answer the answer box is disabled, so the caret goes to Next. That
 * makes the phone keyboard's Go key (and Enter on a keyboard) advance the drill
 * without hunting for the button, and it is the same call after a repaint.
 */
function focusDrillNext() {
  if (route.name !== 'drill') return;
  const d = fmState.drill;
  const nb = document.getElementById('drill-next');
  if (!d || !d.answered || !nb) return;
  try { nb.focus({ preventScroll: true }); } catch { /* ignore */ }
}

function wireFormulas() {
  if (route.name !== 'formulas') return;
  const search = document.getElementById('fm-search');
  if (search) {
    let t = null;
    search.oninput = () => {
      fmState.q = search.value;
      clearTimeout(t);
      t = setTimeout(() => {
        render();
        const el = document.getElementById('fm-search');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      }, 220);
    };
  }
  const only = document.getElementById('fm-only');
  if (only) only.onclick = () => { fmState.masteredOnly = !fmState.masteredOnly; render(); };
  document.querySelectorAll('[data-fcat]').forEach((b) => {
    b.onclick = () => { fmState.cat = b.dataset.fcat; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  });
  document.querySelectorAll('[data-ftoggle]').forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.ftoggle;
      fmState.open[id] = !fmState.open[id];
      const card = b.closest('.fcard');
      card.classList.toggle('open', !!fmState.open[id]);
      const chev = b.querySelector('.fchev');
      if (chev) chev.textContent = fmState.open[id] ? '\u2212' : '+';
    };
  });
  const fmStar = document.getElementById('fm-star');
  if (fmStar) fmStar.onclick = () => { fmState.starredOnly = !fmState.starredOnly; render(); };
  document.querySelectorAll('[data-fpractice]').forEach((b) => {
    b.onclick = (e) => { e.stopPropagation(); startFormulaDrill(b.dataset.fpractice); };
  });
}

function wireDrill() {
  if (route.name !== 'drill') return;
  const d = fmState.drill;
  const inp = document.getElementById('drill-in');
  const read = document.getElementById('drill-read');
  const numericQ = typeof (fmState.drill?.current || {}).a === 'number';
  if (read && !numericQ) { read.className = 'readback'; read.textContent = ''; }

  /* live read-back: show the student what their answer MEANS before they commit */
  const showRead = () => {
    if (!read || !inp) return;
    // a text answer is never measured against a number
    if (!numericQ) { read.className = 'readback'; read.textContent = ''; return; }
    const raw = inp.value.trim();
    if (!raw) { read.className = 'readback'; read.textContent = ''; return; }
    const back = readBack(raw);
    if (!back) { read.className = 'readback bad'; read.textContent = '\u26a0\ufe0f Could not read that as a number yet'; return; }
    read.className = 'readback ok';
    read.innerHTML = `<span class="rb-arrow">\u2192</span> read as <b>${esc(back.text)}</b>`;
  };

  /* Check is ALWAYS live. Disabling it until the box has text made it a dead
     button after tapping an option (a tap sets the value directly, so no input
     event fires) — a question that could never be submitted. An empty Check now
     explains itself with a toast instead. */
  if (inp) {
    inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); gradeDrill(); } };
    inp.oninput = () => { d.typed = inp.value; showRead(); };
    inp.onchange = () => { d.typed = inp.value; };
    inp.focus({ preventScroll: true });
    try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch { /* ignore */ }
  }

  /* the keypad inserts exactly what the parser accepts */
  const insert = (text) => {
    if (!inp) return;
    const at = inp.selectionStart ?? inp.value.length;
    const end = inp.selectionEnd ?? inp.value.length;
    inp.value = inp.value.slice(0, at) + text + inp.value.slice(end);
    const caret = at + text.length;
    inp.focus({ preventScroll: true });
    inp.setSelectionRange?.(caret, caret);
    const dd = fmState.drill; if (dd) dd.typed = inp.value;
    showRead();
  };
  document.querySelectorAll('[data-np]').forEach((b) => {
    b.onclick = () => {
      const k = b.dataset.np;
      if (k === 'del') {
        if (!inp) return;
        const at = inp.selectionStart ?? inp.value.length;
        const end = inp.selectionEnd ?? inp.value.length;
        if (at !== end) inp.value = inp.value.slice(0, at) + inp.value.slice(end);
        else if (at > 0) inp.value = inp.value.slice(0, at - 1) + inp.value.slice(at);
        inp.focus();
        inp.setSelectionRange?.(Math.max(0, at - 1), Math.max(0, at - 1));
        showRead();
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
  document.querySelectorAll('[data-np-ins]').forEach((b) => {
    b.onclick = () => insert(b.getAttribute('data-np-ins') || '');
  });
  /* options: a plain answer, a yes/no, or a ranking built by tapping in order */
  const isRank = (fmState.drill?.current?.a && /\s>\s/.test(String(fmState.drill.current.a))) || false;
  const rankParts = () => String(inp?.value || '').split('>').map((x) => x.trim()).filter(Boolean);
  /**
   * Every tap on a ranking edits the sequence. The row is updated IN PLACE —
   * never rebuilt from HTML — because rebuilt buttons come back without their
   * handlers, which is how the options became one-tap-only in the first place.
   * The pieces already placed keep their own buttons, so they can be taken back.
   */
  const setRank = (parts, o = {}) => {
    if (!inp) return;
    inp.value = parts.join(' > ');
    d.typed = inp.value;
    const used = new Set(parts);
    const total = Number(document.getElementById('drill-opts')?.dataset.full || 0);
    document.querySelectorAll('#drill-opts [data-opt]').forEach((b) => {
      const on = used.has(b.getAttribute('data-opt'));
      b.classList.toggle('used', on);
      if (on) b.setAttribute('data-picked', '1'); else b.removeAttribute('data-picked');
      const tick = b.querySelector('.optn');
      if (tick) tick.hidden = !on;
    });
    const label = document.getElementById('drill-ranklabel');
    if (label) label.textContent = rankLabel(parts.length, total);
    const wrap = document.getElementById('drill-rankwrap');
    if (wrap) {
      wrap.innerHTML = rankTrailHtml(parts);
      wireTrail();           // the fresh trail buttons need their handlers
    }
    if (o.focus !== false) inp.focus({ preventScroll: true });
    showRead();
  };
  /** the take-back controls, wired wherever the trail is (re)drawn */
  const wireTrail = () => {
    document.querySelectorAll('[data-unpick]').forEach((b) => {
      b.onclick = () => setRank(rankParts().filter((x) => x !== b.dataset.unpick));
    });
    const ul = document.getElementById('drill-unlast');
    if (ul) ul.onclick = () => setRank(rankParts().slice(0, -1));
    const rc = document.getElementById('drill-rankclear');
    if (rc) rc.onclick = () => setRank([]);
  };
  document.querySelectorAll('#drill-opts [data-opt]').forEach((b) => {
    b.onclick = () => {
      if (!inp) return;
      const txt = b.getAttribute('data-opt');
      if (isRank) {
        const opts = optionsFor(fmState.drill.current);
        const parts = rankParts();
        /* A tap on an item already in the order takes it back out — pressing
           the same button twice must never be a dead end. */
        if (parts.includes(txt)) { setRank(parts.filter((x) => x !== txt)); return; }
        /* The order is full: this tap means “start again with this item”, which
           is what a student means when they tap after a mistake. */
        if (parts.length >= opts.length) { setRank([txt]); return; }
        setRank([...parts, txt]);
        return;
      }
      inp.value = txt;
      document.querySelectorAll('#drill-opts [data-opt]').forEach((o) => o.classList.toggle('sel', o === b));
      d.typed = inp.value;
      inp.focus({ preventScroll: true });
      showRead();
    };
  });
  wireTrail();

  const hint = document.getElementById('drill-hint');
  if (hint) {
    hint.onclick = () => {
      const box = document.getElementById('drill-hintbox');
      const d = fmState.drill;
      const f = d && FORMULAS.find((x) => x.id === d.id);
      if (!box) return;
      box.style.display = 'block';
      box.innerHTML = f ? `<b>Formula:</b> ${esc(f.eq)}<br/><span class="dim-lock">${esc(f.hook || f.why)}</span>` : '';
      hint.style.display = 'none';
    };
  }

  const btn = document.getElementById('drill-check');
  if (btn) btn.onclick = () => {
    if (!inp || !inp.value.trim()) {
      if (inp) inp.focus({ preventScroll: true });
      toast('Write your answer first.', 1200);
      return;
    }
    d.typed = inp.value;
    gradeDrill();
  };
  const ex = document.getElementById('drill-exit');
  if (ex) ex.onclick = () => { fmState.drill = null; route.name = 'formulas'; render(); };

  /* after answering: Enter goes to the next question */
  const nextBtn = document.getElementById('drill-next');
  if (nextBtn) {
    // a repaint rebuilds this button; put the caret on it so Enter activates it
    // natively and the keyboard-only path never depends on a handler
    focusDrillNext()
    if (inp) inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); nextBtn.click(); } };
  }
}

function viewExam() {
  if (route.session?.exam) return viewExamRun(route.session);
  return `
    <h1 style="font-size:34px">Mock paper</h1>
    <p>A no-feedback sitting modelled on the chemistry Paper I: one mark per question, mixed chapters, nothing revealed until the end.</p>
    <div class="grid g3" style="margin-top:22px">
      <div class="card">
        <h3>⚡ Quick paper · 10 Q</h3>
        <p style="font-size:13px">Ten minutes. A confidence check.</p>
        <button class="btn primary" style="width:100%" data-exam="10">Sit it</button>
      </div>
      <div class="card">
        <h3>📝 Half paper · 20 Q</h3>
        <p style="font-size:13px">Covers all ten chapters roughly evenly.</p>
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
          <div style="font-size:14px;color:var(--txt);line-height:1.55">${esc(q.q)}</div>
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

/* ---------------------------------------------------------------- watermark */
function mountWatermark() {
  const existing = document.getElementById('wm');
  const src = (typeof window !== 'undefined' && window.__MARK__) || LOGO_SRC;
  if (!src) return;  // no logo baked in (bare dev page) — nothing to draw

  /* One tiled layer of the AllChemist mark, behind the text. It used to be two
     layers plus owner strips at 90°, which put a dark band of text straight
     across the middle of every question — unreadable, and the first thing a
     student asks to have removed. */
  const tile = `<img src="${src}" alt="" />`;
  const grid = (n) => `<div class="wm-grid">${tile.repeat(n)}</div>`;

  if (existing) { existing.innerHTML = wmMarkup(); setWmImage(existing); return; }
  const wm = document.createElement('div');
  wm.id = 'wm';
  wm.setAttribute('aria-hidden', 'true');
  wm.innerHTML = wmMarkup();
  setWmImage(wm);
  document.body.appendChild(wm);

  /* The vertical owner strips across the middle of the screen were the thing
     that made the app hard to read — a black band of text over the question.
     They are gone. The mark now identifies the CHEMISTRY material only, and it
     stays behind the glass where it cannot fight the question for attention.
     A rule, not a wall: the work is still visibly AllChemist's. */
  function setWmImage(el) {
    try { el.style.setProperty('--wm-img', `url(${src})`); document.documentElement.style.setProperty('--wm-img', `url(${src})`); } catch { /* ignore */ }
  }

  function wmMarkup() {
    // The mark is an ownership layer, so it stays tiled — but quietly: a wider
    // grid at low opacity, so it reads as a watermark and never fights the
    // question for attention the way the old 16-up grid did.
    return `<div class="wm-layer">${grid(12)}</div>`;
  }
}

/* ---------------------------------------------------------------- account */
let cloudHooked = false;
let syncTimer = null;

/**
 * Chemistry was the only subject when cloud sync was written, so it pushed
 * `snapshotState()` and stopped there. Every other paper keeps its progress in
 * its own store, so a sync now carries all five: { chem, phy, math, eng1, eng2 }.
 */
const SUBJ_STORES = () => ({ phy, math, eng1, eng2 });

function snapshotAll() {
  const out = { chem: snapshotState() };
  for (const [k, st] of Object.entries(SUBJ_STORES())) out[k] = st.snapshot();
  return out;
}

function mergeAll(remote) {
  if (!remote) return;
  if (remote.chem) mergeState(remote.chem);
  for (const [k, st] of Object.entries(SUBJ_STORES())) {
    if (remote[k]) st.merge(remote[k]);
  }
}

/**
 * True while a question is on screen and the student has not moved on yet.
 * Used to suppress anything that would rebuild the page underneath them.
 */
function questionLive() {
  if (!document.getElementById('qhost')) return false;
  const host = document.getElementById('qhost');
  return !!host.querySelector('.qtext, #answer-zone');
}

function hookCloud() {
  if (cloudHooked) return;
  cloudHooked = true;
  /* A cloud status change (a sync finishing, a token refreshing) used to call a
     full render(), which rebuilt the drill view — wiping what the student had
     typed, the verdict they were reading and their scroll position. During a
     drill only the account dot is repainted; nothing else is touched. */
  onCloud(() => {
    // A cloud status change must never rebuild a screen the student is working
    // in. Every answered question emits an activity event, the debounced push
    // fires 2.5s later, and setStatus() emits 'syncing' then 'live' — so a full
    // render() here wiped the question, the typed answer and the verdict mid-drill.
    if (questionLive()) { paintAccountDot(); return; }
    render();
  });
  // Push after activity, debounced, whenever somebody is signed in.
  window.addEventListener('chem100:activity', () => {
    if (!cloud.uid) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { pushProgress(snapshotAll()); }, 2500);
  });
  // physics / maths / english stores emit their own activity event
  window.addEventListener('allchemist:activity', () => {
    if (!cloud.uid) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { pushProgress(snapshotAll()); }, 2500);
  });
  if (cloud.uid && !hookCloud._timer) {
    hookCloud._timer = setInterval(() => {
      if (cloud.uid && !document.hidden) pushProgress(snapshotAll());
    }, 120000);
    if (hookCloud._timer.unref) hookCloud._timer.unref();
  }
}

async function bootCloud() {
  hookCloud();
  const acct = rememberedAccount();
  if (!acct && !ui.forceAuth) return;
  const restored = await restoreSession();
  if (!restored) return;
  // pull the cloud copy and merge whatever the user did elsewhere
  const remote = await pullProgress();
  if (remote) {
    mergeAll(remote);
    toast('Progress restored from your account.');
  } else {
    pushProgress(snapshotAll());
    pushProfile();
  }
  render();
}

/* ---------------------------------------------------------------- auth view */
const authForm = { mode: 'login', email: '', name: '', busy: false, err: '', forceKey: false, key: '' };

function viewAuth() {
  const isSignup = authForm.mode === 'signup';
  if (!hasApiKey() || authForm.forceKey) return viewKeySetup();
  const acct = rememberedAccount();
  if (acct && !cloud.uid) {
    return `
      <div class="authwrap">
        <div class="card" style="text-align:center">
          ${logoImg(64)}
          <h2 style="margin:14px 0 4px">Welcome back</h2>
          <p style="font-size:13.5px">Signed in on this device as <b>${esc(acct.email)}</b>.</p>
          <button class="btn primary big" style="width:100%" id="auth-continue">Continue</button>
          <button class="btn ghost" style="width:100%;margin-top:10px" id="auth-switch">Use a different account</button>
        </div>
      </div>`;
  }
  return `
    <div class="authwrap">
      <div class="card">
        <div style="text-align:center;margin-bottom:16px">
          ${logoImg(56)}
          <h2 style="margin:12px 0 2px">${isSignup ? 'Create your account' : 'Log in'}</h2>
          <p style="font-size:13px;margin:0">Your progress lives on Firebase, so every phone and laptop you use keeps the same record.</p>
        </div>
        <div class="tabs2">
          <button data-mode="login" class="${isSignup ? '' : 'on'}">Log in</button>
          <button data-mode="signup" class="${isSignup ? 'on' : ''}">Sign up</button>
        </div>
        ${isSignup ? `<label class="tiny" for="a-name">Name</label>
        <input class="inp" id="a-name" placeholder="Your name" autocomplete="name" value="${esc(authForm.name)}" style="margin:6px 0 12px" />` : ''}
        <label class="tiny" for="a-email">Email</label>
        <input class="inp" id="a-email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" value="${esc(authForm.email)}" style="margin:6px 0 12px" />
        <label class="tiny" for="a-pass">Password</label>
        <input class="inp" id="a-pass" type="password" autocomplete="${isSignup ? 'new-password' : 'current-password'}" placeholder="at least 6 characters" style="margin:6px 0 16px" />
        ${authForm.err ? `<div class="err-msg" id="a-err">${esc(authForm.err)}</div>
          ${/api key|referrer|Firebase denied/i.test(authForm.err) ? '<button class="btn ghost" style="margin-top:10px;width:100%" id="a-fixkey">Fix the Firebase key</button>' : ''}` : ''}
        <button class="btn primary big" style="width:100%;margin-top:8px" id="a-go" ${authForm.busy ? 'disabled' : ''}>${authForm.busy ? 'Working…' : isSignup ? 'Create account' : 'Log in'}</button>
        <p class="tiny" style="margin-top:14px;text-align:center;text-transform:none;letter-spacing:0">Once you log in, this device stays logged in — you will not be asked again.</p>
      </div>
    </div>`;
}

function viewKeySetup() {
  return `
    <div class="authwrap">
      <div class="card">
        <div style="text-align:center;margin-bottom:14px">
          ${logoImg(52)}
          <h2 style="margin:12px 0 2px">One-time setup</h2>
          <p style="font-size:13px;margin:0">Accounts need your Firebase project’s <b>Web API key</b>. Paste it once and this device remembers it — sign-up works straight away.</p>
        </div>
        <label class="tiny" for="k-key">Web API key</label>
        <input class="inp" id="k-key" placeholder="AIzaSy…" autocomplete="off" spellcheck="false" style="margin:6px 0 12px;font-family:var(--mono);font-size:13px" />
        ${authForm.err ? `<div class="err-msg">${esc(authForm.err)}</div>` : ''}
        <button class="btn primary big" style="width:100%" id="k-save">Save & continue</button>
        <div class="setup-help">
          <b>Where to find it (30 seconds)</b>
          <ol>
            <li>Open <span class="mono">console.firebase.google.com</span> → project <b>chemistry-d21ac</b></li>
            <li>Gear icon → <b>Project settings</b> → scroll to <b>Your apps</b> → <b>Web API Key</b></li>
            <li>Copy the value that starts with <span class="mono">AIza</span> and paste it above</li>
          </ol>
          <b>Then switch the two services on</b>
          <ol>
            <li><b>Authentication → Sign-in method → Email/Password → Enable</b></li>
            <li><b>Realtime Database → Rules</b> → paste:
              <pre class="codeblk">{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null &amp;&amp; auth.uid === $uid",
        ".write": "auth != null &amp;&amp; auth.uid === $uid"
      }
    }
  }
}</pre>
            </li>
          </ol>
          <p class="tiny" style="text-transform:none;letter-spacing:0;margin:8px 0 0">This key is public by design — it only names the project. Your data is protected by the rules above.</p>
        </div>
        <button class="btn ghost" style="width:100%;margin-top:12px" id="k-back">Back</button>
      </div>
    </div>`;
}

function wireKeySetup() {
  const save = document.getElementById('k-save');
  if (!save) return;
  const finish = () => {
    try {
      saveApiKey(document.getElementById('k-key').value);
      authForm.err = '';
      authForm.forceKey = false;
      authForm.key = '';
      toast('Key saved — you can sign up now.');
      render();
    } catch (e) {
      authForm.err = e.message; render();
    }
  };
  save.onclick = finish;
  document.getElementById('k-key').addEventListener('keydown', (e) => { if (e.key === 'Enter') finish(); });
  const back = document.getElementById('k-back');
  if (back) back.onclick = () => { authForm.err = ''; authForm.forceKey = false; go('home'); };
  const inp = document.getElementById('k-key');
  if (inp) setTimeout(() => inp.focus(), 60);
}

function wireAuth() {
  if (route.name !== 'auth') return;
  if (!hasApiKey()) return wireKeySetup();
  document.querySelectorAll('[data-mode]').forEach((b) => {
    b.onclick = () => { authForm.mode = b.dataset.mode; authForm.err = ''; render(); };
  });
  const cont = document.getElementById('auth-continue');
  if (cont) cont.onclick = async () => {
    cont.disabled = true;
    const ok = await restoreSession();
    if (ok) { const r = await pullProgress(); if (r) mergeAll(r); toast('Welcome back.'); go('home'); }
    else { forgetAccount(); render(); }
  };
  const sw = document.getElementById('auth-switch');
  if (sw) sw.onclick = () => { forgetAccount(); signOutLocal(); render(); };
  const fix = document.getElementById('a-fixkey');
  if (fix) fix.onclick = () => { authForm.forceKey = true; authForm.err = ''; render(); };
  const errEl = document.getElementById('a-err');
  if (errEl && errEl.scrollIntoView) setTimeout(() => errEl.scrollIntoView({ block: 'center', behavior: 'smooth' }), 40);
  const goBtn = document.getElementById('a-go');
  if (!goBtn) return;
  const submit = async () => {
    const email = (document.getElementById('a-email').value || '').trim();
    const pass = document.getElementById('a-pass').value || '';
    const nm = document.getElementById('a-name')?.value?.trim() || '';
    authForm.email = email; authForm.name = nm; authForm.err = '';
    if (!email || !pass) { authForm.err = 'Email and password are required.'; render(); return; }
    authForm.busy = true; render();
    try {
      if (authForm.mode === 'signup') await signUp(email, pass, nm);
      else await signIn(email, pass);
      authForm.busy = false;
      await detectDatabase();          // find the region this project really uses
      const remote = await pullProgress();
      if (remote) { mergeAll(remote); toast('Progress synced from your account.'); }
      else { await pushProgress(snapshotAll()); await pushProfile(); }
      render();
      go('home');
    } catch (e) {
      authForm.busy = false;
      authForm.err = friendlyAuthError(e);
      render();
    }
  };
  goBtn.onclick = submit;
  document.getElementById('a-pass').addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
}

function openAccountModal() {
  if (!cloud.uid) { go('auth'); return; }
  return openSignedInModal();
}

function openSignedInModal() {
  const st = cloud.status === 'live' ? 'Synced' : cloud.status === 'err' ? 'Sync error' : cloud.status === 'syncing' ? 'Syncing…' : 'Ready';
  showModal(`<h2 style="margin-bottom:4px">Your account</h2>
    <p style="font-size:13px;margin-bottom:14px">${esc(cloud.email || '')}</p>
    <div class="row" style="gap:8px;margin-bottom:14px">
      <span class="sync-dot ${cloud.status === 'live' ? 'live' : cloud.status === 'err' ? 'err' : ''}"></span>
      <span id="acct-status" style="font-size:13px;color:var(--muted)">${st}${cloud.lastSync ? ` · ${new Date(cloud.lastSync).toLocaleTimeString()}` : ''}</span>
    </div>
    ${cloud.error ? `<div class="err-msg" style="margin-bottom:12px">${esc(cloud.error)}</div>
      <div class="tiny" style="text-transform:none;letter-spacing:0;margin:-4px 0 12px;line-height:1.6">
        This only affects syncing between devices. Everything you do on this device is saved either way.
      </div>` : ''}
    ${cloud.host ? `<p class="tiny" style="text-transform:none;letter-spacing:0;margin:-6px 0 12px">Database in use: <span class="mono">${esc(String(cloud.host).replace('https://', ''))}</span></p>` : ''}
    <button class="btn primary" style="width:100%" id="acct-sync">Sync now</button>
    <button class="btn" style="width:100%;margin-top:8px" id="acct-check">Run setup check</button>
    <div id="acct-report" style="margin-top:10px"></div>
    <button class="btn ghost" style="width:100%;margin-top:8px" id="acct-out">Log out of this device</button>
    <button class="btn ghost" style="width:100%;margin-top:8px" id="acct-key">Account / API key setup</button>
    <button class="btn ghost" style="width:100%;margin-top:8px" id="acct-close">Close</button>`);
  document.getElementById('acct-close').onclick = closeModal;
  document.getElementById('acct-sync').onclick = async () => {
    // keep the panel open and update it in place — closing it and re-rendering
    // threw the student out of whatever they were doing
    const head = document.getElementById('acct-status');
    if (head) head.textContent = 'Syncing…';
    const okPush = await pushProgress(snapshotAll());
    const remote = await pullProgress();
    if (remote) mergeAll(remote);
    paintAccountDot();
    if (head) {
      head.textContent = okPush
        ? `Synced${cloud.lastSync ? ` · ${new Date(cloud.lastSync).toLocaleTimeString()}` : ''}`
        : (cloud.error || 'Could not reach Firebase.');
    }
    toast(okPush ? 'Synced.' : cloud.error || 'Could not reach Firebase.');
  };
  const keyBtn = document.getElementById('acct-key');
  if (keyBtn) keyBtn.onclick = () => { closeModal(); go('auth'); };
  const chk = document.getElementById('acct-check');
  if (chk) chk.onclick = async () => {
    const host = document.getElementById('acct-report');
    if (host) host.innerHTML = '<div class="tiny" style="text-transform:none;letter-spacing:0">Checking…</div>';
    const r = await runSelfCheck();
    const pill = (ok, label) => `<span class="chip ${ok ? 'good' : 'bad'}" style="margin-right:6px">${ok ? '\u2713' : '\u2717'} ${label}</span>`;
    if (host) host.innerHTML = `<div style="line-height:2">${pill(r.key, 'API key')}${pill(r.auth, 'Sign-in')}${pill(r.database, 'Database')}</div>
      <div style="font-size:12.5px;margin-top:6px;color:var(--muted)">${esc(r.message)}</div>
      ${r.database ? '' : '<div style="font-size:12.5px;margin-top:6px;color:var(--muted)">Sign-in worked and the database did not. That is a Firebase console setting, not a password problem \u2014 the app already tried every database region.</div>'}`;
  };
  document.getElementById('acct-out').onclick = () => {
    signOutLocal();
    forgetAccount();
    closeModal();
    toast('Logged out of this device.');
    render();
  };
}


/* ================================================================
 * Board papers and Path to 100
 * ================================================================
 * One engine, five papers. Each paper keeps its own sitting history, its own
 * timer and its own mark ledger, and the result screen produces the only list
 * that matters: every mark dropped, with the topic that dropped it.
 */
const BOARD_SUBJECT_OF = { board: 'chem', path: 'chem', exam: 'chem' };
const boardSubjectId = () => BOARD_SUBJECT_OF[route.name] || route.subject || 'chem';

/** the live bank + store + accent for whichever paper we are in */
function boardContext(id) {
  if (id === 'chem') {
    return { id: 'chem', name: 'Chemistry', accent: '#7c5cff', questions: BANK, records: state.q, store: null, units: UNITS };
  }
  const s = descriptor(id);
  if (!s) return null;
  return { id, name: s.name, accent: s.accent, questions: s.questions, records: s.store.state.q, store: s.store, units: s.units };
}

const BOARD_RUN = { run: null };

function boardView() {
  const id = boardSubjectId();
  const ctx = boardContext(id);
  if (!ctx) return '<p>Unknown paper.</p>';
  const run = BOARD_RUN.run;
  if (run && run.open && run.subject === id) {
    if (run.submitted) return examResultHtml(run.paper, run.score, { accent: ctx.accent, subject: id });
    return examRunHtml(run, { accent: ctx.accent });
  }
  return examSetupHtml(id, ctx);
}

function boardStart(mode) {
  const id = boardSubjectId();
  const ctx = boardContext(id);
  if (!ctx) return;
  const seed = Math.floor(Math.random() * 2 ** 31);
  let paper = buildExam(id, { seed, bank: ctx.questions, records: ctx.records });
  if (!paper) { toast('No blueprint for this paper yet'); return; }
  if (mode === 'half') {
    // half paper: the first two sections, and half the clock
    const keep = new Set(paper.sections.slice(0, 2).map((s) => s.key));
    paper = { ...paper, slots: paper.slots.filter((s) => keep.has(s.section)), sections: paper.sections.slice(0, 2) };
    paper.total = paper.slots.reduce((a, s) => a + s.marks, 0);
    paper.minutes = Math.round(paper.minutes / 2);
    paper.name = `${paper.name} · half paper`;
  }
  const run = createRunner();
  run.subject = id;
  run.paper = paper;
  run.timed = mode !== 'untimed';
  run.endsAt = Date.now() + paper.minutes * 60 * 1000;
  run.open = true;
  BOARD_RUN.run = run;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (run.timed) startBoardClock();
}

function startBoardClock() {
  if (BOARD_RUN.timer) clearInterval(BOARD_RUN.timer);
  BOARD_RUN.timer = setInterval(() => {
    const run = BOARD_RUN.run;
    if (!run || !run.open || run.submitted) { clearInterval(BOARD_RUN.timer); BOARD_RUN.timer = null; return; }
    const el = document.getElementById('board-clock');
    const left = (run.endsAt - Date.now()) / 1000;
    if (el) {
      el.textContent = clockText(left);
      el.classList.toggle('warn', left <= 900 && left > 300);
      el.classList.toggle('bad', left <= 300);
    }
    if (left <= 0) { clearInterval(BOARD_RUN.timer); BOARD_RUN.timer = null; boardSubmit(true); }
  }, 1000);
}

function clockText(secs) {
  const s2 = Math.max(0, Math.round(secs));
  const p = (n) => String(n).padStart(2, '0');
  return `${Math.floor(s2 / 3600)}:${p(Math.floor((s2 % 3600) / 60))}:${p(s2 % 60)}`;
}

function boardPaint() {
  const run = BOARD_RUN.run;
  const ctx = boardContext(run.subject);
  if (!ctx) return;
  const slot = run.paper.slots[run.i];
  const zone = document.getElementById('board-zone');
  if (!zone || !slot) return;
  const prev = run.answers[slot.n];
  zone.innerHTML = examZoneHtml({ ...slot, q: currentQuestion(run, slot) }, prev);
  const inp = zone.querySelector('#board-in');
  if (inp) {
    inp.oninput = () => { run.answers[slot.n] = inp.value; };
    inp.focus();
  }
  zone.querySelectorAll('.opt').forEach((b) => {
    b.onclick = () => {
      zone.querySelectorAll('.opt').forEach((x) => x.classList.remove('sel'));
      b.classList.add('sel');
      run.answers[slot.n] = Number(b.dataset.i);
    };
  });
  // internal choice: switching to the alternative clears the answer, because the
  // answer belonged to the other question
  document.querySelectorAll('[data-either]').forEach((b) => {
    b.onclick = () => {
      const wantAlt = b.dataset.either === '1';
      const hasAlt = run.alt.has(slot.n);
      if (wantAlt === hasAlt) return;
      if (wantAlt) run.alt.add(slot.n); else run.alt.delete(slot.n);
      delete run.answers[slot.n];
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });
  const flag = document.getElementById('board-flag');
  if (flag) flag.onclick = () => {
    if (run.flagged.has(slot.n)) run.flagged.delete(slot.n); else run.flagged.add(slot.n);
    render();
  };
}

function wireBoard() {
  const run = BOARD_RUN.run;
  const id = boardSubjectId();
  // setup screen buttons
  document.querySelectorAll('[data-board]').forEach((b) => {
    b.onclick = () => {
      if (b.dataset.board === 'again') { BOARD_RUN.run = null; boardStart('timed'); return; }
      boardStart(b.dataset.board);
    };
  });
  if (!run || run.subject !== id || !run.open) return;
  if (run.submitted) {
    const drill = document.getElementById('board-drill');
    if (drill) drill.onclick = () => {
      const ids = (run.score.losses || []).map((l) => l.q.id).filter(Boolean);
      if (!ids.length) return;
      if (run.subject === 'chem') { beginRun(ids, { title: 'Board paper · every dropped mark' }); return; }
      const s = descriptor(run.subject);
      if (s) subBeginRun(s, ids, { title: `${s.name} · every dropped mark`, unit: null });
    };
    return;
  }
  boardPaint();
  const go2 = (idx) => { run.i = idx; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const prev = document.getElementById('board-prev');
  if (prev) prev.onclick = () => go2(Math.max(0, run.i - 1));
  const next = document.getElementById('board-next');
  if (next) next.onclick = () => {
    if (run.i >= run.paper.slots.length - 1) { boardSubmit(false); return; }
    go2(run.i + 1);
  };
  const sub = document.getElementById('board-submit');
  if (sub) sub.onclick = () => boardSubmit(false);
  const quit = document.getElementById('board-quit');
  if (quit) quit.onclick = () => {
    if (confirm('Abandon this paper? Nothing is scored.')) {
      if (BOARD_RUN.timer) clearInterval(BOARD_RUN.timer);
      BOARD_RUN.timer = null;
      BOARD_RUN.run = null;
      render();
    }
  };
  document.querySelectorAll('[data-goto]').forEach((b) => {
    b.onclick = () => go2(Number(b.dataset.goto));
  });
}

function boardSubmit(auto) {
  const run = BOARD_RUN.run;
  if (!run || run.submitted) return;
  if (!auto) {
    const answered = Object.keys(run.answers).filter((k) => run.answers[k] !== '' && run.answers[k] != null).length;
    if (answered < run.paper.slots.length && !confirm(`You have answered ${answered} of ${run.paper.slots.length}. Submit anyway?`)) return;
  }
  if (BOARD_RUN.timer) clearInterval(BOARD_RUN.timer);
  BOARD_RUN.timer = null;
  const ctx = boardContext(run.subject);
  const review = run.paper.slots.map((slot) => {
    const value = run.answers[slot.n];
    const empty = value === undefined || value === '' || value == null;
    const asked = currentQuestion(run, slot);
    const res = empty ? { ok: false, partial: false, note: 'left blank' } : gradeFor(asked, value);
    return { n: slot.n, ok: res.ok, partial: res.partial, note: res.note, value, q: asked };
  });
  run.review = review;
  run.score = scoreExam(run.paper, review);
  run.submitted = true;
  // the ledger: a dropped mark is a missed question, recorded against its own id
  for (const r of review) {
    const slot = run.paper.slots.find((s) => s.n === r.n);
    if (!slot) continue;
    const asked = r.q || slot.q;            // the alternative, if that is what was sat
    if (run.subject === 'chem') record(asked.id, r.ok, r.partial);
    else {
      const s = descriptor(run.subject);
      if (s) s.store.record(asked.id, r.ok, r.partial, asked);
    }
  }
  // finishing a full paper is the single biggest thing a student can do here
  if (run.score.perfect) awardCleanPaper(run.subject);
  awardSession({ subject: run.subject, kind: 'board' });
  refreshBadges();
  const weakest = run.score.sections.slice().sort((a, b) => (a.got / (a.max || 1)) - (b.got / (b.max || 1)))[0];
  logSitting(run.subject, {
    at: Date.now(),
    got: Math.round(run.score.got * 2) / 2,
    max: run.score.max,
    pct: Math.round(run.score.pct * 100) / 100, // 0–1, the same units as every other percentage here
    losses: run.score.losses.length,
    timed: !!run.timed,
    weakest: weakest ? weakest.title : '',
    seed: run.paper.seed,
  });
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** the same graders the practice screens use */
function gradeFor(q, value) {
  if (!q) return { ok: false, partial: false };
  if (q.type === 'mcq') return grade(q, value);
  if (q.type === 'numeric') return grade(q, value);
  if (q.subject && q.subject !== 'chem') {
    const exprQuestion = q.expr || (q.subject === 'math' && !q.sciAnswer && looksLikeExpr(q.a));
    return exprQuestion ? gradeMath(q, value) : gradeScience(q, value);
  }
  return grade(q, value);
}

/* ---------------- Path to 100 ---------------- */
function pathView() {
  const id = boardSubjectId();
  const ctx = boardContext(id);
  if (!ctx) return '<p>Unknown paper.</p>';
  return pathTo100Html(id, {
    name: ctx.name,
    accent: ctx.accent,
    units: ctx.units,
    questions: ctx.questions,
    records: ctx.records,
    store: ctx.store,
    history: examHistory(id),
  });
}

function wirePath() {
  document.querySelectorAll('[data-board-link]').forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.boardLink;
      route.subject = id;
      go(id === 'chem' ? 'board' : `${id}-board`);
    };
  });
  document.querySelectorAll('[data-gap]').forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.gap;
      const ctx = boardContext(id);
      if (!ctx) return;
      const unit = b.dataset.unit || null;
      const pool = unit ? ctx.questions.filter((q) => q.unit === unit) : ctx.questions;
      const ids = gapQuestions(pool, ctx.records, 12).map((q) => q.id);
      if (!ids.length) { toast('Nothing left in this gap — every question here is proven.'); return; }
      if (id === 'chem') { beginRun(ids, { title: 'Path to 100 · the live risks' }); return; }
      const s = descriptor(id);
      if (s) subBeginRun(s, ids, { title: `${s.name} · closing the gap`, unit });
    };
  });
}

/* ---------------------------------------------------------------- the grind */
/** the strip is a live scoreboard: it must move when XP does */
function repaintGrindHud() {
  const strip = document.querySelector('.grind-strip');
  if (!strip) return;
  strip.innerHTML = grindHudHtml();
}


function wireGrind() {
  const reset = document.getElementById('grind-reset');
  if (reset) reset.onclick = () => {
    if (!confirm('Reset XP, ranks, streaks and medals? Your practice progress and mistakes are kept.')) return;
    resetGrind();
    toast('The grind is reset. Progress and mistakes are untouched.');
    render();
  };
}

/** a floating "+12 XP" where the eye already is, plus a rank-up banner */
function paintGrindPop(payload) {
  if (!payload) return;
  const host = document.querySelector('.qwrap') || document.getElementById('view');
  if (!host) return;
  const pop = document.createElement('div');
  pop.className = 'xp-pop';
  pop.innerHTML = `+${payload.gains} XP${payload.combo > 1 ? `<span class="xp-combo">x${payload.combo}</span>` : ''}`;
  host.appendChild(pop);
  setTimeout(() => pop.remove(), 1200);
  if (payload.rankedUp) {
    toast(`${payload.rank.emoji} Rank up — ${payload.rank.name}!`, 2600);
  } else if (payload.mission) {
    toast(`🎯 Mission complete: ${payload.mission.text} (+${payload.mission.xp} XP)`, 2600);
  }
}

/* ---------------------------------------------------------------- global wiring */
function wireChrome() {
  const t = document.getElementById('theme-toggle');
  if (t) t.onclick = () => {
    const next = toggleTheme();
    toast(next === 'dark' ? 'Dark mode on 🌙' : 'Light mode on ☀️', 1300);
    render();
  };
  const a = document.getElementById('acct-btn');
  if (a) a.onclick = openAccountModal;
}

/* ---------------------------------------------------------------- start */
initUi();
mountWatermark();
wireScreenshotGuard();
wireDrillDelegation();
render();
wireChrome();
bootCloud();
