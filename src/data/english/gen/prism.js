// ============ English Paper 2 · Prism stories — a new angle on each draw ============
import { defineEng } from '../../../engine/gen.js';

/* --------------------------------------------------- story → theme mapping */
const STORY = [
  {
    unit: 'e2-prism-1', name: 'The Guest (Atithi)', author: 'Rabindranath Tagore',
    ideas: ['hospitality', 'freedom', 'the ethics of holding someone to a promise', 'the shift from irritation to attachment'],
    qs: [
      'Why does Tarapada stay with the family, and why does the household let him?',
      'Is the ending a rescue or a betrayal? Argue your reading.',
      'How does the household’s attitude to Tarapada change, and what causes the change?',
      'What does the story suggest about the difference between hospitality and possession?',
    ],
    model: 'Tarapada stays because this household asks nothing of him — hospitality with no chain — and the family cannot let him go because affection, once begun, becomes a claim: Charu moves from smashing his flute to bolting his door with her mother’s padlock, so care and custody wear the same face. The wedding that is plotted in secret to bind him is exactly what lets him vanish, and the story ends with his freedom and the family’s loss in the same sentence. That is its argument: kindness and possession are neighbours, and nobody notices the border moving.',
  },
  {
    unit: 'e2-prism-2', name: 'The Cookie Lady', author: 'Philip K. Dick',
    ideas: ['dependency', 'youth and its cost', 'compulsion', 'the horror beneath ordinary kindness'],
    qs: [
      'What exactly do the cookies take from Bubber, and why does he keep coming back?',
      'How does Dick make an ordinary visit feel sinister before anything supernatural happens?',
      'What does the story suggest about the price of staying young?',
    ],
    model: 'Bubber keeps returning because the cookies are the bait and the visits are the transaction: every visit feeds him and quietly drains him, so the kind boy becomes Mrs Drew’s supply rather than her guest. Dick makes the ordinary sinister by describing appetite in physical detail — the baking, the milk, the chair moved closer at the last visit — so the horror arrives before the reader can name it: youth is taken from a child who is thanked for coming back, and nobody at home ever asks what the visits cost.',
  },
  {
    unit: 'e2-prism-3', name: 'There Will Come Soft Rains', author: 'Ray Bradbury',
    ideas: ['technology without people', 'the absence at the centre', 'nature returning', 'the silence after catastrophe'],
    qs: [
      'Why does Bradbury give the house so much detail and the family none?',
      'How does the house’s routine become a kind of grief?',
      'What is the effect of the poem quoted inside the story?',
    ],
    model: 'The house is described in exhaustive detail precisely because the family is gone; the reader is made to notice a routine that has no one left to serve. The routine becomes elegiac because it continues perfectly and pointlessly, and the shadow on the wall is the only trace of the people. When nature returns at the end, the story suggests that the world will carry on without us — and that our machines will not notice the difference.',
  },
  {
    unit: 'e2-prism-4', name: 'Indigo', author: 'Satyajit Ray',
    ideas: ['the supernatural', 'loss of control over one’s own body', 'the unsettled past', 'colonial guilt'],
    qs: [
      'Why does Ray keep Aniruddha conscious while his body obeys someone else?',
      'How does the letter turn a ghost story into an indictment of the planter?',
      'What does the hundredth anniversary do to the story’s sense of time?',
    ],
    model: 'Ray makes a rational, modern man the witness: Aniruddha knows who he is throughout, which makes every change — the silk shirt, the pale hands, the English voice — evidence rather than dream. The letter then speaks in the planter’s own voice, confessing greed for indigo, cruelty to the workers and guilt over Rex, so the haunting becomes an indictment: the past is not finished with the room. The hundredth anniversary collapses time — one night holds a death a century old — and the story ends with everything normal, which is exactly what leaves it unexplained.',
  },
  {
    unit: 'e2-prism-5', name: 'The Medicine Bag', author: 'Virginia Driving Hawk Sneve',
    ideas: ['shame about inheritance', 'identity', 'the grandfather’s dignity', 'accepting a tradition'],
    qs: [
      'Why is Martin ashamed of his grandfather, and what changes his mind?',
      'What does the medicine bag mean to Martin before and after the death?',
      'How does the story treat the difference between owning a tradition and belonging to it?',
    ],
    model: 'Martin is ashamed because the grandfather is old, shabby and visibly Sioux in a suburb where his friends have never seen anyone like him, and he fears they will laugh. The bag is an embarrassment until the grandfather’s death makes it the only thing left, and then it becomes a promise. The story argues that inheritance is not a possession you keep but a role you take on, and Martin’s final acceptance — wearing it in front of those same friends — is what turns a family object into an identity.',
  },
];

