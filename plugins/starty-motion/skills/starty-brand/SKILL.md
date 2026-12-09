---
name: starty-brand
description: The Starty film look - horizon stage (light and dark key), lime accent, Google Sans Flex tracking, mark and wordmark, the @Starty mention pill, cursor, Claude/Codex/Hermes/OpenClaw desktop app specs and logos. Use for every visual decision in a Starty film, storyboard or template.
---

# Starty brand for film

Source of truth: `$P/LEARNINGS.md` §2–3 (decisions with reasons). Tokens from the product: `references/brand-rules/look.md` (where it says dotted floor, aurora or sky blue, LEARNINGS overrides it).

## Stage
- **Light horizon** (default): white canvas, `#hz` at the bottom edge,
  `radial-gradient(70% 100% at 50% 100%,#3f4a12 0%,#7d9a1e 16%,#c9f04f 34%,#e6f7a8 50%,#f6fde4 64%,transparent 80%)`.
  Height follows the beat: ~20 % intro, ~34 % title cards, ~30 % behind agent apps, ~22 % behind dense UI, ~62–72 % end card. Breathes ±3 %, drifts sideways ≤30 px.
- **Dark key** (kinetic variations): `#0b0b0b` with `radial-gradient(70% 100% at 50% 100%,#c9f04f 0%,#7d9a1e 22%,#3f4a12 45%,rgba(11,11,11,0) 78%)`.
- No grid, no dot floor, no blue, one accent.

## Type and colour
- Google Sans Flex only (`assets/fonts/GoogleSansFlex-Variable.ttf`). Display 400, tracking −0.045em, line-height 1; secondary −0.02em. Mono for code/tool names: IBM Plex Mono (`assets/fonts`).
- Ink `#0f0f0f`, hairline `#ededed`, lime `#c9f04f` as a fill with `#111` on it (never lime text on white). Lime-to-olive gradient text on one key word per line, dark key only.

## Marks
- `assets/brand/starty-mark.svg` and `kits/starty/brand/logo/starty-wordmark.svg`, tinted with CSS mask (`background:<ink>; -webkit-mask:url(...) center/contain no-repeat`). Never recolour into multicolour, outline, rotate or shadow. "Powered by Starty" = real mark + wordmark in Google Sans Flex −0.02em.
- Lockup ending: mark springs in, wordmark wipes left-to-right, then CTA (`starty.ai` or the real install command).

## @Starty mention pill (copy exactly)
```css
.mention{display:inline-block;padding:0 .4em 0 .3em;margin:0 .08em;border-radius:.42em;background:#eefacb;color:#3b4a0b;font-weight:500;line-height:1.36;white-space:nowrap;letter-spacing:0}
.mention .mk{display:inline-block;width:.92em;height:.92em;margin-right:.26em;vertical-align:-.13em;background:#141413;-webkit-mask:url(../../assets/brand/starty-mark.svg) center/contain no-repeat}
.mention.dk{background:rgba(201,240,79,.14);color:#dcf78a} .mention.dk .mk{background:#c9f04f}
```
Check it at 2× zoom on the baseline before any final render.

## Cursor
macOS arrow: `<svg viewBox="0 0 12 19"><path d="M0 0V16L4 12.2L6.6 18.6L9.3 17.4L6.7 11.2H12Z" fill="#000" stroke="#fff" stroke-width=".85"/></svg>`. It travels on ease-out, stops on the target ≥0.25 s, press = 0.92 cursor / 0.94 button for ~0.15 s, result after release; never covers the label it clicks.

## Other products
- Agents are shown as their **desktop apps**: references and sampled colours in `kits/starty/ai-brands/README.md` and `*/reference/`. Claude: `#faf9f5`, Anthropic Sans/Serif loaded from `/Applications/Claude.app/Contents/Resources/fonts` in place (never copied or shipped), send `#c6613f`.
- Logos: official only (`kits/starty/ai-brands/`), never redrawn; they show the integration, never endorsement.
- The app Starty builds is an agentic AI app with rich UI and a product name (AgentCut), see `references/brand-rules/agentic-apps.md`.
