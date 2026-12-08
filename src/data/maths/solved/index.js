// ============ every solved question we have written out, by chapter ============
import { solvedRelations } from './relations.js';
import { solvedInverseTrig } from './inversetrig.js';
import { solvedMatrices } from './matrices.js';
import { solvedCalculus, solvedAppDeriv } from './calculus.js';
import { solvedIntegrals, solvedAppIntegrals, solvedDiffEq } from './integrals.js';
import { solvedVectors, solved3D, solvedLPP, solvedProbability } from './vectors.js';
import { solvedRelations2, solvedInverseTrig2, solvedMatrices2, solvedDeterminants2 } from './algebra2.js';
import { solvedCalculus2, solvedAppDeriv2, solvedIntegrals2, solvedAppIntegrals2 } from './calculus2.js';
import { solvedVectors2, solved3D2, solvedLPP2, solvedProbability2, solvedDiffEq2 } from './vectors2.js';
import { solvedRelations3, solvedInverseTrig3, solvedMatrices3, solvedDeterminants3, solvedCalculus3, solvedIntegrals3 } from './mixed3.js';

export const SOLVED_BY_UNIT = {
  'm-relations': [...solvedRelations, ...solvedRelations2, ...solvedRelations3],
  'm-inverse': [...solvedInverseTrig, ...solvedInverseTrig2, ...solvedInverseTrig3],
  'm-matrices': [...solvedMatrices.filter((s) => /^Ex 3\./.test(s.ex)), ...solvedMatrices2, ...solvedMatrices3],
  'm-determinants': [...solvedMatrices.filter((s) => /^Ex 4\.|Chapter Test/.test(s.ex)), ...solvedDeterminants2, ...solvedDeterminants3],
  'm-continuity': [...solvedCalculus, ...solvedCalculus2, ...solvedCalculus3],
  'm-appderiv': [...solvedAppDeriv, ...solvedAppDeriv2],
  'm-integrals': [...solvedIntegrals, ...solvedIntegrals2, ...solvedIntegrals3],
  'm-appintegrals': [...solvedAppIntegrals, ...solvedAppIntegrals2],
  'm-diffeq': [...solvedDiffEq, ...solvedDiffEq2],
  'm-vectors': [...solvedVectors, ...solvedVectors2],
  'm-3d': [...solved3D, ...solved3D2],
  'm-lpp': [...solvedLPP, ...solvedLPP2],
  'm-probability': [...solvedProbability, ...solvedProbability2],
};

export const solvedForUnit = (unitId) => SOLVED_BY_UNIT[unitId] || [];

export const SOLVED_TOTAL = Object.values(SOLVED_BY_UNIT).reduce((a, l) => a + l.length, 0);
