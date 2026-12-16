// ============ English Paper 2 · Macbeth — a fresh question on every draw ============
/**
 * Paper 2 is marked on ideas, so every generated item here follows the shape
 * the marker rewards: CLAIM · EVIDENCE · EFFECT. The model answer is a real
 * paragraph, and the steps name what the marker is looking for, so a generated
 * question teaches the same way the fixed bank does.
 *
 * Each template draws a different character, scene or quotation, so a student
 * who practises forty times meets forty different questions on the same play.
 */
import { defineEng } from '../../../engine/gen.js';

/* ------------------------------------------------------- dramatic technique */
const TECHNIQUE = [
  {
    name: 'soliloquy',
    q: (c) => `What does ${c}'s soliloquy reveal to the audience that the other characters cannot know?`,
    a: (c) => `A soliloquy shows ${c} thinking aloud, so the audience hears the intention before the act. The other characters see only the public face, which is why the audience's knowledge becomes a kind of complicity: we watch the plan form and then watch it succeed. Shakespeare uses the device to make the gap between appearance and reality visible.`,
    steps: ['Name the device and what it does technically.', 'Say what the audience learns that the court does not.', 'End on the effect: complicity, suspense, or the moral distance the audience feels.'],
    why: 'A technique question needs the NAME of the device, what it reveals, and the effect — three separate marks.',
  },
  {
    name: 'dramatic irony',
    q: (c) => `How does Shakespeare use dramatic irony at ${c}'s expense in this act?`,
    a: (c) => `The audience knows what ${c} does not, so every confident line is heard twice: once as the character means it, and once as the truth will turn out. The irony builds unease rather than surprise, because the pleasure of the scene is watching the character walk towards a fate we have already understood.`,
    steps: ['State what the audience knows and the character does not.', 'Quote the line where the gap shows worst.', 'Name the effect — unease, suspense, or judgement.'],
    why: 'Dramatic irony is a gap in knowledge, not a twist. Say who is ignorant, and of what.',
  },
  {
    name: 'the supernatural',
    q: () => 'How does the supernatural machinery of Acts III–V shape Macbeth’s choices rather than simply predicting them?',
    a: 'The apparitions tell the truth in a form that can only be acted on by doing evil: nothing of woman born shall harm him, and Birnam Wood cannot walk — so he kills Macduff’s household and trusts a forest. The prophecy creates a false security and leaves the method to him, so the supernatural is a temptation rather than a cause. Every decision after it — the murder of Banquo, the slaughter at Macduff’s castle — is Macbeth’s own, made worse by his wish to control the prophecy.',
    steps: ['Say exactly what the prophecy promises and what it leaves out.', 'Show one choice Macbeth makes without prompting.', 'Conclude: the witches tempt, Macbeth chooses.'],
    why: 'The strong answer refuses the easy line that the witches made him do it; the play keeps insisting that he chose.',
  },
  {
    name: 'imagery of blood',
    q: () => 'Trace the imagery of blood through Acts III–V. What does the image come to mean?',
    a: 'In Act III blood is a stain Macbeth cannot step out of — “I am in blood / Stepped in so far” — and by Act V it is a spot on a hand that will not wash. Lady Macbeth’s rubbing of her hands in the sleepwalking scene is the answer to every confident line the couple ever spoke about water. Blood stands for the irreversible: it marks what has been done and cannot be undone, and the imagery turns a physical liquid into the play’s measure of conscience.',
    steps: ['Quote an early use where blood seems washable.', 'Quote a late use where it is not.', 'State the movement: from removable stain to permanent guilt.'],
    why: 'An imagery answer must show a CHANGE across the play; a list of quotations with no movement earns little.',
  },
  {
    name: 'darkness and light',
    q: () => 'How does the play’s pattern of darkness and light carry its moral argument?',
    a: 'Darkness is what the murderers need — the taper at the banquet, the night murder of Banquo — and light is what they cannot bear. Macbeth is king in the dark and cannot eat or sleep in it. By Act V the imagery of light belongs to Malcolm’s camp and Birnam Wood moves in daylight, while Macbeth’s own castle is lit for a siege he cannot win. The pattern teaches that the crime works in the dark but cannot survive being seen.',
    steps: ['Quote a wish for darkness before a murder.', 'Show the natural world responding.', 'Show light returning with the forces that defeat Macbeth.'],
    why: 'Link the image to the moral structure, not just to atmosphere.',
  },
  {
    name: 'equivocation',
    q: () => 'Explain the theme of equivocation using the Act IV apparitions and the fulfilment in Act V.',
    a: 'The apparitions speak truths that are true only in an unexpected sense — Macbeth will be safe until Birnam Wood moves, and it moves as camouflage; no man of woman born shall harm him, and Macduff was “untimely ripped”. Macbeth himself reads each promise in the comfortable direction, and the play then keeps the letter of the promise while destroying the man who trusted it. Equivocation is what lets him act on a promise that turns out to be a trap.',
    steps: ['Define equivocation: a statement that is true in one sense and misleading in another.', 'Give a witch example from the Act IV apparitions.', 'Explain how Act V fulfils the letter of it, and say what that does to Macbeth.'],
    why: 'Every prophecy is literally true — the mark lies in showing the gap between the literal truth and what Macbeth heard.',
  },
];

