# Tidings: content schema

All content lives in `src/content/`, one file per constant or group (the names below). Each file is a **fragment of one IIFE** (no `import`/`export`, no top-level `"use strict"`): plain `const` declarations only, loaded before the engine. A constant that is missing is treated as empty; the page still builds. Write in **standard British English**; use typographic apostrophes ’ and the en dash – in copy. Keep copy short, warm and concrete (a Year 11 reader).

The engine was generalised from Reckoning, so some names are theatre words that pupils never see: `ACTS` holds the staves, `act` on a quotation is its stave, `EDNA` is Topper’s list of secrets.

## Golden rules
1. **Every quotation must be in the novella.** `TEXT` (`text.js`) is the whole of *A Christmas Carol* (Project Gutenberg edition, public domain). Every `QUOTES[].text` must be word for word in `TEXT` (or `TEXT_PREFACE`); every other quotation, in « » or “ ” inside any content string or in a `quote` field, must be in `TEXT` or the bank. References (`qid`, `first`, `eg`, `key`, `earlier`, `later`, `q:"q07"`) must be ids that exist. An ellipsis (`…`) may join two exact fragments; a quotation may capitalise its first letter. Single quotes ‘ ’ are not checked, so use them for words that are not quotations. `npm run check:quotes` fails otherwise.
2. **Readings are labelled as readings** (“One reading:”, “Another reading:”, “Some critics argue”). AOs and marks are facts from Daisy’s ACC and exam reference notes; paragraph shapes and timings are labelled advice.
3. Pupil-facing copy never says “for SEND/EAL pupils” or “lower attainers”. Practical adaptations belong in the teacher notes (`SBS_TEACH`) and the Classroom page only.
4. No AI-isms (no all-caps eyebrows, no “delve”, “tapestry”, “unlock”, “dive into”, “elevate”, no “It’s not X, it’s Y”). “Tidings” is the site title only: elsewhere say “A Christmas Carol” or “the novella”.
5. Level tags: pages show three Show levels. **Must know** is the core; **Useful** adds context and links; **Stretch** adds rival readings, a word to zoom on and a question to argue.

## `text.js`: `TEXT`, `TEXT_PREFACE`
`const TEXT_PREFACE=["paragraph", …]` and `const TEXT=[{n:1, title:"Marley’s Ghost", paras:["…"]}, …]` (five staves), exactly as printed in the Gutenberg edition. Read the novella (`#read`) draws from it, and the quotation check searches it. Do not edit the words; typographic quotes and apostrophes only.

## `site.js`: `SITE`
The names the engine reads instead of writing them in: `title`, `text`, `author`, `authorFull`, `form` (“novella”), `unit`/`units` (“Stave”/“staves”), `year`, `exam`, and `who` (display names for minor speakers in the bank who are not in `PEOPLE`, such as `narrator`, `charwoman`).

## `quotes.js`: `QUOTES`, the bank
```js
const QUOTES=[{id:"q02", text:"Marley was dead: to begin with.",   // exact words from TEXT; keep fragments short
  who:"narrator",       // a PEOPLE id, or a minor speaker named in SITE.who (narrator, husband, charwoman …)
  whoLabel:"Dickens",   // optional: overrides the speaker shown on the card
  act:1,                // the stave: 1 to 5, or "p" for the preface
  moment:"Opening",     // short locator, shown on the card
  src:"text",           // always "text": checked word for word against TEXT
  core:true,            // optional: one of the core quotations
  themes:["T"],         // idea ids: R P G K I T C F (named in IDEAS)
  ex:{says:"Plain meaning.", method:["narrative-voice"],   // TERMS ids
    arg:"A claim a pupil could use as a topic sentence.",
    earlier:[], later:["q09"],                              // quote ids; may be empty
    /* optional: how, context, into, rv:[two labelled readings], w:{word,note}, st */},
  lens:{m:"Meaning", i:"Imagery", f:"Feeling", a:"Writer’s aims", l:"Link"}}];   // the five model notes for Look closer
```
The bank holds the 80 quote explosions from the department’s notes. `ex.says`, `method`, `arg`, `earlier` and `later` are required when `ex` is present; every entry with `ex` carries all five `lens` notes. Ids are `q` plus digits.

