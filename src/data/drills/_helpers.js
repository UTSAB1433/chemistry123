// Shared helpers for the question-format library.
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const R = (min, max, dp = 0) => { const v = min + Math.random() * (max - min); return dp ? Number(v.toFixed(dp)) : Math.round(v); };
export const nice = (min, max, step = 1) => Number((min + Math.floor(Math.random() * (Math.floor((max - min) / step) + 1)) * step).toFixed(2));
export const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sup = (n) => String(n).split('').map((c) => SUP[c] || c).join('');
export function sci(v, dp = 2) {
  if (!isFinite(v) || v === 0) return '0';
  const exp = Math.floor(Math.log10(Math.abs(v)));
  if (exp >= -2 && exp <= 3) return String(Number(v.toFixed(dp + Math.max(0, -exp))));
  const mant = v / Math.pow(10, exp);
  return `${Number(mant.toFixed(dp))} × 10${sup(exp)}`;
}

/** numeric template: tolerance defaults to 2 % */
export const num = (fmt, qOrFn, a, steps, unit = '', tol) => () => {
  // two call styles:
  //   num('direct', q, a, steps, unit, tol)          — fixed text
  //   num('direct', () => ({ q, a, steps, ... }))    — drawn per question
  if (typeof qOrFn === 'function') {
    const r = qOrFn();
    return { fmt, unit: r.unit ?? '', tol: r.tol, ...r };
  }
  return { fmt, q: qOrFn, a, unit, steps, tol: tol !== undefined ? tol : Math.abs(a) * 0.02 };
};

/**
 * Wrap a generator so a rare bad random draw can never break a run: if the
 * draw throws or produces nothing usable, redraw from the same template (or
 * from the formula's first template) up to 12 times.
 */
export function safe(tpl, fallbackTpl) {
  const fn = () => {
    for (let attempt = 0; attempt < 12; attempt += 1) {
      try {
        const r = tpl();
        if (r && r.q && r.a !== undefined && (typeof r.a !== 'number' || Number.isFinite(r.a))) return r;
      } catch { /* redraw */ }
      if (fallbackTpl) {
        try {
          const r = fallbackTpl();
          if (r && r.q && r.a !== undefined && (typeof r.a !== 'number' || Number.isFinite(r.a))) return r;
        } catch { /* keep trying */ }
      }
    }
    return null;
  };
  return fn;
}

/** text template with a loose matcher */
export const txt = (fmt, q, a, steps, match) => () => ({
  fmt, q, a, steps, unit: '',
  check: (v) => match.test(String(v)),
});

/** A template backed by a table of cases; each row is one instance. */
export const table = (fmt, rows, render) => () => ({ fmt, ...render(pick(rows)) });

/** a comparison template: answer is an ORDERED chain of the listed items */
export const order = (fmt, q, items, why) => () => ({
  fmt, q, a: items.join(' > '), steps: [why, `Answer: ${items.join(' > ')}`], unit: '',
  check: (v) => {
    const t = String(v).toLowerCase().replace(/[\s>–\-—,;]/g, '');
    const want = items.map((x) => x.toLowerCase().replace(/[\s>–\-—,;]/g, ''));
    let at = -1;
    return want.every((w) => { const i = t.indexOf(w, at + 1); if (i < 0) return false; at = i; return true; });
  },
});

/** a pick-a-word template from a table, where several words are valid spellings */
export const choice = (fmt, q, rows, why) => () => {
  const r = pick(rows);
  return { fmt, q: typeof q === 'function' ? q(r) : q, a: r.p ?? r.a ?? r.v, steps: [why ? why(r) : r.why].filter(Boolean), unit: '', check: (v) => (r.re || new RegExp(String(r.a ?? r.p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')).test(String(v)) };
};
