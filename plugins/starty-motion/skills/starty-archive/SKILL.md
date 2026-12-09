---
name: starty-archive
description: Archive a finished Starty film so it can be re-rendered, recreated or forked as a template - copies scene and assets to finals/<name>/, adds the mp4, a contact sheet and a PROMPT.md that recreates it. Use as soon as the user approves a final render.
---

# Archive → finals/<name>/

1. `$P/bin/archive <name>` (from the workspace root, after `films/<name>/out/<name>.mp4` exists) → copies the film folder (minus out/qa), the mp4 and `sheet.png` (one frame every 2 s).
2. Copy the approved storyboard sheet to `finals/<name>/storyboard.png` if it exists.
3. Write `finals/<name>/PROMPT.md` (model: `finals/starty-mcp-v2/PROMPT.md`): length/format, file list, re-render command, a prompt that recreates the film from scratch (treatment + every beat with times), and the decisions taken on it.
4. Re-render 0.5 s of the archived scene with `--draft` to prove its paths resolve.
5. Log the film's new decisions (`starty-learn`). If the user calls it a pattern worth repeating, add it to `templates/README.md` in the source checkout.
