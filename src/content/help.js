/* How to use (HELP, grouped by g in Hereafter’s order) and About (ABOUT). Quotations in “ ” must be in the novella. */
const HELP=[
{id:"what",g:"Start here",title:"What this guide is",body:[
"A revision guide to A Christmas Carol for AQA GCSE English Literature Paper 1, Section B. It is built around what the marks are given for: knowing the whole novella, reading an extract closely, choosing evidence and writing an argument.",
"The whole text is here, stave by stave, so you can always go back to the words themselves."]},
{id:"steps",g:"Start here",title:"Go step by step",go:"steps",body:[
"A calmer route through the novella for grades 4 and 5: five short steps from the story to a paragraph, in plain English, with sentence starters, Hear it and three ticks to keep each step. The stairs button in the bar opens it; press it again to return to the full guide."]},
{id:"search",g:"Start here",title:"Find anything",body:[
"Search (or the / key) finds any quotation, person, term, game or page in this guide, and it can cope with a spelling that is a letter or two out. Press Enter to open the top result."]},
{id:"trail",g:"Start here",title:"Retrace your steps",body:[
"The row at the top of each page, Your trail, lists the pages you have just opened. Tap one to go back to the same place on that page. It lasts until you close the tab."]},
{id:"start",g:"Start here",title:"Three first moves",body:[
"Not sure where to begin? Read a stave summary in The novella, then try Step by step, five short steps from the story to a paragraph, then play Review today in Games for five minutes."]},
{id:"keep",g:"Start here",title:"Keep a line, and save your work",body:[
"Tap Keep beside a quotation to save it to My notebook.",
"Print my revision page, in My notebook, puts the lines you kept, the questions you missed and your own sentences on one side of A4. Fold it down the middle to test yourself.",
"Your notebook lives in your browser, on this device, so it will not follow you to another phone or computer. To move it, use Save or move my work in Settings. The file is called tidings-my-work followed by the date, and you can load it on another device.",
"If you clear your browser data, your work goes too, so save a copy now and then."]},
{id:"closer",g:"Quotations",title:"Explode a quotation",body:[
"Tap Explode beside a quotation to take it apart with five lenses: Meaning, Imagery, Feeling, Writer’s aims and Link. Each lens has a question, a box for your note and a model note to compare with.",
"Choose how much help you want: Guided, Prompted, Icons or Alone. Help me read it gives the line in plain English, its key word and its method. Under the five lenses you will find Into writing (a sentence that uses the line), what the line helps prove, the lines before and after it, and the context that changes how it reads. At Stretch there are also two readings and a question to argue. Earlier and Later step through the lines in the order of the novella."]},
{id:"quotes",g:"Quotations",title:"About the quotations",body:[
"Every quotation in this guide is checked word for word against the text of the novella, so you can trust the wording. Editions vary a little in punctuation, so if your copy differs, use your copy’s wording in class.",
"If you cannot remember a line exactly in the exam, describe the moment accurately and explain it. Never invent a quotation."]},
{id:"readings",g:"Quotations",title:"Readings and facts",body:[
"When you see ‘One reading’ or ‘Another reading’, you are being shown an interpretation, not a fact. Good essays hold more than one reading when the book supports it, and say which is stronger.",
"Facts about the exam (what the objectives are worth, how many marks) come from AQA’s published information. Timings are advice, labelled as advice. Your grade comes from your marks on both papers together."]},
{id:"text",g:"The novella and its people",title:"Read the text",body:[
"Read the novella gives the whole text one moment at a time. Tap an underlined word or phrase for its meaning (or set Glosses to Margin), tap a marked line to explode it, and tap a paragraph number to make an extract of it.",
"Untangle a sentence, above the text, takes one of Dickens’s long sentences from the moment: find who does what, and see it in plain order and in everyday words.",
"First reading (in Settings) keeps later staves under wraps until you mark each one as read."]},
{id:"word",g:"The novella and its people",title:"Follow a word",go:"word",body:[
"Type any word and see every place Dickens uses it, stave by stave: each berry is one use. Set a second word beside it to compare the two, such as cold and warm. Fifteen words have a note about the pattern they make."]},
{id:"with",g:"The novella and its people",title:"Read with me",go:"with",body:[
"A moment in a few sentences at a time, in large type, with its hard words explained first. These are Dickens’s own words, with nothing left out. Read it to me says each card aloud, and your place is kept."]},
{id:"untangle",g:"The novella and its people",title:"Untangle a sentence",go:"games.untangle",body:[
"Tap who acts, then what they do, then what they do it to. The sentence comes back in plain order and in everyday words, with a note on how Dickens built it. You will also find these sentences beside the moment they belong to in the novella."]},
{id:"elbow",g:"The novella and its people",title:"At your elbow",go:"games.elbow",body:[
"Ten lines from the narrator. Say where he is standing: across the room, inside a character’s head, or right beside you. He walks there in the picture. Then choose what the line might do to a reader. The narrator is one of Dickens’s methods, so he is worth a sentence in an essay."]},
{id:"desk",g:"The novella and its people",title:"The reading desk",go:"games.desk",body:[
"Twelve lines, and a choice of voices for each. Press one and the reader in the picture acts it. Then see the words Dickens uses for ‘said’, what that voice may show, and how to say the line aloud. Writing about how a line is said is writing about the writer’s methods. Teachers have the same lines on a board called ‘How is it said?’."]},
{id:"eyes",g:"The novella and its people",title:"Another pair of eyes",go:"games.eyes",body:[
"Five moments told by somebody else in the room. Some of what they say is in the novella and some has been invented. Find the inventions, see the proof, then tell the moment through another character."]},
{id:"critics",g:"The novella and its people",title:"What readers have said",go:"critics",body:[
"Five real opinions of the book, from 1844 to 1940, each with a line that supports it and a line that argues back. You do not need critics in the exam. They are here to sharpen your own view."]},
{id:"recap",g:"The novella and its people",title:"The story in two minutes",go:"recap",body:[
"One stave at a time: its pictures with a sentence each, then six quick questions. The questions change every day."]},
{id:"trace",g:"The novella and its people",title:"Trace",body:[
"Trace lays out the whole book as one line of dots, one dot for each moment. Choose a character, a theme or a motif by its picture and its dots light up. Then walk the thread one moment at a time, with the buttons or the arrow keys. Each moment asks you to look back at the one before, which is how you find a change to write about. All at once shows the whole thread on one page."]},
{id:"lantern",g:"The novella and its people",title:"Magic lantern",go:"lantern",body:[
"The whole story in thirty-one drawn slides. Watch them with their captions, or choose Tell it yourself: you get the first words of a sentence and a few words to use, and the caption appears when you have had a go."]},
{id:"places",g:"The novella and its people",title:"The places",go:"places",body:[
"A drawn map of every setting, in the order Scrooge sees them. Each stop has its picture, one line from the novella, how Dickens makes the place feel cold or warm, and another place to set beside it. Use Back and Next place, or tap a number on the map.",
"Press Hear it for what you would hear in that place, with the words that make the sound. The sounds are made up from the words, so your own idea of them may be better."]},
{id:"fit",g:"The novella and its people",title:"A good fit",go:"games.fit",body:[
"Three words for a character, tried on like coats. One would fit anybody, one says more than the line can prove, and one fits. The words you have found are on each character’s page."]},
{id:"shut",g:"The novella and its people",title:"Eyes shut",go:"games.shut",body:[
"Listen to a place from the novella and say where you are. Afterwards you see the line that made the sound, and what it does. If you can’t play sound, or would rather not, choose Tell me the sound in words. A class can play it with their eyes really shut."]},
{id:"essays",g:"Revision and the exam",title:"Whole essays",go:"essays",body:[
"Three complete answers with notes on what each paragraph does and why it earns its marks. Two of them answer the same question, and Side by side sets them next to each other so you can see what the stronger one adds. The notes and suggested levels are this guide’s own, not AQA’s."]},
{id:"cards",g:"Revision and the exam",title:"Cards to print",go:"organiser.print",body:[
"In the Organiser. Choose the core lines, one stave or the lines you have kept, then print, cut and fold. You can leave the backs blank and write them yourself."]},
{id:"games",g:"Revision and the exam",title:"Games",body:[
"Not sure where to begin? Press an arm of the signpost at the top of Games, or the one in Write, and it shows two or three places that help.",
"Review today brings back what you got wrong, spaced out over days, which helps you remember it. Who said it?, Fill the gap, Order the story and True or false each take a few minutes. After each game there is one short writing task.",
"Fred’s party has games for two or more people: Yes and No, How, When and Where, Blind man’s buff and Topper’s forfeits. In Fifteen shillings a week you do Bob’s shopping for three weeks. The story as a carol and The Twelfth-cake are there for the season, and all year."]},
{id:"eight",g:"Revision and the exam",title:"Eight for the tree",go:"games.eight",body:[
"You cannot learn every quotation, so choose eight that work hard. Each past question is a candle on the tree. It half lights when one of your lines answers it, and burns when you have two from different staves. Then test your eight on a question."]},
{id:"argue",g:"Revision and the exam",title:"Questions to argue",go:"write.argue",body:[
"Hard questions with more than one good answer. There is one at the end of each stave, character and theme page at Stretch, and all of them are together in Write.",
"Move the candle to where you stand, open the two lines for each side if you need them, and write. When you have written a sentence, you can compare it with one good answer. That answer is a reading, and you may well beat it."]},
{id:"allyear",g:"Revision and the exam",title:"All the year",go:"allyear",body:[
"A house with a window for each month. Each one shows Scrooge keeping his promise through 1844, with what the novella really says, a question and one revision job. The scenes are made up, so do not write about them in the exam.",
"A window can be opened when its month comes. If you cannot wait, choose one that is still dark and press Look ahead."]},
{id:"carry",g:"Revision and the exam",title:"Carry it on",go:"write.carry",body:[
"An essay in five sentences for every past question. The opening and the first paragraph are given. You choose how the next two paragraphs begin and how the essay ends, so that each sentence grows out of the one before. Then you write five of your own."]},
{id:"pencil",g:"Revision and the exam",title:"Mark the extract",go:"pencil",body:[
"Watch a reader mark an exam extract, one pencil line at a time, and hear what each mark is for. Then press Your turn: tap the first and last word of a phrase to underline it, write a few words in the margin, and compare your marks with ours."]},
{id:"leap",g:"Revision and the exam",title:"Out of the extract",go:"write.leap",body:[
"The question asks about the extract and about the whole novella. Start from a line in an extract, choose the best place to go next, and see how one sentence joins the two."]},
{id:"dark",g:"Revision and the exam",title:"Slides in the dark",go:"games.dark",body:[
"Choose a stave and write anything you remember about it. Each moment you mention lights its slide. When you are stuck, ask for a nudge. At the end you see what you missed, and next time the page tells you how many you lit before. Trying to remember, before you look, is one of the best ways to make something stay."]},
{id:"return",g:"Revision and the exam",title:"Coming back",go:"home",body:[
"Little and often works better than one long evening. When you come back on another day, the title page shows you a picture from something you have read and asks what was happening. Try to answer before you press Check: the trying is what makes it stay. Mark each stave as you finish it, and look at the front door."]},
{id:"wind",g:"Revision and the exam",title:"Against the wind",go:"games.wind",body:[
"For every character, theme and motif there is something that most of the lines say, and one line that says otherwise. Try to think of it, then turn the wind and see. The last step is the one that counts: a single sentence with room for both. At Stretch you will also find it under each thread on Trace, and on the pages for characters and themes."]},
{id:"strokes",g:"Revision and the exam",title:"The twelve strokes",go:"games.strokes",body:[
"Twelve questions for the twelve strokes of midnight. The first few ask who and what. The middle ones ask what a word means and which method it is. The last ones ask why it matters. A right answer strikes the hour. A wrong one puts the clock back an hour, tells you why, and gives you a different question. You have three helps, and each works once: snuff out two answers, ask Fred for a clue, or ask for another question. A class can play it by holding up one, two, three or four fingers."]},
{id:"painter",g:"The novella and its people",title:"The careless painter",go:"games.painter",body:[
"Somebody has painted the lantern slides from memory and got one thing wrong on each. Tap what is wrong, or choose from a list. Then pick the line that proves it, and see why that small thing matters. It is good practice for the exam, where every point needs a detail to prove it."]},
{id:"heart",g:"Revision and the exam",title:"Learn it by heart",go:"games.heart",body:[
"One line, five times. Each time you say it, snow covers a few more of the words, until you are saying it from memory. Tap a covered word to brush it clear. A line you know comes back after a day, then after longer gaps, already half covered."]},
{id:"crier",g:"Finding your way, and comfort",title:"Read this page to me",go:"act.1",body:[
"Near the top of most pages there is a button with a bell on it. Press it, and the crier reads the page aloud. Each word lights up as he says it, so you can follow with your eyes. Pause him, send him back a paragraph, or slow him down. Tap any paragraph to hear that one. He leaves out closed sections and covered answers, so open what you want to hear. The voice comes from your own browser, and in Read he does the same with the novella."]},
{id:"moment",g:"Teaching with it",title:"A moment on the board",go:"classroom",body:[
"In Classroom, Freeze frame gives a group one second of the story to build with their bodies: a part for everybody, a question for whoever is tapped on the shoulder, and one thing to change. What comes next? puts a step of an essay on the board for a show of hands.",
"In Classroom, A moment gives you a slide, a starter that needs nothing but the room, and one question worth the time, for each of the thirty-one moments. The answer and the usual muddle stay covered. Switch on Teacher notes in Step by step and the same notes stand beside the text."]},
{id:"lesson",g:"Teaching with it",title:"A whole lesson",go:"lesson",body:[
"Six lessons of fifty minutes, one for each stave and one on answering a question. Each has six steps on the board, and the words to read aloud are there too. An adult who has never read the novella can teach from it: the plan begins with what they need to know.",
"The arrow keys, or a clicker, move from step to step. The candle along the top burns down with the clock. The timings are a suggestion."]},
{id:"fireside",g:"Teaching with it",title:"Help from somebody at home",go:"fireside",body:[
"By the fireside, under Test soon, is for a parent, carer or friend who has never read the novella. It gives them questions to read out, ideas to tap when they hear them, and what to listen for in the answer to a harder question. Then the chairs swap, and the pupil asks. Sheets to print has the same questions on one side of A4, which suits a parents’ evening."]},
{id:"sheets",g:"Teaching with it",title:"Sheets to print",go:"sheets",body:[
"Nine kinds of worksheet, made from the guide itself: one for each lesson, a stave moment by moment, extracts with numbered lines, plans, quizzes with the answers upside down, and more. Each is shown as it will print on A4."]},
{id:"parts",g:"Teaching with it",title:"Read it in parts",go:"parts",body:[
"Nine scenes set out as a script, in Dickens’s own words. Give out the parts, press Next line, and the board shows who speaks now and who is next. Choose My part to hide your own lines and say them from memory. Each scene has something to try in two ways, and prints as a script."]},
{id:"listen",g:"The novella and its people",title:"Listen and answer",go:"listen",body:[
"Ten questions read aloud by your browser’s own voice, with time to think and then the answer. There is nothing to press, so it works on a bus or on a walk, as long as the page stays open and the sound is up. Choose what to ask, which stave and how long to think. Tap I knew it and the lamp at that stop burns brighter."]},
{id:"yourplace",g:"The novella and its people",title:"Find your place",go:"start",body:[
"Ten questions, two on each of five parts: the story, the people, the writing, the world of 1843 and the exam. Five carol singers hold a lantern each, and a lantern burns bright when the answers are right. At the end you see which part to start on, one place to go for each, and how much of the guide to show. If you are not sure of an answer, say so. The last result is kept in this browser."]},
{id:"homework",g:"Teaching with it",title:"Homework to set",go:"homework",body:[
"Eighteen tasks: three lengths for each stave, and three on answering a question. Each is a note to copy or to print four to a page, and each comes with a one-minute question for the start of the next lesson, so nothing has to be collected."]},
{id:"classwords",g:"Teaching with it",title:"Class words",go:"games.class",body:[
"In Classroom, choose Class words and show three words on the board. Pupils type them in Games, and everybody gets the same ten questions on their own device. Nothing is sent: the words themselves hold the quiz."]},
{id:"soon",g:"Revision and the exam",title:"I have a test soon",body:[
"Choose how long you have: ten minutes, thirty, the night before or the morning of the exam. The guide gives you one job at a time with the work inside it, and a bell rings for each job done.",
"The Planner shares the jobs out over a calendar up to your exam. Mark the days you cannot revise. If you miss a job, it is shared out again."]},
{id:"ledger",g:"Revision and the exam",title:"Strike a balance",go:"write.ledger",body:[
"A claim that somebody could argue with, and six quotations. Enter each one for or against in the ledger, then write one sentence that says which side is stronger."]},
{id:"clock",g:"Revision and the exam",title:"Exam clock",go:"clock",body:[
"Put in the time the exam starts, and any extra time, to see when to move from one part of the paper to the next. Print it, or press Start a mock now and the candle burns down while you write. In Present, a class can share it on the board."]},
{id:"slips",g:"Revision and the exam",title:"A paragraph in slips",go:"write.slips",body:[
"Six good paragraphs, cut into sentences. Put one back in order, name the job each sentence does, and colour it in by assessment objective. Then do the same to a paragraph of your own, to see what it is made of."]},
{id:"fade",g:"Revision and the exam",title:"Lose the frame",go:"write.fade",body:[
"Four things a good paragraph does, such as zooming in on a word. Each has three goes: a whole sentence frame, then only the first words, then no frame at all."]},
{id:"foldin",g:"Revision and the exam",title:"Fold in the context",go:"write.context",body:[
"One fact about Dickens’s time and three sentences that try to use it. Choose the sentence where the fact explains something in the text, then write one of your own."]},
{id:"write",g:"Revision and the exam",title:"Write the essay",body:[
"The Exam room has the paper, the marks, past questions, a question decoder and model paragraphs. Extract to essay prints a real extract as the paper does, with a glossary. You pick three quotations, connect them to the rest of the novella and write your argument, then write the essay against the clock. Write has a thesis builder, an essay planner, sentence upgrades and a timed practice. Find and fix gives you answers with the mistakes examiners see every year, and Two questions, one extract shows how the same extract needs different lines for different questions.",
"Paragraph shapes and timings are advice. AQA marks the whole answer by best fit."]},
{id:"light",g:"Finding your way, and comfort",title:"Lighting",body:[
"Choose Candlelight, Snowlight or Fog in Settings. Auto follows your device’s light or dark setting."]},
{id:"calm",g:"Finding your way, and comfort",title:"Calmer motion, and sound",body:[
"The page has small animations: falling snow, a candle, a swinging bell. Switch on Calmer motion in Settings to turn them all off. If your device asks for reduced motion, the page respects that automatically.",
"Sound is off by default. If you switch it on, you will hear bells and a clock made by your browser. No audio files are used."]},
{id:"secrets",g:"Finding your way, and comfort",title:"Topper’s list",body:[
"There are small secrets hidden around the guide. Topper’s list (in the Menu) gives a riddle for each, and every one you find teaches something about the book.",
"Twelve small pictures, like Victorian paper scraps, are tucked into the tops of some pages. Tap one to collect it. Each tells you something about the book, then hangs on the tree on the title page."]},
{id:"cracker",g:"Finding your way, and comfort",title:"Today’s cracker",go:"edna",body:[
"Topper keeps a box of crackers on his list. You can pull one a day, and there is a joke in each."]},
{id:"letter",g:"Finding your way, and comfort",title:"A letter from Scrooge",go:"letter",body:[
"Mark a stave as read, at the foot of its page, and Scrooge adds a few lines to his letter. You will find it in My notebook, with a list of everything you have written in the writing tools and games."]},
{id:"year",g:"Finding your way, and comfort",title:"Through the year",body:[
"On some days of the year a small decoration hangs below the masthead. In December there is a door a day: open today’s for a line from the book. New Year, Twelfth Night, Dickens’s birthday, Valentine’s Day and Halloween each have something too."]},
{id:"wordhelp",g:"Finding your way, and comfort",title:"Hard words",body:[
"A dotted line under a word means that you can press it. A gift tag gives its meaning in plain words, reads it aloud and will keep it in My notebook. Word help in Settings turns the lines off."]},
{id:"settings",g:"Finding your way, and comfort",title:"Make it comfortable",go:"@settings",body:[
"Settings holds quick set-ups, Who’s reading, Recall and the display choices: text size, line and letter spacing, a colour overlay and its strength, Lighting, High contrast, Bigger buttons, Clear reading (a plainer font), a reading ruler, Calmer motion and Word help. Your choices are remembered on this device."]},
{id:"classroom",g:"Teaching with it",title:"Classroom",go:"classroom",body:[
"Classroom puts one board on the screen at a time, sized for the back row. Board mode fills the screen, draws the board as large as will fit, and has a list at the top for changing it. Full screen, Copy text and Print sit beside it.",
"Cold call asks about a character in five ways, from a plain fact to the writer’s reasons, and draws a seat number out of a hat. On the Debate line and the Hinge question, tap once for each hand; vote again after the discussion to see who has moved. Bingo prints thirty different cards.",
"Line up a lesson puts boards in the order you want. In Board mode the arrow keys, or a clicker, uncover each answer and then move to the next board. After a Hinge question, each wrong answer has a line to say to whoever chose it, a moment to go back to and a second question.",
"Two teams is a quiz for the whole class, Holly against Ivy. Set how far the class has read, and the questions follow."]},
{id:"present",g:"Teaching with it",title:"Present",body:[
"Present, in the bar on a computer and in Settings on a phone, makes the text larger for a board."]},
{id:"teachers",g:"Teaching with it",title:"Teacher notes",go:"steps.teachers",body:[
"Step by step has a Teachers switch: a short note for each step, then practical moves for lessons."]}
];
const ABOUT={
title:"About this guide",
body:[
"This guide was made for pupils preparing for AQA GCSE English Literature Paper 1. It covers the novella, its contexts, its language and structure, and the AQA exam.",
"The text is the Project Gutenberg edition of A Christmas Carol (1843), which is in the public domain. Interpretations are labelled as interpretations, and the model paragraphs are teaching illustrations.",
"Spell it: Dickens, Scrooge, Marley, Cratchit, Fezziwig."]};
