# Starty Motion: a Claude Code plugin

Script in, video out: describe a Starty feature, get an on-brand motion film built from the real product UI, voiced, mixed, captioned and exported in every format, and get better with every film. It ships a screen kit made from the real starty-web components, a shot library, the brand kit, agent logos, references and approved films.

## Install (once)

Needs: Claude Code, Node 20+, ffmpeg (`brew install ffmpeg`), Google Chrome, and an ElevenLabs API key in `ELEVENLABS_API_KEY` (voice-over is required for a final). Optional: the Claude desktop app (its fonts are used in place for Claude UI scenes), a starty-web checkout (to refresh the screen kit). Check everything with `plugins/starty-motion/bin/doctor --smoke`.

```bash
claude plugin marketplace add muhammadmuzammil-vyro/starty-motion
```
```bash
claude plugin install starty-motion@starty
```

Restart Claude Code, open any folder and ask: **"Make a Starty film for <feature>"**. The first run creates `./starty-films/` (your workspace) and installs its one dependency.

## What you get

| Skill | Does |
| --- | --- |
| `starty-film` | Entry point: runs the whole pipeline with its approval gates |
| `starty-feature-intake` | Feature (PR, spec, one line) → brief: real UI, the ask, the steps, the one result, template |
| `starty-references` | House storyboard, past finals, 117-film ADDX library, MCP launches, breakdown of any video |
| `starty-script` | `script.json`: one library shot per beat, VO line each, hook and ending |
| `starty-storyboard` | Stills rendered from the compiled scene → `sheet.png` for approval (no render without it) |
| `starty-brand` | Horizon stage, type, marks, @Starty pill, cursor, agent app specs |
| `starty-build` | `compile` with the shot library and screen kit; custom scenes when needed |
| `starty-render-qa` | VO, frame lint, parallel cached render, mix, captions, formats, review notes, compare |
| `starty-archive` | `finals/<name>/` with mp4, PROMPT.md, sheets, scene |
| `starty-learn` | Every note becomes a dated rule, locally and for the team |

The whole loop, from a film workspace:

```bash
new-film payments script        # films/payments/script.json starter (edit it)
compile payments                # timed scene.html + #preview scrubber
lint payments                   # frame QA
node shoot-board.mjs films/payments   # storyboard sheet for approval
vo payments && compile payments # ElevenLabs VO; shots stretch to it, captions embedded
render-film payments            # parallel, cached per shot, mixed to -14 LUFS → out/payments-final.mp4
compile payments --format 9x16 && render-film payments --format 9x16
export payments films/payments/out/payments-final.mp4
```

Tools (`plugins/starty-motion/bin/`): `doctor`, `init-workspace.sh`, `new-film`, `compile`, `lint`, `shoot-board.mjs`, `vo`, `render-film`, `mix`, `captions`, `export`, `notes`, `compare`, `check`, `render`, `kit-refresh`, `archive`, `learn`.
Shot types: `title prompt macro plan setup table count tabs app bento agent lockup` (params in `skills/starty-build`). Screen kit: `engine/kits/starty/web/` (open `gallery.html`), refreshed from starty-web with `kit-refresh`. Sample world: `engine/references/sample-data.json`.
Templates: `script` (compiled starter), `feature-launch` (hand-built 20 s), `starty-mcp` (light continuous take), `starty-mcp-v2` (dark kinetic). Any archived final can be forked.

## How it keeps learning

- `plugins/starty-motion/LEARNINGS.md` is the team's rulebook; every session in a film workspace starts by reading it plus your local `starty-films/LEARNINGS.md` (SessionStart hook).
- Corrections are logged as they happen. Generic ones go to the team file with `bin/learn --team`, which bumps the plugin version. Set `STARTY_MOTION_SRC` to your clone of this repo, commit and push; teammates pick it up with:

```bash
claude plugin marketplace update starty
```
```bash
claude plugin update starty-motion@starty
```

## Layout

```
.claude-plugin/marketplace.json
plugins/starty-motion/
  .claude-plugin/plugin.json   hooks/hooks.json   LEARNINGS.md   package.json
  skills/<10 skills>/SKILL.md
  bin/                          workspace, render, QA, archive and learning tools
  engine/  render.mjs critique.mjs lib/ assets/ kits/ templates/ finals/ references/ tools/
```

The ADDX source films are not included (they belong to their creators). The list with YouTube IDs is in `plugins/starty-motion/engine/references/library/addx-archive.txt`, next to the measured boards.

Third-party logos belong to their owners and appear only to show integrations. Claude fonts are never copied; they load from the installed Claude app.
