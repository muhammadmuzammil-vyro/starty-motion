---
name: starty-storyboard
description: Build the approval storyboard for a Starty film - real key frames rendered in HTML (not sketches), each with number, title, timing and motion notes, shot into one sheet.png with bin/shoot-board.mjs. Use after the script is OK and before any render; no film renders without an approved sheet.
---

# Storyboard → sheet.png (gate: user approval)

1. Write `films/<name>/board.html`:
   ```html
   <body data-title="Starty Payments · storyboard" data-sub="20 s · light · feature-launch">
   <section data-i="1" data-t="0–2.4" data-title="Hook" data-notes="Letters blur in left to right, 35 ms apart.">
     <div class="f" style="position:relative;width:1920px;height:1080px;overflow:hidden">…the real frame…</div>
   </section>
   ```
   Frames are built with the same CSS and assets as the scene (paths `../../assets`, `../../kits`), so the board becomes the film. Easiest: build the board from Python/JS helpers you reuse in the scene (`finals/starty-mcp-v2/gen_board.py` → `gen_scene.py` is the worked example).
2. Shoot: `node $P/bin/shoot-board.mjs films/<name>` → `frames/NN.png` + `sheet.png` (4 columns, notes under each frame). Fix any page errors it prints.
3. Read the sheet yourself at full size before sending: alignment, pill baseline, nothing clipped, horizon on every frame.
4. Send `sheet.png` and **stop**. When the user sends a reference image for a frame, match it exactly (measure positions and colours) and re-shoot.
5. Each note on the sheet becomes a learning (`starty-learn`) in the same turn.
