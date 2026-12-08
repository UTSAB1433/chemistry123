// ============ English Paper 1 · Grammar — generated, not memorised ============
/**
 * ISC Paper 1 Question 1 is ten one-mark grammar items. They are the most
 * mechanical marks on the paper and the easiest to make infinite: a rule, a
 * pool of words that follow it, and a stem that is different every time.
 *
 * Every item grades as an MCQ, so the mark is exact — no "estimated %" here.
 */
import { defineEng } from '../../../engine/gen.js';

const cap = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);

/* ---------------------------------------------------------------- articles */
const AN_H = ['honest', 'hour', 'heir', 'honour', 'honourable'];
const A_U = ['useful', 'uniform', 'union', 'university', 'European', 'one-way', 'unique', 'unanimous'];

defineEng({
  id: 'e1g-article', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 1, topic: 'Articles by sound',
  build: (rnd, t) => {
    const mode = t.pick(['an-h', 'a-u', 'an-vowel', 'a-cons']);
    if (mode === 'an-h') {
      const w = t.pick(AN_H);
      const noun = t.pick(['woman', 'man', 'effort', 'answer', 'student']);
      const right = `an ${w} ${noun}`;
      return {
        q: `Choose the correct option to fill the blank: “She is ____ ${w} ${noun}.”`,
        ...t.mcq(right, [`a ${w} ${noun}`, `the ${w} ${noun}`, `an ${w} ${noun}s`]),
        e: `“${cap(w)}” begins with a vowel SOUND because the h is silent, so it takes “an”. Spelling alone would get this wrong.`,
        why: 'Articles follow the sound of the first syllable, not the first letter.',
      };
    }
    if (mode === 'a-u') {
      const w = t.pick(A_U);
      const noun = w === 'one-way' ? 'street' : t.pick(['trip', 'decision', 'result', 'building']);
      const right = `a ${w} ${noun}`;
      return {
        q: `Choose the correct option to fill the blank: “It was ____ ${w} ${noun}.”`,
        ...t.mcq(right, [`an ${w} ${noun}`, `the ${w} ${noun}`, `a ${w} ${noun}s`]),
        e: `“${cap(w)}” is spelled with a vowel letter but begins with the consonant sound /j/ (or /w/ in “one-way”), so it takes “a”.`,
        why: 'A vowel letter is not a vowel sound: “a university”, “a European”, “a one-way street”.',
      };
    }
    if (mode === 'an-vowel') {
      const w = t.pick(['apple', 'umbrella', 'idea', 'island', 'orange', 'engineer']);
      const right = `an ${w}`;
      return {
        q: `Fill the blank: “He bought ____ ${w} yesterday.”`,
        ...t.mcq(right, [`a ${w}`, `the ${w}`, `an ${w}s`]),
        e: `“${cap(w)}” starts with a vowel sound, so the indefinite article is “an”.`,
        why: 'Use “an” before a vowel sound, “a” before a consonant sound, “the” only when both of you know which one.',
      };
    }
    const w = t.pick(['book', 'car', 'house', 'question', 'letter', 'picture']);
    const right = `a ${w}`;
    return {
      q: `Fill the blank: “She needs ____ ${w} for the class.”`,
      ...t.mcq(right, [`an ${w}`, `the ${w}`, `a ${w}s`]),
      e: `“${cap(w)}” starts with a consonant sound, so the article is “a”.`,
      why: 'The indefinite article names one of many; “the” would mean a particular one you both have in mind.',
    };
  },
});

/* ------------------------------------------------------------ prepositions */
const PREP = [
  ['The train arrived ____ the platform at six.', ['at', 'in', 'on', 'by'], 'at', '“Arrive at” takes a point such as a platform, a station or a town building; “arrive in” takes a city or country.'],
  ['She has been living here ____ 2019.', ['since', 'for', 'from', 'by'], 'since', '“Since” takes a point in time; “for” takes a length of time (“for six years”).'],
  ['He has worked here ____ six years.', ['for', 'since', 'during', 'from'], 'for', '“For” takes a duration; “since” would need a starting point such as 2019.'],
  ['The book was written ____ Rabindranath Tagore.', ['by', 'from', 'with', 'of'], 'by', 'The agent of a passive verb takes “by”.'],
  ['She is good ____ mathematics.', ['at', 'in', 'on', 'with'], 'at', '“Good at” a subject or skill; “good for” a purpose; “good with” people or tools.'],
  ['He is afraid ____ heights.', ['of', 'from', 'at', 'to'], 'of', '“Afraid of” is the fixed collocation; “afraid from” is not English.'],
  ['They were sitting ____ the table when I came in.', ['at', 'on', 'in', 'over'], 'at', 'You sit AT a table; “on the table” would put them on top of it.'],
  ['The results will be announced ____ Monday morning.', ['on', 'in', 'at', 'by'], 'on', 'Days take “on”, mornings used alone take “in”, and clock times take “at”.'],
  ['We must finish the project ____ Friday.', ['by', 'until', 'till', 'for'], 'by', '“By” means not later than; “until” means up to that moment and then stopping.'],
  ['He is married ____ my cousin.', ['to', 'with', 'by', 'of'], 'to', '“Married to” is the fixed form; “married with” is a common error carried over from other languages.'],
  ['The teacher was angry ____ the noise.', ['about', 'on', 'to', 'of'], 'about', '“Angry about” a thing, “angry with” a person.'],
  ['There is no exception ____ this rule.', ['to', 'for', 'of', 'in'], 'to', '“An exception to a rule” is the fixed collocation.'],
];

defineEng({
  id: 'e1g-preposition', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 1, topic: 'Prepositions',
  build: (rnd, t) => {
    const [q, opts, right, why] = t.pick(PREP);
    return { q, ...t.mcq(right, opts.filter((o) => o !== right)), e: `“${right}”. ${why}`, why };
  },
});

/* ---------------------------------------------------------------- tense */
const TENSE = [
  { q: 'By the time we reached the station, the train ____.', right: 'had left', wrong: ['has left', 'left', 'was leaving'], why: 'Past perfect for the earlier of two past actions: the leaving happened before the reaching.' },
  { q: 'She ____ in this school since 2018.', right: 'has been teaching', wrong: ['is teaching', 'teaches', 'was teaching'], why: '“Since” with a present result needs the present perfect, and the action is still going on, so present perfect continuous.' },
  { q: 'I ____ him tomorrow at the library.', right: 'am meeting', wrong: ['meet', 'will met', 'have met'], why: 'An arrangement already fixed takes the present continuous, not “will”.' },
  { q: 'If it rains tomorrow, we ____ the match.', right: 'will cancel', wrong: ['would cancel', 'cancel', 'will cancelled'], why: 'First conditional: present tense in the if-clause, “will” in the main clause.' },
  { q: 'He said that he ____ busy that evening.', right: 'was', wrong: ['is', 'will be', 'has been'], why: 'Reported speech backshifts the tense, so “is” becomes “was”.' },
  { q: 'The letter ____ by the time you arrive.', right: 'will have been written', wrong: ['will write', 'will be writing', 'has written'], why: 'Future perfect passive: completed before a future point, and the letter does not write itself.' },
  { q: 'Look at those clouds — it ____ rain.', right: 'is going to', wrong: ['will', 'would', 'shall'], why: 'Evidence in front of you takes “going to”, not a bare prediction with “will”.' },
  { q: 'She ____ the piano every evening when she was a child.', right: 'played', wrong: ['plays', 'has played', 'is playing'], why: 'A finished past habit takes the simple past; “used to play” would also be right.' },
];

