// How long each shot type needs, from its content; its params (schema) and its sound cues.
// Shared by bin/compile (node) and lib/film.js (browser). Rules come from LEARNINGS: typing 26 chars/s,
// rows ~0.65 s apart, readable lines held >= 1.2 s, endings ~4 s.
// Word sync: a shot's `on: ["word", ...]` is resolved by bin/compile from the VO word timings to `at: [s, ...]`
// (seconds from the shot start); shots that tick (plan steps, setup rows, table/page rows, agent tools) use `at[i]`.
(function (root) {
  const TYPE = 26;           // chars per second, typed prompts
  const STEP = 0.65;         // seconds between rows ticking
  const HOLD = 1.2;          // minimum hold after something finishes, so it can be read
  const SWAP = 0.24;         // a state change inside a product panel crossfades, never cuts (LEARNINGS)
  const len = s => String(s || '').length;
  const readHold = s => Math.min(2.0, Math.max(1.2, 1.45 + 0.012 * len(s))); // a line stays ~1.5 s whatever its length (ADDX, n=213)
  const tick = (p, i, first, gap) => (p.at && p.at[i] != null ? p.at[i] : first + i * gap);
  // Starty's thinking states, in product order and with product timing (starty-web turn-start + build-up mark):
  // header Sending → Message received (→ Project created on a first turn) → Getting to work, the mark lands one layer per
  // stage (1, 1, 2, 3; 450 ms apart, 700 ms land), idles (middle dips, top hovers, 1.9 s cycle); then the header hands
  // over to the reply, which for a plan turn is only the plan ("Plan", N of M, steps tick).  Seconds from the shot start.
  const LAND = 0.7, LAYER = 0.45, STAGE = 0.7;
  const plan = p => {
    const a = { sending: 0.3 }; a.received = a.sending + STAGE;
    if (p.first) a['project-created'] = a.received + STAGE;
    a.starting = (a['project-created'] ?? a.received) + STAGE;
    const lands = [a.sending, p.first ? a['project-created'] : a.starting]; lands.push(lands[1] + LAYER);
    const reply = lands[2] + LAND + 1.3;            // one idle hover reads before the header gives way
    const steps = reply + 0.6, n = (p.steps || []).length;
    const doneAt = (p.steps || []).map((_, i) => tick(p, i, steps + STEP, STEP)); // step i is done at doneAt[i]
    const done = n ? doneAt[n - 1] : steps;
    return { stages: a, lands, reply, steps, doneAt, done, end: done + 0.4 + HOLD };
  };
  const rowsAt = (p, first, gap) => (p.rows || []).map((_, i) => tick(p, i, first, gap));
  const support = p => { const arrive = 0.4, write = arrive + 0.5, press = write + len(p.text) / (TYPE * 2.2) + 0.6; return { arrive, write, press, end: press + 1.2 + HOLD }; };
  // phone: the mobile app (kits/starty/mobile). The phone rises, the ask is typed and tapped, steps tick, rows land,
  // numbers count, then the late element (a sheet, the preview card, a toast) arrives. Seconds from the shot start.
  const phone = p => {
    const ty = p.ask && /^(home|chat)$/.test(p.screen) ? 0.7 : null, tapAt = ty != null ? ty + len(p.ask) / TYPE + 0.35 : null;
    const go = tapAt != null ? tapAt + 0.45 : 0.8, n = (p.steps || []).length || (p.screen === 'publish' ? 6 : 0);
    const doneAt = Array.from({ length: n }, (_, i) => tick(p, i, go + 0.4 + STEP, p.screen === 'publish' ? 0.5 : STEP));
    const rows = (p.rows || []).length || ({ analytics: 5, home: 2, preview: 3, more: 3 }[p.screen] || 0);
    const rowAt = Array.from({ length: rows }, (_, i) => tick(p, i, go + (n ? 0 : 0.1), 0.42));
    const busy = Math.max(go, ...doneAt, ...rowAt.map(t => t + 0.4), /^(analytics|revenue)$/.test(p.screen) ? go + 1.6 : 0);
    const late = /^(plan|publish|capabilities|account)$/.test(p.screen) ? busy + 0.45 : null;
    return { ty, tapAt, go, doneAt, rowAt, late, end: (late ?? busy) + 0.45 + HOLD };
  };
  const PUBLISH = ['Preparing', 'Building your app', 'Checking the build and database changes', 'Uploading', 'Updating the live database', 'Checking the new version starts', 'Going live'];
  const publish = p => { const n = (p.stages || PUBLISH).length, at = Array.from({ length: n }, (_, i) => tick(p, i, 0.9, 0.5)); return { at, live: at[n - 1] + 0.45, end: at[n - 1] + 0.45 + 0.5 + HOLD + 0.4 }; };
  // caps: the composer's Capabilities button is clicked, the backdrop dims and the dialog zooms in (the product's own), browse
  // rows land, the cursor presses + on the one being added, Adding… → Added, then "In your app" counts up by one.
  const caps = p => { const n = (p.sections || [0, 0, 0, 0].map(() => [0, 0, 0, 0])).flat().length, open = 1.5, land = i => open + 0.25 + i * 0.05;
    const t0 = land(n - 1) + 0.4, press = t0 + 1.05, pending = t0 + 1.2, added = pending + 1.5, bump = added + 0.25;
    return { c0: 0.3, open, land, t0, press, pending, added, bump, end: bump + 0.45 + HOLD }; };
  // ui: one real product screen played as beats (film.js UIS holds its markup). A beat is a click on [data-k=c] (travel, rest,
  // press at +1.05, the result at +1.2: the click rule) or a wait of w s. `set` moves named [data-st] elements to a state when
  // the beat lands; `hover` when the cursor arrives. cam/z: what the camera holds from the start of the beat.
  const UIB = {
    versions: [{ c: 'more', set: { menu: 'on' }, cam: 'list', z: 1.6 }, { c: 'restore', hover: { item: 'hi' }, set: { menu: 'off', dlg: 'on' }, cam: 'dlg', z: 1.35 },
      { c: 'confirm', set: { dlg: 'off', call: 'busy', row: 'busy' }, cam: 'sheet', z: 1.3 }, { w: 1.8, set: { call: 'done', row: 'plain', top: 'live', mid: 'undone', new: 'on' } }],
    templates: [{ c: 'card', set: { dlg: 'on' }, cam: 'grid', z: 1.3 }, { c: 'fork', set: { dlg: 'busy' }, cam: 'dlg', z: 1.25 }, { w: 0.7, set: { dlg: 'off', biz: 'wait' }, cam: 'biz', z: 1.5 },
      { w: 0.9, set: { biz: 'start' } }, { w: 0.9, set: { biz: 'step' } }],
    accounts: [{ c: 'connect', set: { gm: 'busy' }, cam: 'org', z: 1.5 }, { w: 1.4, set: { gm: 'on', tabs: 'org', badge: 'off' } }, { c: 'users', set: { tabs: 'users', body: 'users' }, cam: 'dlg', z: 1.15 }],
    agents: [{ c: 'tab', set: { hd: 'connectors', body: 'conn' }, cam: 'dlg', z: 1 }, { c: 'add', set: { body: 'pick' }, cam: 'body', z: 1.25 }, { c: 'app', set: { body: 'tools' } },
      { c: 'go', set: { body: 'saving', save: 'saving' } }, { w: 1.1, set: { body: 'done', save: 'saved', gm: 'on' }, cam: 'dlg', z: 1.15 }],
    notifications: [{ c: 'bell', set: { bell: 'open', pnl: 'all' }, cam: 'bell', z: 2.4 }, { w: 0.5, cam: 'pnl', z: 1.35 }, { c: 'sales', set: { pnl: 'sale' } }, { w: 1 }],
    businesses: [{ w: 0.5, set: { steps: '2' }, cam: 'spot', z: 1.9 }, { w: 0.6, set: { steps: '3' } }, { w: 0.7, set: { spot: 'live' } }, { w: 0.4 }],
    billing: [{ c: 'up', set: { card: 'pending' }, cam: 'card', z: 1.35 }, { w: 1.1, set: { card: 'off', toast: 'on', after: 'on' }, cam: 'all', z: 1.1 }, { w: 0.6 }],
    settings: [{ c: 'dark', set: { ap: 'dark', theme: 'dark' }, cam: 'page', z: 1.3 }, { w: 1.2, cam: 'all', z: 1 }],
    clarify: [{ c: 'opt', hover: { opt: 'hi' }, set: { card: 'off', line: 'answer', after: 'on' }, cam: 'card', z: 1.4 }, { w: 1, cam: 'all', z: 1.2 }],
  };
  const ui = p => { let t = 0.9; const beats = (UIB[p.screen] || []).map(b => { const c0 = t; if (b.c) { t += 1.2; const r = { ...b, c0, arrive: c0 + 0.8, press: c0 + 1.05, t }; t += b.hold ?? 0.35; return r; } t += b.w; return { ...b, c0, t }; });
    return { beats, end: t + HOLD }; };
  const NEED = {
    ui: p => ui(p).end,
    caps: p => caps(p).end,
    publish: p => publish(p).end,
    phone: p => phone(p).end,
    title: p => 0.6 + len(p.text) * 0.035 + readHold(p.text),          // letters in, then the ADDX line hold
    prompt: p => 0.4 + len(p.text) / TYPE + 1.65,                       // type, travel, press; cut on the click release (ADDX)
    line: p => 0.2 + (p.reveal === 'type' ? len(p.text) / TYPE : String(p.text || '').split(' ').length * (p.pace === 'punch' ? 0.15 : 0.45)) + ((p.chips || []).some(c => c.to != null) ? 0.8 : 0) + readHold(p.text),
    punch: p => 0.05 + (p.words || []).length * (p.beat || 0.5) + (p.beat || 0.5),
    chapter: () => 0.9,
    focus: p => (p.press ? 2.6 : 1.4) + (p.caption ? readHold(p.caption) : 0.8),
    marquee: () => 0.1 + 1.6 + 0.9,
    macro: () => 1.1,
    plan: p => plan(p).end,                                            // thinking states, then the plan ticks
    setup: p => Math.max(...rowsAt(p, 0.6, STEP), 0.6) + HOLD + 0.4,
    table: p => Math.max(...rowsAt(p, 0.6, 0.35), 0.6) + HOLD + 0.4,
    page: p => Math.max(...rowsAt(p, 0.9, 0.45), 0.9) + HOLD + 0.6,
    support: p => support(p).end,
    count: p => (p.ask ? 1.4 : 0.3) + 1.6 + HOLD,
    tabs: () => 0.6 + 0.4 + HOLD,
    app: () => 0.5 + 0.35 + 2.4,
    bento: p => 0.6 + (p.tiles || []).length * 0.12 + 1.4 + HOLD,
    agent: p => 0.6 + len(p.ask) / TYPE + 0.5 + (p.tools || []).length * STEP + HOLD,
    kinetic: p => 0.3 + (p.words || []).length * (p.beat || 0.42) + HOLD * 0.6,
    lockup: p => 2.0 + (p.cta ? len(p.cta) / 22 : 0) + 1.6,
  };

  // Params per shot type: kind, max length/count, required. Every shot also takes COMMON.
  const S = (kind, max, req) => ({ kind, max, req: !!req });
  const SECTIONS = 'enum:build|setup|users|revenue|emails|support|analytics';
  const COMMON = { id: S('str'), dur: S('num'), vo: S('str', 140), vo_at: S('num'), in: S('enum:cut|blur|zoom|whip|match|flood|slide|mask|sweep|flash'), dark: S('bool'), tilt: S('num'), settle: S('bool'),
    note: S('str'), mark: S('bool'), horizon: S('num'), on: S('list', 12), camera: S('enum:auto|wide|follow'), zoom: S('num') };
  const SCHEMA = {
    title: { text: S('str', 36, 1), key: S('str'), sub: S('str', 60), size: S('num') },
    prompt: { text: S('str', 70, 1), surface: S('enum:home|workspace'), greeting: S('str', 40) },
    macro: {},
    plan: { ask: S('str', 60, 1), steps: S('list', 6, 1), first: S('bool') },
    setup: { title: S('str', 40), rows: S('list', 6, 1) },
    table: { kind: S('enum:payments|people'), title: S('str', 30), rows: S('list', 6, 1) },
    page: { section: S('enum:emails|analytics|revenue|users', 0, 1), title: S('str', 30), description: S('str', 70), rows: S('list', 6, 1), live: S('bool') },
    support: { email: S('str', 40), text: S('str', 220, 1) },
    count: { value: S('num', 0, 1), label: S('str', 40), prefix: S('str', 3), suffix: S('str', 6), ask: S('str', 60) },
    tabs: { from: S(SECTIONS), to: S(SECTIONS) },
    app: { url: S('str', 40), image: S('str'), caption: S('str', 50) },
    bento: { tiles: S('list', 6, 1) },
    agent: { ask: S('str', 70, 1), reply: S('str', 80), tools: S('list', 4) },
    kinetic: { words: S('list', 8, 1), beat: S('num'), key: S('str') },
    lockup: { cta: S('str', 40), command: S('bool'), line: S('str', 60) },
    line: { text: S('str', 80, 1), key: S('str'), reveal: S('enum:word|type'), pace: S('enum:punch|calm'), size: S('num'), lead: S('str', 30), box: S('bool'), behind: S('enum:mark|none'), chips: S('list', 3) },
    punch: { words: S('list', 6, 1), beat: S('num'), flip: S('bool') },
    chapter: { word: S('str', 14, 1) },
    focus: { part: S('str', 0, 1), slots: S('obj'), zoom: S('num'), width: S('num'), dof: S('num'), lift: S('bool'), caption: S('str', 50), press: S('bool') },
    marquee: { words: S('list', 10, 1), key: S('str') },
    publish: { name: S('str', 24), host: S('str', 40), stages: S('list', 7) },
    ui: { n: S('num'), ask: S('str', 70), screen: S('enum:versions|templates|accounts|agents|clarify|notifications|businesses|billing|settings', 0, true), name: S('str', 32), rows: S('list', 5), question: S('str', 48), options: S('list', 4), agent: S('str', 24), app: S('str', 20) },
    caps: { add: S('str', 28), description: S('str', 60), category: S('enum:agents|image|video|audio|vision|text|documents|web'), sections: S('list', 3), counts: S('obj'), inApp: S('num') },
    phone: { screen: S('enum:home|chat|plan|preview|publish|analytics|revenue|users|versions|capabilities|more|drawer|account', 0, 1), ask: S('str', 70), steps: S('list', 6),
      rows: S('list', 6), stats: S('list', 4), business: S('str', 24), url: S('str', 40), headline: S('str', 50), name: S('str', 20), mrr: S('num'), paying: S('num'),
      change: S('str', 30), keep: S('str', 12), current: S('num'), since: S('str', 12), segment: S('num'), users: S('num'), caps: S('num'), env: S('str', 10) },
  };
  // → problems, e.g. 'shot s3: unknown param "step" (did you mean "steps"?)'
  const check = (shot, id) => {
    const out = [], sch = SCHEMA[shot.type]; if (!sch) return [`shot ${id}: unknown type "${shot.type}". Types: ${Object.keys(SCHEMA).join(', ')}`];
    const all = { ...COMMON, ...sch, type: S('str') };
    for (const [k, v] of Object.entries(shot)) {
      const r = all[k];
      if (!r) { const near = Object.keys(all).find(n => n.startsWith(k.slice(0, 3)) || k.startsWith(n.slice(0, 3))); out.push(`shot ${id}: unknown param "${k}"${near ? ` (did you mean "${near}"?)` : ''}`); continue; }
      if (r.kind.startsWith('enum:') && !r.kind.slice(5).split('|').includes(v)) out.push(`shot ${id}: ${k} must be one of ${r.kind.slice(5).replace(/\|/g, ', ')}`);
      if (r.kind === 'str' && typeof v !== 'string') out.push(`shot ${id}: ${k} must be text`);
      if (r.kind === 'str' && r.max && len(v) > r.max) out.push(`shot ${id}: ${k} is ${len(v)} chars, keep it under ${r.max} (it has to read on a phone)`);
      if (r.kind === 'list' && !Array.isArray(v)) out.push(`shot ${id}: ${k} must be a list`);
      if (r.kind === 'list' && r.max && v.length > r.max) out.push(`shot ${id}: ${k} has ${v.length} items, at most ${r.max}`);
      if (r.kind === 'num' && typeof v !== 'number') out.push(`shot ${id}: ${k} must be a number`);
      if (r.kind === 'obj' && (typeof v !== 'object' || Array.isArray(v))) out.push(`shot ${id}: ${k} must be an object`);
      if (r.kind === 'bool' && typeof v !== 'boolean') out.push(`shot ${id}: ${k} must be true or false`);
    }
    for (const [k, r] of Object.entries(sch)) if (r.req && shot[k] == null) out.push(`shot ${id}: ${shot.type} needs "${k}"`);
    return out;
  };

  // Sound cues: [{t (s from shot start), sfx, dur?}]; sfx = a file in engine/assets/sfx (bin/sfx-make).
  // ADDX: sound = clicks and typing (~3.3 per 10 s), soft ticks as things land, a riser only into a reveal, no whoosh on cuts.
  const CUES = {
    prompt: p => { const t0 = 0.4 + len(p.text) / TYPE + 0.3; return [{ t: 0.4, sfx: 'type', dur: len(p.text) / TYPE }, { t: t0 + 1.08, sfx: 'click' }]; },
    macro: () => [{ t: 0.55, sfx: 'click' }, { t: 0.72, sfx: 'whoosh' }],   // the flood is a deliberate fast move (check exempts it)
    plan: p => plan(p).doneAt.map(t => ({ t, sfx: 'tick' })),
    setup: p => rowsAt(p, 0.6, STEP).map(t => ({ t, sfx: 'tick' })),
    table: p => rowsAt(p, 0.6, 0.35).map(t => ({ t, sfx: 'tick' })),
    page: p => rowsAt(p, 0.9, 0.45).map(t => ({ t, sfx: 'tick' })),
    support: p => { const k = support(p); return [{ t: k.write, sfx: 'type', dur: k.press - k.write - 0.6 }, { t: k.press, sfx: 'click' }]; },
    count: p => [{ t: p.ask ? 1.4 : 0.3, sfx: 'riser' }],
    tabs: () => [{ t: 0.55, sfx: 'click' }],
    app: () => [{ t: 0, sfx: 'riser' }],
    agent: p => { const e = 0.4 + len(p.ask) / TYPE; return [{ t: 0.4, sfx: 'type', dur: len(p.ask) / TYPE }, { t: e + 1.17, sfx: 'click' }, ...(p.tools || []).map((_, i) => ({ t: e + 1.8 + i * STEP, sfx: 'tick' }))]; },
    line: p => (p.reveal === 'type' ? [{ t: 0.2, sfx: 'type', dur: len(p.text) / TYPE }] : []),
    focus: p => (p.press ? [{ t: Math.max(0.6, NEED.focus(p) - 1.6) + 1.08, sfx: 'click' }] : []),
    lockup: () => [{ t: 0.1, sfx: 'stinger' }],
    publish: p => [...publish(p).at.map(t => ({ t, sfx: 'tick' })), { t: publish(p).live, sfx: 'riser' }],
    ui: p => ui(p).beats.map(b => b.c ? { t: b.press, sfx: 'click' } : { t: b.t, sfx: 'tick' }),
    caps: p => { const k = caps(p); return [{ t: k.open - 0.15, sfx: 'click' }, { t: k.press, sfx: 'click' }, { t: k.added, sfx: 'tick' }]; },
    phone: p => { const k = phone(p); return [...(k.ty != null ? [{ t: k.ty, sfx: 'type', dur: len(p.ask) / TYPE }, { t: k.tapAt, sfx: 'click' }] : []),
      ...k.doneAt.map(t => ({ t, sfx: 'tick' })), ...k.rowAt.map(t => ({ t, sfx: 'tick' }))]; },
  };
  // when a shot's first tick naturally lands (seconds from its start): word-synced VO is placed so its first word lands here
  const FIRST = { plan: p => plan({ ...p, at: null }).doneAt[0], setup: () => 0.6, table: () => 0.6, page: () => 0.9,
    agent: p => 0.4 + len(p.ask) / TYPE + 1.8, kinetic: () => 0.3, publish: () => 0.9, caps: p => caps({ ...p, at: null }).added, ui: p => ui(p).beats[0]?.t ?? null, phone: p => { const k = phone({ ...p, at: null }); return k.doneAt[0] ?? k.rowAt[0] ?? null; } };
  const firstTick = shot => (FIRST[shot.type] ? FIRST[shot.type](shot) : null);
  const IN_CUE = { flood: 'whoosh', mask: 'whoosh' }; // reveals only; plain cuts and moves stay silent (ADDX)
  const cues = shot => [...(IN_CUE[shot.in] ? [{ t: 0, sfx: IN_CUE[shot.in] }] : []), ...((CUES[shot.type] || (() => []))(shot))];

  const need = shot => {
    const f = NEED[shot.type];
    if (!f) throw new Error(`unknown shot type "${shot.type}". Types: ${Object.keys(NEED).join(', ')}`);
    return Math.round(f(shot) * 100) / 100;
  };
  const api = { need, plan, phone, publish, caps, ui, PUBLISH, firstTick, support, rowsAt, check, cues, SCHEMA, COMMON, types: Object.keys(NEED), TYPE, STEP, HOLD, SWAP };
  if (typeof module !== 'undefined') module.exports = api; else root.Timing = api;
})(typeof window !== 'undefined' ? window : globalThis);
