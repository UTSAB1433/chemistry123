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
    q: () => 'How does the supernatural machinery shape Macbeth’s choices rather than simply predicting them?',
    a: 'The witches tell the truth in a form that can only be acted on by doing evil: they name Macbeth king but never say he must murder. The prophecy creates a desire and leaves the method to him, so the supernatural is a temptation rather than a cause. Every later decision — the murder of Banquo, the slaughter at Macduff’s castle — is Macbeth’s own, made worse by his wish to control the prophecy.',
    steps: ['Say exactly what the prophecy promises and what it leaves out.', 'Show one choice Macbeth makes without prompting.', 'Conclude: the witches tempt, Macbeth chooses.'],
    why: 'The strong answer refuses the easy line that the witches made him do it; the play keeps insisting that he chose.',
  },
  {
    name: 'imagery of blood',
    q: () => 'Trace the imagery of blood from the murder of Duncan to the last act. What does the image come to mean?',
    a: 'Blood begins as guilt that can be washed — “a little water clears us of this deed” — and becomes a stain that cannot be removed, so that Lady Macbeth’s hand-washing in Act V answers her husband’s earlier confidence. By the end blood stands for the irreversible: it marks what has been done and cannot be undone, and the imagery turns a physical liquid into the play’s measure of conscience.',
    steps: ['Quote an early use where blood seems washable.', 'Quote a late use where it is not.', 'State the movement: from removable stain to permanent guilt.'],
    why: 'An imagery answer must show a CHANGE across the play; a list of quotations with no movement earns little.',
  },
  {
    name: 'darkness and light',
    q: () => 'How does the play’s pattern of darkness and light carry its moral argument?',
    a: 'Darkness is what the murderers need — “stars, hide your fires” — and light is what they cannot bear, so the same opposition runs through the whole play. When the natural order is broken the sky itself goes dark, and by Act V the imagery of light belongs to Malcolm’s camp. The pattern teaches that the crime works in the dark but cannot survive being seen.',
    steps: ['Quote a wish for darkness before a murder.', 'Show the natural world responding.', 'Show light returning with the forces that defeat Macbeth.'],
    why: 'Link the image to the moral structure, not just to atmosphere.',
  },
  {
    name: 'equivocation',
    q: () => 'Explain the theme of equivocation and how the witches and the Porter both illustrate it.',
    a: 'The witches speak truths that are true only in an unexpected sense — Macbeth will be safe until Birnam Wood moves, and it moves as camouflage. The Porter’s joke about being a porter of hell-gate makes the same point in comedy: language can open a door to something the speaker did not intend. Equivocation is what lets Macbeth act on a promise that turns out to be a trap.',
    steps: ['Define equivocation: a statement that is true in one sense and misleading in another.', 'Give a witch example.', 'Give the Porter’s parallel, and say why it matters dramatically.'],
    why: 'The Porter scene is not comic relief only; it states the play’s argument about language.',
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
  ['e2-macbeth-3', 'Act III', 'Macbeth', 'his growing tyranny and the first signs that he cannot rest'],
  ['e2-macbeth-3', 'Act III', 'Lady Macbeth', 'her collapse from authority into doubt'],
  ['e2-macbeth-3', 'Act III', 'Banquo', 'his suspicion and the irony of his hope for his children'],
  ['e2-macbeth-4', 'Act IV', 'Macbeth', 'his return to the witches and his decision to act on the worst reading'],
  ['e2-macbeth-4', 'Act IV', 'Malcolm', 'his testing of Macduff and what it shows about kingship'],
  ['e2-macbeth-4', 'Act IV', 'Macduff', 'the murder of his family and the grief that turns into resolve'],
  ['e2-macbeth-5', 'Act V', 'Lady Macbeth', 'the sleepwalking scene and what her unconscious reveals'],
  ['e2-macbeth-5', 'Act V', 'Macbeth', 'the “tomorrow and tomorrow” speech and his loss of meaning'],
  ['e2-macbeth-5', 'Act V', 'Malcolm', 'the restoration of order and the language of kingship'],
];

