/* FOLDIN: context folded into a point (#write.context). m the moment (its slide), ctx the card in CONTEXT, fact the one fact to use,
   ways: three versions of the same sentence, k fold (it helps explain the choice), bolt (true, but stuck on the end) or vague (too general
   to be worth anything, or untrue of the period), why. now: another point to try. How context earns marks is AO3; the labels are advice. */
const FOLDIN=[
{id:"surplus",m:"1.3",ctx:"c-malthus",focus:"Scrooge and the poor",fact:"In 1798 Thomas Malthus argued that population can grow faster than the food supply.",
ways:[
{k:"bolt",t:"Scrooge says the poor should “decrease the surplus population”. Thomas Malthus wrote an essay about population in 1798.",why:"Both sentences are true, but the second does nothing for the first. Take it away and the point is the same."},
{k:"fold",t:"When Scrooge talks about “the surplus population”, he sounds like the followers of Malthus, who worried that there were too many people to feed. Dickens takes an argument from books and lets us hear how it sounds when it is said about real people.",why:"The fact explains the choice of the word “surplus”, and why Dickens puts it in Scrooge’s mouth."},
{k:"vague",t:"Scrooge talks about “the surplus population” because in Victorian times nobody cared about the poor.",why:"It is too general, and it is not true. The two collectors in the same scene care about the poor."}],
now:"The Ghost of Christmas Present repeats Scrooge’s words when he asks about Tiny Tim. Fold the same fact into a sentence about that."},
{id:"prisons",m:"1.3",ctx:"c-poorlaw",focus:"Scrooge refuses to help",fact:"After the 1834 Poor Law, workhouses were made harsh on purpose, to put people off asking for help.",
ways:[
{k:"vague",t:"Scrooge asks “Are there no prisons?” This shows what life was like in the olden days.",why:"Which part of life, and for whom? A reader learns nothing about 1843 or about Scrooge."},
{k:"bolt",t:"Scrooge asks “Are there no prisons?”, which shows he is selfish. The Poor Law was passed in 1834 and families were split up in workhouses.",why:"The facts are right. They sit beside the point and never touch it."},
{k:"fold",t:"By naming prisons and workhouses together, Scrooge shows that he thinks of poverty as something to punish. Workhouses had been made harsh on purpose after 1834, so his question offers the poor no help at all.",why:"The fact changes what the line means: he is not suggesting help, he is suggesting a threat."}],
now:"In Stave 3 the Spirit asks Scrooge the same question about Ignorance and Want. Use the fact to say why it hurts more now."},
{id:"want",m:"3.6",ctx:"c-children",focus:"Ignorance and Want",fact:"In 1843, after reading a report on child labour, Dickens planned a pamphlet for poor children. He wrote this story instead.",
ways:[
{k:"fold",t:"Dickens had planned a pamphlet about poor children in 1843, but a pamphlet can only tell. By making Ignorance and Want two starving children who cling to a Spirit, he makes Scrooge, and his readers, look at them.",why:"The fact explains why the idea has been turned into two children: it is about Dickens’s method."},
{k:"vague",t:"Ignorance and Want are ragged children, because all Victorian children had to work in factories.",why:"Not all children did, and these two are not shown at work. A sweeping claim loses the reader’s trust."},
{k:"bolt",t:"Ignorance and Want are “Yellow, meagre, ragged, scowling, wolfish”. Dickens also worked in a blacking warehouse when he was a boy.",why:"It is true and it is interesting, but the sentence never says what it has to do with these children."}],
now:"The Spirit says that the children are “Man’s”. Fold in the fact to explain who Dickens is speaking to."},
{id:"wage",m:"1.1",ctx:"c-work",focus:"Bob at work",fact:"Scrooge pays Bob fifteen shillings a week, and decides how much coal he may have.",
ways:[
{k:"bolt",t:"Bob’s fire “looked like one coal”. In those days money was in pounds, shillings and pence.",why:"True, but it would fit any sentence about any book from the period."},
{k:"vague",t:"Bob’s fire “looked like one coal” because everybody was poor in the Hungry Forties.",why:"Scrooge was not poor, and that is Dickens’s point. ‘Everybody’ is a word to be careful with."},
{k:"fold",t:"Bob’s fire “looked like one coal” because Scrooge keeps the coal-box in his own room. A clerk on fifteen shillings a week cannot afford to argue, so Dickens uses one small object to show how much power an employer had.",why:"The fact explains why Bob puts up with it, and that makes the coal-box mean something."}],
now:"In Stave 5 Scrooge tells Bob to “Make up the fires”. Fold in the fact to show how much that changes."},
{id:"dinner",m:"3.3",ctx:"c-festival",focus:"The Cratchits’ Christmas",fact:"Many poor families had no oven at home, so they took their Christmas dinner to the baker’s to be cooked.",
ways:[
{k:"vague",t:"The Cratchits fetch the goose from the baker’s because Christmas was very important to Victorians.",why:"It sounds like context, but it could be written about any page in the book."},
{k:"fold",t:"The goose has to be cooked at the baker’s, as it was for many families with no oven, and it still has to be “Eked out by apple-sauce and mashed potatoes”. Dickens lets us count what the family lacks while they are busy praising what they have.",why:"The fact helps the reader see poverty that the Cratchits themselves do not mention."},
{k:"bolt",t:"The goose is “Eked out by apple-sauce and mashed potatoes”. The first Christmas card was sold in 1843.",why:"A good fact in the wrong place. It has nothing to do with the goose."}],
now:"Mrs Cratchit is proud of a pudding that is small for a large family. Fold in the fact to explain why the meal matters so much."},
{id:"star",m:"1.5",ctx:"c-charity",focus:"Marley’s regret",fact:"Dickens’s readers knew the Christian story of the Wise Men, who followed a star to a child born in a poor place.",
ways:[
{k:"fold",t:"Marley wishes he had looked up at “that blessed Star which led the Wise Men to a poor abode”. Readers who knew the Christmas story would see that he means his own life: he had the light too, and he never let it lead him to a poor home.",why:"The fact is what makes the image work, so it belongs inside the explanation."},
{k:"bolt",t:"Marley mentions “that blessed Star”. Most people in Victorian England went to church.",why:"The second sentence is a claim about church, not about Marley."},
{k:"vague",t:"Marley mentions “that blessed Star” because religion was a big thing back then.",why:"‘A big thing’ says nothing a reader could check or use."}],
now:"Tiny Tim hopes people in church will think of the man “who made lame beggars walk, and blind men see”. Fold the same knowledge into a sentence about Tim."}
];
