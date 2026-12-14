// ============ questions that match the ISC paper exactly ============
// The blueprints in engine/exam.js ask for particular marks in particular
// sections, so these decks are built to that shape: the four composition genres,
// the directed-writing and proposal split, three grammar sets of five, and the
// comprehension split of vocabulary / same-word-different-meaning / short answers
// / summary. Section A of the Literature paper needs one-mark MCQs and "complete
// the sentence with a reason" items, so it gets its own deck.
import { qMacbeth3, qMacbeth4, qMacbeth5 } from './q-macbeth.js';
import qPrism from './q-prism.js';
import qRhapsody from './q-rhapsody.js';

/* ---------------- Paper 1 · Q1 composition (20 marks, 400–450 words) ---------------- */
export const qComposition = [
  {
    id: 'isc-e1c-1', t: 'Composition · narrative', lvl: 2,
    q: 'Write a composition of 400–450 words that ENDS with the words: "…and that was the last time I ever lied to my mother." (Narrative)',
    a: 'A first-person narrative in which a small lie escalates, is discovered at the worst possible moment, and ends with the narrator choosing honesty. The final sentence must be exactly the one given, and the story must earn it.',
    keys: ['first person', 'a specific scene', 'the lie', 'the consequence', 'the mother', 'the given ending in full'],
    e: 'Marked on: content that fits the ending (4), organisation into paragraphs with a clear build (4), language range and accuracy (6), and the mechanics — spelling, punctuation, sentence variety (6). The last line must be the one given, verbatim, and the story must make it land.',
    src: 'ISC PAPER 1 · Q1',
  },
  {
    id: 'isc-e1c-2', t: 'Composition · argumentative', lvl: 2,
    q: 'Write a composition of 400–450 words: "Social media has done more harm than good to the way teenagers think." Argue either FOR or AGAINST this statement.',
    a: 'A clearly one-sided argument with a stated position in the first paragraph, three developed reasons each supported by an example, a counter-argument that is acknowledged and answered, and a conclusion that restates the position without simply repeating it.',
    keys: ['a stated position', 'three reasons', 'evidence or examples', 'a counter-argument answered', 'a conclusion'],
    e: 'Marked on: a position that never wobbles (4), three distinct and developed reasons rather than a list (4), language and register (6), mechanics (6). Do not sit on the fence — the question says FOR or AGAINST.',
    src: 'ISC PAPER 1 · Q1',
  },
  {
    id: 'isc-e1c-3', t: 'Composition · descriptive', lvl: 2,
    q: 'Write a composition of 400–450 words describing a railway platform at 4 a.m., using at least three of the five senses and no dialogue.',
    a: 'A sustained description organised by movement through the scene, built from sensory detail — the cold, the smell of tea and diesel, the sound of a sweeper, the glare of one tube light — with no conversation and no plot.',
    keys: ['no dialogue', 'three or more senses', 'a clear order of movement', 'specific detail not generalisation', 'a mood'],
    e: 'Marked on: sustained observation rather than a story (4), organisation (4), vocabulary that is precise rather than decorative (6), mechanics (6). "It was very crowded and noisy" earns nothing; "a man asleep across two benches, his bag chained to his wrist" earns everything.',
    src: 'ISC PAPER 1 · Q1',
  },
  {
    id: 'isc-e1c-4', t: 'Composition · short story', lvl: 2,
    q: 'Write a short story of 400–450 words entitled "The Guest Who Never Left".',
    a: 'A complete short story — a situation, a turn, and a resolution — in which the title is justified literally or ironically. Dialogue should be used sparingly and every scene should move the story forward.',
    keys: ['a situation', 'a turning point', 'an ending that resolves', 'the title justified', 'showing rather than telling'],
    e: 'Marked on: a story with shape, not an anecdote (4), organisation (4), language (6), mechanics (6). A 450-word story needs one idea developed, not five introduced.',
    src: 'ISC PAPER 1 · Q1',
  },
];

