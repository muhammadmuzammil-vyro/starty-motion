---
name: starty-references
description: Gather and measure references for a Starty film - a web search of how competitors (Lovable, Replit, Base44, Monid, context.dev, Bolt, v0, Cursor, Linear and other big names) animate the same feature, the house storyboard, past Starty finals, the ADDX library of 117 measured launch films, MCP/AI launch films, and any video the user sends (cut rate, shot length, key frames via breakdown.sh). Use once the feature and script are in, before the storyboard, or when the user asks to look for references.
---

# References → ref-notes.md

Priority (higher wins on conflict): the user's latest note > `LEARNINGS.md` > Starty's own storyboard > past Starty finals > ADDX / web references.

1. **House storyboard:** `references/storyboards/starty-storyboard-1/` (designer frames + `notes.md`). Match its frame exactly when a beat has one.
2. **Past finals:** `finals/*/` — watch `sheet.png`, read `PROMPT.md`. These are approved; reuse their solved pieces (pill, deck, hub, macro click, count-ups).
3. **ADDX library:** `references/library/index.md` (117 films sorted by views, with cuts/10 s and median shot). Open 2–3 `board.jpg` that match the format. Patterns: `references/addx-patterns.md`. Source films are not shipped; their YouTube IDs are in `references/library/addx-archive.txt`. If you have a local copy (Starty team: `references/addx-videos/` split zip in the internal checkout), run breakdown.sh on it.
4. **MCP / AI launches:** `references/mcp-launches/README.md`. For something new, search the web (e.g. "<feature type> launch video", product pages, X posts) and add what you learn to that README.
5. **Competitors' motion for this feature (every film, once the feature, the script and the other inputs are in).** Search the web for how the big names animate the *same* feature, and keep only what matches it:
   - Who: AI app builders first — **Lovable, Replit, Base44, Monid, context.dev, Bolt, v0, Same, Emergent, Rork** — then the motion-design benchmarks — **Linear, Vercel, Stripe, Cursor, Notion, Framer, Arc, Raycast, Figma, OpenAI, Anthropic**.
   - How: one search per pair of names, built from the library entry's `name` and `aliases` (`feature show <id>`), e.g. `Lovable "payments" launch video`, `Replit Agent Stripe checkout demo video`, `Base44 analytics dashboard launch`, `site:x.com Lovable launch video <feature>`, `<name> changelog <feature> video`. Read their launch pages, changelog posts, X/YouTube posts. Drop anything that is not about this feature.
   - For each match (aim for 3–6), note in `ref-notes.md`: link, length, what the hook is, how the UI is shown (whole screen, close crop, tilt, phone, cursor), the transition that carries the feature reveal, cuts per 10 s if you can watch it (`breakdown.sh` on a video the user downloads; never download yourself without asking), and **one move worth borrowing**, in Starty's terms (a shot type + param, e.g. `focus` at 3× on the checkout button, `in: "mask"` into the result).
   - Then say what Starty does differently (our real UI, the plan ticking, the horizon). Never copy a competitor's colours, type, copy or layout; timing and staging can follow.
   - Searches use the feature, never private details from the user's script or repo.
   - Append each match (company, feature, link, the move) to `references/competitors.md` (create it if missing) and read that file first next time: skip searches it already answers.
6. **A user-sent video:** `engine/tools/breakdown.sh <video.mp4> films/<name>/ref/` → `cuts.txt`, `stats.json` (cuts per 10 s, median shot), `board.jpg` (24 frames). Read the board.

Write `films/<name>/ref-notes.md`: per reference, what is borrowed (pacing number, a move, a layout) and what is not. Timing may follow a reference; colour, type and easing are always Starty.
