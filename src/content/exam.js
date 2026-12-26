/* The exam: AQA GCSE English Literature 8702, Paper 1, Section B. Facts, marks and AOs from the department’s files
   (ACC_01 Exam, AOs and approach; 10 AQA GCSE Literature; ACC_02 Progression; ACC_04 Examiner feedback). Timings and shapes are advice. */
const EXAM={
paper:{
name:"AQA GCSE English Literature (8702), Paper 1: Shakespeare and the 19th-century novel",
/* the same facts at a glance: [picture, the thing to remember, what it means for you, advice?] */
glance:[
["paper","1 extract","A passage from the novella is printed on the paper. You must write about it."],
["books","The whole novella","You must also write about other staves, from memory. You can’t take the book in."],
["quill","1 question","There is no choice. It asks how Dickens presents something, such as kindness."],
["purse","30 marks","For your ideas, for how Dickens writes, and for the world he wrote in."],
["candle","About 50 minutes","Half of the paper. Shakespeare needs the other half.",1]],
facts:[
"Paper 1 lasts 1 hour 45 minutes, carries 64 marks and counts for 40% of the GCSE. The exam is closed book.",
"Section A is Shakespeare. Section B is the 19th-century novel: one question on A Christmas Carol, with no choice of question.",
"The question prints an extract. You write about the extract and about the novella as a whole: both are required.",
"The question is worded ‘Starting with this extract, explore how Dickens presents…’. Two bullets follow: write about the extract, and write about the novel as a whole. The paper calls the staves chapters, so ‘Chapter 3’ means Stave 3.",
"Section B carries 30 marks. There are no AO4 marks for this answer: the four AO4 marks on Paper 1 belong to Shakespeare. Clear writing still helps the examiner follow your argument."]},
aos:[
{ao:"AO1",marks:12,plain:"Your idea, and the moments and words that prove it.",means:"Your argument. Answer the question with an idea of your own. Support it with moments and quotations from the extract and from the whole novella."},
{ao:"AO2",marks:12,plain:"How Dickens does it: his words, his pictures, and the order he tells it in.",means:"Dickens’s methods. Explain how his words, the order he tells things in and the kind of story he chose create meaning. Use a term where it helps."},
{ao:"AO3",marks:6,plain:"How life in 1843 helps to explain it.",means:"The world around the book. Connect its ideas to what people believed and how they lived at the time. Use context that changes how we read the line."}],
note:"These are the marks for this question. Examiners judge the whole answer by best fit. They do not give a mark for each technique or fact about the time. A good paragraph usually does all three at once.",
advice:[
{label:"Advice, not an AQA rule",text:"Allow roughly 50 minutes for this section and protect time for Shakespeare. One split: 7 minutes to read and plan, 40 to write, 3 to check."},
{label:"Advice, not an AQA rule",text:"AQA sets no order and no ratio for extract and whole text. You can start with the extract or fit it into a journey through the book."},
{label:"Advice, not an AQA rule",text:"There is no required number of quotations, paragraphs or words. An accurate reference to an event can support a point when you cannot remember the exact words."},
{label:"Advice, not an AQA rule",text:"A short opening claim about this question beats a rehearsed history of Victorian England."}],
check:[
"Have I answered the question on the paper, every part of it, and not one I prepared earlier?",
"Have I written about the extract and about the novella as a whole? Both are required.",
"Have I made an argument, and supported each point with a quotation or a precise reference to a moment?",
"Have I explained how Dickens’s choices (the Spirits, the narrator, the order of the staves) shape the meaning, not just named them?",
"Is my context about this question, not a history lesson?",
"Have I left time for Shakespeare? Section A is on the same paper and needs its own 50 minutes."],
levels:"The 30-mark answer is placed in one of six levels by best fit. Levels are mark bands for this answer, not GCSE grades: your grade comes from your total across both papers."};

const LEVELS=[
{lvl:1,marks:"1–5",desc:"Simple relevant points, with little supporting detail or awareness of methods and context."},
{lvl:2,marks:"6–10",desc:"Supported comments; identifies some methods with some relevant terms; simple comments on context."},
{lvl:3,marks:"11–15",desc:"Some explanation, organised relevant points, supporting references and effects."},
{lvl:4,marks:"16–20",desc:"Clear, sustained explanation; effective evidence; clear methods, effects and links to context.",key:"Clear"},
{lvl:5,marks:"21–25",desc:"Thoughtful, developed interpretation; integrated evidence; detailed examination of methods and ideas.",key:"Thoughtful"},
{lvl:6,marks:"26–30",desc:"Convincing, conceptual argument; precise evidence; insightful exploration of methods, meanings and contexts.",key:"Convincing"}];

