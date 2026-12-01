// Every one of the bank items must be able to show a real model answer:
// MCQ -> the correct option + a reason + why each distractor is wrong,
// numeric -> the value + the working,
// written -> the full answer + the key points the checker scores against.
import { BANK } from '../src/data/bank.js';

const errors = [];
const out = [];
const ck = (c, m) => { out.push((c ? '  ok  ' : '  FAIL ') + m); if (!c) errors.push(m); };

const mcq = BANK.filter((q) => q.type === 'mcq');
const num = BANK.filter((q) => q.type === 'numeric');
const txt = BANK.filter((q) => q.type === 'text');

ck(mcq.length > 0, `${mcq.length} MCQs present`);
ck(mcq.every((q) => q.e && q.e.replace(/\s/g, '').length >= 90), 'every MCQ has a real explanation (\u2265 90 chars)');
ck(mcq.every((q) => typeof q.c === 'number' && q.o[q.c]), 'every MCQ has a resolvable correct option');
ck(mcq.every((q) => q.o.length === 4), 'every MCQ has exactly four options');

ck(num.every((q) => q.e && q.e.length >= 110), 'every numerical has full working (\u2265 110 chars)');
ck(num.every((q) => Number.isFinite(q.a)), 'every numerical has a numeric answer');

ck(txt.every((q) => q.a && q.a.length >= 120), 'every written item has a model answer (\u2265 120 chars)');
ck(txt.every((q) => Array.isArray(q.keys) && q.keys.length >= 3), 'every written item lists key points');

// no explanation may simply restate the answer with no reasoning
const bare = mcq.filter((q) => q.e.trim().length < q.o[q.c].length + 30);
ck(bare.length === 0, `no MCQ explanation is just the option restated${bare.length ? ': ' + bare.map((q) => q.id).join(', ') : ''}`);

const worky = num.filter((q) => !/[=\u00d7\u00f7/^]/.test(q.e));
ck(worky.length === 0, `every numerical shows arithmetic${worky.length ? ': ' + worky.map((q) => q.id).join(', ') : ''}`);

console.log(out.join('\n'));
console.log(errors.length ? `\nFAILURES: ${errors.length}` : `\nMODEL ANSWERS COMPLETE \u2014 ${BANK.length} items (${mcq.length} MCQ, ${num.length} numerical, ${txt.length} written)`);
process.exit(errors.length ? 1 : 0);
