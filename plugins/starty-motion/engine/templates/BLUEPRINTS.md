# Starty film templates from the ADDX study

Seven blueprints built from the measured rules in `STUDY.md` (same folder). Each keeps the house rules from `LEARNINGS.md`: horizon stage, Google Sans Flex, lime #c9f04f accent (olive #4d5a1e key word on light), real product UI from the screen kit, full thinking sequence whenever Starty is shown at work, mark + wordmark lockup ending.
Existing shot types are in `code` (title prompt macro plan setup table count tabs app bento agent lockup, plus page support kinetic which exist in `film.js`). **NEW** marks a shot type or capability we don't have yet; each is specified in §8.

Rules every template obeys (from STUDY.md, with the number it comes from):
- First word on screen by 0.4 s; hook act ends by ~5 s; product name at ~20–25 % of the film (teasers excepted).
- One real transition every ~1.5 s (4.2 per 10 s); hard cuts ~1.7 per 10 s; the rest are moves of 0.2–0.5 s (type-specific durations).
- Slowest beat (one held idea, ~5–6 s) at ~38 % of the film; densest 3 s at ~60 %; gaps lengthen to 2.0–2.3 s in the last 20 %.
- No static hold in the body longer than 0.8 s; the end card holds ≥1.6 s.
- Lockup starts ~4.2 s before the end (teasers: up to 33 % of the film).
- Narration lines ~5 % of frame height font-size, on screen 1.2–2.0 s; hero words ~17 % font-size.
- Sound from frame 0. Music-only cuts snap to the beat / 8th grid; with VO, transitions snap to VO phrase ends. SFX on clicks and typing, not a whoosh on every cut.

---

## 1. 15 s social teaser (music only)

Purpose: a launch-day post that stops the scroll and shows one ask turning into a live app. Length 15 s, 16:9 (9:16 via template 7). Music 120 BPM (beat 0.5 s); every boundary below is on a beat.
Modelled on: Jk-EI-Mo47U (Spaces, 15 s: 4 hard cuts, all other transitions moves, CTA = 33 %), vKgdxHYb7Nk (Puntr hook: words fly in from depth, lime key word), rSpGd5on_d0 (triplet "More X / More Y / More Z" with polarity flips).

| t (s) | shot | on screen | camera | transition out | sound cue |
|---|---|---|---|---|---|
| 0.0–2.5 | **NEW `line`** (punchy) | "Your startup, live tonight." 4 words fly in from depth 0.15 s apart and lock to one baseline; key word olive; the Starty mark rises behind the last word (giant word behind object) | drift 3.5 %/4 s | **NEW `zoom`-through the mark** 0.4 s, lands on beat 5 | downbeat at 0.0, first word on it |
| 2.5–5.0 | `prompt` (home) | ask typed at 26 chars/s ("Launch a waitlist with Stripe"), cursor travels, press on Send at 4.4 s | push-in 1.6× → 2.5× onto composer | cut on click release, 5.0 s | typing ticks, click on press |
| 5.0–8.5 | `app` | built app arrives in the browser frame | **NEW tilt** 15° → 0° settle over 0.8 s, then drift | **NEW `slide`** up with motion blur, 0.5 s | 0.5 s riser into the reveal |
| 8.5–10.5 | **NEW `punch`** ×3 | "Payments." "Users." "Emails." 0.5 / 0.5 / 1.0 s, white ↔ #0b0b0b polarity flip per card, last one lime gradient on dark | scale 1.00 → 1.04 per card | **NEW `mask`** Starty-mark wipe 0.4 s | hard cut on each beat |
| 10.5–15.0 | `lockup` | mark springs, wordmark wipes, "starty.ai" typed in a pill; horizon 72 % | push 1.00 → 1.03 | final frame held 1.6 s | last downbeat at 10.5, music tail |

Needs: `line`, `punch`, transitions `zoom`-through-shape, `slide`, `mask`, camera tilt, beat snap. The plan is left out on purpose (the full thinking sequence needs ≥5 s); use template 2 when the plan must show.

## 2. 30 s feature launch