defineEng({
  id: 'e1g-tense', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 1, topic: 'Tenses',
  build: (rnd, t) => {
    const it = t.pick(TENSE);
    return {
      q: `Choose the correct form: “${it.q}”`,
      ...t.mcq(it.right, it.wrong),
      e: `“${it.right}”. ${it.why}`,
      why: 'Read the time marker first — since, by the time, tomorrow, every evening for a finished period.',
    };
  },
});

/* --------------------------------------------------------- subject–verb */
const SVA = [
  { q: 'Neither the teacher nor the students ____ ready.', right: 'were', wrong: ['was', 'is', 'has'], why: 'With “neither … nor” the verb agrees with the nearer subject, here “students”.' },
  { q: 'Each of the boys ____ given a prize.', right: 'was', wrong: ['were', 'have', 'are'], why: '“Each” is singular however long the phrase after it is.' },
  { q: 'The number of applicants ____ risen sharply.', right: 'has', wrong: ['have', 'are', 'were'], why: '“The number of” is singular; “a number of” is plural.' },
  { q: 'Bread and butter ____ his only breakfast.', right: 'is', wrong: ['are', 'were', 'have'], why: 'One dish, not two things, so the verb is singular.' },
  { q: 'A flock of birds ____ over the field.', right: 'flies', wrong: ['fly', 'are flying to', 'have flew'], why: 'A collective noun such as “flock” is singular when it acts as one body.' },
  { q: 'Either of the answers ____ acceptable.', right: 'is', wrong: ['are', 'were', 'have'], why: '“Either” is singular on its own.' },
  { q: 'Ten kilometres ____ a long way to walk.', right: 'is', wrong: ['are', 'were', 'have'], why: 'A distance is treated as one amount, so the verb is singular.' },
];

defineEng({
  id: 'e1g-agreement', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 1, topic: 'Subject–verb agreement',
  build: (rnd, t) => {
    const it = t.pick(SVA);
    return { q: `Choose the correct verb: “${it.q}”`, ...t.mcq(it.right, it.wrong), e: `“${it.right}”. ${it.why}`, why: 'Find the real subject first, then ignore everything between it and the verb.' };
  },
});

/* ---------------------------------------------------------- active/passive */
const VOICE = [
  ['The committee approved the proposal.', 'The proposal was approved by the committee.', ['The proposal is approved by the committee.', 'The proposal has approved the committee.', 'The proposal was approving the committee.']],
  ['Someone has stolen my bicycle.', 'My bicycle has been stolen.', ['My bicycle has stolen.', 'My bicycle was stolen by someone has.', 'My bicycle is being stolen.']],
  ['They will finish the work tomorrow.', 'The work will be finished tomorrow.', ['The work will finish tomorrow.', 'The work is finished tomorrow.', 'The work would be finishing tomorrow.']],
  ['The manager is signing the documents.', 'The documents are being signed by the manager.', ['The documents are signed the manager.', 'The documents is being signed by the manager.', 'The documents have been signing by the manager.']],
  ['People speak English all over the world.', 'English is spoken all over the world.', ['English speaks all over the world.', 'English was spoken all over the world.', 'English is speaking all over the world.']],
];

defineEng({
  id: 'e1g-voice', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Active and passive voice',
  build: (rnd, t) => {
    const [active, right, wrong] = t.pick(VOICE);
    return {
      q: `Rewrite in the passive voice: “${active}”`,
      ...t.mcq(right, wrong),
      e: `“${right}”. The object of the active sentence becomes the subject, and the verb becomes the right form of “be” plus the past participle.`,
      why: 'Keep the tense: present simple → “is/are” + participle, perfect → “has/have been” + participle.',
    };
  },
});

/* ------------------------------------------------------------ reported speech */
const REPORTED = [
  ['He said, “I am tired.”', 'He said that he was tired.', ['He said that he is tired.', 'He said that I was tired.', 'He said that he had tired.']],
  ['She said, “I will call you tomorrow.”', 'She said that she would call me the next day.', ['She said that she will call me tomorrow.', 'She said that she would call you tomorrow.', 'She said that she calls me the next day.']],
  ['The teacher said, “The earth revolves round the sun.”', 'The teacher said that the earth revolves round the sun.', ['The teacher said that the earth revolved round the sun.', 'The teacher said that earth revolves round a sun.', 'The teacher says that the earth revolved round the sun.']],
  ['He said, “I have finished the work.”', 'He said that he had finished the work.', ['He said that he has finished the work.', 'He said that he finished the work now.', 'He said that he was finished the work.']],
  ['She asked, “Where do you live?”', 'She asked where I lived.', ['She asked where did I live.', 'She asked where I live?', 'She asked that where I lived.']],
];

defineEng({
  id: 'e1g-reported', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Reported speech',
  build: (rnd, t) => {
    const [direct, right, wrong] = t.pick(REPORTED);
    return {
      q: `Turn into indirect speech: ${direct}`,
      ...t.mcq(right, wrong),
      e: `“${right}”. Pronouns and time words shift with the speaker, the tense backshifts one step, and a question becomes a statement in normal word order.`,
      why: 'A universal truth is the exception — “the earth revolves” stays in the present tense.',
    };
  },
});

/* -------------------------------------------------------------- idioms */
const IDIOM = [
  ['to let the cat out of the bag', 'to reveal a secret', ['to lose a pet', 'to create confusion', 'to escape danger']],
  ['to bite the bullet', 'to endure something painful bravely', ['to lose your temper', 'to eat too quickly', 'to refuse firmly']],
  ['a blessing in disguise', 'something good that seemed bad at first', ['a hidden danger', 'an expensive gift', 'a false promise']],
  ['to beat about the bush', 'to avoid coming to the point', ['to search everywhere', 'to speak very loudly', 'to work in a garden']],
  ['to burn the midnight oil', 'to study or work late into the night', ['to waste electricity', 'to celebrate all night', 'to spoil an opportunity']],
  ['once in a blue moon', 'very rarely', ['at the right moment', 'every month', 'suddenly and unexpectedly']],
  ['to turn a deaf ear', 'to refuse to listen', ['to hear with difficulty', 'to pretend to be ill', 'to speak rudely']],
  ['to smell a rat', 'to suspect something is wrong', ['to notice a bad smell', 'to find a small animal', 'to make an accusation']],
  ['at the drop of a hat', 'immediately and without hesitation', ['with great difficulty', 'after long thought', 'on a sudden journey']],
  ['to keep one’s fingers crossed', 'to hope for good luck', ['to make a promise', 'to refuse to help', 'to hide something']],
];

