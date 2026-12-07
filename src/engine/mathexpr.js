// ============ mathematics answers: equivalence, not string matching ============
/**
 * A maths answer is right when it is EQUAL to the model, however it is written:
 *   x^2-1 · (x+1)(x-1) · x² − 1 · -1+x^2
 * are all the same answer. Keyword matching would fail every one of them, and a
 * plain string compare would accept none, so the comparison is numerical: both
 * sides are parsed to a small expression tree and evaluated at several points.
 *
 * For an indefinite integral the constant of integration is free, so those are
 * compared by their DIFFERENCE at two points — d/dx of the student's answer is
 * what has to match, and that is exactly what the difference test checks.
 */

const FUNCS = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: (x) => 1 / Math.tan(x),
  sec: (x) => 1 / Math.cos(x), cosec: (x) => 1 / Math.sin(x), csc: (x) => 1 / Math.sin(x),
  asin: Math.asin, acos: Math.acos, atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
  ln: Math.log, log: Math.log10, exp: Math.exp, sqrt: Math.sqrt, abs: Math.abs,
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
};

const CONSTS = { pi: Math.PI, 'π': Math.PI, e: Math.E };

/** strip the decoration a student types around a maths answer */
export function cleanExpr(raw) {
  return String(raw ?? '')
    .replace(/([a-z]{2,})\s*\|([^|]{1,40})\|/gi, '$1(abs($2))')   // ln|x| means ln(abs(x))
    .replace(/\|([^|]{1,40})\|/g, 'abs($1)')                      // |x| on its own
    // tan^-1(x) is an inverse function, not a reciprocal — a real trap
    .replace(/\b(sin|cos|tan|sec|cosec|csc|cot)\s*\^\s*-1\s*\(/gi, (m0, fn) => 'a' + fn.toLowerCase() + '(')
    .replace(/\b(sin|cos|tan)\s*\^\s*-1\s+(?!\()/gi, (m0, fn) => 'a' + fn.toLowerCase() + ' ')
    .replace(/[{}]/g, '')
    .replace(/\\left|\\right|\\,|\\;|\\!|\\cdot|\\times/g, ' ')
    .replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '(($1)/($2))')
    .replace(/\\sqrt\s*\{([^{}]*)\}/g, 'sqrt($1)')
    .replace(/\\pi/g, 'pi')
    .replace(/\\sin/g, 'sin').replace(/\\cos/g, 'cos').replace(/\\tan/g, 'tan')
    .replace(/\\ln/g, 'ln').replace(/\\log/g, 'log')
    .replace(/[²]/g, '^2').replace(/[³]/g, '^3').replace(/[⁴]/g, '^4')
    .replace(/[−–—]/g, '-')
    .replace(/×|·/g, '*')
    .replace(/÷/g, '/')
    .replace(/√/g, 'sqrt')
    .replace(/∞/g, 'Infinity')
    .replace(/\s+/g, ' ')
    .trim();
}

/** tokens: numbers, names, operators, parens */
function lex(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === ' ') { i += 1; continue; }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j += 1;
      out.push({ t: 'num', v: Number(src.slice(i, j)) });
      i = j;
      continue;
    }
    if (/[a-zA-Zπφθ]/.test(c)) {
      let j = i;
      while (j < src.length && /[a-zA-Z0-9_πφθ]/.test(src[j])) j += 1;
      const word = src.slice(i, j).toLowerCase();
      i = j;
      // "xe^x" is x·e^x: a run that is not a known function or constant is read
      // as a product of the single letters it is made of (xy, ab, xe…)
      if (FUNCS[word] || word in CONSTS || ['x', 'y', 't', 'u', 'theta', 'θ', 'pi', 'e'].includes(word)) {
        out.push({ t: 'name', v: word });
      } else if (/^[a-zπφθ]+$/.test(word)) {
        for (const ch of word) out.push({ t: 'name', v: ch });
      } else {
        out.push({ t: 'name', v: word });
      }
      continue;
    }
    if ('+-*/^()|,!'.includes(c)) {
      if (c === '|') out.push({ t: 'op', v: '|' });
      else out.push({ t: 'op', v: c });
      i += 1;
      continue;
    }
    // anything else (units, words) ends the parseable part
    return null;
  }
  return out;
}

