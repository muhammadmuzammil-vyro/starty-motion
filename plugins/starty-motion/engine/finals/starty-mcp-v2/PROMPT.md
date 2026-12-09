# Starty MCP v2 "Night shift": final film (2026-12-09)

`starty-mcp-v2.mp4`: 38 s, 1920×1080, 30 fps, H.264, silent (VO and music are in the backlog).
- `storyboard.png`: the approved storyboard sheet (16 key frames, timings and motion notes). The key frames are in `frames/`.
- `sheet.png`: contact sheet of the final film, one frame every 2 s.
- `scene.html`: the animation. `gen_scene.py` regenerates it from `gen_board.py` (the key-frame markup); `shoot_board.mjs` re-shoots the storyboard.
- Sibling of v1 (`../starty-mcp/`): same script, completely different treatment.

Re-render from the motion-engine root:

```bash
node render.mjs finals/starty-mcp-v2/scene.html --seconds 38 --out finals/starty-mcp-v2/starty-mcp-v2.mp4
```

## Prompt (recreates this film from scratch)

> Make a 38 s, 1080p30 variation of the Starty MCP launch film in motion-engine. Keep v1's script (Introducing → MCP Server → Build anything → inside your agent → Claude builds AgentCut with Starty tool calls → users, paying users, email campaign → `npx starty-mcp --key YOUR_KEY`) but make the treatment completely different. First build a storyboard sheet of real key frames and get it approved.
>
> **Treatment:** dark key, hard cuts, giant kinetic type (Google Sans Flex, -0.045em) and macro close-ups of single components. The Starty horizon is used as the signature in a dark key: a lime glow rising out of black on dark beats, and the usual white version on light beats. Each shot drifts 3.5% so nothing freezes. Real UI only: the starty-web composer, Claude, and the Codex, Hermes and OpenClaw desktop apps. Ideas taken from MCP launch films (Mosaic's Motion MCP): a logo with a mono "MCP SERVER" tag, a setup card with agent tabs, and the install command as the CTA.
>
> 1. **0–1.6 s** "Introducing" in huge white type on black; the letters blur in from left to right.
> 2. **1.6–3.6** Lockup: the Starty mark springs in, the wordmark wipes, a lime-outlined mono "MCP SERVER" tag pops, and 4 agent tiles appear after "for".
> 3. **3.6–5.6** "Build an agentic video editor" types at 160 px; the newest letters glow lime fading to olive; lime caret.
> 4. **5.6–8.0** Slot machine: "Build" stays fixed while ideas roll through a vertical slot and lock on "an agentic video editor"; "anything." lands in lime.
> 5. **8.0–8.8** Pull back into the real Starty composer (zoom 3.4 → 2.1).
> 6. **8.8–9.5** Macro click, built to the user's reference frame (spec in LEARNINGS.md). The cursor glides in, Send squashes, and lime floods out from Send.
> 7. **9.5–10.8** Full-bleed lime "Build anything inside"; four agent tiles slam in.
> 8. **10.8–12.4** Setup card "Connect Starty to your agent": the cursor flips the tabs Claude → Codex → Hermes → OpenClaw, and step 2 updates with the agent's name.
> 9. **12.4–14.4** A 2×2 grid of the four desktop apps running the same prompt with the @Starty pill; lime brackets lock on Claude and the camera pushes in.
> 10. **14.4–16.0** Macro on Claude's composer: the prompt types, the @Starty pill pops, and the cursor clicks the orange send.
> 11. **16.0–20.0** The build as the hero: "Starty · Building · 28→34s", a lime progress bar, and 6 large rows going from todo to spinner to check about 0.58 s apart (human label plus MCP tool name). It ends on "Live".
> 12. **20.0–23.5** AgentCut rises on a 3D tilt; "AgentCut is live." with "live." in lime-to-olive gradient text; agentcut.starty.app.
> 13. **23.5–26.5 / 26.5–29.5 / 29.5–33.5** Each answer as a giant number. Claude bubble → tool row (spinner, then check) → count-up: 3,412 users; 486 paying (with a lime ratio bar); 2,926 emails sent (an email card flies in). Chips: User management, Payments, Email marketing.
> 14. **33.5–38.0** Back to black: the lockup rebuilds, the tiles line up after "for", and `$ npx starty-mcp --key YOUR_KEY` types in a terminal block with a lime caret.

## Decisions taken on this film
See `../../LEARNINGS.md` (macro-click spec, storyboard-first rule, and the MCP launch references in `Starty Motion Skill/references/mcp-launches/`).
