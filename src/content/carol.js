/* CAROL: the story as a carol, to the tune of "God Rest You Merry, Gentlemen" (traditional). The words are this guide's own.
   One verse for each stave: three lines of fourteen syllables (eight, then six), then the refrain (eight and four). A hyphen
   splits a word where the tune does, so every syllable has its note; a star marks a word that can be hidden to test yourself.
   why: what the verse leaves for an essay. CAKE: the Twelfth-cake (games.cake), twelve ten-minute jobs. */
const CAROL={
 intro:"Dickens called his book a carol and its chapters staves, which are verses. So here it is as one: a verse for each stave, to the tune of God Rest You Merry, Gentlemen. Learn it and you have the plot in order.",
 boy:"A boy tries to sing this carol at Scrooge’s keyhole in Stave 1. Scrooge picks up a ruler, and the boy runs away.",
 v:[
 {l:["Old *Mar-ley was as dead as nails, and *se-ven win-ters cold,","When Scrooge al-lowed his *clerk one *coal, and would not share his gold;","Then Mar-ley's ghost came drag-ging *chains, with *three more ghosts fore-told."],r:["chains and no joy"],why:"Scrooge is warned before he is shown anything. He is given a chance, and he has to use it."},
 {l:["The first Ghost showed a *lone-ly boy, a-lone and ve-ry small,","And *Fez-zi-wig, who cleared the desks and gave a Christ-mas *ball,","Then *Belle, who said that *gold had come be-tween them af-ter all."],r:["danc-ing and loss"],why:"The past explains Scrooge, but it also shows him the master and the husband he could have been."},
 {l:["The se-cond Ghost was robed in *green, and blessed the poor-est door;","The *Crat-chits praised their lit-tle *goose, and wished for no-thing more;","But *Want and *Ig-no-rance stood there, whom Scrooge could not ig-nore."],r:["plen-ty and want"],why:"Dickens puts the feast and the starving children in the same stave, so readers cannot enjoy one and forget the other."},
 {l:["The last Ghost ne-ver *spoke a word, but poin-ted, dark and tall,","At *thieves who sold a dead man's shirt, and laughed a-bout the haul,","At *Tim's small *crutch, and then a *grave with no one there at all."],r:["si-lence and fear"],why:"Two deaths are set side by side. One is mourned by a whole family, and one by nobody."},
 {l:["Then *bells rang out for Christ-mas Day, and Scrooge both *laughed and cried;","He sent a *tur-key off to Bob, and *Fred's door o-pened wide;","And *Ti-ny Tim, who did not die, had Scrooge close by his side."],r:["com-fort and joy"],why:"Every debt from Stave 1 is paid in Stave 5: to the poor, to Fred and to Bob."}]};
const CAKE={
 intro:"A Twelfth-cake was the big iced cake of Twelfth Night, 6 January. The Ghost of Christmas Present sits among “immense twelfth-cakes” in Stave 3. This one has twelve slices, and each is a ten-minute job. Do them in any order, over the holidays or in the fortnight before an exam.",
 jobs:[
 {s:"lantern",t:"Tell Stave 1",d:"Watch its slides, then go through again and tell the story yourself.",go:"lantern.1"},
 {s:"knocker",t:"Read a scene aloud",d:"Marley’s visit. Give Marley and Scrooge different voices.",go:"read.1.p5"},
 {s:"quill",t:"Learn three lines",d:"Use the first letters until you do not need them.",go:"games.prompt"},
 {s:"hat",t:"Scrooge in five words",d:"One word for each stave, from memory. Then look at the page.",go:"person.scrooge"},
 {s:"chain",t:"Follow one theme",d:"Find responsibility in three different staves.",go:"trace.idea.R"},
 {s:"workhouse",t:"Explain some context",d:"Read one card, close it, and explain it to somebody else.",go:"context"},
 {s:"lens",t:"Explode one line",d:"Choose a line you like. Say what one word in it does.",go:"quotes"},
 {s:"envelope",t:"Then and now",d:"Match the lines in Stave 1 to their answers in Stave 5.",go:"games.thennow"},
 {s:"purse",t:"Fifteen shillings",d:"Feed the Cratchits for three weeks.",go:"games.fifteen"},
 {s:"key",t:"Take a question apart",d:"Choose a past question and find what it really asks.",go:"decode"},
 {s:"paper",t:"Write one paragraph",d:"Ten minutes, one point, two short quotations.",go:"write"},
 {s:"bells",t:"Sing it, then review",d:"Sing the carol with some words missing, then do Review today.",go:"games.carol"}],
 cards:"At a Twelfth Night party each guest drew a character from a hat and had to be that person until midnight. Draw one, and answer as them for a minute without saying who you are.",
 ask:["What did you want from Scrooge, and did you get it?","What does the word “Christmas” mean to you?","Tell us about one evening in the story, as you saw it.","Whose fault is it that people are poor?","What do you own, and what does it say about you?","What would you say to Scrooge at the end?"]};
