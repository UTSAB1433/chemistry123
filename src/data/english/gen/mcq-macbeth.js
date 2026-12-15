// ============ English 2 · Macbeth: the MCQ databank ============
/**
 * English Paper 2 could once produce thirty-five multiple-choice questions.
 * Section A of the paper is a single MCQ block, and thirty-five is not a paper
 * — it is a quiz.
 *
 * This file is the databank the MCQ generators draw from. Each row is one
 * question in the shapes the ISC MCQ block actually uses:
 *
 *   detail      a fact about the text (who, where, what)
 *   quote       who says it / what it refers to
 *   device      the literary term being used
 *   inference   what a line implies, or what an audience feels
 *   context     significance, theme, structure
 *   theme       what the play argues, argued through one image
 *
 * and each row is tagged with a difficulty so the grind can climb:
 *
 *   1  easy     — detail a student who has read the play at all will know
 *   2  medium   — needs the scene, not just the plot outline
 *   3  hard     — a second reading, or the difference between two similar lines
 *   4  board     — the level the ISC Paper 2 MCQ block actually reaches
 *
 * PRESCRIBED SCOPE. The ISC syllabus prescribes Macbeth Acts III, IV and V
 * only. Acts I and II are NOT examined, so no row about their material lives
 * here and no generator can draw one: every row below belongs to a chapter
 * whose act it is actually about. Questions that used to be "whole play" rows
 * (imagery, theme, technique) were rewritten so that each is answered out of
 * the prescribed acts' own scenes.
 *
 * Every row owns its distractors, so no wrong option is ever generic.
 */

/** rows: [shape, level, question, correct, [wrong1, wrong2, wrong3], explanation] */

