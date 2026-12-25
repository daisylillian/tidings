# Handoff: how Tidings works

The page is one HTML fragment, `dist/tidings.html`, joined from `src/` in the order of `src/manifest.txt` by `tools/build.mjs` (a path ending `/*.css` or `/*.js` inserts every such file in the folder, sorted by name). The script is one IIFE split across pieces: `src/core/00-open.js` opens it, `src/init.js` closes it with `boot();`.

Tidings was forked from Reckoning on 7 Dec 2026 and rebuilt for *A Christmas Carol* on 8 Dec 2026 (first build, PR #1). The engine keeps Reckoning's structure, so Reckoning's docs are a guide to anything not written down here; the differences are below.

## Writing the copy
Pupil copy follows the No AI-isms rule in CLAUDE.md. Since the clarity pass (9 Dec 2026), the Look closer model notes (`lens` in `quotes.js`) are short, concrete sentences a Year 10 pupil can say aloud: name the thing, the word or the picture, and avoid abstract nouns ("legible", "material basis", "coexist"). Where `ex.says` and `ex.arg` repeat `lens.m` and `lens.a`, keep them the same text. The page never mentions department notes or files.

Since the phrasing pass (9 Dec 2026, version 15), headings, taglines and card lines are plain descriptions of what is there. Avoid slogan shapes: "X, one Y" ("Five staves, one change"), "X, until he is not", "X, then write it better", "Find them, name them, fix them", "not as a decoration", "one thing at a time" repeated on every card, and pep talk ("You know more than you think"). Character tags (`tag` in `people.js`) are short quotations from the novella.

An open scrap note (`src/features/scraps.js`) closes on a tap outside its `.scrap-wrap` or on Escape (`scrapsClose`, version 16).

## Map of `src/`
| Piece | What it holds |
|---|---|
| `markup/00-head.html`, `01-body.html` | Title and fonts (Playfair Display, Old Standard TT, Libre Caslon Text, Libre Franklin, Atkinson Hyperlegible, IBM Plex Mono); the masthead (`.mast` > `.bar` with `.crest`, `#bell`, `.brand`, `.proscenium` which takes the street engraving, `.tabs`, `.menu`), `#tools`, `#crumbs`, `#subnav`, `#main`, the footer, the dialogs (`#dlg` Look closer, `#sdlg` Search, `#hdlg` How to use, `#edlg` a secret, `#dlg-sw` My work), `#eggcard`, toast, overlay, ruler, `#edna-peek` (Topper), `#sw-warn` |
| `styles/00-engine.css` | Rules the engine needs (Show levels, Recall, Present, calm motion, folding, dialogs). Keep these in any redesign |
| `styles/01-tokens.css` | Palette, type and the four lightings: Candlelight (default), Snowlight (`snow`), Fog (`fog`, and the system's dark setting), All the year (`allyear`, the reward). The page warms stave by stave (`--chill` from `html[data-act]`) |
| `styles/66-plates.css`, `67-stamps.css` | The engravings' inks (`--lp-*` per lighting) and classes; plates, covers and page emblems |
| `styles/20-stage.css` | The masthead: the green wrapper with gilt rules, the bar and tabs (the street's inks `.sv-*` stay for `ART.stage`, which is not placed) |
| `content/argue.js` | WEIGH, CLINIC, RIVALS: Weigh the evidence, Interpretation clinic and rival readings (8 Dec 2026) |
| `content/parts.js` | PARTS (each stave split into numbered moments, located by a `find` phrase) and MOTIFS (cold, light, chains, money, food, time) for Trace and Read the novella (8 Dec 2026) |
| `content/extracts.js` | EXTRACTS: nine practice extracts (stave, paragraph range in TEXT, context line, default focus, glossary) for Extract to essay (9 Dec 2026) |
| `views/15-extract.js` | `#extract[.<xid>[.<focus>]]`: Extract to essay, after Hereafter's: the paper (sentences tappable), glossary, question; microscope, telescope (Trace steps before and after), argument, 45-minute write. Saved under `U.notes.ext.<xid>` |
| `styles/c02-press.css` | The press (9 Dec 2026), loaded last: Fraunces for titles, tabs and chips; letterpress ink (`#td-ink`) on big type; laid paper and foxing; woven cloth masthead; compact page heads; the people map with emblems; Extract to essay |
| `content/untangle.js` | UNTANGLE: Dickens's long sentences with {who|w} {does|v} {to whom|o} markers, plain words and how each is built; shown in the reader's moment (fifth pass, 9 Dec 2026) |
| `content/fixit.js` | FIX_TYPES, FIXIT (answers with examiner-report mistakes), TWOQ (one extract, two past questions) for `#write.fix` and `#write.twoq` |
| `content/scraps.js` | SCRAPS: twelve hidden scraps, one per page head (`v`, `a`), each with a symbol and a fact |
| `features/scraps.js` | `scrapsPlace(r)` (called from `render`) puts the page's scrap in `header.head`; `ACT.scrapTap` opens its note and keeps it in `U.notes.scraps`; `scrapTree()` draws the tree on the title page |
| `styles/c04-fifth.css` | Fifth pass, loaded last: Untangle, Find and fix, Two questions, scraps and the tree; `--tilt:0` (nothing tilts) and plain advice labels; phone title page leads with the title |
| `styles/c05-sixth.css` | Sixth pass, loaded last (9 Dec 2026, Daisy: like Hereafter): the explosion bursts out as in Hereafter (`.ex-still` on a redraw keeps it still); a page fades in once on arrival and stays still when a click redraws it (`.view.still`); a fold fades in only when the pupil opens it (`.opening`, set in `fold.js`); the navbar is one line of plain links parted by gilt rules; the advent and secret cards sit bottom left, framed on the cover cloth, with a label line, a heading and the line |
| `content/reading.js` | READING (per moment "stave.part": sym, sum, look) and GLOSS (85 period words and meanings) for Read the novella (9 Dec 2026) |
| `views/05-play.js` (Read the novella) | `#read.<n>[.p<part>|.<paragraph>]`: one moment at a time after Hereafter's Play page: picker of every moment, the page (symbol, title, what happens), glosses Tap/Margin/Off, Mark lines/speech, Read aloud; side notes (Notice, extracts here, lines to know, numbers); a paragraph number makes an extract (`extract.c<n>-<from>-<to>`, `xCustom` in 15-extract.js). Settings under `U.notes.read` |
| `styles/c03-fourth.css` | Fourth pass (9 Dec 2026), loaded last: Caslon small capitals in place of the inherited mono (`--lab-caps`); the reader; Look closer after Hereafter's dialog (lens colours `--l-m`…`--l-l`, which were never defined); open ruled quotation cards with ❦ for core lines; stave moments list; Topper engraved |
| `content/phrases.js` | PHRASES: the phrase heading of each page; `head()` turns the page's name into the kicker (8 Dec 2026) |
| `styles/76-trace.css` | Trace, rebuilt after Hereafter's: the telescope of moments, follow chip, rows, moment steps, How it changes, exam-style question; moment headings in Read the novella |
| `styles/c01-book.css` | The book overhaul (8 Dec 2026), loaded last: ruled boxes with a fine inner rule instead of coloured top bars, the gilt italic wordmark, the 1843 title page; second overhaul: Fog inks, page manner (kicker, phrase, engraved initial `.ini`), serif controls, paper toasts, the `.col-fin` tailpiece |
| other `styles/*.css` | Pages, quotations, characters, rooms, Trace and the working rooms (`75-case.css`), games hub and Blackout (`80-casefile.css`), motion, Through the year (`96-year.css`), wayfinding and ease |
| `art/00-art.js` | Working icons: Look closer, Keep, the five lenses, the stairs |
| `art/40-engravings.js` | Every picture: the symbol set `S` and all emblems, plates, stave covers, eras, cameos, the masthead street, the candle, seal, ribbon, card and Topper; and the CSS masks (`--sil-<id>`, `--art-thread` a chain, …). Contract in `docs/ART.md` |
| `content/*.js` | The novella's content (shape: `docs/CONTENT-SCHEMA.md`). `text.js` is the whole text |
| `core/01-app-core.js` | Helpers, storage (`S`, `U`, `save()`, `nb`/`nbSet`), Recall, settings and lightings (`THEME_BASE`), `TABS`, routing (`VIEWS`, `SECTION`, `SUB`, `TABOF`, `PAGE_TITLES`), events |
| `core/02-data.js` | Guarded aliases for content (`QB`, `PPL`, `ACTL`, `TXT` …), lookups, `inText()` (is a pupil's quotation in the novella?), `rich()`, `qcard()`, `richBeat()` (no second copy of a line already in the text), panels |
| `art/45-portraits.js`, `art/47-scenes.js` | The characters; the lamplighter, the writing tools and the postcards (23 Dec 2026) |
| `content/steps.js` | STEPS: Worked examples in Write, on June 2023 (23 Dec 2026) |
| `core/03-explode.js`, `04-search.js` | Look closer; Search (indexes the whole novella too, with a snippet round the match) |
| `views/05-play.js` | `play` (the novella: staves, Read the novella, ways in, the whole-novella thread, How Dickens tells it, Echoes), `act.<n>` (a stave, with its cover), `read.<n>` (the whole stave; bank lines marked, each opens Look closer) |
| `views/06` to `14` | Characters and themes, context and quotations, exam room, Step by step, notebook and classroom, title page and How to use, Trace and arcs, Write, organiser |
| `features/hub.js` | The grouped games hub (Remember it, Make something), the plan check, Blackout (`games.blackout`, passages in `BLACKOUT`, choices in `U.notes.blackout.<id>` as word indices) |
| `features/games.js`, `newgames.js`, `recall.js` | Who said it?, Order the story, True or false, Review today; Fill the gap, Guess the grade, Which character are you?, Postcards; First letters |
| `features/secrets.js` | Topper’s list (`edna`), every secret mechanic, the bell, sound |
| `features/year.js` | Through the year: the trim under the masthead on set days (advent candles 1 to 24 Dec, then Christmas, New Year, Halloween, Valentine's) |
| `features/savedwork.js` | My work: export, import with merge and preview, undo, storage warning |

## Seventh pass notes (9 Dec 2026)
- Past questions are in AQA's wording: “Starting with this extract, explore how Dickens presents …”, with the two Write about bullets (June 2023 and June 2024 checked against AQA's question papers, `verified:true`; the rest from two published lists that agree). Each names its extract (`ext`) and, where Extract to essay has the same passage, links to it (`x`). The paper says Chapter where the book says Stave; the exam page says so.
- `features/evidence.js` (after `hub.js` in the manifest): Pick the evidence (`games.pick[.<pq>]`, ported by idea from Reckoning; it replaces the `pkOf` stub in `hub.js`, now a `let`), Link it (`games.link`), Climb the ladder (`games.ladder[.<id>]`), a third games group, Think like an examiner, and Check yourself on every stave page (`VIEWS.act` wrapped; hinges from `HINGES` with that `act`; answers live in `V.hng` for the visit only). Saved under `U.notes`: `pick.<pq>`, `play.pick`, `play.link`, `play.ladder`, `ladder.<id>`.
- A stave page's hidden scrap sits beside its cover (`#v-act header.head .scrap-wrap`), not on it.
- On phones: the quotation filters are one sideways-scrolling line per group; the Ways in are two to a row with titles only; tags have no tap-target height.
- Secrets s23 (tap the knocker on the title page: `ART.marley`, `src/art/50-marley.js`, over the door for 2.6 s) and s24 (type “laughs”).
- `styles/c06-seventh.css` holds all of it.

## Sixth pass notes (9 Dec 2026)
- The quote explosion is called **Explode** on the page, as in Hereafter (the button carries `ART.burst`); its dialog reads “I am exploding the quote / Five lenses. Prompts, not boxes.” The five lens icons are Hereafter's (`ART.lens5`; Meaning is a text `?` in `.ic-q`). Code names (`openExplode`, `lensBtn`, `.btn.lens`) are unchanged.
- Nav labels shortened so the row fits one line at 1280 and above: Novella, Quotes, Notebook (page titles keep their full names).
- The old rotating `td-unfold` keyframe is gone; nothing on the site flips.

## Routes
Tabs: `play`, `people`, `ideas`, `context`, `quotes`, `trace`, `glossary` · `write`, `games`, `soon` · `exam`, `organiser` · `book`, `classroom`. Menu extras: `steps`, `edna`, `help`. The Menu is Hereafter's: Title page, then folding group headings that open card grids, the current group open.

| Route | View |
|---|---|
| `home` | Title page: the In this number card (begin, test soon, Step by step; year and Show), the title leaf with the door cover, the ways in, line of the day, the characters in order of appearance |
| `play`, `act.<1-5>`, `read.<1-5>` | The novella, a stave, the whole stave to read |
| `people`, `person.<id>`, `arcs` | Characters (cameos), a character, arcs and the map (kinds: family, work, love, care) |
| `ideas`, `idea.<R P G K I T C F>` | The eight themes |
| `context`, `quotes`, `glossary` | Context by era (1843, Dickens, Christmas, Form, After 1843), the bank with filters, the glossary |
| `trace`, `trace.person.<id>`, `trace.idea.<id>` | The whole novella on one line, a thread step by step |
| `steps…` | Step by step (story, people, ideas, quotes, essay, teachers) |
| `write…`, `exam`, `pastq`, `decode`, `models` | Writing tools and the exam room |
| `games…`, `soon`, `planner`, `organiser`, `book`, `classroom`, `edna` | Games, Test soon, planner, organiser, My notebook, classroom, Topper’s list |

## Storage
Keys `td-` (`td3-` … `td9-` reserved for later families): `td-set` settings, `td-u-<field>` per field of `U_FIELDS` (saved, words, notes, ex, rc, studied, self, steps, plan, bookNotes, eggs). `td-ver` and `td-sw-…` are reserved. Games keep scores under `U.notes.play.<game>`, Blackout under `U.notes.blackout`, Step by step under `U.notes.sbs`. `SW_VER` is 1.

## Checks
- `npm run check:quotes`: every bank entry word for word in `TEXT`, every other quotation in `TEXT` or the bank, content shapes (people, staves, secrets, Blackout, Which character are you?).
- `npm run check:views`: every route at 1280 and 390, Must know and Stretch, Look closer on every bank line, Recall; no console errors or sideways scroll.
- `npm run check:journeys`: 20 journeys of real clicks (title page to a stave, Keep, notes, Show and Recall, Topper’s list, every secret mechanic on a fixture page, Step by step, games, Trace, Write, classroom, Look closer settings, First reading).
- `npm run check:savedwork`: export, import, merge, undo, malformed files.

## Known gaps (first build)
- Past questions are recorded from the department's files; their wording is to be checked against AQA's papers.

## Cross-site set A (11 Dec 2026)
Names and wayfinding aligned with the sister sites: Notebook is My notebook (tab and Menu); the saving panel is Save or move my work; How to use opens with "Choose your year and how much to show". Version 17. Shared vocabulary from now on: **My notebook** (kept lines and notes), **Save or move my work** (the saving dialog), **How much to show** and **year** together as How to use's first step.

## Shared pages, set 1 (12 Dec 2026)
`src/styles/c08-shared.css`: the Settings panel laid out as Hereafter's (as on Reckoning; pressed toggles were white on cream before), Trace arcs draw in order and lit moments pop (`--d` set in `traceScope`), and `.view.within` (set in `render()` when the route changes but the page does not) stops the whole page fading again.

## Shared pages, set 2: Context (12 Dec 2026)
`VIEWS.context` (`07-context-quotes.js`) is Hereafter's card viewer, as on Reckoning: tabs (Cards, Common mix-ups, Did you know?) in `V.cx`, a search and era chips, a list of cards beside one open card (or All cards). Each card: plate, fact, So what (`why`), the bank lines it quotes, a sentence to weave it in (`notes.ctxw.<id>`), Could you use it in an essay? (`notes.ctx.<id>`), seen in `notes.ctxseen.<id>`. CSS in `c08-shared.css`.

## Shared pages, set 3: Organiser (12 Dec 2026)
`VIEWS.organiser` (`14-organiser.js`) on screen is Hereafter's shape: the big question (`SOON.bigQ` in `soon.js`), a Revise it strip (Cover the answers, Flashcards, Word hunt, Games, Test soon), then each box of the A4 sheets as a numbered fold (`orgSecs()` reads them out of `organiserSheets()`, so the sheets stay the one source). The sheets themselves (`.org-print`) are hidden on screen and are what Print the organiser prints. CSS in `c08-shared.css`. The Glossary already works the same on Reckoning and Tidings (Hereafter has no glossary page), so it is unchanged.

## Shared pages follow-ups (12 Dec 2026)
Did you know facts sit on their context cards (`ctx:` on each `DYK` item names the card). A card shows its first sentence as a summary, then the rest of the fact in an open fold, The facts, then So what?, the weave box, Did you know?, See it in and Could you use it?. Colour tokens change at once; only `html[data-fade]` cross-fades them. On phones (640px and under) the side ornaments hide and the page drops a little lower when the advent lights hang, so the bulbs clear the cover (12 Dec 2026).

## Set D: Classroom and teacher notes (12 Dec 2026)
Classroom: We have read up to (`V.clsUp`, `upOk`): boards never use a line from beyond the stave the class has reached; it narrows `inFocus`, `tagFocus` and `focusQ`.

## Like Hereafter (12 Dec 2026)
- `#play` is now a Timeline in Hereafter's shape: the whole the novella as a line of staves and lit moment dots, then the stave heading, a big question, moment cards and one open moment (what happens, lines, Look closer, previous/next). Code in `src/views/04-timeline.js`; moments in `src/content/moments.js` (`MOMENTS`). Route `#play.<n>.<i>`, last pick kept in `V.tl`.
- Long pages fold into numbered sections (`src/features/fold.js`): number, title, a one-line note from `PANEL_NOTES` (`src/content/sections.js`, keyed `view.panelId`), Open/Close label. The old "On this page" list is a Sections bar.
- Person pages open with a dossier (`dossierHTML` in `06-people-ideas.js`): what the writer uses them for, two readings, their path per stave.
- Styles for all of this: the last style file (`*-hlike.css`).
- Tidings has separate Timeline (`#play`) and Novella (`#read`) tabs, as Hereafter has.

## How to use like Hereafter's (16 Dec 2026)
How to use is laid out as Hereafter's and Commonplace's: three first steps in one row, a Find a feature box, then folding groups (`details.hp-g`, first open, with a count) holding numbered lines (`.hp-items > li`, title in bold, then the text). Groups follow `HELP_ORDER` in `views/11-home-help.js`; a help item may carry `go` (a route, or `@settings`), drawn as a small Open button. New items: Go step by step, Find anything, Retrace your steps, Make it comfortable, and a Teaching with it group (Classroom, Present, Teacher notes). On phones the Timeline moment dots and today's advent light have taller tap areas.

## Phone and motion check (16 Dec 2026)
- `tools/check-a11y.mjs` (kit 1.1.0, `npm run check:a11y`, its own CI job) walks the page at 390px from the title page, opens every fold, and fails on a control with no name, a control under 24 × 24px that is not inline in text, a console error, or anything still animating with reduced motion on. Deliberate exceptions live in `site.json` `a11y.small`, each with its reason.
- Fixes it asked for: every `summary` at least 24px tall (the Context card facts fold), in `src/styles/c09-hlike.css`.

## Visual polish pass (17 Dec 2026)
- `--gutter` is `clamp(16px,3vw,38px)` (was 16px), so the masthead, toolbar, trail and page sit 38px in on a laptop, as on Hereafter and Commonplace; phones keep 16px.
- To keep the navbar on one line with the wider gutter, the tight nav rule in `c09-hlike.css` now applies from 1101px up (10px gap, .95rem).

## Craft pass (22 Dec 2026)
- Section numbers on folding panels are CSS counters (`.pn-n::before`), so sections hidden by the Show level leave no gap.
- Quotations inside sentences (`rich()`) are now `<span role="button" tabindex="0" class="iq">`, because a `<button>` cannot wrap across lines and left holes in paragraphs. Style and select them as `.iq[role="button"]`, never `button.iq`. Enter and Space still open them (`01-app-core.js`).
- `arcChart` (`src/views/12-trace-arcs.js`) is drawn for the width it has, with each name at the end of its line, and sits beside the reasons on a laptop.
- **The tune**: the Timeline is drawn as a musical stave (`src/views/04-timeline.js`, `.tl-tune`), one note per moment. The higher the note, the more warmly Scrooge treats other people. Data: `TUNE` in `src/content/tune.js`, labelled on the page as one reading. Hear the tune (`ACT.tuneHear`) plays it with WebAudio, only when pressed; it stops when the pupil leaves the page.
- Styles for all of this: `src/styles/c10-craft.css`. Journeys: "the novella as a tune", "reading: section numbers…".

## Quality pass (22 Dec 2026)
Improving what was there, no new tools.
- **Portraits** (`src/art/45-portraits.js`, `src/styles/c11-portraits.css`): fifteen hand-coloured profiles built by `face()` set `ART.person`. The people map (`relationMap()`) uses them, with Scrooge in the middle. Small motions stop under Calmer motion and reduced motion. The old emblems are gone, except the narrator's quill.
- **Always in reach** (`src/features/reach.js`, `src/styles/c12-reach.css`). Where the tabs fold into the Menu (1259 px and narrower, or a very short window), a fixed strip `#reach` appears once the header has scrolled away: Menu with the page's name, Search, Top. Menu goes to the top and opens the real menu; closed with the button or Escape, it returns to the same place. Wider, the brand row scrolls away and the tabs and tools stay: `headPin()` measures the row and `--mast-h` lifts `.mast`; `--mast-v` is what stays, for anything sticky below it. A Top button appears after a screen or so. No storage.
- **Your trail on a phone** is one line that swipes sideways, scrolled to this page.
- Quotes now ends with a Next step (`NEXT_DEFAULT.quotes`).

## Improving what exists (23 Dec 2026)
Every page of the four sites looked at again on a laptop and a phone, light and dark, and the weak parts redone. No new tools and nothing new saved.
- **Characters** redrawn (`src/art/45-portraits.js`), and four minor speakers added. `src/art/40-engravings.js` hands its drawing tools on as `ART.kit`; `src/art/47-scenes.js` uses them for the lamplighter, the writing tools and the postcards. See `docs/ART.md`. Styles: `src/styles/c13-scenes.css`, loaded last, which holds most of what follows too.
- **Who said it?** and the character flashcards show the face beside the name (`faceArt()` in `src/features/games.js`; `choices()` takes a picture as an answer’s third item). A flashcard is a card that turns when it is tapped (`ACT.fcFlip`), and its answer is the character’s role, then the quotation.
- **Postcards** (`src/features/newgames.js`): the scene and the line on the front; on the back a message, an address and a stamp with the speaker’s portrait. A Theme menu chooses the pile.
- **Write**: the tools in three groups, Plan it, Write it, Check it (`WRITE_GROUPS` in `src/views/13-write.js`), each with its picture; a tool already begun says so. **Worked examples** has its content at last (`STEPS`, `src/content/steps.js`). The Essay planner is a grid on a laptop. The menu of questions names each by its focus (`pqText`, `questionPick(id,label)`).
- **Past questions** are one list (`pqRow`, `pqBegun` in `src/views/08-exam.js`): year, question, extract, what to do with it, and a Theme filter. “Reported” stands in the year column, explained once under the list.
- **Look closer**: the quotation stays in view while a pupil writes in the five boxes (`src/features/pinquote.js` sets `--pin-h`).
- **On a phone** a section with five or more views keeps them on one line that slides sideways, with the current one in the middle (`subStrip()` in `01-app-core.js`; `data-more` says which edge fades).
- **Headings** (`src/content/phrases.js`) say what the page is for; a tool the sites share has the same heading on each.
- **Faults found**: on a character’s page the one-word summaries of the journey were matched to the wrong staves for anyone who is not in every stave (Fred, Bob, Tiny Tim); they are matched by stave now (`arr(p.path)[+k-1]`). Blackout’s page was dark on dark at night. The chosen context card, the lens icons and the envelope lost their lines at night.
- No coloured stripes down the left edge of a box anywhere: a box is ruled all round. A dotted line down a list of moments, and the marker on the chosen item, stay.

## More its own, and new tools (24 Dec 2026)
- **The lamplighter** (`src/art/47-scenes.js`; keyframes in `src/styles/c13-scenes.css`): a jointed paper figure. The street is a still picture; the prints, the man and the snow are layers over it (`.ll-over`). He takes three strides from lamp to lamp in 2.3 s, his feet stay where they land, and he stops standing. If the lamps move, the keyframes must be worked out again: the stride has to equal a third of the gap.
- **Topper** (`ART.peek` in `src/art/40-engravings.js`): drawn again as a toy-theatre figure in his blindfold, and he feels his way out from behind the tabs (`eggCorner()` in `src/features/secrets.js`).
- **Then and now** and **Break the chain** (`src/features/carolgames.js`; pairs in `src/content/thennow.js`, `THENNOW`): Stave 1 lines matched to the Stave 5 lines that answer them, on a sheet with a fold; and ten links of Scrooge's own chain, one broken by each right answer. Saved in `play.thennow`, `play.chain` and `thennow_line` under `U.notes`.
- **Timeline**: each stave's scene stands beside its heading. Trail and page titles name the step.
- **Not done**: “monthly parts” with a number and a price on the staves. *A Christmas Carol* came out whole, on 19 December 1843, so a serial wrapper would teach something untrue.
- **Settings panel** (`fitPanel()` in `src/core/01-app-core.js`, after Hereafter's `fitDisp`): when the toolbar wraps and Settings lands near the left edge, the panel lines up with the button's left instead of running off the page; it is never taller than the space below it.

## The Christmas round (25 Dec 2026)
Daisy asked for as much improvement as possible on every front, in rounds. The list is in `docs/ROADMAP.md`; versions 37 onwards in the README say what went live when.

New pieces:
| Piece | What it holds |
|---|---|
| `art/48-lantern.js`, `art/49-initials.js` | `ART.slide["n.k"]`, a drawn lantern slide for each of the 31 moments, the small kit of figures and furniture they are built from, and `ART.hearth(o)`, Bob’s fire; the engraved stave initials |
| `features/lantern.js`, `content/lantern.js` | `#lantern.<stave>.<moment>`: Watch, or Tell it yourself. `slideArt(n,k,cls)` draws a slide anywhere |
| `features/party.js`, `content/party.js` | Fred's party: Yes and No (new each day), Blind man's buff, How When and Where, the alphabet, forfeits |
| `features/budget.js`, `content/budget.js` | `#games.fifteen`: three weeks of the Cratchits' budget |
| `features/carol.js`, `content/carol.js` | `#games.carol` (five verses, the tune played with WebAudio, each syllable lit) and `#games.cake` (twelve ten-minute jobs) |
| `views/16-essays.js`, `content/essays.js` | `#essays.<id>[.side]`: whole answers with notes, or two on the same question side by side |
| `features/teams.js` | The Two teams board (`V.tq`, never saved) and `#organiser.print` (cards to print) |
| `styles/c15` to `c22` | One file a set, loaded last. `c21-scale.css` is the desktop scale: from 1101px up, type 15px, nothing under 12.5px (`--fs-min`), page `clamp(1320px,84vw,1520px)`, heading beside its introduction |

Things to know:
- Any `font-size` under .89rem is written `max(var(--fs-min,0px), X)`; keep to it, so that small labels stay readable on a desktop.
- The title page (`11-home-help.js`): the hearth has a coal for each seal, the tree inside it holds the scraps, `threeToday()` picks one shaky thing, one unopened moment and one game, `seasonHTML()` adds the cake until Twelfth Night and the carol in December.
- Saved under `U.notes` only: `lantern`, `play.fifteen`, `fifteen_line`, `play.cake`, `carol_verse`, `essay_borrow`, `read.seen`. No key and no saved shape changed.
- `tools/content.mjs` now loads every constant a content file declares, so a new file cannot miss the quotation check. `YESNO` is checked for two answers that nobody could tell apart, and for the stave each thing is first met in.
- The aims and context notes in `quotes.js` were rewritten on 25 December. They start from the detail, not from “Dickens shows”. Keep them that way.

**Round two, the games (version 41).** `src/features/games.js` holds the shared parts: `gtable(pic, body)` (picture beside question), `gtSlide(ref, lit, cap, still)` (a moment's slide, blurred until `lit`), `gtCandles(log, n, big, at)` (score), `gtEnd({k, log, miss, say, more})` (the ending of every game; `GT_NEXT` chooses the next game). Pictures: `ART.window`, `ART.ladder` in `48-lantern.js`, `ART.bust` in `45-portraits.js`. Styles: `c23-games.css`, which also moves the slides through the classes `mv-ar` (raised arm), `mv-wk` (walking), `mv-fl` (flame) and `mv-sn` (snow); a figure that holds something up takes `still:1`. **TRUEFALSE is append-only**: saved review results use a statement's place in the list.

**Round three, exam and revision (version 42).** `features/follow.js` with `content/follow.js` is `#word.<word>.<second>` (counts always come from `TEXT`; the notes in `FOLLOW` use `{1}` to `{5}` and `{all}` so that no number is typed by hand). `features/heart.js` is `#games.heart.<qid>`, kept in `U.notes.heart` as `{n, d}`. `features/classword.js` is `#games.class` and the Class words board: the words hold the quiz, so **changing the order or number of `GAPLINES`, `TRUEFALSE` or `WHOSAID` changes the questions that old words give**, which is harmless from one lesson to the next. `content/foldin.js` is `#write.context`, with answers in `U.notes.foldin` and `U.notes.foldin_text`. `art/51-exam.js` holds the candle clock and the coins. `GAPLINES` now carries `near` and `why`; the four words stand in the same order for everybody on the same day (`gapSeed`). A third item in a `SUB` entry is a shorter label for the strip under the masthead. Styles: `c24-follow.css`.

**Round four, teaching and support (version 43).** `features/moments.js` with `content/teachmoments.js` (`TMOMENTS`, keyed by moment) is the A moment board, the notes beside the text when Teacher notes are on (`tmSide`), and Read with me, `#with.<stave>.<moment>`: `rwCards` cuts a moment into cards of whole sentences, at most about 46 words, and the cards joined are the novella's text exactly (the journey checks this). The place is kept in `U.notes.withme`. `content/openers.js` (`OPENERS`) is `#write.open`, sharing `wayCards` with Fold in the context. `art/52-friezes.js` holds `ART.frieze[1..5]` and `ART.friezeAt`, where each moment stands along it. **Games:** `gtStep(st)` moves every question game on and brings the missed ones round once more (`st.n` is then the length of the first round; `gtFirst(st)` says whether a try counts), `gtTop`, `gtNextBtn`, `gtMissed`; a button with `data-next` is what Enter presses. `saySo(ok, key)` gives the line beside an answer (`QUIPS.right`, `QUIPS.wrong`), in place of a toast that covered the choices. The character page has one stave-by-stave section, at the top. Styles: `c25-moments.css`.

**Round eighteen, coming back (version 57).** `features/return.js` (after `views/11-home-help.js`, because it wraps `VIEWS.home`), `content/doorstep.js`, `art/60-doorstep.js`: `ART.doorstep[1..5]` is laid over `ART.cover.home` by the number of staves marked as read. `returnHTML()` asks about one moment already met (the last one the day after, a different one each day later). The days are in `U.notes.visit` (`l` last day, `p` the day before that, `s` the door last seen), written only once there is something to come back to. `wayIn()` and `nextMoment()` skip staves marked as read; `dueSay()` offers ten. In `features/dark.js`, `sdNear()` allows one slip in a word of six letters or more, and the end page says how many slides were lit before a nudge.

**Round seventeen, the site at Stretch (version 56).** `features/wind.js` with `content/wind.js` and `art/59-wind.js`: `windHTML(key,{d,h,big})` draws one thread (`person.scrooge`, `idea.G`, `motif.cold`); `ACT.wdTurn` sets `data-turn` on `.wd-pic` and redraws only the words, so the weathercock can swing. It stands on Trace (a wrap of `VIEWS.trace`), in the `wind` panel on character and theme pages, in `games.wind`, and on the board `wind`. Typed answers are in `U.notes.wind.<key>.a/.b` (dots as `_`), and `U.notes.windon` marks those turned. The arrow keys turn the wind in Board mode. `argueQ(key,question)` gives every question to argue a box (`U.notes.argue`). `wdFact(card)` is the second line on a context card. `VIEWS.models` opens on the last grade at Stretch.

**Round sixteen, free recall and a run of boards (version 55).** `games.dark` (`features/dark.js`, words and nudges in `content/dark.js`): `sdLit(stave, text)` matches the start of words, `a+b` needs both, and `sdPaint` lights slides in place so the box keeps its cursor. Only the count is kept (`U.notes.dark`). The class board is `dark` (`sdBoard()`). `features/boardrun.js`: the order of boards is `U.notes.cls_run`; `brStep()` answers the arrow keys and Page Up/Down in Board mode (uncover, then show a hinge answer, then the next board), and the lesson steps do the same in `features/lesson.js`. It loads after every file that adds to `BOARDS`. `HINGES` now has `whys`, `m` and `again` for every question (`hingeBack()` in `views/10-book-classroom.js`).

**Round fifteen, the reading desk (version 54).** `games.desk` (`features/desk.js`, content `desk.js`) and the class board `voice` (`dkBoard()`). `ART.readdesk` (`art/58-desk.js`) holds every pose at once and `[data-say]` on `.dk-pic` shows one; `ART.deskman[way]` is a pose alone. (`ART.desk` and the class `.dk` belong to the recap pictures.) A line without `at` is open: any way is fair and it is not counted. The words of the line act too: `.dk-q[data-say]` in `styles/c42-desk.css`. The facts under the first line: first public reading, Birmingham, 27 December 1853 (University of Birmingham); the desk open at the sides (Charles Dickens Museum); ‘Mystery’ and ‘Cheerful’ in the margins of the copy now in the New York Public Library (Atlas Obscura).

**Round fourteen, a first visit (version 53).** `signpost(k)` in `features/signpost.js` draws the fingerpost from `SIGNPOST` (`content/signpost.js`) at the top of Games and Write; the pressed arm lives in `V.sg` and nothing is saved. It leaves out a game that is not open (First reading, too few lines). Quotations: `V.qf.core` unset means “the core lines, if Show is Must know and no filter is on” (`qfCoreOn()`); true or false once somebody has chosen. `EXAM.glance` is the paper in five pictures and `plain` on each objective its one-sentence version; the fuller wording is `data-d="2"`. The groups on the Games page are `<details>`, folded to begin with at 640px and under (`V.gh`).

**Round thirteen, the board, and games that fit everyone (version 52).** The boards are still `boardBody(k)` in `views/10-book-classroom.js`; the pieces they share (`bdPic`, `bdVotes`, `coldWays`, `bdHat`, `bgCard`, `bgSet`) stand just above it, and the look is `styles/c40-board.css`. Sizes come from the width of the board (`--b1` to read, `--b2` to ask, `--b3` for a line; the board is a size container), so give new board text one of those and never a fixed size. In board mode `.bd-bar` holds a list of boards. Votes, seat numbers and the timer's label live in `V` only. A candle needs `data-wax="<timer id>"`: the tick sets `--p`. *Help and Harder* sit at the top of `features/games.js`: pass a key (the review id) as the sixth argument of `choices` for “Rule out two”, use `helpRow` for other help, and `hardSeg(k,…)` with `isHard(k)` (`U.notes.play.hard`) for a harder way. `mark()` does not move a helped question on in the review. *The trap:* `.xp` was given a second meaning in version 42 (the exam page's two columns) and squashed Explode a line on the board; the exam page now uses `.pap`. The “round thirteen” journey opens every board and fails if anything on it is under 70px wide.

**Round twelve, fires and icicles (version 51).** `features/warm.js` (`warmBox()`, first panel of `#arcs`): the pupil's own 0 to 10 for Scrooge after each stave, kept as `U.notes.warm.v`, `warm.line` and `warm_why`; the guide's numbers (`ARCS`) show only when all five are lit, so the chart and the map below start closed (`FOLD_OPEN.arcs`; link to them with `arcs..arcs` and `arcs..map`). `WARM` (`content/warm.js`) holds lines to argue from, checked against the novella. `features/icicles.js` (`icBox(x)`, a panel on `#extract`) counts words with `xSent()`, so it works on any extract; nothing is kept. Common mix-ups are `<details>` now (`fixHTML`). The class `ic` belongs to the icons and `wm` to the masthead: the new ones are `icy` and `warm`. To look for dead style rules again, list the classes in `src/styles` that appear nowhere in the scripts, allowing for names built from a prefix, and compare pictures of every page before and after.

**Round eleven, the oldest pages and paper (version 50).** `features/methods.js` (`methodsBox()`, drawn at the top of the Glossary; `V.mw`, nothing kept) plays `ART.method.<term id>` (`art/57-methods.js`) beside `METHODS` (`content/methods.js`). In those drawings everything is drawn where it ends up, and `act(kind, delay, body)` marks what moves; `c37-methods.css` says only where each kind comes from, so calmer motion shows the finished picture. Quotes: `qfScenes(l)` in `07-context-quotes.js` gathers the lines by `partOf()`; `ACT.qfMore` shows them all. Context: `cxWith(c)` and `WITHFACT` (`content/withfact.js`), lit on this visit in `V.cxw`. `xtrRef(id)` and `xtrPic(id)` in `02-data.js` give an extract's moment and picture; `pqBlock` and `pqRow` use them. `c38-oldest.css` holds the layout. Printing: `ACT.printPage` lets go of `data-printing` on `afterprint`, not when `print()` returns (on an iPad it returns at once); `beforeprint` picks the sheet when a page has one print button, and otherwise opens closed sections and shuts them again.

**Round ten, plain versions and the narrator (version 49).** `content/plain.js` holds `PLAINLY` (person, idea, act), which `plainOf(kind, id)` in `02-data.js` puts in place of the fuller text while Show is on Must know, with `plainNote()` under it; and `FINISH`, a sentence to finish about each character (`U.notes.finish.<id>`). At Must know a stave page opens on What happens and the moments, and the two readings wait for Useful. `features/elbow.js`, `content/elbow.js` and `art/56-elbow.js` are `#games.elbow`: the narrator is drawn once and `c36-elbow.css` moves him by `[data-spot]`; the page is redrawn after an answer, so `ACT.elbAt` puts him back where he was first and lets him walk. `check.mjs` fails if a character or stave has no plain version.

**Round nine, levers, slips and the clock (version 48).** A part of a slide that a lever moves is wrapped in `lv("name", …)` in `art/47-scenes.js` or `48-lantern.js` (`<g class="lv-name">`); `lvo()` is a part drawn only in the lantern, for how things stood before. `LEVERS` in `content/lantern.js` holds the line each one acts out, and `styles/c32-lever.css` holds the movement, keyed by `[data-lv="1-5"]` and `.on`; the end positions are plain transforms, so calmer motion still shows the change. `features/slips.js` with `content/slips.js` is `#write.slips` (`U.notes.slips`, `slips_text`). `features/examclock.js` is `#clock` (`U.notes.clock`; `run` is the moment a mock began, so a reload keeps the time; classes `tk-`). `foldPanels` now puts a run of four or more sections in `.folds` (not on act, home or extract). The narrator's oval is drawn at the end of `45-portraits.js`.

**Round eight, accuracy and older pages (version 47).** Past questions (`PASTQ`) are all checked against AQA's papers, and each has its real extract in `extracts.js` (`pq`). In `15-extract.js` the focus value `q-<past question id>` means the question AQA set (`xPq`); `old:true` hides a practice extract from everybody except a reader with work on it. Printed extracts over 31 lines take two sides (`.sh-lg`, `.sh-side2`). `features/wordhelp.js` with `content/plainwords.js` (`PLAIN`) is Word help (`.whw`, `#whp`, setting `words`); `.wh` was already taken by Follow a word. Trace groups a thread by stave and then by moment (`.tr-st`, `.tr-m`, `.tr-step`). `decHead` heads the decoder with the words of the question on screen. `kickNew` in `02-data.js` leaves out a small label that only repeats the menu. The fog is at the end of `features/moments.js` and reads `momentSeen()`. Styles: `c31-fresh.css`.

**Round seven, test soon, scaffolds and pictures (version 46).** `features/soon-planner.js`: `#soon.<route>.<job>`; each job in `SOON.plans` has a kind `k`, and `SN[k]` draws the work for it inside the page. `snPile` is the pile of cards (Show me, I knew it, Not yet). What was known is kept in `V.sn` until the page closes; writing is kept in `U.notes.snr`. The picture is `ART.belfry` in `48-lantern.js`. The planner shares today's list once a day (`rp.day`), leaves out days off (`rp.off`) and shares missed jobs again. `art/54-rooms.js` with `content/rooms.js` (`ROOMS`) is the doll's house on each theme page. `features/balance.js` with `content/balance.js` (`BALANCE`, `FADE`) is Strike a balance and Lose the frame. Extract to essay (`.xs2`) is two columns from 1000px and two tabs below it (`ACT.xSide`). **Its sentences are saved by number**, so when “Mr.” stopped ending a sentence the joined halves kept their old numbers (`also`), and `xPicks` moves an old pick across: do the same if the splitting changes again. `render()` in `01-app-core.js` now keeps the keyboard's place (`focusWas`, `focusBack`). Access: `c30-access.css`, and more pages in `site.json` `a11y.routes`. Taken prefixes: `ld-` is Climb the ladder, `bc-` Strike a balance, `fa-` Lose the frame, `rm-` the rooms.

**Round six, teaching without preparation, and seasons (version 45).** `features/lesson.js` with `content/lessons.js` (`LESSONS`) is `#lesson.<n>` (the plan, which prints) and `#lesson.<n>.<step>` (the board, under a candle that burns with the clock; arrow keys or a clicker). `features/sheets.js` (`SHEETS`) is `#sheets.<kind>.<which>`: each sheet is a function that draws one side of A4, so the page is the preview; `--shz` shrinks it on a narrow screen and print puts it back. After changing a sheet, print it to PDF and look: whatever is printed must carry `data-print` **as a direct child of the view**, or it comes out blank. `features/recap.js` is `#recap.<stave>` (questions made each day from what is already here; `U.notes.recap`). `features/letter.js` with `content/letter.js` is `#letter`; its picture is `ART.desk`, whose groups `dk1` to `dk5` show as staves are read. The same file adds What you have written to My notebook: a new writing tool needs a line in `NB_FROM`. `features/cracker.js` with `content/mottoes.js` is Topper's cracker (`U.notes.motto` keeps places in the list, so **`MOTTOES` is append-only**). New seasonal days are in `year.js`. Styles: `c27-lesson.css`, `c28-recap.css`. Class prefixes in use: `rc-` belongs partly to the strip that keeps Menu in reach (`c12-reach.css`), and `ck-` to the Twelfth-cake.

**Round five, revision and argument (version 44).** `features/eight.js` with `content/eight.js` (`EIGHT`) is Eight for the tree, `#games.eight`; the tree is `ART.xtree(on, lit, star)` in `art/53-tree.js`. A question burns with two chosen lines from different staves. The Stretch note says that six lines can do it and five cannot: work that out again if `EIGHT` changes. `content/leaps.js` (`LEAPS`) is `#write.leap`. `features/voices.js` with `content/voices.js` holds `#games.eyes` (`EYES`), `#critics` (`CRITICS`, linked from Themes) and `#games.untangle`, which shows every `UNTANGLE` sentence in the order of the novella; the reader still shows each beside its moment (`data-ut="all"` marks the page version). Kept in `U.notes`: `eight`, `leap_text`, `eyes`, `critics`, `critics_say`. `tools/check.mjs` fails if a line is offered in `EIGHT` for a question that `PICKS` calls it a trap for. Styles: `c26-eight.css`.