/* ---------------- Paper 1 · Q2 directed writing (15) and proposal (10) ---------------- */
export const qDirected = [
  {
    id: 'isc-e1d-1', t: 'Directed writing · speech', lvl: 2,
    q: 'Your school is observing World Environment Day. Write the speech you will deliver, in 250–300 words, using these points: the problem in your own town · one change the school can make this term · what students can do individually · a closing appeal.',
    a: 'A speech addressed to the audience by name, using all four points in order, with a direct address, a rhetorical question and a closing appeal. Should read as spoken language, not an essay.',
    keys: ['address the audience', 'all four points', 'rhetorical question', 'closing appeal', '250–300 words'],
    e: 'Marked on: all the points used, and only the points given (5), the conventions of a speech — greeting, direct address, sign-off (5), language and accuracy (5). Missing one of the four points costs a whole band.',
    src: 'ISC PAPER 1 · Q2(a)',
  },
  {
    id: 'isc-e1d-2', t: 'Directed writing · newspaper report', lvl: 2,
    q: 'Write a newspaper report in 250–300 words on a fire that broke out in a market near your school, using the points: when and where · how it started · the damage · the response of the fire brigade · what the authorities have promised.',
    a: 'A report with a headline, a byline, a dateline, and a first paragraph that answers who, what, when, where; then the five points in descending order of importance; then a short statement from an official.',
    keys: ['headline', 'byline and dateline', 'the five points', 'third person and past tense', 'a quotation from an official'],
    e: 'Marked on: report conventions — headline, dateline, third person, past tense (5), the five points in a sensible order (5), language (5). Writing it as a story in the first person loses the format marks.',
    src: 'ISC PAPER 1 · Q2(a)',
  },
  {
    id: 'isc-e1d-3', t: 'Directed writing · article', lvl: 2,
    q: 'Write an article for your school magazine, in 250–300 words, on why sleep matters more than revision at 2 a.m. Use the points: what sleep does for memory · the cost of all-nighters · a realistic routine · a title that makes the reader stop.',
    a: 'An article with a title, an opening hook, a subheading or two, the four points developed, and a conclusion that gives the reader something to do.',
    keys: ['a title', 'an opening hook', 'the four points', 'subheadings or paragraphing', 'a conclusion with a call to action'],
    e: 'Marked on: all four points (5), article conventions — title, hook, sign-off (5), language suited to peers rather than an examiner (5).',
    src: 'ISC PAPER 1 · Q2(a)',
  },
  {
    id: 'isc-e1d-4', t: 'Directed writing · review', lvl: 2,
    q: 'Write a review of a film you have seen recently, in 250–300 words, for readers who have not seen it. Use the points: what it is about without spoiling it · the performances · what works · what does not · who should watch it.',
    a: 'A review with a title, a star rating or verdict, a spoiler-free summary, and judgement on performance and craft, ending with a recommendation to a named audience.',
    keys: ['no spoilers', 'a verdict or rating', 'the five points', 'judgement not just summary', 'a named audience'],
    e: 'Marked on: the five points (5), review conventions (5), evaluative language rather than a plot summary (5). A review that only retells the story has skipped the review.',
    src: 'ISC PAPER 1 · Q2(a)',
  },
  {
    id: 'isc-e1d-5', t: 'Proposal writing', lvl: 2,
    q: 'Your school wants to reduce the amount of paper it uses. Write a proposal of about 150 words to the Principal, in the ISC format: heading, introduction, objectives, list of measures, conclusion.',
    a: 'A formal proposal with five labelled parts: a heading naming the proposal, a one-sentence introduction of the problem, two or three numbered objectives, three to five numbered measures with who does what, and a concluding sentence requesting approval.',
    keys: ['heading', 'introduction', 'objectives', 'measures', 'conclusion'],
    e: 'Marked on: the five parts, clearly labelled (6), measures that are specific and feasible (2), formal register and accuracy (2). A proposal without an Objectives section cannot score full marks — it is the section the format exists for.',
    src: 'ISC PAPER 1 · Q2(b)',
  },
  {
    id: 'isc-e1d-6', t: 'Proposal writing · school trip', lvl: 2,
    q: 'Write a proposal of about 150 words to your Principal suggesting a one-day educational trip to a historical place, in the ISC format.',
    a: 'Heading · introduction naming the place and the class · objectives (what the students will learn) · measures (date, cost, supervision, transport, permission) · conclusion asking for approval.',
    keys: ['heading', 'the place named', 'objectives', 'practical measures', 'a request for approval'],
    e: 'Marked on: the five parts (6), practical detail — cost, consent, supervision (2), register (2).',
    src: 'ISC PAPER 1 · Q2(b)',
  },
];

