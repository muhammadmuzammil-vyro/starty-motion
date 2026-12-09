// 14 effect presets in the Starty look. Each is P.name(rootElement, options) → render(t, duration).
// Every option has a default (real Starty copy), so P.cardRush(document.body) alone is a working scene.
//
// Look, from the product repos (hephaestus repos/starty-web + starty-mobile/design-tokens):
//   canvas #FFFFFF, ink #0F0F0F, muted ink 50 %, fills #F7F7F7 / #EDEDED, hairline #EDEDED, lime #C9F04F only as a
//   fill with #111 on it (lime text on white is 1.3:1, never), Google Sans Flex 500 for titles, radius 12 base,
//   shadows 0 16 40 12 % (floating) and 0 12 32 6 % (raised), curves in lib/motion.js (ease.out, pill, expo, in).
// Copy follows starty-web/.claude/skills/starty-copy: the locked headline never appears without its description.
// Load after motion.js:  <script src="../../lib/motion.js"></script><script src="../../lib/presets.js"></script>
(function (root) {
  const { spring, tween, ease, clamp, lerp } = root.M;
  const W = 1920, H = 1080;
  const BASE = (document.currentScript?.src || '').replace(/lib\/presets\.js.*$/, '');
  const MARK = `${BASE}assets/brand/starty-mark.svg`;
  const WORDMARK = `${BASE}assets/brand/starty-wordmark.svg`;
  const DESCRIPTION = 'Starty helps you build and run your startup. It brings together your product, payments, users, support and growth. It builds from one idea, handles the daily grunt work, and frees you to talk to customers.';

  const css = `
@font-face{font-family:"Google Sans Flex";src:url("${BASE}assets/fonts/GoogleSansFlex-Variable.ttf") format("truetype");font-weight:100 1000;font-stretch:25% 151%}
:root{--bg:#ffffff;--ink:#0f0f0f;--muted:rgba(15,15,15,.5);--accent:#c9f04f;--accent-2:#a6db1f;--on-accent:#111111;
  --accent-subtle:#f5fde4;--card:#ffffff;--fill:#f7f7f7;--fill-2:#ededed;--line:#ededed;--line-2:#e0e0e0;
  --shadow-float:0 16px 40px rgba(0,0,0,.12);--shadow-raised:0 12px 32px rgba(0,0,0,.06);
  --font:"Google Sans Flex",sans-serif}
html,body{margin:0;width:100%;height:100%;overflow:hidden;background:var(--bg);color:var(--ink);font-family:var(--font);
  font-variation-settings:"GRAD" 0,"ROND" 0;-webkit-font-smoothing:antialiased}
.pz-abs{position:absolute}
.pz-card{position:absolute;box-sizing:border-box;border-radius:22px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow-float)}
.pz-glow{position:absolute;inset:-20%;background:radial-gradient(38% 34% at 72% 24%,#c9f04f38,transparent 70%),radial-gradient(40% 40% at 22% 80%,#f5fde4,transparent 70%)}
.pz-dots{position:absolute;inset:-64px;background-image:radial-gradient(#0f0f0f14 1.6px,transparent 1.8px);background-size:32px 32px;
  mask-image:radial-gradient(70% 60% at 50% 55%,#000 30%,transparent 80%);-webkit-mask-image:radial-gradient(70% 60% at 50% 55%,#000 30%,transparent 80%)}
.pz-kicker{font-size:24px;font-weight:500;color:var(--muted)}
.pz-big{font-weight:500;letter-spacing:-.025em}`;
  let styled = false;
  const setup = () => {
    if (styled) return;
    const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); styled = true;
    document.fonts.load('500 40px "Google Sans Flex"'); // start the load now so the renderer's fonts.ready waits for it
  };

  // ---------- helpers ----------
  function el(parent, cls, style = {}, html = '') {
    const e = document.createElement('div');
    if (cls) e.className = cls;
    Object.assign(e.style, style);
    if (html) e.innerHTML = html;
    parent.appendChild(e);
    return e;
  }
  const T = (e, s) => { e.style.transform = s; };
  // Spring by stiffness and damping ratio. z 0.8 is the house default: settles with a hint of overshoot, never bounces.
  const sp = (t, k = 180, z = 0.8) => spring(t, { k, c: 2 * z * Math.sqrt(k) });
  const pulse = (t, s, d) => Math.sin(Math.PI * clamp((t - s) / d));        // 0→1→0 over [s, s+d]
  const speed = (f, t, dt = 1 / 60) => Math.abs(f(t) - f(t - dt)) / dt;    // for motion blur
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }; // seeded
  // Keyframes [[time, ...values]] → values at t, eased between keys.
  function keys(t, ks, e = ease.inOut) {
    if (t <= ks[0][0]) return ks[0].slice(1);
    for (let i = 1; i < ks.length; i++) {
      const a = ks[i - 1], b = ks[i];
      if (t <= b[0]) { const p = e((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => lerp(v, b[j + 1], p)); }
    }
    return ks[ks.length - 1].slice(1);
  }
  // White stage: lime haze + dotted floor that drift, a slow camera push, and a shared exit on the last 0.3 s.
  function stage(root) {
    setup();
    const g = el(root, 'pz-glow'), dots = el(root, 'pz-dots');
    const world = el(root, 'pz-abs', { inset: '0' });
    return {
      world,
      frame(t, d, exit) {
        T(g, `translate(${Math.sin(t * 0.9) * 40}px,${Math.cos(t * 0.7) * 30}px) scale(${1 + t * 0.03})`);
        T(dots, `translate(${(t * 10) % 32}px,${(t * 6) % 32}px)`);
        const o = exit ? tween(t, d - 0.3, 0.3, ease.in) : 0;
        world.style.opacity = 1 - o;
        world.style.scale = (1 + 0.012 * t) * (1 + 0.06 * o);
      },
    };
  }
  function cursor(parent) {
    const c = el(parent, 'pz-abs', { left: '0', top: '0', zIndex: 100, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,.18))' },
      '<svg viewBox="0 0 24 24" width="40" height="40"><path d="M4 2l16 10-7 1.5L9.5 21z" fill="#0f0f0f" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>');
    return (x, y, press = 0) => T(c, `translate(${x - 6}px,${y - 3}px) scale(${1 - press * 0.15})`); // (x,y) is the arrow tip
  }
  const words = (parent, text, style = {}) => text.split(' ').map(w =>
    el(parent, '', { display: 'inline-block', marginRight: '0.24em', ...style }, w));
  const mark = (size, extra = '') => `<img src="${MARK}" width="${size}" height="${size}" style="display:block;${extra}">`;
  const check = (size, bg = 'var(--accent)') => `<span style="display:inline-grid;place-items:center;width:${size}px;height:${size}px;border-radius:50%;background:${bg};flex:none"><svg width="${size * 0.55}" height="${size * 0.55}" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;

  // ---------- 1. card rush: idea cards fly in from alternating sides into a pile, motion-blurred ----------
  function cardRush(root, {
    cards = ['A menu reader for people who travel.', 'An interview coach that scores every answer.', 'Receipts in, a clean tax report out.',
      'A reading buddy for kids who read aloud.', 'Studio headshots from 10 selfies.'],
    kicker = 'Idea', heroKicker = 'Your idea', exit = true,
  } = {}) {
    const { world, frame } = stage(root);
    const last = cards.length - 1;
    const els = cards.map((c, i) => el(world, 'pz-card', {
      left: '640px', top: '350px', width: '640px', height: '380px', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      ...(i === last ? { background: 'var(--accent)', color: 'var(--on-accent)', borderColor: 'transparent' } : {}),
    }, `<div class="pz-kicker" ${i === last ? 'style="color:rgba(17,17,17,.6)"' : ''}>${i === last ? heroKicker : kicker}</div><div class="pz-big" style="font-size:54px;line-height:1.08">${c}</div>`));
    return (t, d) => {
      frame(t, d, exit);
      els.forEach((e, i) => {
        const st = 0.15 + i * 0.18, side = i % 2 ? 1 : -1;
        const f = x => sp(x - st, 260, 0.82);
        const p = f(t);
        const x = (1 - p) * side * 1500 + (i - last / 2) * 14;
        const y = (1 - p) * ((i % 3) - 1) * 220 - i * 10;
        const r = (1 - p) * side * -22 + (i === last ? -1.5 : ((i * 37) % 11 - 5) * 1.1);
        T(e, `translate(${x}px,${y}px) rotate(${r}deg)`);
        e.style.filter = `blur(${Math.min(speed(f, t) * 1.4, 12)}px)`;
      });
    };
  }

  // ---------- 2. AI prompt send: type the idea, press send, the prompt lifts, what Starty built arrives ----------
  function promptSend(root, {
    placeholder = 'Describe your startup idea', prompt = 'Studio headshots from 10 selfies',
    reply = ['Landing page, sign-in and upload flow', 'Database for packs and portraits', 'Receipt and welcome emails'], exit = true,
  } = {}) {
    const { world, frame } = stage(root);
    const box = el(world, 'pz-card', { left: '410px', top: '465px', width: '1100px', height: '150px', borderRadius: '36px', boxShadow: 'var(--shadow-raised)',
      padding: '0 33px 0 56px', display: 'flex', alignItems: 'center', gap: '24px' });
    const text = el(box, '', { flex: '1', fontSize: '40px', whiteSpace: 'nowrap', overflow: 'hidden' });
    const btn = el(box, '', { width: '84px', height: '84px', flex: 'none', borderRadius: '50%', background: 'var(--ink)', display: 'grid', placeItems: 'center' },
      '<svg width="36" height="36" viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    const outs = reply.map((r, i) => el(world, 'pz-card', { left: `${960 + (i - 1) * 470 - 215}px`, top: '470px', width: '430px', height: '280px', padding: '34px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between' },
      `<div style="display:flex;align-items:center;gap:14px" class="pz-kicker">${check(34)}Built</div><div class="pz-big" style="font-size:38px;line-height:1.12">${r}</div>`));
    const mv = cursor(world);
    return (t, d) => {
      frame(t, d, exit);
      const inn = sp(t, 180);
      const n = Math.round(prompt.length * clamp((t - 0.25) / 0.95));
      const caret = t < 1.55 && (t < 1.3 || Math.floor(t * 3) % 2 === 0)
        ? '<span style="display:inline-block;width:3px;height:44px;background:var(--ink);vertical-align:middle;margin-left:3px"></span>' : '';
      text.innerHTML = (n ? prompt.slice(0, n) : `<span style="color:var(--muted)">${placeholder}</span>`) + caret;
      const press = pulse(t, 1.45, 0.2);
      T(btn, `scale(${1 - press * 0.12})`);
      const up = sp(t - 1.6, 140);
      T(box, `translateY(${(1 - inn) * 80 - up * 330}px) scale(${(0.9 + 0.1 * inn) * (1 - up * 0.12)})`);
      box.style.opacity = clamp(inn * 2);
      outs.forEach((o, i) => {
        const p = sp(t - 1.85 - i * 0.1, 170);
        T(o, `translateY(${(1 - p) * 120}px) scale(${0.92 + 0.08 * p})`);
        o.style.opacity = clamp(p * 2);
      });
      const [cx, cy] = keys(t, [[0, 1650, 980], [0.95, 1650, 980], [1.4, 1432, 540], [1.7, 1432, 540], [2.2, 1750, 1000]]);
      mv(cx, cy, press);
    };
  }

  // ---------- 3. integration flow: Starty at the hub, its parts spring onto an orbit, lines draw, packets flow in ----------
  function integrationFlow(root, { nodes = ['Build', 'Payments', 'Users', 'Support', 'Emails', 'Analytics'], exit = true } = {}) {
    const { world, frame } = stage(root);
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.style.position = 'absolute';
    world.appendChild(svg);
    const mk = (tag, attrs) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); svg.appendChild(n); return n; };
    const lines = nodes.map(() => mk('line', { stroke: '#e0e0e0', 'stroke-width': 2 }));
    const dots = nodes.map(() => mk('circle', { r: 7, fill: '#0f0f0f' }));
    const h = el(world, 'pz-abs', { left: '840px', top: '420px', width: '240px', height: '240px', borderRadius: '60px', background: 'var(--accent)',
      display: 'grid', placeItems: 'center', boxShadow: '0 24px 60px rgba(166,219,31,.45)' }, mark(124));
    const chips = nodes.map(n => el(world, 'pz-card', { left: '0', top: '0', width: '220px', height: '96px', margin: '-48px 0 0 -110px', borderRadius: '24px',
      boxShadow: 'var(--shadow-raised)', display: 'grid', placeItems: 'center', fontSize: '32px', fontWeight: '500' }, n));
    return (t, d) => {
      frame(t, d, exit);
      let hit = 0;
      nodes.forEach((_, i) => {
        const a = i / nodes.length * Math.PI * 2 - Math.PI / 2 + t * 0.08;
        const p = sp(t - 0.3 - i * 0.07, 150);
        const x = 960 + Math.cos(a) * 580 * p, y = 540 + Math.sin(a) * 380 * p;
        T(chips[i], `translate(${x}px,${y}px) scale(${p})`);
        chips[i].style.opacity = clamp(p * 2);
        const dl = tween(t, 0.75 + i * 0.05, 0.5);
        lines[i].setAttribute('x1', 960); lines[i].setAttribute('y1', 540);
        lines[i].setAttribute('x2', lerp(960, x, dl)); lines[i].setAttribute('y2', lerp(540, y, dl));
        const k = t > 1.3 ? ((t - 1.3) * 0.9 + i * 0.37) % 1 : -1; // packet travels part → Starty
        dots[i].setAttribute('opacity', k < 0 ? 0 : 1);
        if (k >= 0) { dots[i].setAttribute('cx', lerp(x, 960, k)); dots[i].setAttribute('cy', lerp(y, 540, k)); }
        if (k > 0.9) hit = Math.max(hit, (k - 0.9) * 10);
      });
      T(h, `scale(${sp(t - 0.05, 200) * (1 + hit * 0.03)})`);
    };
  }

  // ---------- 4. expand & fill: the lime button is clicked and grows to fill the frame, a line rises inside ----------
  function expandFill(root, { label = 'Join Starty', title = 'Everything after the idea.', exit = true } = {}) {
    const { world, frame } = stage(root);
    const pill = el(world, 'pz-abs', { left: '960px', top: '540px', background: 'var(--accent)', color: 'var(--on-accent)', overflow: 'hidden' });
    const lab = el(pill, 'pz-abs', { inset: '0', display: 'grid', placeItems: 'center', fontSize: '40px', fontWeight: '500' }, label);
    const head = el(pill, 'pz-abs pz-big', { left: '0', right: '0', top: '50%', marginTop: '-80px', textAlign: 'center', fontSize: '150px', lineHeight: '160px', letterSpacing: '-.04em' });
    const ws = words(head, title);
    const mv = cursor(world);
    return (t, d) => {
      frame(t, d, exit);
      const pop = sp(t - 0.1, 220, 0.7);
      const press = pulse(t, 0.85, 0.18);
      const ex = sp(t - 1.0, 110, 0.85);
      const w = lerp(400, W + 40, ex), hh = lerp(120, H + 40, ex);
      Object.assign(pill.style, { width: w + 'px', height: hh + 'px', marginLeft: -w / 2 + 'px', marginTop: -hh / 2 + 'px', borderRadius: lerp(60, 0, clamp(ex)) + 'px' });
      T(pill, `scale(${pop * (1 - press * 0.06)})`);
      lab.style.opacity = 1 - tween(t, 1.0, 0.2);
      ws.forEach((s, i) => {
        const p = sp(t - 1.45 - i * 0.07, 200);
        T(s, `translateY(${(1 - p) * 90}px)`);
        s.style.opacity = clamp(p * 1.5);
      });
      const [cx, cy] = keys(t, [[0, 1500, 900], [0.45, 1500, 900], [0.8, 1020, 560], [1.05, 1020, 560], [1.5, 2000, 1150]]);
      mv(cx, cy, press);
    };
  }

  // ---------- 5. snap board: the parts of a startup snap into a grid on the 8th notes, Starty lights up in the middle ----------
  function snapBoard(root, { tiles = ['Product', 'Payments', 'Users', 'Support', 'Starty', 'Emails', 'Analytics', 'Sign-in', 'Growth'], hero = 4, exit = true } = {}) {
    const { world, frame } = stage(root);
    const tw = 380, th = 230, g = 24;
    const gx = 960 - (3 * tw + 2 * g) / 2, gy = 540 - (3 * th + 2 * g) / 2;
    const inner = (name, i) => `<div class="pz-kicker" style="font-variant-numeric:tabular-nums">0${i + 1}</div><div class="pz-big" style="font-size:44px">${name}</div>`;
    const flex = { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' };
    const els = tiles.map((name, i) => el(world, 'pz-card', { left: '0', top: '0', width: tw + 'px', height: th + 'px', padding: '30px', zIndex: i === hero ? 2 : 1, ...flex }, inner(name, i)));
    const glow = el(els[hero], 'pz-abs', { inset: '-1px', borderRadius: 'inherit', padding: '30px', background: 'var(--accent)', color: 'var(--on-accent)', ...flex },
      `${mark(48)}<div class="pz-big" style="font-size:44px">${tiles[hero]}</div>`);
    return (t, d) => {
      frame(t, d, exit);
      els.forEach((e, i) => {
        const c = i % 3, r = Math.floor(i / 3);
        const st = 0.5 + (c + r) * 0.25; // diagonal wave, one step per 8th note at 120 bpm
        const p = sp(t - st, 320, 0.62);  // a snap is allowed a small overshoot
        const sx = 80 + rnd(i) * (W - tw - 160), sy = 60 + rnd(i + 20) * (H - th - 120), sr = (rnd(i + 40) - 0.5) * 36;
        const fl = Math.sin(t * 2 + i) * 10 * (1 - clamp(p));
        const hl = i === hero ? tween(t, 1.95, 0.3) : 0;
        T(e, `translate(${lerp(sx, gx + c * (tw + g), p)}px,${lerp(sy, gy + r * (th + g), p) + fl}px) rotate(${lerp(sr, 0, p)}deg) scale(${lerp(0.85, 1, p) * (1 + hl * 0.06)})`);
        e.style.opacity = tween(t, 0, 0.3);
      });
      glow.style.opacity = tween(t, 1.95, 0.3);
    };
  }

  // ---------- 6. chart morph: bars grow, morph to new data, collapse to dots, a line draws through ----------
  function chartMorph(root, { a = [0.35, 0.5, 0.42, 0.7, 0.58, 0.82, 0.66], b = [0.3, 0.45, 0.6, 0.55, 0.75, 0.7, 0.95],
    labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], metric = 4280, format = v => '$' + Math.round(v).toLocaleString('en-US'),
    caption = 'Revenue this week', exit = true } = {}) {
    const { world, frame } = stage(root);
    const base = 880, maxH = 500, X = i => 520 + i * (880 / (a.length - 1));
    const head = el(world, 'pz-abs', { left: '440px', top: '110px' }, `<div class="pz-kicker">${caption}</div><div class="pz-big" style="font-size:120px;margin-top:4px;font-variant-numeric:tabular-nums"></div>`);
    const num = head.lastChild;
    el(world, 'pz-abs', { left: '440px', top: base + 'px', width: '1040px', height: '2px', background: 'var(--line-2)' });
    labels.forEach((l, i) => el(world, 'pz-abs', { left: X(i) - 60 + 'px', top: base + 22 + 'px', width: '120px', textAlign: 'center', fontSize: '24px', color: 'var(--muted)' }, l));
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.style.position = 'absolute';
    const poly = document.createElementNS(NS, 'polyline');
    Object.entries({ fill: 'none', stroke: '#0f0f0f', 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': 1 })
      .forEach(([k, v]) => poly.setAttribute(k, v));
    svg.appendChild(poly);
    const bars = a.map((_, i) => el(world, 'pz-abs', { background: i === a.length - 1 ? 'var(--accent)' : 'var(--fill-2)' }));
    world.appendChild(svg); // line on top of the dots
    return (t, d) => {
      frame(t, d, exit);
      const m = tween(t, 1.75, 0.4, ease.inOut);
      const pts = bars.map((e, i) => {
        const g = sp(t - 0.15 - i * 0.06, 170);
        const mo = sp(t - 1.0 - i * 0.04, 170);
        const v = lerp(a[i], b[i], mo) * g * maxH;
        const w = lerp(96, 26, m), h = lerp(v, 26, m);
        Object.assign(e.style, { left: X(i) - w / 2 + 'px', top: base - v - 13 * m + 'px', width: w + 'px', height: Math.max(h, 0) + 'px', borderRadius: '13px',
          background: i === a.length - 1 ? 'var(--accent)' : (m > 0.5 ? 'var(--ink)' : 'var(--fill-2)') });
        return `${X(i)},${base - v}`;
      });
      poly.setAttribute('points', pts.join(' '));
      poly.setAttribute('stroke-dashoffset', 1 - tween(t, 1.95, 0.6, ease.inOut));
      num.textContent = format(metric * tween(t, 0.2, 1.6, ease.expo));
    };
  }

  // ---------- 7. page tour: the Starty site in a browser window, scrolled stop to stop with a cursor ----------
  function pageTour(root, { url = 'starty.ai', exit = true } = {}) {
    const { world, frame } = stage(root);
    const win = el(world, 'pz-card', { left: '210px', top: '100px', width: '1500px', height: '880px', overflow: 'hidden' });
    el(win, '', { height: '64px', display: 'flex', alignItems: 'center', gap: '12px', padding: '0 24px', borderBottom: '1px solid var(--line)', background: 'var(--fill)' },
      ['#ff5f57', '#febc2e', '#28c840'].map(c => `<i style="width:14px;height:14px;border-radius:50%;background:${c}"></i>`).join('') +
      `<div style="margin-left:24px;padding:8px 22px;border-radius:12px;background:#fff;border:1px solid var(--line);color:var(--muted);font-size:20px">${url}</div>`);
    const view = el(win, 'pz-abs', { left: '0', right: '0', top: '64px', bottom: '0', overflow: 'hidden' });
    const sec = 'height:816px;box-sizing:border-box;padding:96px 120px;border-bottom:1px solid var(--line)';
    const card = (kick, title, hl) => `<div class="tc" style="flex:1;height:330px;border-radius:22px;padding:34px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;${hl ? 'background:var(--accent);color:#111' : 'background:var(--fill)'}"><div class="pz-kicker" ${hl ? 'style="color:rgba(17,17,17,.6)"' : ''}>${kick}</div><div class="pz-big" style="font-size:40px;line-height:1.12">${title}</div></div>`;
    const page = el(view, 'pz-abs', { left: '0', right: '0', top: '0' },
      `<div style="${sec}">${mark(56)}<div class="pz-big" style="font-size:104px;line-height:1.04;margin-top:56px;letter-spacing:-.04em">One platform,<br>your whole startup.</div>
         <div style="font-size:28px;line-height:1.45;color:var(--muted);margin-top:28px;max-width:1080px">${DESCRIPTION}</div>
         <div style="display:inline-block;margin-top:40px;padding:24px 44px;border-radius:999px;background:var(--ink);color:#fff;font-size:28px;font-weight:500">Join Starty</div></div>
       <div style="${sec}"><div class="pz-big" style="font-size:68px;line-height:1.08;max-width:1100px">Describe it in a sentence, or fork a proven idea.</div>
         <div style="display:flex;gap:28px;margin-top:72px">${card('Idea', 'AI portraits from your selfies')}${card('Idea', 'A menu reader for people who travel.')}${card('Idea', 'An interview coach that scores every answer.')}</div></div>
       <div style="${sec}"><div class="pz-big" style="font-size:68px">Starty takes no fee on your revenue.</div>
         <div style="display:flex;gap:28px;margin-top:72px">${card('Pix', 'R$99')}${card('OXXO', 'MX$349', true)}${card('SEPA', '€18.00')}</div></div>`);
    const tcs = [...page.querySelectorAll('.tc')];
    const mv = cursor(world);
    return (t, d) => {
      frame(t, d, exit);
      const inn = sp(t, 150);
      T(win, `translateY(${(1 - inn) * 60}px) scale(${0.94 + 0.06 * inn})`);
      win.style.opacity = clamp(inn * 2);
      const [y] = keys(t, [[0, 0], [0.6, 0], [1.1, 816], [1.6, 816], [2.1, 1632]], ease.pill);
      T(page, `translateY(${-y}px)`);
      tcs.forEach((c, i) => {
        const st = (i < 3 ? 0.95 : 1.95) + (i % 3) * 0.08;
        const p = sp(t - st, 180);
        T(c, `translateY(${(1 - p) * 60}px) scale(${i === 4 ? 1 + 0.04 * sp(t - 2.3, 200) : 1})`);
        c.style.opacity = clamp(p * 1.5);
      });
      const [cx, cy] = keys(t, [[0, 1500, 900], [0.5, 560, 760], [1.1, 1050, 740], [1.6, 1050, 740], [2.3, 960, 640]]);
      mv(cx, cy, pulse(t, 0.45, 0.15));
    };
  }

  // ---------- 8. stack & build: isometric slabs drop and stack into a tower, labels tick in ----------
  function stackBuild(root, { layers = ['Sign-in', 'Database', 'Payments', 'Support', 'Your product'], exit = true } = {}) {
    const { world, frame } = stage(root);
    const scene = el(world, 'pz-abs', { left: '0', top: '0', width: W + 'px', height: H + 'px', perspective: '2400px' });
    const iso = el(scene, 'pz-abs', { left: '700px', top: '700px', width: '0', height: '0', transformStyle: 'preserve-3d' });
    const top = layers.length - 1;
    const slabs = layers.map((name, i) => {
      const s = el(iso, 'pz-abs', { left: '-220px', top: '-220px', width: '440px', height: '440px', transformStyle: 'preserve-3d' });
      for (let k = 0; k < 9; k++) {
        const last = k === 8;
        el(s, 'pz-abs', { inset: '0', borderRadius: '30px', transform: `translateZ(${k * 5}px)`,
          background: last ? (i === top ? 'var(--accent)' : '#ffffff') : (i === top ? '#94c21a' : `hsl(0 0% ${70 + k * 2}%)`),
          border: last ? `1px solid ${i === top ? 'transparent' : 'var(--line)'}` : 'none', color: 'var(--ink)',
          padding: last ? '36px' : '0', boxSizing: 'border-box' },
          last ? `<div class="pz-big" style="font-size:46px">${name}</div>` : '');
      }
      return s;
    });
    const labels = layers.map((name, i) => el(world, 'pz-abs', { left: '1240px', top: `${740 - i * 110}px`, display: 'flex', alignItems: 'center', gap: '22px', fontSize: '40px', fontWeight: '500' },
      `<i style="width:16px;height:16px;border-radius:50%;background:${i === top ? 'var(--accent-2)' : 'var(--line-2)'}"></i><span style="color:var(--muted);font-size:26px">0${i + 1}</span>${name}`));
    return (t, d) => {
      frame(t, d, exit);
      T(iso, `rotateX(58deg) rotateZ(${-45 + t * 6}deg)`);
      slabs.forEach((s, i) => {
        const st = 0.15 + i * 0.33;
        const p = sp(t - st, 190, 0.78);
        s.style.visibility = t < st ? 'hidden' : 'visible'; // opacity would flatten the 3D stack
        T(s, `translateZ(${i * 74 + (1 - p) * 900}px)`);
        const q = sp(t - st - 0.25, 200);
        T(labels[i], `translateX(${(1 - q) * 60}px)`);
        labels[i].style.opacity = clamp(q * 1.5);
      });
    };
  }

  // ---------- 9. UI unfold: the Starty dashboard unfolds like a brochure while its content arrives ----------
  function uiUnfold(root, { title = 'Revenue', value = '$4,280', menu = ['Home', 'Build', 'Payments', 'Users', 'Support', 'Analytics'], active = 2,
    users = [['Ana Souza', 'Paying'], ['Jun Park', 'Ready to upgrade'], ['Maya Chen', 'Might leave'], ['Kofi Mensah', 'Paying'], ['Lena Fischer', 'Paying']], exit = true } = {}) {
    const { world, frame } = stage(root);
    const scene = el(world, 'pz-abs', { inset: '0', perspective: '2200px' });
    const holder = el(scene, 'pz-abs', { left: '310px', top: '170px', width: '1300px', height: '740px', transformStyle: 'preserve-3d' });
    const panel = { position: 'absolute', top: '0', height: '740px', boxSizing: 'border-box', padding: '36px', background: '#fff', border: '1px solid var(--line)', backfaceVisibility: 'hidden' };
    const w = 'class="w"';
    const chip = s => {
      const [bg, fg] = s === 'Paying' ? ['#ecfdf5', '#047857'] : s === 'Might leave' ? ['#fffbeb', '#92400e'] : ['#f5fde4', '#4d5a1e'];
      return `<span style="display:inline-block;margin-top:6px;padding:4px 12px;border-radius:999px;background:${bg};color:${fg};font-size:17px;font-weight:500">${s}</span>`;
    };
    const L = el(holder, '', { ...panel, left: '0', width: '280px', transformOrigin: 'right center', borderRadius: '28px 0 0 28px', background: 'var(--fill)' },
      `<div ${w}>${mark(40)}</div>` + menu.map((m, i) => `<div ${w} style="margin-top:${i ? 10 : 44}px;padding:14px 18px;border-radius:14px;font-size:24px;font-weight:500;${i === active ? 'background:#fff;box-shadow:0 1px 0 var(--line)' : 'color:var(--muted)'}">${m}</div>`).join(''));
    const C = el(holder, '', { ...panel, left: '280px', width: '700px', borderRadius: '0' },
      `<div ${w} class="pz-kicker">${title}</div><div ${w} class="pz-big" style="font-size:88px;margin-top:6px">${value}</div>
       <div style="display:flex;align-items:flex-end;gap:14px;height:380px;margin-top:60px">${Array.from({ length: 12 }, (_, i) => `<div ${w} style="flex:1;height:${30 + 55 * rnd(i + 3) + i * 3}%;border-radius:10px;background:${i === 11 ? 'var(--accent)' : 'var(--fill-2)'}"></div>`).join('')}</div>`);
    const R = el(holder, '', { ...panel, left: '980px', width: '320px', transformOrigin: 'left center', borderRadius: '0 28px 28px 0' },
      `<div ${w} class="pz-kicker">Users</div>` + users.map(([n, s], i) =>
        `<div ${w} style="display:flex;align-items:center;gap:14px;margin-top:${i ? 20 : 30}px"><i style="width:48px;height:48px;border-radius:50%;flex:none;background:hsl(${i * 67 + 20} 45% 82%)"></i><div><div style="font-size:22px;font-weight:500">${n}</div>${chip(s)}</div></div>`).join(''));
    const ws = [...holder.querySelectorAll('.w')];
    return (t, d) => {
      frame(t, d, exit);
      const c = sp(t - 0.05, 160);
      T(holder, `scale(${lerp(0.75, 1, c)}) rotateX(${(1 - c) * 18}deg)`);
      const l = sp(t - 0.45, 120), r = sp(t - 0.7, 120);
      const la = lerp(-170, 0, l), ra = lerp(170, 0, r);
      T(L, `rotateY(${la}deg)`); T(R, `rotateY(${ra}deg)`);
      L.style.filter = `brightness(${0.8 + 0.2 * Math.cos(la * Math.PI / 180)})`;
      R.style.filter = `brightness(${0.8 + 0.2 * Math.cos(ra * Math.PI / 180)})`;
      ws.forEach((e, i) => {
        const p = sp(t - 0.45 - i * 0.02, 200);
        T(e, `translateY(${(1 - p) * 24}px)`);
        e.style.opacity = clamp(p * 1.5);
      });
    };
  }

  // ---------- 10. spin cut: transition. A spins up and blurs, cut at peak speed, B spins down to rest ----------
  function spinCut(root, { from = 'Your agent builds it.', to = 'Starty runs it.', cut = 1.0 } = {}) {
    setup();
    const layer = (bg, text, haze) => {
      const e = el(root, 'pz-abs', { inset: '-50%', display: 'grid', placeItems: 'center', background: bg, color: 'var(--ink)' });
      if (haze) el(e, 'pz-glow');
      el(e, 'pz-big', { position: 'relative', fontSize: '150px', letterSpacing: '-.04em' }, text);
      return e;
    };
    const A = layer('var(--bg)', from, true), B = layer('var(--accent)', to, false);
    const fa = x => 360 * ease.in(clamp((x - (cut - 0.55)) / 0.55));
    const fb = x => -200 * (1 - sp(x - cut, 90, 0.8));
    return (t) => {
      const before = t < cut;
      A.style.visibility = before ? 'visible' : 'hidden';
      B.style.visibility = before ? 'hidden' : 'visible';
      if (before) {
        const p = ease.in(clamp((t - (cut - 0.55)) / 0.55));
        T(A, `rotate(${fa(t)}deg) scale(${(1 + t * 0.05) * (1 + 0.6 * p)})`);
        A.style.filter = `blur(${Math.min(speed(fa, t) / 60, 20)}px)`;
      } else {
        const p = sp(t - cut, 90, 0.8);
        T(B, `rotate(${fb(t)}deg) scale(${lerp(1.6, 1, p) * (1 + (t - cut) * 0.05)})`);
        B.style.filter = `blur(${Math.min(speed(fb, t) / 60, 20)}px)`;
      }
    };
  }

  // ---------- 11. hover drop: the cursor hovers a selfie, picks it up, drags it into the upload zone ----------
  function hoverDrop(root, { files = ['selfie-01.jpg', 'selfie-02.jpg', 'selfie-03.jpg'], pick = 1, zone = 'Upload selfies', exit = true } = {}) {
    const { world, frame } = stage(root);
    const thumbs = ['linear-gradient(135deg,#f3d9c4,#d9a88a)', 'linear-gradient(135deg,#e8cdb5,#b98563)', 'linear-gradient(135deg,#f0dccb,#c99b7c)'];
    const cards = files.map((f, i) => el(world, 'pz-card', { left: '300px', top: `${300 + i * 170}px`, width: '520px', height: '140px', padding: '0 34px',
      display: 'flex', alignItems: 'center', gap: '26px', zIndex: i === pick ? 5 : 1, boxShadow: 'var(--shadow-raised)' },
      `<div style="width:76px;height:76px;border-radius:18px;background:${thumbs[i % 3]}"></div><div><div style="font-size:34px;font-weight:500">${f}</div><div style="font-size:22px;color:var(--muted);margin-top:6px">${(2.1 + i * 0.4).toFixed(1)} MB</div></div>`));
    const zoneEl = el(world, 'pz-abs', { left: '1060px', top: '300px', width: '560px', height: '480px', borderRadius: '36px', border: '3px dashed var(--line-2)',
      boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontSize: '32px', fontWeight: '500', color: 'var(--muted)', background: 'var(--fill)' }, zone);
    const lit = el(world, 'pz-abs', { left: '1060px', top: '300px', width: '560px', height: '480px', borderRadius: '36px', border: '3px solid var(--accent-2)',
      boxSizing: 'border-box', background: 'var(--accent-subtle)' });
    const ok = el(world, 'pz-abs', { left: '1300px', top: '640px', zIndex: 6 }, check(80));
    const path = [[0, 1500, 950], [0.6, 600, 545], [0.95, 600, 545], [1.8, 1300, 520], [2.2, 1300, 520], [2.6, 1650, 930]];
    const grab = [600, 545], home = [560, 300 + pick * 170 + 70], slot = [1340, 540];
    const mv = cursor(world);
    return (t, d) => {
      frame(t, d, exit);
      const [cx, cy] = keys(t, path);
      const hov = tween(t, 0.55, 0.2), held = tween(t, 0.95, 0.12), rel = tween(t, 1.95, 0.1);
      const drop = sp(t - 1.95, 200, 0.75);
      cards.forEach((c, i) => {
        const p = sp(t - 0.05 - i * 0.07, 180);
        c.style.opacity = clamp(p * 2);
        if (i !== pick) return T(c, `translateX(${(1 - p) * -80}px)`);
        const [lx, ly] = keys(Math.min(t, 1.95) - 0.06, path); // card trails the cursor slightly
        const dx = (lx - grab[0]) * held, dy = (ly - grab[1]) * held;
        const sx = slot[0] - home[0], sy = slot[1] - home[1];
        T(c, `translate(${lerp(dx, sx, drop) + (1 - p) * -80}px,${lerp(dy, sy, drop)}px) rotate(${held * 3 * (1 - clamp(drop))}deg) scale(${(1 + hov * 0.03 + held * 0.04) * (1 - clamp(drop) * 0.1)})`);
        c.style.boxShadow = `0 ${12 + 20 * (hov + held) * (1 - rel)}px ${32 + 30 * held * (1 - rel)}px rgba(0,0,0,${0.06 + 0.08 * held * (1 - rel)})`;
      });
      lit.style.opacity = tween(t, 1.4, 0.35) * (0.5 + 0.5 * tween(t, 1.95, 0.2));
      zoneEl.style.opacity = tween(t, 0.1, 0.4);
      T(ok, `scale(${sp(t - 2.1, 260, 0.6)})`);
      mv(cx, cy, held * (1 - rel));
    };
  }

  // ---------- 12. desk reveal: start inside the Starty site on a laptop, pull back to the desk ----------
  function deskReveal(root, { exit = true } = {}) {
    setup();
    const world = el(root, 'pz-abs', { inset: '0', transformOrigin: '960px 470px',
      background: 'radial-gradient(70% 60% at 50% 25%, #ffffff, #f4f3f1 75%)' });
    el(world, 'pz-abs', { left: '-10%', right: '-10%', top: '780px', bottom: '-10%', background: 'linear-gradient(#ebe8e3,#ddd9d1)' });
    el(world, 'pz-abs', { left: '110px', top: '800px', width: '380px', height: '250px', borderRadius: '14px', background: '#fff', transform: 'rotate(-8deg)', boxShadow: '0 20px 40px rgba(0,0,0,.08)' });
    el(world, 'pz-abs', { left: '1660px', top: '640px', width: '140px', height: '160px', borderRadius: '18px 18px 40px 40px', background: 'linear-gradient(90deg,#ffffff,#e9e6e1)', boxShadow: '0 20px 40px rgba(0,0,0,.08)' });
    el(world, 'pz-abs', { left: '1560px', top: '860px', width: '130px', height: '250px', borderRadius: '24px', background: '#111', border: '4px solid #d6d6d6', transform: 'rotate(14deg)' });
    const bezel = el(world, 'pz-abs', { left: '400px', top: '120px', width: '1120px', height: '700px', borderRadius: '30px 30px 0 0', background: '#111', padding: '22px', boxSizing: 'border-box' });
    const screen = el(bezel, '', { position: 'relative', width: '100%', height: '100%', borderRadius: '10px', overflow: 'hidden', background: '#fff' });
    const prog = el(screen, 'pz-abs', { left: '0', top: '0', width: '100%', height: '5px', background: 'var(--accent)', transformOrigin: 'left' });
    el(screen, 'pz-abs', { left: '70px', top: '44px', display: 'flex', alignItems: 'center', gap: '14px' }, `${mark(36)}<img src="${WORDMARK}" height="26">`);
    const hl = el(screen, 'pz-abs pz-big', { left: '70px', top: '170px', width: '900px', fontSize: '82px', lineHeight: '86px', letterSpacing: '-.04em' });
    const hw = ['One platform,', 'your whole startup.'].map(line => el(hl, '', {}, line)); // breaks as the site does
    const desc = el(screen, 'pz-abs', { left: '70px', top: '370px', width: '880px', fontSize: '22px', lineHeight: '1.5', color: 'var(--muted)' }, DESCRIPTION);
    const btn = el(screen, 'pz-abs', { left: '70px', top: '500px', padding: '18px 34px', borderRadius: '999px', background: 'var(--ink)', color: '#fff', fontSize: '22px', fontWeight: '500' }, 'Join Starty');
    el(world, 'pz-abs', { left: '300px', top: '818px', width: '1320px', height: '38px', borderRadius: '0 0 28px 28px', background: 'linear-gradient(#e9e9e9,#b8b8b8)' });
    el(world, 'pz-abs', { left: '880px', top: '818px', width: '160px', height: '12px', borderRadius: '0 0 10px 10px', background: '#a9a9a9' });
    const shade = el(root, 'pz-abs', { inset: '0', background: 'var(--bg)', pointerEvents: 'none' });
    return (t, d) => {
      const p = tween(t, 0.6, 1.7, ease.inOut);
      T(world, `translateY(${lerp(70, 0, p)}px) scale(${lerp(1.8, 1, p) * (1 - 0.015 * Math.max(0, t - 2.3))})`);
      hw.forEach((s, i) => { const q = sp(t - 0.05 - i * 0.07, 200); T(s, `translateY(${(1 - q) * 50}px)`); s.style.opacity = clamp(q * 1.5); });
      const q = tween(t, 0.35, 0.5); desc.style.opacity = q; btn.style.opacity = tween(t, 0.5, 0.5);
      T(prog, `scaleX(${tween(t, 0, 2.6, ease.inOut)})`);
      shade.style.opacity = exit ? tween(t, d - 0.3, 0.3, ease.in) : 0;
    };
  }

  // ---------- 13. horizon title: a horizon draws, the line rises from behind it with a reflection, the wordmark follows ----------
  function horizonTitle(root, { title = 'Everything after the idea.', exit = true } = {}) {
    const { world, frame } = stage(root);
    const Y = 700;
    const dawn = el(world, 'pz-abs', { left: '0', right: '0', top: '0', height: Y + 'px', background: 'linear-gradient(transparent 35%, #f5fde4 80%, #eefcd2 100%)' });
    const clip = el(world, 'pz-abs', { left: '0', right: '0', top: '0', height: Y + 'px', overflow: 'hidden' });
    const sun = el(clip, 'pz-abs', { left: '760px', top: '0', width: '400px', height: '400px', borderRadius: '50%', opacity: '0.7', background: 'radial-gradient(circle,#c9f04f 0%,#c9f04f99 35%,#c9f04f00 68%)' });
    const tStyle = { left: '0', right: '0', textAlign: 'center', fontSize: '136px', lineHeight: '200px', letterSpacing: '-.045em' };
    const main = el(clip, 'pz-abs pz-big', { ...tStyle, top: Y - 205 + 'px', textShadow: '0 0 30px #fff, 0 0 10px #fff' });
    const mw = words(main, title);
    const refl = el(world, 'pz-abs', { left: '0', right: '0', top: Y + 2 + 'px', height: '205px', overflow: 'hidden', transform: 'scaleY(-1)', opacity: '0.08', filter: 'blur(2px)',
      maskImage: 'linear-gradient(to top, #000, transparent 85%)', webkitMaskImage: 'linear-gradient(to top, #000, transparent 85%)' });
    const rt = el(refl, 'pz-abs pz-big', { ...tStyle, top: '0' });
    const rw = words(rt, title);
    const line = el(world, 'pz-abs', { left: '0', right: '0', top: Y - 1 + 'px', height: '2px', background: 'var(--accent-2)', boxShadow: '0 0 24px #c9f04f' });
    const sub = el(world, 'pz-abs', { left: '0', right: '0', top: '900px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '18px' }, `${mark(52)}<img src="${WORDMARK}" height="40">`);
    return (t, d) => {
      frame(t, d, exit);
      T(line, `scaleX(${tween(t, 0, 0.8, ease.inOut)})`);
      dawn.style.opacity = tween(t, 0, 2.2);
      T(sun, `translateY(${lerp(Y, 430, tween(t, 0.3, 2.6))}px)`);
      [mw, rw].forEach(set => set.forEach((s, i) => {
        const p = sp(t - 0.8 - i * 0.12, 120, 0.85);
        T(s, `translateY(${(1 - p) * 230}px)`);
      }));
      const q = tween(t, 1.6, 0.6);
      sub.style.opacity = q;
      T(sub, `translateY(${(1 - q) * 20}px)`);
    };
  }

  // ---------- 14. wheel reveal: a word drum spins and settles on the pick, which gets the lime fill ----------
  function wheelReveal(root, { prefix = 'Starty handles', words: list = ['payments', 'users', 'support', 'emails', 'analytics', 'sign-in', 'growth', 'the grunt work'], pick = 7, turns = 2, exit = true } = {}) {
    const { world, frame } = stage(root);
    const row = el(world, 'pz-abs pz-big', { left: '0', right: '0', top: '470px', height: '140px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '40px', fontSize: '104px', letterSpacing: '-.04em' });
    const pre = el(row, '', {}, prefix);
    const box = el(row, '', { position: 'relative', width: '760px', height: '140px', perspective: '1400px' });
    const band = el(box, 'pz-abs', { left: '-28px', right: '-28px', top: '-6px', bottom: '-6px', borderRadius: '30px', border: '3px solid var(--line-2)', boxSizing: 'border-box' });
    const fill = el(band, 'pz-abs', { inset: '-3px', borderRadius: '30px', background: 'var(--accent)' });
    const drum = el(box, 'pz-abs', { inset: '0', transformStyle: 'preserve-3d' });
    const n = list.length, step = 360 / n, R = Math.round(70 / Math.tan(Math.PI / n));
    const faces = list.map((w, i) => el(drum, 'pz-abs', { inset: '0', display: 'flex', alignItems: 'center', backfaceVisibility: 'hidden', transform: `rotateX(${-i * step}deg) translateZ(${R}px)` }, w));
    const total = turns * 360 + pick * step;
    const fr = x => total * spring(x - 0.3, { k: 28, c: 9 });
    return (t, d) => {
      frame(t, d, exit);
      const r = fr(t), blur = Math.min(speed(fr, t) / 120, 10);
      T(drum, `translateZ(${-R}px) rotateX(${r}deg)`);
      faces.forEach((f, i) => {
        const a = ((r - i * step) % 360 + 540) % 360 - 180;
        f.style.opacity = clamp(Math.cos(a * Math.PI / 180) * 1.4 - 0.1) * (i === pick ? 1 : 1 - tween(t, 1.9, 0.35));
        f.style.filter = `blur(${blur}px)`;
      });
      const inn = sp(t, 180);
      T(pre, `translateX(${(1 - inn) * -60}px)`); pre.style.opacity = clamp(inn * 1.5);
      T(band, `scale(${1 + pulse(t, 1.95, 0.3) * 0.05})`);
      band.style.opacity = clamp(inn * 1.5);
      fill.style.opacity = tween(t, 1.95, 0.25);
    };
  }

  root.P = { cardRush, promptSend, integrationFlow, expandFill, snapBoard, chartMorph, pageTour, stackBuild, uiUnfold, spinCut, hoverDrop, deskReveal, horizonTitle, wheelReveal,
    util: { el, keys, sp, pulse, speed, rnd, cursor, words, stage, mark, check } };
})(typeof window !== 'undefined' ? window : globalThis);
