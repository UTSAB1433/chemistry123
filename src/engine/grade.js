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
  // "1.5 x 10-3" — the caret is optional in real typing, and so is the
  // exponent's minus sign. Without this the × was left in place, the
  // unit-stripper cut the string at the letter x, and the answer silently
  // became 1.5 instead of 0.0015.
  s = s.replace(/[xX\u00d7\u00b7\u22c5]\s*10\s*(\^\s*\(?\s*([-+]?\d+)|([-+]\d+)|\s+(\d+))\s*\)?/g,
    (m, _all, a, b, c) => `*10^(${a || b || c})`);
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
  /* A power of ten that survived the rewrite is a number we could not read.
     Returning “1.5” for “1.5 x 103” would mark a student on the wrong value
     without telling them; refusing the input says so plainly. */
  if (/[xX\u00d7]\s*10/.test(String(raw ?? '')) && !/10\^/.test(s)) return '';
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

/* Text answers are graded in ./textgrade.js (gradeText), which scores the ideas
 * in the answer against the model answer instead of matching one keyword. */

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
  // a question printed in scientific form stores its value in `aNum`; without
  // it every such question would compare against NaN and mark a correct answer
  // wrong — which is exactly what used to happen
  const target = typeof q.a === 'number' ? q.a : (Number.isFinite(q.aNum) ? q.aNum : Number(q.a));
  if (!Number.isFinite(target)) {
    return { ok: false, partial: false, note: 'This question has no numeric answer stored — it cannot be marked.' };
  }
  // A question's `tol` is an ABSOLUTE window. Treating it as a fraction of the
  // answer broke every small answer: with a target of 0.0005, a 0.001 “tolerance”
  // became 5e-7, and the correct 5 × 10⁻⁴ was marked wrong. A tolerance wider
  // than the answer itself is clamped, so it can never accept a wrong sign or a
  // different power of ten.
  // Clamped to a tenth of the answer: a window intended for a large number must
  // not swallow a 20 % error on a small one, and a window must never be so wide
  // that it forgives a different power of ten.
  const rawTol = Number.isFinite(Number(q.tol)) ? Math.abs(Number(q.tol)) : Math.abs(target) * 0.02;
  const tol = Math.max(1e-12, Math.min(rawTol, Math.abs(target) * 0.05));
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
  // The digits are right and only the SIGN is wrong. Saying "outside the
  // accepted range" here is the most useless thing the marker can say: the
  // student compares the two numbers, sees the same 0.0015, and concludes the
  // app is broken. Name the sign, and say why it is positive.
  const sign = !ok && target !== 0 && Math.abs(val + target) <= Math.max(tol, Math.abs(target) * 1e-6);
  return {
    ok,
    partial: !ok && close,
    power,
    sign,
    note: ok
      ? 'Inside the accepted range.'
      : sign
        ? 'The digits are exactly right — the sign is wrong. A rate of reaction is defined as a POSITIVE quantity: it is the fall in concentration divided by the time, so it can never be negative.'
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
  if (answer.length === 0) {
    return { ok: false, partial: false, score: 0, hits: 0, total: 0, note: 'Nothing written.' };
  }

  const words = answer.split(/\s+/).filter(Boolean);
  const mine = norm(answer);

  /* forbidden claims — statements the text itself contradicts. One hit and
     the answer cannot pass, however many other keywords it contains: this is
     what stops a wrong answer that merely quotes the right vocabulary. */
  const bads = (q.bad ?? []).map(norm).filter(Boolean);
  const badHit = bads.find((b) => mine.includes(b)) || null;

  /* key points: each entry is a phrase, or a group of alternatives where any
     one member counts. Coverage of the GROUPS is what is scored, so listing
     a few shared nouns cannot reach the pass line on its own. */
  const groups = (q.keys ?? []).map((k) => (Array.isArray(k) ? k : [k]).map(norm).filter(Boolean));
  let hit = 0;
  const missed = [];
  for (const g of groups) {
    const found = g.some((k) =>
      k.split(' ').filter(Boolean).every((p) => mine.includes(p.length > 3 ? p.slice(0, Math.max(4, p.length - 2)) : p)));
    if (found) hit += 1;
    else missed.push(g[0]);
  }
  const keyScore = groups.length ? hit / groups.length : null;

  /* vocabulary overlap with the model answer */
  const model = tokens(q.a);
  const mineT = new Set(tokens(answer).map(stem));
  const modelSet = [...new Set(model.map(stem))];
  let overlap = 0;
  for (const m of modelSet) if (mineT.has(m)) overlap += 1;
  const vocScore = modelSet.length ? overlap / modelSet.length : 0;

  /* expression / equation presence (kept for the sciences) */
  const hasEq = /[=\u2192\u21cc]|->|\bce\{/.test(answer) || /\d+\s*[a-z]?\s*\+/.test(answer);

  /* structure: full sentences, and enough of them for an answer of this size.
     A correct claim written as three words in a row is not an answer. */
  const modelWords = (q.a || '').split(/\s+/).filter(Boolean).length;
  const minWords = Math.max(8, Math.min(24, Math.round(modelWords * 0.22)));
  const sentences = (answer.match(/[.!?]+(\s|$)/g) || []).length;
  const structOk = words.length >= minWords && sentences >= (words.length >= 35 ? 2 : 1);

  /* keyword stuffing: a bare list of words with no sentence around it */
  const stuffing = words.length < 12 && sentences === 0;

  let score;
  if (keyScore !== null) {
    score = Math.round((0.5 * keyScore + 0.28 * vocScore + 0.22 * (structOk ? 1 : 0)) * 100);
  } else {
    /* no key points supplied: fall back to vocabulary + structure, which a
       real sentence can still reach (the old formula could never pass) */
    score = Math.round((0.62 * vocScore + 0.38 * (structOk ? 1 : 0)) * 100);
  }
  if (stuffing) score = Math.min(score, 45);
  if (badHit) score = Math.min(score, 30);

  const coverageOk = keyScore === null || keyScore >= 0.5;
  const pass = score >= 62 && structOk && coverageOk && !badHit && !stuffing;
  const partial = !pass && score >= 34;

  const note = badHit
    ? `This contradicts the text: “${badHit}”. Correct that claim — the rest cannot be marked until it is.`
    : pass
      ? (groups.length
        ? 'Estimated as correct — the key points, full sentences and vocabulary all match.'
        : 'Estimated as correct — full sentences that match the model answer.')
      : stuffing
        ? 'That reads as a list of words, not an answer. Write it in full sentences — the examiner gives marks for the argument, not for the vocabulary.'
        : partial
          ? `Partly there (${hit}/${groups.length || 0} key points${missed.length ? `, missing: ${missed.slice(0, 2).join('; ')}` : ''}). Build full sentences around the missing points.`
          : groups.length
            ? `Too far from the expected answer — ${groups.length - hit} key point(s) missing${missed.length ? ` (${missed.slice(0, 2).join('; ')})` : ''}. Use the listed key points, in full sentences.`
            : 'Too far from the expected answer — rewrite it in full sentences using the standard keywords.';

  return {
    ok: pass,
    partial,
    score,
    hits: hit,
    total: groups.length,
    hasEq,
    lengthOk: structOk,
    note,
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
