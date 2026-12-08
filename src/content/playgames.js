/* Fill the gap: a word to take out of a bank line (the word must be in the quotation). */
const GAPLINES=[
{qid:"q04",word:"oyster"},{qid:"q07",word:"coal"},{qid:"q11",word:"surplus"},{qid:"q12",word:"cheap"},{qid:"q15",word:"forged"},
{qid:"q16",word:"business"},{qid:"q22",word:"solitary"},{qid:"q31",word:"golden"},{qid:"q32",word:"Gain"},{qid:"q35",word:"Plenty’s"},
{qid:"q38",word:"ribbons"},{qid:"q40",word:"Eked"},{qid:"q44",word:"crutch"},{qid:"q47",word:"brightness"},{qid:"q50",word:"Want"},
{qid:"q54",word:"shrouded"},{qid:"q59",word:"unwept"},{qid:"q61",word:"merciless"},{qid:"q66",word:"courses"},{qid:"q68",word:"honour"},
{qid:"q70",word:"feather"},{qid:"q74",word:"let"},{qid:"q76",word:"coal-scuttle"},{qid:"q77",word:"second"}];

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
