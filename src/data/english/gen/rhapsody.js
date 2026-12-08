// ============ English Paper 2 · Rhapsody poems — quotation, form and argument ============
import { defineEng } from '../../../engine/gen.js';

const POEMS = [
  {
    unit: 'e2-rhapsody-1', name: 'Telephone Conversation', poet: 'Wole Soyinka',
    concern: 'the landlady’s coded racism and the speaker’s ironic self-awareness',
    lines: [
      ['“Madam,” I warned, “I hate a wasted journey — I am African.”', 'the speaker choosing to name his race before the meeting, and the cost of that honesty'],
      ['“Facially, I am brunette, but madam, you should see the rest of me.”', 'the speaker turning the landlady’s colour-pricing into a bitter joke'],
      ['“I suppose you are blonde?” “No, madam, I am not blonde.”', 'the absurd exchange where skin colour is negotiated like a specification'],
    ],
    model: 'Soyinka keeps the poem comic and the subject unfunny: the landlady’s questions reduce a person to a colour chart, and the speaker answers with elaborate irony because anger would lose him the flat. The poem’s power comes from that mismatch — the reader laughs and then notices what the laughter has been about. The ending, where the speaker is finally “recognised”, is deliberately ambiguous: hospitality granted on a condition is not recognition at all.',
  },
  {
    unit: 'e2-rhapsody-2', name: 'Tithonus', poet: 'Alfred, Lord Tennyson',
    concern: 'immortality without youth and the longing for death',
    lines: [
      ['“The woods decay, the woods decay and fall.”', 'the opening that measures human decay against the speaker’s endlessness'],
      ['“Immortal age beside immortal youth.”', 'the paradox at the centre of the poem: he cannot change while she cannot stop'],
      ['“Let me go: take back thy gift.”', 'the plea that reverses the usual human wish, and the poem’s argument'],
    ],
    model: 'Tennyson gives Tithonus the one thing every man asks for and then shows what it costs: immortality without youth is not life extended but decay prolonged. The poem’s language is full of slow, heavy movement — “decay”, “mould”, “silver” — so the reader feels the drag of endless time. His plea to be released turns the poem into an argument against its own premise, and the myth becomes a meditation on the cruelty of a literal wish.',
  },
  {
    unit: 'e2-rhapsody-4', name: 'Small Towns and the River', poet: 'Mamang Dai',
    concern: 'loss, rootedness and the river that outlasts the town',
    lines: [
      ['“The river has a soul.”', 'the poem’s claim that place itself is alive'],
      ['“My town is a small town, and the river knows it.”', 'the intimacy between the place and the speaker’s memory'],
      ['“Death is a quiet wave.”', 'the image that makes loss gentle and irreversible at once'],
    ],
    model: 'Dai writes about a place as a grievance and a promise at the same time: the town has lost people, and the river keeps moving anyway. The plainness of the language is deliberate — short lines, few adjectives — so that the loss is stated rather than performed. When the poem says the river has a soul, it is claiming that the landscape is a witness, and that remembering is the only form of keeping that a small town has.',
  },
  {
    unit: 'e2-rhapsody-5', name: 'Death be not proud', poet: 'John Donne',
    concern: 'the argument that death is powerless and the sonnet’s structure',
    lines: [
      ['“Death, be not proud, though some have called thee mighty and dreadful.”', 'the opening address that strips death of its terror in one line'],
      ['“One short sleep past, we wake eternally.”', 'the Christian argument that turns death into a threshold'],
      ['“And death shall be no more; Death, thou shalt die.”', 'the paradox that closes the sonnet and completes the argument'],
    ],
    model: 'Donne argues with death as though it were a person who could be reasoned with, and that address is the poem’s method: by speaking to death familiarly he removes its authority. The sonnet moves from mockery (“thou art slave to fate”) to faith (“we wake eternally”), so the structure carries the argument. The last line is a paradox that only works because the poem has already redefined death as a passage rather than an end.',
  },
  {
    unit: 'e2-rhapsody-3', name: 'the prescribed poem on music (Bequest of a Great Poet)', poet: 'as prescribed in your edition',
    concern: 'the poet’s movement from sound to memory and the tone of the closing lines',
    lines: [
      ['the opening address to the music', 'the tone the poet chooses at once — reverence, longing or grief'],
      ['the middle passage where the sound becomes an image', 'the shift from hearing to seeing, which is where the poem’s argument lies'],
      ['the closing line', 'what the poet finally claims the music has done'],
    ],
    model: 'Read the poem for its movement: it begins with sound and ends with a claim. Quote two words rather than paraphrasing a whole stanza, and name the tone precisely — reverence is not the same as grief. The closing lines carry the argument, so the best answer spends a third of its length there.',
  },
];

