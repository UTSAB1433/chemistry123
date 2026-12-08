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
    const [what, parts, why] = t.pick([...FORMATS, ...FORMAT_BANK_2]);
    // a list of format parts is the answer to a list question, so the model
    // answer here is prose that names the parts in the order they appear
    const list = parts.split(',').map((x) => x.trim());
    const prose = `In ${what} the marker looks for ${list.length} parts, in this order: ${list.slice(0, -1).join(', ')} and finally ${list[list.length - 1]}. ${why}`;
    return {
      q: `List the parts a marker expects in ${what}, in the order they appear. Write as if for a reader who has never seen one before.`,
      a: prose,
      steps: list.slice(0, 6).map((x, i) => `${i + 1}. ${x}`),
      why,
      e: prose,
      accept: [list[0]],
    };
  },
});

defineEng({
  id: 'e1w-order', unit: 'e1-writing', marks: 2, kind: 'text', lvl: 2, topic: 'Writing formats: order and purpose',
  build: (rnd, t) => {
    const [what, parts, why] = t.pick([...FORMATS, ...FORMAT_BANK_2]);
    const list = parts.split(',').map((x) => x.trim());
    const k = t.pick([0, 1, list.length - 2, list.length - 1]);
    const position = k === 0 ? 'first' : k === list.length - 1 ? 'last' : `number ${k + 1}`;
    return {
      q: `In ${what}, which part comes ${position}, and why does it have to be there rather than elsewhere?`,
      a: `The ${position} part is “${list[k]}”. In ${what} the order carries meaning: ${why}`,
      steps: [`Recall the skeleton of ${what}.`, `Count to the ${position} part: ${list[k]}.`, 'Say what the position buys the reader.'],
      why,
      e: `“${list[k]}” — ${why}`,
      accept: [list[k]],
    };
  },
});

/* --------------------------------------------------------- format traps */
const FORMAT_BANK_2 = [
  ['a letter to a friend describing a journey', 'informal salutation, chatty opening, the journey in ordered paragraphs, one moment of detail, and a prediction about meeting again', 'An informal letter earns marks for voice — contractions, direct address and one specific detail.'],
  ['a newspaper report on a school event', 'a headline, a dateline with place and date, an opening paragraph answering what happened, the body with quotations from two participants, and a closing line on what happens next', 'A report answers what, when, where, who and the outcome in the first paragraph.'],
  ['a complaint email to a bus company', 'a subject line naming the service and the date, the facts of the problem in order, the loss you suffered, what you want done, and a deadline for a reply', 'A complaint earns its marks from the specific ask, not from the anger.'],
  ['a speech proposing a vote of thanks', 'a greeting, the reason for the gathering, the specific contribution of each person thanked, one anecdote, and a closing toast or invitation', 'Specific contributions, not adjectives — "he stayed until midnight printing the programmes" beats "he worked very hard".'],
  ['a magazine review of a recent film', 'a title, a short summary without spoilers, two paragraphs of judgement on different aspects, a comparison with something familiar, and a recommendation to a named audience', 'A review is an argument for a reader, so it must say who should watch it and why.'],
  ['a notice announcing a lost property office', 'NOTICE at the top, the institution name, the date, a heading, where and when to collect, and the signatory', 'A notice must answer where and when in fewer than fifty words.'],
  ['an article on the value of school libraries', 'a title that takes a position, an opening that states the problem, three paragraphs of argument with evidence, a counter-view answered, and a practical proposal', 'An article that only lists benefits has not argued; it must answer the other side.'],
  ['a proposal for a school recycling scheme', 'the problem in one line, numbered action points with who does what, the cost, the expected benefit, and a closing request for approval', 'Numbered action points are the format marks in a proposal — prose loses them.'],
];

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

