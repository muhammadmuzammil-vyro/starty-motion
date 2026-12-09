// How long each shot type needs, from its content. Shared by bin/compile (node) and lib/film.js (browser).
// Rules come from LEARNINGS: typing 26 chars/s, rows ~0.65 s apart, readable lines held >= 1.2 s, endings ~4 s.
(function (root) {
  const TYPE = 26;           // chars per second, typed prompts
  const STEP = 0.65;         // seconds between rows ticking
  const HOLD = 1.2;          // minimum hold after something finishes, so it can be read
  const len = s => String(s || '').length;
  // Starty's thinking states, in product order and with product timing (starty-web turn-start + build-up mark):
  // header Sending → Message received (→ Project created on a first turn) → Getting to work, the mark lands one layer per
  // stage (1, 1, 2, 3; 450 ms apart, 700 ms land), idles (middle dips, top hovers, 1.9 s cycle); then the header gives
  // way to the reply, which for a plan turn is only the plan ("Plan", N of M, steps tick).  Seconds from the shot start.
  const LAND = 0.7, LAYER = 0.45, STAGE = 0.7;
  const plan = p => {
    const a = { sending: 0.3 }; a.received = a.sending + STAGE;
    if (p.first) a['project-created'] = a.received + STAGE;
    a.starting = (a['project-created'] ?? a.received) + STAGE;
    const lands = [a.sending, p.first ? a['project-created'] : a.starting]; lands.push(lands[1] + LAYER);
    const reply = lands[2] + LAND + 1.3;            // one idle hover reads before the header gives way
    const steps = reply + 0.6, done = steps + (p.steps || []).length * STEP;
    return { stages: a, lands, reply, steps, done, end: done + 0.4 + HOLD };
  };
  const NEED = {
    title: p => Math.max(1.6, 0.5 + len(p.text) * 0.035 + HOLD),
    prompt: p => 0.4 + len(p.text) / TYPE + 0.5 + 1.0 + 0.6,          // type, travel, press, beat
    macro: () => 1.1,
    plan: p => plan(p).end,                                            // thinking states, then the plan ticks
    setup: p => 0.6 + (p.rows || []).length * STEP + HOLD,
    table: p => 0.6 + (p.rows || []).length * 0.35 + HOLD + 0.4,
    count: p => (p.ask ? 1.4 : 0.3) + 1.6 + HOLD,
    tabs: () => 0.6 + 0.4 + HOLD,
    app: () => 0.5 + 0.35 + 2.4,
    bento: p => 0.6 + (p.tiles || []).length * 0.12 + 1.4 + HOLD,
    agent: p => 0.6 + len(p.ask) / TYPE + 0.5 + (p.tools || []).length * STEP + HOLD,
    lockup: p => 2.0 + (p.cta ? len(p.cta) / 22 : 0) + 1.6,
  };
  const need = shot => {
    const f = NEED[shot.type];
    if (!f) throw new Error(`unknown shot type "${shot.type}". Types: ${Object.keys(NEED).join(', ')}`);
    return Math.round(f(shot) * 100) / 100;
  };
  const api = { need, plan, types: Object.keys(NEED), TYPE, STEP, HOLD };
  if (typeof module !== 'undefined') module.exports = api; else root.Timing = api;
})(typeof window !== 'undefined' ? window : globalThis);