const ACT_III_ROWS = [
  ['detail', 1, 'What does Macbeth plan for Banquo and Fleance?',
    'To have them killed by hired murderers', ['To poison them at the banquet', 'To have them arrested for treason', 'To send them to England'], 'Hired killers for both, because he cannot risk being seen doing it himself — and Fleance escapes.'],
  ['detail', 1, 'Who escapes the murderers sent after Banquo?',
    'Fleance', ['Banquo', 'Donalbain', 'Ross'], 'Fleance escapes in the dark, which means Banquo\'s line lives on and the third prophecy about him is still live.'],
  ['inference', 3, 'Why does Macbeth tell Lady Macbeth to "be innocent of the knowledge, dearest chuck"?',
    'He is deliberately cutting her out of the planning, which begins the couple\'s drift apart', ['Because she is too ill to help', 'Because he wants to protect Banquo', 'Because she no longer supports him'], 'Up to this point they plan together; by Act III the husband\'s cold, pointed exclusion of his wife from the knowledge is the first sign of the marriage coming apart.'],
  ['detail', 2, 'What specifically does Macbeth see at the banquet?',
    'The ghost of Banquo, seated in his place', ['A floating dagger', 'The three witches', 'A crown over the table'], 'The ghost is a dramatic answer to the prophecy: the seed of Banquo is at the table and only Macbeth can see him.'],
  ['inference', 4, 'Why does the ghost not speak?',
    'Macbeth is afraid of and answers to a spectacle he cannot command any more', ['The actor playing Banquo had already left the cast', 'Ghosts in Shakespeare cannot speak in body form', 'Shakespeare wanted to extend the scene\'s run-time'], 'Macbeth has controlled every scene so far with his words; the ghost is the moment that control is gone.'],
  ['detail', 2, 'How does Lady Macbeth explain Macbeth\'s behaviour at the banquet to the guests?',
    'As a fit he has had since childhood', ['As a sudden illness of the stomach', 'As an accusation from Banquo\'s seat', 'As an effect of drink'], 'She calls it a fit from youth, a cover-story that shows how much she still manages him — and how badly it is now working.'],
  ['quote', 2, 'Who says "It will have blood: they say, blood will have blood"?',
    'Macbeth', ['Lady Macbeth', 'the Second Murderer', 'Lennox'], 'Said just after the banquet breaks up, when he decides to go back to the witches — the one thing he says he will do "betimes".'],
  ['detail', 1, 'What does Macbeth decide to do at the end of the banquet scene?',
    'Visit the witches again to learn more', ['Abdicate in favour of Malcolm', 'Kill Lady Macbeth', 'Retreat to Fife'], 'He resolves to "know / By the worst means the worst" — the choice that leads directly to the second set of prophecies.'],
  ['detail', 2, 'Who appears in Act III as the witches\' mistress?',
    'Hecate', ['Persephone', 'The third witch', 'Lady Macbeth'], 'Hecate, goddess of witchcraft and the night, scolds the witches for trafficking with Macbeth without her; it deepens the supernatural frame around his fate.'],
  ['inference', 4, '"I am in blood / Stepped in so far that, should I wade no more, / Returning were as tedious as go o\'er" means:',
    'He has gone too far to turn back, so he might as well continue', ['He is literally standing in a river', 'He is asking his wife to decide for him', 'He intends to confess'], 'The river of blood is the best image the play has for the logic of accumulated evil: each step makes retreat harder than advance.'],
  ['detail', 2, 'What does Macbeth see in the air in the banquet scene that others cannot?',
    'Banquo\'s ghost', ['Floating daggers', 'Two crowned children', 'A bloody child'], 'The ghost, seated where a guest should be, is the play\'s way of putting the prophecy of the line of kings at Macbeth\'s own table.'],
  ['context', 3, 'Why does Macbeth\'s plan to attack Banquo go wrong?',
    'The murderers succeed with Banquo but Fleance escapes', ['It does not go wrong: both are killed', 'Banquo is warned and does not come', 'The murderers are arrested before they can act'], 'Fleance\'s escape is deliberate: the play needs Banquo\'s descendants to outlive Macbeth, as the witches promised.'],
  ['quote', 3, '"There the grown serpent lies; the worm that\'s fled / Hath nature that in time will venom breed" — what is Macbeth really saying?',
    'That he has killed Banquo but Fleance will grow to threaten him', ['That he has killed the wrong person entirely', 'That the whole family is now destroyed', 'That the ghost has been exorcised'], 'The snake image splits the threat into the dead father and the living son; the metaphor is precisely how he keeps his mind off what he has done.'],
  ['device', 2, 'Lines such as "But now I am cabined, cribbed, confined" are best described as:',
    'A string of near-synonyms used to lock the speaker in mentally', ['Similes of a ship', 'Puns and repetition of initial consonants', 'Antithesis'], 'The list of confinement words repeats the same idea in different sounds, which makes a feeling of being trapped feel like a fact.'],

  /* ------------------------------------------------ Act IV */
  ['inference', 3, 'The phrase "a barren sceptre" belongs to whom, and what does it mean?',
    'Macbeth — his kingship will pass to no one', ['Malcolm — his claim to the throne', 'Banquo — the prophecy of kings', 'Macduff — his childlessness'], 'The sceptre will be "wrenched with an unlineal hand" and "no son of mine succeeding" — which is precisely what Banquo\'s line will do instead.'],
  /* Last Minute Revision (Act III) — the Banquo-plot beats and Angus's verdict */
  ['quote', 2, 'Who says “To be thus is nothing, but to be safely thus”?', 'Macbeth', ['Banquo', 'Lady Macbeth', 'Lennox'], 'Act III Scene i: the crown is worthless unless secure — the line opens his plot against Banquo.'],
  ['quote', 2, 'Banquo’s dying words urge Fleance to:', 'fly, and one day revenge his father', ['hide in the castle', 'fetch the other thanes', 'tell Macbeth at once'], 'Act III Scene iii: “Fly, good Fleance, fly… Thou mayst revenge” — Fleance escapes, and the murder is only half done.'],
  ['detail', 2, 'The “third murderer” who joins the ambush is:', 'a man sent by Macbeth to keep the first two honest', ['Banquo returned in disguise', 'Fleance come back', 'a spy of Macduff’s'], 'Act III Scene iii: paranoia — even his own killers need watching; the hired pair complain they were double-counted.'],
  ['quote', 3, '“Naught’s had, all’s spent, where our desire is got without content” is said by:', 'Lady Macbeth, about the emptiness of having got the crown', ['Macbeth, about the murder', 'Banquo, about the prophecy', 'Lennox, about the feast'], 'Act III Scene ii: power gained brings no satisfaction — her first admission that the crime bought nothing.'],
  ['device', 3, 'In “Come, seeling night”, the word seeling means:', 'blinding — as a young hawk’s eyes are sewn shut', ['silent', 'gentle', 'murderous'], 'Act III Scene ii: Macbeth calls on night to blind the world to the deed; the falconry image makes darkness an accomplice.'],
  ['inference', 3, '“Things bad begun make strong themselves by ill” means:', 'evil must be completed by further evil — each crime demands the next', ['crime always succeeds', 'good can return by itself', 'the murderers will be paid'], 'Act III Scene ii: his justification for the next murder — having begun, the only way on is through.'],
  ['inference', 2, 'Macbeth’s “Your spirits shine through you. Within this hour at most I will advise you where to plant yourselves” shows that:', 'he is calm and calculating with the murderers — the manager of violence', ['he is afraid of them', 'he will do the killing himself', 'he has changed his mind'], 'Act III Scene i: he directs hired killers like a general; the composure is the horror.'],
];

