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
/**
 * Answer entry accepts whatever a student actually types on a phone:
 *   4.6e-6 · 4.6E-6 · 4.6 x 10^-6 · 4.6×10⁻⁶ · 4·10^(-6) · 4.6*10^-6
 *   0.0000046 · 46/10^7 · 5% · 1/6 · 2.5 ×10⁻⁵ mol L⁻¹ · ≈ 4.6e-6
 * The pipeline: normalise the glyphs → strip words and units → evaluate as a
 * small arithmetic expression (no eval, shunting-yard) → one number.
 */
const SUPERS = '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079';

/**
 * Superscripts are only maths when they follow a digit, a dot or a bracket.
 * "10⁻⁶" → "10^(-6)", but "mol L⁻¹" is a UNIT, so its superscript is dropped
 * instead of being turned into a stray power.
 */
function desuperscript(str) {
  return str.replace(/(.)?([\u2070\u00b9\u00b2\u00b3\u2074-\u2079\u207a\u207b]+)/g, (m, before, run) => {
    const plain = run.split('').map((c) => {
      if (c === '\u207a') return '+';
      if (c === '\u207b') return '-';
      const i = SUPERS.indexOf(c);
      return i >= 0 ? String(i) : c;
    }).join('');
    if (before && /[0-9.)\]]/.test(before)) return `${before}^(${plain})`;
    return before || '';
  });
}

/**
 * Reduce a typed answer to pure arithmetic.
 *   "4.6×10⁻⁶ mol L⁻¹" → "4.6*10^(-6)"
 *   "≈ 2.46 atm"       → "2.46"
 *   "1/6"              → "1/6"
 * Letters and units are removed only AFTER "sqrt" and e-notation have been
 * converted, so "atm" cannot leave a stray "t" behind.
 */
