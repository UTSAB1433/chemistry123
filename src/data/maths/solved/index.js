// ============ every solved question we have written out, by chapter ============
import { solvedRelations } from './relations.js';
import { solvedInverseTrig } from './inversetrig.js';
import { solvedMatrices } from './matrices.js';

export const SOLVED_BY_UNIT = {
  'm-relations': solvedRelations,
  'm-inverse': solvedInverseTrig,
  'm-matrices': solvedMatrices.filter((s) => /^Ex 3\./.test(s.ex)),
  'm-determinants': solvedMatrices.filter((s) => /^Ex 4\.|Chapter Test/.test(s.ex)),
};

export const solvedForUnit = (unitId) => SOLVED_BY_UNIT[unitId] || [];

export const SOLVED_TOTAL = Object.values(SOLVED_BY_UNIT).reduce((a, l) => a + l.length, 0);
