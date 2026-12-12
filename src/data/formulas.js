// ============ Formula & reaction reference ============
// Every entry carries: what it is, the equation, how to read it, and a worked example
// with real numbers/molecules. Extracted from the AllChemist notes in the Drive folder.

/* One line per formula: the specific mistake that costs marks. */
/* What the answer needs to say to earn full marks. */
const EXAM = {
  'o-grignard': "A 3-mark ISC answer usually wants HOW the reagent is made too: R\u2013X + Mg in dry ether \u2192 R\u2013MgX, with moisture excluded, then the carbonyl, then H\u2083O\u207a work-up. Name the alcohol class for each carbonyl.",
  'o-finkelstein': "The mark is for the CONDITION: dry acetone, NaI, and the reason (NaBr/NaCl insoluble). Swarts uses AgF/Hg\u2082F\u2082/CoF\u2082 and is the only route to alkyl fluorides.",
  'o-sn': "Quote the mechanism, not just the name: SN1 = two steps through a carbocation (rate \u221d [R\u2013X]); SN2 = one step, backside attack (rate \u221d [R\u2013X][Nu\u207b]).",
  'o-markov': "Write the addition product and say why: the more stable carbocation forms. Peroxide reversal applies to HBr only.",
  'o-iodoform': "Say what the test proves: CH\u2083\u2013CO\u2013 or CH\u2083\u2013CH(OH)\u2013 group present. Give the equation with I\u2082/NaOH and the pale yellow precipitate.",
  'o-sandmeyer': "One diazonium salt, six conversions \u2014 examiners often ask for three at once. Give the reagent AND the product formula for each.",
  'o-hno2': "State the temperature for the diazonium (273\u2013278 K) \u2014 above that it decomposes to phenol and nitrogen.",
  'o-glucose': "Each reagent earns one mark: Br\u2082 water (mild, aldehyde only), HNO\u2083 (both ends), HCN (cyanohydrin length), NH\u2082OH (oxime), and the reduction to sorbitol.",
  'o-tests': "Tabulate reagent \u2192 observation \u2192 conclusion. Hinsberg and carbylamine are the two that settle 1\u00b0/2\u00b0/3\u00b0.",
  'o-hoffmann': "The equation must show the loss of one carbon: RCONH\u2082 + Br\u2082 + 4KOH \u2192 RNH\u2082 + K\u2082CO\u2083 + 2KBr + 2H\u2082O.",
  'o-gabriel': "Say why it is used: pure primary amine with no 2\u00b0/3\u00b0 contamination. It cannot make aromatic amines.",
  'o-azo': "Give the coupling equation and the pH; the colour is the evidence.",
  'o-acidity': "Explain with resonance: the phenoxide ion is stabilised, the alkoxide is not. Nitro groups sharpen the acidity.",
  'o-amine-basicity': "Order in water, order in gas phase, and the reason (solvation vs electron release).",
  'o-aniline-protect': "Why protect: the free \u2013NH\u2082 is so activating that bromination gives 2,4,6-tribromoaniline. The amide stops it at mono.",
  'p-nernst': "Quote the equation, then state the direction of the cell \u2014 the sign of E is where marks are lost.",
  'p-arrhenius': "State the result as Ea in J mol\u207b\u00b9 (or kJ mol\u207b\u00b9) with the units of R you used.",
  'p-first': "Half-life independence is the proof of first order, not just a formula. Quote both equations.",
  'i-oxstate': "Show the algebra: sum of oxidation numbers = charge. Fluorine is always \u22121.",
  'i-cfse': "Give n(t\u2082g) and n(e\u2089) first, then the CFSE sum, then state whether the complex is high or low spin.",
  'i-kmno4': "The medium determines n: acid 5, neutral 3, base 1. Examiners check this line.",
  'i-lanth': "Two consequences earn the marks: Zr/Hf similarity and the difficulty of separating lanthanides.",
};

const TRAPS = {
  'o-grignard': "Blanket 'Grignard + carbonyl gives an alcohol' is not enough: formaldehyde\u21921\u00b0, other aldehyde\u21922\u00b0, ketone\u21923\u00b0, CO\u2082\u2192acid, ester\u21923\u00b0 (with two R groups). A ketone gives a tertiary alcohol, never a secondary one.",
  'o-finkelstein': "Finkelstein is halide exchange only \u2014 the carbon skeleton never changes. Only NaI/KI (iodide) work; Swarts needs AgF/Hg\u2082F\u2082/CoF\u2082 and is the only route to an alkyl fluoride.",
  'o-sn': "Rate law is the test: rate = k[R\u2013X] means SN1, rate = k[R\u2013X][Nu\u207b] means SN2. SN1 gives racemic (planar cation), SN2 inverts.",
  'o-markov': "Peroxide only changes HBr \u2014 never HCl or HI. And say 'anti-Markovnikov', not 'Markovnikov in reverse'.",
  'o-iodoform': "Only CH\u2083\u2013CO\u2013 (methyl ketones), acetaldehyde and ethanol/isopropanol give iodoform. Methanol and propanal do not.",
  'o-lucas': "Order of reaction with Lucas reagent: 3\u00b0 immediately, 2\u00b0 in about 5 minutes, 1\u00b0 only on heating. Cloudiness is the alkyl chloride forming.",
  'o-dehydration': "Zaitsev: the more substituted alkene dominates. Conc. H\u2082SO\u2084 at 443 K dehydrates; dilute H\u2082SO\u2084 at 443 K is a different question.",
  'o-oxidation': "PCC stops at the aldehyde; KMnO\u2084/H\u2082SO\u2084 goes to the acid; 3\u00b0 alcohols do not oxidise without breaking the chain.",
  'o-reimer': "Reimer\u2013Tiemann is CHCl\u2083 + NaOH on phenol \u2192 salicylaldehyde (ortho). Kolbe is CO\u2082 + NaOH at 400 K, 4\u20137 atm \u2192 salicylic acid. Do not swap them.",
  'o-kolbe': "Kolbe needs CO\u2082, 400 K and 4\u20137 atm; Reimer\u2013Tiemann needs CHCl\u2083. The temperature and pressure distinguish them.",
  'o-williamson': "Williamson is the only clean way to make an ether. With a 3\u00b0 halide it gives elimination instead of substitution.",
  'o-ether-cleav': "Cold dilute HI gives the alcohol + alkyl iodide; excess hot HI cleaves both C\u2013O bonds. Name which side the iodine goes to.",
  'o-acidity': "Phenol is acidic because the phenoxide is resonance-stabilised; alcohols are not. Picric acid > phenol because three nitro groups pull electron density away.",
  'o-phenol-br2': "Phenol with bromine water gives 2,4,6-tribromophenol immediately at room temperature; benzene needs Br\u2082/FeBr\u2083 and gives mono-bromobenzene.",
  'o-amine-basicity': "In water the order is 2\u00b0 > 1\u00b0 > 3\u00b0 > NH\u2083; in the gas phase it is 3\u00b0 > 2\u00b0 > 1\u00b0 > NH\u2083. Aromatic amines are much weaker \u2014 the lone pair is delocalised.",
  'o-hoffmann': "Hoffmann bromamide loses one carbon: an amide with n carbons gives an amine with n\u22121. Do not write the same number of carbons.",
  'o-gabriel': "Gabriel works only for primary amines \u2014 the phthalimide nitrogen can be alkylated once. It cannot make aromatic amines.",
  'o-tests': "Hinsberg settles 1\u00b0/2\u00b0/3\u00b0: 1\u00b0 gives a soluble sulfonamide (KOH), 2\u00b0 gives an insoluble one, 3\u00b0 does not react. Carbylamine (foul smell) is only for 1\u00b0.",
  'o-hno2': "1\u00b0 aromatic amines give a stable diazonium salt at 273\u2013278 K; 1\u00b0 aliphatic amines give an alcohol + N\u2082. 2\u00b0 gives N-nitrosamine, 3\u00b0 gives a salt only.",
  'o-sandmeyer': "Every conversion starts from the SAME diazonium salt. Cu(I) salt for Sandmeyer, H\u2083PO\u2082 for removing the group, warm water for phenol, HBF\u2084 + heat for fluoride (Balz\u2013Schiemann).",
  'o-azo': "Coupling needs the phenol or amine ring activated and the pH right: phenol at pH 9\u201310, aniline at pH 4\u20135. The dye is coloured because of the \u2013N=N\u2013 chromophore.",
  'o-aniline-protect': "Acetylation protects \u2013NH\u2082 (as \u2013NHCOCH\u2083) so bromination stops at mono; hydrolysis with H\u207a/H\u2082O gives the amine back.",
  'o-glucose': "Know which reagent proves which fact: Br\u2082 water \u2192 gluconic acid (aldehyde only), HNO\u2083 \u2192 saccharic acid (both ends), HCN \u2192 cyanohydrin, NH\u2082OH \u2192 oxime, no reaction with NaHSO\u2083 distinguishes nothing here.",
  'o-sugars': "Reducing = free aldehyde/ketone: glucose, fructose, maltose, lactose. Sucrose is non-reducing because both anomeric carbons are locked in the glycosidic bond.",
  'o-bond': "Peptide = \u2013CO\u2013NH\u2013, glycosidic = C\u2013O\u2013C, phosphodiester = sugar\u2013phosphate\u2013sugar. Each is a condensation, so each releases water.",
  'p-henry': "K\u2095 is in pressure units per mole fraction. Higher K\u2095 means LOWER solubility \u2014 that inversion is the commonest slip.",
  'p-raoult': "Raoult is for the solvent; for the pair use P\u209c\u2092\u209c = x\u2081p\u2081\u00b0 + x\u2082p\u2082\u00b0. x is the mole fraction in the LIQUID, not the vapour.",
  'p-nernst': "The sign of the cell decides everything: for the SHE-anode cell E = E\u00b0 + 0.0591 log[H\u207a], not minus. n is electrons per cell reaction.",
  'p-arrhenius': "Use log(k\u2082/k\u2081) = (Ea/2.303R)(T\u2082\u2212T\u2081)/(T\u2081T\u2082) \u2014 both temperatures in kelvin, and the answer is a ratio, so keep the same units.",
  'p-dtb': "\u0394T\u1d47 = i\u00b7K\u1d47\u00b7m uses MOLALITY (moles per kg of solvent), never molarity, and K\u1d47 is the solvent's constant, not the solute's.",
  'p-rlvp': "Relative lowering uses the mole fraction of the SOLUTE: (p\u00b0\u2212p)/p\u00b0 = x\u2082. Using x\u2081 gives the wrong sign and the wrong number.",
  'p-dtf': "\u0394T\u1da0 is positive in the formula; the freezing point itself FALLS. A solution freezes below the pure solvent, so quote the depression, not the new temperature, unless asked.",
  'p-osmotic': "\u03c0 = iCRT needs C in mol L\u207b\u00b9 and R = 0.0821 L atm K\u207b\u00b9 mol\u207b\u00b9; using 8.314 in that form gives an answer 100\u00d7 off.",
  'p-vant': "i is what you MEASURE divided by what you expect: for NaCl i\u21922, for K\u2082SO\u2084 i\u21923. Association (ethanoic acid in benzene) gives i < 1.",
  'p-molality': "Molality uses kg of SOLVENT; molarity uses litres of SOLUTION. Only molality is independent of temperature.",
  'p-emf': "E\u00b0cell = E\u00b0cathode \u2212 E\u00b0anode, both as reduction potentials. Write the cell in the direction it actually runs before subtracting.",
  'p-dg': "\u0394G\u00b0 = \u2212nFE\u00b0 with F = 96500 C. If E\u00b0 is in volts and n is electrons, \u0394G\u00b0 comes out in joules \u2014 convert to kJ for the final answer.",
  'p-kc': "log K = nE\u00b0/0.0591 at 298 K. A positive E\u00b0 means K > 1; check the sign before quoting a huge or tiny K.",
  'p-faraday1': "W = (M/nF)\u00b7I\u00b7t needs t in SECONDS and I in amperes. Minutes or hours left unconverted is the classic error.",
  'p-faraday2': "Faraday's second law compares equivalent masses M/n, not molar masses. Two cells in series pass the SAME charge.",
  'p-gas': "Moles of gas = Q/nF, then V = moles \u00d7 22.4 L at STP. At room temperature use 24 L, not 22.4.",
  'p-cond': "Conductivity \u03ba = G \u00d7 cell constant. Cell constant l/A has units cm\u207b\u00b9, so \u03ba comes out in S cm\u207b\u00b9 \u2014 not S m\u207b\u00b9.",
  'p-lambda': "\u039bm = 1000\u03ba/M with M in mol L\u207b\u00b9 when \u03ba is in S cm\u207b\u00b9. The 1000 converts cm\u00b3 to L; dropping it gives answers 1000\u00d7 off.",
  'p-kohlrausch': "\u039b\u00b0m is a sum over ALL ions, each weighted by how many the formula unit gives: for CaCl\u2082, \u03bd\u208a = 1 and \u03bd\u208b = 2.",
  'p-alpha': "\u03b1 = \u039bm/\u039b\u00b0m only for weak electrolytes. Then K\u2090 = C\u03b1\u00b2/(1\u2212\u03b1); if \u03b1 is small you may approximate 1\u2212\u03b1 \u2248 1, but say so.",
  'p-rate': "The unique rate divides each species by its stoichiometric coefficient, and the sign depends on whether it is consumed or formed.",
  'p-order': "Order is experimental, not stoichiometric. Units of k: zero order mol L\u207b\u00b9 s\u207b\u00b9, first s\u207b\u00b9, second L mol\u207b\u00b9 s\u207b\u00b9.",
  'p-zero': "Zero order means concentration falls in a straight line; t\u00bd = [A]\u2080/2k. A zero-order reaction finishes completely, a first-order one never does.",
  'p-first': "First order: kt = 2.303 log([A]\u2080/[A]) and t\u00bd = 0.693/k is independent of starting concentration \u2014 that independence is the giveaway.",
  'p-twoT': "Both temperatures in kelvin and the formula uses (T\u2082\u2212T\u2081)/(T\u2081T\u2082) \u2014 not (T\u2082\u2212T\u2081) alone. Ea comes out in the units of R you used.",
  'p-pseudo': "Pseudo-first-order means one reactant is in such large excess that its concentration barely changes, so it drops out of the rate law.",
  'i-oxstate': "Oxygen is \u22122 except in peroxides (\u22121) and OF\u2082 (+2); hydrogen is +1 except in metal hydrides (\u22121). The sum must equal the charge on the ion.",
  'i-ean': "EAN = Z \u2212 oxidation state + 2 \u00d7 coordination number. Count the electrons the ligands DONATE (each CO or CN\u207b gives 2).",
  'i-mu': "\u00b5 = \u221an(n+2) uses UNPAIRED electrons, not total d electrons. d\u2075 high spin gives 5, d\u2075 low spin gives 1.",
  'i-cfse': "\u0394\u2080 = 10 Dq, and CFSE = [\u22120.4 n(t\u2082g) + 0.6 n(e\u2089)]\u0394\u2080. Weak-field ligands (I\u207b, Br\u207b) give high spin and small \u0394\u2080.",
  'i-complex-charge': "Name the ligands first (alphabetical), then the metal with its oxidation state in Roman numerals; the complex charge is the sum of metal + ligands.",
  'i-kmno4': "In acid MnO\u2084\u207b takes 5 electrons \u2192 Mn\u00b2\u207a; in neutral it takes 3 \u2192 MnO\u2082; in strong base it takes 1 \u2192 MnO\u2084\u00b2\u207b. The medium changes n.",
  'i-k2cr2o7': "Cr\u2082O\u2087\u00b2\u207b takes 6 electrons in acid (3 per Cr). In basic medium it is a much weaker oxidant.",
  'i-spin-config': "E = hc/\u03bb gives the energy of ONE photon; multiply by N\u2090 for one mole. \u0394\u2080 is then in J (or kJ) per mole.",
  'i-lanth': "The contraction is tiny per element but cumulative, which is why Zr and Hf are almost identical in size.",
  'o-wurtz': "Wurtz only makes symmetric alkanes. Two different halides give a mixture, so use Wurtz\u2013Fittig for aryl\u2013alkyl coupling.",
  'o-chloroform': "Chloroform is kept in a dark bottle with 1\u20132% ethanol: light + air make phosgene (COCl\u2082), and the ethanol turns it into harmless diethyl carbonate.",
};

export const CATEGORIES = [
  {
    id: 'physical',
    name: 'Physical',
    emoji: '📐',
    blurb: 'Chapters 1–3: Solutions · Electrochemistry · Kinetics',
    hint: 'Mostly plug-in formulas, but not only formulas — the batteries, electrolysis and corrosion theory carries its own marks. Learn the unit of the answer first; it tells you which formula to reach for.',
  },
  {
    id: 'inorganic',
    name: 'Inorganic',
    emoji: '🧲',
    blurb: 'Chapters 4–5: d & f Block · Coordination Compounds',
    hint: 'Almost everything hangs off two ideas: oxidation number, and splitting of the d orbitals. The rest is a list of properties with a reason attached to each — Zn, colour, μ, and the first-plus-second-valent cobalt story.',
  },
  {
    id: 'organic',
    name: 'Organic',
    emoji: '🧪',
    blurb: 'Chapters 6–10: Haloalkanes · Alcohols/Phenols/Ethers · Aldehydes/Ketones/Acids · Amines · Biomolecules',
    hint: 'There is no formula to memorise — there is a reagent, a substrate, and the product it forces. Learn the pattern, then the example.',
  },

];

