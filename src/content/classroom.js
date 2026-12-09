/* Classroom boards. HINGES: one right answer and three misconceptions (shown shuffled, so a why never names an option by letter or place).
   CLS_DEBATES: statements for the debate line, with lines for and against. who / act tag a board to a character or a stave. */
const HINGES=[
{id:"h1",who:"present",act:"3",q:"Why does the Spirit repeat “surplus population”?",
 opts:["It uses Scrooge’s words to make him face what his attitude means now that he cares about Tim.","It agrees with Scrooge that Tim’s death would help the country.","It shows that the future cannot change.","It helps Scrooge work out how much Bob should earn."],right:0,
 why:"The Spirit asks who should decide whether others live. If you chose the future cannot change, look again at the “If” in its answer about Tim."},
{id:"h2",who:"scrooge",act:"2",q:"When does Scrooge first show signs of changing?",
 opts:["Only at his gravestone in Stave 4.","In Stave 2, when he pities his younger self and wishes he had given the carol singer something.","On Christmas morning, when he wakes.","When Marley first appears."],right:1,
 why:"His regret for the carol singer and his wish to speak to Bob come long before the grave. Fear speeds the change; it does not start it."},
{id:"h3",who:"tim",act:"3",q:"What does “a crutch without an owner, carefully preserved” suggest?",
 opts:["That Tim has recovered and no longer needs it.","That Tim may die, and the family would treasure what he left.","That the Cratchits are too poor to buy a new crutch.","That Scrooge has taken it."],right:1,
 why:"The crutch has no owner because its owner has gone. “Carefully preserved” shows how much he would be missed."},
{id:"h4",who:"children",act:"3",q:"Why does Dickens make Ignorance and Want into children?",
 opts:["To show that the Spirit has a family.","To make social problems visible and disturbing, and to show they are caused by society.","Because Scrooge is fond of children.","To lighten the end of the stave."],right:1,
 why:"They are allegory: problems made visible. They belong to “Man”, so the whole society is responsible."},
{id:"h5",who:"fezziwig",act:"2",q:"Why does Dickens include Fezziwig’s Christmas party?",
 opts:["To show an employer using his power to make his workers happy, as a contrast to Scrooge.","To show that Scrooge was always mean, even as an apprentice.","To explain how Scrooge became rich.","To show that parties waste money."],right:0,
 why:"Fezziwig is a foil. Scrooge himself says Fezziwig had “the power to render us happy or unhappy”, and at once thinks of his own clerk."},
{id:"h6",who:"belle",act:"2",q:"What does Belle mean by “A golden one.”?",
 opts:["Scrooge has found a richer woman to marry.","Scrooge loves money more than he loves her, as if it were an idol.","Scrooge has bought her a golden ring.","Belle wants to be richer than she is."],right:1,
 why:"The idol is money. Belle says “the master-passion, Gain” has taken her place, so the loss is caused by greed, not by another person."},
{id:"h7",who:"future",act:"4",q:"Why does the last Spirit never speak?",
 opts:["Because Dickens ran out of time to write its lines.","Because it is frightened of Scrooge.","Because Scrooge must work out the truth for himself, and the silence makes the future feel like death.","Because it does not know the future."],right:2,
 why:"It “answered not, but pointed onward with its hand”. Scrooge has to read the signs himself, which is how he finally recognises his own name on the stone."},
{id:"h8",who:"scrooge",act:"5",q:"What does the anonymous turkey for the Cratchits show?",
 opts:["Scrooge wants Bob to thank him in public.","Scrooge is giving without wanting credit, which shows a real change of heart.","Scrooge is getting rid of something he does not want.","Scrooge is still mean, because a turkey is cheap."],right:1,
 why:"He sends it secretly and laughs as he does it. A man who once measured everything by gain now gives for the joy of giving."}];
const CLS_DEBATES=[
{id:"d1",s:"Scrooge only changes because he is frightened.",who:"scrooge",act:"4",for:["q55","q65"],against:["q25","q30"],push:"Ask: which comes first in the book, the fear or the pity?"},
{id:"d2",s:"Fred is the most important character after Scrooge.",who:"fred",act:"1",for:["q08","q74"],against:["q44","q16"],push:"Ask: who actually changes Scrooge’s mind?"},
{id:"d3",s:"Kindness in the book always costs money.",who:"fezziwig",act:"2",for:["q72","q75"],against:["q29","q37"],push:"Ask: what does Fezziwig give that is not money?"},
{id:"d4",s:"The happy ending solves the problems the book raises.",who:"children",act:"5",for:["q75","q77"],against:["q50","q51"],push:"Ask: can one rich man help Ignorance and Want?"},
{id:"d5",s:"Bob Cratchit is too forgiving.",who:"bob",act:"3",for:["q46","q39"],against:["q64","q42"],push:"Ask: is forgiveness a weakness in this novella, or its message?"},
{id:"d6",s:"The ending is too happy to be believed.",who:"scrooge",act:"5",for:["q70","q72"],against:["q66","q68"],push:"Ask: does “try” in Scrooge’s vow make the ending more believable?"}];