defineEng({
  id: 'e1g-idiom', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 1, topic: 'Idioms',
  build: (rnd, t) => {
    const [idiom, right, wrong] = t.pick(IDIOM);
    return {
      q: `What does the idiom “${idiom}” mean?`,
      ...t.mcq(right, wrong),
      e: `“${idiom}” means ${right}.`,
      why: 'An idiom carries one fixed meaning; working it out word by word is exactly what the wrong options want you to do.',
    };
  },
});

/* ---------------------------------------------------------- phrasal verbs */
const PHRASAL = [
  ['The meeting was ____ because of the storm.', 'called off', ['called on', 'called up', 'called for'], 'Called off = cancelled.'],
  ['I cannot ____ the noise any longer.', 'put up with', ['put off with', 'put out with', 'put down with'], 'Put up with = tolerate.'],
  ['She ____ the offer without a second thought.', 'turned down', ['turned up', 'turned over', 'turned in'], 'Turned down = refused.'],
  ['The car ____ on the highway.', 'broke down', ['broke out', 'broke in', 'broke up'], 'Broke down = stopped working.'],
  ['He ____ his father in every way.', 'takes after', ['takes off', 'takes in', 'takes up'], 'Takes after = resembles.'],
  ['We must ____ the problem before it gets worse.', 'sort out', ['sort in', 'sort on', 'sort by'], 'Sort out = resolve.'],
  ['The plan fell ____ for want of money.', 'through', ['off', 'out', 'down'], 'Fell through = failed to happen.'],
  ['Please ____ the lights before you leave.', 'put out', ['put up', 'put off', 'put by'], 'Put out = extinguish.'],
];

defineEng({
  id: 'e1g-phrasal', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Phrasal verbs',
  build: (rnd, t) => {
    const [q, right, wrong, why] = t.pick(PHRASAL);
    return { q: `Fill the blank with the right phrasal verb: “${q}”`, ...t.mcq(right, wrong), e: `${cap(right)}. ${why}`, why };
  },
});

/* ------------------------------------------------------- sentence transformation */
const TRANSFORM = [
  ['He is too weak to walk.', 'He is so weak that he cannot walk.', ['He is so weak to walk.', 'He is too weak that he cannot walk.', 'He is weak enough to walk.'], '“Too … to” becomes “so … that … cannot”.'],
  ['She is cleverer than her brother.', 'Her brother is not as clever as she is.', ['Her brother is cleverer than she is.', 'Her brother is as clever as she is.', 'She is not as clever as her brother.'], 'A comparative becomes a negative “as … as” the other way round.'],
  ['As soon as he arrived, it began to rain.', 'No sooner had he arrived than it began to rain.', ['No sooner he arrived than it began to rain.', 'No sooner did he arrive when it began to rain.', 'As soon as had he arrived it began to rain.'], '“No sooner” inverts the subject and auxiliary and takes “than”.'],
  ['He was so tired that he could not speak.', 'He was too tired to speak.', ['He was too tired that he could not speak.', 'He was so tired to speak.', 'He was tired enough to speak.'], '“So … that … cannot” squeezes into “too … to”.'],
  ['I have never seen such a beautiful garden.', 'Never have I seen such a beautiful garden.', ['Never I have seen such a beautiful garden.', 'Never did I saw such a beautiful garden.', 'I never have seen so beautiful a garden.'], 'A negative adverb at the front forces inversion of the auxiliary.'],
  ['Unless you work hard, you will fail.', 'If you do not work hard, you will fail.', ['If you work hard, you will fail.', 'Unless you do not work hard, you will fail.', 'If you will not work hard, you fail.'], '“Unless” equals “if … not”, with the negative already built in.'],
];

defineEng({
  id: 'e1g-transform', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Sentence transformation',
  build: (rnd, t) => {
    const [from, right, wrong, why] = t.pick(TRANSFORM);
    return { q: `Rewrite without changing the meaning: “${from}”`, ...t.mcq(right, wrong), e: `${why} “${right}”`, why };
  },
});

/* ------------------------------------------------------- error correction */
const ERROR = [
  ['One of my friend is a doctor.', 'One of my friends is a doctor.', ['One of my friend are a doctor.', 'One of my friends are a doctor.', 'One of my friend is doctor.'], '“One of” takes a plural noun but a singular verb.'],
  ['He discussed about the plan.', 'He discussed the plan.', ['He discussed on the plan.', 'He discussed with the plan.', 'He discussed about the plan with.'], '“Discuss” takes a direct object — the “about” is the error.'],
  ['She is senior than me.', 'She is senior to me.', ['She is senior from me.', 'She is more senior than to me.', 'She is senior than I am to.'], 'Senior, junior, superior and inferior take “to”.'],
  ['I am looking forward to meet you.', 'I am looking forward to meeting you.', ['I am looking forward to met you.', 'I am looking forward meeting you.', 'I am looking forward for meeting you.'], '“To” here is a preposition, so it takes an -ing form.'],
  ['Neither of the two answers are correct.', 'Neither of the two answers is correct.', ['Neither of the two answers were correct.', 'Neither of the two answer is correct.', 'Neither of the two answers have correct.'], '“Neither of” is singular.'],
  ['He returned back from Delhi.', 'He returned from Delhi.', ['He returned back to Delhi.', 'He was returned back from Delhi.', 'He returned back from Delhi yesterday back.'], '“Return” already means “go back”, so “back” is redundant.'],
];

defineEng({
  id: 'e1g-error', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Error correction',
  build: (rnd, t) => {
    const [wrongText, right, wrong, why] = t.pick(ERROR);
    return {
      q: `Which version corrects the error in “${wrongText}”?`,
      ...t.mcq(right, wrong),
      e: `“${right}”. ${why}`,
      why: 'Read the sentence for the missing or extra word first; that is where the error usually is.',
    };
  },
});

/* ------------------------------------------------------- non-finite / gerund */
const NONFINITE = [
  ['He suggested ____ a taxi.', 'taking', ['to take', 'take', 'took'], '“Suggest” takes a gerund, never an infinitive.'],
  ['I would rather ____ at home tonight.', 'stay', ['to stay', 'staying', 'stayed'], '“Would rather” takes the bare infinitive.'],
  ['She is used to ____ up early.', 'getting', ['get', 'got', 'be getting'], '“Used to” meaning accustomed takes -ing; “used to get” means a past habit.'],
  ['It is no use ____ about it now.', 'complaining', ['to complain', 'complain', 'complained'], '“It is no use” takes a gerund.'],
  ['They made him ____ the truth.', 'tell', ['to tell', 'telling', 'told'], '“Make” takes a bare infinitive in the active voice.'],
  ['He denied ____ the money.', 'taking', ['to take', 'take', 'took'], '“Deny” takes a gerund.'],
  ['I look forward to ____ from you.', 'hearing', ['hear', 'heard', 'be hearing'], 'The “to” is a preposition here, so the verb takes -ing.'],
];

