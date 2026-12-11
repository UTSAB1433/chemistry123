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
    blurb: 'Solutions · Electrochemistry · Kinetics',
    hint: 'Mostly plug-in formulas. Learn the unit of the answer first — it tells you which formula to reach for.',
  },
  {
    id: 'inorganic',
    name: 'Inorganic',
    emoji: '🧲',
    blurb: 'd & f Block · Coordination Compounds',
    hint: 'Almost everything hangs off two ideas: oxidation number, and splitting of the d orbitals.',
  },
  {
    id: 'organic',
    name: 'Organic',
    emoji: '🧪',
    blurb: 'Haloalkanes · Alcohols/Phenols/Ethers · Amines · Biomolecules',
    hint: 'There is no formula to memorise — there is a reagent, a substrate, and the product it forces. Learn the pattern, then the example.',
  },
];

export const FORMULAS = [
  /* ================================================================ PHYSICAL */
  /* ---- Solutions ---- */
  {
    id: 'p-henry', cat: 'physical', group: 'Solutions', t: 'Henry\u2019s law',
    eq: 'p = K\u2095 \u00b7 x',
    why: 'Solubility of a gas in a liquid. p is the partial pressure of the gas above the solution, x is its mole fraction in the liquid, K\u2095 is Henry\u2019s constant in units of pressure.',
    theory: 'Theory to remember: Henry\'s law only holds for a gas that does NOT react with the solvent and at low pressure, where the gas stays ideal. Dissolution of a gas is exothermic, so raising the temperature DECREASES solubility (warm soda goes flat). Higher Kₕ means lower solubility — the constant is an inverse measure, the commonest inverted answer in this chapter.',
    ex: {
      q: 'K\u2095 for O\u2082 in water is 4.34 \u00d7 10\u2074 atm at 25 \u00b0C. Air is 21% O\u2082, so p(O\u2082) = 0.21 atm. Find x(O\u2082).',
      steps: ['x = p / K\u2095', 'x = 0.21 / (4.34 \u00d7 10\u2074)', 'x = 4.8 \u00d7 10\u207b\u2076'],
      a: 'x \u2248 4.8 \u00d7 10\u207b\u2076 (very dilute — gases barely dissolve)',
    },
    hook: 'Bigger K\u2095 = gas hates water. Dissolution is exothermic, so heating water drives gases OUT (that is why warm soda goes flat).',
    trapLine: TRAPS['p-henry']
  },
  {
    id: 'p-raoult', cat: 'physical', group: 'Solutions', t: 'Raoult\u2019s law (volatile pair)',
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
    trapLine: TRAPS['p-raoult']
  },
  {
    id: 'p-rlvp', cat: 'physical', group: 'Solutions', t: 'Relative lowering of vapour pressure',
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
    trapLine: TRAPS['p-rlvp']
  },
  {
    id: 'p-dtb', cat: 'physical', group: 'Solutions', t: 'Elevation of boiling point',
    eq: '\u0394T\u1d47 = i \u00b7 K\u1d47 \u00b7 m        m = moles solute / kg solvent',
    why: 'K\u1d47 is the molal elevation constant of the SOLVENT (water: 0.52 K kg mol\u207b\u00b9). i is the van\u2019t Hoff factor.',
    theory: 'Theory to remember: the constant Kᵇ belongs to the SOLVENT, so the same solute gives a different elevation in water, benzene or chloroform. An electrolyte gives i particles per formula unit, so it raises the boiling point more than the same molality of a non-electrolyte. A solution boils when its vapour pressure reaches atmospheric pressure, which is why the boiling point of water falls on a mountain — lower pressure, lower boiling point.',
    ex: {
      q: '18 g glucose (M = 180) in 1 kg water. K\u1d47 = 0.52. At what temperature does it boil?',
      steps: ['m = 18/180 = 0.1 mol kg\u207b\u00b9', 'i = 1 (glucose does not dissociate)', '\u0394T\u1d47 = 0.52 \u00d7 0.1 = 0.052 K', 'T\u1d47 = 373 + 0.052'],
      a: 'Boils at 373.052 K (100.052 \u00b0C)',
    },
    hook: 'Same molality of NaCl boils higher than glucose because i \u2248 2. More particles = bigger effect. Never forget i on an electrolyte.',
    trapLine: TRAPS['p-dtb']
  },
  {
    id: 'p-dtf', cat: 'physical', group: 'Solutions', t: 'Depression of freezing point',
    eq: '\u0394T\u1da0 = i \u00b7 K\u1da0 \u00b7 m        M\u2082 = 1000\u00b7K\u1da0\u00b7w\u2082 / (w\u2081 \u00b7 \u0394T\u1da0)',
    why: 'K\u1da0 for water is 1.86 K kg mol\u207b\u00b9. The second form goes straight from a mass of solute to its molar mass — that is the classic 3-mark question.',
    theory: 'Theory to remember: freezing point depression and boiling point elevation are the same physics — the solute lowers the chemical potential of the liquid, widening the gap to the solid (freezing falls) and closing it to the gas (boiling rises). This is why salt on roads melts ice, why antifreeze works, and why Kᶠ for water is 1.86 against Kᵇ 0.512: the FIRST colligative quantity to notice an impurity is often the freezing point, so it is the one used to find molar mass.',
    ex: {
      q: '2.5 g of an unknown solute in 100 g nitrobenzene freezes at 276.8 K; pure nitrobenzene freezes at 278.8 K. K\u1da0 = 8 K kg mol\u207b\u00b9. Find M.',
      steps: ['\u0394T\u1da0 = 278.8 \u2212 276.8 = 2.0 K', 'M = 1000 \u00d7 8 \u00d7 2.5 / (100 \u00d7 2.0)', 'M = 20000/200'],
      a: 'M = 100 g mol\u207b\u00b9',
    },
    hook: 'Roads are salted because dissolving salt lowers the freezing point of water below 0 \u00b0C, so ice stops forming.',
    trapLine: TRAPS['p-dtf']
  },
  {
    id: 'p-osmotic', cat: 'physical', group: 'Solutions', t: 'Osmotic pressure',
    eq: '\u03c0 = i \u00b7 C \u00b7 R \u00b7 T        (C in mol L\u207b\u00b9)',
    why: 'R = 0.0821 L atm K\u207b\u00b9 mol\u207b\u00b9 if you want atm; 8.314 J K\u207b\u00b9 mol\u207b\u00b9 gives Pa. Two solutions are ISOTONIC when their iC values match.',
    theory: 'Theory to remember: osmotic pressure is the largest colligative effect, which is why it is the one used for polymers and proteins whose molar mass is huge. It is measured in a membrane that passes solvent but not solute. Isotonic solutions have the same osmotic pressure, which is what \'normal saline\' means. For an electrolyte multiply by i, and for a mixture the pressures add.',
    ex: {
      q: 'Osmotic pressure of 0.01 M urea at 27 \u00b0C?',
      steps: ['T = 27 + 273 = 300 K', 'i = 1 for urea', '\u03c0 = 0.01 \u00d7 0.0821 \u00d7 300'],
      a: '\u03c0 = 0.246 atm',
    },
    hook: 'Best method for proteins and polymers because \u03c0 is measurable even when \u0394T\u1da0 is unmeasurably small. Also how IV drips are matched to blood (8.28 atm at 310 K).',
    trapLine: TRAPS['p-osmotic']
  },
  {
    id: 'p-vant', cat: 'physical', group: 'Solutions', t: 'van\u2019t Hoff factor',
    eq: 'i = observed colligative effect / normal = 1 + (n \u2212 1)\u03b1',
    why: 'n is the number of ions one formula unit gives. \u03b1 is the degree of dissociation. If the solute ASSOCIATES instead, i < 1.',
    theory: 'Theory to remember: i is a measure of dissociation (i > 1) or association (i < 1), and it can never exceed the number of ions a formula unit gives — NaCl cannot exceed 2, CaCl₂ cannot exceed 3. In a dilute solution a weak acid dissociates more, so its i rises towards 2; in a concentrated solution ion pairing pulls i back down. Association: benzoic acid in benzene gives i ≈ 0.5 because two molecules pair into a dimer.',
    ex: {
      q: '0.1 m K\u2084[Fe(CN)\u2086] in water is 60% dissociated. Find i and the expected \u0394T\u1da0 (K\u1da0 = 1.86).',
      steps: ['K\u2084[Fe(CN)\u2086] \u2192 4K\u207a + [Fe(CN)\u2086]\u2074\u207b \u21d2 n = 5', 'i = 1 + (5 \u2212 1)(0.60) = 1 + 2.4', '\u0394T\u1da0 = i\u00b7K\u1da0\u00b7m = 3.4 \u00d7 1.86 \u00d7 0.1'],
      a: 'i = 3.4 and \u0394T\u1da0 = 0.63 K',
    },
    hook: 'Benzoic acid in benzene dimerises → i = 0.5, and the measured molar mass is DOUBLE the formula mass. Association flips the sign of the anomaly.',
    trapLine: TRAPS['p-vant']
  },
  {
    id: 'p-molality', cat: 'physical', group: 'Solutions', t: 'Concentration units',
    eq: 'Molarity = n/V(L)   ·   Molality = n/kg solvent   ·   x = n\u1d62/n\u209c\u2092\u209c   ·   ppm = mg solute/kg solution',
    why: 'Molality and mole fraction are temperature-independent (they use mass). Molarity and normality use volume, which expands when warm.',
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
    trapLine: TRAPS['p-molality']
  },

  /* ---- Electrochemistry ---- */
  {
    id: 'p-emf', cat: 'physical', group: 'Electrochemistry', t: 'Standard EMF of a cell',
    eq: 'E\u00b0\u1d04\u2091\u2097\u2097 = E\u00b0(cathode) \u2212 E\u00b0(anode)',
    why: 'Both electrode potentials are quoted as REDUCTION potentials. Cathode is where reduction happens (higher E\u00b0), anode is oxidation.',
    theory: 'Theory to remember: every electrode potential is a REDUCTION potential measured against the standard hydrogen electrode, which is zero by definition. The cell with the more positive E° is the cathode; the other is forced to oxidise. Reversing the cell reverses the sign. Feasibility: a reaction runs spontaneously when the cell built from it has a POSITIVE E°cell — and no individual potential can be measured in isolation, only a difference.',
    ex: {
      q: 'Cell: Cu | Cu\u00b2\u207a(1 M) || Ag\u207a(1 M) | Ag. E\u00b0(Cu\u00b2\u207a/Cu) = +0.34 V, E\u00b0(Ag\u207a/Ag) = +0.80 V. Find E\u00b0cell and the cell reaction.',
      steps: ['Ag\u207a has the higher potential → it is reduced at the cathode', 'E\u00b0cell = 0.80 \u2212 0.34', 'Anode oxidation: Cu → Cu\u00b2\u207a + 2e\u207b'],
      a: 'E\u00b0cell = +0.46 V ; Cu + 2Ag\u207a \u2192 Cu\u00b2\u207a + 2Ag',
    },
    hook: 'Positive E\u00b0cell means \u0394G\u00b0 is negative, which means the reaction runs on its own. If E\u00b0cell comes out negative you have written the cell backwards.',
    trapLine: TRAPS['p-emf']
  },
  {
    id: 'p-nernst', cat: 'physical', group: 'Electrochemistry', t: 'Nernst equation',
    eq: 'E = E\u00b0 \u2212 (0.0591/n) log Q        at 298 K',
    why: 'n = electrons transferred. Q = [products]/[reactants] with each raised to its coefficient; pure solids and liquids are 1. If you are given a temperature other than 298 K, use 2.303RT/nF instead of 0.0591/n.',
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
    id: 'p-dg', cat: 'physical', group: 'Electrochemistry', t: 'Gibbs energy from EMF',
    eq: '\u0394G\u00b0 = \u2212nFE\u00b0\u1d04\u2091\u2097\u2097        and        \u0394G = \u2212nFE',
    why: 'F = 96500 C mol\u207b\u00b9. This is the bridge between thermodynamics and electricity — the whole reason electrochemistry is examinable.',
    theory: 'Theory to remember: ΔG° = −nFE° is the bridge between thermodynamics and electricity — the cell voltage IS a free-energy meter. A positive E°cell means a negative ΔG° means a spontaneous reaction; the signs are always opposite, which is a free check. ΔG° measures standard conditions only; once the cell runs and concentrations move, use ΔG = −nFE with the actual E, and the cell dies when E reaches 0.',
    ex: {
      q: 'E\u00b0cell = +1.20 V, n = 2. Find \u0394G\u00b0.',
      steps: ['\u0394G\u00b0 = \u2212nFE\u00b0', '\u0394G\u00b0 = \u22122 \u00d7 96500 \u00d7 1.20'],
      a: '\u0394G\u00b0 = \u2212231 600 J = \u2212231.6 kJ mol\u207b\u00b9 (spontaneous)',
    },
    hook: 'Maximum work a cell can do = \u2212\u0394G = nFE. That is why a 1.1 V cell cannot do infinite work.',
    trapLine: TRAPS['p-dg']
  },
  {
    id: 'p-kc', cat: 'physical', group: 'Electrochemistry', t: 'Equilibrium constant from EMF',
    eq: 'log K\u1d04 = nE\u00b0\u1d04\u2091\u2097\u2097 / 0.0591',
    why: 'At equilibrium E = 0 and Q = K\u1d04. Substituting into the Nernst equation gives this directly. At 298 K only.',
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
    id: 'p-faraday1', cat: 'physical', group: 'Electrochemistry', t: 'Faraday\u2019s first law of electrolysis',
    eq: 'W = (GMM / nF) \u00b7 I \u00b7 t = Z \u00b7 I \u00b7 t',
    why: 'W = mass deposited (g). GMM = gram molar mass, n = electrons per ion, F = 96500 C, I in ampere, t in second. Z = electrochemical equivalent.',
    theory: 'Theory to remember: one mole of electrons is 96,500 C, so the same charge deposits one equivalent of any metal — that is why the equivalent mass M/n is the quantity that counts, not the molar mass directly. Time must be in SECONDS and current in AMPERES before multiplying. The mass deposited never depends on the size of the electrode, only on the charge that passed. The ranking rule: the same charge deposits a mass proportional to the EQUIVALENT mass M/n, so Ag (108/1 = 108) > Cu (63.5/2 = 31.75) > H₂ (2/2 = 1). Order by equivalent mass, never by molar mass.',
    ex: {
      q: 'Current of 0.3 A passed for 45 minutes through CuSO\u2084. Mass of Cu deposited? (Cu = 63.5)',
      steps: ['t = 45 \u00d7 60 = 2700 s', 'Q = 0.3 \u00d7 2700 = 810 C', 'Cu\u00b2\u207a + 2e\u207b \u2192 Cu, so n = 2', 'moles Cu = Q/(nF) = 810/(2 \u00d7 96500) = 4.20 \u00d7 10\u207b\u00b3', 'W = 4.20 \u00d7 10\u207b\u00b3 \u00d7 63.5'],
      a: 'W = 0.266 g of copper',
    },
    hook: 'One mole of electrons (1 F = 96500 C) deposits one mole of Ag, but only HALF a mole of Cu, because Cu needs 2 electrons. Charge is fixed; mass depends on n.',
    trapLine: TRAPS['p-faraday1']
  },
  {
    id: 'p-faraday2', cat: 'physical', group: 'Electrochemistry', t: 'Faraday\u2019s second law',
    eq: 'W\u2081 / W\u2082 = E\u2081 / E\u2082        (E = equivalent mass = GMM/n)',
    why: 'Cells in SERIES carry identical charge. So the masses deposited are in the ratio of their equivalent masses.',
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
    trapLine: TRAPS['p-faraday2']
  },
  {
    id: 'p-gas', cat: 'physical', group: 'Electrochemistry', t: 'Volume of gas liberated',
    eq: 'moles of gas = Q / (nF)   then   V = moles \u00d7 22.4 L at STP',
    why: 'For H\u2082, 2H\u207a + 2e\u207b \u2192 H\u2082 so n = 2. For O\u2082, 2H\u2082O \u2192 O\u2082 + 4H\u207a + 4e\u207b so n = 4.',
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
    id: 'p-cond', cat: 'physical', group: 'Electrochemistry', t: 'Resistance, conductivity and cell constant',
    eq: 'R = \u03c1l/A   ·   G = 1/R   ·   \u03ba = G \u00d7 (l/A)   ·   cell constant = l/A = \u03baR',
    why: '\u03c1 (\u03a9 cm) is resistivity of the SOLUTION, \u03ba (S cm\u207b\u00b9) is conductivity. The cell constant depends only on the geometry of the cell, so one measurement calibrates it forever.',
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
    trapLine: TRAPS['p-cond']
  },
  {
    id: 'p-lambda', cat: 'physical', group: 'Electrochemistry', t: 'Molar and equivalent conductivity',
    eq: '\u039bm = 1000\u03ba / M        \u039beq = 1000\u03ba / N',
    why: 'M in mol L\u207b\u00b9, N in eq L\u207b\u00b9. Both increase on dilution because the ions stop getting in each other\u2019s way, even though \u03ba itself falls.',
    theory: 'Theory to remember: molar conductivity always increases on dilution, for strong and weak electrolytes alike. For a strong electrolyte the rise is slight and linear (Kohlrausch: Λm = Λ°m − A√C); for a weak electrolyte it is steep, because dilution increases the degree of dissociation. The 1000 is a cm³ → L conversion — leaving it out gives an answer 1000× wrong. Units: κ in S cm⁻¹ and M in mol L⁻¹ give S cm² mol⁻¹.',
    ex: {
      q: 'Resistivity of a 0.8 M solution is 5 \u00d7 10\u207b\u00b3 \u03a9 cm. Find \u039bm.',
      steps: ['\u03ba = 1/\u03c1 = 1/(5\u00d710\u207b\u00b3) = 200 S cm\u207b\u00b9', '\u039bm = 1000 \u00d7 200 / 0.8'],
      a: '\u039bm = 2.5 \u00d7 10\u2075 S cm\u00b2 mol\u207b\u00b9',
    },
    hook: '\u03ba falls with dilution, \u039bm rises with dilution. Two different questions — read which one is asked.',
    trapLine: TRAPS['p-lambda']
  },
  {
    id: 'p-kohlrausch', cat: 'physical', group: 'Electrochemistry', t: 'Kohlrausch\u2019s law',
    eq: '\u039b\u00b0m = \u03bd\u208a\u03bb\u00b0\u208a + \u03bd\u208b\u03bb\u00b0\u208b',
    why: 'At infinite dilution each ion migrates independently and contributes a fixed amount. This is the ONLY way to get \u039b\u00b0m for a weak electrolyte, because its graph never reaches zero concentration.',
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
    trapLine: TRAPS['p-kohlrausch']
  },
  {
    id: 'p-alpha', cat: 'physical', group: 'Electrochemistry', t: 'Degree of dissociation and K\u2090',
    eq: '\u03b1 = \u039bm / \u039b\u00b0m        K\u2090 = C\u03b1\u00b2 / (1 \u2212 \u03b1)',
    why: 'The second is Ostwald\u2019s dilution law. \u03b1 is small for weak electrolytes, so 1 \u2212 \u03b1 \u2248 1 and K\u2090 \u2248 C\u03b1\u00b2.',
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
    id: 'p-rate', cat: 'physical', group: 'Kinetics', t: 'Rate of reaction (unique rate)',
    eq: 'rate = \u2212(1/a)\u0394[A]/\u0394t = \u2212(1/b)\u0394[B]/\u0394t = +(1/c)\u0394[C]/\u0394t',
    why: 'Divide each species\u2019 rate by its stoichiometric coefficient. Otherwise one reaction would have several different "rates".',
    theory: 'Theory to remember: the rate of reaction is a single number for the whole equation; the rates at which individual species appear or disappear differ by their stoichiometric coefficients. Convert to concentrations in mol L⁻¹ and time in seconds before dividing — a rate quoted per minute is 60× the rate per second. A rate of disappearance is reported as a POSITIVE number: the sign is already carried by the words \'falls by\'.',
    ex: {
      q: 'For 3Br\u2082 + 6OH\u207b \u2192 5Br\u207b + BrO\u2083\u207b + 3H\u2082O, \u2212\u0394[Br\u2082]/\u0394t = 0.06 M s\u207b\u00b9. Find the rate of formation of Br\u207b.',
      steps: ['rate = (1/3)(0.06) = 0.02 M s\u207b\u00b9', 'd[Br\u207b]/dt = 5 \u00d7 rate', '= 5 \u00d7 0.02'],
      a: '0.10 M s\u207b\u00b9',
    },
    hook: 'The minus sign is only there to make the rate positive for a disappearing reactant.',
    trapLine: TRAPS['p-rate']
  },
  {
    id: 'p-order', cat: 'physical', group: 'Kinetics', t: 'Rate law, order and units of k',
    eq: 'rate = k[A]\u207f[B]\u1d50   ·   overall order = n + m   ·   units of k = mol\u00b9\u207b\u207f L\u207f\u207b\u00b9 s\u207b\u00b9',
    why: 'Order is EXPERIMENTAL — never read it off the balanced equation unless the step is elementary. Molecularity is the theoretical count of colliding species in one elementary step (always a whole number \u2265 1).',
    theory: 'Theory to remember: order is EXPERIMENTAL, never read off the equation — a reaction can be second order in a species whose coefficient is 1. Units of k are the fingerprint of the order: s⁻¹ is first order, mol L⁻¹ s⁻¹ is zero order, L mol⁻¹ s⁻¹ is second order, because k = rate / (concentration)ⁿ must come out in the right units. The half-life of a first-order reaction does not depend on concentration; for zero order it halves as the concentration halves.',
    ex: {
      q: 'Doubling [A] doubles the rate; changing [B] does nothing. What is the rate law and the units of k?',
      steps: ['Order in A = 1 (rate \u221d [A])', 'Order in B = 0', 'Overall order 1 \u21d2 units of k = s\u207b\u00b9'],
      a: 'rate = k[A], k in s\u207b\u00b9',
    },
    hook: 'Order can be 0, fractional or even negative. Molecularity cannot. If a question says "elementary reaction", only then does order = molecularity.',
    trapLine: TRAPS['p-order']
  },
  {
    id: 'p-zero', cat: 'physical', group: 'Kinetics', t: 'Zero-order integrated rate law',
    eq: '[A] = [A]\u2080 \u2212 kt        t\u00bd = [A]\u2080 / 2k',
    why: 'Concentration falls linearly with time (slope \u2212k). Half-life is proportional to the starting concentration, and the reaction finishes in a FINITE time.',
    theory: 'Theory to remember: zero order means the rate does not depend on concentration at all — it is set by the surface or the light, so the concentration falls in a straight line and can reach exactly zero. A zero-order reaction FINISHES; a first-order one never quite does, because the rate slows as the reactant dwindles. t½ = [A]₀/2k means the half-life gets shorter as the reaction proceeds — the opposite of first order.',
    ex: {
      q: 'k = 2.0 \u00d7 10\u207b\u00b2 mol L\u207b\u00b9 s\u207b\u00b9, [A]\u2080 = 0.10 M. When is it complete?',
      steps: ['Complete means [A] = 0', 't = [A]\u2080/k = 0.10/0.02'],
      a: 't = 5 s',
    },
    hook: 'Zero order happens on a saturated catalyst surface or in a photochemical reaction — the rate stops depending on concentration because something else is the bottleneck.',
    trapLine: TRAPS['p-zero']
  },
  {
    id: 'p-first', cat: 'physical', group: 'Kinetics', t: 'First-order integrated rate law',
    eq: 'kt = 2.303 log([A]\u2080/[A])        t\u00bd = 0.693/k',
    why: 'log here is base 10. Half-life is INDEPENDENT of starting concentration — that is the fingerprint of first order. Every half-life removes half of whatever is left, so the reaction never quite finishes.',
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
    id: 'p-arrhenius', cat: 'physical', group: 'Kinetics', t: 'Arrhenius equation',
    eq: 'k = A e^(\u2212Ea/RT)        log k = log A \u2212 Ea / (2.303RT)',
    why: 'A is the frequency/pre-exponential factor, Ea the activation energy. A plot of log k against 1/T gives a straight line with slope \u2212Ea/2.303R and intercept log A.',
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
    id: 'p-twoT', cat: 'physical', group: 'Kinetics', t: 'Rate constants at two temperatures',
    eq: 'log(k\u2082/k\u2081) = (Ea / 2.303R) \u00d7 (T\u2082 \u2212 T\u2081)/(T\u2081T\u2082)',
    why: 'Eliminate A by subtracting the Arrhenius equation at two temperatures. Ea is in J mol\u207b\u00b9 here — convert from kJ before substituting.',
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
    trapLine: TRAPS['p-twoT']
  },
  {
    id: 'p-pseudo', cat: 'physical', group: 'Kinetics', t: 'Pseudo-first-order reactions',
    eq: 'rate = k\u2032[A][B]  \u2192  rate = k[A]  when [B] is in huge excess',
    why: 'Molecularity is 2 but order measures as 1, because the concentration of the excess reagent barely changes so it is absorbed into the rate constant.',
    theory: 'Theory to remember: a pseudo-first-order reaction IS second order in truth — one reactant is in such huge excess that its concentration barely changes, so it behaves as constant and moves into k′. This is why the order depends on which reactant you watch, and why the rate constant k obtained this way is the true k divided by the excess concentration. Hydrolysis in water is the standard example.',
    ex: {
      q: 'Hydrolysis of ethyl acetate: CH\u2083COOC\u2082H\u2085 + H\u2082O(excess) \u2192 CH\u2083COOH + C\u2082H\u2085OH. What is the observed order?',
      steps: ['[H\u2082O] is essentially constant', 'rate = k\u2032[ester][H\u2082O] = k[ester]', 'Observed order = 1'],
      a: 'Pseudo first order; k = k\u2032[H\u2082O]',
    },
    hook: 'Also inversion of cane sugar (excess water) and acidic hydrolysis of starch. If the question says "excess", suspect pseudo-first-order.',
    trapLine: TRAPS['p-pseudo']
  },

  /* ================================================================ INORGANIC */
  {
    id: 'i-oxstate', cat: 'inorganic', group: 'Basics', t: 'Oxidation number — the six rules',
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
    id: 'i-ean', cat: 'inorganic', group: 'Coordination', t: 'Effective Atomic Number (EAN)',
    eq: 'EAN = Z \u2212 (oxidation state) + 2 \u00d7 (coordination number)',
    why: 'Electrons on the metal after losing its oxidation-state electrons, plus 2 donated by every ligand donor atom (each ligand pair contributes 2).',
    theory: 'Theory to remember: EAN counts the electrons on the metal, not the electrons it contributed. Each ligand pair donates two. The rule (18 electrons) explains why stable complexes have a particular coordination number and why metal carbonyls form the way they do. It is a useful bookkeeping check, not a hard law — many stable complexes, especially the 3d ones, do not obey it.',
    ex: {
      q: 'Find the EAN of Fe in [Fe(CN)\u2086]\u2074\u207b.',
      steps: ['Z(Fe) = 26, oxidation state = +2', 'Electrons on Fe\u00b2\u207a = 26 \u2212 2 = 24', '6 CN\u207b ligands donate 12 e\u207b', 'EAN = 24 + 12'],
      a: 'EAN = 36, the krypton configuration (Sidgwick\u2019s rule satisfied)',
    },
    hook: 'Stable complexes usually hit 36 (Kr) or 54 (Xe). If EAN is not a noble-gas number, the complex is less stable.',
    trapLine: TRAPS['i-ean']
  },
  {
    id: 'i-mu', cat: 'inorganic', group: 'Coordination', t: 'Spin-only magnetic moment',
    eq: '\u00b5 = \u221an(n + 2)  \u00b5B',
    why: 'n = number of unpaired electrons. Count electrons, fill the d orbitals using the high-spin or low-spin rule, then count what is left unpaired.',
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
    trapLine: TRAPS['i-mu']
  },
  {
    id: 'i-cfse', cat: 'inorganic', group: 'Coordination', t: 'Crystal field splitting and CFSE',
    eq: '\u0394\u2080 = 10 Dq        CFSE = [\u22120.4 \u00d7 n(t\u2082g) + 0.6 \u00d7 n(e\u2089)] \u0394\u2080',
    why: 'In an octahedral field the five d orbitals split into a lower t\u2082g set (3 orbitals, each stabilised by 0.4\u0394\u2080) and an upper e\u2089 set (2 orbitals, each destabilised by 0.6\u0394\u2080).',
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
    id: 'i-complex-charge', cat: 'inorganic', group: 'Coordination', t: 'Charge and naming of a complex',
    eq: 'charge on complex = x(metal) + \u03a3(ligand charges)',
    why: 'Common ligand charges: Cl\u207b, Br\u207b, I\u207b, CN\u207b, OH\u207b, NO\u2082\u207b, SCN\u207b = \u22121 · CO\u2083\u00b2\u207b, SO\u2084\u00b2\u207b, C\u2082O\u2084\u00b2\u207b = \u22122 · NH\u2083, H\u2082O, CO, en, NO = neutral. Coordination number = sum of denticities.',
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
    trapLine: TRAPS['i-complex-charge']
  },
  {
    id: 'i-kmno4', cat: 'inorganic', group: 'Redox reagents', t: 'KMnO\u2084 — how many electrons?',
    eq: 'acidic: MnO\u2084\u207b + 8H\u207a + 5e\u207b \u2192 Mn\u00b2\u207a + 4H\u2082O  (5e\u207b)\nneutral: MnO\u2084\u207b + 2H\u2082O + 3e\u207b \u2192 MnO\u2082 + 4OH\u207b  (3e\u207b)\nalkaline: MnO\u2084\u207b + e\u207b \u2192 MnO\u2084\u00b2\u207b  (1e\u207b)',
    why: 'Mn goes from +7 down to +2, +4 or +6 depending on the medium. The number of electrons decides the equivalent mass: E = M/5, M/3 or M/1.',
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
    id: 'i-k2cr2o7', cat: 'inorganic', group: 'Redox reagents', t: 'K\u2082Cr\u2082O\u2087 in acid',
    eq: 'Cr\u2082O\u2087\u00b2\u207b + 14H\u207a + 6e\u207b \u2192 2Cr\u00b3\u207a + 7H\u2082O  (6e\u207b total, 3 per Cr)',
    why: 'Cr goes +6 \u2192 +3. Orange dichromate becomes green Cr\u00b3\u207a. In base the equilibrium flips to yellow chromate: Cr\u2082O\u2087\u00b2\u207b + 2OH\u207b \u21cc 2CrO\u2084\u00b2\u207b + H\u2082O.',
    theory: 'Theory to remember: in acid one dichromate takes SIX electrons, three per chromium, because both Cr go from +6 to +3. In alkali it only goes to chromate without a change in oxidation state, so it is not acting as an oxidant there. Dichromate is a stronger oxidant in acid, and it can be titrated only with an internal indicator, because its own colour change is not sharp enough. The ranking rule: oxidising strength in acid falls MnO₄⁻ (1.51 V) > Cr₂O₇²⁻ (1.33 V) > Fe³⁺ (0.77 V); the more positive the E°, the stronger the oxidant. That order is why permanganate can oxidise what dichromate cannot.',
    ex: {
      q: 'Equivalent mass of K\u2082Cr\u2082O\u2087 in acid medium? (M = 294)',
      steps: ['Total 6 electrons accepted per formula unit', 'E = M/6', '= 294/6'],
      a: 'E = 49',
    },
    hook: 'Dichromate is preferred over permanganate in titrations because it does not oxidise chloride and MnO\u2084\u207b does.',
    trapLine: TRAPS['i-k2cr2o7']
  },
  {
    id: 'i-spin-config', cat: 'inorganic', group: 'd & f Block', t: 'Measuring \u0394\u2080 from colour',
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
    trapLine: TRAPS['i-spin-config']
  },
  {
    id: 'i-lanth', cat: 'inorganic', group: 'd & f Block', t: 'Lanthanoid contraction',
    eq: 'radii: La > Ce > Pr > Nd > \u2026 > Lu  (gradual decrease)',
    why: 'Across the 4f series the nuclear charge grows but the 4f electrons shield very poorly, so the outer electrons are pulled in more than expected. Total contraction is about 15 pm.',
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
    id: 'o-sn', cat: 'organic', group: 'Haloalkanes', t: 'SN1 and SN2 — which one wins?',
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
    id: 'o-markov', cat: 'organic', group: 'Haloalkanes', t: 'Markovnikov and anti-Markovnikov addition',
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
    id: 'o-finkelstein', cat: 'organic', group: 'Haloalkanes', t: 'Finkelstein and Swarts reactions',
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
    id: 'o-grignard', cat: 'organic', group: 'Haloalkanes', t: 'Grignard reagent — the universal C–C builder',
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
    id: 'o-wurtz', cat: 'organic', group: 'Haloalkanes', t: 'Wurtz and Wurtz–Fittig coupling',
    eq: '2R\u2013X + 2Na (dry ether) \u2192 R\u2013R + 2NaX\nAr\u2013X + R\u2013X + 2Na \u2192 Ar\u2013R + 2NaX',
    why: 'Two alkyl radicals join at the carbon that carried the halogen. Only useful when both halves are the same (symmetrical) and both halides are primary — otherwise you get a mixture.',
    theory: 'Theory to remember: Wurtz makes a symmetric alkane only. With two different halides you get a mixture of three products, which is why it is useless for unsymmetrical alkanes — use Corey-House for those. It needs primary halides and dry ether; tertiary halides are too crowded for the coupling step and eliminate to an alkene instead. Aryls couple only in Wurtz–Fittig, with an alkyl halide present. The ranking rule: Wurtz works on primary halides and fails on tertiary ones, so the order is primary > secondary > tertiary. Within the halides, the iodide reacts fastest because I⁻ is the best leaving group, then bromide, then chloride.',
    ex: {
      q: '2-bromopropane + Na/dry ether \u2192 ?',
      steps: ['Couple at the carbon bearing Br', '2 (CH\u2083)\u2082CHBr + 2Na \u2192 (CH\u2083)\u2082CH\u2013CH(CH\u2083)\u2082 + 2NaBr'],
      a: '2,3-dimethylbutane',
    },
    hook: 'Wurtz on a tertiary halide mostly eliminates instead. For an unsymmetrical product you should think Grignard or Corey–House, not Wurtz.',
    trapLine: TRAPS['o-wurtz']
  },
  {
    id: 'o-iodoform', cat: 'organic', group: 'Haloalkanes', t: 'Iodoform (haloform) test',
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
    id: 'o-chloroform', cat: 'organic', group: 'Haloalkanes', t: 'Chloroform — why the dark bottle and the ethanol',
    eq: '2CHCl\u2083 + O\u2082 (light) \u2192 2COCl\u2082 + 2HCl\nCOCl\u2082 + 2C\u2082H\u2085OH \u2192 (C\u2082H\u2085O)\u2082CO + 2HCl',
    why: 'Sunlight and air oxidise chloroform to phosgene (COCl\u2082), which is extremely poisonous. Ethanol is added as a negative catalyst that converts any phosgene into harmless diethyl carbonate.',
    theory: 'Theory to remember: chloroform slowly oxidises in air and light to phosgene, COCl₂, which is poisonous — hence the dark bottle and the 2 % ethanol it is kept in, because ethanol converts any phosgene back. Chloroform itself is not the poison; the phosgene is, and that distinction is the examinable point. The observation to remember: chloroform kept in a dark bottle with 2 % ethanol is protected from the light and from phosgene — a sweet, choking smell in old chloroform is the warning sign that phosgene has formed.',
    ex: {
      q: 'Why is chloroform stored in a dark, filled, stoppered bottle with 1% ethanol?',
      steps: ['Dark bottle and full neck exclude light and air', 'Ethanol destroys any phosgene that does form', 'Reaction: COCl\u2082 + 2C\u2082H\u2085OH \u2192 (C\u2082H\u2085O)\u2082CO + 2HCl'],
      a: 'To prevent and neutralise phosgene formation',
    },
    hook: 'Also test for genuine chloroform: pure CHCl\u2083 does not give AgCl with AgNO\u2083, because the Cl is covalently bound. Free HCl (from decomposition) does.',
    trapLine: TRAPS['o-chloroform']
  },
  {
    id: 'o-lucas', cat: 'organic', group: 'Alcohols', t: 'Lucas test',
    eq: 'R\u2013OH + HCl (anhydrous ZnCl\u2082) \u2192 R\u2013Cl + H\u2082O',
    why: 'The reagent distinguishes alcohol classes by how fast the alkyl chloride (which is insoluble, so the mixture turns cloudy) forms. It works through a carbocation, so the order follows cation stability.',
    theory: 'Theory to remember: the Lucas reagent (anhydrous ZnCl₂ in conc. HCl) replaces OH with Cl by an SN1 route, so the rate reports the stability of the carbocation: tertiary reacts INSTANTLY (the solution turns cloudy at once), secondary in about five minutes, primary only on heating or not at all. Benzyl and allyl behave like tertiary because their cations are resonance-stabilised. The cloudiness is the insoluble alkyl chloride separating. The ranking rule: the Lucas test reports carbocation stability, so the order is 3° (instant) > 2° (about five minutes) > 1° (no reaction or only on heating). Benzyl and allyl rank with tertiary because their cations are resonance-stabilised.',
    ex: {
      q: 'Predict the observations for ethanol, propan-2-ol and 2-methylpropan-2-ol with Lucas reagent.',
      steps: ['2-methylpropan-2-ol is 3\u00b0 \u21d2 turbidity immediately, at room temperature', 'Propan-2-ol is 2\u00b0 \u21d2 turbidity within about 5 minutes', 'Ethanol is 1\u00b0 \u21d2 no turbidity unless heated'],
      a: 'Immediate / ~5 min / only on heating — that is the 3\u00b0, 2\u00b0, 1\u00b0 order',
    },
    hook: 'Lucas tells you the CLASS of alcohol. Victor Meyer tells you too but uses colour (red for 1\u00b0, blue for 2\u00b0, colourless for 3\u00b0). Do not mix the two colours up.',
    trapLine: TRAPS['o-lucas']
  },
  {
    id: 'o-dehydration', cat: 'organic', group: 'Alcohols', t: 'Dehydration of alcohols',
    eq: 'R\u2013CH\u2082\u2013CH\u2082OH  (conc. H\u2082SO\u2084, 443 K)  \u2192 R\u2013CH=CH\u2082 + H\u2082O',
    why: 'Proceeds through a carbocation (E1), so ease follows 3\u00b0 > 2\u00b0 > 1\u00b0. With excess acid and higher temperature you can also get ethers instead of alkenes.',
    theory: 'Theory to remember: an alcohol dehydrates by E1 through a carbocation, so the ease follows 3° > 2° > 1°. The alkene formed is the one with the MORE highly substituted double bond (Zaitsev), so butan-2-ol gives but-2-ene as the major product, not but-1-ene — and the trans isomer predominates on steric grounds. Conc. H₂SO₄ or H₃PO₄ at 443 K gives the alkene; at 413 K the same reagents give the ETHER instead. The ranking rule: ease of dehydration follows carbocation stability, 3° > 2° > 1°, and the alkene that forms is the MORE substituted one (Zaitsev) — so butan-2-ol gives but-2-ene as the major product, not but-1-ene.',
    ex: {
      q: 'Ethanol at 413 K vs 443 K with conc. H\u2082SO\u2084.',
      steps: ['413 K: C\u2082H\u2085OH + HO\u2013C\u2082H\u2085 \u2192 C\u2082H\u2085OC\u2082H\u2085 (diethyl ether, substitution)', '443 K: C\u2082H\u2085OH \u2192 C\u2082H\u2084 + H\u2082O (ethene, elimination)'],
      a: '413 K gives diethyl ether, 443 K gives ethene',
    },
    hook: 'Temperature is the switch between substitution and elimination. Quote the temperature in the answer or you lose the mark.',
    trapLine: TRAPS['o-dehydration']
  },
  {
    id: 'o-oxidation', cat: 'organic', group: 'Alcohols', t: 'Oxidation of alcohols',
    eq: '1\u00b0 \u2192 aldehyde \u2192 carboxylic acid\n2\u00b0 \u2192 ketone (stops there)\n3\u00b0 \u2192 no oxidation without breaking C\u2013C',
    why: 'PCC (pyridinium chlorochromate) stops at the aldehyde; hot acidified KMnO\u2084 or K\u2082Cr\u2082O\u2087 goes all the way to the acid. A ketone has no H on the carbonyl carbon, so it resists further oxidation.',
    theory: 'Theory to remember: the oxidation product depends on the CLASS of the alcohol and the strength of the reagent. Primary → aldehyde with acidified dichromate distilled as it forms, and further to the acid if it stays in the pot; secondary → ketone; tertiary → NO reaction, because there is no hydrogen on the carbon bearing OH. A benzylic alcohol oxidises regardless of class, and hot alkaline KMnO₄ is strong enough to take a side chain all the way to the carboxylic acid. The ranking rule: ease of oxidation is 1° > 2° > 3° (tertiary does not oxidise at all, since there is no hydrogen on the carbinol carbon), and a benzylic alcohol oxidises most easily of all because the aromatic ring stabilises the intermediate.',
    ex: {
      q: 'Propan-1-ol with (a) PCC (b) hot acidified K\u2082Cr\u2082O\u2087. And propan-2-ol with acidified K\u2082Cr\u2082O\u2087.',
      steps: ['(a) PCC: CH\u2083CH\u2082CH\u2082OH \u2192 CH\u2083CH\u2082CHO (propanal)', '(b) K\u2082Cr\u2082O\u2087: \u2192 CH\u2083CH\u2082COOH (propanoic acid)', 'Propan-2-ol: \u2192 CH\u2083COCH\u2083 (propanone), no further reaction'],
      a: 'Propanal; propanoic acid; propanone',
    },
    hook: 'The colour change is the visible evidence: orange dichromate \u2192 green Cr\u00b3\u207a. That is how a breathalyser detects ethanol.',
    trapLine: TRAPS['o-oxidation']
  },
  {
    id: 'o-reimer', cat: 'organic', group: 'Phenols', t: 'Reimer–Tiemann reaction',
    eq: 'C\u2086H\u2085OH + CHCl\u2083 + 3NaOH (340 K) \u2192 o-HOC\u2086H\u2084CHO + 3NaCl + 2H\u2082O',
    why: 'NaOH turns chloroform into dichlorocarbene (:\u00b7CCl\u2082), a strong electrophile, which attacks the very reactive phenoxide ring — almost always at the ORTHO position.',
    theory: 'Theory to remember: the Reimer–Tiemann puts a –CHO group on the ring of a PHENOL only, because the reaction needs the phenoxide ion that formulates the nucleophilic attack. The –OH group is a strong activating group and directs ortho or para; the –COOH side chain on the ring is not attacked, and an anisole (methyl ether) does not give the reaction at all.',
    ex: {
      q: 'What is the major product of phenol + CHCl\u2083 + NaOH, and why ortho rather than para?',
      steps: ['Phenoxide is strongly ring-activated, ortho/para directing', 'The bulky dichlorocarbene attacks ortho where there is less crowding', 'Product: 2-hydroxybenzaldehyde'],
      a: 'Salicylaldehyde (o-hydroxybenzaldehyde) as major product',
    },
    hook: 'Salicylaldehyde smells of almonds. Compare with Kolbe: same starting material, CO\u2082 instead of CHCl\u2083, salicylic acid instead of salicylaldehyde.',
    trapLine: TRAPS['o-reimer']
  },
  {
    id: 'o-kolbe', cat: 'organic', group: 'Phenols', t: 'Kolbe\u2019s reaction',
    eq: 'C\u2086H\u2085ONa + CO\u2082  (400 K, 4–7 atm)  \u2192 sodium salicylate \u2192 (H\u207a) salicylic acid',
    why: 'The phenoxide ion is a nucleophile; CO\u2082 is the electrophile. Carboxylation goes ortho to the \u2013OH.',
    theory: 'Theory to remember: Kolbe\'s reaction carboxylates the phenoxide at the position the –O⁻ directs, and it is a carboxylation, not a formylation — the carbon count of the side chain is one after the reaction. It needs the sodium salt and CO₂ under pressure, so it fails on amines and on benzene itself.',
    ex: {
      q: 'Phenol \u2192 salicylic acid \u2192 aspirin. Write the steps.',
      steps: ['1. NaOH \u2192 sodium phenoxide', '2. CO\u2082 at 400 K, 4\u20137 atm \u2192 sodium salicylate', '3. H\u207a \u2192 salicylic acid (2-hydroxybenzoic acid)', '4. Acetylation with acetic anhydride \u2192 aspirin'],
      a: 'Salicylic acid, then aspirin (acetylsalicylic acid)',
    },
    hook: 'Salicylic acid is the link between phenol chemistry and the painkiller on your shelf. Boards love that connection.',
    trapLine: TRAPS['o-kolbe']
  },
  {
    id: 'o-williamson', cat: 'organic', group: 'Ethers', t: 'Williamson ether synthesis',
    eq: 'R\u2013ONa + R\u2032\u2013X \u2192 R\u2013O\u2013R\u2032 + NaX',
    why: 'A pure SN2: alkoxide attacks the halide carbon. So use a PRIMARY halide — a tertiary halide would just eliminate to an alkene.',
    theory: 'Theory to remember: Williamson is an SN2, so the HALIDE must be the less substituted partner and the alkoxide the more substituted — a tertiary halide will eliminate instead of coupling. To make an unsymmetrical ether, choose the pair deliberately, not the one that writes most neatly. Phenol works only with an alkyl halide and base. This is also the opposite of the ether-cleavage direction, and confusing the two is the standard error.',
    ex: {
      q: 'Prepare (a) ethoxyethane from ethanol (b) anisole from phenol.',
      steps: ['(a) C\u2082H\u2085OH + Na \u2192 C\u2082H\u2085ONa ; then + C\u2082H\u2085Br \u2192 C\u2082H\u2085OC\u2082H\u2085', '(b) C\u2086H\u2085ONa + CH\u2083I \u2192 C\u2086H\u2085OCH\u2083 (anisole)'],
      a: 'Diethyl ether and anisole',
    },
    hook: 'If the halide is tertiary, elimination beats substitution and you get an alkene instead of an ether. That is the one mark people drop.',
    trapLine: TRAPS['o-williamson']
  },
  {
    id: 'o-ether-cleav', cat: 'organic', group: 'Ethers', t: 'Cleavage of ethers by HI',
    eq: 'R\u2013O\u2013R\u2032 + HI \u2192 R\u2013OH + R\u2032\u2013I   (excess HI, hot: 2R\u2032I + H\u2082O)',
    why: 'I\u207b attacks the SMALLER, less hindered carbon. The C(aryl)\u2013O bond is too strong to break, so with anisole the methyl always goes.',
    theory: 'Theory to remember: HI cleaves an ether by first attacking the less hindered carbon through SN2, then protonating and cleaving the other side. One equivalent gives an alcohol and an alkyl iodide; excess hot HI converts BOTH sides to alkyl iodides, which is why the temperature and the amount of HI decide the product. The order of attack is the test of whether the two groups differ in size. The ranking rule: HI attacks the LESS hindered carbon first by SN2, so the order of cleavage is methyl > primary > secondary > tertiary, and a tertiary side leaves as an alcohol rather than an iodide (a tertiary carbon would rather form a cation).',
    ex: {
      q: 'Anisole + HI \u2192 ?',
      steps: ['C\u2086H\u2085\u2013O\u2013CH\u2083 : the aryl C\u2013O bond has partial double-bond character', 'So I\u207b attacks the CH\u2083 group instead', 'C\u2086H\u2085OH + CH\u2083I'],
      a: 'Phenol + methyl iodide (never iodobenzene + methanol)',
    },
    hook: 'That single fact — "aryl C–O does not break" — is a 5-mark question on its own. It is the same reason chlorobenzene will not undergo SN2.',
    trapLine: TRAPS['o-ether-cleav']
  },
  {
    id: 'o-acidity', cat: 'organic', group: 'Phenols', t: 'Acidity ladder for phenols and alcohols',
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
    id: 'o-phenol-br2', cat: 'organic', group: 'Phenols', t: 'Bromination of phenol vs benzene',
    eq: 'phenol + 3Br\u2082(aq) \u2192 2,4,6-tribromophenol\u2193 + 3HBr   (room temp, no catalyst)',
    why: 'The \u2013OH group activates the ring so strongly that no Lewis acid is needed and all three positions substitute at once, giving a WHITE precipitate.',
    theory: 'Theory to remember: phenol needs no catalyst for bromination, because its ring is activated by the –OH oxygen lone pair donating electron density into the ring; benzene needs Br₂ with FeBr₃ or no reaction occurs. The result is the 2,4,6-tribromo product and a copious white precipitate, which is the test. Phenol also gives a violet colour with neutral FeCl₃ — the standard identification. The observation to remember: bromine water is decolourised and a white precipitate of 2,4,6-tribromophenol forms — that precipitate is the identification test, and the position of the bromines (2, 4, 6) is why the –OH must be a strongly ortho/para-directing group.',
    ex: {
      q: 'How do you distinguish phenol from benzene with bromine?',
      steps: ['Phenol + bromine water \u2192 white precipitate of 2,4,6-tribromophenol immediately', 'Benzene needs Br\u2082 with FeBr\u2083 and gives only monobromobenzene, no precipitate'],
      a: 'White precipitate = phenol',
    },
    hook: 'Aniline does the same thing (white ppt of 2,4,6-tribromoaniline). Both are examples of "activation beats the need for a catalyst".',
    trapLine: TRAPS['o-phenol-br2']
  },
  {
    id: 'o-amine-basicity', cat: 'organic', group: 'Amines', t: 'Basicity of amines',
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
    id: 'o-hoffmann', cat: 'organic', group: 'Amines', t: 'Hoffmann bromamide degradation',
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
    id: 'o-gabriel', cat: 'organic', group: 'Amines', t: 'Gabriel phthalimide synthesis',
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
    id: 'o-tests', cat: 'organic', group: 'Amines', t: 'Distinguishing 1\u00b0, 2\u00b0 and 3\u00b0 amines',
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
    id: 'o-hno2', cat: 'organic', group: 'Amines', t: 'Amines with nitrous acid',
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
    id: 'o-sandmeyer', cat: 'organic', group: 'Diazonium', t: 'Diazonium salt conversions — the master table',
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
    id: 'o-azo', cat: 'organic', group: 'Diazonium', t: 'Azo coupling',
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
    id: 'o-aniline-protect', cat: 'organic', group: 'Diazonium', t: 'Protecting the \u2013NH\u2082 group',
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
    id: 'o-glucose', cat: 'organic', group: 'Biomolecules', t: 'Glucose — what each reagent proves',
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
    id: 'o-sugars', cat: 'organic', group: 'Biomolecules', t: 'Reducing vs non-reducing sugars',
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
    trapLine: TRAPS['o-sugars']
  },
  {
    id: 'o-bond', cat: 'organic', group: 'Biomolecules', t: 'The three bonds of life',
    eq: 'peptide bond: \u2013CO\u2013NH\u2013 (amino acids)\nglycosidic bond: C\u2013O\u2013C between sugars\nphosphodiester bond: 3\u2032\u21925\u2032 sugar\u2013phosphate\u2013sugar (DNA/RNA)',
    why: 'Each polymer is defined by its linkage. Quote the right bond name and the right monomers and you have the mark.',
    theory: 'Theory to remember: the three bonds of life differ in what breaks them. A peptide bond is a covalent amide, so it needs hydrolysis (enzyme or strong acid), not heat. A hydrogen bond is weak and breaks on heating or on changing the pH — that is what denaturation is, and it is reversible in principle. Disulphide bridges are covalent but reduced by reducing agents. The order of breaking under heat is hydrogen bonds first, then the covalent backbone.',
    ex: {
      q: 'Name the linkage in (a) a polypeptide (b) maltose (c) DNA, and the monomer in each.',
      steps: ['(a) peptide bond, monomers are \u03b1-amino acids', '(b) glycosidic bond (C-1 to C-4), monomers are glucose', '(c) 3\u2032\u21925\u2032 phosphodiester bond, monomers are nucleotides'],
      a: 'Peptide / glycosidic / phosphodiester',
    },
    hook: 'DNA secondary structure in one line: antiparallel double helix, A\u2013T with 2 H-bonds, G\u2013C with 3, 10 base pairs per 3.4 nm turn.',
    trapLine: TRAPS['o-bond']
  },
];
