> **Superseded where it disagrees with `LEARNINGS.md`** (plugin root), which is the rulebook. Kept for product tokens and history. Rejected here and replaced there: the aurora / sky glow, the dotted floor, the #FAFBF5 stage, the blurred-workspace backdrop. The stage is the Starty horizon on white.

# Generic learnings (hard rules for every Starty film)

Each row came from a user review. Script-specific notes go to `rejections.md` instead.

| # | Date | Learned | Now enforced in |
| --- | --- | --- | --- |
| 1 | 2026-12-04 | Section tabs must show their Lucide icons; a tab row of bare labels reads as a wireframe. | SKILL §3d, QA |
| 2 | 2026-12-04 | The app Starty builds must be an agentic AI app with a rich UI (default: agentic video editor), never a generic/static app. | SKILL §3b |
| 3 | 2026-12-04 | A click must visibly land on its target: cursor stops on the centre, hover then press, result after release. | SKILL §3c, QA |
| 4 | 2026-12-04 | No render without an approved moodboard. | SKILL §3 step 2b |
| 5 | 2026-12-04 | Study real launch films (ADDX library) before inventing pacing; pull numbers from `library/index.md`. | SKILL §3 step 1 |
| 6 | 2026-12-05 | A bento recap is never uniform text tiles: mixed sizes, one hero tile (the built app), each tile shows a tiny piece of real UI (chart, avatars, chat, email) under its section icon. | SKILL §3e |
| 7 | 2026-12-05 | The built app must look like a premium real product: model its UI on a named best-in-class reference in its category (video editor → Cardboard's look + Invideo's timeline density), never a generic dark mock. | agentic-apps.md, SKILL §3b |
| 8 | 2026-12-05 | Media inside a built app (clip thumbnails, previews, media bin) is real-looking imagery (generated stills or footage), never CSS gradients. | agentic-apps.md, QA |
| 9 | 2026-12-05 | No frame sits on plain white. Type frames get the aurora (lime + sky glow, dotted floor); isolated components sit over the real workspace blurred behind them, lightened toward the centre, with the aurora on top; every card on a backdrop is opaque. | look.md, QA |
| 10 | 2026-12-05 | One signature background for the whole film, like Lovable, Replit and Base44: the Starty stage (#FAFBF5 with a lime glow rising from the bottom centre, a faint lime glow top left, 22 px dot floor). No blue/sky, no blurred workspace. Apps appear as floating windows (22 px radius, soft green-tinted shadow) on the stage. Replaces #9. | look.md, QA |
| 11 | 2026-12-05 | Starty's own storyboard (`storyboards/starty-storyboard-1`) is the house reference and outranks ADDX patterns: lime↔dark-olive gradient bands as backdrop and transitions, headline-size blur-in type with lime gradient on key words, prompt typed at headline size before the composer, macro click on send, Setup toggles cascading to "Ready to launch". Refines #10. | look.md, SKILL §1 |
| 12 | 2026-12-05 | Match the storyboard frame exactly when one exists for a beat: same band positions, type colour on dark bands is white, composer is Starty's real one (lime halo, Capabilities chip with the layers icon, black send with lime arrow). A cursor never covers the label it clicks. | look.md, QA |
| 13 | 2026-12-05 | Progress ticks, bars and toggles use Starty lime (#C9F04F, measured #C8E858 in the storyboard) with an ink check; never a generic bright green (#7cd63b). Step cards use the storyboard s17 stack: Starty header with status and timer, step title with 'n of m', lime bar, ticks. | look.md, QA |
| 14 | 2026-12-05 | The send click is the user's macro: composer corner filling the frame, thick pale-lime halo, gradient falling to black below it, 450 px mic and send circles with grey rings, lime arrow, big black cursor with white outline whose tip sits on the send's lower-right edge; then send becomes a dark arrow orb on a diagonal wipe (olive bottom-left → lime → white top-right). | storyboards/starty-storyboard-1, look.md |
| 15 | 2026-12-06 | The moodboard fixes the LOOK, never the edit. Never turn moodboard frames 1:1 into scenes (v2/v3 became a slideshow and lost to v1). A film is continuous choreography inside the product: one workspace that changes in place (typing, the build running, the app sliding in, tabs moving with data landing, toggles flipping), with match moves between beats. Title cards are rare punctuation (hook, one mid-film statement, ending), max ~20 % of runtime. | SKILL §3 step 4, §4 |
