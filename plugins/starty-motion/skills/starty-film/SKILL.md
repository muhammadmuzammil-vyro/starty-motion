---
name: starty-film
description: Make a Starty motion film for any feature, launch or integration, end to end - feature intake, references, script, approved storyboard, build, render, QA, archive, learn. Use whenever someone asks for a Starty video, launch film, feature film, motion graphic, teaser, 9:16 cut, or a variation of a past Starty film. Entry point; it calls the other starty-* skills in order.
---

# Starty film: feature in, finished film out

Plugin root: `${CLAUDE_PLUGIN_ROOT}` (call it `$P`). Tools are in `$P/bin`. Everything happens in a **film workspace**.

## 0. Workspace and memory (every time)
1. If the current folder (or `./starty-films`) has no `.starty-motion`, run `$P/bin/init-workspace.sh` (creates `./starty-films`, links engine/kits/references/templates/finals, installs playwright once, checks node, ffmpeg, Chrome). `cd` into it.
2. Read `$P/LEARNINGS.md` (team) and `./LEARNINGS.md` (local) **in full**. They outrank every other reference except the user's latest note.

## 1. The pipeline (one skill per stage, never skip a gate)
Script + feature in, video out: `feature film` (library) → `script.json` → `compile` → `lint` → storyboard → `vo` → `render-film` (parallel, cached, mixed) → `export`.

| Stage | Skill | Tools | Output | Gate |
| --- | --- | --- | --- | --- |
| 1 Intake: the user's script + the feature | `starty-feature-intake` | `feature list/match/show` (the library, web + mobile) | inputs answered, feature fetched | — |
| 2 References (+ competitors' motion for this feature) | `starty-references` | web search | `ref-notes.md` | — |
| 3 Script | `starty-feature-intake` → `starty-script` | `feature film <name> --feature <id> --script <file>`, `compile` | `script.json` + `BRIEF.md` + timed beat table | **user OK** |
| 4 Storyboard | `starty-storyboard` | `lint`, `shoot-board.mjs` | `sheet.png` rendered from the scene | **user approval, no render before it** |
| 5 Build | `starty-build` (+ `starty-brand`) | `compile`, shot library, screen kit, `kit-refresh` | `scene.html` (generated) | — |
| 6 Voice, render, QA | `starty-render-qa` | `vo`, `render-film`, `check`, `mix`, `captions`, `export`, `notes`, `compare` | `out/<name>-final.mp4` + formats | lint clean, 0 frozen stretches, `--final` passes |
| 7 Archive | `starty-archive` | `archive` | `finals/<name>/` | — |
| 8 Learn | `starty-learn` | `learn` | rows in LEARNINGS | after **every** user note |

Run `$P/bin/doctor` first on a new machine. Small asks skip ahead but never skip a gate: "fix shot 3" goes straight to 5–6 (only shot 3 re-renders); a variation still needs a new storyboard approval.

## 2. Non-negotiables (details in LEARNINGS)
- Real UI from the screen kit (real starty-web components); never a hand-drawn approximation.
- Hook in the first ~2–4 s; real ending (mark + wordmark lockup + CTA).
- The Starty horizon is on every frame (light or dark key). No grid, no blue, one accent (lime).
- Connected tools are inline @Starty mention pills in prompt text.
- Nothing holds still: every shot drifts; `bin/check` must report 0 frozen stretches.
- **ElevenLabs VO is required for a final** (`bin/vo`); music is a licensed track (Epidemic Sound); never synthesized audio. Mixed to -14 LUFS, captions on.
- Every user correction becomes a learning in the same turn (`starty-learn`).