/* Past questions (seventh pass, 9 Dec 2026). Wording: AQA's question papers for June 2023 and June 2024 (checked, verified:true);
   the rest from two published lists of AQA's questions, which agree (verified:false until checked against the paper).
   AQA's papers say "Chapter" where the novella says "Stave". ext names the printed extract; x is the matching extract in
   Extract to essay (EXTRACTS), when there is one. */
/* every question, number and extract checked against AQA’s papers on 25 December 2026 (2017 to 2019 from copies of the papers). In 2021 and 2022 the novel had a paper of its own, 8702/1N */
const PASTQ=[
{id:"2025-ss",year:2025,series:"June 2025",paper:"8702/1 Section B",n:"08",q:"Starting with this extract, explore how Dickens presents the importance of kindness in A Christmas Carol.",bullets:["how Dickens presents kindness in this extract","how Dickens presents the importance of kindness in the novel as a whole."],focus:"the importance of kindness",ext:"Stave 3: the Cratchits after dinner, round the fire, the news about Tiny Tim, and Bob’s toast to Scrooge.",x:"q2025",verified:true},
{id:"2024-ss",year:2024,series:"June 2024",paper:"8702/1 Section B",n:"08",q:"Starting with this extract, explore how Dickens presents the lessons Scrooge learns about life in A Christmas Carol.",bullets:["how Dickens presents Scrooge in this extract","how Dickens presents the lessons Scrooge learns about life in the novel as a whole."],focus:"the lessons Scrooge learns",ext:"Stave 4: the Ghost of Christmas Yet to Come shows Scrooge the scene at a deathbed, from “Ha, ha!” laughed the same woman to “Scrooge did not dare to think.”",x:"q2024",verified:true},
{id:"2023-ss",year:2023,series:"June 2023",paper:"8702/1 Section B",n:"08",q:"Starting with this extract, explore how Dickens presents the effects of greed in A Christmas Carol.",bullets:["how Dickens presents the effects of greed in this extract","how Dickens presents the effects of greed in the novel as a whole."],focus:"the effects of greed",ext:"Stave 2: Scrooge as a young man with Belle, who releases him from their engagement.",x:"q2023",verified:true},
{id:"2022-ss",year:2022,series:"June 2022",paper:"8702/1N Section B",n:"02",q:"Starting with this extract, explore how Dickens presents the effects of loneliness and isolation in A Christmas Carol.",bullets:["how Dickens presents the effects of loneliness and isolation in this extract","how Dickens presents the effects of loneliness and isolation in the novel as a whole."],focus:"loneliness and isolation",ext:"Stave 2: the lonely boy at school, reading by a feeble fire.",x:"q2022",verified:true},
{id:"2021-ss",year:2021,series:"November 2021",paper:"8702/1N Section B",n:"02",q:"Starting with this extract, explore how Dickens presents ideas about joy and happiness in A Christmas Carol.",bullets:["how Dickens presents joy and happiness in this extract","how Dickens presents ideas about joy and happiness in the novel as a whole."],focus:"joy and happiness",ext:"Stave 2: the end of Fezziwig’s ball, and what Scrooge says about it afterwards.",x:"q2021",verified:true},
{id:"2020-ss",year:2020,series:"November 2020",paper:"8702/1 Section B",n:"08",q:"Starting with this extract, explore how Dickens presents the suffering of the poor in A Christmas Carol.",bullets:["how Dickens presents the suffering of the poor in this extract","how Dickens presents the suffering of the poor in the novel as a whole."],focus:"the suffering of the poor",ext:"Stave 3: Ignorance and Want under the Spirit’s robe.",x:"q2020",verified:true},
{id:"2019-ss",year:2019,series:"June 2019",paper:"8702/1 Section B",n:"08",q:"Starting with this extract, explore how Dickens uses the ghosts to help Scrooge change his attitudes and behaviour.",bullets:["how Dickens uses Marley’s Ghost in this extract","how Dickens uses the ghosts to help Scrooge change his attitudes and behaviour in the novel as a whole."],focus:"the ghosts and Scrooge’s change",ext:"Stave 1: Marley’s Ghost in Scrooge’s rooms.",x:"q2019",verified:true},
{id:"2018-ss",year:2018,series:"June 2018",paper:"8702/1 Section B",n:"08",q:"Starting with this extract, explore how Dickens presents Scrooge’s fears in A Christmas Carol.",bullets:["how Dickens presents what Scrooge is frightened of in this extract","how Dickens presents Scrooge’s fears in the novel as a whole."],focus:"Scrooge’s fears",ext:"Stave 4: the Ghost of Christmas Yet to Come.",x:"q2018",verified:true},
{id:"2017-ss",year:2017,series:"June 2017",paper:"8702/1 Section B",n:"08",q:"Starting with this extract, explore how Dickens uses the Cratchit family to show the struggles of the poor.",bullets:["how Dickens presents the Cratchit family in this extract","how Dickens uses the Cratchit family to show the struggles of the poor in the novel as a whole."],focus:"the struggles of the poor",ext:"Stave 3: the pudding, the circle round the hearth and Tiny Tim’s blessing.",x:"q2017",verified:true},
{id:"spec-ss",year:"Specimen",series:"Specimen paper",paper:"8702/1 specimen",n:"08",q:"Starting with this extract, how does Dickens present Scrooge as an outsider to society?",bullets:["how Dickens presents Scrooge in this extract","how Dickens presents Scrooge as an outsider to society in the novel as a whole."],focus:"Scrooge as an outsider",ext:"Stave 1: Scrooge’s reputation in the City, where nobody ever stops him in the street.",x:"qspec",verified:true}];

