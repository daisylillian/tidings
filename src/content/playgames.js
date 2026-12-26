/* Fill the gap: a word to take out of a bank line (the word must be in the quotation), three words that would also make sense there
   (near), and what Dickens's own word does that they would not (why). */
const GAPLINES=[
{qid:"q03",word:"covetous",near:["jealous", "careful", "grumpy"],why:"Covetous means greedy for what belongs to other people. After five words about gripping, it says what the hands are gripping for."},
{qid:"q04",word:"oyster",near:["island", "owl", "icicle"],why:"An oyster shuts itself in. The word suggests that Scrooge has closed himself, and that something might still be inside."},
{qid:"q05",word:"cold",near:["anger", "winter", "darkness"],why:"The cold is within him. Dickens puts the weather inside Scrooge, so no fire can warm him."},
{qid:"q06",word:"stopped",near:["greeted", "robbed", "noticed"],why:"To stop someone in the street is the smallest kind of friendliness, and nobody offers Scrooge even that."},
{qid:"q07",word:"coal",near:["candle", "match", "ember"],why:"One coal can be counted. The word makes Bob’s cold something that Scrooge measures out."},
{qid:"q08",word:"forgiving",near:["cheerful", "festive", "peaceful"],why:"Forgiving matters later. Fred has a good deal to forgive Scrooge, and he does it in Stave 5."},
{qid:"q09",word:"fellow-passengers",near:["strangers", "neighbours", "travellers"],why:"Passengers share one journey and one end. The word makes rich and poor equal."},
{qid:"q11",word:"surplus",near:["poorest", "idle", "hungry"],why:"Surplus is a word for goods left over. It turns people into stock in a warehouse."},
{qid:"q12",word:"cheap",near:["pleasant", "restful", "safe"],why:"Scrooge likes the dark because it costs nothing. One word shows how he values everything."},
{qid:"q14",word:"heavy",near:["empty", "golden", "broken"],why:"The purses that once made Marley powerful now weigh him down."},
{qid:"q15",word:"forged",near:["bought", "carried", "earned"],why:"To forge is to make with hammer and fire. Marley made the chain himself, link by link."},
{qid:"q16",word:"business",near:["burden", "duty", "family"],why:"Marley takes Scrooge’s favourite word and gives it a new meaning: people were the work he should have done."},
{qid:"q17",word:"poor",near:["holy", "distant", "simple"],why:"The star led to a poor home. Marley could have been led to one too."},
{qid:"q19",word:"clear",near:["cold", "golden", "sudden"],why:"Clear light lets you see. This Spirit makes Scrooge look at his past as it was."},
{qid:"q20",word:"worldly",near:["greedy", "careless", "foolish"],why:"Worldly hands care about money and position. The Spirit suggests that this is what puts the light of memory out."},
{qid:"q22",word:"solitary",near:["sickly", "clever", "sleeping"],why:"Solitary was the word for Scrooge in Stave 1 too: “solitary as an oyster”. The boy helps to explain the man."},
{qid:"q26",word:"kinder",near:["richer", "happier", "quieter"],why:"Fan’s news is that a hard father has changed. If he can, perhaps his son can."},
{qid:"q27",word:"heart",near:["family", "smile", "fortune"],why:"Scrooge’s sister had what he has lost. The Spirit says it to the man who has just turned her son away."},
{qid:"q29",word:"power",near:["money", "duty", "chance"],why:"Scrooge sees that an employer has power over people’s happiness, and he is an employer himself."},
{qid:"q31",word:"golden",near:["false", "wooden", "heathen"],why:"A golden idol is worshipped for its price. Belle says that money has taken her place."},
{qid:"q32",word:"Gain",near:["Greed", "Pride", "Fear"],why:"With its capital letter, Gain sounds like a person or a god. It has taken hold of him."},
{qid:"q35",word:"Plenty’s",near:["Triton’s", "Winter’s", "Mercy’s"],why:"The horn of Plenty is always full. The Spirit’s light comes with enough for everybody."},
{qid:"q36",word:"rust",near:["time", "age", "moss"],why:"The empty sheath is rusty. There has been peace for so long that nobody has needed a sword."},
{qid:"q38",word:"brave",near:["bright", "smart", "pretty"],why:"Brave could mean showy when Dickens was writing. A reader now hears courage in it as well, and both suit Mrs Cratchit."},
{qid:"q40",word:"Eked",near:["Set", "Filled", "Spread"],why:"To eke out is to make a little go a long way. The verb shows the care behind the feast."},
{qid:"q41",word:"golden",near:["silver", "crystal", "royal"],why:"The Cratchits share two tumblers and a cup without a handle. Gold is what Scrooge loves, and they are happy without it."},
{qid:"q44",word:"crutch",near:["cradle", "chair", "coat"],why:"The small object stands for the child. We see the crutch without him, and we understand."},
{qid:"q47",word:"brightness",near:["darkness", "lightning", "moonlight"],why:"Even two men in a lighthouse make a little light for others. Light and kindness go together all through the book."},
{qid:"q49",word:"wolfish",near:["wicked", "wild", "ghostly"],why:"Hunger has made the children like animals. The word is frightening, and the blame is not theirs."},
{qid:"q50",word:"Want",near:["Greed", "Crime", "Hunger"],why:"Want means going without what you need. Dickens makes it a girl who can look back at us."},
{qid:"q51",word:"erased",near:["believed", "copied", "finished"],why:"What is written can still be rubbed out. The warning leaves room for change."},
{qid:"q53",word:"gravely",near:["swiftly", "kindly", "proudly"],why:"Gravely means seriously, and it has a grave inside it. The visit will end at one."},
{qid:"q54",word:"shrouded",near:["dressed", "hidden", "folded"],why:"A shroud is the cloth a body is buried in. The word hints at what this Spirit has come to show."},
{qid:"q57",word:"cheap",near:["quiet", "early", "grand"],why:"Scrooge liked darkness because it was cheap. Now the word is used about his own funeral."},
{qid:"q59",word:"unwept",near:["unburied", "unknown", "unpaid"],why:"Three words beginning with ‘un’ count what is missing. Nobody cries for this man."},
{qid:"q61",word:"merciless",near:["careful", "wealthy", "patient"],why:"The word is used about a man who has just died. The couple had asked him for a week more to pay."},
{qid:"q66",word:"courses",near:["staves", "roads", "habits"],why:"A course is the path a life is following. Leave the path, and the end changes."},
{qid:"q68",word:"honour",near:["remember", "celebrate", "enjoy"],why:"To honour something is to act by it. Scrooge promises more than a happy day."},
{qid:"q70",word:"feather",near:["snowflake", "child", "bird"],why:"Marley warned him of a chain as heavy and as long as his own. Now he weighs nothing."},
{qid:"q74",word:"let",near:["ask", "bring", "invite"],why:"He asks permission. The man who shut everyone out now stands at a door and waits."},
{qid:"q75",word:"struggling",near:["charming", "hungry", "growing"],why:"Struggling shows that he has noticed how hard the family works to get by. In Stave 1 he spoke of idle people."},
{qid:"q76",word:"coal-scuttle",near:["inkwell", "candle", "overcoat"],why:"In Stave 1 Scrooge kept the coal-box in his own room. Now he sends Bob to buy a scuttle of his own."},
{qid:"q77",word:"second",near:["better", "richer", "kinder"],why:"Tiny Tim has a father already. Second says that Scrooge joins the family and does not take Bob’s place."},
{qid:"q78",word:"laughed",near:["ached", "melted", "sang"],why:"People laughed at the change in him, and he let them. The laughter that matters is inside."}
];

