# Starty MCP: final film (v1, 2026-12-09)

`starty-mcp.mp4`: 39.8 s, 1920×1080, 30 fps, H.264, silent (VO and music are in the backlog). `sheet.png` is the contact sheet, one frame every 2 s. `scene.html` + `assets/` are the animation files. `SHOTLIST.md` is the shot breakdown of the reference film it was rebuilt from (`~/Downloads/starty-mcp-final.mp4`).

Re-render from the motion-engine root:

```bash
node render.mjs finals/starty-mcp/scene.html --seconds 39.8 --out finals/starty-mcp/starty-mcp.mp4
```

## Prompt (recreates this film from scratch)

> Make a 40 s, 1080p30 launch film for the **Starty MCP Server** in motion-engine. Use one continuous take with a camera and no hard cuts. Follow `LEARNINGS.md`: the Starty horizon stage (white with a lime glow rising from dark olive at the bottom), Google Sans Flex with Starty tracking, lime corner brackets on the focused object, and an ink cursor with real clicks. Use real UI only: the Starty composer from starty-web, Claude's desktop UI, and the desktop apps of Codex, Hermes Agent and OpenClaw from `kits/starty/ai-brands/*/reference`. Use official logos from `kits/starty/ai-brands`.
>
> 1. **0–2.9 s Hook.** "Introducing [Starty mark] starty <> [Claude Code, Codex, Hermes, OpenClaw icons]". A dense dotted Fibonacci globe builds behind it. The agent icons sit in bracketed nodes, each wired by a curve into the Starty mark at the top (a hub), with lime pulses travelling into Starty. A lime "MCP" block wipes in, then "Server" types on.
> 2. **2.9–8.6 s Build anything.** The camera pans down to "Build / [Starty composer] / anything". The composer types "an agentic …" and cycles: interior designer, video editor, and so on. The cursor clicks Send, which presses and turns lime.
> 3. **8.6–13.3 s Build anything inside.** A dock of 4 agent tiles rises. Codex, Hermes and OpenClaw each open large as their desktop app from their tile (a deck: the previous app steps back and darkens). Each shows the prompt "Build me an agentic video editor, like CapCut, using @Starty" and the Starty tool calls. Then they collapse back into the tiles.
> 4. **13.3–17 s Claude.** The cursor clicks the Claude tile and the Claude window grows ("Good evening"). The same prompt types in, with an inline **@Starty mention pill**, not a "connected" chip. Click Send.
> 5. **17–21.2 s Generation.** Shown at about 1.6x zoom with the title bar in frame. "I'll build it with Starty." Then starty · create_app, add_ai_video, add_ai_images, add_ai_captions, add_billing and deploy each go from spinner to lime check, about 0.65 s apart. Then the artifact card "AgentCut · App · built with Starty".
> 6. **21.2–24.4 s Live app.** The built app panel slides in: "AgentCut · built with Starty", "Powered by [mark] starty" in Starty type, "What are we making today?".
> 7. **24.4–36.6 s Run the business from chat.** The camera pulls to a medium shot. "How many users do I have?" → get_users → 3,412 (chip "User management"). "How many of them are paying users?" → get_subscriptions → 486 (chip "Payments"). "Roll out emails to all free users and give them a 50% discount on our AI features." → send_campaign counts to 2,926 (chip "Email marketing"). The chips are linked by lines.
> 8. **36.6–39.8 s End card.** Starty mark and wordmark, "MCP Server" typed, "for" plus the 4 icons, and a terminal block "$ npx starty-mcp --key YOUR_KEY" with a lime caret.
>
> Every shot has a 2.5% linear camera drift (freezedetect must report 0). Check pills and other small details at 2x before the final render.

## Decisions taken on this film
See `../../LEARNINGS.md`. Every 2026-12-09 entry there came from this film: horizon stage, mention pills, desktop agent apps with the deck move, hub wiring, dense globe, 1.6x chat zoom, slower generation, AgentCut naming, and Starty type for "Powered by".
