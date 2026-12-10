# ADDX craft study: what makes the films work, in numbers

Study of 29 ADDX films (27 counted; 2 were phone recordings of a laptop and are excluded from the statistics). Written 2026-12-10 for Starty film templates. Every number comes from measurement on this machine; estimates are marked "est.".
Evidence frames and per-film notes stayed on the study machine; this file is the text record. The videos are never uploaded.

## 0. Method and data quality

| step | how |
|---|---|
| Sample | 29 films picked across the archive: 25 16:9 films of 15–92 s (teasers, feature launches, tours, brand films; light and dark; with and without VO), the only native 9:16 film found (kTtp7sdEESI) and 3 vertical uploads (two turned out to be phone recordings of a laptop: 9Dj7ege5WkY, Xj5yiJrv9MY; excluded). All 29 decoded. |
| Cuts | `tools/analyze.py`: per-frame mean absolute luma difference at 96×54. Hard cut = a 1-frame spike ≥4.0 that is ≥4× the median of the 4 frames before and after. "Fast transition" = run of ≥3 frames with difference ≥6 and no hard cut (catches whips, zooms, morphs, slides). |
| Verification | Every detected cut and fast run was looked at on 6-frame strips (`frames/<id>/cuts_*.jpg`, `fast_*.jpg`; t−0.3, −0.1, −1 f, 0, +0.1, +0.3 s) and 1.5 s boards (`frames/<id>/board_*.jpg`), classified by hand into the taxonomy below, false positives removed, missed transitions added (`notes/<id>.json`). 547 real transitions kept. |
| Sizes | `tools/inkbox.py` measures the ink box of text/UI in a full-res crop (% of frame height/width). On glow backgrounds it over-reads; those values were read off frames and marked est. |
| Audio | 100 Hz energy envelopes (full band, <150 Hz, >3–4 kHz); onset = summed positive log-energy flux; tempo by autocorrelation (70–180 BPM); beats by dynamic-programming beat tracker (Ellis). Cut-on-beat = real hard cut within ±2 frames of a beat, against the chance rate for that window and tempo. VO detected on spectrograms (`frames/spec/sheet_*.png`, formant glides). Loudness = ffmpeg `ebur128`. |
| Old tool | `engine/tools/breakdown.sh` (scdet 8) is unreliable on these films: median error 4 cuts per film vs. verified hard cuts; Loud 109 detected vs 25 real, ElevenLabs/Reception 23 vs 0, Elyxir "median shot 0.03 s" is an artefact of flicker. Its `stats.json` and the library `index.md` pacing columns should not be used as targets. |

### Films

