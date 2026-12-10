---
name: starty-build
description: Build a Starty film - compile script.json into a scene with bin/compile using the shot library (title, kinetic, prompt, macro, plan, setup, table, page, phone, support, count, tabs, app, bento, agent, lockup), the camera, shot transitions, word/beat sync, sound cues and the screen kit of real starty-web components; or hand-build / edit a custom scene. Use when turning an approved script into scene.html, adding a shot type, or editing a shot.
---

# Build → films/<name>/scene.html

## Default: compile (no hand-written scene)
```
$P/bin/new-film <name> <template>      # a template in templates/ (see templates/README.md) or a past final
$P/bin/compile <name>                  # → scene.html + out/timeline.json: times, checks, syncs, cues
$P/bin/compile <name> --format 9x16    # → scene.9x16.html (also 1x1, 4x5); square/4:5/9:16 use phone-width panels
```
Edit `script.json`, never the generated `scene.html`. Open `scene.html#preview` in Chrome to scrub/play.
- **Params are checked** against `Timing.SCHEMA` (`engine/lib/timing.js`): an unknown or mistyped param stops the build ("did you mean"), copy longer than the shot's limit warns. Give every shot a stable `"id"` so VO files stay matched when shots are added.
- **Timing** is automatic: each shot gets what its content needs (typing 26 chars/s, rows 0.65 s apart, ≥1.2 s hold), stretched to fit its VO + 0.5 s. Force a length with `"dur"`.
- **Word sync**: `"on": ["products", "Stripe", ...]` — the shot's ticks (plan steps, setup/table/page rows, agent tools, kinetic words) land on those VO words; the line is placed so its first synced word lands on the first tick.
- **Beat**: with `audio.music`, cuts snap to the beat (≤0.25 s move; `audio.bpm` or detected by `bin/beat`). Compile prints how many cuts are on the beat.
- **Sound**: every shot emits cues (`Timing.cues`: click, tick, pop, swish, whoosh, type, riser, stinger; files from `bin/sfx-make`), mixed low under VO by `bin/mix`. `audio.sfx: false` turns them off.

## Shot types
Every shot also takes: `id`, `note`, `dark`, `in` (transition), `camera`, `zoom`, `horizon` %, `mark: false`, `dur`, `vo`, `vo_at`, `on`, `tilt` (degrees, settles flat over 0.8 s unless `settle: false`).

