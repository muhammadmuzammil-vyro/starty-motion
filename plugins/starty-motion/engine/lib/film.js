// Starty film runtime: turns window.FILM (written by bin/compile from script.json) into a scene.
// Load order: motion.js, timing.js, kits/starty/web/parts.js + kit.js, then this file.
// Shot types: title prompt macro plan setup table count tabs app bento agent lockup (params in SKILL starty-build).
// Every pixel is a function of t. Product UI comes from the screen kit (real starty-web components).
(function () {
  const { clamp, lerp, spring, tween, ease } = M;
  const F = window.FILM, W = F.w, H = F.h, BASE = F.base || '../../';
  const V = H > W, u = Math.min(W, H) / 1080;              // vertical? and the type unit (1 at 1080p)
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
#cap{position:absolute;left:50%;transform:translateX(-50%);bottom:${V ? 300 * u : 70 * u}px;max-width:${V ? 0.84 * W : 0.7 * W}px;padding:${10 * u}px ${22 * u}px;border-radius:${14 * u}px;background:rgba(15,15,15,.82);color:#fff;font:500 ${(V ? 44 : 34) * u}px/1.25 G,sans-serif;letter-spacing:-.01em;text-align:center;z-index:30;display:none}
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
  const pressRec = []; // [{t, shot}] read by bin/lint to check the cursor tip lands inside its target
  const uiZoom = (panelW, frac) => Math.min((V ? 0.88 : frac) * W / panelW, (V ? 0.5 : 0.78) * H / 300 * 2);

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
      const pw = V ? 420 : 640;
      f.innerHTML = div('ctr', `<div class="ui" style="width:${pw}px;zoom:${V ? 0.9 * W / pw : uiZoom(640, 0.56)}">${greet}${part}</div>`) + `<div class="cur">${CURSOR}</div>`;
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
          <div class="pl"><div data-h="run">${Kit.html('plan-head-running', { title: 'Plan', progress: '' })}</div><div data-h="done">${Kit.html('plan-head-done', { title: 'Plan', progress: '' })}</div>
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
      rise(f.querySelector('.pl > [data-h="run"]').parentElement.firstElementChild, R + 0.05); rise(f.querySelector('[data-h="done"]'), R + 0.05);
      f.querySelectorAll('li[data-i]').forEach((li, i) => rise(li, R + 0.12 + i * 0.05));
      const stage = Object.keys(k.stages).filter(st => lt >= k.stages[st]).pop() || 'sending';
      f.querySelectorAll('[data-lb]').forEach(e => show(e, e.dataset.lb === stage));
      const mk = lt < k.lands[1] ? '1' : lt < k.lands[2] ? '2' : 'idle';
      f.querySelectorAll('[data-mk]').forEach(e => { show(e, e.dataset.mk === mk);
        e.querySelectorAll('svg > g').forEach((g, i) => { const L = k.lands[i] ?? k.lands[0]; g.dataset.t0 = t0 + L;
          // product: the dashed placeholder stays under a landing layer until it lands (a delayed visibility transition)
          S(g.firstElementChild, { visibility: lt >= L && lt < L + 0.7 ? 'visible' : '' }); }); });
      // reply: the product's plan trace alone (title "Plan", N of M); steps tick one STEP apart
      const done = clamp(Math.floor((lt - k.steps) / Timing.STEP), 0, n), fin = lt >= k.done;
      f.querySelectorAll('[data-h]').forEach(e => { show(e, (e.dataset.h === 'done') === fin); e.querySelectorAll('[data-slot=trace-description]').forEach(x => x.textContent = `${done} of ${n}`); });
      f.querySelectorAll('li[data-i]').forEach(li => { const i = +li.dataset.i, m = i < done ? 'done' : i === done && lt >= k.steps ? 'running' : 'pending';
        li.querySelectorAll('[data-m]').forEach(e => show(e, e.dataset.m === m)); });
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
    render(f, lt, d, p) {
      const n = (p.rows || []).length, done = clamp(Math.floor((lt - 0.6) / Timing.STEP) + 1, 0, n);
      const a = sp(lt, 0); S(f.querySelector('.ui'), { transform: `translateY(${(1 - a) * 40}px)`, opacity: clamp(a * 2) });
      f.querySelectorAll('[data-i]').forEach(r => r.querySelectorAll('[data-m]').forEach(e => S(e, { display: (e.dataset.m === 'done') === (+r.dataset.i < done) ? 'block' : 'none' })));
      const segs = f.querySelectorAll('[role=progressbar] > span'); segs.forEach((g, i) => { g.classList.toggle('bg-foreground', i < Math.round(done / n * segs.length)); g.classList.toggle('bg-accent', !(i < Math.round(done / n * segs.length))); });
      f.querySelectorAll('.tabular-nums').forEach(e => e.textContent = `${done} of ${n}`);
    },
    key: (d, p) => d - 0.5,
  };
  T.table = { // Revenue payments or Users people, rows landing one by one
    build(f, p) {
      const part = p.kind === 'people' ? 'person-row' : 'payment-row';
      const rows = (p.rows || []).map(r => `<div class="rw">${Kit.html(part, { ...r, initials: r.initials || String(r.name || '?').split(' ').map(w => w[0]).join('').slice(0, 2) })}</div>`).join('');
      const tw = V ? 470 : 760; // vertical: a narrower panel so the real rows read on a phone
      f.innerHTML = div('ctr', `<div class="ui win" style="width:${tw}px;padding:24px 28px;zoom:${V ? 0.9 * W / tw : uiZoom(760, 0.66)}">
        <div style="display:flex;align-items:center;gap:10px;font-size:20px;font-weight:600;letter-spacing:-.02em;margin-bottom:8px">${icon(SECTION_ICON[p.kind === 'people' ? 'users' : 'revenue'])}${esc(p.title || (p.kind === 'people' ? 'Users' : 'Payments'))}</div>
        ${Kit.html('grid-table', { children: rows })}</div>`);
    },
    render(f, lt) {
      const a = sp(lt, 0); S(f.querySelector('.ui'), { transform: `translateY(${(1 - a) * 40}px)`, opacity: clamp(a * 2) });
      f.querySelectorAll('.rw').forEach((r, i) => { const q = sp(lt, 0.6 + i * 0.35, 220); S(r, { opacity: clamp(q * 1.5), transform: `translateY(${(1 - q) * 18}px)` }); });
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
      const q = tween(lt, 0.6, 0.34, ease.pill), x = lerp(A.offsetLeft, B.offsetLeft, q), w = lerp(A.offsetWidth, B.offsetWidth, q);
      S(pill, { left: x + 'px', width: w + 'px' });
      if (V) S(z, { transform: `translateX(${(nav.offsetWidth / 2 - (x + w / 2))}px)` }); // keep the pill centred
      nav.querySelectorAll('[data-tab]').forEach(e => S(e, { color: e === (q > 0.5 ? B : A) ? 'var(--foreground)' : '' }));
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
      const tiles = p.tiles || [], cols = V ? 2 : 4, gap = 22 * u, cw = (V ? 0.86 * W : 0.8 * W);
      const html = tiles.map((t, i) => `<div class="tile ${t.hero ? 'hero' : ''}" style="grid-column:span ${t.hero ? 2 : 1};grid-row:span ${t.hero && !V ? 2 : 1}">
        <div class="lab">${t.section ? icon(SECTION_ICON[t.section] || 'sparkles') : ''}${esc(t.label || '')}</div><div class="num" data-v="${t.value ?? ''}" data-p="${esc(t.prefix || '')}" data-s="${esc(t.suffix || '')}">${esc(t.text || '')}</div></div>`).join('');
      f.innerHTML = div('ctr', `<div class="bg" style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:${(V ? 300 : 250) * u}px;gap:${gap}px;width:${cw}px">${html}</div>`);
    },
    render(f, lt) {
      f.querySelectorAll('.tile').forEach((t, i) => { const q = sp(lt, 0.2 + i * 0.12, 200); S(t, { opacity: clamp(q * 1.6), transform: `scale(${0.92 + 0.08 * q})` });
        const n = t.querySelector('.num'); if (n.dataset.v !== '') n.textContent = n.dataset.p + Math.round(+n.dataset.v * ease.out(clamp((lt - 0.5 - i * 0.12) / 1.3))).toLocaleString('en-US') + n.dataset.s; });
    },
    key: d => d - 0.4,
  };
  T.agent = { // another agent's desktop app (Claude) using Starty through the @Starty mention pill
    build(f, p) {
      const tools = (p.tools || []).map(x => `<div class="tool"><span class="sm"><i class="mk" style="width:14px;height:14px"></i></span><span>starty · ${esc(x)}</span><span class="st"></span></div>`).join('');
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
        t.querySelector('.st').textContent = lt >= at + Timing.STEP * 0.9 ? '✓ done' : 'running…'; });
    },
    key: (d, p) => d - 0.5,
  };
  T.lockup = { // ending: mark springs, wordmark wipes, CTA (url or a typed command)
    build(f, p) {
      const h = (V ? 130 : 150) * u;
      f.innerHTML = div('ctr', `<div style="display:flex;align-items:center;gap:${34 * u}px;color:${p.dark ? '#fff' : '#0f0f0f'}"><i class="mk em" style="width:${h}px;height:${h}px"></i><i class="wm ew" style="width:${h * 2.8}px;height:${h * 0.8}px"></i></div>` +
        (p.cta ? `<div class="${p.command ? 'term' : 'sub'} cta" style="margin-top:${50 * u}px;${p.command ? '' : `font-size:${40 * u}px`}"></div>` : ''));
    },
    render(f, lt, d, p) {
      S(f.querySelector('.em'), { transform: `scale(${sp(lt, 0.1, 160)})` });
      S(f.querySelector('.ew'), { clipPath: `inset(0 ${100 - tween(lt, 0.45, 0.6, ease.expo) * 100}% 0 0)` });
      const c = f.querySelector('.cta'); if (c) { c.textContent = (p.command ? '$ ' : '') + String(p.cta).slice(0, Math.floor(clamp((lt - 1.4) * 22, 0, p.cta.length))); S(c, { opacity: lt >= 1.35 ? 1 : 0 }); }
    },
    key: d => d - 0.3,
  };
  const HZ = { title: 34, prompt: 30, macro: 0, plan: 22, setup: 22, table: 22, count: 34, tabs: 30, app: 26, bento: 20, agent: 30, lockup: 62 };

  // ── assemble ─────────────────────────────────────────────────────────────────────────
  document.body.innerHTML = `<div id="stage"><div id="hz"></div>${F.shots.map(() => '<div class="shot"><div class="f"></div></div>').join('')}<i class="mk" id="dev"></i><div id="cap"></div></div>`;
  const stage = document.getElementById('stage'), shotEls = [...document.querySelectorAll('.shot')], states = F.shots.map(() => ({}));
  let built = false;
  const build = () => {
    F.shots.forEach((sh, i) => { shotEls[i].style.display = 'block'; const f = shotEls[i].firstElementChild;
      T[sh.type].build(f, sh.p, states[i]); shotEls[i].style.color = sh.p.dark ? '#fff' : ''; shotEls[i].style.display = 'none'; });
    built = true;
  };
  window.KEYFRAMES = F.shots.map((sh, i) => ({ i: i + 1, t: +(sh.start + Math.min(T[sh.type].key(sh.end - sh.start, sh.p), sh.end - sh.start - 0.05)).toFixed(2),
    title: sh.p.title || sh.p.text || sh.p.label || sh.type, type: sh.type, range: `${sh.start.toFixed(1)}–${sh.end.toFixed(1)}`, notes: sh.p.note || '' }));
  window.SHOTS = F.shots;

  window.render = t => {
    if (!built) build();
    let k = F.shots.findIndex(sh => t >= sh.start && t < sh.end); if (k < 0) k = F.shots.length - 1;
    const sh = F.shots[k], lt = t - sh.start, d = sh.end - sh.start, el = shotEls[k], f = el.firstElementChild;
    shotEls.forEach((s, i) => S(s, { display: i === k ? 'block' : 'none' }));
    S(f, { transform: 'none' }); // measure untransformed, then drift: nothing ever holds still
    T[sh.type].render(f, lt, d, sh.p, states[k], sh.start);
    const blurIn = sh.p.in === 'blur' ? 1 - tween(lt, 0, 0.28) : 0;
    S(f, { transform: `scale(${1 + 0.035 * lt / Math.min(d, 4)})`, // drift at least 3.5 % per 4 s, so long shots never sit still
      filter: blurIn ? `blur(${blurIn * 16 * u}px)` : 'none' });
    const dark = !!sh.p.dark, hz = sh.p.horizon ?? HZ[sh.type];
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