defineEng({
  id: 'e2m-technique', unit: 'e2-macbeth-5', marks: 4, kind: 'text', lvl: 3, topic: 'Dramatic technique',
  build: (rnd, t) => {
    const it = t.pick(TECHNIQUE);
    const c = t.pick(['Macbeth', 'Lady Macbeth', 'Malcolm', 'Macduff']);
    // some templates do not depend on a character, so their answer is a plain
    // string; both shapes must work
    const answer = typeof it.a === 'function' ? it.a(c) : it.a;
    return { q: it.q(c), a: answer, steps: it.steps, why: it.why, e: answer, accept: [answer.split('.')[0]] };
  },
});

/* ------------------------------------------------------- character in an act */
const ACT_CHAR = [
  ['e2-macbeth-3', 'Act III', 'Macbeth', 'his growing tyranny and the first signs that he cannot rest',
    'Macbeth hires murderers the day after his crown and measures human life in jobs to be done. Yet he cannot rest: he envies the sleep of dogs and cats, and at the banquet a ghost only he can see takes his seat. The act shows tyranny beginning and conscience keeping pace with it — the crown gives him everything and sleep from nothing.',
    'hires murderers after his crown'],
  ['e2-macbeth-3', 'Act III', 'Lady Macbeth', 'her collapse from authority into doubt',
    'Lady Macbeth enters the banquet as the hostess who can cover any crisis — “My lord is often thus,” she tells the guests, and clears the room with a story about a momentary illness. The same composure fails at home: her commands to her terrified husband no longer work, and the act ends with her alone with what they have done. Authority turns into doubt in public and in private at once.',
    'the hostess who covers the crisis'],
  ['e2-macbeth-3', 'Act III', 'Banquo', 'his suspicion and the irony of his hope for his children',
    'Banquo hears the witches and says so — “oftentimes, to win us to our harm, the instruments of darkness tell us truths” — and he suspects Macbeth even while riding to dine with him. He warns Fleance to revenge him when the time comes. The irony is exact: his fear is right and his hope is prophetic, for the man who does nothing to win the crown ensures that his line inherits it.',
    'the instruments of darkness tell us truths'],
  ['e2-macbeth-4', 'Act IV', 'Macbeth', 'his return to the witches and his decision to act on the worst reading',
    'Macbeth goes back to the witches not for guidance but for reassurance, and when the apparitions answer with riddles he takes the worst reading of each: Birnam Wood can move, no woman born can kill him, and he treats both as licences. He answers the prophecies with the slaughter of Macduff’s family, choosing to make the future safe by committing the crime that makes his ruin certain.',
    'takes the worst reading of each riddle'],
  ['e2-macbeth-4', 'Act IV', 'Malcolm', 'his testing of Macduff and what it shows about kingship',
    'Malcolm tests Macduff by offering himself as the worse Scotsman — “black Macbeth,” ambitious, lustful, a king who would strip his country bare — and watches whether the thane will sell his nation for preferment. Macduff passes by refusing the bargain. The scene defines kingship by contrast: a good king is proved by what he will not do, and Malcolm’s fraud is the first act of a ruler.',
    'offers himself as the worse Scotsman'],
  ['e2-macbeth-4', 'Act IV', 'Macduff', 'the murder of his family and the grief that turns into resolve',
    'Macduff learns of his family’s death in a line that breaks into questions — “All my pretty ones? Did you say all?” — grief refusing the plural until Ross is forced to repeat it. Malcolm answers with a duty: “Dispute it like a man.” Macduff then divides grief from action and unites them — he must feel it as a man — and personal loss becomes Scotland’s cause, the hand that ends the tyranny.',
    'grief that turns into resolve'],
  ['e2-macbeth-5', 'Act V', 'Lady Macbeth', 'the sleepwalking scene and what her unconscious reveals',
    'Lady Macbeth walks at night and replays the murder in fragments daylight would never allow: “Out, damned spot,” the smell of blood no perfume of Arabia can sweeten, an old Thane of Fife dead a hundred years ago. Her conscious defences are exactly what the unconscious keeps undoing. The scene reveals that the will which carried the crime has been carrying the guilt too, and the doctor’s “unblessed her hands” marks where her power ends.',
    '“Out, damned spot” replayed at night'],
  ['e2-macbeth-5', 'Act V', 'Macbeth', 'the “tomorrow and tomorrow” speech and his loss of meaning',
    'After Lady Macbeth’s death, Macbeth measures life as “a tale told by an idiot, full of sound and fury, signifying nothing.” The speech is his last clarity: he can still reason, but the reasoning has turned against everything — yesterday’s news, tomorrow’s appointment, a candle’s brief span. It is not remorse; it is the philosophy of a man who has already lost the reason he killed for, and the war outside now matters less than the emptiness inside.',
    'a tale told by an idiot'],
  ['e2-macbeth-5', 'Act V', 'Malcolm', 'the restoration of order and the language of kingship',
    'Malcolm speaks last, and that is Shakespeare’s verdict: he gathers the thanes, promises to make them even with him, and names the honours — “the first that ever Scotland in such an honour named.” His language is plain, plural and royal, where Macbeth’s was private and circular. Kingship in the play’s final lines is simply the ability to give other men their titles back, and the play ends with a court, not a corpse.',
    'gives other men their titles back'],
];

