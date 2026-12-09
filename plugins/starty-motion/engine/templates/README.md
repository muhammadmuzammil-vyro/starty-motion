# Templates: pick one per film, fork with `bin/new-film <name> <template>`

Every template already carries the house rules (horizon stage, Google Sans Flex tracking, @Starty pill, cursor press, drift, lockup ending). Forking copies it to `films/<name>/`; you then swap copy and the feature shot.

| Template | Source | Length | Treatment | Best for |
| --- | --- | --- | --- | --- |
| `script` | `templates/script/script.json` | ~30 s | **Compiled** (default): one shot per beat from the shot library on the real screen kit; `compile` writes the scene. Edit the JSON, not HTML. | Every new feature. Start here. |
| `feature-launch` | `templates/feature-launch/scene.html` | 20 s | Light, hard cuts, 5 shots: giant feature name → prompt + @Starty → feature at work (rows tick) → one big number → lockup + CTA. All copy in one `COPY` block. | A hand-built scene when the library can't express the idea. |
| `starty-mcp` | `finals/starty-mcp/` (approved) | 40 s | Light, one continuous camera take: dotted globe hub → agent desktop apps on a deck → Claude chat at 1.6× builds an app with Starty tool calls → app panel → answers in chat → lockup. | Integrations, "works inside X", anything shown through another product's UI. |
| `starty-mcp-v2` | `finals/starty-mcp-v2/` (approved) | 38 s | Dark key, 16 hard cuts, kinetic giant type, slot machine, macro click, setup card with tabs, 2×2 grid push-in, giant count-ups, terminal CTA. Rebuilt from `gen_board.py` + `gen_scene.py`. | Launches that need energy: a big feature, a social cut, a "night shift" variation of any script. |

## Formats (beat tables in `references/brand-rules/formats.md`)

| Format | Length | Template to start from |
| --- | --- | --- |
| A. Introducing Starty (whole promise) | 45–75 s | `starty-mcp` (continuous take), one beat per section |
| B. Feature launch | 20–45 s | `feature-launch` (short) or `starty-mcp-v2` (long, kinetic) |
| C. Feature explainer with VO | 45–90 s | `starty-mcp`; slow the TM time map, add captions |
| D. 9:16 cut-down | 15–30 s | any; render with `--w 1080 --h 1920`, re-lay shots for 250 px top/bottom safe zones, titles 120–140 px |
| Teaser | 10–15 s | `feature-launch` with shots 1, 3 and 5 only |

## Adding a template

When a film is archived and the user says it is a pattern worth repeating, it already is a template: `finals/<name>/` is forkable as is. Add a row above (via `bin/learn --team "Templates" ...` for the decision, and edit this table in the source checkout).