## `people.js`: `PEOPLE`
```js
const PEOPLE=[{id:"scrooge", name:"Ebenezer Scrooge", nick:"A short epithet", tag:"One witty line.",
  role:"What he is in the novella.", arc:"changes",   // changes | unchanged | between
  path:["…","…","…","…","…"],            // one word for each stave
  prop:"the knocker",                    // an object really in the novella (a tap target: data-egg="prop.<id>")
  first:"q04", summary:"…", byAct:{1:"…",2:"…"},     // byAct is by stave
  key:["q04","q20"], readings:[{label:"One reading",text:"…"}], stretch:"A question to argue.",
  foil:{id:"fred", why:"How each shows up the other."}}];
```
Ids: scrooge, marley, fred, bob, mrsc, tim, fan, fezziwig, belle, past, present, future, children (Ignorance and Want), collectors, joe.

## `acts.js`: `ACTS` (the staves)
```js
const ACTS=[{n:1, title:"Marley’s Ghost", summary:"…",
  onstage:["A beat.", {t:"A beat with a line.", q:"q02"}],   // what happens, one entry for each moment in PARTS: strings, or {t, q}
  reveals:"What changes in Scrooge or the reader (covered in Recall).",
  turning:"The turning point.", stage:["How Dickens tells it (narrative methods)."],
  key:["q02","q03"], irony:["Echoes across the book."], stretch:"A question to argue."}];
```
The route is `#act.<n>`; pupils see “Stave n”. There is no `CHAIN` or `TIMELINE`.

## `ideas.js`: `IDEAS`
```js
const IDEAS=[{id:"R", name:"Social responsibility", line:"A short line.", summary:"…",
  through:[{act:1, moment:"Where it shows", qid:"q02"}],     // the idea through the novella, stave by stave
  readings:[{label:"One reading",text:"…"}], stretch:"…", pastq:["pq01"], pr:["pr-06"]}];   // past question ids, then practice question ids
```
Lines tagged with the idea’s id in `QUOTES[].themes` appear on the idea’s page.

## `context.js`: `CONTEXT`, `DYK`
```js
const CONTEXT=[{id:"c-poorlaw", era:"1843",   // 1843 | dickens | christmas | form | after
  title:"The New Poor Law", fact:"…", why:"Why it matters in the novella (AO3).", src:"notes"}];
const DYK=[{id:"d01", sym:"stage", title:"A short title", text:"The fact.", label:"documented"}];   // sym: the engraving drawn beside it (src/art/40-engravings.js); label: how well documented, for Daisy only (not shown); strings also work. Facts appear on the title page, Context, and one per page as a slip at the foot of most pages
const DEBATES=[{id:"b1", q:"Could Scrooge have changed without the ghosts?", known:"What the evidence supports.", unknown:"What it does not settle, or what complicates it.", best:"A line you can defend."}];   // Ideas page, one fold each
const FIXES=[{wrong:"A common mix-up.", right:"The better version (covered in Recall)."}];   // Context page, Common mix-ups
```
Only facts in Daisy’s notes or that you are certain of.

