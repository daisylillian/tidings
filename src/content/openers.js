/* OPENERS: the first sentence of an answer, three ways, for every past question (#write.open). pq the question, m a moment for the slide,
   ways: k argue (says what Dickens suggests, and leaves something to prove), answer (true, and on the question, but it goes nowhere) or
   off (retells, lists or drifts), t the sentence, why. All of it is advice: AQA sets no form for an opening. */
const OPENERS=[
{pq:"2025-ss",m:"3.3",ways:[
{k:"answer",t:"Dickens presents kindness as very important in A Christmas Carol through characters such as Bob Cratchit, Fred and Fezziwig.",why:"It is on the question, and it could be said of any story. Nothing in it needs proving."},
{k:"argue",t:"Dickens suggests that kindness matters most when it costs something: the Cratchits have almost nothing, and it is they who drink the health of a man who has kept them poor.",why:"It makes a claim, points at the extract, and gives you somewhere to go: who else is kind when it costs them?"},
{k:"off",t:"The Cratchits have finished their Christmas dinner and are sitting round the fire when Bob says a toast to Scrooge.",why:"This retells the extract. The examiner has it on the paper already."}]},
{pq:"2024-ss",m:"4.7",ways:[
{k:"argue",t:"The lessons that Scrooge learns are not new to him: Dickens shows a man being reminded of what he once knew, first by grief for himself and only at the end by fear.",why:"It says what kind of learning this is, and it sets an order that the paragraphs can follow."},
{k:"off",t:"Scrooge learns lots of lessons about life from Marley, the Ghost of Christmas Past, the Ghost of Christmas Present and the Ghost of Christmas Yet to Come.",why:"This is a list of who teaches. The question asks what he learns, and how Dickens shows it."},
{k:"answer",t:"By the end of the novella Scrooge has learned that he should be kind and generous to other people.",why:"True, and a fair start. It gives the ending and leaves out how he got there."}]},
{pq:"2023-ss",m:"2.5",ways:[
{k:"off",t:"Charles Dickens was born in 1812 and his father was sent to prison for debt, so he knew all about money.",why:"This is a fact about Dickens. Greed in the novella has not been mentioned yet."},
{k:"answer",t:"In this extract Dickens shows that greed has a bad effect on Scrooge because he loses Belle.",why:"It answers, and it stops at one effect on one person. ‘Bad’ could be a much more exact word."},
{k:"argue",t:"Dickens presents greed as something that takes the place of people: money becomes Scrooge’s “idol” before it leaves him with nobody to share it.",why:"It says what greed does, uses one word from the extract, and works for the whole novella too."}]},
{pq:"2022-ss",m:"2.2",ways:[
{k:"answer",t:"Dickens presents loneliness as sad, because Scrooge is alone as a child and also alone as an adult.",why:"The link between boy and man is a good one. ‘Sad’ does not yet say what loneliness does to him."},
{k:"off",t:"At the start of the extract Scrooge and the Ghost go to a school where there is a boy reading by a fire.",why:"This tells the story. It would be true of the extract even if the question were different."},
{k:"argue",t:"Dickens shows loneliness as a hurt that turns into a habit: the boy is left alone, and the man arranges his life so that nobody can leave him again.",why:"It explains how one leads to the other. It is a reading, so the essay has something to prove."}]},
{pq:"2021-ss",m:"2.4",ways:[
{k:"argue",t:"In A Christmas Carol joy is always shared: Dickens fills Fezziwig’s warehouse with people so that Scrooge can see what his own empty office is missing.",why:"It says what joy is in this book, and it uses a contrast that runs through every stave."},
{k:"answer",t:"Dickens uses Fezziwig’s party to present joy and happiness, as everyone is dancing and having fun.",why:"It is on the question. It describes the joy and does not say what Dickens wants us to think about it."},
{k:"off",t:"There are many techniques in this extract, including lists, repetition and exclamation marks.",why:"Naming techniques is not an answer. What do they show about joy?"}]},
{pq:"2020-ss",m:"3.6",ways:[
{k:"off",t:"Victorian England was a terrible place, where poor people suffered and rich people did nothing about it.",why:"This is a sweeping claim about a whole century, and it is not true of everybody. It is not about the novella."},
{k:"argue",t:"Dickens makes the suffering of the poor impossible to look away from: he gives it faces, first in a family we come to love, then in two children we are afraid of.",why:"It says how Dickens does it, and it joins the extract to the Cratchits in one sentence."},
{k:"answer",t:"Dickens shows that the poor suffer a great deal by using the characters of Ignorance and Want.",why:"Clear and correct. Next it needs a reason: why two children, and why here?"}]},
{pq:"2019-ss",m:"1.5",ways:[
{k:"answer",t:"Dickens uses the ghosts to help Scrooge change by showing him his past, his present and his future.",why:"This is the plan of the book. It is a safe first step, and every other candidate can write it."},
{k:"off",t:"Marley’s Ghost is wearing a chain and Scrooge is scared, because he does not believe in ghosts.",why:"This retells part of the extract, and leaves out Scrooge’s change."},
{k:"argue",t:"The ghosts do not change Scrooge: they show him things and ask him questions, and Dickens leaves the changing to him.",why:"It turns the question round a little and still answers it. The last thing Scrooge asks for is the chance to act."}]},
{pq:"2018-ss",m:"4.1",ways:[
{k:"off",t:"The Ghost of Christmas Yet to Come is dressed in black and does not speak, which is a bit like the Grim Reaper.",why:"This is a good observation about the Ghost. The question is about Scrooge’s fears."},
{k:"argue",t:"Scrooge has always been afraid: Dickens shows a man who feared being poor, then being pitied, and who learns at last to fear dying without having mattered.",why:"It gives the fear a history, from Belle’s “You fear the world too much” to the grave."},
{k:"answer",t:"Dickens presents Scrooge as frightened of the Ghost and of his own death in Stave 4.",why:"It answers for the extract. The question also asks about the novella as a whole."}]},
{pq:"2017-ss",m:"3.3",ways:[
{k:"answer",t:"Dickens uses the Cratchit family to show that poor people had a hard life but could still be happy.",why:"This is the usual answer. It is true, and it is worth asking whether Dickens wants us to feel comfortable about it."},
{k:"off",t:"The Cratchit family is made up of Bob, Mrs Cratchit, Martha, Belinda, Peter, Tiny Tim and two smaller Cratchits.",why:"This shows knowledge and does not use it."},
{k:"argue",t:"Dickens gives the Cratchits a feast that is not quite big enough, so that we admire how they manage and grow angry that they have to.",why:"It sets two feelings side by side, and it says what Dickens wants from the reader."}]},
{pq:"spec-ss",m:"1.1",ways:[
{k:"argue",t:"Dickens presents Scrooge as an outsider by his own choice: he keeps people away as carefully as he keeps his money, and the novella is the story of his being let back in.",why:"It says why he is outside, and it gives the essay an ending as well as a beginning."},
{k:"off",t:"An outsider is somebody who does not fit into society, and there are many outsiders in literature.",why:"This defines the word and drifts away from the book."},
{k:"answer",t:"Scrooge is presented as an outsider because nobody speaks to him in the street and he does not like Christmas.",why:"Two sound pieces of evidence. The idea that joins them is still missing."}]}
];