defineEng({
  id: 'e1g-nonfinite', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Gerunds and infinitives',
  build: (rnd, t) => {
    const [q, right, wrong, why] = t.pick(NONFINITE);
    return { q: `Fill the blank: “${q}”`, ...t.mcq(right, wrong), e: `“${right}”. ${why}`, why };
  },
});

/* ------------------------------------------------------- word formation */
const WORDFORM = [
  ['His ____ of the situation was completely wrong.', 'assessment', ['assess', 'assessing', 'assessed'], 'A noun is needed after “his”, so the abstract noun “assessment”.'],
  ['The ____ of the scheme was delayed by a year.', 'implementation', ['implement', 'implemented', 'implementing'], '“The ___ of” needs a noun: implementation.'],
  ['She spoke with great ____.', 'confidence', ['confident', 'confidently', 'confide'], '“With great” is completed by a noun, not an adjective or adverb.'],
  ['The results were ____ encouraging.', 'surprisingly', ['surprising', 'surprise', 'surprised'], 'An adverb modifies the adjective “encouraging”.'],
  ['It was an ____ performance.', 'outstanding', ['outstandingly', 'outperform', 'outstood'], 'An adjective modifies the noun “performance”.'],
  ['He is well known for his ____.', 'generosity', ['generous', 'generously', 'generate'], '“His” marks a noun: generosity.'],
];

defineEng({
  id: 'e1g-wordform', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Word formation',
  build: (rnd, t) => {
    const [q, right, wrong, why] = t.pick(WORDFORM);
    return { q: `Choose the correct form of the word to fill the blank: “${q}”`, ...t.mcq(right, wrong), e: `“${right}”. ${why}`, why };
  },
});

/* ------------------------------------------------------- one-mark vocabulary */
const VOCAB = [
  ['ephemeral', 'lasting a very short time', ['extremely large', 'very difficult', 'widely respected']],
  ['ubiquitous', 'present everywhere', ['completely absent', 'only seasonal', 'strictly forbidden']],
  ['meticulous', 'showing great attention to detail', ['careless by habit', 'suspicious of others', 'unusually generous']],
  ['reticent', 'unwilling to speak freely', ['eager to argue', 'unable to read', 'fond of company']],
  ['benevolent', 'kind and generous', ['stern and silent', 'jealous of success', 'wealthy by trade']],
  ['candid', 'honest and direct', ['secretive by nature', 'easily offended', 'untidily dressed']],
  ['prudent', 'showing careful judgement', ['rash and hasty', 'loud and showy', 'weary and slow']],
  ['tenacious', 'holding on firmly', ['easily frightened', 'quickly bored', 'loosely tied']],
  ['ambiguous', 'open to more than one meaning', ['completely clear', 'nearly silent', 'highly emotional']],
  ['superfluous', 'more than is needed', ['exactly sufficient', 'impossible to obtain', 'extremely valuable']],
];

defineEng({
  id: 'e1g-vocab-syn', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Vocabulary in context',
  build: (rnd, t) => {
    const [word, right, wrong] = t.pick(VOCAB);
    return {
      q: `In one word, what does “${word}” mean?`,
      ...t.mcq(right, wrong),
      e: `“${word}” means ${right}.`,
      why: 'Learn vocabulary in a sentence, not in a list — the paper always tests the meaning in context.',
    };
  },
});

/* ------------------------------------------------------- comprehension skills (text) */
const TEXTSKILL = [
  {
    q: 'A comprehension question carries two marks and asks: “What two things does the writer say the scheme will achieve?” Write the two-word answer shape a marker expects.',
    a: 'State two separate achievements, each in a short noun phrase, in your own words rather than copying a whole sentence.',
    steps: ['Give two distinct points, one for each mark.', 'Use your own words, keeping the writer’s meaning.', 'Do not add a third point — only the first two are marked.'],
    why: 'Two marks means two points. One long copied sentence earns one mark at most.',
  },
  {
    q: 'A question asks for the tone of a paragraph. What must your answer contain to earn the full mark?',
    a: 'Name the tone in one word and support it with a quoted word or phrase from the passage.',
    steps: ['Name the tone precisely (bitter, nostalgic, ironic).', 'Quote the two or three words that prove it.', 'One sentence is enough — the quote is the evidence.'],
    why: 'A tone named without evidence is a guess; evidence without a name is a summary. The mark needs both.',
  },
  {
    q: 'A comprehension question says “Give the meaning of the word ‘perilous’ as used in the passage”. How should you answer?',
    a: 'Give a synonym that fits the context of the passage, not a dictionary definition listing every meaning.',
    steps: ['Choose the meaning that fits this sentence.', 'Give one word or a short phrase.', 'If you are unsure, use the surrounding words as clues.'],
    why: 'The paper tests the word in context, so a definition that ignores the passage can be wrong even if it is a real meaning.',
  },
];

defineEng({
  id: 'e1c-skill', unit: 'e1-comprehension', marks: 2, kind: 'text', lvl: 2, topic: 'Answering comprehension questions',
  build: (rnd, t) => {
    const it = t.pick(TEXTSKILL);
    return { q: it.q, a: it.a, steps: it.steps, why: it.why, e: it.a, accept: [it.a.split(',')[0]] };
  },
});

/* ------------------------------------------------------ precis (text) */
const PRECIS = [
  {
    q: 'A passage of 300 words must be reduced to about one-third. How long should your precis be, and what must it contain?',
    a: 'About one hundred words, containing the passage’s main argument in your own words, in continuous prose, with nothing added and nothing important left out.',
    steps: ['Count: one-third of 300 is about 100 words.', 'Find the main claim, not the examples.', 'Write it in your own words, in one paragraph.'],
    why: 'A precis is the argument and nothing else — examples, repetition and the writer’s ornamental language all go.',
  },
  {
    q: 'What three things should a good precis title do?',
    a: 'It should be short, capture the main idea of the passage, and avoid a full sentence.',
    steps: ['Short — a phrase, not a sentence.', 'It names the central idea, not a detail.', 'No full stop at the end.'],
    why: 'A title that names a detail misleads the marker about what you think the passage is about.',
  },
];

defineEng({
  id: 'e1p-precis', unit: 'e1-precise', marks: 3, kind: 'text', lvl: 3, topic: 'Precis rules',
  build: (rnd, t) => {
    const it = t.pick(PRECIS);
    return { q: it.q, a: it.a, steps: it.steps, why: it.why, e: it.a, accept: [it.a.split(',')[0]] };
  },
});

/* ======================================================================
 * Volume: English cannot vary a number, so it varies the CONTENT.
 * Each pool below is a real bank of board-style items; combined with the
 * frames above they take the Paper 1 total into the thousands.
 * ==================================================================== */

