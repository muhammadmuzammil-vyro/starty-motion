---
name: starty-script
description: Write a Starty film's script as films/<name>/script.json - one shot per beat from the shot library, the VO line for each, real on-screen words - from the feature brief, then show it as a beat table for the user's OK. Use after feature intake and before the storyboard; also for re-scripting a variation or a new format.
---

# Script → films/<name>/script.json (needs the user's OK)

1. **Pick a template** from `templates/README.md` by purpose and length (teaser-15, feature-launch-30, product-tour-50, works-with-34, stats-recap-25, brand-film-60, vertical-25), then `$P/bin/new-film <name> <template>`. Keep its shot order and pacing (they are the measured ADDX structure); replace the copy, the ask, the steps and the rows from `BRIEF.md`. Use `script` only when no template fits. Shot params are in `starty-build`. Reuse names, emails, plans and numbers from `references/sample-data.json` so all films share one world.
2. `{ "title", "format": "16x9", "audio": { "voice": "<ElevenLabs voice id>", "music": "audio/music.mp3", "music_db": -16 }, "shots": [...] }`. Each shot: `type`, its params, `vo` (the spoken line), `note` (why it matters / motion intent).
3. Rules:
   - **Hook first** (`line`, `punch`, `title`, `kinetic`, `marquee`, `prompt`, `macro`, `count` or `agent`): words on screen by 0.4 s, hook act over by ~5 s; never a slow logo.
   - ADDX structure (`references/addx-study.md`): product named at ~20–25 % of the film; the slowest beat (one held idea, usually the plan) around 30–40 %; the densest stretch around 60 %; lockup starts ~4.2 s before the end; end on a bookend (`lockup.line` calls back the hook).
   - Something moves or cuts every ~1.5 s; `chapter` cards (≤3) before sections; `punch` cards for lists of 2–6 words.
   - Text lines stay ~1.5 s (compile times them: 1.45 s + 0.012 s per character, 1.2–2.0 s).
   - The ask is typed on screen; the @Starty pill only when another agent (`agent` shot) uses Starty.
   - Starty at work gets room (`plan`, `setup`, `table`); the result is held.
   - One idea per shot; title cards ≤ ~20 % of runtime unless the treatment is kinetic type.
   - **Last shot is `lockup`** with a CTA.
   - VO: short spoken lines, one per shot at most; the film is cut to the VO (compile stretches shots to fit).
   - Copy follows `starty-copy`; unconfirmed numbers or claims carry `[confirm]` (the final render refuses them); never "Vyro" or "imagine.art"; Starty's site is `starty.ai`, users' apps `*.starty.app`.
4. `$P/bin/compile <name>` prints the timed beat list. Show the user that table (id, type, time, on-screen words, VO) and wait for an OK.
5. A **variation** keeps the script and changes the treatment (`dark`, `in: "blur"`, shot order, macro vs prompt), never just timing.
