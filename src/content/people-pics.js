/* The lantern slides each character is in, by stave: WHOPICS[person][stave]=[moments]. Shown along their journey on their page (dosPics in views/06-people-ideas.js).
   Where a character is only spoken of, or missed, the slide is the moment itself (Tiny Tim's empty stool in Stave 4). */
const WHOPICS={
scrooge:{1:["1.3"],2:["2.2"],3:["3.3"],4:["4.1"],5:["5.5"]},
marley:{1:["1.4","1.5","1.6"]},
fred:{1:["1.2"],3:["3.5"],5:["5.4"]},
bob:{1:["1.1"],3:["3.3"],4:["4.6"],5:["5.5"]},
mrsc:{3:["3.3"],4:["4.6"]},
tim:{3:["3.3"],4:["4.6"],5:["5.6"]},
fan:{2:["2.3"]},
fezziwig:{2:["2.4"]},
belle:{2:["2.5","2.6"]},
past:{2:["2.1","2.2","2.4"]},
present:{3:["3.1","3.2","3.6"]},
future:{4:["4.1","4.4","4.7"]},
children:{3:["3.6"]},
collectors:{1:["1.3"],5:["5.3"]},
joe:{4:["4.3"]}
};
/* the line shown at each step of a character's journey, where the first line of that stave in `key` would not fit the word beside it.
   "id.stave": a bank id, or [the words, the page they are on]. */
const JOURNEY_LINE={
"scrooge.1":"q10","scrooge.3":["“tell me if Tiny Tim will live”","read.3.p3"],"scrooge.5":"q75","marley.1":"q15",
"fred.3":["“I mean to give him the same chance every year”","read.3.p5"],"bob.3":["“I’ll give you Mr. Scrooge, the Founder of the Feast!”","read.3.p3"],
"mrsc.3":"q40","mrsc.4":["“The colour hurts my eyes”","read.4.p6"],"tim.5":"q77","present.3":"q37"};
