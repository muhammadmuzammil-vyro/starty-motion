// Motion helpers for scenes. Every function is a pure function of time, so any frame
// can be painted in any order: that is what makes headless frame capture exact.
// Load in a scene with <script src="../../lib/motion.js"></script>; exposes window.M.
(function (root) {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, p) => a + (b - a) * p;

  // Closed-form damped spring from 0 to 1. t in seconds since the spring started.
  // k stiffness, c damping, m mass (same meaning as most UI spring APIs).
  function spring(t, { k = 170, c = 26, m = 1 } = {}) {
    if (t <= 0) return 0;
    const w0 = Math.sqrt(k / m);
    const z = c / (2 * Math.sqrt(k * m));
    if (z < 1) {
      const wd = w0 * Math.sqrt(1 - z * z);
      return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t));
    }
    if (z === 1) return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
    const s = Math.sqrt(z * z - 1);
    const r1 = -w0 * (z - s), r2 = -w0 * (z + s);
    return 1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
  }

  // CSS cubic-bezier(x1, y1, x2, y2) as an easing function, so a product's own curves can be reused.
  function bezier(x1, y1, x2, y2) {
    const f = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
    return x => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let lo = 0, hi = 1, t = x;
      for (let i = 0; i < 30; i++) { // bisection: always converges, plenty precise for pixels
        if (f(x1, x2, t) < x) lo = t; else hi = t;
        t = (lo + hi) / 2;
      }
      return f(y1, y2, t);
    };
  }

  // Curves taken from the Starty product (starty-web), most used first.
  const ease = {
    linear: x => x,
    out: bezier(0.22, 1, 0.36, 1),   // default UI arrival
    pill: bezier(0.32, 0.72, 0, 1),  // tab pill, drawers, sheets
    expo: bezier(0.16, 1, 0.3, 1),   // long settles
    inOut: bezier(0.4, 0, 0.2, 1),   // moves between two places
    in: bezier(0.7, 0, 0.84, 0),     // exits
  };

  // 0..1 progress of a window [start, start + dur], eased.
  const tween = (t, start, dur, e = ease.out) => e(clamp((t - start) / dur));

  // Spring that starts at `start`, mapped from a to b.
  const go = (t, start, a, b, opts) => lerp(a, b, spring(t - start, opts));

  const api = { clamp, lerp, spring, bezier, ease, tween, go };
  root.M = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