const DECODE=[
{n:1,part:"Starting with this extract…",means:"Use the printed extract for close analysis, then range across the novella. Both are required; AQA sets no order or ratio.",ask:"Who speaks in the extract, what happens, and where does it fall in Scrooge’s change?",slip:"Writing only about the extract, or ignoring it after the first paragraph."},
{n:2,part:"explore how Dickens presents…",means:"The question is about Dickens’s choices and purposes. Keep him in your sentences: Dickens shows, contrasts, repeats, withholds.",ask:"What does Dickens want the reader to think or feel about this, and by what means?",slip:"Retelling the plot, or writing about Scrooge as if he were a real man."},
{n:3,part:"…the importance of kindness / the effects of greed / Scrooge’s isolation",means:"This is the idea you have to argue about. Decide what it means in this book, then choose the moments that prove your view of it.",ask:"What is my one-sentence answer, and which two or three moments across the staves prove it?",slip:"Turning every question into ‘How does Scrooge change?’"},
{n:4,part:"…in A Christmas Carol",means:"Go beyond the extract. Look for what causes this moment, what follows from it, a character who is the opposite, or an image that comes back.",ask:"Which moment before the extract sets this up, and which after it pays it off?",slip:"Listing every stave instead of selecting."}];

const EXAMINER=[
{year:"2025",says:"On kindness, examiners credited arguments about emotional wealth. They credited answers that saw how Scrooge himself had been treated unkindly, and moral or religious readings that kept to the question. Some compared Fred and Fezziwig or used the contrast between cold and warmth. Labels such as ‘Dickens is a socialist’, with nothing to explain them, were too vague. So were general messages about being kind.",use:"Define kindness for this question, then follow it from neglect to practical choices about welcome, attention and wages."},
{year:"2024",says:"On the lessons Scrooge learns, some answers simply retold the visits of the Spirits. Stronger answers named the lessons, including personal morality and the value of other lives. Some used images of darkness to link the extract to other moments.",use:"Don’t stop at ‘He sees his body’. Write ‘He learns that his choices have left him with nobody to mourn him’. Then find the words that show it."},
{year:"2023",says:"On the effects of greed, students used Belle’s scene as a starting point or fitted it into a chronological argument. Fred and the Cratchits were used as foils, and fire and food as motifs. Long passages on Dickens’s life, the book’s price or the history left less room for ideas.",use:"Put the consequence of greed in every topic sentence."},
{year:"2022",says:"On isolation, some effective answers started with the school extract and followed Scrooge’s life. Others began with the adult, and used the school to change how we read him. Some widened the argument through foils or Ignorance and Want.",use:"Try both structures and ask what each helps you explain."}];

