// ============ English Paper 1 · writing formats — the skeleton the marker wants ============
/**
 * Question 4 is the biggest single block of marks on Paper 1 and it is marked
 * on structure first. These items ask for the *skeleton* of a format (what
 * comes first, what may never be left out, what earns the format marks), plus
 * vocabulary and register. Answerable exactly, so no guessing.
 */
import { defineEng } from '../../../engine/gen.js';

/* ------------------------------------------------------- format knowledge */
const FORMATS = [
  ['a formal letter to the editor of a newspaper', 'the sender’s address, the date, the editor’s designation and address, the subject line, the salutation “Sir/Madam”, the body, the subscription “Yours faithfully”, and the sender’s name', 'The subject line is what separates a formal letter from an informal one, and “Yours faithfully” goes with “Sir/Madam”.'],
  ['a notice for the school noticeboard', 'the name of the institution at the top, the word NOTICE, the date, a short heading, the body of four to six lines, and the name and designation of the signatory', 'A notice is read standing up: under 50 words, no address, no salutation.'],
  ['a report for the school magazine', 'a heading, the reporter’s name and designation, a byline with the place and date, and a body in past tense with what happened, when, where and what was decided', 'A report answers what, when, where, who and the outcome — in that order, in the third person.'],
  ['an email to a company applying for a post', 'a clear subject line, a formal salutation, an opening that names the post applied for, a body giving qualifications, a closing line, and a formal sign-off with your full name', 'An email carries no address block; the subject line has to do that work.'],
  ['a speech for the school assembly', 'a greeting to the audience, the occasion, your own position on the issue, two or three arguments with examples, a counter-argument answered, and a call to action', 'A speech is heard, not read: short sentences, second person, one clear appeal at the end.'],
  ['an article for a magazine on a current issue', 'a title, the writer’s name, a first paragraph that states the issue, three or four paragraphs of argument with evidence, and a conclusion that offers a solution', 'An article argues; a report records. Do not write one when the paper asks for the other.'],
  ['a proposal for the school authorities', 'the heading PROPOSAL, a statement of the problem, the proposed action in numbered points, the expected benefit, and a closing request for approval', 'Numbering the action points is what earns the format marks in a proposal.'],
  ['a debate speech against the motion', 'the motion stated, your position declared, two or three arguments with evidence, a rebuttal of the opposite side, and a forceful closing appeal', 'A debate opens by declaring which side you are on — the marker looks for that in the first line.'],
];

defineEng({
  id: 'e1w-format', unit: 'e1-writing', marks: 2, kind: 'text', lvl: 2, topic: 'Writing formats',
  build: (rnd, t) => {
    const [what, parts, why] = t.pick(FORMATS);
    // a list of format parts is the answer to a list question, so the model
    // answer here is prose that names the parts in the order they appear
    const list = parts.split(',').map((x) => x.trim());
    const prose = `In ${what} the marker looks for ${list.length} parts, in this order: ${list.slice(0, -1).join(', ')} and finally ${list[list.length - 1]}. ${why}`;
    return {
      q: `List the parts a marker expects in ${what}, in the order they appear.`,
      a: prose,
      steps: list.slice(0, 6).map((x, i) => `${i + 1}. ${x}`),
      why,
      e: prose,
      accept: [list[0]],
    };
  },
});

/* --------------------------------------------------------- format traps */
const TRAPS = [
  ['The paper asks for a formal letter. Which closing is correct?', 'Yours faithfully', ['Yours sincerely', 'Yours truly', 'Best wishes'], '“Yours faithfully” pairs with “Dear Sir/Madam”; “Yours sincerely” pairs with a named person.'],
  ['A notice must NOT contain', 'the sender’s home address', ['the date', 'a heading', 'the signatory’s designation'], 'A notice is a public announcement, not a letter — no address block.'],
  ['Which is the correct subject line for a letter of complaint?', 'Subject: Poor service at the Kolkata branch on 4 March', ['Subject: Complaint', 'Subject: I am very angry', 'Subject: Letter'], 'A subject line names the issue and the occasion specifically.'],
  ['An article for a school magazine should be written in', 'the third person, with the writer’s name below the title', ['the second person throughout', 'the form of a letter', 'bullet points only'], 'An article informs and argues for a general reader; the byline carries the identity.'],
  ['Which opening belongs in a report, not a story?', 'The annual sports meet was held on 12 December in the school ground.', ['The sun had barely risen when we reached the ground.', '“You cannot be serious,” she said.', 'I have never liked Mondays.'], 'A report opens with the facts in the past tense and the passive is common.'],
  ['A speech should end with', 'a call to action addressed to the audience', ['a bibliography', 'the writer’s address', 'a table of figures'], 'The last line of a speech is what the audience remembers and acts on.'],
  ['Which register suits a letter to a friend?', 'Contracted verbs and first names', ['“Yours faithfully” and a subject line', 'Passive constructions throughout', 'Numbered headings'], 'Informal letters take contractions, idiom and direct address.'],
  ['A proposal must contain', 'numbered action points and a statement of expected benefit', ['a salutation and a subscription', 'a plot and characters', 'quoted dialogue'], 'A proposal is judged on whether the reader can approve it and act on it.'],
];

