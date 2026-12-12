// ============ grading a written answer: several ideas, not one keyword ============
/**
 * A "why" question cannot be graded by one regex. "SN1 gives a racemic mixture.
 * Why?" has a two-part model answer — a planar carbocation AND attack from both
 * faces — so a student who writes either half is right, and a student who writes
 * a sentence containing the word "planar" by accident should not be.
 *
 * The grader here scores the student's answer against the model answer and its
 * worked steps:
 *   • curated synonyms (a template's `accept` list) always pass
 *   • an answer that contains the model answer passes
 *   • a yes/no answer is decided by its first few words
 *   • otherwise the answer must share real content words with the model answer
 *     AND have most of its own words present there, so a stream of keywords
 *     cannot pass
 */

const SUB = { '\u2080': '0', '\u2081': '1', '\u2082': '2', '\u2083': '3', '\u2084': '4', '\u2085': '5', '\u2086': '6', '\u2087': '7', '\u2088': '8', '\u2089': '9' };
const SUP = { '\u2070': '0', '\u00b9': '1', '\u00b2': '2', '\u00b3': '3', '\u2074': '4', '\u2075': '5', '\u2076': '6', '\u2077': '7', '\u2078': '8', '\u2079': '9' };

/** lowercase, unify sub/superscripts, unify dashes, keep chemical formulas intact */
export function normText(s) {
  return String(s ?? '')
    .replace(/[\u207b\u208b]/g, '-')   // superscript/subscript minus
    .replace(/[\u207a\u208a]/g, '+')   // superscript/subscript plus
    .replace(/[\u2080-\u2089]/g, (c) => SUB[c] || c)
    /* ¹ ² ³ live in Latin-1, not in the U+2070 block, so the range above
       missed them and “mol⁻¹” normalised to “mol-” — the power of ten simply
       vanished, and every unit written with a superscript one failed to match
       the same unit typed as “^-1”. */
    .replace(/[\u00b9\u00b2\u00b3]/g, (c) => SUP[c] || c)
    .replace(/[\u2070-\u2079]/g, (c) => SUP[c] || c)
    /* A power typed as “^-1” is the same power as “⁻¹”. Nothing else in a
       written answer uses the caret, so unwrapping it here is safe, and it is
       what makes “one with mol^-1 L s^-1” match the model's “mol⁻¹”. The
       closing whitespace belongs to the separator, not the exponent, so it is
       only swallowed when a bracket is really there. */
    .replace(/\^\s*(?:\(\s*)?([-+]?)\s*([0-9]+)(?:\s*\))?/g, '$1$2')
    .replace(/[\u2192\u21d2\u27f6]/g, ' to ')
    .replace(/[\u2013\u2014]/g, '-')
    .toLowerCase()
    .replace(/[\u00d7\u00b7]/g, ' x ')
    .replace(/[^a-z0-9+\-(). ]+/g, ' ')
    .replace(/\.(?=\s|$)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** words that carry no chemistry */
const STOP = new Set((
  'a an the is are was were be been being am of in on at to for with and or but if then than that this these those it its as by from into during ' +
  'which who whom whose what why how when where do does did done can could should would may might must will shall have has had having also so because since while about above below over under again further once here there ' +
  'all any each few more most other some such only own same too very just now then thus hence therefore however answer type give name also please sir maam ma\'am ' +
  'he she they them his her their we you your i me my our us'
).split(/\s+/));

/**
 * A crude but STRONG stem: every word is cut to at most six characters.
 *
 * This used to strip suffixes only, so “elimination” stayed “elimination” while
 * the model answer's truncated “eliminat” stayed “eliminat” — two spellings of
 * the same idea that never matched each other. Six characters is short enough
 * that “elimination/eliminat”, “substitution/substitut”, “dehydrohalogenation/
 * dehydrohalogen” all collapse to the same stem, and long enough that distinct
 * chemical words (“oxidising” / “oxidised” collapse, “acid” / “acidity” stay
 * apart from “base”).
 */
const stem = (w) => {
  if (w.length <= 4) return w;
  const cut = w.replace(/(ies)$/, 'y').replace(/(ses|es)$/, 's').replace(/(ing|ed|es|s)$/, '').replace(/e$/, '') || w;
  return cut.length > 6 ? cut.slice(0, 6) : cut;
};

/** the words that actually mean something, with subscripts/dashes already folded */
export function contentWords(s) {
  return normText(s)
    .split(/[^a-z0-9+\-().]+/)
    .map((w) => w.replace(/^[-().]+|[-().]+$/g, ''))
    .filter((w) => w.length >= 2 && !STOP.has(w))
    .map(stem)
    .filter((w) => w.length >= 2 && !STOP.has(w));
}

const YESNO = {
  yes: 'yes', y: 'yes', yeah: 'yes', positive: 'yes', pos: 'yes', true: 'yes', present: 'yes', feasible: 'yes', spontaneous: 'yes',
  no: 'no', n: 'no', not: 'no', negative: 'no', neg: 'no', false: 'no', absent: 'no', infeasible: 'no', impossible: 'no',
};
/**
 * Is this question answered by a verdict, or by a substance/quantity?
 *
 * The test used to look at the FIRST WORD of the model answer and nothing else.
 * “negative” alone is a verdict, but “positive, not spontaneous” is an answer
 * with a reason attached, and routing it to the yes/no branch rejected every
 * full-sentence reply with “this one needs a plain yes or no”. A model answer
 * that is a phrase is not a yes/no answer; only a single word is.
 */
const isYesNo = (a) => {
  const words = normText(a).split(/\s+/).filter(Boolean);
  if (words.length !== 1) return false;
  return Boolean(YESNO[words[0]]);
};

/** species named anywhere in a stem: He, N₂, CO₂, Mg, H₂SO₄ … */
export const speciesIn = (text) => (String(text || '').match(/(?:^|[\s,(])([A-Z][a-z]?[0-9]?|[A-Z]{2,3})(?=[\s,:.)]|$)/g) || [])
  .map((x) => x.trim().replace(/[,(]+/g, ''))
  .filter((x) => x.length <= 4 && !/^(At|In|For|If|The|Answer|Type|Name|Give|K|Pa|To|Of|Is|As)$/i.test(x));

/** shared vocabularies: a question that asks "which is stronger?" has five answers */
export const WORD_SETS = [
  ['greater', 'less', 'equal'],
  ['increase', 'decrease', 'no change'],
  ['positive', 'negative', 'zero'],
  ['primary', 'secondary', 'tertiary'],
  ['SN1', 'SN2', 'both', 'neither'],
  ['carbylamine', 'Hinsberg'],
  ['instant', '5 min', 'slow'],
  ['five', 'six', 'three', 'one'],
  ['ortho', 'meta', 'para'],
  ['acidic', 'neutral', 'basic'],
  ['strong', 'weak'],
  ['ether', 'alcohol'],
  ['glycosidic', 'peptide', 'phosphodiester'],
  ['proteins', 'nucleic acids'],
  ['primary', 'secondary', 'tertiary'],
  ['carbylamine', 'Hinsberg'],
  ['SN1', 'SN2', 'both', 'neither'],
  ['lowers', 'raises'],
  ['glycosidic', 'peptide'],
  ['more', 'less', 'same'],
  ['greater than 1', 'less than 1', 'equal to 1'],
];

/* ---------------------------------------------------------------- formulas
 * 「Is this a formula at all?」 A formula is element symbols, digits, brackets
 * and bond marks — nothing else. Prose ("acid chloride") and words ("SN1") are
 * not formulas and must never be compared as if they were molecules.
 *
 * Comparing the molecular formula alone is not enough: C3H6O is BOTH acetone
 * and propanal, and that is exactly how "C2H5CHO" was once marked correct for
 * acetone. So a formula is compared on two things:
 *   • its molecular formula, hydrogens included, and
 *   • how those hydrogens are spread over the heavy atoms. CH3–CO–CH3 has a
 *     carbon carrying no hydrogen at all; CH3–CH2–CHO has one on every carbon.
 * Re-ordering, spaces, dashes and subscripts change neither, so the same
 * molecule typed another way is still accepted; a different skeleton is not.
 */
const SUBCH = { '\u2080': '0', '\u2081': '1', '\u2082': '2', '\u2083': '3', '\u2084': '4', '\u2085': '5', '\u2086': '6', '\u2087': '7', '\u2088': '8', '\u2089': '9' };
const SUPSUP = { '\u2070': '0', '\u00b9': '1', '\u00b2': '2', '\u00b3': '3', '\u2074': '4', '\u2075': '5', '\u2076': '6', '\u2077': '7', '\u2078': '8', '\u2079': '9' };

/** unify the many ways one formula gets typed; keep only formula characters */
function plainFormula(text) {
  return String(text ?? '')
    .replace(/[\u2080-\u2089]/g, (c) => SUBCH[c] || c)
    .replace(/[\u2070-\u2079]/g, (c) => SUPSUP[c] || c)
    .replace(/[\u207a]/g, '+')
    .replace(/[\u207b]/g, '-')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/[\u00b7\u00d7\u2022]/g, '.');
}

const ELEMENTS_SET = new Set(('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr ' +
  'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi').split(' '));

/** how many bonds an atom of each element normally makes */
const VALENCE = { H: 1, B: 3, C: 4, N: 3, O: 2, F: 1, Si: 4, P: 3, S: 2, Cl: 1, Br: 1, I: 1 };
const ORGANIC = new Set(['H', 'B', 'C', 'N', 'O', 'F', 'Si', 'P', 'S', 'Cl', 'Br', 'I']);
/** atoms that hang off a chain rather than continue it: –OH, =O, –Cl, –NH2 */
const HETERO = new Set(['O', 'S', 'N', 'P', 'F', 'Cl', 'Br', 'I']);

/** mechanism names look like formulas to a naive parser: they are not */
const NOT_A_MOLECULE = /^(S\s?N\s?[12]i?|E\s?[12]|E1cb|SNi)$/i;

/** split a skeleton into atoms, bonds and brackets — no chemistry yet */
function tokenise(str) {
  const out = [];
  let i = 0;
  while (i < str.length) {
    const ch = str[i];
    if (ch === '-' || ch === '=' || ch === '#') {
      out.push({ t: 'bond', order: ch === '=' ? 2 : ch === '#' ? 3 : 1 });
      i += 1;
      continue;
    }
    if (ch === '(' || ch === '[') {
      let d = 0;
      let j = i;
      for (; j < str.length; j += 1) {
        if (str[j] === '(' || str[j] === '[') d += 1;
        else if (str[j] === ')' || str[j] === ']') {
          d -= 1;
          if (d === 0) break;
        }
      }
      if (d !== 0) return null;
      const inner = tokenise(str.slice(i + 1, j));
      if (!inner) return null;
      const mult = (str.slice(j + 1).match(/^\d+/) || [''])[0];
      const reps = mult ? Number(mult) : 1;
      if (!Number.isFinite(reps) || reps < 1 || reps > 9) return null;
      out.push({ t: 'group', inner, reps });
      i = j + 1 + mult.length;
      continue;
    }
    const m = str.slice(i).match(/^([A-Z][a-z]?)(\d*)/);
    if (!m) return null;
    const el = m[1];
    const n = m[2] ? Number(m[2]) : 1;
    if (!Number.isFinite(n) || n < 1 || n > 99) return null;
    if (el === 'H') out.push({ t: 'h', n });
    else {
      if (!ELEMENTS_SET.has(el) || n > 20) return null;
      out.push({ t: 'atom', el, n });
    }
    i += m[0].length;
  }
  return out;
}

/**
 * Parse a condensed formula into its atoms, bonds and hydrogens.
 *   CH3CH2CHO · CH3-CO-CH3 · CH3CH(OH)CH3 · (CH3)3COH · C2H5OH · [Fe(CN)6]3-
 * A condensed formula is read the way a chemist reads it:
 *   • the atoms in written order form the skeleton; brackets repeat, and the
 *     chain carries on from the atom before the brackets (CH3CH(CH3)CH3, (CH3)3C–);
 *   • "C2H5" and "CH3" state the hydrogens of that run as a total;
 *   • an O written after a carbon with no room left for a double bond is a
 *     hydroxyl; after a carbon that does have room it is a carbonyl; between
 *     two groups it is an ether bridge;
 *   • hydrogens the formula leaves out are filled in from valence.
 */
export function parseFormula(text) {
  const raw = plainFormula(text).trim();
  if (!raw || raw.length > 48) return null;
  if (NOT_A_MOLECULE.test(raw)) return null;
  const body = raw.replace(/\s+/g, '');
  if (!body || /\./.test(body)) return null;
  if (!/^[\[(]?[A-Za-z0-9()\[\]{}=#\-+]*$/.test(body)) return null;
  if (/[a-z]{3,}/.test(body)) return null;                   // "acid", "cho" — a word
  if (!/^[\[(H]*[A-Z]/.test(body)) return null;
  const chargeM = body.match(/(\d?[+-])$/);
  const charge = chargeM ? (chargeM[1].endsWith('-') ? -1 : 1) : 0;
  const tokens = tokenise((chargeM ? body.slice(0, -chargeM[1].length) : body).replace(/[\[\]{}]/g, ''));
  if (!tokens) return null;

  const atoms = [];            // { el, bonds: [order…], h: number|null, w: written hydrogens }
  let failed = false;

  const bondSum = (i) => atoms[i].bonds.reduce((x, y) => x + y, 0);
  const addAtom = (el, h) => {
    atoms.push({ el, bonds: [], h, w: h == null ? 0 : h });
    return atoms.length - 1;
  };
  const link = (a, b, order) => {
    if (a < 0 || b < 0 || a === b) return;
    atoms[a].bonds.push(order);
    atoms[b].bonds.push(order);
  };
  const room = (i) => Math.max(0, (VALENCE[atoms[i].el] || 0) - bondSum(i));

  const putHydrogens = (run, total) => {
    const caps = run.map((k) => room(k));
    // a hydrogen already placed on the run (the H of HCHO, the 2 of CH2) counts
    const already = run.reduce((sum, k) => sum + (atoms[k].h || 0), 0);
    total += already;
    for (const k of run) atoms[k].h = 0;
    let left = total;
    const order = run.map((k, i2) => i2).sort((a, b) => caps[b] - caps[a]);
    for (const i2 of order) {
      if (left <= 0) break;
      const take = Math.min(caps[i2], left);
      atoms[run[i2]].h = take;
      atoms[run[i2]].w = take;
      left -= take;
    }
    if (left > 0) failed = true;
  };

  /** read a token list; returns { first, last } of the atoms it made */
  const readList = (list, depth, inheritedChain) => {
    if (depth > 4) { failed = true; return { first: -1, last: -1 }; }
    let cur = inheritedChain;            // the atom the next thing hangs on
    let pend = [];                       // bracket copies waiting for the atom they hang on
    let first = -1;
    let run = null;                      // atoms of the last element letter
    let explicit = 0;                    // a typed = or #
    let leadingH = 0;                    // a hydrogen before any atom (HCHO)
    for (let k = 0; k < list.length && !failed; k += 1) {
      const tk = list[k];
      if (tk.t === 'bond') { explicit = tk.order; run = null; continue; }
      if (tk.t === 'h') {
        const after = list[k + 1];
        const before = list[k - 1];
        // "H3C" written back-to-front: the H belongs to the atom that follows,
        // but only at the start of a group — after an atom it is that atom's H
        const atStart = !before || before.t === 'bond' || before.t === 'group';
        if (atStart && after && after.t === 'atom') { leadingH += tk.n; run = null; continue; }
        if (run) { putHydrogens(run, tk.n); run = null; continue; }
        if (cur >= 0) {
          atoms[cur].h = (atoms[cur].h || 0) + tk.n;
          atoms[cur].w = (atoms[cur].w || 0) + tk.n;
          continue;
        }
        leadingH += tk.n;
        continue;
      }
      if (tk.t === 'group') {
        const host = cur;
        for (let r = 0; r < tk.reps && !failed; r += 1) {
          const start = atoms.length;
          const sub = readList(tk.inner, depth + 1, -1);
          if (failed) return { first, last: cur };
          if (atoms.length === start) { failed = true; return { first, last: cur }; }
          void sub;
          if (host >= 0) link(host, start, 1);
          else {
            // "(CH3)3C–": the copies will hang on the next atom that appears
            pend.push(start);
            if (first < 0) first = start;
          }
          cur = host;                     // the chain carries on from the host
          explicit = 0;
        }
        run = null;
        continue;
      }
      const { el, n } = tk;
      const next = list[k + 1];
      const prev = list[k - 1];
      const hostEl = cur >= 0 ? atoms[cur].el : '';
      if (HETERO.has(el) && cur >= 0) {
        /* How a condensed formula spells oxygen:
             C2H5OH   the O is followed by its own H   → hydroxyl
             C2H5OCH3 the O stands between two groups  → ether bridge
             CH3COCH3 "CO" straight after a bare C     → carbonyl
             CH3CHO   the O ends the formula           → carbonyl       */
        const nextIsH = Boolean(next && next.t === 'h');
        const isLast = k === list.length - 1;
        const hasFollowingGroup = !isLast && !nextIsH;
        const written = atoms[cur].w || 0;
        // a carbon written with its hydrogens (CH3, C6H5, H3C) has them all
        // used up, so an O after it is a bridge; a bare C has room for C=O
        const bridge = hasFollowingGroup && (written > 0 || (el !== 'O' && el !== 'S'));
        const carbonyl = !nextIsH && !bridge && (el === 'O' || el === 'S') && hostEl === 'C' && (room(cur) - written) >= 2;
        const order = explicit || (carbonyl ? 2 : 1);
        const ownH = nextIsH ? next.n : 0;
        if (nextIsH) k += 1;               // that H belongs to this heteroatom
        for (let c = 0; c < n; c += 1) {
          const i = addAtom(el, ownH || null);
          link(cur, i, order);
          for (const ph of pend) link(ph, i, 1);
          pend = [];
          if (leadingH) { atoms[i].h = leadingH; atoms[i].w = leadingH; leadingH = 0; }
          if (first < 0) first = i;
          if (bridge) cur = i;             // the chain carries on through –O–
        }
        explicit = 0;
        run = null;
        continue;
      }
      run = [];
      for (let c = 0; c < n; c += 1) {
        const i = addAtom(el, null);
        link(cur, i, explicit || 1);
        for (const ph of pend) link(ph, i, 1);
        pend = [];
        if (leadingH) { atoms[i].h = leadingH; atoms[i].w = leadingH; leadingH = 0; }
        if (first < 0) first = i;
        run.push(i);
        cur = i;
      }
      explicit = 0;
    }
    return { first, last: cur };
  };
  const res = readList(tokens, 0, -1);
  void res;
  if (failed || !atoms.length) return null;
  if (atoms.length > 40) return null;
  if (!atoms.some((a) => a.el !== 'H')) return null;

  const organic = atoms.every((a) => ORGANIC.has(a.el)) && atoms.some((a) => a.el === 'C');
  for (const a of atoms) {
    if (a.w == null) a.w = a.h == null ? 0 : a.h;
    const val = VALENCE[a.el];
    const spare = val ? Math.max(0, val - a.bonds.reduce((x, y) => x + y, 0)) : 0;
    if (organic) a.h = a.h == null ? spare : Math.min(a.h, spare);
    else if (a.h == null) a.h = 0;
  }
  return { atoms, charge };
}

/** is this answer a chemical formula rather than a word or a sentence? */
export function looksLikeFormula(text) {
  return Boolean(parseFormula(text));
}

/** the molecular formula in Hill order: CH3CH2OH and C2H5OH both give C2H6O */
export function molecularFormula(text) {
  const p = parseFormula(text);
  if (!p) return null;
  const count = new Map();
  for (const a of p.atoms) {
    if (a.el === 'H') count.set('H', (count.get('H') || 0) + 1);
    else {
      count.set(a.el, (count.get(a.el) || 0) + 1);
      if (a.h) count.set('H', (count.get('H') || 0) + a.h);
    }
  }
  const keys = [...count.keys()];
  const order = keys.filter((e) => e === 'C')
    .concat(keys.filter((e) => e === 'H'))
    .concat(keys.filter((e) => e !== 'C' && e !== 'H').sort());
  const hill = order.filter((e) => count.get(e)).map((e) => `${e}${count.get(e) > 1 ? count.get(e) : ''}`).join('');
  return { hill, count, size: p.atoms.length, charge: p.charge };
}

/**
 * How the hydrogens sit on the heavy atoms. A ketone and an aldehyde sharing a
 * molecular formula have completely different profiles:
 *   CH3COCH3 → C3 C0 C3 O0 · CH3CH2CHO → C3 C2 C1 O0 · CH3CH(OH)CH3 → C3 C1 C3 O1
 */
export function hydrogenProfile(text) {
  const p = parseFormula(text);
  if (!p) return null;
  return p.atoms.filter((a) => a.el !== 'H').map((a) => `${a.el}${a.h || 0}`).sort().join(' ');
}

/**
 * Is this a molecular formula with no structural information in it? "C2H6O"
 * says how many atoms there are and nothing about how they are joined, so it
 * can never be the answer to a question that asks for a structure — ethanol and
 * dimethyl ether share it.
 */
export function isBareMolecularFormula(text) {
  if (!parseFormula(text)) return false;
  const body = plainFormula(String(text ?? '')).replace(/\s+/g, '');
  // any hint of a skeleton — a bond mark, a bracket, a page of repetitions
  if (/[-=#()\[\]]/.test(body)) return false;
  const runs = body.match(/[A-Z][a-z]?\d*/g) || [];
  const seen = new Set();
  for (const r of runs) {
    const el = r.match(/^[A-Z][a-z]?/)[0];
    if (seen.has(el)) return false;      // CH3CH2OH writes C twice: a skeleton
    seen.add(el);
  }
  // every element written once, all counts explicit → a molecular formula
  const hydrogensStated = runs.some((r) => r.startsWith('H') && /\d/.test(r));
  return seen.size >= 2 && hydrogensStated;
}

/** same molecule, whatever layout or atom order it was typed in? */
export function sameFormula(a, b) {
  const fa = molecularFormula(a);
  const fb = molecularFormula(b);
  if (!fa || !fb) return false;
  if (fa.hill !== fb.hill) return false;
  if ((fa.charge || 0) !== (fb.charge || 0)) return false;
  return hydrogenProfile(a) === hydrogenProfile(b);
}

/**
 * Common names a student is just as likely to type as the formula. A structure
 * question must accept the name of the very same compound — and must never
 * accept the name of a different one.
 */
const COMMON_NAMES = {
  CH4: ['methane'], 'CH3CH3': ['ethane'], 'CH3CH2CH3': ['propane'], 'CH3CH2CH2CH3': ['butane', 'n-butane'],
  '(CH3)2CHCH(CH3)2': ['2,3-dimethylbutane', 'isobutane'.replace('iso', 'di')],
  CH3CH2OH: ['ethanol', 'ethyl alcohol'], 'C2H5OH': ['ethanol', 'ethyl alcohol'],
  'CH3CH(OH)CH3': ['propan-2-ol', 'isopropanol', 'isopropyl alcohol', '2-propanol'],
  '(CH3)3COH': ['2-methylpropan-2-ol', 'tert-butanol', 't-butanol', 'tertiary butyl alcohol'],
  'CH3CHO': ['acetaldehyde', 'ethanal'], 'CH3CH2CHO': ['propanal', 'propionaldehyde'],
  'C6H5CHO': ['benzaldehyde'], 'CH3COCH3': ['acetone', 'propanone', 'propan-2-one'],
  'CH3COOH': ['acetic acid', 'ethanoic acid'], 'CH3CH2COOH': ['propanoic acid', 'propionic acid'],
  HCHO: ['formaldehyde', 'methanal'], HCOOH: ['formic acid', 'methanoic acid'],
  'CH3CH=CH2': ['propene', 'propylene'], 'CH2=CH2': ['ethene', 'ethylene'],
  'C6H6': ['benzene'], 'C6H5CH3': ['toluene', 'methylbenzene'], 'C6H5OH': ['phenol'],
  'C6H5NH2': ['aniline', 'benzenamine'], 'C6H5OCH3': ['anisole', 'methoxybenzene'],
  'C6H5CH2NH2': ['benzylamine'], 'C6H5Cl': ['chlorobenzene'], 'C6H5NO2': ['nitrobenzene'],
  'C6H5COOH': ['benzoic acid'], 'C6H5Br': ['bromobenzene'],
  CH3Cl: ['chloromethane', 'methyl chloride'], 'CH3Br': ['bromomethane', 'methyl bromide'],
  'CH3I': ['iodomethane', 'methyl iodide'], 'CH3CH2Br': ['bromoethane', 'ethyl bromide'],
  'CH3CH2I': ['iodoethane', 'ethyl iodide'], CHCl3: ['chloroform', 'trichloromethane'],
  CHI3: ['iodoform', 'triiodomethane'], 'CCl4': ['carbon tetrachloride', 'tetrachloromethane'],
  'CH3CH2CH2Br': ['1-bromopropane', 'n-propyl bromide', 'propyl bromide'],
  'CH3CH2CH2I': ['1-iodopropane', 'propyl iodide'], 'CH3CH2CH2CH2I': ['1-iodobutane', 'butyl iodide'],
  'CH3CH2CH2NH2': ['propan-1-amine', 'propylamine', '1-propanamine'],
  CH3NH2: ['methylamine', 'methanamine'], 'CH3CH2NH2': ['ethylamine', 'ethanamine'],
  '(CH3)2NH': ['dimethylamine'], '(CH3)3N': ['trimethylamine'],
  'CH3CONH2': ['acetamide', 'ethanamide'], 'CH3COCl': ['acetyl chloride', 'ethanoyl chloride'],
  'CH3COOCH3': ['methyl acetate', 'methyl ethanoate'],
  'CH3CH2OC(CH3)3': ['tert-butyl ethyl ether', 'etb', '2-ethoxy-2-methylpropane'],
  'CH3OC2H5': ['ethyl methyl ether', 'methoxyethane'], 'C2H5OCH3': ['ethyl methyl ether', 'methoxyethane'],
  'C6H5–C6H5': ['biphenyl', 'diphenyl'], 'CHI3 ': ['iodoform'],
  HCl: ['hydrochloric acid'], HBr: ['hydrogen bromide'], HI: ['hydrogen iodide'],
  CO2: ['carbon dioxide'], 'H2SO4': ['sulphuric acid', 'sulfuric acid'], 'H3PO4': ['phosphoric acid'],
  'HNO3': ['nitric acid'], 'KOH': ['potassium hydroxide'], 'NaOH': ['sodium hydroxide'],
  PCC: ['pyridinium chlorochromate'], 'ZnCl2': ['zinc chloride', 'lucas reagent'],
  'NaCl': ['sodium chloride', 'common salt'], 'NaBr': ['sodium bromide'], 'NaI': ['sodium iodide'],
  'KCl': ['potassium chloride'], 'CCl2': ['dichlorocarbene', 'carbene'],
};

/* the table above is written the way a student types formulas, so index it by
   the same molecular-formula key the parser produces */
const NAME_INDEX = new Map();
/** the identity of a molecule for naming: molecular formula AND hydrogen layout,
 *  because propanal and acetone share C3H6O but are not the same compound */
const identity = (text) => {
  const f = molecularFormula(text);
  if (!f) return null;
  return `${f.hill}|${hydrogenProfile(text)}`;
};
for (const [key, names] of Object.entries(COMMON_NAMES)) {
  const id = identity(plainFormula(key).replace(/\s+/g, ''));
  if (!id) continue;
  NAME_INDEX.set(id, (NAME_INDEX.get(id) || []).concat(names));
}

/** every common name we know for this exact compound, in any layout */
function namesFor(formula) {
  const id = identity(formula);
  if (!id) return [];
  /* The model answer may ITSELF be a common name — “chloroform”, “propanone”.
     A name has no molecular formula, so the index found nothing for it and the
     “different compound” list then rejected the model answer as being a
     different compound from itself. A name is looked up in both directions. */
  const names = new Set(NAME_INDEX.get(id) || []);
  const own = normText(formula);
  for (const [, group] of NAME_INDEX) {
    if (!group.some((n) => normText(n) === own)) continue;
    for (const n of group) names.add(n);
  }
  return [...names];
}

/** names of OTHER compounds — never accepted for a structure answer */
const NOT_THIS_ONE = ['propanal', 'propionaldehyde', 'acetone', 'propanone', 'ethanol', 'propan-2-ol',
  'isopropanol', 'tert-butanol', 'butanal', 'butanone', 'methanol', 'ethanal', 'acetaldehyde',
  'formaldehyde', 'benzene', 'toluene', 'phenol', 'aniline', 'propene', 'ethene', 'ethane', 'propane',
  'butane', 'acetic acid', 'ethanoic acid', 'benzoic acid', 'chloroform', 'iodoform', 'methane'];

/**
 * Does the student's answer name the model answer's compound?
 *   "propanone" for CH3COCH3 → yes; "propanal" for the same → no, it is the one
 *   carbon-shifted isomer and saying so is more useful than "nothing matches".
 */
export function nameMatch(raw, answer, question = '') {
  const v = normText(raw);
  const accepted = new Set();
  for (const n of namesFor(answer)) accepted.add(normText(n));
  // whole words only: "tribromophenol" is not "phenol"
  const has = (hay, needle) => {
    const n = normText(needle);
    if (!n) return false;
    const at = hay.indexOf(n);
    if (at < 0) return false;
    const before = at === 0 ? ' ' : hay[at - 1];
    const after = at + n.length >= hay.length ? ' ' : hay[at + n.length];
    return /[^a-z0-9]/.test(before) && /[^a-z0-9]/.test(after);
  };
  const padded = ` ${v} `;
  if (accepted.size && [...accepted].some((n) => padded.includes(` ${normText(n)} `) || v === normText(n))) return { ok: true };
  // did they name a different compound of the same family?
  const said = NOT_THIS_ONE.find((n) => has(v, n));
  /* …and it must not be the model answer itself. Without this guard the message
     read “chloroform is a different compound — this question is asking for
     chloroform”, which is nonsense, and the correct answer was marked wrong. */
  /* The "wrong compound" complaint only makes sense when the question asks for a
     COMPOUND. When the model answer is a named TEST or PROCEDURE, a word inside it
     is part of the answer, not a rival to it: the iodoform TEST is not ruled out
     because "iodoform" is a compound name, and neither is "Fehling's solution"
     ruled out by "solution". */
  const asksForCompound = !/\b(test|reaction|synthesis|reduction|oxidation|hydrolysis|electrolysis|titration|process|method|rule|effect|reagent|condition|principle|theory|order|series|structure of the|name the|give the name)\b/i.test(`${answer} ${question}`);
  if (said && asksForCompound && normText(said) !== normText(answer) && !accepted.has(normText(said))) return { ok: false, said };
  return { ok: null };
}

/** kept for older callers: the molecular formula of a text, or null */
export function formulaKey(text) {
  const f = molecularFormula(text);
  if (!f) return null;
  return { key: f.hill, hydrogens: f.count.get('H') || 0, atoms: f.size, unsaturation: 0, sign: f.charge };
}

/** words that mean the opposite of another word, for "you said the opposite" verdicts */
const ANTONYMS = [
  ['weak', 'strong'], ['increase', 'decrease', 'fall', 'rise'], ['positive', 'negative'],
  ['higher', 'lower'], ['more', 'less'], ['greater', 'smaller'], ['spontaneous', 'nonspontaneous'],
  ['exothermic', 'endothermic'], ['acidic', 'basic'], ['oxidising', 'reducing'], ['oxidizing', 'reducing'],
  ['soluble', 'insoluble'], ['stable', 'unstable'], ['fast', 'slow'], ['polar', 'nonpolar'],
  ['feasible', 'infeasible'], ['reducing', 'nonreducing'], ['possible', 'impossible'],
];
const NO_NEGATION = /\b(not|no|never|cannot|can't|doesn't|does not|isn't|is not|unlike|than)\b/;

/** did they assert the opposite of the model answer? */
function saysOpposite(raw, cur) {
  const typed = new Set(contentWords(raw));
  const wanted = new Set(contentWords([cur.a, ...(cur.steps || [])].join(' ')));
  const text = ` ${normText(raw)} `;
  for (const group of ANTONYMS) {
    for (const w of group) {
      if (!typed.has(stem(w))) continue;              // they did not use this word
      if (wanted.has(stem(w))) continue;              // the model answer uses it too
      const partner = group.find((x) => x !== w);
      if (!partner || !wanted.has(stem(partner))) continue;  // not a relevant pair
      if (text.includes(` not ${w} `) || text.includes(` no ${w} `) || text.includes(`never ${w} `)) continue;
      return partner;
    }
  }
  return null;
}

/** how many of the student's meaningful words also appear in the model answer */
export function overlap(raw, cur) {
  const ref = new Set(contentWords([cur.a, ...(cur.steps || []), ...(cur.accept || []).filter((x) => typeof x === 'string')].join(' ')));
  const typed = contentWords(raw);
  const hits = typed.filter((w) => ref.has(w));
  const anchor = new Set(contentWords(cur.a));
  const anchorHits = hits.filter((w) => anchor.has(w));
  return { typed, hits, anchorHits, ref, ratio: typed.length ? hits.length / typed.length : 0 };
}

/**
 * @returns {{ok: boolean, why: string}} verdict plus a one-line reason
 */
/* ---------------- a number is a number, however it is spelled --------------- */
const NUMBER_WORD = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
  zero: 0, nil: 0, nought: 0,
  // ordinals, because an order is usually stated as one: “first order”
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6,
  zeroth: 0, naught: 0,
};
const NUMBER_NAME = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

/**
 * The number an answer is asserting, or null.
 *
 * “zero” and “0” are the same answer, and so are “2” and “two”. A one-character
 * word is discarded by the content-word pass as too short to be meaningful, so
 * a model answer of “zero” used to reject “0” with “that is too short to check”
 * — while the very same question accepted “zero”. Answers that ARE numbers are
 * now compared as numbers before any vocabulary rule sees them.
 */
export function assertedNumber(raw) {
  const t = normText(raw)
    .replace(/\b(?:is|are|comes to|equals|=|of order)\b/g, ' ')
    // only a suffix on a DIGIT is an ordinal suffix — without the lookbehind
    // this turned “first” into “fir” and “nth” into “n”
    .replace(/(?<=\d)(?:st|nd|rd|th)\b/g, '')
    .replace(/[^a-z0-9.\s-]/g, ' ')
    .replace(/\s+/g, ' ').trim();
  if (!t) return null;
  const m = t.match(/^-?\d+(?:\.\d+)?$/);
  if (m) return Number(m[0]);
  const w = t.match(/^-?([a-z]+)$/);
  if (w && Object.prototype.hasOwnProperty.call(NUMBER_WORD, w[1])) return NUMBER_WORD[w[1]];
  return null;
}

/* An admission of not knowing is not an answer. Saying so is far kinder than
   "nothing you wrote appears in the model answer". The second alternative
   catches the same admission dressed up in a sentence — “I have not studied
   this chapter yet” — which used to score as a real answer because it happened
   to share a stray word with the model. */
const GIVING_UP = new RegExp(
  '^(idk|i dk|i dont know|i don\'t know|dont know|don\'t know|dk|no idea|not sure|unsure|i have no idea|idts|skip|pass|\\?+)$'
  + '|\\b(?:have|has|had|did|do)\\s+not\\s+(?:studied|learnt|learned|read|covered|revised|prepared)\\b'
  + '|\\bnot\\s+(?:studied|learnt|learned|covered)\\b'
  + '|\\bi\\s+(?:don\'t|dont|do not)\\s+know\\b'
  + '|\\bno\\s+idea\\b|\\b(?:can\'t|cannot)\\s+remember\\b', 'i');

export function gradeText(cur, raw) {
  const v = normText(raw);
  if (!v) return { ok: false, why: 'empty' };
  // an apostrophe may be typed straight or curly
  const plain = String(raw).trim().replace(/[\u2018\u2019`]/g, "'").replace(/[.!\u2026]+$/, '');
  if (GIVING_UP.test(plain)) return { ok: false, why: 'not attempted' };
  const a = normText(cur.a);

  /* A numeric answer is compared as a NUMBER, before any vocabulary rule can
     call a short spelling “too short”. The answer may be given with or without
     “order”: “0”, “zero”, “zero order”, “order 0”, “zeroth order”. */
  const wantNum = assertedNumber(cur.a);
  if (wantNum !== null) {
    /* “zero order”, “2nd order”, “first order”: the stated order must agree.
       This is checked FIRST because the generic word-overlap pass happily
       matched “order 1” against the “1 − n = 1” printed in the worked solution,
       and marked a wrong order as correct. */
    // “zero order” / “0th order” / “order 0” / “order is one” — either side
    const ord = v.match(/\b(\d+|[a-z]+)\s*(?:st|nd|rd|th)?\s*order\b/)
      || v.match(/\border\s*(?:is\s*)?(\d+|[a-z]+)\b/);
    const ordNum = ord ? assertedNumber(ord[1]) : null;
    if (ordNum !== null) {
      return ordNum === wantNum
        ? { ok: true, why: 'the same number, said as an order' }
        : { ok: false, why: `that is order ${ordNum}; the units give order ${wantNum}` };
    }
    const saidNum = assertedNumber(raw);
    if (saidNum === wantNum) return { ok: true, why: 'the same number, in another spelling' };
    if (saidNum !== null) {
      // a bare wrong number is never a “too short” or a near miss — name it
      return { ok: false, why: wantNum === 0
        ? `that is not the order here: a plain ${String(cur.unit || 'mol L⁻¹ s⁻¹')} means order 0, not ${saidNum}`
        : `that is ${saidNum}; the answer is ${wantNum}` };
    }
    if (NUMBER_NAME.includes(v)) return { ok: false, why: 'a different number from the model answer' };
  }

  /* "no reaction" is a verdict, not a keyword: accept the phrase and its
     equivalents, and never let a stem built from the answer itself match. */
  if (/^no reaction$/i.test(String(cur.a))) {
    const t = ` ${v} `;
    if (/ (no reaction|noreaction|no react|does not react|doesn't react|no change|none|nothing happens) /.test(t)) return { ok: true, why: 'no reaction, as the model answer says' };
    return { ok: false, why: 'this pair does react, or your answer was not "no reaction"' };
  }

  // 1. answers the template explicitly lists as synonyms
  for (const acc of cur.accept || []) {
    if (acc instanceof RegExp) { if (acc.test(String(raw))) return { ok: true, why: 'accepted alternative' }; continue; }
    const n = normText(acc);
    if (!n) continue;
    const ansWords = v.split(/\s+/).filter(Boolean).length;
    /* A short synonym (“water”, “no”) inside a long sentence does not make that
       sentence an answer: “sodium reacts with water to give hydrogen” contains
       “water” and says nothing about a Grignard reagent. Whole-word equality is
       the only acceptance for a ONE-WORD synonym; a longer phrase may appear
       inside a sentence, as in “it is a colligative property”. */
    const whole = v === n || (` ${v} `).includes(` ${n} `);
    if (whole && (n.includes(' ') || ansWords <= 6)) return { ok: true, why: 'accepted alternative' };
    if (n.length >= 4 && v.includes(n) && !n.includes(' ') && ansWords <= 6) return { ok: true, why: 'accepted alternative' };
  }

  // 2. contradictions the template forbids outright
  for (const bad of cur.forbid || []) {
    const rx = bad instanceof RegExp ? bad : new RegExp(String(bad), 'i');
    if (rx.test(String(raw))) return { ok: false, why: 'contradicts the answer' };
  }

  /* 3. yes / no — but a verdict given WITH ITS REASON is still the verdict.
     This used to reject anything longer than eight words as “not a yes/no
     answer”, so “It is negative, because Ea is positive” — a better answer than
     the one-word version — was marked wrong. The verdict is read from the whole
     answer now; extra reasoning is a bonus, never a disqualification. */
  if (isYesNo(cur.a)) {
    const want = YESNO[a.split(' ')[0]];
    const words = v.split(' ');
    for (const w of words) {
      const key = w.replace(/[^a-z']/g, '');
      if (!YESNO[key]) continue;
      // “not spontaneous” is a verdict for “spontaneous”, not a bare “no”
      const idx = words.indexOf(w);
      if (key === 'no' && YESNO[words[idx + 1]?.replace(/[^a-z']/g, '')]) continue;
      return { ok: YESNO[key] === want, why: YESNO[key] === want ? 'yes/no matches' : 'yes/no does not match' };
    }
    return { ok: false, why: 'no yes/no verdict found' };
  }

  // 4. a RANKING: compare the two chains token by token, ignoring formatting
  if (/\s>\s/.test(String(cur.a))) {
    const want = String(cur.a).split('>').map((x) => normText(x).replace(/[^a-z0-9+()]/g, ''));
    const got = String(raw).split('>').map((x) => normText(x).replace(/[^a-z0-9+()]/g, '')).filter(Boolean);
    if (got.length !== want.length) return { ok: false, why: `a ranking needs ${want.length} items, ${got.length} given` };
    const wrong = want.findIndex((w, i) => w !== got[i]);
    if (wrong === -1) return { ok: true, why: 'the order is right' };
    return { ok: false, why: `item ${wrong + 1} is in the wrong place` };
  }

  // 4a. a structure question answered by NAME: "propanone" for CH3COCH3 is
  // right, "propanal" is the one-carbon-shifted isomer and is not
  if ((cur.strict === undefined ? true : cur.strict) && normText(cur.a)) {
    const named = nameMatch(raw, cur.a, cur.q);
    if (named.ok === true) return { ok: true, why: 'named the same compound as the model answer' };
    if (named.ok === false) return { ok: false, why: `${named.said} is a different compound — this question is asking for ${String(cur.a)}` };
  }

  // 4b. a closed set the answer belongs to: naming a DIFFERENT member of it is
  // the wrong option, not a near miss ("SN2" is not a paraphrase of "SN1")
  {
    const group = WORD_SETS.find((ws) => ws.some((w) => normText(w) === a));
    if (group) {
      const said = group.filter((w) => {
        const n = normText(w);
        if (!n || n === a) return false;
        const at = v.indexOf(n);
        if (at < 0) return false;
        return !/\b(not|no|never|neither)\s+$/.test(v.slice(Math.max(0, at - 12), at));
      });
      if (said.length && !(` ${v} `).includes(` ${a} `)) {
        const opp = ANTONYMS.some((g) => g.includes(a) && g.includes(normText(said[0])));
        if (opp) return { ok: false, why: `says the opposite of the model answer (it is ${a}, not this)` };
        return { ok: false, why: `that is ${said[0]}, not ${a} — the two are different` };
      }
    }
  }

  // 5. the model answer, said in the student's own words
  /* NEGATION IS PART OF THE ANSWER. “not feasible” and “feasible” are opposite
     verdicts, and “no hydrogen” is not “hydrogen”. If the model answer carries a
     negation and the student's answer does not, the student has said the
     opposite of what was asked — whatever else the two share. */
  /* A negation has two spellings: a separate word (“not feasible”) and a
     prefix inside one (“infeasible”, “impossible”, “insoluble”, “non-polar”).
     Both count as saying the negation — but only when the word really carries
     it, so this is a small list of the prefixes chemistry actually uses, not
     “every word beginning with im”. */
  const NEGATED = /\b(not|no|never|cannot|can't|none|neither|without)\b|\b(?:in|im|un|non|il|ir)(?:feasible|possible|soluble|stable|polar|spontaneous|reactive|coloured|colored|oxidising|oxidizing|reducing|electrolyte|conductor|aromatic|biodegradable)\w*\b/;
  /* The negation may be spelled inside a word — “infeasible” for “not
     feasible”, “nonspontaneous” for “not spontaneous”. That is the SAME claim,
     so it is accepted outright. */
  const NEG_PREFIX = (neg, pos) => new RegExp(`\\b(?:${neg})${pos}\\w*\\b`);
  const PREFIXED = { feasible: 'in', possible: 'im', soluble: 'in', stable: 'un', polar: 'non',
    spontaneous: 'non', reactive: 'un', coloured: 'un', colored: 'un' };
  if (NEGATED.test(a)) {
    const bareA = a.replace(NEGATED, ' ').replace(/\s+/g, ' ').trim();
    for (const [pos, pre] of Object.entries(PREFIXED)) {
      if (!bareA.split(/\s+/).includes(pos)) continue;
      if (NEG_PREFIX(pre, pos).test(v)) return { ok: true, why: 'the same negation, spelled inside the word' };
    }
  }
  if (NEGATED.test(a) && !NEGATED.test(v)) {
    const bare = a.replace(NEGATED, ' ').replace(/\s+/g, ' ').trim();
    if (bare && (v === bare || (` ${v} `).includes(` ${bare} `) || contentWords(bare).every((w) => v.includes(w)))) {
      return { ok: false, why: `the model answer says “${String(cur.a).trim()}” — your answer has lost the “not”` };
    }
  }

  /* A one-word model answer inside a long sentence: the sentence must actually
     be ABOUT that word. “Sodium reacts with water to give hydrogen” contains
     “water” but is not an answer about a Grignard reagent, so the model word has
     to be a real share of the answer, not a passing mention. */
  if (a && (v === a || ((` ${v} `).includes(` ${a} `) && (a.includes(' ') || v.split(/\s+/).filter(Boolean).length <= 8)))) {
    return { ok: true, why: 'matches the model answer' };
  }
  // without its locants: "tribromophenol" for "2,4,6-tribromophenol"
  const bare = a.replace(/^[0-9,\-.\s]+/, '').trim();
  if (bare && bare !== a && (v === bare || v.includes(bare)) && bare.length >= 5) return { ok: true, why: 'name matches (locants omitted)' };

  // an element symbol answered by its name: He / helium, N / nitrogen
  const ELEMENTS = { he: 'helium', li: 'lithium', be: 'beryllium', b: 'boron', c: 'carbon', n: 'nitrogen', o: 'oxygen', f: 'fluorine', ne: 'neon', na: 'sodium', mg: 'magnesium', al: 'aluminium', si: 'silicon', p: 'phosphorus', s: 'sulphur', cl: 'chlorine', ar: 'argon', k: 'potassium', ca: 'calcium', fe: 'iron', cu: 'copper', zn: 'zinc', br: 'bromine', i: 'iodine', ag: 'silver', hg: 'mercury', mn: 'manganese', cr: 'chromium', ni: 'nickel', co: 'cobalt', sn: 'tin', pb: 'lead' };
  const el = ELEMENTS[a.trim()];
  if (el && v.includes(el)) return { ok: true, why: 'element named in full' };
  if (ELEMENTS[v.trim()] && Object.entries(ELEMENTS).some(([sym, name]) => name === v.trim() && normText(sym) === a)) return { ok: true, why: 'element named in full' };

  // a formula written differently: spaces around bonds, lines instead of "=",
  // subscripts, the atoms in another order — all the same molecule.
  // The molecular formula alone is not enough (C3H6O is acetone AND propanal),
  // so the hydrogens on each heavy atom are compared too.
  const typedFormula = formulaKey(raw);
  const answerFormula = formulaKey(cur.a);
  const strictAnswer = Boolean(answerFormula) && (cur.strict === undefined ? true : Boolean(cur.strict));
  if (typedFormula && answerFormula) {
    // A bare molecular formula (C2H6O) is not a structure: ethanol and dimethyl
    // ether share it. Say so, and show the skeleton that was wanted.
    if (strictAnswer && isBareMolecularFormula(raw) && !isBareMolecularFormula(cur.a)) {
      return { ok: false, why: `that is a molecular formula (${typedFormula.key}), not the structure — write the skeleton as in ${String(cur.a)}` };
    }
    if (sameFormula(raw, cur.a)) return { ok: true, why: 'the formula is right, written in your own layout' };
    // A structure question is graded on the structure. When the model answer is
    // itself a formula, a different molecule is wrong however many key words it
    // shares — but a NAME for the same compound ("propene") was already
    // accepted further up, because a chemist would accept it too.
    if (strictAnswer) {
      if (typedFormula.key === answerFormula.key) {
        return { ok: false, why: `the atoms are right (${typedFormula.key}) but they are joined differently — that is a different molecule` };
      }
      return { ok: false, why: `that is ${typedFormula.key}, not ${answerFormula.key} — count the atoms again` };
    }
  }

  // a name the steps give as well: "propene" for "CH3CH=CH2"
  if (!typedFormula || !answerFormula) {
    const alternatives = new Set();
    for (const st of cur.steps || []) {
      const m = String(st).toLowerCase().match(/\b(?:that is|this is|i\.e\.|namely)\s+([a-z][a-z\- ]{3,30})/);
      if (m) alternatives.add(m[1].trim());
    }
    for (const alt of alternatives) if (alt && v.includes(alt)) return { ok: true, why: 'named the same compound as the model answer' };
  }

  const { typed, hits, anchorHits, ratio } = overlap(raw, cur);
  if (!typed.length) return { ok: false, why: 'too short' };
  const multiWord = a.includes(' ');
  const reasoning = cur.fmt === 'reasoning' || (cur.steps || []).join(' ').split(' ').length > 12;
  // the answer's own ideas must be present, unless this is a "why" question
  // where any two ideas from the worked solution count
  const distinctHits = new Set(hits).size;
  const anchorWords = contentWords(cur.a);
  // a single-word model answer ("weak") is shorthand for a whole argument, so a
  // reasoning answer is judged on the IDEAS in the worked solution, not on that
  // one word.
  /* For a WHY question, the answer must land on what the model answer is
     actually about — not merely share some vocabulary with the working. The
     yardstick is the model's own key word: “why does Wurtz fail with tertiary
     halides?” is answered by ELIMINATION, and an answer that discusses sodium
     and ether and alkanes without ever saying it has not answered the question.
     Long answers get the lower vocabulary threshold above, never a lower
     standard of relevance. */
  const anchorStems = new Set(contentWords(cur.a).filter((w) => w.length >= 3));
  const anchorHit = anchorStems.size > 0 && hits.some((h) => anchorStems.has(h));
  /* A short answer that names the key idea IS the answer — “elimination takes
     over” is three words and completely correct. A long answer needs the key
     idea PLUS supporting hits, because length offers no excuse for missing it. */
  const enough = reasoning
    ? (anchorHit && (distinctHits >= 2 || typed.length <= 4))
    : (multiWord ? distinctHits >= Math.max(2, Math.ceil(anchorWords.length / 2)) : anchorHits.length >= 1);
  const anchored = reasoning
    ? (distinctHits >= 2 || typed.length <= 6)
    : anchorHits.length >= 1;
  /* “Most of what they wrote must be on topic.”
     A LONG answer necessarily contains words the two-line worked solution never
     uses — the reason, the mechanism, the consequences — and on a two-line
     model that made the threshold 0.34 impossible for a full-sentence answer
     that was completely correct. The share required falls as the answer grows,
     because there is genuinely more to say than the model says; a keyword
     puddle still fails on `enough`/`anchored`, and a short answer still has to
     be almost entirely on topic. */
  const tidyFloor = typed.length >= 24 ? 0.14 : typed.length >= 12 ? 0.2 : 0.34;
  const tidy = ratio >= tidyFloor;
  if (enough && anchored && tidy) {
    const opposite = saysOpposite(raw, cur);
    if (opposite) return { ok: false, why: `says the opposite of the model answer (it is ${opposite}, not this)` };
    return { ok: true, why: 'covers the key ideas' };
  }
  if (!hits.length) return { ok: false, why: 'nothing in the answer matches the model answer' };
  return { ok: false, why: 'missing a key idea' };
}

/**
 * The tappable options for a question, when it really has a small closed set of
 * answers (yes/no, a ranking, or a list the question itself names). Returns []
 * when free typing is the honest answer — never a bank of irrelevant words.
 */
export function optionsFor(cur) {
  // an ORDER question is answered by tapping the items in a sequence, so its
  // "options" are the items themselves — never a single-choice list
  if (/\s>\s/.test(String(cur.a ?? ''))) {
    const items = String(cur.a).split('>').map((x) => x.trim()).filter(Boolean);
    for (let i = items.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
    return items;
  }
  if (Array.isArray(cur.options) && cur.options.length) {
    // the real answer must be among them, otherwise they are noise
    const key = normText(cur.a).replace(/[^a-z0-9+()]/g, '');
    const fits = cur.options.some((o) => {
      const n = normText(o).replace(/[^a-z0-9+()]/g, '');
      return n && (n === key || key.startsWith(n) || n.startsWith(key) || key.includes(n) || n.includes(key));
    });
    if (fits) return cur.options.slice(0, 6);
  }
  // "explain why" answers are prose: a bank of chips would just be guesswork
  if (cur.fmt === 'reasoning' && !isYesNo(String(cur.a ?? ''))) return [];
  const a = String(cur.a ?? '');
  const shuf = (list) => { const out = list.slice(); for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; };
  if (typeof cur.a === 'number') return [];
  if (/^(yes|no)$/i.test(a.trim())) return ['yes', 'no'];
  if (/^(no reaction|reaction)$/i.test(a.trim())) return ['no reaction', 'a reaction happens'];
  // a ranking: the items of the answer, shuffled
  const q = String(cur.q || '');
  const species = speciesIn(q);
  const norm = (s) => normText(s).replace(/[^a-z0-9+()]/g, '');
  const answerKey = norm(a).slice(0, 12);
  const candidates = [];
  // "…prefer: SN1, SN2, both or neither?"  /  "Answer feasible or not feasible."
  const afterColon = q.match(/[:\u2014]\s*([^?:]{3,110})\?/);
  const afterAnswer = q.match(/\banswer\s+["“']?([^?.!]{2,90})/i);
  const afterBracket = q.match(/\((?:answer:?\s*)?([a-z0-9 ,/⁺⁻²³]{2,40})\)/i);
  // two quoted alternatives, e.g. Answer "positive, not spontaneous" or "negative, spontaneous".
  const quoted = q.match(/[\u201c"]([^\u201d"]{2,40})[\u201d"]\s*or\s*[\u201c"]([^\u201d"]{2,40})[\u201d"]/);
  if (quoted) candidates.push(quoted[1].trim(), quoted[2].trim());
  for (const m of [afterColon, afterAnswer]) {
    if (!m) continue;
    const parts = m[1].replace(/["“”']/g, '').split(/\s+or\s+|,\s*|\s*\/\s*/i).map((s) => s.trim()).filter((s) => s && s.length <= 24);
    if (parts.length >= 2 && parts.length <= 6) candidates.push(...parts);
  }
  if (afterBracket) {
    const parts = afterBracket[1].split(/\s+or\s+|\s*\/\s*|,\s*/i).map((s) => s.trim()).filter(Boolean);
    if (parts.length === 2 && parts.every((p) => p.length <= 14)) candidates.push(...parts);
  }
  let uniq = [...new Set(candidates.map((c) => c.replace(/\.$/, '')))];
  // "which of these…" questions name their candidates; offer exactly those
  if (uniq.length < 2) {
    const words = q.split(/[^A-Za-z0-9\u2080-\u2089\u00b2\u00b3\u207a\u207b()']+/).filter(Boolean);
    const named = [];
    for (let i = 0; i < words.length; i += 1) {
      const w = words[i];
      if (!/^[A-Z]/.test(w)) continue;
      // a two-letter capital that is really an element formula (He, Li, Mg) counts
      if (w.length > 2 || !/^[A-Z][a-z]?$/.test(w)) continue;   // element symbols or one short word
      named.push(w.replace(/^.*:/, '').replace(/[.,;:!?]+$/, '').replace(/:.*$/, ''));
    }
    const BORING = /^(Which|What|Why|Is|Does|How|In|At|The|A|An|If|For|Two|From|Answer|Type|Name|Give|At|K|Pa|Kg|M|L|S|Kj|Mol|G|Cm|Mm|Nm|Dm|V|E|N|T)$/i;
    const counts = new Map();
    for (const x of named) counts.set(x, (counts.get(x) || 0) + 1);
    const setQ = [...counts.entries()]
      .filter(([x]) => !BORING.test(x) && normText(x).length >= 1)
      .map(([x]) => x);
    // a gas/element list (He, N2, CO2) is only a candidate list when the
    // question actually asks which of them something is — otherwise it is just
    // data in the stem
    const asksWhich = /\bwhich\b|\bmost\b|\bleast\b|\bstrongest\b|\bweakest\b|\bhighest\b|\blowest\b/i.test(q);
    if (asksWhich) {
      // drop the stem's units and connectives, then take the names it lists
      const names = setQ.filter((x) => !/^(At|In|For|If|Two|The|Answer|Type|Name|Give|K|Pa|Kg|M|L|S|V|E|N|T|Cm|Mm|Dm|Nm|Mol|G)$/i.test(x));
      if (names.length >= 1 && names.length <= 5) {
        uniq = [...new Set(names.concat(speciesIn(q)))];
      }
    }
  }
  // an element or halogen asked for by symbol: F, Cl, Br, I / the common few
  if (uniq.length < 2 && /^(F|Cl|Br|I|S|P|C|N|O|H)$/i.test(a.trim())) {
    uniq = ['F', 'Cl', 'Br', 'I'];
  }
  // fall back to a shared vocabulary when the question asks for one of its words
  if (uniq.length < 2) {
    const words = new Set(normText(q).split(' '));
    const hit = WORD_SETS.find((ws) => {
      const inQ = ws.filter((w) => w.split(' ').every((p) => words.has(p)));
      const ans = ws.some((w) => {
        const n = norm(w).replace(/[^a-z0-9+()]/g, '');
        return n.length >= 3 && (normText(a).replace(/[^a-z0-9+()]/g, '') === n
          || normText(a).replace(/[^a-z0-9+()]/g, '').startsWith(n));
      });
      return inQ.length >= 2 && ans;
    });
    if (hit) uniq = hit.slice();
  }
  if (uniq.length < 2) {
    // the question itself must name one of the vocabulary's words, otherwise a
    // set could attach to a question that has nothing to do with it
    const qn = ` ${normText(q)} `;
    const set = WORD_SETS.find((ws) => ws.some((w) => {
      const n = norm(w);
      return n.length >= 3 && qn.includes(` ${n.split(' ')[0]}`) && !/\bnothing\b|\bnever\b/i.test(q);
    }) && ws.some((w) => {
      const n = norm(w).replace(/[^a-z0-9+()]/g, '');
      const parts = answerKey.split('/');
      return parts.some((p) => p && (p === n || p.startsWith(n) || n.startsWith(p)));
    }));
    if (set) uniq = set.slice();
  }

  if (uniq.length < 2 && species.length >= 2 && species.length <= 5 && /\bamong\b|\bwhich of\b|\bthese\b|\bstrongest\b|\bweakest\b/i.test(q)) {
    uniq = species.slice();
  }
  if (uniq.length < 2 || uniq.length > 6) return [];
  // only offer them if the real answer is genuinely one of them
  const normOpt = (o) => norm(o).replace(/[^a-z0-9+()]/g, '');
  const parts = answerKey.split('/').filter(Boolean).map((x) => x.replace(/^(a|an|the)/, '')).filter(Boolean);
  const same = (o) => {
    const n = normOpt(o).replace(/^(a|an|the)/, '');
    if (!n) return false;
    return parts.some((p) => p && (p === n || p.startsWith(n) || n.startsWith(p) || p.includes(n) || n.includes(p)));
  };
  return uniq.some(same) ? uniq : [];

}
