/* Worked examples (Write): the six jobs of an essay, done on one real question: June 2023, the effects of greed, whose extract is
   on the site ("Another idol", x5). The page shows each example whole, then half covered, then after the pupil’s own try.
   example.moments[].q and example.q are bank ids; every quotation in “ ” is word for word in TEXT. Lines read "Label: text".
   slip is the common mistake shown at the end of a step; teacher shows only with the Teachers switch on. Shape: docs/CONTENT-SCHEMA.md. */
const STEPS=[
{n:1,id:"read",title:"Read the question and the extract",tag:"Find the focus, then find it on the page.",
what:[
"Underline the focus (here, the effects of greed) and the two places you must write about: the extract, and the novella as a whole.",
"‘Explore how Dickens presents’ means his choices as a writer: words, images, who speaks, and where a scene is placed.",
"Read the extract twice. The first time, ask who is there and what changes. The second time, mark four or five short phrases that fit the focus.",
"Ask what the focus word means in this book. Greed here is more than liking money. It is what a man gives up to keep it."],
example:{pq:"2023-ss",lines:[
"The focus: the effects of greed. ‘Effects’ is a plural, so I need more than one: on Scrooge, on the people close to him, on strangers.",
"The extract: Belle tells the young Scrooge that he has changed. It is in Stave 2, so it explains the man we met in Stave 1.",
"What I marked: “an eager, greedy, restless motion in the eye”, “Another idol has displaced me”, “A golden one” and “the master-passion, Gain, engrosses you”.",
"The rest of the novella: Stave 1 shows greed already set hard. Stave 4 shows where it ends."]},
slip:"Writing about the extract in the first paragraph and then forgetting it, or never leaving it. The question asks for both.",
teacher:"Give out the extract and the question on one sheet. Pupils mark the focus in one colour and the phrases that fit it in another. Three minutes, no writing."},

{n:2,id:"stance",title:"Take a stance",tag:"One answer, and it should be arguable.",
what:[
"Write one or two sentences that answer the question directly. Someone should be able to disagree.",
"Put Dickens’s purpose in it: to warn, to expose, to persuade. A purpose turns a description into an argument.",
"Test it on the extract and on the ending. If it only fits one of them, change it.",
"Leave out Dickens’s life story. Start with your answer."],
example:{pq:"2023-ss",lines:[
"Weak: Scrooge is greedy and Dickens shows that greed is bad.",
"Stronger: Dickens presents greed as a slow exchange. Scrooge gives up love, then sympathy, then any place in other people’s lives, for money he never enjoys.",
"Why it works: it names the effects and puts them in an order, and both the extract and Stave 4 can prove it."]},
slip:"A first sentence that only repeats the question, such as ‘Dickens presents the effects of greed in many ways’.",
teacher:"Pupils swap stances and write one sentence that argues the opposite. If nobody can, the stance is not yet arguable."},

{n:3,id:"moments",title:"Pick three moments",tag:"One in the extract, two from other staves.",
what:[
"Start in the extract. Choose the phrase with most to say about the focus.",
"Then choose two moments from other staves. One from before the extract and one from after it will help you show change.",
"Give each moment a different job. If two of them prove the same thing, drop one.",
"Short quotations are easier to remember and easier to explain."],
example:{pq:"2023-ss",moments:[
{q:"q32",why:"In the extract: greed pushes out love, and Belle can see it happening."},
{q:"q14",why:"Before it, in Stave 1: greed turns into a weight. Marley’s chain is made of the things he cared about."},
{q:"q59",why:"After it, in Stave 4: greed leaves nobody behind who minds."}],
lines:["Three moments, three effects: what he loses, what he carries, what he leaves."]},
slip:"Retelling the story stave by stave. Choose the moments that prove your answer and leave out the rest.",
teacher:"Give pupils six quotations on cards and the question. They throw out three and defend the three they keep. Change the question and do it again."},

{n:4,id:"closer",title:"Look closer",tag:"Take one line apart and say what it does.",
what:[
"Make quick notes first with the five questions: meaning, imagery, feeling, writer’s aims, link. You will not need all five every time.",
"Zoom in on one word or one choice. Name the method only when you know what it does.",
"Say what the choice makes a reader notice, and why Dickens wants them to notice it.",
"Link it to the focus, and to one piece of context that changes how the line reads."],
example:{pq:"2023-ss",q:"q32",lines:[
"Meaning: Belle says that wanting money has taken Scrooge over.",
"Imagery and method: the capital letter makes “Gain” sound like a person, and “master” puts that person in charge. Scrooge has become its servant.",
"Feeling: she says it “gently”. She is sad for him, which is harder to shrug off than anger.",
"Writer’s aims: Dickens gives the charge to someone who loved Scrooge, so we hear greed as a loss as well as a fault.",
"Link: Marley learns the same lesson too late. “Mankind was my business.”"]},
slip:"Spotting a feature and stopping: ‘this is personification’, with nothing about what it does.",
teacher:"Take one line apart on the board and say each decision aloud. Pupils do the same with a partner’s quotation, using only the five questions."},

{n:5,id:"write",title:"Write it",tag:"Claim, evidence, effect, so what.",
what:[
"Begin each paragraph with a claim that answers the question.",
"Put a short quotation inside your own sentence, then explain one word or choice in it.",
"Say what it makes the reader think or feel, and what Dickens wants them to learn from it.",
"Bring in context where it explains the choice. Then link back to the question, or on to your next moment."],
example:{pq:"2023-ss",lines:[
"Claim: In the extract, Dickens presents greed as something that pushes love out.",
"Evidence and method: Belle tells Scrooge that “the master-passion, Gain, engrosses you”. The capital letter turns “Gain” into a person, and “master” suggests that he now takes his orders from it.",
"Effect and purpose: We hear this from the woman he was going to marry, so greed sounds like a loss, and we learn that the lonely man of Stave 1 once had a choice.",
"Context: Belle calls herself “a dowerless girl”: she would bring no money to a marriage. In a society where money often decided who married whom, she can see that he has learned to “weigh everything by Gain”.",
"Link: Marley’s chain shows the same bargain from the other side of death. It is made of “cash-boxes, keys, padlocks, ledgers, deeds, and heavy purses”."]},
slip:"A good quotation followed by ‘this shows he is greedy’, and nothing more.",
teacher:"Cut the effect sentence out of the paragraph and ask pupils to write it. Read three versions aloud and choose the sharpest."},

{n:6,id:"stretch",title:"Stretch it",tag:"Add what complicates your answer.",
what:[
"Ask what complicates your claim: a limit, another reading, or a moment that does not fit.",
"Only add a reading that the evidence supports.",
"Be careful with context. Say what some readers in 1843 may have thought, not what everybody thought.",
"End on a judgement that answers the question."],
example:{pq:"2023-ss",lines:[
"Complication: Belle does not say that Scrooge was always like this. “You fear the world too much”, she tells him, so a fear of being poor may come before the greed.",
"Two readings, labelled: One reading is that greed is a flaw in Scrooge. Another is that a harsh world taught it to him, which leaves the reader’s own world partly to blame.",
"Who else pays: in Stave 4 a family in debt is relieved that he is dead, because nobody else could be “so merciless a creditor”. Greed harms people he has never thought about.",
"Judgement: for Dickens the worst effect of greed is that nobody is left to care, and he shows Scrooge this while there is still time to change it."]},
slip:"A last paragraph that begins ‘In conclusion’ and says everything again.",
teacher:"Give pupils a finished paragraph and ask for one more sentence, beginning ‘However, Dickens complicates this…’. Decide together which ones the evidence has earned."}
];
