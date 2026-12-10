// Starty mobile screen kit: whole phone screens of the shipped app (starty-mobile a557570), with the app's copy.
//   MKit.screen(name, p, base) → HTML of a 390 x 844 phone showing that screen. MKit.names() lists the screens.
// Motion contract read by the `phone` shot (lib/film.js): [data-row] land one by one, [data-step] carry
// pending/running/done states ([data-m]), [data-count] count up, [data-type] is typed, [data-press] is clicked,
// [data-after] shows once the press lands, [data-late] arrives at the end (a sheet, a toast).
// Copy is the app's own (strings.xml), layouts checked against the iOS build in the Simulator (2026-12-10); screens the app hides (Emails, Setup, Support) are not here.
(function (root) {
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  let B = '../../';
  const ic = (n, s = 24) => `<i class="mi" style="width:${s}px;height:${s}px;-webkit-mask:url(${B}kits/starty/mobile/icons/${n}.svg) center/contain no-repeat"></i>`;
  const mark = (s, c = 'currentColor') => `<i style="display:inline-block;width:${s}px;height:${s}px;background:${c};-webkit-mask:url(${B}assets/brand/starty-mark.svg) center/contain no-repeat;flex:none"></i>`;
  const word = h => `<i style="display:inline-block;width:${h * 3.4}px;height:${h}px;background:currentColor;-webkit-mask:url(${B}kits/starty/brand/logo/starty-wordmark.svg) left center/contain no-repeat"></i>`;
  const ini = n => String(n || '?').split(' ').map(w => w[0]).join('').slice(0, 2);
  const status = `<div class="isl" data-chrome></div><div class="sb" data-chrome><span>9:41</span><span style="display:flex;gap:6px;align-items:center"><span style="font-size:13px">●●●</span><i></i></span></div>`;
  const TABS = [['chat', 'Chat'], ['preview', 'Preview'], ['analytics', 'Analytics'], ['revenue', 'Revenue'], ['more', 'More']];
  const tabs = on => `<div class="tabs" data-chrome>${TABS.map(([k, l]) => `<div class="tab ${k === on ? 'on' : ''}"><span class="ind">${ic('tab-' + k)}</span>${l}</div>`).join('')}</div>`;
  const btn = (n, x = '') => `<span class="mb" ${x}>${ic(n, 22)}</span>`;
  // business header: round menu button, the business name centred (left of a right-hand action when there is one)
  const bizBar = (p, right = '') => `<div class="tb">${btn('chat-menu')}<div class="nm ${right ? 'l' : ''}">${esc(p.business || 'Northwind')}</div>${right ? `<span style="margin-left:auto">${right}</span>` : ''}</div>`;
  const subBar = (t, right = '') => `<div class="tb">${btn('chat-back')}<div class="nm b">${esc(t)}</div><span style="margin-left:auto">${right}</span></div>`;
  const env = (l = 'Live') => `<span class="env"><span class="sdot" style="${/test/i.test(l) ? 'background:var(--warning)' : /prev/i.test(l) ? 'background:var(--muted-foreground)' : ''}"></span>${esc(l)}${ic('arrow-down', 16)}</span>`;
  const head = (t, e) => `<div style="display:flex;align-items:center"><div class="hl" style="margin:0">${esc(t)} ${ic('arrow-down')}</div>${env(e)}</div>`;
  const chev = `<span class="chev">${ic('trace-chevron', 18)}</span>`;
  const phone = (inner, p, cls = '') => `<div class="mph ${cls} ${p.dark ? 'mdark' : ''}">${status}${inner}<div class="home"></div></div>`;
  const composer = (p, ph = 'Talk or type to change it…') => `<div class="comp"><span class="cb plain">${ic('add')}</span><div class="fld">${p.ask ? `<span data-type="${esc(p.ask)}"></span>` : ''}<span class="ph" ${p.ask ? 'data-ph' : ''}>${esc(ph)}</span></div><span class="cb brand" data-press>${ic(p.ask ? 'chat-send' : 'microphone-2')}</span></div>`;
  const steps = list => list.map((s, i) => `<div class="trace" data-step="${i}"><span class="ti" style="display:grid">
      <span data-m="pending">${ic('trace-circle-dashed', 16)}</span><span data-m="running"><span class="spin"></span></span><span data-m="done"><span class="pk">${ic('trace-check', 10)}</span></span></span><b>${esc(s)}</b></div>`).join('');
  const rows = (list, f) => (list || []).map((r, i) => `<div class="row" data-row="${i}">${f(r, i)}</div>`).join('');

  const S = {
    // Home: "Hi Maya / What business do you want to start?" top-left, Explore business ideas, the composer typing the idea
    home: p => phone(`<div class="tb">${btn('chat-menu')}<span style="position:absolute;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:6px">${mark(24)}${word(22)}</span></div>
      <div class="body" style="padding-top:30px"><div class="t-blg mut" data-row="0">Hi ${esc(p.name || 'Maya')}</div>
      <div class="t-page" data-row="1" style="margin-top:8px">What business do you want to start?</div></div>
      <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:14px">${ic('element-4', 20)}<span class="t-lab">Explore business ideas</span>${ic('arrow-right', 16)}</div>
      ${composer(p, 'Describe your idea…')}<div style="height:26px"></div>`, p),
    // Chat: the ask is typed and sent; the bubble lands in the thread and Starty starts
    chat: p => phone(`${bizBar(p)}<div class="body" style="display:flex;flex-direction:column;justify-content:flex-end;gap:14px;padding-bottom:14px">
      <div class="ub" data-after>${esc(p.ask)}</div><div class="turn" data-after>${mark(18)}<span class="mut">Message received</span></div></div>${composer(p)}${tabs('chat')}`, p),
    // Plan: the turn, "Plan · n of N" with each step ticking, then "Builder worked for…" and the Try card
    plan: p => phone(`${bizBar(p)}<div class="body" style="display:flex;flex-direction:column;gap:16px;padding-top:12px">
      <div class="ub">${esc(p.ask)}</div>
      <div class="trace"><span class="ti">${ic('trace-brain', 16)}</span>Thought for 4s</div>
      <div style="display:flex;flex-direction:column;gap:10px"><div class="trace"><span class="ti">${ic('trace-list-checks', 16)}</span><b>Plan</b><span data-progress="${(p.steps || []).length}">0 of ${(p.steps || []).length}</span></div>
      <div style="display:flex;flex-direction:column;gap:10px">${steps(p.steps || [])}</div></div>
      <div data-late style="display:flex;flex-direction:column;gap:10px"><div class="trace"><span class="ti">${ic('trace-hammer', 16)}</span>Builder worked for 3m 8s ${ic('arrow-right', 14)}</div>
      <div class="card" style="flex-direction:row;align-items:center;padding:12px"><div style="width:48px;height:48px;border-radius:12px;background:var(--product-canvas)"></div><div style="flex:1"><div class="t-card">Try ${esc(p.business || 'Northwind')}</div><div class="t-sm mut" style="display:flex;align-items:center;gap:6px"><span class="sdot"></span>Preview ready</div></div>${chev}</div>
      <div class="t-sm mut">Nothing is live until you say so.</div></div></div>
      ${composer({})}${tabs('chat')}`, p),
    // Preview: business name left, Publish ink pill; the page bar (reload · Home ⌄) above the user's app
    preview: p => phone(`${bizBar(p, `<span class="btn" data-press style="height:44px;padding:0 18px;font-size:17px">Publish</span>`)}
      <div style="margin:4px 12px 8px;height:36px;border-radius:99px;background:var(--muted);display:flex;align-items:center;padding:0 12px;position:relative">${ic('reload', 18)}<span class="t-blg" style="position:absolute;left:0;right:0;text-align:center;display:flex;justify-content:center;align-items:center;gap:4px">Home ${ic('arrow-down', 14)}</span></div>
      <div class="body" style="padding:0 0 8px"><div style="height:100%;background:var(--product-canvas);padding:28px 22px;color:var(--product-primary);display:flex;flex-direction:column;gap:14px">
      <div class="t-head" data-row="0">${esc(p.headline || 'Studio headshots from 10 selfies.')}</div>
      <div data-row="1"><div style="height:180px;border-radius:18px;background:#e6e3dd"></div></div><div data-row="2" class="btn lg" style="background:var(--product-primary);color:#fff">Get started</div></div></div>${tabs('preview')}`, p),
    // Publish: the sheet walks the stages, then "<name> is live" with the link
    publish: p => { const st = ['Getting ready', 'Building your app', 'Checking the build', 'Uploading', 'Checking it loads', 'Going live'];
      return phone(`${bizBar(p, `<span class="btn" style="height:44px;padding:0 18px;font-size:17px">Publishing…</span>`)}<div class="body"></div>${tabs('preview')}
      <div class="scrim"></div><div class="sheet"><div class="grab"></div><div class="t-md">Publishing ${esc(p.business || 'Northwind')}</div>
      <div class="t-sm mut" data-progress="${st.length}" data-fmt="Step {n} of {N}">Step 1 of ${st.length}</div><div class="bar"><i data-bar style="width:0"></i></div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-top:6px">${steps(st)}</div><div class="t-xs mut">You can close this. Publishing keeps going.</div>
      <div data-late style="position:absolute;inset:0;background:var(--background);border-radius:28px 28px 0 0;padding:10px 24px 36px;display:flex;flex-direction:column;gap:10px"><div class="grab"></div>
      <div class="t-md">${esc(p.business || 'Northwind')} is live</div><div class="t-sm mut">Anyone with the link can use it now.</div>
      <div class="gcard" style="flex-direction:row;align-items:center">${ic('global', 20)}<span class="t-labm" style="flex:1">${esc(p.url || 'northwind.starty.app')}</span><span class="btn sec" style="height:32px">Copy</span></div>
      <div class="btn lg">Share</div><div class="btn lg sec">Manage site</div></div></div>`, p); },
    // Analytics: Overview · Live, THIS WEEK tiles counting up, "Visitors and page views" drawing
    analytics: p => { const st = p.stats || [{ label: 'Visitors', value: 4120, change: '↑ 18%' }, { label: 'Page views', value: 12890, change: '↑ 24%' }, { label: 'Sessions', value: 5310, change: '↑ 12%' }, { label: 'Sign-ups', value: 412, change: '↑ 31%' }];
      return phone(`${bizBar(p)}<div class="body" style="display:flex;flex-direction:column;gap:10px;padding:4px 16px 0">${head('Overview', p.env)}<div class="cap" style="padding-top:4px">This week</div>
      <div class="sg">${st.map((s, i) => `<div class="stat" data-row="${i}"><span class="t-sm mut">${esc(s.label)}</span><span class="v" data-count="${s.value}"${s.prefix ? ` data-prefix="${esc(s.prefix)}"` : ''}>0</span><span class="${/↓|-/.test(s.change || '') ? 'down' : 'up'}">${esc(s.change || '')}</span></div>`).join('')}</div>
      <div class="t-sm mut" style="padding:0 16px">Changes compare with last week. Updated just now.</div>
      <div class="wc" data-row="${st.length}"><span class="t-md">Visitors and page views</span><span class="t-sm mut">Last 30 days · per day</span><div class="chart"><svg viewBox="0 0 300 120" preserveAspectRatio="none"><path data-draw d="M0 100 C40 96 60 80 90 84 S150 60 180 58 S240 30 300 18" fill="none" stroke="var(--chart-2)" stroke-width="3" stroke-linecap="round"/></svg></div></div></div>${tabs('analytics')}`, p, 'grp'); },
    // Revenue: Overview · Live, the period, MRR hero, paying + what you keep, Recent payments landing
    revenue: p => phone(`${bizBar(p)}<div class="body" style="display:flex;flex-direction:column;gap:10px;padding:4px 16px 0">${head('Overview', p.env)}
      <div style="display:flex;justify-content:space-between;padding:0 12px" class="t-blg"><span style="display:flex;align-items:center;gap:4px">Last 30 days ${ic('arrow-down', 16)}</span><span class="mut">11 Nov – 10 Dec · USD</span></div>
      <div class="wc"><span class="t-sm mut">Monthly recurring revenue</span><span class="t-hero" data-count="${p.mrr ?? 2394}" data-prefix="$">$0</span><span class="up">${esc(p.change || '↑ 22% vs last month')}</span></div>
      <div class="sg"><div class="stat"><span class="t-sm mut">Paying customers</span><span class="v" data-count="${p.paying ?? 126}">0</span></div><div class="stat"><span class="t-sm mut">What you keep</span><span class="v">${esc(p.keep || '$2,215')}</span></div></div>
      <div class="cap">Recent payments</div><div class="lc g">${rows(p.rows, r => `<span class="av">${esc(ini(r.name))}</span><div class="tx"><div class="t-lab">${esc(r.name)}</div><div class="t-xs mut">${esc(r.plan || '')} · ${esc(r.day || '')}</div></div><span class="end">${esc(r.amount)}</span>`)}</div></div>${tabs('revenue')}`, p, 'grp'),
    // Users (More › Users): People · Live, search + filter, "All · n", rows landing
    users: p => phone(`${subBar('Users', btn('tab-more'))}<div class="body" style="display:flex;flex-direction:column;gap:12px;padding:4px 16px 0">${head('People', p.env)}
      <div style="display:flex;gap:10px"><div class="comp" style="margin:0;flex:1;min-height:44px;border-radius:99px;padding:0 14px;gap:8px">${ic('search-normal', 18)}<span class="t-blg mut">Search people</span></div>${btn('chat-menu')}</div>
      <div class="cap" style="display:flex;align-items:center;gap:4px;text-transform:none">${['All', 'Leads', 'Free', 'Paying', 'Past due'][p.segment ?? 0]} · ${(p.rows || []).length} ${ic('arrow-down', 14)}</div>
      <div class="lc g">${rows(p.rows, r => `<span class="av">${esc(ini(r.name))}</span><div class="tx"><div class="t-lab">${esc(r.name)}</div><div class="t-xs mut">${esc(r.stage || r.plan || '')} · ${esc(r.seen || '2 min ago')}</div></div>${r.stage === 'Paying' ? '<span class="badge pos">Paying</span>' : ''}`)}</div></div>${tabs('more')}`, p, 'grp'),
    // Versions (More › Versions): the live card, a date, every change newest first (hammer = Starty), Current
    versions: p => phone(`${subBar('Versions')}<div class="body" style="display:flex;flex-direction:column;gap:12px;padding:12px 16px 0">
      <div class="wc" style="padding:18px 20px"><div class="t-card">Live</div><div class="t-blg mut">v${esc(p.current || 12)} · since ${esc(p.since || '9 Dec')}</div></div><div class="cap">Today</div>
      <div class="lc g">${rows(p.rows, (r, i) => `${r.by === 'You' ? `<span class="av" style="background:var(--brand)">M</span>` : ic('trace-hammer', 26)}<div class="tx"><div class="t-lab">${esc(r.title)}</div><div class="t-xs mut">v${esc(r.v)} · ${esc(r.time || '')} · ${esc(r.by || 'Starty')}</div></div>${i === 0 ? '<span class="badge" style="padding:6px 12px">Current</span>' : ''}`)}</div></div>${tabs('more')}`, p, 'grp'),
    // AI capabilities (More › AI capabilities): search, IN YOUR APP rows landing, BROWSE categories
    capabilities: p => phone(`${subBar('AI capabilities')}<div class="body" style="display:flex;flex-direction:column;gap:10px;padding:8px 16px 0">
      <div class="comp" style="margin:0;min-height:44px;border-radius:99px;padding:0 14px;gap:8px">${ic('search-normal', 18)}<span class="t-blg mut">Search capabilities</span></div>
      <div class="cap">In your app</div><div class="lc g">${rows(p.rows, r => `${ic(/agent/i.test(r.category || '') ? 'trace-bot' : 'magic-star', 24)}<div class="tx"><div class="t-lab">${esc(r.name)}</div><div class="t-sm mut">${esc(r.category || '')}</div></div>${r.new ? '<span class="badge new">New</span>' : ''}${chev}`)}</div>
      <div class="cap" data-late>Browse</div><div class="lc g" data-late>${[['trace-bot', 'AI agents', 6], ['eye', 'Vision', 7], ['image', 'Image', 22], ['video-play', 'Video', 14], ['headphone', 'Audio', 6]].map(([i, l, n]) => `<div class="row">${ic(i, 24)}<div class="tx t-lab">${l}</div><span class="t-blg mut">${n}</span>${chev}</div>`).join('')}</div></div>${tabs('more')}`, p, 'grp'),
    // More: RUN <NAME> › Users (n people); BUILD › AI capabilities (n in your app), Versions (vN)
    more: p => phone(`${bizBar(p)}<div class="body" style="display:flex;flex-direction:column;gap:10px;padding:4px 16px 0">
      <div class="cap">Run ${esc(p.business || 'Northwind')}</div><div class="lc g"><div class="row" data-row="0">${ic('tab-users', 24)}<div class="tx"><div class="t-lab">Users</div><div class="t-sm mut">${esc(p.users || 412)} people</div></div>${chev}</div></div>
      <div class="cap" style="margin-top:12px">Build</div><div class="lc g"><div class="row" data-row="1">${ic('magic-star', 24)}<div class="tx"><div class="t-lab">AI capabilities</div><div class="t-sm mut">${esc(p.caps || 3)} in your app</div></div>${chev}</div>
      <div class="row" data-row="2">${ic('layer', 24)}<div class="tx"><div class="t-lab">Versions</div><div class="t-sm mut">v${esc(p.current || 12)}</div></div>${chev}</div></div></div>${tabs('more')}`, p, 'grp'),
    // Drawer (checked in the Simulator 2026-12-10): the logo, "+ New business", "Businesses" with a status dot per business
    // (Live / Draft), the account row (name, "Settings", chevron) pinned at the bottom; Home slides right behind it, greyed
    drawer: p => { const R = p.rows || [{ name: p.business || 'Northwind Studio', status: 'Live' }, { name: 'A booking app for my yoga studio', status: 'Draft' }, { name: 'Invoices that chase themselves', status: 'Draft' }, { name: 'A waitlist for my coffee subscription', status: 'Draft' }];
      return phone(`<div style="position:absolute;inset:0;display:flex">
      <div style="width:72%;display:flex;flex-direction:column;padding:64px 0 0">
        <div style="display:flex;align-items:center;gap:8px;padding:0 24px;height:60px">${mark(26)}${word(24)}</div>
        <div style="display:flex;align-items:center;gap:14px;padding:18px 26px"><span style="width:28px;height:28px;border-radius:50%;border:1px solid var(--border);display:grid;place-items:center">${ic('add', 16)}</span><span class="t-blg">New business</span></div>
        <div class="t-sm mut" style="padding:26px 26px 6px;font-weight:500">Businesses</div>
        <div style="flex:1;overflow:hidden">${(R).map((r, i) => `<div data-row="${i}" style="padding:12px 26px"><div class="t-blg" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(r.name)}</div><div class="t-sm mut" style="display:flex;align-items:center;gap:6px"><span class="sdot" style="${/live/i.test(r.status) ? '' : 'background:var(--border)'}"></span>${esc(r.status)}</div></div>`).join('')}</div>
        <div style="display:flex;align-items:center;gap:12px;padding:14px 26px 40px;border-top:1px solid var(--border)"><span class="av" style="width:40px;height:40px">${esc(ini(p.name || 'Maya Ross'))}</span><div style="flex:1"><div class="t-blg">${esc(p.name || 'Maya Ross')}</div><div class="t-sm mut">Settings</div></div>${chev}</div>
      </div>
      <div style="flex:1;background:var(--muted);border-radius:44px 0 0 44px;box-shadow:-12px 0 32px rgba(0,0,0,.06);padding:64px 0 0 18px;overflow:hidden"><span class="mb">${ic('chat-menu', 22)}</span></div></div>`, p); },
    // Account (drawer › your name): a sheet over Home: grabber, round close, "Account", your name and email, Sign out
    account: p => phone(`<div class="tb">${btn('chat-menu')}<span style="position:absolute;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:6px">${mark(24)}${word(22)}</span></div>
      <div class="body" style="padding-top:30px"><div class="t-blg mut">Hi ${esc((p.name || 'Maya Ross').split(' ')[0])}</div><div class="t-page" style="margin-top:8px">What business do you want to start?</div></div>
      <div style="position:absolute;inset:0;background:rgba(0,0,0,.18)" data-late></div>
      <div data-late style="position:absolute;left:8px;right:8px;bottom:8px;height:58%;border-radius:44px;background:var(--muted);padding:10px 20px 0">
        <div style="width:56px;height:5px;border-radius:9px;background:var(--border);margin:0 auto 10px"></div>
        <div style="display:flex;align-items:center;height:52px;position:relative"><span class="mb"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span><div class="t-card" style="position:absolute;left:0;right:0;text-align:center;font-weight:600">Account</div></div>
        <div class="wc" style="flex-direction:row;align-items:center;gap:14px;padding:16px 18px;margin-top:28px;background:var(--background)"><span class="av" style="width:44px;height:44px;background:var(--muted)">${esc(ini(p.name || 'Maya Ross')[0])}</span><div><div class="t-lab">${esc(p.name || 'Maya Ross')}</div><div class="t-sm mut">${esc(p.email || 'maya@northwind.studio')}</div></div></div>
        <div class="wc" style="padding:18px 20px;margin-top:16px;background:var(--background)"><span class="t-blg">Sign out</span></div></div>`, p),
  };
  root.MKit = { screen: (n, p = {}, base) => { if (base) B = base; if (!S[n]) throw new Error(`MKit: no screen "${n}". Screens: ${Object.keys(S).join(', ')}`); return S[n](p); }, names: () => Object.keys(S) };
})(window);