/** recursive-descent parser: expressions come out as closures of x */
export function parseExpr(src) {
  const toks = lex(src);
  if (!toks || !toks.length) return null;
  let p = 0;
  const peek = () => toks[p];
  const eat = (v) => (peek() && peek().v === v ? (p += 1, true) : false);

  function expr() {
    let left = term();
    if (!left) return null;
    for (;;) {
      if (eat('+')) { const r = term(); if (!r) return null; const l = left; left = (x) => l(x) + r(x); }
      else if (eat('-')) { const r = term(); if (!r) return null; const l = left; left = (x) => l(x) - r(x); }
      else return left;
    }
  }
  /**
   * term: factors joined by *, by juxtaposition (2x) and by /.
   * Division is LEFT-associative (x/y/z means (x/y)/z) and only the immediately
   * following product goes into the denominator, so x/2y is (x/2)·y exactly as
   * it is written on a board.
   */
  function term() {
    let left = unary();
    if (!left) return null;
    for (;;) {
      if (eat('*')) { const r = unary(); if (!r) return null; const l = left; left = (x) => l(x) * r(x); }
      else if (implicitNext()) {
        const r = unary();
        if (!r) return null;
        const l = left;
        left = (x) => l(x) * r(x);
      } else if (eat('/')) {
        let r = unary();
        if (!r) return null;
        for (;;) {
          if (eat('*') || implicitNext()) {
            const r2 = unary();
            if (!r2) return null;
            const rr = r;
            r = (x) => rr(x) * r2(x);
          } else break;
        }
        const l = left;
        left = (x) => l(x) / r(x);
      } else return left;
    }
  }
  function implicitNext() {
    const t = peek();
    if (!t) return false;
    if (t.t === 'num' || t.t === 'name') return true;
    if (t.v === '(') return true;
    return false;
  }
  function unary(noPow = false) {
    if (eat('-')) { const r = unary(noPow); return r ? (x) => -r(x) : null; }
    if (eat('+')) return unary(noPow);
    let base = primary();
    if (!base) return null;
    if (!noPow && eat('^')) {
      const ex = unary(true);
      if (!ex) return null;
      const b = base;
      base = (x) => Math.pow(b(x), ex(x));
    }
    return base;
  }
  function primary() {
    const t = peek();
    if (!t) return null;
    if (t.t === 'num') { p += 1; const v = t.v; return () => v; }
    if (t.v === '(') {
      p += 1;
      const inner = expr();
      if (!eat(')')) return null;
      return inner;
    }
    if (t.t === 'name') {
      const name = t.v;
      p += 1;
      if (FUNCS[name]) {
        // sin x, sin(x), sin^2 x
        let power = 1;
        if (eat('^')) {
          const ex = primary();
          if (!ex) return null;
          power = ex(0);
        }
        let arg;
        if (peek() && peek().v === '(') {
          p += 1;
          arg = expr();
          if (!eat(')')) return null;
        } else {
          arg = unary(true);
        }
        if (!arg) return null;
        const f = FUNCS[name];
        return (x) => Math.pow(f(arg(x)), power);
      }
      if (name in CONSTS) return () => CONSTS[name];
      if (name === 'x' || name === 't' || name === 'theta' || name === 'θ' || name === 'y' || name === 'u') return (x) => x;
      // a constant like C, k, or a symbol we do not know: treat it as a fixed
      // non-zero constant. Zero would make every denominator collapse, which is
      // how a correct answer such as -x/y used to be rejected.
      return () => 0.7;
    }
    return null;
  }

  const fn = expr();
  if (!fn || p !== toks.length) return null;
  return fn;
}

