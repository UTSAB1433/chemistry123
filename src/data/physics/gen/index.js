// ============ physics generator barrel ============
// Importing this module registers every Physics generator with the engine.
import './electrostatics.js';
import './magnetism.js';
import './optics.js';
import './deep.js';
import { PHYS_DEFS, defsFor } from '../../../engine/gen.js';

export const phyGenCount = PHYS_DEFS.length;
export const phyGenFor = (unit) => defsFor('phy', unit);
export const phyGenUnits = () => [...new Set(PHYS_DEFS.map((d) => d.unit))];
