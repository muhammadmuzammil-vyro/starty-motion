---
name: starty-storyboard
description: Make the approval storyboard for a Starty film - stills rendered from the compiled scene itself at each shot's keyframe, with number, title, timing and notes, in one sheet.png via bin/shoot-board.mjs. Use after the script is OK and before any render; no film renders without an approved sheet.
---

# Storyboard → sheet.png (gate: user approval)

1. `$P/bin/compile <name>` then `$P/bin/lint <name>` (fix every ✗ first; see `starty-render-qa`).
2. `node $P/bin/shoot-board.mjs films/<name>` → `frames/NN.png` + `sheet.png`. The stills ARE the film's frames (rendered from `scene.html` at each shot's keyframe), so what is approved is what renders. Vertical: `shoot-board.mjs films/<name> scene.9x16.html`.
3. Read the sheet yourself at full size before sending: horizon on every frame, nothing clipped, pill baseline, UI legible at phone size.
4. Send `sheet.png` (and `scene.html#preview` for scrubbing) and **stop**. When the user sends a reference image for a frame, match it exactly (measure positions and colours), re-compile, re-shoot.
5. Each note on the sheet becomes a learning (`starty-learn`) in the same turn.

Hand-built scenes (no `scene.html` from compile): write `board.html` with `<section data-i data-t data-title data-notes><div class="f">…1920×1080 frame…</div></section>` per frame and run `shoot-board.mjs films/<name> --board`.
