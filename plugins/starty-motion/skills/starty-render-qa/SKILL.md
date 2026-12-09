---
name: starty-render-qa
description: Render a Starty film and check it before anyone sees it - draft render, frozen-frame check, contact sheet, frames at exact times, zoomed crops of small details, polish checklist, then the final render. Use whenever a Starty scene is rendered or a render needs checking.
---

# Render and QA

1. Draft: `$P/bin/render films/<name>/scene.html --seconds <len> --draft --out films/<name>/out/draft.mp4` (9:16: add `--w 1080 --h 1920`).
2. Check: `$P/bin/check films/<name>/out/draft.mp4 <t1> <t2> ...` → duration, frozen stretches (must be **0**), `out/qa/sheet.png` (tile n = second n), `out/qa/t-<time>.png`. Pick times at every cut, press, count start and end card.
3. Read the sheet and frames yourself. Crop small details at 2× (`ffmpeg -i t-X.png -vf crop=w:h:x:y,scale=iw*2:-1`): pill baseline, cursor tip on the button, text clipping, numbers hidden before counting, spinners turning to checks.
4. Polish checklist (red = fix before showing):
   - Horizon on every frame; no grid/blue/second accent; lime never as text on white.
   - Google Sans Flex tracking right; nothing clipped or colliding.
   - Real UI matches its reference; logos official.
   - Hook lands by ~4 s; ending lockup + CTA present.
   - 0 frozen stretches; every shot drifts.
5. Final: same command without `--draft`, `--out films/<name>/out/<name>.mp4`. Re-run `bin/check` on it. Send the mp4 to the user with one line per beat.
