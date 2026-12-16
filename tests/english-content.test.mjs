// ============ English content gates: distinct answers, honest checker, notes ============
import assert from 'node:assert/strict';

globalThis.window = {};
globalThis.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };

const { defsFor, drawQuestion } = await import('../src/engine/gen.js');
await import('../src/data/english/gen/index.js');
const { grade } = await import('../src/engine/grade.js');
const { ENG2_NOTES, FIGURES_OF_SPEECH } = await import('../src/data/english/notes.js');

let checks = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); checks += 1; };

/* 1. every frame of every story/poem has its OWN model answer */
for (const unit of ['e2-prism-1', 'e2-prism-2', 'e2-prism-3', 'e2-prism-4', 'e2-prism-5',
  'e2-rhapsody-1', 'e2-rhapsody-2', 'e2-rhapsody-3', 'e2-rhapsody-4', 'e2-rhapsody-5']) {
  const frames = defsFor('eng2', unit).filter((d) => d.id.includes('-frame-'));
  ok(frames.length === 8, `${unit} has 8 frames (got ${frames.length})`);
  const answers = frames.map((d) => drawQuestion(d, 42).a);
  ok(new Set(answers).size === answers.length, `${unit}: all frame answers distinct`);
}

/* 2. no drawn English text answer carries the fabricated money claim or the
      old incoherent reverse-MCQ form */
const MONEY = /paid (in|with) money|money for errands|a large wage|paid for them/;
const OLD_FORM = /Which statement about/;
for (const d of defsFor('eng2')) {
  for (let seed = 1; seed <= 10; seed += 1) {
    const q = drawQuestion(d, seed * 771 + d.id.length * 13);
    if (!q) continue;
    const all = `${q.q} ${q.e || ''} ${(q.o || []).join(' ')} ${q.a || ''}`;
    ok(!MONEY.test(all), `${d.id} seed ${seed}: no money fiction (${all.match(MONEY)})`);
    if (d.kind === 'mcq') ok(!OLD_FORM.test(q.q), `${d.id}: reverse MCQ asks for a fact`);
  }
}

/* 3. the checker: a real answer passes, keyword lists fail, wrong claims fail */
const q = drawQuestion(defsFor('eng2', 'e2-prism-2').find((d) => d.id === 'e2p-frame-character-e2-prism-2'), 42);
ok(Array.isArray(q.keys) && q.keys.length >= 3, 'frame question carries key points');
ok(Array.isArray(q.bad) && q.bad.length >= 3, 'Cookie Lady frames carry forbidden claims');
ok(grade(q, q.a).ok === true, 'the model answer passes its own check');
const stuffed = grade(q, 'cookies bait transaction drains young Bubber supply');
ok(!stuffed.ok && stuffed.score <= 45, 'a bare keyword list cannot pass');
const wrong = grade(q, 'Bubber is paid with money for errands every week, which keeps him returning.');
ok(!wrong.ok, 'a wrong claim that matches vocabulary cannot pass');
ok(/contradicts the text/.test(wrong.note), 'the wrong claim is named in the feedback');
const twoMarks = drawQuestion(defsFor('eng2', 'e2-prism-2').find((d) => d.id === 'e2-prism-2-short-reveal'), 3);
ok(Array.isArray(twoMarks.keys) && twoMarks.keys.length >= 2, 'two-mark answers carry fact + reason keys');
const reason = defsFor('eng2', 'e2-prism-2').find((d) => d.id === 'e2-prism-2-reason');
if (reason) {
  const rq = drawQuestion(reason, 5);
  ok(Array.isArray(rq.keys) && rq.keys.length >= 2, 'reason completions carry keys');
}

/* 4. notes: summary, tone, theme everywhere; scenes for Macbeth; stanzas for
      poems; characters and exam points kept; figures of speech with examples */
const units = Object.keys(ENG2_NOTES);
ok(units.length === 13, `13 chapters of notes (got ${units.length})`);
for (const u of units) {
  const n = ENG2_NOTES[u];
  ok(n.summary && n.summary.length > 100, `${u}: summary`);
  ok(n.tone && n.theme, `${u}: tone and theme`);
  ok(Array.isArray(n.characters) && n.characters.length >= 2, `${u}: characters`);
  ok(Array.isArray(n.exam) && n.exam.length >= 2, `${u}: exam points`);
  if (u.startsWith('e2-macbeth')) ok(Array.isArray(n.scenes) && n.scenes.length >= 3, `${u}: scene-by-scene`);
  if (u.startsWith('e2-rhapsody')) ok(Array.isArray(n.stanzas) && n.stanzas.length >= 4, `${u}: stanza-by-stanza`);
}
ok(FIGURES_OF_SPEECH.length >= 20, `figures of speech reference (${FIGURES_OF_SPEECH.length})`);
for (const f of FIGURES_OF_SPEECH) {
  ok(f.n && f.w && f.ex && f.ex.length >= 1 && f.ex.every((e) => e.w && e.t), `figure "${f.n}" has defined examples`);
}

/* 5. specimen pattern: long answers ask for 100–150 words with given details */
const spec = drawQuestion(defsFor('eng2', 'e2-prism-1').find((d) => d.id === 'e2p-frame-theme-e2-prism-1'), 7);
ok(/100–150 words/.test(spec.q), 'frame questions carry the specimen word limit');
ok(/\(a\).+\(b\)/.test(spec.q), 'frame questions carry given details (a) and (b)');

console.log(`ENGLISH CONTENT OK — ${checks} checks: distinct frame answers, no money fiction, honest checker, full notes, specimen pattern`);
