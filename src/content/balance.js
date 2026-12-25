/* BALANCE: Strike a balance (write.ledger). say: a claim somebody could argue about. e: six bank quotations, side "f" (easier to use for it), "a" (against) or
   "e" (it works on either side), t: why. bal: one way to strike the balance, shown after the pupil's own.
   FADE: Lose the frame (write.fade). One move in a paragraph, three goes, less help each time. goes: q (bank id), frame (go 1: [slots]), start (go 2: first
   words only) or jobs (go 3: what the sentences must do); ex: one way of writing it. Quotations in “ ” must be in the novella. */
const BALANCE=[
{id:"fear",say:"Fear changes Scrooge more than kindness does.",th:"T",e:[
 {q:"q55",side:"f",t:"The last Spirit frightens him most, and he promises to change soon after it."},
 {q:"q25",side:"a",t:"Nobody has threatened him yet. He is sorry about the carol singer because he has remembered being a lonely child."},
 {q:"q15",side:"f",t:"The first warning is a frightening one. Marley shows him what he is making for himself."},
 {q:"q29",side:"a",t:"Fezziwig’s kindness teaches him what a master can do for people, and he says so himself."},
 {q:"q66",side:"e",t:"He is terrified and standing by a grave, but he is also reasoning. He has worked out that a life can take another course."},
 {q:"q70",side:"a",t:"The fear is over by now, and he goes on being generous. Joy keeps the change going."}],
 bal:"Although fear of the grave gives Scrooge the last push, kindness has been at work on him since he saw himself as a boy, and it is kindness that lasts."},
{id:"alone",say:"Scrooge is to blame for his own loneliness.",th:"I",e:[
 {q:"q04",side:"f",t:"An oyster shuts itself. The simile makes his loneliness something that he does."},
 {q:"q22",side:"a",t:"He was left there as a child. He did not choose it, and it may have taught him to expect nothing from people."},
 {q:"q32",side:"f",t:"Belle saw it happen. Money took the place of every other hope he had."},
 {q:"q26",side:"a",t:"Fan’s line tells us, gently, that home was once an unkind place."},
 {q:"q06",side:"e",t:"People avoid him, and he likes it that way. But it also shows a whole city that has given up on one man."},
 {q:"q74",side:"f",t:"When he asks to come in, he is let in. He could have asked in any of the years before."}],
 bal:"Although Scrooge was a neglected child, Dickens shows him choosing to stay alone as a man, because Fred’s door was open to him every Christmas."},
{id:"money",say:"The Cratchits show that money does not matter.",th:"P",e:[
 {q:"q41",side:"f",t:"Two tumblers and a cup with no handle do the job. The pleasure comes from the company."},
 {q:"q40",side:"a",t:"“Eked out” means made to go further. Somebody has had to plan so that nobody leaves the table hungry."},
 {q:"q42",side:"f",t:"The child with the least asks a blessing for everybody."},
 {q:"q44",side:"a",t:"Tim may die, and his father cannot pay for a different ending. Love has not been enough to make him well."},
 {q:"q38",side:"e",t:"The ribbons show her spirit. The gown, turned inside out twice to hide the wear, shows how little there is."},
 {q:"q75",side:"a",t:"Once he has changed, Scrooge does more than wish them well. He raises Bob’s wages."}],
 bal:"Although the Cratchits are happier than Scrooge with far less, Dickens does not say that money does not matter, because the want of it nearly costs them Tiny Tim."},
{id:"one",say:"One kind employer is enough to put things right.",th:"R",e:[
 {q:"q77",side:"f",t:"Scrooge changes, and Tim “did not die”. The narrator sets the two side by side."},
 {q:"q50",side:"a",t:"These two are nobody’s children in particular. Nothing Scrooge does in Stave 5 is shown to reach them."},
 {q:"q29",side:"f",t:"An employer decides what every working day feels like. Dickens takes that power seriously."},
 {q:"q51",side:"a",t:"The warning is addressed to everybody. We are never told that the writing on the boy’s brow has been erased."},
 {q:"q16",side:"e",t:"Marley blames himself, so one person’s choices matter. But his word is “Mankind”, which is much bigger than one office."},
 {q:"q75",side:"f",t:"It is a practical promise, and he keeps it. The Cratchits’ lives change that week."}],
 bal:"Although Scrooge’s kindness transforms the Cratchits, Dickens leaves Ignorance and Want where they were, so one good master looks like a beginning and not an answer."},
{id:"laugh",say:"Dickens wants us to laugh at Scrooge.",th:"T",e:[
 {q:"q13",side:"f",t:"He makes a pun about gravy to a ghost. It is funny because we can hear that he is frightened."},
 {q:"q23",side:"a",t:"He is crying for the child he was. It is hard to laugh at that."},
 {q:"q03",side:"e",t:"The insults pile up until the list is funny. But every word in it is about taking from somebody."},
 {q:"q59",side:"a",t:"Three words, and each takes something away from the dead man. There is no joke left here."},
 {q:"q71",side:"f",t:"An old man wants to be a baby. We laugh, and by now he is laughing too."},
 {q:"q24",side:"e",t:"A grown man shouting about a character in a story is funny. It is sad as well, because these were the friends he had."}],
 bal:"Although Scrooge is often ridiculous, Dickens uses the laughter to bring us closer to him, so that by Stave 5 we are laughing with him."},
{id:"fred",say:"Fred does more to save Scrooge than the Spirits do.",th:"K",e:[
 {q:"q08",side:"f",t:"Fred says in Stave 1 what the Spirits spend three staves showing. He had the answer first."},
 {q:"q30",side:"a",t:"Scrooge wants to speak to Bob because of what the first Spirit has just let him see."},
 {q:"q09",side:"f",t:"Fred already thinks of other people as companions on the same journey. Scrooge has to learn it."},
 {q:"q56",side:"a",t:"Fred talks. This Spirit will not say a word, and its silence is what makes Scrooge think for himself."},
 {q:"q74",side:"f",t:"There is a door to knock on because Fred went on asking, year after year."},
 {q:"q37",side:"e",t:"The Spirit calls Scrooge by his name and tells him to come in. It sounds a good deal like Fred."}],
 bal:"Although it takes the Spirits to make Scrooge want to change, Fred gives him somewhere to go when he has."}
];
const FADE=[
{id:"zoom",t:"Zoom in on a word",d:"Choose one word and say what it does.",goes:[
 {q:"q07",frame:"Dickens says that Bob’s fire was so small that [quotation]. The word [word] suggests [what it makes us picture or think], as if [why somebody would keep it like that]. This makes the reader feel [feeling] for Bob, who [what he has to do].",
  ex:"Dickens says that Bob’s fire was so small that “it looked like one coal”. The word “one” suggests that warmth is being counted, as if Scrooge has worked out the least he can give. This makes the reader feel angry for Bob, who has to work beside it."},
 {q:"q49",start:["The word … makes the children seem …","Dickens may want us to feel …, and also …"],
  ex:"The word “wolfish” makes the children seem hungry and dangerous at once, as though need has started to turn them into animals. Dickens may want us to feel sorry for them, and also afraid of what neglect will lead to."},
 {q:"q70",jobs:["Choose one word and quote it.","Say what it suggests here.","Say what it shows about how Scrooge has changed."],
  ex:"“Light” can mean weightless, and Scrooge is giddy with relief. But Marley had to drag a heavy chain, so the word also tells us that Scrooge has put down the weight he was making for himself."}]},
{id:"link",t:"Link two staves",d:"Put a moment beside an earlier one and say what has changed.",goes:[
 {q:"q45",frame:"At this moment [who] [what happens]. Earlier, in Stave [number], [what happened there]. The difference shows that [what has changed in Scrooge], because [reason].",
  ex:"At this moment the Spirit answers Scrooge’s question about Tiny Tim with Scrooge’s own words. Earlier, in Stave 1, Scrooge said them about people he had never met. The difference shows that he can no longer treat the poor as a number, because now he is looking at one of them."},
 {q:"q74",start:["In Stave 1, when Fred …, Scrooge …","By Stave 5 …","This suggests that he has learnt …"],
  ex:"In Stave 1, when Fred invites him to dinner, Scrooge says “Good afternoon!” until he goes away. By Stave 5 he is the one at the door, asking “Will you let me in, Fred?” This suggests that he has learnt what it is to need a welcome."},
 {q:"q76",jobs:["Say what is happening here.","Name the earlier moment that it answers.","Say what the change shows."],
  ex:"Scrooge tells Bob to “buy another coal-scuttle”. In Stave 1 he kept the coal-box in his own room, and Bob’s fire “looked like one coal”. The same small thing now measures his generosity, so the change is something that Bob can feel."}]},
{id:"fold",t:"Fold in the context",d:"Use a fact about 1843 to explain the line, then come straight back to it.",goes:[
 {q:"q10",frame:"Scrooge asks [quotation]. In Dickens’s time, [fact about prisons and the poor]. So a reader in 1843 might [what they would think or feel], because [reason].",
  ex:"Scrooge asks “Are there no prisons?” In Dickens’s time, people could be locked up because they owed money, as Dickens’s own father was. So a reader in 1843 might hear how cruel the question is, because prison could be where being poor led."},
 {q:"q50",start:["By calling the boy Ignorance, Dickens …","This mattered in 1843 because …"],
  ex:"By calling the boy Ignorance, Dickens turns a lack of schooling into a child whom we have to look at. This mattered in 1843 because there was no free school place for every child, and many of the poorest learnt very little."},
 {q:"q39",jobs:["Explain the joke in the line.","Use the fact that a shilling was called a bob.","Say what the reader is meant to notice."],
  ex:"A shilling was called a bob, so “fifteen copies of his Christian name” is a pun that also gives us Bob’s exact wage. The reader smiles, and then thinks about eight people living on fifteen shillings a week."}]},
{id:"aim",t:"Say what Dickens is doing",d:"Name the method, then say what it is for.",goes:[
 {q:"q03",frame:"Dickens uses [method] to present Scrooge as [idea]. He wants the reader to [response], so that later [what happens in the story] will [effect].",
  ex:"Dickens uses a long list to present Scrooge as a man who does nothing but take. He wants the reader to dislike him thoroughly, so that later his change will seem almost impossible, and will matter more."},
 {q:"q48",start:["Dickens puts … beside …","He may be suggesting that …"],
  ex:"Dickens puts “poverty” beside “rich” in one short sentence. He may be suggesting that the Spirit brings people something that money cannot, though he never says that hope is as good as a dinner."},
 {q:"q59",jobs:["Name the pattern in the words.","Say what it does to the reader.","Say why Dickens puts it here in the story."],
  ex:"Dickens builds the line out of three words that begin in the same way, and each one takes something from the dead man: company, tears, love. It sounds like a verdict, and we hear it before Scrooge can bear to ask whose body it is."}]}
];
