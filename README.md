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
| 55 | 25 Dec 2026 | **live** 1798236273-f632 | Slides in the dark: write what you remember about a stave and each moment lights its slide; boards lined up as a lesson and run from a clicker; every wrong answer to a hinge question has a line to say, a moment to go back to and a second question |
