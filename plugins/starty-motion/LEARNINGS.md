# Starty film learnings (team)

Every decision made on a Starty film, with the reason. Read before scripting or building any film; it outranks every other reference except the user's latest note.
Add rows with `bin/learn` (local) or `bin/learn --team "<section>" ...` (shared, bumps the plugin version).
Older rules in `engine/references/brand-rules/` predate this file: where they conflict (dotted floor, aurora, sky blue, HyperFrames/GSAP), this file wins.

## 1. Standards (non-negotiable)

| Decision | Why | Source |
| --- | --- | --- |
| Use the real UI, cloned exactly: tokens, icons, tabs, navigation, chat motion. Never hand-draw something "close". | Approximations read as off-brand. The first gallery film was rejected for this. | 2026-12-09, preset gallery |
| Every film has a written script with a **hook in the first ~4 s** and a **real ending** (logo lockup + CTA), written before any build. | "No hook and no ending" was the first rejection. | 2026-12-09, preset gallery |
| No synthesized audio. VO: ElevenLabs. Music: Epidemic Sound, cut to the beat. Ship silent until real audio is in. | The synthesized ffmpeg click track was called "awful". Audio is in the backlog. | 2026-12-09 |
| Polish is part of done. Check every inline element at 2x zoom (baseline, padding, icon size) before the final render. | "Not aligned perfectly" and then "still needs to be more polished" on the mention pill. | 2026-12-09, starty-mcp |

## 2. Brand signature (same in every film)

| Decision | Why |
| --- | --- |
| **Starty horizon** is the house stage: white canvas, lime glow rising from dark olive at the bottom edge. `radial-gradient(70% 100% at 50% 100%, #3f4a12 0%, #7d9a1e 16%, #c9f04f 34%, #e6f7a8 50%, #f6fde4 64%, transparent 80%)` | The user wants one consistent device, the way Lovable has its gradient, Replit its orange and Base44 its logo pop-ups. The grid background was rejected. The horizon comes from the designer storyboard (frames s2, s9, s11). |
| The horizon's height follows the beat: ~20% under the intro globe (taller hides it; 2026-12-09), ~34% for build title cards, ~30% behind agent apps, ~22% behind dense UI, ~72% for the end card. It breathes ±3% and drifts sideways slowly. | It stays alive without competing with the UI. |
| No grids, no blue, one accent (lime). | Storyboard notes and the rejection of the grid. |
| Type: Google Sans Flex, display weight 400. Tracking -0.045em on hero lines, -0.02em on section titles, 0 on mobile tokens. Line-height 1 on heroes. | starty-web hero and tokens. |
| House reference = `Starty Motion Skill/references/storyboards/starty-storyboard-1` (notes.md). It wins over ADDX patterns. | It is Starty's own designer storyboard. |
| Next idea, not built yet: let the Starty "Steps" mark recur as a reminder, as Base44 does with its logo. | User's reference list. |

## 3. Showing integrations / other products