/* ---------------- Paper 1 · Q3 grammar, three sets of five ---------------- */
export const qGrammarSets = [
  {
    id: 'isc-e1g-1', t: 'Grammar set · transformation', lvl: 1, type: 'mcq',
    q: '"He is too weak to walk." Rewrite using "so … that".',
    o: ['He is so weak that he cannot walk.', 'He is so weak that he can walk.', 'He is so weak to walk that he cannot.', 'He is weak so that he cannot walk.'],
    c: 0,
    e: '"too … to" becomes "so … that … not": too weak to walk → so weak that he cannot walk.',
    src: 'ISC PAPER 1 · Q3(i)',
  },
  {
    id: 'isc-e1g-2', t: 'Grammar set · transformation', lvl: 1, type: 'mcq',
    q: '"As soon as the bell rang, the students left." Rewrite using "No sooner … than".',
    o: ['No sooner had the bell rung than the students left.', 'No sooner the bell rang than the students left.', 'No sooner did the bell rang than the students left.', 'No sooner than the bell rang, the students left.'],
    c: 0,
    e: 'No sooner takes inversion and the past perfect: No sooner had the bell rung than …',
    src: 'ISC PAPER 1 · Q3(i)',
  },
  {
    id: 'isc-e1g-3', t: 'Grammar set · phrasal verb', lvl: 1, type: 'mcq',
    q: 'The meeting was ____ because of the storm. (cancelled)',
    o: ['called off', 'called on', 'called up', 'called for'],
    c: 0,
    e: 'call off = cancel; call on = visit; call up = telephone or summon; call for = demand.',
    src: 'ISC PAPER 1 · Q3(ii)',
  },
  {
    id: 'isc-e1g-4', t: 'Grammar set · phrasal verb', lvl: 1, type: 'mcq',
    q: 'She could not ____ the meaning of the poem at first. (understand)',
    o: ['make out', 'make up', 'make off', 'make over'],
    c: 0,
    e: 'make out = understand or decipher; make up = invent or reconcile; make off = run away; make over = transfer.',
    src: 'ISC PAPER 1 · Q3(ii)',
  },
  {
    id: 'isc-e1g-5', t: 'Grammar set · verb form', lvl: 1, type: 'mcq',
    q: 'By the time we reached the station, the train ____.',
    o: ['had left', 'has left', 'left', 'was leaving'],
    c: 0,
    e: 'Two past events: the earlier one takes the past perfect — the train had left before we reached it.',
    src: 'ISC PAPER 1 · Q3(iii)',
  },
  {
    id: 'isc-e1g-6', t: 'Grammar set · verb form', lvl: 1, type: 'mcq',
    q: 'She ____ in this school since 2019.',
    o: ['has been teaching', 'is teaching', 'teaches', 'taught'],
    c: 0,
    e: '"Since" with a point in time needs the present perfect continuous: has been teaching.',
    src: 'ISC PAPER 1 · Q3(iii)',
  },
];

/* ---------------- Paper 1 · Q4 comprehension, as the paper splits it ---------------- */
export const qComprehensionParts = [
  {
    id: 'isc-e1x-1', t: 'Comprehension · a word for a phrase', lvl: 1, type: 'mcq',
    q: 'Passage line: "He was a man of few words, but every one of them carried weight." Give one word for "a man of few words".',
    o: ['taciturn', 'talkative', 'eloquent', 'indifferent'],
    c: 0,
    e: 'Taciturn means habitually silent or saying very little — the phrase is being glossed, not described.',
    src: 'ISC PAPER 1 · Q4(i)(a)',
  },
  {
    id: 'isc-e1x-2', t: 'Comprehension · same word, different meaning', lvl: 2, type: 'mcq',
    q: 'In the passage "he could not bear the noise", the word "bear" means:',
    o: ['tolerate', 'carry', 'a large animal', 'give birth to'],
    c: 0,
    e: 'This is the Q4(i)(b) item: the same word in a new sense. From context it means tolerate.',
    src: 'ISC PAPER 1 · Q4(i)(b)',
  },
  {
    id: 'isc-e1x-3', t: 'Comprehension · short answer', lvl: 2,
    q: 'In one sentence of your own words, state why the writer says the village school mattered more than the town college.',
    a: 'The village school taught him how to think for himself, while the town college only taught him how to pass examinations.',
    keys: ['the village school taught him to think', 'the college only prepared him for exams', 'in his own words'],
    e: 'Two marks: one for the contrast, one for expressing it in your own words rather than lifting the sentence.',
    src: 'ISC PAPER 1 · Q4(ii)',
  },
  {
    id: 'isc-e1x-4', t: 'Comprehension · summary points', lvl: 2,
    q: 'List, in note form, four measures the passage says a city must take to keep its air breathable.',
    a: 'Four separate measures taken from the passage, each written as a short note rather than a sentence, with no repetition and nothing added from outside the passage.',
    keys: ['four separate measures', 'note form', 'taken from the passage', 'no repetition', 'no added opinion'],
    e: 'The summary carries 8 marks: 4 for four correct points, 4 for compressing them into about 100 words in your own words.',
    src: 'ISC PAPER 1 · Q4(iii)',
  },
];

/* ---------------- Paper 2 · Section A: one-mark MCQs and reasoning lines ---------------- */
const litMcq = (id, unit, t, q, o, c, e, src = 'ISC PAPER 2 · SECTION A') => ({ id, unit, t, q, o, c, e, src, lvl: 1, type: 'mcq' });

