/* The signpost on Games and on Write: what a pupil says about themselves, and two or three places that help. [route, name, why it helps].
   A route that is not open yet (First reading, or a timed task that is off) is left out by the engine. */
const SIGNPOST={
games:{ask:"What do you want to get better at?",arms:[
{id:"who",t:"Who says what",go:[["games.who","Who said it?","Eight lines, four faces for each."],["games.buff","Blind man’s buff","The line comes back one word at a time."],["games.alphabet","I love my love with an A","Words for characters, each with its proof."]]},
{id:"lines",t:"Remembering lines",go:[["games.heart","Learn it by heart","Snow covers the words, a few at a time."],["games.gap","Fill the gap","Easier, if whole lines feel too long."],["games.prompt","First letters","Try this when you nearly know them."]]},
{id:"order",t:"The order of the story",go:[["games.order","Order the story","Nine pictures of Scrooge’s life to put in line."],["games.how","How, When and Where","Place one line in its stave and its moment."],["games.dark","Slides in the dark","Write what you remember, and each moment lights up."]]},
{id:"long",t:"Dickens’s long sentences",go:[["games.untangle","Untangle a sentence","Find who does what, one piece at a time."],["games.elbow","At your elbow","Hear where the narrator is standing."]]},
{id:"explain",t:"Explaining a line",go:[["games.ladder","Climb the ladder","See what a deeper sentence does that a plain one does not."],["games.pick","Pick the evidence","Choose the lines that answer a question."],["games.grade","Guess the grade","Be the examiner for a few minutes."]]},
{id:"world",t:"Life in 1843",go:[["games.fifteen","Fifteen shillings a week","Feed the Cratchits on Bob’s wage."],["context","The world of 1843","Fifteen short cards, each beside a line it explains."]]},
{id:"fun",t:"Nothing. I want some fun",go:[["games.yesno","Yes and No","Fred is thinking of something. A new one every day."],["games.forfeits","Forfeits","One-minute dares from a hat."],["games.quiz","Which character are you?","Eight small questions."]]}]},
write:{ask:"Where do you get stuck?",arms:[
{id:"start",t:"I can’t start",go:[["write.open","First sentences","Three ways to begin, and what each one leads to."],["write.thesis","Thesis builder","Put together one sentence that answers the question."]]},
{id:"retell",t:"I retell the story",go:[["write.upgrade","Sentence upgrade","Turn what happens into what it shows."],["write.slips","A paragraph in slips","See the job that each sentence does."]]},
{id:"extract",t:"I never leave the extract",go:[["write.leap","Out of the extract","Find the next moment, and the words that join the two."],["extract","Extract to essay","The Connect step shows where else each extract leads."]]},
{id:"list",t:"My essay is a list",go:[["write.carry","Carry it on","Choose how each paragraph begins, and light a street as you go."],["essays","Whole essays","Read only the first sentence of each paragraph."]]},
{id:"method",t:"I only name the method",go:[["glossary","A method at work","Watch what each method does before you name it."],["write.fade","Lose the frame","One line about a method, with less help each time."]]},
{id:"context",t:"My context doesn’t fit",go:[["write.context","Fold in the context","One fact used three ways. Which one belongs?"],["context","The world of 1843","Each card shows the same line with the fact and without it."]]},
{id:"sides",t:"I only see one side",go:[["write.ledger","Strike a balance","Six quotations, for or against. Then you decide."],["games.wind","Against the wind","Most of the lines agree. Find the one that does not."],["write.plan","Essay planner","Leaves a space for the other reading."]]},
{id:"time",t:"I run out of time",go:[["clock","Exam clock","When to move on, from your own start time."],["write.timed","50-minute practice","Plan, write and check against the clock."]]},
{id:"good",t:"I can’t tell if it’s good",go:[["write.check","AO check","Paste a paragraph and see what it does so far."],["models","Model answers","The same question answered at four grades."]]}]}};