for (const [unit, act] of [['e2-macbeth-3', 'Act III'], ['e2-macbeth-4', 'Act IV'], ['e2-macbeth-5', 'Act V']]) {
  const mine = ACT_CHAR.filter((x) => x[0] === unit);
  defineEng({
    id: `${unit}-character-moment`, unit, marks: 5, kind: 'text', lvl: 3,
    topic: `${act}: character study`,
    vary: [['moment', mine.map((_, i) => i), 'moment']],
    build: (rnd, t) => {
      const [, a, who, what, model, k] = t.choose('moment', mine);
      return {
        q: `${a}: what do we learn about ${who} from ${what}? Support your answer with a quoted word or phrase.`,
        a: model,
        keys: [what, k],
        steps: [`Place ${who} in the scene — what has just happened.`, 'Quote the words that show the change.', 'Comment on one exact word, not the whole line.', 'Link it to the play’s argument about ambition and conscience.'],
        why: 'A character answer earns its marks from a quotation plus a comment on a SINGLE exact word, not from a retelling of the plot.',
        e: `Points: the change, the quotation, the exact word, the wider argument.`,
      };
    },
  });
}

/* ------------------------------------------------------- theme questions */
const THEMES = [
  ['ambition and its consequences', 'Ambition in the play is never simply a vice: it is what makes Macbeth a heroic figure before it destroys him. Trace the moment ambition turns from a possibility into a plan, and show what the play says about the difference.'],
  ['guilt and conscience', 'The play gives guilt a body: a ghost only one man sees, a spot that will not wash out. Show how two characters carry guilt differently, and what the difference says about them.'],
  ['appearance and reality', '“False face must hide what the false heart doth know” is the rule the whole action runs on. Show how the gap between what is said and what is meant drives the plot of Acts III–V.'],
  ['kingship and tyranny', 'Contrast Macbeth as king with Malcolm, and with what the play says a good king must be. Why does Macbeth fail that test before he fails on the battlefield?'],
  ['fate and free will', 'The witches tell the truth; Macbeth chooses what to do about it. Argue a position on how much of his fall is foretold and how much is chosen, using two moments from the play.'],
  ['order and the natural world', '“Unnatural deeds / Do breed unnatural troubles.” Show how the unnatural deeds in the castle are echoed in the world outside it, and what the play does with the echo at the end.'],
];

