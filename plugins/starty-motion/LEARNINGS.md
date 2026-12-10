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
| Default path is **script in, video out**: `script.json` (one library shot per beat) → `compile` → `lint` → sheet rendered from the scene → `vo` → `render-film`. Hand-build only what the shot library can't do, then add it to the library. | Gap review, 2026-12-10: a film should need minimal screen work; the storyboard must be the film's own frames. |
| Product UI comes from the screen kit (`kits/starty/web`, real starty-web components + live starty.ai CSS); refresh it with `kit-refresh` when the product changes. Never redraw a product screen. | 2026-12-10: "make a library using starty-web's code". |
| ElevenLabs VO is **required** for a final; shots stretch to their VO line, captions come from its word timings, mix at -14 LUFS with music ducked under the VO. | User, 2026-12-10: "add it as a requirement". |
| Key word on a light frame is olive `#4d5a1e`; the lime gradient key word is for dark frames only. | Lime text on white is 1.3:1 (lint enforces it). |
| Starty at work always plays the **full thinking sequence** from the product: Sending → Message received (→ Project created on a first turn) → Getting to work, the mark building layer by layer and idling, then the header gives way to the plan. Never skip to the plan; never freeze a state. | User, 2026-12-10: "screen 4 is not running the full animation of the thinking states". |
| Show only what the product renders for that turn, read from its code (`get-timeline-entries`, `plan-trace`): a plan turn's reply is the plan alone, titled "Plan" (or "<Agent>’s plan"), with "N of M". No invented "Thinking" / "Worked for" lines next to it, no custom plan titles. | User, 2026-12-10: "the thinkings are not even in the UI". |
| Kit parts can look right and still be dead: product animations that live in CSS modules need `modules.css`, and per-state animations need `data-t0`. Check a moving part in zoomed frames at several times, not one still. | Root cause of the frozen thinking states (2026-12-10). |
| Product motion comes **from the product's code**, never retyped: kit-refresh reads durations and curves (tab pill 340 ms, labels 400 ms, app arrival 350 ms, launch segment 300 ms, fresh row 1.6 s) into `KIT_META.motion`; shots use those. | v1.2: the invented Thinking line showed that hand-copied behaviour drifts. |
| The camera follows what matters (the step running, the row landing, the button about to be pressed), pushes in ~1.25× wide / 1.1× vertical, and never crops a panel that fits the frame. | v1.2 gap review: 16:9 plan card filled a quarter of the frame. |
| On-screen actions land on the words that name them (`on`: steps tick on "products", "Stripe"…); cuts land on the music's beat. | v1.2 gap review: actions and VO were unrelated. |
| Every visible action has a quiet sound (click, tick, pop, swish, whoosh, type, riser, stinger), low under VO. | v1.2 gap review: VO + music only felt flat. |
| Square, 4:5 and 9:16 use phone-width panels; 9:16 safe zones apply to 9:16 only. | v1.2: square rendered landscape panels at 40 % size. |
| **Templates come from the ADDX study, not from taste.** Start every film from one of the 7 compiled templates (`templates/README.md`); they carry the measured structure: first words by 0.4 s, product named at 20–25 %, slowest beat at 30–40 %, densest at ~60 %, lockup ~4.2 s from the end, bookend ending. | ADDX study 2026-12-10 (`references/addx-study.md`, 27 films, 547 transitions checked by eye). |
| **Transition durations by type**: flash 0.2 s, whip 0.3, blur / zoom / mask / sweep 0.4, flood 0.45, slide / match 0.5. About 4 transitions per 10 s, 40 % hard cuts. | ADDX study §2. |
| **Sound is clicks and typing, not whooshes.** ~3.3 cues per 10 s: typing under typed text, a click on every press, soft ticks as rows land, a riser only into a reveal, a stinger on the lockup. No whoosh on cuts (only flood and mask reveals). Music-only films cut on the beat; VO films cut at phrase ends, never snapped to the beat. | ADDX study §6: HF swell before cuts is at chance; music-only films 41 % of cuts on the beat vs 22 % chance, VO films at chance. |
| **Captions and narration lines at ~5 % of frame height** (52 px at 1080p, 64 px in 9:16); two-tier lines put a ~2 % lead over an ~8 % key word. | ADDX study §5; our 34 px captions read too small next to ADDX. |
| **A panel too big for the frame is centred**, never slid along so one edge crops. | Vertical template test 2026-12-10: the plan panel was cut at the right edge in 9:16. |
| State changes inside a product panel are **smooth, never a cut**: the outgoing line fades up and out (~0.25 s), the panel eases to its new height on the product arrival curve `cubic-bezier(.2,0,0,1)` (~0.5 s), incoming rows rise 8 px and fade in ~50 ms apart; the next action starts after it settles. | User, 2026-12-10: the thinking header → plan change "should be a smooth transition rather than an immediate change". |
| Drift is at least 3.5 % per 4 s, so a long shot (a 10 s plan) never reads as frozen. | `check` caught a 1 s freeze in the plan idle hold (2026-12-10). |
| 9:16: UI panels narrower and zoomed to ~90 % width, title wraps by word, tabs in a close crop that follows the pill; text stays out of the top/bottom 220 px. | First 9:16 compile, 2026-12-10: tabs and tables read too small at phone size. |

