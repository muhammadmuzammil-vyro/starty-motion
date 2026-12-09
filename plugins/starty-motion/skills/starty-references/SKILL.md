---
name: starty-references
description: Gather and measure references for a Starty film - the house storyboard, past Starty finals, the ADDX library of 117 measured launch films, MCP/AI launch films, and any video the user sends (cut rate, shot length, key frames via breakdown.sh). Use before scripting a Starty film or when the user asks to look for references.
---

# References → ref-notes.md

Priority (higher wins on conflict): the user's latest note > `LEARNINGS.md` > Starty's own storyboard > past Starty finals > ADDX / web references.

1. **House storyboard:** `references/storyboards/starty-storyboard-1/` (designer frames + `notes.md`). Match its frame exactly when a beat has one.
2. **Past finals:** `finals/*/` — watch `sheet.png`, read `PROMPT.md`. These are approved; reuse their solved pieces (pill, deck, hub, macro click, count-ups).
3. **ADDX library:** `references/library/index.md` (117 films sorted by views, with cuts/10 s and median shot). Open 2–3 `board.jpg` that match the format. Patterns: `references/addx-patterns.md`. Source films are not shipped; their YouTube IDs are in `references/library/addx-archive.txt`. If you have a local copy (Starty team: `references/addx-videos/` split zip in the internal checkout), run breakdown.sh on it.
4. **MCP / AI launches:** `references/mcp-launches/README.md`. For something new, search the web (e.g. "<feature type> launch video", product pages, X posts) and add what you learn to that README.
5. **A user-sent video:** `engine/tools/breakdown.sh <video.mp4> films/<name>/ref/` → `cuts.txt`, `stats.json` (cuts per 10 s, median shot), `board.jpg` (24 frames). Read the board.

Write `films/<name>/ref-notes.md`: per reference, what is borrowed (pacing number, a move, a layout) and what is not. Timing may follow a reference; colour, type and easing are always Starty.
