// Starty film runtime: turns window.FILM (written by bin/compile from script.json) into a scene.
// Load order: motion.js, timing.js, kits/starty/web/parts.js + kit.js, then this file.
// Shot types: title prompt macro plan setup table page support count tabs app bento agent kinetic lockup (params: Timing.SCHEMA,
// documented in SKILL starty-build). Camera (focus keys per shot) and transitions between shots live at the bottom.
// Every pixel is a function of t. Product UI comes from the screen kit (real starty-web components).
(function () {
  const { clamp, lerp, spring, tween, ease } = M;
  const F = window.FILM, W = F.w, H = F.h, BASE = F.base || '../../';
  const V = H > W, NW = W / H < 1.5, u = Math.min(W, H) / 1080; // vertical? narrow (square, 4:5, 9:16: phone-width panels)? type unit              // vertical? and the type unit (1 at 1080p)
  const S = (el, o) => { if (el) for (const k in o) el.style[k] = o[k]; };
  const sp = (t, s, k = 180, z = 0.78) => spring(t - s, { k, c: 2 * z * Math.sqrt(k) });
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const div = (cls, html = '', style = '') => `<div class="${cls}" style="${style}">${html}</div>`;
  const HZ_LIGHT = 'radial-gradient(70% 100% at 50% 100%,#3f4a12 0%,#7d9a1e 16%,#c9f04f 34%,#e6f7a8 50%,#f6fde4 64%,transparent 80%)';
  const HZ_DARK = 'radial-gradient(70% 100% at 50% 100%,#c9f04f 0%,#7d9a1e 22%,#3f4a12 45%,rgba(11,11,11,0) 78%)';
  const MARK = BASE + 'assets/brand/starty-mark.svg', WORD = BASE + 'kits/starty/brand/logo/starty-wordmark.svg';
  const CURSOR = '<svg viewBox="0 0 12 19" style="width:100%;height:100%;display:block;overflow:visible"><path d="M0 0V16L4 12.2L6.6 18.6L9.3 17.4L6.7 11.2H12Z" fill="#000" stroke="#fff" stroke-width=".85"/></svg>';
  const icon = n => `<i class="ic" style="-webkit-mask:url(${BASE}assets/icons/${n}.svg) center/contain no-repeat"></i>`;
  const SECTION_ICON = { build: 'hammer', setup: 'list-checks', users: 'users', revenue: 'circle-dollar-sign', payments: 'circle-dollar-sign', emails: 'mail', support: 'headset', analytics: 'chart-line' };

  document.head.insertAdjacentHTML('beforeend', `<style>
@font-face{font-family:"G";src:url("${BASE}assets/fonts/GoogleSansFlex-Variable.ttf");font-weight:100 1000}
@font-face{font-family:"Plex Mono";src:url("${BASE}assets/fonts/ibm-plex-mono-latin-400-normal.woff2")}
@font-face{font-family:"Anthropic Sans";src:url("file:///Applications/Claude.app/Contents/Resources/fonts/AnthropicSans-Romans-Variable-25x258.ttf");font-weight:300 800}
@font-face{font-family:"Anthropic Serif";src:url("file:///Applications/Claude.app/Contents/Resources/fonts/AnthropicSerif-Romans-Variable-25x258.ttf");font-weight:300 800}
html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#fff}
*{transition:none!important}
#stage{position:absolute;inset:0;overflow:hidden;font-family:G,"Google Sans Flex Variable",sans-serif;color:#0f0f0f;-webkit-font-smoothing:antialiased}
#stage.dark{background:#0b0b0b;color:#fff}
#hz{position:absolute;left:-10%;right:-10%;bottom:0;pointer-events:none}
.shot{position:absolute;inset:0;display:none;overflow:hidden}
[data-i]+[data-i] li{border-top-width:1px!important} /* setup rows are wrapped per state, so restore the product's row rules */.f{position:absolute;inset:0;transform-origin:50% 50%}
.ctr{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column}
.disp{font-weight:400;letter-spacing:-.045em;line-height:1;text-align:center;white-space:nowrap}
.sub{letter-spacing:-.02em;color:#5d5d5d;text-align:center}.dark .sub{color:#a3a3a3}
.ui{position:relative;font-family:"Google Sans Flex Variable",G,sans-serif;color:var(--foreground,#0f0f0f)}
.win{background:#fff;border-radius:22px;box-shadow:0 40px 120px rgba(40,60,0,.25),0 0 0 1px rgba(15,15,15,.08);overflow:hidden}
.cur{position:absolute;left:0;top:0;width:${30 * u}px;height:${47.5 * u}px;z-index:20;filter:drop-shadow(0 ${3 * u}px ${8 * u}px rgba(0,0,0,.3))}
.ic{display:inline-block;width:1em;height:1em;background:currentColor;vertical-align:-.12em}
.mk{display:inline-block;background:currentColor;-webkit-mask:url(${MARK}) center/contain no-repeat}
.wm{display:inline-block;background:currentColor;-webkit-mask:url(${WORD}) left center/contain no-repeat}
.mention{display:inline-block;padding:0 .4em 0 .3em;margin:0 .08em;border-radius:.42em;background:#eefacb;color:#3b4a0b;font-weight:500;line-height:1.36;white-space:nowrap;letter-spacing:0}
.mention .mk{width:.92em;height:.92em;margin-right:.26em;vertical-align:-.13em;background:#141413}
.gt{background:linear-gradient(90deg,#c9f04f,#7d9a1e);-webkit-background-clip:text;color:transparent}.kw{color:#4d5a1e}
#cap{position:absolute;left:50%;transform:translateX(-50%);bottom:${V ? 300 * u : 70 * u}px;max-width:${V ? 0.84 * W : 0.7 * W}px;padding:${10 * u}px ${22 * u}px;border-radius:${14 * u}px;background:rgba(15,15,15,.82);color:#fff;font:500 ${(V ? 64 : 52) * u}px/1.22 G,sans-serif;letter-spacing:-.01em;text-align:center;z-index:30;display:none}
#dev{position:absolute;right:${36 * u}px;bottom:${36 * u}px;width:${46 * u}px;height:${46 * u}px;color:#0f0f0f;z-index:25;opacity:0}
.tile{border-radius:${28 * u}px;background:#f7f7f7;padding:${28 * u}px;box-sizing:border-box;display:flex;flex-direction:column;gap:${10 * u}px;overflow:hidden}
.tile.hero{background:#0f0f0f;color:#fff}.tile .lab{font-size:${24 * u}px;letter-spacing:-.02em;color:#5d5d5d;display:flex;gap:${10 * u}px;align-items:center}.tile.hero .lab{color:#a3a3a3}
.tile .num{font-size:${76 * u}px;letter-spacing:-.045em;line-height:1;margin-top:auto}
.term{border:1px solid rgba(255,255,255,.14);background:#0f0f0f;color:#e8e8e8;border-radius:${16 * u}px;padding:${18 * u}px ${30 * u}px;font:${28 * u}px "Plex Mono",ui-monospace,monospace;white-space:nowrap}
.claude{font-family:"Anthropic Sans",G,sans-serif;background:#faf9f5;color:#141413;border:1px solid rgba(31,30,29,.15);border-radius:14px;overflow:hidden}
.claude .tb{height:36px;display:flex;align-items:center;justify-content:center;position:relative;border-bottom:1px solid rgba(31,30,29,.08);font-size:13px;color:#3d3d3a;gap:6px}
.claude .tl{position:absolute;left:14px;top:12px;display:flex;gap:8px}.claude .tl i{width:12px;height:12px;border-radius:50%;background:#e0ded6}
.claude .ub{align-self:flex-end;max-width:78%;background:#f0eee6;border-radius:12px;padding:9px 15px;font-size:16px;line-height:23px}
.claude .as{font-family:"Anthropic Serif",serif;font-size:17px;line-height:25px}
.claude .tool{height:36px;border:.5px solid rgba(31,30,29,.18);border-radius:9px;background:#fff;display:flex;align-items:center;gap:10px;padding:0 12px 0 8px;font:13.5px "Plex Mono",monospace;color:#3d3d3a}
.claude .tool .sm{width:22px;height:22px;border-radius:6px;background:#c9f04f;display:grid;place-items:center;color:#141413}
.claude .tool .st{margin-left:auto;font-size:12px;color:#73726c}
.claude .comp{margin-top:auto;border:1px solid rgba(31,30,29,.15);border-radius:18px;background:#fff;padding:14px 16px;font-size:16px;min-height:86px;position:relative;box-shadow:0 4px 18px rgba(0,0,0,.04)}
.claude .send{position:absolute;right:12px;bottom:12px;width:32px;height:32px;border-radius:9px;background:#c6613f;display:grid;place-items:center}
</style>`);

  // ── helpers ─────────────────────────────────────────────────────────────────────────
  const fit = (el, max) => { let fs = parseFloat(el.style.fontSize); while (el.scrollWidth > max && fs > 10) { fs *= 0.95; el.style.fontSize = fs + 'px'; } };
  const typed = (text, lt, at) => String(text).slice(0, Math.floor(clamp((lt - at) * Timing.TYPE, 0, String(text).length)));
  const rel = (el, f) => { const a = el.getBoundingClientRect(), b = f.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; };
  // A click that reads (LEARNINGS): travel on ease-out, rest >= 0.25 s on the target, press 0.15 s, result after release.
  const click = (cur, target, lt, t0, from) => {
    const a = tween(lt, t0, 0.8, ease.out), press = lt >= t0 + 1.05 && lt < t0 + 1.2;
    const tx = target.x + target.w * 0.55, ty = target.y + target.h * 0.55;
    S(cur, { transform: `translate(${lerp(from.x, tx, a)}px,${lerp(from.y, ty, a)}px) scale(${press ? 0.92 : 1})`, opacity: lt >= t0 ? 1 : 0 });
    return { press, after: lt >= t0 + 1.2 };
  };
  // A state change inside a product panel crossfades, never cuts (LEARNINGS). el's [data-m] children are its states,
  // stacked in one grid cell so nothing jumps: `m` is the state now, `from` the one before, `since` when it changed.
  const swap = (el, m, from, since, lt) => {
    const q = from && from !== m ? tween(lt, since, Timing.SWAP, ease.inOut) : 1;
    S(el, { display: 'grid' });
    el.querySelectorAll(':scope > [data-m]').forEach(e => { const o = e.dataset.m === m ? q : e.dataset.m === from ? 1 - q : 0;
      S(e, { gridArea: '1/1', opacity: o, visibility: o > 0 ? 'visible' : 'hidden' }); });
  };
  const mix = (q, a = 'var(--foreground)', b = 'var(--muted-foreground)') => `color-mix(in oklch, ${a} ${(q * 100).toFixed(1)}%, ${b})`;
  const MO = (window.KIT_META && KIT_META.motion) || {}; // product motion timings, read from starty-web by bin/kit-refresh
  // Rows that land: height opens on the product arrival curve, the row rises and fades in (the panel grows, never jumps)
  const land = (w, lt, at) => { const q = tween(lt, at, 0.42, M.bezier(0.2, 0, 0, 1)); w.style.height = ''; const h = w.scrollHeight;
    S(w, { height: q < 1 ? h * q + 'px' : '', overflow: q < 1 ? 'hidden' : '', opacity: clamp(q * 1.6), transform: `translateY(${(1 - q) * 10}px)` }); return q; };
  const pressRec = []; // [{t, shot}] read by bin/lint to check the cursor tip lands inside its target
  const uiZoom = (panelW, frac) => Math.min((NW ? 0.88 : frac) * W / panelW, (V ? 0.5 : 0.78) * H / 300 * 2);

  // ── shot types: build(f, p, s) once; render(f, lt, d, p, s) every frame; key: when to shoot the storyboard still ──
  const T = {};
  T.title = {
    build(f, p) {
      const text = String(p.text), k0 = p.key ? text.indexOf(p.key) : -1, k1 = k0 + String(p.key || '').length;
      let n = 0; // words never break; each letter knows its index in the text, for the key word
      const words = text.split(' ').map(w => `<span style="white-space:nowrap;display:inline-block">${[...w].map(c => { const i = n++; return `<span class="l${i >= k0 && i < k1 && k0 >= 0 ? (p.dark ? ' gt' : ' kw') : ''}" style="display:inline-block">${esc(c)}</span>`; }).join('')}</span>${(n++, '')}`).join(' ');
      f.innerHTML = div('ctr', div('disp', words, `font-size:${(p.size || (V ? 170 : 200)) * u}px;white-space:${V ? 'normal' : 'nowrap'};${V ? `max-width:${0.86 * W}px;line-height:1.02` : ''}`) + (p.sub ? div('sub', esc(p.sub), `font-size:${40 * u}px;margin-top:${36 * u}px`) : ''));
      const d = f.querySelector('.disp'); if (!V) fit(d, W * 0.88); // lime gradient only on dark; never lime text on white
    },
    render(f, lt) {
      f.querySelectorAll('.l').forEach((l, i) => { const q = tween(lt, 0.1 + i * 0.035, 0.5); S(l, { opacity: q, filter: `blur(${(1 - q) * 14 * u}px)`, transform: `translateY(${(1 - q) * 20 * u}px)` }); });
      S(f.querySelector('.sub'), { opacity: tween(lt, 0.6, 0.4) });
    },
    key: d => d * 0.85,
  };
  T.prompt = {
    build(f, p, s) {
      const home = p.surface !== 'workspace';
      const part = home ? Kit.html('home-prompt', { text: '' }) : Kit.html('workspace-composer', { text: '' });
      const greet = home && p.greeting ? `<div style="margin-bottom:24px">${Kit.html('home-greeting', { text: p.greeting })}</div>` : '';
      const pw = NW ? 420 : 640;
      f.innerHTML = div('ctr', `<div class="ui" style="width:${pw}px;zoom:${NW ? 0.9 * W / pw : uiZoom(640, 0.56)}">${greet}${part}</div>`) + `<div class="cur">${CURSOR}</div>`;
      const box = home ? f.querySelector('[data-slot=text]') : f.querySelector('textarea');
      box.dataset.typing = '1';
      const btns = f.querySelectorAll('form button'); s.target = btns[btns.length - 1];
      s.target.dataset.pressTarget = '1';
    },
    render(f, lt, d, p, s) {
      const box = f.querySelector('[data-typing]'), txt = typed(p.text, lt, 0.4);
      if (box.tagName === 'TEXTAREA') box.value = txt; else box.textContent = txt;
      const t0 = 0.4 + p.text.length / Timing.TYPE + 0.3;
      if (!s.tr) s.tr = rel(s.target, f);
      const c = click(f.querySelector('.cur'), s.tr, lt, t0, { x: W * 0.82, y: H * 0.9 });
      S(s.target, { transform: `scale(${c.press ? 0.94 : 1})` });
      s.pressAt = t0 + 1.12;
      if (!s.focus) s.focus = [{ t: 0, el: box }, { t: t0 - 0.2, el: s.target, z: 1.12 }];
    },
    key: (d, p) => 0.4 + p.text.length / Timing.TYPE + 0.2,
  };
  T.macro = { // the user's reference frame (LEARNINGS: macro click frame spec), scaled to the format
    build(f) {
      const k = V ? W / 1700 : u;
      f.innerHTML = `<div style="position:absolute;inset:0;background:linear-gradient(#f6f6f4 0%,#f3f3ef 18%,#dce9a6 38%,#c3dd48 52%,#93a83a 68%,#4f5b25 82%,#16160f 100%)"></div>
<div style="position:absolute;left:${-40 * k}px;top:${-40 * k}px;width:${1583 * k}px;height:${908 * k}px;border-radius:0 0 ${390 * k}px 0;background:linear-gradient(#eef2dc,#849635)"></div>
<div style="position:absolute;left:0;top:0;width:${1506 * k}px;height:${829 * k}px;border-radius:0 0 ${325 * k}px 0;background:#fdfdfd"></div>
<div style="position:absolute;left:${365 * k}px;top:${223 * k}px;width:${432 * k}px;height:${432 * k}px;border-radius:50%;box-shadow:0 0 0 ${12 * k}px #ebebeb inset;display:grid;place-items:center">
<svg width="${226 * k}" height="${226 * k}" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4"/></svg></div>
<div class="send" data-press-target="1" style="position:absolute;left:${854 * k}px;top:${223 * k}px;width:${432 * k}px;height:${432 * k}px;border-radius:50%;background:#1e1e1e;box-shadow:0 0 0 ${12 * k}px #e3e3e3;display:grid;place-items:center">
<svg width="${210 * k}" height="${210 * k}" viewBox="0 0 24 24" fill="none" stroke="#b5d334" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></div>
<div class="cur" style="width:${202 * k}px;height:${320 * k}px">${CURSOR}</div><div class="flood" style="position:absolute;inset:0;background:#c9f04f"></div>`;
      f.dataset.k = k;
    },
    render(f, lt, d, p, s) {
      const k = +f.dataset.k, a = tween(lt, 0, 0.45, ease.out), press = lt > 0.5 && lt < 0.68;
      S(f.querySelector('.cur'), { transform: `translate(${lerp(1500 * k, 1133 * k, a)}px,${lerp(900 * k, 491 * k, a)}px) scale(${press ? 0.93 : 1})` });
      S(f.querySelector('.send'), { transform: `scale(${press ? 0.94 : 1})` });
      const r = tween(lt, 0.72, d - 0.72, ease.expo) * Math.hypot(W, H) * 1.1;
      S(f.querySelector('.flood'), { clipPath: `circle(${r}px at ${1070 * k}px ${439 * k}px)` });
      s.pressAt = 0.59;
    },
    key: () => 0.5,
  };
  T.plan = { // Starty's chat column: the thinking states, then the plan (Timing.plan has the product order and timing)
    build(f, p) {
      const stages = ['sending', 'received', ...(p.first ? ['project-created'] : []), 'starting'];
      const marks = ['1', '2', 'idle'].map(m => `<span data-mk="${m}" style="display:none">${Kit.html('turn-mark-' + m)}</span>`).join('');
      const labels = stages.map(st => `<span data-lb="${st}" style="display:none">${Kit.html('turn-label-' + st)}</span>`).join('');
      const steps = (p.steps || []).map((x, i) => `<li data-i="${i}">${['pending', 'running', 'done'].map(m => `<div data-m="${m}">${Kit.html('plan-step-' + m, { title: x })}</div>`).join('')}</li>`).join('');
      f.innerHTML = div('ctr', `<div class="ui win" style="width:440px;box-sizing:border-box;padding:22px 22px 26px;zoom:${uiZoom(440, 0.44)};display:flex;flex-direction:column;gap:16px">
        <div style="display:flex;justify-content:flex-end">${Kit.html('request-bubble', { text: p.ask || '' })}</div>
        <div class="sw" style="position:relative;overflow:hidden"><div class="hd" style="position:absolute;left:0;right:0;top:0">${Kit.html('turn-header', { children: marks + labels })}</div>
        <div class="rp">
          <div class="pl"><div class="hb"><div data-m="run" data-h="run">${Kit.html('plan-head-running', { title: 'Plan', progress: '' })}</div><div data-m="done" data-h="done">${Kit.html('plan-head-done', { title: 'Plan', progress: '' })}</div></div>
          <ul style="list-style:none;margin:10px 0 0;padding:0 0 0 2px;display:flex;flex-direction:column;gap:9px">${steps}</ul></div></div></div></div>`, `justify-content:flex-start;padding-top:${(V ? 0.3 : 0.2) * H}px`);
    }, // top-anchored: the column grows downward as the reply arrives, like the product's chat
    render(f, lt, d, p, s, t0) {
      const k = Timing.plan(p), n = (p.steps || []).length, b = f.querySelector('.ui'), show = (e, on) => S(e, { display: on ? '' : 'none' });
      const a = sp(lt, 0); S(b, { transform: `translateY(${(1 - a) * 40}px)`, opacity: clamp(a * 2) });
      // header: stage label + the mark building layer by layer, each landed layer animating from its own landing time
      // handover (smooth, never a cut): header fades up and out, the card eases open to the plan's height on the product's
      // arrival curve, the plan head and rows fade up one after another
      const hd = f.querySelector('.hd'), rp = f.querySelector('.rp'), sw = f.querySelector('.sw'), R = k.reply;
      const xo = tween(lt, R - 0.1, 0.25), open = tween(lt, R - 0.05, 0.5, M.bezier(0.2, 0, 0, 1));
      S(hd, { opacity: lt < k.stages.sending ? 0 : 1 - xo, transform: `translateY(${-6 * xo}px)` });
      const rise = (e, at) => { const q = tween(lt, at, 0.3, ease.out); S(e, { opacity: q, transform: `translateY(${(1 - q) * 8}px)` }); };
      rise(f.querySelector('.hb'), R + 0.05);
      f.querySelectorAll('li[data-i]').forEach((li, i) => rise(li, R + 0.12 + i * 0.05));
      const stage = Object.keys(k.stages).filter(st => lt >= k.stages[st]).pop() || 'sending';
      f.querySelectorAll('[data-lb]').forEach(e => show(e, e.dataset.lb === stage));
      const mk = lt < k.lands[1] ? '1' : lt < k.lands[2] ? '2' : 'idle';
      f.querySelectorAll('[data-mk]').forEach(e => { show(e, e.dataset.mk === mk);
        e.querySelectorAll('svg > g').forEach((g, i) => { const L = k.lands[i] ?? k.lands[0]; g.dataset.t0 = t0 + L;
          // product: the dashed placeholder stays under a landing layer until it lands (a delayed visibility transition)
          S(g.firstElementChild, { visibility: lt >= L && lt < L + 0.7 ? 'visible' : '' }); }); });
      // reply: the product's plan trace alone (title "Plan", N of M); steps tick one STEP apart
      const done = k.doneAt.filter(x => lt >= x).length, fin = n > 0 && lt >= k.done;
      const hb = f.querySelector('.hb'); swap(hb, fin ? 'done' : 'run', fin ? 'run' : null, k.done, lt);
      hb.querySelectorAll('[data-slot=trace-description]').forEach(x => x.textContent = `${done} of ${n}`);
      f.querySelectorAll('li[data-i]').forEach(li => { const i = +li.dataset.i, go = i ? k.doneAt[i - 1] : k.steps;
        const m = lt >= k.doneAt[i] ? 'done' : lt >= go ? 'running' : 'pending';
        swap(li, m, m === 'done' ? 'running' : m === 'running' ? 'pending' : null, m === 'done' ? k.doneAt[i] : go, lt); });
      if (!s.focus) s.focus = [{ t: 0, el: f.querySelector('.hd') }, { t: k.reply, el: f.querySelector('.pl') },
        ...(p.steps || []).map((_, i) => ({ t: i ? k.doneAt[i - 1] : k.steps, el: f.querySelector(`li[data-i="${i}"]`) }))];
      // measured after the states are set (transforms don't change layout heights), so the card opens to exactly the plan
      S(sw, { height: lerp(hd.offsetHeight, rp.offsetHeight, open) + 'px' });
    },
    key: (d, p) => { const k = Timing.plan(p); return k.steps + (p.steps || []).length * Timing.STEP * 0.6; },
  };
  T.setup = { // Setup: launch bar fills while rows flip from todo to done
    build(f, p) {
      const rows = (p.rows || []).map((r, i) => `<div data-i="${i}">${['todo', 'done'].map(m => `<div data-m="${m}">${Kit.html('setup-row-' + m, { name: r.name, line: r.line })}</div>`).join('')}</div>`).join('');
      f.innerHTML = div('ctr', `<div class="ui win" style="width:560px;padding:28px;zoom:${uiZoom(560, 0.5)}">
        <div style="font-size:20px;font-weight:600;letter-spacing:-.02em;margin-bottom:14px">${esc(p.title || 'Get ready to launch')}</div>${Kit.html('launch-steps-bar', { label: '' })}
        <ul style="list-style:none;margin:16px 0 0;padding:0">${rows}</ul></div>`);
    },
    render(f, lt, d, p, s) {
      const n = (p.rows || []).length, at = Timing.rowsAt(p, 0.6, Timing.STEP), done = at.filter(x => lt >= x).length;
      const a = sp(lt, 0); S(f.querySelector('.ui'), { transform: `translateY(${(1 - a) * 40}px)`, opacity: clamp(a * 2) });
      f.querySelectorAll('[data-i]').forEach(r => { const i = +r.dataset.i, on = lt >= at[i]; swap(r, on ? 'done' : 'todo', on ? 'todo' : null, at[i], lt); });
      // a segment fills when enough rows are done, over the product's own segment transition (launch-step-segment)
      const segs = f.querySelectorAll('[role=progressbar] > span'), sw = (MO.launchSegment?.ms || 300) / 1000;
      segs.forEach((g, j) => { const r = at.findIndex((_, i) => j < Math.round((i + 1) / n * segs.length));
        S(g, { backgroundColor: mix(r < 0 ? 0 : tween(lt, at[r], sw, ease.linear), 'var(--foreground)', 'var(--accent)') }); });
      f.querySelectorAll('.tabular-nums').forEach(e => e.textContent = `${done} of ${n}`);
      if (!s.focus) s.focus = [{ t: 0, el: f.querySelector('[role=progressbar]') }, ...at.map((t, i) => ({ t: t - 0.3, el: f.querySelector(`[data-i="${i}"]`) }))];
    },
    key: (d, p) => d - 0.5,
  };
  T.table = { // Revenue payments or Users people, rows landing one by one
    build(f, p) {
      const part = p.kind === 'people' ? 'person-row' : 'payment-row';
      const rows = (p.rows || []).map(r => `<div class="rw">${Kit.html(part, { ...r, initials: r.initials || String(r.name || '?').split(' ').map(w => w[0]).join('').slice(0, 2) })}</div>`).join('');
      const tw = NW ? 470 : 760; // vertical: a narrower panel so the real rows read on a phone
      f.innerHTML = div('ctr', `<div class="ui win" style="width:${tw}px;padding:24px 28px;zoom:${NW ? 0.9 * W / tw : uiZoom(760, 0.66)}">
        <div style="display:flex;align-items:center;gap:10px;font-size:20px;font-weight:600;letter-spacing:-.02em;margin-bottom:8px">${icon(SECTION_ICON[p.kind === 'people' ? 'users' : 'revenue'])}${esc(p.title || (p.kind === 'people' ? 'Users' : 'Payments'))}</div>
        ${Kit.html('grid-table', { children: rows })}</div>`);
    },
    render(f, lt, d, p, s) {
      const a = sp(lt, 0); S(f.querySelector('.ui'), { transform: `translateY(${(1 - a) * 40}px)`, opacity: clamp(a * 2) });
      const at = Timing.rowsAt(p, 0.6, 0.35);
      f.querySelectorAll('.rw').forEach((r, i) => { const q = sp(lt, at[i], 220); S(r, { opacity: clamp(q * 1.5), transform: `translateY(${(1 - q) * 18}px)` }); });
      if (!s.focus) s.focus = [{ t: 0, el: f.querySelector('.ui') }, ...at.map((t, i) => ({ t, el: f.querySelectorAll('.rw')[i] }))];
    },
    key: d => d - 0.6,
  };
  T.count = { // one result as a giant number; optional question bubble first
    build(f, p) {
      f.innerHTML = div('ctr', (p.ask ? `<div class="ui q" style="zoom:${1.9 * u};margin-bottom:${40 * u}px">${Kit.html('request-bubble', { text: p.ask })}</div>` : '') +
        div('disp num', '0', `font-size:${(V ? 220 : 260) * u}px`) + div('sub lab', esc(p.label || ''), `font-size:${(V ? 46 : 40) * u}px;margin-top:${28 * u}px`));
    },
    render(f, lt, d, p) {
      const t0 = p.ask ? 1.4 : 0.3, v = (+p.value || 0) * ease.out(clamp((lt - t0) / 1.6));
      const n = f.querySelector('.num'), dec = String(p.value).includes('.') ? String(p.value).split('.')[1].length : 0;
      n.textContent = (p.prefix || '') + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (p.suffix || '');
      S(n, { opacity: lt >= t0 ? 1 : 0 }); S(f.querySelector('.lab'), { opacity: tween(lt, t0 + 0.9, 0.4) });
      const q = f.querySelector('.q'); if (q) { const a = sp(lt, 0); S(q, { opacity: clamp(a * 2), transform: `translateY(${(1 - a) * 20}px)` }); }
    },
    key: d => d - 0.4,
  };
  T.tabs = { // workspace section tabs, the pill slides to a section (product: 340 ms, cubic-bezier(.32,.72,0,1))
    build(f, p) { f.innerHTML = div('ctr', `<div class="ui" style="zoom:${(V ? 0.86 * W / 620 : 2.4 * u)}">${Kit.html('section-tabs')}</div>`); },
    render(f, lt, d, p, s) {
      const nav = f.querySelector('nav'), pill = nav.querySelector('[data-slot=pill]');
      const z = nav.parentElement;
      if (!s.z) { z.style.zoom = 1; s.z = V ? 2.6 * u : Math.min(0.92 * W / nav.offsetWidth, 3.1 * u); z.style.zoom = s.z; if (V) z.dataset.crop = '1'; } // vertical: close crop
      const tab = k => nav.querySelector(`[data-tab=${k}]`), A = tab(p.from || 'build'), B = tab(p.to || 'revenue');
      if (!A || !B) return;
      const q = tween(lt, 0.6, (MO.tabPill?.ms || 340) / 1000, ease.pill), x = lerp(A.offsetLeft, B.offsetLeft, q), w = lerp(A.offsetWidth, B.offsetWidth, q);
      S(pill, { left: x + 'px', width: w + 'px' });
      if (V) S(z, { transform: `translateX(${(nav.offsetWidth / 2 - (x + w / 2))}px)` }); // keep the pill centred
      nav.querySelectorAll('[data-tab]').forEach(e => S(e, { color: e === B ? mix(q) : e === A ? mix(1 - q) : '' }));
    },
    key: d => d - 0.4,
  };
  T.app = { // the built app arrives (product app-arrival: 350 ms, cubic-bezier(.2,0,0,1))
    build(f, p) {
      const w = V ? 0.86 * W : 0.62 * W, h = w * (V ? 1.5 : 0.62);
      f.innerHTML = div('ctr', `<div class="win ap" style="width:${w}px;height:${h}px;display:flex;flex-direction:column">
        <div style="height:${46 * u}px;display:flex;align-items:center;justify-content:center;border-bottom:1px solid #ededed;font:${18 * u}px G,sans-serif;color:#5d5d5d"><span style="background:#f7f7f7;border-radius:99px;padding:${6 * u}px ${18 * u}px">${esc(p.url || 'yourapp.starty.app')}</span></div>
        <div style="flex:1;background:#f7f7f7 ${p.image ? `url(${p.image}) top center/cover` : ''}"></div></div>`) + (p.caption ? `<div class="sub" style="position:absolute;left:0;right:0;bottom:${(V ? 200 : 60) * u}px;font-size:${40 * u}px">${esc(p.caption)}</div>` : '');
    },
    render(f, lt) { const q = tween(lt, 0.3, 0.35, M.bezier(0.2, 0, 0, 1)); S(f.querySelector('.ap'), { transform: `translateX(${(1 - q) * W * 0.12}px)`, opacity: q }); S(f.querySelector('.sub'), { opacity: tween(lt, 0.9, 0.4) }); },
    key: d => d - 0.5,
  };
  T.bento = { // recap: mixed tile sizes, one dark hero tile, each tile = section icon + label + figure (LEARNINGS #6)
    build(f, p) {
      const tiles = p.tiles || [], cols = NW ? 2 : 4, gap = 22 * u, cw = (NW ? 0.86 * W : 0.8 * W);
      const html = tiles.map((t, i) => `<div class="tile ${t.hero ? 'hero' : ''}" style="grid-column:span ${t.hero ? 2 : 1};grid-row:span ${t.hero && !NW ? 2 : 1}">
        <div class="lab">${t.section ? icon(SECTION_ICON[t.section] || 'sparkles') : ''}${esc(t.label || '')}</div><div class="num" data-v="${t.value ?? ''}" data-p="${esc(t.prefix || '')}" data-s="${esc(t.suffix || '')}">${esc(t.text || '')}</div></div>`).join('');
      f.innerHTML = div('ctr', `<div class="bg" style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:${(V ? 300 : NW ? 210 : 250) * u}px;gap:${gap}px;width:${cw}px">${html}</div>`);
    },
    render(f, lt) {
      f.querySelectorAll('.tile').forEach((t, i) => { const q = sp(lt, 0.2 + i * 0.12, 200); S(t, { opacity: clamp(q * 1.6), transform: `scale(${0.92 + 0.08 * q})` });
        const n = t.querySelector('.num'); if (n.dataset.v !== '') n.textContent = n.dataset.p + Math.round(+n.dataset.v * ease.out(clamp((lt - 0.5 - i * 0.12) / 1.3))).toLocaleString('en-US') + n.dataset.s; });
    },
    key: d => d - 0.4,
  };
  T.agent = { // another agent's desktop app (Claude) using Starty through the @Starty mention pill
    build(f, p) {
      const tools = (p.tools || []).map(x => `<div class="tool"><span class="sm"><i class="mk" style="width:14px;height:14px"></i></span><span>starty · ${esc(x)}</span><span class="st"><span data-m="run">running…</span><span data-m="done">✓ done</span></span></div>`).join('');
      f.innerHTML = div('ctr', `<div class="claude" style="width:720px;height:560px;zoom:${uiZoom(720, 0.56)};display:flex;flex-direction:column">
        <div class="tb"><span class="tl"><i></i><i></i><i></i></span>Claude</div>
        <div style="flex:1;padding:24px 34px;display:flex;flex-direction:column;gap:12px"><div class="ub">${esc(p.ask)} <span class="mention"><i class="mk"></i>Starty</span></div>
        <div class="as">${esc(p.reply || 'On it — building it with Starty.')}</div>${tools}
        <div class="comp"><span class="ty"></span> <span class="mention pl"><i class="mk"></i>Starty</span><div class="send"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></div></div></div></div>`) + `<div class="cur">${CURSOR}</div>`;
      f.querySelector('.send').dataset.pressTarget = '1';
    },
    render(f, lt, d, p, s) {
      const tEnd = 0.4 + p.ask.length / Timing.TYPE, sent = lt >= tEnd + 1.2;
      f.querySelector('.ty').textContent = sent ? '' : typed(p.ask, lt, 0.4);
      const pq = sp(lt, tEnd); S(f.querySelector('.pl'), { opacity: sent ? 0 : clamp(pq * 2), transform: `scale(${pq})`, display: 'inline-block' });
      if (!s.tr) s.tr = rel(f.querySelector('.send'), f);
      const c = click(f.querySelector('.cur'), s.tr, lt, tEnd + 0.05, { x: W * 0.85, y: H * 0.95 }); s.pressAt = tEnd + 1.17;
      S(f.querySelector('.cur'), { opacity: sent ? 0 : lt >= tEnd ? 1 : 0 });
      S(f.querySelector('.ub'), { opacity: sent ? 1 : 0 }); S(f.querySelector('.as'), { opacity: tween(lt, tEnd + 1.5, 0.3) });
      f.querySelectorAll('.tool').forEach((t, i) => { const at = tEnd + 1.8 + i * Timing.STEP; S(t, { opacity: lt >= at ? 1 : 0 });
        const ok = lt >= at + Timing.STEP * 0.9; swap(t.querySelector('.st'), ok ? 'done' : 'run', ok ? 'run' : null, at + Timing.STEP * 0.9, lt); });
      if (!s.focus) s.focus = [{ t: 0, el: f.querySelector('.comp') }, ...[...f.querySelectorAll('.tool')].map((el, i) => ({ t: tEnd + 1.8 + i * Timing.STEP, el }))];
    },
    key: (d, p) => d - 0.5,
  };
  const ROW_PART = { emails: r => 'email-row-' + (r.tone || 'success'), analytics: r => r.fresh === false ? 'event-row' : 'event-row-fresh', revenue: () => 'payment-row', users: () => 'person-row' };
  T.page = { // a whole workspace page: section tabs, the real page header, rows landing (live: newest on top, fresh flash)
    build(f, p) {
      const sec = p.section, grid = sec === 'revenue' || sec === 'users', pw = NW ? 480 : 860; // square/4:5/9:16: the phone-width page
      const rows = (p.rows || []).map((r, i) => `<div class="rw" data-i="${i}">${Kit.html(ROW_PART[sec](r), { ...r, initials: r.initials || String(r.name || '?').split(' ').map(w => w[0]).join('').slice(0, 2) })}</div>`);
      const list = (p.live ? rows.reverse() : rows).join('');
      f.innerHTML = div('ctr', `<div class="ui win" style="width:${pw}px;zoom:${NW ? 0.92 * W / pw : uiZoom(860, 0.72)}">
        <div class="bar" style="display:flex;justify-content:center;padding:10px 14px;border-bottom:1px solid var(--border)">${Kit.html('section-tabs')}</div>
        <div style="padding:26px 30px 22px">${Kit.html('page-header', { title: p.title || sec[0].toUpperCase() + sec.slice(1), description: p.description || '' })}
        <div class="ls" style="margin-top:18px">${grid ? Kit.html('grid-table', { children: list }) : list}</div></div></div>`, `justify-content:flex-start;padding-top:${(V ? 0.22 : 0.1) * H}px`);
      if (W / H < 1.5) f.querySelector('.bar').style.display = 'none'; // only wide frames show the tab strip; the page header says where we are
    },
    render(f, lt, d, p, s, t0) {
      const a = sp(lt, 0); S(f.querySelector('.ui'), { transform: `translateY(${(1 - a) * 40}px)`, opacity: clamp(a * 2) });
      const nav = f.querySelector('nav'), tab = nav && nav.querySelector(`[data-tab=${p.section}]`);
      if (tab) { S(nav.querySelector('[data-slot=pill]'), { left: tab.offsetLeft + 'px', width: tab.offsetWidth + 'px' }); S(tab, { color: 'var(--foreground)' }); }
      const at = Timing.rowsAt(p, 0.9, 0.45);
      f.querySelectorAll('.rw').forEach(w => { const i = +w.dataset.i; land(w, lt, at[i]); w.dataset.t0 = t0 + at[i]; }); // fresh flash runs from its landing
      if (!s.focus) s.focus = [{ t: 0, el: f.querySelector('.ui') }, ...at.map((t, i) => ({ t, el: f.querySelector(`.rw[data-i="${i}"]`), z: 1.18 }))];
    },
    key: d => d - 0.6,
  };
  T.support = { // Starty drafts a support reply; the founder approves it (Send)
    build(f, p, s) {
      const pw = NW ? 440 : 560;
      f.innerHTML = div('ctr', `<div class="ui" style="width:${pw}px;zoom:${NW ? 0.9 * W / pw : uiZoom(560, 0.5)}">${Kit.html('support-draft', { email: p.email || '', text: '' })}</div>`) + `<div class="cur">${CURSOR}</div>`;
      s.target = [...f.querySelectorAll('button')].find(b => /Send/.test(b.textContent)); s.target.dataset.pressTarget = '1';
    },
    render(f, lt, d, p, s) {
      const k = Timing.support(p), a = sp(lt, k.arrive); S(f.querySelector('.ui'), { transform: `translateY(${(1 - a) * 40}px)`, opacity: clamp(a * 2) });
      f.querySelector('textarea').value = String(p.text).slice(0, Math.floor(clamp((lt - k.write) * Timing.TYPE * 2.2, 0, p.text.length)));
      if (!s.tr) s.tr = rel(s.target, f);
      const c = click(f.querySelector('.cur'), s.tr, lt, k.press - 1.05, { x: W * 0.85, y: H * 0.95 });
      S(s.target, { transform: `scale(${c.press ? 0.94 : 1})` }); s.pressAt = k.press + 0.07;
      if (!s.focus) s.focus = [{ t: 0, el: f.querySelector('textarea') }, { t: k.press - 1.2, el: s.target, z: 1.2 }];
    },
    key: d => d - 1.2,
  };
  T.kinetic = { // kinetic type: one word per beat rolls in, the last one lands (dark treatment: lime gradient key word)
    build(f, p) {
      const fs = (V ? 150 : 200) * u, lh = fs * 1.2;
      const ws = (p.words || []).map((w, i) => `<span class="kw1" data-i="${i}" style="position:absolute;left:0;right:0;text-align:center"><b class="${p.key && w.includes(p.key) ? (p.dark ? 'gt' : 'kw') : ''}" style="display:inline-block;font-weight:inherit;white-space:nowrap">${esc(w)}</b></span>`).join('');
      f.innerHTML = div('ctr', `<div class="disp" data-lh="${lh}" style="position:relative;width:100%;overflow:hidden;height:${lh}px;font-size:${fs}px;line-height:${lh}px">${ws}</div>`);
      f.querySelectorAll('.kw1').forEach(e => { let z = fs; while (e.firstElementChild.offsetWidth > W * 0.88 && z > 20) e.style.fontSize = (z *= 0.95) + 'px'; });
    },
    render(f, lt, d, p) {
      const b = p.beat || 0.42, n = (p.words || []).length;
      const lh = +f.querySelector('.disp').dataset.lh; // slot roll: the old word and the new one move one line together
      f.querySelectorAll('.kw1').forEach(e => { const i = +e.dataset.i, t = 0.3 + i * b, qi = tween(lt, t, 0.3, ease.expo), qo = i < n - 1 ? tween(lt, t + b, 0.3, ease.expo) : 0;
        S(e, { opacity: lt >= t ? 1 : 0, transform: `translateY(${(1 - qi) * lh - qo * lh}px)`, filter: `blur(${Math.min(1, (1 - qi) + qo) * 6 * u}px)` }); });
    },
    key: d => d - 0.3,
  };
  // ── shots from the ADDX study (STUDY.md / TEMPLATES.md §8) ───────────────────────────
  const hold = n => clamp(1.45 + 0.012 * n, 1.2, 2.0); // how long a line stays readable (n=213 ADDX lines)
  T.line = { // a narration/hook line ~5 % H: per word (0.15 s punch / 0.45 s calm) or typed; key word, value chips, two tiers, selection box
    build(f, p) {
      const fs = (p.size || (p.lead ? (V ? 9 : 8) : V ? 6 : 5)) / 100 * H, words = String(p.text).split(' '); // two-tier: lead ~2 % H over a key ~8 % H
      const chip = w => (p.chips || []).find(c => c.word === w.replace(/[.,!?]/g, ''));
      const html = words.map((w, i) => { const c = chip(w), k = p.key && w.includes(p.key);
        return `<span class="w" data-i="${i}" style="display:inline-block;white-space:nowrap;position:relative"><span class="${k ? (p.dark ? 'gt' : 'kw') : ''}">${esc(w)}</span>${c ? ` <span class="mention ch" data-v="${c.value ?? ''}" data-to="${c.to ?? ''}" data-p="${esc(c.prefix || '')}" data-s="${esc(c.suffix || '')}">${esc(c.text ?? c.value ?? '')}</span>` : ''}${k && p.box ? '<i class="bx"></i>' : ''}</span>`; }).join(' ');
      const lead = p.lead ? div('sub ld', esc(p.lead), `font-size:${0.28 * fs}px;margin-bottom:${0.12 * fs}px;color:inherit;opacity:.7`) : '';
      f.innerHTML = div('ctr', lead + div('disp ln', html + (p.reveal === 'type' ? '<i class="crt" style="display:inline-block;width:.06em;height:.9em;background:currentColor;vertical-align:-.1em;margin-left:.04em"></i>' : ''),
        `font-size:${fs}px;line-height:1.15;letter-spacing:-.03em;white-space:normal;max-width:${(NW ? 0.86 : 0.74) * W}px`));
      f.querySelectorAll('.bx').forEach(b => Object.assign(b.style, { position: 'absolute', inset: '-.08em -.14em', border: `${1.5 * u}px dashed #2f7cf6`, borderRadius: '2px' }));
      if (p.behind === 'mark') f.firstElementChild.insertAdjacentHTML('afterbegin', `<i class="mk bh" style="position:absolute;width:${0.62 * H}px;height:${0.62 * H}px;opacity:.07"></i>`);
    },
    render(f, lt, d, p) {
      const gap = p.pace === 'punch' ? 0.15 : 0.45, ws = f.querySelectorAll('.w'), txt = String(p.text);
      S(f.querySelector('.ld'), { opacity: tween(lt, 0.1, 0.3) });
      if (p.reveal === 'type') { let n = Math.floor(clamp((lt - 0.2) * Timing.TYPE, 0, txt.length));
        ws.forEach(w => { const len = w.firstElementChild.textContent.length + 1; S(w, { opacity: n > 0 ? 1 : 0, clipPath: n >= len ? 'none' : `inset(0 ${100 - clamp(n / len) * 100}% 0 0)` }); n -= len; });
        S(f.querySelector('.crt'), { opacity: Math.floor(lt * 2.2) % 2 ? 0 : 1 }); }
      else ws.forEach((w, i) => { const q = tween(lt, 0.2 + i * gap, 0.3); S(w, { opacity: q, transform: `translateY(${(1 - q) * 16 * u}px)`, filter: `blur(${(1 - q) * 12 * u}px)` }); });
      const end = 0.2 + (p.reveal === 'type' ? txt.length / Timing.TYPE : ws.length * gap);
      f.querySelectorAll('.ch').forEach(c => { if (c.dataset.to !== '') { const q = tween(lt, end, 0.8, ease.expo); c.textContent = c.dataset.p + Math.round(lerp(+c.dataset.v, +c.dataset.to, q)).toLocaleString('en-US') + c.dataset.s; } });
      f.querySelectorAll('.bx').forEach(b => S(b, { clipPath: `inset(0 ${100 - tween(lt, end, 0.3) * 100}% 0 0)` }));
      S(f.querySelector('.bh'), { transform: `scale(${0.9 + 0.1 * sp(lt, end - 0.3)})` });
    },
    key: d => d - 0.3,
  };
  T.punch = { // 1–2 word cards cut on the beat; flip alternates light/dark; key word lime gradient only on dark
    build(f, p) {
      f.innerHTML = (p.words || []).map((w, i) => div('ctr pc', div('disp', esc(w), `font-size:${(V ? 150 : 180) * u}px;letter-spacing:-.05em`), `display:none`)).join('');
      f.querySelectorAll('.pc .disp').forEach(e => fit(e, W * 0.88));
    },
    render(f, lt, d, p, s) {
      const b = p.beat || 0.5, n = (p.words || []).length, i = clamp(Math.floor((lt - 0.05) / b), 0, n - 1);
      s.dark = p.flip ? (i % 2 === (p.dark ? 0 : 1)) : !!p.dark;
      f.querySelectorAll('.pc').forEach((c, j) => { S(c, { display: j === i ? 'flex' : 'none', transform: `scale(${1 + 0.04 * clamp((lt - i * b) / b)})` });
        const e = c.firstElementChild; e.className = 'disp' + (j === n - 1 && s.dark ? ' gt' : ''); });
    },
    key: d => d - 0.2,
  };
  T.chapter = { // 0.9 s section card: the Starty mark cropped by the frame edge, one word at ~17 % H
    build(f, p) {
      const m = 1.8 * H;
      f.innerHTML = `<i class="mk cm" style="position:absolute;width:${m}px;height:${m}px;left:${-0.62 * m}px;top:${(H - m) / 2}px"></i>` +
        div('ctr', div('disp cw', esc(p.word), `font-size:${(V ? 120 : 180) * u}px;margin-left:${V ? 0.2 * W : 0.18 * W}px`));
    },
    render(f, lt) { S(f.querySelector('.cm'), { transform: `translateX(${(1 - tween(lt, 0, 0.5, ease.expo)) * -80 * u}px)` });
      const q = tween(lt, 0.05, 0.35); S(f.querySelector('.cw'), { opacity: q, filter: `blur(${(1 - q) * 14 * u}px)` }); },
    key: d => d - 0.2,
  };
  T.focus = { // one kit part at 2.5–5×: the rest of the panel blurred behind it, optional lift, caption and press
    build(f, p, s) {
      const part = Kit.html(p.part, p.slots || {}), cap = p.caption ? div('sub fc', esc(p.caption), `position:absolute;${NW ? `left:0;right:0;top:${0.2 * H}px` : `left:${0.07 * W}px;top:50%;transform:translateY(-50%);width:${0.3 * W}px;text-align:left`};font-size:${(V ? 6 : 5) / 100 * H}px;color:inherit;letter-spacing:-.03em;line-height:1.15`) : '';
      f.innerHTML = `<div class="ctr"><div class="ui bk" style="width:620px;zoom:${1.7 * u};filter:blur(${(p.dof ?? 14) * u}px);opacity:.45">${part}${part}${part}</div></div>
        <div class="ctr" style="${p.caption && !NW ? `align-items:flex-end;padding-right:${0.08 * W}px` : ''}"><div class="ui fp" style="width:${p.width || 380}px;background:var(--background,#fff);border-radius:14px;padding:6px 12px">${part}</div></div>${cap}` + (p.press ? `<div class="cur">${CURSOR}</div>` : '');
      const fp = f.querySelector('.fp'), z = p.zoom || 3, avail = (p.caption && !NW ? 0.55 : 0.9) * W;
      s.z = Math.min(z * u, avail / (p.width || 380)); fp.style.zoom = s.z;
      if (p.press) { s.target = [...fp.querySelectorAll('button')].pop() || fp; s.target.dataset.pressTarget = '1'; }
    },
    render(f, lt, d, p, s) {
      const fp = f.querySelector('.fp'), a = sp(lt, 0, 160);
      S(fp, { transform: `scale(${0.82 + 0.18 * a})`, opacity: clamp(a * 2), boxShadow: p.lift !== false ? `0 ${24 * u}px ${48 * u}px rgba(0,0,0,${0.18 * a}), 0 0 0 ${2 * a}px rgba(201,240,79,.9)` : '' });
      S(f.querySelector('.bk'), { transform: `scale(${1.05 - 0.05 * tween(lt, 0, d)})` });
      S(f.querySelector('.fc'), { opacity: tween(lt, 0.4, 0.4) });
      if (p.press) { if (!s.tr) s.tr = rel(s.target, f); const t0 = Math.max(0.6, d - 1.6); const c = click(f.querySelector('.cur'), s.tr, lt, t0, { x: W * 0.8, y: H * 0.95 });
        S(s.target, { transform: `scale(${c.press ? 0.94 : 1})` }); s.pressAt = t0 + 1.12; }
    },
    key: d => d - 0.4,
  };
  T.marquee = { // a sentence travels in from the right and decelerates until its key word sits centred (olive)
    build(f, p) {
      f.innerHTML = div('ctr', `<div class="mq disp" data-crop="1" style="position:absolute;left:0;top:50%;white-space:nowrap;font-size:${(V ? 110 : 140) * u}px;transform:translateY(-50%)">${(p.words || []).map(w => `<span class="${w === p.key ? 'kw' : ''}" style="margin-right:.35em${w === p.key ? '' : ';opacity:.35'}">${esc(w)}</span>`).join('')}</div>`);
    },
    render(f, lt, d, p) {
      const mq = f.querySelector('.mq'), k = [...mq.children].find(e => e.classList.contains('kw')) || mq.lastElementChild;
      const end = W / 2 - (k.offsetLeft + k.offsetWidth / 2);
      S(mq, { transform: `translate(${lerp(W * 1.05, end, tween(lt, 0.1, 1.6, ease.expo))}px,-50%)` });
    },
    key: d => d - 0.3,
  };
  T.publish = { // web Publish: the deployment view (real PublishProgressBar + PublishStepList); stages tick, the bar fills, then live
    build(f, p) {
      const st = p.stages || Timing.PUBLISH, host = p.host || 'northwind.starty.app', pw = NW ? 420 : 460;
      const rows = st.map((x, i) => `<div data-i="${i}">${['pending', 'running', 'done'].map(m => `<div data-m="${m}">${Kit.html('publish-step-' + m, { label: x })}</div>`).join('')}</div>`).join('');
      f.innerHTML = div('ctr', `<div class="ui win" style="width:${pw}px;padding:22px;box-sizing:border-box;zoom:${NW ? 0.9 * W / pw : uiZoom(460, 0.42)};display:flex;flex-direction:column;gap:14px">
        <div class="hd" style="display:grid"><div data-m="run"><div style="font-size:16px;font-weight:500">Publishing ${esc(p.name || 'Northwind')}</div><div style="font-size:13px;color:var(--muted-foreground)">Live within a minute at ${esc(host)}</div></div>
        <div data-m="live"><div style="font-size:16px;font-weight:500">Published · ${esc(host)}</div><div style="font-size:13px;color:var(--muted-foreground)">See your live site</div></div></div>
        ${Kit.html('publish-bar', { label: st[0], step: `Step 1 of ${st.length}` })}<div class="sl" style="border-radius:10px;background:var(--muted);padding:12px"><ol style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px">${rows}</ol></div></div>`);
    },
    render(f, lt, d, p, s) {
      const st = p.stages || Timing.PUBLISH, k = Timing.publish(p), a = sp(lt, 0); S(f.querySelector('.ui'), { transform: `translateY(${(1 - a) * 40}px)`, opacity: clamp(a * 2) });
      const done = k.at.filter(x => lt >= x).length, cur = Math.min(st.length - 1, done);
      f.querySelectorAll('[data-i]').forEach(r => { const i = +r.dataset.i, go = i ? k.at[i - 1] : 0.4, m = lt >= k.at[i] ? 'done' : lt >= go ? 'running' : 'pending';
        swap(r, m, m === 'done' ? 'running' : m === 'running' ? 'pending' : null, m === 'done' ? k.at[i] : go, lt); r.querySelectorAll('ol').forEach(o => S(o, { margin: 0 })); });
      const bar = f.querySelector('[role=progressbar] > div'); S(bar, { width: `${lerp(done ? done - 1 : 0, done, tween(lt, k.at[Math.max(0, done - 1)] || 0, 0.5, ease.out)) / st.length * 100}%` });
      const lab = f.querySelector('[role=progressbar]').parentElement.querySelectorAll('span'); if (lab[0]) lab[0].textContent = st[cur]; if (lab[1]) lab[1].textContent = `Step ${cur + 1} of ${st.length}`;
      const live = lt >= k.live; swap(f.querySelector('.hd'), live ? 'live' : 'run', live ? 'run' : null, k.live, lt);
      if (!s.focus) s.focus = [{ t: 0, el: f.querySelector('[role=progressbar]') }, ...k.at.map((t, i) => ({ t: t - 0.3, el: f.querySelector(`[data-i="${i}"]`) })), { t: k.live - 0.2, el: f.querySelector('.hd') }];
    },
    key: (d, p) => Timing.publish(p).live + 0.6,
  };
  T.caps = { // web AI capabilities: the composer's Capabilities button → the "Add a capability" dialog (real kit parts: workspace
    // composer, popup, nav, SectionHeader, CapabilityRow, CircleAddButton, StatusPill). The backdrop dims (bg-black/30, 100 ms) and
    // the dialog zooms in (zoom-in-98, 180 ms), browse rows land, the cursor presses + on the one being added, Adding… → Added, then
    // "In your app" counts up. Catalogue defaults are the live one (2026-12-10). The dialog is wider than the frame can read, so the
    // camera punches in past the fill rule (no .ui class) and it is data-crop.
    build(f, p, s) {
      const CN = { agents: 5, image: 12, video: 14, audio: 6, vision: 4, text: 13, documents: 13, web: 8, ...(p.counts || {}) };
      const DEF = [
        ['agents', [['Conversational Agent', 'A professional conversational assistant that creates replies in your voice.'], ['Photo studio', 'Helps photographers and small shops get photos ready to sell.'],
          ['Study buddy', 'A patient study partner: explains topics, quizzes you and tracks progress.'], ['Travel planner', 'Plans trips: itineraries, packing ideas and destination tips.']]],
        ['image', [['Background remover', 'Removes the background from a photo and returns a clean cutout.'], ['Compress photos', 'Makes up to 20 photos smaller for upload or sharing.'],
          ['Image converter', 'Converts a photo to WebP, JPEG, PNG, AVIF or HEIC.'], ['Photo restore', 'Restores an old or damaged photo: recovers detail, colour and faces.']]],
        ['video', [['Compress video', 'Makes a video smaller, optionally to a target file size.'], ['Explainer Video', 'Turns a topic into a 28-second explainer video with voice-over.'],
          ['Image to video', 'Brings the person’s photo to life as a short video clip.'], ['Lip sync', 'Makes the person in a video speak a given audio track.']]],
        ['audio', [['Background music', 'Composes a music track from a description, e.g. calm piano.'], ['Even out loudness', 'Brings a recording to podcast loudness (-16 LUFS).'],
          ['Extract audio', 'Saves the soundtrack of a video as an MP3.'], ['Read aloud', 'Reads a text aloud in a natural voice and returns an MP3.']]]];
      const LAB = { agents: 'AI agents', image: 'Image', video: 'Video', audio: 'Voice and audio', vision: 'Vision', text: 'Text', documents: 'Documents', web: 'Web' };
      const secs = p.sections ? p.sections.map(x => [x.category, x.rows.map(r => [r.name, r.description || ''])]) : DEF.map(([c, r]) => [c, r.map(x => x.slice())]);
      const cat = p.category || 'image', sec = secs.find(x => x[0] === cat) || secs[0];
      let ti = p.add ? sec[1].findIndex(r => r[0] === p.add) : 0;
      if (ti < 0) { sec[1][0] = [p.add, p.description || '']; ti = 0; } else if (p.description) sec[1][ti][1] = p.description;
      let i = 0;
      const body = Kit.html('cap-browse', { children: secs.map(([c, rows]) => Kit.html('cap-section', { title: LAB[c] || c, count: CN[c] ?? rows.length,
        children: rows.map(([name, description], j) => { const icon = Kit.html('cap-icon-' + c, {}), n = i++;
          return c === sec[0] && j === ti ? `<div data-r="${n}" data-target style="display:grid;min-width:0">${['idle', 'pending', 'added'].map(m => `<div data-m="${m}" style="min-width:0">${Kit.html('cap-row-' + m, { name, description, icon })}</div>`).join('')}</div>`
            : `<div data-r="${n}">${Kit.html('cap-row-idle', { name, description, icon })}</div>`; }).join('') })).join('') });
      const all = Object.values(CN).reduce((a, b) => a + b, 0); s.inApp = p.inApp ?? 1;
      const zc = NW ? 0.94 * W / 1000 : Math.min(0.62 * W / 1000, 0.84 * H / 760);
      f.innerHTML = `<div class="ctr"><div class="cp" style="width:560px;zoom:${NW ? 0.9 * W / 560 : zc * 1.35};transform-origin:50% 100%">${Kit.html('workspace-composer', { text: '' })}</div></div>
        <div class="dim" style="position:absolute;inset:0;background:rgba(0,0,0,.3)"></div>
        <div class="ctr"><div class="cap" data-crop="1" style="width:1000px;height:760px;display:flex;zoom:${zc}">${Kit.html('cap-dialog-all', { n_in: s.inApp, n_all: all, ...Object.fromEntries(Object.entries(CN).map(([k, v]) => ['n_' + k, v])), children: body })}</div></div><div class="cur">${CURSOR}</div>`;
      const ta = f.querySelector('.cp textarea'); if (ta) ta.placeholder = 'Ask Starty to build or change anything…';
      S(f.querySelector('[data-slot=dialog-content]'), { height: '100%', maxHeight: 'none', width: '100%' });
      s.btn = [...f.querySelectorAll('.cp button')].find(b => /Capabilities/.test(b.textContent)) || f.querySelector('.cp button');
      s.target = f.querySelector('[data-target] [data-m=idle] button') || f.querySelector('[data-target]'); s.target.dataset.pressTarget = '1';
      s.nav = f.querySelector('nav a'); s.count = s.nav && s.nav.lastElementChild;
    },
    render(f, lt, d, p, s) {
      const k = Timing.caps(p), o = tween(lt, k.open, 0.18, M.bezier(0.16, 1, 0.3, 1)), cur = f.querySelector('.cur'); // DialogContent: zoom-in-98, 180 ms
      S(f.querySelector('.dim'), { opacity: tween(lt, k.open, 0.1) }); S(f.querySelector('.cap'), { transform: `scale(${0.98 + 0.02 * o})`, opacity: o, visibility: lt >= k.open ? 'visible' : 'hidden' });
      S(f.querySelector('.cp'), { visibility: lt < k.open + 0.2 ? 'visible' : 'hidden' }); // covered by the dialog once it is open
      f.querySelectorAll('[data-r]').forEach(r => land(r, lt, k.land(+r.dataset.r)));
      const m = lt >= k.added ? 'added' : lt >= k.pending ? 'pending' : 'idle';
      swap(f.querySelector('[data-target]'), m, m === 'added' ? 'pending' : m === 'pending' ? 'idle' : null, m === 'added' ? k.added : k.pending, lt);
      if (!s.tb) s.tb = rel(s.btn, f);
      if (lt < k.t0) { const c = click(cur, s.tb, lt, k.c0, { x: W * 0.8, y: H * 0.95 }); S(s.btn, { transform: `scale(${c.press ? 0.94 : 1})` }); }
      else { if (!s.tr) s.tr = rel(s.target, f); const c = click(cur, s.tr, lt, k.t0, { x: s.tb.x + s.tb.w * 0.55, y: s.tb.y + s.tb.h * 0.55 }); S(s.target, { transform: `scale(${c.press ? 0.94 : 1})` }); }
      S(cur, { opacity: lt >= k.c0 && lt < k.pending + 0.6 ? 1 : 0 }); s.pressAt = k.press + 0.07;
      if (s.count) { const b = tween(lt, k.bump, 0.3, ease.out); s.count.textContent = lt >= k.bump ? s.inApp + 1 : s.inApp;
        S(s.count, { display: 'inline-block', transform: `scale(${1 + 0.35 * Math.sin(Math.PI * b)})`, color: lt >= k.bump && b < 1 ? 'var(--foreground)' : '' }); }
      if (!s.focus) { const row = f.querySelector('[data-target]'); s.focus = [{ t: 0, el: s.btn, z: V ? 1.3 : 1.4 }, { t: k.open - 0.1, el: f.querySelector('.cap'), z: 1 },
        { t: k.t0 - 0.3, el: row.closest('section') || row, z: V ? 1.4 : 1.45 }]; } // "In your app" stays in this frame for the count-up
    },
    key: (d, p) => Timing.caps(p).added + 0.2,
  };
  // ── ui: five real starty-web screens played as beats (Timing.ui holds the beats; parts from bin/kit-refresh). Every
  // [data-st] element is named state: its [data-m] children crossfade (swap), 'off' collapses its height (or, with data-ov,
  // fades an overlay: menus, dialogs). [data-k] is what a click beat presses, [data-cam] what the camera holds.
  const SD = F.sample || {}, PEO = SD.people || [], ini = n => n.split(' ').map(w => w[0]).join('');
  const CAPN = { agents: 5, image: 12, video: 14, audio: 6, vision: 4, text: 13, documents: 13, web: 8 }; // the live catalogue (2026-12-10)
  const st = (name, modes, init, ov) => `<div data-st="${name}" data-init="${init}"${ov ? ' data-ov style="position:absolute;inset:0;z-index:20;grid-template:1fr/1fr"' : ''}>${Object.entries(modes).map(([m, h]) => `<div data-m="${m}"${ov ? ' style="height:100%"' : ''}>${h}</div>`).join('')}</div>`;
  const kp = (k, h, cam) => `<div data-k="${k}"${cam ? ` data-cam="${cam}"` : ''}>${h}</div>`;
  const modal = (h, w, cam = 'dlg') => `<div style="position:absolute;inset:0;display:grid;place-items:center">${Kit.html('ver-backdrop', {})}<div data-cam="${cam}" style="position:relative;width:${w}px">${h}</div></div>`;
  // connector logos: the ones the product shows (Composio's, as the backend's logo_url), in assets/connectors by toolkit slug
  const logo = n => `${BASE}assets/connectors/${String(n).toLowerCase().replace(/[^a-z]/g, '')}.svg`;
  const UIS = {
    versions(p) { const R = p.rows || ['Add pricing page', 'Dark hero section', 'Booking form', 'Add sign-up'], name = p.name || R[2];
      const row = (part, title, time, x = {}) => Kit.html(part, { title, time, live_line: 'Published today, 14:02', clock: '0:04', ...x });
      const rows = st('new', { off: '', on: row('ver-row-current', `Restored “${name}”`, 'Today, 14:32') }, 'off')
        + st('top', { cur: row('ver-row-current-live', R[0], 'Today, 14:02'), live: row('ver-row-live', R[0], 'Today, 14:02') }, 'cur')
        + st('mid', { plain: row('ver-row-plain', R[1], 'Today, 11:40'), undone: row('ver-row-undone', R[1], 'Today, 11:40') }, 'plain')
        + `<div style="position:relative">${st('row', { plain: kp('more', row('ver-row-plain', name, 'Yesterday, 16:20')), busy: row('ver-row-restoring', name, 'Yesterday, 16:20') }, 'plain')}
          <div data-st="menu" data-init="off" data-ov style="position:absolute;right:6px;top:calc(100% - 8px);width:320px;z-index:5">${['off', 'on'].map(m => `<div data-m="${m}">${m === 'on' ? Kit.html('ver-menu', { children: kp('restore', st('item', { lo: Kit.html('ver-menu-restore', { description: 'Restore this version in your preview. Your live site stays as it is.' }), hi: Kit.html('ver-menu-restore-highlight', { description: 'Restore this version in your preview. Your live site stays as it is.' }) }, 'lo')) + Kit.html('ver-menu-chat', {}) }) : ''}</div>`).join('')}</div></div>`
        + R.slice(3).map(t => row('ver-row-plain', t, 'Yesterday, 09:15')).join('');
      const dlg = Kit.html('ver-restore-dialog', { title: `Restore “${name}”?`, description: 'Your preview goes back to this version: its code, and its data as it was then, so rows and sign-ups added since leave the preview. The 2 newer versions stay in the history, so you can restore them later. Your live site doesn’t change.' });
      return { w: 480, html: `<div data-cam="sheet">${Kit.html('ver-sheet', { subtitle: 'Every change Starty makes is a version. Preview any of them, or put one live.', children: st('call', { off: '', busy: Kit.html('ver-callout-restoring', { clock: '0:04' }), done: Kit.html('ver-callout-restored', {}) }, 'off') + `<div data-cam="list">${Kit.html('ver-section', { children: rows })}</div>` })}</div>`
        + st('dlg', { off: '', on: modal(dlg, 440) }, 'off', 1),
        keys: { more: f => f.querySelector('[data-k=more] button') || f.querySelector('[data-k=more]'), confirm: f => [...f.querySelectorAll('[data-st=dlg] button')].find(b => /Restore/.test(b.textContent)) } }; },
    templates(p) { const TP = p.rows || [['Calorie Snap', 'Health', 'Snap a meal and get its calories and macros.'], ['Resume Tailor', 'Business', 'Rewrites your résumé for each job you apply to.'], ['Homework Helper', 'Education', 'Explains homework step by step, never just the answer.'],
        ['Pro Headshots', 'Media', 'Studio headshots from a few selfies.'], ['Meeting Notetaker', 'Productivity', 'Notes, decisions and to-dos from every call.'], ['Product Photo Studio', 'Commerce', 'Clean, on-brand product shots for your store.']];
      const AU = (PEO.length ? PEO : [{ name: 'Leo Park' }]).map(x => [x.name, ini(x.name)]), FK = [128, 96, 74, 61, 45, 39];
      const ti = Math.max(0, TP.findIndex(t => t[0] === p.name)), slots = i => ({ letter: TP[i][0][0], title: TP[i][0], category: TP[i][1], description: TP[i][2], author: AU[i % AU.length][0], author_initials: AU[i % AU.length][1], forks: FK[i % 6] });
      const cards = TP.map((t, i) => `<div data-r="${i}">${Kit.html('tpl-grid-item', { children: i === ti ? kp('card', Kit.html('tpl-card-blank', slots(i))) : Kit.html('tpl-card-blank', slots(i)) })}</div>`).join('');
      const T0 = TP[ti][0], fk = { letter: T0[0], name: T0, source: `the ${T0} template`, step: 2, steps: 5 }, biz = h => `<div data-cam="biz">${Kit.html('tpl-businesses', { count: 1, children: Kit.html('tpl-business-grid', { children: h }) })}</div>`;
      return { w: 1040, html: st('biz', { off: '', wait: biz(Kit.html('tpl-fork-tile-waiting', fk)), start: biz(Kit.html('tpl-fork-tile-starting', fk)), step: biz(Kit.html('tpl-fork-tile', fk)) }, 'off')
        + `<div data-cam="grid">${Kit.html('tpl-gallery', { title: 'Templates to fork', description: 'Products other founders shared. Fork one into a new business.', children: Kit.html('tpl-tabs-all', {}) + Kit.html('tpl-grid', { children: cards }) })}</div>`
        + st('dlg', { off: '', on: modal(Kit.html('tpl-dialog-blank', slots(ti)), 760), busy: modal(Kit.html('tpl-dialog-blank-pending', slots(ti)), 760) }, 'off', 1),
        keys: { card: f => f.querySelector('[data-k=card] button') || f.querySelector('[data-k=card]'), fork: f => [...f.querySelectorAll('[data-st=dlg] > [data-m=on] button')].find(b => /Fork/.test(b.textContent)) } }; },
    accounts(p) { const org = (part, name, used_by) => Kit.html(part, { name, logo: logo(name), used_by });
      const CN = ['Gmail', 'Google Calendar', 'Gmail', 'Slack', 'Gmail'], LU = ['2 h ago', 'Yesterday', '5 min ago', 'Dec 2', '1 h ago'];
      const U = PEO.slice(0, 5).map((x, i) => [x.email, CN[i], x.day, LU[i], i === 3 ? 'expired' : '']);
      const users = Kit.html('acc-tab-body', { children: Kit.html('acc-intro-users', { business: p.business || SD.founder?.app || 'Northwind Studio' }) + Kit.html('acc-users-section', { children: Kit.html('acc-users-filters', {})
        + Kit.html('acc-users-table', { children: U.map(([person, name, connected, last_used, x], i) => `<div data-r="${i}">${Kit.html(x ? 'acc-user-row-expired' : 'acc-user-row-active', { person, name, logo: logo(name), connected, last_used })}</div>`).join('') }) }) });
      const orgb = Kit.html('acc-tab-body', { children: Kit.html('acc-intro-org', {}) + `<div data-cam="org">${Kit.html('acc-org-list', { children: st('gm', { off: org('acc-org-row-not-connected', p.name || 'Gmail', p.agent || 'Email agent'), busy: org('acc-org-row-connecting', p.name || 'Gmail', p.agent || 'Email agent'), on: org('acc-org-row-connected', p.name || 'Gmail', p.agent || 'Email agent') }, 'off')
        + org('acc-org-row-connected', 'Google Calendar', 'Booking agent') + org('acc-org-row-expired', 'Slack', 'Team alerts') })}</div>` });
      const content = Kit.html('acc-content', { children: st('tabs', { need: Kit.html('acc-tabs-org-needed', {}), org: Kit.html('acc-tabs-org', {}), users: Kit.html('acc-tabs-users', {}) }, 'need') + st('body', { org: orgb, users }, 'org') });
      const all = Object.values(CAPN).reduce((a, b) => a + b, 0);
      return { w: 1000, h: 760, dialog: 1, html: `<div data-cam="dlg" style="height:100%;display:flex">${Kit.html('cap-dialog-accounts', { n_in: 2, n_all: all, n_needed: 1, ...Object.fromEntries(Object.entries(CAPN).map(([k, v]) => ['n_' + k, v])), children: content })}</div>`,
        keys: { connect: f => [...f.querySelectorAll('[data-st=gm] > [data-m=off] button')].find(b => /Connect/.test(b.textContent)), users: f => [...f.querySelectorAll('[data-st=tabs] > [data-m=org] button')].find(b => /users/.test(b.textContent)) },
        after: f => { const a = [...f.querySelectorAll('nav a, nav button')].find(e => /Connected accounts/.test(e.textContent)), b = a && [...a.querySelectorAll('*')].reverse().find(e => !e.children.length && e.textContent.trim() === '1'); if (b) { b.dataset.st = 'badge'; b.dataset.init = 'on'; } } }; },
    agents(p) { const agent = p.agent || 'Nutrition coach', app = p.app || 'Gmail', hd = tab => Kit.html('agt-header-' + tab, { back: 'AI agents', name: agent, description: 'Plans meals and tracks goals for each person.', n_connectors: 2, n_capabilities: 3,
        children: st('save', { off: '', saving: Kit.html('agt-save-saving', {}), saved: Kit.html('agt-save-saved', {}) }, 'off') });
      const crow = (part, name, line) => Kit.html(part, { name, logo: logo(name), line }), base = crow('agt-connector-row-on', 'Google Calendar', 'Books and moves appointments') + crow('agt-connector-row-off', 'Notion', 'Reads each person’s notes');
      const TL = [['Send email', 'Send an email from the person’s Gmail.'], ['Read emails', 'Search and read the person’s emails.'], ['Create draft', 'Write a draft for the person to send.']];
      const step = part => Kit.html(part, { app, logo: logo(app), agent, picked: 3, purpose: `Send each person their weekly meal plan.`, children: TL.map(([name, description], i) => Kit.html(i ? 'agt-tool-row-on' : 'agt-tool-row-ask', { name, description }) || Kit.html('agt-tool-row-on', { name, description })).join('') });
      const body = h => Kit.html('agt-body', { children: h });
      const B = { ov: body(Kit.html('agt-overview', { summary: 'Plans meals, tracks goals and answers nutrition questions for each person.', input: 'Text and photos', memory: 'Remembers each person', connectors: 'Google Calendar', capabilities: 'Photo restore, Read aloud' })),
        conn: body(kp('add-wrap', Kit.html('agt-connectors', { agent, children: base }))),
        pick: body(Kit.html('agt-picker', { agent, query: '', children: ['Gmail', 'Slack', 'Google Drive', 'Notion'].map(n => n === app ? kp('app', Kit.html('agt-picker-app', { name: n, logo: logo(n), description: 'Email' })) : Kit.html('agt-picker-app', { name: n, logo: logo(n), description: n === 'Slack' ? 'Team chat' : n === 'Notion' ? 'Notes and docs' : 'Files' })).join('') })),
        tools: body(step('agt-tool-step-picked')), saving: body(step('agt-tool-step-saving')),
        done: body(Kit.html('agt-connectors', { agent, children: st('gm', { off: '', on: crow('agt-connector-row-added', app, '3 tools · asks first for 1') }, 'off') + base })) };
      return { w: 1000, h: 760, dialog: 1, html: `<div data-cam="dlg" style="height:100%;display:flex">${Kit.html('agt-dialog', { children: st('hd', { overview: hd('overview'), connectors: hd('connectors') }, 'overview') + `<div data-cam="body" style="flex:1;min-height:0">${st('body', B, 'ov')}</div>` })}</div>`,
        keys: { tab: f => [...f.querySelectorAll('[data-st=hd] > [data-m=overview] [role=tab]')].find(b => /Connectors/.test(b.textContent)), add: f => [...f.querySelectorAll('[data-st=body] > [data-m=conn] button')].find(b => /Add a connector/.test(b.textContent)),
          app: f => f.querySelector('[data-k=app] button') || f.querySelector('[data-k=app]'), go: f => [...f.querySelectorAll('[data-st=body] > [data-m=tools] button')].find(b => /· 3 tools/.test(b.textContent)) } }; },
    clarify(p) { const q = p.question || 'One location or many?', O = p.options || ['Just one location', 'A few locations (2–5)', 'Many locations'], pick = 1;
      const opts = O.map((label, i) => i === pick ? kp('opt', st('opt', { lo: Kit.html('clr-option', { n: i + 1, label }), hi: Kit.html('clr-option-hover', { n: i + 1, label }).replace('bg-foreground text-background">', 'bg-foreground text-background" style="background:var(--foreground);color:var(--background)">') }, 'lo')) : Kit.html('clr-option', { n: i + 1, label })).join('');
      return { w: 640, html: `<div style="display:flex;justify-content:flex-end;margin-bottom:20px">${Kit.html('request-bubble', { text: p.ask || 'Build a booking site for my salon' })}</div>`
        + st('line', { ask: Kit.html('clr-asking-line', {}), answer: Kit.html('clr-answer-line', { question: q }) }, 'ask')
        + `<div data-cam="card">${st('card', { on: `<div style="padding-top:12px">${Kit.html('clr-card-single', { question: q, hint: 'Tap an answer', children: opts })}</div>`, off: '' }, 'on')}</div>`
        + st('after', { off: '', on: `<div style="padding-top:10px">${Kit.html('plan-step-running', { title: p.name || `Building it for ${O[pick].toLowerCase()}` })}</div>` }, 'off'),
        keys: { opt: f => f.querySelector('[data-st=opt]') } }; },
    notifications(p) { const fd = rows => Kit.html('ntf-feed', { children: rows.map(([k, title, subtitle, time, amount]) => Kit.html('ntf-row-' + k, { title, subtitle, time, amount })).join('') });
      const biz = SD.founder?.app || 'Northwind Studio', P = PEO.length ? PEO : [{ name: 'Leo Park', email: 'leo@parklabs.io' }];
      const S0 = ['sale', `${P[0].name} bought Pro`, biz, '4m', '$19'], ALL = [S0, ['signup', `${(P[4] || P[0]).name} signed up`, (P[4] || P[0]).email, '12m'], ['lead', `${(P[2] || P[0]).name} booked a call`, biz, '1h'], ['sale', `${(P[1] || P[0]).name} bought Pro`, biz, '2h', '$19'], ['signups', '3 new sign-ups', biz, '3h']];
      const SALE = [S0, ALL[3], ['sale', `${(P[3] || P[0]).name} bought Team`, biz, '1d', '$49']], stats = Kit.html('ntf-stats', { sales: 4, signups: 12, using: 7 }), foot = Kit.html('ntf-footer', { sound: 'Cha-ching' });
      return { w: 520, h: 700, html: `<div style="display:flex;justify-content:flex-end;padding:12px 40px 0">${st('bell', { n: kp('bell', Kit.html('ntf-bell', { n: p.n || 3 })), open: Kit.html('ntf-bell-clear-open', {}) }, 'n')}</div>
        <div data-st="pnl" data-init="off" data-ov style="position:absolute;top:64px;right:0;width:420px;z-index:5;transform-origin:top right">${[['off', ''], ['all', Kit.html('ntf-panel-all', { children: stats + fd(ALL) + foot })], ['sale', Kit.html('ntf-panel-sale', { children: stats + fd(SALE) + foot })]].map(([m, h]) => `<div data-m="${m}" data-cam="${m === 'all' ? 'pnl' : ''}">${h}</div>`).join('')}</div>`,
        keys: { sales: f => [...f.querySelectorAll('[data-st=pnl] > [data-m=all] button, [data-st=pnl] > [data-m=all] [role=tab]')].find(b => /^\s*Sales\s*$/.test(b.textContent)) } }; },
    businesses(p) { const F0 = SD.founder || {}, name = p.name || F0.app || 'Northwind Studio', host = F0.url || 'northwind.starty.app', L = name[0];
      const chips = n => ['Payments', 'Emails', 'Live site'].map((label, i) => Kit.html(i < n ? 'biz-step-done' : 'biz-step-todo', { label })).join('');
      const foot = Kit.html('biz-footer-change', { change: 'Added Pro plan checkout', when: '2 minutes ago' });
      const draft = Kit.html('biz-spotlight-draft', { host, letter: L, name, children: st('steps', Object.fromEntries([1, 2, 3].map(n => [String(n), Kit.html('biz-launch-steps', { done: n, total: 3, children: chips(n) })])), '1') + Kit.html('biz-signals', { children: Kit.html('biz-signal-publish', {}) + Kit.html('biz-signal-next', {}) }) + foot });
      const live = Kit.html('biz-spotlight-live', { host, letter: L, name, children: Kit.html('biz-signals', { children: Kit.html('biz-signal-live', { text: 'Live and taking real payments' }) + Kit.html('biz-signal-next', {}) }) + foot });
      const T = [['biz-tile-live-test-mode', 'Lotus Yoga'], ['biz-tile-live-no-payments', 'Ledgerly'], ['biz-tile-draft', 'Bean Club']];
      return { w: 1040, html: Kit.html('biz-section', { count: 4, children: `<div data-cam="spot">${st('spot', { draft, live }, 'draft')}</div>` + Kit.html('biz-grid', { children: T.map(([k, n], i) => `<div data-r="${i}">${Kit.html(k, { name: n, letter: n[0], edited: '3 minutes ago' })}</div>`).join('') }) }) }; },
    billing(p) { const ask = p.ask || 'Add a referral program', CR = '100 credits';
      const plans = sel => [['Pro', 'Build, Setup, Users and Revenue', '$25'], ['Business', 'Everything in Pro, plus Emails, Support and Analytics', '$50']].map(([name, description, price]) => Kit.html(name === sel ? 'bil-plan-row-selected' : 'bil-plan-row-idle', { name, description, price })).join('');
      const card = k => Kit.html('bil-card-' + k, { description: 'Starty needs credits to answer. Your message sends once you upgrade.', credits: CR, children: plans('Business') });
      return { w: 640, h: 560, html: `<div style="height:80px"></div><div style="display:flex;justify-content:flex-end;margin-bottom:18px">${Kit.html('request-bubble', { text: ask })}</div>`
        + `<div data-cam="card">${st('card', { idle: card('idle'), pending: card('pending'), off: '' }, 'idle')}</div>`
        + st('after', { off: '', on: Kit.html('plan-step-running', { title: 'Working on it' }) }, 'off')
        + `<div data-st="toast" data-init="off" data-ov style="position:absolute;top:0;left:0;right:0;display:flex;justify-content:center;z-index:9">${['off', 'on'].map(m => `<div data-m="${m}" style="width:380px">${m === 'on' ? Kit.html('bil-toast-sent', {}) : ''}</div>`).join('')}</div>`,
        keys: { up: f => [...f.querySelectorAll('[data-st=card] > [data-m=idle] button')].find(b => /Upgrade/.test(b.textContent)) } }; },
    settings(p) { const lay = h => Kit.html('set-layout-appearance', { initials: ini(SD.founder?.name || 'Maya Ross'), children: h });
      return { w: 1100, h: 720, html: `<div data-cls="theme" data-cam="page" style="height:100%;background:var(--background);color:var(--foreground);border-radius:16px;overflow:hidden">${lay(st('ap', { light: Kit.html('set-appearance-light', {}), dark: Kit.html('set-appearance-dark', {}) }, 'light'))}</div>`,
        keys: { dark: f => [...f.querySelectorAll('[data-st=ap] > [data-m=light] label, [data-st=ap] > [data-m=light] [role=radio], [data-st=ap] > [data-m=light] button')].find(b => /^\s*Dark\s*$/.test(b.textContent)) || [...f.querySelectorAll('[data-st=ap] > [data-m=light] *')].find(e => e.children.length === 0 && e.textContent.trim() === 'Dark') } }; },
  };
  const stv = (el, m, from, since, lt) => { // one named state element at lt: crossfade, overlay fade+zoom, or height open/close
    const q = from == null ? 1 : tween(lt, since, el.hasAttribute('data-ov') ? 0.16 : Timing.SWAP, ease.inOut);
    if (!el.querySelector(':scope > [data-m]')) { const on = x => x !== 'off'; S(el, { opacity: lerp(+on(from ?? m), +on(m), q) }); return; }
    swap(el, m, from, since, lt);
    if (el.hasAttribute('data-ov')) { S(el, { visibility: m === 'off' && q >= 1 ? 'hidden' : 'visible', pointerEvents: 'none' });
      const c = el.querySelector(`:scope > [data-m="${m}"]`); if (c && m !== 'off' && from === 'off') S(c, { transform: `scale(${0.96 + 0.04 * q})` }); return; }
    S(el, { alignItems: 'start' });
    if (m !== 'off' && from !== 'off') { S(el, { height: '', overflow: '' }); return; }
    const hh = x => x === 'off' || x == null ? 0 : el.querySelector(`:scope > [data-m="${x}"]`).offsetHeight, o = tween(lt, since, 0.42, M.bezier(0.2, 0, 0, 1));
    if (from == null || o >= 1) S(el, { height: m === 'off' ? '0px' : '', overflow: m === 'off' ? 'hidden' : '' }); else S(el, { height: lerp(hh(from), hh(m), o) + 'px', overflow: 'hidden' });
  };
  T.ui = {
    build(f, p, s) {
      const sc = UIS[p.screen](p);
      f.innerHTML = `<div class="ctr"><div class="uiw" data-crop="1" style="position:relative;width:${sc.w}px;${sc.h ? `height:${sc.h}px;` : ''}">${sc.html.replace(/\bfixed\b/g, 'absolute').replace(/ loading="lazy"/g, '')}</div></div><div class="cur">${CURSOR}</div>`;
      if (sc.dialog) f.querySelectorAll('.uiw [data-slot=dialog-content]').forEach(e => S(e, { height: '100%', maxHeight: 'none', width: '100%' }));
      if (sc.after) sc.after(f);
      f.querySelectorAll('[data-k]').forEach(e => { if (!sc.keys || !sc.keys[e.dataset.k]) (sc.keys ||= {})[e.dataset.k] = () => e; });
      s.keys = sc.keys || {};
      f.querySelectorAll('[data-st][data-init=off]:not([data-ov])').forEach(e => S(e, { height: '0px', overflow: 'hidden' })); // measure the screen as it opens
      const w = f.querySelector('.uiw'); S(w, { zoom: Math.min((V ? 0.62 : 0.84) * H / w.offsetHeight, (NW ? 0.94 : 0.72) * W / w.offsetWidth) });
      const k = Timing.ui(p); s.tl = {};
      f.querySelectorAll('[data-st]').forEach(e => { s.tl[e.dataset.st] ||= [{ t: -1e9, m: e.dataset.init || 'on' }]; });
      k.beats.forEach(b => [[b.hover, b.arrive], [b.set, b.t]].forEach(([o, t]) => o && Object.entries(o).forEach(([n, m]) => (s.tl[n] ||= [{ t: -1e9, m: 'off' }]).push({ t, m }))));
      Object.values(s.tl).forEach(L => L.sort((a, b) => a.t - b.t));
      const c1 = k.beats.find(b => b.c), t1 = c1 && s.keys[c1.c] && s.keys[c1.c](f); if (t1) { t1.dataset.pressTarget = '1'; s.pressAt = c1.press + 0.07; }
    },
    render(f, lt, d, p, s) {
      const k = Timing.ui(p), w = f.querySelector('.uiw'), a = tween(lt, 0, 0.3, M.bezier(0.16, 1, 0.3, 1)), cur = f.querySelector('.cur');
      S(w, { opacity: a, transform: `scale(${0.98 + 0.02 * a})` });
      f.querySelectorAll('[data-r]').forEach(r => land(r, lt, 0.2 + r.dataset.r * 0.05));
      f.querySelectorAll('[data-cls]').forEach(e => { const L = s.tl[e.dataset.cls] || [{ m: 'off' }]; let i = L.length - 1; while (i > 0 && L[i].t > lt) i--; e.classList.toggle('dark', L[i].m === 'dark'); }); // instant, as the product swaps its theme class
      f.querySelectorAll('[data-st]').forEach(e => { const L = s.tl[e.dataset.st]; let i = L.length - 1; while (i > 0 && L[i].t > lt) i--; stv(e, L[i].m, i ? L[i - 1].m : null, L[i].t, lt); });
      const cb = k.beats.filter(b => b.c), el = b => b && s.keys[b.c] && s.keys[b.c](f), ctr = e => { const r = e && rel(e, f); return r && (r.w || r.h) ? r : null; };
      if (cb.length) { let j = cb.length - 1; while (j > 0 && cb[j].c0 > lt) j--; const b = cb[j], tg = el(b), r = ctr(tg), pr = j ? ctr(el(cb[j - 1])) : null;
        if (r) { const c = click(cur, r, lt, b.c0, pr ? { x: pr.x + pr.w * 0.55, y: pr.y + pr.h * 0.55 } : { x: W * 0.8, y: H * 0.95 }); S(tg, { transform: `scale(${c.press ? 0.95 : 1})` }); } }
      S(cur, { opacity: cb.length && lt >= cb[0].c0 && lt < cb[cb.length - 1].t + 0.6 ? 1 : 0 });
      if (!s.focus) { const cam = n => f.querySelector(`[data-cam="${n}"]`) || el({ c: n }) || w;
        s.focus = [{ t: 0, el: w, z: 1 }, ...k.beats.filter(b => b.cam).map(b => ({ t: b.c0, el: cam(b.cam), z: V ? 1 + (b.z - 1) * 0.8 : b.z }))]; }
    },
    key: (d, p) => { const b = Timing.ui(p).beats; return b.length ? b[b.length - 1].t + 0.4 : d - 0.5; },
  };
  T.phone = { // the mobile app (kits/starty/mobile, from starty-mobile's tokens and copy): a whole phone screen; the ask typed and
    // tapped, steps tick (lime check), rows land, numbers count, the late element (sheet, preview card) arrives. Phone motion is
    // the app's: rows land on the arrival curve, state changes crossfade (Timing.SWAP), the tap is a pressed ring, never a cursor.
    build(f, p, s) {
      const z = (V ? 0.66 : NW ? 0.78 : 0.86) * H / 868;
      f.innerHTML = div('ctr', `<div class="pz" data-crop="1" style="zoom:${z}">${MKit.screen(p.screen, { ...p, dark: p.dark }, BASE)}</div>`);
      const t = f.querySelector('[data-press]'); if (t) { t.dataset.pressTarget = '1'; t.insertAdjacentHTML('beforeend', '<i class="tap" style="position:absolute;inset:-8px;border-radius:50%;background:rgba(15,15,15,.14);opacity:0"></i>'); S(t, { position: 'relative' }); }
    },
    render(f, lt, d, p, s, t0) {
      const k = Timing.phone(p), a = sp(lt, 0, 160); S(f.querySelector('.mph'), { transform: `translateY(${(1 - a) * 80}px)`, opacity: clamp(a * 2) });
      const ty = f.querySelector('[data-type]');
      if (ty) { ty.textContent = typed(p.ask, lt, k.ty); S(f.querySelector('[data-ph]'), { display: lt >= k.ty ? 'none' : '' }); if (lt >= k.tapAt + 0.3 && f.querySelector('[data-after]')) ty.textContent = ''; } // sent: it moves into the thread
      const t = f.querySelector('[data-press]');
      if (t && k.tapAt != null) { const q = lt >= k.tapAt - 0.1 && lt < k.tapAt + 0.25; S(t, { transform: `scale(${q ? 0.9 : 1})` });
        S(t.querySelector('.tap'), { opacity: q ? 1 : 0 }); s.pressAt = k.tapAt; }
      f.querySelectorAll('[data-after]').forEach((e, i) => { const q = tween(lt, (k.tapAt ?? 0) + 0.3 + i * 0.35, 0.35, M.bezier(0.2, 0, 0, 1));
        S(e, { opacity: k.tapAt == null ? 1 : q, transform: `translateY(${(1 - (k.tapAt == null ? 1 : q)) * 16}px)` }); });
      f.querySelectorAll('[data-step]').forEach(e => { const i = +e.dataset.step, go = i ? k.doneAt[i - 1] : k.go + 0.4, m = lt >= k.doneAt[i] ? 'done' : lt >= go ? 'running' : 'pending';
        swap(e.querySelector('.ti'), m, m === 'done' ? 'running' : m === 'running' ? 'pending' : null, m === 'done' ? k.doneAt[i] : go, lt);
        S(e, { opacity: clamp(tween(lt, k.go + i * 0.05, 0.3) * 1) }); });
      const done = k.doneAt.filter(x => lt >= x).length;
      f.querySelectorAll('[data-progress]').forEach(e => { const N = +e.dataset.progress; e.textContent = (e.dataset.fmt || '{n} of {N}').replace('{n}', Math.min(N, done + (e.dataset.fmt ? 1 : 0))).replace('{N}', N); });
      f.querySelectorAll('[data-bar]').forEach(e => S(e, { width: (k.doneAt.length ? done / k.doneAt.length * 100 : 0) + '%' }));
      f.querySelectorAll('[data-row]').forEach(w => land(w, lt, k.rowAt[+w.dataset.row] ?? k.go));
      f.querySelectorAll('[data-count]').forEach(e => { const v = +e.dataset.count * ease.out(clamp((lt - k.go) / 1.4));
        e.textContent = (e.dataset.prefix || '') + Math.round(v).toLocaleString('en-US'); });
      f.querySelectorAll('[data-draw]').forEach(e => { const L = e.getTotalLength(); S(e, { strokeDasharray: L, strokeDashoffset: L * (1 - ease.out(clamp((lt - k.go - 0.6) / 1.2))) }); });
      f.querySelectorAll('[data-late]').forEach(e => { const q = k.late == null ? 1 : tween(lt, k.late, 0.42, M.bezier(0.2, 0, 0, 1));
        S(e, { opacity: q, transform: `translateY(${(1 - q) * 24}px)`, visibility: q > 0 ? 'visible' : 'hidden' }); });
      // the camera punches in on what is happening (a phone shown whole reads too small): the tap, each step, each row, the late card
      if (!s.focus) { const Z = V ? 1.22 : 1.55, q = (sel, at, z = Z) => [...f.querySelectorAll(sel)].map((el, i) => ({ t: at(i) - 0.25, el, z }));
        s.focus = [{ t: 0, el: f.querySelector('.mph'), z: 1 }, ...(k.tapAt != null ? [{ t: k.ty, el: f.querySelector('.comp'), z: Z }] : []),
          ...q('[data-step]', i => (i ? k.doneAt[i - 1] : k.go + 0.4)), ...q('[data-row]', i => k.rowAt[i] ?? k.go),
          ...(k.late != null ? q('[data-late]', () => k.late, Z * 0.9) : [])].sort((a, b) => a.t - b.t); }
    },
    key: (d, p) => { const k = Timing.phone(p); return k.late != null ? k.late + 0.5 : d - 0.5; },
  };
  T.lockup = { // ending: mark springs, wordmark wipes, CTA (url or a typed command)
    build(f, p) {
      const h = (V ? 130 : 150) * u;
      f.innerHTML = div('ctr', `<div style="display:flex;align-items:center;gap:${34 * u}px;color:${p.dark ? '#fff' : '#0f0f0f'}"><i class="mk em" style="width:${h}px;height:${h}px"></i><i class="wm ew" style="width:${h * 2.8}px;height:${h * 0.8}px"></i></div>` +
        (p.cta ? `<div class="${p.command ? 'term' : 'sub'} cta" style="margin-top:${50 * u}px;${p.command ? '' : `font-size:${40 * u}px`}"></div>` : ''));
      if (p.line) f.firstElementChild.insertAdjacentHTML('afterbegin', div('sub cb', esc(p.line), `font-size:${(V ? 6 : 5) / 100 * H}px;color:inherit;letter-spacing:-.03em;margin-bottom:${60 * u}px`)); // callback to the opening line
    },
    render(f, lt, d, p) {
      S(f.querySelector('.em'), { transform: `scale(${sp(lt, 0.1, 160)})` }); S(f.querySelector('.cb'), { opacity: tween(lt, 0.2, 0.4) });
      S(f.querySelector('.ew'), { clipPath: `inset(0 ${100 - tween(lt, 0.45, 0.6, ease.expo) * 100}% 0 0)` });
      const c = f.querySelector('.cta'); if (c) { c.textContent = (p.command ? '$ ' : '') + String(p.cta).slice(0, Math.floor(clamp((lt - 1.4) * 22, 0, p.cta.length))); S(c, { opacity: lt >= 1.35 ? 1 : 0 }); }
    },
    key: d => d - 0.3,
  };
  const HZ = { ui: 22, caps: 22, title: 34, prompt: 30, macro: 0, plan: 22, setup: 22, table: 22, page: 18, support: 24, count: 34, tabs: 30, app: 26, bento: 20, agent: 30, kinetic: 30, lockup: 62, line: 30, punch: 0, chapter: 34, focus: 20, marquee: 30, phone: 30, publish: 22 };

  // ── assemble ─────────────────────────────────────────────────────────────────────────
  document.body.innerHTML = `<div id="stage"><div id="hz"></div>${F.shots.map(() => '<div class="shot"><div class="f"></div></div>').join('')}<i class="mk" id="dev"></i><div id="cap"></div></div>`;
  document.getElementById('stage').insertAdjacentHTML('beforeend', `<div id="sw" style="position:absolute;top:0;bottom:0;width:${0.06 * W}px;z-index:5;display:none;filter:blur(${10 * u}px)"></div>`);
  const sweepBar = document.getElementById('sw');
  const stage = document.getElementById('stage'), shotEls = [...document.querySelectorAll('.shot')], states = F.shots.map(() => ({}));
  let built = false;
  const build = () => {
    F.shots.forEach((sh, i) => { shotEls[i].style.display = 'block'; const f = shotEls[i].firstElementChild;
      T[sh.type].build(f, sh.p, states[i]); shotEls[i].style.color = sh.p.dark ? '#fff' : ''; shotEls[i].style.display = 'none'; });
    built = true;
  };
  window.KEYFRAMES = F.shots.map((sh, i) => ({ i: i + 1, t: +(sh.start + Math.min(T[sh.type].key(sh.end - sh.start, sh.p), sh.end - sh.start - 0.05)).toFixed(2),
    title: sh.p.title || sh.p.text || sh.p.label || (sh.p.screen ? 'phone · ' + sh.p.screen : sh.type), type: sh.type, range: `${sh.start.toFixed(1)}–${sh.end.toFixed(1)}`, notes: sh.p.note || '' }));
  window.SHOTS = F.shots;

  // Camera: a shot lists focus keys [{t, el, z}] (the element that matters from time t). The frame eases between them
  // (0.7 s, product inOut curve), pushes in to z (default 1.25 in 16:9, 1.1 vertical) and pulls the focus 60 % of the way
  // to the centre. camera:"wide" turns it off; zoom overrides z. Pure function of t, so any frame renders on its own.
  const focusAt = (f, lt, sh, s) => {
    const ks = s.focus; if (!ks || !ks.length || sh.p.camera === 'wide') return null;
    const c = el => { if (!el) return null; const r = rel(el, f); return r.w || r.h ? { x: r.x + r.w / 2, y: r.y + r.h / 2 } : null; };
    let i = ks.length - 1; while (i > 0 && ks[i].t > lt) i--;
    const A = ks[i], P = ks[Math.max(0, i - 1)], ca = c(A.el) || c(P.el); if (!ca) return null;
    const cp = c(P.el) || ca, q = i ? tween(lt, A.t, 0.7, ease.inOut) : 1, zo = sh.p.zoom || (V ? 1.1 : 1.25);
    const z = lerp(1, lerp(P.z || zo, A.z || zo, q), tween(lt, 0.2, 1.2, ease.inOut));
    return { x: lerp(cp.x, ca.x, q), y: lerp(cp.y, ca.y, q), z };
  };
  const camera = (f, lt, d, sh, s) => {
    const drift = 1 + 0.035 * lt / Math.min(d, 4), fc = focusAt(f, lt, sh, s); // drift at least 3.5 % per 4 s: never still
    // tilt: the panel starts tipped back (ADDX median 15°) and settles flat over 0.8 s unless settle:false
    const tl = sh.p.tilt ? `perspective(${1600 * u}px) rotateX(${sh.p.tilt * (sh.p.settle === false ? 1 : 1 - tween(lt, 0.1, 0.8, ease.inOut))}deg) ` : '';
    if (!fc) { s.screen = { x: W / 2, y: H / 2 }; return `${tl}scale(${drift})`; }
    // fill rule: push in only until the panel fills 92 % of the frame (a panel that already fills it is never cropped)
    const pnl = f.querySelector('.ui, .claude, .win'), r = pnl && rel(pnl, f);
    const zmax = r && r.w ? Math.max(1, Math.min(0.92 * W / r.w, 0.92 * H / r.h)) : fc.z;
    const Z = Math.min(fc.z, zmax) * drift; let tx = -(fc.x - W / 2) * Z * 0.6, ty = -(fc.y - H / 2) * Z * 0.6;
    // keep the panel whole in frame when it fits
    if (pnl) { const m = 0.04 * Math.min(W, H);
      const fit = (t, a, len, full) => { const lo = m - (full / 2 + (a - full / 2) * Z), hi = full - m - (full / 2 + (a + len - full / 2) * Z);
        return len * Z <= full - 2 * m ? clamp(t, lo, hi) : (lo + hi) / 2; }; // too big to fit: centred, both edges crop evenly
      tx = fit(tx, r.x, r.w, W); ty = fit(ty, r.y, r.h, H); }
    s.screen = { x: W / 2 + (fc.x - W / 2) * Z + tx, y: H / 2 + (fc.y - H / 2) * Z + ty }; // where the focus sits on screen
    return `${tl}translate(${tx}px,${ty}px) scale(${Z})`;
  };
  // Transitions (shot.in): cut (default) | blur | zoom (zoom through: out pushes past the lens, in settles) | whip (both
  // slide with motion blur) | match (the new shot starts with its focus where the old one's was, then eases home) |
  // flood (the new shot opens as a circle from the old shot's focus) | slide (both move up a frame, motion blur) |
  // mask (the new shot grows out of the Starty mark) | sweep (a bright bar crosses, revealing the next) | flash (2–6 frame
  // white/invert on a downbeat). Durations are the ADDX medians per type (STUDY §2), not one constant.
  const TRD = { blur: 0.4, zoom: 0.4, whip: 0.3, match: 0.5, flood: 0.45, slide: 0.5, mask: 0.4, sweep: 0.4, flash: 0.2 };
  const frame = (k, t) => { // render shot k at film time t; returns its element, transform and state
    const sh = F.shots[k], lt = t - sh.start, d = sh.end - sh.start, el = shotEls[k], f = el.firstElementChild;
    S(el, { display: 'block' }); S(f, { transform: 'none' });
    T[sh.type].render(f, lt, d, sh.p, states[k], sh.start);
    return { sh, lt, f, el, cam: camera(f, lt, d, sh, states[k]) };
  };

  window.render = t => {
    if (!built) build();
    let k = F.shots.findIndex(sh => t >= sh.start && t < sh.end); if (k < 0) k = F.shots.length - 1;
    shotEls.forEach(e => S(e, { display: 'none', opacity: '', clipPath: '', zIndex: '' }));
    const sh = F.shots[k], lt = t - sh.start, kind = sh.p.in || 'cut', TR = TRD[kind] || 0, tr = k > 0 && lt < TR && !['cut', 'blur', 'flash'].includes(kind);
    const prev = tr ? frame(k - 1, F.shots[k - 1].end - 1 / 30) : null;
    const cur = frame(k, t), q = tween(lt, 0, TR, ease.inOut);
    let tf = cur.cam, flt = 'none';
    if (kind === 'blur') { const b = 1 - tween(lt, 0, TR); if (b) flt = `blur(${b * 16 * u}px)`; }
    if (kind === 'flash' && lt < TR) flt = `invert(${lt < TR / 2 ? 1 : 0}) brightness(${1 + (1 - lt / TR) * 0.6})`;
    if (prev) {
      S(cur.el, { zIndex: 2 });
      if (kind === 'zoom') { S(prev.f, { transform: `${prev.cam} scale(${1 + q * 0.9})`, filter: `blur(${q * 8 * u}px)` }); S(prev.el, { opacity: 1 - q });
        tf = `scale(${0.82 + 0.18 * q}) ${tf}`; S(cur.el, { opacity: q }); }
      if (kind === 'whip') { S(prev.f, { transform: `translateX(${-q * W * 0.7}px) ${prev.cam}`, filter: `blur(${Math.sin(q * Math.PI) * 24 * u}px)` });
        tf = `translateX(${(1 - q) * W * 0.7}px) ${tf}`; flt = `blur(${Math.sin(q * Math.PI) * 24 * u}px)`; }
      if (kind === 'match') { const a = states[k - 1].screen, b = states[k].screen || a; S(prev.f, { transform: prev.cam }); S(prev.el, { opacity: 1 - tween(lt, 0, 0.2) });
        tf = `translate(${(a.x - b.x) * (1 - q)}px,${(a.y - b.y) * (1 - q)}px) ${tf}`; S(cur.el, { opacity: tween(lt, 0, 0.2) }); }
      if (kind === 'slide') { const bl = Math.sin(q * Math.PI) * 36 * u; S(prev.f, { transform: `translateY(${-q * H}px) ${prev.cam}`, filter: `blur(${bl}px)` });
        tf = `translateY(${(1 - q) * H}px) ${tf}`; flt = `blur(${bl}px)`; }
      if (kind === 'mask') { const m = q * 7 * Math.max(W, H); S(prev.f, { transform: prev.cam });
        S(cur.el, { webkitMask: q < 1 ? `url(${MARK}) center/${m}px ${m}px no-repeat` : '', mask: q < 1 ? `url(${MARK}) center/${m}px ${m}px no-repeat` : '' }); }
      if (kind === 'sweep') { S(prev.f, { transform: prev.cam }); const x = q * 1.12 * W;
        S(cur.el, { clipPath: `inset(0 ${Math.max(0, W - x)}px 0 0)` }); S(sweepBar, { display: 'block', left: x - 0.06 * W + 'px', background: sh.p.dark ? '#c9f04f' : '#fff' }); }
      if (kind === 'flood') { const pr = states[k - 1].screen || { x: W / 2, y: H / 2 }; // the old shot's focus: usually what was just pressed S(prev.f, { transform: prev.cam });
        S(cur.el, { clipPath: `circle(${q * Math.hypot(W, H)}px at ${pr.x}px ${pr.y}px)` }); }
    }
    if (!(prev && kind === 'sweep')) S(sweepBar, { display: 'none' });
    if (!(prev && kind === 'mask')) S(cur.el, { webkitMask: '', mask: '' });
    S(cur.f, { transform: tf, filter: flt });
    const dark = states[k].dark ?? !!sh.p.dark, hz = sh.p.horizon ?? HZ[sh.type];
    if (states[k].dark != null) S(cur.el, { color: dark ? '#fff' : '#0f0f0f' }); // punch flips light/dark per card
    stage.classList.toggle('dark', dark);
    S(document.getElementById('hz'), { background: dark ? HZ_DARK : HZ_LIGHT, height: hz * (1 + 0.03 * Math.sin(t * 1.3)) + '%', transform: `translateX(${Math.sin(t * 0.4) * 30 * u}px)`, display: hz ? 'block' : 'none' });
    // recurring Starty mark device: pops in the corner at the start of a shot that asks for it, then settles
    const dev = document.getElementById('dev'), on = F.markDevice && sh.p.mark !== false && !['lockup', 'macro'].includes(sh.type);
    const m = on ? sp(lt, 0.15, 260) : 0; S(dev, { opacity: on ? clamp(m) * (1 - 0.6 * tween(lt, 1.2, 0.5)) : 0, transform: `scale(${m})`, color: dark ? '#c9f04f' : '#0f0f0f' });
    const cap = (F.captions || []).find(c => t >= c.start && t < c.end), ce = document.getElementById('cap');
    if (cap) { ce.textContent = cap.text; S(ce, { display: 'block' }); } else S(ce, { display: 'none' });
    window.__press = states[k].pressAt != null ? { shot: k, t: sh.start + states[k].pressAt } : null;
    if (window.Kit) Kit.sync(t);
  };

  // #preview: a scrub bar for review in a normal browser (never present while rendering)
  if (location.hash === '#preview') addEventListener('load', () => {
    const dur = F.shots[F.shots.length - 1].end;
    document.body.insertAdjacentHTML('beforeend', `<div style="position:fixed;left:0;right:0;bottom:0;z-index:99;background:rgba(15,15,15,.85);padding:10px 16px;display:flex;gap:12px;align-items:center;font:14px G,sans-serif;color:#fff"><button id="pp" style="width:70px">play</button><input id="sc" type="range" min="0" max="${dur}" step="${1 / 30}" value="0" style="flex:1"><span id="tc" style="width:150px"></span></div>`);
    const sc = document.getElementById('sc'), tc = document.getElementById('tc'); let playing = false, t0 = 0, s0 = 0;
    const show = t => { render(t); sc.value = t; const k = F.shots.findIndex(s => t >= s.start && t < s.end); tc.textContent = `${t.toFixed(2)}s · ${F.shots[k < 0 ? F.shots.length - 1 : k].type}`; };
    sc.oninput = () => { playing = false; show(+sc.value); };
    document.getElementById('pp').onclick = () => { playing = !playing; t0 = performance.now(); s0 = +sc.value; const loop = () => { if (!playing) return; const t = s0 + (performance.now() - t0) / 1000; show(t % dur); requestAnimationFrame(loop); }; loop(); };
    show(0);
  });
})();