| type | what it shows | params |
| --- | --- | --- |
| `title` | giant type, letters blur in; key word olive (light) or lime gradient (dark) | `text`≤36, `key`, `sub`, `size` |
| `kinetic` | one word/phrase per beat, slot-rolling through a clipped line; key word lime on dark | `words[]`≤8, `beat` (s, default 0.42), `key` |
| `prompt` | real home prompt (or workspace composer) types the ask, cursor rests on Send and presses | `text`≤70, `surface: home\|workspace`, `greeting` |
| `macro` | the approved macro click on Send, lime floods out | — |
| `plan` | Starty's full **thinking sequence**, product order and timing: ask bubble → Sending → Message received (→ Project created with `first`) → Getting to work while the mark builds and idles → smooth handover to the plan trace ("Plan", N of M, steps pending → running → done, each change crossfaded) | `ask`, `steps[]`≤6, `first` |
| `setup` | launch-steps bar fills (product segment transition) while real setup rows crossfade to done | `title`, `rows[{name,line}]` |
| `table` | real Revenue payments / Users people rows land | `kind: payments\|people`, `title`, `rows[]` (`references/sample-data.json`) |
| `page` | a whole workspace page: section tabs (wide frames), the real page header, rows opening in one by one; `live` puts the newest on top with the product's fresh-row flash | `section: emails\|analytics\|revenue\|users`, `title`, `description`, `rows[]`, `live` |
| `phone` | the shipped mobile app (kits/starty/mobile, from starty-mobile's tokens, components and copy): a whole phone screen; the ask is typed and tapped, steps tick with the lime check, rows land, numbers count, the late card or sheet arrives; the camera punches in on each (crops are deliberate) | `screen: home\|chat\|plan\|preview\|publish\|analytics\|revenue\|users\|versions\|capabilities\|more`, `ask`, `steps[]`, `rows[]`, `stats[]`, `business`, `url`, `mrr`, `paying`, `current` |
| `caps` | web AI capabilities: the composer's Capabilities button is clicked, the backdrop dims and the real "Add a capability" dialog zooms in (live catalogue sections, real rows and nav counts), the cursor presses + on one row, Adding… → Added, "In your app" counts up; the camera pushes in on that section | `category: agents\|image\|video\|audio\|…`, `add` (row name), `description`, `sections[]`, `counts{}`, `inApp` |
| `ui` | one real starty-web screen played as clicks (cursor travels, rests, presses; states crossfade, overlays fade and zoom, rows open on the arrival curve): `versions` (⋯ → Restore → confirm → Restoring… → Restored, newer rows Undone), `templates` (card → Fork this template → the business tile copies), `accounts` (Gmail Connect → Connected, then Your users), `agents` (Connectors → Add a connector → Gmail → Add Gmail · 3 tools → Saved), `clarify` (Starty's question card → tap an answer → the build continues). Also `notifications` (bell → Activity → Sales), `billing` (out of credits → Upgrade → "Credits added. Sending your message."), `settings` (Appearance → Dark: the theme flips instantly), `businesses` (launch steps tick → the spotlight goes Live; every web film ends on it as the payoff). Beats live in Timing.ui | `screen`, `name`, `rows[]`, `agent`, `app`, `question`, `options[]` |
| `support` | Starty's drafted support reply (real draft card) writes itself, the cursor approves it (Send) | `email`, `text`≤220 |
| `count` | giant count-up, optional question bubble first | `value`, `prefix`, `suffix`, `label`, `ask` |
| `tabs` | real section tabs, pill slides (product 340 ms curve), labels blend colour with the pill | `from`, `to` (build setup users revenue emails support analytics) |
| `app` | the built app arrives in a browser frame (product app-arrival curve) | `url`, `image`, `caption` |
| `bento` | recap: mixed tiles, one dark hero, section icon + figure | `tiles[{label, value\|text, prefix, suffix, section, hero}]` |
| `agent` | Claude desktop using Starty via the @Starty pill, tool rows run | `ask`, `reply`, `tools[]` |
| `line` | a narration/hook line at ~5 % H: words rise and un-blur 0.15 s apart (`pace: punch`) or 0.45 s (`calm`), or type (`reveal: type`); two tiers with `lead`; dashed selection `box` on the key word; inline value `chips` that count up; the mark behind (`behind: mark`) | `text`≤80, `key`, `pace`, `reveal`, `size` (% H), `lead`, `box`, `behind`, `chips[{word, value, to, prefix, suffix}]` |
| `punch` | 1–2 word cards hard-cut on the beat; `flip` alternates light/dark; last card lime gradient on dark | `words[]`≤6, `beat` (s, default 0.5), `flip` |
| `chapter` | 0.9 s section card: the mark cropped by the frame edge, one word at ~17 % H (≤3 per film) | `word` |
| `focus` | one kit part at 2.5–5× over the blurred panel, lime lift ring, caption in the left third, optional press | `part`, `slots`, `zoom`, `width`, `dof`, `lift`, `caption`, `press` |
| `marquee` | a sentence travels in from the right and settles with its key word centred (olive) | `words[]`, `key` |
| `lockup` | ending: mark springs, wordmark wipes, CTA types; `line` calls back the opening line above it | `cta`, `command: true` (terminal style), `line`, `dark` |

Row shapes: emails `{name, pill, line, figure, tone: success|draft|warning}`; analytics `{event, who, path, fresh}`; payments `{name, email, plan, amount, day}`; people `{name, email, stage, plan, day}`.

## Camera and transitions
- **Camera** (`camera: auto`, default): each shot lists focus keys (the element that matters from time t: the step running, the row landing, the button about to be pressed). The frame eases between them (0.7 s), pushes in to `zoom` (default 1.25 wide, 1.1 vertical) and pulls the focus 60 % toward centre. Fill rule: never pushes a panel past 92 % of the frame and never crops a panel that fits; a panel too big for the frame is centred. `camera: "wide"` = drift only.
- **Transitions** (`in`): `cut` (default) · `blur` · `zoom` (zoom through) · `whip` (both slide with motion blur) · `match` (the new shot starts with its focus where the old shot's focus was: use between two panels) · `flood` (the new shot opens as a circle from the old shot's focus) · `slide` (both move up a frame, motion blur) · `mask` (the new shot grows out of the Starty mark) · `sweep` (a bright bar crosses and reveals) · `flash` (an invert flash on a downbeat). Durations are the ADDX medians per type: flash 0.2, whip 0.3, blur/zoom/mask/sweep 0.4, flood 0.45, slide/match 0.5. Only flood and mask bring a whoosh; plain cuts and moves are silent.
- Inside a panel nothing cuts: state changes crossfade (`swap`, 0.24 s), rows open with `land`, timings come from the product (`KIT_META.motion`: tab pill, label, app arrival, launch segment, fresh row). `bin/check` fails one-frame jumps.

Rules baked in (from LEARNINGS): the horizon on every frame with per-type height, every shot drifts, the recurring corner mark device, lime never as text on white, @Starty pill only on other agents' surfaces, first shot a hook (line, punch, title, kinetic, marquee, prompt, macro, count, agent), last a lockup. Compile prints `pacing:` warnings against the ADDX numbers (first words by 0.4 s, lockup ≤5.5 s, median shot ≤5 s); with VO it does not snap cuts to the beat.

## Screen kit (real product UI)
`kits/starty/web/` = real starty-web React components rendered to HTML (`parts.js`), production CSS (`starty.css`), CSS modules (`modules.css`), API `Kit.html(part, slots)` / `Kit.el` / `Kit.sync(t)`. See every part in `kits/starty/web/gallery.html`.
- Parts: home prompt, request bubble, thinking states (`turn-header`, `turn-mark-1|2|idle|settled`, `turn-label-*`), plan trace + steps, composer, section tabs, setup rows + launch bar, payment/person rows, `page-header`, `email-row-success|draft|warning`, `support-draft`, `event-row(-fresh)`.
- `KIT_META.motion` / `KIT_META.turnStart`: product timings read from the source at refresh time, never typed in.
- Refresh after the product changes: `$P/bin/kit-refresh [path/to/starty-web]`. `bin/doctor` says when starty-web has changed a component the kit renders since the kit was built.
- Components built on router `<Link>`/route hooks render through a static router shim (`build/run.mjs`), so rows from any section can be added the same way.
- New part: add it to `engine/kits/starty/web/build/kit.tsx` (import the real component, render it with `{{slot}}` placeholders), run kit-refresh, then use it from a shot.

## New shot type
Add `T.<type> = { build(f, p, s), render(f, lt, d, p, s, t0), key: (d, p) => t }` in `engine/lib/film.js`, and in `engine/lib/timing.js` its duration (`NEED`), params (`SCHEMA`), sound (`CUES`) and first tick (`FIRST`, for word sync). Pure in `t`; size with `u` (1 at 1080p), branch on `V` (vertical) / `NW` (narrow). Use `swap` for state changes and `land` for rows; set `s.focus = [{t, el, z}]` for the camera; record a press with `s.pressAt` and `data-press-target`. Add it to this table.

## Hand-built scene (custom moments the library can't do)
`$P/bin/new-film <name> feature-launch` (or a final such as `starty-mcp-v2`) gives a scene.html to edit. Contract: `window.render(t)` pure in `t`, no CSS transitions/timers/`Date`/unseeded random, local assets, fonts loaded before frame 0. Helpers `lib/motion.js` (`M.spring, tween, ease.{out,pill,expo,in}, bezier`); house helpers `S(el, styles)` and `sp(t, start, k, z)`. Kit parts work there too (load `parts.js`, `kit.js`, `starty.css`, call `Kit.sync(t)` in render).
