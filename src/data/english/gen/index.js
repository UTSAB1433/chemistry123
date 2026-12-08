// ============ English generators: Paper 1 (Language) and Paper 2 (Literature) ============
/**
 * English used to be a fixed bank, which meant it could be finished. These
 * templates make it infinite in the same way Physics and Mathematics already
 * are: a rule, a pool of texts, and a worked answer that is written from the
 * same material the question is built from.
 *
 * Paper 1 is exactly markable (grammar and format are MCQ), with written items
 * for the skills a marker judges; Paper 2 is written throughout and is marked
 * on ideas, claim by claim.
 */
import { ENG_DEFS, defsFor } from '../../../engine/gen.js';

import './grammar.js';
import './writing.js';
import './macbeth.js';
import './mcq-eng2.js';
import './mcq-eng2-bank.js';
import './reasons.js';
import './prism.js';
import './rhapsody.js';

export const engGenCount = (subject) => ENG_DEFS.filter((d) => d.subject === subject).length;
export const engGenFor = (subject, unit) => defsFor(subject, unit);
export const engGenUnits = () => [...new Set(ENG_DEFS.map((d) => d.unit))];