/* ======================================================================
 * DEEPER: comprehension and precis are examiner JUDGEMENTS, and there are
 * only finitely many of them. What an examiner can do infinitely is set them
 * on a fresh passage, so these templates carry a new short passage every time
 * and ask a question the passage itself decides.
 * ==================================================================== */

const PASSAGES = [
  {
    subject: 'a town after its mill closed',
    text: 'The town had two seasons: the season of the mill, and the season of waiting for it to reopen. In the first, the streets filled at six and emptied at eight, and the noise was so constant that nobody noticed it. In the second, you could hear a bicycle a street away. Old Ramu said the silence was worse than the noise had ever been, and the young men who had never worked a shift laughed at him.',
    vocab: [['constant', 'never stopping'], ['dull', 'not loud or sharp']],
    tone: 'wistful and faintly bitter',
    inference: 'The silence is worse because it means the work, and with it the town’s future, has gone.',
  },
  {
    subject: 'a woman and a letter she keeps',
    text: 'She kept the letter in the tin where she kept buttons, and took it out every winter. The paper had gone soft at the folds, so she held it like something that might tear and be lost for good. Her grandson asked why she did not put it in a frame. She said a frame was for things you wanted other people to see.',
    vocab: [['soft at the folds', 'worn from being opened many times'], ['kept', 'stored carefully']],
    tone: 'tender and private',
    inference: 'The letter is a private grief, not a display — framing it would turn a feeling into an ornament.',
  },
  {
    subject: 'a committee that plans a railway',
    text: 'The committee met for two hours and produced a timetable. It was a good timetable. Every train connected, every platform was named, and nobody asked who would build the line. The chairman said the scheme was ready. The engineer, who had been silent all afternoon, asked whether a map was the same thing as a road.',
    vocab: [['produced', 'managed to make'], ['silent', 'not speaking']],
    tone: 'dry and ironic',
    inference: 'The timetable is treated as the achievement itself, and the engineer’s question exposes the gap between planning and doing.',
  },
  {
    subject: 'a librarian’s unusual opening hours',
    text: 'The library closed at seven, which was the hour the children came. For two years it had opened at seven instead, and for two years almost nobody came at seven. The librarian kept the later hours because a single boy had once told her he could not come before his mother finished work, and she had believed him.',
    vocab: [['almost nobody', 'very few people'], ['believed', 'accepted as true']],
    tone: 'quietly admiring',
    inference: 'The librarian’s hours are an act of faith in one person rather than a policy for many.',
  },
  {
    subject: 'the rainy season in the hills',
    text: 'Rain in the hills is not a nuisance but a season of its own. It arrives without ceremony, is greeted by nobody, and stays for weeks. The paths turn to grease, the post stops, and the village becomes a small argument that has no one left to argue with. And then, on some morning in September, the clouds lift off the ridge and you understand why anyone chose to live there at all.',
    vocab: [['without ceremony', 'with no formal announcement'], ['argument', 'a dispute']],
    tone: 'patient and finally celebratory',
    inference: 'The isolation is the price of the landscape, and the last sentence says the price is worth paying.',
  },
  {
    subject: 'an unrecognised teacher',
    text: 'He was the best teacher in the school and nobody knew his name. He taught in room nine, and the timetable had listed him as "vacant" for eleven years. When the inspectors came he was given a mop and a bucket, and when they had gone he was given his chalk back. He said he did not mind. The children, who did mind, called him sir.',
    vocab: [['vacant', 'not filled by anyone'], ['mind', 'object to']],
    tone: 'indignant beneath a flat surface',
    inference: 'The flatness of the telling is the protest: an institution that cannot name its best teacher has misread itself.',
  },
  {
    subject: 'an advertising meeting',
    text: 'The advertisement showed a boy of about twelve standing in a field of wheat, holding a telephone. Nobody in the meeting could say what the boy was doing in the field, or why the wheat, or why a telephone. The man from the agency said it was about connection. The client said it was about wheat. They compromised, and the poster showed both.',
    vocab: [['compromised', 'settled by each side giving up something'], ['agency', 'a firm that produces advertising']],
    tone: 'amused and satirical',
    inference: 'Nobody is thinking about the audience, so the compromise is between two guesses, not two arguments.',
  },
  {
    subject: 'a grandmother’s memory of a place',
    text: 'My grandmother could name every plant on the walk to the river and none of the streets. She had lived there for forty years and had never once used a street name; she said directions were given by trees, and the trees had not changed. When the road was widened the trees went, and for a month she did not leave the house.',
    vocab: [['widened', 'made broader'], ['directions', 'instructions for finding the way']],
    tone: 'affectionate and sorrowful',
    inference: 'Her map of the world was the living one, so a change to the landscape was a change to her memory.',
  },
  {
    subject: 'a museum with a single object',
    text: 'The museum had one room and one object in it: a wooden wheel from a cart that had carried grain for two hundred years. The label was four lines long. A visitor asked whether it was worth a whole building. The curator said the wheel was not worth the building; the four hundred families who had used it were.',
    vocab: [['curator', 'the person in charge of a museum collection'], ['worth', 'justifying the value']],
    tone: 'plain and firmly moral',
    inference: 'The object is a record of people, and the museum exists to keep that record rather than the wood.',
  },
  {
    subject: 'a surveyor’s ignored report',
    text: 'Every year the surveyor came, measured nothing in particular, and filed a report. Every year the file was opened, initialled and closed. On the twelfth year he wrote, in the remarks column, that the bridge had a crack. The file was opened, initialled and closed. Three months later the bridge came down, and the first thing anyone asked was who had been responsible.',
    vocab: [['initialled', 'signed with initials'], ['responsible', 'to blame']],
    tone: 'coldly ironic',
    inference: 'The system had the information and no way to act on it, so responsibility was everywhere and nowhere.',
  },
  {
    subject: 'a girl’s description of her village',
    text: 'The children were told to write about their village. Most of them wrote about the market, the temple and the bus stand. One girl wrote about the smell of the canal in April, and about the man who came to buy bottles and never spoke. The teacher read the last line twice: "Everyone here is waiting for someone who has already left."',
    vocab: [['canal', 'an artificial waterway'], ['waiting', 'staying until something happens']],
    tone: 'observant and melancholy',
    inference: 'The girl writes what the others have not noticed, and the last line turns a description of a place into a statement about its people.',
  },
  {
    subject: 'a shop that never advertises',
    text: 'The shop sold nothing anyone needed and stayed open for thirty years. It had no sign, no window display and no prices; you asked, and the owner told you. People said he was a bad businessman. He said a shop with a sign was a shop for strangers, and he had never wanted any.',
    vocab: [['advertises', 'makes publicly known'], ['display', 'an arrangement shown to the public']],
    tone: 'quietly defiant',
    inference: 'He is not failing at business — he is refusing a kind of business, and the refusal is the point.',
  },
  {
    subject: 'a village that rebuilt its own school',
    text: 'When the roof fell in, the district office promised a survey. The village waited a season, then met under the tree and counted what it had: four masons, a truck, and a great deal of opinion. They built the roof in eleven days. The survey arrived in the twelfth and found nothing to do.',
    vocab: [['survey', 'an official inspection'], ['opinion', 'a view about what should be done']],
    tone: 'dry and admiring',
    inference: 'The village succeeded by not waiting for permission, and the official machinery arrived only to confirm it was unnecessary.',
  },
  {
    subject: 'a woman who reads the newspaper aloud',
    text: 'Every morning she read the paper aloud to her father, who could no longer see. She read the deaths first, because that was the order he had always read them in. He never asked her to skip anything, and she never offered. It took forty minutes and was the only part of the day either of them called ours.',
    vocab: [['aloud', 'in a voice others can hear'], ['ours', 'belonging to the two of them']],
    tone: 'tender and restrained',
    inference: 'The ritual is the relationship: the reading matters less than the fact that it is shared and unvarying.',
  },
  {
    subject: 'a boy who learns to swim in a canal',
    text: 'Nobody taught him. He watched the older boys and copied the parts he could see, which was the arms. For a month he sank with excellent arms and then one afternoon his legs understood, and he was swimming. He never told anyone how it had happened, because he could not describe it and did not want to be asked.',
    vocab: [['copied', 'did the same as'], ['describe', 'say what something is like']],
    tone: 'warm and slightly wry',
    inference: 'Some knowledge arrives without instruction and cannot be passed on in words, which is why he keeps quiet about it.',
  },
  {
    subject: 'a clock that is kept five minutes fast',
    text: 'The station clock had been five minutes fast since before the war, and the stationmaster had never corrected it. Trains left by the official time; passengers left by the clock. In twelve years the arrangement had produced no accident, one broken engagement, and a habit of punctuality that the town was quietly proud of.',
    vocab: [['punctuality', 'being on time'], ['official', 'set by the authorities']],
    tone: 'amused and affectionate',
    inference: 'An error that everyone knows about becomes a custom, and the town prefers the habit to the correction.',
  },
  {
    subject: 'a teacher who marks in pencil',
    text: 'She marked in pencil because she had once been wrong. A boy had written something clumsy that turned out, on the third reading, to be the truest sentence in the class, and she had already written the mark in ink. Since then she kept an eraser in her pocket and told every set she taught why.',
    vocab: [['clumsy', 'awkwardly expressed'], ['truest', 'most accurate']],
    tone: 'humble and instructive',
    inference: 'She distrusts her own first judgement, and the pencil is the visible form of that distrust.',
  },
  {
    subject: 'an unfinished bridge',
    text: 'The bridge stopped a third of the way across the river and had stopped there for nine years. The money had been spent, the engineer had retired, and the road on the far side had since been built elsewhere. Children used the stub as a diving platform, which was the only useful thing it had ever been.',
    vocab: [['stub', 'the short remaining part'], ['elsewhere', 'somewhere else']],
    tone: 'wry and resigned',
    inference: 'A plan outlives its purpose, and the only use the structure finds is one nobody intended.',
  },
  {
    subject: 'a family that keeps a spare chair',
    text: 'There were five of them and six chairs, and the sixth was for whoever came. In twenty years the guests had been many, and the family had never once discussed the arrangement. When a visitor asked why, the mother said that a house with no spare chair was a house that had decided who was welcome.',
    vocab: [['arrangement', 'the way things are set out'], ['welcome', 'gladly received']],
    tone: 'warm and quietly principled',
    inference: 'The empty chair is a standing decision to stay open, kept without argument or notice.',
  },
  {
    subject: 'a boy who collects bus tickets',
    text: 'He kept the tickets in a shoebox, sorted by route, and could tell you the year of any one of them from the colour of the print. His father thought it a waste of a shelf. The boy said that a ticket was a day somebody had gone somewhere, and the shelf was the only record.',
    vocab: [['route', 'a fixed line of travel'], ['record', 'a kept account of something']],
    tone: 'gentle and slightly elegiac',
    inference: 'An ordinary collection is a way of holding on to time, and the boy knows exactly what he is keeping.',
  },
];