defineEng({
  id: 'e2r-quote', unit: 'e2-rhapsody-1', marks: 4, kind: 'text', lvl: 3, topic: 'Poetry quotation',
  build: (rnd, t) => {
    const p = t.pick(POEMS);
    const [line, what] = t.pick(p.lines);
    return {
      q: `${p.name} (${p.poet}): comment on the significance of ${line}`,
      a: `The line matters for ${what}. Pick one word and show what it does — its sound, its image, or the way it contradicts the rest of the stanza — then connect the line to the poem's concern with ${p.concern}.`,
      steps: ['Place the line in the poem.', `Name what it is doing: ${what}.`, 'Comment on one exact word.', `Link it to ${p.concern}.`],
      why: 'Poetry answers are marked on the words in front of you: quote, then comment on a single word, then connect to the poem’s argument.',
      e: `${what}; ${p.concern}.`,
    };
  },
});

defineEng({
  id: 'e2r-theme', unit: 'e2-rhapsody-2', marks: 5, kind: 'text', lvl: 4, topic: 'Poetry themes',
  build: (rnd, t) => {
    const p = t.pick(POEMS);
    return {
      q: `How does ${p.poet} handle ${p.concern} in “${p.name}”?`,
      a: p.model,
      steps: ['State the poem’s position in one sentence.', 'Quote two short phrases.', 'Comment on the language of each.', 'Close on what the poem finally argues.'],
      why: 'Two quotations with a comment on the language beat four quotations with none.',
      e: p.model,
      accept: [p.concern.split(' ')[0]],
    };
  },
});

defineEng({
  id: 'e2r-poet', unit: 'e2-rhapsody-4', marks: 1, kind: 'mcq', lvl: 1, topic: 'Poets of the prescribed poems',
  build: (rnd, t) => {
    const p = t.pick(POEMS);
    const wrong = t.shuffle(POEMS.filter((x) => x.poet !== p.poet).map((x) => x.poet)).slice(0, 3);
    return {
      q: `Who wrote “${p.name}”?`,
      ...t.mcq(p.poet, wrong),
      e: `“${p.name}” is by ${p.poet}.`,
      why: 'Poet and poem must be matched; this mark is lost more often than any other in Paper 2.',
    };
  },
});

/* --------------------------------------------------- per-poem chapters
 * Each prescribed poem is its own chapter, so each one gets a generator of its
 * own; a chapter card that opens with no fresh questions is a dead end.
 */
const PER_POEM = {
  'e2-rhapsody-1': 'Telephone Conversation',
  'e2-rhapsody-2': 'Tithonus',
  'e2-rhapsody-3': 'the prescribed poem on music (Bequest of a Great Poet)',
  'e2-rhapsody-4': 'Small Towns and the River',
  'e2-rhapsody-5': 'Death be not proud',
};

for (const [unit, title] of Object.entries(PER_POEM)) {
  const p = POEMS.find((x) => x.name === title);
  defineEng({
    id: `e2r-${unit}-study`, unit, marks: 5, kind: 'text', lvl: 4, topic: `${title} — study question`,
    build: (rnd, t) => {
      const [line, what] = t.pick(p.lines);
      return {
        q: `${title} (${p.poet}): how does the poet handle ${p.concern}? Quote one line in your answer.`,
        a: p.model,
        steps: ['State the poem’s position in one sentence.', `Quote a short phrase, for example ${line}.`, `Comment on what it does: ${what}.`, 'Close on what the poem finally argues.'],
        why: 'Two quotations with a comment on the language beat four quotations with none.',
        e: p.model,
        accept: [p.concern.split(' ')[0]],
      };
    },
  });
  defineEng({
    id: `e2r-${unit}-line`, unit, marks: 3, kind: 'mcq', lvl: 2, topic: `${title} — whose line`,
    build: (rnd, t) => {
      const [line] = t.pick(p.lines);
      const wrong = t.shuffle(POEMS.filter((x) => x.name !== title).map((x) => x.name)).slice(0, 3);
      return {
        q: `Which poem contains the line ${line}?`,
        ...t.mcq(title, wrong),
        e: `The line is from “${title}” by ${p.poet}.`,
        why: 'Matching a quotation to its poem is a free mark, and it is the mark most often lost in Paper 2.',
      };
    },
  });
}

