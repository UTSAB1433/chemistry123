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
      'How does the narrator’s attitude to Tarapada change, and what causes the change?',
      'What does the story suggest about the difference between hospitality and possession?',
    ],
    model: 'Tarapada stays because he has nowhere he must be, and the household lets him because hospitality, once begun, becomes a claim. The narrator begins irritated and ends unwilling to release him, which turns the story into a study of how affection can become a form of capture. The ambiguous ending refuses to say whether the family saves him or loses him, and that refusal is the story’s argument: kindness and ownership can wear the same face.',
  },
  {
    unit: 'e2-prism-2', name: 'The Cookie Lady', author: 'Philip K. Dick',
    ideas: ['dependency', 'youth and its cost', 'compulsion', 'the horror beneath ordinary kindness'],
    qs: [
      'What exactly do the cookies take from Bubber, and why does he keep coming back?',
      'How does Dick make an ordinary visit feel sinister before anything supernatural happens?',
      'What does the story suggest about the price of staying young?',
    ],
    model: 'Bubber returns for the cookies because he is paid for them — with money, then with something less visible. Mrs Drew’s youth is bought from him, so the story turns a kind boy into a supply rather than a guest. Dick makes the ordinary sinister by describing appetite in physical detail, so the horror arrives before the reader can name it: the cost of youth is paid by someone else, and the payer is thanked for it.',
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
    unit: 'e2-prism-4', name: 'Indigo', author: 'Louis Fischer (as prescribed)',
    ideas: ['civil disobedience', 'self-reliance', 'the sharecropping system', 'leadership that teaches rather than rules'],
    qs: [
      'Why was the Champaran episode a turning point for Gandhi, and for India?',
      'How does Gandhi’s method in Champaran work as an argument rather than a protest?',
      'What does the chapter say the real victory at Champaran was?',
    ],
    model: 'Champaran mattered less for the indigo settlement than for the method: Gandhi arrived alone, collected evidence, courted arrest, and then taught the villagers to run their own schools and clinics. The victory was not that the British relented but that the peasants discovered they could act for themselves. The chapter argues that self-reliance, once demonstrated, cannot be withdrawn by an official order.',
  },
  {
    unit: 'e2-prism-5', name: 'The Medicine Bag', author: 'Virginia Driving Hawk Sneve',
    ideas: ['shame about inheritance', 'identity', 'the grandfather’s dignity', 'accepting a tradition'],
    qs: [
      'Why is Martin ashamed of his grandfather, and what changes his mind?',
      'What does the medicine bag mean to Martin before and after the death?',
      'How does the story treat the difference between owning a tradition and belonging to it?',
    ],
    model: 'Martin is ashamed because the grandfather is old, poor and visibly Sioux in a neighbourhood that expects him to be ordinary. The bag is an embarrassment until the grandfather’s death makes it the only thing left, and then it becomes a promise. The story argues that inheritance is not a possession you keep but a role you take on, and Martin’s final acceptance is what turns a family object into an identity.',
  },
];

defineEng({
  id: 'e2p-story', unit: 'e2-prism-1', marks: 5, kind: 'text', lvl: 3, topic: 'Prism stories',
  build: (rnd, t) => {
    const s = t.pick(STORY);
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
  id: 'e2p-theme', unit: 'e2-prism-2', marks: 4, kind: 'mcq', lvl: 2, topic: 'Story and its central idea',
  build: (rnd, t) => {
    const s = t.pick(STORY);
    const others = STORY.filter((x) => x !== s).slice(0, 3).flatMap((x) => x.ideas).filter((i) => !s.ideas.includes(i));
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
  id: 'e2p-author', unit: 'e2-prism-3', marks: 1, kind: 'mcq', lvl: 1, topic: 'Authors of the prescribed stories',
  build: (rnd, t) => {
    const s = t.pick(STORY);
    const wrong = t.shuffle(STORY.filter((x) => x.author !== s.author).map((x) => x.author)).slice(0, 3);
    return {
      q: `Who wrote “${s.name}”?`,
      ...t.mcq(s.author, wrong),
      e: `${s.name} is by ${s.author}.`,
      why: 'Author names are free marks — learn all five before the paper.',
    };
  },
});

/* --------------------------------------------------- per-story chapters
 * Every prescribed story is its own chapter on the practice screen, so every
 * story needs a generator that belongs to it — otherwise four of the five
 * chapter cards would open with no fresh questions at all.
 */
const PER_STORY = {
  'e2-prism-1': ['The Guest (Atithi)', 'Rabindranath Tagore'],
  'e2-prism-2': ['The Cookie Lady', 'Philip K. Dick'],
  'e2-prism-3': ['There Will Come Soft Rains', 'Ray Bradbury'],
  'e2-prism-4': ['Indigo', 'Louis Fischer'],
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
  defineEng({
    id: `e2p-frame-${f.id}`, unit: 'e2-prism-1', marks: 5, kind: 'text', lvl: 3, topic: `Prism — ${f.id} question`,
    build: (rnd, t) => {
      const s = t.pick(STORY);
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
