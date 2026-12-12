// ============ again: more cases for the reaction formulas with the smallest pools ============
import { pick, txt, choice } from './_helpers.js';

/* An answer that is a "no reaction" verdict cannot be matched by a regex built from
   its own text — that regex matches literally everything. Those rows are graded by
   the shared grader (see src/engine/textgrade.js), which knows the phrase. */
const POSITIVE = /^no reaction$/i;
const C = (fmt, rows, q, key = 'q', reKey = 're') => () => {
  const r = pick(rows);
  // The answer is whichever field the question is about. A row written as
  // { rx: 'R–ONa + R′X', p: 'R–O–R′' } carries its answer in `p`, and reading
  // `r.a` produced a question with NO answer at all (three Williamson / Gabriel /
  // Hoffmann rows) — an unanswerable question is worse than a missing one.
  const ans = r.a !== undefined ? r.a : r.p !== undefined ? r.p : r[Object.keys(r).find((k) => k !== key && k !== reKey && k !== 'why' && k !== 'steps')];
  const out = { fmt, q: typeof q === 'function' ? q(r) : q, a: ans, steps: [r.why || (r.rx ? `${r.rx} → ${ans}` : `Answer: ${ans}`)].filter(Boolean), unit: '', check: (v) => (r[reKey] ? r[reKey] : POSITIVE.test(String(ans)) ? null : new RegExp(String(ans).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')).test(String(v)) };
  // a table of 3-6 possible answers IS the option list
  if (rows.length >= 3 && rows.length <= 6) {
    const uniq = [...new Set(rows.map((x) => String(x.a ?? x.p)).filter(Boolean))];
    const ans = String(out.a);
    if (uniq.length >= 3 && uniq.some((o) => o === ans || ans.startsWith(o) || o.startsWith(ans))) out.options = uniq;
  }
  return out;
};

const EXTRA3 = {
  'o-finkelstein': [
    C('direct', [
      { sub: 'CH₃CH₂CH₂Br', a: 'CH₃CH₂CH₂I', why: 'iodide replaces bromide — the chain is untouched.' },
      { sub: '(CH₃)₂CHI + NaCl', a: 'no reaction', why: 'chloride is the weaker nucleophile and NaCl is insoluble in acetone, so the equilibrium stays put.' },
      { sub: 'CH₃CH₂Cl + NaBr (acetone)', a: 'no reaction', why: 'NaBr is insoluble in acetone, so there is no driving force for the exchange.' },
      { sub: 'CH₃I + KBr (acetone)', a: 'no reaction', why: 'iodide is already the better leaving group and better nucleophile — the reaction runs the other way.' },
      { sub: 'CH₃CH₂CH₂CH₂Cl + NaI (acetone)', a: 'CH₃CH₂CH₂CH₂I', why: 'chloride in, iodide out, on a plain primary chain.' },
      { sub: 'C₆H₅Br + NaI (acetone)', a: 'no reaction', why: 'aryl halides do not undergo nucleophilic substitution.' },
    ], (r) => `What is the organic product of ${r.sub}? (Give a formula or say "no reaction".)`),
  ],
  'o-chloroform': [
    C('direct', [
      { q: 'Chloroform was once used as a general anaesthetic. Which property ended that use?', a: 'liver toxicity', re: /liver|toxic|hepat|damage/i, why: 'It is hepatotoxic and can cause fatal cardiac arrhythmias.' },
      { q: 'Name the reagent mixture that makes chloroform from acetone in the laboratory. (It is the same reagent used in the iodoform test.)', a: 'bleaching powder', re: /bleach|chlorinated lime|caocl2/i, why: 'Acetone + bleaching powder gives CHCl₃; this is the haloform reaction.' },
      { q: 'Give the formula of the antiseptic that chloroform once replaced.', a: 'CHI₃', re: /chi3|chi₃|iodoform/i, why: 'Iodoform was the older antiseptic.' },
      { q: 'In CHCl₃ the three C–Cl bond dipoles add up to a net molecular dipole. Is chloroform polar or non-polar?', a: 'polar', re: /polar/i, why: 'The tetrahedral shape does not cancel the C–H and C–Cl dipoles, so μ ≈ 1.04 D.' },
      { q: 'Which halogen atoms are present in chloroform — give their number.', a: '3', re: /3|three/i, why: 'Chloroform is CHCl₃: one carbon, one hydrogen and three chlorine atoms — the name tells you the number.' },
      { q: 'Chloroform is stored with a small amount of a second liquid. Give its formula.', a: 'C₂H₅OH', re: /c2h5oh|ethanol|ethyl alcohol/i, why: 'About 1 % ethanol destroys any phosgene formed.' },
    ], (r) => r.q),
  ],
  'o-dehydration': [
    () => {
      const r = pick([
        { al: 'ethanol', p: 'ethene' },
        { al: 'pentan-2-ol', p: 'pent-2-ene' },
        { al: '2-methylbutan-2-ol', p: '2-methylbut-2-ene' },
        { al: 'cyclohexanol', p: 'cyclohexene' },
        { al: '3-methylbutan-2-ol', p: '2-methylbut-2-ene' },
        { al: 'pentan-3-ol', p: 'pent-2-ene' },
        { al: 'butan-1-ol', p: 'but-1-ene' },
      ]);
      return { fmt: 'direct', q: `Which alkene is the major product when ${r.al} is dehydrated? (Name it.)`, a: r.p, steps: [`${r.al} − H₂O → ${r.p}`, 'Zaitsev: the more substituted alkene is favoured.'], unit: '', check: (v) => String(v).toLowerCase().replace(/[\s–\-—]/g, '').includes(r.p.replace(/[\s–\-—]/g, '')) };
    },
    C('direct', [
      { q: 'Which acid is used to dehydrate an alcohol in the laboratory? Give its formula.', a: 'H₂SO₄', re: /h2so4|h₂so₄|sulphuric|sulfuric/i, why: 'Concentrated sulphuric acid, about 440 K for ethanol.' },
      { q: 'Name the type of elimination by which an alcohol dehydrates (E1 or E2)?', a: 'E1', re: /e1/i, why: 'It goes through a carbocation for secondary and tertiary alcohols.' },
      { q: 'Which alcohol dehydrates at the lowest temperature — a primary or a tertiary one?', a: 'tertiary', re: /tertiary|3°/i, why: 'The most stable cation forms most easily.' },
      { q: 'Is the dehydration of an alcohol an oxidation, a reduction or neither?', a: 'neither', re: /neither|elimination|not an oxid/i, why: 'The oxidation state of carbon does not change — water is simply lost.' },
    ], (r) => r.q),
  ],
  'o-reimer': [
    C('direct', [
      { q: 'The Reimer–Tiemann reaction needs a strong base. Which ion provides it?', a: 'OH⁻', re: /hydroxide|oh-|oh⁻|naoh/i, why: 'Aqueous NaOH both forms the phenoxide and liberates the carbene.' },
      { q: 'What is the formula of the sodium salt formed before acidification in the Reimer–Tiemann reaction?', a: 'C₆H₄(OH)CHO', re: /c6h4|salicylaldehyde salt|sodium salicyl/i, why: 'The ring keeps its –OH; the new –CHO goes ortho.' },
      { q: 'Name the smell/odour family of salicylaldehyde.', a: 'almond', re: /almond|marzipan|cherry/i, why: 'Salicylaldehyde (2-hydroxybenzaldehyde) is the compound behind the almond/marzipan smell.' },
      { q: 'Besides salicylaldehyde, which POSITIONAL isomer is formed in small amounts? (ortho, meta or para)', a: 'para', re: /para|4-pos/i, why: 'The phenoxide also directs para, giving some p-hydroxybenzaldehyde.' },
      { q: 'Is the Reimer–Tiemann reaction an electrophilic substitution of the ring or a nucleophilic one?', a: 'electrophilic', re: /electrophil/i, why: 'The carbene is the electrophile attacking the activated ring.' },
    ], (r) => r.q),
  ],
  'o-kolbe': [
    C('direct', [
      { q: 'Which alkali metal phenoxide is used in Kolbe’s reaction?', a: 'sodium', re: /sodium|na\b/i, why: 'Sodium phenoxide is the standard substrate.' },
      { q: 'Kolbe’s reaction is carried out under pressure. Give the typical pressure range in atmospheres.', a: '4–7', re: /4.*7|4-7/i, why: '4–7 atm keeps enough CO₂ dissolved to react.' },
      { q: 'Kolbe’s reaction is an example of which broad reaction class on the ring?', a: 'electrophilic substitution', re: /electrophil/i, why: 'CO₂ acts as the electrophile at the ortho position.' },
      { q: 'Name the hospital-use derivative of salicylic acid that is a salt of an alkali metal.', a: 'sodium salicylate', re: /sodium salicyl/i, why: 'Sodium salicylate is used as an analgesic and in dermatology.' },
      { q: 'What happens to the yield if the CO₂ pressure is too low?', a: 'falls', re: /fall|drop|lower|decreas/i, why: 'Less dissolved CO₂ means less electrophile available.' },
    ], (r) => r.q),
  ],
  'o-williamson': [
    C('direct', [
      { rx: 'CH₃CH₂ONa + CH₃CH₂Br', p: 'C₂H₅OC₂H₅' },
      { rx: 'CH₃ONa + CH₃Br', p: 'CH₃OCH₃' },
      { rx: 'C₆H₅ONa + C₂H₅Br', p: 'C₆H₅OC₂H₅' },
      { rx: 'CH₃CH₂CH₂ONa + CH₃I', p: 'CH₃CH₂CH₂OCH₃' },
      { rx: 'CH₃ONa + (CH₃)₂CHBr', p: 'CH₃OCH(CH₃)₂' },
      { rx: 'C₆H₅ONa + C₂H₅I', p: 'C₆H₅OC₂H₅' },
      { rx: 'CH₃CH₂CH₂CH₂ONa + CH₃I', p: 'C₄H₉OCH₃' },
    ], (r) => `What ether is formed from ${r.rx}? (Type the condensed formula.)`, 'q', 're'),
    C('direct', [
      { q: 'Which class of compound is the organic product of a Williamson synthesis — an alcohol or an ether?', a: 'ether', re: /ether|alkoxy/i, why: 'The alkoxide attacks the alkyl halide and the halogen leaves: R–ONa + R′–X → R–O–R′ + NaX, an ether with no O–H left.' },
      { q: 'Is the Williamson synthesis a nucleophilic substitution or an electrophilic addition?', a: 'nucleophilic substitution', re: /nucleophilic|sn2|substitut/i, why: 'The alkoxide is the nucleophile; it displaces halide in SN2.' },
      { q: 'In the Williamson synthesis, does the alkoxide act as a nucleophile or as an electrophile?', a: 'nucleophile', re: /nucleophil|electron pair don/i, why: 'The alkoxide O⁻ donates its electron pair to the carbon bearing the halide.' },
    ], (r) => r.q),
  ],
  'o-ether-cleav': [
    C('direct', [
      { q: 'CH₃OCH₃ + excess HI → which single alkyl iodide? Give its formula.', a: 'CH₃I', re: /ch3i|ch₃i|methyl iod/i, why: 'With excess HI both C–O bonds are cleaved, so one molecule of dimethyl ether gives two molecules of methyl iodide.' },
      { q: 'C₆H₅OC₂H₅ + HI → phenol + which iodide? Give its formula.', a: 'C₂H₅I', re: /c2h5i|c₂h₅i|ethyl iod/i, why: 'The aryl–O bond survives; the ethyl group takes the iodine.' },
      { q: 'Which acid is used to cleave an ether in the laboratory — HCl, HBr or HI?', a: 'HI', re: /hi|hydroiodic/i, why: 'HI is the strongest and fastest of the three.' },
      { q: 'Cleavage of diethyl ether with one mole of HI gives ethanol plus which compound?', a: 'C₂H₅I', re: /c2h5i|ethyl iod|iodoethane/i, why: 'One C–O bond breaks: ethanol + ethyl iodide.' },
      { q: 'Is ether cleavage an SN1 or SN2 process with a methyl ether?', a: 'SN2', re: /sn2/i, why: 'A methyl group cannot form a stable cation, so the iodide attacks directly.' },
    ], (r) => r.q),
  ],
  'o-phenol-br2': [
    C('direct', [
      { q: 'How many bromine atoms does a phenol molecule take up in bromine water?', a: '3', re: /^3$|three/i, why: 'Two ortho positions and one para.' },
      { q: 'Is the 2,4,6-tribromophenol precipitate coloured or white?', a: 'white', re: /white/i, why: 'It is a white (slightly cream) solid.' },
      { q: 'Which functional group of phenol makes the ring so reactive to bromine — give the group.', a: 'OH', re: /oh|hydroxyl/i, why: 'The –OH lone pair donates electron density into the ring.' },
      { q: 'Salicylic acid + bromine water gives which multi-bromo product at the positions still free?', a: 'tribromo', re: /tribromo/i, why: 'The –OH still activates ortho/para, so the free positions brominate.' },
      { q: 'Anisole is brominated with Br₂ in acetic acid. Is the ring more or less reactive than phenol?', a: 'less', re: /less/i, why: 'The methyl group blocks the O’s lone pair somewhat, so anisole is less activated.' },
    ], (r) => r.q),
  ],
  'o-amine-basicity': [
    C('direct', [
      { q: 'Name the strongest base among CH₃NH₂, NH₃ and C₆H₅NH₂.', a: 'CH₃NH₂', re: /methylamine|ch3nh2|methanamine/i, why: 'The +I methyl group raises electron density on N; aniline’s lone pair is delocalised.' },
      { q: 'Which is more basic: ammonia or aniline?', a: 'ammonia', re: /ammonia|nh3/i, why: 'Ammonia has pKb 4.75; aniline has pKb 9.4, because the lone pair on its nitrogen is delocalised into the ring and is not free to accept a proton.' },
      { q: 'Which is more basic: ethylamine or aniline?', a: 'ethylamine', re: /ethylamine|ethanamine/i, why: 'The alkyl group donates; the ring withdraws.' },
      { q: 'Adding a –NO₂ group to aniline makes it a stronger or weaker base?', a: 'weaker', re: /weak/i, why: 'The nitro group pulls electron density out of the ring.' },
      { q: 'In the gas phase, does the basicity order of methylamines follow the number of alkyl groups?', a: 'yes', re: /^y/i, why: 'Without water, only the +I effect matters.' },
      { q: 'Is a quaternary ammonium hydroxide a strong or weak base?', a: 'strong', re: /strong/i, why: 'R₄N⁺OH⁻ is fully dissociated, like NaOH.' },
    ], (r) => r.q),
  ],
  'o-hoffmann': [
    C('direct', [
      { amide: 'N-methylacetamide', p: 'methylamine', note: 'the N-methyl group survives' },
      { amide: '2-methylpropanamide', p: '2-methylpropan-1-amine', note: 'the isobutyl skeleton is kept' },
      { amide: 'phenylacetamide', p: 'benzylamine', note: 'C₆H₅CH₂NH₂' },
      { amide: 'pentanamide', p: 'butylamine', note: 'one carbon is lost' },
      { amide: 'chloroacetamide', p: 'chloromethylamine', note: 'the Cl stays on the chain' },
    ], (r) => `${r.amide} + Br₂/KOH → ? Give the amine.`),
    C('direct', [
      { q: 'Which reagent, besides Br₂, is used in the Hofmann bromamide degradation? Give its formula.', a: 'KOH', re: /koh|potassium hydrox/i, why: 'Alcoholic or aqueous KOH is used with bromine.' },
      { q: 'Into which inorganic carbon compound does the lost carbon end up?', a: 'carbonate', re: /carbonate|co3|co₂|co2|co\(3\)/i, why: 'The carbonyl carbon leaves as K₂CO₃.' },
    ], (r) => r.q),
  ],
  'o-gabriel': [
    C('direct', [
      { rx: 'CH₃CH₂CH₂CH₂Br', p: 'butylamine' },
      { rx: '(CH₃)₂CHBr', p: 'isopropylamine', note: 'branched, but still primary' },
      { rx: 'CH₃CH₂I', p: 'ethylamine' },
      { rx: 'CH₃CH₂CH₂CH₂CH₂Br', p: 'pentylamine' },
      { rx: 'C₆H₅CH₂CH₂Cl', p: '2-phenylethylamine' },
    ], (r) => `Gabriel synthesis with ${r.rx} then hydrolysis gives which amine? (Name it.)`),
    C('direct', [
      { q: 'Which reagent, other than phthalimide, is needed to make potassium phthalimide? Give its formula.', a: 'KOH', re: /koh|potassium hydrox/i, why: 'Phthalimide is acidic enough to be deprotonated by KOH.' },
      { q: 'Is the Gabriel product a primary, secondary or tertiary amine?', a: 'primary', re: /primary|1°/i, why: 'Only one alkyl group can ever attach — that is the whole point.' },
    ], (r) => r.q),
  ],
  'o-hno2': [
    C('direct', [
      { q: 'Benzenediazonium chloride is stable only when cold. Give the temperature range used, in kelvin.', a: '273–278 K', re: /27[3-8]|0-5/i, why: 'Above about 278 K it decomposes to phenol and nitrogen.' },
      { q: 'Which acid is used with NaNO₂ to generate nitrous acid in diazotisation?', a: 'HCl', re: /hcl|hydrochloric/i, why: 'HCl is standard, giving the chloride salt directly.' },
      { q: 'Ethylamine + HNO₂ → ethanol + which gas? Give its formula.', a: 'N₂', re: /n2|n₂|nitrogen/i, why: 'The unstable diazonium loses nitrogen at once.' },
      { q: 'What is the colour of the N-nitrosamine formed from dimethylamine?', a: 'yellow', re: /yellow/i, why: 'N-nitrosodimethylamine is a yellow oil.' },
      { q: 'Does a tertiary amine give a nitroso compound with nitrous acid?', a: 'no', re: /^no/i, why: 'No N–H to nitrate; it just forms a nitrite salt.' },
      { q: 'Name the coupling reaction that converts a diazonium salt into an azo dye.', a: 'coupling', re: /coupl/i, why: 'Electrophilic coupling onto an activated ring.' },
    ], (r) => r.q),
  ],
  'o-azo': [
    C('direct', [
      { q: 'Name the class of compound formed when a diazonium salt couples with an activated aromatic ring.', a: 'azo dye', re: /azo/i, why: 'The –N=N– link is the chromophore.' },
      { q: 'Is the coupling of a diazonium salt with naphthol done in acid or alkali?', a: 'alkali', re: /alkal|basic/i, why: 'The naphthoxide ion is far more reactive than naphthol.' },
      { q: 'What colour is the dye from benzenediazonium chloride and aniline?', a: 'yellow', re: /yellow/i, why: 'The aniline couple gives a yellow azo dye.' },
      { q: 'Azo dyes owe their colour to which kind of conjugation — extended or localised?', a: 'extended', re: /extend|extensive|long/i, why: 'Long conjugated paths absorb visible light.' },
      { q: 'Which two aromatic partners are the classic pair for methyl orange?', a: 'sulphanilic acid and N,N-dimethylaniline', re: /sulphanil|dimethylanil|methyl orange/i, why: 'Diazotised sulphanilic acid + dimethylaniline.' },
    ], (r) => r.q),
  ],
  'o-aniline-protect': [
    C('direct', [
      { q: 'In the protection sequence, which compound is the intermediate after acetylation?', a: 'acetanilide', re: /acetanilid/i, why: 'Aniline + acetyl chloride → acetanilide.' },
      { q: 'Acetanilide is nitrated. Where does the nitro group go — ortho/para or meta?', a: 'ortho/para', re: /ortho|para|o\/p/i, why: 'The –NHCOCH₃ is still an o/p director, just weaker.' },
      { q: 'Why is acetic anhydride preferred over acetyl chloride in practice?', a: 'gentler', re: /mild|gentl|less|cheap|safe/i, why: 'It is less violent and cheaper, and does not make HCl fumes.' },
      { q: 'After bromination of acetanilide, which product dominates — para-bromoacetanilide or ortho?', a: 'para', re: /para|4-pos/i, why: 'The bulky –NHCOCH₃ group blocks the position next to it, so bromine goes para; the amide also keeps the ring from over-brominating.' },
      { q: 'Besides acetylation, name one other way to reduce the reactivity of aniline’s ring.', a: 'salt formation', re: /salt|protonat|benzenediazonium|nitration control/i, why: 'Protonating it to the anilinium ion deactivates the ring completely.' },
    ], (r) => r.q),
  ],
  'o-bond': [
    C('direct', [
      { q: 'Protein chains are held in their folded shape mainly by which weak bonds — hydrogen bonds or covalent bonds?', a: 'hydrogen bonds', re: /hydrogen|h-bond/i, why: 'Folding is stabilised by H-bonds, ionic bridges and hydrophobic contacts.' },
      { q: 'Which linkage in a protein survives boiling and needs an enzyme to break?', a: 'peptide', re: /peptide|amide/i, why: 'Denaturing does not hydrolyse covalent peptide bonds.' },
      { q: 'Disaccharides are joined by which linkage — glyco-sidic or peptide?', a: 'glycosidic', re: /glycosid/i, why: 'Anomeric carbon to anomeric carbon, with loss of water.' },
      { q: 'In DNA, which sugar–phosphate linkage repeats along the backbone?', a: 'phosphodiester', re: /phosphodiester/i, why: 'Each phosphate bridges two sugars.' },
      { q: 'Is a peptide bond formed with loss of water or gain of water?', a: 'loss', re: /loss|removal|condens/i, why: 'It is a condensation (dehydration) reaction.' },
    ], (r) => r.q),
  ],
};

export default EXTRA3;
