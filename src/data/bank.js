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

const RAW = {
  solutions, electro, kinetics, dfblock, coord, halo, alcohol, aldehydes, amines, bio,
};

const EXTRA = {
  solutions: xPhysical.filter((q) => q.id.startsWith('x-sol')),
  electro: xPhysical.filter((q) => q.id.startsWith('x-ele')),
  kinetics: xPhysical.filter((q) => q.id.startsWith('x-kin')),
  dfblock: xInorganic.filter((q) => q.id.startsWith('x-dfb')),
  coord: xInorganic.filter((q) => q.id.startsWith('x-crd')),
  halo: xOrganic.filter((q) => q.id.startsWith('x-hal')),
  alcohol: xOrganic.filter((q) => q.id.startsWith('x-alc')),
  amines: xOrganic.filter((q) => q.id.startsWith('x-ami')),
  bio: xOrganic.filter((q) => q.id.startsWith('x-bio')),
};

export const BANK = Object.entries(RAW).flatMap(([unit, list]) =>
  [...list, ...(EXTRA[unit] || [])].map((q) => ({ ...q, unit }))
);

export const BY_ID = Object.fromEntries(BANK.map((q) => [q.id, q]));
export const BY_UNIT = BANK.reduce((acc, q) => {
  (acc[q.unit] ||= []).push(q);
  return acc;
}, {});