/* Every one of these used to draw from all five stories and then claim to
   belong to one chapter, so practising “The Cookie Lady” could serve a question
   on Indigo. Each text now has its own generators. */
for (const s of STORY) {
  defineEng({
    id: `e2p-story-${s.unit}`, unit: s.unit, marks: 5, kind: 'text', lvl: 3,
    topic: `${s.name} — study question`,
    build: (rnd, t) => {
      const q = t.pick(s.qs);
      return {
        q: `${s.name} (${s.author}): ${q}`,
        a: s.model,
        steps: ['Answer the question directly in the first sentence.', `Use the story’s idea of ${s.ideas[0]} and one other.`, 'Quote or refer to a specific moment.', 'Close on what the story is arguing.'],
        why: 'A story answer needs a moment from the text, not only its theme; the theme alone could belong to any story.',
        e: s.model,
        accept: [s.ideas[0]],
      };
    },
  });

  defineEng({
    id: `e2p-theme-${s.unit}`, unit: s.unit, marks: 1, kind: 'mcq', lvl: 2,
    topic: `${s.name} — central idea`,
    build: (rnd, t) => {
      const others = STORY.filter((x) => x !== s).flatMap((x) => x.ideas).filter((i) => !s.ideas.includes(i));
      const wrong = t.shuffle(others).slice(0, 3);
      return {
        q: `Which of these is a central idea of “${s.name}” by ${s.author}?`,
        ...t.mcq(s.ideas[0], wrong),
        e: `${s.ideas[0]} — ${s.model.split('.')[0]}.`,
        why: 'The central idea is the one the whole story is arranged to argue, not a detail that happens to appear in it.',
      };
    },
  });

  defineEng({
    id: `e2p-author-${s.unit}`, unit: s.unit, marks: 1, kind: 'mcq', lvl: 1,
    topic: `${s.name} — who wrote it`,
    build: (rnd, t) => {
      const wrong = t.shuffle(STORY.filter((x) => x.author !== s.author).map((x) => x.author)).slice(0, 3);
      return {
        q: `Who wrote “${s.name}”?`,
        ...t.mcq(s.author, wrong),
        e: `${s.name} is by ${s.author}.`,
        why: 'Author names are free marks — learn all five before the paper.',
      };
    },
  });
}

/* --------------------------------------------------- per-story chapters
 * Every prescribed story is its own chapter on the practice screen, so every
 * story needs a generator that belongs to it — otherwise four of the five
 * chapter cards would open with no fresh questions at all.
 */
const PER_STORY = {
  'e2-prism-1': ['The Guest (Atithi)', 'Rabindranath Tagore'],
  'e2-prism-2': ['The Cookie Lady', 'Philip K. Dick'],
  'e2-prism-3': ['There Will Come Soft Rains', 'Ray Bradbury'],
  'e2-prism-4': ['Indigo', 'Satyajit Ray'],
  'e2-prism-5': ['The Medicine Bag', 'Virginia Driving Hawk Sneve'],
};

