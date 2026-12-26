/* Writing tools: THESIS (thesis builder parts), UPGRADES (sentence upgrade), REVISE_TASKS (Draft, revise, compare), AOCHECK (paragraphs to practise on).
   Quotations in “ ” must be in the novella. Shapes and timings are advice, not AQA rules. */
const THESIS={
 frames:[
  {k:"a",label:"Dickens presents … as …",t:"Dickens presents {focus} as {role}, using {method} to suggest {purpose}."},
  {k:"b",label:"Through …",t:"Through {focus}, Dickens uses {method} to argue {purpose}."},
  {k:"c",label:"How far …",t:"To a large extent, {focus} shows {purpose}, because Dickens uses {method} to make the reader see it."}],
 /* how each method reads inside the sentence */
 how:{motif:"a repeated image",symbol:"a symbol",contrast:"contrast",foil:"a contrast between two people",repetition:"repetition",allegory:"allegory","cyclical-structure":"a story that comes back to where it began","narrative-voice":"the narrator’s voice"},
 methods:["motif","symbol","contrast","foil","repetition","allegory","cyclical-structure","narrative-voice"],
 roles:{changes:"someone who learns, slowly and then completely",unchanged:"a fixed point that shows up Scrooge",between:"someone whose fate depends on another’s choices"},
 personRoles:{scrooge:"a man who learns, slowly and then completely",marley:"a warning of what Scrooge will become",fred:"the warmth Scrooge has shut out",bob:"the cost of Scrooge’s meanness, borne cheerfully",mrsc:"a mother who will not pretend to forgive",tim:"the child whose life depends on Scrooge’s choices",fan:"the love Scrooge once had and lost",fezziwig:"the employer Scrooge could have been",belle:"the life Scrooge gave up for money",past:"memory, gentle and unsparing",present:"plenty that must be shared",future:"the silence at the end of a wasted life",children:"society’s neglected children, made visible"},
 ideaRoles:{R:"a debt everyone owes, whether they admit it or not",P:"something measured in coal, clothes and food",G:"a fear that hardens into a habit",K:"a choice that costs time and pride as well as money",I:"a shell that protects and imprisons",T:"a chain that can still be broken",C:"a practice to keep all the year",F:"the measure of how adults use their power"},
 purposes:{
  R:["that every person is responsible for the welfare of others","that business should serve people"],
  P:["that poor people are real people with names and families","that the rich must see the poor as people"],
  G:["that greed shuts a person off from love and from other people","that greed grows from fear and can be undone"],
  K:["that small acts of kindness change lives","that kindness is a duty as well as a pleasure"],
  I:["that isolation is a choice that harms the chooser","that belonging must be offered and accepted"],
  T:["that anyone can change if they choose to","that change must be proved in action and over time"],
  C:["that the spirit of Christmas should last all year","that Christian charity means caring for the poor now"],
  F:["that neglected children become a whole society’s problem","that love in a family matters more than wealth"]}
};
const UPGRADES=[
{id:"u01",m:"1.1",weak:"Scrooge is mean.",
 better:{t:"Scrooge is presented as mean: Bob’s fire is so small “it looked like one coal”.",moves:["Add a quotation"]},
 best:{t:"Dickens turns Scrooge’s meanness into a condition of Bob’s work: the hyperbole of a fire that “looked like one coal” is comic and cruel at once, and it sets up the new coal-scuttle of Stave 5.",moves:["Zoom in on a word","Say what it does","Link to a later moment"],ao:["AO1","AO2"]}},
{id:"u02",m:"4.7",weak:"Scrooge changes at the end.",
 better:{t:"By the end Scrooge says “I am not the man I was.”",moves:["Add a quotation"]},
 best:{t:"Dickens proves Scrooge’s change in action as well as words: the vow “I will honour Christmas in my heart” becomes a raise for Bob and care for Tim, so we can judge the change over years.",moves:["Set two moments side by side","Say what the contrast shows"],ao:["AO1","AO2"]}},
{id:"u03",m:"3.3",weak:"The Cratchits are poor but happy.",
 better:{t:"The Cratchits are happy even though the goose is “Eked out by apple-sauce and mashed potatoes”.",moves:["Add a quotation"]},
 best:{t:"The verb “Eked” lets the reader feel the work of making food enough, so the Cratchits’ happiness is real but never makes their poverty smaller.",moves:["Zoom in on a word","Hold two ideas together"],ao:["AO1","AO2"]}},
{id:"u04",m:"3.6",weak:"Dickens wanted to help the poor.",
 better:{t:"Dickens wanted readers to help the poor, which is why the Spirit shows Ignorance and Want.",moves:["Tie context to a moment"]},
 best:{t:"Written after reports on child labour exposed conditions in mines and workshops, the allegory of Ignorance and Want makes the reader look at neglected children, and the Spirit’s “Doom, unless the writing be erased” leaves the choice with society.",moves:["Context that changes the reading","Say who must act"],ao:["AO1","AO3"]}},
{id:"u05",m:"1.2",weak:"Fred is nice.",
 better:{t:"Fred is kind and calls Christmas “a kind, forgiving, charitable, pleasant time”.",moves:["Add a quotation"]},
 best:{t:"Dickens makes Fred a foil to his uncle: the easy list “kind, forgiving, charitable, pleasant” offers everything Scrooge refuses, and Fred’s refusal to quarrel puts that forgiveness into practice.",moves:["Name the method","Say what it does"],ao:["AO1","AO2"]}}];