/* Which character are you? (games.quiz): for fun, not a test. people are the possible results; w weights an answer
   towards them; never is someone who is never a result, with joke shown when a pupil leans that way. */
const WHOAMI={
intro:"Eight small questions. No right answers, and no marks. The point is to think about what each character would do.",
people:["scrooge","fred","bob","mrsc","fezziwig","belle"],
never:"future",
questions:[
 {q:"Someone you barely know invites you to their party. What do you say?",a:[
  {t:"No thank you. I have things to do.",w:{scrooge:2,belle:1}},
  {t:"Yes, and I will bring something.",w:{fred:2,fezziwig:1}},
  {t:"Yes, if I can get away early enough.",w:{bob:2,mrsc:1}},
  {t:"I say nothing and just turn up.",w:{future:2}}]},
 {q:"A friend owes you money and is struggling. What do you do?",a:[
  {t:"Remind them. A debt is a debt.",w:{scrooge:2}},
  {t:"Tell them to forget it.",w:{fezziwig:2,fred:1}},
  {t:"Wait. I know what it is like.",w:{bob:2,mrsc:1}},
  {t:"Tell them honestly that it has changed things between us.",w:{belle:2}}]},
 {q:"Someone is rude about a person you love. What is your first thought?",a:[
  {t:"I would like to give them a piece of my mind.",w:{mrsc:2,fred:1}},
  {t:"I will defend them, but kindly.",w:{bob:2,fred:1}},
  {t:"They may have a point.",w:{scrooge:2,belle:1}},
  {t:"I stay silent and look at them.",w:{future:2}}]},
 {q:"What makes a good evening?",a:[
  {t:"A fire, a meal and everyone together.",w:{mrsc:2,bob:1}},
  {t:"Music, dancing and too many people.",w:{fezziwig:2,fred:1}},
  {t:"Games, and laughing at my own jokes.",w:{fred:2}},
  {t:"Quiet, and the accounts in order.",w:{scrooge:2}}]},
 {q:"You have been treated unfairly at work. What do you do?",a:[
  {t:"Keep my head down. It is not worth the trouble.",w:{bob:2}},
  {t:"Make sure it never happens to anyone I am in charge of.",w:{fezziwig:2,fred:1}},
  {t:"Work harder, so nobody can do it to me again.",w:{scrooge:2,belle:1}},
  {t:"Say so at home, loudly.",w:{mrsc:2}}]},
 {q:"Someone you care about has changed. What do you do?",a:[
  {t:"Tell them, and let them go if I have to.",w:{belle:2}},
  {t:"Keep asking them round until they say yes.",w:{fred:2}},
  {t:"Hope they change back.",w:{bob:1,mrsc:1}},
  {t:"Change? I have not noticed.",w:{scrooge:2}}]},
 {q:"Which would you rather be called?",a:[
  {t:"Generous.",w:{fezziwig:2,fred:1}},
  {t:"Loyal.",w:{bob:2,mrsc:1}},
  {t:"Honest, even when it costs me.",w:{belle:2,mrsc:1}},
  {t:"Careful with money.",w:{scrooge:2}}]},
 {q:"It is Christmas morning. What do you do first?",a:[
  {t:"Look out of the window and shout to someone in the street.",w:{scrooge:2,fred:1}},
  {t:"Start the pudding.",w:{mrsc:2}},
  {t:"Carry my child to church on my shoulder.",w:{bob:2}},
  {t:"Point, silently, at something.",w:{future:2}}]}
],
results:{
 scrooge:{line:"You are careful, private and hard to fool. Scrooge is that, until the book shows him what his care has cost, and he chooses to change.",qid:"q67"},
 fred:{line:"You keep asking, and you keep laughing. Fred never gives up on his uncle, and in the end it is his door Scrooge knocks at.",qid:"q08"},
 bob:{line:"You are patient and loyal, sometimes too patient. Bob Cratchit forgives easily and loves his family without counting the cost.",qid:"q64"},
 mrsc:{line:"You say what everyone else is thinking. Mrs Cratchit will not toast Scrooge without saying what she thinks of him first.",qid:"q46"},
 fezziwig:{line:"You make a small thing feel like a great deal. Fezziwig shows that a master has the power to make people happy.",qid:"q28"},
 belle:{line:"You are honest when it hurts. Belle tells Scrooge the truth about what he loves now, and leaves.",qid:"q31"}},
joke:"The Ghost of Christmas Yet to Come does not take quizzes. It does not even speak. Nobody gets to be it, but you leaned its way: you let other people work out what you mean."
};
