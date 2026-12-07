// ============ a lazy answer must never pass ============
/**
 * The subject test proves that a model answer earns full marks and that junk
 * fails. This one is stricter: it takes each question's own KEY WORDS, shuffles
 * them into a list with no argument at all, and checks that keyword-stuffing
 * does not pass. That is the "flexible but not lenient" rule the user asked for.
 */
import { gradeScience, ideas } from '../src/engine/scitext.js';
import { PHY_QUESTIONS } from '../src/data/physics/bank.js';
import { ENG1_QUESTIONS, ENG2_QUESTIONS } from '../src/data/english/bank.js';

const log = (...a) => console.log(...a);
const list = [...PHY_QUESTIONS, ...ENG1_QUESTIONS, ...ENG2_QUESTIONS].filter((q) => q.type === 'text');

let stuffed = 0;
let tooTight = 0;
let checked = 0;

for (const q of list) {
  const words = Array.from(new Set(ideas(q.a))).slice(0, 12);
  if (words.length < 4) continue;
  checked += 1;
  // a bare list of the model's own ideas, with no sentence around it
  const stuffing = words.join(', ') + '.';
  const r = gradeScience(q, stuffing);
  if (r.ok) { stuffed += 1; log(`  ✗ keyword list accepted for ${q.id}`); }

  /* A reworded-but-complete answer must pass: three quarters of the model's
     claims, in the student's own order, is a fair simulation of a good paraphrase.
     (Dropping one claim out of two is not a near-complete answer, so the test only
     applies where there are enough claims for a majority to remain.) */
  const claims = q.a.split(/[.;]|\s*;\s*/).filter((c) => c.trim().split(/\s+/).length >= 2);
  if (claims.length >= 4) {
    const keep = Math.ceil(claims.length * 0.75);
    const most = claims.slice(0, keep).join('. ') + '.';
    if (!gradeScience(q, most).ok) { tooTight += 1; log(`  ! a three-quarter answer was rejected: ${q.id} (${keep}/${claims.length})`); }
  }
}

log(`\nchecked ${checked} written answers`);
log(`keyword stuffing accepted: ${stuffed}`);
log(`near-complete answers rejected: ${tooTight}`);

if (stuffed > 0) { console.log('GREEDY CHECK FAILED'); process.exit(1); }
if (tooTight > Math.ceil(checked * 0.15)) { console.log('CHECKER TOO STRICT'); process.exit(1); }
console.log('GREEDY CHECK OK — keywords alone do not pass, real answers do');
