// ============ theme, watermark and screenshot-shield state ============
const LS_THEME = 'chem100.theme';       // 'light' | 'dark' | 'system'
const LS_WM = 'chem100.watermark';      // 'on' | 'off'
const LS_SHIELD = 'chem100.shield';     // 'on' | 'off'

function get(k, dflt) {
  try { return window.localStorage.getItem(k) || dflt; } catch { return dflt; }
}
function set(k, v) {
  try { window.localStorage.setItem(k, v); } catch { /* ignore */ }
}

export const ui = {
  theme: 'light',        // what is actually painted: light | dark
  themePref: 'light',    // what the user picked: light | dark | system
  watermark: true,
  shield: true,
  onChange: null,
};

const mql = (typeof window !== 'undefined' && window.matchMedia)
  ? window.matchMedia('(prefers-color-scheme: dark)')
  : null;

function resolve(pref) {
  if (pref === 'system') return mql && mql.matches ? 'dark' : 'light';
  return pref === 'dark' ? 'dark' : 'light';
}

function paint() {
  const html = document.documentElement;
  html.setAttribute('data-theme', ui.theme);
  html.setAttribute('data-wm', ui.watermark ? 'on' : 'off');
  html.setAttribute('data-shield', ui.shield ? '1' : '0');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', ui.theme === 'dark' ? '#05070d' : '#ffffff');
  if (typeof ui.onChange === 'function') ui.onChange(ui);
}

export function initUi() {
  const savedPref = get(LS_THEME, null);
  // White is the house default; dark mode is opt-in and remembered.
  ui.themePref = savedPref || 'light';
  ui.theme = resolve(ui.themePref);
  ui.watermark = get(LS_WM, 'on') !== 'off';
  ui.shield = get(LS_SHIELD, 'on') !== 'off';
  paint();
  if (mql && mql.addEventListener) {
    mql.addEventListener('change', () => {
      if (ui.themePref === 'system') { ui.theme = resolve('system'); paint(); }
    });
  }
  return ui;
}

export function setTheme(pref) {
  ui.themePref = pref;
  ui.theme = resolve(pref);
  set(LS_THEME, pref);
  paint();
  return ui.theme;
}

/** Flip between the two themes the user can actually see. */
export function toggleTheme() {
  const next = ui.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
}

export function toggleWatermark() {
  ui.watermark = !ui.watermark;
  set(LS_WM, ui.watermark ? 'on' : 'off');
  paint();
  return ui.watermark;
}

export function setShield(on) {
  ui.shield = Boolean(on);
  set(LS_SHIELD, ui.shield ? 'on' : 'off');
  paint();
  return ui.shield;
}

/* ---------------------------------------------------------------- screenshot guard */
/**
 * The guard only arms itself while an actual question is on screen. Anywhere
 * else — home, practice lists, the formula sheet, results — screenshots, print
 * and right-click all work normally, because there is nothing private to
 * protect and blocking them there is just annoying.
 *
 * While a question IS on screen we do three things at once:
 *   1. the moment the tab loses focus, is hidden, or a capture key is pressed,
 *      the question blacks out before the capture lands;
 *   2. the AllChemist watermark is layered OVER the question text (see #wm in
 *      styles.css), so any image that does get taken is branded and traceable;
 *   3. the question text cannot be selected, dragged, copied or printed.
 * No browser page can silently veto the OS screenshot key — that is a platform
 * guarantee, not a bug here — so this is the strongest honest deterrent.
 */
let shieldWired = false;

/** True only when a question the student is answering is actually on screen. */
export function questionOnScreen() {
  if (typeof document === 'undefined') return false;
  const host = document.querySelector('#qhost .qtext, #gq .qtext');
  return Boolean(host && host.offsetParent !== null);
}

export function wireScreenshotGuard() {
  if (shieldWired) return;
  shieldWired = true;

  let note = null;
  const trip = (ms = 900) => {
    if (!ui.shield) return;
    if (!questionOnScreen()) return;          // nothing to protect — stay out of the way
    document.documentElement.classList.add('shield-hit');
    if (!note) {
      note = document.createElement('div');
      note.className = 'shield-note';
      note.textContent = 'Screen capture is off while a question is on screen — AllChemist';
      document.body.appendChild(note);
    }
    clearTimeout(trip._t);
    trip._t = setTimeout(() => {
      document.documentElement.classList.remove('shield-hit');
      if (note) { note.remove(); note = null; }
    }, ms);
  };
  ui.trip = trip;

  // keyboard screenshot shortcuts + save/print
  document.addEventListener('keydown', (e) => {
    const k = (e.key || '').toLowerCase();
    const meta = e.metaKey || e.ctrlKey;
    if (meta && (k === 'p' || k === 's')) { e.preventDefault(); trip(1400); }
    // macOS: cmd+shift+3 / 4 / 5
    if (e.metaKey && e.shiftKey && ['3', '4', '5'].includes(e.key)) trip(1600);
    // windows snipping tool: win+shift+s arrives without a key we can see, so
    // the blur-on-hidden handler below catches it
    if (e.key === 'PrintScreen') { e.preventDefault(); trip(1600); }
  }, true);

  // PrintScreen often only fires keyup on Windows
  document.addEventListener('keyup', (e) => {
    if (e.key === 'PrintScreen') trip(1600);
  }, true);

  // mobile + desktop: the instant the page is hidden (app switcher, snipping
  // overlay, screen-recording picker) black the question out.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) trip(2500);
  });
  window.addEventListener('blur', () => trip(1200));
  window.addEventListener('beforeprint', (e) => { if (questionOnScreen()) { e.preventDefault(); trip(2000); } });

  // right-click / long-press copy on the question text
  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest && e.target.closest('.qtext, .opts, .qmeta, #qhost')) {
      e.preventDefault();
      trip(700);
    }
  });
  document.addEventListener('copy', (e) => {
    const sel = String(window.getSelection && window.getSelection());
    if (sel && sel.length > 40 && questionOnScreen()) e.preventDefault();
  });
}
