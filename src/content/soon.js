/* Test soon. Quotations in “ ” must be in the novella. five: quote ids to keep. */
const SOON={
intro:"You do not need to read everything. Choose how long you have, and do one job at a time. Each job rings a bell.",
/* the four routes (#soon.<id>.<job>). k: what the page puts in front of the pupil (soon-planner.js, SN); m: minutes, as advice; n: how many */
plans:[
{id:"ten",title:"Ten minutes",tag:"At the bus stop",steps:[
{k:"six",m:2,t:"Tell the story",say:"Six sentences, one for each part. Read the start, say the rest yourself, then look."},
{k:"ask",m:3,n:5,t:"Five quick questions",say:"Say the answer before you look. Be honest about the ones you missed."},
{k:"five",m:3,n:3,t:"Three lines worth knowing",say:"Say what each line shows about Scrooge or the poor. Then compare."},
{k:"pq",m:2,t:"One question, one sentence",say:"This is a real past question. Answer it in one sentence, out loud or in the box."}]},
{id:"thirty",title:"Thirty minutes",tag:"A proper session",steps:[
{k:"six",m:3,t:"Tell the story",say:"Six sentences. Read the start, say the rest yourself, then look."},
{k:"ask",m:4,n:8,t:"Eight quick questions",say:"Say the answer before you look. Be honest about the ones you missed."},
{k:"look",m:6,n:2,t:"Two lines, looked at closely",say:"Three questions about each line. Answer all three before you compare."},
{k:"plan",m:5,t:"Plan one question",say:"Your answer first. Then the extract, and two moments from other staves."},
{k:"write",m:10,t:"Write one paragraph",say:"Use one part of your plan. Do not stop to tidy it."},
{k:"model",m:2,t:"Compare it with a model",say:"Find one thing the model does that yours does not. Add it to yours."}]},
{id:"night",title:"The night before",tag:"Twenty minutes, then bed",steps:[
{k:"six",m:3,t:"Tell the story",say:"Say each part from its first words. Add what Scrooge is like at the end of it."},
{k:"who",m:5,n:6,t:"Six lines",say:"Who says it, and in which stave? Then say what it shows."},
{k:"plan",m:5,t:"Plan one question",say:"In five minutes: your answer, the extract, and two moments from elsewhere."},
{k:"plan",m:5,t:"Plan a different one",say:"Use different moments this time, so that you have more than one to call on."},
{k:"check",m:2,t:"What you can already do",say:"Tick what is true. Leave the rest alone tonight."}]},
{id:"morning",title:"The morning of",tag:"Seven calm minutes",steps:[
{k:"six",m:2,t:"Tell the story once",say:"Quietly, from the first words. If a part has gone, look at it and move on."},
{k:"five",m:3,n:3,t:"Three lines",say:"Choose the word you would write about in each."},
{k:"calm",m:2,t:"What you will do first",say:"This is the order for the first two minutes of Section B."}]}],
/* the big question the organiser opens on (12 Dec 2026) */
bigQ:"Will Scrooge stay “solitary as an oyster”, or learn to “honour Christmas in my heart”?",
sixSentences:[
"It is Christmas Eve. Ebenezer Scrooge, a miser, turns away his nephew Fred, two charity collectors and a carol singer. He grudges his clerk, Bob Cratchit, a day off.",
"That night he sees the ghost of Marley, his old partner, in a chain he made in life. Marley warns him to change, and says that three Spirits will come.",
"The Ghost of Christmas Past shows Scrooge his lonely childhood, his kind sister Fan and his generous old master Fezziwig. Then he sees Belle, who left him because he loved money more.",
"The Ghost of Christmas Present shows him how other people keep Christmas, above all the Cratchits and their sick son, Tiny Tim. Last come two starving children called Ignorance and Want.",
"The Ghost of Christmas Yet to Come shows him a death that nobody mourns, and thieves selling the dead man’s things. The Cratchits are grieving for Tim. Last, Scrooge sees his own grave.",
"Scrooge wakes on Christmas morning a changed man. He sends the Cratchits a turkey, gives to the poor and goes to Fred’s dinner. He raises Bob’s pay, and is like a second father to Tim."],
doNow:[
{q:"How long has Marley been dead?",a:"Seven years, to the night."},
{q:"How much does Bob earn?",a:"Fifteen shillings a week."},
{q:"What does Scrooge suggest the poor should do instead of receiving charity?",a:"Go to the prisons and the Union workhouses, or die and “decrease the surplus population.”"},
{q:"What is Marley’s chain made of?",a:"Cash-boxes, keys, padlocks, ledgers, deeds and heavy purses wrought in steel."},
{q:"Who comes to fetch young Scrooge from school?",a:"His little sister Fan. She later has one child: Fred."},
{q:"Why does Belle release Scrooge?",a:"Another idol has displaced her: money. “A golden one.”"},
{q:"What does the Ghost of Christmas Present see in Tim’s future?",a:"“a crutch without an owner, carefully preserved”, unless the future is altered."},
{q:"Who are Ignorance and Want?",a:"Two wretched children hidden under the Spirit’s robe: Man’s children."},
{q:"Who sells the dead man’s things, and to whom?",a:"The charwoman, Mrs Dilber and the undertaker’s man, to Old Joe."},
{q:"What does Scrooge ask the last Spirit at the grave?",a:"Whether these are shadows of things that Will be, or May be only."},
{q:"What does Scrooge buy on Christmas morning?",a:"The prize turkey, twice the size of Tiny Tim, sent anonymously to Bob."},
{q:"What does Scrooge tell Bob to buy?",a:"Another coal-scuttle, before he dots another i."}],
recall:[
{id:"r1",prompt:"Say a line from each stave and what it shows.",answer:"Stave 1 “solitary as an oyster” (isolation). Stave 2 “A golden one.” (greed replaces love). Stave 3 “This boy is Ignorance. This girl is Want.” (social responsibility). Stave 4 “unwatched, unwept, uncared for” (a lonely death). Stave 5 “I am as light as a feather” (joy in change)."},
{id:"r2",prompt:"Give three methods and an example of each.",answer:"Simile (“solitary as an oyster”). Allegory (Ignorance and Want). Cyclical structure (the office in Stave 1 and Stave 5)."},
{id:"r3",prompt:"Give three contexts that change how you read a line.",answer:"The 1834 Poor Law and workhouses for “Are there no workhouses?”; Malthus and population for “surplus population”; child labour and ragged schools for Ignorance and Want."}],
five:["q04","q11","q16","q50","q75"],
checklist:["I can tell the story in six sentences.","I can say what each Spirit shows Scrooge.","I know five lines by heart and what each shows.","I can link an extract to two other staves.","I can name three contexts and the line each one changes.","I have planned at least two past questions."],
panic:["Breathe out slowly, then read the question twice.","Read the extract’s introduction: where are we in the book?","Circle the focus word in the question. Every paragraph answers it.","Find one detail in the extract and say what it suggests.","Then go to one moment before and one after. That is an answer."]};
