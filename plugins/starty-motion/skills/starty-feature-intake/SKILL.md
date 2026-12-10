---
name: starty-feature-intake
description: Start any Starty film from the user's script and the feature it ships - ask for the script, the feature, web or mobile, length and where it is posted; fetch the feature from the library (real UI paths, copy, states, the ask, Starty's steps, the result, the hero shot for web and mobile) with bin/feature; then turn script + feature into films/<name>/script.json and BRIEF.md. Use at the start of every Starty feature film, or when someone says "make a video for this feature" or pastes a script.
---

# Intake: script + feature in → script.json + BRIEF.md out

`$P` = plugin root. The library is `$P/engine/library/`: `features.json` (21 features, web and mobile) built from `web.md` (52 starty-web screens), `mobile.md` (13 starty-mobile screens, design tokens, navigation) and `film.json` (film material per feature).

## 1. Ask for the inputs (one AskUserQuestion, only what the user has not given)
1. **The script**: the VO / on-screen lines, one line per beat. If they have none yet, offer to write it (`starty-script`) from the feature.
2. **The feature it ships**: run `$P/bin/feature list` and offer the closest 2–4 as options (`$P/bin/feature match "<their words or script>"` ranks them). A brand-new feature not in the library: step 4.
3. **Platform**: web (16:9 default), mobile (9:16 default; the shipped app's screens via the `phone` shot), or both (two cuts from one script).
4. **Length / format / where it's posted** (X, LinkedIn, YouTube, App Store preview, site hero).
Never ask what the sources answer (UI, copy, steps: those come from the library).

## 2. Fetch the feature from the library
`$P/bin/feature show <id>` → per platform: `screens`, `paths`, `copy` (the real UI strings), `states`; plus `ask`, `steps`, `result`, and `shots` (the hero shot with params). Rules:
- Use its real copy on screen. Mobile only shows what the shipped app has (`mobile.md`: Setup, Emails, Support are not in the app; those features are web only).
- If the feature changed since the library's source commit (`features.json` → `source`), read the paths in the repo (`~/Desktop/Work/Vyro/hephaestus repos/starty-web` or `starty-mobile`, `git pull` on `dev`; off the office network the pull fails, so use the checkout and say so).

## 3. References, then the film
1. Run `starty-references`, including **competitor motion for this feature** (Lovable, Replit, Base44, Monid, context.dev and the other names listed there): what they show, how, one move to borrow.
2. `$P/bin/feature film <name> --feature <id>[,<id2>] --script <file|-> [--platform web|mobile] [--format 9x16]` → `films/<name>/script.json` + `BRIEF.md`:
   - one shot per script line, the line as its VO;
   - the first line → the hook (`line`); "ask / tell / type" → the ask typed (`prompt` + `macro`, or `phone` chat); "sets up / builds / connects" → the plan with the feature's steps; a line naming the feature → its hero shot (real UI); a number → `count`; ≤6 words → `punch`; the last line → the `lockup` bookend;
   - the feature's plan and hero shot always go in, even if no line names them; with two features each gets a `chapter`.
3. Adjust the generated script with what the references taught (transitions, `focus` close-ups, `tilt`), keep the ADDX structure (`starty-script` rules), then `$P/bin/compile <name>` and show the beat table → **user OK** → storyboard.

## 4. A feature that is not in the library
Write its block in `web.md` / `mobile.md` (same fields: id, route, paths, what it is, screens/states, exact UI copy quoted from the code, user action → Starty action, result, icon, data shapes), add its film material to `film.json` (aliases, ask, steps, result, shots, mobile_shots), run `$P/bin/feature build`, and log it (`bin/learn --team "Features" ...`) once the user agrees.
