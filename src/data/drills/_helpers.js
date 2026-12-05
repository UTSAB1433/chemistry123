/* ------------------------------------------------------------------ teaching
 * Asking WHY an answer is right is not the same as restating it. Every template
 * can carry an `insight` — shown after grading, never before — that explains the
 * reasoning a student needs to see it for themselves.
 */
const WHY_INSIGHT = {
  'p-raoult': "Raoult's law says each component contributes vapour in proportion to how much of it is in the liquid \u2014 so the vapour pressure of a mixture is a weighted average. It works when the two liquids are so alike that they do not care who they sit next to; when they do (hydrogen bonding, or dislike), the real pressure bends above or below the straight line.",
  'p-rlvp': "If the solute is non-volatile it contributes no vapour, so the fall in vapour pressure comes entirely from the solvent being diluted. That is why the relative lowering equals the mole fraction of the SOLUTE \u2014 it is a dilution effect, not a chemical one, and it is what makes vapour pressure a counting method for particles.",
  'p-vant': "Electrolytes break into more particles than one, and each particle does its own share of the colligative effect. van't Hoff's i is simply the measured effect divided by the effect one formula unit would give \u2014 so it counts particles. Ideal NaCl gives 2, K\u2082SO\u2084 gives 3, and a weak acid gives something between 1 and 2 depending on how far it ionises.",
  'p-molality': "Colligative properties care about the RATIO of particles to solvent, not to total volume \u2014 so the concentration that belongs in these formulas is moles per kilogram of solvent. Molality also has the advantage of not changing when the solution warms up and expands.",
  'i-ean': "Sidgwick's idea: a metal is stable when it is surrounded by the same electron count as the next noble gas. Count the electrons the metal already has at its oxidation state, add two for every ligand that donates a pair, and see whether you reach 18 or 36. That count is the EAN.",
  'o-reimer': "Chloroform plus strong base makes dichlorocarbene, an electron-poor carbon that attacks the phenol ring where it is most electron-rich \u2014 next to the \u2013OH. Hydrolysis then gives the aldehyde. Heat and base are needed because the carbene has to be generated in place.",
  'o-kolbe': "The phenoxide ion is a nucleophile at oxygen, so it attacks CO\u2082 under pressure and heat. The result is a new C\u2013C bond to the ring at the position next to \u2013OH, and acid work-up reveals salicylic acid. High pressure is required only because CO\u2082 is a gas.",
  'o-williamson': "The alkoxide is a strong nucleophile and the alkyl halide is the electrophile, so this is a clean SN2 that builds a C\u2013O\u2013C link. Use a primary halide: with a tertiary one the alkoxide acts as a base instead and you get elimination.",
  'o-ether-cleav': "An ether oxygen is protonated by HI first, which turns a poor leaving group into a good one. Iodide then attacks the nearer carbon, giving an alcohol and an alkyl iodide. With excess hot HI the alcohol formed is attacked too, so both halves become alkyl iodide.",
  'o-acidity': "An acid is stronger when its anion is more comfortable with the negative charge. Phenoxide spreads the charge around the ring by resonance; an alkoxide has nowhere to put it. Add electron-withdrawing nitro groups and the phenol gets stronger still.",
  'o-phenol-br2': "The \u2013OH group pushes electron density into the ring strongly through resonance, so the ring is far more nucleophilic than benzene and needs no catalyst at all. It is activated at the ortho and para positions, so bromine keeps adding until all three are filled.",
  'o-gabriel': "Phthalimide has an acidic N\u2013H, so base makes a nitrogen nucleophile that attacks the alkyl halide exactly once. Hydrazine then frees the amine. Because the nitrogen can only be alkylated once, the product is a pure primary amine \u2014 and because aryl halides do not react, aromatic amines cannot be made this way.",
  'o-hno2': "Nitrous acid makes the amine nitrogen into a diazonium group, and what happens next depends on the amine. On an aromatic ring the diazonium salt is stable if kept cold, so it can be used to build almost anything. On an aliphatic chain it falls apart immediately, giving an alcohol and nitrogen gas. With 2\u00b0 amines there is no N\u2013H left to make a diazonium, so you get a nitrosamine instead.",
  'o-azo': "A diazonium ion is an electrophile, so it attacks a ring that is strongly activated. The coupling has to happen at the right pH so that the phenol (or amine) is in the reactive form \u2014 too acidic and there is nothing to attack, too basic and the diazonium is destroyed. The \u2013N=N\u2013 link that results is what absorbs visible light and makes the colour.",
  'o-aniline-protect': "Free \u2013NH\u2082 makes the ring so reactive that bromine keeps going until all three positions are filled. Acetylation covers the nitrogen with an amide, which still activates the ring but much more gently, so bromination stops at one product \u2014 then hydrolysis gives the protected amine back.",
  'o-sugars': "A sugar is reducing if it can open up to expose an aldehyde or ketone. In glucose and maltose one anomeric carbon is free to open, so they reduce the reagent. In sucrose both anomeric carbons are tied up in the glycosidic bond, so neither can open \u2014 that is the whole difference between reducing and non-reducing.",
  'o-bond': "All three bonds are made the same way: a molecule of water leaves as two groups join. A carboxyl and an amine give the peptide bond, two hydroxyls give the glycosidic bond, and a sugar hydroxyl plus a phosphate gives the phosphodiester. Recognising that pattern is what makes these worth memorising.",
  'p-henry': "Solubility is set by how strongly the gas escapes back into the vapour. K\u2095 is the pressure needed to keep one mole fraction in solution, so a LARGE K\u2095 means the gas prefers the gas phase \u2014 low solubility. That is why the units are pressure, and why the relation is p = K\u2095x rather than p = x/K\u2095.",
  'p-osmotic': "Osmotic pressure measures how much solvent wants to move in, which depends on the NUMBER of dissolved particles, not their identity. That is why the van't Hoff factor i multiplies the concentration: NaCl makes two particles, glucose one. R must match the units of \u03c0 \u2014 0.0821 with litres and atmospheres, 8.314 with m\u00b3 and pascals.",
  'p-dtb': "A solute lowers the chemical potential of the liquid, so the solvent has to be hotter before its vapour pressure reaches atmospheric \u2014 that is boiling-point elevation. The size of the shift depends on how many particles are dissolved in a KILOGRAM of solvent (molality), multiplied by a constant that belongs to the solvent alone. Hence \u0394T\u1d47 = i\u00b7K\u1d47\u00b7m: particles \u00d7 solvent \u00d7 concentration.",
  'p-dtf': "The same lowering of vapour pressure means the solid can form at a lower temperature, so the freezing point FALLS. Cryoscopic constants are bigger than ebullioscopic ones (1.86 against 0.512 for water), which is why freezing-point depression is the more sensitive way to find a molar mass \u2014 including for large molecules that barely raise the boiling point.",
  'i-oxstate': "Oxidation number is bookkeeping for electrons: give every shared pair to the more electronegative atom, then count. Because a molecule is neutral, the numbers must add to zero; for an ion they must add to its charge. That single rule finds the unknown oxidation state, and Mn or Cr in a redox question always comes out of it.",
  'i-mu': "An unpaired electron has a spin, and each spin is a tiny magnet. Pair them up and the magnets cancel; leave them unpaired and they add up \u2014 but not linearly, because of the quantum-mechanical \u221an(n+2). That is why five unpaired electrons give 5.92 \u03bcB, not 5, and why the measurement tells you high spin from low spin.",
  'i-complex-charge': "Every ligand has a known charge (Cl\u207b \u22121, CN\u207b \u22121, NH\u2083 0, oxalate \u22122), and the complex as a whole has the charge written outside the bracket. So the metal's oxidation state is the total minus the ligand sum \u2014 simple arithmetic, and the Roman numeral in the name must match it.",
  'p-emf': "A cell runs because one half wants electrons more than the other. The potential is the difference between the two reduction potentials, taken in the direction the cell actually runs \u2014 so E\u00b0cell = E\u00b0cathode \u2212 E\u00b0anode, with the cathode being where reduction happens. Get the direction wrong and the sign flips, which changes \u0394G and K completely.",
  'p-dg': "Gibbs energy and cell potential are two views of the same driving force. A volt is a joule per coulomb, and nF is the number of coulombs one mole of reaction pushes through \u2014 multiply them and you have joules per mole. The minus sign exists because a spontaneous cell (positive E) must release energy (negative \u0394G).",
  'p-kc': "At equilibrium the cell potential is zero, and putting E = 0 into the Nernst equation gives 0 = E\u00b0 \u2212 (0.0591/n)log K. Rearranged, log K = nE\u00b0/0.0591. So a cell with a positive E\u00b0 has K far above 1 \u2014 the products win \u2014 and each 0.0591/n volts adds a factor of ten in K.",
  'p-faraday1': "Electrolysis deposits mass in proportion to the charge that passes, because each ion needs a fixed number of electrons to become the metal. Charge = current \u00d7 time (in coulombs = amperes \u00d7 seconds), and one mole of electrons is 96500 C. Divide by n, the electrons per ion, and you have moles of metal.",
  'p-faraday2': "Two cells in series see exactly the same electrons pass through, so they are deposited in the ratio of their equivalent masses M/n \u2014 not their molar masses. That is how the second law lets you find an unknown atomic mass from a known one.",
  'p-cond': "Conductance is the easy thing to measure (the reciprocal of resistance), but it depends on the shape of the cell. Multiply by the cell constant l/A and you get conductivity, a property of the solution itself. This is why a conductivity cell is calibrated with a solution of known \u03ba before use.",
  'p-lambda': "Molar conductivity asks: how much current would one mole of this electrolyte carry if it filled a 1 cm cube? That is why the 1000 appears \u2014 it converts the concentration in mol per cubic decimetre into mol per cubic centimetre. As concentration falls, ions stop getting in each other's way and \u039bm rises towards \u039b\u00b0m.",
  'p-kohlrausch': "At infinite dilution every ion travels independently, so the molar conductivity is simply the sum of the contributions of the ions the formula produces, each multiplied by how many there are. That additivity is what lets you calculate \u039b\u00b0m for a weak electrolyte you can never actually measure at zero concentration.",
  'p-alpha': "The ratio \u039bm/\u039b\u00b0m is the fraction of the electrolyte that has actually split into ions: at infinite dilution everything is dissociated, so \u039bm = \u039b\u00b0m and \u03b1 = 1. Put that \u03b1 into the Ostwald dilution law K\u2090 = C\u03b1\u00b2/(1\u2212\u03b1) and one conductivity measurement gives you the dissociation constant.",
  'p-rate': "A reaction can be followed by watching any species, but the rate must be the same number whichever you watch \u2014 so divide each by its stoichiometric coefficient and give consumption a minus sign. Otherwise two students watching different species report different rates for the same reaction.",
  'p-order': "Order is what the rate law says, which is measured, not what the equation's coefficients say. The units of k are whatever makes rate = k[A]\u207f come out in mol L\u207b\u00b9 s\u207b\u00b9 \u2014 which is why the units of k alone tell you the order.",
  'p-zero': "Zero order means the surface or the catalyst is saturated: the reaction removes a fixed amount per second no matter how much is there. Concentration falls in a straight line, and t\u00bd = [A]\u2080/2k halves when you halve the start. It ends when the reactant runs out \u2014 unlike first order, which never quite finishes.",
  'p-twoT': "The Arrhenius equation is a straight line between log k and 1/T. Using two temperatures eliminates A, so a pair of rate constants gives the activation energy directly \u2014 which is why practical questions always give two temperatures and ask for Ea.",
  'p-pseudo': "If one reactant is present in such huge excess that its concentration hardly changes, the rate law stops depending on it and the reaction behaves as if it were first order overall. That trick \u2014 flood one reactant \u2014 is how order with respect to the other is measured.",
  'p-gas': "The volume of gas at an electrode follows from the charge: moles of gas = charge/(nF), then multiply by the molar volume. At STP the molar volume is 22.4 L; at room temperature it is about 24 L, so read the conditions given.",
  'i-spin-config': "The colour of a complex is the light its d electrons absorb to jump the \u0394\u2080 gap. E = hc/\u03bb links the wavelength absorbed to the energy gap, and multiplying by Avogadro gives the gap for a mole. A larger gap absorbs bluer light and the complex looks redder.",
  'i-k2cr2o7': "Dichromate is a six-electron oxidant in acid: two chromium atoms each go from +6 to +3. That is why one mole of K\u2082Cr\u2082O\u2087 oxidises three moles of a two-electron reductant \u2014 count electrons, then balance.",
  'i-lanth': "Across the lanthanides the extra electrons go into 4f orbitals, which are buried inside the atom, so the size shrinks only slightly \u2014 but the shrinkage accumulates. The result is that elements in different periods end up almost the same size, which is why Zr and Hf are found together and are so hard to separate.",
  'o-wurtz': "Two alkyl radicals couple on the metal surface, so only symmetric alkanes come out cleanly. Mix two different halides and you get three products (A\u2013A, A\u2013B, B\u2013B), which is why Wurtz\u2013Fittig exists for the aryl case.",
  'o-lucas': "The Lucas reagent converts the alcohol to the alkyl chloride, which is insoluble and turns the mixture cloudy. The more stable the carbocation, the faster that happens: 3\u00b0 instantly, 2\u00b0 in minutes, 1\u00b0 only on warming \u2014 so the clock is really measuring carbocation stability.",
  'o-dehydration': "Protonate the \u2013OH, lose water, and you have a carbocation. A base then removes a proton from a neighbouring carbon, and the alkene forms \u2014 preferentially the more substituted one, because the more alkyl groups on the double bond, the more stable it is (Zaitsev's rule).",
  'o-oxidation': "Oxidation adds oxygen (or removes hydrogen) at the carbon that carries the \u2013OH. Primary alcohols can go one step to an aldehyde or two to an acid; secondary alcohols stop at the ketone because the carbon has no hydrogen left to lose; tertiary alcohols have nothing to oxidise without breaking a C\u2013C bond.",
  'o-chloroform': "Chloroform reacts with oxygen in light to give phosgene, which is poisonous. Two defences: keep it in a dark bottle, and add 1\u20132% ethanol, which converts any phosgene into harmless diethyl carbonate.",
};

