/* MODELS (#models, Guess the grade): one paragraph for each past question at grades 5, 7 and 9 (the 2023 question starts at 3).
   qid the question; text; ao: a span of the text, its objective and a note; lift: what to do next, which the next grade up then does.
   Written for this guide. The grades are a teaching judgement, not AQA marking. */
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
lift:"This paragraph never uses the extract. Link the crutch back to Marley’s chain: whose choices made each of them?"},
/* 2025: kindness */
{qid:"2025-ss",grade:5,
text:"Dickens presents kindness as something that has nothing to do with money. The Cratchits are poor, but Bob still proposes a toast to Scrooge and calls him “the Founder of the Feast”. This shows that Bob is grateful even to a man who pays him badly. Dickens makes the reader admire Bob, and see that Scrooge has not earned it.",
ao:[
{span:"kindness as something that has nothing to do with money",ao:"AO1",note:"A clear point that answers the question."},
{span:"“the Founder of the Feast”",ao:"AO1",note:"A short quotation, fitted into the sentence."},
{span:"Dickens makes the reader admire Bob",ao:"AO2",note:"Starts to say what the writing does to a reader."}],
lift:"Set Bob’s toast beside Mrs Cratchit’s answer, and look closely at her words."},
{qid:"2025-ss",grade:7,
text:"Dickens uses the toast to show that kindness can be uncomfortable. Bob calls Scrooge “the Founder of the Feast”, a grand title for a man whose wages barely paid for the goose, and Mrs Cratchit answers with a list: “an odious, stingy, hard, unfeeling man”. Her four blunt adjectives say what the reader is thinking. Even so, she drinks his health for Bob’s sake and the day’s, so kindness here is a choice made by people with every reason to refuse it. Scrooge, who could afford it most easily, has not yet made that choice.",
ao:[
{span:"kindness can be uncomfortable",ao:"AO1",note:"An argument about kindness, and a less obvious one."},
{span:"Her four blunt adjectives say what the reader is thinking",ao:"AO2",note:"Names the method and says what it does."},
{span:"a choice made by people with every reason to refuse it",ao:"AO1",note:"Moves from the detail to an idea about the whole family."}],
lift:"Ask what Dickens wants from readers who could help, and weigh a second reading."},
{qid:"2025-ss",grade:9,
text:"In this novella the people with least to give are the first to give it, and Dickens makes that a judgement on Scrooge. Bob’s toast to “the Founder of the Feast” is generous and, read coldly, untrue, since the family has had to make a goose go round with “apple-sauce and mashed potatoes”. Mrs Cratchit hears the untruth, and her anger matters, because without it Bob’s goodness might look like weakness. One reading is that Dickens is praising the poor for being patient. I find it more convincing that he is shaming the comfortable reader, who is closer to Scrooge than to Bob. The mention of Scrooge’s name “cast a dark shadow on the party”, in a house where he has never been a guest. By the time he becomes “a second father” to Tiny Tim, his kindness looks less like a favour than a debt repaid.",
ao:[
{span:"generous and, read coldly, untrue",ao:"AO1",note:"Holds two judgements about one line at once."},
{span:"without it Bob’s goodness might look like weakness",ao:"AO2",note:"Explains why Dickens needs both characters in the scene."},
{span:"he is shaming the comfortable reader, who is closer to Scrooge than to Bob",ao:"AO3",note:"Uses who first bought the book to explain its purpose."}],
lift:"Keep the argument. Fezziwig would add kindness from somebody who can afford it."},
/* 2024: the lessons Scrooge learns */
{qid:"2024-ss",grade:5,
text:"Scrooge learns that if you care only about money, nobody will care about you. In the extract the dead man is “unwatched, unwept, uncared for”. This shows he was completely alone when he died. It is a lesson for Scrooge because the man is him, although he has not admitted it yet.",
ao:[
{span:"if you care only about money, nobody will care about you",ao:"AO1",note:"Names the lesson straight away."},
{span:"“unwatched, unwept, uncared for”",ao:"AO1",note:"Well chosen from the extract."},
{span:"although he has not admitted it yet",ao:"AO1",note:"Knows where this comes in the story."}],
lift:"Look at the repeated ‘un’, and say what it does."},
{qid:"2024-ss",grade:7,
text:"Dickens teaches the lesson by showing Scrooge a death with nobody in it. The man is “plundered and bereft, unwatched, unwept, uncared for”, and the repeated ‘un’ keeps telling us what is missing: each word stands for somebody who should be in the room. There is a cruel fairness in this, because Scrooge has spent his life keeping people away. He says “My life tends that way, now”, so he has understood what this death means before he can bear to ask whose it is. The lesson is in that delay as well as in the body on the bed.",
ao:[
{span:"a death with nobody in it",ao:"AO1",note:"A sharp way of putting the idea of the whole paragraph."},
{span:"each word stands for somebody who should be in the room",ao:"AO2",note:"Close work on a pattern, ending in an effect."},
{span:"The lesson is in that delay",ao:"AO2",note:"Notices how the scene is built, as well as its words."}],
lift:"Think about how this Spirit teaches, as well as what it shows."},
{qid:"2024-ss",grade:9,
text:"Each Spirit teaches Scrooge something, but the last one never speaks, and that changes what learning means. The others can be argued with. This one only points, so Scrooge has to supply the lesson himself, and at first he does it badly: “The case of this unhappy man might be my own” is an evasion with the truth inside it, held off by the word “might”. Dickens lets the reader get there before him, so we watch a clever man refuse to understand. When he finally asks “Am I that man who lay upon the bed?”, everything he would not say has already answered him. One reading is that fear reforms him. Another is that he has been learning since Stave 2, and that Stave 4 only takes away his last excuse.",
ao:[
{span:"that changes what learning means",ao:"AO1",note:"Questions a word in the question itself."},
{span:"an evasion with the truth inside it, held off by the word “might”",ao:"AO2",note:"A whole idea drawn from one small word."},
{span:"Another is that he has been learning since Stave 2",ao:"AO1",note:"A second reading that takes in the whole novella."}],
lift:"Bring in one lesson from Stave 2 to support the last sentence."},
/* 2022: loneliness and isolation */
{qid:"2022-ss",grade:5,
text:"Dickens shows that Scrooge was lonely as a child. In the extract he is “a solitary child, neglected by his friends”. This makes the reader feel sorry for him. It also helps to explain why he keeps away from people when he is older.",
ao:[
{span:"Scrooge was lonely as a child",ao:"AO1",note:"Relevant and clear, though it could say more about effects."},
{span:"This makes the reader feel sorry for him",ao:"AO2",note:"An effect on the reader, not yet tied to a word."},
{span:"why he keeps away from people when he is older",ao:"AO1",note:"Links the extract to the rest of the novella."}],
lift:"Connect the child to the man in Stave 1 through one image."},
{qid:"2022-ss",grade:7,
text:"Dickens uses the school to make us read Stave 1 again. The boy sits by “a feeble fire”, which brings back the “very small fire” in the counting-house, so the cold that Scrooge lives in turns out to be one he grew up with. The difference is choice. The child is “neglected by his friends”, and that is done to him. The man spends his days “warning all human sympathy to keep its distance”, and he does that himself. Isolation begins as an injury and becomes a habit.",
ao:[
{span:"make us read Stave 1 again",ao:"AO2",note:"Sees what the order of the story does."},
{span:"the cold that Scrooge lives in turns out to be one he grew up with",ao:"AO2",note:"Follows one image across two staves."},
{span:"Isolation begins as an injury and becomes a habit",ao:"AO1",note:"A judgement that answers ‘effects’ in the question."}],
lift:"Look for something in the scene that is not lonely, and ask why it is there."},
{qid:"2022-ss",grade:9,
text:"The lonely boy in the schoolroom has company of a kind. Ali Baba comes to the window, “wonderfully real and distinct to look at”, and Scrooge greets him with more warmth than he has shown to any living person so far. Dickens suggests that the imagination survived when everything else was shut up, and that this is the part of him the Spirits can still reach. It works quickly. A moment later Scrooge is thinking about the boy who sang a carol at his door, and says “I should like to have given him something: that’s all”. The scene is about the effects of isolation, and it holds the cure as well, because remembering what it is to be left out lets him recognise somebody else who is.",
ao:[
{span:"the imagination survived when everything else was shut up",ao:"AO1",note:"An original idea, built from a detail most answers leave out."},
{span:"It works quickly. A moment later",ao:"AO2",note:"Uses the order of the scene as evidence."},
{span:"it holds the cure as well",ao:"AO1",note:"A judgement that makes the question’s idea more complicated."}],
lift:"Say what Scrooge did to the carol singer in Stave 1, in a few words, to prove the last sentence."},
/* 2021: joy and happiness */
{qid:"2021-ss",grade:5,
text:"Dickens presents happiness as something one person can give to many. Scrooge says that Fezziwig “has the power to render us happy or unhappy”. This shows that an employer can change how his workers feel, even without spending much. The reader can see that Scrooge has never done this for Bob.",
ao:[
{span:"something one person can give to many",ao:"AO1",note:"A clear idea about happiness."},
{span:"This shows that an employer can change how his workers feel",ao:"AO1",note:"Explains the quotation in the pupil’s own words."},
{span:"Scrooge has never done this for Bob",ao:"AO1",note:"A useful comparison with another part of the novella."}],
lift:"Look at the kind of words Scrooge uses. Where do they come from?"},
{qid:"2021-ss",grade:7,
text:"At Fezziwig’s ball happiness is loud, crowded and cheap. The Ghost says that it cost only “a few pounds of your mortal money”, and Scrooge answers “heated by the remark”, as if he has caught some of the warmth in the room. The happiness Fezziwig gives, he says, “is quite as great as if it cost a fortune”. He is still using the language of money, but now he uses it to measure something money cannot buy. Dickens shows that joy has got into him before he has noticed.",
ao:[
{span:"as if he has caught some of the warmth in the room",ao:"AO2",note:"Reads “heated” closely and links it to the scene."},
{span:"now he uses it to measure something money cannot buy",ao:"AO2",note:"Explains a pattern of words, and how it has changed."},
{span:"joy has got into him before he has noticed",ao:"AO1",note:"A personal judgement, clearly put."}],
lift:"Ask what he does with the feeling, now and in Stave 5."},
{qid:"2021-ss",grade:9,
text:"Dickens gives his best argument about happiness to the man least likely to make it. Scrooge says that Fezziwig’s power lies “in things so slight and insignificant that it is impossible to add and count ’em up”, and for a moment somebody who has counted everything admits there is something he cannot count. The Ghost has tricked him into it by talking like the old Scrooge. The comedy has an edge, however. He stops, and wishes he could “say a word or two to my clerk just now”, and the words “just now” are painful, because in this novella happiness depends on acting while there is time. Stave 5 answers the scene. The second employer to make Christmas in an office is Scrooge, and he too wants a bigger fire.",
ao:[
{span:"The Ghost has tricked him into it by talking like the old Scrooge",ao:"AO2",note:"Sees the irony in how the conversation works."},
{span:"in this novella happiness depends on acting while there is time",ao:"AO1",note:"A conceptual claim that the whole text supports."},
{span:"he too wants a bigger fire",ao:"AO2",note:"An echo between staves, noticed and left to speak for itself."}],
lift:"Name one other person who makes happiness without money, and say what Scrooge could learn from them."},
/* 2020: the suffering of the poor */
{qid:"2020-ss",grade:5,
text:"Dickens shows the suffering of the poor through two children. They are “Yellow, meagre, ragged, scowling, wolfish”. These words show that they are ill, hungry and dangerous. Dickens wants the reader to feel sorry for them and also afraid.",
ao:[
{span:"the suffering of the poor through two children",ao:"AO1",note:"Goes straight to the question and the extract."},
{span:"These words show that they are ill, hungry and dangerous",ao:"AO2",note:"Explains the list as a whole. Next, choose one word."},
{span:"sorry for them and also afraid",ao:"AO2",note:"Two feelings at once is a good thing to notice."}],
lift:"Look at the order of the list, and say who is to blame."},
{qid:"2020-ss",grade:7,
text:"Dickens turns poverty into two children so that nobody can call it a number. The list “Yellow, meagre, ragged, scowling, wolfish” begins with illness and ends with threat, and the order matters: hunger comes first, and the danger grows out of it. Youth should have “touched them with its freshest tints”, but “a stale and shrivelled hand, like that of age” has reached them before it. In 1843 a government report had just described children at work in terrible conditions, so readers had reason to believe in them. Dickens makes their suffering somebody’s fault.",
ao:[
{span:"so that nobody can call it a number",ao:"AO1",note:"An argument about purpose, with “surplus population” behind it."},
{span:"hunger comes first, and the danger grows out of it",ao:"AO2",note:"The order of a list used as evidence."},
{span:"In 1843 a government report had just described children at work in terrible conditions",ao:"AO3",note:"One fact, used to explain why the lines would strike home."}],
lift:"Look at how Scrooge reacts, and at what the Spirit gives him back."},
{qid:"2020-ss",grade:9,
text:"The children are frightening because of whose they are. The Spirit says “They are Man’s”, and the short sentence leaves no space between the reader and the blame. Scrooge wants to be polite, but his words “choked themselves, rather than be parties to a lie of such enormous magnitude”. Dickens lets good manners fail, and it is a small version of what he asks of his readers, who must also stop being polite about poverty. When Scrooge asks “Have they no refuge or resource?”, he is given his own question from Stave 1: “Are there no prisons?” One reading is that the echo punishes him. I think it teaches him too, because he has watched the Cratchits at dinner by now, and he hears the words as somebody who knows a poor child by name.",
ao:[
{span:"the short sentence leaves no space between the reader and the blame",ao:"AO2",note:"Links the length of a sentence to its effect."},
{span:"who must also stop being polite about poverty",ao:"AO3",note:"Dickens’s purpose for the readers of his own time."},
{span:"he hears the words as somebody who knows a poor child by name",ao:"AO1",note:"A judgement that depends on everything that has happened since Stave 1."}],
lift:"Use one moment from Stave 5 to show whether Scrooge answers the question."},
/* 2019: the ghosts and Scrooge's change */
{qid:"2019-ss",grade:5,
text:"Dickens uses Marley’s Ghost to warn Scrooge. Marley says “I wear the chain I forged in life”. This shows that he is being punished for what he did when he was alive. Scrooge is frightened because he has lived in the same way, so this begins to change him.",
ao:[
{span:"Dickens uses Marley’s Ghost to warn Scrooge",ao:"AO1",note:"Says what the ghost is for, which is what the question asks."},
{span:"“I wear the chain I forged in life”",ao:"AO1",note:"Short, exact and from the extract."},
{span:"so this begins to change him",ao:"AO1",note:"Comes back to the question at the end."}],
lift:"Look at what the chain is made of, and at the word “forged”."},
{qid:"2019-ss",grade:7,
text:"Marley can frighten Scrooge with his own life. The chain is made of “cash-boxes, keys, padlocks, ledgers, deeds, and heavy purses wrought in steel”, the ordinary contents of an office, so the tools of Scrooge’s work turn into a punishment in front of him. The verb “forged” matters as well. A chain is forged slowly, by hand, “link by link, and yard by yard”, which tells Scrooge that he is making his own at this moment, and that he could stop. Dickens gives him the fear first, and then something to do about it.",
ao:[
{span:"the tools of Scrooge’s work turn into a punishment in front of him",ao:"AO2",note:"Explains the symbol through its details."},
{span:"he is making his own at this moment, and that he could stop",ao:"AO2",note:"Gets a hopeful idea out of a grim verb."},
{span:"the fear first, and then something to do about it",ao:"AO1",note:"Answers how the ghost helps Scrooge to change."}],
lift:"Step back. Why do the ghosts come in this order?"},
{qid:"2019-ss",grade:9,
text:"The ghosts work on Scrooge in an order that matters. Marley threatens, the first Spirit makes him remember, the second makes him look at other people, and the last says nothing at all. Each asks more of him than the one before, until in Stave 4 he is doing the talking, the guessing and the pleading himself. Marley begins this by refusing him comfort: “I have none to give”. Scrooge asks as if comfort were something a business partner could supply, and finds that it is not. It is worth asking whether the ghosts change him or only show him what he already knew, since so much of what they show comes from his own life. Perhaps that is why it works. He can call Marley “an undigested bit of beef”, but he cannot explain away his own sister.",
ao:[
{span:"Each asks more of him than the one before",ao:"AO2",note:"Treats the order of the ghosts as Dickens’s choice."},
{span:"whether the ghosts change him or only show him what he already knew",ao:"AO1",note:"Tests the idea in the question instead of accepting it."},
{span:"he cannot explain away his own sister",ao:"AO1",note:"Ends on a precise contrast that proves the point."}],
lift:"Choose one Spirit, and prove the claim about order with a single word from its stave."},
/* 2018: Scrooge's fears */
{qid:"2018-ss",grade:5,
text:"Dickens shows that Scrooge is afraid of the last Spirit. He says “I fear you more than any spectre I have seen”. This shows that this ghost is worse than the others, because it does not speak and he cannot see its face. The reader feels nervous too.",
ao:[
{span:"Scrooge is afraid of the last Spirit",ao:"AO1",note:"Relevant and clear."},
{span:"because it does not speak and he cannot see its face",ao:"AO1",note:"Gives a reason, which makes this more than a label."},
{span:"The reader feels nervous too",ao:"AO2",note:"An effect. Which words cause it?"}],
lift:"Show the fear in his body, and in what he cannot see."},
{qid:"2018-ss",grade:7,
text:"Dickens makes Scrooge’s fear physical. His “legs trembled beneath him”, so the man who gave all the orders in Stave 1 can no longer give them to his own body. The Phantom is described by what cannot be seen: its garment “concealed its head, its face, its form, and left nothing of it visible save one outstretched hand”. That leaves Scrooge with nobody to bargain with. He is used to people who want something from him, and this Spirit asks for nothing and tells him nothing.",
ao:[
{span:"can no longer give them to his own body",ao:"AO2",note:"Connects one physical detail to his loss of power."},
{span:"described by what cannot be seen",ao:"AO2",note:"Names the method in plain words."},
{span:"nobody to bargain with",ao:"AO1",note:"Explains why this would frighten Scrooge in particular."}],
lift:"Compare this fear with what he was afraid of earlier in his life."},
{qid:"2018-ss",grade:9,
text:"Scrooge’s fears change as the novella goes on, and each change measures how far he has come. Belle tells him “You fear the world too much”, and she means poverty: as a younger man he was frightened, and mistook it for good sense. The fear in this extract is different, because he walks towards it. He tells the Phantom “I know your purpose is to do me good”, and follows it “with a thankful heart” on legs that will hardly carry him. Trembling and thanking at once is what courage looks like in him. By the churchyard the fear has moved again. His question, “Are these the shadows of the things that Will be, or are they shadows of things that May be, only?”, shows a man afraid of losing the chance to be different.",
ao:[
{span:"each change measures how far he has come",ao:"AO1",note:"An argument that can carry a whole essay."},
{span:"Trembling and thanking at once is what courage looks like in him",ao:"AO2",note:"Makes a reading out of two details that seem to disagree."},
{span:"a man afraid of losing the chance to be different",ao:"AO1",note:"Names the last fear exactly, and it is a new one."}],
lift:"Name the fear in one word each time, so the reader can follow the change."},
/* 2017: the Cratchits and the struggles of the poor */
{qid:"2017-ss",grade:5,
text:"Dickens uses the Cratchits to show how hard life is for poor families. Their pudding is small for so many people, but “nobody said or thought it was at all a small pudding for a large family”. This shows that they are proud and do not complain. The reader feels sorry for them and respects them.",
ao:[
{span:"how hard life is for poor families",ao:"AO1",note:"Answers the question in general terms."},
{span:"This shows that they are proud and do not complain",ao:"AO1",note:"A fair explanation of the line."},
{span:"feels sorry for them and respects them",ao:"AO2",note:"Two effects. Say which matters more, and why."}],
lift:"Look at how they avoid saying it, and at what the narrator lets us notice."},
{qid:"2017-ss",grade:7,
text:"The struggle is in what the family will not say. To call the pudding small “would have been flat heresy”, the narrator tells us, and the religious word is a joke with something serious in it: the family holds together by agreeing not to mention what is missing. Dickens lets us see it all the same, down to “a custard-cup without a handle”. At a time when many people said that the poor were poor through their own fault, the Cratchits waste nothing and still have almost nothing. The fault must lie somewhere else.",
ao:[
{span:"The struggle is in what the family will not say",ao:"AO1",note:"A less obvious idea, put in one sentence."},
{span:"a joke with something serious in it",ao:"AO2",note:"Explains the tone of “heresy” as well as its meaning."},
{span:"At a time when many people said that the poor were poor through their own fault",ao:"AO3",note:"Context that shows what the scene is arguing against."}],
lift:"Answer a reader who says the family is too good to be true."},
{qid:"2017-ss",grade:9,
text:"It is easy to call the Cratchits sentimental, and Dickens seems to know it, because he keeps breaking the warmth with numbers and worries. Peter may soon earn “five-and-sixpence weekly”, Martha explains “how many hours she worked at a stretch”, and Mrs Cratchit has had “her doubts about the quantity of flour”. Money runs underneath the happiest scene in the book. One reading is that the family is too good to be true, which lets a comfortable reader feel pity without feeling guilty. Against that, Mrs Cratchit is angry, Martha is worn out, and Bob’s voice trembles when he says that Tiny Tim is growing strong. The struggle is real, and cheerfulness is how they meet it. Scrooge’s question, whether Tim will live, comes straight out of watching them, so the scene does to him what it is meant to do to us.",
ao:[
{span:"he keeps breaking the warmth with numbers and worries",ao:"AO2",note:"A pattern in the scene, proved by three short quotations."},
{span:"lets a comfortable reader feel pity without feeling guilty",ao:"AO1",note:"Takes the other side seriously before answering it."},
{span:"the scene does to him what it is meant to do to us",ao:"AO2",note:"Explains Scrooge’s place in the scene as a method."}],
lift:"Take one of the three details, and stay with it for two sentences."},
/* the specimen paper: Scrooge as an outsider */
{qid:"spec-ss",grade:5,
text:"Dickens presents Scrooge as an outsider because he does not want to be with other people. The narrator says he is “solitary as an oyster”. This simile shows that he is shut up inside himself. Nobody stops to talk to him in the street, and he does not mind.",
ao:[
{span:"because he does not want to be with other people",ao:"AO1",note:"A point with a reason in it."},
{span:"This simile shows that he is shut up inside himself",ao:"AO2",note:"Names a method and explains it."},
{span:"and he does not mind",ao:"AO1",note:"A detail from the text worth making more of."}],
lift:"Look at the repeated negatives, and at what the narrator adds after them."},
{qid:"spec-ss",grade:7,
text:"Dickens makes Scrooge an outsider who has locked the door himself. The list of people who avoid him is long, and it is built from negatives: “No beggars implored him”, “no children asked him what it was o’clock”. They mark out an empty space around him, and even the blind men’s dogs pull their owners out of his way. Then the narrator adds that it was “the very thing he liked”. That turns our pity into something colder, because his loneliness is a choice, and a choice can be judged.",
ao:[
{span:"an outsider who has locked the door himself",ao:"AO1",note:"An image of the pupil’s own that carries the argument."},
{span:"They mark out an empty space around him",ao:"AO2",note:"Says what the repeated negatives do."},
{span:"his loneliness is a choice, and a choice can be judged",ao:"AO1",note:"Moves from the detail to Dickens’s moral point."}],
lift:"Ask who else is outside society here, and what has changed by Stave 5."},
{qid:"spec-ss",grade:9,
text:"Scrooge is an outsider at the centre of things: he is rich, his name is good in business, and yet nobody “ever stopped him in the street”. Dickens uses this to ask who really belongs to a society. The poor, whom some of his readers might have thought of as outside it, are inside it in this novella, with families, songs and neighbours, and the man of property is the one left in the cold. The weather makes the same point, since he “carried his own low temperature always about with him”. By Stave 5 the direction is reversed. He “walked about the streets, and watched the people hurrying to and fro, and patted children on the head”, and the run of verbs puts him back among the crowd that used to step aside for him. All he has had to do is join in.",
ao:[
{span:"an outsider at the centre of things",ao:"AO1",note:"A paradox that opens up the question."},
{span:"whom some of his readers might have thought of as outside it",ao:"AO3",note:"Uses the attitudes of the time to explain the reversal."},
{span:"the run of verbs puts him back among the crowd that used to step aside for him",ao:"AO2",note:"Reads the grammar of Stave 5 against Stave 1."}],
lift:"Add one sentence on the business men in Stave 4, who know him and do not care."}
];
