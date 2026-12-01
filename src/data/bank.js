// ============ question bank ============
import solutions from './q-solutions.js';
import electro from './q-electro.js';
import kinetics from './q-kinetics.js';
import dfblock from './q-dfblock.js';
import coord from './q-coord.js';
import halo from './q-halo.js';
import alcohol from './q-alcohol.js';
import amines from './q-amines.js';
import bio from './q-bio.js';

const RAW = {
  solutions, electro, kinetics, dfblock, coord, halo, alcohol, amines, bio,
};

export const BANK = Object.entries(RAW).flatMap(([unit, list]) =>
  list.map((q) => ({ ...q, unit }))
);

export const BY_ID = Object.fromEntries(BANK.map((q) => [q.id, q]));
export const BY_UNIT = BANK.reduce((acc, q) => {
  (acc[q.unit] ||= []).push(q);
  return acc;
}, {});