defineEng({
  id: 'e2m-character', unit: 'e2-macbeth-3', marks: 5, kind: 'text', lvl: 3, topic: 'Character study',
  build: (rnd, t) => {
    const [unit, act, who, what] = t.pick(ACT_CHAR);
    return {
      q: `${act}: what do we learn about ${who} from ${what}? Support your answer with a quoted word or phrase.`,
      a: `In ${act} ${who} is revealed through ${what}. The passage matters because it shows a change already under way, and the change is stated in the character's own words rather than reported by others. Quote the phrase that carries the change and comment on the exact word that does the work, then link it to the play's wider movement from ambition to ruin.`,
      steps: [`Place ${who} in the scene — what has just happened.`, 'Quote the words that show the change.', 'Comment on one exact word, not the whole line.', 'Link it to the play’s argument about ambition and conscience.'],
      why: 'A character answer earns its marks from a quotation plus a comment on a SINGLE exact word, not from a retelling of the plot.',
      e: `Points: the change, the quotation, the exact word, the wider argument.`,
    };
  },
});

/* ------------------------------------------------------- theme questions */
const THEMES = [
  ['ambition and its consequences', 'Ambition in the play is never simply a vice: it is what makes Macbeth a heroic figure before it destroys him. Trace the moment ambition turns from a possibility into a plan, and show what the play says about the difference.'],
  ['guilt and conscience', 'The play gives guilt a body: a ghost only one man sees, a spot that will not wash out. Show how two characters carry guilt differently, and what the difference says about them.'],
  ['appearance and reality', '“False face must hide what the false heart doth know.” Show how the gap between what is said and what is meant drives the plot from the first act to the last.'],
  ['kingship and tyranny', 'Contrast Macbeth as king with Duncan and with Malcolm. What does the play say a good king is, and why does Macbeth fail that test before he fails on the battlefield?'],
  ['fate and free will', 'The witches tell the truth; Macbeth chooses what to do about it. Argue a position on how much of his fall is foretold and how much is chosen, using two moments from the play.'],
  ['order and the natural world', 'Horses eat each other, the sky darkens, a falcon is killed by an owl. Show how the unnatural deeds in the castle are echoed in the world outside it, and what the play does with the echo at the end.'],
];

defineEng({
  id: 'e2m-theme', unit: 'e2-macbeth-5', marks: 6, kind: 'text', lvl: 4, topic: 'Themes',
  build: (rnd, t) => {
    const [theme, hint] = t.pick(THEMES);
    return {
      q: `Discuss the theme of ${theme} in Macbeth.`,
      a: `${hint} Use two moments from different acts and comment on the language of each, so that the essay shows movement rather than a list of examples.`,
      steps: ['State your position on the theme in one sentence.', 'Choose two moments from different acts.', 'Quote and comment on the language of each.', 'Close by saying what the play finally claims about the theme.'],
      why: 'A theme essay needs a position, two textual moments and a comment on language. Narrative summary earns nothing.',
      e: `${hint} Bring two moments from different acts, quote each, and comment on one word in each quotation.`,
    };
  },
});

/* ------------------------------------------------------- quotation analysis */
const QUOTES = [
  { quote: '“Is this a dagger which I see before me, the handle toward my hand?”', who: 'Macbeth, Act II', what: 'the hallucination before the murder and the way it invites him to act', },
  { quote: '“Out, damned spot! out, I say!”', who: 'Lady Macbeth, Act V', what: 'the sleepwalking confession and the failure of washing', },
  { quote: '“Life’s but a walking shadow, a poor player that struts and frets his hour upon the stage.”', who: 'Macbeth, Act V', what: 'the collapse of meaning after Lady Macbeth’s death', },
  { quote: '“Look like the innocent flower, but be the serpent under’t.”', who: 'Lady Macbeth, Act I', what: 'the advice to disguise intention and the play’s language of concealment', },
  { quote: '“Fair is foul, and foul is fair.”', who: 'the witches, Act I', what: 'the moral inversion that the play will act out', },
  { quote: '“Blood will have blood.”', who: 'Macbeth, Act III', what: 'the certainty of consequence and the imagery that carries it', },
  { quote: '“Nothing in his life became him like the leaving it.”', who: 'Malcolm, Act I', what: 'the executed thane of Cawdor and the measure of a honourable death', },
  { quote: '“Unsex me here, and fill me from the crown to the toe top-full of direst cruelty.”', who: 'Lady Macbeth, Act I', what: 'the rejection of her own nature in order to act', },
];

