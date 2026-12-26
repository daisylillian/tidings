/* New Year resolutions (games.resolve). Each one is invented for this guide: nobody in the novella writes a resolution.
   who a character id, name if it differs from the character's own; also the wrong names (character ids); t the resolution;
   keep "yes" or "no"; line the words that prove it, from the novella; st its stave; not two lines that do not; why the reason.
   MINE: small resolutions about revision, one to choose. go is the page each one opens. */
const RESOLVE={
 intro:"If they had each written a New Year resolution, whose would this be, and would they keep it? The resolutions are made up. The proof is in the novella.",
 cards:[
 {id:"marley",who:"marley",name:"Jacob Marley, while he was alive",also:["fezziwig","bob","collectors"],t:"I will go out and walk among other people. I will start as soon as the accounts are finished.",keep:"no",
  st:1,line:"My spirit never walked beyond our counting-house",not:["Marley was dead: to begin with.","There’s more of gravy than of grave about you"],
  why:"The accounts are never finished. He has to do his walking as a ghost, when he can no longer help anybody he sees."},
 {id:"before",who:"scrooge",name:"Scrooge, on Christmas Eve",also:["joe","marley","fred"],t:"I will change nothing. My habits are cheap, and they suit me.",keep:"no",
  st:4,line:"I am not the man I was.",not:["Darkness is cheap, and Scrooge liked it.","solitary as an oyster"],
  why:"This one lasts for a single night. It is the only broken resolution here that anybody would celebrate."},
 {id:"fred",who:"fred",also:["bob","fezziwig","present"],t:"I will ask him again next Christmas, whatever he says to me this time.",keep:"yes",
  st:3,line:"I mean to give him the same chance every year",not:["Will you let me in, Fred?","a kind, forgiving, charitable, pleasant time"],
  why:"He says it at his own party, to guests who are laughing at his uncle. When Scrooge does come, the door is already open to him."},
 {id:"bob",who:"bob",also:["fred","scrooge","tim"],t:"I will be at my desk by nine every morning, with no excuses.",keep:"no",
  st:5,line:"He was full eighteen minutes and a half behind his time.",not:["it looked like one coal","My little, little child!"],
  why:"He is late on the day after Christmas because he was “making rather merry” the night before. Dickens turns the one time he breaks a rule into the scene where he is given a rise."},
 {id:"mrsc",who:"mrsc",also:["belle","fan","joe"],t:"I will keep what I think of Mr Scrooge to myself, at least in front of the children.",keep:"no",
  st:3,line:"The Founder of the Feast indeed!",not:["God bless us every one!","we shall not quarrel easily among ourselves"],
  why:"She drinks his health in the end, but only for Bob’s sake and the day’s. Her anger tells the reader something that Bob is too gentle to say."},
 {id:"belle",who:"belle",also:["fan","mrsc","fred"],t:"I will not marry a man who loves money more than he loves me.",keep:"yes",
  st:2,line:"the master-passion, Gain, engrosses you",not:["But she had a large heart!","Father is so much kinder than he used to be"],
  why:"She says this to Scrooge and lets him go. Later the Spirit shows her married to somebody else, in a noisy house full of children."},
 {id:"fezziwig",who:"fezziwig",also:["scrooge","fred","collectors"],t:"Nobody who works for me will do a stroke of work on Christmas Eve.",keep:"yes",
  st:2,line:"No more work to-night.",not:["He has the power to render us happy or unhappy","A great many back-payments are included in it"],
  why:"He closes the warehouse himself and has the floor cleared for dancing. It costs him a few pounds, and Scrooge remembers it all his life."},
 {id:"tim",who:"tim",also:["bob","fan","children"],t:"I will help people to remember what Christmas is about.",keep:"yes",
  st:3,line:"who made lame beggars walk, and blind men see",not:["a crutch without an owner, carefully preserved","unwatched, unwept, uncared for"],
  why:"Bob repeats what he said on the way home from church. The narrator then gives his blessing to every reader in the last line of the book."},
 {id:"present",who:"present",also:["fezziwig","past","fred"],t:"I will share what I have with everybody, and give most to the people who have least.",keep:"yes",
  st:3,line:"To any kindly given. To a poor one most.",not:["he pocketed on Saturdays but fifteen copies of his Christian name","a ray of brightness on the awful sea"],
  why:"Scrooge has asked which dinners the Spirit blesses with his torch. One reading: Dickens is telling his own readers who to help first."},
 {id:"after",who:"scrooge",name:"Scrooge, on Christmas morning",also:["fred","fezziwig","bob"],t:"I will look after a boy who is not my own, for as long as he needs me.",keep:"yes",
  st:5,line:"he was a second father",not:["I am as light as a feather","I’d rather be a baby."],
  why:"Anybody can feel kind for one morning. The narrator looks ahead to tell us that this lasted, so that we believe in the change."}
 ],
 mine:[
  {id:"lines",t:"I will know six lines by heart.",go:"games.heart",b:"Start with one"},
  {id:"read",t:"I will read one stave straight through, without stopping to make notes.",go:"read",b:"Open the novella"},
  {id:"plan",t:"I will plan one past question a week.",go:"write.plan",b:"Plan one now"},
  {id:"review",t:"I will do Review today three times a week.",go:"games.review",b:"Do today’s"},
  {id:"extract",t:"I will write about an extract with the book shut.",go:"extract",b:"Choose an extract"}
 ]};