const REVISE_TASKS=[
{k:"zoom",h:"Zoom in",t:"Choose one word in your quotation and give it a sentence of its own: what does that word suggest, and why that word and not another?",
 was:"Bob’s fire is so small that “it looked like one coal”. This shows Scrooge is mean.",
 now:"Bob’s fire is so small that “it looked like one coal”. [[The word ‘one’ suggests that Scrooge counts everything, even the warmth he allows another person.]]"},
{k:"second",h:"A second reading",t:"Add a sentence that offers a different reading of the same line, then say which has more evidence.",
 was:"Bob’s fire is so small that “it looked like one coal”. This shows Scrooge is mean to his clerk.",
 now:"Bob’s fire is so small that “it looked like one coal”. This shows Scrooge is mean to his clerk. [[It may also show that he treats himself no better, because his own is “a very small fire”. That reading explains more of his life.]]"},
{k:"verbs",h:"Sharper verbs",t:"Swap every ‘shows’ for a more exact verb: suggests, exposes, undercuts, softens, insists, hints.",
 was:"The single coal shows Scrooge’s power over Bob and shows how little he cares.",
 now:"The single coal [[exposes]] Scrooge’s power over Bob and [[hints]] at how little he cares."},
{k:"context",h:"Context that matters",t:"Add one piece of context that changes how a line reads. Ask: so what does that make the line mean?",
 was:"Bob’s fire is so small that “it looked like one coal”. Bob is cold but he does not complain.",
 now:"Bob’s fire is so small that “it looked like one coal”. [[In 1843 there was no unemployment pay for a clerk who lost his place, and after that came the workhouse.]] So Bob’s silence [[is not weakness. He cannot afford to complain.]]"},
{k:"link",h:"Link to the whole novella",t:"Add a sentence that links this moment to an earlier or later stave, with a short quotation from it.",
 was:"Bob’s fire is so small that “it looked like one coal”. This shows how mean Scrooge is in Stave 1.",
 now:"Bob’s fire is so small that “it looked like one coal”. [[By the end of Stave 5 he is telling Bob to “buy another coal-scuttle”, so the fire measures how far he has changed.]]"},
{k:"cut",h:"Cut it down",t:"Cut ten words that do nothing. Look first at sentences that retell the story.",
 was:"In this part of the story Scrooge is in his office and Bob is in the next room and he is cold because the fire is very small, and this shows that Scrooge is mean.",
 now:"Bob’s tiny fire shows how mean Scrooge is."}];
