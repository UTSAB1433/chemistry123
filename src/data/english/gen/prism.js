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

/* Frame answers: every frame of every story gets its OWN model, so eight
   questions on one story never return the same paragraph. Each entry carries
   the key points the checker demands and, where the story invites a standard
   false claim, the forbidden phrases that fail the answer on sight. */
const STORY_FRAME_ANSWERS = {
  "e2-prism-1": {
    "opening": {
      "a": "The story opens on the river, where the zamindar’s boat takes aboard a wandering Brahmin boy — hospitality begins before anybody intends it. The household gives without measuring and Tarapada accepts without owing, so the opening fixes the pattern the rest of the story will test: a welcome with no chain in it. Nothing is asked of the guest in the first pages, which is exactly why the later asking feels like a betrayal.",
      "keys": [
        "the boat takes aboard Tarapada",
        "hospitality begins without anyone intending it",
        "a welcome with no chain",
        "nothing is asked of the guest"
      ]
    },
    "ending": {
      "a": "The story ends on the morning the wedding boats are to arrive: Tarapada is already gone, slipped out before love and ties could encircle him. The ending holds two losses in one sentence — his freedom and the family’s, Charushashi’s included. Whether the escape is a rescue or a loss is left open, and that openness is the point: the guest returns to the “unconstraining, unemotional arms of his mother Earth,” and the household is left with the claim it was about to make.",
      "keys": [
        "gone before the wedding boats arrive",
        "freedom and the family’s loss together",
        "rescue or loss left open",
        "unconstraining arms of his mother Earth"
      ]
    },
    "character": {
      "a": "Charushashi changes most: from a jealous girl who smashes Tarapada’s flute and inks his exercise book to one who fetches her mother’s padlock and bolts his door from outside. The cause is the parents’ secret plan to marry him to her — the moment affection is given a future as possession, her care turns into custody. When Tarapada threatens to leave she pleads, which shows the change is not cruelty but a child who has learned to keep what she loves by locking it in.",
      "keys": [
        "Charushashi changes most",
        "smashes the flute, bolts the door with her padlock",
        "the parents’ plan to marry him to her",
        "care becomes custody"
      ]
    },
    "title": {
      "a": "“Atithi” means the guest, and the title promises the courtesy a guest receives — but the story measures how long a welcome can last before it becomes a claim. Tarapada is treated as a son, then as a prospective husband, then as something to be locked in; the title’s simple word “guest” is what the household keeps forgetting to call him. Read in advance, the title asks the question the plot answers: when does a visitor stop being free?",
      "keys": [
        "the guest",
        "a welcome turns into a claim",
        "treated as a prospective husband",
        "when does a visitor stop being free"
      ]
    },
    "technique": {
      "a": "Tagore tells the story from inside the household, so we see Tarapada through the eyes of people who cannot see themselves: their kindness is narrated as kindness, and the reader notices the possession they excuse. The irony is structural rather than pointed — the same scenes that show Annapurna mothering him show her daughter locking his door. Because the narration shares the family’s blindness, the padlock arrives as a small domestic detail instead of a crime, which is how the story makes its argument without lecturing.",
      "keys": [
        "told from inside the household",
        "the family cannot see itself",
        "irony: the same scenes show care and custody",
        "the padlock arrives as a domestic detail"
      ]
    },
    "detail": {
      "a": "The smallest object in the story is the padlock Charu fetches from her mother’s spice-box and snaps on Tarapada’s door from outside. It carries the whole meaning: the same hands that serve him food now keep him in, so care and confinement are literally the same household act. One lock turns hospitality into custody without a word of explanation — the detail does the argument, which is why the story can end with an escape rather than a confrontation.",
      "keys": [
        "the padlock from the spice-box",
        "bolts his door from outside",
        "care and confinement are the same act",
        "the detail carries the story’s argument"
      ]
    },
    "theme": {
      "a": "The central argument is that kindness and possession are neighbours, and nobody notices the border moving. The family’s love for Tarapada is real — and it becomes a plan to marry him, a locked door, a wedding plotted in secret — while his freedom is the thing that never gets voted on. Tagore shows the shift happening in ordinary ceremonies rather than in any cruel act, so the story’s claim is about households, not villains: affection, once begun, becomes a claim.",
      "keys": [
        "kindness and possession are neighbours",
        "affection becomes a claim",
        "the wedding plotted in secret",
        "no villain — ordinary ceremonies"
      ]
    },
    "relevance": {
      "a": "The story is still worth reading because everyone knows a love that keeps: a parent, a friend, a house that would rather the guest never left. Its question — how to hold someone without holding them in — is asked in every generation in new forms, from overprotective families to friendships that punish other friendships. Tarapada’s escape is a reminder that freedom is lost in small ceremonies first, and that hospitality, unchecked, can become the most comfortable prison of all.",
      "keys": [
        "a love that holds someone in",
        "every generation asks it",
        "freedom lost in small ceremonies first",
        "hospitality can become a prison"
      ]
    }
  },
  "e2-prism-2": {
    "opening": {
      "a": "The story opens on appetite: Bubber follows the smell of baking to a grey, weed-grown house, and Mrs Drew says, “You’re just in time.” Nothing supernatural has happened yet — a boy wants cookies and a lonely woman offers them — but the opening has already set the terms of the horror. The reader is placed inside an ordinary transaction on an ordinary street, which is why the cost only shows later: Dick begins with courtesy so that the reader, like Bubber’s parents, notices nothing.",
      "keys": [
        "follows the smell of baking",
        "“You’re just in time”",
        "an ordinary transaction on an ordinary street",
        "courtesy hides the cost"
      ]
    },
    "ending": {
      "a": "The last visit finishes it: Mrs Drew blooms into a strong young woman while Bubber shrinks to a “dead white” husk, and he is blown home as dust on the road. The parents allowed this one goodbye, so the ending refuses rescue — the adults’ kindness completes the transaction their questions never opened. Nothing is explained, and nothing needs to be: the story closes on a body paid out and a woman thanked for taking it, which is exactly the quietness the rest of the story prepared.",
      "keys": [
        "the last visit finishes Bubber",
        "Mrs Drew blooms while he shrinks to “a dead white”",
        "the parents’ permission completes it",
        "refuses rescue — no explanation"
      ]
    },
    "character": {
      "a": "Mrs Drew changes most: from a “little dried-up old lady” with weeds at her door to a strong, dark-haired woman — and the cause is Bubber himself, visit by visit. Each reading, each chair moved closer, each emptied plate takes something from the boy and builds it into her; by the end the transfer is visible in both bodies at once. The change is frightening because it is presented as restoration — she looks well because he is being used up, and nobody at home reads the improvement.",
      "keys": [
        "Mrs Drew changes most",
        "from dried-up old lady to a strong young woman",
        "each visit takes from Bubber and builds into her",
        "the improvement nobody reads"
      ]
    },
    "title": {
      "a": "“The Cookie Lady” sounds like a children’s nickname, and that is the trap: the title offers the story the way the cookies offer Bubber. What the reader expects from the name — warmth, treat, granny — is exactly what the story corrupts, because the cookies are the lure and the visits are the transaction. The title even names her by her gift rather than by herself, so the predation is hidden in the friendliest possible label until the last page.",
      "keys": [
        "the title sounds like a children’s nickname",
        "the cookies are the lure",
        "named by her gift, not by herself",
        "the friendliest label hides the predation"
      ]
    },
    "technique": {
      "a": "Dick controls sympathy by keeping the language ordinary and letting the bodies do the horror. The prose reports baking, milk, bulging sides and a paler walk home in the flat tone of a family report, so the reader assembles the supernatural from physical details before any of the characters will. Even the scare is courtesy — a chair moved closer, a hand touched — because the technique is to make appetite look like hospitality, and to make the reader complicit in not naming it.",
      "keys": [
        "ordinary language, physical detail",
        "the reader assembles the horror before the characters",
        "appetite disguised as hospitality",
        "the reader is complicit in not naming it"
      ]
    },
    "detail": {
      "a": "Take the cookies Bubber pockets on his last visit, filling his trousers before he goes. The detail is pure appetite without restraint — he takes more than he can eat, exactly as Mrs Drew takes more from him than she can hold — and it shows the exchange in miniature: both parties grabbing, one of them growing smaller. The story never comments on the pockets; the image works because it is reported as greed rather than as theft, which keeps the horror inside the ordinary.",
      "keys": [
        "the cookies he pockets on the last visit",
        "appetite without restraint",
        "both parties grabbing",
        "reported as greed rather than theft"
      ]
    },
    "theme": {
      "a": "The story’s argument is about dependency and the price of youth: Mrs Drew’s vitality is not a miracle but a transaction with a child on the other side of it, and the cookies are what make the transaction look fair. The quietest claim is that being needed can be a way of being used — Bubber is thanked for coming back while he is drained, and the adults never ask what the visits cost. Kindness, arranged so that nobody has to look at the ledger, is the real subject.",
      "keys": [
        "dependency and the price of youth",
        "a transaction with a child on the other side",
        "being needed as a way of being used",
        "the adults never ask what the visits cost"
      ]
    },
    "relevance": {
      "a": "The story still matters because it is about care that consumes — a pattern recognisable in any relationship where one person’s wellbeing is quietly fed by another’s. Nothing in it needs ghosts: the horror is a domestic arrangement nobody audits, which is why readers recognise it in offices, families and friendships. Dick wrote the cost of staying young long before youth became an industry, and the ending still works because the payer is always thanked for paying.",
      "keys": [
        "care that consumes",
        "a domestic arrangement nobody audits",
        "the cost of staying young",
        "the payer is thanked for paying"
      ]
    }
  },
  "e2-prism-3": {
    "opening": {
      "a": "The story opens inside the house’s routine: it wakes, cooks, announces the hour and cleans — to nobody. By giving the machine every detail of family life and the family none, Bradbury makes the absence the first thing the reader feels; the calendar and the voice are doing chores for people who are already gone. The opening’s cheerfulness is the technique: a perfect morning with no one to live it, so that every later ritual reads as grief performing itself.",
      "keys": [
        "the house wakes and works to nobody",
        "the family gets no detail, the machine gets all of it",
        "absence is the first thing the reader feels",
        "cheerful routine as grief performing itself"
      ]
    },
    "ending": {
      "a": "The fire wins, the walls stand, and at dawn the last surviving voice repeats the time into the silence — a message with no receiver. The ending completes the story’s argument by letting nature and time outlast the technology: the house has measured every hour of a day that no longer belongs to anyone. There is no final revelation, only the voice, which is why the ending feels less like an event than like an absence being confirmed hour by hour.",
      "keys": [
        "the fire wins, the walls remain",
        "the voice repeats the time to nobody",
        "nature and time outlast the technology",
        "the ending confirms an absence"
      ]
    },
    "character": {
      "a": "The house itself changes most — from a flawless servant into the last living thing in the suburb, and then into a voice speaking to no one. The cause is the double loss: first the family (burned into the garage wall), then the house’s own body in the fire it cannot command. Its gradual ‘death’ is the story’s only arc: the machine keeps every duty until duty itself has no meaning, and its final speech of the time is the closest it comes to lament.",
      "keys": [
        "the house changes most",
        "from flawless servant to the last living thing",
        "the fire takes the house itself",
        "its final time-announcement is a lament"
      ]
    },
    "title": {
      "a": "The title is the line of Teasdale’s poem the house reads aloud to its empty rooms: the rains come softly, and mankind is not missed. Placing that poem inside the story makes the title its argument in miniature — nature’s indifference is stated as beauty while the house performs loyalty to people who are gone. The softness is the point: catastrophe is not loud here; the world simply continues, and the title tells us in advance that it will.",
      "keys": [
        "the title comes from the Teasdale poem",
        "nature continues without mankind",
        "the house reads it to empty rooms",
        "softness — catastrophe is not loud"
      ]
    },
    "technique": {
      "a": "Bradbury’s method is personification without sentiment: the house is given will, panic and even spite (“not it!”), while the humans are reduced to two burned silhouettes on a wall. The story reports its world in the machine’s own terms — times, tasks, recipes — so the reader supplies the feeling the text withholds. Dramatic irony does the rest: we understand what the routine means long before the house can, and its perfect obedience becomes the horror.",
      "keys": [
        "personification: the house gets will and panic",
        "humans reduced to burned silhouettes",
        "the reader supplies the feeling the text withholds",
        "perfect obedience becomes the horror"
      ]
    },
    "detail": {
      "a": "The dog is the detail that breaks the reader: it runs in, and its shape dissolves against the door where it begs a family that is not there. The house has kept every schedule, yet this is the one body the story lets us watch die — a living creature meeting a mechanical household. The image carries the meaning of the whole story in a single moment: loyalty, biological and mechanical alike, ends at a door nobody will open again.",
      "keys": [
        "the dog dissolves against the door",
        "it begs a family that is not there",
        "the one body the story lets us watch die",
        "loyalty ends at a door nobody opens"
      ]
    },
    "theme": {
      "a": "The story argues that technology without people is only performance: the house does every duty perfectly and means nothing by it, while the poem it reads says outright that nature would not notice mankind’s absence. The burnt family shadows show what the routine cannot, and the fire — natural, indifferent — does what the machines cannot prevent. Bradbury’s claim is not that machines are evil but that they are faithful to a world that has already ended, and that nature keeps the last word.",
      "keys": [
        "technology without people is performance",
        "the Teasdale poem states nature’s indifference",
        "the fire is natural and indifferent",
        "machines are faithful to an ended world"
      ]
    },
    "relevance": {
      "a": "The story reads differently now that homes can cook, clean and speak without us: the question it asks — what survives of us in our routines — is no longer fantasy. Its warning is about dependence rather than doom — a civilisation that outsources its duties may find them performed perfectly in its absence. The burned shadows on the wall remain the test Bradbury sets for every generation: when the power is out and the voices stop, what of the family is still there to be found?",
      "keys": [
        "homes now cook and speak without us",
        "dependence, not doom",
        "routines performed perfectly in our absence",
        "the burned shadows as the test"
      ]
    }
  },
  "e2-prism-4": {
    "opening": {
      "a": "The story opens on reason itself: Aniruddha, a Calcutta scholar who has read for months on indigo cultivation, arrives at an old dak bungalow with his books and his scepticism. The watchman Sukhanram’s warning about ghosts is the only superstition allowed in, and it is immediately answered by a rational man’s dismissal. That opening matters because everything supernatural will later happen to a conscious, documenting mind — Ray earns the haunting by first establishing the ordinary.",
      "keys": [
        "Aniruddha arrives with books and scepticism",
        "Sukhanram’s warning about the bungalow",
        "the rational man is the witness",
        "the ordinary is established first"
      ]
    },
    "ending": {
      "a": "By morning everything is normal — the suitcase, the watch, the notebook all where a traveller would leave them — and Ray explains nothing. The ending is the story’s coldest move: the evidence stays, the explanation does not, so the reader is left holding a century-old guilt that the daylight refuses to judge. Refusing the solution is what turns a ghost story into an indictment: the past has spoken, and the present simply tidies up around it.",
      "keys": [
        "by morning everything is normal",
        "Ray explains nothing",
        "the evidence stays, the explanation does not",
        "the present tidies up around a century-old guilt"
      ]
    },
    "character": {
      "a": "Aniruddha changes most — not in personality but in ownership of himself. A man who entered the bungalow in control of a rational evening finds his vest grown into a silk shirt, his hands pale in the mirror and his voice speaking English at his own door; the body is borrowed by the planter’s last night. The cause is the place itself, which runs history backwards through him. He keeps his mind throughout, and that is the horror: he is awake inside someone else’s will.",
      "keys": [
        "Aniruddha loses ownership of his body",
        "the vest becomes a silk shirt, his hands turn pale",
        "the planter’s last night runs through him",
        "he stays awake inside someone else’s will"
      ]
    },
    "title": {
      "a": "The title names the crop, not the ghost: indigo was the planter’s greed and the workers’ suffering, and the haunting is simply that history refusing to be finished. A one-word title strips the story to its cause — before any scratching at the door, there was indigo, and the notebook entry says so. Ray thus frames the supernatural as an economic afterlife: what the land was forced to grow keeps growing in the room.",
      "keys": [
        "the title names the crop, not the ghost",
        "indigo was the planter’s greed",
        "the haunting is unfinished history",
        "an economic afterlife"
      ]
    },
    "technique": {
      "a": "Ray’s technique is to keep a rational witness at the centre and to report the impossible in concrete objects — a vanished watch, a vest that has become silk, a notebook dated27 April1868. Nothing floats; everything is observed, so the reader cannot dismiss the events as dream. The letter then arrives in the planter’s own voice, which converts the haunting into testimony. By withholding any explanation at the end, Ray leaves the method honest: the story argues with documents, not with effects.",
      "keys": [
        "a rational witness reports concrete objects",
        "the notebook dated27 April1868",
        "the letter becomes testimony",
        "no explanation is offered at the end"
      ]
    },
    "detail": {
      "a": "The notebook page is the detail that carries a century: in Aniruddha’s own hand appears an entry dated27 April1868 — the planter’s last day — confessing greed for indigo, cruelty to the workers and no way back to England, with only Rex the hound to mourn him. One page collapses the hundredth anniversary into a single night, and the handwriting makes the confession undeniable. The ghost needs no voice when the document already speaks, which is why the story can end in silence.",
      "keys": [
        "the notebook entry dated27 April1868",
        "greed for indigo and cruelty to the workers",
        "only Rex the hound to mourn him",
        "the document collapses a century into one night"
      ]
    },
    "theme": {
      "a": "The argument is that the past is not past: colonial guilt keeps its shape and returns to the room that remembers it. The planter is not a spectre to fear but a man who could not go home, and his crime — a system built on other people’s labour — is exactly what refuses to rest. Ray’s refusal to explain the haunting keeps the claim historical rather than supernatural: greed that injures a place is still working a hundred years later, in the body of whoever sleeps there.",
      "keys": [
        "the past is not past",
        "colonial guilt returns to the room",
        "the planter could not go home",
        "greed still works a hundred years later"
      ]
    },
    "relevance": {
      "a": "The story endures because societies are still unpacking what the last century grew: the dak bungalow is any room where an old injustice has been politely redecorated. Ray’s point — that unexamined guilt does not die, it waits for a bed — speaks to anniversaries, memorials and the things nations prefer not to name. Aniruddha’s conscious helplessness is the modern reader’s position too: awake, documenting, and unable to say whether the scratching came from outside or from history itself.",
      "keys": [
        "old injustice politely redecorated",
        "unguilty guilt waits for a bed",
        "anniversaries and unnamed things",
        "awake and unable to locate the scratching"
      ]
    }
  },
  "e2-prism-5": {
    "opening": {
      "a": "The story opens on the grandfather’s arrival: a dusty, slow old man in a feathered black hat carrying a battered case, standing where Martin’s friends can see him. The opening sets the whole conflict in one tableau — heritage presented without packaging, and a boy measuring it against a suburb’s stares. Martin’s embarrassment is immediate and honest, which matters because the story will spend its length reversing exactly that first judgement, in public and without a speech.",
      "keys": [
        "the grandfather arrives dusty and slow, feathered black hat",
        "Martin’s friends can see him",
        "heritage without packaging",
        "the opening judgement the story reverses"
      ]
    },
    "ending": {
      "a": "After the old man’s death, Martin refills the medicine bag with fresh sage and wears it — in front of the same friends whose opinions once decided everything. The ending completes the change the story has tracked: the bag stops being an inheritance to hide and becomes a role to carry, kept alive by the one who was ashamed of it. Nothing is preached; the object simply changes hands and meaning at once, which is how the story turns embarrassment into duty.",
      "keys": [
        "after the death, Martin refills the bag with fresh sage",
        "wears it in front of the same friends",
        "from an inheritance to hide to a role to carry",
        "embarrassment turned into duty"
      ]
    },
    "character": {
      "a": "Martin changes most: he begins by hiding behind a tree when his Sioux grandfather arrives, afraid his friends will laugh at the old man’s hat, dust and slowness, and he ends by wearing the medicine bag himself. The cause is layered — his friends greet Iron Shell with respect, the grandfather’s dignity never wavers, and the death removes the option of leaving the tradition to someone else. The change is credible because Martin is never virtuous first; he grows ashamed of his own shame.",
      "keys": [
        "Martin changes most",
        "hides when the grandfather arrives",
        "his friends greet Iron Shell with respect",
        "he grows ashamed of his own shame"
      ]
    },
    "title": {
      "a": "The title names the object at the centre of the inheritance: a battered case holding a vision-stone from the butte, iron from a white man’s kettle and sacred sage — the whole tradition in miniature. “Medicine” promises healing, and the story delivers it as obligation rather than magic: the bag must be given to someone, and Martin becomes that someone. The title’s plainness matches the story’s method — the sacred arrives in an ordinary case, carried by an ordinary-looking old man.",
      "keys": [
        "the case holds vision-stone, kettle-iron and sage",
        "the whole tradition in miniature",
        "medicine as obligation rather than magic",
        "the sacred arrives in an ordinary case"
      ]
    },
    "technique": {
      "a": "Sneve builds the change on comedy and objects rather than speeches: the humour of Martin’s embarrassment keeps the reader honest, and the bag’s contents are revealed one item at a time so the symbolism accrues instead of being announced. The friends’ respectful greeting is the pivot — the reversal happens in front of witnesses, which makes it social fact rather than private resolve. By the end, the bag carries the theme without anyone stating it, because the story trusted detail over declaration.",
      "keys": [
        "comedy of Martin’s embarrassment",
        "the bag’s contents revealed one item at a time",
        "the friends’ greeting is the pivot",
        "detail rather than declaration"
      ]
    },
    "detail": {
      "a": "The bag’s contents are the detail that answers every theme question: a stone from the butte where Iron Shell had his vision, iron from a white man’s kettle, and sacred sage — a whole religious geography in a battered case. Each item ties the personal to the historical, vision to trade to land, which is why Martin’s later refilling of the sage matters: he is not keeping an object but maintaining a line. Quote the three contents and the symbol explains itself.",
      "keys": [
        "the stone from the vision-butte",
        "iron from a white man’s kettle",
        "sacred sage",
        "refilling the sage maintains a line, not an object"
      ]
    },
    "theme": {
      "a": "The story’s argument is that inheritance is not a possession you keep but a role you take on. Martin owns his Sioux heritage in the abstract and flees it in the flesh, until the grandfather’s death makes the bag the only remaining channel of the promise — there is no one else to give it to. Wearing it in front of his friends is the moment culture stops being something you have and becomes something you do, which is the distinction the whole story is built on.",
      "keys": [
        "inheritance is a role you take on, not a possession",
        "there is no one else to give it to",
        "culture becomes something you do",
        "wearing it in front of his friends"
      ]
    },
    "relevance": {
      "a": "The story still speaks to anyone who has inherited something they were once embarrassed by — an accent, a ritual, a grandparent’s habits — and has watched that embarrassment reverse with age. Sneve’s claim is practical: traditions survive only when somebody agrees to carry them, and the carrying is usually unglamorous, dusty and late. Martin’s final act is quiet heroism of exactly the kind communities depend on, which is why the small story keeps its large argument.",
      "keys": [
        "inherited something once embarrassing",
        "traditions survive when someone carries them",
        "the carrying is unglamorous and late",
        "quiet heroism communities depend on"
      ]
    }
  }
};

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
      // every frame gets its own model and key points — eight questions on
      // one story must not return the same paragraph (the ISC paper asks
      // 100–150 words with given details, so the practice matches it)
      const fr = (STORY_FRAME_ANSWERS[s.unit] || {})[f.id] || {};
      const a = fr.a || s.model;
      const keys = fr.keys || [s.ideas[0], s.ideas[1]].filter(Boolean);
      const bad = s.unit === 'e2-prism-2'
        ? ['paid with money', 'paid in money', 'money for errands', 'a large wage', 'he is paid']
        : [];
      return {
        q: `${body}? Answer on “${s.name}” by ${s.author} in 100–150 words, incorporating: (a) one exact moment from the story, quoted; (b) how that moment serves ${s.ideas[0]}.`,
        a, keys, bad,
        steps: ['Answer the question directly in your first sentence.', `Bring in the story’s idea of ${s.ideas[0]} and one other.`, 'Refer to one specific moment rather than summarising the plot.', 'Close on what the story is finally arguing.'],
        why: 'A story answer earns its marks from one specific moment plus a comment on it; a plot summary earns nothing.',
        e: a,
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
          keys: [moment, ...(task.id === 'argument'
            ? [String(d.argument).split(/(?<=\.)\s/)[0]]
            : String(meaning).split(/(?<=\.)\s/).slice(0, 2))],
          steps: ['Answer directly in the first sentence.', `Use the moment: ${moment}.`, `Say what it means: ${String(meaning).replace(/[.\s]+$/, '')}.`, 'Close on the story’s argument.'],
          why: 'A story answer earns its marks from one specific moment plus a comment on the language; a plot summary earns nothing.',
          e: `${d.argument} Anchor it in ${moment}.`,
          accept: [d.argument.split(' ').slice(0, 4).join(' ')],
        };
      },
    });
  }
}
