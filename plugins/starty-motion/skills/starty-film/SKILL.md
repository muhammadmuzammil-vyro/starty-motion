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

| Stage | Skill | Output | Gate |
| --- | --- | --- | --- |
| 1 Feature intake | `starty-feature-intake` | `films/<name>/BRIEF.md` | — |
| 2 References | `starty-references` | `films/<name>/ref-notes.md` | — |
| 3 Script | `starty-script` | `films/<name>/SCRIPT.md` (beat table, hook, ending) | **user OK** |
| 4 Storyboard | `starty-storyboard` | `films/<name>/sheet.png` (real key frames + timing + motion notes) | **user approval, no render before it** |
| 5 Build | `starty-build` (+ `starty-brand` for every visual decision) | `films/<name>/scene.html` | — |
| 6 Render + QA | `starty-render-qa` | draft → checks → final `films/<name>/out/<name>.mp4` | 0 frozen stretches, polish checklist |
| 7 Archive | `starty-archive` | `finals/<name>/` with PROMPT.md + sheet | — |
| 8 Learn | `starty-learn` | rows in LEARNINGS | after **every** user note, not just at the end |

Small asks skip ahead but never skip a gate: "just tweak shot 3" goes straight to 5–6; a new variation of an approved film still needs a new storyboard approval.

## 2. Non-negotiables (details in LEARNINGS)
- Real UI cloned exactly; never a hand-drawn approximation.
- Hook in the first ~2–4 s; real ending (mark + wordmark lockup + CTA).
- The Starty horizon is on every frame (light or dark key). No grid, no blue, one accent (lime).
- Connected tools are inline @Starty mention pills in prompt text.
- Nothing holds still: every shot drifts; `bin/check` must report 0 frozen stretches.
- Silent until real audio (ElevenLabs VO, Epidemic Sound music); never synthesized audio.
- Every user correction becomes a learning in the same turn (`starty-learn`).