for (const [unit, [name, author]] of Object.entries(PER_STORY)) {
  const story = STORY.find((s) => s.name === name) || STORY[0];
  defineEng({
    id: `e2p-${unit}-study`, unit, marks: 5, kind: 'text', lvl: 3, topic: `${name} — study question`,
    build: (rnd, t) => {
      const q = t.pick(story.qs);
      return {
        q: `${name} (${author}): ${q}`,
        a: story.model,
        steps: ['Answer the question directly in the first sentence.', `Use the story’s idea of ${story.ideas[0]} and one other.`, 'Refer to a specific moment in the text.', 'Close on what the story is arguing.'],
        why: 'A story answer needs a moment from the text, not only its theme; the theme alone could belong to any story.',
        e: story.model,
        accept: [story.ideas[0]],
      };
    },
  });
  defineEng({
    id: `e2p-${unit}-idea`, unit, marks: 4, kind: 'mcq', lvl: 2, topic: `${name} — central idea`,
    build: (rnd, t) => {
      const others = STORY.filter((s) => s.name !== name).flatMap((s) => s.ideas).filter((i) => !story.ideas.includes(i));
      const wrong = t.shuffle(others).slice(0, 3);
      return {
        q: `Which of these is a central idea of “${name}”?`,
        ...t.mcq(story.ideas[0], wrong),
        e: `${story.ideas[0]} — ${story.model.split('.')[0]}.`,
        why: 'The central idea is the one the whole story is arranged to argue, not a detail that happens to appear in it.',
      };
    },
  });
}

/* --------------------------------------------------- the same story, many tasks */
const STORY_FRAMES = [
  { id: 'opening', q: (n) => `How does ${n} begin, and why does that opening matter` },
  { id: 'ending', q: (n) => `How does ${n} end, and what does the ending leave unresolved` },
  { id: 'character', q: (n) => `Which character in ${n} changes most, and what causes the change` },
  { id: 'title', q: (n) => `How does the title of ${n} shape your reading of the story` },
  { id: 'technique', q: (n) => `What narrative technique does the writer of ${n} use to control your sympathy` },
  { id: 'detail', q: (n) => `Choose one small detail in ${n} and show how it carries the story’s meaning` },
  { id: 'theme', q: (n) => `What is the central argument of ${n}, and how is it made` },
  { id: 'relevance', q: (n) => `Why is ${n} still worth reading today` },
];

for (const f of STORY_FRAMES) {
  for (const story of STORY) defineEng({
    id: `e2p-frame-${f.id}-${story.unit}`, unit: story.unit, marks: 5, kind: 'text', lvl: 3,
    topic: `Prism — ${f.id} question on ${story.name}`,
    build: (rnd, t) => {
      // the chapter card is a promise: practising The Cookie Lady must not
      // serve a question on Indigo, so each text gets its own generator
      const s = story;
      const body = f.q(s.name).replace(/\?+$/, '');
      return {
        q: `${body}? Answer on “${s.name}” by ${s.author}.`,
        a: s.model,
        steps: ['Answer the question directly in your first sentence.', `Bring in the story’s idea of ${s.ideas[0]} and one other.`, 'Refer to one specific moment rather than summarising the plot.', 'Close on what the story is finally arguing.'],
        why: 'A story answer earns its marks from one specific moment plus a comment on it; a plot summary earns nothing.',
        e: s.model,
        accept: [s.ideas[0]],
        unit: s.unit,
      };
    },
  });
}

/* ======================================================================
 * DEEPER: each story examined on its OWN detail
 * Every story shared one pool of questions and one model paragraph, which is
 * why four of the five chapter cards could only produce four to nine
 * questions. Each story now has its own moments, quotations and arguments, so
 * practising a chapter asks about that text and no other.
 * ==================================================================== */