Purpose: one new feature, from the ask to the feature live, for X / LinkedIn and the changelog. Length 32 s. VO optional (if VO, boundaries go on phrase ends; else 115 BPM beat grid).
Modelled on: xYcfKIcKoSg (ClickUp Artifacts 33 s: type-then-shrink into the composer, 5× Send click, 0.9 s chapter cards ×3), a0yJlSE9oIg (Remint: macro Publish with DOF → "is ● Live", hook line called back at the end), 6rN-mTeMEl0 (one number as hero, ~4 s per idea).

| t (s) | shot | on screen | camera | transition out | sound cue |
|---|---|---|---|---|---|
| 0.0–3.0 | **NEW `line`** (deliberate) | "Getting paid shouldn't take a sprint." per word 0.45 s apart, key word "paid"; 5 % H | drift | blur dissolve 0.4 s | VO line 1 / music in at 0 |
| 3.0–6.4 | **NEW `type2ui`** → `prompt` | the ask typed giant (font 14 % H) beside the mark, then shrinks 0.5 s into the real home composer, cursor presses Send at 6.2 s | push 1.6× → Send 4× | cut on release | click |
| 6.4–7.5 | `macro` | approved macro click, lime floods out | — | flood | hit on the press |
| 7.5–14.5 | `plan` | full thinking sequence, then "Plan" with 4 steps ticking (slowest beat, 23–45 % of film) | chat close-up 1.6× with title bar, drift | **NEW `chapter`** | soft tick per step |
| 14.5–15.4 | **NEW `chapter`** | giant cropped Starty mark + "Revenue" (one word), 0.9 s | none | cut | on beat |
| 15.4–20.0 | `tabs` → `table` (payments) | pill slides to Revenue, payment rows land 0.35 s apart; one row lifts | **NEW `focus` lift**: row 1.15×, shadow, lime glow | **NEW `slide`** 0.5 s | row-land ticks |
| 20.0–23.5 | `count` | "$1,240 this week" counts up, label below | push 1.0 → 1.08 | **NEW `mask`** horizon wipe 0.5 s | riser on the count, hit on landing |
| 23.5–27.5 | **NEW `publish`** | Publish button at 4× with the rest blurred (DOF), press, then the line "Payments are ● Live." | push onto the button, rack focus | blur dissolve 0.4 s | click, then a soft chime |
| 27.5–32.0 | `lockup` + callback | "Getting paid now takes a sentence." above the lockup; CTA typed | push 1.00 → 1.03 | hold 1.6 s, 0.6 s fade | music resolves |

Needs: `line`, `type2ui` (morph), `chapter`, `focus` (lift), `publish`, lockup `callback`, transitions `slide`, `mask`.

## 3. 50 s product tour: the agent at work (with VO)

