// ============ theme, watermark and screenshot-shield state ============
const LS_THEME = 'chem100.theme';       // 'light' | 'dark' | 'system'
const LS_WM = 'chem100.watermark';      // 'on' | 'off'
const LS_SHIELD = 'chem100.shield';     // 'on' | 'off'
// The shield only blurs the words while the page is hidden. It used to be
// triggered by any scrolling change in focus (tab bar taps, the Android
// app-switcher thumbnail) and by the end of typing, which made the question
// itself vanish mid-answer — so the "weird fade / the question disappeared"
// reports. It is now strictly: page hidden => blurred, page visible => sharp.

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
  // The mark is permanent: it identifies who made the material, and an app that
  // lets a student switch its own credit off is not worth much. Older builds
  // stored a preference — forget it.
  ui.watermark = true;
  set(LS_WM, 'on');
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

/** Kept for compatibility: the mark can no longer be switched off. */
export function toggleWatermark() {
  ui.watermark = true;
  set(LS_WM, 'on');
  paint();
  return true;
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

/**
 * True while a question the student is answering is on screen — including a
 * practice drill, which keeps its question in `#drill-card` rather than in the
 * `#qhost` question view. (Drills were falling outside the guard.)
 */
export function questionOnScreen() {
  if (typeof document === 'undefined') return false;
  const host = document.querySelector(
    '#qhost .qtext, #gq .qtext, #drill-card .qtext, .drill-card .qtext, #drill-in, [data-drill-question]'
  );
  if (!host) return false;
  if (host.closest('[hidden]')) return false;
  if (typeof host.checkVisibility === 'function') return host.checkVisibility();
  return host.offsetParent !== null || host.getClientRects().length > 0;
}

export function wireScreenshotGuard() {
  if (shieldWired) return;
  shieldWired = true;

  let note = null;
  const ensureNote = () => {
    if (note) return;
    note = document.createElement('div');
    note.className = 'shield-note';
    note.innerHTML = '<div><span style="font-size:12px;letter-spacing:.3em;text-transform:uppercase;opacity:.75">PaperChase</span>'
      + '<div style="margin-top:8px">The question is hidden while the app is in the background</div>'
      + '<div style="margin-top:8px;font-size:12.5px;letter-spacing:.06em;opacity:.75">Come back to the page and it returns</div>'
      + '<button type="button" id="shield-clear" style="margin-top:14px;background:rgba(255,255,255,.14);border:0;color:inherit;font:inherit;font-size:12.5px;padding:8px 16px;border-radius:8px;cursor:pointer">Show the question</button></div>';
    // an explicit way out: if any browser quirk leaves the shield up, one tap
    // brings the question back instead of stranding the student
    const btn = note.querySelector('#shield-clear');
    if (btn) btn.onclick = (e) => { e.stopPropagation(); release(0); };
    document.body.appendChild(note);
  };
  const clearNote = () => { if (note) { note.remove(); note = null; } };

  /* IMPORTANT: while the page is hidden the shield is HELD, not released on a
     timer. A screenshot taken from the recents/app-switcher would otherwise be
     taken after the blur had already timed out — which is exactly how the
     phone screenshots in this session got through. */
  /* Only the OS leaving the page blurs the question. Everything else (a capture
     key, print, long-press) blurs for a fraction of a second and comes straight
     back — never at the cost of the student's reading position. */
  const trip = (ms = 900) => {
    if (!ui.shield) return;
    if (!questionOnScreen()) return;          // nothing to protect — stay out of the way
    if (document.hidden) { hold(); return; }  // hidden: hold it, do not time it out
    document.documentElement.classList.add('shield-hit');
    ensureNote();
    clearTimeout(trip._t);
    trip._t = setTimeout(() => {
      document.documentElement.classList.remove('shield-hit');
      if (!document.hidden) clearNote();
    }, ms);
  };
  ui.trip = trip;

  /* a capture shortcut: a quick blur with NO note over the question, because the
     shortcut may well be something harmless and the student is still reading */
  const flash = (ms = 900) => {
    if (!ui.shield || document.hidden || !questionOnScreen()) return;
    const html = document.documentElement;
    html.classList.add('shield-hit');
    clearTimeout(flash._t);
    flash._t = setTimeout(() => {
      if (!document.hidden) html.classList.remove('shield-hit');
    }, ms);
  };
  ui.flash = flash;

  /* The shield is a convenience, never a lock. Every hold is capped: if the
     browser never tells us the page came back (iOS/Android app switchers drop
     pageshow and visibilitychange surprisingly often), the question must still
     come back on its own, or the student is stuck on a blurred question with a
     dead Check button. */
  let heldAt = 0;
  const MAX_HOLD = 12000;     // absolute ceiling on a hidden hold

  const unshield = () => {
    document.documentElement.classList.remove('shield-hit');
    document.documentElement.classList.remove('shield-hidden');
    clearNote();
  };

  const hold = () => {
    if (!ui.shield || !questionOnScreen()) return;
    heldAt = Date.now();
    document.documentElement.classList.add('shield-hidden');
    document.documentElement.classList.add('shield-hit');
    ensureNote();
    clearTimeout(trip._t);
    // a hold trims itself down to the soft flash if no release ever arrives
    clearTimeout(hold._t);
    hold._t = setTimeout(() => {
      document.documentElement.classList.remove('shield-hidden');
      release(600);
    }, MAX_HOLD);
  };

  const release = (ms = 1200) => {
    clearTimeout(hold._t);
    void heldAt;
    document.documentElement.classList.remove('shield-hidden');
    if (!ui.shield || !questionOnScreen()) { unshield(); return; }
    // Coming back from the background used to stay blurred for 2.5s, which is
    // longer than it takes to want to answer. Keep the beat short and make the
    // note dismissable, so nothing can trap the student behind a blur.
    document.documentElement.classList.remove('shield-hit');
    clearNote();
    if (ms <= 0) return;
    ensureNote();
    trip._t = setTimeout(() => { if (!document.hidden) unshield(); }, ms);
  };
  ui.holdShield = hold;
  ui.releaseShield = release;

  // keyboard screenshot shortcuts + save/print
  document.addEventListener('keydown', (e) => {
    const k = (e.key || '').toLowerCase();
    const meta = e.metaKey || e.ctrlKey;
    if (meta && (k === 'p' || k === 's')) { e.preventDefault(); flash(900); }
    // macOS: cmd+shift+3 / 4 / 5
    if (e.metaKey && e.shiftKey && ['3', '4', '5'].includes(e.key)) flash(1100);
    // windows snipping tool: win+shift+s arrives without a key we can see, so
    // the blur-on-hidden handler below catches it
    if (e.key === 'PrintScreen') { e.preventDefault(); flash(1100); }
  }, true);

  // PrintScreen often only fires keyup on Windows
  document.addEventListener('keyup', (e) => {
    if (e.key === 'PrintScreen') flash(1100);
  }, true);

  // mobile + desktop: the instant the page is hidden (app switcher, snipping
  // overlay, screen-recording picker) black the question out.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) hold(); else release(700);
  });
  /* A window blur happens when a tab strip, a permission sheet or the phone's
     own toolbar takes over — blurring the question for those is what made it
     feel like the question randomly faded out. Only the page going HIDDEN is
     treated as "someone may be capturing". */
  window.addEventListener('blur', () => { if (document.hidden) hold(); });
  /* The mobile app switcher fires pagehide first on some Androids, so it holds
     the blur. But `hold` used to be honoured for a full MAX_HOLD (12 s) even
     when the page came straight back, and a restored page does not always fire
     pageshow — so the student returned to a blurred, unanswerable question.
     A pagehide is only ever a hint: it is held briefly and always released. */
  window.addEventListener('pagehide', () => {
    hold();
    clearTimeout(window.__phRelease);
    window.__phRelease = setTimeout(() => { if (!document.hidden) release(600); }, 900);
  });
  // last line of defence: a fresh interaction always clears the shield
  window.addEventListener('focus', () => release(400));
  // coming back from the background: never reveal a question in the same frame
  window.addEventListener('pageshow', (e) => { if (!e.persisted) release(700); });
  window.addEventListener('beforeprint', (e) => { if (questionOnScreen()) { e.preventDefault(); flash(1400); } });

  // right-click / long-press copy on the question text
  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest && e.target.closest('.qtext, .opts, .qmeta, #qhost')) {
      e.preventDefault();
    }
  });
  // long-press "copy text" / select on a question
  document.addEventListener('selectstart', (e) => {
    if (e.target.closest && e.target.closest('.qtext') && questionOnScreen()) e.preventDefault();
  });
  document.addEventListener('copy', (e) => {
    const sel = String(window.getSelection && window.getSelection());
    if (sel && sel.length > 40 && questionOnScreen()) e.preventDefault();
  });
}
