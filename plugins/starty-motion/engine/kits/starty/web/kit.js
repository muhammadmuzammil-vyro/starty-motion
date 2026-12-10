// Starty screen kit runtime. Load after parts.js:
//   <link rel="stylesheet" href="../../kits/starty/web/starty.css">
//   <script src="../../kits/starty/web/parts.js"></script><script src="../../kits/starty/web/kit.js"></script>
// Kit.html('plan-step-done', {title:'Connect Stripe'})  → HTML string of the real component with slots filled.
// Kit.el(...) → a DOM element. Kit.names() lists parts. Kit.sync(t) freezes CSS animations at scene time t.
(function (root) {
  const P = root.KIT_PARTS || {};
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const html = (name, slots = {}) => {
    if (!(name in P)) throw new Error(`Kit: no part "${name}". Parts: ${Object.keys(P).join(', ')}`);
    return P[name].replace(/\{\{(\w+)\}\}/g, (_, k) => k === 'children' || k === 'icon' ? (slots[k] ?? '') : esc(slots[k] ?? ''));
  };
  const el = (name, slots) => { const t = document.createElement('template'); t.innerHTML = html(name, slots).trim(); return t.content.firstElementChild; };
  // The product's own CSS animations (shimmer on running lines, spinners) are driven by scene time, never the clock:
  // call Kit.sync(t) at the end of render(t) and every CSS animation is paused at exactly t.
  // An element inside [data-t0="<scene seconds>"] plays its animations from that moment (a layer landing, a state change).
  const sync = t => { for (const a of document.getAnimations()) { a.pause();
    const h = a.effect?.target?.closest?.('[data-t0]'); a.currentTime = (t - (h ? +h.dataset.t0 : 0)) * 1000; } };
  root.Kit = { html, el, sync, names: () => Object.keys(P) };
})(window);
