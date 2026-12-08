// ============ mathematics generator barrel ============
// Importing this module registers every Mathematics generator with the engine.
import './algebra.js';
import './calculus.js';
import './vectors.js';
import './deep.js';
import { MATH_DEFS, defsFor } from '../../../engine/gen.js';

export const mathGenCount = MATH_DEFS.length;
export const mathGenFor = (unit) => defsFor('math', unit);
export const mathGenUnits = () => [...new Set(MATH_DEFS.map((d) => d.unit))];