Purpose: the "what is Starty" film for the landing page: one founder message becomes a running company. Length 50 s, VO-led (ElevenLabs), music ducked.
Modelled on: 6VYRDunZxyk (Goosework: "Meet X" flank with tile stack, thinking state as a hero, task list ticking), a7jIKTE7H4s (Highlander: hook = a notification from a person; tilted UI rotateX 35–45° with oversized cursor; named cursors), h9SkN-0lOTI (Elyxir: typed hook in the product's own pill, progress bar morphs into a light beam), VFzmZBERFQ4 (thinking pill over a blurred UI collage).

| t (s) | shot | on screen | camera | transition out | sound cue |
|---|---|---|---|---|---|
| 0.0–3.5 | **NEW `notify`** | macOS toast from a co-founder: "We need payments live before Friday's demo." drops in at 0.3 s | drift | **NEW `morph`**: toast text becomes the ask in the composer | VO starts at 0.3 s |
| 3.5–7.0 | **NEW `punch`** | "One founder." / "Six jobs." 2 cards; then the section icons fan out | scale 1.00 → 1.04 | flash invert 0.2 s | VO |
| 7.0–10.5 | **NEW `flank`** | "Meet [mark + 5 section tiles fanned] Starty": words push apart 0.4 s, tiles spring up 0.12 s apart (name at 14–21 %) | drift | **NEW `scale`** down into the composer | VO "Meet Starty" |
| 10.5–14.0 | `prompt` (workspace) | ask typed, press Send | push to Send 2.5× | cut on release | click |
| 14.0–21.0 | `plan` | full thinking sequence + 5 steps (slowest beat at ~30–40 %) | 1.6× chat crop | **NEW `chapter`** | ticks |
| 21.0–25.0 | `setup` | launch bar fills, setup rows flip to done | drift | **NEW `slide`** 0.5 s | |
| 25.0–29.0 | **NEW `crew`** | workspace tilted 20° (rotateX), named cursor pills Builder / Marketer / Analytics / Growth each do one action | **NEW tilt + follow** the active cursor | whip 0.3 s | short click per cursor action |
| 29.0–32.5 | `page` (emails) | real Emails page, rows land live | push 1.0 → 1.1 | **NEW `slide`** | |
| 32.5–35.5 | `support` | Starty drafts a reply, founder presses Send | push onto Send 2.5× | cut on release | click |
| 35.5–39.0 | **NEW `chain`** | stat chips count up one after another and scroll left: 38 sign-ups → 12 paying → $1,240 | pan left with the chain | **NEW `mask`** horizon wipe | ticks under each count |
| 39.0–42.0 | `app` | built app arrives | tilt 15° → 0° | blur dissolve 0.4 s | riser |
| 42.0–45.5 | `count` | "$1,240 in the first week" | push | **NEW `mask`** Starty mark wipe | hit on landing |
| 45.5–50.0 | `lockup` | lockup + CTA "Start free at starty.ai" | push 1.00 → 1.03 | hold 1.6 s, 0.8 s fade | music resolves under the last VO word |

Needs: `notify`, `punch`, `flank`, `crew`, `chain`, `chapter`, transitions `morph`, `scale`, `slide`, `mask`, flash; camera tilt + follow.

## 4. Integration / works-with (~34 s)

Purpose: Starty inside other agents (Claude, Codex, ChatGPT, Cursor, OpenClaw, Hermes) via MCP. Length 34 s. Music-only or light VO.
Modelled on: 6VYRDunZxyk 4–24 s (macOS dock as a channel picker: the cursor clicks an app icon, hard cut into that app typing the same ask, ~5 s per app), GvBfjaegnxc (node graph built by panning along connectors; ChatGPT's real UI typing the connect prompt; URL typed into a pill), 8GAEQc74j6w (icons travel along a dashed connector), xYcfKIcKoSg 17–28 s (integrations section), our approved `starty-mcp` final (hub network, deck move).

| t (s) | shot | on screen | camera | transition out | sound cue |
|---|---|---|---|---|---|
| 0.0–3.0 | **NEW `line`** | "Starty works where you already work." key word "already" | drift | **NEW `zoom`**-through the Starty mark | music in at 0 |
| 3.0–8.0 | **NEW `graph`** | Starty mark hub; agent logos (from `kits/starty/ai-brands/`) pop on a ring 0.15 s apart; dashed connectors draw in 0.4 s each into the mark; lime pulses travel inward | pan along one connector to the Claude node, 0.6 s per hop | **NEW `zoom`**-through the Claude node | soft tick per node |
| 8.0–9.5 | **NEW `dock`** | macOS dock with the agent apps, cursor clicks Claude | push 1.0 → 1.3 onto the dock | cut on click release | click |
| 9.5–15.0 | `agent` (Claude) | "@Starty build a waitlist with Stripe", tool rows run | 1.6× chat crop | cut back to the dock | tool ticks |
| 15.0–16.0 | **NEW `dock`** | cursor clicks Codex | — | cut on click release | click |
| 16.0–21.0 | `agent` (Codex desktop) | same ask with the inline @Starty pill, tools tick | 1.6× | **NEW `deck`** | tool ticks |
| 21.0–24.0 | **NEW `deck`** | the agent apps stack (each previous one −13 %, darkened, 0.87 s apart) then collapse into their tiles | pull out | **NEW `scale`** down into the app frame | |
| 24.0–28.0 | `app` | the app that was built, live | tilt 15° → 0° | blur dissolve 0.4 s | riser |
| 28.0–34.0 | `lockup` (command) | lockup, then the terminal CTA types `npx starty-mcp --key YOUR_KEY` (6 s: the command needs reading time) | push 1.00 → 1.03 | hold 1.6 s, 0.8 s fade | music tail |

Needs: `graph`, `dock`, `deck` (exists as a hand-built move in the starty-mcp final; promote it to a shot), transitions `zoom`-through-shape and `scale`.

## 5. Stats / results recap (~25 s)

Purpose: monthly or launch-week numbers ("what founders shipped with Starty"), investor-update style. Length 25 s. Music only, beat-snapped.
Modelled on: Qa8XphNPRcI 38–40 s (funnel of stat chips counting up in a chain and scrolling left), 9Dgdb9WfPl4 24.8–28 s (dial counts up while the label sits right), GvBfjaegnxc 33–35 s (count-up that lands on a round milestone, 3,999,999 → 4,000,000), CArb2l0VocQ 70–75 s (world map filling with the accent country by country, then a 3-item checklist), kTtp7sdEESI 39–43 s (a real post dimmed to 50 % with the stat over it).

| t (s) | shot | on screen | camera | transition out | sound cue |
|---|---|---|---|---|---|
| 0.0–2.5 | **NEW `line`** with inline chip | "Founders shipped [1,240] startups in November." The chip slot-rolls up | drift | **NEW `morph`**: the chip grows into the first card | downbeat at 0 |
| 2.5–8.0 | **NEW `chain`** | 4 chips count up one after another, 1.2 s each, scrolling left: startups → users → payments → emails sent | pan left at chain speed | **NEW `mask`** horizon wipe | tick per count, hit on each landing |
| 8.0–12.0 | **NEW `map`** (optional) | dotted globe or flat map; countries fill lime one by one (20 fills in 2.5 s), the count of countries on the right | slow orbit 6° | blur dissolve 0.4 s | shimmer |
| 12.0–16.5 | `count` milestone | 99,998 → 100,000 users, last digits slot-roll, lands on the beat | push 1.0 → 1.12 | flash invert 0.2 s | big hit on landing |
| 16.5–20.5 | **NEW `proof`** | a real founder post / review dimmed to 50 %, stat overlay in two tiers | drift | **NEW `slide`** | |
| 20.5–25.0 | `lockup` | lockup + "See what you'd ship: starty.ai" | push | hold 1.6 s | resolve |

Needs: `chain`, `map`, `proof`, inline value chip in `line`, `morph`, `mask`, flash.

## 6. 60 s brand film / manifesto

Purpose: the "Introducing Starty" film (in the backlog). Big idea, polarity flip on the turn, bookend ending. Length 60 s. VO (house voice) + music.
Modelled on: h9SkN-0lOTI (Elyxir 88 s, craft 5: hook typed in the product pill, green bottom glow, stutter cuts on a music hit, URL over the glow), CArb2l0VocQ (Loud: slowest beat is the pivot "UNTIL / NOW" ~5 s; bookend reprise), uVUHGPP05Go (Cole: polarity-invert hard cuts on every beat, giant cropped wordmark pan into the URL), N-WftcsNjPA (pattern-interrupt line at ~3 % type, word-flank composition).

| t (s) | shot | on screen | camera | transition out | sound cue |
|---|---|---|---|---|---|
| 0.0–3.0 | `prompt` (dark, **NEW `line`** inside the pill) | "Everyone has an idea for a startup." typed in the real composer pill on the dark horizon | pill tilts back 20° at 2.6 s | cut | VO + pad from 0 |
| 3.0–8.0 | **NEW `punch`** ×6 | "Code." "Payments." "Emails." "Support." "Users." "Growth." 0.5 s each, white ↔ black flips; one 2-frame stutter on the last hit | none (cards scale 1.04) | flash 0.2 s | hard cut on every beat |
| 8.0–13.0 | **NEW `line`** pivot (slowest beat starts) | "Most ideas die in setup." … "Until now." held; the horizon rises to fill the frame (dark → light flip) | very slow push 1.0 → 1.05 | **NEW `mask`** horizon wipe 0.5 s | music drops out, then returns on "now" |
| 13.0–17.0 | **NEW `flank`** | "Meet [mark] Starty" (name at 22 %) | drift | **NEW `scale`** into the composer | VO "Meet Starty" |
| 17.0–19.5 | `prompt` | the ask, press Send | push to Send 2.5× | cut on release | click |
| 19.5–27.0 | `plan` | full thinking + plan, held (slowest beat at ~38 %) | 1.6×, drift | **NEW `chapter`** | ticks |
| 27.0–36.0 | **NEW `chapter`** ×3 + `tabs`/`table`/`page`/`count` | densest stretch at 45–60 %: Revenue rows, Users rows, Emails page, each behind a 0.9 s chapter card; hard cuts on beats | push-ins 1.0 → 1.15 | cut on beat | cuts on beat |
| 36.0–41.5 | **NEW `crew`** | named agents (Builder, Marketer, Analytics, Growth) working across the tilted workspace | tilt 20° + follow | whip 0.3 s | |
| 41.5–48.5 | `app` → **NEW `publish`** | the app arrives; Publish pressed; "Your startup is ● Live." | tilt settle, push to Publish 4× | blur dissolve 0.4 s | click, chime |
| 48.5–54.5 | **NEW `line`** callback | "Everyone has an idea." then "Now they have a startup." (~2.5 s each; bookend of 0.0 s) | drift | **NEW `mask`** Starty mark wipe | VO |
| 54.5–60.0 | `lockup` | giant cropped wordmark pans 1.2 s and resolves into the lockup + "starty.ai" | pan then hold | hold 2.0 s, 1.0 s fade | music resolves |

Needs: `line` (inside the pill and as callback), `punch` with stutter, `flank`, `chapter`, `crew`, `publish`, transitions `mask` (horizon, mark), `scale`, flash; lockup variant with a cropped wordmark pan.

## 7. 9:16 hook-first vertical (~25 s)

Purpose: Reels / Shorts / TikTok / LinkedIn mobile. Length 25 s. Music only or VO with burned captions. Text stays in the middle third, outside the top and bottom 220 px.
Modelled on: kTtp7sdEESI (the only native vertical ADDX film: hook calls out the viewer's segment with a dashed selection box around it, iris wipe, horizontal marquee sentence, two-tier caption small lead-in ~2 % H over a bold key word 5–9 % H, ends on a proof stat), rSpGd5on_d0 (a 9:16 film inside an iPhone mockup on 16:9 white, so one asset serves both formats), vKgdxHYb7Nk (punchy depth fly-in hook).

| t (s) | shot | on screen | camera | transition out | sound cue |
|---|---|---|---|---|---|
| 0.0–3.2 | **NEW `line`** (two-tier, vertical) | lead-in "If you're a" (2 % H) over "solo founder" (8 % H, olive) with a dashed selection box drawing around it, then "this is for you." | drift | **NEW `mask`** iris/mark wipe 0.4 s | first word on the downbeat |
| 3.2–6.5 | `prompt` | composer at ~90 % width, ask typed, press Send | push to Send 2.2× | cut on release | click |
| 6.5–12.0 | `plan` | full thinking sequence, 3 steps | chat crop at 90 % width | **NEW `slide`** 0.5 s | ticks |
| 12.0–15.0 | **NEW `marquee`** | "Payments · Users · Emails · Support" travels right-to-left across the frame; each key word lands centred in olive | none | cut on beat | beat |
| 15.0–18.5 | `tabs` → `table` | section pill in close crop following the pill, rows land | follow the pill | **NEW `slide`** | |
| 18.5–21.0 | **NEW `proof`** | real result screen dimmed to 50 % + two-tier stat "$1,240 / first week" | drift | blur dissolve 0.4 s | hit |
| 21.0–25.0 | `lockup` | lockup in the middle third, URL pill | push 1.00 → 1.03 | hold 1.6 s, loopable | resolve |

Needs: `line` two-tier layout + selection box, `marquee`, `proof`, `slide`, `mask`; output option **NEW `phoneframe`**: render the 9:16 film inside an iPhone frame at 78 % of H on the 16:9 horizon stage.

---

## 8. New shot types and capabilities (specs)

Sizes are at 1080p (multiply by `u`); times in seconds.

### Shot types

| name | params | motion (implementable) | ADDX source |
|---|---|---|---|
| `line` | `text`, `key`, `reveal: word\|type\|letter`, `pace: punch\|calm`, `size` (default 5 % H ≈ 54 px), `chips: [{word, value, to}]`, `tiers: [lead, key]` (vertical), `box: true` (selection box on key), `behind: mark\|none` | word: each word rises 16 px, un-blurs 12 → 0 px over 0.3 s, onsets 0.15 s apart (punch) or 0.45 s (calm); type: 26 chars/s with caret; hold after reveal `clamp(1.2, 1.45 + 0.012·chars, 2.0)`; chips are the mention-pill spec carrying a value that slot-rolls to `to`; selection box draws 0.3 s (blue 1.5 px + 4 handles) and a cursor lands on it | vKgdxHYb7Nk, Ljr-lhLyuC0, N-WftcsNjPA, ToU1-oSlsHw, Qa8XphNPRcI, kTtp7sdEESI |
| `punch` | `words[]` (1–2 words each), `beat` (0.3–0.7), `flip: true`, `stutter: n` | each card hard-cuts on a beat; with `flip` the background alternates #fff / #0b0b0b and the type inverts; scale 1.00 → 1.04 per card; `stutter` alternates the last two cards every 2 frames n times; key word lime gradient only on dark | a0yJlSE9oIg 7.4–11.4, uVUHGPP05Go 21–26, VFzmZBERFQ4 38–50, h9SkN-0lOTI 41.4 |
| `flank` | `left`, `right`, `object: mark\|tiles\|part`, `tiles: [section…]` | words start together centred, push apart 0.4 s (ease.out) to leave the object's width + 6 % W; object springs up from 0.6 scale (k=260); tiles fan ±12° and spring 0.12 s apart | 6VYRDunZxyk 0–3.8, N-WftcsNjPA 13.7–31 |
| `focus` | `part` (kit selector), `zoom` 2.5–5, `dof` px (default 14), `lift: true`, `caption`, `side: left\|top`, `press: true` | camera pushes to the part over 0.7 s; every other layer blurs to `dof`; `lift` raises the part 1.15× with a 0 24 48 rgba(0,0,0,.18) shadow and a lime glow ring; caption at 5 % H in the left third or above; optional press with the house cursor | 8GAEQc74j6w 20 s (toggle 8×), 9Dgdb9WfPl4 16.7 s, Qa8XphNPRcI 27 s, VFzmZBERFQ4 15–18 s |
| `type2ui` | `text`, then `prompt` params | the ask is typed at 14 % H beside the mark; at the end it scales and translates (FLIP, 0.5 s, cubic-bezier(.2,0,0,1)) into the real composer's text box, where the kit takes over | xYcfKIcKoSg 1.3–2.9 |
| `publish` | `label` (default "Publish"), `line` ("Your app is ● Live.") | `focus` on the real Publish button at 4× with DOF 16 px, press, the line appears with a live dot pulsing 1.2 s period | a0yJlSE9oIg 16–19 |
| `notify` | `from`, `avatar`, `text`, `style: mac\|ios` | toast drops 40 px + fades in 0.35 s (spring), holds, then its text morphs into the next shot's composer (`in: morph`) | a7jIKTE7H4s 0.3 |
| `chapter` | `word`, `section` | 0.9 s card: Starty mark cropped by the frame at ~180 % of H on one side, one word at 17 % H; horizon 34 %; use ≤3 per film before sections | xYcfKIcKoSg 18–25 |
| `chain` | `items: [{label, value, prefix, suffix}]`, `each` (1.2) | chips at 2× in a row; each counts up over 0.8 s then the row scrolls left by one chip (0.4 s ease.inOut); last chip may hand off to `count` | Qa8XphNPRcI 38–40 |
| `crew` | `agents: [{name, color, action, target}]`, `tilt` (20) | workspace page tilted rotateX `tilt`° (perspective 1600 px, far edge blurred 6 px); each named cursor pill enters, travels 0.6 s, performs its action (click, type, drag) 0.8 s apart; camera follows the active one | VFzmZBERFQ4 43–48, xYcfKIcKoSg 25–28, a7jIKTE7H4s 7.9 |
| `graph` | `nodes[]` (brand ids), `hub: starty`, `hops[]` | nodes pop on a ring 0.15 s apart; dashed connectors (2 px, dash 6/6) draw in 0.4 s; lime pulses run node → hub at 600 px/s; camera pans along `hops` 0.6 s each | GvBfjaegnxc 55–63, 8GAEQc74j6w 26 |
| `dock` | `apps[]`, `click` | macOS dock (real icons) on the horizon; cursor travels to the icon (0.6 s), icon bounces, press; the next shot starts on the release | 6VYRDunZxyk 4–24 |
| `deck` | `apps[]` | each app opens large from its tile; the previous steps back (scale −13 %, darkened, offset sideways), 0.87 s apart; then all collapse into the tiles | LEARNINGS §3 (approved starty-mcp move) |
| `proof` | `image` (real screenshot), `lead`, `stat` | screenshot full-bleed, dimmed to 50 %, 4 px blur; two-tier stat over it (lead 2 % H, stat 8 % H), stat counts up | kTtp7sdEESI 39–43 |
| `map` | `countries[]`, `label` | dotted globe (reuse the intro globe, 4200 points) or flat map; countries fill lime one by one in 2.5 s; count on the right | CArb2l0VocQ 70–75 |
| `marquee` | `words[]`, `key` | sentence travels right → left across the vertical frame at ~0.6 W/s; each key word decelerates and lands centred in olive | kTtp7sdEESI 12–13.9 |

### Transitions (`in:`), with measured durations

| name | duration | motion | ADDX share / films |
|---|---|---|---|
| `slide` | 0.5 | outgoing and incoming move together by 100 % (default up); directional blur peaks mid-move at 36 px | 10.1 %, 19 films |
| `morph` | 0.5 | shared element: elements with the same `data-morph` id in both shots FLIP position, size and radius (cubic-bezier(.2,0,0,1)); everything else crossfades 0.2 s | 5.5 %, 15 films |
| `zoom` (through a shape) | 0.4 | extend the current `zoom` so the camera flies into a named element (mark, phone screen, node, orb) that becomes the next background | 4.9 %, 17 films |
| `mask` | 0.4 | clip-path grows from an element: `shape: mark` (Starty steps mark SVG), `circle`, or `horizon` (the horizon's height animates 22 % → 120 % and the next shot appears behind as it recedes, 0.5 s) | 4.4 %, 14 films |
| `scale` | 0.5 | the outgoing shot shrinks into a slot (card / composer) of the incoming layout | 2.9 %, 13 films |
| `sweep` | 0.4 | a 6 %-W bright bar (lime on dark, white on light) crosses the frame; the next state is revealed behind it | 2.0 %, 7 films |
| `flash` | 0.2 | 2–6 frame polarity invert or white flash on a downbeat | 1.8 %, 6 films |
| existing `blur` / `whip` / `zoom` / `match` / `flood` | blur 0.4, whip 0.3, others 0.4–0.5 | replace the single 0.35 s constant (`TR` in `film.js`) with per-type durations | |

### Camera and timing capabilities

| capability | spec | why |
|---|---|---|
| `tilt` | per-shot `tilt: {x: 10–25, y: 0–10}` with perspective 1600 px, far-edge depth blur 6 px, optional settle to 0° over 0.8 s | median 15°, p75 25° across 36 samples |
| `follow` cursor | camera targets the cursor position with 0.25 s lag | a7jIKTE7H4s, VFzmZBERFQ4 |
| `dof` | blur every layer but the focus part (8–16 px) | a0yJlSE9oIg, VFzmZBERFQ4 |
| Beat snap in `compile` | `audio.bpm`, `audio.offset`; with no VO, round every shot boundary to the nearest 8th note; keep the lockup start on a downbeat; with VO, boundaries go at VO phrase ends + 0.1 s | music-only films: 41 % of cuts on the beat vs 22 % chance; VO films: at chance |
| Pacing lint | warn when the median gap between transitions exceeds 2.0 s in the body, any body hold exceeds 0.8 s, first text is later than 0.4 s, or the lockup starts more than 5.5 s before the end | STUDY §1 |
| Text timing | `title`/`line` hold = `clamp(1.2, 1.45 + 0.012·chars, 2.0)` when there is no VO | STUDY §5 (n=213) |
| Caption size | narration / captions at ~5 % of H font-size (54 px at 1080p; 64–70 px in 9:16) | STUDY §5 |
| SFX cue sheet | clicks on every `pressAt`, typing ticks while typing, row-land ticks, a riser only into reveals; no default whoosh on cuts | HF swell before cuts is at chance |
| `phoneframe` output | render the 9:16 scene inside an iPhone mockup at 78 % of H on the 16:9 horizon stage | rSpGd5on_d0, gnFQJkpM-eo |
