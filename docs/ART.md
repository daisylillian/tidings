# Art and look: Tidings

*A Christmas Carol* as a penny serial, with ledger touches, after Daisy's visual references (`ACC Visual References - updated.pdf`: cloth bindings in green and red with gilt, Dickensian night streets, Victorian cards, icon sheets, blackout poetry, journals). The images in the PDF are other people's work: steer by them, never copy or embed them.

## The look
- **Frame**: the masthead is green book-cloth tooled with gilt rules, after the gilt-on-green bindings in the references, with the wordmark in gilt Playfair Display italic. The title page is set after Dickens's own first-edition title page: the title in red capitals, “In prose” and “Being a Ghost Story of Christmas” in green, the author in spaced capitals. The In this number card and the spine keep the part-issue feel.
- **Colour**: cream stock, holly green (`--band`, `--port`), one carol red (`--red`, `--pri`), gilt (`--gilt`). Nothing else competes.
- **Type**: Playfair Display (a period modern face) for the wordmark and big titles, regular weight, with a red initial as on the sister guides; Old Standard TT for heads, figures and italic notes; Libre Caslon Text for reading; Libre Franklin for controls; IBM Plex Mono for the toolbar's spaced capitals. Abril Fatface was dropped on 8 Dec 2026: it read as a playbill, too close to Reckoning.
- **Ledger touches**: ruled columns, double rules under model answers, figures in Old Standard, the organiser as a ruled sheet.
- **Lightings**: Candlelight (default), Snowlight (crisp white, slate band), Fog (green-black, and the system's dark setting), All the year (the reward for Topper's whole list: a red wrapper and gilt). The page warms stave by stave.

## The engravings (`src/art/40-engravings.js`)
Hand-coloured line engravings, after the 1843 hand-coloured plates and the Victorian icon sheets in the references. Every shape is drawn in ink line (`qk`, with a watercolour `--wash` set per symbol in `src/styles/67-stamps.css`, such as iron, brass, brown, stone, cloth green), holly leaves in leaf green (`ql`), shaded with ink hatching (`qh`, `qhk`), with carol red (`qr`) and brass (`qg`) washes. Symbols are wrapped in `<g class="sy sy-<name>">` so the stylesheet colours them. No gold disc sits behind the plates; only the stave covers and the title page keep lamplight (`.qglo`).
- **Plates** (`ART.plate`: `idea.<id>`, `ctx.c-<id>`): cream stock, a rule with cut corners and red corner dots.
- **Dusk plates** (`.st-night`: the stave covers `ART.cover[1-5]`): the same drawings on a washed winter sky (`#td-dusk`), with snow falling. Stave I is Scrooge's door, grained and panelled, with the knocker.
- **The title plate** (`ART.cover.home`, `.st-title`, redrawn 8 Dec 2026): engraved in line rather than flat colour: a night sky of ruled lines heavier at the top with a moon left in the paper, brick coursing, a door-case with fluted pilasters and a snowy cornice, the lit fanlight, a six-panel door with grain and bevels, the lion's-head knocker (it turns to Marley's face for a moment on hover or tap), the steps in snow, area railings, a gas lamp.
- **Modelling**: every washed shape (`qk`) carries a copy (`qm`) laid in fine hatching that fades in towards the lower right (`#td-hm` through the `#td-side` mask), and plate groups take a slight bitten edge (`#td-rough`). Plates only; small emblems stay clean, and Clear reading drops the edge.
- **Characters** (`ART.person`): each an emblem in a gilt oval: Scrooge the ledger, Marley the chain, Fred holly, Bob the comforter, Mrs Cratchit the pudding, Tim the crutch, Fan a house in the snow, Fezziwig the fiddle, Belle the locket, the three Spirits a jet of light, Plenty's horn and a hooded shape, Ignorance and Want two children, the collectors a purse, Old Joe scales.
- **The masthead street** (`ART.stage`) is still drawn but no longer placed: the dark street panel read as Reckoning's stage, so it was taken out of the masthead on 8 Dec 2026.
- **Masks** for CSS (`--sil-<id>` on quotation cards, `--art-thread` a chain down the page, `--art-tangle`, `--art-torn`, `--art-clip`, `--art-border`, `--art-tile`).
- **Motion**: the light breathes, the title page's gas lamp flickers a little, and the snow falls; both stop under Calmer motion and reduced motion. Nothing flashes.

## Contract with the engine
`ART.emblem`, `page`, `game`, `symbol`, `sbs`, `sbm`, `idea`, `plate`, `cover`, `era`, `headpiece`, `sbhero`, `person` (with `_` for anyone else), `stage`, `lamp`, `bell`, `seal`, `ribbon`, `calling`, `peek`, plus `lens`, `lens5`, `lensIcon`, `pin`, `pinned`, `stairs` from `00-art.js`. A missing key draws nothing.