const SAMPLES = [0.37, 1.13, -1.71, 2.29, -0.53, 3.11];

function close(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
  const scale = Math.max(1, Math.abs(a), Math.abs(b));
  return Math.abs(a - b) <= 1e-6 * scale;
}

/** value comparison at sample points; returns {ok, matched, tried} */
export function sameExpr(modelSrc, answerSrc, { upToConstant = false } = {}) {
  const f = parseExpr(cleanExpr(modelSrc));
  const g = parseExpr(cleanExpr(answerSrc));
  if (!f || !g) return { ok: false, parsed: false, tried: 0, matched: 0 };
  let tried = 0;
  let matched = 0;
  const vals = [];
  for (const x of SAMPLES) {
    let a; let b;
    try { a = f(x); b = g(x); } catch { continue; }
    // a sample outside a function's domain (asin, ln of a negative) proves nothing
    if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
    if (Math.abs(a) > 1e7 || Math.abs(b) > 1e7) continue;
    tried += 1;
    vals.push([a, b]);
  }
  if (tried < 2) return { ok: false, parsed: true, tried, matched: 0 };
  if (upToConstant) {
    // compare differences: (f(x1)-f(x2)) vs (g(x1)-g(x2))
    for (let i = 1; i < vals.length; i += 1) {
      const dModel = vals[i][0] - vals[0][0];
      const dStud = vals[i][1] - vals[0][1];
      if (close(dModel, dStud)) matched += 1;
    }
    const ok = matched >= Math.max(1, vals.length - 1);
    return { ok, parsed: true, tried: vals.length - 1, matched };
  }
  for (const [a, b] of vals) if (close(a, b)) matched += 1;
  return { ok: matched === vals.length, parsed: true, tried: vals.length, matched };
}

/** does this model answer look like a closed expression rather than prose? */
export function looksLikeExpr(text) {
  const s = String(text ?? '').trim();
  if (!s || s.length > 90) return false;
  if (/\b(the|is|when|then|because|so|and|from|since|therefore|hence)\b/i.test(s)) return false;
  if (!/[0-9xac-z(]/i.test(s)) return false;
  return /^[0-9a-zA-Zπθφ+\-*/^()., |√²³⁴!=\s]+$/.test(s);
}

/**
 * Grade a maths answer.
 *   q.a          the model answer (expression)
 *   q.integral   true for indefinite integrals (constant of integration is free)
 *   q.alt        extra accepted expressions
 */
export function gradeMath(q, raw) {
  const answer = String(raw ?? '').trim();
  if (!answer) return { ok: false, partial: false, score: 0, note: 'Nothing written.' };
  const opts = { upToConstant: !!q.integral };
  const tries = [q.a, ...(q.alt || [])].filter(Boolean);
  for (const model of tries) {
    const r = sameExpr(model, answer, opts);
    if (r.ok) return { ok: true, partial: false, score: 100, note: 'Correct — equal to the model answer, written your way.' };
  }
  const parsed = sameExpr(q.a, answer, opts);
  if (!parsed.parsed) {
    return {
      ok: false, partial: false, score: 0,
      note: 'That is not an expression I can read. Write it in plain maths — use ^ for powers, * or nothing for multiplication, sqrt(x) for roots, pi for π.',
    };
  }
  // near miss: correct at more than half the sample points
  const near = parsed.matched >= Math.max(1, Math.floor(parsed.tried * 0.6));
  return {
    ok: false,
    partial: near,
    score: Math.round((parsed.matched / Math.max(1, parsed.tried)) * 100),
    note: near
      ? 'Nearly equal to the model answer, but not everywhere — check a sign, a factor or the constant.'
      : 'Not equal to the model answer. Try substituting one value of x into both to see where they part.',
  };
}
