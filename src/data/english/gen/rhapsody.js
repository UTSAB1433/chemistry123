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

/* Each poem's quotation, theme and poet questions live in that poem's own
   chapter — a poetry card must not ask about another poem. */
for (const poem of POEMS) {
  defineEng({
    id: `e2r-quote-${poem.unit}`, unit: poem.unit, marks: 2, kind: 'text', lvl: 3,
    topic: `${poem.name} — quotation`,
    build: (rnd, t) => {
      const [line, what] = t.pick(poem.lines);
      return {
        q: `${poem.name} (${poem.poet}): comment on the significance of ${line}`,
        a: `The line matters for ${what}. Pick one word and show what it does — its sound, its image, or the way it contradicts the rest of the stanza — then connect the line to the poem's concern with ${poem.concern}.`,
        steps: ['Place the line in the poem.', `Name what it is doing: ${what}.`, 'Comment on one exact word.', `Link it to ${poem.concern}.`],
        why: 'Poetry answers are marked on the words in front of you: quote, then comment on a single word, then connect to the poem’s argument.',
        e: `${what}; ${poem.concern}.`,
      };
    },
  });

  defineEng({
    id: `e2r-theme-${poem.unit}`, unit: poem.unit, marks: 5, kind: 'text', lvl: 4,
    topic: `${poem.name} — theme`,
    build: () => ({
      q: `How does ${poem.poet} handle ${poem.concern} in “${poem.name}”?`,
      a: poem.model,
      steps: ['State the poem’s position in one sentence.', 'Quote two short phrases.', 'Comment on the language of each.', 'Close on what the poem finally argues.'],
      why: 'Two quotations with a comment on the language beat four quotations with none.',
      e: poem.model,
    }),
  });

  defineEng({
    id: `e2r-poet-${poem.unit}`, unit: poem.unit, marks: 1, kind: 'mcq', lvl: 1,
    topic: `${poem.name} — who wrote it`,
    build: (rnd, t) => {
      const wrong = t.shuffle(POEMS.filter((x) => x.poet !== poem.poet).map((x) => x.poet)).slice(0, 3);
      return {
        q: `Who wrote “${poem.name}”?`,
        ...t.mcq(poem.poet, wrong),
        e: `“${poem.name}” is by ${poem.poet}.`,
        why: 'Naming the poet is a free mark, and the paper asks it every year.',
      };
    },
  });
}


/* Frame answers: eight frames per poem, each with its own model and key
   points, so the eight questions on one poem never return one paragraph. */