const PREP_BANK = [
  ['She insisted ____ paying for the meal.', ['on', 'for', 'to', 'about'], 'on', '“Insist on” takes a gerund.'],
  ['He was accused ____ stealing the documents.', ['of', 'for', 'with', 'about'], 'of', '“Accused of” a crime; “charged with” it.'],
  ['The teacher congratulated him ____ his success.', ['on', 'for', 'at', 'with'], 'on', '“Congratulate someone on” something.'],
  ['I am not familiar ____ this software.', ['with', 'to', 'of', 'about'], 'with', '“Familiar with” a thing, “familiar to” a person.'],
  ['They succeeded ____ solving the problem.', ['in', 'at', 'on', 'to'], 'in', '“Succeed in” plus a gerund.'],
  ['She is addicted ____ her phone.', ['to', 'with', 'on', 'of'], 'to', '“Addicted to” — the “to” is a preposition.'],
  ['The report consists ____ five sections.', ['of', 'in', 'from', 'with'], 'of', '“Consist of” the parts; “consist in” the essence.'],
  ['He is capable ____ doing better work.', ['of', 'to', 'for', 'at'], 'of', '“Capable of” plus a gerund.'],
  ['We objected ____ the new rule.', ['to', 'against', 'for', 'with'], 'to', '“Object to” is the fixed form.'],
  ['She apologised ____ arriving late.', ['for', 'of', 'about', 'on'], 'for', '“Apologise for” the act; “apologise to” the person.'],
  ['The village is famous ____ its pottery.', ['for', 'of', 'with', 'about'], 'for', '“Famous for” a quality; “famous as” a role.'],
  ['He is indifferent ____ praise.', ['to', 'of', 'for', 'about'], 'to', '“Indifferent to” is the fixed collocation.'],
  ['They disposed ____ the old furniture.', ['of', 'off', 'with', 'from'], 'of', '“Dispose of” means to get rid of.'],
  ['She is proficient ____ three languages.', ['in', 'at', 'with', 'on'], 'in', '“Proficient in” a subject or skill.'],
  ['I cannot comply ____ your request.', ['with', 'to', 'for', 'on'], 'with', '“Comply with” a rule or request.'],
  ['The train was delayed ____ fog.', ['by', 'because', 'due', 'from'], 'by', '“Delayed by” a cause; “because of” and “due to” need the “of”.'],
  ['He was deprived ____ his inheritance.', ['of', 'from', 'with', 'by'], 'of', '“Deprive of” takes “of”.'],
  ['She is jealous ____ her sister’s success.', ['of', 'with', 'for', 'at'], 'of', '“Jealous of” a person or thing.'],
  ['The committee approved ____ the plan.', ['of', 'to', 'for', 'with'], 'of', '“Approve of” a decision; “approve” alone means to authorise.'],
  ['He is entrusted ____ the funds.', ['with', 'of', 'for', 'to'], 'with', '“Entrust someone with” something.'],
  ['They are anxious ____ the results.', ['about', 'of', 'for', 'with'], 'about', '“Anxious about” a worry; “anxious for” a wish.'],
  ['She takes pride ____ her work.', ['in', 'of', 'on', 'at'], 'in', '“Take pride in” something.'],
  ['The medicine is effective ____ headaches.', ['against', 'for', 'on', 'with'], 'against', '“Effective against” a condition.'],
  ['He abstained ____ voting.', ['from', 'of', 'in', 'on'], 'from', '“Abstain from” an action.'],
  ['The building is adjacent ____ the library.', ['to', 'with', 'of', 'near'], 'to', '“Adjacent to” a place.'],
  ['She is not amenable ____ reason.', ['to', 'for', 'with', 'by'], 'to', '“Amenable to” an idea or influence.'],
  ['He was acquitted ____ all charges.', ['of', 'from', 'for', 'on'], 'of', '“Acquit of” a charge.'],
  ['We must abide ____ the rules.', ['by', 'with', 'to', 'for'], 'by', '“Abide by” a rule or decision.'],
  ['The scheme is detrimental ____ small shops.', ['to', 'for', 'of', 'with'], 'to', '“Detrimental to” something.'],
  ['She refrained ____ commenting.', ['from', 'of', 'on', 'to'], 'from', '“Refrain from” an action.'],
  ['He is obsessed ____ cricket.', ['with', 'by', 'of', 'for'], 'with', '“Obsessed with” something.'],
  ['The two theories are incompatible ____ each other.', ['with', 'to', 'of', 'from'], 'with', '“Incompatible with” another thing.'],
  ['I am indebted ____ my teachers.', ['to', 'for', 'with', 'by'], 'to', '“Indebted to” a person.'],
  ['She is renowned ____ her honesty.', ['for', 'of', 'as', 'with'], 'for', '“Renowned for” a quality.'],
  ['He was oblivious ____ the danger.', ['to', 'of', 'about', 'with'], 'to', '“Oblivious to” a fact.'],
  ['They are eligible ____ the scholarship.', ['for', 'to', 'of', 'in'], 'for', '“Eligible for” an award.'],
  ['The results are consistent ____ the theory.', ['with', 'to', 'of', 'for'], 'with', '“Consistent with” something else.'],
  ['He was convicted ____ fraud.', ['of', 'for', 'with', 'on'], 'of', '“Convicted of” a crime.'],
  ['She is averse ____ risk.', ['to', 'of', 'for', 'from'], 'to', '“Averse to” something.'],
  ['The meeting was postponed ____ next Monday.', ['until', 'by', 'for', 'to'], 'until', '“Postponed until” a time.'],
];

defineEng({
  id: 'e1g-prep-2', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 1, topic: 'Prepositions in fixed phrases',
  build: (rnd, t) => {
    const [q, opts, right, why] = t.pick(PREP_BANK);
    return { q: `Fill the blank with the right preposition: “${q}”`, ...t.mcq(right, opts.filter((o) => o !== right).slice(0, 3)), e: `“${right}”. ${why}`, why };
  },
});

