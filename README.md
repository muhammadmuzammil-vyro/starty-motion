# Starty Motion: a Claude Code plugin

Turn any Starty feature into an on-brand motion film, and get better with every film. It ships the Starty brand kit, agent logos, references and approved films.

## Install (once)

One command on macOS, Linux or Windows (Git Bash):

```bash
curl -fsSL https://raw.githubusercontent.com/muhammadmuzammil-vyro/starty-motion/main/install.sh | bash
```

It installs whatever is missing (Node 20+, ffmpeg, Python 3, Google Chrome, Claude Code; Homebrew on a Mac without it), adds this marketplace, installs or updates the plugin, installs its npm dependency (Playwright, which drives your own Chrome) and runs `bin/doctor` to check the machine. Re-run it any time to update. On Linux it uses `sudo` for apt/dnf; on Windows it uses `winget`.

Voice-over needs an ElevenLabs key: `export ELEVENLABS_API_KEY=...` (elevenlabs.io > Profile > API keys). Optional: the Claude desktop app (its fonts are used in place for Claude UI scenes).

<details><summary>Manual install</summary>

Needs Claude Code, Node 20+, ffmpeg, Python 3 and Google Chrome.

```bash
claude plugin marketplace add muhammadmuzammil-vyro/starty-motion
```
```bash
claude plugin install starty-motion@starty
```
</details>

Restart Claude Code, open any folder and ask: **"Make a Starty film for <feature>"**, or paste your script and name the feature. Starty Motion asks only what's missing (script, feature, web or mobile, length), fetches the feature from its library (real UI, copy and steps for every web and mobile screen), looks at how competitors animate the same feature, then cuts your script to the real UI. The first run creates `./starty-films/` (your workspace) and installs its one dependency.

## What you get

| Skill | Does |
| --- | --- |
| `starty-film` | Entry point: runs the whole pipeline with its approval gates |
| `starty-feature-intake` | Your script + the feature → the feature fetched from the library (web + mobile) → `script.json` + brief |
| `starty-references` | House storyboard, past finals, 117-film ADDX library, MCP launches, breakdown of any video |
| `starty-script` | Beat table with hook and ending |
| `starty-storyboard` | Real key frames → `sheet.png` for approval (no render without it) |
| `starty-brand` | Horizon stage, type, marks, @Starty pill, cursor, agent app specs |
| `starty-build` | Scene code: templates, helpers, motion rules |
| `starty-render-qa` | Draft, frozen-frame check, contact sheets, polish checklist, final |
| `starty-archive` | `finals/<name>/` with mp4, PROMPT.md, sheets, scene |
| `starty-learn` | Every note becomes a dated rule, locally and for the team |

Tools (`plugins/starty-motion/bin/`): `feature` (the library: list, show, match, film, build), `doctor`, `init-workspace.sh`, `new-film`, `compile`, `lint`, `vo`, `render-film`, `mix`, `check`, `review`, `notes`, `export`, `shoot-board.mjs`, `archive`, `learn`.
Feature library: `plugins/starty-motion/engine/library/` — 21 features from 52 starty-web screens and 13 starty-mobile screens (paths, real copy, states, the ask, the steps, the hero shot per platform); mobile films use the `phone` shot and the mobile kit.
Templates: 7 compiled templates measured from the ADDX study (`teaser-15`, `feature-launch-30`, `product-tour-50`, `works-with-34`, `stats-recap-25`, `brand-film-60`, `vertical-25`), plus `feature-launch`, `starty-mcp` and `starty-mcp-v2`. Any archived final can be forked. See `plugins/starty-motion/engine/templates/README.md`.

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
