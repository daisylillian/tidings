/* Arcs and the map. ARCS: how far a character cares for others at the end of each stave (0 to 10), a reading and not a measurement.
   RELATIONS: who is tied to whom, and how. Quotations in “ ” must be in the novella. */
const ARC_STOPS=["The end of Stave 1","The end of Stave 2","The end of Stave 3","The end of Stave 4","The end of Stave 5"];
const ARCS=[
{who:"scrooge",label:"Scrooge",pts:[
 {v:1,why:"He has refused Fred, the collectors and the carol singer. Only fear moves him, when he begs Marley to speak comfort."},
 {v:3,why:"He has cried for the boy at school and wished he had given the singer something, but he forces the cap down on the Spirit’s light."},
 {v:5,why:"He asks whether Tim will live and hears his own words turned against him."},
 {v:8,why:"He asks to see “some tenderness connected with a death”, and vows to change."},
 {v:10,why:"He becomes “a second father” to Tim and keeps Christmas all the year."}]},
{who:"fred",label:"Fred",pts:[
 {v:9,why:"He refuses to quarrel and invites his uncle anyway."},{v:9,why:"Absent, but Fan’s “large heart” lives on in him."},
 {v:9,why:"He toasts Scrooge at his party and says he will keep asking."},{v:10,why:"In the vision he has been kind to Bob after Tim’s death."},
 {v:10,why:"He welcomes Scrooge without a word of reproach."}]},
{who:"bob",label:"Bob Cratchit",pts:[
 {v:8,why:"He wishes Scrooge a merry Christmas, though Scrooge has kept his fire to “one coal”, and runs home to play blind-man’s buff."},
 {v:8,why:"Absent, but Fezziwig’s warehouse shows the kind of master Bob deserves."},
 {v:9,why:"He insists on the toast to “the Founder of the Feast” when his wife will not, and carries Tim home on his shoulder."},
 {v:9,why:"In his grief he still speaks well of Fred and asks the family to remember Tim kindly."},
 {v:10,why:"He is late, then raised, warmed and helped. His kindness has not changed; his chances have."}]},
{who:"mrsc",label:"Mrs Cratchit",pts:[
 {v:7,why:"Not yet seen."},
 {v:7,why:"Not yet seen."},
 {v:6,why:"She makes the meal a feast, but calls Scrooge “odious, stingy, hard, unfeeling” and drinks to him only for Bob’s sake and the Day’s."},
 {v:9,why:"She hides her tears from Bob and comforts the children."},
 {v:9,why:"Her anger was never cruelty. In Stave 5 the family’s life changes around her."}]}];
const RELATIONS=[
{a:"scrooge",b:"marley",kind:"work",label:"Business partners",note:"Partners for many years; Marley is Scrooge’s double, and his warning."},
{a:"scrooge",b:"fred",kind:"family",label:"Uncle and nephew",note:"Fred keeps inviting him, and in Stave 5 Scrooge asks to be let in."},
{a:"scrooge",b:"fan",kind:"family",label:"Brother and sister",note:"She brought him home from school, and left one child: Fred."},
{a:"fan",b:"fred",kind:"family",label:"Mother and son",note:"Fred carries on his mother’s “large heart”."},
{a:"scrooge",b:"bob",kind:"work",label:"Master and clerk",note:"Fifteen shillings, one coal; then a raise and another coal-scuttle."},
{a:"bob",b:"tim",kind:"family",label:"Father and son",note:"Tim rides home on Bob’s shoulder; in the vision Bob weeps for him."},
{a:"bob",b:"mrsc",kind:"family",label:"Husband and wife",note:"The same toast, two answers: he forgives Scrooge and she does not."},
{a:"scrooge",b:"tim",kind:"care",label:"A second father",note:"The child whose life depends on whether Scrooge changes."},
{a:"scrooge",b:"fezziwig",kind:"work",label:"Apprentice and master",note:"Fezziwig showed him the power to make work happy."},
{a:"scrooge",b:"belle",kind:"love",label:"Once engaged",note:"She released him when Gain took her place."},
{a:"scrooge",b:"collectors",kind:"care",label:"Refused, then paid",note:"Prisons and workhouses in Stave 1; back-payments in Stave 5."}];