const FRAMES=[
{label:"An early frame (support, not a formula)",text:"In this scene, [who] has just [what happened]. The word or image [detail] suggests [meaning]. Dickens returns to this idea when [later or earlier moment]. This develops the idea of [focus] because [reason]."},
{label:"For a theme question",text:"What does Dickens argue about [focus]? Where does it start, where is it tested, where is it resolved? Which context sharpens it?"},
{label:"For a character question",text:"How are they first presented? What do they show Scrooge, or show about him? What has changed by Stave 5?"},
{label:"The journey route",text:"At first Dickens presents… The extract shows… This is tested when… By the end… so Dickens suggests…"}];

const EXPLODE=[
{lens:"meaning",ask:"What does it say, who says it and what is happening?"},
{lens:"imagery",ask:"What can the reader picture, hear or sense? If the force is in a word or a pattern, say that."},
{lens:"feeling",ask:"What response does it make possible, and what prompts it?"},
{lens:"writer’s aims",ask:"What is Dickens doing here? What is he criticising or asking the reader to notice?"},
{lens:"link",ask:"Which other precise moment develops, echoes or complicates it?"}];

const PRACTICE={
note:"Written for this guide in the style of the paper, and worth 30 marks each. Find the extract in the novella, then work outwards.",
items:[
{g:"Original practice routes",q:"Starting with Fan’s arrival at the school in Stave 2, explore how Dickens presents the importance of being welcomed in A Christmas Carol.",bullets:["how Dickens presents being welcomed in this extract","how Dickens presents being welcomed in the novel as a whole."]},
{g:"Original practice routes",q:"Starting with the two children under the Spirit’s robe in Stave 3, explore how Dickens makes the consequences of neglect disturbing in A Christmas Carol.",bullets:["how Dickens presents neglect in this extract","how Dickens presents neglect in the novel as a whole."]},
{g:"Original practice routes",q:"Starting with Bob arriving late in Stave 5, explore how Dickens uses Scrooge’s relationships at work to show that he has changed in A Christmas Carol.",bullets:["how Dickens presents Scrooge at work in this extract","how Dickens presents Scrooge’s relationships at work in the novel as a whole."]},
{g:"Characters",q:"Starting with Fred’s visit to the counting-house in Stave 1, explore how Dickens presents Fred as a contrast to Scrooge in A Christmas Carol.",bullets:["how Dickens presents Fred in this extract","how Dickens uses Fred in the novel as a whole."]},
{g:"Characters",q:"Starting with the Cratchits’ Christmas dinner in Stave 3, explore how Dickens uses the Cratchit family to present ideas about poverty in A Christmas Carol.",bullets:["how Dickens presents the Cratchits in this extract","how Dickens uses the Cratchits in the novel as a whole."]},
{g:"Themes",q:"Starting with Marley’s explanation of his chain in Stave 1, explore how Dickens presents responsibility in A Christmas Carol.",bullets:["how Dickens presents responsibility in this extract","how Dickens presents responsibility in the novel as a whole."]},
{g:"Themes",q:"Starting with Scrooge in the churchyard in Stave 4, explore how Dickens presents death in A Christmas Carol.",bullets:["how Dickens presents death in this extract","how Dickens presents death in the novel as a whole."]},
{g:"Characters",q:"Starting with Belle’s parting from Scrooge in Stave 2, explore how Dickens presents the effects of greed on relationships in A Christmas Carol.",bullets:["how Dickens presents Belle and Scrooge in this extract","how Dickens presents greed and relationships in the novel as a whole."]},
{g:"Characters",q:"Starting with the arrival of the Ghost of Christmas Present in Stave 3, explore how Dickens uses the Spirits to change Scrooge in A Christmas Carol.",bullets:["how Dickens presents the Ghost of Christmas Present in this extract","how Dickens uses the Spirits in the novel as a whole."]},
{g:"Themes",q:"Starting with Scrooge waking on Christmas morning in Stave 5, explore how Dickens presents the idea of a second chance in A Christmas Carol.",bullets:["how Dickens presents Scrooge in this extract","how Dickens presents second chances in the novel as a whole."]}]};