const CORE_INSIGHT = {
  'o-grignard': (r) => `A Grignard hands a carbon nucleophile (CH₃⁻-equivalent) to the carbonyl carbon, and that carbon keeps every group it already had. Formaldehyde (HCHO) has two H's, so the carbon ends up on one carbon: a 1° alcohol. Any other aldehyde already has one carbon group, so the product carbon carries two: 2°. A ketone has two carbon groups, so three groups end up on the product carbon: 3°. Read your product, count the carbon groups on the C bearing –OH, and you can name the carbonyl you started with — a 3° alcohol can only have come from a ketone or an ester.`,
  'o-markov': () => `Add H first: it goes to the carbon that already has more hydrogens, because that leaves the more stable carbocation behind (3° > 2° > 1° > methyl). The halide then lands on the carbon that can support that cation. Peroxide flips HBr alone, because the radical chain needs a weak H–Br bond — HCl and HI do not sustain it.`,
  'o-sn': () => `Ask two questions: how crowded is the carbon, and how good is the leaving group? Crowded (3°) → the backside is blocked, so it waits for the carbocation route: SN1, rate = k[R–X], and a racemic product from a planar cation. Uncrowded (methyl, 1°) → one-step backside attack: SN2, rate = k[R–X][Nu⁻], inverted product. 2° is genuinely in between; aryl and vinylic halides do neither.`,
  'o-finkelstein': () => `The exchange only happens when the salt made is pulled out of solution. NaI is soluble in dry acetone; NaBr and NaCl are not, so the equilibrium keeps moving towards the iodide. The carbon skeleton never changes. To go the other way — to a fluoride — you need AgF, Hg₂F₂ or CoF₂ (Swarts), because NaF is insoluble and won't exchange.`,
  'p-nernst': () => `The Nernst equation is just "the potential falls as the reaction quotient rises". Write the cell reaction first (which way the electrons actually flow), put the products over the reactants in Q, and check the sign of E°cell. A quick sanity test: at 298 K, a tenfold change in Q shifts E by about 0.059/n volts.`,
  'p-first': () => `First order means the rate depends on one concentration, so the fraction reacting per second is constant — that is why the half-life 0.693/k does not care how much you started with. Zero order takes a fixed amount per second, so its half-life halves as the start halves. If a question says "the half-life is independent of concentration", it is telling you the order is one.`,
  'i-kmno4': () => `Count the electrons, not the atoms. In acid, permanganate ends at Mn²⁺: Mn goes +7 → +2, five electrons. In neutral or mild conditions it stops at MnO₂: +7 → +4, three. In strong base it only manages MnO₄²⁻: +7 → +6, one. Divide the moles of electrons by that number and you have the moles of KMnO₄.`,
  'i-cfse': () => `Ligands split the five d orbitals into a lower t₂g set and an upper e₉ set. High-spin means the gap is small enough that electrons avoid pairing and spread over all five. Low-spin means the gap is big, so the lower set fills and pairing begins. CFSE = [−0.4 × n(t₂g) + 0.6 × n(e₉)]Δ₀ — negative meaning "stabilised".`,
  'p-arrhenius': () => `A rate constant is a fraction of collisions with enough energy to climb the activation barrier. Raise the temperature and two things happen: more collisions, and a much larger share of them clear the barrier — which is why the exponential term dominates. The two-temperature form avoids knowing A at all, so it is the one to use when A is unknown.`,
  'o-sandmeyer': () => `The diazonium group is the one group that can be swapped for almost anything, because N₂ is the best leaving group in chemistry — it floats off as a gas and leaves a clean, reactive ring. Every reagent you add decides the product: Cu(I) chloride or bromide swaps the group, CuCN gives a nitrile, H₃PO₂ removes it, water gives a phenol, and HBF₄ with heat gives the fluoride.`,
  'o-iodoform': () => `The test only fires on a CH₃–CO– or CH₃–CH(OH)– unit, because the three iodines must attach to the SAME carbon before the molecule splits. That carbon then leaves as CHI₃ (the yellow precipitate) while the rest becomes the sodium carboxylate. If there is no methyl next to the carbonyl, the test simply stays clear.`,
  'o-tests': () => `Hinsberg uses a sulfonyl chloride that needs a free N–H. A 1° amine gives N–H, forms a big sulfonamide that is acidic enough to dissolve in KOH → soluble. A 2° amine still has one N–H: it forms the sulfonamide but there is no acidic hydrogen left → insoluble. A 3° amine has no N–H, so nothing happens. Carbylamine (the foul smell) needs a free –NH₂, so only 1° gives it.`,
  'o-glucose': () => `Each reagent probes a different part of the molecule. Bromine water is mild enough to oxidise only the aldehyde → gluconic acid. Nitric acid is harsher and attacks both ends → saccharic acid. HCN adds to the aldehyde, giving the length of the chain. Reduction with Na/Hg or NaBH₄ turns the aldehyde into an alcohol → sorbitol. A test that needs a free aldehyde gives nothing on a non-reducing sugar because both anomeric carbons are locked in the glycosidic bond.`,
  'o-hoffmann': () => `Bromine plus alkali removes the entire –CO–NH₂ group, and the nitrogen ends up as NH₂ on the rest of the chain. One carbon is lost as carbonate — so an amide with n carbons gives an amine with n − 1. That is why it is the route to primary amines exactly one carbon shorter than the starting amide.`,
  'o-amine-basicity': () => `A base is whatever can keep a lone pair. On ammonia the pair sits free on nitrogen. On aniline it is delocalised into the ring, so aniline is about a million times weaker. Adding alkyl groups pushes electrons towards N, which helps in the gas phase; in water they also push water molecules away, so solvation falls and the order becomes 2° > 1° > 3° > NH₃.`,
};
Object.assign(CORE_INSIGHT, WHY_INSIGHT);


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
export const txt = (fmt, q, a, steps, match, insight) => () => ({
  fmt, q, a, steps, unit: '',
  insight: insight || txtCurrentInsight || '',
  check: (v) => match.test(String(v)),
});

/** the insight for the formula being generated — set by drills/index.js per draw */
let txtCurrentInsight = '';
export function setInsight(fn) { txtCurrentInsight = fn ? String(fn) : ''; }
export { CORE_INSIGHT };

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
