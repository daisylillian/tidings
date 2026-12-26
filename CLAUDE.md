# Tidings: working instructions

Read this first in any new session. It is loaded automatically when this repository is the working folder.

## What this is
Tidings is Daisy's pupil-facing revision guide to Charles Dickens's *A Christmas Carol* for AQA GCSE English Literature (8702) Paper 1, Section B: one question on the novella, starting with an extract, 30 marks (AO1 12, AO2 12, AO3 6; no AO4). The whole site is **one self-contained HTML page**, `dist/tidings.html`, built from the pieces in `src/`. **Edit `src/`, never `dist/`.** It is published as a claude.ai artifact.

- Test link: https://claude.ai/artifact/NrgR34Tvy6xBC86FQFF41B (also in `site.json`). **The standing test link for every set: never make a new one.** A new thread republishes to it after reading it first; redeploys leave `capabilities` out.
- Live link: https://claude.ai/artifact/PbWudKZebkFUBocrhTH45Y (pupils use it). Small, low-risk sets may go straight here; risky sets (saving, import, security, big redesigns) go to the test link first and wait for Daisy's yes.
- Engine forked from Reckoning (github.com/daisylillian/reckoning, *An Inspector Calls*), itself from Commonplace and Hereafter. The sites have since diverged: port by idea, not by diff.
- Shared tools, CI and `.gitattributes` come from the kit, `daisylillian/revision-kit`: files listed in `kit.lock.json` are changed there, then `npm run sync-kit` here (`npm run kit-check` fails on a local edit). Links, prefix and quotation source are also in `site.json`.
- Read next: `docs/HANDOFF.md` (the code map, routes, class names), `docs/CONTENT-SCHEMA.md` (how content is written), `docs/ART.md` (the look), `docs/ROADMAP.md` (what next).

## Three layers, kept apart
1. **Engine**: `src/core/`, `src/features/`, `src/views/`, `src/init.js`, `tools/`, `.github/`. Routing, storage, saved work, settings, Look closer, Read the novella, games, secrets. The views are content-driven: they read the content constants and never hold novella text of their own.
2. **Content**: `src/content/*.js` only. One file per constant or group (`text.js` is the whole novella, `quotes.js` the bank). Plain `const` declarations, no import/export, one scope with the engine. Shape in `docs/CONTENT-SCHEMA.md`. Files in `src/content/`, `src/art/` and `src/styles/` are picked up by name, sorted, so adding one needs no manifest change.
3. **Look**: `src/styles/` (CSS) and `src/art/` (SVG drawn in code, see `docs/ART.md`): a penny-serial wrapper in holly green with gilt rules, cream pages, one carol red, engraved vignettes after Daisy's visual references, and ledger touches. Nothing raster reaches the page.

