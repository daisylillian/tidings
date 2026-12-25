/* Arguing with the evidence: WEIGH (Weigh the evidence), CLINIC (Interpretation clinic), RIVALS (rival readings).
   Quotations in « » or “ ” must be in the novella or the bank; ids must exist. Readings are labelled as readings.
   WEIGH: a claim that says too much; three lines (qids), two that fit it and one that argues against it (lines[against],
   shown shuffled, so why never names a position); why; a fairer claim. */
const WEIGH=[
{id:"w01",claim:"Scrooge only changes because he is frightened.",lines:["q55","q65","q25"],against:2,
why:"Long before the grave, in Stave 2, he says «I should like to have given him something». Pity comes before fear.",
fairer:"Fear in Stave 4 speeds Scrooge’s change, but the change begins earlier, with pity and regret."},
{id:"w02",claim:"Fred is too soft to matter in the novella.",lines:["q08","q74","q09"],against:2,
why:"Fred’s «fellow-passengers to the grave» is one of the strongest arguments in the book, and he makes it to Scrooge’s face.",
fairer:"Fred is gentle, but he states the novella’s values plainly and never stops offering them to his uncle."},
{id:"w03",claim:"The Cratchits are simply happy, so poverty does not hurt them.",lines:["q42","q41","q44"],against:2,
why:"The vision of «a crutch without an owner, carefully preserved» shows what poverty can cost them, however cheerful the dinner.",
fairer:"The Cratchits’ joy is real, and Dickens uses it to make the threat to Tim harder to bear."},
{id:"w04",claim:"Marley is only a frightening ghost.",lines:["q14","q15","q16"],against:2,
why:"His cry «Mankind was my business.» is a lesson about what he should have done. He comes to help Scrooge as well as to scare him.",
fairer:"Marley frightens Scrooge in order to warn him: his horror is the price of a message he wants Scrooge to hear."},
{id:"w05",claim:"Scrooge has always been greedy.",lines:["q03","q32","q22"],against:2,
why:"Stave 2 shows «A solitary child, neglected by his friends». He was lonely before he was greedy, and Belle says that he has changed.",
fairer:"Scrooge’s greed grew over time. Dickens links it to a lonely childhood and to a fear of being poor."}];

/* CLINIC: a weak sentence, a repair with an exact quotation, and why the repair is better */
const CLINIC=[
{id:"c01",bad:"Scrooge is a horrible person who hates everyone.",
fix:"Dickens presents Scrooge as cut off from others: the simile «solitary as an oyster» suggests a hard shell, and perhaps something worth finding inside it.",
why:"The repair names Dickens as the maker, quotes exactly, and reads the image instead of just judging the character."},
{id:"c02",bad:"Tiny Tim is there to make us sad.",
fix:"Dickens may use Tim to make the cost of poverty personal: «a crutch without an owner, carefully preserved» shows a death that money could prevent.",
why:"The repair gives a purpose (making poverty personal), adds a tentative word (may) and links feeling to Dickens’s argument."},
{id:"c03",bad:"The ghosts teach Scrooge a lesson and he changes.",
fix:"Each Spirit teaches a different lesson: the Ghost of Christmas Past brings back feeling, so Scrooge cries «Poor boy!», and the Ghost of Christmas Present shows him the poor he refused.",
why:"The repair is precise about which Spirit does what, and quotes a moment of change instead of summarising the plot."},
{id:"c04",bad:"In Victorian times poor people had a hard life, and Dickens wanted to change that.",
fix:"When Scrooge asks «Are there no workhouses?», Dickens points at the 1834 Poor Law, whose workhouses were made harsh on purpose, so Scrooge’s question sounds as cruel to us as it was meant to.",
why:"The repair ties context (AO3) to a line, so the history changes how we read the words instead of sitting beside them."}];

/* RIVALS: a question, two labelled readings, and lines that support a, b or both */
const RIVALS=[
{id:"rv1",q:"Is Scrooge’s change believable?",
a:{label:"One reading: a sudden conversion",text:"Scrooge changes in a single night, as in a fable: Dickens wants a clear before and after, so readers see that anyone can change at once."},
b:{label:"Another reading: a gradual change",text:"The change is spread over four staves. He pities the boy, regrets the singer, asks after Tim and only then sees his grave."},
ev:[{qid:"q67",side:"a",note:"A short, absolute declaration sounds like a sudden conversion."},
{qid:"q25",side:"b",note:"In Stave 2 he already wishes he had given something."},
{qid:"q62",side:"b",note:"He asks for tenderness before he knows the dead man is himself."},
{qid:"q70",side:"both",note:"The joy is sudden, but it is the joy of a weight lifted after a long night."}]},
{id:"rv2",q:"Is A Christmas Carol a religious book or a social one?",
a:{label:"One reading: a Christian story",text:"Marley’s Star of Bethlehem, Tim’s blessing and Scrooge’s repentance make it a story of sin, judgement and salvation."},
b:{label:"Another reading: a social protest",text:"The prisons, workhouses, Ignorance and Want, and Bob’s fifteen shillings make it an argument about how society treats the poor."},
ev:[{qid:"q17",side:"a",note:"The allusion to the Wise Men places Christmas in a poor stable."},
{qid:"q50",side:"b",note:"The children are named after social problems."},
{qid:"q42",side:"both",note:"A blessing from the poorest child in the book."},
{qid:"q11",side:"b",note:"The language of economics is the target."}]},
{id:"rv3",q:"Is the ending too neat?",
a:{label:"One reading: a happy ending that solves things",text:"Scrooge pays, raises, feasts and becomes a second father: the problems in sight are put right."},
b:{label:"Another reading: an ending that sets a task",text:"One man’s change cannot reach every Ignorance and Want. The ending asks readers to keep Christmas too."},
ev:[{qid:"q75",side:"a",note:"Practical help for Bob’s family."},
{qid:"q51",side:"b",note:"«unless» leaves the warning hanging over society."},
{qid:"q79",side:"both",note:"Scrooge keeps Christmas well; the question is whether we will."}]}];
