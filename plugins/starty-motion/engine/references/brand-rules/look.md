> **Superseded where it disagrees with `LEARNINGS.md`** (plugin root), which is the rulebook. Kept for product tokens and history. Rejected here and replaced there: the aurora / sky glow, the dotted floor, the #FAFBF5 stage, the blurred-workspace backdrop. The stage is the Starty horizon on white.

# The Starty look: tokens, motion and where each lives

Every value here is copied from `starty-web` (paths relative to the repo root) on 2026-12-04. If a path moved or a value changed, the repo wins: update this file.

## Colour (`packages/ui/src/styles/globals.css`)

| Role | Light | Dark |
| --- | --- | --- |
| Canvas `--background` | `#FFFFFF` | `#0F0F0F` |
| Ink `--foreground` | `#0F0F0F` | `#FFFFFF` |
| Muted text | `#0F0F0F` at 50 % | white at 50 % |
| Fill `--muted` / `--secondary` | `#F7F7F7` | white 8 % |
| Fill `--accent`, border `--border` | `#EDEDED` | white 8–12 % |
| Field border `--input` | `#E0E0E0` | white 12 % |
| Cards | `#FFFFFF` | `#171717` |
| **Brand lime** `--brand` | `#C9F04F` (oklch 0.898 0.187 122) | same |
| Text on lime | `#111111` | same |
| Lime-family text | `#4D5A1E` | `#D9F99D` |
| Success / warning | status dots only, from the `--success*` / `--warning*` tokens. Progress ticks, bars, toggles: Starty lime #C9F04F with ink check, never generic green | |
| Aurora sky | `rgb(56 189 248 / 0.32)` | |
| Marketing paper (SEO pages only) | `#F4F4F1` | ink hero `#0B0B0A` |

Radius: `--radius` 0.75 rem → 12 px cards, ~16 px large panels, buttons are pills. Overlays dim with `black/30`, no blur.

## Type

Google Sans Flex variable (`@fontsource-variable/google-sans-flex`). Product: 14–15 px body, 22–28 px headings, medium (500) max in chat. For film titles scale up to 96–110 px at 1080p, weight 500–560, tracking −0.02 em. Numbers that matter are semibold next to a normal-weight muted unit ("200 credits").

## Motion tokens

| Move | Duration | Easing | Source |
| --- | --- | --- | --- |
| App arrival (preview slides in, chat narrows) | 350 ms | `cubic-bezier(0.2, 0, 0, 1)` | `apps/web/src/modules/workspace/constants/app-arrival` |
| Mark slab lands | 700 ms, 450 ms apart | `cubic-bezier(0.3, 0.8, 0.4, 1)`; −7 px → +0.7 px at 72 % → 0, opacity 0→1 | `modules/core/constants/build-up-timing`, `core/components/build-up-mark/components/build-up-layer/index.module.css` |
| Mark idle hover | 1.9 s loop | top slab 0 → −3.4 px (38 %) → +0.5 (60 %) → 0 | same |
| Empty slab waiting | 1.6 s | dashed outline opacity 0.25 ↔ 0.55 | same |
| Section tab pill | 340 ms | `cubic-bezier(0.32, 0.72, 0, 1)`; old label fades, blurs 4 px, moves 8 px left, scales 64 % over 400 ms; new arrives 80 ms later from 4 px right at 96 % | `workspace/layouts/workspace-layout/components/section-nav` |
| Letter shimmer ("Getting to work") | 2.4 s per letter, one sweep ≈ 1.57 s across the word | each letter ink → muted (11 %) → ink (26 %) | `starty/.../shimmer-label/index.module.css` |
| Shine sweep on a lime button | `--shine-duration`, sweep in first 40 % | 105° band, transparent 36 % → shine 50 % → transparent 64 %, −130 % → 130 % | `core/components/shine-sweep` |
| Aurora stage | lime 14 s, sky 17 s loops | lime blob ±60/30 px, scale 1→1.1; sky −60/−20, 1.1→0.95; blur 30–36 px; 22 px dotted floor fading by 85 % | `core/components/aurora-stage` |
| Count-up figure | per `COUNT_UP_TIMING` | from 0 | `checkout-success/.../credits-count` |
| Toast | 200 ms from above | | `packages/ui` toast |
| Progress line | 2 px lime line along the top edge | | Build preview, navigation progress |

