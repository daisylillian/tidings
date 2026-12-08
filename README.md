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
- Live: none yet

## Versions
| Version | Date | Artifact version | What |
|---|---|---|---|
