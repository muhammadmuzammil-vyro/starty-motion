---
name: starty-build
description: Build a Starty film - compile script.json into a scene with bin/compile using the shot library (title, prompt, macro, plan, setup, table, count, tabs, app, bento, agent, lockup) and the screen kit of real starty-web components; or hand-build / edit a custom scene. Use when turning an approved script into scene.html, adding a shot type, or editing a shot.
---

# Build → films/<name>/scene.html

## Default: compile (no hand-written scene)
```
$P/bin/new-film <name> script          # starter films/<name>/script.json (every shot type, sample data)
$P/bin/compile <name>                  # → scene.html + out/timeline.json, times every shot
$P/bin/compile <name> --format 9x16    # → scene.9x16.html (also 1x1, 4x5); layouts adapt per format
```
Edit `script.json`, never the generated `scene.html`. Open `scene.html#preview` in Chrome to scrub/play.
Timing is automatic (`engine/lib/timing.js`): each shot gets what its content needs (typing 26 chars/s, rows 0.65 s apart, ≥1.2 s hold), stretched to fit its VO line + 0.5 s when `audio/vo/<id>.json` exists. Force a length with `"dur"`.

## Shot types (params; every shot also takes `note`, `dark`, `in: "blur"`, `horizon` %, `mark: false`, `dur`, `vo`, `vo_at`)
| type | what it shows | params |
| --- | --- | --- |
| `title` | giant type, letters blur in; key word olive (light) or lime gradient (dark) | `text`, `key`, `sub`, `size` |
| `prompt` | real home prompt (or workspace composer) types the ask, cursor rests on Send and presses | `text`, `surface: home\|workspace`, `greeting` |
| `macro` | the approved macro click on Send, lime floods out | — |
| `plan` | Starty's full **thinking sequence**, product order and timing: ask bubble → header label Sending → Message received (→ Project created with `first`) → Getting to work while the Starty mark builds layer by layer (land 700 ms, 450 ms apart) and idles (middle dips, top hovers) → the header hands over smoothly (fades out, the card eases open, rows rise in) to the reply, which is only the product's plan trace: "Plan", "N of M", steps pending → running → done | `ask`, `steps[]`, `first` |
| `setup` | launch-steps bar fills while real setup rows flip to done | `title`, `rows[{name,line}]` |
| `table` | real Revenue payments / Users people rows land | `kind: payments\|people`, `title`, `rows[]` (see `references/sample-data.json`) |
| `count` | giant count-up, optional question bubble first | `value`, `prefix`, `suffix`, `label`, `ask` |
| `tabs` | real section tabs, pill slides (product 340 ms curve) | `from`, `to` (build setup users revenue emails support analytics) |
| `app` | the built app arrives in a browser frame | `url`, `image`, `caption` |
| `bento` | recap: mixed tiles, one dark hero, section icon + figure | `tiles[{label, value\|text, prefix, suffix, section, hero}]` |
| `agent` | Claude desktop using Starty via the @Starty pill, tool rows run | `ask`, `reply`, `tools[]` |
| `lockup` | ending: mark springs, wordmark wipes, CTA types | `cta`, `command: true` (terminal style), `dark` |

Rules baked in (from LEARNINGS): the horizon on every frame with per-type height, every shot drifts, the recurring corner mark device, lime never as text on white, @Starty pill only on other agents' surfaces, first shot a hook, last a lockup.

## Screen kit (real product UI)
Thinking-state parts: `turn-header` (wraps a mark + a label), `turn-mark-1|2|idle|settled`, `turn-label-sending|received|project-created|starting`; their timing is `Timing.plan(p)` in `lib/timing.js` (values from `KIT_META.turnStart`).
`kits/starty/web/` = real starty-web React components rendered to HTML (`parts.js`), production CSS (`starty.css`), API `Kit.html(part, slots)` / `Kit.el` / `Kit.sync(t)`. See every part in `kits/starty/web/gallery.html`.
- Refresh after the product changes: `$P/bin/kit-refresh [path/to/starty-web]` (pulls, SSR-renders `build/kit.tsx`, re-downloads the live CSS). Commit the result.
- Product CSS-module animations (mark build-up, shimmer letters, tab labels) come in `modules.css`, collected automatically by kit-refresh. Animations that start on a state change play from `data-t0` (scene seconds) on an ancestor; `Kit.sync(t)` honours it.
- New part: add it to `engine/kits/starty/web/build/kit.tsx` (import the real component, render it with `{{slot}}` placeholders), run kit-refresh, then use it from a shot.

## New shot type
Add `T.<type> = { build(f, p, s), render(f, lt, d, p, s), key: (d, p) => t }` in `engine/lib/film.js` and its duration rule in `engine/lib/timing.js`. Pure in `t`; size everything with `u` (1 at 1080p) and branch on `V` (vertical). Record a press with `s.pressAt` and `data-press-target` so lint can check the cursor. Add it to this table.

## Hand-built scene (custom moments the library can't do)
`$P/bin/new-film <name> feature-launch` (or a final such as `starty-mcp-v2`) gives a scene.html to edit. Contract: `window.render(t)` pure in `t`, no CSS transitions/timers/`Date`/unseeded random, local assets, fonts loaded before frame 0. Helpers `lib/motion.js` (`M.spring, tween, ease.{out,pill,expo,in}, bezier`); house helpers `S(el, styles)` and `sp(t, start, k, z)`. Kit parts work there too (load `parts.js`, `kit.js`, `starty.css`, call `Kit.sync(t)` in render).