defineEng({
  id: 'e2m-theme', unit: 'e2-macbeth-5', marks: 6, kind: 'text', lvl: 4, topic: 'Themes',
  build: (rnd, t) => {
    const [theme, hint] = t.pick(THEMES);
    return {
      q: `Discuss the theme of ${theme} in Macbeth.`,
      a: `${hint} Use two moments from different acts of III–V and comment on the language of each, so that the essay shows movement rather than a list of examples.`,
      keys: [theme, hint.split(/(?<=\.)\s/)[0]],
      steps: ['State your position on the theme in one sentence.', 'Choose two moments from different acts of III–V.', 'Quote and comment on the language of each.', 'Close by saying what the play finally claims about the theme.'],
      why: 'A theme essay needs a position, two textual moments and a comment on language. Narrative summary earns nothing.',
      e: `${hint} Bring two moments from different acts, quote each, and comment on one word in each quotation.`,
    };
  },
});

/* ------------------------------------------------------- quotation analysis */
const QUOTES_BY_ACT = {
  'e2-macbeth-3': [
    { quote: '“Blood will have blood.”', who: 'Macbeth, Act III', what: 'the certainty of consequence and the imagery that carries it', },
    { quote: '“I am in blood / Stepped in so far that, should I wade no more, / Returning were as tedious as go o’er.”', who: 'Macbeth, Act III', what: 'the point of no return reached and then accepted', },
    { quote: '“It will have blood: they say, blood will have blood.”', who: 'Macbeth, Act III', what: 'the return of consequence on the man who set it loose', },
    { quote: '“There the grown serpent lies; the worm that’s fled / Hath nature that in time will venom breed.”', who: 'Macbeth, Act III', what: 'the threat divided into a dead father and a living son', },
    { quote: '“But now I am cabined, cribbed, confined.”', who: 'Macbeth, Act III', what: 'the list of near-synonyms that makes being trapped sound like a fact', },
  ],
  'e2-macbeth-4': [
    { quote: '“All my pretty ones? Did you say all?”', who: 'Macduff, Act IV', what: 'grief broken into questions and the language of total loss', },
    { quote: '“Bleed, bleed, poor country.”', who: 'Macduff, Act IV', what: 'a nation imagined as a body losing blood', },
    { quote: '“Be bloody, bold, and resolute; laugh to scorn / The power of man.”', who: 'the bloody child, Act IV', what: 'the apparition whose comfort is the trap', },
    { quote: '“I’ll make assurance double sure, / And take a bond of fate.”', who: 'Macbeth, Act IV', what: 'a legal image applied to prophecy, and the folly of it', },
    { quote: '“Angels are bright still, though the brightest fell.”', who: 'Malcolm, Act IV', what: 'the argument that a good name survives the fall of a bad one', },
  ],
  'e2-macbeth-5': [
    { quote: '“Out, damned spot! out, I say!”', who: 'Lady Macbeth, Act V', what: 'the sleepwalking confession and the failure of washing', },
    { quote: '“Life’s but a walking shadow, a poor player that struts and frets his hour upon the stage.”', who: 'Macbeth, Act V', what: 'the collapse of meaning after Lady Macbeth’s death', },
    { quote: '“I have lived long enough: my way of life / Is fall’n into the sere, the yellow leaf.”', who: 'Macbeth, Act V', what: 'the weariness of a man who has outlived what he killed for', },
    { quote: '“Unnatural deeds / Do breed unnatural troubles.”', who: 'the Doctor, Act V', what: 'the play’s theory of moral consequence stated outright', },
    { quote: '“All the perfumes of Arabia will not sweeten this little hand.”', who: 'Lady Macbeth, Act V', what: 'the whole world’s perfume measured against one stain', },
  ],
};

