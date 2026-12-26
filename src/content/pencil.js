/* PENCIL: Mark the extract (#pencil.<x>). x: an EXTRACTS id with a past question; circ: words to circle in the question; say: what circling them tells you.
   marks, in the order they come: {k: PENCIL_ASK key, t: words from the extract, once only and inside one paragraph; note: what goes in the margin; think: what the reader is thinking; far: [stave, a line from the novella]}.
   best: the three marks (from 0) we would write about; why: the argument they make together. All of it is one reader's marking, not the only one. */
const PENCIL_ASK={
 w:["A word that does a lot","Which word would you miss most if it were taken out?"],
 l:["A list or a repeat","Where does Dickens pile things up, or say something again?"],
 p:["A picture in words","What is being compared, and what comes with it?"],
 t:["A turn","Where does somebody, or the mood, change?"],
 v:["A voice","Who is speaking, to whom, and how?"],
 b:["Somewhere else in the novella","Where have you met this before, or where does it come back?"]};
const PENCIL=[
{x:"qspec",circ:["outsider","society"],say:"Every mark has to help with ‘outsider’. ‘Society’ helps too: I will look for the people Scrooge is outside of.",
 marks:[
 {k:"p",t:"External heat and cold had little influence on Scrooge",note:"Not even weather gets in",think:"The narrator starts with the weather. If heat and cold cannot reach Scrooge, people have no chance."},
 {k:"l",t:"no falling snow was more intent upon its purpose, no pelting rain less open to entreaty",note:"No, no, no",think:"The sentence keeps saying ‘no’, as Scrooge does. ‘Entreaty’ means begging, so this gets me ready for the men who come to ask for money."},
 {k:"v",t:"My dear Scrooge, how are you?",note:"What nobody ever says",think:"This is a friendly voice, and it is imaginary. Dickens lets me hear what Scrooge is missing.",far:[5,"My dear sir"]},
 {k:"l",t:"Even the blind men’s dogs appeared to know him",note:"Beggars, children, now dogs",think:"The list ends with dogs, so I laugh. Then I notice what the joke is about: everybody keeps away from him."},
 {k:"t",t:"It was the very thing he liked",note:"He chose this!",think:"I was beginning to feel sorry for him. This sentence stops me. He is an outsider because he wants to be.",far:[2,"A solitary child, neglected by his friends"]},
 {k:"w",t:"To edge his way along the crowded paths of life",note:"‘Edge’ and ‘crowded’",think:"There are people everywhere, and he keeps to the side. He is alone in the middle of a crowd.",far:[1,"fellow-passengers to the grave"]}],
 best:[2,4,5],why:"Nobody speaks to Scrooge, he likes it that way, and he keeps to the edge of a crowded world. That is an argument: Dickens shows an outsider who has made himself one."},
{x:"q2025",circ:["importance","kindness"],say:"‘Kindness’ is the idea. ‘Importance’ is the part people forget: I need to say what kindness does, and what happens without it.",
 marks:[
 {k:"w",t:"Two tumblers, and a custard-cup without a handle",note:"All the glasses they own",think:"The Cratchits have very little, and they share it. Kindness here does not depend on money."},
 {k:"p",t:"Bob held his withered little hand in his",note:"He says nothing. He holds on",think:"‘Withered’ is a word for a plant that is dying. Bob’s kindness is a small thing done by hand, and it cannot save his son."},
 {k:"t",t:"with an interest he had never felt before",note:"Scrooge changes here",think:"‘Never before’. He has begun to care, and it started with watching somebody else be kind.",far:[5,"he was a second father"]},
 {k:"b",t:"decrease the surplus population",note:"His own words, sent back",think:"In Stave 1 he said this about strangers. Now ‘the surplus’ is a child he can see.",far:[1,"decrease the surplus population"]},
 {k:"w",t:"more worthless and less fit to live",note:"Worth is not money",think:"The Spirit uses Scrooge’s kind of language, about value, and turns it on him. A rich man can be ‘worthless’."},
 {k:"v",t:"I’ll give you Mr. Scrooge, the Founder of the Feast!",note:"Bob thanks the man who underpays him",think:"Bob is kind to somebody who has not earned it. That makes Scrooge look worse, and it gives him an example to follow.",far:[5,"I’ll raise your salary"]}],
 best:[1,2,3],why:"Bob’s hand shows kindness, Scrooge’s new interest shows what kindness can start, and his own words coming back show what a lack of it costs. Together they answer ‘importance’, as well as ‘kindness’."},
{x:"q2023",circ:["effects","greed"],say:"‘Effects’ is the word to hold on to. I am not proving that Scrooge is greedy. I am looking for what greed does, to him and to Belle.",
 marks:[
 {k:"t",t:"had not the harsh and rigid lines of later years",note:"Not yet",think:"Greed works slowly. I know the old face from Stave 1, and here I can see it beginning.",far:[1,"made his eyes red, his thin lips blue"]},
 {k:"p",t:"the passion that had taken root, and where the shadow of the growing tree would fall",note:"Greed as a tree",think:"Roots, then a tree, then a shadow. A shadow falls on other people, and Belle is sitting beside him."},
 {k:"w",t:"Another idol has displaced me",note:"Idol = a false god",think:"She could have said ‘money’. ‘Idol’ says that he worships it. ‘Displaced’ says there was only room for one of them."},
 {k:"p",t:"I have seen your nobler aspirations fall off one by one",note:"Like leaves?",think:"‘One by one’ is slow, and she watched all of it. It could be leaves, which would fit the tree. That is my reading, so I will say ‘perhaps’."},
 {k:"w",t:"until the master-passion, Gain, engrosses you",note:"Capital G. Gain is the master",think:"The capital letter makes Gain sound like a person, and ‘master’ is what people called an employer. Scrooge works for it."},
 {k:"t",t:"can release you",note:"The last effect: he is alone",think:"‘Release’ is a gentle word for the end of a contract. She is free, and he goes on to be ‘solitary as an oyster’.",far:[1,"solitary as an oyster"]}],
 best:[1,2,3],why:"The tree shows greed growing, the idol shows it taking a person’s place, and ‘one by one’ shows what else it cost him. Each is a different effect, so I would not be making the same point three times."},
{x:"q2020",circ:["suffering","poor"],say:"‘Suffering’ first. Then ‘the poor’: these two are children, and the Spirit says what they stand for, so I can write about more than two people.",
 marks:[
 {k:"w",t:"Is it a foot or a claw?",note:"He can’t tell if it is human",think:"Before I see the children, I see what hunger has done to one of them. ‘Claw’ belongs to an animal."},
 {k:"l",t:"wretched, abject, frightful, hideous, miserable",note:"Five in a row, no ‘and’",think:"With no ‘and’, the list sounds as if it could go on. Some of the words make me pity them, and ‘frightful’ and ‘hideous’ make me want to look away."},
 {k:"p",t:"had pinched, and twisted them, and pulled them into shreds",note:"Somebody did this",think:"These are things a hand does. The suffering was done to them. It is not their fault."},
 {k:"t",t:"They are Man’s",note:"Not ‘mine’. Everybody’s",think:"Scrooge hopes they belong to the Spirit. The answer gives them to all of us, and that includes the people reading in 1843."},
 {k:"v",t:"most of all beware this boy",note:"Ignorance is worse than Want",think:"I expected hunger to come first. Dickens is more afraid of children who are never taught. My context goes here: he visited a ragged school in 1843."},
 {k:"b",t:"Are there no prisons?",note:"Scrooge said this!",think:"In Stave 1 it was his way of refusing to pay. The Spirit says it back while the children are in front of him.",far:[1,"Are there no prisons?"]}],
 best:[2,3,5],why:"The suffering was done to them, everybody is responsible, and Scrooge’s old answer is not good enough. That takes me from the children, to society, and back to Stave 1."},
{x:"q2018",circ:["Scrooge’s fears"],say:"‘Fears’ has an s on the end. If I can find more than one kind of fear, I have more than one paragraph.",
 marks:[
 {k:"l",t:"slowly, gravely, silently, approached",note:"I have to wait for the verb",think:"Three words come before ‘approached’, so I wait for the Phantom, as Scrooge does."},
 {k:"w",t:"left nothing of it visible save one outstretched hand",note:"Fear of what he can’t see",think:"‘Save’ means ‘except’. One hand and no face: his imagination has to do the rest."},
 {k:"v",t:"the Spirit neither spoke nor moved",note:"No answer. The others talked",think:"The first two Spirits argued with him. This one gives him nothing, so he has to answer his own questions."},
 {k:"t",t:"his legs trembled beneath him",note:"His body gives him away",think:"Dickens shows the fear, and does not only name it. In Stave 1 he tried to make jokes to a ghost. He makes none now.",far:[1,"There’s more of gravy than of grave about you"]},
 {k:"t",t:"But as I know your purpose is to do me good",note:"‘But’: afraid, and still going",think:"The ‘but’ changes the speech. He is as frightened as ever, and he trusts the Spirit.",far:[1,"why do you trouble me?"]},
 {k:"w",t:"as I hope to live to be another man from what I was",note:"What he is really afraid of?",think:"Perhaps he is most afraid of not having time to change. That gives me a second fear, and a better essay than ‘he is scared of ghosts’.",far:[4,"I am not the man I was"]}],
 best:[1,3,5],why:"He is afraid of what he cannot see, his body shows it, and under that is the fear of not changing in time. The argument moves from an ordinary fear to a more serious one."}
];