export function normaliseNumeric(raw) {
  let s = String(raw ?? '');
  if (!s.trim()) return '';
  s = s
    .replace(/[\u2212\u2013\u2014\u2010\u2011]/g, '-')        // minus and dash variants
    .replace(/[\u00d7\u2715\u2716\u22c5\u00b7\u2219\u2172]/g, '*')  // × ⋅ · etc
    .replace(/(\d),(\d{3})(?!\d)/g, '$1$2')                     // 1,000 → 1000
    .replace(/(\d),(\d)(?!\d)/g, '$1.$2');                      // 3,5 → 3.5
  s = desuperscript(s);
  s = s.replace(/\u03c0/g, '(3.141592653589793)');
  // 4.6e-6 / 4.6E-6 / 4.6 e -6  ->  4.6*10^(-6)
  s = s.replace(/(\d(?:\.\d+)?)\s*[eE](?![a-zA-Z])\s*([-+]?\d+)/g, '$1*10^($2)');
  // any "x 10^n" / "*10^n" / "×10^n" form -> *10^(n)
  s = s.replace(/[xX*\u00d7]\s*10\s*\^\s*\(?\s*([-+]?\d+)\s*\)?/g, '*10^($1)');
  // "10-5" typed without the caret still means 10^-5 when it follows × or /,
  // but a plain "4-5" must stay a subtraction
  s = s.replace(/(10)\s*-\s*(\d+)(?![0-9])/g, (m, base, exp, off, all) => {
    const before = all.slice(Math.max(0, off - 1), off);
    if (before === '^' || before === '(') return m;
    return `${base}^(-${exp})`;
  });
  // a bare "10^-6" (no coefficient) still means 1e-6 — only when nothing
  // numeric sits immediately before it, so we never double the *
  s = s.replace(/(^|[^0-9.*\^])(10\s*\^\s*\(?\s*([-+]?\d+)\s*\)?)/g, (m, pre, whole, exp) => {
    // "46/10^7" is a division — do not turn it into "46/*10^7"
    if (pre === '/' || pre === '-' || pre === '+') return `${pre}${whole}`;
    return `${pre}*${whole}`;
  });
  s = s.replace(/\*{2,}/g, '*');
  s = s.replace(/\s+/g, '');
  // protect sqrt before the letter-stripping pass
  s = s.replace(/sqrt\s*\(/gi, '#Q#(').replace(/sqrt/gi, '#Q#');
  // 1) start at the first digit/./+/-/(/#, so "x =", "ans:" and "≈" vanish
  const fromDigit = s.search(/[0-9.(+\-#]/);
  if (fromDigit > 0) s = s.slice(fromDigit);
  let cut = s.length;
  for (let i = 0; i < s.length; i += 1) {
    const c = s[i];
    if (!/[0-9.+\-*/^()#Q%]/.test(c)) { cut = i; break; }
  }
  s = s.slice(0, cut).replace(/#Q#/g, 'sqrt');
  s = s.replace(/\*{2,}/g, '*').replace(/\^\s*\(/g, '^(');
  s = s.replace(/%/g, '/100');
  s = s.replace(/^\*/, '');
  return s;
}

/** tokenise → shunting-yard → RPN, so no eval() is ever needed */
function tokenise(s) {
  const toks = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j += 1;
      const num = s.slice(i, j);
      if (!/^(\d+\.?\d*|\.\d+)$/.test(num)) return null;
      toks.push({ t: 'num', v: parseFloat(num) });
      i = j;
    } else if (!s.startsWith('(', i) && (s.startsWith('sqrt', i) || s.startsWith('#Q#', i))) {
      toks.push({ t: 'fn', v: 'sqrt' }); i += s.startsWith('#Q#', i) ? 3 : 4;
    } else if ('+-*/^()'.includes(c)) {
      toks.push({ t: c === '(' || c === ')' ? 'paren' : 'op', v: c });
      i += 1;
    } else {
      return null;
    }
  }
  return toks;
}

const PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3, u: 4 };

function toRpn(toks) {
  const out = [];
  const ops = [];
  let prev = null;
  for (const tok of toks) {
    if (tok.t === 'num' || tok.t === 'fn') {
      if (tok.t === 'fn') { ops.push(tok); } else out.push(tok);
    } else if (tok.t === 'op') {
      // unary minus
      if ((tok.v === '-' || tok.v === '+') && (!prev || prev.t === 'op' || (prev.t === 'paren' && prev.v === '('))) {
        ops.push({ t: 'op', v: 'u', sign: tok.v === '-' ? -1 : 1 });
      } else {
        const rightAssoc = tok.v === '^';
        while (ops.length) {
          const top = ops[ops.length - 1];
          if (top.t === 'fn') { out.push(ops.pop()); continue; }
          if (top.t !== 'op') break;
          const tp = PREC[top.v];
          const cp = PREC[tok.v];
          if (tp > cp || (tp === cp && !rightAssoc)) out.push(ops.pop());
          else break;
        }
        ops.push(tok);
      }
    } else if (tok.v === '(') {
      ops.push(tok);
    } else if (tok.v === ')') {
      while (ops.length && !(ops[ops.length - 1].t === 'paren' && ops[ops.length - 1].v === '(')) {
        out.push(ops.pop());
      }
      if (!ops.length) return null;
      ops.pop();
      if (ops.length && ops[ops.length - 1].t === 'fn') out.push(ops.pop());
    }
    prev = tok;
  }
  while (ops.length) {
    const t = ops.pop();
    if (t.t === 'paren') return null;
    out.push(t);
  }
  return out;
}

function evalRpn(rpn) {
  const st = [];
  for (const tok of rpn) {
    if (tok.t === 'num') { st.push(tok.v); continue; }
    if (tok.t === 'fn') {
      const a = st.pop();
      if (a === undefined) return null;
      st.push(Math.sqrt(a));
      continue;
    }
    if (tok.v === 'u') { const a = st.pop(); if (a === undefined) return null; st.push(tok.sign * a); continue; }
    const b = st.pop();
    const a = st.pop();
    if (a === undefined || b === undefined) return null;
    switch (tok.v) {
      case '+': st.push(a + b); break;
      case '-': st.push(a - b); break;
      case '*': st.push(a * b); break;
      case '/': st.push(a / b); break;
      case '^': st.push(Math.pow(a, b)); break;
      default: return null;
    }
  }
  if (st.length !== 1) return null;
  const v = st[0];
  return isFinite(v) ? v : null;
}

/**
 * Read any reasonable typed answer and return the number it means, or null.
 * Exported so the drill, the question card and the live preview all agree.
 */
export function parseNumeric(raw) {
  const normed = normaliseNumeric(raw);
  if (!normed) return null;
  const toks = tokenise(normed);
  if (!toks || !toks.length) return null;
  const rpn = toRpn(toks);
  if (!rpn) return null;
  const v = evalRpn(rpn);
  if (v === null) return null;
  return v;
}

/* ---------------------------------------------------------------- text answers */
const SUBS = { '\u2080': '0', '\u2081': '1', '\u2082': '2', '\u2083': '3', '\u2084': '4', '\u2085': '5', '\u2086': '6', '\u2087': '7', '\u2088': '8', '\u2089': '9' };
const normText = (t) => String(t ?? '')
  .replace(/[\u2080-\u2089]/g, (c) => SUBS[c] || c)
  .toLowerCase()
  .replace(/[\u2013\u2014-]/g, ' ')
  .replace(/[^a-z0-9\u2080-\u2089.]+/g, ' ')
  .replace(/\.+(?=\s|$)/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const YES_NO = {
  yes: 'yes', y: 'yes', yeah: 'yes', positive: 'yes', pos: 'yes', true: 'yes', present: 'yes', feasible: 'yes', spontaneous: 'yes',
  no: 'no', n: 'no', not: 'no', negative: 'no', neg: 'no', false: 'no', absent: 'no', infeasible: 'no', impossible: 'no',
};

/**
 * Grade a NAME / FORMULA answer.
 *
 * The drill's own matcher may accept synonyms ("helium" for "He", "dichlorocarbene"
 * for "carbene") but it can never be the whole story: a loose regex like /no/
 * matches inside "definitely-not-the-answer". So the matcher is only consulted
 * once the typed text is plausibly the same *thing* as the answer:
 *   • yes/no answers are decided by their first word and nothing else
 *   • a typed answer containing the real answer is always right
 *   • otherwise the matcher may pass only a short answer that shares the
 *     opening stem of the real one
 */
export function matchText(cur, raw) {
  const v = normText(raw);
  const a = normText(cur && cur.a);
  if (!v) return false;
  const check = cur && typeof cur.check === 'function' ? cur.check : null;
  if (!a) return check ? Boolean(check(String(raw))) : false;
  if (v === a) return true;

  const words = v.split(' ');
  const first = YES_NO[a.split(' ')[0]];
  if (first) {
    // A yes/no answer is a short one. Look for the verdict in the first few
    // words ("definitely not feasible" is a no), but never in a long sentence,
    // where an incidental "not" says nothing about the student's answer.
    if (v.length > 28) return false;
    for (const w of words.slice(0, 3)) if (YES_NO[w]) return YES_NO[w] === first;
    return false;
  }
  // their whole answer, phrase-intact, sits inside what they typed
  if (a.length >= 2 && ` ${v} `.includes(` ${a} `)) return true;
  if (a.length >= 4 && v.includes(a)) return true;
  if (!check) return false;
  if (v.length > a.length * 2 + 8) return false;
  // a synonym is only believable when it shares the start of the real answer,
  // and a multi-word answer must have its first word present as a real word
  // the "name" part of the answer: ignore leading locants like "2,4,6-"
  const head = a.split(' ').find((w) => /[a-z]{3,}/.test(w)) || a.split(' ')[0];
  if (a.includes(' ') && !words.includes(head)) return false;
  const stem = head.slice(0, Math.min(5, head.length));
  if (stem.length >= 3 && !v.includes(stem)) return false;
  return Boolean(check(String(raw)));
}

/** What the student typed, echoed back so they can see we read it correctly. */
export function readBack(raw) {
  const v = parseNumeric(raw);
  if (v === null) return null;
  return { value: v, text: prettyNumber(v) };
}

const SUP_DIGITS = ['\u2070', '\u00b9', '\u00b2', '\u00b3', '\u2074', '\u2075', '\u2076', '\u2077', '\u2078', '\u2079'];
const toSup = (n) => String(n).split('').map((c) => (c === '-' ? '\u207b' : SUP_DIGITS[Number(c)] || c)).join('');

/** 0.00004 → 4 × 10⁻⁵ ; 1234 → 1.234 × 10³ ; 0.25 → 0.25 */
export function prettyNumber(v) {
  if (v === null || v === undefined || !isFinite(v)) return '';
  if (v === 0) return '0';
  const abs = Math.abs(v);
  if (abs >= 0.001 && abs < 100000) {
    const dp = abs < 1 ? Math.min(6, Math.ceil(-Math.log10(abs)) + 3) : 4;
    return String(Number(v.toFixed(dp)));
  }
  const exp = Math.floor(Math.log10(abs));
  const mant = v / Math.pow(10, exp);
  return `${Number(mant.toFixed(3))} \u00d7 10${toSup(exp)}`;
}

function tryParse() { return null; }  // kept for older callers

function parseNumber(raw) {
  return parseNumeric(raw);
}

export function checkNumeric(q, raw) {
  const val = parseNumber(raw);
  if (val === null) return { ok: false, partial: false, note: 'Could not read a number.' };
  const target = q.a;
  const tol = Math.abs(target) * (q.tol ?? 0.05);
  const diff = Math.abs(val - target);
  const ok = diff <= Math.max(tol, 1e-12);
  // A wrong power of ten is not an arithmetic slip, so say exactly what is off
  // instead of a flat "outside the range".
  let power = null;
  if (!ok && val !== 0 && target !== 0) {
    const ratio = Math.abs(val / target);
    const log = Math.log10(ratio);
    if (Math.abs(log - Math.round(log)) < 0.03 && Math.round(log) !== 0) power = Math.round(log);
  }
  const close = diff <= Math.max(tol * 3, Math.abs(target) * 0.15);
  return {
    ok,
    partial: !ok && close,
    power,
    note: ok
      ? 'Inside the accepted range.'
      : power !== null
        ? `Your digits are right but the power of ten is ${power > 1 ? `${power} orders too big` : power === 1 ? 'one order too big' : power === -1 ? 'one order too small' : `${-power} orders too small`}. Check the exponent.`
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
