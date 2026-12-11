// ============ Organic: mechanisms, reagents, products, tests, reasoning ============
import { pick, num, txt } from './_helpers.js';

const SUP = { 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };

/** helper: a "which reagent?" or "name the product" question from a case table */
/** Compare a typed organic product loosely: spacing, dashes and subscripts do not matter. */
function gradeProduct(given, want) {
  const norm = (x) => String(x).toLowerCase()
    .replace(/[₀-₉]/g, (c) => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c)))
    .replace(/[\s–\-—=+.,]/g, '');
  const g = norm(given);
  const w = norm(want);
  if (!g) return false;
  if (/no\(reaction\)?$/.test(w)) return /^noreaction$|^noreaction$|noreaction/.test(g) || /^none$/.test(g);
  return g === w || g.includes(w);
}

const caseQ = (fmt, rows, build) => () => {
  const r = build(pick(rows));
  // When the same table can appear in several questions, hand the learner the
  // full list of possibilities as tappable options — that is the only way a
  // "which of these" question is fair to answer on a phone.
  if (!r.options && rows.length >= 3 && rows.length <= 6) {
    const uniq = [...new Set(rows.map((x) => String(x.p ?? x.m ?? x.res ?? x.car ?? x.colour ?? x.b ?? x.a ?? x.role ?? x.level ?? '')).filter(Boolean))];
    // only offer a table as options when its own values are the answers
    const ans = String(r.a);
    const fits = uniq.some((o) => o === ans || ans.startsWith(o) || o.startsWith(ans) || ans.includes(o));
    if (uniq.length >= 3 && uniq.length <= 6 && fits && uniq.length < 6) r.options = uniq;
  }
  return { fmt, ...r };
};