for (const [unit, list] of Object.entries(QUOTES_BY_ACT)) {
  const act = { 'e2-macbeth-3': 'Act III', 'e2-macbeth-4': 'Act IV', 'e2-macbeth-5': 'Act V' }[unit];
  defineEng({
    id: `${unit}-quote-analysis`, unit, marks: 4, kind: 'text', lvl: 3,
    topic: `${act}: quotation analysis`,
    vary: [['quote', list.map((_, i) => i), 'quotation']],
    build: (rnd, t) => {
      const it = t.choose('quote', list);
      return {
        q: `Comment on the significance of this quotation from ${it.who}: ${it.quote}`,
        a: `The words matter for ${it.what}. Choose one word in the quotation and show what it does — its sound, its image, or the way it contradicts what the character says elsewhere — and then connect it to the play's larger movement.`,
        keys: [it.quote.replace(/[“”]/g, '').split(/[,.;/]/)[0].trim(), it.what],
        steps: ['Place the quotation in its scene.', `Name what it is doing: ${it.what}.`, 'Pick one exact word and comment on it.', 'Link it to a theme of the play.'],
        why: 'A quotation answer is judged on whether you comment on the WORDS, not on whether you can remember the scene.',
        e: `Focus on ${it.what}; comment on a single word, then connect to theme.`,
      };
    },
  });
}

/* ------------------------------------------------------- the ending */
const ENDINGS = [
  ['e2-macbeth-5', 'Does the ending of Macbeth restore order, or only replace one ruler with another? Argue your view.'],
  ['e2-macbeth-5', 'Why does Shakespeare let Malcolm speak last? What does his final speech do that Macbeth’s death cannot?'],
  ['e2-macbeth-4', 'Is Macbeth a tragic hero or a villain? Choose a position and defend it with two moments from Acts III–V.'],
];

defineEng({
  id: 'e2m-ending', unit: 'e2-macbeth-5', marks: 6, kind: 'text', lvl: 4, topic: 'The ending',
  build: (rnd, t) => {
    const [unit, q] = t.pick(ENDINGS);
    return {
      q,
      a: 'Take a position in the first sentence and defend it. A good answer grants the force of the opposite view and then answers it with textual evidence, so the essay sounds argued rather than asserted.',
      steps: ['State a position that could be argued against.', 'Give two moments that support it, quoting briefly.', 'Answer the strongest objection.', 'Close on what the play finally asserts.'],
      why: 'The examiner rewards a clear, defended position; a summary of the ending without a judgement earns little.',
      e: 'Position first, two moments from the text, the counter-argument answered, a conclusion.',
    };
  },
});

/* --------------------------------------------------- the same scene, many tasks
 * An examiner can ask the same scene twelve ways: analyse, compare, judge,
 * explain the effect on the audience, write as a director. Each frame is the
 * same text and a different instruction, which is exactly how Paper 2 varies.
 */
