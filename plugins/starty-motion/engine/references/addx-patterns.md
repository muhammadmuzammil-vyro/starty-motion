# What 117 ADDX films teach (captured 2026-12-05)

> **Superseded for pacing, sizes and sound by `addx-study.md` (2026-12-10, 27 films, 547 transitions checked by eye).** The cut counts below come from `breakdown.sh`, which the study found unreliable (median error 4 cuts per film). Keep this file for the qualitative patterns only.

Source: `library/index.md` (96 16:9 films, 21 vertical Shorts; Shorts are phone recordings of a laptop and only count for pacing of vertical posts). Numbers from `tools/breakdown.sh` (scene cuts at scdet 8). Re-run `library` stats when films are added and update this file.

## Measured pacing (16:9, n=96)

| Metric | p25 | median | p75 |
| --- | --- | --- | --- |
| Length | 54 s | 68 s | 104 s |
| Hard cuts per 10 s | 0.8 | 2.0 | 3.1 |
| Median shot | 1.8 s | 2.6 s | 7.8 s |
| First shot (the hook) | | 4.0 s | |

Long median shots in the p75 group are not slow: the camera never stops; cuts are replaced by continuous pushes, morphs and match moves. Fast teasers (Cole AGI, 9.8 cuts/10 s) are the exception, not the rule.

**Rules for Starty films:** aim for ~2 hard cuts per 10 s *plus* continuous camera motion inside each shot; nothing on screen holds still for more than ~2.5 s unless a sentence is being read; the hook is one line in the first 4 s.

## The 12 patterns that recur in the most-watched films

1. **One-line hook on an empty canvas.** Plain sentence, words land one at a time, small (~3–4 % frame height), centred: "Everyone has the best AI model these days." / "Sorry to interrupt your video." (Elyxir h9SkN-0lOTI, Oblist N-WftcsNjPA)
2. **"Meet X" with the product icon inline.** The icon/app tile sits between words of the title, sometimes a fanned stack of tiles. (Goosework 6VYRDunZxyk, Sends Ljr-lhLyuC0)
3. **Isolate one component, huge.** Not the whole app: a prompt pill, a Send button, a model picker, a card, at 3–5× scale on a blank or softly lit canvas. Whole screens only appear small, as context, with callout chips overlapping them.
4. **Type into a prompt, then a real click.** Cursor arrow visible, travels to Send/Compose, button shows press state; the next beat starts on release. (Elyxir, ClickUp, Goosework)
5. **"Thinking" state as a hero.** A pill with the brand mark and a shimmering "Thinking"/"Goosing …" label, then a task checklist ticking. Directly maps to Starty's build-up mark + shimmer + plan.
6. **Agent output lands as a list of done tasks**, then cut to the real result screen.
7. **Chips row / options fan** for capabilities (Ask a question · Generate an image · Analyze a document; SEPA · Swift · UK Local), often connected by thin lines into a graph.
8. **Word-flank composition.** Two words left and right of a centred object ("see [chair] what"). Good for the product tile or a single UI card.
9. **Giant cropped word** with the logo inside a letter or the word cut by frame edges ("Agen…", "know" with logo in the O).
10. **Cursors with names** (multiplayer pills: "Jason", "Lucia") moving over the UI to show collaboration/agents at work.
11. **Bento recap** near the end: 4–6 cards of features in a grid, then collapse to the logo.
12. **Ending = logo lockup, then URL, 2–4 s**, often on the brand colour field or a soft glow.

## Look

- Canvas: ~60 % light (white / off-white), ~40 % dark with one glow colour. One accent per film, used as glow or fill, never both a glow and a second accent.
- Type: one sans, mostly regular/medium weight, small body sizes for narration lines, huge sizes only for single words.
- Depth: soft drop shadows under floating cards, slight 3D tilt on hero screens, background blur of the full UI behind an isolated component.

## How Starty maps onto them

| ADDX pattern | Starty equivalent (from the product) |
| --- | --- |
| Hook line | landing `problem-section` copy |
| Meet X + icon | "Meet Starty" + lime build-up mark between words |
| Thinking hero | start row: mark builds + "Getting to work" shimmer |
| Task checklist | Builder's plan "3 of 3" with lime ticks |
| Isolated component | composer pill, Publish button, tab pill, payment row, toast |
| Chips graph | section tabs with icons (Build, Users, Revenue, Emails, Support, Analytics) |
| Named cursors | agent names: Builder, Marketer, Analytics, Growth |
| Bento recap | one card per section with its real figure |
| Ending | build-up mark + wordmark + locked headline |
