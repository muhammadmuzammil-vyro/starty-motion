---
name: starty-feature-intake
description: Turn a new Starty feature (a PR, a spec, a Notion page, a release note, a screenshot or one line from the user) into a film brief - what it does, the real UI to rebuild, the action Starty takes, the one result to land, and which template fits. Use at the start of any Starty feature film, or when someone says "make a video for this feature".
---

# Feature intake → BRIEF.md

1. **Find the feature.** Sources in order: what the user gave (PR link → `gh pr view`, spec, screenshot) → `engine/references/features.md` (known features) → the product repo `~/Desktop/Work/Vyro/hephaestus repos/starty-web` (`git -C <repo> pull` on `dev`; pulls can fail off the office network — say so and use what is checked out). Look for the module under `apps/web/src/modules/workspace/modules/<feature>` and its copy.
2. **Answer five questions** in `films/<name>/BRIEF.md`:
   - *What is it, in one line a founder would say?* (copy follows `starty-web/.claude/skills/starty-copy`)
   - *Where does it live?* exact component paths and screenshots of the real UI (run starty-web locally on port 3006 if needed, capture with the browser).
   - *The ask:* the prompt a user would type (with an @Starty pill if it runs inside another agent).
   - *Starty at work:* 3–6 visible steps (rows ticking, toggles, data landing).
   - *The one result:* a number, a live URL, a sent email. Unverified numbers are marked `[confirm]`.
3. **Pick a template** from `templates/README.md` (default `feature-launch`) and a format/length. State why in one line.
4. If the feature is new to `features.md`, draft its row and log it (`bin/learn --team "Features" ...` once the user agrees).

Ask the user only what the sources cannot answer (usually: target length and where it will be posted).