const FRAMES = [
  { id: 'effect', q: (name) => `Examine ${name}. What is the effect of this on the audience`, lens: 'the effect on the audience at this moment in performance' },
  { id: 'significance', q: (name) => `Explain the dramatic significance of ${name}`, lens: 'why the scene is placed where it is and what it makes possible' },
  { id: 'language', q: (name) => `Analyse the language Shakespeare uses in ${name}`, lens: 'the exact words — image, sound and repetition' },
  { id: 'change', q: (name) => `How does ${name} mark a change in the character`, lens: 'what the character was and what the character is becoming' },
  { id: 'theme', q: (name) => `How does ${name} develop the play’s central themes`, lens: 'the theme the scene is arranged to argue' },
  { id: 'director', q: (name) => `You are directing ${name}. How would you stage it, and why`, lens: 'the choices a director makes to make the meaning visible' },
  { id: 'compare', q: (name) => `Compare ${name} with one earlier moment in the play`, lens: 'the contrast between the two moments — both inside Acts III–V — and what the change reveals' },
  { id: 'quote', q: (name) => `Choose the single most important word in ${name} and justify your choice`, lens: 'one word, its associations, and the work it does in the scene' },
];

const MOMENTS = [
  ['Macbeth', 'the banquet scene and Banquo’s ghost', 'e2-macbeth-3', 'Act III'],
  ['Macbeth', 'the hiring of the murderers and the killing of Banquo', 'e2-macbeth-3', 'Act III'],
  ['Lady Macbeth', 'the sleepwalking scene', 'e2-macbeth-5', 'Act V'],
  ['Macbeth', 'the “tomorrow and tomorrow” speech', 'e2-macbeth-5', 'Act V'],
  ['Macduff', 'the news of his family’s murder', 'e2-macbeth-4', 'Act IV'],
  ['Malcolm', 'the testing of Macduff in England', 'e2-macbeth-4', 'Act IV'],
  ['Macbeth', 'the second visit to the witches and the apparitions', 'e2-macbeth-4', 'Act IV'],
  ['Lady Macduff', 'the murder of her household', 'e2-macbeth-4', 'Act IV'],
  ['Macbeth', 'the killing of young Siward', 'e2-macbeth-5', 'Act V'],
  ['Malcolm', 'the final speech and the coronation at Scone', 'e2-macbeth-5', 'Act V'],
];

for (const [unit, act] of [['e2-macbeth-3', 'Act III'], ['e2-macbeth-4', 'Act IV'], ['e2-macbeth-5', 'Act V']]) {
  const moments = MOMENTS.filter((m) => m[2] === unit);
  for (const f of FRAMES) {
    defineEng({
      id: `${unit}-frame-${f.id}`, unit, marks: 5, kind: 'text', lvl: 3,
      topic: `${act}: ${f.id} question`,
      vary: [['moment', moments.map((_, i) => i), 'moment']],
      build: (rnd, t) => {
        const [who, moment, , a] = t.choose('moment', moments);
        // the frame writes the instruction; the source line is added separately so
        // the sentence never ends up with two question marks
        const body = f.q(`${moment} (${who})`).replace(/\?+$/, '');
        return {
          q: `${body}? This is from ${a} — quote from it directly.`,
          a: `In ${a}, ${moment} is doing work on three levels at once: it tells the audience what ${who} intends, it shows the gap between intention and consequence, and it shifts how we judge the character. The answer should stay with ${f.lens}, quote two or three words exactly, and comment on ONE of them — what the word suggests, its sound, or the way it contradicts what the character says elsewhere. Close by linking the moment to the play's movement from ambition to ruin.`,
          steps: ['Place the moment in its scene.', `Focus on ${f.lens}.`, 'Quote two or three exact words.', 'Comment on a single word and its effect.', 'Link it to the play’s argument about ambition and conscience.'],
          why: 'The examiner rewards a quotation plus a comment on one exact word. Plot summary earns nothing however accurate it is.',
          e: `Stay with ${f.lens}; quote briefly and comment on one word.`,
        };
      },
    });
  }
}

/* ======================================================================
 * DEEPER: Acts IV and V on their own material
 * The frame templates all pointed at Act III's moment list, so Acts IV and V
 * could only produce eight and twenty-one questions. Each act now has its own
 * scenes, and the frames draw from the act they belong to.
 * ==================================================================== */