## The mark (`modules/core/constants/starty-mark-layers`)

viewBox `0 0 25.29 25.0311` (`STARTY_MARK_VIEW_BOX`). Each slab = an outline filled ink plus a ridge stroked in the surface colour (that is the "gap").

```
bottom outline M8.387 13.9341L16.129 17.8052V20.515L8.387 24.3861L0.645 20.515V17.8052L8.387 13.9341Z
bottom ridge   M0.645 17.8052L8.387 21.6762L16.129 17.8052
middle outline M12.6448 7.28953L20.3868 11.1606V13.8704L12.6448 17.7415L4.90281 13.8704V11.1606L12.6448 7.28953Z
middle ridge   M4.90281 11.1606L12.6448 15.0316L20.3868 11.1606
top outline    M16.903 0.645L24.645 4.51611V7.22589L16.903 11.097L9.161 7.22589V4.51611L16.903 0.645Z
top ridge      M9.161 4.516L16.903 8.387L24.645 4.516
```

The lime variant (wordmark lockup, `core/components/starty-wordmark`) fills the slabs `#C9F04F` with gaps in the surface colour and the word in ink.

### Ending snippet (GSAP, seek-safe)

```js
// slabs: #s-bottom, #s-middle, #s-top inside one <svg>; wordmark #wm; headline #hl
const land = { y: 0, opacity: 1, duration: 0.7, ease: 'cubic-bezier(0.3,0.8,0.4,1)' };
['#s-bottom', '#s-middle', '#s-top'].forEach((s, i) =>
  tl.fromTo(s, { y: -7, opacity: 0 }, land, T + i * 0.45));
tl.to('#s-top', { y: -3.4, duration: 0.72, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 1.6);
tl.fromTo('#wm', { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.35, ease: 'cubic-bezier(0.2,0,0,1)' }, T + 1.9);
tl.fromTo('#hl', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: 'cubic-bezier(0.2,0,0,1)' }, T + 2.3);
```

(Use `CustomEase` or the hyperframes ease helper for the bezier strings.)

## UI sources (rebuild from these)

| Screen | Component |
| --- | --- |
| Home prompt, suggestion chips, Your businesses | `apps/web/src/modules/home/components/operator-home` |
| Starty chat column, composer, turns, plan | `modules/workspace/modules/starty` |
| Build preview, live plan panel, device frames | `modules/workspace/modules/build` |
| Publish popover, Versions sheet | `modules/workspace/modules/build/modules/publish` |
| Workspace top bar and section tabs | `modules/workspace/layouts/workspace-layout` |
| Revenue / Users / Support / Emails / Analytics | `modules/workspace/modules/<section>` |
| Landing tour cards (best ready-made film-style UI with example data) | `modules/landing` |
| Pricing cards, aurora | `modules/pricing`, `core/components/aurora-stage` |

Image assets (idea photos, hero field) come from the CDN at `VITE_CDN_URL` + `/web-landing/…`.

## The Starty stage (one background for every frame, rules #10–#11)

Source of truth: `references/storyboards/starty-storyboard-1` (designer frames). Its backdrop is white with lime↔dark-olive gradient bands (#0F0F0F → #3F4A12 → #C9F04F → white) used both as backdrops and as wipes between beats, plus soft white clouds as a transition texture. The values below are the light variant.


Every Starty film uses this one background from first frame to last, the way Lovable, Replit and Base44 each keep a signature backdrop:
- Base `#FAFBF5`.
- Lime glow rising from the bottom centre: ellipse 2200×1100 px at 1080p, centred 420 px below the frame, `rgba(201,240,79,.95)` → `.45` at 45 % → 0.
- Faint lime glow top left: 1100×800 at −200/−300 px, `rgba(201,240,79,.28)`.
- 22 px dot floor `rgba(15,15,15,.12)`, masked to fade out by 70 % height.
- No sky blue, no second hue, no blurred UI backdrops.
- Product UI and built apps sit on it as floating windows: 22 px radius, shadow `0 40px 120px rgba(40,60,0,.25)` plus a 1 px `rgba(15,15,15,.08)` ring. Cards placed directly on the stage are opaque white.
- In motion, the glow may drift slowly (≤ 40 px over 10 s), never jump between scenes.