/** pick k DISTINCT items — t.pick takes a single array and returns one item */
const several = (rnd, arr, k) => {
  const pool = [...arr];
  const out = [];
  while (out.length < k && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return out;
};

/* the question types, each in the form that can actually be marked by machine:
   a one-word meaning or a named tone is multiple choice (as it is on the paper),
   a word count is a number, and only the inference and purpose questions are
   marked as prose — against a model answer with several claims in it. */

for (const mode of ['vocab', 'tone']) {
  defineEng({
    id: `e1c-${mode}`, unit: 'e1-comprehension', marks: 2, kind: 'mcq', lvl: 2, topic: `Comprehension: ${mode === 'vocab' ? 'meaning in context' : 'tone'}`,
    build: (rnd, t) => {
      const p = t.pick(PASSAGES);
      if (mode === 'vocab') {
        const [word, gloss] = p.vocab[0];
        const others = PASSAGES.filter((x) => x !== p).map((x) => x.vocab[0][1]);
        const opts = several(rnd, [...new Set(others)].filter((x) => x !== gloss), 3);
        return {
          q: `Read the passage. What does “${word}” most nearly mean here?\n\nPassage: “${p.text}”`,
          ...t.mcq(gloss, opts),
          e: `“${word}” here means “${gloss}” — read the sentence around it, not the dictionary's full list of meanings.`,
          why: 'A vocabulary-in-context question wants the meaning the passage gives the word, not the dictionary’s first entry.',
        };
      }
      const others = [...new Set(PASSAGES.filter((x) => x !== p).map((x) => x.tone))].filter((x) => x !== p.tone);
      return {
        q: `Read the passage. Which description of its tone is most accurate?\n\nPassage: “${p.text}”`,
        ...t.mcq(p.tone, several(rnd, others, 3)),
        e: `The tone is ${p.tone}: the writer keeps one foot outside the story and lets the last sentence do the arguing.`,
        why: 'A tone named without evidence is a guess; find the two or three words that prove it before choosing.',
      };
    },
  });
}

for (const mode of ['inference', 'purpose', 'evidence']) {
  defineEng({
    id: `e1c-${mode}`, unit: 'e1-comprehension', marks: 3, kind: 'text', lvl: 3, topic: `Comprehension: ${mode}`,
    build: (rnd, t) => {
      const p = t.pick(PASSAGES);
      if (mode === 'inference') {
        return {
          q: `Read the passage and answer in one sentence: what does it suggest beyond what it states outright?\n\nPassage: “${p.text}”`,
          a: `${p.inference} The passage never says this outright, so the evidence has to be gathered from the way the writer describes the scene rather than from a statement.`,
          steps: ['Find what the writer describes but does not explain.', 'Say what that description implies.', 'Keep it to one sentence, and do not retell the passage.'],
          why: 'An inference question is marked on the conclusion you draw, not on the facts you repeat.',
          e: p.inference,
          accept: [p.inference.split(/[,.;]/)[0]],
        };
      }
      if (mode === 'evidence') {
        return {
          q: `Read the passage. Which detail carries its argument, and why that one?\n\nPassage: “${p.text}”`,
          a: `${p.inference} The detail that carries it is the one the writer bothers to describe and does not explain, since an explained detail would be a statement rather than evidence.`,
          steps: ['Find the detail that gets the most specific words.', 'Ask why the writer chose it over the others.', 'Say what it proves that a statement could not.'],
          why: 'Evidence is what the writer shows instead of saying; naming it is the difference between an inference and a guess.',
          e: p.inference,
          accept: [p.inference.split(/[,.;]/)[0]],
        };
      }
      return {
        q: `Read the passage and answer in one or two sentences: what is the writer’s purpose in the last sentence?\n\nPassage: “${p.text}”`,
        a: `${p.inference} The last sentence is where the writer stops describing and starts arguing, so its purpose is to turn the scene into a judgement.`,
        steps: ['Read the last sentence twice.', 'Ask what the writer wants you to conclude.', 'Name the effect, then the method.'],
        why: 'Writers put their argument in the final sentence more often than anywhere else — start reading a passage at the end.',
        e: `${p.inference} The last sentence turns the scene into a judgement.`,
        accept: [p.inference.split(/[,.;]/)[0]],
      };
    },
  });
}

/* the word-count question is arithmetic, so it is marked as a number */
defineEng({
  id: 'e1p-length', unit: 'e1-precise', marks: 2, kind: 'numeric', lvl: 2, topic: 'Precis: the one-third rule',
  build: (rnd, t) => {
    const p = t.pick(PASSAGES);
    const words = p.text.split(/\s+/).length;
    const target = Math.round(words / 3);
    return {
      q: `A passage of ${words} words must be reduced to one-third of its length, as the precis question asks. How many words should your precis be? (Give the nearest whole number.)\n\nPassage: “${p.text}”`,
      // a precis may run a few words either side; pass an absolute tolerance and
      // let drawQuestion convert it to the fraction the markers expect
      a: target, unit: 'words', tol: Math.max(2, target * 0.08),
      e: `${words} ÷ 3 = ${target}, so aim for about ${target} words. Markers allow a little either side but not half the passage.`,
      steps: [`Divide ${words} by 3.`, 'Round to a workable number.', 'Stay within about ten words of it either way.'],
      why: 'The one-third rule is applied to the original, and the marker counts — a precis at half length loses the summary marks.',
    };
  },
});

for (const mode of ['main idea', 'title', 'compress', 'omit']) {
  defineEng({
    id: `e1p-${mode.replace(/\s+/g, '-')}`, unit: 'e1-precise', marks: 3, kind: 'text', lvl: 3, topic: `Precis: ${mode}`,
    build: (rnd, t) => {
      const p = t.pick(PASSAGES);
      if (mode === 'compress') {
        return {
          q: `The passage below is about ${p.subject}. Compress it to a single sentence of no more than twenty words.\n\nPassage: “${p.text}”`,
          a: `${p.inference} A one-sentence precis must carry the claim and one piece of evidence, and drop every example, quotation and aside.`,
          steps: ['Write the claim first, with no evidence.', 'Add the single detail that proves it.', 'Cut to twenty words.'],
          why: 'Compression is a test of what the passage is FOR: whatever cannot be cut without losing the argument is the argument.',
          e: p.inference,
          accept: [p.inference.split(/[,.;]/)[0]],
        };
      }
      if (mode === 'omit') {
        return {
          q: `The passage below is about ${p.subject}. Which sentence could be removed without damaging the argument, and why?\n\nPassage: “${p.text}”`,
          a: `Any sentence that supplies an example, a name or a piece of scene-setting can go; what cannot go is the sentence carrying the claim — ${p.inference}`,
          steps: ['Find the sentence that carries the claim.', 'Everything else is support.', 'Name one removable sentence and say what it was doing.'],
          why: 'A sentence that can be removed was support; a sentence that cannot be removed was the point — that distinction is what a precis question is testing.',
          e: p.inference,
          accept: ['example', 'support'],
        };
      }
      if (mode === 'main idea') {
        return {
          q: `The passage below is about ${p.subject}. State its main idea in one sentence.\n\nPassage: “${p.text}”`,
          a: `${p.inference} A precis of this passage must carry that claim and leave out the examples, which are only evidence for it.`,
          steps: ['Find the sentence that carries the argument.', 'Cut the examples and the dialogue.', 'Write the claim alone, in your own words.'],
          why: 'A precis is the argument, with nothing else in it — examples and dialogue are what get cut first.',
          e: p.inference,
          accept: [p.inference.split(/[,.;]/)[0]],
        };
      }
      return {
        q: `The passage below is about ${p.subject}. Suggest a title of not more than five words, and say what makes a good title.\n\nPassage: “${p.text}”`,
        a: `A good title is short, names the central idea rather than a detail, and is a phrase rather than a sentence with a full stop. The central idea here is that ${p.inference.charAt(0).toLowerCase()}${p.inference.slice(1)}`,
        steps: ['Name the central idea, not an example.', 'Keep it under five words.', 'No full stop at the end.'],
        why: 'A title naming a detail misleads the marker about what you think the passage is about.',
        e: `Short, central, a phrase — and the idea is: ${p.inference}`,
        accept: ['short'],
      };
    },
  });
}