## Rules
1. **Standard British English**, on the site and in messages to Daisy.
2. **Quotations must match the text.** The novella is public domain and embedded whole (`TEXT`, Project Gutenberg edition). Every bank entry (`QUOTES`) must be word for word in `TEXT`; every other quotation on the site, in « » or “ ” in a content string or in a `q`/`quote`/`qid` field, must be in `TEXT` or the bank. `npm run check:quotes` enforces it. A quotation may capitalise its first letter. Use typographic apostrophes ’.
3. **Readings are labelled as readings** (“One reading:”, “Some critics argue”). Never invent AQA rules: AOs and marks are facts from Daisy's ACC and exam reference notes; paragraph shapes and timings are labelled **advice**.
4. **Pupil pages never say “for SEND/EAL pupils” or “lower attainers.”** Teacher notes (behind the Teachers switch) and the Classroom page may give practical adaptations, and only those.
5. **No AI-isms**: no all-caps eyebrows or kicker labels (the header toolbar's spaced capitals are the one exception, as on all the sites), no “delve”, “tapestry”, “unlock”, “dive into”, “elevate”, no em-dash-heavy prose, no “It’s not X, it’s Y”. No vibecoded gimmicks (pop-ups on arrival, made-up numbers, soft shadows on every card, coloured left stripes, rainbow pills, stamp rings).
6. **Collapsible sections**: long pages are built from `panel(...)`, which `foldPanels` turns into `<details>`.
7. **Never `confirm()`, `alert()` or `prompt()`**: the artifact frame blocks them. Use toasts and press-again patterns.
8. **Looks never cross**: no woodcut or folio (Hereafter), no navy cloth, dot grid or ✳ ☞ (Commonplace), no theatre programme, case file or one-ink stamps (Reckoning).
9. **One change at a time.** Don’t mix a refactor with a redesign.
10. Calmer motion and `prefers-reduced-motion` must keep working: everything animated (the snow, the breathing light, the trim) is still under both.
11. **Naming**: “Tidings” is the site title only (the masthead wordmark and the page title). Everywhere else, say “A Christmas Carol” or “the novella”. Pupil copy says “this guide”. No mention of Daisy, files or websites on the page.

## Workflow for every change
1. If the test (or later live) artifact may have changed since the last commit, read it with the Artifact tool and run `npm run live-check -- <saved file>`; if it matches no build, run it again with `--save` and commit `live-copy.html` first. Then edit the right piece in `src/` (`grep -rn "text" src/`), with exact, unique replacements. LF line endings.
2. `npm run check:quotes` (instant), then `npm run check:views` (build, every view at 1280 and 390 at Must know and Stretch, Look closer on every quotation, Recall). `npm run check:journeys` (real clicks; `JOURNEY=name` runs some). `npm run check:savedwork` when touching storage or saved work. `npm run check:a11y` after any change to buttons, layout or motion (every page at 390px: controls named and at least 24px, nothing moving under reduced motion; deliberate exceptions with reasons in `site.json` `a11y.small`). Locally set `CHROMIUM=/opt/pw-browsers/chromium`. Run the quick checks locally and let CI run the rest.
3. Commit `src/` and the rebuilt `dist/tidings.html` together (`npm run verify` fails in CI otherwise). One PR per set of work; the version row, roadmap tick and docs ride in the same PR.
4. Risky sets (saving, import, security, big redesigns) go to the test link first and wait for Daisy's yes in words. Daisy merges her own PRs.
5. Update `docs/HANDOFF.md` and tick `docs/ROADMAP.md`.

## Checking, scope and other agents
- **Check once, then stop.** The quick checks for what you changed are listed in the workflow above, and CI runs the rest. Run them once, when the change is finished. Don't re-run a check that has passed unless you have changed something since, and don't add benchmarks or old-against-new comparisons that nobody asked for.
- **Check as much as you need** for saving, import or security code, a data migration, or a bug that is hard to reproduce.
- **Anything pupils will see gets a second look.** Treat the first working version as a draft: look at the changed pages at 1280px and 390px, fix what you find, and look again. Two rounds at most, then say what is still weak or what you couldn't check.
- **Improve as you go, but ask before anything bigger.** Make small fixes to what you are working on and tell Daisy what you changed. Suggest bigger ideas too, but ask before starting anything that would take a lot longer, change other files or sites, or be hard to undo. Tell her about any real error straight away.
- **Updates.** Give the plan at the start of a long job, then one line only if the plan changes, something slow starts, or she might want to redirect it. No updates on short jobs.
- **Think for yourself.** What another agent, thread or reviewer says is advice: test it against the code, the text and these rules, and don't stop or ask permission just because one objects. Only Daisy can give Daisy's yes.

## Code gotchas
- One IIFE split across `src/` pieces (order in `src/manifest.txt`): `src/core/00-open.js` opens it, `src/init.js` closes it with `boot();`. No `import`/`export` in `src/`. `const`s are not hoisted: a piece can only use earlier pieces’ `const`s at its top level. Art loads before content, content before the engine; the engine reads content through guarded aliases in `src/core/02-data.js` (`QB`, `PPL`, `ACTL`, `TXT`, …).
- Do not declare an engine name that a content file declares (`ORDER`, `TERMS`, `EXAM`, `HELP`, `SOON`, `EDNA`, `TEXT`, `SITE`, `BLACKOUT`, `WHOAMI` …).
- The engine keeps some Reckoning names that pupils never see: `act` routes are staves (`actLabel(n)` gives “Stave n”), `EDNA` is Topper’s list, `edna-corner` is Topper peeking in, `curtainCall` is the All the year reward.
- Views: `VIEWS.name=(a,b)=>html` for `#name.a.b`; add new names to `SECTION` (and `SUB`), `TABOF` and `PAGE_TITLES` in `01-app-core.js`. Clicks are `data-act` → `ACT`, navigation `data-go`, inputs `data-in` (IN) / `data-ch` (CH). `ta(path,…)` saves a textarea into `U` by dotted path.
- Storage keys are `td-` (and `td3-` … `td9-` for later families): `td-set` holds settings, `td-u-<field>` one key per pupil-work field (`U_FIELDS`). `td-ver` and `td-sw-…` are reserved. **Every new key must be added to the saved-work rules** in `src/features/savedwork.js`; prefer storing under `U.notes` (`nb(path)`, `nbSet(path,v)`). Changing a saved shape means raising `SW_VER` with a migration step. No `rk-`, `cp-` or `lf-` key may appear.
- Speed: write to `<html>` only through `rootVar`/`rootData`, put measuring that follows a draw in `later(fn)`, never use `:has()` on `:root`, `html` or `body` (each insertion then restyles the whole page), and animate only transform, opacity or filter in anything that loops.
- Levels: `data-d="2"` shows from Useful, `data-d="3"` only at Stretch. `cover()` hides an answer while Recall is on; `kw()` hides a key word.
- Quotations are drawn by `qcard(id)`; inline quotations in content strings go through `rich()`, which turns bank quotations into Look closer buttons. Do not use `rich()` inside a `<button>` or `<summary>` (pass `{plain:true}`).
- Secret mechanic ids the engine implements are listed at the top of `src/features/secrets.js`; a new id needs engine code there and the list in `tools/check.mjs` (`HOWS`). The secrets journey builds a page from `src/content` with `tools/fixtures/secrets.js` in place of the real list.