const STORY_DETAIL = {
  'e2-prism-1': {
    name: 'The Guest (Atithi)', author: 'Tagore',
    moments: [
      ['Tarapada announcing that he will stay', 'the household’s helplessness: hospitality has already begun, so refusing him would be a kind of rudeness'],
      ['Charu bolting Tarapada’s door from outside with her mother’s padlock', 'the moment affection turns into custody — jealousy that behaves like guardianship, care and confinement being the same act'],
      ['the final ambiguity of Tarapada’s escape', 'the escape itself is certain, but the story leaves open whether leaving is a rescue or a loss — its argument about freedom'],
      ['the meals and the small gifts', 'how warmth is expressed through objects, and how those objects become obligations'],
    ],
    argument: 'Tagore’s subject is the ethics of hospitality: a guest who will not leave becomes a captive of the family’s own kindness, and neither side can name the moment it happened.',
    quotes: [
      'the boy’s cheerful assumption that he has been invited',
      'Charu’s jealousy turning from tantrums into a padlock',
    ],
  },
  'e2-prism-2': {
    name: 'The Cookie Lady', author: 'Philip K. Dick',
    moments: [
      ['Bubber’s first visit and the plate of cookies', 'the apparent ordinariness that the story will turn into horror'],
      ['the cookies and milk offered at every visit', 'the transaction disguised as hospitality — he is fed like a guest and used like a supply'],
      ['the description of Mrs Drew growing younger', 'the physical cost, paid by someone who is thanked for paying it'],
      ['the ending, where Bubber returns anyway', 'compulsion: he knows the cost and comes back, which is what makes it a horror story rather than a fairy tale'],
      ["Bubber's mother letting him go each afternoon", "the ordinary permission that makes the visits possible, and the adults' failure to ask what they cost"],
      ['the house described from the outside', 'cosiness used to cover the transaction happening inside it'],
      ['the moment Bubber refuses to go back', 'refusal as the only freedom the story allows him'],
      ['the adult who never intervenes', 'the silence of the adults around a child being drained'],
    ],
    argument: 'Dick writes about dependency and the price of youth: Mrs Drew’s vitality is drawn from Bubber, and the ordinary courtesy of the visits is what makes the extraction invisible.',
    quotes: [
      'the physical description of appetite at the door',
      'the plate of cookies and the glass of milk at each visit',
    ],
  },
  'e2-prism-3': {
    name: 'There Will Come Soft Rains', author: 'Bradbury',
    moments: [
      ['the house announcing the time to an empty room', 'the routine continuing without the people it was built for'],
      ['the shadow burned onto the wall', 'the only trace of the family, and the story’s quietest piece of evidence'],
      ['the poem read aloud to nobody', 'nature’s indifference stated in someone else’s words'],
      ['the fire and the house’s death', 'technology failing in the same way the people already had'],
      ['the dog entering the house', "the one living thing left, and its death, which tells us the family's fate"],
      ['the automatic cleaning and the fire', 'machinery carrying on with its duties while everything it served has gone'],
      ['the poem read inside the house', 'literature surviving the civilisation that produced it'],
      ['the kitchen preparing food for nobody', 'routine as a form of haunting'],
    ],
    argument: 'Bradbury’s subject is technology without people: the house performs every duty perfectly and means nothing, and nature carries on with no interest in whether we do.',
    quotes: [
      'the time announced to an empty kitchen',
      'the shadow on the wall',
    ],
  },
  'e2-prism-4': {
    name: 'Indigo', author: 'Ray',
    moments: [
      ['Aniruddha deciding to stop at the dak bungalow', 'the ordinary decision that walks him into the extraordinary — the story begins in daylight realism'],
      ['the scratching and howling at the door at midnight', 'the first intrusion: something is outside, and the sound is what wakes the plot'],
      ['the wristwatch, torch and suitcase gone', 'the removal of his own things — the room starts ceasing to be his'],
      ['the mirror showing the planter’s face', 'the moment of recognition: he sees what he has become while still knowing who he is'],
      ['the letter dated 27 April 1868', 'the past speaking in his hand — the planter’s last day, written a hundred years late'],
      ['the planter’s confession of greed and cruelty', 'the haunting turns into evidence: the man was never at peace with what he did'],
      ['Aniruddha shooting Rex in a trance', 'the body committing an act the mind only watches — loss of control made irreversible'],
      ['everything back to normal at dawn', 'the refusal of explanation: normality returns, which is what makes the night impossible to dismiss'],
    ],
    argument: 'Ray argues that the past is not past: colonial guilt keeps its shape and returns to the room that remembers it, while a rational modern man can only witness what he cannot explain.',
    quotes: [
      'the mirror showing a face that is not his own',
      'the letter dated 27 April 1868',
    ],
  },
  'e2-prism-5': {
    name: 'The Medicine Bag', author: 'Sneve',
    moments: [
      ['Martin’s first sight of his grandfather at the bus stop', 'shame, stated plainly, before the story asks us to judge it'],
      ['the iron piece and the bag’s contents', 'the inheritance as a set of objects with rules attached'],
      ['the grandfather’s death', 'the moment the bag stops being an embarrassment and becomes the only thing left'],
      ['Martin wearing the bag at the end', 'acceptance as an action rather than a feeling'],
      ["Martin's friends seeing the grandfather", 'the social pressure that makes the inheritance costly to accept'],
      ["the grandfather's storytelling in the yard", 'the oral tradition that the bag is meant to keep alive'],
      ['the moment the bag is opened', 'an inheritance explained only by being handled'],
      ["Martin's silence on the way home", 'the beginning of acceptance, shown as absence of speech'],
    ],
    argument: 'Sneve writes about inheritance as a role you take on: the bag is worthless until Martin agrees to carry what it stands for.',
    quotes: [
      'the description of the grandfather’s appearance at the depot',
      'what the bag contains and what Martin is told to do with it',
    ],
  },
};

