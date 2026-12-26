/* The moments of each stave, numbered as Hereafter numbers its scenes (1.1, 1.2 …). find: the start of the paragraph in
   TEXT (text.js) where the moment begins; the engine places every bank quotation in its moment by where it falls in
   the text. tag: the stave's one word, shown over the whole-novella line on Trace. */
const PARTS={
1:{tag:"Warning",parts:[
 {t:"The counting-house",find:"Marley was dead: to begin with."},
 {t:"Fred’s visit",find:"A merry Christmas, uncle! God save you!"},
 {t:"The collectors",find:"This lunatic, in letting Scrooge’s nephew out"},
 {t:"The knocker",find:"Now, it is a fact, that there was nothing at all particular about the knocker"},
 {t:"Marley’s Ghost",find:"The same face: the very same."},
 {t:"Phantoms in the air",find:"The apparition walked backward from him"}]},
2:{tag:"Memory",parts:[
 {t:"The first Spirit",find:"When Scrooge awoke, it was so dark"},
 {t:"The school",find:"They walked along the road, Scrooge recognising"},
 {t:"Fan comes for him",find:"a little girl, much younger than the boy"},
 {t:"Fezziwig’s ball",find:"Why, it’s old Fezziwig! Bless his heart"},
 {t:"Belle",find:"He was not alone, but sat by the side of a fair young girl"},
 {t:"Belle’s home",find:"They were in another scene and place"}]},
3:{tag:"Plenty",parts:[
 {t:"The Spirit of Plenty",find:"Awaking in the middle of a prodigiously tough snore"},
 {t:"Christmas morning in the streets",find:"The house fronts looked black enough"},
 {t:"The Cratchits’ dinner",find:"Then up rose Mrs. Cratchit"},
 {t:"Miners, lighthouse and ship",find:"What place is this?"},
 {t:"Fred’s party",find:"It was a great surprise to Scrooge, while listening to the moaning of the wind"},
 {t:"Ignorance and Want",find:"Forgive me if I am not justified in what I ask"}]},
4:{tag:"Judgement",parts:[
 {t:"The Phantom",find:"The Phantom slowly, gravely, silently, approached."},
 {t:"The businessmen",find:"They scarcely seemed to enter the city"},
 {t:"Old Joe’s shop",find:"They left the busy scene, and went into an obscure part of the town"},
 {t:"The dead man’s bed",find:"He recoiled in terror, for the scene had changed"},
 {t:"Caroline’s relief",find:"The Phantom spread its dark robe before him for a moment"},
 {t:"The Cratchits’ grief",find:"Quiet. Very quiet."},
 {t:"The grave",find:"The Spirit stood among the graves"}]},
5:{tag:"Change",parts:[
 {t:"Christmas morning",find:"Yes! and the bedpost was his own."},
 {t:"The prize turkey",find:"What’s to-day!” cried Scrooge"},
 {t:"The streets and the collector",find:"He dressed himself"},
 {t:"Fred’s door",find:"In the afternoon he turned his steps towards his nephew’s house."},
 {t:"Bob is late",find:"But he was early at the office next morning."},
 {t:"Better than his word",find:"Scrooge was better than his word."}]}};

/* MOTIFS: images and words that return, traced through the novella like Hereafter's motifs.
   qids in story order; line: one line under the name; change: how it changes (Trace's closing box). */
const MOTIFS=[
{id:"cold",pic:"coal",name:"Cold and warmth",line:"From a frozen face to a roaring fire, then a coal-scuttle for Bob.",qids:["q05","q07","q34","q76","q78"],
 change:"Cold is Scrooge’s own weather in Stave 1; warmth is something the Spirits show him and he finally gives away."},
{id:"light",pic:"candle",name:"Light and darkness",line:"Darkness is cheap; the Spirits bring light that cannot be put out.",qids:["q12","q19","q20","q35","q47","q54"],
 change:"Light stands for memory, truth and generosity. Scrooge first tries to snuff it out, then learns to carry it."},
{id:"chains",pic:"chain",name:"Chains and weight",line:"Link by link, then light as a feather.",qids:["q14","q15","q66","q70"],
 change:"Marley’s chain is made of business; Scrooge’s change is felt as the weight coming off."},
{id:"money",pic:"coin",name:"Gold and money",line:"An idol, a golden goblet, then back-payments.",qids:["q03","q31","q32","q41","q61","q73"],
 change:"Gold begins as the thing Scrooge worships and ends as something he spends on other people."},
{id:"food",pic:"turkey",name:"Food and feasts",line:"A goose eked out, a turkey twice the size of Tiny Tim.",qids:["q35","q40","q41","q72"],
 change:"Food measures plenty and want: the Cratchits make a small meal a feast, and Scrooge’s turkey shows a change of heart."},
{id:"time",pic:"watch",name:"Time and the future",line:"Shadows of what May be, and the Time before him his own.",qids:["q02","q53","q65","q66","q69"],
 change:"The novella turns time from a sentence into a chance: the future is open while there is time to make amends."}];