defineEng({
  id: 'e1w-trap', unit: 'e1-writing', marks: 1, kind: 'mcq', lvl: 2, topic: 'Format traps',
  build: (rnd, t) => {
    const [q, right, wrong, why] = t.pick(TRAPS);
    return { q, ...t.mcq(right, wrong), e: `“${right}”. ${why}`, why };
  },
});

/* ------------------------------------------------------ precise vocabulary */
const PRECISE = [
  ['He was very angry.', 'He was furious.', ['He was angry.', 'He was somewhat angry.', 'He was not calm.']],
  ['The room was very dirty.', 'The room was filthy.', ['The room was dirty.', 'The room was not clean.', 'The room was quite dirty.']],
  ['She walked slowly and heavily.', 'She trudged.', ['She walked.', 'She went slowly.', 'She was walking heavily.']],
  ['The food was very good.', 'The food was excellent.', ['The food was good.', 'The food was not bad.', 'The food was quite good.']],
  ['He said sorry for what he had done.', 'He apologised.', ['He said sorry.', 'He was sorry.', 'He felt bad about it.']],
  ['The light was very bright and hurt my eyes.', 'The glare hurt my eyes.', ['The light hurt my eyes.', 'The light was bright.', 'The light was very bright.']],
];

defineEng({
  id: 'e1w-precise', unit: 'e1-writing', marks: 1, kind: 'mcq', lvl: 2, topic: 'Precise word choice',
  build: (rnd, t) => {
    const [weak, right, wrong] = t.pick(PRECISE);
    return {
      q: `Which rewrite replaces the weak words with one precise word? “${weak}”`,
      ...t.mcq(right, wrong),
      e: `“${right}” — one exact word instead of “very” plus a general one.`,
      why: '“Very” plus an adjective is the habit that keeps a writing answer in the middle band. One precise word does the work.',
    };
  },
});

/* ------------------------------------------------------ connectives / cohesion */
const CONNECT = [
  ['The plan was expensive. ____, it was the only one that could work.', 'Nevertheless', ['Therefore', 'Similarly', 'For instance'], 'The two clauses contrast, so a concessive connector is needed.'],
  ['The results were poor. ____, the method was sound.', 'Even so', ['Consequently', 'Likewise', 'Above all'], 'The second clause limits the first, so a concessive connector.'],
  ['Prices rose sharply. ____, demand fell.', 'As a result', ['However', 'In contrast', 'For example'], 'The second clause is a consequence of the first.'],
  ['Some students prefer notes. ____, others learn by discussion.', 'Others learn by discussion. On the other hand,', ['Therefore', 'Consequently', 'Above all'], 'Two contrasting groups need a contrast connector.'],
];

defineEng({
  id: 'e1w-connective', unit: 'e1-writing', marks: 1, kind: 'mcq', lvl: 2, topic: 'Cohesion and connectives',
  build: (rnd, t) => {
    const [q, right, wrong, why] = t.pick(CONNECT);
    if (right.startsWith('Others')) {
      return {
        q: 'Which sentence uses the contrast connective correctly?',
        ...t.mcq('Some students prefer notes. On the other hand, others learn by discussion.', ['Some students prefer notes. Therefore, others learn by discussion.', 'Some students prefer notes. Consequently, others learn by discussion.', 'Some students prefer notes. Above all, others learn by discussion.']),
        e: '“On the other hand” marks the contrast between the two groups; “therefore” and “consequently” would claim a cause that is not there.',
        why: 'Match the connector to the logic: consequence, contrast, or example.',
      };
    }
    return { q: `Choose the connective that fits: “${q}”`, ...t.mcq(right, wrong), e: `“${right}”. ${why}`, why };
  },
});

/* --------------------------------------------------- opening / closing lines (text) */
const OPENERS = [
  {
    q: 'Write an opening line for an article arguing that school sports should be compulsory. One sentence is enough.',
    a: 'Make the claim in the first sentence, in a form that a reader could argue with, rather than announcing what you are about to do.',
    steps: ['State the position, do not describe the essay.', 'Keep it to one sentence.', 'Avoid “In this article I will discuss”.'],
    why: 'The opening earns the first impression; “I am going to write about” wastes it.',
  },
  {
    q: 'Write a closing line for a speech urging students to use the library more. One sentence is enough.',
    a: 'End with a short call to action addressed to the audience — an imperative that tells them what to do tomorrow.',
    steps: ['Address the audience directly.', 'Use an imperative verb.', 'Keep it under fifteen words.'],
    why: 'A speech that ends on a summary rather than a request leaves the audience with nothing to do.',
  },
];

defineEng({
  id: 'e1w-opening', unit: 'e1-writing', marks: 2, kind: 'text', lvl: 3, topic: 'Openings and closings',
  build: (rnd, t) => {
    const it = t.pick(OPENERS);
    return { q: it.q, a: it.a, steps: it.steps, why: it.why, e: it.a, accept: [it.a.split(',')[0]] };
  },
});
