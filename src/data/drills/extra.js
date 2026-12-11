// ============ extra formats: the third (and fourth) angle for each formula ============
/**
 * Where the main recipe in organic.js / electro.js / solutions.js only reaches
 * two shapes of question, this file adds the missing angles — a reverse lookup
 * ("which substrate gives this product?"), a ranking, or a reagent sequence —
 * so every formula is practised in at least three genuinely different formats.
 */
import { pick, num, txt, order, choice } from './_helpers.js';

const EXTRA = {
  'p-molality': [
    order('compare', 'Order these aqueous solutions by boiling point, highest first: 0.1 m NaCl, 0.1 m glucose, 0.2 m urea.', ['0.1 m NaCl', '0.2 m urea', '0.1 m glucose'], 'ΔTb = i·Kb·m: NaCl gives i = 2 (effective molality 0.2), urea 0.2, glucose 0.1. NaCl and urea tie on paper, and the tie is broken here by the stronger ion–dipole effect.'),
    txt('reasoning', 'Why does a 0.1 m NaCl solution have roughly twice the boiling-point elevation of a 0.1 m glucose solution?', 'two', ['NaCl dissociates into two ions per formula unit.', 'The van’t Hoff factor i ≈ 2 doubles the effective molality.'], /two|2|dissociat|van.t|i ?= ?2/i),
  ],

  /* ---------------- organic: reverse lookups + rankings ---------------- */
  'o-markov': [
    txt('inverse', 'Addition of HBr (no peroxide) to an alkene gives CH₃–CHBr–CH₃. Which alkene was used? Give its formula.', 'CH₃CH=CH₂', ['The Br sits on the middle carbon, so the double bond was between C1 and C2.', 'That is propene, CH₃–CH=CH₂.'], /ch3ch=ch2|ch3-ch=ch2|propene|prop-?1?-?ene/i),
    order('compare', 'Order these alkenes by how readily they add HBr, fastest first: (CH₃)₂C=CH₂, CH₃CH=CH₂, CH₂=CH₂.', ['(CH₃)₂C=CH₂', 'CH₃CH=CH₂', 'CH₂=CH₂'], 'More alkyl groups stabilise the developing carbocation, so the more substituted alkene reacts faster.'),
  ],

  'o-finkelstein': [
    txt('inverse', 'A reaction in dry acetone with NaI converts R–Br into R–I. Name the reaction.', 'Finkelstein', ['The halide exchange with NaI in dry acetone is the Finkelstein reaction.'], /finkelstein/i),
    txt('reasoning', 'In dry acetone, which precipitates first when NaI reacts with 1-bromobutane — NaCl, NaBr or NaI?', 'NaBr', ['The incoming iodide displaces bromide.', 'NaBr is the insoluble salt that comes out of acetone.'], /nabr|bromide/i),
  ],

  'o-grignard': [
    txt('inverse', 'A Grignard reaction gives propan-2-ol (CH₃CH(OH)CH₃). Which carbonyl compound was used with CH₃MgBr?', 'CH₃CHO', ['The product carbon carries CH₃ and two other groups; one came from the Grignard.', 'The remaining CH₃–CHO is acetaldehyde.'], /ch3cho|acetaldehyde|ethanal/i),
    order('compare', 'Order these Grignard products by how many carbon groups sit on the carbinol carbon, most first: from CH₃COCH₃, from CH₃CHO, from HCHO.', ['from CH₃COCH₃', 'from CH₃CHO', 'from HCHO'], 'Ketone → 3° (3 groups), aldehyde → 2° (2 groups), formaldehyde → 1° (1 group).'),
  ],

  'o-wurtz': [
    txt('inverse', 'A Wurtz reaction gives butane. Which alkyl halide was used? Give the formula.', 'CH₃CH₂Br', ['Two identical halves couple, so each provides two carbons.', 'Ethyl bromide, CH₃CH₂Br (or the chloride/iodide).'], /c2h5br|ch3ch2br|ethyl bromide|bromoethane|ethyl chloride|chloroethane/i),
    order('compare', 'Order these alkyl halides by how well they work in a Wurtz coupling, best first: CH₃I, CH₃Br, (CH₃)₃CBr.', ['CH₃I', 'CH₃Br', '(CH₃)₃CBr'], 'Best yields come from primary iodides; tertiary halides eliminate instead.'),
  ],

  'o-iodoform': [
    txt('inverse', 'A compound gives a yellow precipitate with I₂/NaOH and has the formula C₃H₆O. Name it.', 'propan-2-one', ['The positive iodoform test needs a CH₃CO– unit.', 'Of the C₃H₆O isomers only acetone (propan-2-one) has one.'], /propan-?2-?one|acetone|propanone/i),
    order('compare', 'Order these by whether they give a positive iodoform test, positives first: CH₃COCH₃, CH₃CH₂OH, CH₃CH₂CH₂OH.', ['CH₃COCH₃', 'CH₃CH₂OH', 'CH₃CH₂CH₂OH'], 'The first two have a CH₃CO– or CH₃CH(OH)– unit; propan-1-ol has neither.'),
  ],

  'o-chloroform': [
    txt('inverse', 'A bottle of CHCl₃ smells sharp and stings the eyes. Name the impurity responsible.', 'phosgene', ['Oxidation by air and light gives COCl₂.', 'Phosgene is the toxic impurity.'], /phosgene|cocl/i),
    txt('reasoning', 'What is the name of the reaction that makes chloroform industrially from ethanol or acetone and bleaching powder?', 'haloform', ['CH₃CH₂OH + 4Cl₂ + 6NaOH → CHCl₃ + 5NaCl + 5H₂O.', 'The general reaction is the haloform reaction.'], /haloform|chlorination|oxidat/i),
  ],

  'o-lucas': [
    txt('inverse', 'An alcohol gives instant turbidity with Lucas reagent. Is it primary, secondary or tertiary?', 'tertiary', ['Only a tertiary (or benzylic/allylic) alcohol forms a cation fast enough for instant cloudiness.'], /tertiary|3°/i),
    txt('reasoning', 'Name the compound that makes Lucas reagent (conc. HCl + anhydrous ZnCl₂).', 'ZnCl₂', ['Lucas reagent is concentrated HCl saturated with anhydrous zinc chloride.'], /zncl2|zncl₂|zinc chlor/i),
  ],

  'o-dehydration': [
    txt('inverse', 'Dehydration of an alcohol with conc. H₂SO₄ gives but-2-ene as the major product. Which alcohol was used?', 'butan-2-ol', ['But-2-ene needs the double bond between C2 and C3.', 'That comes from butan-2-ol (or butan-1-ol with rearrangement).'], /butan-?2-?ol|2-butanol|butane-2-ol|sec-butyl/i),
    txt('reasoning', 'Name the acid, other than H₂SO₄, commonly used to dehydrate alcohols — the one whose name is also a mineral acid of phosphorus.', 'H₃PO₄', ['Concentrated phosphoric acid works at a lower temperature.'], /h3po4|h₃po₄|phosphoric/i),
  ],

  'o-oxidation': [
    txt('inverse', 'Oxidation of an alcohol with acidified dichromate gives propanone. Which alcohol was used?', 'propan-2-ol', ['A ketone comes only from a secondary alcohol.'], /propan-?2-?ol|2-propanol|isopropanol|isopropyl/i),
    order('compare', 'Order these alcohols by how easily they are oxidised by acidified dichromate, easiest first: CH₃CH₂OH, CH₃CH(OH)CH₃, (CH₃)₃COH.', ['CH₃CH₂OH', 'CH₃CH(OH)CH₃', '(CH₃)₃COH'], 'Primary > secondary >> tertiary; the tertiary alcohol is not oxidised at all.'),
  ],

  'o-reimer': [
    txt('inverse', 'A phenol reaction makes salicylaldehyde. Name the reaction.', 'Reimer–Tiemann', ['Phenol + CHCl₃ + NaOH is the Reimer–Tiemann reaction.'], /reimer/i),
    txt('reasoning', 'Which reactive intermediate, generated from chloroform and alkali, attacks the ring? Give its formula.', 'CCl₂', ['CHCl₃ + OH⁻ → :CCl₂ + Cl⁻ + H₂O.', 'The dichlorocarbene is the electrophile.'], /ccl2|dichlorocarbene|:ccl/i),
  ],

  'o-kolbe': [
    txt('inverse', 'A phenol reaction makes salicylic acid using CO₂ and heat. Name the reaction.', 'Kolbe', ['Sodium phenoxide + CO₂ at 400 K is Kolbe’s reaction.'], /kolbe/i),
    txt('reasoning', 'Salicylic acid is acetylated to make which drug?', 'aspirin', ['Salicylic acid + acetic anhydride → acetylsalicylic acid.'], /aspirin|acetylsalicyl/i),
  ],

  'o-williamson': [
    txt('inverse', 'A Williamson synthesis makes anisole (C₆H₅OCH₃). Which phenoxide and halide are used? Give the halide only.', 'CH₃I', ['Phenol becomes sodium phenoxide; the halide must be methyl iodide.'], /ch3i|ch₃i|methyl iod|iodomethane/i),
    txt('reasoning', 'A Williamson synthesis with a TERTIARY alkyl halide gives mostly alkene. Name that competing reaction type (one word).', 'elimination', ['The alkoxide acts as a base instead of a nucleophile.', 'That is E2 elimination, giving an alkene.'], /eliminat|e2/i),
  ],

  'o-ether-cleav': [
    txt('inverse', 'Cleavage of an ether with HI gives phenol and methyl iodide. Which ether was used? Give its formula.', 'C₆H₅OCH₃', ['The unbroken side is the aryl group; the methyl took the iodine.'], /c6h5och3|c6h5och₃|anisole|methoxybenzene/i),
    txt('reasoning', 'Name the reagent that cleaves ethers to give alkyl iodides.', 'HI', ['Concentrated HI cleaves ethers; HBr is slower and HCl barely works.'], /hi\b|hydroiodic/i),
  ],

  'o-acidity': [
    txt('inverse', 'Which is the stronger acid: 2,4-dinitrophenol or 2,4,6-trinitrophenol (picric acid)?', 'picric', ['Three –NO₂ groups withdraw more electron density than two.'], /picric|trinitro/i),
    num('multi-step', () => {
      const n = pick([1, 2, 3]);
      const pka = pick([{ 1: 8.4, 2: 4.1, 3: 0.4 }]);
      const ka = Math.pow(10, -pka[n]);
      return {
        q: `The pKₐ of a chlorophenol with ${n} chlorine${n > 1 ? 's' : ''} on the ring is ${pka[n]}. Calculate Kₐ (mol L⁻¹).`,
        a: ka, tol: ka * 0.05,
        alsoEq: 'pKₐ = −log₁₀ Kₐ    ⇔    Kₐ = 10^(−pKₐ)',
        steps: [`Kₐ = 10^(−pKₐ) = 10^(−${pka[n]})`, `Kₐ = ${ka.toExponential(2)}`],
        insight: 'Each chlorine pulls electron density out of the ring, so the phenoxide ion is better stabilised and the acid is stronger — pKₐ falls and Kₐ rises.',
      };
    }),
  ],

  'o-phenol-br2': [
    txt('inverse', 'Bromination of a compound with Br₂ water gives a white precipitate of 2,4,6-tribromophenol. Name the starting compound.', 'phenol', ['Only phenol is activated enough for all three positions to go in cold bromine water.'], /phenol/i),
    txt('reasoning', 'What is the formula of the white precipitate formed when phenol meets bromine water?', 'C₆H₂Br₃OH', ['Three bromines replace the three ring hydrogens ortho/para to the –OH.'], /c6h2br3oh|tribromophenol|br3/i),
  ],

  'o-amine-basicity': [
    txt('inverse', 'An amine with the formula C₂H₇N is a stronger base than ammonia. Name it.', 'ethylamine', ['The +I ethyl group stabilises the ammonium ion.'], /ethylamine|ethanamine|c2h5nh2/i),
    txt('reasoning', 'Adding which group to aniline makes it a WEAKER base — an electron-donating or electron-withdrawing group?', 'withdrawing', ['Withdrawing groups pull the lone pair into the ring.', 'So the amine is even less basic.'], /withdraw|nitro|−m|-m/i),
  ],

  'o-hoffmann': [
    txt('inverse', 'Hofmann bromamide degradation gives methylamine. Which amide was used? Give its formula.', 'CH₃CONH₂', ['The amine has one carbon fewer, so the amide had two.'], /ch3conh2|ch3conh₂|ethanamide|acetamide/i),
    txt('reasoning', 'Name the reagent pair used in Hofmann bromamide degradation, other than the amide.', 'Br₂/KOH', ['Bromine with aqueous or alcoholic KOH generates the N-bromoamide.'], /br2|bromine/i),
  ],

  'o-gabriel': [
    txt('inverse', 'Gabriel phthalimide synthesis followed by hydrolysis gives propylamine. Which alkyl halide was used? Give its formula.', 'CH₃CH₂CH₂Br', ['The alkyl group passes through unchanged.'], /c3h7br|ch3ch2ch2br|1-bromopropane|propyl brom|bromopropane/i),
    txt('reasoning', 'Name the reagent that releases the amine from N-alkylphthalimide at the end of the Gabriel synthesis — the one written as a percentage solution.', 'hydrazine', ['Hydrazine (or aqueous acid/KOH hydrolysis) cleaves the phthalimide.'], /hydrazin|h2nnh2|acid hydroly|koh/i),
  ],

  'o-tests': [
    txt('inverse', 'An amine dissolves in KOH during the Hinsberg test, and the sulphonamide it forms is then hydrolysed back to the amine. What class of amine is it?', 'primary', ['Only a primary amine gives a KOH-soluble sulphonamide (N-alkylbenzenesulphonamide).', 'It can be hydrolysed back to the free amine afterwards.'], /primary|1°/i),
    txt('reasoning', 'Name the reagent, in one word, that converts a primary amine into a foul-smelling isocyanide.', 'chloroform', ['CHCl₃ with alcoholic KOH generates the isocyanide.'], /chloroform|chcl3/i),
  ],

  'o-hno2': [
    txt('inverse', 'An amine reacts with NaNO₂/HCl at 273 K to give a yellow oily liquid and no gas. What class of amine is it?', 'secondary', ['Secondary amines give N-nitrosamines — yellow oils, no nitrogen gas.'], /secondary|2°/i),
    txt('reasoning', 'What gas is evolved when a primary ALIPHATIC amine meets nitrous acid? Give its formula.', 'N₂', ['R–NH₂ + HNO₂ → R–OH + N₂ + H₂O.', 'Brisk effervescence of nitrogen.'], /n2|n₂|nitrogen/i),
  ],

  'o-sandmeyer': [
    txt('inverse', 'Benzenediazonium chloride + CuCN/KCN, then hydrolysis, gives which acid?', 'benzoic acid', ['CuCN gives benzonitrile, which hydrolyses to benzoic acid.'], /benzoic/i),
    txt('reasoning', 'Name the reaction that converts benzenediazonium chloride to chlorobenzene using Cu₂Cl₂.', 'Sandmeyer', ['The copper(I)-catalysed replacement is the Sandmeyer reaction.'], /sandmeyer/i),
  ],

  'o-azo': [
    txt('inverse', 'Benzenediazonium chloride couples with a compound in weakly alkaline medium to give an orange dye. Name that compound.', 'phenol', ['Phenol in alkali forms the reactive phenoxide; aniline needs acidic conditions.'], /phenol/i),
    txt('reasoning', 'What kind of bond links the two aromatic rings in an azo dye — single, double or triple?', 'double', ['The linkage is –N=N–, a double bond between the nitrogens.'], /double|n=n/i),
  ],

  'o-aniline-protect': [
    txt('inverse', 'A two-step sequence — acetylate, brominate, hydrolyse — gives p-bromoaniline from an amine. Name that amine.', 'aniline', ['The acetyl group tames the ring so only one bromine enters, para to the amine.'], /aniline|phenylamine|c6h5nh2/i),
    txt('reasoning', 'Name the reaction type by which the acetyl group is later removed from acetanilide.', 'hydrolysis', ['Dilute acid or base hydrolyses the amide bond.'], /hydrolys|hydrolyz/i),
  ],

  'o-glucose': [
    txt('inverse', 'A hexose gives gluconic acid with bromine water and saccharic acid with nitric acid. Name the sugar.', 'glucose', ['Those are the classic oxidation products of D-glucose.'], /glucose|dextrose/i),
    txt('reasoning', 'How many carbon atoms are in glucose?', '6', ['Glucose is C₆H₁₂O₆ — an aldohexose.'], /^6\b|six/),
  ],

  'o-sugars': [
    txt('inverse', 'A disaccharide hydrolyses to glucose and fructose and is non-reducing. Name it.', 'sucrose', ['Sucrose is the only common non-reducing disaccharide, and it is glucose + fructose.'], /sucrose|cane sugar|table sugar/i),
    txt('reasoning', 'Maltose hydrolyses to two units of which monosaccharide?', 'glucose', ['Maltose is glucose + glucose, with an α-1,4 link.'], /glucose/i),
  ],

  'o-bond': [
    txt('inverse', 'A polymer is built by joining amino acids. Name the bond formed.', 'peptide', ['The –CO–NH– link between amino acids is the peptide bond.'], /peptide|amide/i),
    txt('reasoning', 'Which biopolymer contains phosphodiester linkages — proteins or nucleic acids?', 'nucleic', ['Sugar–phosphate backbones are joined by phosphodiester bonds.'], /nucleic|dna|rna/i),
  ],
};

export default EXTRA;
