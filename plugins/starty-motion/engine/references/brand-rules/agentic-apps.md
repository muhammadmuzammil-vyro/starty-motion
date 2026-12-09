# Agentic apps Starty builds in films

Pick one per film; keep the same app across a series. Every one has: an agent chat panel inside the app, a generate step with progress, a result in a rich main surface, and an agent edit of that result.

| App | Main surface | Generate beat | Edit beat |
| --- | --- | --- | --- |
| **Cutline** (default) — agentic video editor | Preview + multi-track timeline (Text, Captions, Image, Video, Audio lanes, 2 s ruler) | "A weathered white spacecraft over a blue planet rim" → clip renders with progress ring, drops onto the Video lane | "Add captions and a title, trim to 15 s" → caption blocks and a title block appear on their lanes, playhead runs |
| Pitchwise — agentic deck builder | Slide canvas + thumbnails | Prompt → 8 slides stream in | "Make slide 3 a chart" |
| Inboxly — support agent desk | Ticket list + reply | Agent drafts replies | Owner approves, agent learns |
| Tablekeep — restaurant ops agent | Menu + bookings board | Generates menu photos | Agent reschedules a booking |

Look of Cutline (2026-12-05, from the user's references; replaces the earlier dark mock):
- **Cardboard AI look** (cardboard.ai, measured): pure black `#000`, cards and chips `#212121`, text `#D9D9D9`, headings white light serif (Cardboard uses Denton 300; we use a free serif such as Instrument Serif or New York 300), UI sans (Cardboard uses Delight; we use Geist/Inter), 12 px radius everywhere, primary button white with black text, glass prompt box `#141414` with 0.5 px `#262626` border and a deep layered shadow, preset chips row under it, tilted floating video cards around the home hero, soft blue glow behind the prompt. Home headline style: "Make any video you can think of".
- **Invideo timeline density** (user screenshot): agent chat column left with step lines ("Reading screenplay structure…", "Worked briefly"), named live cursors ("You", "Agent 2", "Ethan"), top mode tabs (Edit · Audio · Color · Preview · Structure), Share + Export top right, media bin grid of real thumbnails with search, multi-track timeline V1–V4 / A1–A3 with lock/eye per track, many small framed clip thumbnails, teal dialogue waveform, purple SFX blocks, olive music waveform, blue playhead with timecode `00:00:03:22`.
- Media is always real-looking stills (generated or stock), never gradients.
- Cutline keeps its own name and mark (two rounded bars). Never Cardboard's or Invideo's name, logo or ring mark.
