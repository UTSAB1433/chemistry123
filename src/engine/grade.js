// ============ answer checking: MCQ / numeric / estimated-answer text ============
import { BY_ID } from '../data/bank.js';

export const norm = (s) =>
  String(s ?? '')
    .toLowerCase()
    .replace(/[\u2080-\u2089]/g, (d) => String(d.charCodeAt(0) - 0x2080))
    .replace(/[\u2070\u00b9\u00b2\u00b3\u2074-\u2079]/g, (d) => {
      const sup = '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079';
      return String(sup.indexOf(d));
    })
    .replace(/ce{([^}]*)}/g, '$1')
    .replace(/ce\(([^)]*)\)/g, '$1')
    .replace(/ce\{([^}]*)\}/g, '$1')
    .replace(/\\ce/g, '')
    .replace(/\$/g, '')
    .replace(/[\\{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/* ---------------- numeric ---------------- */
const SUP = '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079';
const mapSup = (c) => (c === '\u207b' ? '-' : c === '\u207a' ? '+' : String(SUP.indexOf(c)));

function cleanNumeric(raw) {
  return String(raw)
    .replace(/[\u2212\u2013\u2014]/g, '-')
    .replace(/[\u00d7\u22c5*]/g, 'x')
    .replace(/(?:\^|10)([\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079\u207b\u207a]+)/g,
      (m, sup) => ((m[0] === '^' ? '^' : '10^') + sup.split('').map(mapSup).join('')))
    .replace(/[,\s]/g, '')
    .replace(/×/g, 'x');
}

function tryParse(s) {
  if (!s) return null;
  let m = s.match(/^[-+]?(\d*\.?\d+)(?:x10\^?([-+]?\d+)|e([-+]?\d+))$/i);
  if (m) {
    const base = parseFloat((s[0] === '-' ? '-' : '') + m[1]);
    const exp = parseInt(m[2] ?? m[3], 10);
    return base * Math.pow(10, exp);
  }
  if (/^[-+]?\d*\.?\d+$/.test(s)) return parseFloat(s);
  m = s.match(/^([-+]?\d*\.?\d+)\/(\d*\.?\d+)$/);
  if (m) return parseFloat(m[1]) / parseFloat(m[2]);
  m = s.match(/^([-+]?\d*\.?\d+)(x10\^?[-+]?\d+|e[-+]?\d+)?[a-z%\u00b0\u00b2\u00b3/]*$/i);
  if (m) {
    const base = parseFloat(m[1]);
    const tail = m[2];
    if (!tail) return base;
    const tt = tail.replace(/^e/i, 'x10^').replace(/^x10\^?/i, 'x10^');
    const e = tt.match(/x10\^(-?\d+)$/);
    if (e) return base * Math.pow(10, parseInt(e[1], 10));
    return base;
  }
  return null;
}

function parseNumber(raw) {
  if (raw == null) return null;
  const cleaned = cleanNumeric(raw).trim();
  if (!cleaned) return null;
  const direct = tryParse(cleaned);
  if (direct !== null && isFinite(direct)) return direct;
  // fall back to the first numeric-looking chunk (handles "≈ 0.246 atm (calc)")
  const chunk = cleaned.match(/[-+]?\d*\.?\d+(?:x10\^?[-+]?\d+|e[-+]?\d+)?/i);
  if (chunk) {
    const v = tryParse(chunk[0]);
    if (v !== null && isFinite(v)) return v;
  }
  return null;
}

export function checkNumeric(q, raw) {
  const val = parseNumber(raw);
  if (val === null) return { ok: false, partial: false, note: 'Could not read a number.' };
  const target = q.a;
  const tol = Math.abs(target) * (q.tol ?? 0.05);
  const ok = Math.abs(val - target) <= Math.max(tol, 1e-9);
  const close = Math.abs(val - target) <= Math.max(tol * 3, Math.abs(target) * 0.15);
  return {
    ok,
    partial: !ok && close,
    note: ok
      ? 'Inside the accepted range.'
      : close
        ? 'Right method, arithmetic slip — recompute carefully.'
        : 'Outside the accepted range.',
  };
}

/* ---------------- estimated answer (text) ---------------- */
const STOP = new Set(('the a an of and or is are was were be been being to in on at for with by from that this these those it its as if then than so such into onto their there here also any all both each more most much many some not no nor but do does did done have has had will would can could should may might must which who whom whose what when where why how use used using given answer therefore hence thus means because since while whereas we you they he she i our your them then'.split(' ')));

function tokens(s) {
  return norm(s)
    .replace(/[^a-z0-9.+\-<>=() ]/g, ' ')
    .split(' ')
    .filter((w) => w.length > 2 && !STOP.has(w));
}

function stem(w) {
  return w.replace(/(ing|ed|es|s|ly)$/,'').slice(0, 8);
}

export function checkText(q, raw) {
  const answer = String(raw ?? '').trim();
  if (answer.length === 0) return { ok: false, partial: false, score: 0, note: 'Nothing written.' };

  // key-phrase recall
  const keys = (q.keys ?? []).map(norm);
  const mine = norm(answer);
  let hit = 0;
  for (const k of keys) {
    const pieces = k.split(' ').filter(Boolean);
    const found = pieces.every((p) => mine.includes(p.length > 3 ? p.slice(0, Math.max(4, p.length - 2)) : p));
    if (found) hit += 1;
  }
  const keyScore = keys.length ? hit / keys.length : 0;

  // vocabulary overlap with the model answer
  const model = tokens(q.a);
  const mineT = new Set(tokens(answer).map(stem));
  const modelSet = [...new Set(model.map(stem))];
  let overlap = 0;
  for (const m of modelSet) if (mineT.has(m)) overlap += 1;
  const vocScore = modelSet.length ? overlap / modelSet.length : 0;

  // expression / equation presence
  const hasEq = /[=\u2192\u21cc]|->|\bce\{/.test(answer) || /\d+\s*[a-z]?\s*\+/.test(answer);
  const lengthOk = answer.split(/\s+/).length >= Math.min(8, (q.a || '').split(/\s+/).length * 0.34);

  const score = Math.round((0.62 * keyScore + 0.38 * vocScore) * 100);
  const pass = score >= 62 && lengthOk;
  const partial = !pass && score >= 34;

  return {
    ok: pass,
    partial,
    score,
    hits: hit,
    total: keys.length,
    hasEq,
    lengthOk,
    note: pass
      ? 'Estimated as correct — matches the expected key points.'
      : partial
        ? `Partly there (${hit}/${keys.length} key points). Add the missing keywords/equation.`
        : 'Too far from the expected answer — rewrite using the standard keywords.',
  };
}

/* ---------------- dispatch ---------------- */
export function grade(q, response) {
  if (q.type === 'mcq') {
    const ok = response === q.c;
    return { ok, partial: false, note: ok ? 'Correct.' : 'Not the right option.' };
  }
  if (q.type === 'numeric') return checkNumeric(q, response);
  return checkText(q, response);
}

export { parseNumber };
