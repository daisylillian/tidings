/* THEME_LINKS: how any two themes meet (the wreath on Themes). Key: the two theme letters, in the order R P G K I T C F.
   Each is [bank id, how they are joined there], in one or two plain sentences that a pupil could turn into a paragraph.
   SMALL_PARTS: people who are in the book for a page or two (Characters). id: the portrait; m: the moment; who; job: what Dickens uses them for;
   q: their line, or a line about them, word for word; out: what the novella would lose without them; use: one way to use them in an essay. */
const THEME_LINKS={
RP:["q10","Scrooge pays for prisons and workhouses, and thinks that his duty ends there. Dickens makes poverty a question about who is responsible for it."],
RG:["q15","Greed has made Marley forget his duty to other people. The chain is made of what he looked after instead."],
RK:["q75","Being sorry for Bob is kind. Paying him more is what Scrooge owes him, and Dickens wants the reader to see both."],
RI:["q16","Scrooge keeps to himself and says that the poor are “not my business”. Marley’s answer is that nobody is allowed to be that alone."],
RT:["q73","He calls his gift “back-payments”. He has changed because he now thinks he owed it all along."],
RC:["q09","Fred says that Christmas is when people remember that they are all travelling the same way. If they are, they owe each other something."],
RF:["q77","Tim is not Scrooge’s son. By calling him a “second father”, Dickens makes looking after other people’s children part of being responsible."],
PG:["q07","Bob is cold because Scrooge will not part with coal. One man’s greed is another man’s poverty, and they are in the same office."],
PK:["q48","The Spirit finds that poor people can be rich in kindness. Scrooge has the money, and nobody is glad to see him."],
PI:["q39","Scrooge knows what he pays Bob, and he knows that Bob has a wife and family. He has never thought about the two together. A Spirit has to take him to the house."],
PT:["q76","What the new Scrooge does for a poor man is practical. He raises Bob’s pay, and then he tells him to buy coal."],
PC:["q46","The Cratchits have very little, and they spend it on being together. Mrs Cratchit reminds us that the man who pays for the feast has made it a small one."],
PF:["q44","The crutch belongs to a poor child whom a family loves. Dickens lets us see what poverty could take away from them."],
GK:["q31","Belle loved Scrooge, and he chose something golden. Greed does not only make him mean to strangers. It pushes out the kindness in his own life."],
GI:["q12","Scrooge saves money by sitting in the dark on his own. His greed and his loneliness have become the same habit."],
GT:["q14","Marley’s ghost is hung with cash-boxes. If greed is something that you put on link by link, you can also stop."],
GC:["q08","Fred has never made any money out of Christmas, and he says that it has done him good. It is a day that Scrooge’s sums cannot explain."],
GF:["q32","Scrooge could have had a home with Belle. When he sees her daughter he understands what the money has cost him."],
KI:["q74","Scrooge has to ask to be let in, and Fred has to open the door. It takes kindness on one side and courage on the other to end his loneliness."],
KT:["q25","The first sign of change is a small one. He remembers a boy at his door, and wishes that he had been kind."],
KC:["q35","The Spirit’s torch sprinkles kindness on poor people’s dinners. Christmas is the time when people notice who needs it most."],
KF:["q27","Fan was kind to Scrooge, and Fred is her son. Every year that Fred invites him, a little of her kindness is still going."],
IT:["q59","He sees a man who has died with nobody beside him. Being alone has always suited him, and now it frightens him enough to change."],
IC:["q47","Two men in a lighthouse shake hands across a table. If Christmas can reach them, nobody is too far away for it."],
IF:["q22","The boy is alone because his family has not sent for him. Dickens lets us be sorry for Scrooge before he asks us to forgive him."],
TC:["q68","He does not promise to enjoy one day. He promises to be that person “all the year”, so Christmas becomes a way of living."],
TF:["q71","Scrooge starts his life again as if he had just been born. Then he goes and finds the family that he has been refusing."],
CF:["q42","It is a child who gives the blessing, at a family table, and he means everybody. Dickens ends the book by saying it again."]
};
const SMALL_PARTS=[
{id:"dick",name:"Dick Wilkins",m:"2.4",who:"The other apprentice at Fezziwig’s warehouse",job:"He shows us that Scrooge once had a friend. They slept under the same counter and worked for the same kind master.",
 q:"He was very much attached to me, was Dick.",out:"We would see Scrooge happy at the ball, but not that somebody of his own age had been fond of him. His loneliness would look as if it had always been there.",use:"Use him to argue that Scrooge was not born cold. He lost people one at a time."},
{id:"husband",name:"Belle’s husband",m:"2.6",who:"The father of a noisy, happy family",job:"He has the life that Scrooge turned down. He comes home with his arms full of presents on the night that Marley is dying.",
 q:"I saw an old friend of yours this afternoon.",out:"We would know that Scrooge lost Belle. We would not see what he lost with her.",use:"Use him for a contrast. On one evening Dickens shows us a crowded house and a man alone in an office."},
{id:"martha",name:"Martha Cratchit",m:"3.3",who:"Bob’s eldest daughter, who works for a milliner",job:"She has a job as well, and it keeps her until Christmas morning. She hides from her father as a joke, and cannot bear to do it for long.",
 q:"We’d a deal of work to finish up last night",out:"Bob would seem to have one hard employer in a city of kind ones. Martha’s hours tell us that there are plenty of people like Scrooge.",use:"Use her to show that Dickens is writing about how people are employed, and not only about one mean man."},
{id:"niece",name:"Fred’s wife",m:"3.5",who:"Scrooge’s niece by marriage",job:"She says what the reader may be thinking: why does Fred bother? In Stave 5 it is her house that Scrooge asks to come into.",
 q:"I have no patience with him",out:"Fred’s patience would look easy. She shows that a sensible, happy person might give Scrooge up.",use:"Use her to show how generous Fred is, and how much Scrooge is being forgiven."},
{id:"businessman",name:"The man with the large chin",m:"4.2",who:"One of the businessmen who talk about the funeral",job:"He is not cruel. He laughs and yawns and does not care, which is how Scrooge has behaved to everybody else.",
 q:"I don’t know much about it, either way. I only know he’s dead.",out:"Scrooge would lose the first clue. These are men whose good opinion he wanted, and his death is something to chat about before lunch.",use:"Use him to show that money did not buy Scrooge any respect, even from people who have it."},
{id:"charwoman",name:"The charwoman",m:"4.3",who:"She cleaned for the dead man, and sells his bed-curtains",job:"She turns Scrooge’s own rule against him. He believed that everyone should look after themselves, and she does.",
 q:"Every person has a right to take care of themselves. He always did.",out:"We would miss the grim joke. The person who robs him is the only one who quotes him.",use:"Use her to argue that selfishness spreads. Nobody stays with a man who never stayed with anybody."},
{id:"caroline",name:"Caroline and her husband",m:"4.5",who:"A young couple who owe Scrooge money",job:"Scrooge asks to see someone who feels something about the death. They do, and it is relief.",
 q:"We may sleep to-night with light hearts, Caroline!",out:"Debt would only be a word in a ledger. They let us see it in somebody’s sitting-room, with the children listening.",use:"Use them to show that Dickens judges Scrooge gently. They are good people, and even they are glad."},
{id:"boy",name:"The boy in Sunday clothes",m:"5.2",who:"He is under the window on Christmas morning, and fetches the turkey",job:"He is the first person to meet the new Scrooge. A minute ago he was a stranger, and now he is “An intelligent boy!”",
 q:"What, the one as big as me?",out:"Nobody would be there to see the change. Scrooge would be laughing in a room by himself.",use:"Set him beside the carol singer in Stave 1. One boy is frightened away from Scrooge’s door, and the other is trusted with an errand and paid well for it."}
];