export const FORMULAS = [
  /* ================================================================ PHYSICAL */
  /* ---- Solutions ---- */
  {
    id: 'p-henry', star: true, ch: 1, sec: 'solubility', pos: 1, cat: 'physical', group: 'Solutions', t: 'Henry\u2019s law',
    eq: 'p = K\u2095 \u00b7 x',
    why: 'Solubility of a gas in a liquid. p is the partial pressure of the gas above the solution, x is its mole fraction in the liquid, K\u2095 is Henry\u2019s constant in units of pressure.',
    sym: {"p": "partial pressure of the gas above the solution", "Kₕ": "Henry’s constant, in pressure units — a LARGER Kₕ means LOWER solubility", "x": "mole fraction of the dissolved gas"},
    theory: 'Theory to remember: Henry\'s law only holds for a gas that does NOT react with the solvent and at low pressure, where the gas stays ideal. Dissolution of a gas is exothermic, so raising the temperature DECREASES solubility (warm soda goes flat). Higher Kₕ means lower solubility — the constant is an inverse measure, the commonest inverted answer in this chapter.',
    ex: {
      q: 'K\u2095 for O\u2082 in water is 4.34 \u00d7 10\u2074 atm at 25 \u00b0C. Air is 21% O\u2082, so p(O\u2082) = 0.21 atm. Find x(O\u2082).',
      steps: ['x = p / K\u2095', 'x = 0.21 / (4.34 \u00d7 10\u2074)', 'x = 4.8 \u00d7 10\u207b\u2076'],
      a: 'x \u2248 4.8 \u00d7 10\u207b\u2076 (very dilute — gases barely dissolve)',
    },
    hook: 'Bigger K\u2095 = gas hates water. Dissolution is exothermic, so heating water drives gases OUT (that is why warm soda goes flat).',
    exam: "\u2605 Henry\u2019s law and its three applications. Write p = K\u2095x, then say what a large K\u2095 means for solubility \u2014 that inversion is the mark.",
    trapLine: TRAPS['p-henry']
  },
  {
    id: 'p-raoult', star: true, ch: 1, sec: 'solubility', pos: 2, cat: 'physical', group: 'Solutions', t: 'Raoult\u2019s law (volatile pair)',
    eq: 'p\u2081 = x\u2081p\u2081\u00b0   and   P\u209c\u2092\u209c = x\u2081p\u2081\u00b0 + x\u2082p\u2082\u00b0',
    why: 'Each component contributes its own share of the vapour pressure, in proportion to how much of it is present. p\u00b0 is the vapour pressure of that pure liquid.',
    theory: 'Theory to remember: an ideal solution follows Raoult\'s law at every composition; a real pair deviates. Positive deviation (higher vapour pressure than Raoult predicts) = A–B attraction is WEAKER than A–A and B–B, so the liquids escape more easily — ethanol + acetone. Negative deviation = A–B attraction is STRONGER — chloroform + acetone, where hydrogen bonding holds the pair together, and the mixture can be less volatile than either component.',
    ex: {
      q: 'Mix 32 g methanol (M = 32) with 23 g ethanol (M = 46) at 300 K. p\u00b0(CH\u2083OH) = 90 mm, p\u00b0(C\u2082H\u2085OH) = 51 mm. Find total pressure.',
      steps: [
        'Moles: 32/32 = 1 mol CH\u2083OH ; 23/46 = 0.5 mol C\u2082H\u2085OH → total 1.5 mol',
        'x(CH\u2083OH) = 1/1.5 = 0.667 ; x(EtOH) = 0.333',
        'p(CH\u2083OH) = 0.667 \u00d7 90 = 60 mm ; p(EtOH) = 0.333 \u00d7 51 = 17 mm',
        'P = 60 + 17',
      ],
      a: 'P = 77 mm Hg',
    },
    hook: 'If a solution obeys this at every composition it is "ideal". Positive deviation (weaker A–B forces) → higher P → minimum-boiling azeotrope. Negative deviation → maximum-boiling.',
    exam: "\u2605 Raoult\u2019s law for a VOLATILE pair: each component contributes in proportion to its mole fraction. The non-volatile case is the separate relative-lowering formula.",
    trapLine: TRAPS['p-raoult']
  },
  {
    id: 'p-rlvp', star: true, ch: 1, sec: 'colligative', pos: 1, cat: 'physical', group: 'Solutions', t: 'Relative lowering of vapour pressure',
    eq: '(p\u00b0 \u2212 p) / p\u00b0 = x\u2082 = n\u2082 / (n\u2081 + n\u2082)',
    why: 'For a NON-volatile solute this equals the mole fraction of solute — one of the four colligative properties, so it depends only on how many particles you add, not what they are.',
    theory: 'Theory to remember: relative lowering of vapour pressure behaves like every other colligative property — it depends on the NUMBER of particles, not on their size, mass or chemistry, and it is measured at a stated temperature because p° of the pure solvent is temperature dependent. The solute must be non-volatile; if the solute itself evaporates it contributes to p and the relation fails.',
    ex: {
      q: 'Vapour pressure of pure benzene is 0.850 bar. Add 0.50 g of a non-volatile solute to 39.0 g benzene; p becomes 0.845 bar. Find the molar mass.',
      steps: [
        '(0.850 \u2212 0.845)/0.850 = 0.00588 = x\u2082',
        'n(benzene) = 39.0/78 = 0.500 mol, so n\u2082 \u2248 0.00588 \u00d7 0.500 = 2.94 \u00d7 10\u207b\u00b3',
        'M = 0.50 / (2.94 \u00d7 10\u207b\u00b3)',
      ],
      a: 'M \u2248 170 g mol\u207b\u00b9',
    },
    hook: 'For dilute solutions n\u2082 + n\u2081 \u2248 n\u2081, so the denominator is just moles of solvent. That short cut saves a quadratic.',
    exam: "\u2605 Relative lowering = mole fraction of the solute, and that is exactly why vapour pressure measures the number of particles.",
    trapLine: TRAPS['p-rlvp']
  },
  {
    id: 'p-dtb', star: true, ch: 1, sec: 'colligative', pos: 2, cat: 'physical', group: 'Solutions', t: 'Elevation of boiling point',
    eq: '\u0394T\u1d47 = i \u00b7 K\u1d47 \u00b7 m        m = moles solute / kg solvent',
    why: 'K\u1d47 is the molal elevation constant of the SOLVENT (water: 0.52 K kg mol\u207b\u00b9). i is the van\u2019t Hoff factor.',
    sym: {"ΔTᵇ": "elevation of boiling point, in K", "i": "van’t Hoff factor — particles per formula unit", "Kᵇ": "ebullioscopic constant of the solvent (water: 0.512 K kg mol⁻¹)", "m": "molality — moles of solute per kilogram of solvent"},
    theory: 'Theory to remember: the constant Kᵇ belongs to the SOLVENT, so the same solute gives a different elevation in water, benzene or chloroform. An electrolyte gives i particles per formula unit, so it raises the boiling point more than the same molality of a non-electrolyte. A solution boils when its vapour pressure reaches atmospheric pressure, which is why the boiling point of water falls on a mountain — lower pressure, lower boiling point.',
    ex: {
      q: '18 g glucose (M = 180) in 1 kg water. K\u1d47 = 0.52. At what temperature does it boil?',
      steps: ['m = 18/180 = 0.1 mol kg\u207b\u00b9', 'i = 1 (glucose does not dissociate)', '\u0394T\u1d47 = 0.52 \u00d7 0.1 = 0.052 K', 'T\u1d47 = 373 + 0.052'],
      a: 'Boils at 373.052 K (100.052 \u00b0C)',
    },
    hook: 'Same molality of NaCl boils higher than glucose because i \u2248 2. More particles = bigger effect. Never forget i on an electrolyte.',
    exam: "\u2605 Quote K_b with its UNIT (K kg mol\u207b\u00b9) \u2014 the unit is where marks are lost \u2014 and say that molality is used because it does not change with temperature.",
    trapLine: TRAPS['p-dtb']
  },
  {
    id: 'p-dtf', star: true, ch: 1, sec: 'colligative', pos: 3, cat: 'physical', group: 'Solutions', t: 'Depression of freezing point',
    eq: '\u0394T\u1da0 = i \u00b7 K\u1da0 \u00b7 m        M\u2082 = 1000\u00b7K\u1da0\u00b7w\u2082 / (w\u2081 \u00b7 \u0394T\u1da0)',
    why: 'K\u1da0 for water is 1.86 K kg mol\u207b\u00b9. The second form goes straight from a mass of solute to its molar mass — that is the classic 3-mark question.',
    sym: {"ΔTᶠ": "depression of freezing point, in K", "i": "van’t Hoff factor", "Kᶠ": "cryoscopic constant of the solvent (water: 1.86 K kg mol⁻¹)", "m": "molality — moles of solute per kilogram of solvent", "M₂": "molar mass of the solute, which this formula finds"},
    theory: 'Theory to remember: freezing point depression and boiling point elevation are the same physics — the solute lowers the chemical potential of the liquid, widening the gap to the solid (freezing falls) and closing it to the gas (boiling rises). This is why salt on roads melts ice, why antifreeze works, and why Kᶠ for water is 1.86 against Kᵇ 0.512: the FIRST colligative quantity to notice an impurity is often the freezing point, so it is the one used to find molar mass.',
    ex: {
      q: '2.5 g of an unknown solute in 100 g nitrobenzene freezes at 276.8 K; pure nitrobenzene freezes at 278.8 K. K\u1da0 = 8 K kg mol\u207b\u00b9. Find M.',
      steps: ['\u0394T\u1da0 = 278.8 \u2212 276.8 = 2.0 K', 'M = 1000 \u00d7 8 \u00d7 2.5 / (100 \u00d7 2.0)', 'M = 20000/200'],
      a: 'M = 100 g mol\u207b\u00b9',
    },
    hook: 'Roads are salted because dissolving salt lowers the freezing point of water below 0 \u00b0C, so ice stops forming.',
    exam: "\u2605 K_f for water is 1.86 K kg mol\u207b\u00b9, and freezing-point depression is preferred over elevation for large molar masses because the constant is bigger.",
    trapLine: TRAPS['p-dtf']
  },
  {
    id: 'p-osmotic', star: true, ch: 1, sec: 'colligative', pos: 4, cat: 'physical', group: 'Solutions', t: 'Osmotic pressure',
    eq: '\u03c0 = i \u00b7 C \u00b7 R \u00b7 T        (C in mol L\u207b\u00b9)',
    why: 'R = 0.0821 L atm K\u207b\u00b9 mol\u207b\u00b9 if you want atm; 8.314 J K\u207b\u00b9 mol\u207b\u00b9 gives Pa. Two solutions are ISOTONIC when their iC values match.',
    sym: {"π": "osmotic pressure, in the same pressure units as the R you use", "i": "van’t Hoff factor", "C": "molar concentration, in mol L⁻¹", "R": "gas constant — 0.0821 L atm K⁻¹ mol⁻¹ or 8.314 J K⁻¹ mol⁻¹", "T": "absolute temperature, in kelvin"},
    theory: 'Theory to remember: osmotic pressure is the largest colligative effect, which is why it is the one used for polymers and proteins whose molar mass is huge. It is measured in a membrane that passes solvent but not solute. Isotonic solutions have the same osmotic pressure, which is what \'normal saline\' means. For an electrolyte multiply by i, and for a mixture the pressures add.',
    ex: {
      q: 'Osmotic pressure of 0.01 M urea at 27 \u00b0C?',
      steps: ['T = 27 + 273 = 300 K', 'i = 1 for urea', '\u03c0 = 0.01 \u00d7 0.0821 \u00d7 300'],
      a: '\u03c0 = 0.246 atm',
    },
    hook: 'Best method for proteins and polymers because \u03c0 is measurable even when \u0394T\u1da0 is unmeasurably small. Also how IV drips are matched to blood (8.28 atm at 310 K).',
    exam: "\u2605 Osmosis and reverse osmosis, with the direction of solvent flow. For reverse osmosis, say that pressure greater than \u03c0 is applied to force solvent back \u2014 that is desalination.",
    trapLine: TRAPS['p-osmotic']
  },
  {
    id: 't-azeotrope', ch: 1, sec: 'solubility', pos: 3, star: true, cat: 'physical', group: 'Solutions', t: 'Ideal solutions, deviations and the two azeotropes',
    eq: 'ideal: ΔHmix = 0, ΔVmix = 0, obeys Raoult at every composition\npositive deviation → minimum-boiling azeotrope (ethanol–water, 95 %)\nnegative deviation → maximum-boiling azeotrope (acetone–chloroform)',
    why: 'Ideal solutions are the ones whose components do not care who they sit next to; a deviation is the two components either liking each other (negative) or disliking each other (positive), and a large enough deviation produces an azeotrope that cannot be separated by distillation.',
    theory: 'Theory to remember: an IDEAL solution follows Raoult’s law at every composition, with ΔHmix = 0 and ΔVmix = 0, because A–A, B–B and A–B interactions are all the same strength — benzene and toluene are the standard example. A POSITIVE deviation means the vapour pressure is HIGHER than Raoult predicts, which happens when A–B attractions are weaker than A–A and B–B: ethanol + water (the two can hydrogen-bond, but mixing breaks more hydrogen bonds than it makes) and ethanol + acetone. Positive deviation gives a MINIMUM-boiling azeotrope, because the mixture boils easier than either pure liquid — ethanol–water at about 95 % by volume boils at 351.15 K and cannot be concentrated further by ordinary distillation. A NEGATIVE deviation means the vapour pressure is LOWER than predicted, because A–B attractions are stronger than the pure ones: acetone + chloroform, where a hydrogen bond forms between the chloroform hydrogen and the acetone oxygen, and it is also exothermic with a volume contraction. Negative deviation gives a MAXIMUM-boiling azeotrope.',
    hook: 'Say the direction of the deviation and the direction of the boiling point together: positive deviation gives a lower-boiling azeotrope, negative deviation a higher-boiling one.',
    exam: '★ The two named azeotrope tables, the sign of ΔHmix for each type, and why ethanol–water cannot be distilled past 95 %. The reason is never "they mix badly" — it is which interactions are broken and which are made.',
  },
  {
    id: 'p-vant', star: true, ch: 1, sec: 'abnormal', pos: 1, cat: 'physical', group: 'Solutions', t: 'van\u2019t Hoff factor',
    eq: 'i = observed colligative effect / normal = 1 + (n \u2212 1)\u03b1',
    why: 'n is the number of ions one formula unit gives. \u03b1 is the degree of dissociation. If the solute ASSOCIATES instead, i < 1.',
    sym: {"i": "van’t Hoff factor — the number of particles actually present per formula unit", "n": "the number of ions one formula unit gives on complete dissociation", "α": "degree of dissociation — the fraction of formula units that have split (0 to 1)"},
    theory: 'Theory to remember: i is a measure of dissociation (i > 1) or association (i < 1), and it can never exceed the number of ions a formula unit gives — NaCl cannot exceed 2, CaCl₂ cannot exceed 3. In a dilute solution a weak acid dissociates more, so its i rises towards 2; in a concentrated solution ion pairing pulls i back down. Association: benzoic acid in benzene gives i ≈ 0.5 because two molecules pair into a dimer.',
    ex: {
      q: '0.1 m K\u2084[Fe(CN)\u2086] in water is 60% dissociated. Find i and the expected \u0394T\u1da0 (K\u1da0 = 1.86).',
      steps: ['K\u2084[Fe(CN)\u2086] \u2192 4K\u207a + [Fe(CN)\u2086]\u2074\u207b \u21d2 n = 5', 'i = 1 + (5 \u2212 1)(0.60) = 1 + 2.4', '\u0394T\u1da0 = i\u00b7K\u1da0\u00b7m = 3.4 \u00d7 1.86 \u00d7 0.1'],
      a: 'i = 3.4 and \u0394T\u1da0 = 0.63 K',
    },
    hook: 'Benzoic acid in benzene dimerises → i = 0.5, and the measured molar mass is DOUBLE the formula mass. Association flips the sign of the anomaly.',
    exam: "\u2605 Abnormal molar mass: i greater than 1 means dissociation, less than 1 means association, and i = 1 for a non-electrolyte.",
    trapLine: TRAPS['p-vant']
  },
  {
    id: 'p-molality', star: true, ch: 1, sec: 'conc', pos: 1, cat: 'physical', group: 'Solutions', t: 'Concentration units',
    eq: 'Molarity = n/V(L)   ·   Molality = n/kg solvent   ·   x = n\u1d62/n\u209c\u2092\u209c   ·   ppm = mg solute/kg solution',
    why: 'Molality and mole fraction are temperature-independent (they use mass). Molarity and normality use volume, which expands when warm.',
    sym: {"n": "moles of solute", "V": "volume of the SOLUTION, in litres — only molarity divides by this", "w": "mass of the SOLVENT, in kilograms — only molality divides by this"},
    theory: 'Theory to remember: molarity changes with temperature (the volume expands, the moles do not), molality does not — that is why colligative formulas use molality. Mole fraction and ppm are dimensionless and also temperature independent. To convert molarity to molality you must know the DENSITY of the solution, and the mass of solvent is mass of solution MINUS mass of solute — not the mass of the solution. The ranking rule for colligative comparisons: compare i × m, never the concentration alone — 0.1 m NaCl (i = 2, so 0.2) beats 0.2 m urea (i = 1, so 0.2) only on the stronger ion–dipole effect. Ranked: 0.1 m NaCl > 0.2 m urea > 0.1 m glucose. Count PARTICLES, not formula units.',
    ex: {
      q: 'Density of 1 M aqueous KCl is 1.04 g mL\u207b\u00b9. Convert 1 M to molality. (M KCl = 74.5)',
      steps: [
        '1 L solution contains 1 mol KCl = 74.5 g',
        'Mass of 1 L solution = 1040 g → water = 1040 \u2212 74.5 = 965.5 g = 0.9655 kg',
        'm = 1 / 0.9655',
      ],
      a: 'm = 1.036 mol kg\u207b\u00b9',
    },
    hook: 'This exact "M → m" conversion is how 1 molar NaCl gets plugged into the freezing-point formula. Board papers love it.',
    exam: "\u2605 Molality and mole fraction do not change with temperature, molarity does. That single sentence is the question.",
    trapLine: TRAPS['p-molality']
  },

  /* ---- Electrochemistry ---- */
  {
    id: 'p-emf', star: true, ch: 2, sec: 'cells', pos: 2, cat: 'physical', group: 'Electrochemistry', t: 'Standard EMF of a cell',
    eq: 'E\u00b0\u1d04\u2091\u2097\u2097 = E\u00b0(cathode) \u2212 E\u00b0(anode)',
    why: 'Both electrode potentials are quoted as REDUCTION potentials. Cathode is where reduction happens (higher E\u00b0), anode is oxidation.',
    sym: {"E°ᴄₑₗₗ": "the standard cell potential", "E°(cathode)": "the standard reduction potential of the electrode where reduction happens", "E°(anode)": "the standard reduction potential of the electrode where oxidation happens"},
    theory: 'Theory to remember: every electrode potential is a REDUCTION potential measured against the standard hydrogen electrode, which is zero by definition. The cell with the more positive E° is the cathode; the other is forced to oxidise. Reversing the cell reverses the sign. Feasibility: a reaction runs spontaneously when the cell built from it has a POSITIVE E°cell — and no individual potential can be measured in isolation, only a difference.',
    ex: {
      q: 'Cell: Cu | Cu\u00b2\u207a(1 M) || Ag\u207a(1 M) | Ag. E\u00b0(Cu\u00b2\u207a/Cu) = +0.34 V, E\u00b0(Ag\u207a/Ag) = +0.80 V. Find E\u00b0cell and the cell reaction.',
      steps: ['Ag\u207a has the higher potential → it is reduced at the cathode', 'E\u00b0cell = 0.80 \u2212 0.34', 'Anode oxidation: Cu → Cu\u00b2\u207a + 2e\u207b'],
      a: 'E\u00b0cell = +0.46 V ; Cu + 2Ag\u207a \u2192 Cu\u00b2\u207a + 2Ag',
    },
    hook: 'Positive E\u00b0cell means \u0394G\u00b0 is negative, which means the reaction runs on its own. If E\u00b0cell comes out negative you have written the cell backwards.',
    exam: "\u2605 Write the two half-equations, then E\u00b0cell = E\u00b0cathode \u2212 E\u00b0anode. A positive E\u00b0cell means spontaneous as written.",
    trapLine: TRAPS['p-emf']
  },
  {
    id: 'p-nernst', star: true, ch: 2, sec: 'nernst', pos: 1, cat: 'physical', group: 'Electrochemistry', t: 'Nernst equation',
    eq: 'E = E\u00b0 \u2212 (0.0591/n) log Q        at 298 K',
    why: 'n = electrons transferred. Q = [products]/[reactants] with each raised to its coefficient; pure solids and liquids are 1. If you are given a temperature other than 298 K, use 2.303RT/nF instead of 0.0591/n.',
    sym: {"E": "the cell potential at the concentrations you are given, in volts", "E°": "the standard cell potential at 1 M, 1 atm and 298 K", "n": "the number of electrons transferred in the balanced cell reaction", "Q": "the reaction quotient — products over reactants, each raised to its coefficient"},
    theory: 'Theory to remember: E changes with concentration because the free-energy driving force changes with Q. At 298 K the coefficient 0.0591/n comes from 2.303RT/F. The potential moves 59 mV per decade of concentration for a one-electron change, and the cell falls to zero when Q reaches K. In a concentration cell E° = 0 and the whole EMF comes from the ratio of the two concentrations. Solids and pure liquids never enter Q.',
    ex: {
      q: 'Zn | Zn\u00b2\u207a(0.1 M) || Cu\u00b2\u207a(1 M) | Cu, E\u00b0cell = 1.10 V. Find E.',
      steps: [
        'Reaction Zn + Cu\u00b2\u207a \u2192 Zn\u00b2\u207a + Cu, so n = 2',
        'Q = [Zn\u00b2\u207a]/[Cu\u00b2\u207a] = 0.1/1 = 0.1',
        'E = 1.10 \u2212 (0.0591/2) \u00d7 log(0.1) = 1.10 \u2212 (0.0296)(\u22121)',
      ],
      a: 'E = 1.13 V',
    },
    hook: 'Diluting the ANODE solution raises the EMF; diluting the cathode solution lowers it. As a cell discharges, Q grows and E falls to zero at equilibrium.',
    trapLine: TRAPS['p-nernst'],
    exam: EXAM['p-nernst']
  },
  {
    id: 'p-dg', star: true, ch: 2, sec: 'nernst', pos: 2, cat: 'physical', group: 'Electrochemistry', t: 'Gibbs energy from EMF',
    eq: '\u0394G\u00b0 = \u2212nFE\u00b0\u1d04\u2091\u2097\u2097        and        \u0394G = \u2212nFE',
    why: 'F = 96500 C mol\u207b\u00b9. This is the bridge between thermodynamics and electricity — the whole reason electrochemistry is examinable.',
    sym: {"ΔG°": "standard Gibbs energy change, in J or kJ per mole of reaction", "n": "moles of electrons transferred in the balanced cell reaction", "F": "Faraday constant, 96500 C per mole of electrons", "E°ᴄₑₗₗ": "the standard cell potential, in volts"},
    theory: 'Theory to remember: ΔG° = −nFE° is the bridge between thermodynamics and electricity — the cell voltage IS a free-energy meter. A positive E°cell means a negative ΔG° means a spontaneous reaction; the signs are always opposite, which is a free check. ΔG° measures standard conditions only; once the cell runs and concentrations move, use ΔG = −nFE with the actual E, and the cell dies when E reaches 0.',
    ex: {
      q: 'E\u00b0cell = +1.20 V, n = 2. Find \u0394G\u00b0.',
      steps: ['\u0394G\u00b0 = \u2212nFE\u00b0', '\u0394G\u00b0 = \u22122 \u00d7 96500 \u00d7 1.20'],
      a: '\u0394G\u00b0 = \u2212231 600 J = \u2212231.6 kJ mol\u207b\u00b9 (spontaneous)',
    },
    hook: 'Maximum work a cell can do = \u2212\u0394G = nFE. That is why a 1.1 V cell cannot do infinite work.',
    exam: "\u2605 \u0394G\u00b0 = \u2212nFE\u00b0, and the sign tells you spontaneity. Remember F = 96500 C mol\u207b\u00b9 and n from the balanced cell reaction.",
    trapLine: TRAPS['p-dg']
  },
  {
    id: 'p-kc', ch: 2, sec: 'nernst', pos: 3, cat: 'physical', group: 'Electrochemistry', t: 'Equilibrium constant from EMF',
    eq: 'log K\u1d04 = nE\u00b0\u1d04\u2091\u2097\u2097 / 0.0591',
    why: 'At equilibrium E = 0 and Q = K\u1d04. Substituting into the Nernst equation gives this directly. At 298 K only.',
    sym: {"Kᴄ": "the equilibrium constant of the cell reaction, written in concentrations", "n": "moles of electrons transferred in the balanced cell reaction", "E°ᴄₑₗₗ": "the standard cell potential, in volts"},
    theory: 'Theory to remember: the cell runs until E = 0, and at that moment Q = K, which gives log K = nE°/0.0591. A positive E° means K > 1 (products favoured); a negative E° means K < 1 (reaction barely proceeds). Do not confuse E° (intensive, per cell as written) with K (extensive, changes if you double the equation — n doubles and E° does not).',
    ex: {
      q: 'Cu + 2Ag\u207a \u21cc Cu\u00b2\u207a + 2Ag, E\u00b0cell = 0.46 V. Find K\u1d04.',
      steps: ['n = 2', 'log K\u1d04 = 2 \u00d7 0.46 / 0.0591 = 15.57', 'K\u1d04 = 10^15.57'],
      a: 'K\u1d04 \u2248 3.7 \u00d7 10\u00b9\u2075 — effectively goes to completion',
    },
    hook: 'Add voltages → multiply equilibrium constants. That is why putting two cells in series gives a huge K.',
    trapLine: TRAPS['p-kc']
  },
  {
    id: 'p-faraday1', star: true, ch: 2, sec: 'faraday', pos: 1, cat: 'physical', group: 'Electrochemistry', t: 'Faraday\u2019s first law of electrolysis',
    eq: 'W = (GMM / nF) \u00b7 I \u00b7 t = Z \u00b7 I \u00b7 t',
    why: 'W = mass deposited (g). GMM = gram molar mass, n = electrons per ion, F = 96500 C, I in ampere, t in second. Z = electrochemical equivalent.',
    sym: {"W": "mass of the substance deposited or liberated, in grams", "GMM": "gram molar mass of that substance, in g mol⁻¹", "n": "electrons per ion — the valency of the ion in that particular electrode reaction", "F": "Faraday constant, 96500 C mol⁻¹", "I": "current, in amperes", "t": "time, in seconds", "Z": "the electrochemical equivalent, GMM/nF, in g per coulomb"},
    theory: 'Theory to remember: one mole of electrons is 96,500 C, so the same charge deposits one equivalent of any metal — that is why the equivalent mass M/n is the quantity that counts, not the molar mass directly. Time must be in SECONDS and current in AMPERES before multiplying. The mass deposited never depends on the size of the electrode, only on the charge that passed. The ranking rule: the same charge deposits a mass proportional to the EQUIVALENT mass M/n, so Ag (108/1 = 108) > Cu (63.5/2 = 31.75) > H₂ (2/2 = 1). Order by equivalent mass, never by molar mass.',
    ex: {
      q: 'Current of 0.3 A passed for 45 minutes through CuSO\u2084. Mass of Cu deposited? (Cu = 63.5)',
      steps: ['t = 45 \u00d7 60 = 2700 s', 'Q = 0.3 \u00d7 2700 = 810 C', 'Cu\u00b2\u207a + 2e\u207b \u2192 Cu, so n = 2', 'moles Cu = Q/(nF) = 810/(2 \u00d7 96500) = 4.20 \u00d7 10\u207b\u00b3', 'W = 4.20 \u00d7 10\u207b\u00b3 \u00d7 63.5'],
      a: 'W = 0.266 g of copper',
    },
    hook: 'One mole of electrons (1 F = 96500 C) deposits one mole of Ag, but only HALF a mole of Cu, because Cu needs 2 electrons. Charge is fixed; mass depends on n.',
    exam: "\u2605 m = ZIt: charge, then moles of electrons, then divide by n. Always show the unit of the answer.",
    trapLine: TRAPS['p-faraday1']
  },
  {
    id: 'p-faraday2', star: true, ch: 2, sec: 'faraday', pos: 2, cat: 'physical', group: 'Electrochemistry', t: 'Faraday\u2019s second law',
    eq: 'W\u2081 / W\u2082 = E\u2081 / E\u2082        (E = equivalent mass = GMM/n)',
    why: 'Cells in SERIES carry identical charge. So the masses deposited are in the ratio of their equivalent masses.',
    sym: {"W₁": "mass deposited in the first cell, in grams", "W₂": "mass deposited in the second cell, in grams", "E₁": "equivalent mass of the first substance — its molar mass divided by n", "E₂": "equivalent mass of the second substance"},
    theory: 'Theory to remember: cells in series carry identical current for the same time, so they receive identical moles of electrons; what differs is the MASS, because each metal has a different equivalent mass. Do not compare molar masses directly — silver and copper deposit in the ratio of their equivalent masses, not their molar masses.',
    ex: {
      q: '0.2 mol of electrons pass through cells containing CuSO\u2084 and ZnSO\u2084 in series. Mass deposited on each cathode? (Cu 63.5, Zn 65)',
      steps: [
        'E(Cu) = 63.5/2 = 31.75 ; E(Zn) = 65/2 = 32.5',
        '0.2 mol e\u207b = 0.2/2 = 0.1 mol of each metal',
        'Cu: 0.1 \u00d7 63.5 ; Zn: 0.1 \u00d7 65',
      ],
      a: '31.75 g Cu and 32.5 g Zn',
    },
    hook: 'Same current, same time, different masses — the difference is entirely the valency.',
    exam: "\u2605 Two cells in series pass the same charge, so the masses deposit in the ratio of their equivalent masses M/n.",
    trapLine: TRAPS['p-faraday2']
  },
  {
    id: 'p-gas', ch: 2, sec: 'faraday', pos: 3, cat: 'physical', group: 'Electrochemistry', t: 'Volume of gas liberated',
    eq: 'moles of gas = Q / (nF)   then   V = moles \u00d7 22.4 L at STP',
    why: 'For H\u2082, 2H\u207a + 2e\u207b \u2192 H\u2082 so n = 2. For O\u2082, 2H\u2082O \u2192 O\u2082 + 4H\u207a + 4e\u207b so n = 4.',
    sym: {"Q": "the charge passed, in coulombs (current × time)", "n": "electrons per molecule of gas — 2 for H₂, 4 for O₂, 2 for Cl₂", "F": "Faraday constant, 96500 C mol⁻¹", "V": "volume of the gas at the stated conditions"},
    theory: 'Theory to remember: the volume of gas follows from the moles of electrons, then the molar volume — 22.4 L at STP (273 K, 1 bar) or 24 L at room temperature. Hydrogen needs 2 electrons per molecule, oxygen 4 (in acid) — using the wrong n halves or quarters the answer. At the cathode you get reduction (H₂), at the anode oxidation (O₂).',
    ex: {
      q: 'How many coulombs liberate 112 mL of H\u2082 at STP?',
      steps: ['moles H\u2082 = 0.112/22.4 = 5.0 \u00d7 10\u207b\u00b3', '2 mol e\u207b give 1 mol H\u2082 \u21d2 charge = 2 \u00d7 96500 \u00d7 5\u00d710\u207b\u00b3'],
      a: 'Q = 965 C',
    },
    hook: 'At STP 22.4 L = 1 mol. If they quote "at NTP" or 273 K/1 atm, same number. Otherwise you must use PV = nRT.',
    trapLine: TRAPS['p-gas']
  },
  {
    id: 'p-cond', star: true, ch: 2, sec: 'conduct', pos: 1, cat: 'physical', group: 'Electrochemistry', t: 'Resistance, conductivity and cell constant',
    eq: 'R = \u03c1l/A   ·   G = 1/R   ·   \u03ba = G \u00d7 (l/A)   ·   cell constant = l/A = \u03baR',
    why: '\u03c1 (\u03a9 cm) is resistivity of the SOLUTION, \u03ba (S cm\u207b\u00b9) is conductivity. The cell constant depends only on the geometry of the cell, so one measurement calibrates it forever.',
    sym: {"R": "resistance of the cell, in ohms", "ρ": "resistivity of the solution, in ohm cm", "l": "distance between the electrodes, in cm", "A": "area of each electrode, in cm²", "G": "conductance, 1/R, in siemens", "κ": "conductivity, in S cm⁻¹", "G*": "the cell constant, l/A, in cm⁻¹"},
    theory: 'Theory to remember: conductivity is the property of the SOLUTION, resistance the property of this particular cell — the cell constant l/A is the bridge. Dilution raises conductivity per unit concentration (the molar conductivity) because there are fewer ions blocking each other, but it lowers the conductivity itself, because there are fewer ions in total. Conductivity of an electrolyte FALLS as concentration rises; molar conductivity RISES as concentration falls.',
    ex: {
      q: '0.02 M KCl has R = 164 \u03a9 and \u03ba = 2.768 \u00d7 10\u207b\u00b3 S cm\u207b\u00b9. The same cell with 0.05 M AgNO\u2083 gives R = 78.5 \u03a9. Find \u039bm of AgNO\u2083.',
      steps: [
        'cell constant = \u03baR = 2.768\u00d710\u207b\u00b3 \u00d7 164 = 0.454 cm\u207b\u00b9',
        '\u03ba(AgNO\u2083) = 0.454 / 78.5 = 5.78 \u00d7 10\u207b\u00b3 S cm\u207b\u00b9',
        '\u039bm = 1000\u03ba/M = 1000 \u00d7 5.78\u00d710\u207b\u00b3 / 0.05',
      ],
      a: '\u039bm = 115.7 S cm\u00b2 mol\u207b\u00b9',
    },
    hook: 'The factor of 1000 in \u039bm = 1000\u03ba/M exists only because \u03ba uses cm\u00b3 and concentration uses litres. Forget it and you are off by a thousand.',
    exam: "\u2605 \u03ba = 1/\u03c1 and the cell constant G* = l/A. Show the units: S cm\u207b\u00b9 for conductivity.",
    trapLine: TRAPS['p-cond']
  },
  {
    id: 'p-lambda', star: true, ch: 2, sec: 'conduct', pos: 2, cat: 'physical', group: 'Electrochemistry', t: 'Molar and equivalent conductivity',
    eq: '\u039bm = 1000\u03ba / M        \u039beq = 1000\u03ba / N',
    why: 'M in mol L\u207b\u00b9, N in eq L\u207b\u00b9. Both increase on dilution because the ions stop getting in each other\u2019s way, even though \u03ba itself falls.',
    sym: {"Λm": "molar conductivity, in S cm² mol⁻¹", "Λeq": "equivalent conductivity", "κ": "conductivity of the solution, in S cm⁻¹", "M": "molarity of the solution, in mol L⁻¹ — 1000 converts L to cm³", "n": "the valency factor relating molar to equivalent conductivity"},
    theory: 'Theory to remember: molar conductivity always increases on dilution, for strong and weak electrolytes alike. For a strong electrolyte the rise is slight and linear (Kohlrausch: Λm = Λ°m − A√C); for a weak electrolyte it is steep, because dilution increases the degree of dissociation. The 1000 is a cm³ → L conversion — leaving it out gives an answer 1000× wrong. Units: κ in S cm⁻¹ and M in mol L⁻¹ give S cm² mol⁻¹.',
    ex: {
      q: 'Resistivity of a 0.8 M solution is 5 \u00d7 10\u207b\u00b3 \u03a9 cm. Find \u039bm.',
      steps: ['\u03ba = 1/\u03c1 = 1/(5\u00d710\u207b\u00b3) = 200 S cm\u207b\u00b9', '\u039bm = 1000 \u00d7 200 / 0.8'],
      a: '\u039bm = 2.5 \u00d7 10\u2075 S cm\u00b2 mol\u207b\u00b9',
    },
    hook: '\u03ba falls with dilution, \u039bm rises with dilution. Two different questions — read which one is asked.',
    exam: "\u2605 \u039bm = \u03ba \u00d7 1000 / M, and \u039bm increases on dilution because dissociation increases.",
    trapLine: TRAPS['p-lambda']
  },
  {
    id: 'p-kohlrausch', star: true, ch: 2, sec: 'conduct', pos: 3, cat: 'physical', group: 'Electrochemistry', t: 'Kohlrausch\u2019s law',
    eq: '\u039b\u00b0m = \u03bd\u208a\u03bb\u00b0\u208a + \u03bd\u208b\u03bb\u00b0\u208b',
    why: 'At infinite dilution each ion migrates independently and contributes a fixed amount. This is the ONLY way to get \u039b\u00b0m for a weak electrolyte, because its graph never reaches zero concentration.',
    sym: {"Λ°m": "limiting molar conductivity — the value at infinite dilution", "ν₊": "number of cations one formula unit gives", "λ°₊": "limiting ionic conductivity of the cation", "ν₋": "number of anions one formula unit gives", "λ°₋": "limiting ionic conductivity of the anion"},
    theory: 'Theory to remember: at infinite dilution every ion migrates independently, so the molar conductivity of an electrolyte is the sum of its ions, each weighted by how many the formula gives. This is the only practical way to get Λ°m for a WEAK electrolyte, which can never be measured directly — you combine it from strong electrolytes that share the same ions.',
    ex: {
      q: '\u039b\u00b0(CH\u2083COONa) = 91, \u039b\u00b0(HCl) = 426.16, \u039b\u00b0(NaCl) = 126.45. Find \u039b\u00b0(CH\u2083COOH).',
      steps: [
        'Want CH\u2083COO\u207b + H\u207a. Add: CH\u2083COONa + HCl \u2212 NaCl',
        '= 91 + 426.16 \u2212 126.45',
      ],
      a: '\u039b\u00b0(CH\u2083COOH) = 390.71 S cm\u00b2 mol\u207b\u00b9',
    },
    hook: 'Algebra on ions: what you want on the left, cancel spectators. Same trick gives \u039b\u00b0 for NH\u2084OH from Ba(OH)\u2082, BaCl\u2082, NH\u2084Cl.',
    exam: "\u2605 \u039b\u00b0m = \u03bd\u208a\u03bb\u00b0\u208a + \u03bd\u208b\u03bb\u00b0\u208b, and its two uses: weak electrolytes and sparingly soluble salts.",
    trapLine: TRAPS['p-kohlrausch']
  },
  {
    id: 'p-alpha', ch: 2, sec: 'conduct', pos: 4, cat: 'physical', group: 'Electrochemistry', t: 'Degree of dissociation and K\u2090',
    eq: '\u03b1 = \u039bm / \u039b\u00b0m        K\u2090 = C\u03b1\u00b2 / (1 \u2212 \u03b1)',
    why: 'The second is Ostwald\u2019s dilution law. \u03b1 is small for weak electrolytes, so 1 \u2212 \u03b1 \u2248 1 and K\u2090 \u2248 C\u03b1\u00b2.',
    sym: {"α": "degree of dissociation — the fraction of molecules ionised", "Λm": "molar conductivity at that concentration", "Λ°m": "limiting molar conductivity at infinite dilution", "Kₐ": "the acid dissociation constant", "C": "molar concentration of the acid, in mol L⁻¹"},
    theory: 'Theory to remember: this route works only for WEAK electrolytes, where α is small and the ions come from dissociation, not from a crystal. As concentration falls, α rises towards 1 and Kₐ stays constant — that constancy is Ostwald\'s dilution law, and it is the sign that Kₐ has been calculated correctly. A strong electrolyte gives α ≈ 1 at all concentrations and this formula does not apply.',
    ex: {
      q: '0.1 M CH\u2083COOH has \u039bm = 5.2 and \u039b\u00b0m = 390.7. Find \u03b1 and K\u2090.',
      steps: ['\u03b1 = 5.2 / 390.7 = 0.0133 (1.33% dissociated)', 'K\u2090 = 0.1 \u00d7 (0.0133)\u00b2 / (1 \u2212 0.0133)', 'K\u2090 = 1.77 \u00d7 10\u207b\u2075 / 0.9867'],
      a: '\u03b1 = 1.33%, K\u2090 \u2248 1.8 \u00d7 10\u207b\u2075',
    },
    hook: 'On dilution \u03b1 increases but C falls, so K\u2090 stays constant — that is the definition of an equilibrium constant.',
    trapLine: TRAPS['p-alpha']
  },

  /* ---- Kinetics ---- */
  {
    id: 'p-rate', star: true, ch: 3, sec: 'rate', pos: 1, cat: 'physical', group: 'Kinetics', t: 'Rate of reaction (unique rate)',
    eq: 'rate = \u2212(1/a)\u0394[A]/\u0394t = \u2212(1/b)\u0394[B]/\u0394t = +(1/c)\u0394[C]/\u0394t',
    why: 'Divide each species\u2019 rate by its stoichiometric coefficient. Otherwise one reaction would have several different "rates".',
    sym: {"Δ[A]": "change in the concentration of A over the interval (negative, since A is used up)", "Δt": "the time interval", "a": "stoichiometric coefficient of A in the balanced equation", "b": "stoichiometric coefficient of B"},
    theory: 'Theory to remember: the rate of reaction is a single number for the whole equation; the rates at which individual species appear or disappear differ by their stoichiometric coefficients. Convert to concentrations in mol L⁻¹ and time in seconds before dividing — a rate quoted per minute is 60× the rate per second. A rate of disappearance is reported as a POSITIVE number: the sign is already carried by the words \'falls by\'.',
    ex: {
      q: 'For 3Br\u2082 + 6OH\u207b \u2192 5Br\u207b + BrO\u2083\u207b + 3H\u2082O, \u2212\u0394[Br\u2082]/\u0394t = 0.06 M s\u207b\u00b9. Find the rate of formation of Br\u207b.',
      steps: ['rate = (1/3)(0.06) = 0.02 M s\u207b\u00b9', 'd[Br\u207b]/dt = 5 \u00d7 rate', '= 5 \u00d7 0.02'],
      a: '0.10 M s\u207b\u00b9',
    },
    hook: 'The minus sign is only there to make the rate positive for a disappearing reactant.',
    exam: "\u2605 The unique rate divides each species by its stoichiometric coefficient, with a sign for reactants.",
    trapLine: TRAPS['p-rate']
  },
  {
    id: 'p-order', star: true, ch: 3, sec: 'rate', pos: 2, cat: 'physical', group: 'Kinetics', t: 'Rate law, order and units of k',
    eq: 'rate = k[A]\u207f[B]\u1d50   ·   overall order = n + m   ·   units of k = mol\u00b9\u207b\u207f L\u207f\u207b\u00b9 s\u207b\u00b9',
    why: 'Order is EXPERIMENTAL — never read it off the balanced equation unless the step is elementary. Molecularity is the theoretical count of colliding species in one elementary step (always a whole number \u2265 1).',
    sym: {"k": "the rate constant — its units tell you the order", "[A]": "concentration of A, in mol L⁻¹", "n": "the order with respect to A (from experiment, not the equation)", "m": "the order with respect to B (from experiment, not the equation)"},
    theory: 'Theory to remember: order is EXPERIMENTAL, never read off the equation — a reaction can be second order in a species whose coefficient is 1. Units of k are the fingerprint of the order: s⁻¹ is first order, mol L⁻¹ s⁻¹ is zero order, L mol⁻¹ s⁻¹ is second order, because k = rate / (concentration)ⁿ must come out in the right units. The half-life of a first-order reaction does not depend on concentration; for zero order it halves as the concentration halves.',
    ex: {
      q: 'Doubling [A] doubles the rate; changing [B] does nothing. What is the rate law and the units of k?',
      steps: ['Order in A = 1 (rate \u221d [A])', 'Order in B = 0', 'Overall order 1 \u21d2 units of k = s\u207b\u00b9'],
      a: 'rate = k[A], k in s\u207b\u00b9',
    },
    hook: 'Order can be 0, fractional or even negative. Molecularity cannot. If a question says "elementary reaction", only then does order = molecularity.',
    exam: "\u2605 Order comes from experiment, never from the balanced equation. Units of k give the order: mol\u00b9\u207b\u207f L\u207f\u207b\u00b9 s\u207b\u00b9.",
    trapLine: TRAPS['p-order']
  },
  {
    id: 'p-zero', star: true, ch: 3, sec: 'integrated', pos: 1, cat: 'physical', group: 'Kinetics', t: 'Zero-order integrated rate law',
    eq: '[A] = [A]\u2080 \u2212 kt        t\u00bd = [A]\u2080 / 2k',
    why: 'Concentration falls linearly with time (slope \u2212k). Half-life is proportional to the starting concentration, and the reaction finishes in a FINITE time.',
    sym: {"[A]": "concentration of A at time t", "[A]₀": "starting concentration of A", "k": "the rate constant, in mol L⁻¹ s⁻¹ for zero order", "t": "time from the start", "t½": "half-life — the time for half of A to be used up"},
    theory: 'Theory to remember: zero order means the rate does not depend on concentration at all — it is set by the surface or the light, so the concentration falls in a straight line and can reach exactly zero. A zero-order reaction FINISHES; a first-order one never quite does, because the rate slows as the reactant dwindles. t½ = [A]₀/2k means the half-life gets shorter as the reaction proceeds — the opposite of first order.',
    ex: {
      q: 'k = 2.0 \u00d7 10\u207b\u00b2 mol L\u207b\u00b9 s\u207b\u00b9, [A]\u2080 = 0.10 M. When is it complete?',
      steps: ['Complete means [A] = 0', 't = [A]\u2080/k = 0.10/0.02'],
      a: 't = 5 s',
    },
    hook: 'Zero order happens on a saturated catalyst surface or in a photochemical reaction — the rate stops depending on concentration because something else is the bottleneck.',
    exam: "\u2605 Zero order: [A] against t is a straight line with slope \u2212k, and t\u00bd = [A]\u2080/2k \u2014 the half-life halves as the start halves.",
    trapLine: TRAPS['p-zero']
  },
  {
    id: 'p-first', star: true, ch: 3, sec: 'integrated', pos: 2, cat: 'physical', group: 'Kinetics', t: 'First-order integrated rate law',
    eq: 'kt = 2.303 log([A]\u2080/[A])        t\u00bd = 0.693/k',
    why: 'log here is base 10. Half-life is INDEPENDENT of starting concentration — that is the fingerprint of first order. Every half-life removes half of whatever is left, so the reaction never quite finishes.',
    sym: {"k": "the rate constant, in s⁻¹ for first order", "t": "time from the start", "[A]₀": "starting concentration of A", "[A]": "concentration of A at time t", "t½": "half-life, 0.693/k — independent of the starting concentration"},
    theory: 'Theory to remember: first order means the half-life is constant, because the rate falls in step with the concentration — that constancy is the signature. The number of half-lives, not the elapsed time, decides how much remains: 1/4 after two, 1/8 after three. k is in s⁻¹, and 2.303 converts natural log to log to base 10 — mixing the two is the classic arithmetic slip.',
    ex: {
      q: 'A first-order reaction is 90% complete in 30 min. Find k, then t\u00bd.',
      steps: [
        '[A]/[A]\u2080 = 10/100 = 0.1',
        'k = (2.303/30) \u00d7 log(100/10) = (2.303 \u00d7 1)/30',
        't\u00bd = 0.693/k',
      ],
      a: 'k = 0.0768 min\u207b\u00b9, t\u00bd \u2248 9.0 min',
    },
    hook: '50% \u2192 1 half-life, 75% \u2192 2, 87.5% \u2192 3, 99.9% \u2192 10. Radioactive decay, ester hydrolysis and inversion of cane sugar are all first order.',
    trapLine: TRAPS['p-first'],
    exam: EXAM['p-first']
  },
  {
    id: 'p-arrhenius', ch: 3, sec: 'arrhenius', pos: 1, cat: 'physical', group: 'Kinetics', t: 'Arrhenius equation',
    eq: 'k = A e^(\u2212Ea/RT)        log k = log A \u2212 Ea / (2.303RT)',
    why: 'A is the frequency/pre-exponential factor, Ea the activation energy. A plot of log k against 1/T gives a straight line with slope \u2212Ea/2.303R and intercept log A.',
    sym: {"k": "the rate constant", "A": "the frequency factor (pre-exponential factor), same units as k", "Ea": "activation energy, in J mol⁻¹", "R": "gas constant, 8.314 J K⁻¹ mol⁻¹", "T": "absolute temperature, in kelvin"},
    theory: 'Theory to remember: the plot of log k against 1/T is a straight line whose slope is −Ea/2.303R and whose intercept is log A, which is why Ea is found from the slope and never from a single rate constant. Rate roughly doubles for every 10 K rise near room temperature because Ea/RT is large. A catalyst lowers Ea but does not change A or the enthalpy of the reaction — it changes only the barrier.',
    ex: {
      q: 'A reaction\u2019s rate doubles when T goes from 300 K to 310 K. Find Ea.',
      steps: [
        'log(k\u2082/k\u2081) = log 2 = 0.301',
        '0.301 = (Ea / (2.303 \u00d7 8.314)) \u00d7 (10 / (300 \u00d7 310))',
        '0.301 = Ea \u00d7 1.679 \u00d7 10\u207b\u2075 \u21d2 Ea = 53 500 J',
      ],
      a: 'Ea \u2248 53.6 kJ mol\u207b\u00b9',
    },
    hook: 'The rule of thumb: rate doubles or triples for every 10 K rise. A catalyst lowers Ea but never changes \u0394H or the equilibrium constant.',
    trapLine: TRAPS['p-arrhenius'],
    exam: EXAM['p-arrhenius']
  },
  {
    id: 'p-twoT', star: true, ch: 3, sec: 'arrhenius', pos: 2, cat: 'physical', group: 'Kinetics', t: 'Rate constants at two temperatures',
    eq: 'log(k\u2082/k\u2081) = (Ea / 2.303R) \u00d7 (T\u2082 \u2212 T\u2081)/(T\u2081T\u2082)',
    why: 'Eliminate A by subtracting the Arrhenius equation at two temperatures. Ea is in J mol\u207b\u00b9 here — convert from kJ before substituting.',
    sym: {"k₁": "the rate constant at temperature T₁", "k₂": "the rate constant at temperature T₂", "Ea": "activation energy, in J mol⁻¹", "R": "gas constant, 8.314 J K⁻¹ mol⁻¹", "T₁": "the lower temperature, in kelvin", "T₂": "the higher temperature, in kelvin"},
    theory: 'Theory to remember: with two rate constants at two temperatures you do not need A, which cancels. The order of the temperatures matters: keep T₂ the higher one and the ratio T₂ − T₁ positive, or the sign of Ea comes out wrong. Ea is in J mol⁻¹ in this equation and R is 8.314 — converting to kJ is the last step, not the first.',
    ex: {
      q: 'k = 1 \u00d7 10\u207b\u00b2 s\u207b\u00b9 at 300 K. What is k at 320 K if Ea = 50 kJ mol\u207b\u00b9?',
      steps: [
        'log(k\u2082/10\u207b\u00b2) = (50000/(2.303\u00d78.314)) \u00d7 (20/(300\u00d7320))',
        '= 2612 \u00d7 2.083 \u00d7 10\u207b\u2074 = 0.544',
        'k\u2082 = 10\u207b\u00b2 \u00d7 10^0.544',
      ],
      a: 'k\u2082 \u2248 3.5 \u00d7 10\u207b\u00b2 s\u207b\u00b9',
    },
    hook: 'Sanity check: raising T must raise k. If your answer goes down, you swapped T\u2081 and T\u2082.',
    exam: "\u2605 The two-temperature form of Arrhenius eliminates A; state Ea in kJ mol\u207b\u00b9 with the sign and unit.",
    trapLine: TRAPS['p-twoT']
  },
  {
    id: 'p-pseudo', star: true, ch: 3, sec: 'integrated', pos: 3, cat: 'physical', group: 'Kinetics', t: 'Pseudo-first-order reactions',
    eq: 'rate = k\u2032[A][B]  \u2192  rate = k[A]  when [B] is in huge excess',
    why: 'Molecularity is 2 but order measures as 1, because the concentration of the excess reagent barely changes so it is absorbed into the rate constant.',
    sym: {"k′": "the observed pseudo rate constant", "k": "the true second-order rate constant", "[A]": "concentration of the reactant being followed", "[B]": "concentration of the reactant in large excess — effectively constant"},
    theory: 'Theory to remember: a pseudo-first-order reaction IS second order in truth — one reactant is in such huge excess that its concentration barely changes, so it behaves as constant and moves into k′. This is why the order depends on which reactant you watch, and why the rate constant k obtained this way is the true k divided by the excess concentration. Hydrolysis in water is the standard example.',
    ex: {
      q: 'Hydrolysis of ethyl acetate: CH\u2083COOC\u2082H\u2085 + H\u2082O(excess) \u2192 CH\u2083COOH + C\u2082H\u2085OH. What is the observed order?',
      steps: ['[H\u2082O] is essentially constant', 'rate = k\u2032[ester][H\u2082O] = k[ester]', 'Observed order = 1'],
      a: 'Pseudo first order; k = k\u2032[H\u2082O]',
    },
    hook: 'Also inversion of cane sugar (excess water) and acidic hydrolysis of starch. If the question says "excess", suspect pseudo-first-order.',
    exam: "\u2605 Pseudo-first-order: one reactant in large excess, so its concentration is effectively constant.",
    trapLine: TRAPS['p-pseudo']
  },

  /* ================================================================ INORGANIC */
  {
    id: 'i-oxstate', ch: 4, sec: 'config', pos: 1, cat: 'inorganic', group: 'Basics', t: 'Oxidation number — the six rules',
    eq: 'Sum of all oxidation numbers in a species = its overall charge',
    why: 'Free element = 0 · O = \u22122 (except peroxides \u22121, OF\u2082 +2) · H = +1 (except hydrides \u22121) · Group 1 = +1, Group 2 = +2 · F always \u22121 · Sum equals the charge on the ion.',
    theory: 'Theory to remember: the sum of oxidation numbers equals the charge on the species. Oxygen is −2 except in peroxides (−1) and with fluorine; hydrogen is +1 except in hydrides (−1); a monatomic ion is its charge. Disproportionation is the same element going both up and down in one reaction — that is the sign to look for. In a compound like Fe₃O₄ the average is +8/3, which is why the element can be mixed-valence. The ranking rule for a series: work out each species from the sum rule and compare — Mn in KMnO₄ is +7, in MnO₂ +4, in MnSO₄ +2, in MnO +2. When two come out equal, remember they can still be different compounds; the question is asking for the NUMBER, not the compound. Ranked highest first: KMnO₄ (+7) > MnO₂ (+4) > MnSO₄ (+2) = MnO (+2).',
    ex: {
      q: 'Find the oxidation state of the metal in (a) KMnO\u2084 (b) K\u2082Cr\u2082O\u2087 (c) [Fe(CN)\u2086]\u2074\u207b (d) [Co(NH\u2083)\u2085(CO\u2083)]Cl',
      steps: [
        '(a) +1 + x + 4(\u22122) = 0 \u21d2 x = +7',
        '(b) 2(+1) + 2x + 7(\u22122) = 0 \u21d2 2x = 12 \u21d2 x = +6',
        '(c) x + 6(\u22121) = \u22124 \u21d2 x = +2',
        '(d) NH\u2083 is neutral, CO\u2083\u00b2\u207b is \u22122, Cl\u207b outside is \u22121: x + 0 + (\u22122) = +1 \u21d2 x = +3',
      ],
      a: 'Mn = +7, Cr = +6, Fe = +2, Co = +3',
    },
    hook: 'In a coordination compound the counter-ions outside the bracket are separate. Only the ligand charges inside the bracket count towards the metal.',
    trapLine: TRAPS['i-oxstate'],
    exam: EXAM['i-oxstate']
  },
  {
    id: 'i-ean', star: true, ch: 5, sec: 'ean', pos: 1, cat: 'inorganic', group: 'Coordination', t: 'Effective Atomic Number (EAN)',
    eq: 'EAN = Z \u2212 (oxidation state) + 2 \u00d7 (coordination number)',
    why: 'Electrons on the metal after losing its oxidation-state electrons, plus 2 donated by every ligand donor atom (each ligand pair contributes 2).',
    sym: {"Z": "atomic number of the central metal", "EAN": "effective atomic number — electrons around the metal once the ligands have donated"},
    theory: 'Theory to remember: EAN counts the electrons on the metal, not the electrons it contributed. Each ligand pair donates two. The rule (18 electrons) explains why stable complexes have a particular coordination number and why metal carbonyls form the way they do. It is a useful bookkeeping check, not a hard law — many stable complexes, especially the 3d ones, do not obey it.',
    ex: {
      q: 'Find the EAN of Fe in [Fe(CN)\u2086]\u2074\u207b.',
      steps: ['Z(Fe) = 26, oxidation state = +2', 'Electrons on Fe\u00b2\u207a = 26 \u2212 2 = 24', '6 CN\u207b ligands donate 12 e\u207b', 'EAN = 24 + 12'],
      a: 'EAN = 36, the krypton configuration (Sidgwick\u2019s rule satisfied)',
    },
    hook: 'Stable complexes usually hit 36 (Kr) or 54 (Xe). If EAN is not a noble-gas number, the complex is less stable.',
    exam: "\u2605 Count electrons: metal electrons at its oxidation state plus two per ligand pair, and compare with 18 or 36.",
    trapLine: TRAPS['i-ean']
  },
  {
    id: 'i-mu', star: true, ch: 4, sec: 'oxstate', pos: 1, cat: 'inorganic', group: 'Coordination', t: 'Spin-only magnetic moment',
    eq: '\u00b5 = \u221an(n + 2)  \u00b5B',
    why: 'n = number of unpaired electrons. Count electrons, fill the d orbitals using the high-spin or low-spin rule, then count what is left unpaired.',
    sym: {"µ": "the spin-only magnetic moment, in Bohr magnetons (BM)", "n": "number of unpaired electrons"},
    theory: 'Theory to remember: the spin-only formula counts UNPAIRED electrons, not total electrons. High spin leaves maximum unpaired; low spin pairs them up and the moment falls steeply. μ = 0 means no unpaired electrons, which for a complex means a square planar or low-spin configuration. Values are approximate because the formula ignores orbital contribution — a measured value above the spin-only one usually means orbital contribution, not a wrong count. The ranking rule: magnetic moment follows the number of UNPAIRED electrons, never the total — high-spin d⁵ (five unpaired, μ ≈ 5.9 BM) > low-spin d⁵ (one unpaired, μ ≈ 1.7) > low-spin d⁶ (none, μ = 0). Pairing up always lowers the moment.',
    ex: {
      q: 'Find \u00b5 for (a) high-spin d\u2075, (b) high-spin d\u2076, (c) d\u2078 [NiCl\u2084]\u00b2\u207b.',
      steps: [
        '(a) d\u2075 high spin: all 5 orbitals singly occupied \u21d2 n = 5, \u00b5 = \u221a(5\u00d77) = \u221a35',
        '(b) d\u2076 high spin: t\u2082g\u2074 e\u2089\u00b2 \u21d2 n = 4, \u00b5 = \u221a(4\u00d76) = \u221a24',
        '(c) d\u2078 tetrahedral: e\u2074 t\u2082\u2074 \u21d2 n = 2, \u00b5 = \u221a(2\u00d74) = \u221a8',
      ],
      a: '5.92 \u00b5B, 4.90 \u00b5B, 2.83 \u00b5B',
    },
    hook: 'Low-spin d\u2076 gives n = 0 \u21d2 diamagnetic \u21d2 \u00b5 = 0. That is why [Fe(CN)\u2086]\u2074\u207b is diamagnetic and [Fe(H\u2082O)\u2086]\u00b2\u207a is not.',
    exam: "\u2605 \u03bc = \u221an(n+2) BM. Give n first, then the value, then whether it matches high or low spin.",
    trapLine: TRAPS['i-mu']
  },
  {
    id: 't-cft-detail', ch: 5, sec: 'bonding', pos: 3, cat: 'inorganic', group: 'Coordination', t: 'What crystal field splitting does to colour, spin and geometry',
    eq: 'Δ₀ = 10 Dq  ·  E = hc/λ  ·  CFSE = [−0.4 n(t₂g) + 0.6 n(e₉)]Δ₀ (+ P for pairing)\ntetrahedral: Δt = 4/9 Δ₀  ·  square planar: largest splitting',
    why: 'Crystal field theory says the ligands are point charges that repel the metal d electrons unequally — the three orbitals that point between the ligands are stabilised and the two that point at them are raised, and that gap is what produces colour, spin states and shape preferences.',
    sym: {"Δ₀": "octahedral crystal-field splitting (10 Dq), in kJ mol⁻¹", "CFSE": "crystal field stabilisation energy", "E": "the energy of the light absorbed", "λ": "wavelength of the light absorbed, in metres"},
    theory: 'Theory to remember: in an octahedral field the two orbitals pointing directly at the ligands (d(x²−y²) and d(z²), the e₉ set) are raised by +0.6Δ₀ and the three pointing between them (d(xy), d(yz), d(xz), the t₂g set) are lowered by −0.4Δ₀. Colour comes from an electron jumping that gap: the complex absorbs one wavelength and you see the complementary colour, so the observed colour of [Ti(H₂O)₆]³⁺ (purple) is the complement of the green-yellow it absorbs. Because Δ₀ is set by the ligand, the same metal ion gives different colours with different ligands — that is the spectrochemical series in action — and increasing the oxidation state of the metal raises Δ₀ too, which is why the colour changes on oxidising. The SPIN depends on Δ₀ against the pairing energy P: if Δ₀ is small (weak field) the fourth electron goes into the upper set and the complex is HIGH SPIN; if Δ₀ is large (strong field) it pairs up in the lower set and the complex is LOW SPIN. The geometry changes the size of the gap and the geometry is chosen accordingly: tetrahedral splitting is only 4/9 of octahedral, so tetrahedral complexes are always high spin and are usually favoured by large ligands (Cl⁻, Br⁻, I⁻); square planar splitting is the largest, so square planar complexes are low spin and are typical of d⁸ ions such as Ni²⁺, Pd²⁺, Pt²⁺ and Cu²⁺. The magnetic moment follows the number of unpaired electrons, not the total d count.',
    hook: 'Three questions, in order: how big is Δ₀ (ligand and oxidation state)? Is it bigger or smaller than the pairing energy (high or low spin)? And what colour is the complement of what it absorbs?',
    exam: '★ The Δ₀ values of +0.6 and −0.4, the reason a complex is coloured, the square planar d⁸ rule, and the complement-colour reasoning are all regularly asked. For a "which is high spin" question, quote Δ₀ against P — not "because it is weak".',
  },
  {
    id: 'i-cfse', ch: 5, sec: 'bonding', pos: 1, cat: 'inorganic', group: 'Coordination', t: 'Crystal field splitting and CFSE',
    eq: '\u0394\u2080 = 10 Dq        CFSE = [\u22120.4 \u00d7 n(t\u2082g) + 0.6 \u00d7 n(e\u2089)] \u0394\u2080',
    why: 'In an octahedral field the five d orbitals split into a lower t\u2082g set (3 orbitals, each stabilised by 0.4\u0394\u2080) and an upper e\u2089 set (2 orbitals, each destabilised by 0.6\u0394\u2080).',
    sym: {"Δ₀": "octahedral splitting, 10 Dq", "CFSE": "crystal field stabilisation energy — negative means stabilised"},
    theory: 'Theory to remember: in an octahedral field the three t₂g orbitals are lowered by 0.4Δ₀ and the two e₉ orbitals raised by 0.6Δ₀, so the total must balance — that is why 0.4 and 0.6, not equal amounts. δ-only counting gives the NET stabilisation; a high-spin d⁵ like Mn²⁺ has three down and two up, which cancels exactly, giving CFSE = 0. High spin means small Δ₀ and weak-field ligands; low spin means strong-field ligands. The ranking rule: CFSE rises with the number of electrons in t₂g and falls with electrons in e₉, so fill t₂g first. High-spin d⁵ is the exception that cancels to zero; low-spin configurations always have the higher CFSE because they pair up and occupy the lower set fully.',
    ex: {
      q: 'Find the CFSE of (a) d\u00b3, (b) high-spin d\u2074, (c) low-spin d\u2076, in an octahedral field.',
      steps: [
        '(a) t\u2082g\u00b3 e\u2089\u2070 \u21d2 3(\u22120.4) = \u22121.2\u0394\u2080',
        '(b) t\u2082g\u00b3 e\u2089\u00b9 \u21d2 3(\u22120.4) + 1(0.6) = \u22120.6\u0394\u2080',
        '(c) t\u2082g\u2076 e\u2089\u2070 \u21d2 6(\u22120.4) = \u22122.4\u0394\u2080',
      ],
      a: '\u22121.2\u0394\u2080, \u22120.6\u0394\u2080, \u22122.4\u0394\u2080',
    },
    hook: 'High spin or low spin is decided by \u0394\u2080 versus the pairing energy P: strong-field ligand (large \u0394\u2080) forces pairing \u21d2 low spin. Remember the series: I\u207b < Br\u207b < Cl\u207b < F\u207b < H\u2082O < NH\u2083 < en < NO\u2082\u207b < CN\u207b < CO.',
    trapLine: TRAPS['i-cfse'],
    exam: EXAM['i-cfse']
  },
  {
    id: 'i-complex-charge', star: true, ch: 5, sec: 'naming', pos: 1, cat: 'inorganic', group: 'Coordination', t: 'Charge and naming of a complex',
    eq: 'charge on complex = x(metal) + \u03a3(ligand charges)',
    why: 'Common ligand charges: Cl\u207b, Br\u207b, I\u207b, CN\u207b, OH\u207b, NO\u2082\u207b, SCN\u207b = \u22121 · CO\u2083\u00b2\u207b, SO\u2084\u00b2\u207b, C\u2082O\u2084\u00b2\u207b = \u22122 · NH\u2083, H\u2082O, CO, en, NO = neutral. Coordination number = sum of denticities.',
    sym: {"Σ": "the sum of the ligand charges", "x": "the oxidation state of the metal, which is what you are finding", "n": "the charge written outside the bracket, on the whole complex"},
    theory: 'Theory to remember: the charge of the complex is the metal\'s oxidation state minus or plus what the ligands contribute — anionic ligands subtract, neutral ones do not change it, and the overall sign comes from the whole. The counter-ions make the compound neutral, so [Pt(NH₃)₂Cl₂] carries no charge while K₄[Fe(CN)₆] carries 4⁻. Charge and coordination number together decide whether the complex can be an electrolyte, and that is what the conductivity questions test. The ranking rule: with the same metal, a more negative ligand set gives a more negative complex charge, and a higher oxidation state gives a more positive one. The counter-ions then make the whole compound neutral, so the complex\'s charge is what you read from the formula after the metal.',
    ex: {
      q: 'Name [Co(NH\u2083)\u2085(CO\u2083)]Cl and give the charge and CN.',
      steps: [
        'Inside the bracket: Co + 0 (NH\u2083) + (\u22122) (CO\u2083) = +1',
        'Outside Cl\u207b balances it \u21d2 Co is +3',
        'CN = 5 NH\u2083 + 1 carbonato = 6',
        'Name: pentaamminecarbonatocobalt(III) chloride',
      ],
      a: '+3 cobalt, CN 6, pentaamminecarbonatocobalt(III) chloride',
    },
    hook: 'Ligands are named alphabetically (ammine before carbonato), the metal last with its oxidation state in Roman numerals. Anionic complexes end in "-ate" (ferrate, cuprate).',
    exam: "\u2605 The charge outside the bracket is the total; subtract the ligand charges to get the metal\u2019s oxidation state.",
    trapLine: TRAPS['i-complex-charge']
  },
  {
    id: 'i-kmno4', ch: 4, sec: 'reagents', pos: 4, cat: 'inorganic', group: 'Redox reagents', t: 'KMnO\u2084 — how many electrons?',
    eq: 'acidic: MnO\u2084\u207b + 8H\u207a + 5e\u207b \u2192 Mn\u00b2\u207a + 4H\u2082O  (5e\u207b)\nneutral: MnO\u2084\u207b + 2H\u2082O + 3e\u207b \u2192 MnO\u2082 + 4OH\u207b  (3e\u207b)\nalkaline: MnO\u2084\u207b + e\u207b \u2192 MnO\u2084\u00b2\u207b  (1e\u207b)',
    why: 'Mn goes from +7 down to +2, +4 or +6 depending on the medium. The number of electrons decides the equivalent mass: E = M/5, M/3 or M/1.',
    sym: {"n": "electrons taken per MnO₄⁻: 5 in acid, 3 in neutral, 1 in strong alkali"},
    theory: 'Theory to remember: the electrons accepted by permanganate depend on the MEDIUM — five in acid (Mn⁷⁺ → Mn²⁺), three in neutral or weakly basic (→ MnO₂), one in strong alkali (→ MnO₄²⁻, manganate). So the equivalent mass of KMnO₄ is 31.6, 52.7 or 158 depending on the medium, and a question that does not state the medium has no single answer. The colour changes with it: purple → colourless, purple → brown, purple → green.',
    ex: {
      q: 'Iron(II) is titrated with KMnO\u2084 in acid. What volume of 0.02 M KMnO\u2084 oxidises 0.1 mol Fe\u00b2\u207a?',
      steps: ['Fe\u00b2\u207a \u2192 Fe\u00b3\u207a + e\u207b, so 0.1 mol Fe gives 0.1 mol e\u207b', 'Each MnO\u2084\u207b takes 5 e\u207b \u21d2 moles MnO\u2084\u207b = 0.1/5 = 0.02', 'V = 0.02/0.02 = 1 L'],
      a: '1 litre of 0.02 M KMnO\u2084',
    },
    hook: 'Purple colour disappears as MnO\u2084\u207b becomes colourless Mn\u00b2\u207a — that is a self-indicating titration, no indicator needed.',
    trapLine: TRAPS['i-kmno4'],
    exam: EXAM['i-kmno4']
  },
  {
    id: 'i-k2cr2o7', star: true, ch: 4, sec: 'reagents', pos: 1, cat: 'inorganic', group: 'Redox reagents', t: 'K\u2082Cr\u2082O\u2087 in acid',
    eq: 'Cr\u2082O\u2087\u00b2\u207b + 14H\u207a + 6e\u207b \u2192 2Cr\u00b3\u207a + 7H\u2082O  (6e\u207b total, 3 per Cr)',
    why: 'Cr goes +6 \u2192 +3. Orange dichromate becomes green Cr\u00b3\u207a. In base the equilibrium flips to yellow chromate: Cr\u2082O\u2087\u00b2\u207b + 2OH\u207b \u21cc 2CrO\u2084\u00b2\u207b + H\u2082O.',
    sym: {"n": "electrons taken per Cr₂O₇²⁻: 6 in acid (each Cr goes +6 to +3)"},
    theory: 'Theory to remember: in acid one dichromate takes SIX electrons, three per chromium, because both Cr go from +6 to +3. In alkali it only goes to chromate without a change in oxidation state, so it is not acting as an oxidant there. Dichromate is a stronger oxidant in acid, and it can be titrated only with an internal indicator, because its own colour change is not sharp enough. The ranking rule: oxidising strength in acid falls MnO₄⁻ (1.51 V) > Cr₂O₇²⁻ (1.33 V) > Fe³⁺ (0.77 V); the more positive the E°, the stronger the oxidant. That order is why permanganate can oxidise what dichromate cannot.',
    ex: {
      q: 'Equivalent mass of K\u2082Cr\u2082O\u2087 in acid medium? (M = 294)',
      steps: ['Total 6 electrons accepted per formula unit', 'E = M/6', '= 294/6'],
      a: 'E = 49',
    },
    hook: 'Dichromate is preferred over permanganate in titrations because it does not oxidise chloride and MnO\u2084\u207b does.',
    exam: "\u2605 Six electrons per dichromate in acid \u2014 two Cr each going +6 to +3. Count electrons, then balance.",
    trapLine: TRAPS['i-k2cr2o7']
  },
  {
    id: 'i-spin-config', star: true, ch: 4, sec: 'oxstate', pos: 2, cat: 'inorganic', group: 'd & f Block', t: 'Measuring \u0394\u2080 from colour',
    eq: 'E = h\u03bd = hc/\u03bb        \u0394\u2080 (in kJ mol\u207b\u00b9) = hcN\u2090/\u03bb',
    why: 'The energy gap between the split d orbitals equals the energy of the photon absorbed. That is why the observed colour is the COMPLEMENT of the colour absorbed.',
    theory: 'Theory to remember: the colour of a complex TELLS you Δ₀, because the light absorbed is exactly the energy of the d–d gap: E = hc/λ. Strong-field ligands (CN⁻, CO) give a large Δ₀ and absorb blue-violet, so the complex looks yellow; weak-field (H₂O, halides) give a small Δ₀ and absorb red, so it looks green. If a complex is colourless, the gap is outside the visible range — d⁰, d¹⁰, or high-spin d⁵. The ranking rule: the stronger the ligand field, the larger Δ₀, the shorter the wavelength absorbed and the further the colour moves to the blue end — CN⁻ > NO₂⁻ > NH₃ > H₂O > F⁻ > Cl⁻ > Br⁻ > I⁻ (the spectrochemical series). Δ₀ is measured from the colour, never guessed.',
    ex: {
      q: '[Ti(H\u2082O)\u2086]\u00b3\u207a absorbs at \u03bb = 500 nm. Find \u0394\u2080.',
      steps: [
        'E = hc/\u03bb = (6.626\u00d710\u207b\u00b3\u2074 \u00d7 3\u00d710\u2078)/(500\u00d710\u207b\u2079)',
        '= 3.98 \u00d7 10\u207b\u00b9\u2079 J per ion',
        'per mole: \u00d7 6.022\u00d710\u00b2\u00b3 = 2.4 \u00d7 10\u2075 J mol\u207b\u00b9',
        'Absorbs green-yellow \u21d2 appears purple/violet',
      ],
      a: '\u0394\u2080 \u2248 240 kJ mol\u207b\u00b9, solution is purple',
    },
    hook: 'd\u2070 (Sc\u00b3\u207a) and d\u00b9\u2070 (Zn\u00b2\u207a, Cu\u207a) are colourless — no d–d transition possible. That single fact answers a lot of MCQs.',
    exam: "\u2605 E = hc/\u03bb for one photon, times N_A for a mole. Convert \u0394\u2080 to kJ mol\u207b\u00b9 with the unit stated.",
    trapLine: TRAPS['i-spin-config']
  },
  {
    id: 't-lanthanoid', ch: 4, sec: 'lanthanoid', pos: 1, star: true, cat: 'inorganic', group: 'd & f Block', t: 'Lanthanoids and actinoids — the contraction and its consequences',
    eq: 'Ce (4f¹ 5d⁰ 6s²) → Lu (4f¹⁴ 5d¹ 6s²)   |   general: [Xe] 4f¹⁻¹⁴ 5d⁰⁻¹ 6s²\nLn³⁺ is the common ion (Ce⁴⁺ also stable; Eu²⁺, Yb²⁺ exist)',
    why: 'The 4f electrons are buried inside the atom and shield the nucleus badly, so the increasing nuclear charge pulls the atom in — a small effect per element that adds up to a large one, and that is the lanthanoid contraction.',
    theory: 'Theory to remember: across the lanthanoids the extra electrons enter the 4f subshell, which lies INSIDE the 5s and 5p and is therefore very poorly shielded from the growing nuclear charge. The result is a steady, small decrease in atomic and ionic radius — the LANTHANOID CONTRACTION — of about 1.5 % per element, which accumulates to a big difference from one end of the series to the other. Its two consequences are what get asked: the 4d and 5d rows end up almost the same size, so Zr and Hf (and Nb/Ta, Mo/W) have nearly identical radii and are very difficult to separate; and the contraction makes the chemistry of the later lanthanoids slightly more covalent and their hydroxides less basic. The common oxidation state is +3, because the 4f electrons are too buried to take part in bonding; +4 (Ce) and +2 (Eu, Yb) occur when that gives a 4f⁰, 4f⁷ or 4f¹⁴ arrangement. The other f-block properties: they are silvery, tarnish rapidly, are highly electropositive with E° around −2.3 V, give hydrides and carbides, and misch metal (about 95 % lanthanoids) is used for lighter flints. Both rows are paramagnetic and coloured, but the colours are faint and sharp because the 4f electrons are so well shielded. The ACTINOIDS are similar but their 5f electrons are less buried, so they show a wider range of oxidation states (+3 to +7) and are all radioactive.',
    hook: 'The whole topic is one sentence: 4f electrons are buried, so the radius shrinks steadily, so Zr and Hf are inseparable and Ce can reach +4 while the rest sit at +3.',
    exam: '★ The definition and TWO consequences of the contraction (usually Zr/Hf separation and the basicity trend), the +3 rule with the Ce⁴⁺ and Eu²⁺ exceptions, and one comparison of lanthanoids with actinoids. Name the 4f shielding — that is the mark.',
  },
  {
    id: 'i-lanth', ch: 4, sec: 'lanthanoid', pos: 1, cat: 'inorganic', group: 'd & f Block', t: 'Lanthanoid contraction',
    eq: 'radii: La > Ce > Pr > Nd > \u2026 > Lu  (gradual decrease)',
    why: 'Across the 4f series the nuclear charge grows but the 4f electrons shield very poorly, so the outer electrons are pulled in more than expected. Total contraction is about 15 pm.',
    sym: {"r": "ionic or atomic radius, which falls steadily across the series"},
    theory: 'Theory to remember: the lanthanoid contraction is caused by the poor shielding of the 4f electrons, so the radius shrinks steadily across the series — which is why Zr and Hf are almost identical in size though Hf is below. Consequences: high density, high melting point, and the difficulty of separating lanthanoids from one another, because their chemistry is nearly the same. The ranking rule: ionic radius falls steadily from La³⁺ to Lu³⁺ as the 4f electrons fail to shield the growing nuclear charge — so \'largest first\' means La³⁺ first and Lu³⁺ last. That steady contraction is why the chemistry of the lanthanoids is so hard to separate.',
    ex: {
      q: 'Why are Zr and Hf almost identical in size and chemistry?',
      steps: ['Hf comes after the lanthanoids', 'The contraction cancels the expected increase from 4d to 5d', 'Zr and Hf radii differ by ~1 pm'],
      a: 'They are a consequence of the lanthanoid contraction, so their compounds are hard to separate',
    },
    hook: 'Consequences to quote: Zr/Hf and Nb/Ta pairs are nearly inseparable, and lanthanoid hydroxides are basic like Ca(OH)\u2082, not like Al(OH)\u2083.',
    trapLine: TRAPS['i-lanth'],
    exam: EXAM['i-lanth']
  },

  /* ================================================================ ORGANIC */
  {
    id: 'o-chirality', ch: 6, sec: 'stereo', pos: 1, cat: 'organic', group: 'Haloalkanes', t: 'Chirality, enantiomers and what a reaction does to them',
    eq: 'a carbon with 4 different groups is a stereocentre (chiral centre)\nSN2: backside attack → INVERSION   |   SN1: planar carbocation → RACEMISATION',
    why: 'A molecule is chiral when it cannot be superimposed on its mirror image, which for a carbon compound means one carbon holding four different groups — and the mechanism of the reaction then decides whether the product is inverted or racemic.',
    ex: {
      q: '2-bromobutane reacts with KOH in aqueous solution by SN2. What happens to the optical activity?',
      steps: ['C-2 of 2-bromobutane carries H, CH₃, C₂H₅ and Br — four different groups, so it is a stereocentre', 'SN2 attacks from the side opposite to Br, so the configuration at C-2 inverts (Walden inversion)', 'One enantiomer goes to the inverted enantiomer, not to a mixture — so the product is still optically active'],
      a: 'Configurations inverts; the product is optically active (the opposite enantiomer).',
    },
    theory: 'Theory to remember: a molecule is chiral when it is not superimposable on its mirror image, and for a carbon compound that almost always means one carbon carrying four DIFFERENT groups. The two mirror images are enantiomers: identical in every physical property except the direction they rotate plane-polarised light (dextro to the right, laevo to the left) and their behaviour towards other chiral molecules, which is why enzymes and receptors distinguish them. A racemic mixture is 50 : 50 and therefore optically INACTIVE — the rotations cancel — and that is a different thing from a meso compound, which is inactive because it has an internal plane of symmetry. The mechanism decides the stereochemistry, and this is the examinable link between Chapter 6 and everything after it: SN2 goes through a single transition state with the nucleophile attacking from the side opposite the leaving group, so the configuration INVERTS (Walden inversion); SN1 goes through a planar carbocation that can be attacked from either face, so the product is a RACEMIC mixture. Retention happens when two inversions occur, and that is why "invert with one SN2, twice" is a standard sequence question. Note also what is NOT chiral: a carbon with two identical groups, a CH₂, and a molecule with a plane of symmetry.',
    hook: 'One mechanism, one stereochemical result: SN2 inverts, SN1 racemises. If a question asks what happens to the optical activity, the answer is in the mechanism.',
    exam: '★ Identify the stereocentre by finding the carbon with four different groups, then say whether the product is inverted, racemic or unchanged. "Why is a racemic mixture optically inactive?" and the meso distinction are both regular one-mark questions.',
  },
  {
    id: 'o-sn', star: true, ch: 6, sec: 'sn', pos: 1, cat: 'organic', group: 'Haloalkanes', t: 'SN1 and SN2 — which one wins?',
    eq: 'SN1: rate = k[R\u2013X]        SN2: rate = k[R\u2013X][Nu\u207b]',
    why: 'SN1 goes through a carbocation, so it wants a stable cation (3\u00b0 > 2\u00b0 > 1\u00b0) and a polar protic solvent. SN2 is a direct backside attack, so it wants no steric crowding (CH\u2083 > 1\u00b0 > 2\u00b0 > 3\u00b0).',
    theory: 'Theory to remember: SN1 is a two-step reaction through a carbocation, so it is favoured by tertiary carbon (stable cation), a polar protic solvent and a poor nucleophile; the product is RACEMIC. SN2 is one step and needs room to be attacked from behind, so it is favoured by methyl and primary carbon, a strong nucleophile and a polar aprotic solvent; the product is INVERTED. Secondary carbon answers to both, and changing the solvent can switch which wins. The ranking rule: SN2 rate falls as the carbon gets more crowded — CH₃ > 1° > 2° > 3° — because the nucleophile must reach the back side of the carbon; SN1 rate does the exact opposite, 3° > 2° > 1° > CH₃, because it needs a stable cation. If a question says \'order by SN2 rate\' the answer is methyl first; if it says \'SN1\', the order reverses.',
    ex: {
      q: 'Rank these for SN1 and for SN2: CH\u2083Cl, CH\u2083CH\u2082Cl, (CH\u2083)\u2082CHCl, (CH\u2083)\u2083CCl',
      steps: [
        'SN1 follows carbocation stability: 3\u00b0 > 2\u00b0 > 1\u00b0 > CH\u2083',
        'SN2 follows steric freedom: CH\u2083 > 1\u00b0 > 2\u00b0 > 3\u00b0',
        'So the two lists are exact opposites',
      ],
      a: 'SN1: (CH\u2083)\u2083CCl > (CH\u2083)\u2082CHCl > CH\u2083CH\u2082Cl > CH\u2083Cl. SN2: the reverse.',
    },
    hook: 'Stereochemistry is the giveaway: SN1 gives racemisation (planar carbocation attacked from both faces), SN2 gives inversion (Walden inversion). Aryl and vinyl halides do neither readily.',
    trapLine: TRAPS['o-sn'],
    exam: EXAM['o-sn']
  },
  {
    id: 'o-markov', ch: 6, sec: 'elim', pos: 1, cat: 'organic', group: 'Haloalkanes', t: 'Markovnikov and anti-Markovnikov addition',
    eq: 'HX + alkene \u2192 H goes to the carbon with MORE H (Markovnikov)\nwith peroxide: H goes to the carbon with FEWER H',
    why: 'Markovnikov is really "the more stable carbocation forms". The peroxide effect works by a free-radical mechanism, so a bromine radical adds first and puts Br on the less substituted end.',
    theory: 'Theory to remember: Markovnikov\'s rule is a shortcut for \'the more stable carbocation forms\', which is why the hydrogen goes to the carbon that already has more hydrogens. The peroxide effect reverses the regiochemistry ONLY for HBr, because only bromine forms a radical chain that adds Br first; HCl and HI either do not chain or the chain is not favourable, so they stay Markovnikov. Order of addition of HBr follows alkene stability: more substituted reacts faster.',
    ex: {
      q: 'Propene + HBr, with and without peroxide.',
      steps: [
        'No peroxide: CH\u2083\u2013CH=CH\u2082 + HBr \u2192 CH\u2083\u2013CHBr\u2013CH\u2083 (2-bromopropane, major)',
        'With peroxide: \u2192 CH\u2083\u2013CH\u2082\u2013CH\u2082Br (1-bromopropane, major)',
      ],
      a: '2-bromopropane without peroxide, 1-bromopropane with peroxide',
    },
    hook: 'The peroxide (anti-Markovnikov) effect works for HBr but NOT for HCl or HI — the H–I bond is too weak and the H–Cl bond too strong for the radical chain.',
    trapLine: TRAPS['o-markov'],
    exam: EXAM['o-markov']
  },
  {
    id: 'o-finkelstein', ch: 6, sec: 'sn', pos: 2, cat: 'organic', group: 'Haloalkanes', t: 'Finkelstein and Swarts reactions',
    eq: 'R\u2013X + NaI  (dry acetone)  \u2192 R\u2013I + NaX\nR\u2013X + AgF  (or Hg\u2082F\u2082, CoF\u2082)  \u2192 R\u2013F + AgX',
    why: 'Finkelstein is an SN2 driven forward because NaI dissolves in acetone while NaCl and NaBr do not, so they precipitate out. Swarts uses a metal fluoride and is the standard route to fluoroalkanes.',
    theory: 'Theory to remember: Finkelstein converts an alkyl chloride or bromide to the IODIDE by running the reaction in DRY ACETONE, where NaI dissolves and NaCl does not — the insoluble salt precipitates and drives the reaction forward. Swarts makes the fluoride with a metal fluoride at high temperature. Both are nucleophilic substitutions, so tertiary halides may eliminate instead. The ranking rule: Finkelstein and Swarts are SN2 substitutions, so their rate follows methyl > primary > secondary > tertiary — and a tertiary halide will eliminate instead of substituting.',
    ex: {
      q: 'Convert (i) 1-chloropropane to 1-iodopropane and (ii) 1-bromopropane to 1-fluoropropane.',
      steps: [
        '(i) CH\u2083CH\u2082CH\u2082Cl + NaI / dry acetone \u2192 CH\u2083CH\u2082CH\u2082I + NaCl\u2193',
        '(ii) CH\u2083CH\u2082CH\u2082Br + AgF \u2192 CH\u2083CH\u2082CH\u2082F + AgBr\u2193',
      ],
      a: '1-iodopropane and 1-fluoropropane',
    },
    hook: 'You cannot make R–F by Finkelstein (NaF is insoluble in acetone) and you cannot make R–I by Swarts. Each reagent has exactly one job.',
    trapLine: TRAPS['o-finkelstein'],
    exam: EXAM['o-finkelstein']
  },
  {
    id: 'o-grignard', ch: 6, sec: 'grignard', pos: 1, cat: 'organic', group: 'Haloalkanes', t: 'Grignard reagent — the universal C–C builder',
    eq: 'R\u2013X + Mg (dry ether) \u2192 R\u2013MgX',
    why: 'The carbon attached to Mg becomes strongly nucleophilic (a carbanion equivalent). It attacks carbonyl carbons, so the product depends only on WHAT you add to it.',
    theory: 'Theory to remember: the Grignard reagent is a strong base as well as a nucleophile, so water, alcohol, acid and even a terminal alkyne destroy it — that is why dry ether is essential, and why the first question in any Grignard problem is \'is there an acidic hydrogen?\'. Adding it to a ketone gives a tertiary alcohol, to an aldehyde a secondary, to formaldehyde a primary — and to CO₂ a carboxylic acid, because the carbon has been added, not substituted. The ranking rule: count how many carbon groups are attached to the carbinol carbon after the addition — formaldehyde gives a primary alcohol (one group), an aldehyde a secondary (two), a ketone a tertiary (three). That count is the whole answer to any \'order these products\' question.',
    ex: {
      q: 'What does CH\u2083MgBr give with (a) HCHO (b) CH\u2083CHO (c) CH\u2083COCH\u2083, after H\u2083O\u207a?',
      steps: [
        '(a) HCHO \u2192 CH\u2083CH\u2082OH (primary alcohol)',
        '(b) CH\u2083CHO \u2192 CH\u2083CH(OH)CH\u2083 (secondary alcohol)',
        '(c) CH\u2083COCH\u2083 \u2192 (CH\u2083)\u2083COH (tertiary alcohol)',
      ],
      a: 'Ethanol, propan-2-ol, 2-methylpropan-2-ol',
    },
    hook: 'Formaldehyde → 1\u00b0, other aldehyde → 2\u00b0, ketone → 3\u00b0. Add dry ether and moisture-free conditions or the reagent is destroyed before it works.',
    trapLine: TRAPS['o-grignard'],
    exam: EXAM['o-grignard']
  },
  {
    id: 'o-wurtz', star: true, ch: 6, sec: 'grignard', pos: 2, cat: 'organic', group: 'Haloalkanes', t: 'Wurtz and Wurtz–Fittig coupling',
    eq: '2R\u2013X + 2Na (dry ether) \u2192 R\u2013R + 2NaX\nAr\u2013X + R\u2013X + 2Na \u2192 Ar\u2013R + 2NaX',
    why: 'Two alkyl radicals join at the carbon that carried the halogen. Only useful when both halves are the same (symmetrical) and both halides are primary — otherwise you get a mixture.',
    theory: 'Theory to remember: Wurtz makes a symmetric alkane only. With two different halides you get a mixture of three products, which is why it is useless for unsymmetrical alkanes — use Corey-House for those. It needs primary halides and dry ether; tertiary halides are too crowded for the coupling step and eliminate to an alkene instead. Aryls couple only in Wurtz–Fittig, with an alkyl halide present. The ranking rule: Wurtz works on primary halides and fails on tertiary ones, so the order is primary > secondary > tertiary. Within the halides, the iodide reacts fastest because I⁻ is the best leaving group, then bromide, then chloride.',
    ex: {
      q: '2-bromopropane + Na/dry ether \u2192 ?',
      steps: ['Couple at the carbon bearing Br', '2 (CH\u2083)\u2082CHBr + 2Na \u2192 (CH\u2083)\u2082CH\u2013CH(CH\u2083)\u2082 + 2NaBr'],
      a: '2,3-dimethylbutane',
    },
    hook: 'Wurtz on a tertiary halide mostly eliminates instead. For an unsymmetrical product you should think Grignard or Corey–House, not Wurtz.',
    exam: "\u2605 Wurtz gives symmetric alkanes only; Wurtz\u2013Fittig couples an aryl halide with an alkyl halide. Mixed halides give a mixture of three products.",
    trapLine: TRAPS['o-wurtz']
  },
  {
    id: 'o-iodoform', star: true, ch: 6, sec: 'poly', pos: 2, cat: 'organic', group: 'Haloalkanes', t: 'Iodoform (haloform) test',
    eq: 'CH\u2083CO\u2013R + 3I\u2082 + 4NaOH \u2192 CHI\u2083\u2193 + RCOONa + 3NaI + 3H\u2082O\nCH\u2083CH(OH)\u2013R is also positive (it is oxidised first)',
    why: 'The test needs a CH\u2083CO\u2013 group or a CH\u2083CH(OH)\u2013 group. Yellow precipitate of CHI\u2083 with its characteristic hospital smell is the positive result.',
    theory: 'Theory to remember: the iodoform test detects a CH₃CO– group OR a CH₃CH(OH)– group, because the hypohalite oxidises the alcohol to the methyl ketone first. That is why ethanol and propan-2-ol, which have no carbonyl, still give a positive test. Every methyl ketone answers; all other ketones do not. The yellow precipitate is CHI₃, and its smell is antiseptic. The ranking rule: positives come first — any CH₃CO– compound (methyl ketone, acetaldehyde, ethanol, propan-2-ol) gives a positive iodoform test; anything without a CH₃CO– or CH₃CH(OH)– group gives a negative one. A ketone that is not a methyl ketone is negative.',
    ex: {
      q: 'Which of these give a positive iodoform test: ethanol, propan-2-ol, propan-2-one, methanol, propanal?',
      steps: [
        'Ethanol has CH\u2083CH(OH)\u2013 \u21d2 positive',
        'Propan-2-ol has CH\u2083CH(OH)\u2013 \u21d2 positive',
        'Propan-2-one has CH\u2083CO\u2013 \u21d2 positive',
        'Methanol has no CH\u2083CO\u2013 \u21d2 negative; propanal has no CH\u2083 next to C=O \u21d2 negative',
      ],
      a: 'Positive: ethanol, propan-2-ol, propan-2-one. Negative: methanol, propanal.',
    },
    hook: 'This is exactly how you tell ethanol from methanol, and propan-2-one from propanal. Also the classic trap: ethanal IS positive (it is CH\u2083CHO).',
    trapLine: TRAPS['o-iodoform'],
    exam: EXAM['o-iodoform']
  },
  {
    id: 'o-chloroform', star: true, ch: 6, sec: 'poly', pos: 1, cat: 'organic', group: 'Haloalkanes', t: 'Chloroform — why the dark bottle and the ethanol',
    eq: '2CHCl\u2083 + O\u2082 (light) \u2192 2COCl\u2082 + 2HCl\nCOCl\u2082 + 2C\u2082H\u2085OH \u2192 (C\u2082H\u2085O)\u2082CO + 2HCl',
    why: 'Sunlight and air oxidise chloroform to phosgene (COCl\u2082), which is extremely poisonous. Ethanol is added as a negative catalyst that converts any phosgene into harmless diethyl carbonate.',
    theory: 'Theory to remember: chloroform slowly oxidises in air and light to phosgene, COCl₂, which is poisonous — hence the dark bottle and the 2 % ethanol it is kept in, because ethanol converts any phosgene back. Chloroform itself is not the poison; the phosgene is, and that distinction is the examinable point. The observation to remember: chloroform kept in a dark bottle with 2 % ethanol is protected from the light and from phosgene — a sweet, choking smell in old chloroform is the warning sign that phosgene has formed.',
    ex: {
      q: 'Why is chloroform stored in a dark, filled, stoppered bottle with 1% ethanol?',
      steps: ['Dark bottle and full neck exclude light and air', 'Ethanol destroys any phosgene that does form', 'Reaction: COCl\u2082 + 2C\u2082H\u2085OH \u2192 (C\u2082H\u2085O)\u2082CO + 2HCl'],
      a: 'To prevent and neutralise phosgene formation',
    },
    hook: 'Also test for genuine chloroform: pure CHCl\u2083 does not give AgCl with AgNO\u2083, because the Cl is covalently bound. Free HCl (from decomposition) does.',
    exam: "\u2605 Two facts earn the marks: phosgene forms in light, and 1\u20132 % ethanol converts it to harmless diethyl carbonate.",
    trapLine: TRAPS['o-chloroform']
  },
  {
    id: 'o-lucas', star: true, ch: 7, sec: 'lucas', pos: 1, cat: 'organic', group: 'Alcohols', t: 'Lucas test',
    eq: 'R\u2013OH + HCl (anhydrous ZnCl\u2082) \u2192 R\u2013Cl + H\u2082O',
    why: 'The reagent distinguishes alcohol classes by how fast the alkyl chloride (which is insoluble, so the mixture turns cloudy) forms. It works through a carbocation, so the order follows cation stability.',
    theory: 'Theory to remember: the Lucas reagent (anhydrous ZnCl₂ in conc. HCl) replaces OH with Cl by an SN1 route, so the rate reports the stability of the carbocation: tertiary reacts INSTANTLY (the solution turns cloudy at once), secondary in about five minutes, primary only on heating or not at all. Benzyl and allyl behave like tertiary because their cations are resonance-stabilised. The cloudiness is the insoluble alkyl chloride separating. The ranking rule: the Lucas test reports carbocation stability, so the order is 3° (instant) > 2° (about five minutes) > 1° (no reaction or only on heating). Benzyl and allyl rank with tertiary because their cations are resonance-stabilised.',
    ex: {
      q: 'Predict the observations for ethanol, propan-2-ol and 2-methylpropan-2-ol with Lucas reagent.',
      steps: ['2-methylpropan-2-ol is 3\u00b0 \u21d2 turbidity immediately, at room temperature', 'Propan-2-ol is 2\u00b0 \u21d2 turbidity within about 5 minutes', 'Ethanol is 1\u00b0 \u21d2 no turbidity unless heated'],
      a: 'Immediate / ~5 min / only on heating — that is the 3\u00b0, 2\u00b0, 1\u00b0 order',
    },
    hook: 'Lucas tells you the CLASS of alcohol. Victor Meyer tells you too but uses colour (red for 1\u00b0, blue for 2\u00b0, colourless for 3\u00b0). Do not mix the two colours up.',
    exam: "\u2605 3\u00b0 immediately, 2\u00b0 in about five minutes, 1\u00b0 only on warming \u2014 and the reason is carbocation stability.",
    trapLine: TRAPS['o-lucas']
  },
  {
    id: 'o-dehydration', star: true, ch: 7, sec: 'alc-prep', pos: 1, cat: 'organic', group: 'Alcohols', t: 'Dehydration of alcohols',
    eq: 'R\u2013CH\u2082\u2013CH\u2082OH  (conc. H\u2082SO\u2084, 443 K)  \u2192 R\u2013CH=CH\u2082 + H\u2082O',
    why: 'Proceeds through a carbocation (E1), so ease follows 3\u00b0 > 2\u00b0 > 1\u00b0. With excess acid and higher temperature you can also get ethers instead of alkenes.',
    theory: 'Theory to remember: an alcohol dehydrates by E1 through a carbocation, so the ease follows 3° > 2° > 1°. The alkene formed is the one with the MORE highly substituted double bond (Zaitsev), so butan-2-ol gives but-2-ene as the major product, not but-1-ene — and the trans isomer predominates on steric grounds. Conc. H₂SO₄ or H₃PO₄ at 443 K gives the alkene; at 413 K the same reagents give the ETHER instead. The ranking rule: ease of dehydration follows carbocation stability, 3° > 2° > 1°, and the alkene that forms is the MORE substituted one (Zaitsev) — so butan-2-ol gives but-2-ene as the major product, not but-1-ene.',
    ex: {
      q: 'Ethanol at 413 K vs 443 K with conc. H\u2082SO\u2084.',
      steps: ['413 K: C\u2082H\u2085OH + HO\u2013C\u2082H\u2085 \u2192 C\u2082H\u2085OC\u2082H\u2085 (diethyl ether, substitution)', '443 K: C\u2082H\u2085OH \u2192 C\u2082H\u2084 + H\u2082O (ethene, elimination)'],
      a: '413 K gives diethyl ether, 443 K gives ethene',
    },
    hook: 'Temperature is the switch between substitution and elimination. Quote the temperature in the answer or you lose the mark.',
    exam: "\u2605 443 K gives the alkene, 413 K gives the ether from the same alcohol and the same acid. Say which temperature in the answer.",
    trapLine: TRAPS['o-dehydration']
  },
  {
    id: 'o-oxidation', star: true, ch: 7, sec: 'alc-prep', pos: 2, cat: 'organic', group: 'Alcohols', t: 'Oxidation of alcohols',
    eq: '1\u00b0 \u2192 aldehyde \u2192 carboxylic acid\n2\u00b0 \u2192 ketone (stops there)\n3\u00b0 \u2192 no oxidation without breaking C\u2013C',
    why: 'PCC (pyridinium chlorochromate) stops at the aldehyde; hot acidified KMnO\u2084 or K\u2082Cr\u2082O\u2087 goes all the way to the acid. A ketone has no H on the carbonyl carbon, so it resists further oxidation.',
    theory: 'Theory to remember: the oxidation product depends on the CLASS of the alcohol and the strength of the reagent. Primary → aldehyde with acidified dichromate distilled as it forms, and further to the acid if it stays in the pot; secondary → ketone; tertiary → NO reaction, because there is no hydrogen on the carbon bearing OH. A benzylic alcohol oxidises regardless of class, and hot alkaline KMnO₄ is strong enough to take a side chain all the way to the carboxylic acid. The ranking rule: ease of oxidation is 1° > 2° > 3° (tertiary does not oxidise at all, since there is no hydrogen on the carbinol carbon), and a benzylic alcohol oxidises most easily of all because the aromatic ring stabilises the intermediate.',
    ex: {
      q: 'Propan-1-ol with (a) PCC (b) hot acidified K\u2082Cr\u2082O\u2087. And propan-2-ol with acidified K\u2082Cr\u2082O\u2087.',
      steps: ['(a) PCC: CH\u2083CH\u2082CH\u2082OH \u2192 CH\u2083CH\u2082CHO (propanal)', '(b) K\u2082Cr\u2082O\u2087: \u2192 CH\u2083CH\u2082COOH (propanoic acid)', 'Propan-2-ol: \u2192 CH\u2083COCH\u2083 (propanone), no further reaction'],
      a: 'Propanal; propanoic acid; propanone',
    },
    hook: 'The colour change is the visible evidence: orange dichromate \u2192 green Cr\u00b3\u207a. That is how a breathalyser detects ethanol.',
    exam: "\u2605 1\u00b0 \u2192 aldehyde \u2192 acid, 2\u00b0 \u2192 ketone, 3\u00b0 \u2192 no oxidation without breaking a C\u2013C bond. Give the reagent with the product.",
    trapLine: TRAPS['o-oxidation']
  },
  {
    id: 'o-reimer', star: true, ch: 7, sec: 'phenol', pos: 3, cat: 'organic', group: 'Phenols', t: 'Reimer–Tiemann reaction',
    eq: 'C\u2086H\u2085OH + CHCl\u2083 + 3NaOH (340 K) \u2192 o-HOC\u2086H\u2084CHO + 3NaCl + 2H\u2082O',
    why: 'NaOH turns chloroform into dichlorocarbene (:\u00b7CCl\u2082), a strong electrophile, which attacks the very reactive phenoxide ring — almost always at the ORTHO position.',
    theory: 'Theory to remember: the Reimer–Tiemann puts a –CHO group on the ring of a PHENOL only, because the reaction needs the phenoxide ion that formulates the nucleophilic attack. The –OH group is a strong activating group and directs ortho or para; the –COOH side chain on the ring is not attacked, and an anisole (methyl ether) does not give the reaction at all.',
    ex: {
      q: 'What is the major product of phenol + CHCl\u2083 + NaOH, and why ortho rather than para?',
      steps: ['Phenoxide is strongly ring-activated, ortho/para directing', 'The bulky dichlorocarbene attacks ortho where there is less crowding', 'Product: 2-hydroxybenzaldehyde'],
      a: 'Salicylaldehyde (o-hydroxybenzaldehyde) as major product',
    },
    hook: 'Salicylaldehyde smells of almonds. Compare with Kolbe: same starting material, CO\u2082 instead of CHCl\u2083, salicylic acid instead of salicylaldehyde.',
    exam: "\u2605 Phenol + CHCl\u2083 + NaOH at 340 K gives salicylaldehyde; the intermediate is dichlorocarbene.",
    trapLine: TRAPS['o-reimer']
  },
  {
    id: 'o-kolbe', star: true, ch: 7, sec: 'phenol', pos: 2, cat: 'organic', group: 'Phenols', t: 'Kolbe\u2019s reaction',
    eq: 'C\u2086H\u2085ONa + CO\u2082  (400 K, 4–7 atm)  \u2192 sodium salicylate \u2192 (H\u207a) salicylic acid',
    why: 'The phenoxide ion is a nucleophile; CO\u2082 is the electrophile. Carboxylation goes ortho to the \u2013OH.',
    theory: 'Theory to remember: Kolbe\'s reaction carboxylates the phenoxide at the position the –O⁻ directs, and it is a carboxylation, not a formylation — the carbon count of the side chain is one after the reaction. It needs the sodium salt and CO₂ under pressure, so it fails on amines and on benzene itself.',
    ex: {
      q: 'Phenol \u2192 salicylic acid \u2192 aspirin. Write the steps.',
      steps: ['1. NaOH \u2192 sodium phenoxide', '2. CO\u2082 at 400 K, 4\u20137 atm \u2192 sodium salicylate', '3. H\u207a \u2192 salicylic acid (2-hydroxybenzoic acid)', '4. Acetylation with acetic anhydride \u2192 aspirin'],
      a: 'Salicylic acid, then aspirin (acetylsalicylic acid)',
    },
    hook: 'Salicylic acid is the link between phenol chemistry and the painkiller on your shelf. Boards love that connection.',
    exam: "\u2605 Phenoxide + CO\u2082 at 400 K and 4\u20137 atm gives salicylic acid; high pressure is needed only because CO\u2082 is a gas.",
    trapLine: TRAPS['o-kolbe']
  },
  {
    id: 'o-williamson', star: true, ch: 7, sec: 'ether', pos: 1, cat: 'organic', group: 'Ethers', t: 'Williamson ether synthesis',
    eq: 'R\u2013ONa + R\u2032\u2013X \u2192 R\u2013O\u2013R\u2032 + NaX',
    why: 'A pure SN2: alkoxide attacks the halide carbon. So use a PRIMARY halide — a tertiary halide would just eliminate to an alkene.',
    theory: 'Theory to remember: Williamson is an SN2, so the HALIDE must be the less substituted partner and the alkoxide the more substituted — a tertiary halide will eliminate instead of coupling. To make an unsymmetrical ether, choose the pair deliberately, not the one that writes most neatly. Phenol works only with an alkyl halide and base. This is also the opposite of the ether-cleavage direction, and confusing the two is the standard error.',
    ex: {
      q: 'Prepare (a) ethoxyethane from ethanol (b) anisole from phenol.',
      steps: ['(a) C\u2082H\u2085OH + Na \u2192 C\u2082H\u2085ONa ; then + C\u2082H\u2085Br \u2192 C\u2082H\u2085OC\u2082H\u2085', '(b) C\u2086H\u2085ONa + CH\u2083I \u2192 C\u2086H\u2085OCH\u2083 (anisole)'],
      a: 'Diethyl ether and anisole',
    },
    hook: 'If the halide is tertiary, elimination beats substitution and you get an alkene instead of an ether. That is the one mark people drop.',
    exam: "\u2605 RONa + R\u2032X with a PRIMARY halide. A tertiary halide eliminates instead \u2014 that is the limitation the question tests.",
    trapLine: TRAPS['o-williamson']
  },
  {
    id: 't-ether-prep', ch: 7, sec: 'ether', pos: 1, cat: 'organic', group: 'Ethers', t: 'How ethers are made — Williamson, dehydration and the industrial route',
    eq: '2 ROH  (conc. H₂SO₄, 413 K) → R–O–R   |   RONa + R′X → R–O–R′\nindustrial: 2 CH₃OH (Al₂O₃, 573 K) → CH₃OCH₃ + H₂O',
    why: 'Two alcohol molecules can be joined by removing water, which is cheap but only works cleanly for a symmetrical ether; Williamson couples an alkoxide with an alkyl halide and works for either symmetrical or unsymmetrical ethers because the two halves are chosen separately.',
    theory: 'Theory to remember: acid dehydration of an alcohol is the easy route and it is temperature-controlled — 413 K gives the ether, 443 K gives the alkene, because at the higher temperature the elimination wins over the substitution. That is one of the most frequently asked single comparisons in the chapter. It only gives SYMMETRICAL ethers, because both halves come from the same alcohol, and a primary alcohol is needed: with a secondary or tertiary alcohol the carbocation pathway takes over and you get the alkene instead. WILLIAMSON is the general method: sodium alkoxide plus a primary alkyl halide in an SN2, which lets you put two different groups on the oxygen. The limitation is exactly the SN2 requirement — if the halide is tertiary, the alkoxide acts as a base and elimination is the only product, so unsymmetrical ethers with a tertiary group cannot be made this way. Industrially, methanol over heated alumina at 573 K gives dimethyl ether by catalytic dehydration. Also worth carrying: ethers with a benzene ring are made by Williamson (sodium phenoxide + CH₃I gives anisole), and ethers are cleaved back by HI, not by HBr or HCl.',
    hook: 'One temperature, two products: 413 K for the ether, 443 K for the alkene, from the same alcohol and the same acid. And Williamson needs a PRIMARY halide — a tertiary one eliminates instead.',
    exam: '★ The 413 K / 443 K pair, the Williamson equation with the primary-halide condition, and why a tertiary halide fails. Write the alkoxide as RONa (or R–O⁻Na⁺) explicitly — the ionic form earns the mark.',
  },
  {
    id: 'o-ether-cleav', star: true, ch: 7, sec: 'ether', pos: 2, cat: 'organic', group: 'Ethers', t: 'Cleavage of ethers by HI',
    eq: 'R\u2013O\u2013R\u2032 + HI \u2192 R\u2013OH + R\u2032\u2013I   (excess HI, hot: 2R\u2032I + H\u2082O)',
    why: 'I\u207b attacks the SMALLER, less hindered carbon. The C(aryl)\u2013O bond is too strong to break, so with anisole the methyl always goes.',
    theory: 'Theory to remember: HI cleaves an ether by first attacking the less hindered carbon through SN2, then protonating and cleaving the other side. One equivalent gives an alcohol and an alkyl iodide; excess hot HI converts BOTH sides to alkyl iodides, which is why the temperature and the amount of HI decide the product. The order of attack is the test of whether the two groups differ in size. The ranking rule: HI attacks the LESS hindered carbon first by SN2, so the order of cleavage is methyl > primary > secondary > tertiary, and a tertiary side leaves as an alcohol rather than an iodide (a tertiary carbon would rather form a cation).',
    ex: {
      q: 'Anisole + HI \u2192 ?',
      steps: ['C\u2086H\u2085\u2013O\u2013CH\u2083 : the aryl C\u2013O bond has partial double-bond character', 'So I\u207b attacks the CH\u2083 group instead', 'C\u2086H\u2085OH + CH\u2083I'],
      a: 'Phenol + methyl iodide (never iodobenzene + methanol)',
    },
    hook: 'That single fact — "aryl C–O does not break" — is a 5-mark question on its own. It is the same reason chlorobenzene will not undergo SN2.',
    exam: "\u2605 Cold conc. HI gives the alcohol + alkyl iodide; excess hot HI gives both halves as alkyl iodide.",
    trapLine: TRAPS['o-ether-cleav']
  },
  {
    id: 'o-acidity', ch: 7, sec: 'phenol', pos: 1, cat: 'organic', group: 'Phenols', t: 'Acidity ladder for phenols and alcohols',
    eq: 'picric acid > p-nitrophenol > phenol > o-cresol > ethanol',
    why: 'Acidity is about how well the conjugate base\u2019s negative charge is stabilised. Electron-WITHDRAWING groups (–NO\u2082) spread the charge and raise acidity; electron-RELEASING groups (–CH\u2083, –OCH\u2083) intensify it and lower acidity.',
    theory: 'Theory to remember: acidity is the stability of the conjugate BASE. Phenol is far more acidic than an alcohol because the phenoxide is resonance-stabilised; adding electron-withdrawing groups (NO₂, Cl) stabilises it further and makes the acid stronger, while electron-donating groups (CH₃, OH) weaken it. Picric acid carries three nitro groups. In water, the strongest acid of a family has the LOWEST pKₐ and the LARGEST Kₐ.',
    ex: {
      q: 'Arrange in increasing acidity and justify: phenol, o-nitrophenol, o-cresol, ethanol.',
      steps: [
        'Ethanol is weakest — no resonance stabilisation of its alkoxide',
        'o-Cresol: CH\u2083 is electron-releasing \u21d2 weaker than phenol',
        'o-Nitrophenol: NO\u2082 withdraws \u21d2 stronger than phenol',
        'Order: ethanol < o-cresol < phenol < o-nitrophenol',
      ],
      a: 'ethanol < o-cresol < phenol < o-nitrophenol',
    },
    hook: 'Two subtle exceptions: o-nitrophenol is LESS acidic than p-nitrophenol (intramolecular H-bonding locks the OH), and less volatile despite being more acidic.',
    trapLine: TRAPS['o-acidity'],
    exam: EXAM['o-acidity']
  },
  {
    id: 'o-phenol-br2', star: true, ch: 7, sec: 'phenol', pos: 4, cat: 'organic', group: 'Phenols', t: 'Bromination of phenol vs benzene',
    eq: 'phenol + 3Br\u2082(aq) \u2192 2,4,6-tribromophenol\u2193 + 3HBr   (room temp, no catalyst)',
    why: 'The \u2013OH group activates the ring so strongly that no Lewis acid is needed and all three positions substitute at once, giving a WHITE precipitate.',
    theory: 'Theory to remember: phenol needs no catalyst for bromination, because its ring is activated by the –OH oxygen lone pair donating electron density into the ring; benzene needs Br₂ with FeBr₃ or no reaction occurs. The result is the 2,4,6-tribromo product and a copious white precipitate, which is the test. Phenol also gives a violet colour with neutral FeCl₃ — the standard identification. The observation to remember: bromine water is decolourised and a white precipitate of 2,4,6-tribromophenol forms — that precipitate is the identification test, and the position of the bromines (2, 4, 6) is why the –OH must be a strongly ortho/para-directing group.',
    ex: {
      q: 'How do you distinguish phenol from benzene with bromine?',
      steps: ['Phenol + bromine water \u2192 white precipitate of 2,4,6-tribromophenol immediately', 'Benzene needs Br\u2082 with FeBr\u2083 and gives only monobromobenzene, no precipitate'],
      a: 'White precipitate = phenol',
    },
    hook: 'Aniline does the same thing (white ppt of 2,4,6-tribromoaniline). Both are examples of "activation beats the need for a catalyst".',
    exam: "\u2605 Phenol + bromine WATER gives 2,4,6-tribromophenol at once; benzene needs Br\u2082 in CCl\u2084 and a catalyst.",
    trapLine: TRAPS['o-phenol-br2']
  },
  {
    id: 'o-amine-basicity', ch: 9, sec: 'basicity', pos: 1, cat: 'organic', group: 'Amines', t: 'Basicity of amines',
    eq: 'in water: (CH\u2083)\u2082NH > CH\u2083NH\u2082 > (CH\u2083)\u2083N > NH\u2083 \u226b C\u2086H\u2085NH\u2082\ngas phase: (CH\u2083)\u2083N > (CH\u2083)\u2082NH > CH\u2083NH\u2082 > NH\u2083',
    why: 'Two effects compete: the +I effect of alkyl groups (raises basicity) and solvation of the conjugate acid by water (falls off as the ion gets bulkier). In water, 2\u00b0 wins the balance.',
    theory: 'Theory to remember: the order in water is (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃, because the two effects fight — electron release from methyl groups increases basicity, but increasing substitution makes the ion harder to solvate, and solvation is what stabilises it. In the GAS phase the order is strictly by electron release: 3° > 2° > 1° > NH₃. Aromatic amines like aniline are far weaker, because the lone pair is delocalised into the ring.',
    ex: {
      q: 'Arrange in increasing basicity in aqueous solution: aniline, ethylamine, p-nitroaniline, NH\u2083.',
      steps: ['Aniline: lone pair delocalised into the ring \u21d2 very weak', 'p-Nitroaniline: the NO\u2082 pulls even more electron density out \u21d2 weakest', 'Ethylamine: +I effect of C\u2082H\u2085 \u21d2 stronger than NH\u2083'],
      a: 'p-nitroaniline < aniline < NH\u2083 < ethylamine',
    },
    hook: 'The lone pair must be AVAILABLE. Anything that delocalises it (benzene ring, carbonyl, NO\u2082) makes the amine weaker. That one sentence answers most basicity questions.',
    trapLine: TRAPS['o-amine-basicity'],
    exam: EXAM['o-amine-basicity']
  },
  {
    id: 'o-hoffmann', ch: 9, sec: 'prep', pos: 2, cat: 'organic', group: 'Amines', t: 'Hoffmann bromamide degradation',
    eq: 'RCONH\u2082 + Br\u2082 + 4KOH \u2192 RNH\u2082 + K\u2082CO\u2083 + 2KBr + 2H\u2082O',
    why: 'The carbonyl carbon is lost as carbonate, so the amine has ONE CARBON FEWER than the amide. This is the key fact.',
    theory: 'Theory to remember: Hoffmann degradation takes an AMIDE to a PRIMARY amine with ONE carbon FEWER — the carbonyl carbon leaves as carbonate, which is why the product never has more carbons than the starting amide. The reagent is Br₂ in KOH. It is clean and gives only the primary amine, so it is preferred to the Gabriel synthesis for aliphatic amines.',
    ex: {
      q: 'Propanamide \u2192 ? and acetamide \u2192 ?',
      steps: ['CH\u2083CH\u2082CONH\u2082 (3 C) \u2192 CH\u2083CH\u2082NH\u2082 (2 C)', 'CH\u2083CONH\u2082 (2 C) \u2192 CH\u2083NH\u2082 (1 C)'],
      a: 'Ethylamine and methanamine (methylamine)',
    },
    hook: 'Compare with Mendius (RCN + Na/EtOH \u2192 RCH\u2082NH\u2082), which keeps every carbon. Telling those two apart is a standard 2-mark question.',
    trapLine: TRAPS['o-hoffmann'],
    exam: EXAM['o-hoffmann']
  },
  {
    id: 'o-gabriel', ch: 9, sec: 'prep', pos: 1, cat: 'organic', group: 'Amines', t: 'Gabriel phthalimide synthesis',
    eq: 'potassium phthalimide + R\u2013X \u2192 N-alkylphthalimide \u2192 (NaOH, \u0394) \u2192 RNH\u2082',
    why: 'A way to make a PURE primary amine with no secondary or tertiary contamination. The nucleophile is the phthalimide anion attacking the alkyl halide by SN2.',
    theory: 'Theory to remember: Gabriel synthesises PRIMARY amines cleanly because the phthalimide blocks the nitrogen with one substituent, so over-alkylation to a secondary amine cannot occur. It FAILS with aryl halides — an aryl carbon will not undergo the SN2 step — so that is the one thing to check before choosing it. The final step is hydrolysis, which frees the amine and returns phthalic acid. The reagent step to remember: potassium phthalimide, then the alkyl halide, then hydrolysis. It works only with alkyl (not aryl) halides because the key step is SN2, and it gives a pure PRIMARY amine with no secondary amine side-product.',
    ex: {
      q: 'Make propan-1-amine by Gabriel synthesis starting from potassium phthalimide.',
      steps: ['Phthalimide-K + CH\u2083CH\u2082CH\u2082Br \u2192 N-propylphthalimide + KBr', 'Hydrolysis with aqueous NaOH \u2192 propan-1-amine + phthalate'],
      a: 'Propan-1-amine (a pure 1\u00b0 amine)',
    },
    hook: 'It FAILS for aromatic amines, because aryl halides do not undergo SN2. That is the favourite "why can\u2019t aniline be made this way" question.',
    trapLine: TRAPS['o-gabriel'],
    exam: EXAM['o-gabriel']
  },
  {
    id: 'o-tests', ch: 9, sec: 'reactions', pos: 1, cat: 'organic', group: 'Amines', t: 'Distinguishing 1\u00b0, 2\u00b0 and 3\u00b0 amines',
    eq: 'Carbylamine: RNH\u2082 + CHCl\u2083 + 3KOH \u2192 RNC (foul smell) — only 1\u00b0\nHinsberg: 1\u00b0 \u2192 soluble in KOH ; 2\u00b0 \u2192 insoluble ; 3\u00b0 \u2192 no reaction',
    why: 'The carbylamine test needs two H atoms on nitrogen. The Hinsberg test (with benzenesulphonyl chloride) needs at least one H on nitrogen to form an acidic N\u2013H sulphonamide.',
    theory: 'Theory to remember: the tests differ in what they prove. Carbylamine (a foul smell) proves a PRIMARY amine; Hinsberg separates primary (soluble sulphonamide), secondary (insoluble, no KOH), and tertiary (no reaction at all). A tertiary amine is the one that does nothing in Hinsberg yet smells amine-like. Do not confuse \'positive test\' with \'the amine reacted\' — a tertiary amine\'s positive carbylamine is not possible.',
    ex: {
      q: 'Given three bottles of methylamine, dimethylamine and trimethylamine, how do you identify them?',
      steps: [
        'Carbylamine test: only methylamine gives the foul smell of methyl isocyanide',
        'Hinsberg test on the other two: dimethylamine gives a sulphonamide insoluble in KOH; trimethylamine gives no reaction',
      ],
      a: 'Carbylamine identifies the 1\u00b0; Hinsberg separates the 2\u00b0 from the 3\u00b0',
    },
    hook: '1\u00b0 = soluble, 2\u00b0 = insoluble, 3\u00b0 = nothing happens. Remember "one, two, none".',
    trapLine: TRAPS['o-tests'],
    exam: EXAM['o-tests']
  },
  {
    id: 'o-hno2', ch: 9, sec: 'reactions', pos: 2, cat: 'organic', group: 'Amines', t: 'Amines with nitrous acid',
    eq: '1\u00b0 aliphatic: RNH\u2082 + HNO\u2082 \u2192 ROH + N\u2082\u2191 + H\u2082O\n1\u00b0 aromatic: ArNH\u2082 + HNO\u2082 (273–278 K) \u2192 ArN\u2082\u207aCl\u207b (stable)\n2\u00b0: \u2192 N-nitrosamine (yellow oily)\n3\u00b0: \u2192 no reaction (just a salt)',
    why: 'The aliphatic diazonium ion has no ring to delocalise into, so it decomposes instantly releasing nitrogen gas. The aromatic one is stabilised by resonance and survives if kept cold.',
    theory: 'Theory to remember: nitrous acid does something different to each class. Primary ALIPHATIC amines give nitrogen gas and an alcohol (measurable bubbling); primary AROMATIC amines form a stable diazonium salt held at 0–5 °C, and warming decomposes it to phenol and nitrogen. Secondary amines give oily N-nitrosamines, and tertiary aliphatic amines form salts without any gas at all. Which one you get, and whether gas appears, is how the classes are identified. The reagent step to remember: NaNO₂ and HCl at 0–5 °C make the nitrous acid in situ, and the temperature must stay low or the diazonium salt decomposes before it can be used.',
    ex: {
      q: 'Distinguish ethylamine from aniline using HNO\u2082.',
      steps: ['Ethylamine: brisk effervescence of N\u2082, solution gives ethanol', 'Aniline at 0\u20135 \u00b0C: no gas, gives a stable diazonium salt which couples with phenol to an orange dye'],
      a: 'Gas evolved = ethylamine; stable diazonium (dye on coupling) = aniline',
    },
    hook: 'The temperature 273–278 K (0–5 \u00b0C) is worth a mark on its own. Warm the diazonium salt and it becomes phenol instead.',
    trapLine: TRAPS['o-hno2'],
    exam: EXAM['o-hno2']
  },
  {
    id: 't-cyanides', ch: 9, sec: 'cyanide', pos: 1, cat: 'organic', group: 'Amines', t: 'Cyanides and isocyanides — the isomer pair you must not confuse',
    eq: 'R–C≡N (nitrile, carbon attached)   vs   R–N≡C (isocyanide, nitrogen attached)\nR–X + KCN (alc.) → R–CN      R–X + AgCN → R–NC',
    why: 'Both are prepared from the same alkyl halide, and which one you get is decided entirely by which end of the cyanide ion attacks — carbon from KCN, nitrogen from AgCN — and the two have completely different smells, hydrolysis products and reduction products.',
    theory: 'Theory to remember: cyanide is an AMBIDENT nucleophile, so the product depends on the counter-ion. Potassium cyanide is ionic in a polar solvent, so it is the carbon end that attacks and you get the NITRILE, which is the useful one because it adds a carbon to the chain. Silver cyanide is largely covalent, so the nitrogen end attacks and you get the ISOCYANIDE — the same molecular formula, the nitrogen-bound isomer, with a dreadful smell. Keep their chemistry apart: a nitrile hydrolyses with acid or alkali to the amide and then the carboxylic acid, whereas an isocyanide hydrolyses only with dilute acid and gives a primary amine plus formic acid, and it is stable to alkali. Reduction: a nitrile with H₂/Ni or LiAlH₄ gives a primary amine RCH₂NH₂ (the carbon is retained); an isocyanide gives a secondary amine R–NH–CH₃. A nitrile with a Grignard reagent and then hydrolysis gives a ketone. And on heating to about 523 K an isocyanide isomerises into the nitrile, which is the clearest proof that they are isomers of one another. The carbylamine reaction — a primary amine with CHCl₃ and alcoholic KOH, giving the foul smell — is the standard test for a primary amine precisely because it makes an isocyanide.',
    hook: 'KCN attacks with carbon, AgCN with nitrogen: nitrile or isocyanide, one symbol apart in the formula and worlds apart in smell, hydrolysis and reduction.',
    exam: '★ A comparison table of the pair (preparation, smell, hydrolysis, reduction) is the usual question. Also be able to say what each one gives on reduction — RCH₂NH₂ versus R–NH–CH₃ — since mixing those two up is the commonest error.',
  },
  {
    id: 'o-sandmeyer', ch: 9, sec: 'diazonium', pos: 1, cat: 'organic', group: 'Diazonium', t: 'Diazonium salt conversions — the master table',
    eq: 'ArN\u2082\u207aCl\u207b + Cu\u2082Cl\u2082/HCl \u2192 ArCl   (Sandmeyer)\n+ Cu\u2082Br\u2082/HBr \u2192 ArBr · + KI (warm) \u2192 ArI · + HBF\u2084 then \u0394 \u2192 ArF (Balz–Schiemann)\n+ H\u2083PO\u2082 \u2192 ArH · + H\u2082O, warm \u2192 ArOH · + CuCN/KCN \u2192 ArCN',
    why: 'The diazonium group is the best leaving group in aromatic chemistry. It lets you put almost any group onto a ring at a position you control — something direct substitution cannot do.',
    theory: 'Theory to remember: the diazonium salt is the master intermediate — every group of a benzene ring can be introduced from it, and each is a named reaction: Cu₂Cl₂ for Cl, Cu₂Br₂ for Br, CuCN for CN, KI for I, HBF₄ and heat for F, aqueous acid and heat for OH, H₃PO₂ for H (removal of the amine group). A diazonium salt is stable only at 0–5 °C and it is explosive if kept in the solid form; that is why it is always used the moment it is made.',
    ex: {
      q: 'Convert aniline into (a) chlorobenzene (b) phenol (c) benzene (d) benzonitrile.',
      steps: [
        'First diazotise: C\u2086H\u2085NH\u2082 + NaNO\u2082 + 2HCl at 273\u2013278 K \u2192 C\u2086H\u2085N\u2082\u207aCl\u207b',
        '(a) Cu\u2082Cl\u2082/HCl ; (b) warm water, 283 K ; (c) H\u2083PO\u2082 ; (d) CuCN/KCN',
      ],
      a: 'Chlorobenzene, phenol, benzene, benzonitrile — all from the same intermediate',
    },
    hook: 'Every retrosynthesis that needs a group in a specific ring position goes through the diazonium salt. Learn the reagent column, not the equations.',
    trapLine: TRAPS['o-sandmeyer'],
    exam: EXAM['o-sandmeyer']
  },
  {
    id: 'o-azo', ch: 9, sec: 'diazonium', pos: 2, cat: 'organic', group: 'Diazonium', t: 'Azo coupling',
    eq: 'with phenol (pH 9–10): \u2192 p-hydroxyazobenzene, ORANGE\nwith aniline (pH 4–5): \u2192 p-aminoazobenzene, YELLOW',
    why: 'Coupling is electrophilic substitution by the diazonium ion on an activated ring. The pH matters: too acidic and phenol is not ionised (not activated enough); too alkaline and the diazonium ion is converted to a non-electrophilic species.',
    theory: 'Theory to remember: azo coupling joins a diazonium salt to an ACTIVATED ring — phenol or aniline — to give a long conjugated system, which is why azo dyes are brightly coloured. The reaction needs a specific pH: mildly basic (9–10) for phenol, mildly acidic (4–5) for aniline, because in acid the phenol is not in its more reactive phenoxide form. The –OH group directs para, or ortho if para is blocked.',
    ex: {
      q: 'How would you confirm that a compound is an aromatic primary amine?',
      steps: ['Diazotise it at 0\u20135 \u00b0C with NaNO\u2082/HCl', 'Add it to alkaline phenol solution', 'An orange dye (p-hydroxyazobenzene) appears'],
      a: 'Azo-dye test — orange colour confirms ArNH\u2082',
    },
    hook: 'This is the chemistry behind the first synthetic dyes. The colours are the evidence: orange with phenol, yellow with aniline.',
    trapLine: TRAPS['o-azo'],
    exam: EXAM['o-azo']
  },
  {
    id: 'o-aniline-protect', ch: 9, sec: 'diazonium', pos: 3, cat: 'organic', group: 'Diazonium', t: 'Protecting the \u2013NH\u2082 group',
    eq: 'aniline + (CH\u2083CO)\u2082O \u2192 acetanilide \u2192 (Br\u2082) \u2192 p-bromoacetanilide \u2192 (H\u207a/H\u2082O) \u2192 p-bromoaniline',
    why: 'Direct bromination of aniline gives the 2,4,6-tribromo compound, and direct nitration in strong acid gives 47% meta (because aniline is protonated to the meta-directing anilinium ion). Acetylation reduces the activation and shields the nitrogen.',
    theory: 'Theory to remember: the –NH₂ group is a strong activating group, so direct bromination would put bromines everywhere; it is also easily oxidised. Acetylation turns it into the much less activating –NHCOCH₃, which controls the bromination to the monobromo product and protects it. The protecting group is removed by hydrolysis at the end. The question \'why acetylate first?\' is answered by that protection step.',
    ex: {
      q: 'Why does direct nitration of aniline give 47% m-nitroaniline?',
      steps: [
        'In the strongly acidic nitrating mixture most aniline exists as C\u2086H\u2085NH\u2083\u207a',
        'The \u2013NH\u2083\u207a group is deactivating and META directing',
        'So a large meta fraction appears alongside ortho/para from the small free-amine fraction',
      ],
      a: 'Protonation to the anilinium ion switches the directing effect to meta',
    },
    hook: 'Same idea for bromination: acetylate first, brominate, then hydrolyse back. "Protect, react, deprotect" is a pattern, not a memory test.',
    trapLine: TRAPS['o-aniline-protect'],
    exam: EXAM['o-aniline-protect']
  },
  {
    id: 't-carbs', ch: 10, sec: 'carbs', pos: 3, star: true, cat: 'organic', group: 'Biomolecules', t: 'Glucose, sucrose and starch — the evidence and the linkages',
    eq: 'glucose: HOCH₂(CHOH)₄CHO  ·  sucrose: α-D-glucose C1 — β-D-fructose C2 (α,β-1,2)\namylose α-1,4  ·  amylopectin α-1,4 + α-1,6  ·  cellulose β-1,4',
    why: 'Every reagent applied to glucose answers one structural question, and every polysaccharide is defined by its linkage — so the chapter is really a list of evidence and a list of bond types, not a list of names.',
    theory: 'Theory to remember: glucose is proved to be an aldehyde-bearing straight chain of six carbons by five separate experiments and each one answers a different question. HI with red phosphorus and heat gives n-hexane, proving a six-carbon straight chain. HCN gives a cyanohydrin and NH₂OH gives an oxime, proving a C=O group. Bromine water oxidises it to gluconic acid, proving the carbonyl is an ALDEHYDE and not a ketone. Acetic anhydride gives a pentaacetate, proving five –OH groups. Concentrated nitric acid gives saccharic acid, proving one of those is a primary alcohol. The OPEN-CHAIN form is incomplete, and the proof is the same set in reverse: glucose gives no Schiff’s test, forms no bisulphite adduct, and its pentaacetate does not react with hydroxylamine (the carbonyl is no longer free) — plus mutarotation, where the α form (+111°) and β form (+19.2°) both settle at +52.5° in water because they interconvert through the open chain. The cyclic form is a six-membered PYRANOSE ring made when the C1 –OH closes onto the C5 –OH; the two anomers differ only at C1, the anomeric carbon. FRUCTOSE is a ketohexose and forms a five-membered furanose ring, and it still reduces because in alkali it isomerises to glucose and mannose. SUCROSE is the non-reducing one: its glycosidic link uses the anomeric carbon of BOTH sugars, so neither can open. Its hydrolysis reverses the rotation — glucose (+52.5°) plus fructose (−92.4°) gives a laevorotatory mixture from a dextrorotatory starting material, which is why it is called INVERT sugar and the enzyme is invertase. In starch, amylose (about 20 %) is unbranched α-1,4 and water-soluble and gives the blue iodine colour, while amylopectin (about 80 %) is branched α-1,4 with α-1,6 branch points and insoluble. Cellulose uses β-1,4 links, which is why human enzymes cannot digest it: the linkage geometry is wrong for our amylases.',
    hook: 'Two sentences do most of the work: sucrose is non-reducing because both anomeric carbons are in the link, and glucose’s open chain is proved incomplete by the missing Schiff’s test and by mutarotation.',
    exam: '★ The five reagents with what each proves, mutarotation with the three rotation values, why sucrose is non-reducing, and the amylose/amylopectin/cellulose linkages. Give the value (+52.5°) — numbers are cheap marks.',
  },
  {
    id: 'o-glucose', ch: 10, sec: 'carbs', pos: 1, cat: 'organic', group: 'Biomolecules', t: 'Glucose — what each reagent proves',
    eq: 'HI/\u0394 \u2192 n-hexane · Br\u2082 water \u2192 gluconic acid · conc. HNO\u2083 \u2192 saccharic acid · Na/Hg + H\u2082O \u2192 sorbitol · \u0394 with PhNHNH\u2082 \u2192 osazone',
    why: 'Each reaction is evidence for one structural feature: a straight six-carbon chain, an aldehyde group, a terminal CH\u2082OH, and the presence of a carbonyl.',
    theory: 'Theory to remember: each reagent proves a different thing about glucose, and the list is worth memorising as a set. Br₂ water oxidises only the aldehyde (a mild reagent, gives gluconic acid, proves ALDOSE); HNO₃ oxidises both ends (saccharic acid, proves the open chain); Fehling\'s and Tollens\' prove the FREE aldehyde (reducing sugar); excess phenylhydrazine forms an osazone (proves the relative positions of C1 and C2); HI and heat reduces it to n-hexane (proves it is a straight chain of six carbons); acetic anhydride proves five OH groups. Glucose mutarotates and forms two anomers, so it does not have one fixed rotation.',
    ex: {
      q: 'Match each observation to the feature it proves.',
      steps: [
        'HI/\u0394 gives n-hexane \u21d2 all six carbons are in one straight chain',
        'Br\u2082 water gives gluconic acid \u21d2 an aldehyde group is present',
        'conc. HNO\u2083 gives saccharic acid \u21d2 a primary alcohol (CH\u2082OH) at the other end',
        'Na/Hg gives sorbitol \u21d2 the carbonyl can be reduced to an alcohol',
      ],
      a: 'Straight chain, aldehyde, terminal CH\u2082OH, reducible carbonyl',
    },
    hook: 'Bromine water is the gentle one — it proves the aldehyde without touching anything else. That is why it is the standard evidence for an aldose.',
    trapLine: TRAPS['o-glucose'],
    exam: EXAM['o-glucose']
  },
  {
    id: 'o-sugars', star: true, ch: 10, sec: 'carbs', pos: 2, cat: 'organic', group: 'Biomolecules', t: 'Reducing vs non-reducing sugars',
    eq: 'reducing: glucose, fructose, maltose, lactose\nnon-reducing: sucrose',
    why: 'A sugar is reducing only if it has a FREE anomeric carbon (the hemiacetal carbon). In sucrose, glucose C-1 is joined to fructose C-2, so both anomeric carbons are locked in the glycosidic bond.',
    theory: 'Theory to remember: a sugar is reducing if it has a FREE anomeric aldehyde or ketone — glucose, fructose, maltose, lactose all reduce Fehling\'s. Sucrose does NOT, because both anomeric carbons are locked inside the glycosidic bond; that single fact separates it from every other common sugar. Non-reducing does not mean unreactive: sucrose hydrolyses to give glucose and fructose, which do reduce.',
    ex: {
      q: 'Sucrose does not reduce Tollens\u2019 reagent, but after boiling with dilute acid it does. Explain.',
      steps: [
        'Sucrose has no free anomeric carbon \u21d2 non-reducing',
        'Dilute acid hydrolyses the glycosidic bond \u21d2 glucose + fructose',
        'Both products have free anomeric carbons \u21d2 reduce Tollens/Fehling',
      ],
      a: 'Hydrolysis releases reducing monosaccharides',
    },
    hook: 'Fructose is a ketose but still reduces, because in alkali it isomerises to glucose and mannose. Sucrose hydrolysis also inverts the rotation from + to \u2212 ("invert sugar").',
    exam: "\u2605 Sucrose is non-reducing because BOTH anomeric carbons are in the glycosidic link. Give that reason, not \"it is a disaccharide\".",
    trapLine: TRAPS['o-sugars']
  },
  {
    id: 'o-bond', star: true, ch: 10, sec: 'nucleic', pos: 2, cat: 'organic', group: 'Biomolecules', t: 'The three bonds of life',
    eq: 'peptide bond: \u2013CO\u2013NH\u2013 (amino acids)\nglycosidic bond: C\u2013O\u2013C between sugars\nphosphodiester bond: 3\u2032\u21925\u2032 sugar\u2013phosphate\u2013sugar (DNA/RNA)',
    why: 'Each polymer is defined by its linkage. Quote the right bond name and the right monomers and you have the mark.',
    theory: 'Theory to remember: the three bonds of life differ in what breaks them. A peptide bond is a covalent amide, so it needs hydrolysis (enzyme or strong acid), not heat. A hydrogen bond is weak and breaks on heating or on changing the pH — that is what denaturation is, and it is reversible in principle. Disulphide bridges are covalent but reduced by reducing agents. The order of breaking under heat is hydrogen bonds first, then the covalent backbone.',
    ex: {
      q: 'Name the linkage in (a) a polypeptide (b) maltose (c) DNA, and the monomer in each.',
      steps: ['(a) peptide bond, monomers are \u03b1-amino acids', '(b) glycosidic bond (C-1 to C-4), monomers are glucose', '(c) 3\u2032\u21925\u2032 phosphodiester bond, monomers are nucleotides'],
      a: 'Peptide / glycosidic / phosphodiester',
    },
    hook: 'DNA secondary structure in one line: antiparallel double helix, A\u2013T with 2 H-bonds, G\u2013C with 3, 10 base pairs per 3.4 nm turn.',
    exam: "\u2605 Name the bond, then the monomers: peptide (amino acids), glycosidic (sugars), phosphodiester (nucleotides).",
    trapLine: TRAPS['o-bond']
  },

  /* ------------------------------------------------------------------
     WHOLE-CHAPTER THEORY ENTRIES

     Some of the syllabus is examined as theory with almost no numerical
     content — batteries, electrolysis products, corrosion, the d-block
     properties, bonding theories, the types of isomerism, protein
     structure, vitamins, nucleic acids. The sheet used to hold only the
     formulas, so those marks had nowhere to live. These entries are pure
     theory: no practice format, because there is no sum to drill — what
     you must know is stated, grouped and ready to write.

     Sourced from the ISC Class 12 Score-Fast Notes (Paper 1, syllabus
     order 2026-27). Entries marked ★ in those notes are the ones asked
     almost every year; the `exam` line carries that marking.
     ------------------------------------------------------------------ */
  {
    id: 't-cells', ch: 2, sec: 'cells', pos: 1, cat: 'physical', group: 'Electrochemistry', t: 'Galvanic cells, SHE and the salt bridge',
    eq: 'Zn | Zn²⁺ (1 M) ‖ Cu²⁺ (1 M) | Cu\nanode (−): Zn → Zn²⁺ + 2e⁻     cathode (+): Cu²⁺ + 2e⁻ → Cu',
    why: "A galvanic cell converts chemical energy into electrical work by keeping the two half-reactions apart; the cell is written anode first, and the sign of E\u00b0 tells you whether the reaction as written is spontaneous.",
    theory: 'Theory to remember: at the ANODE oxidation happens and electrons are released; at the CATHODE reduction happens and electrons are used. Electrons therefore flow through the wire anode → cathode, while conventional current flows cathode → anode — the two are always opposite and that reversal is a standard one-mark question. The salt bridge (KCl or KNO₃ in agar, chosen because its two ions have almost equal mobility) does two jobs: it completes the circuit and it keeps each half-cell electrically neutral, preventing charge build-up that would stop the cell. The standard hydrogen electrode is Pt | H₂ (1 bar) | H⁺ (1 M) with E° = 0 V BY CONVENTION — it is the zero against which every other electrode is measured, so a single electrode potential can never be measured alone. A HIGH E° means a strong oxidising agent; a very NEGATIVE E° means a strong reducing agent.',
    hook: 'The cell that measures everything is the one that does nothing on its own: SHE is defined as zero, so every electrode potential in the table is really a cell voltage against hydrogen.',
    exam: '★ Asked almost every year. Write the cell, then the two half-equations, then which is anode and why. One mark is usually for the direction of electron flow, and one for the salt bridge job — say BOTH jobs (circuit and neutrality).',
  },
  {
    id: 't-electrolysis', ch: 2, sec: 'faraday', pos: 4, cat: 'physical', group: 'Electrochemistry', t: 'Products of electrolysis — what comes off which electrode',
    eq: 'aq. NaCl (Pt):  cathode H₂ · anode Cl₂\naq. CuSO₄ (Pt): cathode Cu · anode O₂   |   aq. CuSO₄ (Cu electrodes): anode dissolves',
    why: "The same salt can give three different pairs of products depending on whether it is molten, concentrated or dilute, and on what the electrodes are made of.",
    theory: 'Theory to remember: what is discharged depends on the ELECTRODE and the concentration, not only the salt. In aqueous solution water competes with the ions: at the cathode a metal above hydrogen is deposited but Na⁺, K⁺, Ca²⁺ and Mg²⁺ are never discharged from water — hydrogen comes off instead. At the anode the anion is oxidised, but a reactive anode dissolves in preference, which is why copper electrodes in CuSO₄ give dissolving copper at the anode while platinum gives oxygen. Overpotential explains the famous case: brine gives chlorine rather than oxygen even though oxygen is thermodynamically easier, because chlorine evolution is kinetically faster on the electrode. Molten NaCl gives the metal itself, because there is no water to compete.',
    hook: 'Same salt, three answers: molten NaCl gives Na + Cl₂; concentrated brine on platinum gives H₂ + Cl₂; dilute brine gives H₂ + O₂. Concentration decides the anode product.',
    exam: '★ Asked almost every year as a table. Learn it as four rows — molten NaCl, aq. NaCl, aq. CuSO₄ with Pt, aq. CuSO₄ with Cu — plus dilute H₂SO₄. State electrode material in the answer; the question often turns on it.',
  },
  {
    id: 't-batteries', star: true, ch: 2, sec: 'batteries', pos: 1, cat: 'physical', group: 'Electrochemistry', t: 'Batteries and fuel cells — the four you must be able to write',
    eq: 'lead storage: Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O\nfuel cell: 2H₂ + O₂ → 2H₂O',
    why: "A primary cell is one you cannot recharge, a secondary cell is one you can, and a fuel cell is neither \u2014 it is fed continuously and makes water as its only product.",
    theory: 'Theory to remember: a PRIMARY cell cannot be recharged because its electrode reactions are not reversible — the dry cell (Zn / MnO₂+C / NH₄Cl–ZnCl₂ paste, 1.5 V) and the mercury cell (Zn–Hg / HgO / KOH, a constant 1.35 V, which is why it was used in watches and hearing aids) are both primary. A SECONDARY cell is reversible: the lead storage battery (Pb / PbO₂ / 38 % H₂SO₄, about 12 V from six 2 V cells) discharges to lead sulphate on BOTH plates and is regenerated by reversing the current, which is why the acid density falls as it discharges and is used to test the charge. The H₂–O₂ fuel cell is different in kind from all of them: it is not stored energy but continuously fed fuel, its only product is water, and its efficiency (about 70 %) is far above a heat engine because it does not go through combustion.',
    hook: 'Discharging a lead battery turns BOTH plates into PbSO₄ — solid, which is why the acid gets weaker and the battery eventually fails when the plates are fully sulphated.',
    exam: '★ Asked almost every year. Write both electrode reactions and the net cell reaction for each cell; for the lead battery also be able to say what happens on charging (exactly the reverse).',
  },
  {
    id: 't-corrosion', ch: 2, sec: 'corrosion', pos: 1, cat: 'physical', group: 'Electrochemistry', t: 'Rusting of iron and how it is prevented',
    eq: 'anode: Fe → Fe²⁺ + 2e⁻\ncathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O      rust: Fe₂O₃·xH₂O',
    why: "Rusting is electrochemical, so it needs both air and water, and every method of prevention works by removing one of them or by sacrificing a more reactive metal.",
    theory: 'Theory to remember: rusting is an ELECTROCHEMICAL process, not simple oxidation — iron acts as the anode and the impurity/oxygen site as the cathode, with moisture as the electrolyte, so both oxygen AND water are needed. The Fe²⁺ formed is then further oxidised by air to Fe³⁺ and precipitates as hydrated iron(III) oxide. Prevention works by breaking one of those three requirements: paint or oil excludes water and oxygen; galvanising coats with zinc, which is more reactive and therefore corrodes FIRST as a sacrificial anode, so even a scratch keeps protecting the iron; tin plating is only a barrier and once scratched the iron rusts faster, because tin is less reactive; cathodic protection attaches blocks of Mg or Zn which dissolve instead of the iron.',
    hook: 'Why galvanising beats tin plating in one line: zinc is sacrificed, tin is only a lid. Scratch both and the galvanised one still lives.',
    exam: '★ Write the two half-reactions, the formula of rust, and the requirement for both air and moisture. The sacrificial-anode explanation in galvanising is worth a full mark on its own.',
  },
  {
    id: 't-dblock', ch: 4, sec: 'config', pos: 2, cat: 'inorganic', group: 'd & f Block', t: 'd-block: configuration, colour, magnetism and the Zn exception',
    eq: 'general: (n−1)d¹⁻¹⁰ ns¹⁻²\nCr 3d⁵4s¹ · Cu 3d¹⁰4s¹ (extra stability of half-filled and fully filled)',
    why: "The d block is where configuration decides everything: variable oxidation states from the closeness of the (n\u22121)d and ns levels, colour from d\u2013d transitions, magnetism from unpaired electrons.",
    theory: 'Theory to remember: Zn, Cd and Hg are NOT transition elements, because their d subshell is full in the atom and in the common ion (Zn²⁺ is 3d¹⁰) — no partly filled d orbitals means no d–d transitions, so they are colourless, and weak metallic bonding makes their melting points low. Colour comes from d–d transitions: an ion absorbs one colour of visible light and you see the complementary colour, so Sc³⁺, Ti⁴⁺, Zn²⁺ and Cu⁺ are colourless (d⁰ or d¹⁰). The magnetic moment is μ = √[n(n+2)] BM on the number of UNPAIRED electrons: 1 → 1.73, 2 → 2.83, 3 → 3.87, 4 → 4.90, 5 → 5.92 BM. Variable oxidation states arise because the (n−1)d and ns energies are close, so both sets take part — and consecutive states differ by ONE, unlike the p-block. Mn reaches +7 (with oxygen, which can form p–d π multiple bonds) but only MnF₄ with fluorine, which cannot. Lower oxides are basic (MnO, CrO), the highest are acidic (Mn₂O₇, CrO₃).',
    hook: 'The Zn exception is worth a mark every single year: a full d subshell means no d–d transition, so no colour, and no partly filled d means weak metallic bonding, so a low melting point.',
    exam: '★ Write the configuration of Cr and Cu from memory (the exception), the Zn/Cd/Hg reason, and μ calculations. The Mn +7 vs MnF₄ argument is a classic two-mark "why".',
  },
  {
    id: 't-dblock-cat', ch: 4, sec: 'oxstate', pos: 3, cat: 'inorganic', group: 'd & f Block', t: 'd-block: size, electrode potential, catalysis and alloys',
    eq: 'E°(Cu²⁺/Cu) = +0.34 V  ·  E°(Zn²⁺/Zn) = −0.76 V\ninterstitial: TiC, Fe₃H, Fe₃C  ·  misch metal ≈ 95 % lanthanoids',
    why: "Atomic size, electrode potential, catalysis and alloy formation all follow from the way d electrons shield the nucleus and from the extra stability of half-filled and full subshells.",
    theory: 'Theory to remember: atomic size falls from Sc to Cr, is nearly constant through the middle (the d electrons shield the nucleus well), then rises slightly — and the 4d and 5d rows are almost the same size because of the lanthanoid contraction, which is why Zr and Hf are chemically inseparable. Electrode potentials do not follow a simple trend: Cu²⁺/Cu is POSITIVE despite copper being a fairly reactive metal, because the high enthalpy of atomisation and ionisation is not repaid by the hydration enthalpy. Cr²⁺ is a strong reducing agent (it becomes the stable t₂g³ Cr³⁺); Mn³⁺ and Co³⁺ are strong oxidising agents (Mn²⁺ is the half-filled d⁵). Catalytic activity comes from variable oxidation states (intermediate compounds formed and decomposed) and a large adsorbing surface: Fe in the Haber process, V₂O₅ in the contact process, Ni in hydrogenation, MnO₂ in the decomposition of KClO₃. Interstitial compounds (TiC, Fe₃C) are non-stoichiometric, very hard, high melting and still metallic conductors. Misch metal (≈95 % lanthanoids + Fe + traces) is used for lighter flints.',
    hook: 'Two sentences worth remembering: d electrons shield well, so the middle of the series is flat in size — and the 4d and 5d rows overlap because of the lanthanoid contraction.',
    exam: '★ The Cu positive-potential explanation and the catalytic examples (name the process with the catalyst) are the two most asked points. Give process names, not just metal names.',
  },
  {
    id: 't-k2cr2o7-prep', ch: 4, sec: 'reagents', pos: 2, cat: 'inorganic', group: 'Redox reagents', t: 'K₂Cr₂O₇ — preparation and the pH colour switch',
    eq: '4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂\n2CrO₄²⁻ (yellow) + 2H⁺ ⇌ Cr₂O₇²⁻ (orange) + H₂O',
    why: "Dichromate is the orange, acid-stable form of chromium(VI); chromate is the yellow, alkali-stable form, and the equilibrium between them is the most examinable fact on the page.",
    theory: 'Theory to remember: dichromate is made from chromite ore in three steps — fusion with sodium carbonate in excess air gives yellow sodium chromate, acidification converts it to sodium dichromate, and adding potassium chloride crystallises potassium dichromate out because K₂Cr₂O₇ is LESS soluble than the sodium salt. The colour switch is an equilibrium and it is the most examinable fact on the page: acid gives the orange dichromate, alkali the yellow chromate. Structurally the dichromate ion is two tetrahedra sharing one corner with a Cr–O–Cr angle of about 126°. In acid it is a strong oxidant going orange → green as Cr(VI) → Cr(III), and it is used for the volumetric estimation of Fe²⁺, I⁻, H₂S, Sn²⁺ and SO₃²⁻. It cannot be used with HCl as the titrating acid, because chloride would itself be oxidised.',
    hook: 'Colour is the indicator: orange in acid, yellow in alkali. Say "chromate is yellow, dichromate is orange, and the equilibrium shifts with H⁺" and you have the mark.',
    exam: '★ The three-step preparation with conditions, the pH equilibrium, and the ionic equation for oxidising Fe²⁺ are the recurring questions. Balance the equations — marks are given for balancing.',
  },
  {
    id: 't-kmno4-prep', ch: 4, sec: 'reagents', pos: 3, cat: 'inorganic', group: 'Redox reagents', t: 'KMnO₄ — preparation, uses and Baeyer’s reagent',
    eq: '2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O\n3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O',
    why: "Permanganate is manganese in its highest oxidation state (+7), so it can only be reduced \u2014 and how far it goes depends on the medium.",
    theory: 'Theory to remember: permanganate is made from pyrolusite in two steps — fusion with KOH in air gives green potassium manganate, which is then oxidised to the purple permanganate either electrolytically or by disproportionation in acid. Heating solid permanganate at 513 K also gives manganate plus manganese dioxide and oxygen, which is why it must not be heated too strongly. Its oxidising behaviour depends on the medium (five electrons in acid, three in neutral to brown MnO₂, one in strong alkali to green manganate), so the SAME reagent can oxidise different amounts depending on the conditions. Uses: volumetric analysis (it is its own indicator, since the end point is a permanent pink), a bleaching agent, a disinfectant, and — cold, dilute and alkaline — Baeyer’s reagent, which decolourises on shaking with an alkene or alkyne and is the standard test for unsaturation.',
    hook: 'Baeyer’s reagent is the alkene test, and it is permanganate in its GENTLE form: cold, dilute, alkaline. Hot acid permanganate would break the molecule apart instead.',
    exam: '★ The medium-dependent equation, its use as a self-indicator, and Baeyer’s reagent are asked repeatedly. Quote the medium in every oxidising equation.',
  },
  {
    id: 't-cobalt', ch: 5, sec: 'werner', pos: 1, cat: 'inorganic', group: 'Coordination', t: 'Werner, the naming rules and the types of isomerism',
    eq: '[Co(NH₃)₆]Cl₃  gives 3 AgCl  ·  [Co(NH₃)₅Cl]Cl₂ gives 2  ·  [Co(NH₃)₄Cl₂]Cl gives 1',
    why: "Werner turned a set of formulas into a structure by counting the chlorides that AgNO\u2083 could reach, and the same counting argument then explains the types of isomerism.",
    theory: 'Theory to remember: Werner explained the chlorides of CoCl₃·nNH₃ by giving the metal two valencies — a PRIMARY (ionisable) valence equal to the oxidation state and satisfied by anions, and a SECONDARY (non-ionisable) valence equal to the coordination number, directed in space and fixed in geometry. Only the primary valence is precipitated by AgNO₃, which is exactly what the 3 : 2 : 1 : 0 AgCl pattern proves. Naming: cation first, ligands in alphabetical order ignoring di/tri prefixes, then the metal with its oxidation state in Roman numerals, and the metal ends in -ate when the complex is an anion (ferrate, cuprate, argentate, aurate, stannate). Isomerism has five examinable types: IONISATION (different ion is precipitated — [Co(NH₃)₅Br]SO₄ gives BaSO₄, [Co(NH₃)₅SO₄]Br gives AgBr), LINKAGE with an ambidentate ligand (NO₂⁻ through N or through O), COORDINATION (ligands exchanged between two complex ions), SOLVATE/HYDRATE (water inside or outside the sphere) and the two stereochemical types — GEOMETRICAL cis/trans and OPTICAL d/l, where the trans form of [CoCl₂(en)₂]⁺ is optically INACTIVE because it has a plane of symmetry.',
    hook: 'The AgCl count is the whole of Werner in one line: only the ionisable chloride comes down, so 3, 2, 1, 0 counts tell you the formula.',
    exam: '★ Write IUPAC names and formulas both ways, and be ready to identify an isomerism type from a pair of formulas. The trans-is-inactive point about optical isomerism is a frequent one-mark trap.',
  },
  {
    id: 't-vbt-cft', star: true, ch: 5, sec: 'bonding', pos: 2, cat: 'inorganic', group: 'Coordination', t: 'VBT vs CFT — hybridisation, spin and colour',
    eq: '[Ni(CO)₄] sp³ · [Ni(CN)₄]²⁻ dsp² · [Co(NH₃)₆]³⁺ d²sp³ low spin · [CoF₆]³⁻ sp³d² high spin',
    why: "VBT predicts shape and spin from hybridisation; CFT explains colour and the spectrochemical series by the splitting of the d orbitals in the ligand field.",
    theory: 'Theory to remember: valence bond theory predicts shape and magnetism from the hybridisation — sp³ is tetrahedral, dsp² square planar, d²sp³ octahedral inner-orbital (low spin, using the inner 3d set), sp³d² octahedral outer-orbital (high spin, using 4d). CN⁻ pairs up the d electrons of Ni²⁺ and gives the square planar diamagnetic [Ni(CN)₄]²⁻, while Cl⁻ cannot and gives the tetrahedral paramagnetic [NiCl₄]²⁻ — that contrast is the standard question. VBT\u2019s failure is that it cannot explain colour, quantitative magnetic data and the spectrochemical series. Crystal field theory supplies the missing piece: in an octahedral field the five d orbitals split into the lower t₂g (three, at −0.4Δ₀) and the upper e₉ (two, at +0.6Δ₀), and whether the fourth electron pairs up or stays unpaired depends on Δ₀ against the pairing energy P — small Δ₀ gives high spin, large Δ₀ gives low spin. Tetrahedral splitting is only 4/9 of octahedral, so tetrahedral complexes are always high spin. The spectrochemical series from weak to strong: I⁻ < Br⁻ < SCN⁻ < Cl⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < EDTA⁴⁻ < NH₃ < en < CN⁻ < CO.',
    hook: 'Everything follows from Δ₀ against P: small gap means electrons spread out (high spin), large gap means they pair up (low spin). Weak-field ligands give the small gap.',
    exam: '★ The hybridisation-and-magnetism table and the spectrochemical series are asked almost every year, as is the reason for the [NiCl₄]²⁻ / [Ni(CN)₄]²⁻ contrast.',
  },
  {
    id: 't-halo-reactions', ch: 6, sec: 'aryl', pos: 1, cat: 'organic', group: 'Haloalkanes', t: 'The reagent table for R–X, and why haloarenes resist',
    eq: 'aq. KOH → R–OH   |   alc. KOH, heat → alkene   |   KCN (alc.) → R–CN   |   AgCN → R–NC',
    why: "One substrate, many products: the reagent and the solvent decide whether the halide is substituted, eliminated or coupled \u2014 and haloarenes refuse all of it without activation.",
    theory: 'Theory to remember: the reagent decides the product, and the medium decides the reagent. AQUEOUS KOH gives substitution (the OH⁻ is a nucleophile in water); ALCOHOLIC KOH gives elimination (the OH⁻ acts as a base and takes a β-hydrogen), and Saytzeff’s rule makes the more substituted alkene the major product. The ambient nucleophiles are the pairs to know: KCN gives the nitrile R–C≡N (carbon attached, one carbon MORE than the halide) while AgCN gives the isocyanide R–N≡C (nitrogen attached); KNO₂ gives the nitrite R–O–N=O while AgNO₂ gives the nitroalkane R–NO₂. Haloarenes are unreactive towards nucleophilic substitution for four reasons that must all be given: resonance gives the C–Cl bond partial double-bond character; the carbon is sp² so the bond is shorter and stronger; a phenyl cation would be far too unstable; and the electron-rich ring repels the incoming nucleophile. They DO react when the ring carries nitro groups at ortho/para, because the carbanion intermediate is stabilised — which is why 2,4,6-trinitrochlorobenzene hydrolyses at room temperature while chlorobenzene needs 623 K and 300 atm (Dow’s process).',
    hook: 'Aqueous versus alcoholic KOH is one word of difference and two different products: substitution or elimination. Read that word before you write anything.',
    exam: '★ The reagent→product table and the four reasons for haloarene inertness are core. For Dow’s process quote both conditions (623 K, 300 atm) — one mark each.',
  },
  {
    id: 't-carbonyl-prep', ch: 8, sec: 'prep', pos: 2, cat: 'organic', group: 'Aldehydes', t: 'Aldehydes and ketones — how each one is made',
    eq: 'RCH₂OH + Cu (573 K) → RCHO   |   2° alcohol + Cu (573 K) → ketone\nRCOCl + H₂/Pd–BaSO₄ → RCHO   |   RCN + SnCl₂/HCl → RCHO',
    why: "Aldehydes are made by oxidising something that is not yet an aldehyde and stopping there; every named preparation is a controlled stop.",
    theory: 'Theory to remember: the routes split by whether you START from an alcohol, an acid derivative or a hydrocarbon. From an alcohol, catalytic dehydrogenation over hot copper at 573 K gives the carbonyl and is the cleanest industrial route — a primary alcohol gives an aldehyde, a secondary gives a ketone, and a tertiary gives nothing because it has no hydrogen on the carbinol carbon. Acid chlorides go to aldehydes by Rosenmund, where the palladium is deliberately poisoned with barium sulphate and sulphur so that it cannot carry the reduction past the aldehyde; acid chlorides go to ketones by the Friedel–Crafts acylation with benzene and AlCl₃, or by a cadmium reagent, which stops at the ketone. Nitriles reach aldehydes by Stephen’s reduction. From a hydrocarbon: ozonolysis of an alkene and hydration of an alkyne (through the enol) both give carbonyls, and toluene goes to benzaldehyde by Etard’s reaction with chromyl chloride. Two facts carry most of the marks: aldehydes are made by oxidising something that is not yet an aldehyde (so it cannot be over-oxidised), and the Rosenmund poison exists only for that reason.',
    hook: 'Every "make an aldehyde" method is a way of stopping one step short — poisoned catalyst, mild reductant, or a reagent that cannot go further. Say what is being stopped and why.',
    exam: '★ Write the reagent with its condition and the class of alcohol. The Rosenmund poison and the 573 K copper temperature are the two details most often dropped.',
  },
  {
    id: 't-carbonyl-reactivity', ch: 8, sec: 'addition', pos: 1, cat: 'organic', group: 'Aldehydes', t: 'Nucleophilic addition — why the order of reactivity is what it is',
    eq: 'HCHO > CH₃CHO > CH₃COCH₃ > PhCOCH₃ > PhCHO  (towards HCN, NaHSO₃)\nRCHO + HCN → RCH(OH)CN → (hydrolysis) RCH(OH)COOH',
    why: "A carbonyl carbon is attacked because C=O is polar, so anything that makes that carbon more positive or less crowded raises the rate \u2014 that is the whole reactivity order.",
    theory: 'Theory to remember: the carbonyl carbon is attacked by a nucleophile because the C=O bond is polar, so anything that makes that carbon MORE positive or less crowded speeds the attack. That gives the two factors and the whole order: alkyl groups are electron-releasing and also push into the space around the carbon, so every alkyl group added slows the reaction — hence HCHO > CH₃CHO > CH₃COCH₃. A benzene ring makes things subtler: it withdraws electron density inductively but donates it by resonance, and the resonance wins for the carbon, so aromatic aldehydes are less reactive than aliphatic ones; a benzophenone with two rings is slower still. The addition products are worth remembering as a set: with HCN the cyanohydrin (which hydrolyses to a hydroxy acid), with NaHSO₃ the bisulphite adduct (a purification method, since it is a solid), with a Grignard reagent an alcohol after hydrolysis, with an alcohol an acetal (needs dry HCl), and with NH₂OH, NH₂NH₂ and 2,4-DNP the oxime, hydrazone and orange precipitate — that last one is the general test for a carbonyl group and is asked as one.',
    hook: 'Two factors, one order: electron release slows the attack, steric crowding slows it, and every alkyl group does both. That is the entire reactivity series in one sentence.',
    exam: '★ The reactivity order with the reason, the cyanohydrin and bisulphite products, and the 2,4-DNP test. "Why is benzaldehyde less reactive than ethanal?" needs the resonance point, not just "because it is aromatic".',
  },
  {
    id: 't-acid-strength', ch: 8, sec: 'acid', pos: 1, cat: 'organic', group: 'Aldehydes', t: 'Acidity of carboxylic acids and the substituent effect',
    eq: 'Ka: HCOOH > CH₃COOH > CH₃CH₂COOH\nClCH₂COOH > CH₃COOH (Cl pulls electron density away)  ·  p-NO₂C₆H₄COOH > benzoic acid',
    why: "An acid is only as strong as its conjugate base is stable, so every substituent argument is an argument about stabilising the anion.",
    theory: 'Theory to remember: an acid is strong when its conjugate base is stable, so every argument here is about stabilising the anion. Formic acid has no alkyl group at all, so no electron-releasing group fights the negative charge — it is the strongest of the simple acids. Each alkyl group added releases electrons and destabilises the anion, so the acid weakens in the order formic > acetic > propionic. An electron-withdrawing group works the other way and stabilises the anion, so chloroacetic acid is stronger than acetic; the closer the group to the –COOH and the more of them there are, the stronger the effect, which is why trichloroacetic acid is stronger than monochloroacetic. On a ring the same logic: a nitro group at the ortho or para position withdraws by resonance and strengthens the acid, while a methyl or methoxy group weakens it. Phenol is a WEAK acid — its anion is stabilised by resonance into the ring but not as well as a carboxylate — and that weakness is exactly why NaHCO₃ distinguishes an acid from a phenol: bicarbonate needs a stronger acid than phenol to release CO₂.',
    hook: 'Ask only one question: what does the substituent do to the negative charge of the anion? Pulls it away, stronger acid; pushes towards it, weaker acid.',
    exam: '★ The order with reasoning, and the NaHCO₃ test that separates an acid from a phenol. Name the position and the mechanism (inductive or resonance) for each substituent.',
  },
  {
    id: 't-acid-derivatives', ch: 8, sec: 'acid', pos: 2, cat: 'organic', group: 'Aldehydes', t: 'Acid derivatives — why the chloride reacts first',
    eq: 'reactivity: RCOCl > (RCO)₂O > RCOOR′ > RCONH₂',
    why: "All acid derivatives hydrolyse to the same acid; their reactivity is set by how well the attached group donates electrons into the carbonyl, and the conversions run one way only.",
    theory: 'Theory to remember: all four derivatives hydrolyse to the same acid, and their reactivity is set by how well the attached group can donate electrons into the carbonyl by resonance. Chlorine donates very poorly (its lone pairs are held tightly and by the 3p–2p mismatch), so the carbonyl carbon stays positive and acid chlorides react violently with water; oxygen donates well, so anhydrides and esters are slower; nitrogen donates best, so amides need strong acid or alkali and prolonged heating. The conversions run in one direction only — a more reactive derivative can always be turned into a less reactive one, never the reverse: acid chloride to anhydride to ester to amide to acid. That single rule answers most of the "convert" questions in this chapter. Each transformation has its reagent: SOCl₂ or PCl₅ for the chloride (SOCl₂ is preferred, because the by-products SO₂ and HCl are both gases and leave a pure product), the anhydride or acid plus alcohol for the ester, and NH₃ for the amide.',
    hook: 'The reactivity ladder is a one-way street: downwards, never back up. Any "convert A to B" question is asking you to walk down it.',
    exam: '★ The reactivity order with the resonance reason, the one-way conversion rule, and why SOCl₂ beats PCl₅ (gaseous by-products, pure product).',
  },
  {
    id: 't-name-reactions', ch: 8, sec: 'prep', pos: 1, cat: 'organic', group: 'Aldehydes', t: 'The named reactions — one line each, with conditions',
    eq: 'Rosenmund RCOCl/H₂–Pd–BaSO₄ → RCHO  ·  Stephen RCN/SnCl₂ — H₃O⁺ → RCHO\nClemmensen Zn–Hg/HCl → CH₂  ·  Wolff–Kishner NH₂NH₂, KOH → CH₂',
    why: "The named reactions are worth learning grouped by what they MAKE, not alphabetically \u2014 each group is a different problem the paper sets you.",
    theory: 'Theory to remember: the named reactions are grouped by WHAT THEY MAKE, and that is how they should be recalled. To make an ALDEHYDE without over-oxidising: Rosenmund (acid chloride, poisoned Pd–BaSO₄ so it stops at the aldehyde), Stephen (nitrile, SnCl₂ then hydrolysis), Etard (toluene, CrO₂Cl₂ then hydrolysis) and Gattermann–Koch (benzene + CO + HCl). To reduce a carbonyl all the way to CH₂: Clemmensen in ACID or Wolff–Kishner in BASE — the pair exists precisely so that you can choose the one that survives the rest of the molecule. To form a C–C bond: Friedel–Crafts acylation, Grignard addition, aldol (needs an α-hydrogen) and Cannizzaro (needs NO α-hydrogen, so it disproportionates instead). To make an acid from an alkylbenzene: hot alkaline KMnO₄ then acid, and any benzylic hydrogen is enough. Haloform needs CH₃CO– or CH₃CH(OH)–, which is why ethanol gives it and methanol does not.',
    hook: 'Clemmensen is acid and Wolff–Kishner is base — that pair is a choice, not two names for the same thing, and the exam asks which you would use on a molecule that also has a base-sensitive or acid-sensitive group.',
    exam: '★ Quote the reagent AND the condition with every name; a bare name reaction earns half. Know which reactions need an α-hydrogen (aldol) and which need its absence (Cannizzaro).',
  },
  {
    id: 't-tests', star: true, ch: 8, sec: 'oxidation', pos: 1, cat: 'organic', group: 'Aldehydes', t: 'The distinguishing-tests table — the highest-yield page in the book',
    eq: 'Tollens’/Fehling’s → aldehyde   |   FeCl₃ (violet) → phenol   |   NaHCO₃ (CO₂) → –COOH\nI₂/NaOH (yellow CHI₃) → CH₃CO– or CH₃CH(OH)–',
    why: "A distinguishing test is a table of three columns: reagent, observation, and which compound gives it. Anyone can guess a reagent; the mark is in the observation.",
    theory: 'Theory to remember: a distinguishing test is only worth a mark if you give the REAGENT, the OBSERVATION and which compound gives it. The pairs that are actually asked: aldehyde against ketone by Tollens’ (silver mirror) or Fehling’s (red-brown Cu₂O), with benzaldehyde being the awkward case — it gives Tollens’ but NOT Fehling’s; ethanal against propanone, both of which give iodoform, so Tollens’ is needed to separate them; methanal against ethanal by iodoform, since only ethanal has CH₃CO–; phenol against an alcohol by neutral FeCl₃ (violet) or bromine water (white precipitate); carboxylic acid against phenol by NaHCO₃, where only the acid gives CO₂, because phenol is weaker than carbonic acid; the three classes of alcohol by Lucas, turbid at once / about five minutes / not at room temperature; the three classes of amine by Hinsberg plus carbylamine for the primary only; aliphatic against aromatic primary amine by the azo-dye test, which needs 273–278 K and β-naphthol. Unsaturation is shown by bromine water or Baeyer’s reagent losing its colour.',
    hook: 'Benzaldehyde is the trap in this table: Tollens’ positive, Fehling’s negative. That single asymmetry is asked far more often than the easy aldehyde-versus-ketone case.',
    exam: '★ Asked every year in some form. Always write reagent + observation + which compound. "Phenol gives violet with FeCl₃" is a mark; "FeCl₃ test" is not.',
  },
  {
    id: 't-amine-basicity-order', ch: 9, sec: 'basicity', pos: 2, cat: 'organic', group: 'Amines', t: 'Basicity of amines — the two orders you must not mix up',
    eq: 'in water: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃\nin the gas phase: 3° > 2° > 1° > NH₃',
    why: "The order in water differs from the order in the gas phase because water stabilises the conjugate acid; one effect is left when the solvent is removed.",
    theory: 'Theory to remember: the orders differ because in water there are THREE competing effects, and in the gas phase only one. Alkyl groups are electron-releasing (+I), which increases the electron density on nitrogen and raises basicity. But the conjugate acid must be stabilised by SOLVATION, and a more substituted ammonium ion is harder for water to solvate, which lowers basicity; steric hindrance adds to that. In water the three effects fight and give the order (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃; removing water removes solvation, leaving only the +I effect, so the gas-phase order becomes a clean 3° > 2° > 1° > NH₃. Aniline is far weaker than ammonia because the nitrogen lone pair is delocalised into the ring and the anilinium ion is therefore less stabilised; electron-withdrawing groups (–NO₂, –CN, –X) weaken it further and electron-releasing ones (–CH₃, –OCH₃) strengthen it. The overall order is aliphatic amine > NH₃ > aniline.',
    hook: 'If the question does not say "in water", the answer is the gas-phase order. Those two lines are the whole confusion in this topic.',
    exam: '★ Both orders, and the REASON for the difference (solvation of the conjugate acid) are asked. Naming the effect without explaining solvation usually loses a mark.',
  },
  {
    id: 't-biomolecules-proteins', ch: 10, sec: 'protein', pos: 1, cat: 'organic', group: 'Biomolecules', t: 'Proteins — four levels of structure and what denaturation destroys',
    eq: 'primary: sequence  ·  secondary: α-helix, β-sheet (H-bonds)\ntertiary: 3-D fold (H-bonds, S–S, ionic, van der Waals)  ·  quaternary: several chains',
    why: "The four levels of protein structure are a hierarchy of forces, and denaturation is defined by which of those levels it destroys.",
    theory: 'Theory to remember: the four levels are a hierarchy of FORCES, not sizes. The primary structure is the sequence itself, held by covalent peptide bonds. The secondary structure is the local folding — α-helix and β-pleated sheet — held by hydrogen bonds between backbone C=O and N–H. The tertiary structure is the overall three-dimensional shape, held by hydrogen bonds, disulphide bridges (covalent, between two cysteine side chains), ionic interactions and van der Waals forces. The quaternary structure is the assembly of several folded chains, as in haemoglobin. DENATURATION destroys the secondary and tertiary structure while the primary sequence survives — that is why it is reversible in principle and why biological activity is lost: the egg white coagulates because the folded shape that makes the enzyme or protein work is gone, not because the peptide bonds broke. Fibrous proteins (keratin, myosin) are insoluble and thread-like; globular ones (insulin, albumin) are soluble and spherical. The amino acid is a zwitterion, and its isoelectric point is the pH where it has no net charge and therefore does not migrate in an electric field.',
    hook: 'Denaturation does NOT break peptide bonds — that one sentence separates a full-mark answer from a half-mark one. Heat breaks the hydrogen bonds that hold the shape, nothing else.',
    exam: '★ The four levels with the forces that hold each, and the definition of denaturation, are asked almost every year. Zwitterion and isoelectric point are usually a separate one-mark question.',
  },
  {
    id: 't-enzymes', ch: 10, sec: 'enzyme', pos: 1, star: true, cat: 'organic', group: 'Biomolecules', t: 'Enzymes — specificity, the active site and what denatures them',
    eq: 'E + S ⇌ ES → E + P   ·   optimum temperature ≈ 310 K, optimum pH ≈ 7.4\ninvertase: sucrose  ·  zymase: glucose → ethanol  ·  urease: urea  ·  pepsin: protein',
    why: 'An enzyme is a globular protein whose shape is the whole mechanism: the active site fits one substrate (the lock-and-key model), and anything that changes the shape destroys the catalysis rather than the molecule.',
    theory: 'Theory to remember: enzymes are biological catalysts, almost all GLOBULAR PROTEINS (the exception worth knowing is the ribozyme, an RNA enzyme), and their names end in -ase. Their specificity comes from an active site of precise shape into which only one substrate fits — the lock-and-key model, refined into induced fit, where the site moulds itself around the substrate. The catalytic cycle is E + S ⇌ ES → E + P: the substrate binds, the complex lowers the activation energy, the products leave and the enzyme is recovered unchanged. Like all catalysts they do not alter the equilibrium position or the ΔG, only the rate, and they are far more efficient than inorganic catalysts — a rate enhancement of many orders of magnitude. Their activity has an OPTIMUM temperature (about 310 K, body temperature) and an optimum pH (about 7.4 for most, though pepsin works in the acid stomach). Above the optimum, the protein is DENATURED: the hydrogen bonds holding the tertiary shape break, the active site is deformed, and the activity is lost irreversibly — which is why a fever is dangerous and why an enzyme is not simply "slowed down" by heat. Below the optimum the rate falls simply because molecular motion slows, and that part is reversible. INHIBITORS block the active site, either competing with the substrate for it or binding elsewhere and changing its shape — that is how many drugs work.',
    hook: 'Heat does two different things at two different temperatures: below the optimum it merely slows the enzyme (reversible), above it the protein denatures (irreversible). Say which one the question is about.',
    exam: '★ The lock-and-key description, the effect of temperature and pH with the optimum values, and the inhibitor definition. "Why does boiling destroy enzyme activity?" must use the word denature AND say that the tertiary structure, not the peptide bonds, is destroyed.',
  },
  {
    id: 't-biomolecules-vitamins', ch: 10, sec: 'vitamin', pos: 1, cat: 'organic', group: 'Biomolecules', t: 'Vitamins — the deficiency diseases and the fat/water split',
    eq: 'fat-soluble: A, D, E, K (stored in liver and fat)\nwater-soluble: B group and C (excreted in urine, needed daily)',
    why: "Vitamins divide by solubility, and the division predicts how the deficiency behaves: stored ones take time to run out, water-soluble ones must be taken daily.",
    theory: 'Theory to remember: the fat-soluble vitamins are A, D, E and K — they are stored, so a deficiency takes time to appear and an excess can be harmful; the water-soluble ones are the B group and C, which are excreted in the urine and therefore must be supplied every day. The diseases to pair them with: A → night blindness and xerophthalmia; B₁ (thiamine) → beri-beri; B₂ (riboflavin) → cheilosis; B₆ → convulsions; B₁₂ → pernicious anaemia; C (ascorbic acid) → scurvy; D → rickets in children and osteomalacia in adults; E → fragile red blood cells and muscular weakness; K → increased blood-clotting time. Learn them as a two-column table and the tabular question answers itself.',
    hook: 'The split is the reasoning: stored (A, D, E, K) versus daily-needed (B, C). Once you know which side a vitamin is on, you can predict the deficiency pattern.',
    exam: '★ Usually asked as a table-matching question worth several marks — the cheapest marks in the paper if the list is memorised. Write the disease, not just the vitamin letter.',
  },
  {
    id: 't-nucleic', ch: 10, sec: 'nucleic', pos: 1, cat: 'organic', group: 'Biomolecules', t: 'Nucleic acids — DNA and RNA, and the base pairs',
    eq: 'nucleoside = base + sugar   ·   nucleotide = base + sugar + phosphate\nDNA: 2-deoxyribose, A G C T   ·   RNA: ribose, A G C U',
    why: "The structure explains the function: DNA is 2-deoxyribose and therefore stable enough to store the code, RNA is ribose and single-stranded enough to carry it out.",
    theory: 'Theory to remember: the distinction is structural and it explains the function. A nucleoside is a base plus a sugar; a nucleotide adds the phosphate, and the nucleotides are joined by 3′→5′ phosphodiester bonds — the same linkage named in the "three bonds of life" entry. DNA carries 2-deoxyribose (one oxygen fewer, which makes it more chemically stable and is why it is the long-term store), and its bases are A, G, C and T; RNA carries ribose and uses U in place of T, and being single-stranded it can fold and act catalytically. The double helix has two ANTIPARALLEL strands with A–T pairing by two hydrogen bonds and G–C by three, which is why a GC-rich region is more stable — a favourite reasoning question. DNA stores and replicates the information; RNA carries it out, with mRNA as the message, tRNA as the carrier and rRNA in the ribosome, and the genetic code read in triplet codons.',
    hook: 'A–T has two hydrogen bonds, G–C has three, so a GC-rich stretch melts at a higher temperature. That single fact links the structure to a number.',
    exam: '★ The DNA/RNA comparison as a table, the phosphodiester linkage, and the hydrogen-bond count per base pair. "Why is GC-rich DNA more stable?" is a standard two-mark reasoning question.',
  },
];