## `exam.js`: `EXAM`, `LEVELS`, `PASTQ`, `DECODE`, `EXAMINER`, `FRAMES`, `EXPLODE`, `PRACTICE`, `MODEL_NOTE`, `MODELS`
```js
const EXAM={paper:{name:"…", facts:["…"]},          // a string or list also works
  aos:[{ao:"AO1", marks:12, means:"…"}, …],          // AO1 12, AO2 12, AO3 6: 30 marks, no AO4
  note:"Shown under the AO table.", levels:"Shown above the levels table.",
  advice:[{label:"Advice, not an AQA rule", text:"…"}]};   // one label for all is shown once
const LEVELS=[{lvl:4, marks:"16–20", desc:"Plain-English summary.", key:"Clear"}];   // key: the level word (hidden by Recall)
const PASTQ=[{id:"2024-ss", year:2024 /* or "Specimen" */, series:"June 2024", paper:"8702/1 Section B", n:"08", q:"Starting with this extract, explore how Dickens presents … in A Christmas Carol.", bullets:["how Dickens presents … in this extract","how Dickens presents … in the novel as a whole."], focus:"…", ext:"Which stave and moment the printed extract is", x:"x5" /* optional: the matching EXTRACTS id */, verified:true /* checked against AQA’s paper */, note:"Optional."}];
   // verified:false shows “Reported, not checked against the paper”; years sort newest first, Specimen last
const DECODE=[{n:1, part:"How does Dickens use…", means:"What it means.", ask:"A question to answer (a box follows).", slip:"A common slip (covered)."}];
const EXAMINER=[{year:"2025", says:"A summary of the report, in our words.", use:"How to use it."}];   // labelled as a summary, not a quotation
const FRAMES=[{label:"For a theme question", text:"Frames with [slots]."}];   // [slots] are marked
const EXPLODE=[{lens:"meaning", ask:"…"}];          // the five lenses: Exam room, Step 4 links, and the foot of Look closer
const PRACTICE={note:"Not AQA past questions.", items:[{g:"Characters", q:"…", bullets:["…"]}]};   // ids pr-01, pr-02 … in order; grouped by g
const MODEL_NOTE="Shown at the top of Model answers.";
const MODELS=[{qid:"2024-01", grade:6, text:"One paragraph.",
  ao:[{span:"exact words inside text", ao:"AO2", note:"Why."}],   // annotated; spans must be inside text
  lift:"What would lift it."}];
  paras:[{kind:"Introduction", text:"…", ao:[{span, ao, note}]}], why:"Why it works."};   // Model answers, its own panel
```
Practice questions are never mixed with past questions: they have their own group in the Exam room and in Step by step, labelled “Practice, not an AQA past question”.

## `games.js`
```js
const WHOSAID=["q04","q12"];                         // quote ids
const WHOSAID_HINTS={q08:"A hint, shown before answering."};
const ORDER={note:"Caption.", items:[{id:"…", label:"An event", clue:"…", when:"…", act:2, qid:"q22"}], why:"Why Dickens tells it in this order."};
const TRUEFALSE=[{s:"A claim.", a:false, why:"Why."}];
```

## `blackout.js`: `BLACKOUT`
`const BLACKOUT=[{id:"flint", label:"Hard and sharp as flint", stave:1, find:"Oh! But he was a tight-fisted hand at the grindstone", ask:"The challenge."}]`. `find` is the start of a paragraph in `TEXT` and must be unique; the words come from the novella itself.

## `year.js`: `YEAR_DAYS`
The days a charm hangs from the masthead (Through the year): `{name, when, charm, title, qid, note}`. Advent (1 to 24 December) is a door a day instead, the bank in story order.

## `soon.js`: `SOON`
`const SOON={intro, plans:[{id, title, tag, steps:[{k, m, n, t, say}]}], sixSentences[], doNow:[{q,a}], five:[quote ids], checklist[], panic[]}`. Each step is one page: `k` the kind of work (six, ask, who, five, look, pq, plan, write, model, check, calm), `m` minutes, `n` how many, `t` its title, `say` one line of instruction.

## `help.js`: `HELP`, `ABOUT`
`const HELP=[{id:"what", g:"Start here", title:"…", body:["paragraph", …]}]` (filterable on How to use, which opens over the page you are on); items with the same `g` sit under one heading, in the order the groups first appear (Hereafter’s order: Start here, Quotations, the novella and its people, revision and the exam, finding your way); no `g` means “More”. `const ABOUT={title, body:[…]}` closes the guide.

## `secrets.js`: `EDNA` (Topper’s list)
```js
const EDNA=[{id:"s01", riddle:"A riddle (no spoilers).", how:"type", arg:"humbug", hint:"A hint.", qid:"q05" /* optional */, reveal:"What the pupil learns, tied to a real line."}];
```
The content says which secrets exist; the engine implements the mechanics (`src/features/secrets.js`, list at its top; also `HOWS` in `tools/check.mjs`). `how` is one of:

| `how` | Mechanic |
|---|---|
| `type` | `arg` typed anywhere on the page (outside a box), or into Search then Enter. Case and punctuation ignored; `a\|b` gives two words |
| `bell3` | Ring the bell in the masthead `arg` times (default 3) |
| `edna-corner` | Topper peeks in from the corner of the page a few pages into a visit; tap him |
| `dim` | Tap the candle on the title page (the light dims gently; nothing flashes) |
| `tap` | Tap the target named in `arg` (`brand`, `footer`, `lamp`, `title`, `prop.<id>`, `mount.<id>`, `q.<quote id>`, `bell`) |
| `visit` | Open the page named in `arg` (a route such as `context`) |
| `look` | Look closer at the quotation id in `arg` |
| `evening` | Open the site in the evening hours |
| `morning` | In Settings, switch Morning on, then off |
| `perfect-who` | Finish Who said it? with every answer right |
| `quiz-ins` | Which character are you? with answers that point at `WHOAMI.never` (the joke card) |
| `props-all` | Tap the object line on `arg` different people’s pages (default: all) |
| `konami` | The old cheat-code key sequence |

