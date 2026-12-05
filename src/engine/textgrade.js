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
    .replace(/[\u2080-\u2089]/g, (c) => SUB[c] || c)
    .replace(/[\u2070-\u2079]/g, (c) => SUP[c] || c)
    .replace(/[\u207b]/g, '-')
    .replace(/[\u207a]/g, '+')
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

const stem = (w) => {
  if (w.length <= 4) return w;
  return w.replace(/(ies)$/, 'y').replace(/(ses|es)$/, 's').replace(/(ing|ed|es|s)$/, '').replace(/e$/, '') || w;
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
const isYesNo = (a) => Boolean(YESNO[normText(a).split(' ')[0]]);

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

/** order of the atoms in a formula, e.g. CH3CH=CH2 -> "c2h6" style key */
const FORMULA_RE = /[A-Z][a-z]?\d*|[()=#\-+]/g;

/** a canonical key for a chemical formula, or null when the text is not one */
export function formulaKey(text) {
  const raw = String(text || '')
    .replace(/[\u2080-\u2089]/g, (c) => SUB[c] || c)
    .replace(/[\u00b9\u00b2\u00b3]/g, (c) => ({ '\u00b9': '1', '\u00b2': '2', '\u00b3': '3' }[c] || c))
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/[\u00b7\u00d7]/g, '.');
  if (!/[A-Za-z]/.test(raw)) return null;
  if (!/^[\sA-Za-z0-9()=#.\-+\u207a\u207b\u00b9\u00b2\u00b3/]*$/.test(raw)) return null;
  const toks = raw.match(FORMULA_RE);
  if (!toks) return null;
  // a formula has to look like one: element symbols, digits, and bond symbols
  const atoms = [];
  let dashes = 0;
  let sign = '';
  for (const t of toks) {
    if (/^[()=#\-+]$/.test(t)) { if (t === '-') dashes += 1; if (t === '+' || t === '\u207a') sign = '+'; if (t === '\u207b') sign = '-'; continue; }
    const m = t.match(/^([A-Z][a-z]?)(\d*)$/);
    if (!m) return null;
    atoms.push({ el: m[1], n: m[2] ? Number(m[2]) : 1 });
  }
  if (!atoms.length) return null;
  // count every element; drop hydrogens because they are written implicitly
  const count = new Map();
  for (const { el, n } of atoms) count.set(el, (count.get(el) || 0) + n);
  const heavy = [...count.entries()].filter(([el]) => el !== 'H').sort(([a], [b]) => (a < b ? -1 : 1));
  if (!heavy.length) return null;
  return {
    key: heavy.map(([el, n]) => `${el}${n}`).join(''),
    hydrogens: count.get('H') || 0,
    atoms: heavy.reduce((sum, [, n]) => sum + n, 0),
    unsaturation: dashes,
    sign,
  };
}

/** two ways of writing one molecule? CH3-CH=CH2 and CH3CH=CH2 are the same */
export function sameFormula(a, b) {
  const fa = formulaKey(a);
  const fb = formulaKey(b);
  if (!fa || !fb) return false;
  if (fa.key !== fb.key || fa.atoms !== fb.atoms || fa.sign !== fb.sign) return false;
  if (fa.hydrogens && fb.hydrogens && fa.hydrogens !== fb.hydrogens) return false;
  return true;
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
/* An admission of not knowing is not an answer. Saying so is far kinder than
   "nothing you wrote appears in the model answer". */
const GIVING_UP = /^(idk|i dk|i dont know|i don't know|dont know|don't know|dk|no idea|not sure|unsure|i have no idea|idts|skip|pass|\?+)$/i;

export function gradeText(cur, raw) {
  const v = normText(raw);
  if (!v) return { ok: false, why: 'empty' };
  // an apostrophe may be typed straight or curly
  const plain = String(raw).trim().replace(/[\u2018\u2019`]/g, "'").replace(/[.!\u2026]+$/, '');
  if (GIVING_UP.test(plain)) return { ok: false, why: 'not attempted' };
  const a = normText(cur.a);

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
    if (v === n || (` ${v} `).includes(` ${n} `) || (n.length >= 4 && v.includes(n))) return { ok: true, why: 'accepted alternative' };
  }

  // 2. contradictions the template forbids outright
  for (const bad of cur.forbid || []) {
    const rx = bad instanceof RegExp ? bad : new RegExp(String(bad), 'i');
    if (rx.test(String(raw))) return { ok: false, why: 'contradicts the answer' };
  }

  // 3. yes / no
  if (isYesNo(cur.a)) {
    const want = YESNO[a.split(' ')[0]];
    const words = v.split(' ');
    if (words.length > 8) return { ok: false, why: 'not a yes/no answer' };
    for (const w of words.slice(0, 4)) if (YESNO[w]) return { ok: YESNO[w] === want, why: YESNO[w] === want ? 'yes/no matches' : 'yes/no does not match' };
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

  // 5. the model answer, said in the student's own words
  if (a && (v === a || (` ${v} `).includes(` ${a} `))) return { ok: true, why: 'matches the model answer' };
  // without its locants: "tribromophenol" for "2,4,6-tribromophenol"
  const bare = a.replace(/^[0-9,\-.\s]+/, '').trim();
  if (bare && bare !== a && (v === bare || v.includes(bare)) && bare.length >= 5) return { ok: true, why: 'name matches (locants omitted)' };

  // an element symbol answered by its name: He / helium, N / nitrogen
  const ELEMENTS = { he: 'helium', li: 'lithium', be: 'beryllium', b: 'boron', c: 'carbon', n: 'nitrogen', o: 'oxygen', f: 'fluorine', ne: 'neon', na: 'sodium', mg: 'magnesium', al: 'aluminium', si: 'silicon', p: 'phosphorus', s: 'sulphur', cl: 'chlorine', ar: 'argon', k: 'potassium', ca: 'calcium', fe: 'iron', cu: 'copper', zn: 'zinc', br: 'bromine', i: 'iodine', ag: 'silver', hg: 'mercury', mn: 'manganese', cr: 'chromium', ni: 'nickel', co: 'cobalt', sn: 'tin', pb: 'lead' };
  const el = ELEMENTS[a.trim()];
  if (el && v.includes(el)) return { ok: true, why: 'element named in full' };
  if (ELEMENTS[v.trim()] && Object.entries(ELEMENTS).some(([sym, name]) => name === v.trim() && normText(sym) === a)) return { ok: true, why: 'element named in full' };

  // a formula written differently: spaces around bonds, lines instead of "=",
  // subscripts, the atoms in another order — all the same molecule
  const typedFormula = formulaKey(raw);
  const answerFormula = formulaKey(cur.a);
  if (typedFormula && answerFormula) {
    if (sameFormula(raw, cur.a)) return { ok: true, why: 'the formula is right, written in your own layout' };
    if (typedFormula.key === answerFormula.key && typedFormula.atoms === answerFormula.atoms
      && !typedFormula.hydrogens) {
      return { ok: false, why: 'the atoms are right but the hydrogens do not balance — count them' };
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
  const enough = reasoning
    ? (distinctHits >= 2 || (typed.length <= 6 && distinctHits >= 2) || (typed.length <= 3 && distinctHits >= 1))
    : (multiWord ? distinctHits >= Math.max(2, Math.ceil(anchorWords.length / 2)) : anchorHits.length >= 1);
  const anchored = reasoning
    ? (distinctHits >= 2 || typed.length <= 6)
    : anchorHits.length >= 1;
  const tidy = ratio >= 0.34;   // most of what they wrote must be on topic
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
