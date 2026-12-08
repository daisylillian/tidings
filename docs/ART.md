# Art and look: Tidings

*A Christmas Carol* as a penny serial, with ledger touches, after Daisy's visual references (`ACC Visual References - updated.pdf`: cloth bindings in green and red with gilt, Dickensian night streets, Victorian cards, icon sheets, blackout poetry, journals). The images in the PDF are other people's work: steer by them, never copy or embed them.

## The look
- **Frame**: the masthead is the green paper wrapper of a monthly part, between gilt rules, with the wordmark in Abril Fatface (an 1840s fat face). The title page is a part-issue: the In this number card and the title leaf.
- **Colour**: cream stock, holly green (`--band`, `--port`), one carol red (`--red`, `--pri`), gilt (`--gilt`). Nothing else competes.
- **Type**: Abril Fatface for the wordmark and big titles (never italic, one weight), Old Standard TT for heads, figures and italic notes, Libre Caslon Text for reading, Libre Franklin for controls, IBM Plex Mono for the toolbar's spaced capitals, Atkinson Hyperlegible for Clear reading.
- **Ledger touches**: ruled columns, double rules under model answers, figures in Old Standard, the organiser as a ruled sheet.
- **Lightings**: Candlelight (default), Snowlight (crisp white, slate band), Fog (green-black, and the system's dark setting; a bank of fog lies across the masthead street), All the year (the reward for Topper's whole list: a red wrapper and gilt). The page warms stave by stave.

## The engravings (`src/art/40-engravings.js`)
One ink with cross-hatching (`qh` paper lines over ink, `qhk` ink lines over paper), carol red (`qr`) and gilt (`qg`) only, a soft glow (`qgl`). Symbols are drawn in a 64 by 64 box and reused at any size: knocker, candle, extinguisher cap, holly, bells, pudding, top hat, nightcap, chain, key, purse, ledger, quill, watch, tower, gravestone, crutch, phantom, torch, flame, fiddle, locket, children, workhouse, scales, turkey, lantern, wreath, window, scarf, house, lamp, tree, bowl, coal, oyster, card, ghost, coin, books, journal and the working icons.
- **Plates** (`ART.plate`: `idea.<id>`, `ctx.c-<id>`): cream stock, a rule with cut corners and red corner dots.
- **Night plates** (`.st-night`: the stave covers `ART.cover[1-5]`, the title-page door `ART.cover.home`): the same symbols as white-line engravings on a night ground, with snow falling.
- **Characters** (`ART.person`): each an emblem in a gilt oval: Scrooge the ledger, Marley the chain, Fred holly, Bob the comforter, Mrs Cratchit the pudding, Tim the crutch, Fan a house in the snow, Fezziwig the fiddle, Belle the locket, the three Spirits a jet of light, Plenty's horn and a hooded shape, Ignorance and Want two children, the collectors a purse, Old Joe scales.
- **The masthead street** (`ART.stage`): the church tower and its clock, Scrooge and Marley's with one dim window, the knocker on the door, a lamp, Scrooge walking home, houses with warm windows and a wreath, snow on every roof and still falling. Phones see the middle (tower to lamp).
- **Masks** for CSS (`--sil-<id>` on quotation cards, `--art-thread` a chain down the page, `--art-tangle`, `--art-torn`, `--art-clip`, `--art-border`, `--art-tile`).
- **Motion**: the light breathes and the snow falls; both stop under Calmer motion and reduced motion. Nothing flashes.

## Contract with the engine
`ART.emblem`, `page`, `game`, `symbol`, `sbs`, `sbm`, `idea`, `plate`, `cover`, `era`, `headpiece`, `sbhero`, `person` (with `_` for anyone else), `stage`, `lamp`, `bell`, `seal`, `ribbon`, `calling`, `peek`, plus `lens`, `lens5`, `lensIcon`, `pin`, `pinned`, `stairs` from `00-art.js`. A missing key draws nothing.
