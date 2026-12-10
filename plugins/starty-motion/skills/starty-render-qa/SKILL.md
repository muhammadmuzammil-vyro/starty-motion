---
name: starty-render-qa
description: Voice, check, render and deliver a Starty film - ElevenLabs VO, frame lint, parallel cached render, mix to -14 LUFS, captions, frozen-frame check, exports (9:16, poster, webm, gif, ProRes), timecoded review notes and version compare. Use whenever a Starty film is rendered, checked, re-cut after notes or exported.
---

# Voice, render, QA, deliver

## 1. Voice (required for a final)
`$P/bin/vo <name>` → `audio/vo/<id>.mp3` + `.json` (word timings) per shot with a `vo` line, voice from `script.json`. Needs `ELEVENLABS_API_KEY` (check with `doctor`; never print it). Re-run after any VO text change, then `compile` again (shots stretch to fit, captions are rebuilt and embedded).
Music: a licensed track at `films/<name>/audio/music.mp3` (Epidemic Sound), set in `script.json` `audio.music`; compile detects its tempo (`bin/beat`) and cuts on the beat. Never synthesized music. UI sound cues are the house set in `engine/assets/sfx` (`bin/sfx-make`), placed by compile, mixed by `bin/mix`.

## 2. Lint (before anyone sees a frame)
`$P/bin/lint <name> [scene.9x16.html] [--final]` checks every shot's settled frames: ✗ text outside the frame or the 9:16 safe zone, ✗ lime text on light, ✗ fonts missing, ✗ cursor tip off the button it presses; ! small text, truncation, page errors; `[confirm]` on screen is an error with `--final`. Fix every ✗.

## 3. Render
`$P/bin/render-film <name> --draft` → `out/<name>-draft.mp4`: one segment per shot in parallel, cached by the shot's content hash (only changed shots re-render), joined, then mixed (`bin/mix`: VO, music ducked under VO, -14 LUFS) into `out/<name>-final.mp4`.
`$P/bin/check out/<file>.mp4 <t1> <t2> …` → frozen stretches (must be **0**), one-frame jumps inside a shot (must be **0**: a state change inside a panel crossfades), `out/qa/sheet.png`, frames at those times. Read them; crop small details at 2×.
Final: `compile <name> --final` (refuses `[confirm]`), `lint <name> --final`, then **ask the user "30 or 60 fps?" before every final render** (60 is smoother for cursor and camera moves, about twice the render time), then `render-film <name> [--fps 60]`. Finals render at 2× pixel density: `out/<name>-final.mp4` is the 4K master (3840×2160 for 16:9, 2160×3840 for 9:16), `out/<name>-final-1080p.mp4` is a 1080p cut downscaled from it (sharper than a native 1080p render). Drafts stay half size and 30 fps.

## 4. Formats and deliverables
`compile <name> --format 9x16` → `lint <name> scene.9x16.html` → `render-film <name> --format 9x16` (also `1x1`, `4x5`).
`$P/bin/export <name> out/<name>-final.mp4 [--poster T] [--prores]` → poster.png, thumb.jpg, webm, gif (+ ProRes .mov). Captions: `out/<name>.srt` (burned in by default; `"captions": false` in script.json turns that off).

## 5. Review loop
- Review page: `$P/bin/review <name>` → `out/review.html`: the final with shot chapters, every approved storyboard frame beside the same moment of the final (SSIM; drift below 0.85 is flagged), and a notes panel that stamps the time. Send it with the final.
- Notes with timecodes: `$P/bin/notes <name> "0:07 pill sits low" "0:15 hold longer"` or `notes <name> --from films/<name>/notes.json` (from the review page) → mapped to shot ids in `NOTES.md`, each with the script change to try. Fix in `script.json` (or the shot type), re-compile, `render-film` re-renders only those shots.
- Before/after: `$P/bin/compare out/v1.mp4 out/<name>-final.mp4` → side-by-side video + sheet for the user.
- Every note → `starty-learn` in the same turn.

## Polish checklist (red = fix before showing)
Horizon on every frame; one accent; lime never text on white · real UI from the kit · hook by ~4 s, lockup + CTA at the end · 0 frozen stretches, 0 jumps · cuts on the beat · VO in sync, captions readable · lint clean.
