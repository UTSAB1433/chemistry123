// ============ English 2 · Rhapsody poems — MCQ databank ============
/**
 * Same row shape as the other banks:
 *
 *   [shape, level, stem, correct, [three wrongs], explanation]
 *
 * A poem MCQ can ask five different things — a fact about the poet, the sense
 * of a line, the figure in it, whose argument it is, and what the structure is
 * doing. All five are here, so a chapter's MCQ practice is not 40 versions of
 * "who wrote this".
 */
export const RHAPSODY_MCQ = {
  /* ---------------------------------- Telephone Conversation — Soyinka */
  'e2-rhapsody-1': [
    ['detail', 1, 'Who wrote “Telephone Conversation”?', 'Wole Soyinka', ['John Donne', 'Alfred, Lord Tennyson', 'Mamang Dai'], 'Soyinka is the Nigerian poet and playwright; the poem’s telephone setting is a modern one, which is part of its point.'],
    ['detail', 1, 'What is the speaker trying to obtain in the poem?', 'A flat to rent', ['A job interview', 'A passport', 'A seat on a train'], 'The poem is a rental negotiation, and the landlady’s questions are the price of admission.'],
    ['detail', 2, 'Why does the speaker say “I hate a wasted journey — I am African”?', 'He chooses to name his race before the meeting, rather than be discovered', ['He is proud of a recent trip', 'He is apologising for being late', 'He is asking for directions'], 'Naming himself first is a decision with a cost, and the poem lets us see him pay it.'],
    ['inference', 2, 'The landlady’s questions about how dark he is show:', 'A person being reduced to a colour specification', ['Genuine interest in his family', 'A concern about the rent', 'A joke between friends'], 'The absurdity is that she is pricing a human being as though reading off a chart.'],
    ['device', 2, 'The poem is written mostly as:', 'One side of a telephone conversation in heightened irony', ['A strict sonnet in a fixed rhyme scheme', 'A ballad with a refrain', 'Free verse without punctuation'], 'The one-sided call makes the reader supply the landlady’s words, which implicates the reader in the exchange.'],
    ['inference', 3, 'The speaker’s elaborate sarcasm is best understood as:', 'Irony used because anger would lose him the flat', ['A sign that he finds the situation funny', 'A way of flirting', 'A nervous habit'], 'The wit is a defence: he must stay charming to someone insulting him.'],
    ['theme', 2, 'What is the poem’s central subject?', 'Coded racism and the cost of having to negotiate with it', ['The difficulty of finding a telephone', 'The beauties of the English language', 'A failed romance'], 'The comedy is the vehicle; the racism is the subject.'],
    ['quote', 3, '“Facially, I am brunette, but madam, you should see the rest of me” is:', 'A bitter joke that turns her colour-pricing back on her', ['A serious description of the speaker', 'A compliment to the landlady', 'A line of pure nonsense'], 'He borrows her vocabulary of shades and shows how grotesque it sounds when applied to a person.'],
    ['inference', 4, 'The ending, where the speaker is at last “recognised”, is:', 'Ambiguous — acceptance on a condition is not acceptance', ['A happy resolution', 'A comic misunderstanding', 'A legal victory'], 'The word “recognised” is doing ironic work, and the poem will not resolve it for the reader.'],
    ['context', 2, 'The “red booth” in the poem tells the reader that:', 'The humiliation is happening in a public place', ['The speaker is in a hospital', 'The call is being recorded', 'The landlady owns the booth'], 'Public exposure sharpens a private insult, which is part of the poem’s pressure.'],
    ['device', 3, 'Repeating the landlady’s words back to her lets Soyinka:', 'Show her language rather than describe it', ['Prove she is lying', 'Shorten the poem', 'Add a rhyme'], 'Her vocabulary is displayed, and the reader judges it without being told what to think.'],
    ['inference', 3, 'The title “Telephone Conversation” is significant because:', 'The telephone allows the racism to be spoken without a face to see', ['It shows the speaker owns a phone', 'It dates the poem to a decade', 'It explains the rent'], 'The medium removes the visual check that might otherwise embarrass her into silence.'],
    ['theme', 4, 'The poem’s humour functions as:', 'A way of making the reader complicit before the point lands', ['Relief from an otherwise serious poem', 'Proof that the speaker is not hurt', 'A display of the poet’s cleverness'], 'The reader laughs, then notices what the laughter was about.'],
    ['inference', 4, 'The speaker keeps the conversation going because:', 'He still needs the flat, and needing it is part of the humiliation', ['He enjoys her company', 'He wants to change her mind', 'He is writing a poem about her'], 'The dependence is what makes his irony a necessity rather than a flourish.'],
  ],

  /* --------------------------------------------- Tithonus — Tennyson */
  'e2-rhapsody-2': [
    ['detail', 1, 'Who wrote “Tithonus”?', 'Alfred, Lord Tennyson', ['John Donne', 'Wole Soyinka', 'Mamang Dai'], 'Tennyson’s dramatic monologue gives the myth its modern voice.'],
    ['detail', 1, 'In the myth, who grants Tithonus immortality?', 'Aurora, the goddess of dawn', ['Zeus', 'Athena', 'Apollo'], 'Aurora loves him and asks for eternal life — but forgets to ask for eternal youth.'],
    ['inference', 2, 'What is Tithonus’ condition?', 'He cannot die and cannot stop aging', ['He is young and immortal', 'He is dead and remembers nothing', 'He is mortal but never ages'], 'Immortality without youth is not life extended but decay prolonged.'],
    ['quote', 2, '“The woods decay, the woods decay and fall” establishes:', 'Human decay measured against a speaker who cannot decay', ['The season is autumn in England', 'Tithonus is a farmer', 'Aurora has left him for good'], 'The repetition makes the natural cycle feel like something he is shut out of.'],
    ['inference', 3, '“Immortal age beside immortal youth” means:', 'He cannot change while she cannot stop changing back to young', ['They are the same age', 'She is older than he is', 'Both of them are dying'], 'The paradox is the poem’s centre: two immortals whose immortality runs in opposite directions.'],
    ['theme', 2, 'What does the poem argue about immortality?', 'That it is a cruelty when it is granted without its conditions', ['That it is the highest human good', 'That only gods deserve it', 'That it ends in happiness'], 'The poem argues against its own premise, which is what makes it more than a lament.'],
    ['detail', 3, 'What does Tithonus ask Aurora to do?', 'Take back the gift and let him die', ['Make him young again', 'Take him to live among men', 'Bring him the morning more slowly'], 'The plea reverses the usual human wish, and that reversal is the poem’s argument.'],
    ['inference', 3, 'Tithonus envies ordinary men because:', 'They die, and death now looks like a gift to him', ['They are richer than he is', 'They can see the dawn', 'They are loved by goddesses'], 'The poem reverses the standard complaint about mortality.'],
    ['device', 2, 'The poem is a dramatic monologue, which means:', 'A single speaker addresses another in a sustained speech', ['Two speakers exchange lines', 'A narrator describes a landscape only', 'The poet speaks in his own person'], 'The form lets a single voice reveal its own grief without the poet explaining it.'],
    ['inference', 4, 'The slow, heavy movement of the verse is designed to:', 'Make the reader feel the drag of endless time', ['Impress the reader with Tennyson’s metre', 'Imitate the sound of the dawn', 'Shorten the poem’s sentences'], 'The sound performs the condition the poem describes.'],
    ['quote', 3, '“Man comes and tills the field and lies beneath” contrasts:', 'Human work and death with the speaker’s changelessness', ['Farming with weaving', 'The dawn with the evening', 'Gods with animals'], 'The ordinary life cycle is what he cannot have, and it is described without sentiment.'],
    ['context', 2, 'Aurora is the goddess of:', 'Dawn', ['The sea', 'The moon', 'The harvest'], 'Her renewal every morning is the poem’s recurrent image of a gift he cannot share.'],
    ['theme', 3, 'The poem suggests that a wish granted literally is:', 'A form of punishment', ['Always a joy', 'Impossible in myth', 'Reversible at will'], 'Aurora asked for the words and not their meaning, which is the poem’s quiet moral.'],
    ['inference', 4, 'Tithonus’ memory of being chosen matters because:', 'It shows the bargain recalled by someone who now regrets asking', ['It proves Aurora still loves him', 'It explains the poem’s date', 'It introduces a second character'], 'The origin of the gift is spoken by the person it has ruined, which is where the irony lives.'],
  ],

  /* ------------------------------ Bequest of a Great Poet (music poem) */
  'e2-rhapsody-3': [
    ['detail', 1, 'The prescribed poem in this chapter is chiefly about:', 'Music and what it carries across time', ['A sea voyage', 'A wedding feast', 'A political election'], 'The chapter’s poem moves from sound to memory, which is the shape every good answer should follow.'],
    ['inference', 2, 'The poem turns on the claim that the music is:', 'Immortal, even though the musician is dead', ['Loud enough to be heard across a city', 'Written down by the poet himself', 'A form of prayer only'], 'Art outliving the artist is the poem’s subject, and the closing lines carry it.'],
    ['device', 2, 'The poem moves from hearing to seeing when:', 'A passage of sound is described as an image', ['The poet names the instrument', 'The audience begins to clap', 'The poem changes metre'], 'That shift is where the argument of the poem actually lies.'],
    ['inference', 3, 'The reference to the composer’s deafness is used to:', 'Show art produced against the artist’s own body', ['Regret the loss of hearing', 'Date the poem precisely', 'Criticise the composer'], 'The condition of the maker does not diminish what the music can do — that is the claim.'],
    ['theme', 2, 'What does the poem finally claim the music has done?', 'It has outlived the person who made it', ['It has cured an illness', 'It has changed the government', 'It has been forgotten'], 'The closing lines make that claim, which is why the best answers spend their time there.'],
    ['quote', 3, 'A line calling the instrument “dead” while the sound survives is:', 'A paradox that carries the poem’s argument', ['A mistake in the text', 'Pure decoration', 'A description of a broken piano'], 'The object decays and the sound does not, which is the whole poem in one figure.'],
    ['inference', 3, 'The silence after the music stops is important because:', 'The poem needs the absence to make its claim', ['It gives the audience time to applaud', 'It ends the poem’s rhyme scheme', 'It proves the concert is over'], 'The silence is what the music has to be carried through in order to survive.'],
    ['device', 2, 'The poem’s tone at the opening is best described as:', 'Reverent address to the music itself', ['Angry and accusatory', 'Comic and light', 'Flat and administrative'], 'The tone is chosen in the first line, and the rest of the poem has to earn it.'],
    ['inference', 4, 'A poem about music must use words to do what music does, and the risk is:', 'That the description becomes a summary instead of an experience', ['That the poem becomes too short', 'That the reader cannot hear it', 'That the musician objects'], 'The best answers notice where the verse itself becomes musical.'],
    ['context', 2, '“Bequest” in the chapter title means:', 'Something handed down to those who come after', ['A legal fine', 'A request for money', 'A funeral'], 'The word frames the poem as an inheritance, which is exactly the claim it makes about art.'],
    ['theme', 4, 'The poem suggests that what survives an artist is:', 'The work, and the memory of having heard it', ['The artist’s body', 'The instrument', 'The audience’s applause'], 'It is a claim about art, made through an absence.'],
    ['inference', 3, 'The move from the concert hall to the listener’s mind is important because:', 'It turns a public performance into a private possession', ['It shows the hall was too small', 'It introduces a new character', 'It explains the ticket price'], 'The poem moves inward, and that is where its argument lands.'],
  ],

  /* ---------------------------------- Small Towns and the River — Mamang Dai */
  'e2-rhapsody-4': [
    ['detail', 1, 'Who wrote “Small Towns and the River”?', 'Mamang Dai', ['Wole Soyinka', 'John Donne', 'Alfred, Lord Tennyson'], 'Dai is the poet from Arunachal Pradesh whose work is rooted in place and memory.'],
    ['detail', 1, 'What does the poem say the river has?', 'A soul', ['A name', 'A master', 'No water in winter'], 'The claim that place is alive is the poem’s foundation, not a decoration.'],
    ['inference', 2, 'The river in the poem stands for:', 'Something that outlasts the town and its people', ['The town’s water supply', 'The poet’s childhood only', 'A border between countries'], 'Permanence is set against the fragility of the small town.'],
    ['quote', 2, '“Death is a quiet wave” makes loss:', 'Gentle and irreversible at once', ['Comic and harmless', 'Loud and violent', 'Temporary and small'], 'The image does not raise its voice, which is exactly why it lands.'],
    ['theme', 2, 'What is the poem’s central subject?', 'Loss, rootedness, and a river that outlasts the town', ['The advantages of city life', 'A flood that destroyed a village', 'The poet’s travels abroad'], 'The poem is about a place as a grievance and a promise at the same time.'],
    ['device', 2, 'The poem’s language is deliberately plain because:', 'The loss is stated rather than performed', ['The poet is not skilled in metaphor', 'It is a translation', 'It is written for children'], 'Short lines and few adjectives keep the grief from becoming a display.'],
    ['inference', 3, 'Calling the river “the soul” of the place suggests that:', 'The landscape is a witness, and remembering is a way of keeping', ['The town worships the river', 'The river is dangerous', 'The poet has left the town'], 'The claim gives the poem its consolation, and its limits.'],
    ['detail', 2, 'The dead in the poem are described as:', 'Lying quietly by the river', ['Being carried away by the current', 'Buried far from the town', 'Forgotten entirely'], 'The quietness is the point: loss stated plainly is harder to dismiss.'],
    ['inference', 3, 'Repeating the town’s name is a way of:', 'Holding on to what is being lost', ['Correcting a map', 'Addressing the reader', 'Criticising the town'], 'Naming is the poem’s last available form of keeping.'],
    ['context', 2, 'A “small town” in the poem is treated as:', 'A place intimate enough to be remembered in detail', ['A place of opportunity', 'A place the poet despises', 'A place without people'], 'Intimacy is what makes the remembering possible, and what makes the loss sharp.'],
    ['inference', 4, 'The river in flood suggests:', 'The same water that gives life also threatens it', ['The town should move', 'The poem is about a disaster', 'The river has no soul'], 'The poem will not simplify the river into a purely kindly force.'],
    ['theme', 4, 'The poem’s consolation is:', 'Modest — memory as the only keeping a small town has', ['Complete — the dead return', 'Political — the town is rebuilt', 'None — the poem despairs'], 'It is a small claim, made carefully, which is why it is credible.'],
    ['inference', 3, 'Personal memory in the poem is used as:', 'Evidence for a general claim about loss', ['A way of avoiding the subject', 'A private joke', 'A substitute for the landscape'], 'The childhood by the water is what makes the wider statement believable.'],
    ['device', 3, 'The poem holds grief at a distance by:', 'Describing it plainly rather than exclaiming', ['Using elaborate rhyme', 'Addressing the dead directly', 'Quoting scripture'], 'The restraint is the technique, and it is what makes the poem difficult to put down.'],
  ],

  /* ---------------------------------------- Death be not proud — Donne */
  'e2-rhapsody-5': [
    ['detail', 1, 'Who wrote “Death be not proud”?', 'John Donne', ['Wole Soyinka', 'Mamang Dai', 'Alfred, Lord Tennyson'], 'It is the tenth of Donne’s Holy Sonnets.'],
    ['detail', 1, 'The poem addresses Death as:', 'A person who can be spoken to and argued with', ['An abstract idea with no voice', 'A landscape', 'A departed friend'], 'The address is the method: familiarity removes authority before any argument is made.'],
    ['inference', 2, 'The poem’s central argument is that:', 'Death is not powerful and will itself die', ['Death should be feared above all things', 'Death is a punishment for sin', 'Death is a kind of sleep with no waking'], 'The reversal is complete: the feared thing is redefined as a servant.'],
    ['quote', 2, '“Death, thou shalt die” is:', 'A paradox that completes the argument', ['A contradiction that weakens the poem', 'A quotation from scripture', 'An address to the reader'], 'It only works because the poem has already redefined death as a passage.'],
    ['device', 2, 'The poem compares death to:', 'Rest and sleep', ['A king and a judge', 'A river and a sea', 'A winter and a spring'], 'If rest and sleep are pleasant, and death is their image, then death cannot be terrible.'],
    ['inference', 3, 'Calling death “a slave to fate, chance, kings, and desperate men” means:', 'Death cannot act on its own — it depends on other causes', ['Death is loyal to kings', 'Death works for the poor', 'Death is a punishment'], 'The dependent is the opposite of the mighty, which is the poem’s reversal.'],
    ['theme', 2, 'The poem’s argument depends on:', 'Christian belief in eternal life after death', ['Greek mythology', 'A legal definition of death', 'Scientific medicine'], '“One short sleep past, we wake eternally” is a statement of faith, and the argument rests on it.'],
    ['inference', 3, 'The sonnet moves from mockery to faith because:', 'The structure carries the argument', ['The poet ran out of insults', 'The form requires a change of tone', 'The reader needs relief'], 'The turn from “thou art slave” to “we wake eternally” is the poem’s engine.'],
    ['quote', 3, '“Thou art slave to fate” is effective because:', 'It attacks death’s authority before any proof is offered', ['It rhymes with the next line', 'It quotes the Bible', 'It names the poet'], 'Confidence of address does half the argument’s work.'],
    ['inference', 4, 'Beginning with “Death, be not proud” is a strategic choice because:', 'It strips death of terror in the first six words', ['It sets the rhyme scheme', 'It names the addressee for the reader', 'It softens the poem for children'], 'The poem begins where it wants to end — with death deflated.'],
    ['context', 2, 'A “sonnet” in this poem’s case means:', 'A fourteen-line poem with a turn in its argument', ['A song sung at funerals', 'A poem of exactly ten lines', 'An unrhymed meditation'], 'The form provides the turn that the argument needs.'],
    ['inference', 3, 'The poem calls death “poor death” because:', 'It has been reduced to nothing by the argument', ['It has no money', 'It is old and tired', 'It pities the living'], 'The epithet is the conclusion smuggled into an adjective.'],
    ['theme', 4, 'The poem’s confidence is finally:', 'An act of faith rather than a proof', ['A logical demonstration', 'A joke at death’s expense', 'A medical claim'], 'It argues superbly, and then rests on belief — worth saying in an answer.'],
    ['inference', 4, 'The poem treats death as an equal to be argued with rather than a mystery to be feared, which is:', 'A deliberate reversal of the usual attitude', ['A sign the poet is dying', 'The ordinary view of Donne’s time', 'A comic exaggeration'], 'The reversal is the whole performance, and the reader is meant to feel it in the first line.'],
  ],
};
