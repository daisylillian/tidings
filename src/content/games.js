/* Games content. WHOSAID: quote ids for Who said it? (speakers only, not the narrator). ORDER: Order the story, in the order it happened
   in Scrooge’s life and the order Dickens tells it. TRUEFALSE: claims with the reason. */
const WHOSAID=["q08","q09","q10","q11","q13","q15","q16","q17","q20","q21","q22","q23","q24","q25","q26","q27","q28","q29","q30","q31","q32","q33","q37","q42","q44","q45","q46","q50","q51","q52","q55","q57","q58","q61","q62","q63","q64","q65","q66","q67","q68","q70","q71","q72","q73","q74","q75","q76"];

const WHOSAID_HINTS={
q13:"A joke about digestion from a frightened man.",
q16:"A businessman, too late, on what his business was.",
q26:"A child bringing good news about a parent.",
q31:"Three words naming what has taken her place.",
q46:"An angry echo of a toast.",
q58:"A thief quoting her victim’s philosophy.",
q71:"A rich old man who would like to start again."
};

const ORDER={
note:"Numbers are the order it happened in Scrooge’s life; columns are the order Dickens tells it. Play both ways.",
happened:["school","fan","fezziwig","belle","alone","refuses","marley","grave","morning"],
revealed:["refuses","marley","school","fan","fezziwig","belle","alone","grave","morning"],
items:[
{id:"school",label:"Left alone at school at Christmas",clue:"Only a book and Ali Baba for company.",when:"Scrooge’s boyhood",act:2,qid:"q22"},
{id:"fan",label:"Fan fetches him home",clue:"Their father is kinder now.",when:"Boyhood",act:2,qid:"q26"},
{id:"fezziwig",label:"Fezziwig’s Christmas ball",clue:"No more work to-night.",when:"His apprenticeship",act:2,qid:"q28"},
{id:"belle",label:"Belle releases him",clue:"Another idol has displaced her.",when:"A young man",act:2,qid:"q31"},
{id:"alone",label:"Alone in his office while Marley lies dying",clue:"Seen through a window by Belle’s husband.",when:"Seven years before the story",act:2,qid:"q33"},
{id:"refuses",label:"He refuses Fred and the collectors",clue:"Prisons, workhouses and the surplus population.",when:"Christmas Eve",act:1,qid:"q10"},
{id:"marley",label:"Marley’s ghost visits",clue:"A chain of cash-boxes and ledgers.",when:"Christmas Eve, night",act:1,qid:"q15"},
{id:"grave",label:"He reads his own name on a gravestone",clue:"Will be, or May be?",when:"The night of the visits",act:4,qid:"q65"},
{id:"morning",label:"He wakes and sends the turkey",clue:"Twice the size of Tiny Tim.",when:"Christmas Day",act:5,qid:"q72"}],
why:"Dickens starts with the finished man and only then goes back to show how he was made. Readers judge Scrooge first and understand him afterwards, so Stave 2 complicates a verdict they have already reached."};

const TRUEFALSE=[
{s:"Scrooge’s clerk earns fifteen shillings a week.",a:true,why:"The narrator says he “pocketed on Saturdays but fifteen copies of his Christian name”: a shilling was a ‘bob’."},
{s:"Marley died ten years before the story begins.",a:false,why:"Marley has been dead seven years, to the night."},
{s:"The Ghost of Christmas Past shows Scrooge the Cratchits’ dinner.",a:false,why:"That is the Ghost of Christmas Present, in Stave 3."},
{s:"Fred is the son of Scrooge’s sister Fan.",a:true,why:"The Spirit says Fan had children. Scrooge corrects it: one child, his nephew."},
{s:"Scrooge gives the turkey to the Cratchits in person.",a:false,why:"He sends it in a cab anonymously, and laughs that Bob will not know who sent it."},
{s:"The Ghost of Christmas Yet to Come never speaks.",a:true,why:"It answers only by pointing: “The Spirit answered not, but pointed onward with its hand.”"},
{s:"Ignorance and Want belong to the Ghost of Christmas Present.",a:false,why:"The Spirit says they are Man’s children, clinging to it for refuge."},
{s:"Tiny Tim dies at the end of the book.",a:false,why:"In the vision he has died, but the narrator says in Stave 5 that Tim “did not die”."},
{s:"Belle’s husband saw Scrooge alone in his office on the night Marley was dying.",a:true,why:"“Quite alone in the world, I do believe.”"},
{s:"In Stave 5, Scrooge raises Bob’s salary on Christmas Day.",a:false,why:"It happens the morning after Christmas, when Bob arrives late."},
{s:"The book is divided into five chapters called staves.",a:true,why:"A stave is a verse of a song or a line of music, to match the title’s carol."},
{s:"Old Joe buys the dead man’s bed-curtains.",a:true,why:"The charwoman brings them, “rings and all”, with the dead man lying under them."}];