| film | product | s | fmt | canvas light % | VO | craft | hard cuts /10 s | all transitions /10 s | median gap s | static frames % | BPM | LUFS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 6VYRDunZxyk | Introducing Goosework - Best Product L | 55.25 | 16:9 | 100 | no | 5 | 2.17 | 3.62 | 2.1 | 28.1 | 111.1 | -8.7 |
| 9Dgdb9WfPl4 | Apple Style SaaS explainer video - Cas | 60.25 | 16:9 | 87 | yes | 5 | 0.66 | 3.15 | 1.97 | 3.9 | 87.0 | -18.8 |
| CArb2l0VocQ | Motion Graphics SaaS Product Launch Vi | 83.41 | 16:9 | 52 | no | 5 | 3.0 | 4.08 | 1.73 | 7.2 | 113.2 | -16.6 |
| VFzmZBERFQ4 | ClickUp Launch Video (Brain 2) | 58.05 | 16:9 | 88 | no | 5 | 2.58 | 5.17 | 1.67 | 7.0 | 157.9 | -9.0 |
| a7jIKTE7H4s | Top SaaS Motion Graphic Video Built fo | 54.49 | 16:9 | 96 | yes | 5 | 1.28 | 6.42 | 1.25 | 12.3 | 105.3 | -17.2 |
| h9SkN-0lOTI | Best Explainer SaaS Video of 2026 / El | 88.35 | 16:9 | 0 | yes | 5 | 2.83 | 4.87 | 1.46 | 6.6 | 115.4 | -13.0 |
| uVUHGPP05Go | Fast paced SaaS Product teaser video / | 45.11 | 16:9 | 16 | no | 5 | 4.21 | 6.43 | 1.17 | 5.4 | 95.2 | -12.7 |
| vKgdxHYb7Nk | Top SaaS Marketing Launch video of 202 | 33.99 | 16:9 | 0 | yes | 5 | 1.18 | 8.83 | 1.16 | 2.6 | 117.6 | -7.4 |
| xYcfKIcKoSg | ClickUp Artifacts Feature Launch Video | 33.05 | 16:9 | 100 | no | 5 | 2.72 | 6.35 | 1.13 | 9.4 | 107.1 | -8.2 |
| 2wTn8c_UPKw | Clean Finance SaaS marketing Launch vi | 38.03 | 16:9 | 18 | yes | 4 | 2.89 | 4.47 | 1.95 | 4.6 | 103.4 | -16.6 |
| 6rN-mTeMEl0 | Feature Demo for Eleven Labs (ElevenAg | 28.05 | 16:9 | 61 | probable | 4 | 1.43 | 2.5 | 2.6 | 36.5 | 171.4 | -15.8 |
| 8GAEQc74j6w | Best SaaS Product launch motion graphi | 56.45 | 16:9 | 100 | yes | 4 | 0.71 | 2.3 | 3.38 | 25.1 | 117.6 | -18.1 |
| GvBfjaegnxc | Premium Y combinator Style SaaS Explai | 92.03 | 16:9 | 0 | yes | 4 | 0.33 | 1.41 | 4.42 | 22.9 | 142.9 | -14.8 |
| Jk-EI-Mo47U | Motion graphics SaaS Product teaser Ad | 15.43 | 16:9 | 67 | no | 4 | 1.94 | 6.48 | 1.38 | 12.7 | 120.0 | -20.3 |
| Ljr-lhLyuC0 | Best Detailed Ui SaaS Product Video -  | 53.81 | 16:9 | 98 | no | 4 | 0.0 | 2.97 | 3.37 | 7.4 | 125.0 | -14.4 |
| N-WftcsNjPA | Best product launch video you will see | 38.59 | 16:9 | 100 | no | 4 | 1.3 | 3.11 | 1.52 | 50.3 | 89.6 | -15.7 |
| Qa8XphNPRcI | SaaS Launch Video & Motion Design / Pu | 52.05 | 16:9 | 69 | yes | 4 | 0.96 | 4.23 | 1.5 | 10.5 | 111.1 | -15.8 |
| ToU1-oSlsHw | This Is What the Best AI Product Video | 69.71 | 16:9 | 0 | yes | 4 | 0.14 | 0.72 | 10.83 | 52.2 | 127.7 | -13.5 |
| X3SwLoWErnI | Best Product Demo video for an AI Plat | 65.91 | 16:9 | 0 | no | 4 | 1.67 | 5.01 | 1.69 | 1.1 | 115.4 | -16.5 |
| ZHd47oxh4x8 | Clean Food niche Motion graphics video | 59.53 | 16:9 | 95 | yes | 4 | 1.34 | 4.03 | 1.48 | 19.0 | 95.2 | -12.4 |
| a0yJlSE9oIg | Remint - Product Launch | 32.65 | 16:9 | 0 | no | 4 | 1.53 | 3.06 | 2.36 | 7.6 | 125.0 | -8.7 |
| dVyx641et6M | Viral SaaS Product Launch Video Idea / | 35.01 | 16:9 | 17 | no | 4 | 2.86 | 5.43 | 1.63 | 1.4 | 100.0 | -11.2 |
| kTtp7sdEESI | Launch Videos That Take Over X and Lin | 43.01 | 9:16 | 16 | yes | 4 | 2.79 | 5.81 | 1.57 | 6.2 | 146.3 | -20.8 |
| oBwpHdxnTIw | ElevenLabs Launch Video (Reception.ai, | 32.89 | 16:9 | 31 | probable | 4 | 0.0 | 2.74 | 3.3 | 14.9 | 103.4 | -15.9 |
| u1XkJa_O4gQ | Elite Apple style SAAS Explainer video | 57.81 | 16:9 | 7 | yes | 4 | 2.25 | 3.63 | 2.5 | 6.3 | 92.3 | -12.5 |
| gnFQJkpM-eo | Clean SaaS Product Demo Video - Locksc | 27.35 | 16:9 | 100 | no | 3 | 5.12 | 5.48 | 1.41 | 53.9 | 139.5 | -16.8 |
| rSpGd5on_d0 | Professional SaaS Marketing Video (Loc | 16.13 | 16:9 | 100 | no | 3 | 8.06 | 9.3 | 1.02 | 14.7 | 117.6 | -16.6 |

Distribution over the 27 (p25 / median / p75): length 33 / 52 / 60 s; hard cuts 0.96 / 1.67 / 2.83 per 10 s; all real transitions (cuts + moves) 3.1 / 4.2 / 5.8 per 10 s; median gap between transitions 1.41 / 1.67 / 2.5 s; static frames 6 / 9 / 23 % of the film; music 103 / 115 / 125 BPM; loudness −16.8 / −15.8 / −12.5 LUFS.

---

## 1. Structure and pacing

| rule | evidence (film ids, numbers) |
|---|---|
| **First text on screen by 0.4 s** (p75 0.8 s). Frame 0 is never a logo bumper; only 2/27 open on a logo sting, and both still show text by 1.0 s. | first text t: p25 0.2, median 0.4, p75 0.8 s (n=27). Logo-sting exceptions: X3SwLoWErnI 1.0 s, 8GAEQc74j6w 6.2 s (weakest hook of the set). `evidence/vKgdxHYb7Nk_1.4_bold-claim-hook-lime-keyword.jpg` |
| **Hook types, in order of use:** kinetic words 8, bold claim 5, typed line 4, object reveal 4, problem scenario 3, logo sting 2, UI-in-action (a notification from a person) 1. The hook is one sentence; the first 3 s carry at most 1 transition (median 1). | hook types from notes; transitions in first 3 s: median 1, max 3. Typed line: h9SkN-0lOTI (typed inside the product's own prompt pill), dVyx641et6M, ToU1-oSlsHw, 2wTn8c_UPKw. `evidence/h9SkN-0lOTI_1.6_hook-typed-prompt-pill.jpg`, `evidence/a7jIKTE7H4s_0.6_hook-notification-toast.jpg` |
| **Hook act ends at 5.4 s median** (range 3.1–15); first real product UI at 3.2 s median (p25 1.7, p75 7.0). | acts in notes; first UI t p25 1.7 / 3.2 / 7.0 s (n=25). |
| **Product name lands at ~24 % of the film** (median 10.5 s; p25 13 %, p75 43 %). The name is a reveal after the problem, not the opener. | product_name_t median 10.5 s, 23.7 % of length (n=26). Late extremes: N-WftcsNjPA 76 %, GvBfjaegnxc 87 % (founder film). |
| **Act structure:** hook (10 % of the film) → problem (22 %, in 17/27) → reveal (11 %, 19/27) → demo (28 %, 18/27) and features (27 %, 24/27) → proof (18 %, 13/27) → CTA (13 %, 26/27). Integrations (2/27) and recap/bento (2/27) are rare. | median act shares when present, from `notes/*.json` acts. Most common orders: hook>problem>reveal>features>cta, hook>reveal>demo>features>cta, problem>reveal>demo>features>cta. |
| **Pacing curve is flat, then the ending slows.** Median gap between transitions per tenth of the film: 1.67, 1.47, 1.76, 1.33, 1.48, 1.33, 1.93, 1.52, 2.05, 2.33 s. Motion energy per fifth: 1.85, 1.95, 1.98, 1.59, 0.81 (frame-difference units). Implement as: target gap 1.5 s through 80 % of the film, 2.0–2.3 s in the last 20 %. | `tools/agg.py` over 547 transitions; motion = median per-second frame difference. |
| **The slowest beat sits at ~38 % of the film** and lasts 5.7 s median (one held idea: a demo running, a pivot line). | longest gap before the lockup: median position 38 %, median 5.7 s; e.g. CArb2l0VocQ "UNTIL / NOW" pivot ~5 s at 33.7 s; h9SkN-0lOTI 8.7 s demo at 40 %. `evidence/CArb2l0VocQ_37.5_until-now-turn.jpg` |
| **The densest 3 s sits at ~59 %**: 3 transitions in 3 s median (max 7, Elyxir's stutter cuts on a music hit at 41.4–42.2 s). | densest 3 s window per film: median position 59 %, median 3 transitions. |
| **Nothing holds still in the body for more than ~0.8 s** (median longest static run before the last 15 %; p75 1.35 s; only 4/27 exceed 2 s). Half of all static time is in the ending. | static run = frame diff <0.25 for ≥0.5 s; median share of static time in last 15 %: 52 %. Exceptions with long holds are VO-led (ToU1-oSlsHw 5.0 s, N-WftcsNjPA 4.3 s). |
| **Lockup starts 4.2 s before the end** (p25 3.4, p75 5.4; at 91 % of the film); a CTA or URL line is part of it in 22/26. Hold the final frame ≥1.6 s; 9/26 end with a fade to black of 0.4–1.5 s. | ending lockup_t0 vs duration (n=26). Teasers spend more: Jk-EI-Mo47U CTA = 33 % of 15 s. `evidence/h9SkN-0lOTI_86.5_end-url-horizon-glow.jpg` |
| **Bookend:** the ending reuses the opening stage or line in the best films (call back the hook sentence, reuse the opening glyph or field). | X3SwLoWErnI (opening glyph field), CArb2l0VocQ (opening silhouette at 76 s), a0yJlSE9oIg ("takes months. Now it takes seconds."), vKgdxHYb7Nk (lime rings open and close), Qa8XphNPRcI (dark ends, logo dot). `evidence/a0yJlSE9oIg_29.0_ending-claim-plus-logo.jpg` |
| **Polarity flip on the "but".** The turn from problem to answer is marked by a dark↔light switch or a one-word pivot card. | 6rN-mTeMEl0 dark→cream at 11.9 s, dVyx641et6M black/white contrast cards at 2.4 s, oBwpHdxnTIw "Until now." on colour field, CArb2l0VocQ "UNTIL/NOW". |

## 2. Transition taxonomy

547 real transitions in 27 films. Hard cuts are only 40 %; 60 % are camera moves or shape transitions. 39 % of all transitions carry an element across (shape, position or UI part continues into the next shot).

| type | share | films | median duration | how it is built (implementable) | evidence |
|---|---|---|---|---|---|
| hard cut | 40.2 % | 25 | 1 frame | On a beat (music films) or on a VO phrase end; often flips polarity or scale. | `evidence/uVUHGPP05Go_24.8_box-in-box-word.jpg` |
| slide/push with motion blur | 10.1 % | 19 | 0.5 s | Outgoing moves up/left by 100 % while incoming follows; directional blur peaks mid-move (~24 px at 720p). Sends uses it as its default (vertical). | `evidence/Ljr-lhLyuC0_7.2_slideup_blur_transition.jpg` |
| push-in (camera) into next | 6.9 % | 17 | 0.5 s | Scale 1→1.6–5× onto a control, cut or blur on arrival. | `evidence/xYcfKIcKoSg_3.4_macro-send-click-press-ring.jpg` |
| blur dissolve | 6.8 % | 17 | 0.4 s | Outgoing blurs to ~16 px and fades while incoming un-blurs; used to bring UI "out of the glow". | `evidence/dVyx641et6M_0.7_hook-typed-line.jpg` |
| morph of a UI element into the next shot | 5.5 % | 15 | 0.5 s | Shared element FLIP: chip → card (Qa8XphNPRcI 2 s), progress bar → light beam (h9SkN-0lOTI 23.9 s), pressed button → circle → confirmation (ZHd47oxh4x8 46.4 s), orb → logo dot (2wTn8c_UPKw 8.6 s), giant typed text → real input (xYcfKIcKoSg 1.7 s). | `evidence/Qa8XphNPRcI_3.5_pill_expands_to_card.jpg`, `evidence/h9SkN-0lOTI_24.3_progressbar-becomes-light-beam.jpg` |
| zoom-through | 4.9 % | 17 | 0.4 s | Camera flies into a shape (phone screen, orb, dot, lens) that fills the frame and becomes the next background. | `evidence/Jk-EI-Mo47U_6.0_phone_zoom_through_blur.jpg` |
| shape mask wipe | 4.4 % | 14 | 0.4 s | Mask grows from a small brand shape (sparkle, leaf, orb, ring, bullet dot, mark) to full frame. Brand-shaped (orb, sparkle, mark, wordmark, leaf) in 6 of these 14 films. | `evidence/a0yJlSE9oIg_15.0_sparkle-shape-wipe-midframe.jpg`, `evidence/Ljr-lhLyuC0_51.75_logo_mask_wipe.jpg` |
| whip pan/tilt | 3.7 % | 11 | 0.3 s | 0.3 s pan with heavy motion blur, often a phone tilting. | `evidence/Jk-EI-Mo47U_0.9_phone_whip_blur.jpg` |
| scale-down reveal | 2.9 % | 13 | 0.5 s | Full-frame shot shrinks into a card/pill of the next layout. | `notes/6VYRDunZxyk.json` @7.2 s, 16.1 s |
| match cut (shape/position) | 2.2 % | 7 | 1 frame | Next shot starts with a same-shape object at the same screen position (bubble→orb, tile→dock icon, cursor kept in place). | `evidence/GvBfjaegnxc_10.9_hat-throw-match-cut-midframe.jpg` |
| light sweep | 2.0 % | 7 | 0.4 s | A bright vertical bar or beam travels across and reveals the next state/line. | `evidence/X3SwLoWErnI_39.6_pill-light-sweep.jpg`, `evidence/Qa8XphNPRcI_48.2_lockup_light_sweep_tagline.jpg` |
| flash / polarity invert | 1.8 % | 6 | 0.2 s | 2–6 frame white flash or black↔white invert, on a downbeat. | `notes/uVUHGPP05Go.json` @3.3 s, 21–26 s |
| pull-out, 3D flip, orbit, crossfade, text mask, deck, pixel dissolve | 9.0 % together | 1–6 each | 0.4–0.6 s | Pixel-block dissolve is ElevenLabs' signature (4 uses in oBwpHdxnTIw). | `evidence/oBwpHdxnTIw_7.3_pixel_block_dissolve.jpg` |

| rule | evidence |
|---|---|
| **Transition durations: 0.3–0.5 s**; one fixed duration is wrong. Use flash 0.2, whip 0.3, blur dissolve / zoom / mask / sweep 0.4, slide / push / morph / scale-down / 3D flip 0.5 s. | medians per type above (n=2–55 per type). Our engine uses 0.35 s for all. |
| **Mix: ~40 % hard cuts, ~60 % moves.** The best continuous films barely cut: Sends 0 hard cuts in 54 s (16 moves), ElevenLabs/Reception 0 in 33 s, Puntr 4 cuts vs 26 moves, Casa Card 4 vs 15. Kinetic films cut more: Loud 25, Elyxir 25, Cole 19. | per-film counts in the films table. |
| **Cut on the click.** When a cursor presses, the next shot starts on the release (12 hard cuts in 7 films). | 6VYRDunZxyk 5.2 s (dock icon click → app), VFzmZBERFQ4 17 s (Send), xYcfKIcKoSg 4.5 s, a7jIKTE7H4s 14.6 s, h9SkN-0lOTI 53.6 s, X3SwLoWErnI 12.1 s, ZHd47oxh4x8 19.8 s. `evidence/6VYRDunZxyk_5.2_dock_click_opens_app.jpg` |
| **Brand shape as transition.** Wipe or zoom through the brand mark / brand orb at least once per film (14/27 use a shape wipe; 6 of them brand-shaped). | Jk-EI-Mo47U sparkle, a0yJlSE9oIg leaf, 6rN-mTeMEl0 orb, Ljr-lhLyuC0 mark to full frame at 51.5 s (0.4 s), 2wTn8c_UPKw sphere edge into lockup. |
| **Chapter interstitials:** a 0.9 s card (giant cropped mark + one word) repeated before each section gives rhythm. | xYcfKIcKoSg ×3 at 18–25 s. `evidence/xYcfKIcKoSg_18.6_logo-chevron-word-interstitial.jpg` |
| **Stutter cuts** (2–6 frame alternation between two shots) once per film at most, on a music hit. | h9SkN-0lOTI 41.4–42.2 s and 49.6–49.8 s (10 cuts). |

## 3. Camera language on product UI

| rule | evidence |
|---|---|
| **UI fills 35 % of the frame area** (median; p25 20 %, p75 60 %). Whole screens appear small, as context; the hero is one component. | ui_fill_pct, 92 camera samples across 27 films. |
| **Isolated component at 2.5–5×** its native size (button, prompt, toggle, row), on an empty stage, with the full UI blurred or absent. Up to 8× for a single toggle. | VFzmZBERFQ4 prompt 4×, Send 5×; xYcfKIcKoSg picker + Send 5×; 8GAEQc74j6w toggle 8×; Ljr-lhLyuC0 input + Accept 3×; a0yJlSE9oIg Publish 4×. `evidence/8GAEQc74j6w_20.0_big-toggle-isolated-component.jpg`, `evidence/a0yJlSE9oIg_16.0_macro-publish-click.jpg` |
| **3D tilt 10–25°** (median 15°, max 50°), mostly rotateX (plane leans back) with the far edge depth-blurred; camera follows the cursor across the tilted plane. | 36 tilt samples; a7jIKTE7H4s rotateX 35–45° with oversized cursor (14.6–20 s); VFzmZBERFQ4 and xYcfKIcKoSg tilted Gantt with named cursors. `evidence/a7jIKTE7H4s_17.6_tilted-ui-big-cursor.jpg` |
| **Camera moves, by frequency:** push-in 28, drift 23, 3D tilt 13, orbit 9, pan 6, pull-out 5, follow-cursor 4, static 4. Push-in is the default move inside a shot. | camera entries in notes (n=92). |
| **Crop by the frame edge** to make UI read larger instead of shrinking the window to fit. | h9SkN-0lOTI composer cropped off-frame; 9Dgdb9WfPl4 phone cropped so its UI reads large. |
| **Pop one row out of the device** (lifted 1.15–2.5×, shadow, glow) to point at the one thing that matters. | 9Dgdb9WfPl4 16.7 s row popped out of phone; Qa8XphNPRcI 27–29 s row lift + green glow. `evidence/9Dgdb9WfPl4_17.3_row-popout-from-phone.jpg`, `evidence/Qa8XphNPRcI_26.5_row_lift_highlight.jpg` |
| **Depth of field** to isolate: background UI blurred (~8–20 px at 720p) while the hero is sharp, or rack focus into the control. | a0yJlSE9oIg 16 s Publish with shallow DOF; VFzmZBERFQ4 19.6 s "Thinking" pill sharp over a blurred UI collage. `evidence/VFzmZBERFQ4_19.7_thinking_over_ui_collage.jpg` |
| **A persistent focus element** across beats (a lens ring, the thinking pill) that each new component passes through, so beats chain without cuts. | vKgdxHYb7Nk glass lens at centre for 6+ beats (5.5–13 s), one element morphs badge → pill → stack → chip. `evidence/vKgdxHYb7Nk_7.5_glass-lens-chip-stack.jpg` |

## 4. How product UI is presented

| rule | evidence |
|---|---|
| **Real UI, rebuilt clean:** rebuilt real UI 9/27, simplified real UI 8, real screenshots 3, abstract (no product screens) 4. Abstract works only for single-number products (ElevenLabs pricing) or brand films. | `ui.realism` in notes. |
| **Interactions animated, by frequency:** data landing 21 films, typing 19, cursor click 18, notification/toast 13, count-up 10, loading 9, hover 9, chart draw 6, drag 6, toggle 4. | `ui.interactions` in notes. |
| **Typing then a real click** with press state; the next beat starts on release. Typing rate ~25 chars/s (Elyxir 42 chars in 1.7 s). | h9SkN-0lOTI 0.5–2.2 s; xYcfKIcKoSg 2.9–4.5 s press ring; 8GAEQc74j6w ends by pressing the CTA button. Matches our 26 chars/s. |
| **"Thinking" is a hero shot**: a pill/label over a blurred colour blob or over the blurred product, held 1.5–3 s, then a task list ticks. | VFzmZBERFQ4 19.6–21.9 s; 6VYRDunZxyk 24–34 s ("Pondering", "Goosing"); h9SkN-0lOTI "Analysing…" bar. `evidence/6VYRDunZxyk_25.7_pondering_state_blob.jpg`, `evidence/6VYRDunZxyk_31.0_task_list.jpg` |
| **Inline value chips in sentences**: a number/date/app inside the caption line, often live (it changes value or counts), and then grows into the next card. | ToU1-oSlsHw "Jan→Dec", "$500,000" chips (1.2–4 s); Qa8XphNPRcI "[22] warm leads"; 8GAEQc74j6w "How much [$10,000]". `evidence/ToU1-oSlsHw_1.8_hook-typed-line-inline-date-chip.jpg`, `evidence/Qa8XphNPRcI_1.7_hook_inline_number_chip.jpg` |
| **Selection box on a key word** (Figma-style blue box with handles + cursor) as the annotation device. | Ljr-lhLyuC0 3 s, a7jIKTE7H4s 7.4–9.7 s (around the wordmark), kTtp7sdEESI 0.4 s (dashed box). `evidence/Ljr-lhLyuC0_3.2_hook_selectionbox.jpg` |
| **Named cursors** (coloured pills with names) over tilted UI = "your team / your agents are here". | VFzmZBERFQ4 43–48 s, xYcfKIcKoSg 25–28 s, a7jIKTE7H4s 7.9 s. `evidence/xYcfKIcKoSg_26.0_named-cursors-tilted-gantt.jpg` |
| **Status toast with a progress bar as narrative**: "Baking… → Baked → Your order is ready" bookends the story. | ZHd47oxh4x8 2.2 s and 52–54 s. `evidence/ZHd47oxh4x8_3.2_loading-bar-toast.jpg` |
| **State changes are continuous**: crossfade/morph/height ease, not a cut inside a panel. The only films that hard-cut inside a device are the two LockScreen phone ads (craft 3). | `ui.state_change_style` across notes; matches our LEARNINGS rule. |
| **Readability:** one component per shot; caption beside (left 1/3) or above the component, never over it; dim a screenshot to 40–50 % when text must sit on it. | X3SwLoWErnI caption-left/card-right layout ×5 (`evidence/X3SwLoWErnI_21.5_caption-left-ui-right.jpg`); Qa8XphNPRcI caption 1/3 + UI 2/3; kTtp7sdEESI dimmed tweet + caption (`evidence/kTtp7sdEESI_39.0_stat-over-proof.jpg`). |
| **Integrations = node graph or dock**: icons travel along a dashed connector; the camera pans along the connector; or a dock where clicking an icon cuts into that app doing the same ask. | GvBfjaegnxc 55–63 s graph; 8GAEQc74j6w 26 s dashed line; 6VYRDunZxyk dock 4–24 s (~5 s per app); gnFQJkpM-eo "Works for:" icons. `evidence/8GAEQc74j6w_26.0_icons-travel-along-dashed-line.jpg`, `evidence/GvBfjaegnxc_57.5_node-graph-github-to-cloud.jpg` |
| **Another agent's real UI** typing the connect prompt is how MCP-style integrations are shown. | GvBfjaegnxc 64–70 s ChatGPT "Connect to your MCP App". `evidence/GvBfjaegnxc_67.5_chatgpt-card-connect-mcp-app.jpg` |

## 5. Typography

| rule | evidence |
|---|---|
| **Two sizes only.** Narration lines: ink height 2.5–5 % of frame height (median 3.5 %, n=164) → font-size ≈ 5 % of H (≈ 54 px at 1080p). Hero words: 9–16 % (median 12 %, n=42) → font-size ≈ 17 % of H. Nothing in between. | `type[].size_pct_H` across notes (206 samples, mostly cap height; partly est.). Our caption is 34 px (3.1 % font-size, ~2.2 % cap): too small vs ADDX. Our title 200 px ≈ 13 % cap: on target. `evidence/N-WftcsNjPA_1.2_hook-direct-address-tiny-type.jpg` (tiny hook), `evidence/uVUHGPP05Go_18.9_giant-typewriter-for-you.jpg` (giant) |
| **Lines stay on screen ~1.5 s regardless of length** (median 1.5 s, p25 1.2, p75 2.0; fit 1.45 s + 0.012 s/char, n=213). Short words (≤12 chars) 1.4 s median; long lines 0.06 s per char. Budget: `hold = clamp(1.2, 1.45 + 0.012·chars, 2.0)` s after the reveal, unless VO is longer. | `type[].on_screen_s`. Our `title` rule (0.5 + 0.035·chars + 1.2) gives 2.4 s for 20 chars: ~1 s too long without VO. |
| **Kinetic patterns:** per-word reveal dominates (114 of 213), then typewriter (19), blur-in (20), per-letter (12), static (16), slot-roll (4). Per-word reveal = each word rises 10–20 px and un-blurs. Measured word onsets (ink-area steps): 0.13–0.17 s apart for a punchy claim (vKgdxHYb7Nk, 4 words in 0.43 s), 0.2–0.65 s apart for a deliberate line (Ljr-lhLyuC0, N-WftcsNjPA). | `type[].kinetic`. `evidence/Ljr-lhLyuC0_3.2_hook_selectionbox.jpg` (staggered per-word with blur) |
| **Weights: medium and regular** (157 of 213); bold 24, semibold 13. One weight per line except the key word. | `type[].weight`. Our display weight 400 fits. |
| **One key word per line in the accent** (or a second word dimmer while it lands). Called out in 17/27 film notes. | ClickUp gradient, Puntr lime, Remint green, Scire magenta, Commas blue, Elyxir dim second word. |
| **Word-flank composition**: word | object | word, object centred at ~25 % of H. | N-WftcsNjPA 13.7–31 s; 6VYRDunZxyk 0–3.8 s ("Meet [tiles] Goose"). `evidence/6VYRDunZxyk_1.7_meet_tiles_between_words.jpg`, `evidence/N-WftcsNjPA_29.0_word-flank-object.jpg` |
| **Giant word behind the hero object** (depth layering), or with the logo inside a letter. | Jk-EI-Mo47U "tired of" behind phone, 9Dgdb9WfPl4 20.9 s, u1XkJa_O4gQ 4.2 s, VFzmZBERFQ4 52 s (mark in the "o"). `evidence/Jk-EI-Mo47U_0.5_hook_word_behind_phone.jpg`, `evidence/VFzmZBERFQ4_52.2_giant_word_logo_in_O.jpg` |
| **Punch cards:** 1–2 giant words swapped every 0.3–0.7 s on the beat for problem/benefit lists. | a0yJlSE9oIg "Time Gone. / Money Burned." 0.3–0.6 s; 2wTn8c_UPKw benefit words ~0.7 s; VFzmZBERFQ4 "Every app. / Every teammate." on beat. `evidence/a0yJlSE9oIg_8.6_kinetic-word-time-gone.jpg` |
| **9:16 type system**: small lead-in (~2 % H) above a bold key word (5–9 % H) in the middle third; sentences may travel as a horizontal marquee. | kTtp7sdEESI ~10 uses. `evidence/kTtp7sdEESI_20.8_two-tier-caption.jpg`, `evidence/kTtp7sdEESI_12.4_horizontal-marquee-type.jpg` |

## 6. Colour, backgrounds and recurring devices

| rule | evidence |
|---|---|
| **One accent hue or none** in 18/27 (15 single hue, 3 monochrome); 6 use two; 3 a brand gradient. | accent field in notes. |
| **Light and dark both work**; median film is 61 % light by time (luma > 140), but bimodal: 11 films ≥ 87 % light, 11 films ≤ 18 % light, 5 mixed. Mixed films switch polarity on story turns, not randomly. | per-second luma in `out/<id>.json`. |
| **A glow rising from the bottom edge** is the most common stage (Elyxir green, Scire violet, Scale violet, Commas blue, Savio sky floor, Spaces dais). It validates the Starty horizon. | 6/27 films. `evidence/h9SkN-0lOTI_86.5_end-url-horizon-glow.jpg`, `evidence/X3SwLoWErnI_63.0_end-headline-glyph.jpg` |
| **The brand mark recurs** as transition shape, container, focus ring or chapter card in 12/27. | see §2 shape wipes; vKgdxHYb7Nk lens; xYcfKIcKoSg chapter cards. |
| **Glass / frosted cards with a rim light** for floating UI on dark stages. | h9SkN-0lOTI, 2wTn8c_UPKw, u1XkJa_O4gQ, vKgdxHYb7Nk. `evidence/2wTn8c_UPKw_15.5_glass-stack-3d-tilt.jpg` |
| **Lime on charcoal is proven**: Puntr uses ~#d7f34a as key word, glow, pills and cursor on #1a1a1a; Loud uses lime as a flat field. | vKgdxHYb7Nk (craft 5), CArb2l0VocQ. `evidence/vKgdxHYb7Nk_31.3_phone-on-lime-circle-lockup.jpg` |

## 7. Sound

| rule | evidence |
|---|---|
| **Sound from frame 0** in 27/27 (audio above −40 dB of peak within 0.3 s); silence is used only as a deliberate device (Oblist 15 % silent, founder pauses in MCP USE 11 %). | `audio_start`, `silent_frac` in `out/*.json`. |
| **VO in about half**: 12 films certain + 2 probable of 27 (formant glides on spectrograms); 13 are music + SFX only. Music-only films are the short and kinetic ones (Cole, ClickUp ×2, Spaces, Loud, Goosework, Sends, Commas, Scale). | `frames/spec/sheet_1.png`, `sheet_2.png`, `zsheet.png`. |
| **Tempo 103–125 BPM** (median 115). Electronic/pop production; no film below 87 or above 171 BPM. | beat tracker, n=27. |
| **Music-only films cut on the beat**: 41 % of hard cuts within ±2 frames of a tracked beat vs 22 % by chance (n=141 cuts in 13 films); 59 % on the 8th-note grid vs 44 %; 46 % within ±2 frames of a strong onset vs 26 %. The best are near-perfect: ClickUp 11/15 on beat (chance 35 %), LockScreen 16 s 11/13 (chance 26 %), LockScreen 27 s 9/14 (chance 15 %), Cole 13/19 on onsets (chance 35 %). | `tools/sync.py`. |
| **VO films do not cut on the beat** (22 % vs 21 % chance, n=101): cuts follow the VO phrases. So: with VO, snap transitions to VO word/phrase ends; without VO, snap to the beat grid (8ths allowed). | `tools/sync.py`, VO group. |
| **No systematic whoosh on cuts**: high-frequency swell before a hard cut is at chance (24 % above the random p75, chance 25 %); before camera moves 30 %. SFX are used selectively (UI clicks, typing, a riser into the reveal), not on every transition. | HF (>3 kHz) energy 0.35 s before to 0.1 s after each transition vs 200 random times per film. |
| **SFX density** (off-beat-grid HF transients, a click/typing proxy, music-only films): median ~3.3 per 10 s; UI-heavy films 10.9–11.2 (Goosework, ClickUp Artifacts), kinetic ads ~0 (LockScreen). | `hf_peaks` off the 16th grid, per 10 s. |
| **Loudness −15.8 LUFS integrated median** (p25 −16.8, p75 −12.5; range −20.8 to −7.4). Our −14 LUFS target is in range. | ffmpeg ebur128. |

## 8. Where this confirms or changes our rules

| ADDX finding | our rule | change |
|---|---|---|
| Hook text by 0.4 s, hook act ~5 s | hook in 2–4 s | Tighten: first word by 0.4 s, product name at ~24 % of the film, not in the hook. |
| 60 % of transitions are moves (0.3–0.5 s, type-specific) | 6 transitions, all 0.35 s | Add slide, morph, mask (mark/horizon), sweep, flash; per-type durations. |
| Isolated component 2.5–5× | chat close-up ~1.6× ("2.25× too zoomed") | Keep 1.6× for the chat column (user rule); use 2.5–5× only for single controls (Send, Publish, a toggle, a row). |
| Body holds ≤0.8 s median | freezedetect d=1 → 0 | Consistent; the end card may hold 1.6–2.5 s. |
| Line hold ~1.5 s flat | title: 0.5 + 0.035·chars + 1.2 | Cap at 2.0 s when no VO. |
| Narration type ≈ 5 % font-size | captions 34 px (3.1 %) | Raise caption/narration lines to ~50–56 px at 1080p. |
| Bottom glow stage in 6/27 | horizon | Validated; also use it as a wipe (horizon rises to fill the frame). |
| Bento recap in 2/27 only | bento in starter script | Optional, not default; a stat chain or callback line ends more films. |
| Beat sync only without VO | "cut to the beat" | With VO, snap to phrase ends; beat-snap only music-only films. |