const IDIOM_BANK = [
  ['a bolt from the blue', 'a complete and sudden surprise', ['a long-awaited reward', 'a loud argument', 'a dangerous storm']],
  ['to turn over a new leaf', 'to begin behaving better', ['to read a new book', 'to change address', 'to lose a page']],
  ['to play second fiddle', 'to take a less important role', ['to perform badly', 'to make a mistake', 'to refuse to join']],
  ['to have an axe to grind', 'to have a private reason for acting', ['to work as a carpenter', 'to sharpen a tool', 'to be short-tempered']],
  ['to bell the cat', 'to take the risk for the group', ['to make a loud noise', 'to betray a friend', 'to solve an easy problem']],
  ['a wild goose chase', 'a hopeless search', ['an exciting hunt', 'a quick errand', 'an expensive trip']],
  ['to burn one’s fingers', 'to suffer from one’s own mistake', ['to work hard', 'to be careless with fire', 'to waste money']],
  ['to let the grass grow under one’s feet', 'to waste time before acting', ['to take a rest', 'to work in a garden', 'to be very patient']],
  ['to make a mountain out of a molehill', 'to exaggerate a small problem', ['to climb a difficult path', 'to finish an easy task', 'to move a heavy object']],
  ['to be in hot water', 'to be in serious trouble', ['to feel very warm', 'to be in a hurry', 'to be praised publicly']],
  ['to keep one’s own counsel', 'to keep one’s opinion private', ['to refuse advice', 'to talk too much', 'to work alone']],
  ['to call a spade a spade', 'to speak plainly and honestly', ['to insult someone', 'to do hard work', 'to use the right tool']],
  ['to bear the brunt', 'to take the main force of something bad', ['to win the prize', 'to be first in line', 'to refuse an offer']],
  ['to turn a blind eye', 'to deliberately ignore', ['to lose sight', 'to look carefully', 'to be honest']],
  ['to take with a grain of salt', 'to doubt the truth of something', ['to enjoy a meal', 'to praise highly', 'to act quickly']],
  ['to be under the weather', 'to feel unwell', ['to be outdoors', 'to be confused', 'to be late']],
  ['to hit the nail on the head', 'to identify exactly what is happening', ['to hurt yourself', 'to finish a job fast', 'to be extremely rude']],
  ['to leave no stone unturned', 'to try every possible means', ['to avoid work', 'to cause damage', 'to build quickly']],
  ['to go against the grain', 'to be contrary to the usual way', ['to break the rules', 'to harvest early', 'to lose control']],
  ['to be all ears', 'to listen eagerly', ['to be in pain', 'to be confused', 'to be silent']],
  ['to lose one’s head', 'to lose self-control', ['to forget something', 'to be injured', 'to fall headlong']],
  ['to be a dark horse', 'to hide an unexpected capacity', ['to be untrustworthy', 'to arrive late', 'to work at night']],
  ['to spin a yarn', 'to tell a long, invented story', ['to weave cloth', 'to work with wool', 'to speak briefly']],
  ['to take the bull by the horns', 'to face a difficulty boldly', ['to cause a disaster', 'to run away from danger', 'to anger a proud person']],
  ['to be green around the gills', 'to look sick', ['to be young', 'to be envious', 'to be badly dressed']],
  ['to strike while the iron is hot', 'to act at the right moment', ['to work hard in summer', 'to make a fine tool', 'to be impatient']],
  ['to have a bone to pick with someone', 'to have something to complain about', ['to share a meal', 'to begin a quarrel just for fun', 'to owe a favour']],
  ['to be on the fence', 'to remain undecided', ['to guard a property', 'to sit outside', 'to settle an argument']],
  ['to throw in the towel', 'to admit defeat', ['to dry yourself', 'to start a fight', 'to change a plan']],
  ['to be a turncoat', 'to betray one’s side', ['to work as a tailor', 'to change clothes', 'to leave a job fairly']],
  ['to burn the candle at both ends', 'to tire yourself with too much activity', ['to be wasteful', 'to work by day', 'to light a room properly']],
  ['to put one’s foot in one’s mouth', 'to say the wrong thing unavoidably', ['to eat too much', 'to walk carelessly', 'to be speechless']],
  ['to be a wet blanket', 'to spoil other people’s enjoyment', ['to be cold', 'to be dependable', 'to arrive suddenly']],
  ['to cry over spilt milk', 'to regret something that cannot be undone', ['to be careless with food', 'to waste water', 'to demand repayment']],
  ['to be in the same boat', 'to share a difficult situation', ['to travel together', 'to work in a ship', 'to be wealthy']],
  ['to have a change of heart', 'to change one’s attitude', ['to need an operation', 'to be indecisive', 'to improve health']],
  ['to be a jack of all trades', 'to have many skills without excelling', ['to be unemployable', 'to be a master of one craft', 'to be very rich']],
  ['to smell a rat', 'to suspect something is wrong', ['to notice a bad smell', 'to find an animal', 'to accuse someone']],
  ['to drop a brick', 'to make a tactless remark', ['to break something expensive', 'to abandon a plan', 'to work in building']],
  ['to be born with a silver spoon in one’s mouth', 'to be born into wealth', ['to be medically delicate', 'to eat at a fine table', 'to be unusually clever']],
];

defineEng({
  id: 'e1g-idiom-2', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 1, topic: 'Idioms and their meanings',
  build: (rnd, t) => {
    const [idiom, right, wrong] = t.pick(IDIOM_BANK);
    return {
      q: `What does the idiom “${idiom}” mean?`,
      ...t.mcq(right, wrong),
      e: `“${idiom}” means ${right}.`,
      why: 'An idiom carries one fixed meaning; working it out word by word is exactly what the wrong options want you to do.',
    };
  },
});

const VOCAB_BANK = [
  ['laconic', 'using very few words', ['extremely talkative', 'easily offended', 'fond of luxury']],
  ['obstinate', 'refusing to change one’s mind', ['open to every suggestion', 'quickly tired', 'extremely generous']],
  ['frugal', 'sparing with money and resources', ['wasteful by habit', 'very wealthy', 'easily frightened']],
  ['audacious', 'daring to the point of boldness', ['shy and withdrawn', 'careful in every step', 'honest without tact']],
  ['perfunctory', 'done as a duty without care', ['thorough and careful', 'deeply emotional', 'extremely costly']],
  ['transient', 'lasting only a short time', ['permanent by nature', 'widely popular', 'hard to explain']],
  ['ambiguous', 'open to more than one meaning', ['completely clear', 'nearly silent', 'highly emotional']],
  ['impartial', 'not favouring either side', ['prejudiced by habit', 'unable to decide', 'openly hostile']],
  ['tenacious', 'holding on firmly', ['easily frightened', 'quickly bored', 'loosely tied']],
  ['reticent', 'unwilling to speak freely', ['eager to argue', 'unable to read', 'fond of company']],
  ['prudent', 'showing careful judgement', ['rash and hasty', 'loud and showy', 'weary and slow']],
  ['superfluous', 'more than is needed', ['exactly sufficient', 'impossible to obtain', 'extremely valuable']],
  ['candid', 'honest and direct', ['secretive by nature', 'easily offended', 'untidily dressed']],
  ['benevolent', 'kind and generous', ['stern and silent', 'jealous of success', 'wealthy by trade']],
  ['meticulous', 'showing great attention to detail', ['careless by habit', 'suspicious of others', 'unusually generous']],
  ['ephemeral', 'lasting a very short time', ['extremely large', 'very difficult', 'widely respected']],
  ['ubiquitous', 'present everywhere', ['completely absent', 'only seasonal', 'strictly forbidden']],
  ['erudite', 'showing great learning', ['entirely uneducated', 'easily amused', 'physically strong']],
  ['pragmatic', 'dealing with things practically', ['guided by theory only', 'deeply religious', 'inclined to quarrel']],
  ['vehement', 'showing very strong feeling', ['calm and detached', 'quietly doubtful', 'politely indifferent']],
  ['insolent', 'rude and disrespectful', ['humble and modest', 'honest and plain', 'careless and slow']],
  ['malleable', 'easily influenced or shaped', ['rigid and unchangeable', 'sharp and brittle', 'heavy and dense']],
  ['astute', 'shrewd in judgement', ['easily deceived', 'slow to learn', 'careless with money']],
  ['copious', 'in large amounts', ['very scarce', 'carefully measured', 'of poor quality']],
  ['garrulous', 'talking too much', ['almost silent', 'deeply thoughtful', 'easily angered']],
  ['indolent', 'habitually lazy', ['restlessly active', 'highly skilled', 'strictly punctual']],
  ['magnanimous', 'generous towards a rival', ['bitterly resentful', 'physically brave', 'unusually tall']],
  ['pertinacious', 'holding firmly to a purpose', ['easily discouraged', 'openly dishonest', 'fond of pleasure']],
  ['sagacious', 'wise and far-sighted', ['foolish and hasty', 'young and lively', 'poor and unhappy']],
  ['vociferous', 'expressing opinions loudly', ['completely silent', 'shy and retiring', 'slow to anger']],
  ['zealous', 'full of eager enthusiasm', ['cold and indifferent', 'slow and careful', 'quietly resentful']],
  ['amenable', 'open to suggestion', ['refusing all advice', 'hard to understand', 'openly hostile']],
  ['devious', 'dishonest and indirect', ['straightforward and open', 'careless and forgetful', 'cheerful and kind']],
  ['impetuous', 'acting quickly without thought', ['slow and deliberate', 'calm under pressure', 'careful with money']],
  ['resilient', 'recovering quickly from difficulty', ['easily broken', 'always unlucky', 'rigid and stiff']],
  ['cordial', 'warm and friendly', ['cold and distant', 'loud and rude', 'slow and dull']],
  ['aloof', 'distant and uninvolved', ['warm and approachable', 'easily frightened', 'always punctual']],
  ['succinct', 'expressed briefly and clearly', ['long and rambling', 'vague and unclear', 'loud and repeated']],
  ['inevitable', 'certain to happen', ['easily avoided', 'highly unusual', 'still uncertain']],
  ['obsolete', 'no longer in use', ['newly invented', 'widely popular', 'extremely useful']],
];

