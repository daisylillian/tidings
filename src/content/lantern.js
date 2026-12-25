/* The magic lantern (#lantern), Tell it yourself: for each moment, how a sentence might start and three words to use.
   Keyed "stave.part" as in parts.js. The pictures are ART.slide (src/art/48-lantern.js); the captions are READING's sum. */
const LANTERN={
"1.1":{start:"Scrooge sits in his counting-house while",use:["Marley","miser","isolated"]},
"1.2":{start:"Fred bursts in and",use:["nephew","invitation","Humbug"]},
"1.3":{start:"Two gentlemen ask Scrooge for",use:["charity","workhouses","refuses"]},
"1.4":{start:"When Scrooge reaches his own front door,",use:["knocker","supernatural","Marley"]},
"1.5":{start:"Marley’s Ghost has come to",use:["chain","regret","warning"]},
"1.6":{start:"Outside the window, Scrooge sees",use:["phantoms","powerless","mother"]},
"2.1":{start:"As the clock strikes one,",use:["Spirit","memory","light"]},
"2.2":{start:"In an empty schoolroom,",use:["neglected","lonely","weeps"]},
"2.3":{start:"Fan runs in to tell her brother that",use:["home","affection","Fred’s mother"]},
"2.4":{start:"At Fezziwig’s warehouse on Christmas Eve,",use:["employer","generous","ball"]},
"2.5":{start:"Belle tells Scrooge that",use:["idol","engagement","greed"]},
"2.6":{start:"Years later, Scrooge has to watch",use:["family","happiness","regret"]},
"3.1":{start:"Scrooge opens the door to find",use:["plenty","giant","torch"]},
"3.2":{start:"Out in the snowy streets,",use:["poor","dinners","blessing"]},
"3.3":{start:"The Cratchits do not have much, but",use:["goose","gratitude","Tiny Tim"]},
"3.4":{start:"Far away from London,",use:["miners","lighthouse","carol"]},
"3.5":{start:"At Fred’s party, the guests",use:["games","pity","laughter"]},
"3.6":{start:"From under his robe, the Spirit brings out",use:["Ignorance","Want","society"]},
"4.1":{start:"The last Spirit does not speak. Instead, it",use:["silent","dread","points"]},
"4.2":{start:"In the City, a group of businessmen",use:["funeral","indifferent","joke"]},
"4.3":{start:"In a filthy shop, three thieves",use:["stolen","bed-curtains","profit"]},
"4.4":{start:"Alone in the dark, Scrooge stands beside",use:["corpse","unmourned","sheet"]},
"4.5":{start:"A young couple hear that",use:["debt","relief","ashamed"]},
"4.6":{start:"The Cratchits’ house is quiet now because",use:["grief","Tiny Tim","remember"]},
"4.7":{start:"In the churchyard, the Phantom points at",use:["gravestone","begs","redemption"]},
"5.1":{start:"Scrooge wakes to find that",use:["transformed","joy","second chance"]},
"5.2":{start:"The first thing Scrooge buys is",use:["turkey","anonymous","generosity"]},
"5.3":{start:"In the street, Scrooge meets",use:["donation","amends","astonished"]},
"5.4":{start:"Scrooge nervously knocks at",use:["Fred","welcomed","family"]},
"5.5":{start:"When Bob arrives late for work,",use:["pretends","salary","friend"]},
"5.6":{start:"By the end of the novella, Scrooge has become",use:["second father","kept his word","community"]}
};
/* The slides with a lever (features/lantern.js, styles/c32-lever.css; the moving parts are named lv-… in the drawings). q is the line
   the lever acts out, word for word; see says what to notice in it; more goes further, at Stretch. */
const LEVERS={
"1.4":{q:"As Scrooge looked fixedly at this phenomenon, it was a knocker again.",see:"There is no flash and no bang. Dickens drops back into a flat, everyday sentence, so Scrooge can tell himself nothing happened.",more:"“Phenomenon” is a scientist’s word for something observed. Scrooge meets the supernatural by trying to examine it."},
"1.5":{q:"its lower jaw dropped down upon its breast!",see:"The bandage tied up a dead man’s jaw. When Marley takes it off, the joke about gravy stops and Scrooge falls to his knees.",more:"Comedy and horror share a page here. Scrooge uses jokes to keep fear away, and this is the moment they stop working."},
"1.6":{q:"The air was filled with phantoms, wandering hither and thither in restless haste, and moaning as they went.",see:"“Filled” tells us Marley is one of many. “Restless” tells us their punishment has no end.",more:"They want to help the living and have lost the power. The punishment is caring too late."},
"2.1":{q:"The curtains of his bed were drawn aside, I tell you, by a hand.",see:"The storyteller leans in with “I tell you”, as if we might not believe it. We see a hand before we see whose it is.",more:"Bed curtains shut the world out, as Scrooge does. The first thing the Spirit does is open them."},
"2.4":{q:"cut so deftly, that he appeared to wink with his legs",see:"To “cut” was to jump and cross the feet very fast. Winking legs are a silly picture, and they make us like Fezziwig at once.",more:"Fezziwig is an employer too. His joy costs little, which is the point Scrooge defends a moment later."},
"3.3":{q:"even Tiny Tim, excited by the two young Cratchits, beat on the table with the handle of his knife, and feebly cried Hurrah!",see:"“Hurrah” is loud and “feebly” is weak. One small word reminds us in the middle of the fun that he is ill.",more:"Dickens puts the worry inside the happiest scene, so the reader cares about Tim before being told he may die."},
"3.4":{q:"through the loophole in the thick stone wall shed out a ray of brightness on the awful sea",see:"“Awful” meant filling you with awe, or fear. The light is one thin ray, and it still gets out through a thick wall.",more:"A small light in a great darkness runs through the whole novella. Compare Scrooge’s candle, and the jet of light on the first Spirit."},
"3.6":{q:"From the foldings of its robe, it brought two children",see:"The robe that stood for plenty was hiding poverty all along. The Spirit makes Scrooge, and us, look.",more:"Ignorance and Want are allegory: ideas given bodies. Dickens makes a social problem into something that can stare back."},
"4.1":{q:"The Phantom slowly, gravely, silently, approached.",see:"Three adverbs and all those commas slow the sentence to the Phantom’s pace.",more:"“Gravely” means seriously, and it also has a grave in it. One reading is that the ending is already hinted at here."},
"4.7":{q:"The finger pointed from the grave to him, and back again.",see:"The Phantom never speaks. One finger joins the man to the stone, and Scrooge has his answer.",more:"The sentence itself goes there “and back again”, so the reader’s eye makes the same journey."},
"5.1":{q:"Running to the window, he opened it, and put out his head.",see:"Three quick actions in one short sentence. In Stave 1 he looked out at phantoms from this room. Now he looks out at a clear morning.",more:"Opening the window undoes the “solitary as an oyster” of Stave 1: the shut man opens himself to the street."},
"5.5":{q:"giving Bob such a dig in the waistcoat that he staggered back into the Tank again",see:"The Tank was the cold little cell where Bob worked in Stave 1. This time he falls into it because Scrooge is being playful.",more:"Scrooge acts out his old self first. He can laugh at the man he was, which suggests he has really left him behind."}
};