const POEM_FRAME_ANSWERS = {
  "e2-rhapsody-1": {
    "tone": {
      "a": "The tone is comic, and the subject is not: the speaker answers every colour-price with elaborate irony because anger would lose him the flat. The humour is the poem’s argument — we laugh at the landlady’s “SILENCE” and her scales of shade, then notice what the laughter was about. Even the anger is rationed into wit (“FIX YOUR REVENGE”), so the tone keeps two things moving at once: the entertainment of the exchange and the insult underneath it.",
      "keys": [
        "comic tone, unfunny subject",
        "irony because anger would lose him the flat",
        "we laugh then notice what the laughter was about",
        "“FIX YOUR REVENGE”"
      ]
    },
    "turn": {
      "a": "The poem turns when the landlady falls silent and the speaker begins to supply the colours himself — “Facially, I am brunette, but madam, you should see the rest of me.” Up to that point he is answering; from it, he is performing. The turn matters because it is where the power changes hands: her questions reduce him to a chart, and his mock-helpfulness reduces her questions to absurdity. The conversation ends as farce because he decided to answer honestly and then too honestly.",
      "keys": [
        "the turn when he begins supplying the colours himself",
        "from answering to performing",
        "the power changes hands",
        "her chart answered with absurdity"
      ]
    },
    "form": {
      "a": "The form is a single stanza of uneven free-verse lines with no rhyme scheme — the shape of a telephone call rather than a poem. Snappy exchanges, capitalised silences (“Silence. Button B.”) and caesurae mid-line reproduce the awkward pauses of the real conversation, while enjambment lets his replies spill past her interruptions. There is no “he said, she said”: the voices are told apart by their syntax alone, so the form itself performs the difference between the two speakers.",
      "keys": [
        "one single stanza of uneven free verse",
        "snappy exchanges and capitalised silences",
        "caesurae and enjambment mimic the call",
        "voices told apart by syntax, no “he said, she said”"
      ]
    },
    "image": {
      "a": "The most striking image is the colour catalogue the speaker offers in mock-helpfulness — “West African sepia… or perhaps Asian?” — with the palm of his hand and soles of his feet “a peroxide blond.” It works because it takes the landlady’s own method — pricing skin like paint — and runs it past her politeness until she must hang up. The image is comic and cruel at once: he gives her exactly the specification she wanted, and the specification is what breaks her.",
      "keys": [
        "the colour catalogue — sepia, Asian, peroxide blond",
        "he uses her own method of pricing skin",
        "runs it past her politeness",
        "the specification is what breaks her"
      ]
    },
    "opening": {
      "a": "The first line — “Madam, I warned, ‘I hate a wasted journey — I am African.’” — sets up the whole poem by removing the surprise before the poem can use it. The speaker pre-empts the waste of a trip, so the conversation that follows is not about whether he qualifies but about how she processes the fact. The line also fixes his method for the rest of the poem: brutal honesty delivered with courtly wording, which is the mismatch every later joke is built on.",
      "keys": [
        "“I hate a wasted journey — I am African”",
        "he removes the surprise before the poem can use it",
        "the talk becomes how she processes it",
        "honesty with courtly wording"
      ]
    },
    "closing": {
      "a": "The closing exchange completes the argument by letting the landlady’s prejudice speak its own logic: after all his shades and silences, she has not moved an inch, and the speaker finally offers her the choice she deserves — “FIX YOUR REVENGE.” The last lines work because they refuse a lesson; nobody is converted. The poem ends where its method began, with irony carrying the anger, and the reader is left holding the joke’s real target — a hospitality conditional on colour.",
      "keys": [
        "the closing exchange lets her prejudice speak",
        "“FIX YOUR REVENGE”",
        "nobody is converted — no lesson",
        "hospitality conditional on colour"
      ]
    },
    "voice": {
      "a": "We hear the African applicant’s voice — first-person, courteous, and lethal. Soyinka gives him the longer lines, the wit and the last word, while the landlady is mostly silence and stock questions, so the dramatic monologue-with-dialogue distributes sympathy by line length. His voice is the poem’s instrument: he refuses to be angry in anger’s own register, and by translating insult into etiquette he makes the reader hear exactly how much control the situation denies him.",
      "keys": [
        "the African applicant’s first-person voice",
        "courtesy as an instrument",
        "he refuses anger in anger’s register",
        "line length distributes sympathy"
      ]
    },
    "theme": {
      "a": "Beyond a phone call about a room, the poem is about the way racism survives politeness: the landlady never says a cruel word, and her silences, her scales of shade and her final withdrawal say all of them. Soyinka’s deeper claim is that being required to prove your colour before being seen is itself the violence — the speaker’s jokes are the tax he pays to be treated as a person. The poem’s real subject is dignity, and how little of it the conversation allows.",
      "keys": [
        "racism surviving politeness",
        "her silences say the cruel words",
        "proving colour before being seen is the violence",
        "dignity and its cost"
      ]
    }
  },
  "e2-rhapsody-2": {
    "tone": {
      "a": "The tone is lament — weary, formal and unrelieved. Tithonus speaks as an old man who has already asked his question for centuries, so the poem’s heaviness is deliberate: slow words like “decay”, “mould” and “burthen” make the reader feel the drag of the time he cannot lose. Even his love for Aurora is worn smooth by repetition, and the famous plea “Let me go” is not shouted but exhausted — a request made so often it has become the rhythm of his speech.",
      "keys": [
        "a weary, formal lament",
        "slow words — decay, mould — make time drag",
        "the plea is exhausted, not shouted",
        "the rhythm of endless asking"
      ]
    },
    "turn": {
      "a": "The turn comes when Tithonus stops describing his decay and addresses the gift directly: “Let me go: take back thy gift.” Everything before it is evidence; this is the demand the evidence supports. The turn matters because it inverts the myth — the mortal who asked for endless life is now asking for endless life’s opposite — and it converts the poem from description into argument. From here the poem is a case against its own opening wish.",
      "keys": [
        "“Let me go: take back thy gift”",
        "from description into argument",
        "inverts the myth — asks for the opposite",
        "a case against his own wish"
      ]
    },
    "form": {
      "a": "The poem is blank verse — unrhymed iambic pentameter — divided into seven uneven sections, so the line runs on like speech while the divisions mark the shifts of a mind circling its complaint. The absence of rhyme is essential: a regular ending would imply a resolution Tithonus never gets. The form is also circular — decay opens the poem and decay closes it — so the structure itself enforces the curse: no stanza reaches an exit, only another turn of the same plea.",
      "keys": [
        "blank verse, unrhymed iambic pentameter",
        "seven uneven sections",
        "no rhyme because there is no resolution",
        "circular: decay opens and closes"
      ]
    },
    "image": {
      "a": "The central image is “Immortal age beside immortal youth” — Aurora unchanged beside him shrivelling — a paradox you can see. Around it the poem builds a vocabulary of slow matter: the woods that decay and fall, the “wrinkled, shadowy, formless figure of old age,” the silver hair. The images all move in one direction, downwards and backwards, so that even the dawn goddess is drawn into his weather; the poem’s argument is felt as texture before it is stated as logic.",
      "keys": [
        "“Immortal age beside immortal youth”",
        "Aurora unchanged beside him shrivelling",
        "a vocabulary of slow matter",
        "the images all move downwards"
      ]
    },
    "opening": {
      "a": "The first line, “The woods decay, the woods decay and fall,” sets up the whole poem by making natural decay the standard of normality. The repetition already sounds like a wearied voice, and the double “decay” insists on the process rather than the fact — things do not decay once; they are always decaying, which is precisely what Tithonus cannot do. The opening thus defines his curse in reverse: the woods have what he lacks, an ending.",
      "keys": [
        "“The woods decay, the woods decay and fall”",
        "natural decay as the standard of normality",
        "repetition sounds wearied",
        "the woods have the ending he lacks"
      ]
    },
    "closing": {
      "a": "The closing returns to the plea and to Aurora’s unhelpful tears — he asks, she weeps, nothing changes — so the poem ends where it began, inside the cycle. That circularity is the completion of the argument: the reader has watched a wish become a prison, and the last section refuses the door. There is no release in the ending, only the continuation of it, which is Tithonus’s point — immortality without youth does not conclude; it repeats.",
      "keys": [
        "he asks, she weeps, nothing changes",
        "the poem ends inside the cycle",
        "a wish becomes a prison",
        "immortality does not conclude, it repeats"
      ]
    },
    "voice": {
      "a": "The voice is Tithonus’s own, in a dramatic monologue addressed to Aurora but overheard by us: a mortal made immortal, speaking to a goddess who can only cry at him. Because it is one voice for seventy-six lines, the reader is trapped inside his perspective as he is trapped inside his body — there is no narrator to offer hope. The archaic diction (“burthen”, “thee”) keeps the mythic distance while the exhaustion in the syntax keeps it painfully personal.",
      "keys": [
        "Tithonus’s own voice in a dramatic monologue",
        "addressed to Aurora, overheard by us",
        "one voice traps the reader inside his body",
        "archaic diction with exhausting syntax"
      ]
    },
    "theme": {
      "a": "Beyond the myth, the poem is about the cruelty of a literal wish: Tithonus asked for what every prayer asks — more time — and the poem shows that time without youth, health or change is not life but its postponement. Its deeper argument is that mortality is not the enemy of meaning but its condition; the woods decay and therefore matter. Tennyson turns an old man’s complaint into a meditation on why endings are the form life takes.",
      "keys": [
        "the cruelty of a literal wish",
        "time without youth is postponement, not life",
        "mortality as the condition of meaning",
        "endings are the form life takes"
      ]
    }
  },
  "e2-rhapsody-3": {
    "tone": {
      "a": "The tone moves from urgent to reverent: it opens with a one-word command — “Listen” — passes through the anguish of the father’s anthem, and ends in something like worship. Koyczan refuses pity for Beethoven; the suffering is stated flatly (“not good enough” repeated until it hurts) and the music is described in explosions of sensation, so the tone holds pain and triumph in the same breath. The reader is not asked to mourn the man but to hear him, which is why the poem begins and ends as an instruction.",
      "keys": [
        "opens with the command “Listen”",
        "the father’s anthem repeated “not good enough”",
        "no pity — pain and triumph in one breath",
        "begins and ends as an instruction"
      ]
    },
    "turn": {
      "a": "The turn is the deafness: “a musician without his most precious tool” — the ears that could no longer pound out rhythms. Everything before it is the making of the artist under his father’s blows; everything after is the artist’s war with silence. The turn matters because the poem refuses the obvious tragedy: Beethoven kneels and amputates the legs of his piano to feel the music through the floor, so the loss becomes intimacy rather than defeat, and the suffering is converted into method.",
      "keys": [
        "the deafness — a musician without his most precious tool",
        "before it: making under his father’s blows",
        "he cuts the piano legs to feel vibrations",
        "loss converted into method"
      ]
    },
    "form": {
      "a": "The form is free verse built on repetition: “Beethoven.” stands as a refrain between sections, and “not good enough” returns like the father’s anthem itself, so the reader is nagged by the same phrase the boy could not escape. The stuttered “brok-broken record” line performs the broken loop in sound. Because the poem is spoken-word, its lines break for breath and emphasis rather than metre, which is how the form keeps sounding like someone talking to you — hence “Listen.”",
      "keys": [
        "free verse with “Beethoven.” as a refrain",
        "“not good enough” returns like the father’s anthem",
        "the stuttered broken-record line performs the loop",
        "line breaks for breath — a spoken-word poem"
      ]
    },
    "image": {
      "a": "The most striking image is his “fingers cramped up like the gnarled roots of tree trunks” — the growing boy’s hands already shaped like something old and gripped by the earth. It carries the whole poem: talent formed under pressure into something woody and strained, while the same hands later “amputated the legs of his piano” to feel the music through the floor. The image turns the body into the instrument, which is exactly the poem’s claim that suffering and craft share one material.",
      "keys": [
        "fingers “like the gnarled roots of tree trunks”",
        "hands shaped old and strained",
        "he amputates the piano legs",
        "the body becomes the instrument"
      ]
    },
    "opening": {
      "a": "The poem begins with a single word — “Listen” — and that imperative sets up everything: before there is a story there is an instruction to hear, which is the one thing Beethoven’s world denied him. The next lines immediately justify the command with the father’s habit of hitting, so the opening joins the poem’s two subjects in its first five lines — abuse and music. Starting with the audience rather than the boy makes the poem a demand on us, not a biography of him.",
      "keys": [
        "opens with “Listen”",
        "the one thing Beethoven’s world denied him",
        "abuse and music joined in the first lines",
        "a demand on the audience, not a biography"
      ]
    },
    "closing": {
      "a": "The closing circles back to the opening word: after the symphonies, the mockers and the “deaf… intimacy with silence,” the poem says that to know the man all we ever had to do was — “Listen.” The last line completes the argument by handing the duty back to the reader: the suffering has been laid out, and the only appropriate response is attention. The circular structure — command, evidence, command — makes the poem itself an act of listening.",
      "keys": [
        "ends where it began — “Listen”",
        "to know the man, listen",
        "the duty handed back to the reader",
        "circular: command, evidence, command"
      ]
    },
    "voice": {
      "a": "The voice is the spoken-word poet addressing us directly — “Listen”, “some men drink, some men yell” — a witness standing between Beethoven and the audience. It is not Beethoven’s voice and not a neutral narrator’s: it is advocacy with rhythm, quoting the father’s anthem so we hear the blows in the words. Because the poem is built for the ear, the voice performs its own subject — we hear a man use breath to defend a man who could not hear breath.",
      "keys": [
        "the spoken-word poet addressing us directly",
        "a witness between Beethoven and the audience",
        "quotes the father’s anthem so we hear the blows",
        "breath defending a man who could not hear"
      ]
    },
    "theme": {
      "a": "The poem’s real subject is pain as the raw material of art: the father demands genius through blows, the ears fail, and the music grows out of both — “not good enough” becomes the engine rather than the verdict. Koyczan’s claim is not that suffering is noble but that creativity metabolises it: the same anthem that wounded him is what the orchestra later repeats. The poem asks us to hear the cost inside the symphony, and to notice how often genius is somebody’s endurance renamed.",
      "keys": [
        "pain as the raw material of art",
        "the anthem becomes the engine",
        "creativity metabolises suffering",
        "genius is endurance renamed"
      ]
    }
  },
  "e2-rhapsody-4": {
    "tone": {
      "a": "The tone is sombre and meditative — a quiet that has stopped being surprised by death. The poem speaks of loss without dramatics: “Small towns always remind me of death” is stated as fact, and the grief that follows is collective and muted (“in the dreadful silence we wept”). Even the river’s sorrow is held back — it “holds its breath” — so the poem’s characteristic gesture is restraint: everything in it, including nature, is keeping its voice down around the dead.",
      "keys": [
        "sombre and meditative",
        "death stated as fact, not drama",
        "collective muted grief — “the dreadful silence”",
        "even the river holds its breath"
      ]
    },
    "turn": {
      "a": "The turn comes with the refrain “The river has a soul.” Until then the poem has stood in the town among deaths, wreaths and seasons; now it steps back and gives the landscape a consciousness. The turn matters because it changes the scale of the argument — from a town that buries its people to a river that knows “the immortality of water” — and it lets the poem answer grief with continuity rather than consolation. After it, even the dead walking east become part of the river’s knowing.",
      "keys": [
        "the refrain “The river has a soul”",
        "from the town to the landscape’s consciousness",
        "the river knows “the immortality of water”",
        "continuity instead of consolation"
      ]
    },
    "form": {
      "a": "The poem is seven stanzas of unequal length in free verse, first person, with no fixed metre or rhyme — the irregularity of speech and memory rather than of song. Its music is internal: pairs like summer/winter and flying/howling half-rhyme inside the lines, so the flow feels like someone thinking aloud by a river. The unrhymed, uneven stanzas also stop grief from being tidied: no stanza closes with the comfort of a rhyme, just as no death in the town closes neatly.",
      "keys": [
        "seven stanzas of unequal length, free verse",
        "first person, no fixed metre or rhyme",
        "internal half-rhymes — summer/winter",
        "no rhyme to tidy the grief"
      ]
    },
    "image": {
      "a": "The poem’s central image is the river seeking “a land of fish and stars” while it holds its breath against the town’s grief and dust. It works on both levels at once: literally a river choked by a dry season, spiritually a living thing longing for cleanliness and light. Around it the poem sets the dead placed pointing west so the soul walks into the golden east — images that join landscape to ritual so completely that the geography itself becomes a belief.",
      "keys": [
        "the river seeking “a land of fish and stars”",
        "literally choked, spiritually longing",
        "the dead placed pointing west",
        "landscape joined to ritual"
      ]
    },
    "opening": {
      "a": "The first line — “Small towns always remind me of death” — sets up the whole poem by announcing the ending before the town is even described. Everything that follows is read through that sentence: the same hometown in summer and winter, the dust, the wind in the gorge, are all evidence for the opening claim. The paradox of a calm, unchanging home being the speaker’s image of mortality gives the poem its method — place as a memento mori — and prepares the grief to come.",
      "keys": [
        "“Small towns always remind me of death”",
        "the ending announced first",
        "the unchanging town as evidence",
        "place as a memento mori"
      ]
    },
    "closing": {
      "a": "The closing carries the dead west-turned soul into the golden east, “into the house of the sun,” and leaves the town’s anxiety answered — not solved — by that walk. The final movement joins the poem’s two halves: the deaths in the first stanzas and the river’s soul in the middle meet in a ritual older than any of the mourners. The ending offers no rescue from death, only continuity — the sun, the east, the water — which is the only hope the poem’s restraint can afford.",
      "keys": [
        "the soul walks into the golden east",
        "the house of the sun",
        "deaths and the river’s soul meet in ritual",
        "continuity, not rescue from death"
      ]
    },
    "voice": {
      "a": "The voice is a first-person townsperson — one of the mourners, not an observer: “we wept”, “I think it holds its breath.” That intimacy is the poem’s authority; the speaker has buried people in this place and watched the seasons fail to change it. When the voice gives the river its soul it is not mythologising from outside but reporting what the town already believes, so the poem’s spiritual claims arrive as local knowledge rather than as doctrine.",
      "keys": [
        "first-person townsperson — “we wept”",
        "one of the mourners, not an observer",
        "the river’s soul as local knowledge",
        "belief reported, not doctrine"
      ]
    },
    "theme": {
      "a": "The poem is about continuity inside mortality: the town loses people, seasons turn, names fade — and the river, which knows “the immortality of water,” keeps the memory for them. Dai’s argument is that a place survives by remembering its dead, through rituals like the west-pointing graves and the shrine of happy pictures, and that nature is the partner in that remembering rather than its enemy. Life and death, the poem insists, are placed side by side, and the living walk east with the sun.",
      "keys": [
        "continuity inside mortality",
        "the river keeps the memory",
        "rituals — west-pointing graves, the shrine",
        "nature as partner in remembering"
      ]
    }
  },
  "e2-rhapsody-5": {
    "tone": {
      "a": "The tone is mocking and supremely confident: Donne addresses Death like a boaster who has been believed too long — “Death, be not proud” — and answers every title men have given it with logic. The mockery is strategic, not playful; each scoff dismantles a fear. By the time the poem reaches “One short sleep past, we wake eternally,” the tone has become triumph, and the final “thou shalt die” is delivered with the calm of someone stating a settled fact.",
      "keys": [
        "mocking and confident",
        "Death addressed as a boaster believed too long",
        "each scoff dismantles a fear",
        "ends in calm triumph"
      ]
    },
    "turn": {
      "a": "The turn is the sleep metaphor: after stripping Death of its independence (“slave to fate, chance, kings”), Donne gives it a positive redefinition — Death is rest, “one short sleep past, we wake eternally.” The argument changes direction there, from defence to counter-attack: Death is no longer merely powerless, it is a doorway. The turn matters because it converts the poem’s logic into faith, and everything after it — the closing paradox — depends on that redefinition.",
      "keys": [
        "the sleep metaphor — “one short sleep past”",
        "from defence to counter-attack",
        "Death as a doorway, not a power",
        "the conversion from logic to faith"
      ]
    },
    "form": {
      "a": "The poem is a sonnet of fourteen lines — three quatrains and a couplet — and the form carries the argument: each quatrain demolishes one claim of Death’s (pride, terror, finality), and the couplet delivers the verdict. The compact rhyme locks each rebuttal into place, so the poem argues the way a lawyer speaks, point by point. The last two lines are given the poem’s full weight because the whole sonnet has been clearing the ground for “Death, thou shalt die.”",
      "keys": [
        "fourteen lines — three quatrains and a couplet",
        "each quatrain demolishes one claim",
        "the couplet delivers the verdict",
        "the sonnet clears the ground for the last line"
      ]
    },
    "image": {
      "a": "The governing image is sleep: “Rest and sleepe, which but thy pictures bee” — Death is not the thing itself but a copy of the rest we already trust every night. Around it Donne piles the imagery of smallness: poppy and charms do the job better, Death dwells with “poyson, warre, and sickness,” a servant company. The image works because it shrinks the subject — the poem’s whole method is to make the reader picture Death as something smaller than their own bedtime.",
      "keys": [
        "Death as the picture, not the thing — sleep",
        "poppy and charms do it better",
        "Death dwells with poison, war and sickness",
        "the method is to make Death smaller than bedtime"
      ]
    },
    "opening": {
      "a": "The opening — “Death, be not proud, though some have called thee mighty and dreadful” — sets up the whole poem in one sentence: it names Death’s reputation and rejects it in the same breath. The direct address immediately strips the abstraction of its distance, and the word “proud” chooses the vice Death will be convicted of. From line one the reader is inside an argument rather than a lament, and the rest of the sonnet is the prosecution’s case.",
      "keys": [
        "“Death, be not proud”",
        "names the reputation and rejects it at once",
        "the direct address strips Death’s distance",
        "a prosecution, not a lament"
      ]
    },
    "closing": {
      "a": "The couplet completes the argument with a paradox the poem has earned: “One short sleepe past, wee wake eternally / And death shall be no more; Death, thou shalt die.” Everything before it has redefined Death as sleep and as servant, so the final claim — that Death itself will die — follows rather than preaches. The closing works because it turns the enemy into a finite thing facing its own end, and the repeated “Death” in the last line lands like a door shutting.",
      "keys": [
        "“One short sleep past, we wake eternally”",
        "“Death, thou shalt die”",
        "the paradox the poem has earned",
        "Death made finite, facing its own end"
      ]
    },
    "voice": {
      "a": "The voice is a Christian soul arguing directly with Death — apostrophe made method. Donne gives Death a presence so it can be answered, and then answers it with the confidence of someone who has already survived the worst: poison, war, sickness and “poppy” are listed as Death’s rivals and betters. The intimacy is the strategy — you cannot fear what you address familiarly — and the voice’s steady escalation from mockery to faith is the poem’s real drama.",
      "keys": [
        "a Christian soul arguing with Death directly",
        "apostrophe as method",
        "you cannot fear what you address familiarly",
        "escalation from mockery to faith"
      ]
    },
    "theme": {
      "a": "The sonnet’s argument is that Death has no independent power: it depends on fate, chance, kings and sickness, it kills nobody permanently, and it must itself end. Beyond the theology, its message is psychological — fear is what gives Death its kingdom, and redefinition takes it away. Donne’s final claim, that dying is a passage to eternal waking, turns the one certainty of life into its least considerable event, which is why the poem has been read as comfort rather than defiance.",
      "keys": [
        "Death has no independent power",
        "it kills nobody permanently",
        "fear gives Death its kingdom",
        "dying as a passage, not an event"
      ]
    }
  }
};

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
  for (const poem of POEMS) defineEng({
    id: `e2r-frame-${f.id}-${poem.unit}`, unit: poem.unit, marks: 5, kind: 'text', lvl: 4,
    topic: `Rhapsody — ${f.id} question on ${poem.name}`,
    build: (rnd, t) => {
      // one generator per poem: the chapter card must only ask about this poem
      const p = poem;
      const body = f.q(`“${p.name}”`).replace(/\?+$/, '');
      // each frame carries its own model and key points (ISC specimen style:
      // 100–150 words with the given details incorporated)
      const fr = (POEM_FRAME_ANSWERS[p.unit] || {})[f.id] || {};
      const a = fr.a || p.model;
      const keys = fr.keys || [p.concern.split(' ').slice(0, 3).join(' ')];
      return {
        q: `${body}? Answer on “${p.name}” by ${p.poet} in 100–150 words, incorporating: (a) one short quotation; (b) a comment on its language.`,
        a, keys,
        steps: ['State the poem’s position in one sentence.', 'Quote two short phrases rather than a whole stanza.', 'Comment on the language of each.', 'Close on what the poem finally argues.'],
        why: 'Two quotations with a comment on the language beat four quotations with none — that is where the marks are.',
        e: a,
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
          keys: [turn, ...String(meaning).split(/(?<=\.)\s/).slice(0, 2)],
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
