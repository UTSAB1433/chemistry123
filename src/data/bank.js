// ============ question bank ============
import solutions from './q-solutions.js';
import electro from './q-electro.js';
import kinetics from './q-kinetics.js';
import dfblock from './q-dfblock.js';
import coord from './q-coord.js';
import halo from './q-halo.js';
import alcohol from './q-alcohol.js';
import aldehydes from './q-aldehydes.js';
import amines from './q-amines.js';
import bio from './q-bio.js';

// Past-paper extension decks (ISC 2016-2026 specimen/board, CBSE, NCERT, question banks),
// filtered so that every item lies inside the ISC 2027 syllabus.
import xPhysical from './q-extra-physical.js';
import xInorganic from './q-extra-inorganic.js';
import xOrganic from './q-extra-organic.js';

// Transcribed from sir's photographed question-bank papers (Dec 2026 upload).
import iscNitrogen from './q-isc-nitrogen.js';
import iscHalo from './q-isc-halo.js';
import iscAlcohol from './q-isc-alcohol.js';
import iscSolutions from './q-isc-solutions.js';
import iscElectro from './q-isc-electro.js';
import iscRest from './q-isc-rest.js';
import iscOrganicRest from './q-isc-organic-rest.js';
import iscGaps from './q-isc-gaps.js';
import { EXPLANATIONS } from './explanations.js';
import { CH_BY_UNIT, sectionFor, syllabusCompare } from './chapters.js';

const RAW = {
  solutions, electro, kinetics, dfblock, coord, halo, alcohol, aldehydes, amines, bio,
};

const EXTRA = {
  solutions: [...xPhysical.filter((q) => q.id.startsWith('x-sol')), ...iscSolutions, ...iscGaps.filter((q) => q.id.startsWith('gap-sol'))],
  electro: [...xPhysical.filter((q) => q.id.startsWith('x-ele')), ...iscElectro, ...iscGaps.filter((q) => q.id.startsWith('gap-ele'))],
  kinetics: [
    ...xPhysical.filter((q) => q.id.startsWith('x-kin')),
    ...iscRest.filter((q) => q.id.startsWith('k2-')),
    ...iscGaps.filter((q) => q.id.startsWith('gap-kin')),
  ],
  dfblock: [
    ...xInorganic.filter((q) => q.id.startsWith('x-dfb')),
    ...iscRest.filter((q) => q.id.startsWith('d2-')),
    ...iscGaps.filter((q) => q.id.startsWith('gap-dfb')),
  ],
  coord: [
    ...xInorganic.filter((q) => q.id.startsWith('x-crd')),
    ...iscRest.filter((q) => q.id.startsWith('c2-')),
    ...iscGaps.filter((q) => q.id.startsWith('gap-crd')),
  ],
  halo: [...xOrganic.filter((q) => q.id.startsWith('x-hal')), ...iscHalo, ...iscGaps.filter((q) => q.id.startsWith('gap-hal'))],
  alcohol: [...xOrganic.filter((q) => q.id.startsWith('x-alc')), ...iscAlcohol],
  aldehydes: [...aldehydes, ...iscOrganicRest.filter((q) => q.id.startsWith('aki-')), ...iscGaps.filter((q) => q.id.startsWith('gap-ald'))],
  amines: [...xOrganic.filter((q) => q.id.startsWith('x-ami')), ...iscNitrogen, ...iscGaps.filter((q) => q.id.startsWith('gap-ami'))],
  bio: [...xOrganic.filter((q) => q.id.startsWith('x-bio')), ...iscOrganicRest.filter((q) => q.id.startsWith('bm2-')), ...iscGaps.filter((q) => q.id.startsWith('gap-bio'))],
};

/* ---------- normalise the source tag so the badge is short and consistent ---------- */
export function sourceTag(src) {
  const s = String(src || '').trim();
  if (!s) return 'QUESTION BANK';
  const up = s.toUpperCase();
  if (up.includes('SPECIMEN')) {
    const y = (s.match(/\b(19|20)\d{2}\b/) || [])[0];
    return y ? `SPECIMEN ${y}` : 'SPECIMEN';
  }
  if (up.includes('CBSE')) {
    const y = (s.match(/\b(19|20)\d{2}\b/) || [])[0];
    return y ? `CBSE ${y}` : 'CBSE';
  }
  if (up.includes('NCERT')) return 'NCERT';
  if (up.includes('ISC') || up.includes('CISCE')) {
    const y = (s.match(/\b(19|20)\d{2}\b/) || [])[0];
    return y ? `ISC ${y}` : 'ISC';
  }
  if (up.includes('QUESTION BANK') || up.includes('QB')) return 'QUESTION BANK';
  if (up.includes('PAPER I') || up.includes('PAPER 1')) return 'PAPER I';
  for (const [re, tag] of NOTE_HINTS) if (re.test(s)) return tag;
  return 'QUESTION BANK';
}