| Decision | Why |
| --- | --- |
| Show a connected tool as an **inline mention pill in the prompt text** (like Codex's `@Slack` chips), not as a "connected" chip in the composer toolbar. | The user sent a Codex screenshot as the pattern. |
| Pill spec: `display:inline-block`, padding `0 .4em 0 .3em`, radius `.42em`, line-height 1.36. Light: bg `#eefacb`, text `#3b4a0b`. Dark: bg `rgba(201,240,79,.14)`, text `#dcf78a`. Mark: the bare Starty mark as a CSS mask, `.92em`, `vertical-align:-.13em`, ink `#141413` on light and lime `#c9f04f` on dark. No tile behind the mark. | Using `inline-flex` with an img first put the baseline on the image, so the pill rode high. A lime tile behind the mark looked chunky. The mark file is designed to be tinted. |
| Other AI agents are shown as their **desktop apps**, not CLIs or TUIs: the Codex app (light), the Hermes Agent web app (navy), the OpenClaw desktop app (black). | "Show their desktop version for maximum understanding." |
| Use the real UI for Claude (Anthropic Sans/Serif, `#faf9f5`, "Good evening" greeting, `#c6613f` send). | "Use exact UI for Claude." |
| Show several agents with a **deck** move: each app opens large from its dock tile, and the previous one steps back (scale −13%, darkened, offset sideways). About 0.87 s apart, then all collapse into the tiles. | "Differentiator effect" to show that it works everywhere. |
| Use official logos only: LobeHub icons (static SVG/PNG) and the official OpenClaw round mascot. Everything is saved in `kits/starty/ai-brands/`. | "Pull original logos ... save in the directory." |
| Agent app references are in `kits/starty/ai-brands/*/reference/`, with sampled colours in its README. | For reuse. |

## 4. Motion and pacing

| Decision | Why |
| --- | --- |
| Chat close-ups stay at about 1.6x, with the window title bar in frame. 2.25x was "too zoomed in". | 2026-12-09, starty-mcp |
| Give the generation room: tool calls tick over about 3.9 s (about 0.65 s each), and the built app stays on screen for about 3.2 s. Stretch story time with the TM map in render(tr). | "The generation is shown too quickly." (2026-12-09) |
| Demo apps get a short product-style name (AgentCut), not a description ("Agentic video editor"). Any "Powered by Starty" credit uses Google Sans Flex at -0.02em with the real mark and wordmark, never another font. | User feedback, 2026-12-09 |
| Intro network is a hub: every agent node wires into the Starty mark (never agent to agent), with curves bending outward around the title and lime pulses travelling into Starty. | "All agents need to connect to the Starty mark" (2026-12-09). |
| Intro globe must read as a solid dotted sphere: 4200 Fibonacci points, dots 1.6-2.5 px, opacity .16-.66 by depth, R 470 centred on the title. | Sparse faint dots read as "globe missing" (2026-12-09). |
| Default to one continuous take with a camera (pan, zoom, push). A deliberate kinetic variation may use hard cuts on a dark key with giant type and macro close-ups (starty-mcp-v2). | v1 matches the reference film; v2 was approved as a completely different treatment of the same script. |
| Nothing holds still: give each shot a linear camera drift of 2.5%. Check with `freezedetect=n=-60dB:d=1`, which must report 0. | The first render had dead frames. |
| Type the prompt, then make a real cursor click on Send, with a press state. | ADDX pattern #4 and the storyboard. |
| When a beat needs more time, time-stretch that segment of `t` inside `render(tr)` instead of re-timing every keyframe. | It's a one-line change, and everything after it shifts together. |


| Decision | Why |
| --- | --- |
| Macro click frame spec (user reference, 2026-12-09): a white card at the top left with a large rounded bottom-right corner (r≈325 at 1080p), wrapped by an opaque band (lime at the top, olive #849635 below) on a background that runs from near-white through lime to near-black. Outlined mic (12 px #ebebeb ring) and Send as a dark circle (#1e1e1e) with a lime arrow; macOS arrow cursor, black with a white outline. | The user supplied the exact frame. |
| Before rendering a new variation, build a storyboard sheet of real key frames, with timing and motion notes, and get approval. | User process, 2026-12-09. |

## 5. Pipeline

| Decision | Why |
| --- | --- |
| Every finished film is archived in `finals/<film-name>/`: the final mp4, `PROMPT.md` (a prompt that recreates it, timeline and render command), `sheet.png` (contact sheet, one frame every 2 s), `scene.html` and its `assets/`, and the shot list. `finals/<name>/` sits at the same depth as `films/<name>/`, so the scene's ../../ paths still resolve. | The user wants to be able to go back to any finished film (2026-12-09). |
| Use motion-engine: `window.render(t)` per frame, Playwright with system Chrome, ffmpeg libx264. Render with `node render.mjs scene.html --seconds N [--draft] --out path` (the out dir must exist). | It's deterministic and needs no old skills ("create from scratch"). |
| Workflow: draft render, contact sheet of check frames, zoomed crops of small details, freezedetect, then the final render. | It catches layout and polish issues before the slow render. |
| Web data: record once, then replay. Mobile: film the Xcode simulator. (On hold.) | User's choice. |
| Node is v24.16.0 (the .nvmrc says 24.21.0, which isn't installed). starty-web dev serves on 3006. | Environment. |

## 6. Making new films

| Decision | Why |
| --- | --- |
| A new film starts from a **feature**, not a format: intake the feature (what it does, the real UI, the one result), then pick a template. Never re-cut the same script into copies unless asked. | User, 2026-12-09: "this should take in any new feature and based on that create motion". |
| Variations of one script must differ in treatment (light continuous vs dark kinetic), not just timing. Both keep the horizon, the pill and the lockup ending. | starty-mcp-v2 approved as "completely different". |
| Dark key horizon: `radial-gradient(70% 100% at 50% 100%,#c9f04f 0%,#7d9a1e 22%,#3f4a12 45%,rgba(11,11,11,0) 78%)` on #0b0b0b. Lime-to-olive gradient text only on one key word per line. | starty-mcp-v2. |
| Answers land as giant count-up numbers, with the agent's question bubble and the tool row (spinner then check) shown before the count starts; numbers stay hidden until counting. | starty-mcp-v2. |
| Install CTA = a terminal block typing the real command (`npx starty-mcp --key YOUR_KEY`) under the lockup. | MCP launch references (Mosaic). |

## Backlog
- ElevenLabs VO and Epidemic Sound music for starty-mcp.
- "Introducing Starty" 60 s film, web capture kit, simulator capture.
- Recurring Starty mark device (see section 2).
- Bento recap at the end of a stats run (planned on starty-mcp-v2 frame 15, not built).