defineEng({
  id: 'e2m-quote', unit: 'e2-macbeth-4', marks: 4, kind: 'text', lvl: 3, topic: 'Quotation analysis',
  build: (rnd, t) => {
    const it = t.pick(QUOTES);
    return {
      q: `Comment on the significance of this quotation from ${it.who}: ${it.quote}`,
      a: `The words matter for ${it.what}. Choose one word in the quotation and show what it does — its sound, its image, or the way it contradicts what the character says elsewhere — and then connect it to the play's larger movement.`,
      steps: ['Place the quotation in its scene.', `Name what it is doing: ${it.what}.`, 'Pick one exact word and comment on it.', 'Link it to a theme of the play.'],
      why: 'A quotation answer is judged on whether you comment on the WORDS, not on whether you can remember the scene.',
      e: `Focus on ${it.what}; comment on a single word, then connect to theme.`,
    };
  },
});

/* ------------------------------------------------------- the ending */
const ENDINGS = [
  ['e2-macbeth-5', 'Does the ending of Macbeth restore order, or only replace one ruler with another? Argue your view.'],
  ['e2-macbeth-5', 'Why does Shakespeare let Malcolm speak last? What does his final speech do that Macbeth’s death cannot?'],
  ['e2-macbeth-4', 'Is Macbeth a tragic hero or a villain? Choose a position and defend it with two moments from the play.'],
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
  { id: 'compare', q: (name) => `Compare ${name} with one earlier moment in the play`, lens: 'the contrast between the two moments and what the change reveals' },
  { id: 'quote', q: (name) => `Choose the single most important word in ${name} and justify your choice`, lens: 'one word, its associations, and the work it does in the scene' },
];

const MOMENTS = [
  ['Macbeth', 'the dagger soliloquy before the murder', 'e2-macbeth-3', 'Act II'],
  ['Macbeth', 'the banquet scene and Banquo’s ghost', 'e2-macbeth-3', 'Act III'],
  ['Lady Macbeth', 'the sleepwalking scene', 'e2-macbeth-5', 'Act V'],
  ['Macbeth', 'the “tomorrow and tomorrow” speech', 'e2-macbeth-5', 'Act V'],
  ['Macduff', 'the news of his family’s murder', 'e2-macbeth-4', 'Act IV'],
  ['Malcolm', 'the testing of Macduff in England', 'e2-macbeth-4', 'Act IV'],
  ['Lady Macbeth', 'the “unsex me here” speech', 'e2-macbeth-3', 'Act I'],
  ['the witches', 'the first prophecy on the heath', 'e2-macbeth-4', 'Act I'],
  ['the Porter', 'the hell-gate comedy', 'e2-macbeth-3', 'Act II'],
  ['Macbeth', 'the killing of young Siward', 'e2-macbeth-5', 'Act V'],
];

for (const f of FRAMES) {
  defineEng({
    id: `e2m-frame-${f.id}`, unit: 'e2-macbeth-3', marks: 5, kind: 'text', lvl: 3, topic: `Macbeth — ${f.id} question`,
    build: (rnd, t) => {
      const [who, moment, momentUnit, act] = t.pick(MOMENTS);
      // the frame writes the instruction; the source line is added separately so
      // the sentence never ends up with two question marks
      const body = f.q(`${moment} (${who})`).replace(/\?+$/, '');
      return {
        q: `${body}? This is from ${act} — quote from it directly.`,
        a: `In ${act}, ${moment} is doing work on three levels at once: it tells the audience what ${who} intends, it shows the gap between intention and consequence, and it shifts how we judge the character. The answer should stay with ${f.lens}, quote two or three words exactly, and comment on ONE of them — what the word suggests, its sound, or the way it contradicts what the character says elsewhere. Close by linking the moment to the play's movement from ambition to ruin.`,
        steps: ['Place the moment in its scene.', `Focus on ${f.lens}.`, 'Quote two or three exact words.', 'Comment on a single word and its effect.', 'Link it to the play’s argument about ambition and conscience.'],
        why: 'The examiner rewards a quotation plus a comment on one exact word. Plot summary earns nothing however accurate it is.',
        e: `Stay with ${f.lens}; quote briefly and comment on one word.`,
        unit: momentUnit,
      };
    },
  });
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