defineEng({
  id: 'e1g-vocab-2', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Vocabulary for comprehension',
  build: (rnd, t) => {
    const [word, right, wrong] = t.pick(VOCAB_BANK);
    return {
      q: `“${word}” most nearly means`,
      ...t.mcq(right, wrong),
      e: `“${word}” means ${right}.`,
      why: 'Comprehension vocabulary questions ask for the meaning that fits the passage, and these are the words that appear.',
    };
  },
});

const PHRASAL_BANK = [
  ['The rebel group finally ____ after three days.', 'gave in', ['gave out', 'gave away', 'gave up on'], 'Gave in = surrendered.'],
  ['She ____ the letter and threw the envelope away.', 'tore up', ['tore off', 'tore into', 'tore down'], 'Tore up = destroyed by tearing.'],
  ['The authorities promised to ____ the matter.', 'look into', ['look after', 'look up', 'look over'], 'Look into = investigate.'],
  ['He ____ the business from his father.', 'took over', ['took in', 'took on', 'took up'], 'Took over = assumed control.'],
  ['The children were ____ by the clown.', 'taken in', ['taken off', 'taken up', 'taken down'], 'Taken in = deceived (here, delighted by the trick).'],
  ['We must ____ the expenses before the audit.', 'account for', ['account to', 'account on', 'account with'], 'Account for = explain.'],
  ['She ____ her shoes before entering.', 'took off', ['took out', 'took over', 'took after'], 'Took off = removed.'],
  ['The scheme fell ____ because of bad planning.', 'apart', ['away', 'in', 'over'], 'Fell apart = collapsed.'],
  ['He promised to ____ the matter with his lawyer.', 'go over', ['go by', 'go into', 'go off'], 'Go over = examine carefully.'],
  ['The whole plan ____ in the end.', 'came off', ['came by', 'came at', 'came round'], 'Came off = succeeded.'],
  ['She ____ an old friend at the market.', 'ran into', ['ran over', 'ran off', 'ran out'], 'Ran into = met by chance.'],
  ['The manager ____ the meeting until Monday.', 'put off', ['put out', 'put in', 'put by'], 'Put off = postponed.'],
  ['The workers ____ the strike after a week.', 'called off', ['called on', 'called up', 'called for'], 'Called off = cancelled.'],
  ['He could not ____ the meaning of the word.', 'make out', ['make up', 'make off', 'make over'], 'Make out = understand.'],
  ['They ____ the old house before selling it.', 'did up', ['did in', 'did away with', 'did over'], 'Did up = renovated.'],
  ['The truth finally ____ at the trial.', 'came out', ['came about', 'came across', 'came up to'], 'Came out = became known.'],
  ['She ____ the offer without hesitation.', 'turned down', ['turned up', 'turned in', 'turned over'], 'Turned down = refused.'],
  ['We have to ____ the budget before Friday.', 'work out', ['work up', 'work off', 'work on'], 'Work out = calculate or devise.'],
  ['He ____ his father in temperament.', 'takes after', ['takes off', 'takes to', 'takes up'], 'Takes after = resembles.'],
  ['The plane ____ an hour late.', 'took off', ['took up', 'took in', 'took on'], 'Took off = left the ground.'],
  ['The rain ____ before dawn.', 'let up', ['let out', 'let in', 'let down'], 'Let up = eased.'],
  ['She ____ the story to the police.', 'gave away', ['gave in', 'gave off', 'gave out'], 'Gave away = revealed.'],
  ['The old man ____ his savings to charity.', 'gave away', ['gave out', 'gave up', 'gave on'], 'Gave away = donated.'],
  ['The machine ____ after ten minutes.', 'broke down', ['broke out', 'broke up', 'broke in'], 'Broke down = stopped working.'],
  ['A fire ____ in the market last night.', 'broke out', ['broke down', 'broke off', 'broke through'], 'Broke out = started suddenly.'],
  ['The meeting ____ without a decision.', 'broke up', ['broke off', 'broke down', 'broke away'], 'Broke up = ended.'],
  ['I cannot ____ your rudeness any longer.', 'put up with', ['put off with', 'put in with', 'put on with'], 'Put up with = tolerate.'],
  ['The thief ____ through the window.', 'got in', ['got up', 'got over', 'got by'], 'Got in = entered.'],
  ['He has not ____ his illness yet.', 'got over', ['got by', 'got at', 'got on'], 'Got over = recovered from.'],
  ['She was ____ by the generous offer.', 'taken aback', ['taken in', 'taken up', 'taken on'], 'Taken aback = surprised and disconcerted.'],
  ['The results were ____ by the press.', 'played down', ['played up', 'played out', 'played off'], 'Played down = minimised.'],
  ['He ____ the idea of moving abroad.', 'toyed with', ['toyed at', 'toyed on', 'toyed by'], 'Toyed with = considered casually.'],
  ['Please ____ the form and return it.', 'fill in', ['fill up', 'fill out of', 'fill over'], 'Fill in = complete (a form).'],
  ['The children ____ their grandparents on Sundays.', 'call on', ['call off', 'call in', 'call up'], 'Call on = visit.'],
  ['The company had to ____ fifty workers.', 'lay off', ['lay out', 'lay in', 'lay by'], 'Lay off = dismiss for lack of work.'],
  ['She ____ some money for a rainy day.', 'put aside', ['put off', 'put up', 'put through'], 'Put aside = saved.'],
  ['The committee ____ the proposal after a long debate.', 'threw out', ['threw up', 'threw in', 'threw off'], 'Threw out = rejected.'],
  ['He ____ his opponent in the final round.', 'knocked out', ['knocked off', 'knocked up', 'knocked over'], 'Knocked out = defeated.'],
  ['We must ____ the backlog before the holidays.', 'clear up', ['clear off', 'clear out', 'clear away'], 'Clear up = deal with completely.'],
];