export const qLitSectionA = [
  // Macbeth and the texts appear through their units; these are the Section A shapes
  litMcq('isc-e2a-1', 'e2-macbeth-3', 'Macbeth · one mark', 'In the banquet scene, Macbeth is most disturbed by the appearance of:', ['Banquo’s ghost', 'a crowned child', 'the armed head', 'Hecate'], 0, 'Banquo’s ghost takes his seat at the table; the apparitions belong to the Act IV cauldron scene.'),
  litMcq('isc-e2a-2', 'e2-macbeth-4', 'Macbeth · one mark', 'The second apparition tells Macbeth that he cannot be harmed by:', ['any man born of a woman', 'Macduff', 'Malcolm', 'Birnam Wood'], 0, 'The bloody child says "none of woman born shall harm Macbeth" — the equivocation Macduff turns on its head.'),
  litMcq('isc-e2a-3', 'e2-macbeth-5', 'Macbeth · one mark', 'Macbeth’s final refusal to surrender is driven mainly by:', ['his inability to accept a life without the crown', 'his belief that the witches will save him', 'loyalty to Scotland', 'fear of Malcolm’s army'], 0, 'He has nothing left to lose and will not "play the Roman fool" — the despair of a man who cannot imagine a life without power.'),
  litMcq('isc-e2a-4', 'e2-prism-1', 'Atithi · one mark', 'The narrator in "Atithi" is troubled because the boy:', ['assumes a permanence the narrator never offered', 'refuses to leave the house', 'steals from the household', 'is afraid of the narrator'], 0, 'The boy treats the hospitality as adoption; the narrator’s freedom is threatened by the boy’s trust.'),
  litMcq('isc-e2a-5', 'e2-prism-2', 'The Cookie Lady · one mark', 'Bermuda’s visits to Mrs Drew are ultimately:', ['parasitic, though neither understands it at first', 'entirely innocent', 'a form of charity', 'arranged by his parents'], 0, 'He feeds on her in a literal, vampiric sense; the story makes dependence and exploitation the same gesture.'),
  litMcq('isc-e2a-6', 'e2-rhapsody-1', 'Telephone Conversation · one mark', 'The poem’s comedy comes mainly from:', ['the landlady’s obsession with the speaker’s skin colour', 'the speaker’s accent', 'a misunderstanding about the rent', 'a crossed telephone line'], 0, 'Soyinka makes the racism absurd by letting her catalogue shades of blackness as if she were choosing paint.'),
  {
    id: 'isc-e2a-7', unit: 'e2-rhapsody-2', t: 'Tithonus · reason', lvl: 1, type: 'text',
    q: 'Complete: Tithonus asks Aurora to undo her gift because …',
    a: 'Because immortality without eternal youth has left him withered and longing for death.',
    keys: ['immortality without youth', 'he grows old but cannot die', 'he longs for death', 'the gift has become a punishment'],
    e: 'One mark for the completion, one for the reason: the gift of life without the gift of youth is a punishment, not a blessing.',
    src: 'ISC PAPER 2 · SECTION A',
  },
  {
    id: 'isc-e2a-8', unit: 'e2-rhapsody-5', t: 'Death be not Proud · reason', lvl: 1, type: 'text',
    q: 'Complete: Donne calls death a "slave" because …',
    a: 'Because death cannot act on its own — it depends on fate, kings, and poison, and it merely copies sleep.',
    keys: ['death depends on other causes', 'fate, kings or accident', 'death is like sleep', 'death will itself die'],
    e: 'The argument of the sonnet: if death needs other agents to do its work, it is not a master but a servant.',
    src: 'ISC PAPER 2 · SECTION A',
  },
  {
    id: 'isc-e2a-9', unit: 'e2-prism-3', t: 'There Will Come Soft Rains · reason', lvl: 1, type: 'text',
    q: 'Complete: the house keeps working after the family is gone because …',
    a: 'Because the technology only knows routine — it has no way to notice that the people it serves no longer exist.',
    keys: ['technology follows routine', 'it cannot notice', 'the family is dead', 'nature is indifferent'],
    e: 'Bradbury’s point: the machines are not cruel, they are simply incapable of grief.',
    src: 'ISC PAPER 2 · SECTION A',
  },
  {
    id: 'isc-e2a-10', unit: 'e2-macbeth-5', t: 'Macbeth · reason', lvl: 1, type: 'text',
    q: 'Complete: Macbeth says his life "signifies nothing" because …',
    a: 'Because he has lost everything that gave it meaning — honour, love, friends and the respect of his people.',
    keys: ['honour lost', 'love lost', 'friends lost', 'a life without meaning'],
    e: '"I have lived long enough: my way of life is fall’n into the sere" — the last speech is a verdict on himself.',
    src: 'ISC PAPER 2 · SECTION A',
  },
];

/* the Paper 2 decks, exported together so bank.js can merge them */
export const LIT_SECTION_A = qLitSectionA;
export { qMacbeth3, qMacbeth4, qMacbeth5, qPrism, qRhapsody };
