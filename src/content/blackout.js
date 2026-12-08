/* Blackout: passages of the novella to black out, word by word, until a message is left (as in blackout poetry).
   find: the start of the paragraph in TEXT (text.js), unique; ask: the challenge. The words come from the text itself, so nothing here is a quotation to check. */
const BLACKOUT=[
{id:"flint",label:"Hard and sharp as flint",stave:1,find:"Oh! But he was a tight-fisted hand at the grindstone",ask:"Black out words until what is left is a warning about Scrooge in six words or fewer."},
{id:"chain",label:"Marley’s chain",stave:1,find:"The same face: the very same. Marley",ask:"Black out words until what is left says what Marley’s chain is made of, and what it means."},
{id:"business",label:"Mankind was my business",stave:1,find:"“Business!” cried the Ghost",ask:"Black out words until what is left is a message Dickens wants businessmen to hear."},
{id:"want",label:"Ignorance and Want",stave:3,find:"“They are Man’s,” said the Spirit",ask:"Black out words until what is left is a warning to Dickens’s readers in 1843."},
{id:"window",label:"Christmas morning",stave:5,find:"Running to the window, he opened it",ask:"Black out words until what is left sounds like the new Scrooge talking."},
{id:"word",label:"Better than his word",stave:5,find:"Scrooge was better than his word",ask:"Black out words until what is left says how a reader should keep Christmas."}];
