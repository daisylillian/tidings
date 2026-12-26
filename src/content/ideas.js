/* The themes (the engine calls them IDEAS). Ids: R P G K I T C F. through: the theme stave by stave, each with a bank line.
   Readings are labelled; past question ids are in exam.js. */
const IDEAS=[
{id:"R",name:"Social responsibility",line:"Mankind was my business.",
summary:"Whose job is it to look after the poor? In Stave 1 Scrooge says that prisons and workhouses can do it. Then Marley tells him that people were his business all along, and the Spirits show him Tiny Tim and two starving children. In Stave 5 Scrooge uses his own money and power to help the people he can reach. Ignorance and Want are still out there at the end, and Dickens leaves them to his readers.",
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
stretch:"Does the ending solve the problem the book raises, or only part of it?",pastq:["2017-ss","2020-ss"],pr:["pr-06"]},

{id:"P",name:"Poverty and class",line:"Fifteen copies of his Christian name.",
summary:"Dickens shows poverty in things we can count and touch: one coal on Bob’s fire, a gown turned twice, a goose that has to be stretched with potatoes. He also lets us hear how rich people talk about the poor. The Cratchits really are happy at Christmas, and they really do not have enough. The book asks us to remember both.",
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
stretch:"Why does Dickens make the Cratchits so happy?",pastq:["2020-ss","2017-ss"],pr:["pr-05"]},

{id:"G",name:"Greed and fear",line:"The master-passion, Gain.",
summary:"Belle says that Scrooge’s love of money began with fear: he was afraid of being poor and looked down on. The fear turned into greed, and the greed left him alone. Marley’s chain shows what a life like that weighs. Dickens does not blame business itself. Fezziwig runs a happy one, and Scrooge is still a businessman at the end. He asks how people use their money and power.",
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
stretch:"Is Scrooge greedy, or afraid?",pastq:["2023-ss","2018-ss"],pr:["pr-08"]},

{id:"K",name:"Kindness and generosity",line:"A kind, forgiving, charitable, pleasant time.",
summary:"The book is full of small kindnesses. Fan fetches her brother home, Fezziwig gives a ball, Fred asks his uncle to dinner every single year. Some of them cost money. Others cost time, patience or pride. By the end Scrooge has learnt both sorts: he pays for a turkey and raises Bob’s wages, and he also becomes a friend and a second father.",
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
stretch:"Which kindness in the book costs nothing, and does it matter more or less than the turkey?",pastq:["2025-ss","2021-ss"],pr:["pr-01"]},

{id:"I",name:"Isolation and belonging",line:"Solitary as an oyster.",
summary:"As a boy Scrooge was left alone at school, and as a man he chooses to be alone. Dickens shows where that leads: a body that nobody sits with. The way back is through other people’s doors, and above all through Fred’s. You can be lonely in a crowded city. The lighthouse keepers are miles from anyone, and they are not lonely, because they have each other.",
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
stretch:"Is the oyster’s shell protection or a prison?",pastq:["2022-ss","spec-ss"],pr:["pr-01"]},

{id:"T",name:"Redemption and change",line:"I am not the man I was.",
summary:"The whole book is about one man changing, and Dickens makes us believe it by going slowly. Scrooge pities himself as a boy, then regrets sending a carol singer away, then worries about Tim. Fear of the grave gives him the last push. Stave 5 proves the change by what he does, and by the years he goes on doing it.",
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
stretch:"Could Scrooge have changed without the Ghost of Christmas Yet to Come?",pastq:["2019-ss","2024-ss","spec-ss"],pr:["pr-10"]},

{id:"C",name:"Christmas and community",line:"God bless Us, Every One!",
summary:"Fred says Christmas is the one time of year when people remember that they are all “fellow-passengers”. Dickens shows it being kept in a warehouse, a lighthouse, a ship and a very small house. Some of it is Christian: Marley talks about the Star, and Tim thinks about Jesus healing people. The hard part is keeping it up. Scrooge promises to do it “all the year”.",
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
stretch:"Why does the Ghost of Christmas Present die at the end of one day, and what does Scrooge’s vow answer?",pastq:["2021-ss","2025-ss"],pr:["pr-09"]},

{id:"F",name:"Family and childhood",line:"A solitary child, neglected by his friends.",
summary:"The story moves from one neglected child, the young Scrooge, to a child who is loved, Tiny Tim, and then to two children nobody looks after. Happiness in this book nearly always means a family round a table. Scrooge ends by joining two families he once turned away from: he is Fred’s uncle again, and a “second father” to Tim.",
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
stretch:"Why are there so many children in a ghost story about an old man?",pastq:["2022-ss","2020-ss"],pr:["pr-02"]}
];