## Feature library (2026-12-10)
| Decision | Why |
| --- | --- |
| Every film starts from the user's script + the feature, fetched from `engine/library` (`bin/feature show/film`); ask only what the library can't answer (script, feature, web or mobile, length, where it's posted). | User, 2026-12-10: "asks for script, the feature it is shipping and then go to the library to fetch the necessary features". |
| Mobile films show only what the shipped app has: tabs Chat · Preview · Analytics · Revenue · More; Setup, Emails, Support are not in the app (web only). The code wins over docs/mobile-design-handoff.md. | starty-mobile a557570: docs say Users is a tab; the code moved it under More. |
| References always include a web search of how competitors (Lovable, Replit, Base44, Monid, context.dev, then Linear, Vercel, Stripe…) animate the same feature; borrow one move in Starty terms, never their look. Findings go to `references/competitors.md` so they compound. | User, 2026-12-10. |
| The phone shot punches in on the active element (steps, rows, the late card); a whole phone at film size reads too small. Device chrome (status bar, tab bar) is exempt from the 9:16 safe zone. | t-pay-m / t-screens boards, 2026-12-10. |
| 2026-12-10 | Mobile kit checked against the real iOS build in the Simulator: the tab bar is a floating glass capsule (not a flat Material bar), header buttons are 44pt round, Analytics/Revenue/More and their sub-pages sit on a grey canvas with white r24 cards and CAPS section labels, Users filters by an "All · n" menu (not chips), Preview has a reload · Home page bar. Rebuild a kit from code, then screenshot the running app before trusting it. | kits/starty/mobile |
| 2026-12-10 | Capabilities are shown with the real "Add a capability" dialog (shot `caps`), opened from the composer's Capabilities button, never a plan stand-in. Its defaults are the live web catalogue from a screenshot (75: agents 5, image 12, video 14, audio 6, vision 4, text 13, documents 13, web 8); "Image upscale" is not in it. Push in on the target section, not the row: a right-column row framed by itself lands off the edge. Slot values are escaped except `children` and `icon`. | kits/starty/web, lib/film.js |
| 2026-12-10 | Versions, Templates, Connected accounts, AI agents and Clarify are shown with their real screens (shot `ui`), never a plan stand-in. When the user does the work in the product (restore, fork, connect, add a connector) there is no Starty plan shot: the screen is the process. The kit's starty.css is the live site's, so classes the site never uses are purged (the hovered Clarify chip lost its colours); set those inline. Connector logos are Composio's, which the backend passes through as logo_url: they live in engine/assets/connectors (gmail, googlecalendar, slack, notion, googledrive), fetched from logos.composio.dev/api/<slug>; the /<slug>.svg URLs in starty-web are test fixtures and 404. The AI agent view has no memory toggle and connectors save themselves (Saving… → Saved), so the film shows those, not a Save button. | kits/starty/web, lib/film.js, bin/feature |
| 2026-12-10 | Every web film ends on the result: `bin/feature` adds a payoff shot (Your businesses: launch steps tick, the business goes Live and taking real payments) before the lockup. Mobile films have no payoff yet. | bin/feature |
| 2026-12-10 | Notifications, Plans and credits, Settings and Your businesses have real screens (`ui`). Billing prices ($25 Pro / $50 Business for 100 credits) came from a public payment catalogue whose host may not be production: [confirm] before a final. The Settings dark flip is instant (the product turns transitions off for the theme swap). | lib/film.js |
| 2026-12-10 | Mobile drawer and Account sheet are in the kit (checked in the Simulator). Explore business ideas is not built in the app ("This is coming soon"), so there is nothing to film. | kits/starty/mobile |
| 2026-12-10 | Films use references/sample-data.json (compile passes it to the scene): Maya Ross, Northwind Studio, the same customers on every screen. Never the signed-in account's name or email. | bin/compile, lib/film.js |
| 2026-12-10 | No music file is no longer an error: the film mixes VO and sound cues and compile says where to drop a licensed (Epidemic Sound) track. | bin/compile |
| 2026-12-10 | A script pasted as one paragraph is always split into sentences (one beat each); line breaks still mean one beat per line. | bin/feature |
| 2026-12-10 | Finals render at 2x pixel density (4K master, same layout) plus a 1080p cut downscaled from it: small UI text stays crisp. Always ask the user 30 or 60 fps before a final render (`render-film --fps 60`). | bin/render-film |

## Backlog
- Epidemic Sound music picks per film; ElevenLabs voice choice for the house voice.
- "Introducing Starty" 60 s film, web capture kit, simulator capture.
- Web real-UI parts still missing (fall back to plan/focus): capabilities list, AI agent view, connected accounts, versions sheet, templates grid, clarify and test-payments cards.
- Mobile kit pixel check against the running iOS app (screenshots per screen).
