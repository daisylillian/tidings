/* Find and fix, and Two questions, one extract (Write, #write.fix; fifth pass, 9 Dec 2026). After Hereafter's Find and fix,
   built on what AQA's examiner reports for 2023 to 2025 say goes wrong in answers on A Christmas Carol: retelling, context
   bolted on, labels with nothing behind them, vague messages about kindness, methods named and not explained.
   FIX_TYPES: the kinds of mistake, [name, what it means].
   FIXIT: an answer in paragraphs of sentences {t, k, why, fix}. k is the kind of mistake, or absent for a sentence that does
   its job; why says what is wrong (or right); fix is a better sentence. A misquote's t is wrong on purpose, so the quotation
   check skips t when k is "misquote"; every other quotation must be exact. pq: the past question (PASTQ id).
   TWOQ: one extract, two past questions, and lines from the extract; to is 0 (the first question), 1 (the second) or 2 (both). */
const FIX_TYPES={
 retell:["Retelling the story","Says what happens, in order, with no point about it. Examiners in 2024 saw answers that recounted the plot instead of naming the lessons."],
 bolt:["Context bolted on","A true fact about Dickens or the 1840s that does nothing for the argument. Examiners in 2023 saw biography and book prices crowd out the answer."],
 label:["A label with nothing behind it","A big claim, such as Dickens is a socialist, with no line or moment to back it up. Examiners in 2025 said labels like this lacked precision."],
 vague:["Too vague","This shows… or be kind to everyone, with nothing precise after it. Which kindness, to whom, and how does Dickens show it?"],
 spot:["Method spotted, not explained","Names a technique and stops. What does it do, here, to this idea?"],
 misquote:["Misused quotation","The wrong words, or the wrong speaker."],
 fact:["Wrong fact","Gets something about the novella wrong."],
 task:["Off the question","Could be true, but it does not answer the question asked."]};