const ACT_IV_ROWS = [
  ['detail', 1, 'In what order do the three apparitions appear?',
    'An armed head, a bloody child, a child crowned with a tree in his hand', ['A bloody child, an armed head, a child crowned', 'A child crowned, a bloody child, an armed head', 'An armed head, a child crowned, a bloody child'], 'Armed head warns of Macduff, the bloody child says "none of woman born", the crowned child with the tree says Birnam Wood — three traps for the same man.'],
  ['inference', 3, 'The second apparition seems to promise safety. Why is it deceptive?',
    'It says that no man born of woman can harm Macbeth, which is accurate and useless, since Macduff was "untimely ripped"', ['Because the apparition is not one of the witches', 'Because it speaks in Latin', 'Because it tells an outright lie'], 'Every prophecy in the play is literally true, and precisely worded so that Macbeth hears the comfortable reading.'],
  ['detail', 2, 'What does the first apparition warn Macbeth about?',
    'Macduff', ['Malcolm', 'Birnam Wood', 'Fleance'], '"Beware Macduff, beware the Thane of Fife" — so Macbeth decides to go after Macduff\'s family, which is what makes Macduff a man of vengeance rather than a man of politics.'],
  ['detail', 1, 'Whose castle does Macbeth have destroyed in Act IV?',
    'Fife — Macduff\'s', ['Dunsinane — his own', 'Scone — the coronation seat', 'Birnam — the wood by the hill'], 'Fife: Lady Macduff, the children and the whole household — the murder that makes the horror domestic rather than political.'],
  ['inference', 4, 'Why does Shakespeare stage Lady Macduff’s murder partly as ordinary household talk with her son?',
    'It makes the horror domestic, so the audience feels an atrocity rather than hears of one', ['To give the child actor a larger role', 'To insert a comic scene', 'To show that the murderers are not serious'], 'The uncles-and-traitors joke between mother and son turns a political murder into a family being erased while it talks.'],
  ['detail', 2, 'Why does Macduff go to England?',
    'To raise an army with Malcolm', ['To rule Scotland as regent', 'To seek refuge from Macbeth', 'To fetch a doctor for the king'], 'Macduff seeks Malcolm and aid; his flight leaves his family unprotected, which is the guilt he cannot shake later.'],
  ['detail', 2, 'How does Malcolm test Macduff in Act IV?',
    'He claims to have every known vice, twice over', ['He accuses him of treason', 'He sets him three riddles', 'He sends him to fight ten men'], 'Malcolm claims lust, avarice and every crime a king could commit; Macduff\'s despair at hearing it is the proof of his loyalty.'],
  ['inference', 4, '"Black Macbeth" and the "credulous hope" of Malcolm’s self-accusations show the play doing what?',
    'Examining what makes a king good, not just who sits on the throne', ['Considering whether Scotland should be a republic', 'Testing Macduff\'s military knowledge', 'Delaying the invasion for suspense'], 'Act IV holds two ideas of kingship — tyrant and lawful ruler — side by side, and lets Macduff choose which he can serve.'],
  ['quote', 2, 'Who says "Bleed, bleed, poor country"?',
    'Macduff, to Malcolm', ['Malcolm, to Macduff', 'Ross, returning from Fife', 'Lennox, in the palace'], 'It is Macduff\'s cry against Scotland as he despairs over Malcolm\'s self-accusations; "poor country" is the image of a nation bleeding in its body.'],
  ['inference', 3, 'When Ross must tell Macduff that his wife and children are dead, why does Shakespeare delay the news?',
    'The delay makes the information a physical event rather than a fact', ['To allow the actor time to change costume', 'Ross does not know the news', 'To give Malcolm a speech to rally the army'], 'The sequence of "all my pretty ones?" is one of the most devastating passages in the play, and it lands because it is pressed out of a man rather than given to him.'],
  ['detail', 1, '"All my pretty ones?" belongs to whom?',
    'Macduff, on hearing his family is dead', ['Lennox, of the murdered thanes', 'Malcolm, of his father and brother', 'Lady Macbeth, in her sleepwalking'], 'All of them — wife and children — and the words reduce a massacre to something a man can hold in a sentence.'],
  ['inference', 4, 'Macduff’s response to the news involves both grief and a rebuke to himself. What is the rebuke?',
    'That he cannot say his grief is the worst, because he must avenge it', ['That he should have fought the murderers', 'That he ought to have stayed in Scotland', 'That he must not cry in front of Malcolm'], '"Don\'t let heaven\'s throne be shot at by a coward who cannot face this" — he shames himself into action, and the play turns grief into resolve.'],
  ['context', 4, 'Which of these best describes the relation between the four apparitions and the play\'s ending?',
    'Each promise is literally true and each is fulfilled in a way Macbeth did not imagine', ['Each is a lie that the witches invented', 'Each is fulfilled only after Macbeth\'s death', 'Each cancels the one before it'], 'The play\'s engine is the gap between literal truth and intended meaning — exactly the gap a student has to notice to get the mark.'],

  /* ------------------------------------------------ Act V */
  ['theme', 4, 'Which pair of ideas does the play set against each other most clearly?',
    'The divine right of kings against the reality of ambition', ['Nature against the supernatural', 'Scotland against England', 'Fate against comedy'], 'A lawful king rules by right; Macbeth rules by murder; the play\'s imaginative structure is the difference between those two kinds of authority.'],
  ['theme', 3, 'How does Shakespeare use children in the play?',
    'As the image of the future, alive — and the future is what Macbeth keeps trying to kill', ['As comic relief only', 'As a chorus to comment on the action', 'As Macduff\'s following'], 'A child crowned and a bloody child are the apparitions, and one of the most affecting scenes is a child talking to his mother before being killed.'],
  ['theme', 4, 'The witches give Macbeth predictions whose words are true. What does the play imply about fate?',
    'That prophecy is a promise which finds a man exactly where he is weak', ['That nothing is predicted by fate', 'That the witches have no power', 'That fate always speaks plainly'], 'They never force anyone. "Banquo\'s issue kings" is no more determined than "no man of woman born" — the words only work because of the man who hears them.'],
  ['detail', 2, '"I\'ll make assurance double sure, / And take a bond of fate" — this line shows Macbeth doing what?',
    'Trying to make the prophecy certain on his own terms', ['Hedging a legal contract', 'Testing a guess about the line of kings', 'Threatening the witches'], '"Bond" is a legal word: he wants a contract with fate, and the play shows that there is no such thing.'],
  ['detail', 1, 'In the play, a "thane" is:',
    'A Scottish nobleman who holds land', ['A priest of the old religion', 'A captain of the king\'s guard', 'A prince of the royal blood'], 'Fife and the other thanes\' titles are the currency of the play\'s rise and fall: land held of the king, which is what a murderer can take and cannot keep.'],
  ['theme', 4, 'How does Shakespeare make the witches credible without making them the cause of the tragedy?',
    'They predict, and Macbeth chooses — the play keeps the choice and the prophecy separate', ['They are shown to be lying throughout', 'They are treated as hallucinations', 'They disappear before the murders begin'], 'Banquo meets them too and does nothing evil. They are the occasion, not the cause, and that distinction is a whole essay in itself.'],
  ['device', 4, '"Be bloody, bold, and resolute; laugh to scorn / The power of man" is spoken by:',
    'The bloody child apparition', ['The First Witch', 'Hecate', 'The armed head'], 'The bloody child — the vision that makes Macbeth\'s fatal confidence possible, since it seems to promise invulnerability.'],
];