/* --------------------------------------------------- the same poem, many tasks */
const POEM_FRAMES = [
  { id: 'tone', q: (n) => `What is the tone of ${n}, and where does the poem show it` },
  { id: 'turn', q: (n) => `Where does ${n} change direction, and why does it turn there` },
  { id: 'form', q: (n) => `How does the form of ${n} support what it is saying` },
  { id: 'image', q: (n) => `Choose the most striking image in ${n} and show what it does` },
  { id: 'opening', q: (n) => `How does the first line of ${n} set up the whole poem` },
  { id: 'closing', q: (n) => `How does the last line of ${n} complete the poem’s argument` },
  { id: 'voice', q: (n) => `Whose voice do we hear in ${n}, and how does the poet use it` },
  { id: 'theme', q: (n) => `What is ${n} really about, beyond its subject` },
];

for (const f of POEM_FRAMES) {
  defineEng({
    id: `e2r-frame-${f.id}`, unit: 'e2-rhapsody-1', marks: 5, kind: 'text', lvl: 4, topic: `Rhapsody — ${f.id} question`,
    build: (rnd, t) => {
      const p = t.pick(POEMS);
      const body = f.q(`“${p.name}”`).replace(/\?+$/, '');
      return {
        q: `${body}? Answer on “${p.name}” by ${p.poet}, quoting two short phrases.`,
        a: p.model,
        steps: ['State the poem’s position in one sentence.', 'Quote two short phrases rather than a whole stanza.', 'Comment on the language of each.', 'Close on what the poem finally argues.'],
        why: 'Two quotations with a comment on the language beat four quotations with none — that is where the marks are.',
        e: p.model,
        accept: [p.concern.split(' ')[0]],
        unit: p.unit,
      };
    },
  });
}

/* ======================================================================
 * DEEPER: each poem on its OWN lines
 * The per-poem chapters could only produce four to nine questions because the
 * frame templates all drew on the shared poem pool. These use each poem's own
 * quotations and concerns, so the chapter asks about that poem alone.
 * ==================================================================== */
const POEM_DETAIL = {
  'e2-rhapsody-1': {
    name: 'Telephone Conversation', poet: 'Soyinka',
    concern: 'the landlady’s coded racism and the speaker’s ironic self-awareness',
    turns: [
      ['the speaker announcing that he is African', 'the decision to name himself before he is named, and what that costs him'],
      ['the question about how dark he is', 'the reduction of a person to a colour chart, made absurd by the landlady’s vocabulary'],
      ['the speaker’s elaborate sarcasm', 'irony as the only weapon available to someone who needs the flat'],
      ['the final “recognition”', 'hospitality granted on a condition, which is not recognition at all'],
      ["the speaker repeating the landlady's words back to her", 'mock-deference used as a mirror, so her language is shown rather than described'],
      ['the red booth and the public telephone', 'the humiliation happening in a public place, which sharpens it'],
    ],
  },
  'e2-rhapsody-2': {
    name: 'Tithonus', poet: 'Tennyson',
    concern: 'immortality without youth and the longing for death',
    turns: [
      ['the opening about the woods decaying', 'human decay measured against a speaker who cannot decay'],
      ['the description of Aurora at dawn', 'the beloved who is renewed every morning while he is not'],
      ['“immortal age beside immortal youth”', 'the paradox at the centre: he cannot change and she cannot stop'],
      ['the plea to be released', 'the poem arguing against its own premise, and against the wish that began it'],
      ['Tithonus watching the dawn come again', 'the renewal that is a gift to her and a sentence to him'],
      ['the memory of being chosen', 'the origin of the bargain, recalled by someone who now regrets asking'],
      ['the contrast with ordinary men who die', 'envy of mortality, which reverses the usual complaint about death'],
      ['the hour when Aurora leaves him', 'the daily parting that repeats the original grief'],
      ["the poem's address to the landscape", 'the speaker locating his condition in the world around him'],
    ],
  },
  'e2-rhapsody-3': {
    name: 'the prescribed music poem', poet: 'as prescribed',
    concern: 'the movement from sound to memory and the tone of the closing lines',
    turns: [
      ['the opening address to the music', 'the tone chosen at once — reverence, longing or grief'],
      ['the passage where sound becomes an image', 'the shift from hearing to seeing, which is where the argument lies'],
      ['the reference to the dead composer', 'memory as the thing the music actually carries'],
      ['the closing line', 'what the poet finally claims the music has done'],
      ['the moment the music is called immortal', 'the claim the whole poem rests on'],
      ['the description of the audience listening', 'the shared experience that the poem is really about'],
      ['the line about the instrument being dead', 'the claim that art outlives the artist, which is the poem’s subject'],
      ['the shift from the concert hall to the listener’s mind', 'the move inward that the poem depends on'],
      ['the silence after the music stops', 'the absence that the poem needs to make its claim'],
      ["the reference to the composer's deafness", "art produced against the artist's own body"],
    ],
  },
  'e2-rhapsody-4': {
    name: 'Small Towns and the River', poet: 'Mamang Dai',
    concern: 'loss, rootedness and the river that outlasts the town',
    turns: [
      ['the claim that the river has a soul', 'place itself treated as alive, and therefore as a witness'],
      ['the description of the small town', 'intimacy between the place and the speaker’s memory'],
      ['the plain account of the dead', 'loss stated rather than performed, which is why it lands'],
      ['the image of death as a quiet wave', 'gentleness and irreversibility in the same figure'],
      ['the statement that the river has no beginning and no end', "permanence set against the town's fragility"],
      ['the memory of a childhood by the water', 'personal memory used as evidence for a general claim'],
      ['the line about the dead lying quietly', 'grief held at a distance, which makes it harder to dismiss'],
      ["the town's name repeated", 'naming as a way of holding on'],
      ['the river in flood', 'the same water that gives life also threatens it'],
    ],
  },
  'e2-rhapsody-5': {
    name: 'Death be not proud', poet: 'Donne',
    concern: 'the argument that death is powerless and the sonnet’s structure',
    turns: [
      ['the opening address to Death', 'speaking to death familiarly, which strips it of authority before any argument is made'],
      ['the claim that death is a slave', 'the reversal that turns the feared into the servant'],
      ['the comparison with sleep and rest', 'death redefined as a passage rather than an end'],
      ['“Death, thou shalt die”', 'the paradox that completes the argument and depends on everything before it'],
      ['the taunt that death is not mighty', 'the argument begun before any proof is offered'],
      ['the comparison of death with rest and sleep', 'substitution of a gentler image for the feared one'],
      ['the claim that death lives in poison, war and sickness', "death as a dependent, which is the poem's central reversal"],
      ['the address to Death as a person', 'apostrophe: the poem argues with a thing as if it could hear'],
      ['the closing paradox', 'the poem ending on a claim that only makes sense if everything before it is true'],
      ['the closing address to death', 'the poem finishing the argument it began as a taunt'],
      ['the list of things death is compared to', 'diminishing by analogy rather than by proof'],
    ],
  },
};

