---
name: starty-build
description: Build a Starty film scene in motion-engine - fork a template or past final, write window.render(t) as a pure function of time with springs and product easings, shot timing tables, per-shot drift, time-stretch maps. Use when turning an approved storyboard into scene.html, or editing a shot in an existing Starty scene.
---

# Build → films/<name>/scene.html

## Start
`$P/bin/new-film <name> <template>` (templates: `feature-launch`, or any `finals/<name>` such as `starty-mcp`, `starty-mcp-v2`). Paths stay `../../assets`, `../../kits`, `../../lib` at that depth.

## The contract (renderer fails otherwise)
- The page defines `window.render(t, duration)`; every pixel is a function of `t`. No CSS transitions/animations, timers, `Date`, or unseeded `Math.random()`.
- Assets are local files; fonts load before frame 0; no page errors.

## Helpers (`lib/motion.js` → `M`)
`M.clamp, M.lerp, M.spring(t,{k,c}), M.tween(t,start,dur,ease), M.go(t,start,a,b), M.ease.{linear,out,pill,expo,in}, M.bezier`. House helpers used in every final:
```js
const S = (el, o) => { if (el) for (const k in o) el.style[k] = o[k]; };
const sp = (t, s, k = 180, z = .78) => M.spring(t - s, { k, c: 2 * z * Math.sqrt(k) });
```
Product curves: UI arrival `cubic-bezier(.2,0,0,1)` 350 ms; tab pill `M.ease.pill`; long settles `M.ease.expo`. No bounce beyond a spring's natural settle.

## Structure patterns (copy from the finals)
- **Hard-cut film** (`feature-launch`, `starty-mcp-v2`): `.shot` divs, `T=[...]` cut times, `SHOT[k](lt)` per shot; `render` picks the shot, sets drift `scale(1+.035*lt/d)` on its `.f`, sets horizon height per shot.
- **Continuous take** (`starty-mcp`): one world, a camera transform; time-stretch beats with a `TM` map (`[[story_t, film_t], ...]`) inside `render` instead of re-timing keyframes.
- Typing 26 chars/s; staggers 30–80 ms; rows tick ~0.6 s apart; deck of apps ~0.87 s apart; chat close-ups ≤1.6× with title bar in frame.
- Make the rest of the frame react: every shot changes something in place (typing, ticking, data landing).

## Before rendering
Open the scene at a few `t` in the browser (or a 2 s `--draft` render) and compare to the approved sheet frame by frame.
