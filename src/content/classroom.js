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
 why:"They are allegory: problems made visible. They belong to “Man”, so the whole society is responsible."}];
const CLS_DEBATES=[
{id:"d1",s:"Scrooge only changes because he is frightened.",who:"scrooge",act:"4",for:["q55","q65"],against:["q25","q30"],push:"Ask: which comes first in the book, the fear or the pity?"},
{id:"d2",s:"Fred is the most important character after Scrooge.",who:"fred",act:"1",for:["q08","q74"],against:["q44","q16"],push:"Ask: who actually changes Scrooge’s mind?"},
{id:"d3",s:"Kindness in the book always costs money.",who:"fezziwig",act:"2",for:["q72","q75"],against:["q29","q37"],push:"Ask: what does Fezziwig give that is not money?"},
{id:"d4",s:"The happy ending solves the problems the book raises.",who:"children",act:"5",for:["q75","q77"],against:["q50","q51"],push:"Ask: can one rich man help Ignorance and Want?"}];