defineEng({
  id: 'e1g-phrasal-2', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Phrasal verbs in sentences',
  build: (rnd, t) => {
    const [q, right, wrong, why] = t.pick(PHRASAL_BANK);
    return { q: `Fill the blank: “${q}”`, ...t.mcq(right, wrong), e: `${cap(right)}. ${why}`, why };
  },
});

const SVA_BANK = [
  { q: 'The quality of the mangoes ____ not good.', right: 'is', wrong: ['are', 'were', 'have'], why: 'The subject is “quality”, not “mangoes”.' },
  { q: 'A series of lectures ____ been arranged.', right: 'has', wrong: ['have', 'are', 'were'], why: '“A series of” is singular.' },
  { q: 'Neither of the two proposals ____ acceptable.', right: 'is', wrong: ['are', 'were', 'have'], why: '“Neither of” is singular.' },
  { q: 'The jury ____ divided in their opinion.', right: 'were', wrong: ['was', 'is', 'has'], why: 'When the members disagree, a collective noun becomes plural.' },
  { q: 'Fifty rupees ____ too much for this book.', right: 'is', wrong: ['are', 'were', 'have'], why: 'A sum of money is treated as one amount.' },
  { q: 'Every one of the students ____ passed.', right: 'has', wrong: ['have', 'are', 'were'], why: '“Every one” is singular.' },
  { q: 'The poet and philosopher ____ dead.', right: 'is', wrong: ['are', 'were', 'have'], why: 'One person described by two nouns takes a singular verb.' },
  { q: 'Some of the water ____ evaporated.', right: 'has', wrong: ['have', 'are', 'were'], why: '“Water” is uncountable, so the verb is singular.' },
  { q: 'Some of the boys ____ late.', right: 'were', wrong: ['was', 'is', 'has'], why: 'With a countable plural after “some of”, the verb is plural.' },
  { q: 'Either of the two roads ____ to the temple.', right: 'leads', wrong: ['lead', 'are leading', 'have led'], why: '“Either of” is singular.' },
  { q: 'The news ____ surprising.', right: 'is', wrong: ['are', 'were', 'have'], why: '“News” looks plural but is singular.' },
  { q: 'Mathematics ____ my favourite subject.', right: 'is', wrong: ['are', 'were', 'have'], why: 'The names of subjects are singular.' },
  { q: 'Ten kilometres ____ a long walk.', right: 'is', wrong: ['are', 'were', 'have'], why: 'A distance is one quantity.' },
  { q: 'Not only the teacher but also the students ____ present.', right: 'were', wrong: ['was', 'is', 'has'], why: 'With “not only … but also”, the verb agrees with the nearer subject.' },
  { q: 'Bread and butter ____ his breakfast.', right: 'is', wrong: ['are', 'were', 'have'], why: 'One dish, so the verb is singular.' },
];

defineEng({
  id: 'e1g-agreement-2', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 1, topic: 'Agreement: the tricky subjects',
  build: (rnd, t) => {
    const it = t.pick(SVA_BANK);
    return { q: `Choose the correct verb: “${it.q}”`, ...t.mcq(it.right, it.wrong), e: `“${it.right}”. ${it.why}`, why: 'Find the real subject first, then ignore everything between it and the verb.' };
  },
});

const TENSE_BANK = [
  { q: 'He ____ for two hours when the phone rang.', right: 'had been studying', wrong: ['has been studying', 'is studying', 'studied'], why: 'Past perfect continuous for duration up to a point in the past.' },
  { q: 'The children ____ in the garden all morning.', right: 'have been playing', wrong: ['play', 'are playing', 'had played'], why: 'Present perfect continuous for an action reaching the present.' },
  { q: 'By next June, she ____ here for ten years.', right: 'will have been working', wrong: ['will be working', 'has worked', 'works'], why: 'Future perfect continuous for duration up to a future point.' },
  { q: 'I ____ my homework when the lights went out.', right: 'was doing', wrong: ['did', 'have done', 'had done'], why: 'Past continuous for the longer action interrupted by a shorter one.' },
  { q: 'Look, the cat ____ the milk.', right: 'is drinking', wrong: ['drinks', 'was drinking', 'has drank'], why: '“Look” signals an action happening right now.' },
  { q: 'He ____ here since 2010.', right: 'has worked', wrong: ['worked', 'works', 'is working'], why: '“Since” with a present result needs the present perfect.' },
  { q: 'The train ____ before we reached the station.', right: 'had left', wrong: ['has left', 'left', 'leaves'], why: 'Past perfect for the earlier of two past actions.' },
  { q: 'She ____ the letter before I could stop her.', right: 'had posted', wrong: ['has posted', 'posted', 'posts'], why: 'Past perfect for an action completed before another past action.' },
  { q: 'Every Sunday we ____ our grandparents.', right: 'visit', wrong: ['are visiting', 'have visited', 'had visited'], why: 'A repeated habit in the present takes the simple present.' },
  { q: 'If I had known, I ____ you.', right: 'would have warned', wrong: ['would warn', 'will warn', 'had warned'], why: 'Third conditional: past perfect in the if-clause, “would have” in the main clause.' },
  { q: 'I wish I ____ taller.', right: 'were', wrong: ['am', 'was being', 'will be'], why: '“I wish” takes the past subjunctive “were”.' },
  { q: 'He behaves as if he ____ the owner.', right: 'were', wrong: ['is', 'has been', 'will be'], why: '“As if” for an unreal situation takes “were”.' },
  { q: 'By the time the police arrived, the thieves ____.', right: 'had escaped', wrong: ['escaped', 'have escaped', 'were escaping'], why: 'Past perfect for what was already complete.' },
  { q: 'She ____ to Kolkata twice this year.', right: 'has been', wrong: ['went', 'was', 'is going'], why: 'Present perfect for experiences up to now with “this year”.' },
  { q: 'The play ____ at 7 p.m. tomorrow.', right: 'begins', wrong: ['is beginning soon', 'will have begun', 'began'], why: 'A fixed timetable takes the simple present.' },
];

defineEng({
  id: 'e1g-tense-2', unit: 'e1-grammar', marks: 1, kind: 'mcq', lvl: 2, topic: 'Choosing the right tense',
  build: (rnd, t) => {
    const it = t.pick(TENSE_BANK);
    return { q: `Choose the correct form: “${it.q}”`, ...t.mcq(it.right, it.wrong), e: `“${it.right}”. ${it.why}`, why: 'Read the time marker first — since, by the time, all morning, tomorrow.' };
  },
});