// one template per story per task, and the moment is named in the question so
// two draws on the same task still ask about different parts of the text
const DETAIL_TASKS = [
  { id: 'moment', q: (d, m) => `Examine the moment in ${d.name} when ${m}`, focus: (d, m, meaning) => meaning },
  { id: 'quote', q: (d, m) => `Show what the writer does with the moment in ${d.name} when ${m}`,
    focus: (d, m, meaning) => `Quote three or four words from this moment and comment on one of them. ${meaning}` },
  { id: 'argument', q: (d, m) => `What does the moment in ${d.name} when ${m} contribute to the story’s argument`,
    focus: (d) => d.argument },
  { id: 'turn', q: (d, m) => `Why is the moment in ${d.name} when ${m} a turning point`,
    focus: (d, m, meaning) => meaning },
  { id: 'reader', q: (d, m) => `What effect does the moment in ${d.name} when ${m} have on the reader`,
    focus: (d, m, meaning) => `${meaning} Say which feeling the writer is producing and how the language produces it.` },
  { id: 'ending', q: (d, m) => `How does the moment in ${d.name} when ${m} prepare for the story’s ending`,
    focus: (d, m, meaning) => `${meaning} Then connect it to the last page.` },
  { id: 'contrast', q: (d, m) => `Contrast the moment in ${d.name} when ${m} with one other scene`,
    focus: (d, m, meaning) => `${meaning} Name the other scene and say what the contrast establishes.` },
  { id: 'reader2', q: (d, m) => `What would be lost from ${d.name} if the moment when ${m} were cut`,
    focus: (d, m, meaning) => `${meaning} Then say which later scene would stop working.` },
];

for (const [unit, d] of Object.entries(STORY_DETAIL)) {
  for (const task of DETAIL_TASKS) {
    defineEng({
      id: `${unit}-${task.id}`, unit, marks: 4, kind: 'text', lvl: 3, topic: `${d.name}: ${task.id} question`,
      build: (rnd, t) => {
        const [moment, meaning] = t.pick(d.moments);
        const body = task.q(d, moment).replace(/\?+$/, '');
        // the model answer is built from fragments that each carry their own
        // full stop — join them without stacking periods (“happened.. Anchor”),
        // and don't print the argument twice when the focus IS the argument
        const focus = task.focus(d, moment, meaning);
        const head = (focus === d.argument ? focus : `${d.argument} ${focus}`).replace(/[.\s]+$/, '');
        return {
          q: `${body}?`,
          a: `${head}. Anchor the answer in this moment — ${moment} — and comment on the exact words the writer uses rather than paraphrasing them.`,
          steps: ['Answer directly in the first sentence.', `Use the moment: ${moment}.`, `Say what it means: ${String(meaning).replace(/[.\s]+$/, '')}.`, 'Close on the story’s argument.'],
          why: 'A story answer earns its marks from one specific moment plus a comment on the language; a plot summary earns nothing.',
          e: `${d.argument} Anchor it in ${moment}.`,
          accept: [d.argument.split(' ').slice(0, 4).join(' ')],
        };
      },
    });
  }
}
