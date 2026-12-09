---
name: starty-script
description: Write a Starty film's script as films/<name>/script.json - one shot per beat from the shot library, the VO line for each, real on-screen words - from the feature brief, then show it as a beat table for the user's OK. Use after feature intake and before the storyboard; also for re-scripting a variation or a new format.
---

# Script → films/<name>/script.json (needs the user's OK)

1. `$P/bin/new-film <name> script` gives a starter with every shot type. Replace it from `BRIEF.md`; shot params are in `starty-build`. Reuse names, emails, plans and numbers from `references/sample-data.json` so all films share one world.
2. `{ "title", "format": "16x9", "audio": { "voice": "<ElevenLabs voice id>", "music": "audio/music.mp3", "music_db": -16 }, "shots": [...] }`. Each shot: `type`, its params, `vo` (the spoken line), `note` (why it matters / motion intent).
3. Rules:
   - **Hook first** (`title`, `macro`, `prompt`, `count` or `agent`), landing by ~2–4 s; never a slow logo.
   - The ask is typed on screen; the @Starty pill only when another agent (`agent` shot) uses Starty.
   - Starty at work gets room (`plan`, `setup`, `table`); the result is held.
   - One idea per shot; title cards ≤ ~20 % of runtime unless the treatment is kinetic type.
   - **Last shot is `lockup`** with a CTA.
   - VO: short spoken lines, one per shot at most; the film is cut to the VO (compile stretches shots to fit).
   - Copy follows `starty-copy`; unconfirmed numbers or claims carry `[confirm]` (the final render refuses them); never "Vyro" or "imagine.art"; Starty's site is `starty.ai`, users' apps `*.starty.app`.
4. `$P/bin/compile <name>` prints the timed beat list. Show the user that table (id, type, time, on-screen words, VO) and wait for an OK.
5. A **variation** keeps the script and changes the treatment (`dark`, `in: "blur"`, shot order, macro vs prompt), never just timing.
