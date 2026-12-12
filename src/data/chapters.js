/**
 * THE SYLLABUS SPINE — one list that orders the notes AND the questions.
 *
 * The sheet grew chapter by chapter over many rounds, so its entries sat in
 * whatever order they were written, and the question bank was in units but not
 * in any order a student could recognise as "the book". Reading notes in one
 * order and answering questions in another is twice the work for no reason.
 *
 * So there is now exactly one ordered description of the syllabus — the ten
 * ISC chapters, each split into the sections the Score-Fast notes use, then the
 * appendix of name reactions / tests / conversions. Both sides read from it:
 *
 *   • every sheet entry carries `ch` (chapter number) and `sec` (section id),
 *     and the sheet renders in (ch, section, position) order;
 *   • every question is filed into a section of its chapter by keyword, and
 *     the practice list, the deck and the section chips all follow that order.
 *
 * `kw` holds the words that identify a section. They are matched against the
 * question's topic and wording, first match wins, so order inside `sections`
 * matters: put the specific sections before the broad ones.
 */

export const CHAPTERS = [
  {
    no: 1, unit: 'solutions', name: 'Solutions',
    sections: [
      { id: 'conc', prio: 40, title: 'Concentration terms', kw: [/molarity|molality|mole fraction|normality|ppm|dilution|concentration|w\/v|w\/w/i] },
      { id: 'solubility', prio: 20, title: 'Solubility, Henry’s law and vapour pressure', kw: [/henry|solubility|dissolv|vapour pressure|raoult|ideal solution|azeotrop|positive deviation|negative deviation|bubble|dew/i] },
      { id: 'colligative', prio: 10, title: 'Colligative properties — the four and their formulas', kw: [/colligative|osmotic|osmosis|reverse osmosis|depression|elevation|freezing|boiling point|kf|kb|isotonic/i] },
      { id: 'abnormal', prio: 20, title: 'Molar mass, van’t Hoff factor and abnormal mass', kw: [/van.?t hoff|abnormal|association|dissociation|degree of|i *=|molar mass|rlvp|relative lowering/i] },
    ],
  },
  {
    no: 2, unit: 'electro', name: 'Electrochemistry',
    sections: [
      { id: 'conduct', title: 'Conductance, Kohlrausch and molar conductivity', kw: [/kohlrausch|conductance|conductivity|molar conductivity|lambda|resistance|cell constant|degree of dissociation/i] },
      { id: 'cells', title: 'Galvanic cells, EMF and the standard electrode', kw: [/galvanic|cell notation|cell representation|cell emf|emf|electrode potential|she|salt bridge|not a correct cell|cell e/i] },
      { id: 'nernst', title: 'Nernst equation, ΔG and equilibrium', kw: [/nernst|spontan|sponaneity|Δg|equilibrium constant|drop in emf|cell reaction/i] },
      { id: 'batteries', title: 'Batteries and fuel cells', kw: [/batter|dry cell|mercury cell|lead storage|fuel cell|nicad|primary|secondary/i] },
      { id: 'faraday', title: 'Electrolysis and Faraday’s laws', kw: [/faraday|electrolys|electrolysis|charge|current.*time|coulomb|products of electrolysis|electrode product/i] },
      { id: 'corrosion', title: 'Corrosion and its prevention', kw: [/corros|rust|galvanis|sacrificial|anodis|cathodic protection/i] },
    ],
  },
  {
    no: 3, unit: 'kinetics', name: 'Chemical Kinetics',
    sections: [
      { id: 'rate', prio: 40, title: 'Rate of reaction, rate law and order', kw: [/rate law|rate expression|\border\b|units of k|average rate|rate constant|molecularity|order vs|instantaneous|rate of (?:the )?reaction/i] },
      { id: 'integrated', prio: 20, title: 'Integrated rate laws, half-life and graphs', kw: [/half.?life|integrated rate|\bgraph\b|\bplot\b|zero.?order|first.?order|pseudo|radioactive|\bk *=|\[A\]|percentage complete|% complete/i] },
      { id: 'arrhenius', prio: 10, title: 'Arrhenius, activation energy and temperature', kw: [/arrheni|activation energy|temperature coefficient|\btemperature\b|energy of activation|\b1\/T\b|temperat[^.]{0,60}doubles?|doubles?[^.]{0,40}(?:temperat|\d+\s*K\b)/i] },
      { id: 'mechanism', prio: 15, title: 'Mechanism, collision theory and catalysts', kw: [/mechanism|collision|catalyst|catalys|slow step|rate determining|intermediate/i] },
    ],
  },
  {
    no: 4, unit: 'dfblock', name: 'd and f Block Elements',
    sections: [
      { id: 'config', title: 'Configuration and general properties', kw: [/configuration|scandium|zinc|copper|transition|trend|ionisation enthalpy|atomic radius|melting point/i] },
      { id: 'oxstate', title: 'Oxidation states, colour, magnetism and E°', kw: [/oxidation state|colour|color|magnetic|μ|unpaired|electrode potential|e°|lanthanoid contraction|zinc & copper/i] },
      { id: 'reagents', title: 'K₂Cr₂O₇ and KMnO₄', kw: [/k2cr2o7|kmno4|dichromate|permanganate|mno4|cr2o7|baeyer/i] },
      { id: 'lanthanoid', title: 'Lanthanoids and actinoids', kw: [/lanthan|actinoid|lanthanoid|cerium|4f|5f/i] },
      { id: 'interstitial', title: 'Interstitial compounds, alloys and catalysis', kw: [/interstitial|alloy|misch|catalysis|catalyst|steel/i] },
    ],
  },
  {
    no: 5, unit: 'coord', name: 'Coordination Compounds',
    sections: [
      { id: 'oxstate', title: 'Oxidation state and magnetism of the complex', kw: [/oxidation state|magnetic|μ|spin.?only|unpaired|charge on the complex|oxidation number/i] },
      { id: 'werner', title: 'Werner, coordination number and ligands', kw: [/werner|coordination number|ligand|denticity|chelate|ambidentate|primary valence|secondary valence/i] },
      { id: 'naming', title: 'IUPAC naming and formulas', kw: [/iupac|naming|nomenclature|formula of|name the complex/i] },
      { id: 'isomerism', title: 'The types of isomerism', kw: [/isomeris|optical|geometrical|linkage|ionisation|coordination isomer|solvate|enantiomer|chiral/i] },
      { id: 'bonding', title: 'VBT, CFT and hybridisation', kw: [/vbt|cft|hybrid|spectrochemical|inner orbital|outer orbital|dsp|sp3d|t2g|crystal field|high spin|low spin/i] },
      { id: 'ean', title: 'EAN and stability', kw: [/ean|effective atomic|stability|stable complex|18.?electron/i] },
      { id: 'uses', title: 'Applications and importance', kw: [/application|importance|edta|chlorophyll|haemoglobin|photograph|chelate therapy|uses? of/i] },
    ],
  },
  {
    no: 6, unit: 'halo', name: 'Haloalkanes and Haloarenes',
    sections: [
      { id: 'classify', title: 'Classification, nomenclature and preparation', kw: [/classification|nomenclature|preparation|prepar|from alcohol|from alkane|halogenation|isomer of|structural isomer|number of isomers|kcn|nacn|c#n|structure of/i] },
      { id: 'sn', prio: 20, title: 'Nucleophilic substitution — SN1 and SN2', kw: [/sn1|sn2|nucleophilic substitution|bimolecular|unimolecular|hydrolysis|hydrolysed|rate of|finkelstein|swarts|ambident|alkyl fluoride|alkyl iodide|allyl chloride|allylic/i] },
      { id: 'stereo', prio: 20, title: 'Stereochemistry — chirality, enantiomers, R/S', kw: [/chiral|chirality|enantiomer|optical activity|stereocent|stereoisomer|racemic|dextro|laevo|r\/s|inversion of configuration|retention|plane of symmetry/i] },
      { id: 'elim', title: 'Elimination, Saytzeff and addition orientation', kw: [/eliminat|saytzeff|dehydrohalogenat|alkene from|zaitsev/i] },
      { id: 'grignard', prio: 30, title: 'Grignard reagent and coupling reactions', kw: [/grignard|wurtz|fittig|rmgx|mg ?\/ ?ether|coupling|organometallic/i] },
      { id: 'aryl', title: 'Haloarenes and their reactions', kw: [/aryl|haloarene|chlorobenzene|dow|sandmeyer|wurtz.?fittig|fittig/i] },
      { id: 'poly', title: 'Chloroform, freons, DDT and polyhalogen compounds', kw: [/chloroform|freon|ddt|polyhalogen|phosgene|carbylamine|iodoform|chcl3|cfc/i] },
      { id: 'convert', prio: 10, title: 'Conversions and multi-step sequences', kw: [/convert|conversion|carry out|sequence|how would you obtain|how will you|prepare .* from/i] },
      { id: 'props', title: 'Physical properties and uses', kw: [/boiling point|solubility|density|property|properties|uses/i] },
    ],
  },
  {
    no: 7, unit: 'alcohol', name: 'Alcohols, Phenols and Ethers',
    sections: [
      { id: 'alc-prep', prio: 40, title: 'Alcohols — preparation and properties', kw: [/alcohol|oxide|propene|ethene|hydration|esterification|dehydration|victor meyer|pcc|k2cr2o7|oxidat|industrial|manufactur/i] },
      { id: 'lucas', prio: 10, title: 'Lucas test, distinction and classes of alcohol', kw: [/lucas|distinguish|distinct|1°, 2°|primary.*secondary|classes of alcohol/i] },
      { id: 'phenol', prio: 30, title: 'Phenol — acidity and reactions', kw: [/phenol|kolbe|reimer|tiemann|fecl3|picric|cumene|acidity|acid strength|salicylic|anisole|bromine water|zn dust|nitrophenol|cresol/i] },
      { id: 'ether', prio: 20, title: 'Ethers and Williamson synthesis', kw: [/\bether|williamson|cleavage|\bhi\b|phosgene|alkoxide|ethoxide/i] },
      { id: 'convert', prio: 10, title: 'Conversions and multi-step sequences', kw: [/\bconvert|\bconversion|sequence|carry out the following/i] },
    ],
  },
  {
    no: 8, unit: 'aldehydes', name: 'Aldehydes, Ketones and Carboxylic Acids',
    sections: [
      { id: 'prep', title: 'Preparation of aldehydes and ketones', kw: [/prepar|rosenmund|stephen|etard|gattermann|catalytic dehydrogenation|ozonolysis|hydrat/i] },
      { id: 'addition', title: 'Nucleophilic addition and reactivity', kw: [/nucleophilic addition|addition|hcn|bisulphite|grignard|reactivity of carbonyl|relative reactivity/i] },
      { id: 'oxidation', title: 'Oxidation, reduction and the tests', kw: [/tollens|fehling|iodoform|oxidation|reduction|clemmensen|wolff|kishner|oxidising agent|distinguish|test/i] },
      { id: 'named', title: 'Named reactions — aldol, Cannizzaro, benzoin, Perkin', kw: [/aldol|cannizzaro|benzoin|perkin|condensation|disproportionat/i] },
      { id: 'convert', prio: 10, title: 'Conversions and multi-step sequences', kw: [/\bconvert|\bconversion|sequence|carry out the following/i] },
      { id: 'acid', title: 'Carboxylic acids — acidity and derivatives', kw: [/acid strength|acidity|carboxylic|ester|amide|acid chloride|anhydride|decarboxyl|soda lime|hunsdiecker|hvz|hell.?volhard|kolbe electrolysis/i] },
    ],
  },
  {
    no: 9, unit: 'amines', name: 'Organic Compounds containing Nitrogen',
    sections: [
      { id: 'prep', title: 'Preparation of amines', kw: [/prepar|ammonolysis|gabriel|hofmann|hoffmann|nitrile|mendius|reduction of nitro/i] },
      { id: 'basicity', title: 'Basicity and physical properties', kw: [/basicity|basic|boiling point|solubility|order of basic/i] },
      { id: 'reactions', title: 'Reactions and the tests for 1°, 2°, 3°', kw: [/acylation|hinsberg|carbylamine|nitrous acid|hno2|n-nitroso|electrophilic substitution|bromine water|aniline/i] },
      { id: 'diazonium', title: 'Diazonium salts and coupling', kw: [/diazonium|diazotis|coupling|azo dye|sandmeyer|balz|schiemann|gattermann/i] },
      { id: 'cyanide', title: 'Cyanides and isocyanides', kw: [/cyanide|isocyanide|nitrile|r.?c≡n/i] },
      { id: 'convert', prio: 10, title: 'Conversions and multi-step sequences', kw: [/\bconvert|\bconversion|sequence|carry out the following/i] },
    ],
  },
  {
    no: 10, unit: 'bio', name: 'Biomolecules',
    sections: [
      { id: 'carbs', title: 'Carbohydrates — glucose, sucrose, starch', kw: [/carbohydrat|glucose|fructose|sucrose|maltose|lactose|starch|cellulose|glycogen|sugar|mutarotation|glycosidic|polysacchar|oligosacchar/i] },
      { id: 'protein', title: 'Amino acids, peptides and protein structure', kw: [/amino acid|peptide|protein|zwitterion|isoelectric|denaturation|fibrous|globular|biuret|ninhydrin/i] },
      { id: 'enzyme', title: 'Enzymes', kw: [/enzyme|invertase|zymase|urease|pepsin|amylase|catalyst in the body|lock.and.key/i] },
      { id: 'vitamin', title: 'Vitamins and deficiency diseases', kw: [/vitamin|scurvy|rickets|beri|anaemia|xerophthalmia/i] },
      { id: 'nucleic', title: 'Nucleic acids — DNA and RNA', kw: [/dna|rna|nucleic|nucleotide|nucleoside|base pair|phosphodiester|codon/i] },
      { id: 'hormone', title: 'Hormones and lipids', kw: [/hormone|lipid|fat|oil|steroid|cholesterol/i] },
    ],
  },
];

/** The last chapter of the notes is the appendix, not a syllabus chapter. */
export const APPENDIX = {
  no: 11, unit: 'appendix', name: 'Appendix — reactions, tests, conversions',
  sections: [
    { id: 'named', title: 'Name reactions at a glance' },
    { id: 'tests', title: 'Distinguishing tests' },
    { id: 'convert', title: 'Common conversions' },
  ],
};

export const CH_BY_UNIT = Object.fromEntries(CHAPTERS.map((c) => [c.unit, c]));
export const CH_BY_NO = Object.fromEntries(CHAPTERS.map((c) => [c.no, c]));

/** Section index (its position) — how both sides sort inside a chapter. */
export function sectionIndex(chNo, secId) {
  const ch = CH_BY_NO[chNo];
  if (!ch) return 99;
  if (secId === MIXED.id) return 90;
  const i = ch.sections.findIndex((s) => s.id === secId);
  return i === -1 ? ch.sections.length : i;   // unknown → after the known ones
}

export function sectionTitle(chNo, secId) {
  if (secId === MIXED.id) return MIXED.title;
  const ch = CH_BY_NO[chNo];
  if (!ch) return '';
  const s = ch.sections.find((x) => x.id === secId);
  return s ? s.title : '';
}

/**
 * File a question into a section of its chapter.
 * First matching keyword wins; anything unmatched lands in the chapter's last
 * section, which is where the mixed "compare these / convert this" items belong.
 */
/** Questions that compare chapters or convert across them have no home section. */
export const MIXED = { id: 'mixed', title: 'Mixed and synoptic questions' };

export function sectionFor(unit, text) {
  const ch = CH_BY_UNIT[unit];
  if (!ch) return null;
  const t = String(text || '');
  // `prio` breaks the tie between a narrow section and a broad one that would
  // also match: the narrow sections are tried first, but they still RENDER in
  // reading order. Without it, "rate" (a word in almost every kinetics
  // question) would swallow half-life and Arrhenius along with the rate law.
  const order = ch.sections.slice().sort((a, b) => (a.prio ?? 50) - (b.prio ?? 50));
  for (const s of order) {
    if (!s.kw) continue;
    for (const re of s.kw) if (re.test(t)) return s.id;
  }
  return MIXED.id;
}

/** Comparator: chapter number, then section position, then whatever is left. */
export function syllabusCompare(a, b) {
  if (a.ch !== b.ch) return a.ch - b.ch;
  const d = sectionIndex(a.ch, a.sec) - sectionIndex(b.ch, b.sec);
  if (d) return d;
  return (a.pos ?? 0) - (b.pos ?? 0);
}
