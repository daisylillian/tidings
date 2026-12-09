/* The themes (the engine calls them IDEAS). Ids: R P G K I T C F. through: the theme stave by stave, each with a bank line.
   Readings are labelled; past question ids are in exam.js. */
const IDEAS=[
{id:"R",name:"Social responsibility",line:"Mankind was my business.",
summary:"Dickens redefines business as the work people owe one another, then tests it in Scrooge’s personal and professional decisions. Scrooge starts by treating the poor as someone else’s problem: the prisons and workhouses can deal with them. Marley, Tim and the two children make that answer impossible to give again, and in Stave 5 Scrooge uses his own money and power to change the lives within his reach. The ending changes a local set of relationships; the allegory of Ignorance and Want leaves a city-wide problem with the reader.",
through:[
{act:1,moment:"Scrooge points the collectors to the prisons",qid:"q10"},
{act:1,moment:"Marley redefines his business",qid:"q16"},
{act:2,moment:"Scrooge sees an employer’s power",qid:"q29"},
{act:3,moment:"The Spirit returns Scrooge’s words",qid:"q45"},
{act:3,moment:"Ignorance and Want",qid:"q50"},
{act:5,moment:"Scrooge raises Bob’s salary",qid:"q75"}],
readings:[
{label:"One reading: a personal duty",text:"The book asks each reader to act like the changed Scrooge: give, employ fairly, notice the people near you."},
{label:"Another reading: a public duty",text:"Some critics argue that the two children show problems too big for private kindness, so the book also asks for wider change."}],
stretch:"Does the ending solve the problem the book raises, or only part of it?",pastq:["2017-ss","2020-ss"]},

{id:"P",name:"Poverty and class",line:"Fifteen copies of his Christian name.",
summary:"Poverty is experienced through hours, wages, clothes, fuel and food, and through the way wealthy people speak about those who lack them. Bob’s single coal, Mrs Cratchit’s twice-turned gown and the goose eked out with potatoes make need specific. Dickens treats the Cratchits’ happiness as real without pretending it makes their need any smaller, and he sets their table beside Scrooge’s cold one.",
through:[
{act:1,moment:"Bob’s fire",qid:"q07"},
{act:1,moment:"The surplus population",qid:"q11"},
{act:3,moment:"Bob’s wage",qid:"q39"},
{act:3,moment:"A dinner made to stretch",qid:"q40"},
{act:3,moment:"Poor and rich at once",qid:"q48"},
{act:5,moment:"Another coal-scuttle",qid:"q76"}],
readings:[
{label:"One reading: the deserving poor",text:"The Cratchits are good, hard-working and grateful, which makes their poverty feel unjust."},
{label:"Another reading: beyond deserving",text:"Ignorance and Want are not charming at all. Dickens asks for help for the poor whether or not they are likeable."}],
stretch:"Why does Dickens make the Cratchits so happy?",pastq:["2017-ss","2020-ss"]},

{id:"G",name:"Greed and fear",line:"The master-passion, Gain.",
summary:"Greed in the book grows from fear of being vulnerable, then leaves Scrooge blind to other people’s vulnerability. Belle traces his love of Gain to fear of the world. Marley’s chain shows what a life of grasping weighs, and the unvisited deathbed shows what it leaves behind. Commerce itself is not the villain: Fezziwig and the changed Scrooge keep doing business. What the book tests is how wealth and power are used.",
through:[
{act:1,moment:"The old sinner",qid:"q03"},
{act:1,moment:"Marley’s chain",qid:"q15"},
{act:2,moment:"Belle’s golden idol",qid:"q31"},
{act:2,moment:"Gain takes over",qid:"q32"},
{act:4,moment:"A cheap funeral",qid:"q57"},
{act:4,moment:"The merciless creditor",qid:"q61"}],
readings:[
{label:"One reading: greed punished",text:"Marley and the vision of Scrooge’s death show where greed leads."},
{label:"Another reading: greed as fear",text:"Belle sees a frightened young man. Dickens asks readers to understand greed as well as condemn it."}],
stretch:"Is Scrooge greedy, or afraid?",pastq:["2023-ss"]},

{id:"K",name:"Kindness and generosity",line:"A kind, forgiving, charitable, pleasant time.",
summary:"Small acts of kindness gain weight through repetition across the book: Fan fetching her brother, Fezziwig’s ball, Fred’s invitations, Tim’s blessing. Eventually kindness includes money, working conditions and lasting attention. Some kindness costs money; some costs time, patience, pride or a willingness to be laughed at. Scrooge learns both kinds.",
through:[
{act:1,moment:"Fred’s defence of Christmas",qid:"q08"},
{act:2,moment:"Scrooge wishes he had given",qid:"q25"},
{act:2,moment:"Fezziwig ends work",qid:"q28"},
{act:3,moment:"The Spirit’s welcome",qid:"q37"},
{act:5,moment:"The prize turkey",qid:"q72"},
{act:5,moment:"A second father",qid:"q77"}],
readings:[
{label:"One reading: kindness rewards the giver",text:"Scrooge is happiest when he gives. Kindness is good for the giver as well as the receiver."},
{label:"Another reading: kindness is a duty",text:"Fred and Fezziwig do not give to feel good. Dickens shows kindness as what people owe each other."}],
stretch:"Which kindness in the book costs nothing, and does it matter more or less than the turkey?",pastq:["2025-ss","2021-ss"]},

{id:"I",name:"Isolation and belonging",line:"Solitary as an oyster.",
summary:"As a neglected boy Scrooge learns to withdraw, and the book shows him where that habit leads. The oyster, the empty street and the dark rooms become the solitary child at school, then a body no one watches over. The way back is through other people’s doors: Fred’s, above all. Belonging has little to do with crowds: the two lighthouse keepers are far from everyone and still warm, while a crowded city can leave a man uncared for.",
through:[
{act:1,moment:"The oyster",qid:"q04"},
{act:1,moment:"Nobody stops him",qid:"q06"},
{act:2,moment:"The solitary child",qid:"q22"},
{act:2,moment:"Quite alone in the world",qid:"q33"},
{act:4,moment:"The deserted deathbed",qid:"q59"},
{act:5,moment:"At Fred’s door",qid:"q74"}],
readings:[
{label:"One reading: chosen isolation",text:"Scrooge pushes people away. His loneliness is his own doing."},
{label:"Another reading: learnt isolation",text:"The neglected boy learnt to expect nothing from people. Stave 2 asks for sympathy as well as judgement."}],
stretch:"Is the oyster’s shell protection or a prison?",pastq:["2022-ss"]},

{id:"T",name:"Redemption and change",line:"I am not the man I was.",
summary:"The book is built around a change, and it gives that change causes, stages and proof. A chain forged link by link shows how habits harden; the conditional future (“Will” or “May”) shows they can still be broken. Scrooge’s change starts early, in pity for his younger self, and Stave 5 measures it through actions and years, not only feelings. Fear is a strong motive, but the anonymous gift and the care for Tim suggest the change grows beyond it.",
through:[
{act:1,moment:"The chain forged in life",qid:"q15"},
{act:2,moment:"The first regret",qid:"q25"},
{act:4,moment:"Will be, or May be",qid:"q65"},
{act:4,moment:"The vow",qid:"q68"},
{act:5,moment:"Time to make amends",qid:"q69"},
{act:5,moment:"Keeping Christmas well",qid:"q79"}],
readings:[
{label:"One reading: a Christian redemption",text:"Repentance, judgement and a second chance: the book uses the language of salvation."},
{label:"Another reading: a social reform",text:"The proof of change is wages, coal and care. The book can be read as being about employers and neighbours in this life."}],
stretch:"Could Scrooge have changed without the Ghost of Christmas Yet to Come?",pastq:["2019-ss","2024-ss","spec-ss"]},

{id:"C",name:"Christmas and community",line:"God bless Us, Every One!",
summary:"Christmas is the occasion for the relationships Fred describes: people of every rank seeing each other as fellow travellers. Dickens shows it kept in many places, from Fezziwig’s warehouse to a lighthouse and a ship. He draws on Christian meaning (Marley’s Star, Tim’s hope about church) and turns it into obligations to living people. The Spirit’s short life and Scrooge’s vow to keep Christmas “all the year” ask whether that spirit can survive the season.",
through:[
{act:1,moment:"Fellow-passengers to the grave",qid:"q09"},
{act:1,moment:"The Star and the poor abode",qid:"q17"},
{act:3,moment:"Plenty’s horn",qid:"q35"},
{act:3,moment:"Tim’s blessing",qid:"q42"},
{act:3,moment:"The lighthouse",qid:"q47"},
{act:5,moment:"The last blessing",qid:"q80"}],
readings:[
{label:"One reading: a religious festival",text:"The book roots its kindness in the Nativity and in Christ’s healing."},
{label:"Another reading: a festival of fellowship",text:"Fred says Christmas would be good even setting aside its sacred meaning. The book is open to both."}],
stretch:"Why does the Ghost of Christmas Present die at the end of one day, and what does Scrooge’s vow answer?",pastq:["2021-ss","2025-ss"]},

{id:"F",name:"Family and childhood",line:"A solitary child, neglected by his friends.",
summary:"Dickens moves from one neglected child (the young Scrooge) to a family that loves a vulnerable child (the Cratchits), then to two children who stand for everyone neglected. Family is the book’s measure of happiness: Fan, Belle’s home, the Cratchits and Fred’s table. Scrooge ends by joining families he refused, as Fred’s uncle and as a “second father” to Tim.",
through:[
{act:2,moment:"Left at school",qid:"q22"},
{act:2,moment:"Fan brings him home",qid:"q26"},
{act:3,moment:"The crutch without an owner",qid:"q44"},
{act:3,moment:"Ignorance and Want",qid:"q49"},
{act:4,moment:"My little, little child",qid:"q63"},
{act:5,moment:"A second father",qid:"q77"}],
readings:[
{label:"One reading: the family as a refuge",text:"Warm families are where the book’s goodness lives."},
{label:"Another reading: children as a test",text:"Every child in the book, from the boy at school to Want, tests how adults use their power."}],
stretch:"Why are there so many children in a ghost story about an old man?",pastq:["2022-ss","2020-ss"]}
];
