# Builds scene.html (the v2 film) from the approved storyboard frames in gen_board.py.
import os, runpy
HERE = os.path.dirname(os.path.abspath(__file__))
B = runpy.run_path(os.path.join(HERE, 'gen_board.py'))
F, css, extra, apps, PILL = B['F'], B['css'], B['extra_css'], B['apps'], B['PILL']

shots = ''.join(f'<div class="shot" id="s{i}">{h}</div>' for i, (h, *_rest) in enumerate(F))
T = [0, 1.6, 3.6, 5.6, 8.0, 8.8, 9.5, 10.8, 12.4, 14.4, 16.0, 20.0, 23.5, 26.5, 29.5, 33.5, 38.0]

js = r'''
const {clamp, lerp, spring, tween, ease} = M;
const S = (el, o) => { if (el) for (const k in o) el.style[k] = o[k]; };
const sp = (t, s, k = 180, z = .78) => spring(t - s, {k, c: 2 * z * Math.sqrt(k)});
const T = __T__;
const PILL = '__PILL__';
const shots = [...document.querySelectorAll('.shot')];
const tpl = document.getElementById('apps').content;
document.querySelectorAll('[data-app]').forEach(c => c.appendChild(tpl.getElementById(c.dataset.app).cloneNode(true)));
const fmt = n => n.toLocaleString('en-US');
const blink = t => (t * 2.2) % 1 < .6 ? 1 : 0;
const cache = {};

function lockup(R, lt) {
  const row = R.querySelector('.ctr > div'), mk = row.querySelector('.mmk'), wm = row.querySelector('.mwm'), tag = row.querySelector('.tag');
  const m = sp(lt, .05, 220, .6);
  S(mk, {transform: `scale(${lerp(.4, 1, m)}) rotate(${(1 - clamp(m)) * -20}deg)`, opacity: clamp(m * 3)});
  S(wm, {clipPath: `inset(0 ${(1 - tween(lt, .2, .5)) * 100}% 0 0)`});
  const g = sp(lt, .7, 260, .55);
  S(tag, {transform: `scale(${lerp(.7, 1, g)})`, opacity: clamp(g * 2)});
  const row2 = R.querySelector('.ctr > div:nth-child(2)');
  S(row2, {opacity: tween(lt, .9, .3)});
  row2.querySelectorAll('.vt').forEach((v, i) => { const s = sp(lt, 1.0 + i * .08, 260, .6); S(v, {transform: `scale(${lerp(.3, 1, s)})`, opacity: clamp(s * 3)}); });
}
function cursorTo(el, x, y) { S(el, {left: x + 'px', top: y + 'px'}); }

const SHOT = [
  // 1 Introducing: blur-in letters
  (R, lt) => {
    R.querySelectorAll('.disp span').forEach((s, i) => { const a = tween(lt, .08 + i * .07, .5); S(s, {filter: `blur(${(1 - a) * 18}px)`, opacity: a, display: 'inline-block', transform: `translateX(${(1 - a) * 24}px)`}); });
    S(R.querySelector('.hzd'), {height: lerp(16, 34, tween(lt, 0, 1.4)) + '%'});
  },
  // 2 Lockup
  (R, lt) => lockup(R, lt),
  // 3 Type prompt at headline size
  (R, lt) => {
    const full = 'Build an agentic video editor', n = clamp(Math.floor(lt * 22), 0, full.length), s = full.slice(0, n), k = Math.max(0, n - 6);
    const d = R.querySelector('.disp');
    S(R.querySelector('.ctr'), {justifyContent: 'flex-start', paddingLeft: '150px'}); S(d, {fontSize: '160px'});
    d.innerHTML = s.slice(0, k) + `<span class="gt">${s.slice(k)}</span><span class="bcar" style="opacity:${n < full.length ? 1 : blink(lt)}"></span>`;
  },
  // 4 Slot machine
  (R, lt) => {
    const sl = R.querySelector('.slot');
    if (!cache.slot) { const o = ['a calorie tracker that scans meals', 'a study buddy', 'an interior designer', 'a language tutor', 'a meal planner', 'a fitness coach', 'an agentic video editor', 'a habit tracker', 'a budget app']; sl.innerHTML = `<div class="sw">${o.map(x => `<div>${x}</div>`).join('')}</div>`; cache.slot = 1; }
    const pos = lerp(0, 6, tween(lt, .1, 1.5, ease.inOut));
    S(sl, {WebkitMask: 'linear-gradient(transparent,#000 30%,#000 70%,transparent)', color: 'transparent'});
    S(sl.firstChild, {transform: `translateY(${200 - pos * 80}px)`});
    [...sl.firstChild.children].forEach((c, i) => S(c, {color: `rgba(255,255,255,${Math.max(.14, 1 - Math.abs(i - pos) * .86)})`}));
    const a = R.querySelectorAll('.disp')[1], p = sp(lt, 1.55, 220, .65);
    S(a, {opacity: clamp(p * 2), transform: `translateY(${(1 - clamp(p)) * 50}px)`});
  },
  // 5 Pull back into the Starty composer
  (R, lt) => {
    S(R.querySelector('.sc'), {zoom: lerp(3.4, 2.1, tween(lt, 0, .55, ease.expo))});
    S(R.querySelector('.sc .caret'), {opacity: blink(lt)});
  },
  // 6 Macro click, lime flood
  (R, lt) => {
    const f = R.querySelector('.f'), cur = R.querySelector('svg[viewBox="0 0 12 19"]');
    const c = tween(lt, 0, .35);
    S(cur, {transform: `translate(${(1 - c) * 320}px,${(1 - c) * 260}px)`});
    const send = [...f.children].find(e => e.style.background === 'rgb(30, 30, 30)' || e.style.background.includes('#1e1e1e'));
    const press = lt > .38 && lt < .52;
    S(send, {transform: `scale(${press ? .94 : 1})`});
    let fl = f.querySelector('.flood'); if (!fl) { fl = document.createElement('div'); fl.className = 'flood'; f.appendChild(fl); }
    S(fl, {clipPath: `circle(${tween(lt, .5, .2, ease.in) * 2300}px at 1070px 439px)`});
  },
  // 7 Build anything inside
  (R, lt) => {
    const h = R.querySelector('.disp'), p = tween(lt, 0, .35);
    S(h, {opacity: p, transform: `translateY(${(1 - p) * 60}px)`});
    R.querySelectorAll('.vt').forEach((v, i) => { const s = sp(lt, .3 + i * .12, 260, .55); S(v, {transform: `translateY(${(1 - clamp(s)) * 120}px) scale(${lerp(1.4, 1, s)})`, opacity: clamp(s * 3)}); });
  },
  // 8 Setup card with agent tabs
  (R, lt) => {
    const card = R.querySelector('.setup'), p = tween(lt, 0, .4);
    S(card, {opacity: p, transform: `translateY(${(1 - p) * 80}px)`});
    const tabs = [...R.querySelectorAll('.stab')], sw = [0, .55, .85, 1.15], names = ['Claude', 'Codex', 'Hermes', 'OpenClaw'];
    let ai = 0; sw.forEach((s, i) => { if (lt >= s) ai = i; });
    tabs.forEach((tb, i) => tb.classList.toggle('on', i === ai));
    R.querySelectorAll('.step')[1].lastElementChild.textContent = `Restart ${names[ai]}. Starty shows up in its tools.`;
    const f = R.querySelector('.f'), fr = f.getBoundingClientRect(), sc = fr.width / 1920;
    const at = i => { const r = tabs[i].getBoundingClientRect(); return [(r.x - fr.x) / sc + r.width / sc * .6, (r.y - fr.y) / sc + r.height / sc * .6]; };
    const prev = at(Math.max(0, ai - 1)), cur = at(ai), m = ai ? tween(lt, sw[ai] - .16, .16, ease.inOut) : 1;
    cursorTo(R.querySelector('.cur'), lerp(prev[0], cur[0], m), lerp(prev[1], cur[1], m) + (1 - p) * 80);
  },
  // 9 All four agents, then push into Claude
  (R, lt) => {
    R.querySelectorAll('.cell').forEach((c, i) => { const s = sp(lt, i * .1, 220, .7); S(c, {opacity: clamp(s * 2), transform: `scale(${lerp(.9, 1, s)})`}); });
    const z = tween(lt, 1.3, .7, ease.inOut), tr = `translate(${460 * z}px,${250 * z}px) scale(${1 + .9 * z})`;
    S(R.querySelector('.g4'), {transformOrigin: '500px 290px', transform: tr});
    S(R.querySelector('.brk4'), {transformOrigin: '442px 262px', transform: tr, opacity: tween(lt, 1.0, .2)});
  },
  // 10 Claude composer macro: type, pill, click
  (R, lt) => {
    const full = 'Build me an agentic video editor, like CapCut, using ', n = clamp(Math.floor(lt * 70), 0, full.length);
    const tx = R.querySelector('.cc .txt'); tx.innerHTML = full.slice(0, n) + (n === full.length ? PILL : '');
    const pill = tx.querySelector('.mention'); if (pill) { const s = sp(lt, full.length / 70, 300, .55); S(pill, {display: 'inline-block', transform: `scale(${lerp(.5, 1, s)})`}); }
    const c = tween(lt, .8, .4, ease.inOut); S(R.querySelector('.cur'), {transform: `translate(${(1 - c) * 280}px,${(1 - c) * 220}px)`});
    S(R.querySelector('.cc .send'), {transform: `scale(${lt > 1.28 && lt < 1.42 ? .88 : 1})`});
  },
  // 11 Build hero
  (R, lt) => {
    const rows = [...R.querySelectorAll('.brow')]; let done = 0;
    rows.forEach((r, k) => {
      const dAt = .5 + k * .58, rAt = dAt - .58, st = lt >= dAt ? 'done' : lt >= rAt ? 'run' : 'todo';
      if (st === 'done') done++;
      if (r.dataset.st !== st) { r.dataset.st = st; r.className = 'brow ' + st; r.firstElementChild.outerHTML = st === 'done' ? '<span class="bchk">✓</span>' : st === 'run' ? '<span class="bspin"></span>' : '<span class="bemp"></span>'; }
      if (st === 'done') { const s = sp(lt, dAt, 320, .5); S(r.firstElementChild, {transform: `scale(${lerp(.4, 1, s)})`}); }
      const lab = r.children[1]; lab.textContent = lab.textContent.replace(/^Adding/, st === 'done' ? 'Added' : 'Adding').replace(/^Deploy(ed)?/, st === 'done' ? 'Deployed' : 'Deploy');
    });
    R.querySelectorAll('.bspin').forEach(s => S(s, {transform: `rotate(${lt * 540}deg)`}));
    const prog = clamp((lt - .5 + .58) / (6 * .58)); S(R.querySelector('.pbar i'), {width: prog * 100 + '%'});
    const hdr = R.querySelector('.pbar').previousElementSibling; hdr.lastElementChild.textContent = `${done} of 6`;
    const top = R.querySelector('.pbar').parentElement.firstElementChild.children;
    const secs = Math.min(34, 28 + Math.floor(lt * 1.8));
    top[3].textContent = done === 6 ? `Live · ${secs}s` : `Building · ${secs}s`;
    S(top[2], {opacity: done === 6 ? 0 : 1});
  },
  // 12 AgentCut is live
  (R, lt) => {
    const s = sp(lt, 0, 110, .85), p = R.querySelector('#panel');
    S(p, {transform: `translateY(${(1 - s) * 300}px) rotateY(${lerp(-34, -16, s)}deg) rotateX(4deg)`, opacity: clamp(s * 3)});
    const h = R.querySelector('.disp'), a = tween(lt, .35, .5); S(h, {opacity: a, transform: `translateY(${(1 - a) * 50}px)`});
    S(R.querySelector('.disp + .mono'), {opacity: tween(lt, .9, .4)});
  },
];
function stat(R, lt, N, extra) {
  S(R.querySelector('.chipv'), {opacity: tween(lt, .1, .3)});
  const b = sp(lt, .15, 260, .65); S(R.querySelector('.qb'), {transform: `scale(${lerp(.8, 1, b)})`, opacity: clamp(b * 2)});
  const tl = R.querySelector('.tool'); S(tl.parentElement, {opacity: tween(lt, .45, .2)});
  const st = tl.querySelector('.st'), ok = lt >= 1.0;
  if (st.dataset.ok !== String(ok)) { st.dataset.ok = ok; st.innerHTML = ok ? '<span class="chk"><svg viewBox="0 0 24 24" width="12" height="12"><path d="M20 6 9 17l-5-5" stroke="#0f0f0f" stroke-width="3" fill="none"/></svg></span>' : '<span class="spin"></span>'; }
  S(st.querySelector('.spin'), {transform: `rotate(${lt * 540}deg)`});
  const v = Math.round(N * tween(lt, 1.0, 1.1)); const num = R.querySelector('.num'); num.textContent = fmt(v); S(num, {opacity: tween(lt, .95, .15)});
  S(num.nextElementSibling, {opacity: tween(lt, 1.5, .4)});
  if (extra) extra(R, lt);
}
SHOT.push((R, lt) => stat(R, lt, 3412));
SHOT.push((R, lt) => stat(R, lt, 486, (R, lt) => { S(R.querySelector('.ratio'), {opacity: tween(lt, 1.5, .3)}); S(R.querySelector('.ratio i'), {width: 14.2 * tween(lt, 1.7, .7) + '%'}); }));
SHOT.push((R, lt) => stat(R, lt, 2926, (R, lt) => {
  const m = R.querySelector('.mail'), s = sp(lt, 1.9, 160, .75);
  S(m, {transform: `translateX(${(1 - s) * 500}px) rotate(${lerp(14, 4, s)}deg)`, opacity: clamp(s * 2)});
}));
SHOT.push((R, lt) => {
  lockup(R, lt);
  const term = R.querySelector('#term'), txt = 'npx starty-mcp --key YOUR_KEY', n = clamp(Math.floor((lt - 1.5) * 24), 0, txt.length);
  S(term, {opacity: tween(lt, 1.3, .25)}); term.children[1].textContent = txt.slice(0, n);
  S(term.querySelector('.blk'), {opacity: n < txt.length ? 1 : blink(lt)});
  S(R.querySelector('.hzd'), {height: lerp(40, 58, tween(lt, 0, 1.5)) + '%'});
});

window.render = function (t) {
  let k = 0; while (k < T.length - 2 && t >= T[k + 1]) k++;
  shots.forEach((s, i) => s.style.display = i === k ? 'block' : 'none');
  const R = shots[k], lt = t - T[k], d = T[k + 1] - T[k];
  S(R.querySelector('.f'), {transform: `scale(${1 + .035 * lt / d})`});   // per-shot drift: nothing ever freezes
  R.querySelectorAll('.hzd,.hzl').forEach(h => { if (!h.dataset.h) h.dataset.h = parseFloat(h.style.height); });
  SHOT[k](R, lt);
  R.querySelectorAll('.hzd,.hzl').forEach(h => { if (k !== 0 && k !== 15) S(h, {height: h.dataset.h * (1 + .05 * Math.sin(t * 1.3)) + '%'}); });
};
'''.replace('__T__', str(T)).replace('__PILL__', PILL)

html = f'''<!doctype html><html><head><meta charset="utf-8"><script src="../../lib/motion.js"></script><style>{css}{extra}
body{{margin:0;background:#000;width:1920px;height:1080px;overflow:hidden}}
.shot{{position:absolute;left:0;top:0;width:1920px;height:1080px;display:none;overflow:hidden}}
.shot .f{{margin:0}}
.sw>div{{height:80px;line-height:80px;white-space:nowrap}}
.flood{{position:absolute;inset:0;background:linear-gradient(#c9f04f 55%,#a9cc2c 80%,#3f4a12)}}
</style></head><body>
<template id="apps">{apps}</template>
{shots}
<script>{js}</script></body></html>'''
open(os.path.join(HERE, 'scene.html'), 'w').write(html)
print('scene.html', len(F), 'shots,', T[-1], 's')