/* AO check: paragraphs to practise on */
const AOCHECK={
 /* paragraphs to practise on: jobs and why go sentence by sentence (p point, q evidence, e what the words do, c context, l elsewhere, r tells the story) */
 examples:[
 {name:"A clear one",text:"Dickens presents Scrooge as a man who measures out warmth. Bob’s fire is so small that “it looked like one coal”, and the word “one” suggests that Scrooge has counted it. The narrative voice may make the reader laugh first and feel uncomfortable afterwards. By the end of the novella Scrooge tells Bob to “buy another coal-scuttle”, so the same object shows how far he has changed.",
  jobs:[["p"],["q","e"],["e"],["q","l"]],why:["It has an idea in it: warmth is something he measures.","It quotes, then chooses one word and explains it.","It says how the joke works on us.","It finds the coal again in Stave 5 and says what is different."],
  say:"There is no context, and it is still a clear paragraph. A fact would earn its place only if it changed how the coal reads."},
 {name:"The storyteller",text:"Scrooge is in his office on Christmas Eve. Bob is cold, so he tries to get warm at the candle. Then Fred comes in and asks Scrooge to dinner, but he says no. This shows that Scrooge is mean.",
  jobs:[["r"],["r"],["r"],["p"]],why:["It says where he is.","It is a good moment to choose, but nothing is said about it yet.","It says what happens next.","At last, an idea. It would be better first, with the candle as its evidence."],
  say:"Everything here is true, and most of it is story. Start with the last sentence, keep the candle, and cut the rest."},
 {name:"The collector",text:"At the start of the novella Scrooge is cold and lonely. He is “hard and sharp as flint”, “secret, and self-contained” and “solitary as an oyster”. He also “carried his own low temperature always about with him”. This shows that he does not like other people.",
  jobs:[["p"],["q"],["q"],["p"]],why:["A clear start.","Three good quotations, and not a word about any of them.","A fourth. One of these would be enough.","It says ‘this shows’, but which words show it, and how?"],
  say:"Four quotations and no explanation. Keep the oyster, cross out the other three, and spend the space on what a shell is for."},
 {name:"The historian",text:"Dickens shows that the poor suffered in Victorian times. The Poor Law Amendment Act was passed in 1834, and after that a lot of help was given only inside a workhouse. Dickens’s own father was sent to a debtors’ prison in 1824. Scrooge asks the collectors, “Are there no prisons?”, so he would rather pay for a cell than for a dinner.",
  jobs:[["p"],["c"],["c"],["q","e"]],why:["It is true, but it could be about any book of the time.","True. Which line does it help with?","True, and about Dickens. It has nothing to do with the novella yet.","Now the facts could do some work, because he names a prison himself."],
  say:"The context is in one lump, before there is a line for it to explain. Begin with Scrooge’s question, then add the one fact that makes it sound worse."},
 {name:"A Grade 9 one",text:"The phrase “surplus population” can be read as Scrooge’s defence: if the poor are an excess, their suffering is somebody else’s problem. Dickens refuses him that comfort. In Stave 3 the Ghost lends the same words to Tiny Tim’s empty place, so the idea is forced to wear a face that Scrooge has begun to care about. The structure, not only the vocabulary, carries the argument: greed lets a man stop seeing, and the book is built to make him see.",
  jobs:[["p","q","e"],["p"],["l","e"],["p","e"]],why:["Three jobs in one sentence. The phrase, what it does for him, and an argument about it.","Short, and it turns the argument round.","The same words, two staves later. That is structure used as evidence.","It ends on a bigger idea than it began with."],
  say:"No sentence tells the story, and there is no separate context sentence. The grade is our judgement, not AQA’s."}]
};
