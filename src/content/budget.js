/* BUDGET: Fifteen shillings a week (games.fifteen). The Cratchits' week in old pence: 12 pence (d) to a shilling (s), so Bob's
   fifteen shillings are 180. Prices are rounded, from what working families in London paid in the early 1840s, and the page says so.
   rows: id, l (what it is), u (what one of it is), p (price in pence), need (what the family needs in an ordinary week), max,
   none / short / full: what the week is like without it, with too little, and with enough. rent is paid before anything else. */
const BUDGET={wage:180,raise:60,rent:42,
 intro:"Bob brings home fifteen shillings on Saturday, and there are eight people to look after: Bob, Mrs Cratchit, and six children. Rent comes out first. Spend the rest, then see how the week goes.",
 rows:[
 {id:"bread",l:"Bread",u:"a loaf",p:8,need:7,max:9,none:"There is no bread in the house, and bread is most of what a poor family eats.",short:"The bread runs out before Saturday. Somebody says they are not hungry.",full:"There is enough bread to last until Saturday."},
 {id:"potatoes",l:"Potatoes",u:"ten pounds",p:4,need:3,max:4,none:"No potatoes, so the bread has to go further.",short:"The potatoes last until Thursday.",full:"Potatoes every day. The two young Cratchits are full."},
 {id:"meat",l:"Meat",u:"a pound",p:6,need:4,max:5,none:"Nobody eats meat this week.",short:"There is meat for Bob, who is working, and gravy for the rest.",full:"Everyone has a little meat on most days."},
 {id:"tea",l:"Tea, sugar and butter",u:"half a week’s",p:9,need:2,max:2,none:"Hot water, and dry bread.",short:"The tea leaves are used twice, and the butter is scraped thin.",full:"Tea with sugar in it, and butter on the bread."},
 {id:"coal",l:"Coal",u:"a sack",p:10,need:2,max:3,none:"No fire at home. Bob has one coal at work and none here.",short:"The fire is lit for cooking and then let go out.",full:"There is a fire in the evening, and everybody sits round it."},
 {id:"light",l:"Candles and soap",u:"a week’s",p:6,need:1,max:1,none:"Everyone is in bed by five, because it is dark. Nothing is washed.",full:"There is light to sew by, and clean collars."},
 {id:"school",l:"School for the little ones",u:"a week’s pence",p:4,need:1,max:1,none:"The young ones stay at home. Nobody teaches them to read this week.",full:"The young ones go to school. It costs a penny or two each."},
 {id:"tim",l:"Medicine for Tiny Tim",u:"a week’s",p:12,need:1,max:1,none:"Tim coughs in the night. There is nothing to give him.",full:"Tim has his medicine, and sleeps."},
 {id:"boots",l:"Boots and clothes",u:"put by",p:12,need:1,max:2,none:"The boots let in water, and will have to.",short:"One pair is mended. The other will have to wait.",full:"One pair of boots is mended. Bob still has no great-coat."},
 {id:"goose",l:"The goose club",u:"a week’s saving",p:6,need:1,max:1,none:"Nothing is saved, so there will be no goose at Christmas.",full:"Sixpence more towards the Christmas goose."}],
 weeks:[{t:"An ordinary week",d:"November. Nobody is ill, and nothing has broken."},{t:"A bad week",d:""},{t:"After the raise",d:"January. Scrooge has kept his word. Dickens never says how much the raise was, so this is a guess: five shillings more."}],
 events:[
 {id:"frost",d:"December, and a hard frost. You need three sacks of coal this week, not two.",need:{coal:3}},
 {id:"loaf",d:"December. The price of bread has gone up by a penny a loaf.",p:{bread:9}},
 {id:"boots",d:"December. Peter’s boots have split, and he has a job to ask about. You need to put twice as much by for boots.",need:{boots:2}},
 {id:"tim",d:"December. Tiny Tim is worse. The medicine costs two shillings this week, not one.",p:{tim:24}}],
 think:["Which thing did you cut first? Who in the family would notice?","Scrooge says he can’t afford to make “idle people” merry. Who in this house is idle?","Why might Dickens tell us the exact wage?"],
 model:"By giving Bob an exact wage, “fifteen shillings a week”, Dickens lets his readers do the sum for themselves. A man can work hard all week and still not be able to look after his child, so poverty in the novella is not a punishment for being “idle”.",
 frames:["Dickens gives Bob an exact wage so that …","The Cratchits are poor although …, which shows …","Scrooge could change this by …, so Dickens suggests that employers …"]};