const POEM_TASKS = [
  { id: 'turn', q: (d, m) => `Examine the moment in ${d.name} when ${m}`, focus: (d, m, meaning) => meaning },
  { id: 'argument', q: (d, m) => `What does the moment in ${d.name} when ${m} show about ${d.concern}`,
    focus: (d, m, meaning) => meaning },
  { id: 'structure', q: (d, m) => `How does the moment in ${d.name} when ${m} move the poem forward`,
    focus: (d, m, meaning) => meaning },
  { id: 'language', q: (d, m) => `Analyse the language of the moment in ${d.name} when ${m}`,
    focus: (d, m, meaning) => `Quote two short phrases and comment on one exact word in each. ${meaning}` },
  { id: 'ending', q: (d, m) => `How does the moment in ${d.name} when ${m} prepare for the poem’s ending`,
    focus: (d, m, meaning) => `${meaning} Then connect it to the last line.` },
];

for (const [unit, d] of Object.entries(POEM_DETAIL)) {
  for (const task of POEM_TASKS) {
    defineEng({
      id: `${unit}-${task.id}`, unit, marks: 5, kind: 'text', lvl: 4, topic: `${d.name}: ${task.id} question`,
      build: (rnd, t) => {
        const [turn, meaning] = t.pick(d.turns);
        const body = task.q(d, turn).replace(/\?+$/, '');
        return {
          q: `${body}? Quote two short phrases.`,
          a: `In ${d.name} the concern is ${d.concern}. ${task.focus(d, turn, meaning)} Quote two short phrases and comment on one exact word in each — its sound, its image, or the way it contradicts what the poem says elsewhere. Close on what the poem finally argues.`,
          steps: ['State the poem’s position in one sentence.', `Anchor it in: ${turn}.`, `Say what it does: ${meaning}.`, 'Close on the poem’s final claim.'],
          why: 'Two quotations with a comment on the language beat four quotations with none — that is where the marks are.',
          e: `${d.concern}; anchor in ${turn}.`,
          accept: [d.concern.split(' ')[0]],
        };
      },
    });
  }
}