/* ---------- note-derived decks describe the source in free text; classify them ---------- */
const NOTE_HINTS = [
  [/SOLUTION|COLLIGATIVE|RAOULT|HENRY|MOLE FRACTION|VAN.T HOFF|OSMOT/i, 'QUESTION BANK'],
  [/ELECTRO|NERNST|CONDUCT|KOHLRAUSCH|FARADAY|EMF/i, 'QUESTION BANK'],
  [/KINETIC|RATE|ARRHENIUS|COLLISION|MASS ACTION|ORDER/i, 'QUESTION BANK'],
  [/D & F|DFBLOCK|LANTHAN|TRANSITION|K2CR2O7|KMnO4/i, 'QUESTION BANK'],
  [/COORDINATION|WERNER|VBT|CFT|EAN|LIGAND/i, 'QUESTION BANK'],
  [/HALO|ALKYL HALIDE|SN1|SN2/i, 'QUESTION BANK'],
  [/ALCOHOL|PHENOL|ETHER|LUCAS/i, 'QUESTION BANK'],
  [/ALDEHYDE|KETONE|CARBOXYL|ALDOL|CANNIZZARO/i, 'QUESTION BANK'],
  [/NITROGEN|AMINE|DIAZONIUM/i, 'QUESTION BANK'],
  [/BIOMOL|CARBOHYDRATE|PROTEIN|ENZYME|VITAMIN/i, 'QUESTION BANK'],
  [/PAPER I|PAPER 1/i, 'PAPER I'],
];

const KEY_ORDER = [
  'solutions', 'electro', 'kinetics', 'dfblock', 'coord', 'halo', 'alcohol', 'aldehydes', 'amines', 'bio',
];

/**
 * THE BANK IS IN SYLLABUS ORDER.
 *
 * It used to be "whatever file the question was written in, in whatever order
 * that file happened to be". A student opening Chapter 4 met the K2Cr2O7
 * preparation before the configuration rules, then a magnetism item, then back
 * to dichromate — the opposite of the order the notes teach. Every question is
 * now filed into a SECTION of its chapter (./chapters.js) from its own topic and
 * wording, and the bank is sorted by (chapter, section, original position).
 * The Adaptive drill still shuffles; the chapter view, the deck and every
 * section list now read like the book.
 */
export const BANK = KEY_ORDER.flatMap((unit) =>
  (unit === 'aldehydes' ? [...(EXTRA[unit] || [])] : [...(RAW[unit] || []), ...(EXTRA[unit] || [])]).map((q, i) => {
    const ch = CH_BY_UNIT[unit];
    return {
      ...q,
      unit,
      ch: ch ? ch.no : 99,
      sec: sectionFor(unit, `${q.t || ''} ${q.q || ''}`) || '',
      pos: i,
      tag: sourceTag(q.src),
      e: EXPLANATIONS[q.id] || q.e || '',
    };
  })
).sort(syllabusCompare);

/** The bank re-grouped as the notes are: chapter → section → questions. */
export const OUTLINE = (() => {
  const out = [];
  for (const q of BANK) {
    let ch = out.find((c) => c.ch === q.ch);
    if (!ch) {
      const meta = Object.values(CH_BY_UNIT).find((c) => c.no === q.ch);
      ch = { ch: q.ch, name: meta ? meta.name : '', unit: q.unit, sections: [] };
      out.push(ch);
    }
    let sec = ch.sections.find((s) => s.id === q.sec);
    if (!sec) { sec = { id: q.sec, items: [] }; ch.sections.push(sec); }
    sec.items.push(q);
  }
  return out;
})();

export const BY_ID = Object.fromEntries(BANK.map((q) => [q.id, q]));
export const BY_UNIT = BANK.reduce((acc, q) => {
  (acc[q.unit] ||= []).push(q);
  return acc;
}, {});
