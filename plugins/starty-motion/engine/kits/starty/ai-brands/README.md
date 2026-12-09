# AI brand logos

Third-party marks used in Starty MCP films (the "works with" row). Use as-is: no recolouring, no redrawing.

| Folder | Brand | Best file for films | Source |
|---|---|---|---|
| claude | Claude / Anthropic | svg/claude-color.svg (orange starburst) | LobeHub icons (MIT) |
| claude-code | Claude Code (pixel crab) | svg/claudecode-color.svg | LobeHub icons (MIT) |
| codex | OpenAI Codex (blue cloud `>_`) | svg/codex-color.svg | LobeHub icons (MIT) |
| hermes-agent | Hermes Agent by Nous Research | svg/hermesagent.svg | LobeHub icons (MIT) |
| openclaw | OpenClaw | official/favicon.svg, official/openclaw-banner-light.png | npm `openclaw` + github.com/openclaw/openclaw docs/assets |

LobeHub package versions: @lobehub/icons-static-svg 1.107.0, @lobehub/icons-static-png 2.13.0 (pulled 2026-12-09).
Light/dark PNGs are 640x640. App-icon tiles (rounded square, white or brand fill) are composed in the scene, not baked in.

Note: the reference film `starty-mcp-final.mp4` shows OpenClaw as a side-view cartoon lobster. That art is not in any
official OpenClaw source; the official mark is the round red mascot in `openclaw/official/`.
Brand marks belong to their owners; use only to show the integration, never to imply endorsement.

## Agent UI specs (for in-film screens)

| Agent | Look | Source |
|---|---|---|
| Claude (desktop / claude.ai) | Canvas #FAF9F5, text #141413 / #3D3D3A / #73726C, user bubble #F0EEE6, hairline rgba(31,30,29,.15), brand clay #D97757, send #C6613F. UI font Anthropic Sans, greeting + replies Anthropic Serif | Fonts ship in /Applications/Claude.app/Contents/Resources/fonts (use from there; do not copy out or redistribute) |
| Codex CLI | Dark terminal. Header box `>_ OpenAI Codex (v0.153.4)`, `model:` … `/model to change`, `directory:`; tool lines `• Called server.tool({...})`, live ones `• Calling` | Strings in the installed codex 0.153.4 binary |
| Hermes Agent TUI | bg #101014, surface #1a1a2e, text #FFF8DC, gold #FFD700, amber #FFBF00, bronze border #CD7F32, ok #4caf50. Brand `☤ Hermes Agent`, prompt `❯`, tool rows `┊ {emoji} {verb:9} {detail}` | NousResearch/hermes-agent ui-tui/src/theme.ts, agent/display.py |
| OpenClaw Control UI | bg #0e1015, card #161920, elevated #191c24, border #1e2028, text #bcbcc0 / strong #f4f4f5, muted #8b8b94, accent #ff5c5c, teal #14b8a6, radius 10/14. Font Instrument Sans (openclaw/ui-font, OFL) | npm openclaw 2026.9.2 dist/control-ui CSS |

## Desktop app references (use these, not the CLI/TUI, for in-film screens)

- `codex/reference/`: Codex desktop app, light theme (posters from developers.openai.com/codex/app). Titlebar: traffic lights, sidebar, back/forward, new chat, "Title ···". Composer: radius ~24, placeholder "Ask Codex anything, @ to add files, / for commands, $ for skills", orange "Full access", "GPT-5.x", "Medium", mic, black round send.
- `hermes-agent/reference/desktop-app.png`: Hermes Agent app (hermesagent.com/app). Navy: sidebar #050419, rail #09081b, main #0f122c→#171a34, bubble #2a2b44, cards #16173d, options #181833, active agent #171890. Condensed "Hermes Agent" title + "// NOUS RESEARCH". Composer underline is a blue→purple→red→amber gradient.
- `openclaw/reference/desktop-app.png`: OpenClaw desktop app. bg #080808, sidebar #0c0c0c, rail/topbar #101010, user bubble #281919, composer #232324. Right panel: Subagents, Outputs, Task progress, Automations.
