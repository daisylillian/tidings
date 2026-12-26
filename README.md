# Tidings

An interactive revision guide to Charles Dickens’s *A Christmas Carol* for AQA GCSE English Literature Paper 1, Section B. The whole site is one self-contained page, `dist/tidings.html`, built from the pieces in `src/`.

Start with `CLAUDE.md`, then `docs/HANDOFF.md` (the code map), `docs/CONTENT-SCHEMA.md` (how content is written), `docs/ART.md` (the look) and `docs/ROADMAP.md`.

```
npm ci
npm run build          # writes dist/tidings.html
npm run verify         # fails unless dist/ is the current build
npm run check:quotes   # the quotation check alone (no browser)
npm run check          # build, then views, journeys and saved work
```

## Links
- Test: in `site.json` (the standing test link; never make another)
- Live: https://claude.ai/artifact/PbWudKZebkFUBocrhTH45Y

## Versions
| Version | Date | Artifact version | What |
|---|---|---|---|
| 1 | 8 Dec 2026 | test 1796736135-be4f | First build on the test link: the whole novella, the bank of 80 quotations, staves, characters, themes, context, exam room, Step by step, games, Through the year, penny-serial look |
| 1 | 8 Dec 2026 | live 1796736216-c9cb | The same build made live with Daisy's yes |
| 2 | 8 Dec 2026 | test 1796751099-dfa8 | Overhaul: hand-coloured engravings, book type, 1843 title page, ruled boxes; Look closer filled for every quotation; argue.js and more content |
| 3 | 8 Dec 2026 | test 1796773999-eb7d | Second overhaul: Trace like Hereafter's with moments and motifs; phrase headings and engraved initials; title plate redrawn in engraved line; Fog inks; serif controls |
| 4 | 9 Dec 2026 | test 1796776938-9628 | Third pass: Fraunces and letterpress ink; laid paper and cloth; redrawn symbols and Stave II to V scenes; people map with emblems; fewer open folds; Extract to essay |
| 5 | 9 Dec 2026 | test 1796778380-858f | Title page line in Dickens's manner (no mention of a department) |
| 6 | 9 Dec 2026 | **live** 1796778634-49e2 | Versions 2 to 5 made live with Daisy's yes, plus the games list cards fixed (title and description each in their own row) |
| 7 | 9 Dec 2026 | test 1796790781-7d2b | Fourth pass: Read the novella one moment at a time (glosses, speech, read aloud, extracts from any paragraph); Look closer on Hereafter's lines; Caslon small capitals; quotation bank like Hereafter's; moments on stave pages; Reckoning leftovers removed; seven symbols redrawn; two secrets |
| 8 | 9 Dec 2026 | **live** 1796804606-8212 | Version 7 made live with Daisy's yes |
| 9 | 9 Dec 2026 | test 1796807034-563e (republished; 1796806142-660d would not open) | Fifth pass: Untangle a sentence and phrase meanings in the reader; Find and fix and Two questions, one extract in Write (from the 2023 to 2025 examiner reports); twelve hidden scraps and a tree on the title page; Trace opens on Scrooge; phone title page; title plate, scarf and envelope redrawn; nothing tilts |
| 10 | 9 Dec 2026 | **live** 1796807330-95b0 | Version 9 made live with Daisy's yes |
| 11 | 9 Dec 2026 | **live** 1796814292-d129 | AI-ism and clarity pass: plain-English Look closer notes for all 80 lines; clearer copy in How to use, About, secrets, context, themes, characters, staves, Untangle and the exam page (straight to live, Daisy's request) |
| 12 | 9 Dec 2026 | **live** 1796819692-10f8 | Sixth pass: quote explosions in Hereafter's style (its icons, the burst, Explode buttons); no flip and nothing replays on a click; one-line navbar like the sister sites; advent and secret cards laid out like Hereafter's and Commonplace's (test 1796818758-e2a5, live with Daisy's yes) |
| 13 | 9 Dec 2026 | test 1796820976-502b | Seventh pass: past questions in AQA's exact wording with extracts named (2023 and 2024 checked against the papers); Pick the evidence, Link it and Climb the ladder; Check yourself on every stave page; scraps off the stave covers; phone filters, Ways in and tags; Marley's face in the knocker and the laugh as secrets |
| 14 | 9 Dec 2026 | **live** 1796821494-df08 | Version 13 (the seventh pass) made live with Daisy's yes |
| 15 | 9 Dec 2026 | **live** 1796821951-a60f | Phrasing pass: trite taglines and AI-isms rewritten in plain words (title page, page headings, character tags and nicknames, cards, How to use, Test soon); straight to live, Daisy's request |
| 16 | 9 Dec 2026 | **live** 1796830373-e42b | A hidden scrap's note now closes when you tap anywhere else, or press Escape (straight to live, Daisy's request) |
| 17 | 11 Dec 2026 | **live** 1796995295-455b | Names and wayfinding like the sister sites (cross-site set A): Notebook is now My notebook in the tabs and Menu, the saving panel is Save or move my work everywhere, and How to use opens with "Choose your year and how much to show". |
| 18 | 11 Dec 2026 | **live** 1796995604-4a99 | AQA set (cross-site set E): the timed essay and Extract to essay's clock are 50 minutes, as in Paper 1 (two essays in 1 hour 45), with 7 to read and plan, 40 to write, 3 to check; the Exam room gains Before you finish (`EXAM.check`). |
| 19 | 11 Dec 2026 | **live** 1797006298-ec32 | Page shape (cross-site set B): Start here buttons in spaced capitals, chips and headings clear the Christmas trim, 40px quote chips on phones. |
| 20 | 11 Dec 2026 | **live** 1797006933-2bb0 | Quotation pages say Quotes on the small line, as the tab does. |
| 21 | 11 Dec 2026 | **live** 1797008247-6905 | Small fixes (cross-site set F): How to use shows Shortcuts once; opening Trace on its first thread no longer earns the Tracer seal (only choosing a thread does), so no toast arrives unasked; a viewport tag in the page head. |
| 22 | 12 Dec 2026 | **live** 1797096167-06c4 | Comfort settings (cross-site set C, part 1): Settings gains line and letter spacing and High contrast, as on the sister sites. |
| 23 | 12 Dec 2026 | **live** 1797097401-06b7 | Lighting changes at once, with no slow fade, as on Hereafter and Commonplace; changing a setting on a phone keeps your place in Settings. |
| 24 | 12 Dec 2026 | **live** 1797108462-6a60 | Shared pages like Hereafter's (Daisy, 12 Dec 2026): Settings laid out as Hereafter's; Trace arcs draw in order; Context as a card viewer; the Organiser opens on a big question with numbered folds. |
| 25 | 12 Dec 2026 | **live** 1797108952-a11d | Context cards laid out like Hereafter's, with their Did you know facts; lighting changes at once; the advent lights fit on phones. |
| 26 | 12 Dec 2026 | **live** 1797110671-8b20 | Set D: We have read up to on Classroom, so boards never use a line from beyond the stave reached. |
| 27 | 12 Dec 2026 | **live** 1797111718-9ca8 | Advent lights on phones: a few glow at a time (no wave), and the end pieces and the page no longer overlap the bulbs. |
| 28 | 12 Dec 2026 | **live** 1797118873-0d3a | Pages more like Hereafter: separate Timeline and Novella tabs, numbered folding sections, person pages open with what Dickens uses them for; Explode fixed in dark mode. |
| 29 | 16 Dec 2026 | **live** 1797423310-d46d | How to use laid out like Hereafter's (three first steps in a row, Find a feature, folding groups with numbered lines) with new entries for Step by step, Search, Your trail, Settings and teaching; bigger tap areas on phones for the Timeline dots and today's advent light. |
| 30 | 16 Dec 2026 | **live** 1797427297-33b3 | Phones: fold headings (Context card facts) at least 24px to tap; new shared check `check:a11y`. |
| 31 | 17 Dec 2026 | **live** 1797499852-c0f8 | Visual polish: on a laptop the page sits 38px in from the edge, as on Hereafter and Commonplace, with the menu still on one line. |
| 32 | 22 Dec 2026 | **live** 1797903485-35ba | The Timeline drawn as a tune, one note per moment, with Hear the tune; clearer Arcs chart; quotations wrap inside sentences; section numbers have no gaps. |
| 33 | 22 Dec 2026 | **live** 1797908252-004b | Portraits for all fifteen characters; Menu, Search and Top always in reach; one-line trail on phones. |
| 34 | 23 Dec 2026 | **live** 1798011575-7d2e | All fifteen characters redrawn as toy-theatre figures; a lamplighter on Step by step; drawn postcards; Write in three groups with a picture for each tool, and Worked examples written; past questions as one list; faces in Who said it? and on the flashcards; plain page headings; Blackout readable in the dark; the words on Fred’s, Bob’s and Tiny Tim’s journeys put beside the right staves; one line of tools on phones. |
| 35 | 24 Dec 2026 | **live** 1798132674-7a53 | The lamplighter walks properly; Topper drawn again; two new games, Then and now and Break the chain; each stave’s scene on the Timeline; ten Write tools on one line. |
| 36 | 24 Dec 2026 | **live** 1798155910-2968 | Settings opens fully on the page when the toolbar wraps onto two rows, and fits the height of the window. |
| 37 | 25 Dec 2026 | **live** 1798158792-86a1 | The magic lantern: a drawn slide for each of the 31 moments, on the Timeline, the stave pages and in the reader, with a slide show to watch or to tell yourself; an engraved initial for each stave; the games of Fred’s party (Yes and No, new each day; Blind man’s buff; How, When and Where; the alphabet; forfeits); marked lines in the reader wrap properly; a shorter row of moments and fewer, brighter lights on phones. |
| 38 | 25 Dec 2026 | **live** 1798159959-e51b | Desktop scale: smaller type, a wider page and a shorter header from 1101px up, with each heading beside its introduction. New title page: Bob’s fire grows a coal for each seal, Three for today, and a short contents. Fifteen shillings a week (a budget for the Cratchits), the story as a carol, the Twelfth-cake. Shorter pages: the glossary as a dictionary, one model answer at a time, one-line choosers on a phone. |
| 39 | 25 Dec 2026 | **live** 1798160711-eeb1 | Three whole essays with notes, two of them side by side on the same question; Two teams, a quiz for the board; quotation cards to print; six more secrets; How to use brought up to date. The quotation check now reads every constant a content file declares. |
| 40 | 25 Dec 2026 | **live** 1798161361-eee5 | A critical read-through: about forty corrections of fact (four games gave or marked a wrong answer), all 80 aims and context notes rewritten in plainer words, the theme and character summaries simplified, repeated phrases cut; a pressed Recall or Present in the toolbar can be read again. |
| 41 | 25 Dec 2026 | **live** 1798177277-ef49 | Every existing game improved: a picture beside each question (a lit window whose blind goes up on the speaker, slides that come into focus, a lamplighter who climbs a rung for each sentence), candles for the score, and endings that list what was missed. Order the story is a strip of slides, with threads between the two orders. 28 True or false statements, a hint for every line in Who said it?. The lantern slides move a little. |
| 42 | 25 Dec 2026 | **live** 1798178292-7000 | Exam and revision: Follow a word, Learn it by heart, Class words, Fold in the context; Fill the gap with 44 lines, four words that would all make sense and the reason for Dickens’s; the Exam room’s candle clock and coins, with plainer wording; pictures on every writing tool; on phones, Menu on the title line. |
| 43 | 25 Dec 2026 | **live** 1798179546-09f7 | Teaching, and help at both ends: a teacher’s note for each of the 31 moments (board and reader), Read with me, First sentences, a drawn scene across the top of each stave page; missed questions come round once more, number keys and Enter in the games; character pages and the Exam room say things once; small labels no longer in capitals |
| 44 | 25 Dec 2026 | **live** 1798196061-88b4 | Revision, exam practice and more to argue about: Eight for the tree (which eight quotations reach the most past questions), Out of the extract, Another pair of eyes, What readers have said (five published views, 1844 to 1940), and Untangle a sentence with 24 sentences and a page of its own |
| 45 | 25 Dec 2026 | **live** 1798197344-4ebf | Lessons without preparation, print, seasons and fun: A whole lesson (six of fifty minutes, step by step on the board), Sheets to print (eight kinds, A4), The story in two minutes, A letter from Scrooge with a picture that fills in, What you have written in My notebook, one of Topper’s crackers a day; Twelfth Night, Dickens’s birthday and the day before a test |
| 46 | 25 Dec 2026 | **live** 1798213425-9757 | Test soon as a guided run and the planner as a calendar; a doll’s house with two rooms on every theme page; Strike a balance and Lose the frame in Write; Extract to essay with the text beside the work; the keyboard keeps its place; ten content corrections; pages print dark from Fog |
| 47 | 25 Dec 2026 | live 1798214602-c3e8 | Past questions checked against AQA’s papers, with the ten real extracts to work on and print; Word help; Trace stave by stave with pictures; the decoder in the words of each question; a fuller Timeline moment; fog that lifts in Stave 1 |
| 48 | 25 Dec 2026 | live 1798216225-f6a2 | Twelve lantern slides with a lever that acts out a line; A paragraph in slips; the Exam clock, with extra time; five older games side by side on a laptop; closed sections two to a row; the narrator’s portrait visible in Fog |
| 49 | 25 Dec 2026 | 1798217246-39dc | Must know has its own short, plain version of every character, theme and stave; a sentence to finish for each character; At your elbow, a game about the narrator; heading order put right on three pages |
| 50 | 25 Dec 2026 | 1798231795-e296 | A method at work: twelve drawn scenes on the Glossary in which a line acts out its method, with Name it; Quotes gathered by scene; context cards without the fact and with it; pictures beside past questions; model answers carry the last grade’s advice forward. Printing mended on every sheet and long page, and about 35 slips of fact put right after a second reading against the novella |
| 51 | 25 Dec 2026 | 1798233089-53fe | How warm is Scrooge? (five fires to stoke, then compare and argue); Long and short (an extract’s sentences as icicles); ten common mix-ups that open on the better version; the Telescope’s “the the” mended; practice questions say “in the novel as a whole”, as AQA does; 21 KB of leftover style rules taken out |
| 52 | 25 Dec 2026 | 1798234203-851e | The Classroom boards and lesson steps fill the screen; Explode a line (unreadable since version 42), Bingo and the Debate line mended; a candle timer, seat numbers from a hat, votes counted, a character asked five ways, thirty bingo cards to print; “Stuck?” in nine games and a harder way to play in four |
| 53 | 25 Dec 2026 | 1798234885-452a | For a first visit: a signpost on Games and Write that shows where to start; at Must know the quotations open on the 16 lines to learn first and the Exam room on five pictures in plain words; the lists of games fold on a phone |
| 54 | 25 Dec 2026 | 1798235649-f5aa | The reading desk: twelve lines, a choice of voices acted by a reader at Dickens’s crimson desk, then the novella’s own words for how each is said; the same lines on a class board, How is it said? |
| 55 | 25 Dec 2026 | 1798236273-f632 | Slides in the dark: write what you remember about a stave and each moment lights its slide; boards lined up as a lesson and run from a clicker; every wrong answer to a hinge question has a line to say, a moment to go back to and a second question |
| 56 | 25 Dec 2026 | 1798237349-3d02 | Against the wind: for every character, theme and motif, the line that does not fit, and one sentence with room for both; a second line for every context fact; somewhere to answer every question to argue; model answers open on the highest grade at Stretch |
| 57 | 25 Dec 2026 | 1798238186-d4f0 | Coming back: the door on the title page changes with each stave marked as read, a returning pupil is asked about one picture from last time, and the way in is the next unread stave; Slides in the dark forgives a slip in spelling |
| 58 | 26 Dec 2026 | 1798248858-c640 | Read this page to me: a crier who reads any page aloud, lighting each word; the 31 moment summaries rewritten in short sentences, with a plainer question for each at Must know; other long sentences shortened |
| 59 | 26 Dec 2026 | 1798249722-ddc5 | The careless painter: fourteen lantern slides, each with one thing painted wrong, to find and prove, and a class board; a picture at every stop of each character’s journey, and what Dickens uses them for beside the portrait |
| 60 | 26 Dec 2026 | 1798250664-59ac | Blind man’s buff, How, When and Where, Forfeits and I love my love with an A redrawn, each with a picture that does some of the work; The story as a carol’s buttons repaired on laptops; every page fits a 320px phone |
| 61 | 26 Dec 2026 | 1798251335-0ede | The writing tools show their working: pictures and ready lines in the essay planner, changes marked in Draft, revise, compare, the pupil’s paragraph marked in the AO check, a candle for the timed essay; Review today counts by the day |
| 62 | 26 Dec 2026 | 1798252348-6b1c | The exam pages: a question decoder that takes each past question apart in its own words, model paragraphs at grades 5, 7 and 9 for every past question, notes beside the paragraph on laptops, Guess the grade mixed up |
| 63 | 26 Dec 2026 | 1798253182-7172 | Ready for January: a better revision planner (Tuesdays and Wednesdays can be days off at every level, more exam practice, pictures, footprints for jobs done, a copy to print) and a New Year resolutions game |
| 64 | 26 Dec 2026 | 1798254299-73f7 | The phone: every page begins higher and the title page's main button is on the first screen. Search finds every game and writing tool, puts the best match first and forgives a spelling |
| 65 | 26 Dec 2026 | 1798255736-eaf1 | By the fireside: twenty questions for a parent, carer or friend who has never read the novella to ask, with what to listen for; then the pupil asks eight back; a sheet for parents’ evening |
| 66 | 26 Dec 2026 | 1798256512-982a | Carry it on, a writing tool for the step from one paragraph to the next: an essay in five sentences for all ten past questions, with a street of lamps |
| 67 | 26 Dec 2026 | 1798257207-ca87 | Two class boards, Freeze frame and What comes next?, and Board mode draws every board as large as will fit |
| 68 | 26 Dec 2026 | 1798258642-4782 | Every game ends with an easier page and a harder one; plain first lines on the context cards; past questions that show the part that changes; the hard question open at Stretch |
| 69 | 26 Dec 2026 | 1798259044-be22 | Questions to argue: two sides, two lines for each, a candle to move and one good answer for all 28 hard questions |
| 70 | 26 Dec 2026 | 1798259814-af04 | All the year: a house with a window for each month of 1844, twelve drawn scenes of Scrooge keeping his promise, each with a question and one revision job |
| 71 | 26 Dec 2026 | 1798260427-9b39 | Quicker pages: each page worked out once instead of five times, a garland that twinkles without redrawing the page, and Calmer motion now stops the snow on the December title page |
| 72 | 26 Dec 2026 | 1798260984-6413 | More to play: 32 more True or false statements, one stave at a time if you like, with new sets for Strike a balance, Fold in the context and Another pair of eyes, and four new portraits |
| 73 | 26 Dec 2026 | 1798261421-9dbc | A wreath of the eight themes: tie any two together and see how they meet. Small parts: eight people who are there for a page, and what the novella would lose without them |
| 74 | 26 Dec 2026 | 1798261693-1353 | A window for every line: a street at night on Quotes, a house for each stave, and a window that lights when a line is learnt. The filters take one row |
| 75 | 26 Dec 2026 | 1798262000-bce4 | Homework to set: eighteen notes to copy or print (10, 20 or 30 minutes for each stave and for the exam question), each with a one-minute check for the next lesson |
| 76 | 26 Dec 2026 | 1798267087-a41f | The novella as an open book with pages that turn, 54 questions to stop at along the way, and What readers have said as five readers at one table |
| 77 | 26 Dec 2026 | 1798267554-710a | Read it in parts: nine scenes of the novella as a script for a class, with each speaker’s face, a part to learn and a copy to print |
| 78 | 26 Dec 2026 | 1798268261-f473 | Trace walked one moment at a time and chosen from faces and pictures; the Classroom boards in a rail beside the board, each with what it is for |
| 79 | 26 Dec 2026 | 1798268717-0d36 | Find your place: ten questions that show a pupil where to start, with five carol singers; Write's 18 tabs in three stages |
| 80 | 26 Dec 2026 | 1798270214-90fb | Listen and answer, a quiz read aloud with time to think; The twelve strokes, 48 questions that get harder; rows of faces and pictures on character and theme pages; more for the Do Now board |
| 81 | 26 Dec 2026 | 1798270684-170e | My notebook opens with a desk that fills as a pupil works, and one suggestion for what to do next; old or mistyped addresses find their page |
| 82 | 26 Dec 2026 | 1798271640-04a9 | Extract to essay works one step at a time beside the extract; Exam room shows the six levels as a flight of steps; practice questions sit beside the past ones |
| 83 | 26 Dec 2026 | 1798272044-b095 | The places: a drawn map of fifteen settings in the order Scrooge sees them, which turn gold or grey as pupils visit them |
| 84 | 26 Dec 2026 | 1798272668-16e5 | Fifteen short sounds, one for each place, and Eyes shut, a game and a class board; the bar at the top fits a small laptop after Step by step |
| 85 | 26 Dec 2026 | 1798273073-e42e | Step by step in pictures: a large picture beside each of the ten moments, Put the ten in order, and exam questions chosen by picture |
| 86 | 26 Dec 2026 | 1798273440-4e45 | Topper's tree: thirty places on a Christmas tree, an ornament for each secret found, and one riddle at a time |
| 87 | 26 Dec 2026 | 1798273725-cdb4 | How to use in pictures, starting with the page you are on; Back closes whatever is open on top; sounds in the magic lantern |
| 88 | 26 Dec 2026 | 1798274267-ac03 | The AO check rebuilt: pupils say what each sentence does, candles are lit, then there is one thing to do next and the quotations are checked |
| 89 | 26 Dec 2026 | 1798274575-cfc0 | What is it doing? as a class board (vote with one to six fingers) and as a printed sheet; two more paragraphs to practise on |
| 90 | 26 Dec 2026 | 1798275358-0a98 | A good fit: the precise word for a character, as a game, a class board and a panel on each character's page |
| 91 | 26 Dec 2026 | 1798275797-4241 | Mark the extract: watch a reader mark one of AQA's extracts with a pencil, choose three marks to write about, then mark it yourself and compare |
| 92 | 26 Dec 2026 | 1798276126-7a81 | Explode a line: the scene in the middle, the key word marked, the past questions it could help with, and nothing said twice |
| 93 | 26 Dec 2026 | 1798276467-ffc4 | stave pages and theme pages tell their story once, in pictures |
| 94 | 26 Dec 2026 | 1798276862-034c | the knowledge organiser in pictures; the exam room and debates use the whole width; character pages print a line once |
| 95 | 26 Dec 2026 | 1798277372-d15d | an accuracy read of everything new since version 50; one lens at a time when a line is exploded on a phone |
| 96 | 26 Dec 2026 | 1798277628-5c2c | journey lines chosen to fit each stage; past and practice questions on theme pages as scenes |
| 97 | 26 Dec 2026 | 1798278226-0c38 | the planner shows what goes into it before it has a date; a clock face on every lesson plan; scenes over Scrooge's five fires and on the fireside choices |
| 98 | 26 Dec 2026 | 1798278820-e9be | on a phone the novella opens as pages to swipe; practice questions have the full width of a phone again; the sheets to print are a short list there |
| 99 | 26 Dec 2026 | 1798279217-dfd2 | My notebook prints a revision page of the pupil's own: kept lines on a fold, what is still missed, and their own sentences, on one side of A4 |
| 100 | 26 Dec 2026 | 1798279634-a1e6 | tablet and small laptop sizes: the question in Pick the evidence is no longer squeezed; long rows of sub-pages fit on one line; #timeline, #themes and other plain names find their page |
| 101 | 26 Dec 2026 | 1798280248-9b33 | Step by step can cover its quotations, so pupils say each one from its picture; the older content and all 80 quotation notes read against the novella, with nine corrections |
| 102 | 26 Dec 2026 | **live** 1798288662-9b56 | Typing is saved even if the tab is closed at once; the dancers at Fezziwig’s ball redrawn with arms and legs in proportion; the first letter of every heading level with the rest |