const MODEL_NOTE="These paragraphs are teaching illustrations of thinking at different levels. They are not AQA-marked scripts or grade awards, and a GCSE grade comes from your whole qualification, not one paragraph. The advance from one to the next is stronger reasoning and control of evidence, not longer sentences.";
const MODELS=[
{qid:"2023-ss",grade:3,
text:"Scrooge is greedy. He says the poor should die and “decrease the surplus population” so he does not care about them. Dickens shows that greed is bad.",
ao:[
{span:"Scrooge is greedy.",ao:"AO1",note:"A relevant assertion, but it is not yet an argument about the effects of greed."},
{span:"“decrease the surplus population”",ao:"AO1",note:"An accurate, relevant quotation."},
{span:"Dickens shows that greed is bad.",ao:"AO1",note:"Vague: what effect, on whom?"}],
lift:"Say what greed does here. Who is harmed, and how do Scrooge’s words show it?"},
{qid:"2023-ss",grade:5,
text:"Dickens shows that greed makes Scrooge value money above people, because he calls those who need help the “surplus population”. This shows he thinks of the poor as numbers he does not have to pay for, which is why he refuses the collectors.",
ao:[
{span:"greed makes Scrooge value money above people",ao:"AO1",note:"A clear point about an effect of greed."},
{span:"thinks of the poor as numbers he does not have to pay for",ao:"AO2",note:"Begins to explain what the phrase does."}],
lift:"Zoom on one word, “surplus”, and say what Dickens exposes by giving Scrooge this vocabulary."},
{qid:"2023-ss",grade:7,
text:"Dickens shows that greed numbs compassion. When Scrooge says the poor had better die and “decrease the surplus population”, the word “surplus” makes people sound like unwanted excess stock. The detached, almost official register lets a violent idea sound tidy, and in a decade of arguments about population and the deterrent workhouse it echoes a way of calculating human value that removes any need to feel. Dickens makes the reader hear how comfortable that language is for the man who uses it.",
ao:[
{span:"greed numbs compassion",ao:"AO1",note:"A conceptual claim about an effect of greed."},
{span:"the word “surplus” makes people sound like unwanted excess stock",ao:"AO2",note:"Precise analysis of one word."},
{span:"in a decade of arguments about population and the deterrent workhouse",ao:"AO3",note:"Context that explains why the language carries force."}],
lift:"Test the argument against the later stave: how does Dickens challenge the defence the phrase provides?"},
{qid:"2023-ss",grade:9,
text:"The phrase “surplus population” can be read as Scrooge’s defence against moral involvement: if the poor are an excess, their suffering is somebody else’s problem, and greed never has to look at its consequences. Dickens refuses him that comfort. In Stave 3 the Ghost lends the same words to Tiny Tim’s empty place, so the abstraction is forced to wear a face Scrooge has begun to care about, and his own policy becomes a sentence passed on a child. The structure, not only the vocabulary, carries the argument: greed’s worst effect is that it lets a man stop seeing, and the book is built to make him see.",
ao:[
{span:"Scrooge’s defence against moral involvement",ao:"AO1",note:"An exploratory interpretation of how greed works."},
{span:"In Stave 3 the Ghost lends the same words to Tiny Tim’s empty place",ao:"AO2",note:"Structure: the repetition across staves is analysed as a method."},
{span:"greed’s worst effect is that it lets a man stop seeing",ao:"AO1",note:"A convincing overall judgement that answers the question."}],
lift:"Keep the argument; now let one complication sharpen it, such as Fezziwig, who shows wealth used differently."},
{qid:"pr-06",grade:6,
text:"Dickens makes responsibility personal when the Ghost of Christmas Present shows Scrooge “a crutch without an owner”. The crutch is a small object the family has “carefully preserved”, which suggests how much the child would be missed, and that changes the meaning of Scrooge’s earlier phrase “surplus population”. Scrooge could use those words while he thought of the poor as a distant group; once the Ghost applies them to a child he wants to live, he has to face the harm his attitude allows. In Stave 5 Dickens shows him acting on the lesson when he raises Bob’s salary and helps Tim.",
ao:[
{span:"Dickens makes responsibility personal",ao:"AO1",note:"A clear argument about how responsibility is presented."},
{span:"a small object the family has “carefully preserved”",ao:"AO2",note:"Close reading of the detail and its effect."},
{span:"In Stave 5 Dickens shows him acting on the lesson",ao:"AO1",note:"Follows the idea through to Stave 5."}],
lift:"This paragraph never uses the extract. Link the crutch back to Marley’s chain: whose choices made each of them?"}];
