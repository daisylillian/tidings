/* READ IT IN PARTS (#parts): nine scenes to read aloud. m: the moment; from and to: paragraphs of that stave as the reader numbers them (the first is 1);
   who: one letter for each paragraph that has speech in it, in order ("-" where the marks are the narrator's own). cast: letter to [name, portrait].
   try: something to do twice, in two ways, and what to listen for. The words come from the novella itself; the narrator has everything else.
   The journey checks that the letters and the paragraphs match, and that they agree with every “said Scrooge” in the text. */
const PLAYSCRIPT=[
{id:"uncle",m:"1.2",t:"A merry Christmas, uncle!",from:12,to:43,who:"FSFSFSFSFSFSFSFFSFSFSFSFSFSS",cast:{S:["Scrooge","scrooge"],F:["Fred","fred"]},
 try:["Scrooge says “Good afternoon” again and again. Say it louder each time. Then do it again, and say it more quietly each time.","Which Scrooge is colder? Fred has to stay cheerful through both."]},
{id:"collectors",m:"1.3",t:"Are there no prisons?",from:44,to:65,who:"GSG-GSGSGSGSGSGSGSGS",cast:{S:["Scrooge","scrooge"],G:["The gentleman","collectors"]},
 try:["Ask “Are there no prisons?” as if you want to know. Then ask it as if you have said it many times before.","The words do not change. Listen to what happens to the gentleman’s pauses."]},
{id:"ghost",m:"1.5",t:"I wear the chain I forged in life",from:100,to:148,who:"SMSMSMSMSMSMSMSSMSMSSMSMSMMSMSMSMSMSMSM",own:{104:[2]},cast:{S:["Scrooge","scrooge"],M:["Marley’s Ghost","marley"]},
 try:["Let Scrooge joke bravely all the way to “gravy than of grave”. Then do it with a shake in the voice.","The narrator says why he jokes. Which voice agrees with the narrator?"]},
{id:"belle",m:"2.5",t:"Another idol has displaced me",from:111,to:131,who:"BSBSBSSBSBSBSBSBB",cast:{B:["Belle","belle"],S:["Scrooge, as a young man","scrooge"]},
 try:["Read Belle as angry. Then read her as sorry.","Look at the narrator’s words for her: “softly”, “gently”. Dickens has told you which it is."]},
{id:"toast",m:"3.3",t:"The Founder of the Feast",from:65,to:83,who:"BTSPSPPBCBCBC",cast:{B:["Bob Cratchit","bob"],T:["Tiny Tim","tim"],C:["Mrs Cratchit","mrsc"],S:["Scrooge","scrooge"],P:["The Ghost of Christmas Present","present"]},
 try:["Let Mrs Cratchit be funny. Then let her mean every word.","Bob answers with “My dear” both times. How much can he do with two words?"]},
{id:"children",m:"3.6",t:"Beware this boy",from:137,to:147,who:"SPPSPSP",cast:{S:["Scrooge","scrooge"],P:["The Ghost of Christmas Present","present"]},
 try:["The Spirit asks “Are there no prisons?” Shout it. Then say it exactly as Scrooge did in Stave 1.","One reading is that the second is worse, because Scrooge hears himself."]},
{id:"joe",m:"4.3",t:"Open the bundle, Joe",from:44,to:77,who:"WJWDWDWDWDWJJWJWJWJWJWJWJWWS",cast:{W:["The charwoman","charwoman"],J:["Old Joe","joe"],D:["Mrs Dilber",""],S:["Scrooge","scrooge"]},
 try:["Play it for laughs. Then play it again, with somebody lying still in the middle of the room.","They never say his name. When does your class guess it?"]},
{id:"turkey",m:"5.2",t:"What’s to-day?",from:13,to:29,who:"SBSBSBSBSBSBSBSS",cast:{S:["Scrooge","scrooge"],B:["The boy","boy"]},
 try:["Read it as fast as you can. Then let the boy be suspicious of every question.","In Stave 1 a boy ran away from Scrooge. Should this one know who he is?"]},
{id:"salary",m:"5.5",t:"Bob is late",from:60,to:69,who:"SBSBSS",cast:{S:["Scrooge","scrooge"],B:["Bob Cratchit","bob"]},
 try:["Hide the joke until “raise your salary”. Then let Scrooge nearly laugh on every line.","If we can hear the joke, we are on Scrooge’s side. If we cannot, we are on Bob’s."]}
];