const ACT_MOMENTS = {
  'e2-macbeth-4': [
    ['the witches’ cauldron and the ingredients', 'disorder made physical, and the play’s image of a world out of joint'],
    ['Lennox’s careful, ironic speech about “the tyrant”', 'a court that has learned to speak in two directions at once'],
    ['Macbeth’s second visit to the witches', 'the apparitions that tell the truth in a form designed to be misread'],
    ['the armed head warning of Macduff', 'a warning Macbeth chooses to act on by killing rather than by thinking'],
    ['the murder of Lady Macduff and her son', 'the slaughter of the innocent, staged in ordinary domestic talk so the horror is domestic'],
    ['Malcolm testing Macduff in England', 'kingship examined as a set of qualities, and loyalty tested before it is trusted'],
    ['Macduff’s grief turning to resolve', 'sorrow converted into action, which is the opposite of Macbeth’s conversion of ambition into paralysis'],
  ],
  'e2-macbeth-5': [
    ['the doctor and the gentlewoman watching Lady Macbeth', 'witnesses who can describe the illness and cannot cure it'],
    ['Malcolm’s final speech counting the dead', 'the cost stated in numbers before order is restored'],
    ['Lady Macbeth’s sleepwalking', 'guilt surfacing when the will is asleep, and the failure of washing'],
    ['the “tomorrow and tomorrow” speech', 'meaning collapsing after the death he has no feeling left for'],
    ['Birnam Wood moving', 'the prophecy fulfilled by camouflage, so the literal truth is a trap'],
    ['the death of young Siward', 'a soldier dying with his name intact, set against Macbeth’s isolation'],
    ['Macbeth’s death and Malcolm’s coronation', 'order restored, and the question of whether anything but the ruler has changed'],
  ],
};

const ACT_FRAMES = [
  { id: 'significance', q: (m) => `Explain the dramatic significance of ${m}` },
  { id: 'effect', q: (m) => `What is the effect on the audience of ${m}` },
  { id: 'language', q: (m) => `Analyse the language Shakespeare uses in ${m}` },
  { id: 'theme', q: (m) => `How does ${m} develop the play’s central themes` },
  { id: 'character', q: (m) => `What does ${m} reveal about the character involved` },
  { id: 'compare', q: (m) => `Compare ${m} with an earlier moment in the play` },
  { id: 'structure', q: (m) => `How does ${m} work as part of the act’s structure` },
  { id: 'audience', q: (m) => `How does Shakespeare make ${m} convincing on stage` },
  { id: 'contrast', q: (m) => `What does the contrast in ${m} reveal` },
  { id: 'imagery', q: (m) => `What pattern of imagery runs through ${m}` },
  { id: 'order', q: (m) => `Where does ${m} sit in the act, and why there` },
];

for (const [unit, moments] of Object.entries(ACT_MOMENTS)) {
  const act = unit.endsWith('4') ? 'Act IV' : 'Act V';
  for (const f of ACT_FRAMES) {
    defineEng({
      id: `${unit}-${f.id}`, unit, marks: 5, kind: 'text', lvl: 3, topic: `${act}: ${f.id} question`,
      build: (rnd, t) => {
        const [moment, meaning] = t.pick(moments);
        const body = f.q(moment).replace(/\?+$/, '');
        return {
          q: `${body}? This is from ${act} — quote two or three exact words.`,
          a: `In ${act}, ${moment} matters for ${meaning} Quote two or three words exactly and comment on one of them — its image, its sound, or the way it contradicts what the character says elsewhere. Then link the moment to the play's movement from ambition to ruin.`,
          steps: ['Place the moment in its scene.', `Say what it is doing: ${meaning}`, 'Quote briefly and comment on one word.', 'Link it to the play’s argument.'],
          why: 'A quotation plus a comment on one exact word is what earns the marks; a description of the scene earns none however accurate it is.',
          e: `${meaning} Quote briefly and comment on one word.`,
          accept: [meaning.split(' ').slice(0, 4).join(' ')],
        };
      },
    });
  }
}
