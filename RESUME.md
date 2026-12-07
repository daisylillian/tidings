# Tidings: work in progress (paused 7 Dec 2026)

Tidings is the *A Christmas Carol* guide (AQA 8702 Paper 1 Section B), forked from Reckoning's engine. This branch is a paused first build, not yet working.

## Done
- Reckoning's engine, tools, CI and kit files copied in; storage prefix renamed `rk-` → `td-`, names to Tidings.
- `src/content/text.js`: the whole novella (Project Gutenberg #46, from Daisy's `ACC\A_Christmas_Carol_Charles_Dickens.md`), five staves as paragraph lists.
- `src/content/quotes.js`: Daisy's 80 quote explosions (16 core) with her five-lens notes; all 80 match the text exactly. Built by a parser from `01_ACC_80_Quote_Explosions.md`.
- `src/content/site.js` (SITE names), `people.js` (15 characters), `acts.js` (the five staves).
- Engine edits so far: `01-app-core.js` (tabs, menu groups, lightings Candlelight/Snowlight/Fog/All the year, games list), `02-data.js` (actLabel = Stave, WHO_FALLBACK from SITE, whoLabel).

## Still to do (in order)
1. Content: ideas (themes R P G K I T C F), context/DYK/FIXES/DEBATES, glossary TERMS (method ids used in quotes.js), exam (AOs 12/12/6, levels, past questions 2017–2025 marked unverified wording), sbs, help, secrets (Topper's list), year (advent doors), games, soon, write/argue/classroom/evidence. Delete Reckoning-only content (casefile, playgames bits).
2. Engine prose pass: every view still has An Inspector Calls wording (grep Priestley|Inspector|Eva|Edna|Act |play). Drop chain/loom/timeline, ledger, interrogate, pink, seat, direct, quiz, ring/photo/phone/bell secrets. Add the Read panel (whole stave text, bank lines open Look closer). Check quotes against TEXT, not only the bank.
3. Look (Daisy, 7 Dec: mix, leaning penny serial): part-issue wrapper frame, engraved borders, holly green, carol red, gilt on cream; ledger touches for tables and scores; one-ink icons after her icon sheets; snow and lamplight. Replace Reckoning's art and identity CSS.
4. Docs (CLAUDE.md, HANDOFF, ROADMAP, README, site.json), checks, PR, then the standing test link (a new artifact: Tidings has none yet).