const FIXIT=[
 {id:"greed",n:"Greed",pq:"2023-ss",p:[
  [{t:"Dickens presents greed as something that slowly replaces love, so that by Belle’s scene Scrooge has already lost the one person who might have saved him.",why:"A clear argument that answers the question in one sentence."},
   {t:"Belle’s judgement that «Another idol has displaced me» casts money as a false god, and the religious word idol suggests that greed has become a kind of worship.",why:"An exact quotation, a word zoomed in on, and what it suggests."},
   {t:"Belle tells Scrooge she is releasing him, and he does not argue, and then she leaves, and later we see her married with lots of children.",k:"retell",why:"Four events in order and no idea about any of them.",fix:"Scrooge barely argues when she releases him: greed has made him unable even to fight for what he loves, and Dickens later shows Belle’s full, noisy home as the life he gave up."},
   {t:"Dickens was born in 1812, and in 1824 his father was sent to the Marshalsea, a prison for people in debt.",k:"bolt",why:"True, but it is a fact about Dickens, not a point about greed in the novella.",fix:"Belle’s diagnosis, «You fear the world too much», suggests that Scrooge’s greed began as fear of being poor, a fear Dickens knew from his own family’s debts."}],
  [{t:"This shows that Dickens is a socialist who hated rich people.",k:"label",why:"A label with nothing behind it, and not true to the novella: Fezziwig is rich and generous.",fix:"Dickens does not condemn wealth itself: Fezziwig spends his on joy, so the target is greed that cuts a man off from other people."},
   {t:"Marley’s chain, made of «cash-boxes, keys, padlocks, ledgers, deeds, and heavy purses», shows greed’s effect after death: the things he loved now weigh him down.",why:"A precise quotation used for a precise point about effects."},
   {t:"Dickens uses a list in Stave 1 to describe Scrooge.",k:"spot",why:"Names the method and stops. What does the list do?",fix:"The list «squeezing, wrenching, grasping, scraping, clutching, covetous» piles up words for taking, so the sentence itself seems to grab."},
   {t:"Scrooge shows his greed when he says «Bah! Christmas is a humbug!»",k:"misquote",why:"Not his words. He says “Bah!” then “Humbug!”, and they are about Christmas, not money.",fix:"Scrooge’s «Bah!» and «Humbug!» dismiss Christmas in two words, as if anything that cannot be counted must be a fraud."},
   {t:"By the end the effects of greed are reversed: Scrooge buys «the prize Turkey» for the Cratchits, turning money into food and warmth.",why:"A link to the ending that shows the effect changing."}]]},
 {id:"lessons",n:"The lessons",pq:"2024-ss",p:[
  [{t:"Dickens presents Scrooge’s lessons as a sequence, each Spirit teaching something the last one could not.",why:"A clear argument about how the lessons are presented."},
   {t:"Scrooge is a very interesting character, and readers enjoy the story because it has ghosts in it.",k:"task",why:"It may be true, but it says nothing about the lessons Scrooge learns.",fix:"The first lesson, from the Ghost of Christmas Past, is that Scrooge was once able to feel, which is why he can still change."},
   {t:"When Scrooge sees his younger self alone at school and cries «Poor boy!», he learns pity by feeling it for himself first.",why:"Names a lesson and shows how Dickens presents it."},
   {t:"Then the Ghost of Christmas Present takes him to the Cratchits’ house, where they have a small goose and a pudding, and Tiny Tim says God bless us.",k:"retell",why:"What happens, in order. Which lesson does the visit teach?",fix:"At the Cratchits’ table Scrooge learns that a family can be rich in love on a clerk’s wage, which overturns his idea that worth is counted in money."}],
  [{t:"The Ghost of Christmas Yet to Come warns Scrooge that «Mankind was my business».",k:"misquote",why:"Wrong speaker. Marley says it in Stave 1, and the last Spirit never speaks.",fix:"Marley’s cry that «Mankind was my business» is the lesson the whole novella teaches, and the silent Phantom later shows what happens to a man who ignores it."},
   {t:"In Stave 4 Scrooge watches Tiny Tim’s funeral.",k:"fact",why:"There is no funeral scene. He sees the family grieving at home, and hears that Bob has been to see the place where Tim will be buried.",fix:"In Stave 4 Scrooge sees the Cratchits grieving for Tim, and Bob’s visit to the room upstairs makes the loss quiet and close."},
   {t:"The last lesson becomes a promise: Scrooge vows «I will live in the Past, the Present, and the Future».",why:"An exact quotation that ties the lessons together."},
   {t:"This shows he has learned his lesson.",k:"vague",why:"Which lesson? Learned how?",fix:"His vow names all three Spirits, which suggests that he has learned to hold memory, pity and consequence together, and not simply to fear his own grave."}]]},
 {id:"kindness",n:"Kindness",pq:"2025-ss",p:[
  [{t:"Dickens presents kindness as something that costs little and gives a great deal, to the giver as much as to the one who receives it.",why:"A clear, specific argument."},
   {t:"Dickens wants us to be kind to everyone at Christmas.",k:"vague",why:"The vague message the 2025 report warned about. Kindness from whom, to whom, and how?",fix:"Dickens suggests that kindness from employers matters most, because they hold power over other people’s happiness, as Scrooge realises at Fezziwig’s ball."},
   {t:"Watching the ball, Scrooge admits that Fezziwig «has the power to render us happy or unhappy».",why:"An exact quotation from a moment of change."},
   {t:"Dickens uses the rule of three here.",k:"spot",why:"Names a method and stops. What does it show about kindness?",fix:"Scrooge adds that this power lies «in words and looks», so kindness does not even need money, which takes away his own excuse."}],
  [{t:"Prince Albert made Christmas trees fashionable in England in the 1840s.",k:"bolt",why:"Christmas trees appear nowhere in the novella, and the fact is not linked to kindness.",fix:"Fred calls Christmas «a kind, forgiving, charitable, pleasant time», so Dickens makes kindness the meaning of the season while its customs were still being settled."},
   {t:"In Stave 5, «I’ll raise your salary» makes Scrooge’s kindness practical: it is help that changes a family’s life.",why:"A precise point about what kind of kindness it is."},
   {t:"Scrooge sends the turkey to the Cratchits and signs the card so that they know it is from him.",k:"fact",why:"He sends it secretly: he says Bob “sha’n’t know who sends it”.",fix:"Scrooge sends the turkey secretly, laughing that Bob «sha’n’t know who sends it», so this kindness asks for nothing back."},
   {t:"For Dickens, kindness is shown in what a person does, which is why the novella ends with a list of the good things Scrooge did.",why:"A conclusion that answers the question."}]]}
];
const TWOQ=[
 {x:"x5",qs:["2023-ss","2022-ss"],hint:"Ask of each line: is it about money and wanting more, about being cut off from others, or both?",lines:[
  {q:"an eager, greedy, restless motion in the eye",to:0,why:"Greedy says it outright, and restless suggests greed is never satisfied."},
  {q:"Another idol has displaced me",to:2,why:"For greed, money is the idol. For isolation, this is the moment he loses the one person close to him."},
  {q:"A golden one.",to:0,why:"Three words that name gold as the rival. A greed line."},
  {q:"He was not alone, but sat by the side of a fair young girl",to:1,why:"Not alone, for the last time in his past. An isolation line: we know what comes next."},
  {q:"You fear the world too much",to:2,why:"Greed grows from fear of poverty, and that fear keeps him from trusting anyone. It serves both."},
  {q:"the master-passion, Gain, engrosses you",to:0,why:"Gain, with a capital, rules him like a passion. A greed line."},
  {q:"She shook her head.",to:1,why:"No words at all: the gap between them is already too wide. An isolation line."},
  {q:"I am not changed towards you.",to:1,why:"He cannot see how far away he has gone, which is what isolation does. Better for isolation."}]},
 {x:"x2",qs:["2020-ss","spec-ss"],hint:"Ask of each line: does it show what the poor suffer, or how Scrooge stands apart from everyone, or both?",lines:[
  {q:"Many thousands are in want of common necessaries",to:0,why:"Numbers and need: the scale of suffering. A line about the poor."},
  {q:"Are there no prisons?",to:2,why:"It shows where the poor end up, and how coldly Scrooge places himself outside their lives. Both."},
  {q:"The Treadmill and the Poor Law are in full vigour, then?",to:0,why:"Names the system the poor were pushed into. A line about the poor."},
  {q:"when Want is keenly felt, and Abundance rejoices",to:0,why:"Sets the poor against the rich at Christmas. A line about suffering."},
  {q:"I wish to be left alone",to:1,why:"His wish is to be outside society. An outsider line."},
  {q:"I don’t make merry myself at Christmas",to:1,why:"He stands outside the season everyone else shares. An outsider line."},
  {q:"those who are badly off must go there",to:2,why:"The poor are sent away, and so is any duty Scrooge has to them. Both."}]}
];
