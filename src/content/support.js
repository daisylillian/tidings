/* Small things the shell uses: QUIPS (toast lines in character), NOWUSE (the task after a game), CNOTES (content notes, off by default).
   Quotations in “ ” must be in the novella. */
const QUIPS={
keep:["Entered in the ledger.","Kept. Fezziwig would approve.","Put by, like a pudding in the copper.","Kept. Now say why you kept it."],
right:["Yes. A merry tick from Fezziwig.","Right. Even Scrooge would have to agree.","Correct. Topper is impressed.","Yes, and no humbug about it."],
wrong:["Not quite. Have another look at the line.","Not that one. The Spirit points elsewhere.","Close, but Scrooge would argue it.","No. Read it again, and the line will tell you."],
read:["One stave sung.","Marked as read. The clock strikes one.","Done. The Spirit moves on."],
done:["Done, and entered in the book.","Done. Bob would raise a glass.","Banked, with interest."],
ribbon:["The ribbon is in this page. The title page will offer it back.","Ribbon in. You can come back to this."],
found:["Topper grins behind his blindfold.","One more for Topper’s list."],
strike:["The church bell strikes. Time.","Time. The clock has struck."],
review:["Review done. Come back tomorrow, and the hard ones will be waiting.","That is today’s review. Bob can go home."],
grade:["A sharp marker.","The examiner makes a small tick."],
seal:["A new seal for your notebook.","You have earned a seal."]
};
const NOWUSE={
yesno:"Finish this about the answer: Dickens uses it to show … because … Then add a short quotation.",
buff:"Take the line you were slowest to place. Say what has just happened when it comes, and what it changes.",
how:"Choose one line. Write: In Stave …, when …, Dickens uses … to suggest …",
alphabet:"Choose three of your words that could describe the same character at different times. Put them in one sentence.",
who:"Pick one line you got wrong. Write one sentence that uses it as evidence for a theme: responsibility, poverty, greed, kindness, isolation, change, Christmas or family.",
tf:"Take one of the false claims and write the true version as a sentence an examiner would like, with a short quotation.",
order:"In one sentence, say why Dickens shows the old Scrooge before the young one. Begin with the reader.",
gap:"Choose one line from the game and write a sentence about the word that was missing. What does that one word do?",
grade:"Take one paragraph you misjudged. Write the single sentence that would lift it.",
review:"Pick one thing you got wrong today and write it out correctly in your own words, so it sticks.",
cards:"Choose a card you have just used. Write one sentence about it that could go straight into an essay."
};
const CNOTES=[
{id:"death",h:"A note before you read",where:["act.4","person.tim","person.joe"],text:"This page deals with death and grief, including the imagined death of a child. You can read it as a study of how the book works. If it is hard to read, take a break, or talk to someone you trust."},
{id:"want",h:"A note on poverty",where:["person.children","act.3"],text:"These pages deal with hunger and neglected children. Dickens meant them to be disturbing."}];