const RECIP = {
  /* ---------------- HALOALKANES ---------------- */
  'o-sn': [
    txt('direct', 'Which mechanism does (CH₃)₃C–Br prefer: SN1, SN2, both or neither?', 'SN1', ['Tertiary carbon: the 3° cation is stabilised by three alkyl groups.', 'Backside attack is blocked, so SN2 is out. Answer: SN1.'], /sn1/i),
    caseQ('direct', [
      { rx: '(CH₃)₃C–Br', m: 'SN1', why: 'tertiary — stable cation, blocked backside' },
      { rx: 'CH₃Cl', m: 'SN2', why: 'methyl — no steric hindrance at all' },
      { rx: 'CH₃CH₂–Br', m: 'SN2', why: 'primary — unhindered and the cation is too unstable' },
      { rx: '(CH₃)₂CH–Cl', m: 'both', why: 'secondary — genuinely in between SN1 and SN2' },
      { rx: 'C₆H₅CH₂Cl', m: 'SN1', why: 'benzylic — resonance-stabilised cation' },
      { rx: 'CH₂=CH–Cl', m: 'neither', why: 'vinylic — C–Cl has double-bond character' },
      { rx: 'C₆H₅Cl', m: 'neither', why: 'aryl — inert to both routes' },
    ], (c) => ({ q: `Which mechanism does ${c.rx} prefer: SN1, SN2, both or neither?`, a: c.m, steps: [c.m, c.why], check: (v) => { const t = String(v).toLowerCase().replace(/[^a-z0-9]/g, ''); return c.m === 'both' ? /both|sn1sn2|sn2sn1|either/.test(t) : t.includes(c.m.toLowerCase().replace(/[^a-z0-9]/g, '')); } })),
    /* rank them */
    () => {
      const sets = [
        { q: 'Order these by SN1 rate, fastest first: (CH₃)₃CCl, (CH₃)₂CHCl, CH₃CH₂Cl, CH₃Cl.', a: '(CH₃)₃CCl > (CH₃)₂CHCl > CH₃CH₂Cl > CH₃Cl', key: ['(CH₃)₃CCl', '(CH₃)₂CHCl', 'CH₃CH₂Cl', 'CH₃Cl'], why: 'carbocation stability: 3° > 2° > 1° > methyl' },
        { q: 'Order these by SN2 rate, fastest first: CH₃Cl, CH₃CH₂Cl, (CH₃)₂CHCl, (CH₃)₃CCl.', a: 'CH₃Cl > CH₃CH₂Cl > (CH₃)₂CHCl > (CH₃)₃CCl', key: ['CH₃Cl', 'CH₃CH₂Cl', '(CH₃)₂CHCl', '(CH₃)₃CCl'], why: 'SN2 is all about steric hindrance, so the order is reversed' },
      ];
      const s = pick(sets);
      return { fmt: 'compare', q: `${s.q} (Type the order with > between them.)`, a: s.a, steps: [s.why, `Answer: ${s.a}`], check: (v) => { const t = String(v).replace(/\s/g, '').toLowerCase(); const want = s.key.map((k) => k.replace(/\s/g, '').toLowerCase()); return want.every((w, i) => t.indexOf(w) >= 0 && (i === 0 || t.indexOf(w) > t.indexOf(want[i - 1]))); } };
    },
    txt('reasoning', 'SN1 gives a racemic mixture. Why?', 'planar', ['The carbocation intermediate is planar (sp²).', 'The nucleophile can attack either face with equal probability, giving both enantiomers.'], /planar|both face|either face|sp2|sp²/i),
  ],

  'o-markov': [
    caseQ('direct', [
      { alk: 'CH₃–CH=CH₂', re: 'HBr (no peroxide)', p: 'CH₃–CHBr–CH₃', why: 'Markovnikov: H adds to the carbon with more H' },
      { alk: 'CH₃–CH=CH₂', re: 'HBr with peroxide', p: 'CH₃–CH₂–CH₂Br', why: 'anti-Markovnikov radical chain' },
      { alk: 'CH₃CH₂CH=CH₂', re: 'HCl (no peroxide)', p: 'CH₃CH₂CHClCH₃', why: 'Markovnikov: the 2° cation wins' },
      { alk: '(CH₃)₂C=CH₂', re: 'HCl (no peroxide)', p: '(CH₃)₂CClCH₃', why: 'Markovnikov: the 3° cation wins' },
      { alk: 'C₆H₅CH=CH₂', re: 'HBr (no peroxide)', p: 'C₆H₅CHBrCH₃', why: 'the benzylic cation is the stable one' },
    ], (c) => ({ q: `Predict the major product of ${c.alk} + ${c.re}. (Type the condensed formula.)`, a: c.p, steps: [`${c.alk} + ${c.re} → ${c.p}`, c.why], check: (v) => String(v).replace(/[\s–\-—]/g, '').toUpperCase() === c.p.replace(/[\s–\-—]/g, '').toUpperCase() })),
    txt('reasoning', 'Adding HBr to propene in the presence of peroxide gives which product — 1-bromopropane or 2-bromopropane?', '1-bromopropane', ['Peroxide reverses the regiochemistry: the radical adds to the terminal carbon.', 'Bromine then ends up on C1, so 1-bromopropane.'], /1-bromo|1 bromo/i),
    txt('reasoning', 'Why does peroxide change the regiochemistry of HBr addition but not of HCl or HI addition?', 'weak', ['Only HBr has a weak enough H–Br bond for the radical chain to propagate.', 'HCl and HI do not sustain the chain, so the ionic Markovnikov path always wins.'], /weak|bond|radical chain|propagat/i),
  ],

  'o-finkelstein': [
    /* One row per real Finkelstein question, so the substrate, the reagent and the
       answer can never be combined wrongly (KI was once shown with "NaX", and the
       key was hardcoded to iodide whatever the reagent). */
    /* One row per real Finkelstein question. The answer travels with the question,
       so a substrate and a reagent can never be paired with someone else's key
       (KI was once printed with "NaX", and the halogen was hardcoded to iodide
       whatever the reagent happened to be). */
    caseQ('direct', [
      { q: 'A reaction in dry acetone with NaI converts R–Br into R–I. Name the reaction.', a: 'Finkelstein', ans: 'Finkelstein', why: 'Halide exchange with NaI in dry acetone is the Finkelstein reaction.', re: /finkelstein/i },
      { q: 'Which reagent converts an alkyl chloride into an alkyl iodide in dry acetone?', a: 'NaI', ans: 'NaI', why: 'Sodium iodide in dry acetone: iodide is the better nucleophile, and NaCl precipitates.', re: /nai|sodium iodide|potassium iodide|ki\b/i },
      { q: 'Which salt precipitates when CH₃CH₂Br is treated with NaI in dry acetone?', a: 'NaBr', ans: 'NaBr', why: 'The incoming iodide displaces bromide, and NaBr is the insoluble salt that comes out of acetone.', re: /nabr|sodium bromide|bromide/i },
      { q: 'Which salt precipitates when (CH₃)₂CHCl is treated with KI in dry acetone?', a: 'KCl', ans: 'KCl', why: 'Chloride leaves and KCl is insoluble in acetone, so the exchange is pulled towards the iodide.', re: /kcl|potassium chloride|chloride/i },
      { q: 'In Finkelstein exchange on CH₃CH₂CH₂Br with KI, which halogen ends up on the carbon? (Give the symbol.)', a: 'I', ans: 'I', options: ['F', 'I'], why: 'Iodide is the better nucleophile here, so iodine ends up on the carbon; the other halogens are the distractors.', re: /^i(odo|odine)?$/i },
      { q: 'Under Finkelstein conditions (dry acetone, NaI), does an aryl halide such as C₆H₅Br react?', a: 'no reaction', ans: 'no', options: ['yes', 'no'], why: 'Aryl halides are inert to nucleophilic substitution, so nothing swaps.', re: /^no/i },
    ], (c) => ({
      q: c.q,
      a: c.ans,               // the grader sees the answer the options are written in
      options: c.options,
      steps: [c.why],
      check: () => null,      // graded by the shared grader, like every other write-in
    })),
    txt('reasoning', 'Why is dry acetone the solvent of choice for the Finkelstein reaction?', 'insolubl', ['NaI dissolves in acetone but NaCl and NaBr do not.', 'The sodium halide that forms precipitates out, pulling the equilibrium to the iodide.'], /insolubl|precipitat|not solubl/i),
    txt('reasoning', 'Can the Finkelstein reaction be used to make an alkyl fluoride?', 'no', ['Fluoride is a poor nucleophile in these conditions and NaF is insoluble in acetone.', 'Alkyl fluorides need the Swarts reaction (AgF, Hg₂F₂, CoF₂).'], /^no/i),
  ],

  'o-grignard': [
    caseQ('direct', [
      { rx: 'CH₃MgBr + HCHO, then H₃O⁺', p: 'CH₃CH₂OH', why: 'formaldehyde gives a primary alcohol' },
      { rx: 'CH₃MgBr + CH₃CHO, then H₃O⁺', p: 'CH₃CH(OH)CH₃', why: 'acetaldehyde gives a secondary alcohol' },
      { rx: 'CH₃MgBr + CH₃COCH₃, then H₃O⁺', p: '(CH₃)₃COH', why: 'acetone gives a tertiary alcohol' },
      { rx: 'C₂H₅MgBr + CO₂, then H₃O⁺', p: 'CH₃CH₂COOH', why: 'CO₂ gives a carboxylic acid' },
      { rx: 'CH₃MgBr + CH₃COCl', p: 'CH₃COCH₃', why: 'an acid chloride gives a ketone' },
      { rx: 'CH₃MgBr + H₂O', p: 'CH₄', why: 'water quenches it to the alkane' },
    ], (c) => ({ q: `What is the organic product of ${c.rx}? (Type the condensed formula.)`, a: c.p, steps: [`Product: ${c.p}`, c.why], check: (v) => String(v).replace(/[\s–\-—]/g, '').toUpperCase() === c.p.replace(/[\s–\-—]/g, '').toUpperCase() })),
    txt('reasoning', 'What class of alcohol comes from a Grignard reagent and a ketone — primary, secondary or tertiary?', 'tertiary', ['The ketone carbon already carries two carbon groups; the Grignard adds a third.', 'Three carbon groups on the carbinol carbon = tertiary alcohol.'], /tertiary|3°/i),
    txt('reasoning', 'Why must a Grignard reaction be carried out under anhydrous conditions?', 'water', ['Water is acidic enough to protonate the carbanion immediately.', 'R–MgX + H₂O → R–H + Mg(OH)X, destroying the reagent before it can attack.'], /water|moisture|protonat|quench|anh/i),
    caseQ('direct', [
      { re: 'dry ether', role: 'solvent', why: 'dry ether is the solvent — it also solvates R–MgX and keeps it in solution' },
      { re: 'a trace of iodine', role: 'activator', why: 'a trace of iodine cleans the oxide layer off the magnesium, so it reacts' },
    ], (c) => ({ q: `In the preparation of a Grignard reagent, what is the role of ${c.re}? (solvent or activator)`, a: c.role, steps: [c.role, c.why], check: (v) => new RegExp(c.role, 'i').test(String(v)) })),
  ],

  'o-wurtz': [
    caseQ('direct', [
      { rx: '2 CH₃CH₂Br + 2Na (dry ether)', p: 'CH₃CH₂CH₂CH₃', why: 'two ethyl halves join: butane' },
      { rx: '2 CH₃Br + 2Na', p: 'CH₃CH₃', why: 'two methyls: ethane' },
      { rx: '2 (CH₃)₂CHBr + 2Na', p: '(CH₃)₂CH–CH(CH₃)₂', why: 'two isopropyl halves join at the substituted carbons' },
      { rx: 'C₆H₅Br + CH₃Br + 2Na', p: 'C₆H₅CH₃', why: 'aryl + alkyl is Wurtz–Fittig: toluene' },
      { rx: '2 C₆H₅Br + 2Na', p: 'C₆H₅–C₆H₅', why: 'two aryl halides is the Fittig reaction: biphenyl' },
    ], (c) => ({ q: `What is the organic product of ${c.rx}? (Type the condensed formula.)`, a: c.p, steps: [`Product: ${c.p}`, c.why], check: (v) => String(v).replace(/[\s–\-—]/g, '').toUpperCase() === c.p.replace(/[\s–\-—]/g, '').toUpperCase() })),
    txt('reasoning', 'Wurtz coupling fails badly with tertiary alkyl halides. Why?', 'elimination', ['Tertiary halides are too crowded for the SN2 step that Wurtz needs, so they lose HX (elimination) instead.', 'You get an alkene instead of the coupled alkane.'], /eliminat|alkene|e2|hindran/i, 'Steric hindrance blocks the backside attack the Wurtz coupling needs, so the halide takes the E2 route and gives an alkene.'),
  ],

  'o-iodoform': [
    caseQ('direct', [
      { c: 'CH₃CHO', pos: true, why: 'a CH₃CO– unit' },
      { c: 'CH₃COCH₃', pos: true, why: 'a methyl ketone' },
      { c: 'CH₃CH₂OH', pos: true, why: 'a CH₃CH(OH)– unit, oxidised in situ' },
      { c: 'CH₃CH(OH)CH₃', pos: true, why: 'a CH₃CH(OH)– unit' },
      { c: 'CH₃CH₂CH₂OH', pos: false, why: 'no CH₃CO– or CH₃CH(OH)– group' },
      { c: 'HCHO', pos: false, why: 'no methyl group at all' },
      { c: 'C₆H₅CHO', pos: false, why: 'no methyl ketone unit' },
      { c: 'CH₃COOH', pos: false, why: 'a CH₃ but no CO–R to iodinate' },
      { c: 'CH₃CH₂CH₂CH₃', pos: false, why: 'an alkane — nothing for iodine to attack' },
    ], (c) => ({ q: `Does ${c.c} give a yellow precipitate with I₂/NaOH (the iodoform test)? Answer yes or no.`, a: c.pos ? 'yes' : 'no', steps: [c.pos ? 'Positive' : 'Negative', c.why], check: (v) => /^(y|yes|positive|true)\b/i.test(String(v).trim()) === c.pos })),
    txt('reasoning', 'Ethanol gives a positive iodoform test even though it is not a methyl ketone. Why?', 'oxidised', ['Iodine and alkali oxidise ethanol to acetaldehyde first.', 'Acetaldehyde has the CH₃CO– unit that the test actually detects.'], /oxid|acetaldehyde|ethanal/i),
    txt('reasoning', 'What is the yellow precipitate formed in the iodoform test? Give its formula.', 'CHI₃', ['The precipitate is iodoform itself, CHI₃.', 'Its distinctive smell and yellow colour are the positive result.'], /chi3|chi₃|iodoform|triiodomethane/i),
  ],

  'o-lucas': [
    caseQ('direct', [
      { c: 'CH₃CH₂OH', res: 'slow', why: 'primary — turbid only on heating' },
      { c: 'CH₃CH(OH)CH₃', res: '5 min', why: 'secondary — cloudy in about five minutes' },
      { c: '(CH₃)₃COH', res: 'instant', why: 'tertiary — immediate turbidity' },
      { c: 'CH₃OH', res: 'slow', why: 'primary — needs heating' },
      { c: 'C₆H₅CH₂OH', res: 'instant', why: 'benzylic — very stable cation, so it is fast' },
    ], (c) => ({ q: `How quickly does ${c.c} give turbidity with Lucas reagent? (Type instant, 5 min or slow.)`, a: c.res, steps: [c.res, c.why], check: (v) => String(v).trim().toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(c.res.replace(/[^a-z0-9]/g, '').slice(0, 4)) })),
    txt('reasoning', 'Which alcohol does Lucas reagent fail to distinguish from an alkane at room temperature?', 'primary', ['Primary alcohols do not react without heating.', 'So at room temperature you see no turbidity — same as an alkane.'], /primary|1°/i),
    txt('reasoning', 'What is actually formed when the alcohol goes cloudy with Lucas reagent? Give the class of compound.', 'alkyl chloride', ['The alcohol is converted to an alkyl chloride (R–Cl).', 'R–Cl is insoluble in the aqueous reagent, so it separates as a cloud.'], /chloride|chloroalkane|alkyl chlor/i),
  ],

  'o-oxidation': [
    caseQ('direct', [
      { c: 'CH₃CH₂OH', p: 'CH₃CHO', why: 'a primary alcohol gives an aldehyde, then the acid' },
      { c: 'CH₃CH(OH)CH₃', p: 'CH₃COCH₃', why: 'a secondary alcohol stops at the ketone' },
      { c: '(CH₃)₃COH', p: 'no reaction', why: 'no H on the carbinol carbon; the C–C bond would have to break' },
      { c: 'C₆H₅CH₂OH', p: 'C₆H₅CHO', why: 'benzyl alcohol gives benzaldehyde' },
      { c: 'CH₃CH₂CH₂OH', p: 'CH₃CH₂CHO', why: 'primary alcohol to the aldehyde (PCC) or acid (hot dichromate)' },
    ], (c) => ({ q: `What does acidified K₂Cr₂O₇ give with ${c.c}? (Type the condensed formula or "no reaction".)`, a: c.p, steps: [`${c.c} → ${c.p}`, c.why], check: (v) => String(v).replace(/[\s–\-—]/g, '').toUpperCase() === c.p.replace(/[\s–\-—]/g, '').toUpperCase() })),
    txt('reasoning', 'Which single reagent oxidises a primary alcohol only as far as the aldehyde?', 'PCC', ['PCC (pyridinium chlorochromate) is the mild oxidant.', 'Dichromate with hot acid would carry the oxidation on to the carboxylic acid.'], /pcc|pyridinium|collins/i),
    txt('reasoning', 'A tertiary alcohol does not react with acidified dichromate. What is the reason in one word?', 'no hydrogen', ['There is no hydrogen on the carbinol carbon to remove.', 'So oxidation would need C–C cleavage, which dichromate does not do.'], /hydrogen|h atom|no h\b|alpha h/i),
  ],

  /* ---------------- PHENOLS / ETHERS ---------------- */
  'o-reimer': [
    caseQ('direct', [
      { q: 'Phenol + CHCl₃ + NaOH(aq) at 340 K, then acidification. Name the product.', a: 'salicylaldehyde', re: /salicyl|2-hydroxybenz|o-hydroxybenz/i, steps: ['Reimer–Tiemann: an aldehyde group goes ortho to the –OH.', 'Product: salicylaldehyde (2-hydroxybenzaldehyde).'] },
      { q: 'Phenol + CCl₄ + NaOH(aq), then acidification. Name the product.', a: 'salicylic acid', re: /salicylic|2-hydroxybenzoic/i, steps: ['CCl₄ hydrolyses to carbonate, so the group that lands is –COOH.', 'Product: salicylic acid.'] },
      { q: 'In the Reimer–Tiemann reaction, which position of phenol receives the –CHO group? (ortho, meta or para)', a: 'ortho', re: /ortho|2-pos/i, steps: ['The phenoxide O⁻ is an ortho/para director.', 'Sterically, the ortho position wins — giving salicylaldehyde.'] },
      { q: 'Which reagent supplies the –CHO group in the Reimer–Tiemann reaction? Give its formula.', a: 'CHCl₃', re: /chcl3|chcl₃|chloroform/i, steps: ['Chloroform plus alkali generates dichlorocarbene :CCl₂.', 'Hydrolysis of the dichloromethyl intermediate gives –CHO.'] },
    ], (c) => ({ q: c.q, a: c.a, steps: c.steps, check: (v) => c.re.test(String(v)) })),
    txt('reasoning', 'Why does the phenoxide ion react far faster than phenol itself in the Reimer–Tiemann reaction?', 'carbene', ['The phenoxide is far more nucleophilic towards the dichlorocarbene.', 'It is the phenoxide, not the neutral phenol, that attacks :CCl₂.'], /carbene|nucleophil|more reactive/i),
  ],

  'o-kolbe': [
    caseQ('direct', [
      { q: 'Sodium phenoxide + CO₂ at 400 K under 4–7 atm, then acidification. Name the product.', a: 'salicylic acid', re: /salicylic|2-hydroxybenzoic/i, steps: ['Kolbe: CO₂ inserts ortho to the phenoxide oxygen.', 'Acidification gives salicylic acid.'] },
      { q: 'Kolbe’s reaction needs a gas to supply the –COOH group. Give its formula.', a: 'CO₂', re: /co2|co₂|carbon dioxide/i, steps: ['C₆H₅ONa + CO₂ (400 K, 4–7 atm) → sodium salicylate'] },
      { q: 'Kolbe’s reaction puts the new group at which position of phenol? (ortho, meta or para)', a: 'ortho', re: /ortho|2-pos/i, steps: ['The phenoxide O⁻ directs ortho/para.', 'The ortho product dominates.'] },
    ], (c) => ({ q: c.q, a: c.a, steps: c.steps, check: (v) => c.re.test(String(v)) })),
    txt('reasoning', 'Salicylic acid is the starting material for which very common drug?', 'aspirin', ['Acetylation of salicylic acid gives acetylsalicylic acid.', 'That is aspirin.'], /aspirin|acetylsalicyl/i),
  ],

  'o-williamson': [
    caseQ('direct', [
      { rx: 'C₂H₅ONa + CH₃I', p: 'C₂H₅OCH₃', why: 'the alkoxide O attacks the methyl carbon' },
      { rx: 'C₆H₅ONa + CH₃I', p: 'C₆H₅OCH₃', why: 'anisole — the aryl O attacks the methyl' },
      { rx: 'CH₃ONa + C₂H₅Br', p: 'CH₃OC₂H₅', why: 'ethyl methyl ether' },
      { rx: '(CH₃)₃CONa + CH₃CH₂Br', p: 'CH₃CH₂OC(CH₃)₃', why: 'a bulky alkoxide gives the ether but elimination competes' },
    ], (c) => ({ q: `What ether is formed from ${c.rx}? (Type the condensed formula.)`, a: c.p, steps: [`Product: ${c.p}`, c.why], check: (v) => String(v).replace(/[\s–\-—]/g, '').toUpperCase() === c.p.replace(/[\s–\-—]/g, '').toUpperCase() })),
    txt('reasoning', 'Why is the Williamson synthesis useless for making an aryl alkyl ether from an aryl halide and an alkoxide?', 'aryl', ['Aryl halides do not undergo nucleophilic substitution under these conditions.', 'The alkoxide must attack the ALKYL partner, with the phenol as the alkoxide.'], /aryl|no nucleophilic|inert/i),
  ],

  'o-ether-cleav': [
    caseQ('direct', [
      { q: 'C₂H₅OC₂H₅ + EXCESS cold conc. HI → how many moles of C₂H₅I per mole of ether?', a: 2, steps: ['C₂H₅OC₂H₅ + HI → C₂H₅OH + C₂H₅I', 'C₂H₅OH + HI → C₂H₅I + H₂O', 'Two C–O bonds break, so 2 mol of iodide.'] },
      { q: 'C₆H₅–O–CH₃ + HI → phenol + which iodide? Give the formula.', a: 'CH₃I', steps: ['The aryl–O bond does not break; the methyl group leaves.', 'Products: C₆H₅OH + CH₃I.'] },
      { q: 'Diethyl ether + one equivalent of HI (cold) gives ethanol and which iodide? Give its formula.', a: 'C₂H₅I', steps: ['With only one equivalent, cleavage stops after the first C–O bond.'] },
    ], (c) => ({ q: c.q, a: c.a, steps: c.steps, check: (v) => (typeof c.a === 'number' ? String(v).trim() === String(c.a) : String(v).replace(/[\s–\-—]/g, '').toUpperCase().includes(c.a.toUpperCase())) })),
    txt('reasoning', 'Why does anisole give phenol and methyl iodide (rather than iodobenzene and methanol) with HI?', 'aryl', ['The sp³ C–O bond breaks; the aryl sp² C–O bond has partial double-bond character.', 'So the methyl group takes the iodine.'], /sp3|sp³|aryl.*stab|double bond|ring/i),
  ],

  /* ---------------- ALDEHYDES / KETONES / ACIDS ---------------- */
  'o-acidity': [
    caseQ('direct', [
      { q: 'Order these by acid strength, strongest first: picric acid, p-nitrophenol, phenol, ethanol.', a: 'picric acid > p-nitrophenol > phenol > ethanol', steps: ['More electron-withdrawing groups stabilise the conjugate base.', 'Ethanol (aliphatic alcohol) is the weakest of all.'] },
      { q: 'Order these by acid strength, strongest first: CH₃COOH, CH₂ClCOOH, CHCl₂COOH, CCl₃COOH.', a: 'CCl₃COOH > CHCl₂COOH > CH₂ClCOOH > CH₃COOH', steps: ['The –I effect of chlorine stabilises the carboxylate.', 'Three chlorines beat two, which beat one.'] },
      { q: 'Order these by acid strength, strongest first: HCOOH, CH₃COOH, C₆H₅COOH.', a: 'HCOOH > CH₃COOH > C₆H₅COOH', steps: ['Formic acid has no electron-donating alkyl group.', 'Benzoic acid is weakened by the ring pulling electron density.'] },
      { q: 'Is phenol a stronger or weaker acid than ethanoic acid? (stronger/weaker)', a: 'weaker', steps: ['pKₐ phenol ≈ 10; pKₐ ethanoic acid ≈ 4.76.'] },
    ], (c) => ({ q: `${c.q}${/Order/.test(c.q) ? ' (Separate with > and no spaces needed.)' : ''}`, a: c.a, steps: c.steps, check: (v) => { const t = String(v).toLowerCase().replace(/[\s>–\-—,]/g, ''); const parts = c.a.toLowerCase().split('>').map((x) => x.replace(/[\s>–\-—,]/g, '')); return parts.every((p, i) => t.indexOf(p) >= 0 && (i === 0 || t.indexOf(p) > t.indexOf(parts[i - 1]))); } })),
    txt('reasoning', 'Why is picric acid so much stronger than phenol?', 'nitro', ['Three nitro groups withdraw electron density by both –I and –M.', 'The phenoxide is heavily stabilised, so the acid is much stronger.'], /nitro|withdraw/i),
  ],

  'o-phenol-br2': [
    caseQ('direct', [
      { q: 'Phenol + bromine water at room temperature. Name the major product.', a: '2,4,6-tribromophenol', re: /tribromo/i, steps: ['The –OH activates the ring so strongly that all three positions brominate.'] },
      { q: 'Phenol + Br₂ in CS₂ at low temperature. Name the major product.', a: 'p-bromophenol', re: /(4|p-|para).*bromophenol|bromophenol/i, steps: ['A non-polar solvent and cold conditions stop at mono substitution.'] },
      { q: 'Aniline + bromine water. Name the major product.', a: '2,4,6-tribromoaniline', re: /tribromo.*aniline|tribromoaniline/i, steps: ['The –NH₂ activates the ring even more strongly than –OH.'] },
    ], (c) => ({ q: c.q, a: c.a, steps: c.steps, check: (v) => c.re.test(String(v)) })),
    txt('reasoning', 'Why does phenol need no Lewis acid catalyst for bromination, unlike benzene?', 'activat', ['The –OH lone pair is donated into the ring, greatly increasing electron density.', 'So bromine attacks without needing FeBr₃ to polarise it.'], /activat|electron density|lone pair/i),
  ],

  'o-amine-basicity': [
    caseQ('direct', [
      { q: 'In AQUEOUS solution, which methylamine is the strongest base: CH₃NH₂, (CH₃)₂NH or (CH₃)₃N?', a: '(CH₃)₂NH', re: /dimethyl|\(ch3\)2nh|secondary/i, steps: ['Two +I groups stabilise the cation and the N–H still hydrogen-bonds well.', 'So (CH₃)₂NH wins in water.'] },
      { q: 'In the GAS PHASE, which is the strongest base: CH₃NH₂, (CH₃)₂NH or (CH₃)₃N?', a: '(CH₃)₃N', re: /trimethyl|\(ch3\)3n|tertiary/i, steps: ['Without solvation, more alkyl groups = more electron density on N.'] },
      { q: 'Which is the weakest base: CH₃NH₂, NH₃ or C₆H₅NH₂?', a: 'C₆H₅NH₂', re: /aniline|c6h5nh2|phenylamine/i, steps: ['Aniline’s lone pair is delocalised into the ring.'] },
      { q: 'Is aniline a stronger or weaker base than ammonia in water?', a: 'weaker', re: /weak/i, steps: ['pKb aniline ≈ 9.4 vs ammonia 4.75.'] },
    ], (c) => ({ q: c.q, a: c.a, steps: c.steps, check: (v) => c.re.test(String(v)) })),
    txt('reasoning', 'Why is trimethylamine weaker than dimethylamine in water but stronger in the gas phase?', 'solvat', ['In water the (CH₃)₃NH⁺ cation is poorly solvated by hydrogen bonding — no N–H left.', 'Without water, only the +I effect matters, so the tertiary amine wins.'], /solvat|hydrogen bond|hydrat/i),
  ],

  'o-hoffmann': [
    caseQ('direct', [
      { amide: 'ethanamide (CH₃CONH₂)', p: 'CH₃NH₂', name: 'methylamine' },
      { amide: 'propanamide (CH₃CH₂CONH₂)', p: 'CH₃CH₂NH₂', name: 'ethylamine' },
      { amide: 'benzamide (C₆H₅CONH₂)', p: 'C₆H₅NH₂', name: 'aniline' },
      { amide: 'butanamide (CH₃CH₂CH₂CONH₂)', p: 'CH₃CH₂CH₂NH₂', name: 'propylamine' },
    ], (c) => ({ q: `${c.amide} + Br₂ + 4KOH → ? One carbon is lost. Give the amine.`, a: c.p, steps: [`${c.amide} → ${c.p} (${c.name})`, 'Hoffmann bromamide degradation: the carbonyl carbon leaves as carbonate.'], check: (v) => String(v).toLowerCase().includes(c.name.split(' ')[0]) || String(v).replace(/[\s–\-—]/g, '').toUpperCase().includes(c.p.replace(/[\s–\-—]/g, '').toUpperCase()) })),
    txt('reasoning', 'In the Hofmann bromamide degradation, how many carbons does the product amine have compared with the amide?', 'one fewer', ['The carbonyl carbon is lost as carbonate.', 'So the amine has exactly one carbon fewer than the amide.'], /one fewer|1 fewer|one less|1 less|n-1|minus one/i),
  ],

  'o-gabriel': [
    caseQ('direct', [
      { rx: 'CH₃CH₂Br', p: 'CH₃CH₂NH₂', name: 'ethylamine', re: /ethylamine|ethanamine|ch3ch2nh2|c2h5nh2/i },
      { rx: 'CH₃Br', p: 'CH₃NH₂', name: 'methylamine', re: /methylamine|methanamine|ch3nh2/i },
      { rx: 'CH₃CH₂CH₂Br', p: 'CH₃CH₂CH₂NH₂', name: 'propylamine', re: /propylamine|propan-1-amine|ch3ch2ch2nh2/i },
      { rx: 'C₆H₅CH₂Cl', p: 'C₆H₅CH₂NH₂', name: 'benzylamine', re: /benzylamine|phenylmethanamine|c6h5ch2nh2/i },
    ], (c) => ({ q: `Gabriel phthalimide synthesis with ${c.rx}, then hydrolysis, gives which amine?`, a: c.p, steps: [`Potassium phthalimide + ${c.rx} → N-alkylphthalimide`, `Hydrolysis gives ${c.p} (${c.name}) — a pure primary amine.`], check: (v) => c.re.test(String(v)) })),
    txt('reasoning', 'Why can the Gabriel synthesis not be used to make aniline?', 'aryl', ['Aryl halides do not react with the phthalimide anion.', 'No nucleophilic substitution happens, so no N-arylphthalimide forms.'], /aryl|no reaction|inert/i),
  ],

  'o-tests': [
    caseQ('direct', [
      { a: 'CH₃NH₂ (1°)', car: 'positive', hins: 'soluble in KOH' },
      { a: '(CH₃)₂NH (2°)', car: 'negative', hins: 'insoluble in KOH' },
      { a: '(CH₃)₃N (3°)', car: 'negative', hins: 'no reaction with PhSO₂Cl' },
      { a: 'C₆H₅NH₂ (1° aromatic)', car: 'positive', hins: 'soluble in KOH' },
    ], (c) => ({ q: `Is the carbylamine test positive or negative for ${c.a}?`, a: c.car, steps: [c.car, `Hinsberg result for this amine: ${c.hins}`], check: (v) => /^(p|pos|positive|y|yes)\b/i.test(String(v).trim()) === (c.car === 'positive') })),
    txt('reasoning', 'Which test distinguishes a primary amine from a secondary amine: carbylamine or Hinsberg? Answer one.', 'hinsberg', ['Hinsberg works for all three classes — each behaves differently.', 'Carbylamine only confirms a primary amine.'], /hinsberg/i),
    txt('reasoning', 'What is the smell that signals a positive carbylamine test?', 'foul', ['Primary amines with chloroform and alkali give an isocyanide.', 'Isocyanides have a notoriously foul, nauseating smell.'], /foul|offensive|unpleasant|bad/i),
  ],

  'o-hno2': [
    caseQ('direct', [
      { a: 'CH₃NH₂ (1° aliphatic)', p: 'CH₃OH + N₂↑', why: 'brisk effervescence of nitrogen' },
      { a: 'C₆H₅NH₂ (1° aromatic)', p: 'C₆H₅N₂⁺Cl⁻', why: 'a stable diazonium salt at 273–278 K, no gas' },
      { a: '(CH₃)₂NH (2°)', p: 'N-nitrosamine (yellow oil)', why: 'a yellow oily N-nitroso compound, no gas' },
      { a: '(CH₃)₃N (3°)', p: 'no reaction (just a salt)', why: 'no N–H to nitrosate' },
    ], (c) => ({ q: `${c.a} + NaNO₂/HCl at 273–278 K. Does the reaction give a GAS? (yes or no)`, a: /↑/.test(c.p) ? 'yes' : 'no', steps: [`Product: ${c.p}`, c.why], check: (v) => /^(y|yes|true)\b/i.test(String(v).trim()) === /↑/.test(c.p) })),
    txt('reasoning', 'Why do aromatic primary amines give a stable diazonium salt while aliphatic ones give nitrogen gas?', 'stabil', ['The aryl diazonium ion is resonance-stabilised by the ring.', 'An alkyl diazonium has no such stabilisation and loses N₂ immediately.'], /stabil|resonance|aryl ring/i),
  ],

  'o-sandmeyer': [
    caseQ('direct', [
      { re: 'Cu₂Cl₂/HCl', p: 'chlorobenzene' },
      { re: 'Cu₂Br₂/HBr', p: 'bromobenzene' },
      { re: 'KI (warm)', p: 'iodobenzene' },
      { re: 'HBF₄ then heat', p: 'fluorobenzene', note: 'Balz–Schiemann' },
      { re: 'H₃PO₂', p: 'benzene' },
      { re: 'warm H₂O', p: 'phenol' },
      { re: 'CuCN/KCN', p: 'benzonitrile' },
      { re: 'Cu/HCl with CO', p: 'benzaldehyde', note: 'Gattermann' },
    ], (c) => ({ q: `Benzenediazonium chloride + ${c.re} → ? (Name the product.)`, a: c.p, steps: [`Product: ${c.p}${c.note ? ` (the ${c.note} reaction)` : ''}`], check: (v) => String(v).toLowerCase().replace(/[\s–\-—]/g, '').includes(c.p.toLowerCase().replace(/[\s–\-—]/g, '')) })),
    txt('reasoning', 'Sandmeyer reactions need a copper(I) salt. What is its role?', 'single electron', ['Cu(I) transfers a single electron to the diazonium ion.', 'That produces an aryl radical, which then takes the halogen from the copper.'], /electron transfer|electron|radical/i),
  ],

  'o-azo': [
    caseQ('direct', [
      { partner: 'phenol at pH 9–10', colour: 'orange', re: /orang|red/i },
      { partner: 'aniline at pH 4–5', colour: 'yellow', re: /yellow/i },
      { partner: '2-naphthol in alkali', colour: 'orange-red', re: /orang|red/i },
    ], (c) => ({ q: `Benzenediazonium chloride + ${c.partner}. What colour is the dye?`, a: c.colour, steps: [`Product is an azo dye of ${c.colour} colour.`, 'The –N=N– link is the chromophore.'], check: (v) => c.re.test(String(v)) })),
    txt('reasoning', 'Which linkage gives an azo dye its colour? Give the group.', 'N=N', ['The azo group, –N=N–, is the chromophore.', 'Extending conjugation through the rings shifts absorption into the visible.'], /n=n|n＝n|azo/i),
    txt('reasoning', 'Why must the coupling of a diazonium salt with phenol be done in weakly alkaline medium?', 'phenoxide', ['Alkali converts phenol into the far more reactive phenoxide ion.', 'Too much alkali, though, destroys the diazonium salt — hence "weakly".'], /phenoxide|phenolate|anion/i),
  ],

  'o-aniline-protect': [
    caseQ('direct', [
      { q: 'Aniline is acetylated, brominated, then hydrolysed. How many bromine atoms end up on the ring?', a: 1, steps: ['Acetanilide is less activated, so mono-bromination dominates.'] },
      { q: 'Which reagent protects the –NH₂ group of aniline before bromination? Give the formula.', a: 'CH₃COCl', steps: ['Acetyl chloride (or acetic anhydride) gives acetanilide.'] },
      { q: 'Which reagent removes the acetyl group afterwards — acid or alkali?', a: 'acid', steps: ['Dilute acid with heat hydrolyses the amide back to the amine.'] },
      { q: 'What is the product if aniline is brominated WITHOUT protection?', a: '2,4,6-tribromoaniline', steps: ['The unprotected ring is too activated — all three positions go.'] },
    ], (c) => ({ q: c.q, a: c.a, steps: c.steps, check: (v) => (typeof c.a === 'number' ? Number(String(v).replace(/[^0-9]/g, '')) === c.a : String(v).toLowerCase().includes(String(c.a).toLowerCase())) })),
    txt('reasoning', 'Why does acetylation of aniline reduce its reactivity enough to allow mono-bromination?', 'donat', ['The acetyl group pulls the nitrogen lone pair towards the carbonyl.', 'Less lone-pair donation into the ring means less activation.'], /withdraw|delocalis|delocaliz|lone pair|electron/i),
  ],

  'o-glucose': [
    caseQ('direct', [
      { re: 'HI/Δ (prolonged)', p: 'n-hexane', why: 'proves a straight six-carbon chain' },
      { re: 'Br₂ water', p: 'gluconic acid', why: 'a mild oxidant that touches only the aldehyde' },
      { re: 'conc. HNO₃', p: 'saccharic acid', why: 'a strong oxidant that attacks both ends' },
      { re: 'Na/Hg + H₂O', p: 'sorbitol', why: 'reduces the aldehyde to CH₂OH' },
      { re: 'PhNHNH₂ + Δ', p: 'glucosazone', why: 'glucose, fructose and mannose give the same osazone' },
    ], (c) => ({ q: `What does D-glucose give with ${c.re}? (Name the product.)`, a: c.p, steps: [`Product: ${c.p}`, c.why], check: (v) => String(v).toLowerCase().includes(c.p.split(' ')[0].replace(/n-/, '')) || String(v).toLowerCase().includes(c.p.replace(/n-/, '').split(' ')[0]) })),
    txt('reasoning', 'Glucose, fructose and mannose all give the same osazone. What does that prove?', 'same', ['They differ only at C2 — the carbon that becomes the osazone.', 'So the rest of the chain is identical in all three.'], /c2|same|differ only|identical/i),
  ],

  'o-sugars': [
    caseQ('direct', [
      { s: 'sucrose', r: false, why: 'both anomeric carbons are locked in the glycosidic bond' },
      { s: 'maltose', r: true, why: 'one anomeric carbon is free' },
      { s: 'lactose', r: true, why: 'one anomeric carbon is free' },
      { s: 'glucose', r: true, why: 'it opens to the aldehyde' },
      { s: 'fructose', r: true, why: 'it tautomerises in alkali' },
    ], (c) => ({ q: `Is ${c.s} a reducing sugar? (yes or no)`, a: c.r ? 'yes' : 'no', steps: [c.r ? 'Reducing' : 'Non-reducing', c.why], check: (v) => /^(y|yes|true)\b/i.test(String(v).trim()) === c.r })),
    txt('reasoning', 'Sucrose is non-reducing but its two halves are reducing. Why?', 'glycosidic', ['In sucrose both anomeric carbons are tied up in the glycosidic bond.', 'Neither ring can open to a free carbonyl, so no reduction is possible.'], /glycosidic|anomeric|both/i),
  ],

  'o-bond': [
    caseQ('direct', [
      { u: 'amino acids in a protein', b: 'peptide', re: /peptide/i, why: 'The –CO–NH– link between two amino acids is the peptide bond; it is what a protease hydrolyses.' },
      { u: 'two monosaccharides in a disaccharide', b: 'glycosidic', re: /glycosidic/i, why: 'The C–O–C link between the anomeric carbons of two sugars is the glycosidic bond (sucrose has a 1→2 one).' },
      { u: 'sugars and phosphates in DNA', b: 'phosphodiester', re: /phosphodiester/i, why: 'The phosphate bridges two sugars, so the link is a phosphodiester bond; a nuclease cuts it.' },
    ], (c) => ({ q: `Which bond joins ${c.u}: peptide, glycosidic or phosphodiester?`, a: c.b, steps: [c.why, `Answer: ${c.b}`], check: (v) => c.re.test(String(v)) })),
    txt('reasoning', 'Which bond in a protein is broken by heating but NOT by denaturation at room temperature?', 'peptide', ['Denaturation disrupts hydrogen bonds and the folded structure.', 'Covalent peptide bonds need hydrolysis (acid or enzyme), not just heat.'], /peptide|covalent/i),
  ],

  'o-chloroform': [
    caseQ('direct', [
      { q: 'Which poisonous gas builds up in a light-exposed, air-filled bottle of chloroform?', a: 'phosgene', re: /phosgene|cocl/i, steps: ['2CHCl₃ + O₂ (light) → 2COCl₂ + 2HCl — phosgene is the poison.'] },
      { q: 'Chloroform bottles contain about 1 % ethanol. Which poisonous impurity does the ethanol destroy?', a: 'phosgene', re: /phosgene|cocl/i, steps: ['COCl₂ + 2C₂H₅OH → diethyl carbonate + 2HCl.'] },
      { q: 'What is the IUPAC name of chloroform?', a: 'trichloromethane', re: /trichloromethane/i, steps: ['CHCl₃ = trichloromethane.'] },
    ], (c) => ({ q: c.q, a: c.a, steps: c.steps, check: (v) => c.re.test(String(v)) })),
    txt('reasoning', 'Why is chloroform stored in a dark amber bottle?', 'light', ['Light catalyses its oxidation by air to phosgene.', 'A dark bottle slows that photochemical oxidation.'], /light|photo|oxid/i),
  ],

  'o-dehydration': [
    caseQ('direct', [
      { al: 'propan-1-ol', p: 'propene', why: 'water is lost across the C–C bond' },
      { al: 'butan-2-ol', p: 'but-2-ene', why: 'Zaitsev: the more substituted alkene wins' },
      { al: 'butan-1-ol', p: 'but-1-ene', why: 'only one β-carbon is available' },
      { al: '2-methylpropan-2-ol', p: '2-methylpropene', why: 'tertiary alcohol — dehydrates at the lowest temperature' },
    ], (c) => ({ q: `Which alkene is the major product when ${c.al} is heated with conc. H₂SO₄? (Name it.)`, a: c.p, steps: [`${c.al} → ${c.p} + H₂O`, c.why], check: (v) => String(v).toLowerCase().replace(/[\s–\-—]/g, '').includes(c.p.replace(/[\s–\-—]/g, '')) })),
    txt('reasoning', 'Which alcohol dehydrates most easily: primary, secondary or tertiary?', 'tertiary', ['Dehydration goes through a carbocation.', 'Tertiary cations are the most stable, so tertiary alcohols need the least heat.'], /tertiary|3°/i),
  ],
};

export default RECIP;