Found ids are kept in `U.eggs`. The secrets journey builds a page with `tools/fixtures/secrets.js` in place of the real list.

## Smaller content files
Each is one plain `const` per name, listed in `tools/content.mjs` `NAMES`, with a guarded alias in `src/core/02-data.js`; a missing file means the feature hides itself. `npm run check` tests their shape, and every quotation inside them must be a bank substring (use ‘ ’ for non-bank phrases).
- `support.js`: `QUIPS` (toast lines by moment: seal, keep, read, strike …), `NOWUSE` (a task offered after each game), `CNOTES` (content notes, shown only when the pupil turns them on).
- `argue.js`: `WEIGH` (a claim, three `lines` of qids with one `against`, shown in a shuffled order, so `why` must not say “the third line”; why, a fairer claim), `CLINIC` (`bad`, `fix`, `why`), `RIVALS` (a question, readings `a` and `b`, evidence lines tagged `a`, `b` or `both`).
- `parts.js`: `PARTS` (per stave: a `tag` such as Warning or Memory, and `parts`, each `{t, find}`, where `find` is a phrase from the paragraph where the moment starts, so 1.3 is the third moment of Stave I) and `MOTIFS` (`id`, `name`, `line`, `qids` in order, `change` for How it changes). Trace and Read the novella use both.
- `phrases.js`: `PHRASES`, keyed by the page's name as passed to `head()`: the phrase that becomes the heading (ending in a full stop); the name becomes the kicker. Plain words that say what the page is for; a tool the sites share has the same heading on each.
- `steps.js`: `STEPS`, the six jobs of an essay done on one real question (Write, Worked examples): `{n, id, title, tag, what:[…], example:{pq, q?, moments?:[{q, why}], lines:[…]}, slip, teacher}`. `example.q` and `moments[].q` are bank ids; a line reads “Label: text”; `slip` is the common mistake shown at the end of the step; `teacher` shows only with the Teachers switch on.
- `extracts.js`: `EXTRACTS`, each `{id, n, from, to, title, ctx, focus, gloss}`: `from` and `to` are paragraph indexes in `TEXT[n].p` (inclusive), `ctx` the “At this point in the novella” line, `focus` a theme id or `p-<person>` or `m-<motif>`, `gloss` pairs of [word exactly as it stands in the extract, plain meaning]. Keep an extract near the length the paper prints (about 250 to 400 words). `pq` is the id of the past question AQA set on it: the page then prints the real question. `old:true` keeps a retired practice extract for pupils with work saved on it; never delete one, or change its `from` and `to`.
- `plainwords.js`: `PLAIN`, each `["the forms of one word separated by spaces","a plain meaning"]`, for Word help. Literary terms come from `TERMS` instead.
- `reading.js`: `READING["n.k"]={sym, sum, look}` for each moment in `PARTS` (sym: a key of `ART.symbol`; sum: what happens; look: one question about how Dickens writes it). `GLOSS=[[word, meaning]…]`: a word starting with a capital is matched case-sensitively, otherwise not; each is underlined once per moment where it stands in `TEXT`. No quotation marks inside meanings.
- `untangle.js`: `UNTANGLE=[{q, a, k?, p, why}]`: `q` is a sentence exactly as in `TEXT` with `{words|w}` (who or what acts), `{words|v}` (the action) and `{words|o}` (to whom, what or where) marked; `a` the three questions in turn; `k` optional labels for the roles; `p` everyday words; `why` how it is built, a reading. The reader shows it in the moment whose paragraphs hold it. `check:quotes` checks the sentence and its markers.
- `fixit.js`: `FIX_TYPES={kind:[name, meaning]}`; `FIXIT=[{id, n, pq, p:[[{t, k?, why, fix?}]]}]` (paragraphs of sentences; `k` marks a mistake and needs `fix`; a `misquote`'s `t` is wrong on purpose and skipped by the quotation check); `TWOQ=[{x, qs:[pqA, pqB], hint, lines:[{q, to:0|1|2, why}]}]` (`q` in `TEXT`).
- `scraps.js`: `SCRAPS=[{id, sym, name, v, a?, fact}]`: `sym` a key of `ART.symbol`, `v` the view (and `a` the stave for `act`), `fact` a sentence or two; quotations in « » are checked.
- `arcs.js`: `ARC_STOPS` (five points), `ARCS` (per person, a 0 to 10 reading at each point), `RELATIONS` (who is tied to whom, and how).
- `write.js`: `THESIS` (stems), `UPGRADES` (a weak sentence and a better one), `REVISE_TASKS`, `AOCHECK` (scan words, not a mark).
- `follow.js`: `FOLLOW` (`id` the word, `forms`, `with` a word to set beside it, `ask`, `see` with `{1}` to `{5}` and `{all}` for the counts).
- `foldin.js`: `FOLDIN` (`m` the moment, `ctx` a CONTEXT id, `focus`, `fact`, three `ways` with `k` fold, bolt or vague, `t` and `why`; `now` another point to try).
- `teachmoments.js`: `TMOMENTS`, keyed `"1.3"`: `start` (two minutes to begin), `ask` (one question), `hear` (what a good answer says), `muddle` (the usual mistake, and what sorts it out).
- `openers.js`: `OPENERS` (`pq` a past-question id, `m` the moment, three `ways` with `k` argue, answer or off, `t` and `why`). The field is `pq`, because the quotation check reads any `qid` as a line in the bank.
- `eight.js`: `EIGHT`, `{qid, on: {past-question id: how the line answers it}}`.
- `rooms.js`: `ROOMS`, keyed by theme id: `a` and `b` (`m` the moment, `t` what is in the room), `q` the question that joins them, `say` one possible answer. The drawing is `ART.rooms.<id>`.
- `balance.js`: `BALANCE`, claims somebody could argue with: `say`, `e` six bank lines with `side` f, a or e (either) and `t` why, `bal` one judgement. At least two lines on each side. `FADE`, one move in a paragraph, three goes: `frame` with [slots], then `start` (first words), then `jobs`; `ex` one way of writing it.
- `lessons.js`: `LESSONS`, six lessons: `n`, `t` title, `aim`, `know` three facts for the adult, `say` names to say aloud, `settle` the starter, `read` as [stave, first paragraph, last paragraph], `voices`, `hear` three things to listen for, `line` a bank id, `look` three [question, answer], `talk` a claim with lines for each side, `write` a task with three ways in, `leave` three [question, answer], `early`, and `min` when the timings differ (they must come to 50).
- `letter.js`: `LETTER`, one part for each stave (`n`, `t` paragraphs). Invented, and the page says so. A part may not give away a later stave.
- `mottoes.js`: `MOTTOES`, Topper's jokes (`n` stave, `q`, `a`). Add at the end only.
- `leaps.js`: `LEAPS`, one per past question: `m` the moment, `from` the line in the extract, `see`, three `to` places (`k` best, also or hard) and `bridge` in three parts, the middle one being the words that join.
- `voices.js`: `EYES` (five moments; each sentence has `p`, a line that proves it, or `made`, why it is invented) and `CRITICS` (`said` is the critic’s exact words, shown in ‘ ’ because “ ” is kept for the novella; check any new one against a source).
- `playgames.js`: `GAPLINES` (`qid`, `word`, `near` three other words that would make sense there, `why` what Dickens’s word does that they would not), `WHOAMI` (`people` ids, `never` the joke result’s id, questions, results with qids, `joke`).
- `classroom.js`: `HINGES` (one right answer and misconceptions; options are shown shuffled, so a `why` must never name an option by letter or position; optional `whys`, one per option in the same order, the feedback for that wrong answer, with `""` for the right one). Every hinge with an `act` also appears in Check yourself on that stave's page. `CLS_DEBATES`.
- `evidence.js` (seventh pass): `PICKS` (per past question: `pq`, three `best` {id, role, why}, `alt`, a `trap` {id, why}, `other` ids; eight lines in all), `LINKS` ({a: earlier id, b: later id, kind, how}), `LADDERS` ({id, qid, focus, rungs: four sentences from a claim to an argument}) and `LADDER_STEPS` (the four step names and what each adds).
- Quotations: each `QUOTES` entry may carry `lens:{m,i,f,a,l}` (a model note per lens: Meaning, Imagery, Feeling, Writer’s aims, Link) and `ask:{m,i,f,a,l}` (the guiding question per lens). Until some exist the check only notes the gap; once one entry has them every entry with `ex` must.

## `sbs.js`: Step by step (`SBS_*`)
Plain-English, chunked content for the calmer route (no “SEND”, “EAL” or “lower attainers”). Quotations follow the golden rules: `quote` and `learn` are short exact phrases of the bank entry named by `qid`; “ ” inside any string must be in the bank; a `[[word]]` marks a gap in a model sentence.
```js
const SBS_STEPS=[{id:"story", n:1, t:"Story", h:"…", goal:"…", short:["3 short lines"], chk:["3 ticks"], chk5:"a tick for a 5", words:[["word","meaning"]]}];   // five: story people ideas quotes essay
const SBS_SPINE=[{id:"office", act:1, t:"…", people:["scrooge"], ev:"What happens", who:"How the people are", idea:["C","H"], qid:"q11", quote:"exact phrase"}];   // ten moments: office collectors marley school fezziwig cratchits children death grave morning
const SBS_PEOPLE=[{id:"scrooge", who:"…", wants:"…", end:"…", change:"yes|no|little", how:"…"}];
const SBS_IDEAS=[{id:"R", one:"One sentence.", more:"…", ask:"…", see:["spine ids"], who:["people ids"], qids:["q54"], words:[["word","meaning"]]}];   // one per idea
const SBS_Q=[{qid:"q13", tier:"m|u|x", quote:"exact phrase", learn:"short part to learn", say:"what it says", k:[["word","meaning"]],
  L:{m:[question, model], i:[…], f:[…], a:[…], l:[…]},   // the five lenses, plain words
  w:"model sentence", gap:"the same with [[gaps]]", use:[["R","how it helps"]], up:"for a 5 (Stretch)"}];   // 12 to 15, about 6 / 5 / 3
const SBS_ESSAY={read:{do,words,answer}, pick:{do,note}, jobs:[{k:"p|e|x|l", n, d, st}], open, end, check:[…], stuck:[[problem, help]], context};
const SBS_TEACH={intro, how:[…], steps:{story:"…"}, diag:[[symptom, quick check, goes to (label), step id]], sessions:[[n, step, what]], more};
```
`tools/check.mjs` checks every reference, that each phrase is inside its bank entry, the five lenses, gaps, tiers, counts, and the banned words.

## `tune.js`
`TUNE[stave] = [[height, reason], …]`, one entry per part in `PARTS`, in order. Height 0 (bottom line) to 9 (above the top line) is how warmly Scrooge treats other people in that moment. A reading, so keep the reason to one plain sentence that a pupil could argue with.

## `thennow.js`: `THENNOW`
Twelve pairs: `a` a line from Stave 1, `b` the line in Stave 5 that answers it, `h` what changes, `why`, and `w` one step further (Useful). Both lines are checked word for word against their staves.

## The Christmas round's files (25 Dec 2026)
- `lantern.js`: `LANTERN["n.k"]={start, use:[three words]}`, the help for telling a slide. `LEVERS["n.k"]={q, see, more}` for a slide with a lever: q word for word from the novella, see what to notice, more for Stretch. A new one also needs its moving parts named in the drawing.
- `plain.js`: `PLAINLY.person.<id>={who, use, acts}`, `PLAINLY.idea.<id>` (a paragraph), `PLAINLY.act[n]={what, change, turn, how}`: short sentences and everyday words, never a different claim from the fuller text. A change to people.js, ideas.js or acts.js needs a look here too. `FINISH.<id>={a, b}`: a sentence to finish and one way to finish it.
- `methods.js`: `METHODS=[{id, q, short, ask, does, more}]`; `id` is a `TERMS` key with a drawing in `ART.method`; `ask` is about the effect and never gives the name; `short` must be part of the bank line.
- `warm.js`: `WARM[stave]=[lines]`: word for word in the novella, some for a high number and some for a low one; they need not be in the bank.
- `withfact.js`: `WITHFACT.<context id>={m, line, without, now}`: a fair first reading by somebody who does not know the fact. The reading with the fact is the card's own `why`; `now` goes in front of it when `why` is about something wider. Every context card needs one.
- `elbow.js`: `ELBOW=[{m, q, at, or, why, fx:[fair, goes too far], no, more}]`; `at` is far, head or near, `or` a second place that is fair.
- `slips.js`: `SLIP_JOBS` and `SLIPS`, a paragraph cut into sentences: `{id, m, lvl, q, s:[{t, job, ao, or, clue, why}], next}`. `or` is a second objective that is fair. Words quoted from a slip go in single quotation marks.
- `party.js`: `YESNO` {`ask`: [key, question, [ids it is true of]], `think`: {id: {n, p or sym, st, why, q}}}; `ALPHA` {letter: {w, d, p, q, s?}}; `FORFEITS` [{t the task, start a way to begin (open at Must know), more a harder version (Stretch)}].
- `budget.js`: `BUDGET` {wage, rent, raise (in pence), rows:[{id, l, p, u, need, max, none, short, full}], events, weeks, think, frames, model}. Prices are rounded and the needs are a guess; the page says so.
- `carol.js`: `CAROL.v[i]={l:[three lines], r:[refrain], why}`; a hyphen splits syllables, `*` marks a word that can be hidden; each line must have the tune's number of syllables. `CAKE` {intro, jobs:[{s, t, d, go}], cards, ask}.
- `essays.js`: `ESSAYS` [{id, qid (a past question), lvl, pair?, label, plan, paras:[{job, text, ao:[{span, ao, note}]}], why, lift}]; `span` must be word for word in `text`. The levels are this guide's judgement, and `ESSAYS_NOTE` says so.
- `desk.js`: `DESK_WAYS` {way: name} and `DESK=[{m, who, to, q, ways:[three], at, cue, say, why, more}]`; `cue` is the novella’s own words for how it is said (checked against `TEXT`). With no `at`, `fair` {way: what it brings out}.
- `dark.js`: `DARK["stave.moment"]={w:[lower-case words, no apostrophes; "a+b" needs both], ask}`; `ask` nudges without giving the answer. Every moment in `PARTS` needs one.
- `wind.js`: `WIND["person.id | idea.id | motif.id"]={say, fit:[two bank ids], m, q, hint, why, use}`, one for every thread on Trace; `q` must stand in moment `m`. `WIND_FACT[context id]={m,q,t}`, one for every card. `npm run check:views` checks all of it.
- `doorstep.js`: `DOORSTEP[n]=[heading, line]`, the caption under the door when `n` staves are marked as read.
- `reading.js`: `sum` is now two or three short sentences (22 words at most in each), and `see` is a plain question shown at Must know in place of `look`.
- `painter.js`: `PAINTER["stave.part"]={at:[[x,y,r]], pick:[4, the wrong one first], hint, truth, q:[3 lines from that stave, the proof first], why}`.
- `people-pics.js`: `WHOPICS[person][stave]=["stave.part"]`.
- `write.js`: each `REVISE_TASKS` entry also has `was` and `now`, the same sentence before and after the move, with the added words of `now` in [[ ]]; `AOCHECK.example` is a paragraph to try the scan on.
- `decoder.js`: `DECODED`, by question id: `plain` (the question in everyday words), `idea` (three prompts), `slip` (the easy mistake with this question).
- `models.js`: `MODELS`, each `{qid, grade, text, ao:[{span, ao, note}], lift}`; `span` is word for word from `text`, and `lift` is what the next grade then does.
- `resolve.js`: `RESOLVE.cards` `{id, who, name?, also[3], t, keep, st, line, not[2], why}`, invented resolutions with a line from the novella as proof; `RESOLVE.mine` `{id, t, go, b}`.
- `fireside.js`: `FIRESIDE.q` `{id, s (0 the whole story), from? (opens after this stave), ask, hear[], stuck, more, listen, line, at}`; `FIRESIDE.swap` `[question, options[], right, why]`.
- `carry.js`: `CARRY` `{pq, p1, next: [paragraph two, paragraph three, ending]}`, each `{m, o: [[on, why], [list, why], [off, why]]}`; words in braces are the join.
- `freeze.js`: `FREEZE` `{m, at, who: [[person id or "", name, how they stand]], extra: [object, question], tap, change: [change, what it shows], line}`.
- `nextgame.js`: `NEXT_GAME` `{game: [[route, title, why] if it was hard, the same if it was easy]}`.
- `contextplain.js`: `CTX_PLAIN` `{context id: one plain sentence or two}`.
- `argue.js`: `ARGUE` `{"act.1" | "person.fred" | "idea.guilt": {a:[claim, [qid or “quotation”, why], [the same]], b:[the same], good}}`. The good answer is a reading, written by Claude.
- `allyear.js`: `ALLYEAR`, twelve of `{m, t, s (the made-up scene), q (bank id), from (what the novella says), fact (true, from the time), ask, think, job:[route, title, why]}`.
- `links.js`: `THEME_LINKS`, a line for each of the 28 pairs `{RP:[quotation id, how they are joined]}`; `SMALL_PARTS`, eight of `{id (the portrait), name, m, who, job, q, out, use}`.
- `STOPS` (`stops.js`): by moment, `[words from the paragraph it follows, question, short answer]`. The words must be in exactly one paragraph of that moment; the journey checks.
- `PLAYSCRIPT` (`parts-script.js`): `{id, m:"stave.moment", t, from, to, cast:{letter:[name, person id]}, who:"one letter for each paragraph with speech, - for none", own:{paragraph:[which quoted bits are the narrator’s]}, try:[two ways to read it]}`. The journey checks every letter against ‘said Scrooge’ and the whole script against `TEXT`.
- `BOARD_FOR` (`boards-for.js`): `[board id, one line on what it is for]`. The journey checks that every board has one.
- `MOTIFS` entries have `pic`, a key of `ART.symbol`.
- `PLACE` (`place.js`): five parts, each with `q` (questions: the right answer first) and three `go` routes.
- `LISTEN` (`listen.js`): `{s: stave, q, a}`, six for each stave; short enough to be heard once.
- `STROKES` (`strokes.js`): twelve lists of four, easiest first: `[question, right, wrong, wrong, wrong, line, clue, why, 1 if the line is part of the question]`.
- `CLIMB` (`climb.js`): one idea about one line, written at each of the six levels, with what changed from the level below. The levels are Claude's judgement.
- `PLACES` (`places.js`): `{id, m, t, x, y, w, line, how, set, why, ask}`. `line` is word for word; `w` is 1 cold, 2 cold outside and warm within, 3 warm; `set` is the place to set it beside.
- `SOUNDS` (`sounds.js`): `{line, said, say}` for each place. `line` is word for word, `said` is the sound in plain words for anybody who cannot hear it, and `say` is what it does.
- `write.js`: `AOCHECK.examples` replaces `example` and the word lists: `{name, text, jobs, why, say}`, with `jobs` (p, q, e, c, l, r) and `why` going sentence by sentence.
- `fits.js`: `FITS`, `{id, who, m, lv, line, loose:[word, why], tight:[word, why], fit:[word, meaning, why], say, out}`; `line` is word for word.
- `pencil.js`: `PENCIL_ASK` (what to look for) and `PENCIL`, `{x, circ, say, marks:[{k, t, note, think, far:[stave, line]}], best, why}`; each `t` is in the extract once, inside one paragraph, in order.
- `signpost.js`: `SIGNPOST.games` and `.write` {ask, arms:[{id, t (what a pupil would say), go:[[route, name, why]]}]}: two or three places, the best first.
- A debate in `context.js` may have `go:[route, label]`, a button under it.

## Ids and checks
- Idea ids: `R` Social responsibility, `P` Poverty and class, `G` Greed and fear, `K` Kindness and generosity, `I` Isolation and belonging, `T` Redemption and change, `C` Christmas and community, `F` Family and childhood.
- Person ids: as listed under `people.js`. Staves 1 to 5 (and `"p"` for the preface on a quotation). Context eras: 1843, dickens, christmas, form, after.
- `tools/check.mjs` enforces: unique quote ids; `who`, `act`, `src` valid; `ex` complete and `lens` present; every reference exists; every quotation is in `TEXT` or the bank; every `MODELS[].qid` exists in `PASTQ` and every `ao[].span` is inside its text; every secret’s `how` is one the engine implements; `BLACKOUT` finds; `WHOAMI`; and the shapes of the other constants.
