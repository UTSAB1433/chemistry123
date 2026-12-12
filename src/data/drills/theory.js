// ============ drills for the chapter-theory sheets ============
/**
 * The whole-chapter theory sheets (batteries, electrolysis products, corrosion,
 * the d-block properties, VBT/CFT, isomerism, protein structure, vitamins,
 * nucleic acids) had no practice at all — they were read-only. That is half a
 * page of the paper that could be recited but never tested.
 *
 * These are not numerical generators, because there is no number to generate.
 * Each id gets one template per question TYPE the board actually sets on that
 * topic: the product / the observation / the reason / the correct order. Every
 * row is a real examinable fact, so the answer can be graded strictly and the
 * wrong options are the traps students actually fall into.
 */
import { pick, txt } from './_helpers.js';

/** One row = one real question. `a` is the answer; `re` grades a typed answer. */
const rows = (fmt, list, q, key = 'a') => () => {
  const r = pick(list);
  const answer = r[key];
  return {
    fmt,
    q: typeof q === 'function' ? q(r) : q,
    a: answer,
    steps: [r.why, ...(r.steps || [])].filter(Boolean),
    unit: '',
    options: r.options || undefined,
    check: (v) => (r.re ? r.re : new RegExp(String(answer).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')).test(String(v)),
  };
};

/** The reasoning shown AFTER a theory question is graded.
 *
 * The five-format drills take their insight from CORE_INSIGHT; these sheets are
 * new, and a theory question is exactly where "here is why that is the answer"
 * matters most. One paragraph per sheet, in the same voice as the other notes.
 */
export const WIDE_INSIGHT = {
  't-cells': 'A cell is two half-reactions kept apart. Electrons leave the anode because that material gives them up more easily, and they arrive at the cathode where something accepts them — so the direction of electron flow is never a guess, it comes from which half has the lower reduction potential. The salt bridge is what makes the circuit continuous: without a way for ions to move between the two compartments, the charge piles up within seconds and the cell dies even though its chemistry is still willing.',
  't-electrolysis': 'Three things decide the product, in this order: is there water, how concentrated is the ion, and what is the electrode made of? Molten salt has no water, so the metal is deposited. Dilute brine has plenty of water, so hydrogen comes off instead of sodium. Concentrated brine has enough chloride to beat water at the anode, and an inert anode lets water be oxidised rather than the anode dissolving. Change one of those three and the products change.',
  't-batteries': 'The four cells are worth learning as a sequence of problems being solved. The dry cell is sealed and portable but not rechargeable; the mercury cell adds a flat voltage; the lead battery makes the reaction reversible so it can be recharged; the fuel cell ignores storage altogether and is fed reactants. Where a cell is reversible, discharging turns both plates into lead sulphate and charging reverses it — which is why the acid density is a charge gauge.',
  't-corrosion': 'Rusting needs an anode, a cathode and an electrolyte, exactly like the cells in Chapter 2, and the metal itself supplies the first two. That is why prevention is always about removing one leg of the cell: paint and oil remove the electrolyte and the oxygen, galvanising supplies a more willing anode so the iron never gets to be one, and cathodic protection does the same thing from outside the structure. Tin fails because it is the less reactive metal, so it becomes the cathode and concentrates the corrosion on the exposed iron.',
  't-dblock': 'Everything about the d block comes from one structural fact: the (n−1)d orbitals are almost the same energy as the ns orbitals, and they are inside the atom. Close in energy gives variable oxidation states; partly filled gives d–d transitions and therefore colour; unpaired spins give paramagnetism; poorly shielded 4f electrons give the lanthanoid contraction. Learn the cause once and the property list stops being memorisation.',
  't-dblock-cat': 'The electrode-potential anomalies in this chapter look arbitrary but are not: E° is a sum of three energies — atomisation, ionisation and hydration — and copper’s high atomisation and ionisation cost is not repaid by hydrating Cu²⁺, so the metal is reluctant. The same accounting explains why Cr²⁺ is such a good reducing agent: oxidising it gives the stable d³ ion. Catalysis is a different use of the same variable valence — the metal passes through an intermediate compound and decomposes it.',
  't-k2cr2o7-prep': 'Chromium(VI) exists in two forms and the pH picks which one: protonated it is the orange dichromate, deprotonated the yellow chromate, and the interconversion is a simple equilibrium with H⁺ on one side. The preparation is a chain of the same idea — oxidise the ore to chromate in alkali, acidify to dichromate, then swap the cation by adding KCl. In acid, each chromium goes from +6 to +3, so one dichromate takes six electrons.',
  't-kmno4-prep': 'Permanganate is manganese at its maximum oxidation state, so it can only be reduced — and the reduction stops where the medium tells it to: +2 in acid, +4 in neutral, +6 in strong alkali. That is why the SAME reagent is a five-, three- or one-electron oxidant, and why a titration in acid needs a fifth of the moles that the same reaction would need in base. Baeyer’s reagent is just the gentlest of these forms.',
  't-cobalt': 'Werner’s argument is a counting argument, and it is worth following rather than memorising. Precipitation measures how many chlorides are free in solution; the rest must be bound to the metal. That single distinction — ionisable versus coordinated — gives the primary and secondary valences, and once the octahedron is fixed, the isomers follow as different arrangements of the same pieces.',
  't-vbt-cft': 'VBT answers "what shape and how many unpaired electrons", CFT answers "why is it coloured and why does the ligand matter". The bridge between them is Δ₀: it decides spin, because an electron either pays the pairing energy and drops into the lower set, or climbs the gap and stays unpaired. Ligands that raise Δ₀ (CN⁻, CO) force low spin and give strong colours; weak ligands leave the electrons spread out.',
  't-halo-reactions': 'The halogen is a leaving group, so the question is always what is attacking and from where. Aqueous hydroxide attacks the carbon (substitution); alcoholic hydroxide attacks a hydrogen (elimination); cyanide attacks the carbon and adds a carbon to the chain. Aryl halides refuse all of it because resonance makes the C–X bond partly double, and forcing them needs Dow’s 623 K and 300 atm — unless nitro groups withdraw enough electron density to stabilise the intermediate.',
  't-carbonyl-prep': 'Every aldehyde preparation is a stopping problem. Oxidation of a primary alcohol naturally goes past the aldehyde to the acid, so the industrial route uses catalytic dehydrogenation at 573 K instead. Rosenmund poisons the catalyst so reduction cannot continue; Stephen reduces a nitrile but hydrolyses only to the imine; Etard limits chromyl chloride to the methyl group. Learn what each method PREVENTS and you cannot mix them up.',
  't-carbonyl-reactivity': 'A nucleophile attacks the carbonyl carbon because that carbon is electron-poor. Anything that pushes electron density towards it — an alkyl group, a ring by resonance — makes it less attractive to a nucleophile and slows the reaction; anything that crowds the carbon does the same sterically. That one sentence explains why formaldehyde beats every other aldehyde and why benzophenone is the slowest ketone on the list.',
  't-acid-strength': 'Acid strength is decided after the proton has left: the more stable the anion, the more willing the acid is to form it. So every substituent question becomes one question — does this group pull the negative charge away or push it in? Chlorine and nitro pull it away and strengthen the acid; methyl and methoxy push it in and weaken it. Phenol is weak for the same reason: its anion is stabilised only by the ring.',
  't-acid-derivatives': 'The four derivatives are the same functional group with different leaving abilities, and the leaving ability is set by how strongly the attached atom donates electrons into the carbonyl. Chlorine donates poorly, so the carbon stays positive and acid chlorides react violently; nitrogen donates so well that amides need strong conditions. Because the trend is a one-way ladder, any transformation question is answered by walking down it.',
  't-name-reactions': 'Name reactions are easier to hold when they are grouped by the problem they solve: how to stop at an aldehyde, how to remove a carbonyl entirely, how to form a C–C bond, how to oxidise a side chain. Each group has two or three variants that exist precisely because one works in acid and the other in base, or one works with an α-hydrogen and the other without. The variant is the answer to the "which would you use" question.',
  't-tests': 'A chemical test is only useful if the two compounds differ in something a reagent can see: an aldehyde can be oxidised and a ketone cannot; phenol forms a coloured iron complex and an alcohol does not; an acid releases CO₂ from bicarbonate and a phenol is too weak. So do not memorise the table blind — remember the DIFFERENCE the reagent is probing, and the observation follows.',
  't-amine-basicity-order': 'Basicity is the availability of the lone pair, and in water two extra effects sit on top of the alkyl groups: the conjugate acid must be solvated, and a crowded nitrogen is harder to solvate. That is why the third methyl group helps in the gas phase but hurts in water — the answer depends on whether the solvent is part of the story. Aniline is the extreme case: its lone pair is partly in the ring all the time.',
  't-biomolecules-proteins': 'The four levels of protein structure are distinguished by the FORCES that hold them, which is exactly why denaturation can destroy the last three and leave the first intact. Peptide bonds are covalent, so only hydrolysis breaks them; hydrogen bonds and disulphide bridges hold the fold, so heat, pH and reducing agents break those. One answer — "the shape went, the sequence stayed" — covers most of the questions on this page.',
  't-enzymes': 'An enzyme is a catalyst whose mechanism is its shape, so anything that changes the shape changes the catalysis. That is why the temperature curve rises and then collapses instead of flattening: below the optimum, ordinary kinetics; above it, denaturation. And it explains specificity — only a substrate that fits the active site can be held in the right orientation for the reaction.',
  't-biomolecules-vitamins': 'The fat/water split is not arbitrary — it predicts the clinical picture. Vitamins A, D, E and K dissolve in fat and are stored, so a deficiency builds slowly and an overdose is possible. The B group and C are water-soluble and excreted, so they must be taken daily and an excess is harmless. Learn the split and the deficiency list becomes much easier to hold.',
  't-nucleic': 'Structure carries the function here, as everywhere in this chapter. Deoxyribose has one oxygen fewer, which makes DNA chemically more robust — the right property for a permanent store. RNA keeps the oxygen and stays single-stranded, so it can fold into shapes that do chemistry. And because G–C pairs use three hydrogen bonds against A–T’s two, the base composition sets the stability of the helix.',
  't-azeotrope': 'A deviation from Raoult’s law is a statement about the interactions, not about the maths. If the two kinds of molecule attract each other less than they attract their own kind, mixing costs energy and the vapour pressure rises — positive deviation, and a mixture that boils easier than either component. If they attract each other more, the pressure falls and the mixture boils higher. An azeotrope is simply a deviation large enough that the vapour has the same composition as the liquid.',
  't-lanthanoid': 'The lanthanoid contraction is a shielding story. The 4f orbitals sit inside the 5s and 5p, so an electron added to 4f does not screen the outer electrons from the extra nuclear charge — the atom is pulled in a little each time. One small pull is nothing, but fourteen of them change the size of the series, and because the effect also applies between periods, Zr and Hf end up the same size.',
  't-cft-detail': 'Crystal field splitting is a repulsion effect, not a bond. The ligands are negative, so the d orbitals pointing at them are pushed up and the ones pointing between them are pushed down — that gap is Δ₀. Colour is an electron crossing it, spin is whether the gap is bigger than the pairing energy, and geometry decides the size of the gap. Three questions, one model.',
  't-ether-prep': 'Both routes make a C–O–C link; they differ in which two pieces you are allowed to join. Acid dehydration is cheap but both halves come from the same alcohol, so only symmetrical ethers, and the temperature must stay low enough that elimination does not win. Williamson chooses the two halves independently but needs an SN2, so the halide must be primary — a tertiary halide simply eliminates.',
  't-cyanides': 'Cyanide is the classic ambidentate nucleophile, and the metal decides which end attacks: ionic KCN delivers carbon, covalent AgCN delivers nitrogen. Every later difference follows from that — the smell, the hydrolysis (acid to the acid, dilute acid to amine plus formic acid) and the reduction product (primary versus secondary amine). The isomerisation at 523 K is the proof that they are the same formula written two ways.',
  't-carbs': 'Each reagent applied to glucose asks one structural question and answers it: chain length, carbonyl present, carbonyl aldehydic, number of hydroxyls, one primary hydroxyl. Then the same evidence is used backwards to show the open chain is not the whole story — a free aldehyde would give Schiff’s test and would not mutarotate. The polysaccharides are the same logic in a different place: the linkage type decides digestibility.',
  'o-chirality': 'A chiral centre is a carbon with four different groups, and the mechanism then decides what happens to it. SN2 is a single backside attack, so the centre turns inside out — inversion. SN1 passes through a planar cation that either face can attack, so both enantiomers appear — racemisation. Optical activity is a property of the whole sample: equal and opposite rotations cancel, which is why a racemic mixture and a meso compound are both inactive, for different reasons.',
};

const THEORY_RECIPES = {
  /* ---------------------------------------------------------------- chapter 2 */

  /* ------------------------------------------------- chapter 6: stereochemistry */
  'o-chirality': [
    rows('direct', [
      { q: 'A carbon atom is a chiral centre when it carries …', a: 'four different groups', why: 'Four different groups make the two mirror images non-superimposable.', re: /four different|4 different/i },
      { q: 'An SN2 reaction at a chiral centre gives …', a: 'inversion of configuration', why: 'The nucleophile attacks from the side opposite the leaving group, so the umbrella turns inside out.', re: /invers|walden/i },
      { q: 'An SN1 reaction at a chiral centre gives …', a: 'a racemic mixture', why: 'The planar carbocation can be attacked from either face, so both enantiomers form in equal amounts.', re: /racem|both enantiomers|equal/i },
      { q: 'A racemic mixture is optically …', a: 'inactive, because the two rotations cancel', why: 'Equal amounts of the + and − forms cancel exactly, so no net rotation is observed.', re: /inactive|cancel|zero/i },
      { q: 'A meso compound is optically inactive because it …', a: 'has an internal plane of symmetry', why: 'The molecule is superimposable on its mirror image even though it contains stereocentres.', re: /plane of symmetr|internal|achiral/i },
      { q: 'How many stereocentres does 2-chlorobutane have?', a: '1', why: 'Only C-2 carries four different groups (H, CH₃, C₂H₅, Cl).' },
      { q: 'Which of these is NOT chiral: CH₃CHClCH₃ or CH₃CHClCH₂CH₃?', a: 'CH₃CHClCH₃', why: 'In CH₃CHClCH₃ two groups on the carbon are identical methyls, so there is no stereocentre.', options: ['CH₃CHClCH₃', 'CH₃CHClCH₂CH₃'] },
    ], (r) => r.q),
    txt('reasoning', 'Why does SN1 give a racemic product while SN2 does not?', 'planar|both faces|either face|racem', ['The SN1 intermediate is a planar carbocation, so the nucleophile can attack from either face.', 'SN2 is a single backside attack, so only the inverted configuration is produced.'], /planar|both faces|either face|racem|carbocation/i),
  ],

  /* ------------------------------------------------- chapter 1: azeotropes */
  't-azeotrope': [
    rows('direct', [
      { q: 'An ideal solution has ΔHmix equal to …', a: '0', why: 'A–A, B–B and A–B interactions are all the same strength, so no heat is absorbed or released.' },
      { q: 'Positive deviation from Raoult’s law means A–B attractions are …', a: 'weaker than A–A and B–B', why: 'Weaker cross-interactions make it easier to escape, so the vapour pressure is higher than predicted.', re: /weaker/i },
      { q: 'Negative deviation from Raoult’s law means A–B attractions are …', a: 'stronger than A–A and B–B', why: 'Stronger cross-interactions hold the molecules in, so the vapour pressure is lower than predicted.', re: /stronger/i },
      { q: 'Ethanol–water at about 95 % shows …', a: 'positive deviation, giving a minimum-boiling azeotrope', why: 'The mixture boils easier than either pure liquid, so distillation cannot concentrate past the azeotrope.', re: /positive.{0,40}minimum|minimum.{0,30}boiling/i },
      { q: 'Acetone–chloroform shows …', a: 'negative deviation, giving a maximum-boiling azeotrope', why: 'Hydrogen bonding between the chloroform H and the acetone O lowers the vapour pressure, so it boils higher.', re: /negative.{0,40}maximum|maximum.{0,30}boiling/i },
      { q: 'Why can ethanol–water not be concentrated beyond 95 % by ordinary distillation?', a: 'an azeotrope forms whose vapour has the same composition as the liquid', why: 'At the azeotrope the vapour and liquid compositions are identical, so no further separation can occur.', re: /azeotrop|same composition|constant boiling/i },
      { q: 'For an ideal solution, ΔVmix is …', a: 'zero', why: 'The molecules pack the same way as in the pure liquids, so the volumes are additive.' },
    ], (r) => r.q),
    txt('reasoning', 'Why does mixing ethanol and water give a HIGHER vapour pressure than Raoult’s law predicts?', 'weaker|hydrogen bond|bonds break', ['Mixing breaks more hydrogen bonds than it forms, because the ethanol–water interaction is weaker than the water–water one.', 'The molecules are less tightly held, so they escape more readily and the vapour pressure rises.'], /weaker|hydrogen bond|break|less tightly|escape/i),
  ],

  /* ------------------------------------------------- chapter 4: lanthanoids */
  't-lanthanoid': [
    rows('direct', [
      { q: 'The lanthanoid contraction is caused by …', a: 'poor shielding of the nuclear charge by the 4f electrons', why: 'The 4f subshell is buried inside the 5s and 5p, so it shields badly and the atom is pulled in steadily.', re: /4f.{0,30}(shield|buried)|shielding|poorly/i },
      { q: 'The common oxidation state of the lanthanoids is …', a: '+3', why: 'The 4f electrons are too buried to take part in bonding, so the 6s² and one 4f electron are lost.', re: /\+?3|iii/i },
      { q: 'Cerium shows an additional stable oxidation state of …', a: '+4', why: 'Ce⁴⁺ gives the 4f⁰ (xenon-like) arrangement, which is extra stable.', re: /\+?4/i },
      { q: 'Europium and ytterbium also show …', a: '+2', why: 'Eu²⁺ is 4f⁷ and Yb²⁺ is 4f¹⁴ — a half-filled or full f subshell.', re: /\+?2/i },
      { q: 'The lanthanoid contraction explains why these two elements are nearly identical in size:', a: 'Zr and Hf', why: 'The contraction from 4d to 5d cancels the size increase, so the two are almost the same and very hard to separate.', re: /zr.{0,12}hf|hf.{0,12}zr/i },
      { q: 'Misch metal is used for …', a: 'lighter flints', why: 'It is about 95 % lanthanoids (mainly cerium) with iron, and sparks when struck.', re: /flint|spark/i },
      { q: 'The actinoids differ from the lanthanoids because their 5f electrons are …', a: 'less buried, so more oxidation states are possible', why: '5f orbitals are more extended, so they take part in bonding and states from +3 to +7 appear.', re: /less buried|more extend|oxid.*\+?7|wider range/i },
    ], (r) => r.q),
    txt('reasoning', 'Why are all the actinoids radioactive while the lanthanoids are not?', 'nuclear|unstable|mass', ['Their nuclei are too large, with an unfavourable neutron-to-proton ratio, so they decay.', 'Radioactivity is a nuclear property, not an electronic one — it has nothing to do with the 5f configuration itself.'], /nucle|unstable|large|neutron|proton/i),
  ],

  /* ------------------------------------------------- chapter 5: CFT detail */
  't-cft-detail': [
    rows('direct', [
      { q: 'In an octahedral field the e₉ orbitals are raised by …', a: '+0.6Δ₀', why: 'They point directly at the ligands, so they feel the most repulsion.', re: /0\.6/ },
      { q: 'In an octahedral field the t₂g orbitals are lowered by …', a: '−0.4Δ₀', why: 'They point between the ligands, so they feel less repulsion and are stabilised.', re: /-?0\.4/i },
      { q: 'Tetrahedral splitting is … of the octahedral splitting.', a: '4/9', why: 'Because it is so much smaller, tetrahedral complexes are always high spin.', re: /4\/9|0\.44/i },
      { q: 'A large Δ₀ (strong field) gives a … complex.', a: 'low-spin', why: 'The gap is bigger than the pairing energy, so the electrons pair in the lower set instead of occupying the upper.', options: ['low-spin', 'high-spin'] },
      { q: 'Square planar geometry is typical of which d configuration?', a: 'd⁸', why: 'Ni²⁺, Pd²⁺, Pt²⁺ and Cu²⁺ are d⁸ and the large splitting in a square planar field suits them.', re: /d8|d⁸/i },
      { q: 'A complex appears purple because it …', a: 'absorbs green-yellow light (you see the complementary colour)', why: 'The d–d transition absorbs one region of the spectrum and the transmitted light is its complement.', re: /complement|absorb/i },
      { q: 'Increasing the oxidation state of the metal …', a: 'increases Δ₀', why: 'A higher charge pulls the ligands closer, which raises the field strength and the gap.', re: /increas|raise|larger|bigger/i },
      { q: 'Which is the largest splitting: tetrahedral, octahedral or square planar?', a: 'square planar', why: 'Removing the two axial ligands raises the equatorial ones much more, so the gap is largest.', options: ['tetrahedral', 'octahedral', 'square planar'] },
    ], (r) => r.q),
    txt('reasoning', 'Why are tetrahedral complexes always high spin?', 'small|4/9|pairing', ['The tetrahedral splitting is only 4/9 of the octahedral value, so Δt is usually smaller than the pairing energy.', 'Electrons therefore spread into the upper set rather than pairing up.'], /small|4\/9|less than|pairing energy|lower/i),
  ],

  /* ------------------------------------------------- chapter 7: ether prep */
  't-ether-prep': [
    rows('direct', [
      { q: 'Ethanol with conc. H₂SO₄ at 413 K gives …', a: 'ethoxyethane (diethyl ether)', why: 'At the lower temperature the substitution wins and two alcohol molecules join through oxygen.', re: /ether|ethoxyethane|diethyl/i },
      { q: 'Ethanol with conc. H₂SO₄ at 443 K gives …', a: 'ethene', why: 'At the higher temperature elimination wins, so the alcohol dehydrates to the alkene.', re: /ethene|ethylene/i },
      { q: 'Williamson synthesis uses …', a: 'sodium alkoxide + a primary alkyl halide', why: 'The alkoxide is the nucleophile and the primary halide the electrophile, in a clean SN2.', re: /alkoxide.*alkyl halide|rona|alkoxide/i },
      { q: 'Williamson synthesis fails with a tertiary halide because …', a: 'the alkoxide acts as a base and elimination takes over', why: 'A tertiary carbon cannot undergo SN2, so the only reaction left is removal of a β-hydrogen.', re: /eliminat|base|sn2.*(not|fail)|too crowded/i },
      { q: 'Methanol over heated Al₂O₃ at 573 K gives …', a: 'dimethyl ether', why: 'The industrial catalytic dehydration of methanol.', re: /dimethyl|ch3och3/i },
      { q: 'Dehydration of an alcohol to an ether gives only …', a: 'symmetrical ethers', why: 'Both halves come from the same alcohol, so the two groups are identical.', re: /symmetrical|symmetric|same/i },
      { q: 'Ethers are cleaved by …', a: 'HI', why: 'Protonation turns the poor leaving group into a good one, and iodide attacks; HBr and HCl are not strong enough.', re: /hi\b|hydrogen iodide/i },
    ], (r) => r.q),
    txt('reasoning', 'Why does the same acid give an ether at 413 K but an alkene at 443 K?', 'elimination|higher temperature|competition', ['Both substitution (to the ether) and elimination (to the alkene) are possible from the same protonated alcohol.', 'Elimination has the higher activation energy, so raising the temperature makes it dominate.'], /eliminat|higher|competition|activation energy|wins/i),
  ],

  /* ------------------------------------------------- chapter 9: cyanides */
  't-cyanides': [
    rows('direct', [
      { q: 'R–X + KCN (alcoholic) gives …', a: 'a nitrile, R–CN', why: 'Ionic KCN means the carbon end attacks, so the carbon is attached to the carbon chain.', re: /nitrile|r.?cn|r.?c≡n/i },
      { q: 'R–X + AgCN gives …', a: 'an isocyanide, R–NC', why: 'Covalent AgCN delivers the nitrogen end, giving the N-attached isomer.', re: /isocyanide|isonitrile|r.?nc/i },
      { q: 'A nitrile hydrolysed with acid gives …', a: 'the carboxylic acid (through the amide)', why: 'R–CN → RCONH₂ → RCOOH; the carbon count is unchanged.', re: /carboxylic|acid|rcooh/i },
      { q: 'An isocyanide hydrolysed with dilute acid gives …', a: 'a primary amine + formic acid', why: 'The nitrogen carries the chain, so hydrolysis frees the amine and the carbon becomes formic acid.', re: /amine.{0,20}formic|formic.{0,20}amine|rnh2/i },
      { q: 'R–CN reduced with LiAlH₄ gives …', a: 'a primary amine, RCH₂NH₂', why: 'The nitrile carbon stays in the chain and simply becomes CH₂NH₂.', re: /primary amine|rch2nh2/i },
      { q: 'R–NC reduced with LiAlH₄ gives …', a: 'a secondary amine, R–NH–CH₃', why: 'The nitrogen already carries the chain, so the methyl becomes the second group.', re: /secondary|rnhch3|nh.?ch3/i },
      { q: 'Heating an isocyanide to 523 K gives …', a: 'the nitrile (isomerisation)', why: 'The isomerisation to the more stable C-attached form is the clearest evidence that the two are isomers.', re: /nitrile|isomeris/i },
      { q: 'Which smells far worse: a nitrile or an isocyanide?', a: 'an isocyanide', why: 'Its stench is famously foul; the nitrile smells pleasant and ether-like.', options: ['a nitrile', 'an isocyanide'] },
    ], (r) => r.q),
    txt('reasoning', 'Why does the same cyanide ion give two different products depending on the metal?', 'ambident', ['Cyanide is ambidentate — it can attack through carbon or through nitrogen.', 'Ionic KCN is dissolved and delivers the carbon; covalent AgCN delivers the nitrogen.'], /ambident|carbon.*nitrogen|ionic|covalent/i),
  ],

  /* ------------------------------------------------- chapter 10: carbohydrates */
  't-carbs': [
    rows('direct', [
      { q: 'Glucose + HI/red P on heating gives …', a: 'n-hexane', why: 'This proves a straight chain of six carbons.', re: /hexane/i },
      { q: 'Glucose + Br₂ water gives …', a: 'gluconic acid', why: 'Bromine water is mild and oxidises only the aldehyde, which proves the C=O is aldehydic.', re: /gluconic/i },
      { q: 'Glucose + conc. HNO₃ gives …', a: 'saccharic acid', why: 'Nitric acid attacks both ends, which proves a primary alcohol is present.', re: /saccharic/i },
      { q: 'Glucose + acetic anhydride gives …', a: 'a pentaacetate', why: 'Five acetyl groups go in, proving five –OH groups.', re: /pentaacetate|penta.?acetate/i },
      { q: 'The α and β forms of glucose both settle at which rotation in water?', a: '+52.5°', why: 'Mutarotation: the two anomers interconvert through the open chain until equilibrium is reached.', re: /52\.5/ },
      { q: 'Sucrose is non-reducing because …', a: 'both anomeric carbons are used in the glycosidic link', why: 'Neither ring can open to expose an aldehyde or ketone, so it cannot reduce Tollens’ or Fehling’s.', re: /anomeric|both|glycosidic/i },
      { q: 'Hydrolysis of sucrose gives a mixture that is …', a: 'laevorotatory (invert sugar)', why: 'Glucose (+52.5°) plus fructose (−92.4°) is net negative, so the sign reverses on inversion.', re: /laevo|levo|invert|negative/i },
      { q: 'Amylose is …', a: 'unbranched α-1,4 and water-soluble, gives blue with iodine', why: 'Amylopectin is the branched, insoluble one with α-1,6 branch points.', re: /unbranch|α.?1,?4|alpha.?1,?4/i },
      { q: 'Cellulose cannot be digested by humans because …', a: 'it has β-1,4 links that our enzymes cannot hydrolyse', why: 'Human amylases are specific for α-linkages; the β geometry does not fit.', re: /beta|β|1,?4/i },
      { q: 'Fructose is a …', a: 'ketohexose', why: 'It has a ketone group and six carbons, and forms a five-membered furanose ring.', re: /ketohexose|ketose/i },
    ], (r) => r.q),
    txt('reasoning', 'Why is the open-chain structure of glucose considered incomplete?', 'mutarotation|schiff|bisulphite', ['It gives no Schiff’s test and forms no bisulphite adduct, so the aldehyde is not free.', 'Its pentaacetate does not react with hydroxylamine, and the two anomers mutarotate — all of which needs a cyclic hemiacetal.'], /mutarotation|schiff|bisulphite|cyclic|hemiacetal|pentaacetate/i),
  ],

  /* ------------------------------------------------- chapter 10: enzymes */
  't-enzymes': [
    rows('direct', [
      { q: 'Enzymes are chemically …', a: 'globular proteins', why: 'Their catalytic power comes from a precise globular shape with an active site.', re: /globular|protein/i },
      { q: 'Enzyme names end in …', a: '-ase', why: 'Invertase, zymase, urease, maltase — the standard suffix.', re: /-?ase/i },
      { q: 'The optimum temperature for most human enzymes is about …', a: '310 K (37 °C)', why: 'Body temperature, where the rate is maximal without denaturation.', re: /310|37/ },
      { q: 'The optimum pH for most enzymes is about …', a: '7.4', why: 'Slightly alkaline; deviations change the charges on the active site.', re: /7\.4/ },
      { q: 'In the lock-and-key model, the substrate fits …', a: 'the active site of the enzyme', why: 'The precise shape of the site is what gives the enzyme its specificity.', re: /active site/i },
      { q: 'Boiling an enzyme destroys its activity because …', a: 'the tertiary structure is denatured, deforming the active site', why: 'The hydrogen bonds holding the shape break above the optimum; the peptide bonds are intact but the site is gone.', re: /denatur|tertiary|shape|active site/i },
      { q: 'Invertase catalyses the hydrolysis of …', a: 'sucrose', why: 'Invertase (sucrase) splits sucrose into glucose and fructose — the inversion of the rotation.', re: /sucrose/i },
      { q: 'Zymase converts …', a: 'glucose into ethanol and CO₂', why: 'Zymase in yeast carries out fermentation.', re: /ethanol|ferment/i },
      { q: 'A competitive inhibitor …', a: 'binds at the active site and blocks the substrate', why: 'It resembles the substrate and occupies the same site, so the effect can be reversed by more substrate.', re: /active site|compet/i },
    ], (r) => r.q),
    txt('reasoning', 'Why does the rate of an enzyme-catalysed reaction fall sharply above the optimum temperature instead of just levelling off?', 'denatur', ['Above the optimum the weak interactions holding the tertiary structure break.', 'The active site loses its shape, so substrate no longer binds — a different, irreversible effect from the ordinary kinetic rise.'], /denatur|shape|tertiary|unfold/i),
  ],

  't-cells': [
    rows('direct', [
      { q: 'In the cell Zn | Zn²⁺ ‖ Cu²⁺ | Cu, which electrode is the anode?', a: 'Zn', why: 'Zinc is oxidised (Zn → Zn²⁺ + 2e⁻), and oxidation happens at the anode.', options: ['Zn', 'Cu'] },
      { q: 'In a galvanic cell, electrons flow through the external wire from …', a: 'anode to cathode', why: 'Electrons are released by oxidation at the anode and consumed by reduction at the cathode.', options: ['anode to cathode', 'cathode to anode'] },
      { q: 'The standard electrode potential of the standard hydrogen electrode is taken as …', a: '0.00 V', why: 'SHE is the reference point of the whole table, defined as zero by convention.' },
      { q: 'What is the main job of the salt bridge?', a: 'to complete the circuit and keep each half-cell electrically neutral', why: 'Without it charge builds up in each compartment and the cell stops within moments.', re: /circuit|neutral|complete|charge/i },
      { q: 'Which species is the strongest oxidising agent: one with E° = +1.51 V or one with E° = +0.34 V?', a: 'the one with E° = +1.51 V', why: 'A high reduction potential means a strong pull on electrons, so a strong oxidising agent.', re: /1\.51|\+1\.51/i },
      { q: 'A very NEGATIVE electrode potential marks a strong …', a: 'reducing agent', why: 'A negative E° means the species gives up electrons easily, so it is readily oxidised — a reducing agent.', options: ['oxidising agent', 'reducing agent'] },
    ], (r) => r.q),
    txt('reasoning', 'Why can a single electrode potential never be measured on its own?', 'reference', ['Only a potential DIFFERENCE can be measured, so every electrode is compared with a reference — the SHE.', 'The measured voltage is the cell voltage, not the absolute potential of one electrode.'], /reference|difference|she|hydrogen/i),
  ],

  't-electrolysis': [
    rows('direct', [
      { q: 'Electrolysis of MOLTEN NaCl gives …', a: 'sodium at the cathode and chlorine at the anode', why: 'There is no water to compete, so Na⁺ is reduced to sodium metal.', re: /sodium.{0,20}chlorine|na.{0,12}cl/i },
      { q: 'Electrolysis of concentrated aqueous NaCl with platinum electrodes gives …', a: 'hydrogen at the cathode and chlorine at the anode', why: 'Water competes at the cathode (hydrogen wins) and chloride is oxidised at the anode; oxygen is thermodynamically easier but kinetically slower.', re: /hydrogen.{0,24}chlorine|h2.{0,12}cl2/i },
      { q: 'Electrolysis of aqueous CuSO₄ with PLATINUM electrodes gives …', a: 'copper at the cathode and oxygen at the anode', why: 'Copper is deposited because Cu is below hydrogen; the anode is inert, so water is oxidised to O₂.', re: /copper.{0,20}oxygen|cu.{0,12}o2/i },
      { q: 'Electrolysis of aqueous CuSO₄ with COPPER electrodes gives …', a: 'copper deposited at the cathode and the anode dissolving', why: 'A reactive anode dissolves in preference to water being oxidised, so the copper simply transfers.', re: /dissolv|anode.{0,20}(dissolv|cu)|copper.{0,20}anode/i },
      { q: 'During electrolysis, oxidation always happens at the …', a: 'anode', why: 'The anode is the electrode where electrons are lost, whatever the type of cell.', options: ['anode', 'cathode'] },
      { q: 'Which ion is NEVER discharged from aqueous solution?', a: 'Na⁺', why: 'Sodium is far above hydrogen in the reactivity series, so water is reduced instead and hydrogen comes off.', options: ['Na⁺', 'Cu²⁺'] },
    ], (r) => r.q),
    txt('reasoning', 'Why does concentrated brine give chlorine at the anode even though oxygen is thermodynamically easier to liberate?', 'overpotential', ['Chlorine evolution is much faster on the electrode than oxygen evolution — the overpotential for O₂ is high.', 'Concentrated chloride also raises the chloride term; combined, the kinetics decide the product.'], /kinetic|overpotential|faster|slower|rate/i),
  ],

  't-batteries': [
    rows('direct', [
      { q: 'In a discharging lead storage battery, the two plates become …', a: 'PbSO₄ (both plates)', why: 'Discharge converts Pb to PbSO₄ at one plate and PbO₂ to PbSO₄ at the other, so both end as lead sulphate.', re: /pbso4|lead sulphate|lead sulfate/i },
      { q: 'The electrolyte in a lead storage battery is …', a: 'dilute H₂SO₄', why: 'About 38 % sulphuric acid; its density falls as the cell discharges, which is how the charge is tested.', re: /h2so4|sulphuric|sulfuric/i },
      { q: 'The dry cell is a … cell.', a: 'primary', why: 'Its electrode reactions are not reversible, so it cannot be recharged.', options: ['primary', 'secondary'] },
      { q: 'The only product of the H₂–O₂ fuel cell is …', a: 'water', why: 'Hydrogen is oxidised and oxygen reduced, and the two combine as H₂O — no CO₂, no pollutant.', re: /water|h2o/i },
      { q: 'The mercury cell gives a constant potential of about …', a: '1.35 V', why: 'Its voltage stays flat through the discharge, which is why it was used in watches and hearing aids.', re: /1\.35/ },
      { q: 'Which cell is continuously FED with reactants rather than storing its energy?', a: 'the fuel cell', why: 'A fuel cell is fed hydrogen and oxygen as it runs; it does not store charge.', re: /fuel/i },
    ], (r) => r.q),
    txt('reasoning', 'Why is the efficiency of a fuel cell higher than that of a heat engine?', 'chemical', ['A heat engine must convert chemical energy into heat first, and the Carnot limit caps that conversion.', 'A fuel cell converts chemical energy directly into electrical energy, so it avoids the heat step.'], /direct|chemical.{0,20}electr|carnot|without.*heat|no heat/i),
  ],

  't-corrosion': [
    rows('direct', [
      { q: 'Rusting of iron requires both …', a: 'oxygen (air) and moisture (water)', why: 'Rusting is electrochemical: oxygen is the cathode reactant and water is the electrolyte.', re: /oxygen.{0,20}(moisture|water)|air.{0,20}water/i },
      { q: 'The formula of rust is …', a: 'Fe₂O₃·xH₂O', why: 'Hydrated iron(III) oxide — the Fe²⁺ first formed is oxidised further by air.', re: /fe2o3|fe₂o₃/i },
      { q: 'In rusting, iron behaves as the …', a: 'anode', why: 'Iron is oxidised to Fe²⁺, which is exactly the anode role.', options: ['anode', 'cathode'] },
      { q: 'Galvanising protects iron because zinc …', a: 'is more reactive and corrodes first (sacrificial protection)', why: 'Zinc gives up its electrons instead of the iron, so the iron survives even where the coating is scratched.', re: /sacrific|more reactive|preferent|corrodes first/i },
      { q: 'Once a tin coating on iron is scratched, the iron rusts …', a: 'faster than unprotected iron', why: 'Tin is less reactive, so it becomes the cathode and the small exposed iron area corrodes rapidly.', re: /faster|more rapidly|quickly/i },
      { q: 'Attaching blocks of magnesium to a buried iron pipeline is called …', a: 'cathodic protection', why: 'The magnesium is sacrificed, giving the iron electrons and keeping it cathodic.', re: /cathodic|sacrificial/i },
    ], (r) => r.q),
    txt('reasoning', 'Why does painting prevent rusting, in electrochemical terms?', 'barrier', ['Paint is a physical barrier that keeps out both oxygen and water.', 'With the electrolyte and the cathode reactant gone, the corrosion cell cannot form.'], /barrier|keeps? out|blocks?|prevents? (air|water|oxygen)|isolat/i),
  ],

  /* ---------------------------------------------------------------- chapter 4 */
  't-dblock': [
    rows('direct', [
      { q: 'Why is Zn NOT regarded as a transition element?', a: 'its d subshell is completely filled in the atom and in Zn²⁺', why: 'A transition element must have an incompletely filled d subshell in the atom or in a common ion; Zn is 3d¹⁰ in both.', re: /full|filled|3d10|complete/i },
      { q: 'The electron configuration of Cr is …', a: '[Ar] 3d⁵ 4s¹', why: 'Half-filled d subshells are extra stable, so one 4s electron moves into 3d.', re: /3d5|3d⁵/ },
      { q: 'The electron configuration of Cu is …', a: '[Ar] 3d¹⁰ 4s¹', why: 'A completely filled d subshell is extra stable, so one 4s electron moves into 3d.', re: /3d10|3d¹⁰/ },
      { q: 'The spin-only magnetic moment for 4 unpaired electrons is …', a: '4.90 BM', why: 'μ = √n(n+2) = √24 = 4.90 BM.', re: /4\.9/ },
      { q: 'Cu²⁺ is coloured but Zn²⁺ is not, because …', a: 'Cu²⁺ has an incomplete d subshell (d–d transitions are possible) while Zn²⁺ is d¹⁰', why: 'Colour in these ions comes from d–d transitions, and a full d subshell has none to make.', re: /d.?d|incomplete|d10|full/i },
      { q: 'Which oxide is ACIDIC: MnO or Mn₂O₇?', a: 'Mn₂O₇', why: 'The highest oxide of a transition metal is acidic; the lower oxides are basic. Mn₂O₇ gives permanganic acid.', options: ['MnO', 'Mn₂O₇'] },
    ], (r) => r.q),
    txt('reasoning', 'Why do transition elements show variable oxidation states while the p-block typically does not?', 'close', ['The (n−1)d and ns orbitals have very similar energies, so electrons from both can take part in bonding.', 'The states that result differ by one electron, which is why consecutive oxidation states appear.'], /similar|close|comparable|both.*(d|s).*electron|d and s/i),
  ],

  't-dblock-cat': [
    rows('direct', [
      { q: 'The positive E° of Cu²⁺/Cu is explained by …', a: 'the high enthalpy of atomisation and ionisation not being repaid by hydration enthalpy', why: 'Copper’s high sublimation and ionisation energies are not compensated by hydration, so the metal is reluctant to form Cu²⁺.', re: /enthalp|atomis|ionis|hydration|sublim/i },
      { q: 'Cr²⁺ is a strong reducing agent because it becomes …', a: 'Cr³⁺ (a stable t₂g³ configuration)', why: 'Losing one electron gives the very stable d³ arrangement, so Cr²⁺ is easily oxidised.', re: /cr3|cr³|d3|t2g/i },
      { q: 'Which is a strong OXIDISING agent: Mn³⁺ or Mn²⁺?', a: 'Mn³⁺', why: 'Mn³⁺ is reduced to the half-filled d⁵ Mn²⁺, which is extra stable.', options: ['Mn³⁺', 'Mn²⁺'] },
      { q: 'The catalyst in the Haber process is …', a: 'iron', why: 'Iron with promoters; the variable oxidation state and large surface let it adsorb and activate nitrogen.', re: /^iron$|^fe$/i },
      { q: 'The catalyst in the contact process is …', a: 'V₂O₅', why: 'Vanadium(V) oxide converts SO₂ to SO₃, passing through a V(IV) intermediate.', re: /v2o5|v₂o₅|vanadium/i },
      { q: 'Interstitial compounds such as TiC are …', a: 'non-stoichiometric, very hard and high melting', why: 'Small atoms occupy holes in the metal lattice, which makes the solid hard and high melting while it stays a conductor.', re: /non.?stoichio|hard|high melting/i },
      { q: 'Misch metal, used for lighter flints, is mainly …', a: 'lanthanoids with iron', why: 'About 95 % lanthanoids, mainly cerium, with iron and traces of sulphur and carbon.', re: /lanthan/i },
    ], (r) => r.q),
    txt('reasoning', 'Why are Zr and Hf so difficult to separate?', 'lanthanoid contraction', ['The lanthanoid contraction cancels the expected size increase from 4d to 5d.', 'Zr and Hf therefore have almost identical radii and very similar chemistry.'], /contraction|same size|identical|similar (radius|size)/i),
  ],

  't-k2cr2o7-prep': [
    rows('direct', [
      { q: 'Chromite ore is fused with Na₂CO₃ and air to give …', a: 'sodium chromate', why: 'The chromium is oxidised to Cr(VI) as Na₂CrO₄; iron stays behind as Fe₂O₃.', re: /chromate|na2cro4/i },
      { q: 'In acid solution the chromate ion turns …', a: 'Orange (dichromate)', why: '2CrO₄²⁻ + 2H⁺ → Cr₂O₇²⁻ + H₂O, and the dichromate ion is orange.', re: /orange/i },
      { q: 'In alkali the dichromate ion turns …', a: 'Yellow (chromate)', why: 'The equilibrium shifts back: alkali removes H⁺, so the yellow chromate dominates.', re: /yellow/i },
      { q: 'Potassium dichromate is obtained from sodium dichromate by adding …', a: 'KCl', why: 'K₂Cr₂O₇ is less soluble than the sodium salt, so it crystallises out.', re: /kcl|potassium chloride/i },
      { q: 'In acid, one mole of K₂Cr₂O₇ accepts how many moles of electrons?', a: '6', why: 'Two Cr(VI) atoms each go to Cr(III): 2 × 3 = 6 electrons.' },
      { q: 'The Cr–O–Cr angle in the dichromate ion is about …', a: '126°', why: 'Two tetrahedra sharing one corner, with an angle of about 126°.', re: /126/ },
    ], (r) => r.q),
    txt('reasoning', 'Why can HCl not be used as the acid medium when K₂Cr₂O₇ is used in a titration?', 'oxidise', ['Dichromate is a strong enough oxidant to oxidise chloride to chlorine.', 'That consumes the titrant and gives a false, high result.'], /chloride|cl.{0,8}(oxid|attack)|oxidise.{0,20}chlor|false|consum/i),
  ],

  't-kmno4-prep': [
    rows('direct', [
      { q: 'Pyrolusite (MnO₂) is fused with KOH in air to give …', a: 'potassium manganate (K₂MnO₄)', why: 'MnO₂ is oxidised to the green manganate(VI) in alkaline air.', re: /manganate|k2mno4/i },
      { q: 'The green manganate ion is converted to the purple permanganate by …', a: 'oxidation (electrolytic, or by disproportionation in acid)', why: 'Mn(VI) → Mn(VII) needs oxidation; in acid the manganate disproportionates instead.', re: /oxid|disproportion|electroly/i },
      { q: 'In acid medium, KMnO₄ takes how many electrons per Mn?', a: '5', why: 'Mn goes +7 → +2, five electrons.' },
      { q: 'In neutral medium, KMnO₄ is reduced to …', a: 'MnO₂ (brown)', why: 'Mn goes +7 → +4, three electrons, and the brown solid is the visible sign.', re: /mno2|manganese dioxide/i },
      { q: 'In strong alkali, KMnO₄ is reduced to …', a: 'manganate, MnO₄²⁻ (green)', why: 'Mn goes +7 → +6, one electron, giving the green manganate.', re: /manganate|mno4/i },
      { q: 'Baeyer’s reagent is …', a: 'cold dilute alkaline KMnO₄', why: 'Cold, dilute and alkaline so it stays gentle: it adds two OH groups instead of breaking the molecule.', re: /cold|dilute|alkaline/i },
      { q: 'KMnO₄ needs no external indicator in titration because …', a: 'it is its own indicator — the end point is a permanent pink', why: 'The first excess of permanganate colours the solution, so the end point is visible.', re: /own indicator|pink|self/i },
    ], (r) => r.q),
    txt('reasoning', 'Why must KMnO₄ solution be used freshly prepared and kept away from organic matter?', 'oxidise', ['It is a strong oxidant and will slowly oxidise dust, cork and organic impurities.', 'That consumes permanganate and lowers the concentration, so the titration reads high.'], /oxid|impur|organic|dust|deteriorat|decompos/i),
  ],

  /* ---------------------------------------------------------------- chapter 5 */
  't-cobalt': [
    rows('direct', [
      { q: '[Co(NH₃)₆]Cl₃ with excess AgNO₃ gives how many moles of AgCl?', a: '3', why: 'All three chlorides are outside the coordination sphere and ionisable, so all three precipitate.' },
      { q: '[Co(NH₃)₄Cl₂]Cl with excess AgNO₃ gives how many moles of AgCl?', a: '1', why: 'Two chlorides are inside the sphere (coordinated) and only the one outside is ionisable.' },
      { q: 'The coordination number of Co in [Co(NH₃)₄Cl₂]Cl is …', a: '6', why: 'Four NH₃ + two Cl inside the sphere = six donor atoms.' },
      { q: '[Co(NH₃)₅NO₂]²⁺ and [Co(NH₃)₅ONO]²⁺ are examples of …', a: 'linkage isomerism', why: 'The ambidentate NO₂⁻ binds through N in one and through O in the other.', options: ['linkage isomerism', 'ionisation isomerism', 'geometrical isomerism'] },
      { q: '[Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅SO₄]Br are examples of …', a: 'ionisation isomerism', why: 'They give different ions in solution, so they precipitate different things with Ba²⁺ and Ag⁺.', options: ['ionisation isomerism', 'linkage isomerism'] },
      { q: 'The trans form of [CoCl₂(en)₂]⁺ is optically …', a: 'inactive (it has a plane of symmetry)', why: 'Only the cis form is chiral; the trans form is superimposable on its mirror image.', re: /inactive|not active|achiral|optically inactive/i },
      { q: 'In a naming, the ligand NO is called …', a: 'nitrosyl', why: 'Neutral NO is nitrosyl; NO₂⁻ is nitro (through N) or nitrito (through O).', re: /nitrosyl/i },
      { q: 'When a complex anion is named, the metal ends in …', a: '-ate', why: 'Ferrate, cuprate, argentate, aurate, stannate — the ending signals an anionic complex.', re: /-?ate/i },
    ], (r) => r.q),
    txt('reasoning', 'What did Werner’s chloride-counting experiment prove about the structure of CoCl₃·nNH₃?', 'two', ['It showed that some chlorides are ionisable and some are not, so the metal has two kinds of valence.', 'The primary valence is satisfied by ions; the secondary valence is the fixed coordination number.'], /primary|secondary|ionis|coordination number|two (kinds|types)/i),
  ],

  't-vbt-cft': [
    rows('direct', [
      { q: '[NiCl₄]²⁻ is tetrahedral and paramagnetic because the hybridisation is …', a: 'sp³', why: 'Chloride is a weak-field ligand, so the d electrons stay unpaired and the 4s/4p set is used: sp³.', re: /sp3|sp³/i },
      { q: '[Ni(CN)₄]²⁻ is square planar and diamagnetic because the hybridisation is …', a: 'dsp²', why: 'Cyanide forces the d electrons to pair, freeing one 3d orbital for dsp² hybridisation.', re: /dsp2|dsp²/i },
      { q: '[Co(NH₃)₆]³⁺ is an inner-orbital complex, so it uses …', a: 'd²sp³', why: 'Inner-orbital means the inner 3d set is used, which also means low spin and diamagnetism.', re: /d2sp3|d²sp³/i },
      { q: '[CoF₆]³⁻ is an outer-orbital complex, so it uses …', a: 'sp³d²', why: 'Fluoride is weak-field, so the electrons stay unpaired and the outer 4d set is used.', re: /sp3d2|sp³d²/i },
      { q: 'In an octahedral field, the lower three d orbitals are called …', a: 't₂g', why: 'They are 0.4Δ₀ below the average, while the upper e₉ pair is 0.6Δ₀ above it.', re: /t2g|t₂g/i },
      { q: 'Tetrahedral splitting Δt is … of the octahedral Δ₀.', a: '4/9', why: 'Because it is much smaller, tetrahedral complexes are always high spin.', re: /4\/9|0\.44|four ninths/i },
      { q: 'In the spectrochemical series, which is the STRONGER field ligand: NH₃ or CN⁻?', a: 'CN⁻', why: 'CN⁻ is at the strong-field end, so it produces a large Δ₀ and low spin.', options: ['NH₃', 'CN⁻'] },
      { q: 'Which ligand is WEAKEST in the spectrochemical series: F⁻ or CO?', a: 'F⁻', why: 'F⁻ is near the weak end (small Δ₀); CO is one of the strongest.', options: ['F⁻', 'CO'] },
    ], (r) => r.q),
    txt('reasoning', 'Why does VBT fail to explain the colour of transition metal complexes?', 'd.?d|splitting|crystal field|cft', ['VBT has no d-orbital splitting, so it has no mechanism for absorbing visible light.', 'That gap is what crystal field theory supplies: Δ₀ sets the wavelength absorbed, and the complement is the colour seen.'], /split|crystal field|no.*(d.?d|transition)|d orbital/i),
  ],

  /* ---------------------------------------------------------------- chapter 6 */
  't-halo-reactions': [
    rows('direct', [
      { q: 'R–X with aqueous KOH gives …', a: 'an alcohol (substitution)', why: 'In water the OH⁻ is a nucleophile and substitutes the halogen.', re: /alcohol|substitut|hydrolysis|r.?oh/i },
      { q: 'R–X with alcoholic KOH and heat gives …', a: 'an alkene (elimination)', why: 'In alcohol the OH⁻ acts as a base and removes a β-hydrogen, so an alkene forms.', re: /alkene|eliminat/i },
      { q: 'CH₃CH₂Br + KCN (alcoholic) gives …', a: 'CH₃CH₂CN (propanenitrile)', why: 'Cyanide is attached through carbon, so the chain gains one carbon.', re: /propanenitrile|ch3ch2cn|c2h5cn|ethyl cyanide/i },
      { q: 'CH₃CH₂Br + AgCN gives …', a: 'CH₃CH₂NC (ethyl isocyanide)', why: 'Silver cyanide attaches through nitrogen, giving the isocyanide — the foul-smelling isomer.', re: /isocyanide|nc\b|isonitrile/i },
      { q: 'Aryl halides are inert to nucleophilic substitution because …', a: 'the C–X bond has partial double-bond character from resonance', why: 'That strengthens the bond, the carbon is sp², a phenyl cation would be far too unstable, and the ring repels nucleophiles.', re: /double.?bond|resonance|sp2|unstable|repel/i },
      { q: 'Chlorobenzene → phenol (Dow’s process) needs …', a: 'NaOH at 623 K and 300 atm', why: 'Very harsh conditions, because the ring must be forced; the product is sodium phenoxide, then phenol on acidification.', re: /623|300 atm|300 atmosphere/i },
      { q: '2,4,6-trinitrochlorobenzene hydrolyses at room temperature because …', a: 'the nitro groups stabilise the carbanion intermediate', why: 'The three nitro groups withdraw electron density, so the intermediate of nucleophilic substitution is stabilised.', re: /nitro.{0,30}(stabilis|stabiliz|withdraw)|stabilis.{0,20}intermediate/i },
      { q: 'Which alkene is the major product of the elimination from 2-bromobutane?', a: 'but-2-ene', why: 'Saytzeff’s rule: the more substituted alkene is more stable, so but-2-ene dominates over but-1-ene.', re: /but.?2.?ene/i },
    ], (r) => r.q),
    txt('reasoning', 'Why does the same reagent KOH give two different products with an alkyl halide?', 'solvent', ['The product is decided by the SOLVENT: water makes the hydroxide a nucleophile (substitution), alcohol makes it a base (elimination).', 'The reagent is identical; the medium changes its role.'], /water|alcohol|solvent|medium|nucleophile.{0,20}base|base.{0,20}nucleophile/i),
  ],

  /* ---------------------------------------------------------------- chapter 8 */
  't-carbonyl-prep': [
    rows('direct', [
      { q: 'A primary alcohol plus copper at 573 K gives …', a: 'an aldehyde', why: 'Catalytic dehydrogenation removes H₂ from the carbinol carbon; a primary alcohol gives the aldehyde.', re: /aldehyde/i },
      { q: 'A secondary alcohol plus copper at 573 K gives …', a: 'a ketone', why: 'The carbinol carbon has only one hydrogen, so a ketone is the product.', re: /ketone/i },
      { q: 'Rosenmund’s reduction uses …', a: 'H₂ over Pd–BaSO₄ (poisoned)', why: 'The catalyst is deliberately poisoned with BaSO₄ and sulphur so that reduction stops at the aldehyde.', re: /pd|palladium|baso4/i },
      { q: 'Toluene + CrO₂Cl₂/CS₂, then H₃O⁺, is …', a: 'Etard’s reaction, giving benzaldehyde', why: 'Chromyl chloride converts the methyl group to a chromium complex, which hydrolysis turns into benzaldehyde.', re: /etard|benzaldehyde/i },
      { q: 'Benzene + CO + HCl with anhydrous AlCl₃/CuCl is …', a: 'the Gattermann–Koch reaction, giving benzaldehyde', why: 'Formyl chloride is generated in place and does Friedel–Crafts formylation.', re: /gattermann|benzaldehyde|formylation/i },
      { q: 'RCN + SnCl₂/HCl, then H₃O⁺, is …', a: 'Stephen’s reduction, giving an aldehyde', why: 'The nitrile is reduced to an imine salt, which hydrolyses to the aldehyde.', re: /stephen|aldehyde/i },
      { q: 'Why is the palladium in Rosenmund’s reaction deliberately poisoned?', a: 'so the reduction stops at the aldehyde and does not go on to the alcohol', why: 'An active catalyst would carry the reduction one step further; poisoning sets the stopping point.', re: /stops?|aldehyde|not.*alcohol|further/i },
    ], (r) => r.q),
    txt('reasoning', 'Why is Friedel–Crafts acylation preferred over Friedel–Crafts alkylation for making a ketone?', 'no rearrangement', ['Acylation introduces the acyl group directly, which becomes the ketone.', 'Unlike alkylation, there is no carbocation rearrangement because the acylium ion is the electrophile.'], /rearrang|acylum|acyl(ium)?|no isomeris/i),
  ],

  't-carbonyl-reactivity': [
    rows('direct', [
      { q: 'Which is the most reactive towards nucleophilic addition: HCHO or CH₃COCH₃?', a: 'HCHO', why: 'Alkyl groups release electrons and crowd the carbon, so every alkyl group added slows the attack.', options: ['HCHO', 'CH₃COCH₃'] },
      { q: 'The order of reactivity towards HCN is …', a: 'HCHO > CH₃CHO > CH₃COCH₃', why: 'Fewer and smaller groups on the carbonyl carbon means faster nucleophilic attack.', re: /hcho.*ch3cho.*ch3coch3/i },
      { q: 'Benzaldehyde is less reactive than ethanal because …', a: 'the ring donates electron density into the carbonyl by resonance', why: 'The resonance donation outweighs the inductive withdrawal, so the carbonyl carbon is less positive.', re: /resonance|donat|less positive|delocalis/i },
      { q: 'RCHO + HCN gives …', a: 'a cyanohydrin', why: 'Cyanide adds to the carbonyl carbon and the oxygen picks up a proton: RCH(OH)CN.', re: /cyanohydrin/i },
      { q: 'NaHSO₃ addition is used to …', a: 'purify a carbonyl compound (the adduct is a solid)', why: 'The bisulphite adduct crystallises, so the carbonyl can be separated and then regenerated.', re: /purif|separat|solid/i },
      { q: '2,4-DNP gives an orange precipitate with …', a: 'an aldehyde or a ketone', why: 'It is the general test for a carbonyl group.', re: /aldehyde.{0,10}ketone|carbonyl|both/i },
      { q: 'RCHO + NH₂OH gives …', a: 'an oxime', why: 'Hydroxylamine condenses with the carbonyl, losing water.', re: /oxime/i },
    ], (r) => r.q),
    txt('reasoning', 'Why is benzaldehyde unable to give the Fehling’s test while it does give Tollens’?', 'aryl', ['Fehling’s needs a strong enough reducing environment, and the aromatic aldehyde is not oxidised under those conditions.', 'Tollens’ (ammoniacal Ag₂O) is mild enough to oxidise it to benzoate, so the silver mirror forms.'], /aromat|aryl|benzo|not.*reduc|mild|less reactive/i),
  ],

  't-acid-strength': [
    rows('direct', [
      { q: 'The strongest of the simple acids is …', a: 'formic acid', why: 'It has no electron-releasing alkyl group to destabilise the anion.', re: /formic|methanoic|hcooh/i },
      { q: 'The correct order of acid strength is …', a: 'HCOOH > CH₃COOH > CH₃CH₂COOH', why: 'Each added alkyl group releases electrons, destabilising the carboxylate.', re: /hcooh.*ch3cooh.*ch3ch2cooh/i },
      { q: 'Chloroacetic acid is stronger than acetic acid because chlorine …', a: 'withdraws electron density and stabilises the anion', why: 'The −I effect spreads the negative charge of the carboxylate.', re: /withdraw|inductive|stabilis|stabiliz/i },
      { q: 'p-Nitrobenzoic acid is stronger than benzoic acid because the nitro group …', a: 'withdraws electron density by resonance', why: 'The nitro group is electron-withdrawing at ortho and para, which stabilises the carboxylate.', re: /withdraw|resonance/i },
      { q: 'NaHCO₃ distinguishes a carboxylic acid from a phenol because …', a: 'only the acid is strong enough to release CO₂', why: 'Phenol is weaker than carbonic acid, so it cannot displace the carbonate.', re: /co2|carbon dioxide|stronger|weaker than carbonic/i },
      { q: 'Which is the more acidic: phenol or acetic acid?', a: 'acetic acid', why: 'The carboxylate is far better stabilised than the phenoxide, so the carboxylic acid is stronger.', options: ['phenol', 'acetic acid'] },
    ], (r) => r.q),
    txt('reasoning', 'Why is acetic acid weaker than formic acid, in terms of the anion?', 'destabilis', ['The methyl group releases electrons towards the carboxylate.', 'That intensifies the negative charge and destabilises the ion, so the acid dissociates less.'], /destabilis|destabiliz|release|intensif|negative charge|electron.?donat/i),
  ],

  't-acid-derivatives': [
    rows('direct', [
      { q: 'The most reactive acid derivative towards hydrolysis is …', a: 'the acid chloride', why: 'Chlorine donates electron density least well, so the carbonyl carbon stays most positive.', re: /acid chloride|rcoCl|acyl chloride/i },
      { q: 'The correct order of reactivity is …', a: 'RCOCl > (RCO)₂O > RCOOR′ > RCONH₂', why: 'Reactivity falls as the attached group donates electrons more effectively into the carbonyl.', re: /rcocl.*2o.*rcoor.*rconh2/i },
      { q: 'An acid chloride can be converted into …', a: 'an anhydride, an ester or an amide (any less reactive derivative)', why: 'The conversions only run downwards on the reactivity ladder, never back up.', re: /anhydride|ester|amide/i },
      { q: 'SOCl₂ is preferred over PCl₅ for making an acid chloride because …', a: 'its by-products SO₂ and HCl are gases, leaving a pure product', why: 'Gaseous by-products escape, so the acid chloride needs no separation.', re: /gas|so2|hcl|pure/i },
      { q: 'Amides need strong acid or alkali and long heating to hydrolyse because …', a: 'nitrogen donates its lone pair strongly, reducing the positive character of the carbonyl carbon', why: 'That resonance donation makes the amide the least reactive derivative.', re: /donat|resonance|lone pair|least reactive/i },
      { q: 'Which reagent converts a carboxylic acid into its acid chloride?', a: 'SOCl₂ (or PCl₅, or PCl₃)', why: 'Thionyl chloride is the standard choice because the products separate cleanly.', re: /socl2|pcl5|pcl3|thionyl/i },
    ], (r) => r.q),
    txt('reasoning', 'Why can an amide not be turned into an acid chloride directly by simple reaction with an acid chloride?', 'one way', ['The reactivity ladder only goes downwards: a less reactive derivative cannot be pushed back up to a more reactive one.', 'Converting an amide up the ladder needs a different route (hydrolysis to the acid first, then SOCl₂).'], /down|ladder|less reactive|not.*up|reverse/i),
  ],

  't-name-reactions': [
    rows('direct', [
      { q: 'RCOCl + H₂/Pd–BaSO₄ gives …', a: 'RCHO', why: 'Rosenmund’s reduction, with the catalyst poisoned so it stops at the aldehyde.', re: /rcho|aldehyde/i },
      { q: 'A carbonyl is reduced to CH₂ by Zn–Hg/conc. HCl. This is …', a: 'Clemmensen reduction', why: 'Clemmensen works in acid; Wolff–Kishner does the same job in base.', re: /clemmensen/i },
      { q: 'A carbonyl is reduced to CH₂ by NH₂NH₂/KOH in ethylene glycol. This is …', a: 'Wolff–Kishner reduction', why: 'The basic route, chosen when the molecule is acid-sensitive.', re: /wolff|kishner/i },
      { q: 'Which reaction needs an α-hydrogen: aldol or Cannizzaro?', a: 'aldol', why: 'The aldol condensation removes an α-H to make the enolate; Cannizzaro needs the absence of α-H.', options: ['aldol', 'Cannizzaro'] },
      { q: 'Benzaldehyde with concentrated NaOH gives benzyl alcohol and sodium benzoate. This is …', a: 'Cannizzaro’s reaction', why: 'No α-hydrogen means it cannot condense with itself, so it disproportionates instead.', re: /cannizzaro/i },
      { q: '2 PhCHO with alcoholic KCN gives …', a: 'benzoin', why: 'The cyanide-catalysed benzoin condensation joins two aldehyde carbons.', re: /benzoin/i },
      { q: 'PhCHO + (CH₃CO)₂O with CH₃COONa gives …', a: 'cinnamic acid', why: 'The Perkin reaction — an aromatic aldehyde with an anhydride and a salt.', re: /cinnamic/i },
      { q: 'Toluene + CrO₂Cl₂ then H₃O⁺ gives …', a: 'benzaldehyde', why: 'Etard’s reaction oxidises the methyl group only as far as the aldehyde.', re: /benzaldehyde/i },
      { q: 'RCH₂COOH + X₂ with red phosphorus gives …', a: 'RCHXCOOH', why: 'Hell–Volhard–Zelinsky halogenates the α-carbon of a carboxylic acid.', re: /rchxcooh|alpha|α/i },
      { q: '2 RCOONa on electrolysis gives …', a: 'R–R + 2CO₂ (+ H₂ at the other electrode)', why: 'Kolbe electrolysis couples the two alkyl groups at the anode.', re: /r.?r|alkane|coupl/i },
    ], (r) => r.q),
    txt('reasoning', 'Why does Cannizzaro’s reaction require the absence of an α-hydrogen?', 'disproportion', ['With an α-hydrogen the aldehyde would undergo aldol condensation instead.', 'Without one it cannot self-condense, so the base attacks the carbonyl and the molecule disproportionates.'], /aldol|condens|no alpha|without alpha|disproportionat/i),
  ],

  't-tests': [
    rows('direct', [
      { q: 'Tollens’ reagent gives a silver mirror with …', a: 'an aldehyde', why: 'Ammoniacal silver nitrate is reduced to silver metal by the aldehyde.', re: /aldehyde/i },
      { q: 'Fehling’s solution gives a red-brown precipitate with …', a: 'an aliphatic aldehyde', why: 'Cu(II) is reduced to Cu₂O; aromatic aldehydes such as benzaldehyde do NOT respond.', re: /aldehyde/i },
      { q: 'Neutral FeCl₃ gives a violet colour with …', a: 'phenol', why: 'Phenols form a coloured iron complex; alcohols do not.', re: /phenol/i },
      { q: 'Which pair does the iodoform test separate: ethanal from propanone, or ethanol from methanol?', a: 'both are separated by it', why: 'Only ethanal and ethanol carry the CH₃CO–/CH₃CH(OH)– unit that gives CHI₃.', re: /both/i },
      { q: 'Bromine water gives a white precipitate with …', a: 'phenol (2,4,6-tribromophenol)', why: 'The ring is so activated that all three positions fill immediately.', re: /phenol|tribromophenol/i },
      { q: 'Lucas reagent turns turbid immediately with a …', a: '3° alcohol', why: 'The most stable carbocation forms fastest, so the insoluble chloride appears at once.', re: /3|tertiary/i },
      { q: 'NaHCO₃ gives effervescence with …', a: 'a carboxylic acid', why: 'CO₂ is released; phenol is too weak an acid to do this.', re: /carboxylic|acid/i },
      { q: 'Chloroethane vs chlorobenzene: boiling with NaOH(aq), acidifying and adding AgNO₃ gives a precipitate with …', a: 'chloroethane only', why: 'Only the alkyl halide hydrolyses to free chloride in aqueous alkali.', re: /chloroethane|alkyl/i },
      { q: 'Biuret test (violet) indicates …', a: 'a peptide bond, so a protein', why: 'The Cu(II) complex with peptide linkages is violet; ninhydrin detects amino acids.', re: /protein|peptide/i },
      { q: 'Iodine solution gives a blue colour with …', a: 'starch', why: 'The starch–iodine complex is blue-black; that is the standard test.', re: /starch/i },
    ], (r) => r.q),
    txt('reasoning', 'Why does benzaldehyde give Tollens’ test but not Fehling’s test?', 'aromat', ['Fehling’s alkaline Cu(II) medium is not strong enough to oxidise an aromatic aldehyde.', 'Tollens’ ammoniacal silver oxide is mild but can still oxidise it to benzoate, giving the mirror.'], /aromat|aryl|not.*oxid|insufficient|weak|milder/i),
  ],

  /* ---------------------------------------------------------------- chapter 9 */
  't-amine-basicity-order': [
    rows('direct', [
      { q: 'The order of basic strength in AQUEOUS solution is …', a: '(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃', why: 'In water, solvation of the conjugate acid and steric hindrance work against the +I effect of the third methyl.', re: /\(ch3\)2nh.*ch3nh2.*\(ch3\)3n/i },
      { q: 'The order of basic strength in the GAS PHASE is …', a: '(CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃', why: 'Without water there is no solvation penalty, so the electron-releasing alkyl groups tell the whole story.', re: /\(ch3\)3n.*\(ch3\)2nh.*ch3nh2/i },
      { q: 'Aniline is a weaker base than ammonia because …', a: 'the lone pair on nitrogen is delocalised into the ring', why: 'Delocalisation makes the lone pair less available, and the anilinium ion is less stabilised.', re: /delocalis|delocaliz|resonance|lone pair/i },
      { q: 'Which is the strongest base: aniline, methylamine or ammonia?', a: 'methylamine', why: 'Aliphatic amine > NH₃ > aniline is the standing order.', options: ['aniline', 'methylamine', 'ammonia'] },
      { q: 'A nitro group on the ring makes aniline …', a: 'less basic', why: 'The nitro group withdraws electron density, making the lone pair even less available.', options: ['more basic', 'less basic'] },
      { q: 'A methyl group on the ring makes aniline …', a: 'more basic', why: 'The methyl group releases electrons and increases electron density on nitrogen.', options: ['more basic', 'less basic'] },
    ], (r) => r.q),
    txt('reasoning', 'Why does the basicity order change when the solvent changes from water to the gas phase?', 'solvation', ['In water the conjugate acid is stabilised by hydrogen bonding to the solvent, and a more substituted ammonium ion is solvated less well.', 'Removing the solvent leaves only the electron-releasing +I effect, which is why the order flips.'], /solvat|hydrat|hydrogen bond|conjugate acid|stabilis|stabiliz/i),
  ],

  /* ---------------------------------------------------------------- chapter 10 */
  't-biomolecules-proteins': [
    rows('direct', [
      { q: 'The primary structure of a protein is …', a: 'the sequence of amino acids', why: 'It is held by covalent peptide bonds, which is why it survives denaturation.', re: /sequence|order of amino/i },
      { q: 'The α-helix and β-pleated sheet are held by …', a: 'hydrogen bonds', why: 'Secondary structure is local folding stabilised by H-bonds between backbone C=O and N–H.', re: /hydrogen bond/i },
      { q: 'Disulphide bridges belong to which level of structure?', a: 'tertiary', why: 'They hold the overall three-dimensional fold, between cysteine side chains.', re: /tertiary/i },
      { q: 'Haemoglobin, with several folded chains, demonstrates …', a: 'quaternary structure', why: 'The assembly of more than one chain is the quaternary level.', re: /quaternary/i },
      { q: 'Denaturation destroys …', a: 'the secondary and tertiary structure, not the primary', why: 'The peptide bonds stay intact; the H-bonds holding the shape break.', re: /secondary.{0,20}tertiary|not.*primary/i },
      { q: 'Fibrous proteins are …', a: 'insoluble and thread-like (keratin, myosin)', why: 'Their long parallel chains are held together so tightly that water cannot disperse them.', re: /insoluble|thread|fibrous/i },
      { q: 'The pH at which an amino acid has no net charge is its …', a: 'isoelectric point', why: 'At that pH it does not migrate in an electric field and is least soluble.', re: /isoelectric/i },
      { q: 'An amino acid in neutral solution exists mainly as a …', a: 'zwitterion', why: 'The –COOH loses a proton to the –NH₂, so the molecule carries both charges.', re: /zwitterion/i },
    ], (r) => r.q),
    txt('reasoning', 'Why is denaturation of a protein not the same as hydrolysis?', 'peptide', ['Denaturation breaks the weak non-covalent interactions that hold the shape; the peptide bonds survive.', 'Hydrolysis actually cleaves the peptide bonds, which destroys the primary structure itself.'], /peptide bond|primary|covalent|hydrolys.*bond/i),
  ],

  't-biomolecules-vitamins': [
    rows('direct', [
      { q: 'Deficiency of vitamin A causes …', a: 'night blindness and xerophthalmia', why: 'Vitamin A is needed for rhodopsin in the retina and for epithelial tissue.', re: /night blindness|xerophthalmia/i },
      { q: 'Deficiency of vitamin C causes …', a: 'scurvy', why: 'Ascorbic acid is needed for collagen synthesis, so gums bleed and wounds fail to heal.', re: /scurvy/i },
      { q: 'Deficiency of vitamin D causes …', a: 'rickets in children and osteomalacia in adults', why: 'Without it calcium absorption fails and the bones soften.', re: /rickets|osteomalacia/i },
      { q: 'Deficiency of vitamin B₁ causes …', a: 'beri-beri', why: 'Thiamine is needed for carbohydrate metabolism in nerves.', re: /beri.?beri/i },
      { q: 'Deficiency of vitamin B₁₂ causes …', a: 'pernicious anaemia', why: 'B₁₂ is needed for red blood cell maturation.', re: /pernicious|anaemia|anemia/i },
      { q: 'The fat-soluble vitamins are …', a: 'A, D, E and K', why: 'They are stored in liver and fat, so deficiency takes time to appear.', re: /a.*d.*e.*k/i },
      { q: 'Deficiency of vitamin K causes …', a: 'increased blood-clotting time', why: 'Vitamin K is required for the synthesis of prothrombin and other clotting factors.', re: /clott|prothrombin/i },
      { q: 'Water-soluble vitamins must be supplied daily because …', a: 'they are excreted in the urine and not stored', why: 'The B group and C dissolve in water, so any excess is lost.', re: /excret|urine|not stored/i },
    ], (r) => r.q),
    txt('reasoning', 'Why does a deficiency of a fat-soluble vitamin take longer to appear than that of a water-soluble one?', 'stored', ['Fat-soluble vitamins are stored in the liver and fatty tissue, so the body draws on reserves.', 'Water-soluble vitamins are not stored — the excess is excreted, so intake must be continuous.'], /stor|reserve|liver|fat|excret/i),
  ],

  't-nucleic': [
    rows('direct', [
      { q: 'The sugar in DNA is …', a: '2-deoxyribose', why: 'One oxygen fewer than ribose, which makes DNA more stable for long-term storage.', re: /deoxyribose/i },
      { q: 'The base present in RNA but not in DNA is …', a: 'uracil', why: 'RNA uses U in place of T; both pair with adenine.', re: /uracil|u\b/i },
      { q: 'A nucleoside consists of …', a: 'a base and a sugar', why: 'Adding a phosphate gives the nucleotide, the monomer of the polymer.', re: /base.*sugar|sugar.*base/i },
      { q: 'Nucleotides in a nucleic acid are joined by …', a: '3′→5′ phosphodiester bonds', why: 'The phosphate links the 3′ carbon of one sugar to the 5′ carbon of the next.', re: /phosphodiester/i },
      { q: 'A–T base pairing involves how many hydrogen bonds?', a: '2', why: 'A–T has two; G–C has three, which is why GC-rich DNA is more stable.' },
      { q: 'G–C base pairing involves how many hydrogen bonds?', a: '3', why: 'Three hydrogen bonds, so a GC-rich region needs more energy to separate.', re: /3|three/i },
      { q: 'The two strands of DNA are …', a: 'antiparallel and complementary', why: 'One runs 5′→3′ and the other 3′→5′, and the base sequences mirror each other.', re: /antiparallel|complementary/i },
      { q: 'The genetic code is read in …', a: 'triplet codons', why: 'Three bases code for one amino acid.', re: /triplet|codon|three bases/i },
    ], (r) => r.q),
    txt('reasoning', 'Why is a GC-rich region of DNA more stable than an AT-rich one?', 'three', ['G–C pairs are held by three hydrogen bonds while A–T pairs have only two.', 'More hydrogen bonds means more energy is needed to separate the strands, so the melting temperature is higher.'], /three|3|hydrogen bond|more energy|higher (melting|temperature)/i),
  ],
};

/* ------------------------------------------------------------------ more whys
 * A theory sheet's pool is the number of DIFFERENT reasons it can ask for, so a
 * handful of rows per sheet is a shallow pool even when the facts are many. These
 * are the second and third "why / which and why" questions each sheet needs, in
 * the students' own terms. */
const EXTRA_WHY = {
  't-cells': [
    ['Which electrode in a working galvanic cell gains mass, and why?', 'the cathode', ['Metal ions are reduced and deposited on the cathode.', 'The anode is oxidised, so it loses mass while the cathode gains it.'], /cathode/i],
    ['Why does the EMF of a cell fall as the reaction proceeds?', 'the reaction quotient rises', ['As products accumulate, Q in the Nernst equation grows and the corrective term increases.', 'The potential falls until Q = K, where the cell is dead and E = 0.'], /equilibri|nernst|quotient|products? (build|accumulat)/i],
  ],
  't-electrolysis': [
    ['Why is sodium never obtained by electrolysing aqueous NaCl?', 'water is reduced instead', ['Water is reduced more easily than Na\u207a, so hydrogen is released at the cathode.', 'Sodium metal requires the molten salt, where there is no water to compete.'], /hydrogen|water|reduc|molten/i],
    ['What is the anode product when aqueous CuSO\u2084 is electrolysed with platinum electrodes, and why?', 'oxygen', ['Platinum is inert, so water is oxidised: 2H\u2082O \u2192 O\u2082 + 4H\u207a + 4e\u207b.', 'With copper electrodes the anode dissolves instead \u2014 that contrast is the point of the question.'], /oxygen|o2|water|h2o/i],
  ],
  't-batteries': [
    ['Which property made the mercury cell suitable for watches: its voltage, or the fact that it stays constant?', 'its voltage stays constant', ['The voltage stays flat through the discharge, unlike the falling voltage of a dry cell.', 'That stability is what a watch or a hearing aid needs.'], /constant|steady|stable|flat/i],
    ['What happens at the lead plate of a lead storage battery during discharge?', 'it becomes PbSO\u2084', ['Lead is oxidised to lead sulphate at the anode, and PbO\u2082 is reduced to PbSO\u2084 at the cathode.', 'Both plates end as PbSO\u2084, which is exactly why the cell can be recharged.'], /pbso4|lead sulphate|lead sulfate/i],
  ],
  't-corrosion': [
    ['Why does iron rust faster near the sea?', 'chloride makes the water a better electrolyte', ['Chloride ions carry current in the water film, so the corrosion cell works more efficiently.', 'Sea air also supplies moisture, so both requirements of rusting are met.'], /chloride|salt|electrolyte|conduct/i],
    ['Which metal is attached to an iron pipeline for cathodic protection?', 'a more reactive one, such as magnesium or zinc', ['A metal more reactive than iron is oxidised in preference, so iron is spared.', 'Zinc is the galvanising metal; magnesium is used for buried pipelines.'], /magnesium|zinc|mg|zn|more reactive/i],
  ],
  't-dblock': [
    ['Why is Sc\u00b3\u207a colourless?', 'it is d\u2070, so there is no d\u2013d transition', ['Sc\u00b3\u207a has no d electrons at all.', 'Without a d electron there is no transition to absorb visible light.'], /d0|d\u2070|no d electron|empty/i],
    ['Why can manganese reach +7 but not +7 with fluorine?', 'oxygen forms multiple bonds', ['Only oxygen (and nitrogen) can form p\u2013d \u03c0 multiple bonds with the metal.', 'Fluorine cannot, so with fluorine the highest fluoride is MnF\u2084.'], /multiple bond|p.?d|pi|\u03c0|oxygen/i],
  ],
  't-k2cr2o7-prep': [
    ['What colour change is seen when NaOH is added to an orange dichromate solution?', 'orange to yellow', ['Alkali removes H\u207a, so the equilibrium shifts towards chromate.', 'Chromate is yellow, which is why the colour is a pH indicator.'], /yellow|chromate/i],
    ['Why is K\u2082Cr\u2082O\u2087 preferred to Na\u2082Cr\u2082O\u2087 as a primary standard?', 'it can be obtained pure and is not hygroscopic', ['It can be crystallised pure, dried and weighed exactly, and it does not absorb water.', 'That is the definition of a primary standard.'], /hygroscopic|pure|dry|weigh/i],
  ],
  't-acid-strength': [
    ['Which is stronger: trichloroacetic acid or monochloroacetic acid?', 'trichloroacetic acid', ['Each chlorine withdraws electron density and stabilises the carboxylate.', 'Three chlorines therefore stabilise it more than one.'], /trichloro/i],
    ['Why is benzoic acid stronger than acetic acid?', 'the ring withdraws electron density', ['The phenyl ring withdraws by induction, which spreads the negative charge of the carboxylate.', 'A phenyl is a stronger withdrawing group than a methyl.'], /ring|phenyl|withdraw|inductive/i],
  ],
  't-acid-derivatives': [
    ['Why does an acid anhydride react less violently with water than an acid chloride?', 'the bridging oxygen donates electrons', ['That oxygen donates a lone pair into both carbonyls, so the carbons are less positive.', 'A smaller positive charge means a slower attack by water.'], /oxygen|donat|resonance|less positive/i],
    ['Which reagents hydrolyse an ester back to the acid and the alcohol?', 'acid or alkali with water', ['Acid hydrolysis is reversible; alkaline hydrolysis is not, because the carboxylate does not react back.', 'That is why soap-making uses alkali.'], /hydrolys|water|naoh|alkali|acid/i],
  ],
  't-amine-basicity-order': [
    ['Why do tertiary amines still dissolve in water even though they have no N\u2013H?', 'the lone pair accepts hydrogen bonds from water', ['Water can donate a hydrogen bond to the nitrogen lone pair.', 'So a 3\u00b0 amine is solvated even though it has nothing to donate.'], /lone pair|accept|hydrogen bond/i],
    ['Which is more basic in water: ethylamine or ammonia, and why?', 'ethylamine', ['The ethyl group releases electrons and raises the electron density on nitrogen.', 'A more available lone pair means a stronger base.'], /ethylamine|ethyl/i],
  ],
  't-dblock-cat': [
    ['Why is Zn\u00b2\u207a not a catalyst in the way Fe\u00b3\u207a is?', 'it has no accessible oxidation state', ['Zinc has only the +2 state in its compounds, so it cannot cycle between oxidation states.', 'Catalysis by these metals depends on that cycle.'], /\+\?2|only.*\+?2|no.*(variable|other) oxidation/i],
    ['Why are the 4d and 5d transition metals almost the same size?', 'the lanthanoid contraction', ['The 5d series follows the lanthanoids, and the contraction cancels the expected increase.', 'Zr and Hf, Nb and Ta, Mo and W are therefore pairs of nearly identical twins.'], /lanthanoid contraction|contraction/i],
  ],
  't-kmno4-prep': [
    ['Why is the permanganate first formed green and not purple?', 'it is manganate(VI)', ['Fusion gives K\u2082MnO\u2084, the green manganate, which still needs oxidation to reach +7.', 'Electrolysis or acid disproportionation then gives the purple permanganate.'], /manganate|vi|\+6/i],
    ['Why is KMnO\u2084 said to be a self-indicator?', 'the end point is a permanent pink', ['The first drop in excess colours the solution pink.', 'No separate indicator is needed, unlike an acid\u2013base titration.'], /pink|excess|own|self/i],
  ],
  't-halo-reactions': [
    ['Why does chlorobenzene not give a precipitate with AgNO\u2083 even after boiling with water?', 'the C\u2013Cl bond is not broken', ['The bond has partial double-bond character, so chloride is never released.', 'That is why boiling water cannot hydrolyse it, while chloroethane gives a white precipitate at once.'], /bond|not.*(broken|ionis)|strong|partial double|no free/i],
    ['Why is a tertiary halide a poor substrate for the Williamson ether synthesis?', 'elimination wins', ['The alkoxide has no room for a backside attack on a tertiary carbon.', 'Instead it removes a \u03b2-hydrogen, so an alkene is the product.'], /eliminat|base|crowded|sn2/i],
  ],
  't-carbonyl-prep': [
    ['Why is catalytic dehydrogenation preferred industrially to oxidation for making an aldehyde?', 'it stops at the aldehyde', ['Dehydrogenation removes H\u2082 without adding oxygen, so no carboxylic acid can form.', 'It also gives clean hydrogen as the other product.'], /stops?|no acid|hydrogen|h2\b|selective/i],
    ['Why does a tertiary alcohol give no carbonyl on heating with copper?', 'no hydrogen on the carbinol carbon', ['The carbinol carbon carries no hydrogen, so it cannot lose H\u2082.', 'It would have to break a C\u2013C bond, which these conditions do not do.'], /no hydrogen|no h\b|c.?c bond|cleav/i],
  ],
  't-carbonyl-reactivity': [
    ['Why is formaldehyde more reactive than any other aldehyde?', 'no alkyl group to release electrons or crowd the carbon', ['Both hydrogens are small and neither releases electron density.', 'The carbonyl carbon stays the most positive and the least hindered.'], /no alkyl|smallest|crowd|positive|hindrance/i],
    ['Why does the bisulphite adduct form only with aldehydes, methyl ketones and small ring ketones?', 'steric hindrance', ['The bisulphite ion is large, so it cannot reach a crowded carbonyl.', 'That is why the test separates aldehydes and methyl ketones from most ketones.'], /steric|large|crowded|hindrance/i],
  ],
  't-cobalt': [
    ['Why does [Co(NH\u2083)\u2086]Cl\u2083 conduct electricity well in water?', 'it gives four ions', ['One complex cation plus three chloride ions all move independently.', 'More ions means better conduction, which is why the number of ionisable chlorides matters.'], /four|4|three chloride|ions?/i],
    ['Why is the cis form of [CoCl\u2082(en)\u2082]\u207a optically active while the trans form is not?', 'the trans form has a plane of symmetry', ['A plane of symmetry makes a molecule superimposable on its mirror image.', 'Only the cis form lacks one, so only the cis form has two non-superimposable mirror images.'], /plane of symmetr|superimpos|achiral/i],
  ],
  't-vbt-cft': [
    ['Why is [CoF\u2086]\u00b3\u207b paramagnetic while [Co(NH\u2083)\u2086]\u00b3\u207a is diamagnetic?', 'the ligand field strength differs', ['Fluoride is weak-field, so the electrons stay unpaired (sp\u00b3d\u00b2).', 'Ammonia is strong enough to pair them, giving the inner-orbital d\u00b2sp\u00b3 complex.'], /weak|strong|field|pair/i],
    ['Why does the same metal ion give different colours with different ligands?', 'the size of \u0394\u2080 changes', ['Different ligands produce different splittings, so a different wavelength is absorbed.', 'The observed colour is the complement of that wavelength.'], /\u0394|delta|splitting|gap|complement/i],
  ],
  't-name-reactions': [
    ['Which would you use on a molecule containing both a ketone and an ester: Clemmensen or Wolff\u2013Kishner?', 'Wolff\u2013Kishner', ['Clemmensen uses hot concentrated acid, which would hydrolyse the ester.', 'Wolff\u2013Kishner is basic, so the ester survives.'], /wolff|kishner|basic|alkaline/i],
    ['Which reaction would you use to convert a ketone to an alkane without touching a nitro group?', 'Clemmensen reduction', ['Clemmensen reduces the carbonyl in acid, and a nitro group would be reduced under those conditions, so it must be done before introducing it \u2014 or the nitro group protected.', 'The mark is for choosing the reagent that suits the rest of the molecule.'], /clemmensen/i],
  ],
  't-tests': [
    ['How would you distinguish methanol from ethanol?', 'iodoform test', ['Only ethanol has the CH\u2083CH(OH)\u2013 unit that gives yellow CHI\u2083 with iodine and alkali.', 'Methanol has no methyl next to the carbon carrying \u2013OH, so it gives no precipitate.'], /iodoform|chi3/i],
    ['How would you distinguish phenol from benzoic acid?', 'NaHCO\u2083', ['Benzoic acid releases CO\u2082 from sodium bicarbonate; phenol is too weak an acid.', 'Iron(III) chloride gives a violet colour with phenol and none with the acid.'], /nahco3|bicarbonate|co2/i],
  ],
  't-biomolecules-proteins': [
    ['Why is glycine the only achiral amino acid?', 'its side chain is a hydrogen', ['The \u03b1-carbon carries two hydrogens, so it has no four different groups.', 'Every other standard amino acid has a distinct side chain.'], /two hydrogens|h\b|symmetr|achiral|side chain.*h/i],
    ['Why does boiling egg white change it permanently?', 'the tertiary structure is denatured irreversibly', ['Heat breaks the hydrogen bonds holding the folded shape, and the unfolded chains aggregate.', 'The peptide bonds survive, but the original fold does not re-form.'], /denatur|unfold|irreversib|aggregat/i],
  ],
  't-biomolecules-vitamins': [
    ['Why is an overdose of vitamin A possible but an overdose of vitamin C is not?', 'A is stored in the liver', ['Fat-soluble vitamins accumulate in liver and fat, so excess is retained.', 'Vitamin C is water-soluble and any excess is excreted in the urine.'], /stor|liver|fat|excret/i],
    ['Which vitamin is needed for blood clotting, and what does deficiency do?', 'vitamin K', ['It is required for the synthesis of prothrombin and other clotting factors.', 'Deficiency lengthens the clotting time.'], /k\b|clott/i],
  ],
  't-nucleic': [
    ['Why is DNA a better long-term store of information than RNA?', 'deoxyribose makes it more stable', ['The absence of the 2\u2032 \u2013OH makes DNA less prone to hydrolysis.', 'Its double-stranded form also allows repair using the complementary strand.'], /deoxy|stable|less.*hydrolys|double/i],
    ['What is the difference between a nucleoside and a nucleotide?', 'the phosphate', ['A nucleoside is base plus sugar; the nucleotide adds the phosphate group.', 'The phosphate is what links one nucleotide to the next in the chain.'], /phosphate/i],
  ],
  't-azeotrope': [
    ['Why can an azeotrope not be separated by fractional distillation?', 'vapour and liquid have the same composition', ['Distillation separates by differences in composition between vapour and liquid.', 'At an azeotrope those compositions are identical, so no separation occurs.'], /same composition|identical|no separation|constant/i],
    ['What are the signs of ΔHmix and ΔVmix for a solution showing negative deviation?', 'both negative', ['Stronger A\u2013B attractions release heat and pull the molecules closer.', 'So the mixture is exothermic and contracts.'], /negative|exotherm|contract/i],
  ],
  't-lanthanoid': [
    ['Why is Ce\u2074\u207a a strong oxidising agent?', 'it wants to return to Ce\u00b3\u207a', ['Ce\u2074\u207a is stable only because it is 4f\u2070, but the +3 state is the normal one for the series.', 'So Ce(IV) readily takes an electron back.'], /\u207a?3|return|normal|gain.*electron/i],
    ['Why are lanthanoid compounds only faintly coloured?', 'the 4f electrons are shielded', ['The 4f orbitals are buried inside the atom, so the transitions are barely affected by the surroundings.', 'Shielded transitions are sharp but weak, so the colours are pale.'], /shield|buried|weak|faint|sharp/i],
  ],
  't-cft-detail': [
    ['Why is [Ni(CN)\u2084]\u00b2\u207b square planar while [NiCl\u2084]\u00b2\u207b is tetrahedral?', 'the ligand field strength', ['Cyanide produces a large splitting, which favours the low-spin square planar arrangement.', 'Chloride is weak-field, so the tetrahedral high-spin form is preferred.'], /field|strong|weak|splitting/i],
    ['Why is a high-spin d\u2075 complex especially stable?', 'it has a half-filled d subshell', ['All five orbitals hold one electron each, so exchange energy is maximised.', 'That is why Mn\u00b2\u207a and Fe\u00b3\u207a are so stable and why Mn\u00b3\u207a is such a strong oxidant.'], /half.?filled|exchange|d5|d\u2075/i],
  ],
  't-ether-prep': [
    ['Why is ether an unsafe solvent to distil to dryness?', 'peroxides form on storage', ['Ethers slowly form explosive peroxides with atmospheric oxygen.', 'Distilling to dryness concentrates them, which is why ether is never evaporated completely.'], /peroxid|explos|oxid/i],
    ['Why does an unsymmetrical ether need the Williamson route?', 'both halves come from one alcohol in dehydration', ['Acid dehydration uses one alcohol twice, so the two groups are identical.', 'Williamson chooses the alkoxide and the halide separately, so the groups can differ.'], /one alcohol|same|two different|separately/i],
  ],
  't-cyanides': [
    ['Why is the nitrile more useful in synthesis than the isocyanide?', 'it adds a carbon to the chain', ['R\u2013X + KCN puts a carbon on the end of the chain, giving one more carbon than the halide.', 'The isocyanide puts nitrogen there, which is a different functional group entirely.'], /add.*carbon|one more|chain/i],
    ['Which of the pair gives a foul smell, and what test does that become?', 'the isocyanide; the carbylamine test', ['A primary amine with CHCl\u2083 and alcoholic KOH gives an isocyanide, which stinks.', 'That smell is the positive result of the carbylamine test.'], /carbylamine|isocyanide/i],
  ],
  't-carbs': [
    ['Why does fructose reduce Tollens\u2019 reagent even though it is a ketone?', 'it isomerises to glucose and mannose in alkali', ['In alkaline solution the ketose rearranges into aldoses through an enediol.', 'The aldose gives the aldehyde reaction, so fructose tests positive.'], /isomeris|alkali|enediol|aldose/i],
    ['Why is cellulose not a source of energy for humans?', 'no enzyme for the β-1,4 link', ['Human amylases are specific for α-linkages.', 'The β geometry does not fit the active site, so the chains pass through undigested as fibre.'], /beta|β|enzyme|1,?4|digest/i],
  ],
  't-enzymes': [
    ['Why is an enzyme called specific?', 'only one substrate fits the active site', ['The active site has a precise shape and charge distribution.', 'Only a substrate that matches it binds productively, which is the lock-and-key idea.'], /shape|fit|active site|lock/i],
    ['What does a competitive inhibitor do, and how can its effect be reversed?', 'it binds the active site; more substrate reverses it', ['It resembles the substrate and occupies the active site.', 'Raising the substrate concentration outcompetes it, so the inhibition is reversible.'], /active site|compet|substrate/i],
  ],
  'o-chirality': [
    ['Why is a racemic mixture optically inactive?', 'the rotations cancel', ['The two enantiomers rotate plane-polarised light by equal amounts in opposite directions.', 'In a 50\u201350 mixture the effects cancel exactly.'], /cancel|equal|opposite/i],
    ['What is the difference between a racemic mixture and a meso compound?', 'a meso compound has a plane of symmetry', ['A racemic mixture is two different molecules in equal amounts.', 'A meso compound is a single molecule that is achiral because of its internal symmetry.'], /plane of symmetr|symmetr|single molecule|internal/i],
  ],
};

for (const [id, list] of Object.entries(EXTRA_WHY)) {
  if (!THEORY_RECIPES[id]) continue;
  for (const [q, a, steps, re] of list) THEORY_RECIPES[id].push(txt('reasoning', q, a, steps, re));
}

export default THEORY_RECIPES;