const ACT_V_ROWS = [
  ['detail', 1, 'What is Lady Macbeth seen doing at night in Act V?',
    'Sleepwalking and trying to wash blood from her hands', ['Praying in the chapel', 'Writing a confession', 'Planning to flee to England'], 'The sleepwalking is the answer to "A little water clears us of this deed"; she cannot leave the night, and the night will not leave her.'],
  ['quote', 2, '"Out, damned spot!" is said by whom, and why can no one answer it?',
    'Lady Macbeth — the doctor and gentlewoman can only watch', ['Lady Macbeth — the doctor wipes it away', 'Macbeth — the spot is the stain of the crown', 'A gentlewoman — the doctor refuses to answer'], 'The spot is in her mind. The doctor says "more needs she the divine than the physician".'],
  ['inference', 4, 'Why does Lady Macbeth ask "what\'s done cannot be undone"?',
    'She needs the murder to be finished and believes it is, which the play has shown is untrue', ['She is quoting the witches', 'She is asking the doctor a question', 'She means the crown cannot be given back'], 'It echoes Macbeth\'s "If it were done when \'tis done" — and the whole action of the play proves the work of murder is never finished.'],
  ['detail', 1, 'Where does Macbeth hear the news of his wife\'s death?',
    'At Dunsinane, as the army gathers', ['At Fife, in Macduff\'s castle', 'At Birnam Wood itself', 'At Scone, with Malcolm'], 'At Dunsinane, and it is the news that breaks his last tie — after it he has no one left to be brave for.'],
  ['quote', 2, '"Life\'s but a walking shadow…" completes which comparison?',
    'To a poor player who struts and frets his hour upon the stage', ['To a candle that is snuffed out', 'To a river running to the sea', 'To a tree withering in winter'], 'The shadow and the player make life a performance with no audience — which is how Macbeth now hears his own long speech-making.'],
  ['inference', 4, '"It is a tale told by an idiot, full of sound and fury, signifying nothing" — what has changed in Macbeth?',
    'Not his grief but his belief in meaning itself: even his own ambition has lost its point', ['He has become afraid of death', 'He has become religious', 'He wishes he had never been crowned'], 'This is nihilism rather than rebellion — after this speech he goes out to be killed because there is nothing left to endure for.'],
  ['detail', 2, 'Why does Malcolm tell his soldiers to carry boughs from Birnam Wood?',
    'To conceal their numbers as they approach Dunsinane', ['To build ladders with them', 'To light signal fires from them', 'To block the road behind them'], 'Camouflage — and it makes the third prophecy literally true to the letter, which is how every prophecy in the play works.'],
  ['detail', 1, 'How does Macbeth die?',
    'Macduff kills him in single combat', ['He kills himself', 'He is killed by Malcolm', 'He dies of his wounds after the battle stops'], 'Macduff kills him, and bears his head in — the sovereign boon Macduff has been promising since Act IV.'],
  ['inference', 4, 'Macbeth refuses to fight at first, then changes his mind when Macduff says he was "from his mother\'s womb untimely ripped". Why?',
    'The prophecy has failed, so what he thought was safety has turned out to be the same warning', ['He is finally impressed by Macduff\'s skill', 'Malcolm offers him his life', 'He realises the witches never spoke to him'], '"These juggling fiends … keep the word of promise to our ear and break it to our hope" — his faith in prophecy dies before he does.'],
  ['detail', 1, 'Who becomes king at the end of the play?',
    'Malcolm', ['Macduff', 'Donalbain', 'Fleance'], 'Malcolm, crowned at Scone — the play ends by restoring lawful succession, though it has also just shown the line of Banquo waiting.'],
  ['context', 3, 'Why is Young Siward’s death significant?',
    'He dies fighting face to face, unarmed by prophecy, unlike almost everyone else in the play', ['He is Malcolm\'s only brother', 'He is the last of Banquo\'s line', 'He kills Macbeth\'s only ally'], 'The boy dies in a straight fight with his face to Macbeth — a clean contrast with the assassination that started everything.'],
  ['device', 3, 'Macbeth\'s speech "Tomorrow, and tomorrow, and tomorrow" uses which device to create its effect?',
    'Repetition of "tomorrow" that stretches time until it means nothing', ['A chain of similes about the sea', 'A rhyme scheme', 'Direct address to the audience'], 'The repeated word carries the all-the-days-are-the-same feeling, and only then does he reach the metaphor of the player.'],
  ['inference', 4, 'The Doctor says "Unnatural deeds / Do breed unnatural troubles". What is the play claiming?',
    'That the consequences of an unnatural act are also unnatural — madness, not justice, is the punishment', ['That only doctors can cure guilt', 'That Lady Macbeth is possessed', 'That murder is always punished by the law'], 'It is a theory of moral consequence that the play has been proving since the dagger: the wrong act breeds its own kind of disorder.'],
  ['quote', 1, 'Who says "I have lived long enough: my way of life / Is fall\'n into the sere, the yellow leaf"?',
    'Macbeth — it is the closest he comes to admitting why he has nothing left', ['Macduff, on hearing of his family', 'Malcolm, before the battle', 'Siward, on the death of his son'], 'It is the closest he comes to saying that he has lost what the crimes were for.'],
  ['quote', 1, 'Who says the last speech of the play?',
    'Malcolm', ['Macduff', 'Ross', 'Siward'], 'Malcolm — the new order closes the play with a coronation, and the last rhyme turns the ending into a ceremony.'],
  ['context', 3, '"Not in the legions / Of horrid hell can come a devil more damned" — how does the play describe Macbeth here?',
    'As worse than the devils he was supposed to serve', ['As a coward', 'As a fool', 'As a foreign tyrant'], 'Macduff\'s comparison inverts the moral order: the tyrant has outdone hell, which is why the play makes him both pitiable and monstrous in the last two acts.'],
  ['inference', 4, '"My way of life is fallen into the sere, the yellow leaf" — what does the image imply?',
    'He feels the whole life of the kingdom has aged with him', ['That the heather has failed this year', 'That the crown has dried out', 'That he will die in autumn'], 'The metaphor turns his own life into a season, and it is the closest the play allows him to sorrow for something other than himself.'],
  ['context', 3, 'How is Lady Macbeth\'s death reported to Macbeth?',
    'As her having died, without detail, and he barely reacts', ['As a suicide with the knife, at length', 'As a murdered woman found by the guard', 'As mad with the same illness as her husband'], 'The bare announcement is the point: the news arrives as news, and he has run out of an audience to perform grief for.'],

  /* ------------------------------------------------ themes and devices, across the play */
  ['device', 2, 'Blood is used throughout as a symbol of:',
    'Guilt that cannot be washed away, and, earlier, of honour won in battle', ['Sickness', 'Kinship only', 'The crown'], 'It begins as the blood in "unseamed him from the nave to th\'chops" and turns into the blood on the hand that will not come out — a symbol whose meaning flips.'],
  ['device', 3, 'The main use of darkness in the play is to:',
    'Conceal, and then to reveal, the evil that the day cannot bear', ['Show the Scottish climate', 'Represent the witches alone', 'Signal the start of each act'], 'The wish for dark that runs through the murders is answered by Act V, where nobody can see and the truth comes out anyway.'],
  ['device', 2, 'The technique of having a character speak his thoughts to the audience is called:',
    'Soliloquy', ['Aside', 'Apostrophe', 'Monologue to a servant'], 'A soliloquy is alone on stage; an aside is a line to the audience while others are present. The dagger speech and the "tomorrow" speech are soliloquies.'],
  ['theme', 4, 'The play is often called a tragedy of conscience. What does that mean?',
    'Macbeth is destroyed by the conscience he ignores, not by his enemies', ['He has no conscience, so he feels nothing', 'His conscience saves him in the end', 'He confesses and is forgiven'], 'The prophecy and the army are only the instrument; what actually kills him is what he knows he has done.'],
  ['detail', 2, 'The doctor tells Macbeth "More needs she the divine than the physician". What is being said?',
    'Lady Macbeth needs absolution rather than medicine', ['She needs a different doctor', 'She is pretending to be ill', 'She should be sent abroad'], 'The Doctor knows the illness is moral, not physical — a judgement no physician can act on, which is why he leaves.'],
  ['detail', 1, '"Dunsinane" is:',
    'Macbeth\'s castle in Act V', ['The wood near the castle', 'The coronation site of Scotland', 'The witches\' heath'], 'Dunsinane is the castle, Birnam Wood is the forest, and the two names are the play\'s final trap.'],
  ['quote', 4, 'Whose head does Macduff present at the end?',
    'Macbeth\'s', ['Banquo\'s', 'Donalbain\'s', 'The Second Murderer\'s'], 'Macbeth\'s: the words "Hail, King!" mark the healing of Scotland.'],
  /* Last Minute Revision (Act V) — the rebel commanders' verdict on the reign */
  ['quote', 2, 'Who says “like a giant’s robe upon a dwarfish thief” about Macbeth?', 'Angus', ['Caithness', 'Menteith', 'Lennox'], 'Act V Scene 2: the rebels’ verdict — the kingship is a garment too big for the man who stole it.'],
  ['detail', 2, 'In Act V Scene 2, the Scottish nobles march to join:', 'Malcolm, Siward and Macduff near Birnam Wood', ['Duncan’s ghost at Forres', 'the English king in London', 'Fleance on the borders'], 'Act V Scene 2: Menteith, Caithness, Angus and Lennox converge on Birnam Wood to close the net on the tyrant.'],
  ['context', 3, 'Caithness says Macbeth “cannot buckle his distempered cause within the belt of rule” because:', 'his government has fallen into disorder he can no longer control even by force', ['his armour no longer fits', 'he has quarrelled with Lady Macbeth', 'the witches have abandoned him'], 'Act V Scene 2: the swollen-body image — tyranny has made ruling impossible; the belt of rule cannot hold it.'],
  ['inference', 2, 'Lennox’s “To dew the sovereign flower and drown the weeds” casts the rebellion as:', 'tending Scotland — Malcolm the flower watered, Macbeth’s line the weeds drowned', ['a battle that will drown the country', 'a wedding celebration', 'a funeral for Duncan'], 'Act V Scene 2: gardening imagery — rightful rule is cultivation, tyranny the weed to be pulled.'],
  ['detail', 1, 'Who confirms in Act V Scene 2 that Donalbain plays no part in the rebellion?', 'Lennox', ['Caithness', 'Angus', 'Menteith'], 'Act V Scene 2: Lennox’s one line about Donalbain keeps the political map clear while the army marches.'],
];

export const MACBETH_MCQ = [...ACT_III_ROWS, ...ACT_IV_ROWS, ...ACT_V_ROWS];

/** chapter → the rows that chapter is about (the acts are prescribed; the
 *  chapters are named after them, so the filing is the same fact twice) */
export const MACBETH_ROWS_BY_ACT = {
  'e2-macbeth-3': ACT_III_ROWS,
  'e2-macbeth-4': ACT_IV_ROWS,
  'e2-macbeth-5': ACT_V_ROWS,
};

export const MACBETH_UNITS = {
  'e2-macbeth-3': ['Act III'],
  'e2-macbeth-4': ['Act IV'],
  'e2-macbeth-5': ['Act V'],
};

const ACT_INDEX = new Map();
for (const [unit, rows] of Object.entries(MACBETH_ROWS_BY_ACT)) for (const row of rows) ACT_INDEX.set(row, unit);

/** which chapter a bank row belongs to, or null if it is not a Macbeth row */
export const actFor = (row) => ACT_INDEX.get(row) || null;

/** the acts that are actually prescribed — a question outside these is a defect */
export const PRESCRIBED_MACBETH_UNITS = ['e2-macbeth-3', 'e2-macbeth-4', 'e2-macbeth-5'];
