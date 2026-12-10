# Starty web: feature library (source: starty-web dev 7631f75 2026-12-02, apps/web/src)

Notes: This repo has only `apps/web`. I found no desktop app (no Electron or desktop download UI). I also found no connectors module separate from Capabilities and Agents, and no custom-domain feature beyond the slug address and the email sending domains. The custom "Domain" row is listed under Setup as "Coming soon". Section label "Users" becomes `business.peopleLabel` ("Users" | "Customers") per business. All paths below are relative to `apps/web/src/`.

## Workspace top nav (section tabs, in order)
Source: `modules/workspace/layouts/workspace-layout/constants/workspace-sections/index.ts` and `modules/workspace/constants/section-icons/index.ts`. Nav aria-label: "Business sections".

| # | key | label | route | lucide icon |
|---|---|---|---|---|
| 1 | build | Build | /app/$projectId/build | Hammer |
| 2 | setup | Setup | /app/$projectId/setup | ListChecks |
| 3 | users | Users (or "Customers") | /app/$projectId/users | Users |
| 4 | revenue | Revenue | /app/$projectId/revenue | CircleDollarSign |
| 5 | emails | Emails | /app/$projectId/emails | Mail |
| 6 | support | Support | /app/$projectId/support | Headset |
| 7 | analytics | Analytics | /app/$projectId/analytics | ChartLine |

Other top-bar parts:
- Business switcher: "Switch business, {name}" / "Your businesses" / "New business" (Plus) / "All businesses" (LayoutGrid) / "Home".
- Status pill: "Live" / "Suspended" / "Draft".
- Right side: Upgrade link, Credits chip, user menu ("Account", "Settings", "Theme", "Log out", "Personal", "Organization").
- Chat toggle: "Show chat" / "Hide chat" / "Show chat, Starty is asking you a question" / "Show chat, test payments wait for you".
- "Show preview" / "Show {Section}".
- `/app/$projectId` redirects to `/build`.

## Starty agents and tool names
- Agent personas (`workspace/modules/starty/constants/starty-agents`): build/builder → "Builder" (Hammer); marketer/marketing → "Marketer" (Megaphone); analytics → "Analytics" (ChartColumn); growth → "Growth" (TrendingUp).
- Tool labels come from the server (`TurnToolItem.label`). The client maps only icons and a few labels (`workspace/utils/get-step-icon/constants/tool-icons`, `workspace/utils/get-tool-label`):

| tool | icon | display label |
|---|---|---|
| `read` | FileText | server label |
| `glob` / `grep` | Search | server label |
| `patch` | FilePen | "Edited files" (unmatched), file lines "Created / Edited / Deleted {path}" (FilePlus/FilePen/FileMinus) |
| `shell` | Terminal | server label |
| `skill` | BookOpen | server label |
| `query_analytics` | ChartLine | "Read your analytics" |
| `save_analytics` | BookmarkPlus | "Saved to your analytics" / "Saved insight “{name}” to App overview in Preview" / "Saved a cohort" |
| unknown tool | Wrench | capitalized tool name, else "Tool" |

- Capability ask: "Looked for AI features: {query}" / "Picked {A, B and C}".
- Reasoning (Brain): "Thinking" → "Thought for {n}s".
- Database (Database): "Setting up the database" / "Database ready" / "Database couldn’t be set up".
- Capabilities (Wrench): "{n} capabilities updated".
- Activity summary: "{Agent} worked for 2m 10s" / "Worked for 45s" / "{Agent} finished" / "Done"; step titles "Building X" → "Built X · 1m".
- Turn start stages: "Sending" → "Message received" → "Project created" → "Getting to work".
- Quiet phrases (rotate every 4s after 5s): "Lining things up", "Thinking it through", "Piecing it together", "Getting the next part ready"; after 90s "Taking longer than usual".
- Timeline block kinds: text, activity, plan, steer, payments, clarify. Todo statuses: pending / in_progress / completed.

---

### Landing page
- id: landing
- route(s): `/` (also `/auth`, which opens the auth modal over the landing page)
- paths: modules/landing/usecases/landing-page, modules/landing/components/hero-section, modules/landing/components/landing-nav, modules/landing/constants/tour-chapters
- what it is: Marketing homepage with an idea prompt and a product tour.
- screens/states: hero with typing placeholder; nav; tour tabs (Build/Payments/Users/Support/Emails/Analytics); ideas gallery; pricing; FAQ
- exact UI copy: "One platform," / "your whole startup."; "Describe your startup idea"; "Describe it in a sentence, or fork a proven idea."; "Start your next startup"; "How it works"; "Ideas"; "Why Starty"; "Pricing"; "Starty’s agents never send, charge, refund, publish or delete anything without your approval."; "And it’s all one platform"; "Product builder"; "Starty Payments"
- user action → Starty action: types an idea (e.g. "A headshot studio. 10 selfies in, 40 portraits out.") → auth modal → home
- result to land: sign-in modal opens with the idea carried over
- icon: none
- data shapes: tour chapter: label, title (e.g. "Test mode first", "Refunds, drafted", "Who might leave")

### Sign in / auth
- id: auth
- route(s): `/auth`, `/auth/magic`, `/auth/callback`
- paths: modules/auth/components/auth-form, modules/auth/components/auth-modal-gate, modules/auth/usecases/auth-magic-link-page, modules/auth/usecases/auth-callback-page, modules/auth/components/auth-failure-screen
- what it is: Google or email one-time-code sign-in.
- screens/states: choose method; email code step; "Signing you in…" progress; failure; private beta ("You’re not in yet")
- exact UI copy: "Welcome to Starty"; "Sign in or create your account to start your business."; "Continue with Google"; "Continue with email"; "Check your email"; "We sent a 6-digit code to"; "Verify and continue"; "Resend code in"; "Use a different email"; "Signing you in…"; "This link did not work"; "Bring your own idea, or fork one of these."
- user action → Starty action: enters email → 6-digit code → verify
- result to land: lands on `/app` home
- icon: Google logo
- data shapes: n/a

### Home (start a business)
- id: home-start
- route(s): `/app` (hash `#start`)
- paths: modules/home/components/operator-home, modules/home/components/operator-home/components/home-hero, modules/home/components/operator-home/components/home-hero/components/home-prompt, modules/home/components/operator-home/components/home-hero/components/suggestion-chips
- what it is: Greeting plus a big prompt to start a new business with Starty.
- screens/states: first-time vs returning greeting; suggestion chips (refresh button "Show other suggestions"); voice "Listening…"; file attach; out-of-credits dialog
- exact UI copy: "What do you want to open, {firstName}?"; "What’s next, {firstName}?"; "Ask Starty to start a business…"; "Ask Starty to start a new business…"; "Couldn’t load suggestions."; "Show other suggestions"
- user action → Starty action: types an idea or taps a suggestion chip (fork) → new chat; navigates to `/app/$projectId/build` and Starty starts ("Message received" → "Project created")
- result to land: workspace opens with Starty building
- icon: ArrowUp (send)
- data shapes: suggestion: id, label, thumbnailUrl, action{type:'fork', ideaId, message}

### Your businesses (project list)
- id: your-businesses
- route(s): `/app#your-businesses`
- paths: modules/home/components/operator-home/components/your-businesses, modules/home/components/operator-home/components/your-businesses/components/business-tile, modules/home/components/operator-home/components/your-businesses/components/business-spotlight, modules/home/components/operator-home/components/your-businesses/components/fork-state
- what it is: Grid of the user's businesses with live/payment state and a "What’s next" spotlight.
- screens/states: skeleton; tiles; spotlight ("Launch steps"); copying/fork progress; error "Couldn’t load your businesses."; show more/fewer
- exact UI copy: "Your businesses"; "What’s next"; "Starty is building it"; "Not published"; "Publish it so people can sign up"; "Live and taking real payments"; "Live. Payments are in test mode."; "Live. Payments aren’t set up yet."; "Site suspended. Open it to see why."; "Copying {name} · step 2 of 5"; "Show all {n} businesses"; "Forked from {name}"
- user action → Starty action: clicks a tile → opens workspace
- result to land: business tile showing a "Live" status line
- icon: GitForkIcon (fork), EllipsisIcon (more)
- data shapes: business: id, slug, name, status (draft|live|suspended), type, peopleLabel, icon, domain, subline, forkedFrom, priceLabel, revenue30d, customerCount, alerts{pastDuePayments, waitingSupportChats, trialsEndingThisWeek}, latest, createdAt

### Templates (fork an idea)
- id: templates
- route(s): `/app`
- paths: modules/home/components/operator-home/components/template-gallery, modules/home/components/operator-home/components/template-gallery/components/template-dialog, modules/home/components/operator-home/components/template-gallery/components/template-category-tabs, modules/home/constants/template-categories
- what it is: Gallery of shared products you can fork into a new business.
- screens/states: category tabs; grid; template dialog; fork in progress; errors
- exact UI copy: "Start from a template"; "Templates to fork"; "Products other founders built and shared. Fork one into a new business, then change it with Starty."; "Fork this template"; "What comes with it"; "The product, its pages and its AI features"; "Not its data, keys or customers"; "After you fork it"; "It shows up in Your businesses while Starty copies it."; "Show more templates"
- user action → Starty action: picks a template → Fork → copy progress tile ("Copying X · step n of m")
- result to land: new business tile in Your businesses
- icon: GitForkIcon
- data shapes: template: id, title, description, category (Productivity/Business/Commerce/Health/Education/Social/Media/Games/Other), author, pictures, fork_count, published_at, needs_setup

### Notifications / activity bell
- id: notifications
- route(s): global (home and workspace top bar)
- paths: modules/core/components/notifications-bell, modules/core/components/notifications-bell/components/activity-panel, modules/settings/layouts/settings-layout/components/app-nav/components/notifications-popover
- what it is: Live feed of sales, sign-ups and leads across businesses.
- screens/states: unread badge (max 9); filter tabs; empty; loading
- exact UI copy: "Notifications"; "Notifications, {n} unread"; "Activity"; "All"; "Sales"; "Sign-ups"; "Leads"; "Nothing yet. Sales, sign-ups and leads show up here as they happen."; "See all activity"; "Mark all as read"; "You're all caught up"
- user action → Starty action: opens bell, filters by kind
- result to land: "New sale · $25" style feed row
- icon: bell
- data shapes: activity event: id, type (sale|signup|signups|lead), businessName, personId, count, title, subtitle, amount{value,currency}, occurredAt; summary: salesToday, signupsToday, usingNow

### Out of credits
- id: out-of-credits
- route(s): chat card and home dialog
- paths: modules/workspace/modules/starty/components/out-of-credits-card, modules/home/components/operator-home/components/out-of-credits-dialog, modules/core/constants/payment/out-of-credits-copy
- what it is: Blocks sending until the user upgrades or buys credits.
- screens/states: plan picker; held message sends after upgrade
- exact UI copy: "You’re out of credits"; "Starty needs credits to answer. Your message sends once you upgrade."; "Pick a plan"; "Credits each month"; " · Current plan"; "Not now"; "Upgrade"; "Buy credits"; "Credits added. Sending your message."
- user action → Starty action: Upgrade → message auto-sends
- result to land: "Credits added. Sending your message."
- icon: credits icon
- data shapes: n/a

### Section plan lock (Business-only tabs)
- id: plan-lock
- route(s): /emails, /support, /analytics when the plan is not Business
- paths: modules/workspace/layouts/workspace-layout/components/section-plan-gate, modules/workspace/layouts/workspace-layout/components/section-plan-gate/components/section-lock-showcase
- what it is: Upsell showcase for the Emails, Support and Analytics tabs.
- screens/states: locked showcase with a fake stat; plan check skeleton
- exact UI copy: "Keep your users coming back."; "Your customers get answers fast."; "See who visits and what they do."; "comes with Business"; "Business also opens"; "Compare plans"; "Upgrade"; "Can get your emails 214 · 2 automations on"; "Answered by the agent 81% · First reply in 6 s"; "Visitors this week 1,284 · +12% on the week before"
- user action → Starty action: Upgrade → checkout
- result to land: tab unlocks
- icon: CrownIcon
- data shapes: n/a

### Starty chat composer
- id: starty-composer
- route(s): every `/app/$projectId/*` (side column or phone dock)
- paths: modules/workspace/modules/starty/components/starty-composer, modules/workspace/modules/starty/components/starty-composer/components/queued-messages, modules/workspace/modules/starty/components/starty-composer/components/suggestion-chips, modules/workspace/modules/starty/components/starty-composer/components/context-chip, modules/workspace/modules/starty/components/starty-dock
- what it is: Prompt box to ask Starty to build or change anything, aware of the current page.
- screens/states: idle; working (Stop); queued messages (edit/send now/remove); suggestion chips "Suggested next steps"; context chip (current section or record); file drop; voice
- exact UI copy: "Ask Starty to build or change anything…"; "Ask Starty"; "Capabilities"; "Send"; "Stop building"; "Stop Starty"; "Stopping…"; "Queued messages"; "Send now"; "Edit queued message"; "Starty is working. Your message will wait its turn…"; "Open chat"; "Queued · Starty starts it after what it’s doing now"
- user action → Starty action: types "Add a booking page" → user bubble, then a turn with activity lines
- result to land: Starty reply plus updated preview
- icon: ArrowUp (send), Layers (Capabilities)
- data shapes: pending message: text, attachments, status

### Starty turn: thinking, tool calls, diffs
- id: starty-turn
- route(s): chat column
- paths: modules/workspace/modules/starty/components/starty-turn-reply/components/turn-timeline/components/chain-of-thought, modules/workspace/modules/starty/components/turn-progress, modules/workspace/modules/starty/components/starty-turn-footer, modules/workspace/modules/starty/components/request-bubble
- what it is: Collapsible chain of thought with agent name, steps, tool lines and file diffs, then the reply.
- screens/states: "Thinking" live; running step "In progress:"; done "Worked for 1m 20s"; file diff (+/−, Added/Removed); stopped/failed; reply footer with Copy and Restore
- exact UI copy: "Thinking"; "Thought for 6s"; "Builder worked for 2m 4s"; "In progress:"; "Edited"; "Created"; "Taking longer than usual"; "Starty stopped before it finished"; "Starty couldn’t finish"; "Copy"; "Copied"; "Restore this version"; "Live"
- user action → Starty action: message → Builder: Thinking → read/grep/patch lines → "Built booking page · 1m"
- result to land: "Worked for 1m 12s" collapsed summary plus reply text
- icon: Brain, FileText, Search, FilePen, Terminal, BookOpen, Database, Wrench
- data shapes: activity block: agent, step{title,isDone}, items[reasoning|tool|database|capabilities], startedAt, endedAt; tool: tool, label, status (running|done|failed), path, files[{path, change, additions, deletions, diff}]

### Plan / live build progress
- id: build-plan
- route(s): chat plus Build preview overlay
- paths: modules/workspace/modules/starty/components/turn-progress/components/plan-trace, modules/workspace/modules/build/components/build-preview/components/live-plan-panel, modules/workspace/modules/build/components/build-preview/components/live-plan-overlay
- what it is: Todo-style plan shown while the first build runs.
- screens/states: waiting for plan; step n of m; all done; opening preview
- exact UI copy: "Plan"; "Build progress"; "Waiting for the plan"; "Building your app"; "Step 2 of 6"; "Next: {step}"; "All 6 steps done"; "Opening your preview"; "Your app opens here as soon as Starty starts building."
- user action → Starty action: first prompt → plan checklist ticks off
- result to land: "All 6 steps done" and the preview fades in
- icon: ListChecks
- data shapes: todo: content, status (pending|in_progress|completed)

### Clarify questions
- id: clarify
- route(s): chat
- paths: modules/workspace/modules/starty/components/clarify-card, modules/workspace/modules/starty/components/clarify-asking-line, modules/workspace/modules/starty/components/clarify-answer-line
- what it is: Starty asks a multiple-choice question mid-build.
- screens/states: asking; answered; skipped
- exact UI copy: "Starty is asking a question"; "Tap an answer"; "Pick one or more"; "Type your answer"; "Type your own answer"; "Send your answer"; "Next"; "Skip"; "Waiting for your answer"; "Answer in the chat"
- user action → Starty action: taps an option → Builder continues
- result to land: answer line in the thread
- icon: ArrowRight, Check, Pencil
- data shapes: question: text, options, multi

### Test payments card
- id: test-payments
- route(s): chat (also Setup and Revenue)
- paths: modules/workspace/modules/starty/components/payments-card, modules/workspace/modules/starty/components/payments-card/constants/payments-result-copy, modules/workspace/modules/starty/components/test-payments-watchers
- what it is: Builder pauses for the user to enable a Starty Payments test account.
- screens/states: ask (countdown); form (Business name, Country, Email); creating; sign-up link; turned down; on; skipped / timed out
- exact UI copy: "Builder waits for test payments"; "Builder needs a test payments account for the checkout. Test cards only, nothing is charged."; "Enable test payments"; "Skip and Builder builds without payments"; "Creating the test account."; "Finish the test sign-up"; "Test payments are on"; "Copy test card"; "4242 4242 4242 4242"; "About a minute left"; "Payments · Test payments account connected"
- user action → Starty action: Enable → account created → Builder adds checkout
- result to land: "Test payments are on" with card 4242…
- icon: CreditCard
- data shapes: payments ask: askId, outcome, deadline

### Build preview
- id: build-preview
- route(s): `/app/$projectId/build`
- paths: modules/workspace/modules/build/usecases/build-page, modules/workspace/modules/build/components/build-preview, modules/workspace/modules/build/components/build-toolbar, modules/workspace/modules/build/components/build-toolbar/components/preview-route-picker
- what it is: Live iframe preview of the app with a route picker and device toggle.
- screens/states: empty ("No preview yet"); opening cover; still-building chip; updating chip; updated receipt; owner-wait panel (question or payments); load fail; full screen
- exact UI copy: "No preview yet"; "Ask Starty to build your app, and its preview shows up here."; "The preview didn’t open"; "Reload"; "Open in a new tab"; "Switch to mobile"; "Switch to tablet"; "Switch to web"; "Full screen preview"; "Exit full screen"; "Still building"; "Restarting the preview"; "No matching pages"
- user action → Starty action: edits via chat → preview reloads with "updated" receipt
- result to land: the app rendered in the preview frame
- icon: Hammer (section), AppWindow (empty)
- data shapes: preview page: name, path

### Publish
- id: publish
- route(s): Build toolbar popover (`?publish=open` deep link)
- paths: modules/workspace/modules/build/modules/publish/components/publish-popover, modules/workspace/modules/build/modules/publish/components/deployment-view, modules/workspace/modules/build/modules/publish/components/primary-publish-action, modules/workspace/modules/build/modules/publish/components/publish-migration-dialog, modules/workspace/modules/build/modules/publish/components/deployment-view/components/progress-view/utils/get-publish-progress/constants/stage-labels
- what it is: Put the app on the web, with staged progress and a database-change check.
- screens/states: not live; publishing (stages Preparing → Building your app → Checking the build and database changes → Uploading → Updating the live database → Checking the new version starts → Going live); awaiting DB confirmation; failed (build log); stopped; live; suspended; daily limit
- exact UI copy: "Publish your site"; "Put your app on the web at its own address."; "Publish the latest version"; "Publishing…"; "Step 3 of 7"; "Live within a minute at"; "See your live site"; "Publish failed"; "Copy build log"; "Ask Starty to fix"; "Review database changes"; "Daily publish limit reached"; "Your preview is ahead of the live site."
- user action → Starty action: Publish → stage list ticks → live
- result to land: "Published · {hostname}" with an Open site link
- icon: Rocket, Globe
- data shapes: deployment: deployment_id, number, kind, status, stage, version_number, url, migrations, error{code,message,log_tail}, created_at, finished_at; site: slug, hostname, url, status, tier, limits, live_deployment, published_at

### Versions and restore / rollback
- id: versions
- route(s): Build → "Versions and site" sheet; chat "Restore"
- paths: modules/workspace/modules/build/modules/publish/components/versions-sheet, modules/workspace/components/restore-version-dialog, modules/workspace/components/migration-dialog
- what it is: Every Starty change is a version; preview, restore, or roll the live site back.
- screens/states: list; restore confirm; restoring; restored; rollback confirm; unpublish
- exact UI copy: "Versions and site"; "Every change Starty makes is a version. Preview any of them, or put one live."; "Restore this version?"; "Make this version live"; "Roll back to this"; "Roll back to #{n}?"; "Restoring…"; "Your preview is back to “{name}”."; "No versions yet."; "Was live {from} to {to}"; "Unpublish {name}?"; "You restored a version"
- user action → Starty action: picks an earlier version → Restore → preview reverts; chat shows "You restored “X”"
- result to land: "Restored “{name}”" toast
- icon: HistoryIcon, Undo2
- data shapes: version: number, version_id, title, summary, current, live, is_revert, data_restored_to, created_at

### Site address (slug)
- id: site-address
- route(s): publish popover
- paths: modules/workspace/modules/build/modules/publish/components/site-address-field, modules/workspace/modules/build/modules/publish/components/site-address-row
- what it is: Pick the starty subdomain address.
- screens/states: checking; taken; reserved; saved
- exact UI copy: "Save address"; "Change"; "That address is taken"; "That name is reserved"; "Use 1 to 63 lowercase letters, digits and hyphens…"; "Links to {host} will stop working, with no redirect."
- user action → Starty action: types slug → Save
- result to land: new hostname shown
- icon: Globe
- data shapes: slug check: slug, available, reason

### Setup checklist
- id: setup
- route(s): `/app/$projectId/setup`
- paths: modules/workspace/modules/setup/usecases/setup-page, modules/workspace/modules/setup/usecases/setup-page/components/launch-group, modules/workspace/modules/setup/usecases/setup-page/components/ask-starty-group, modules/workspace/modules/setup/usecases/setup-page/components/coming-soon-group, modules/workspace/modules/setup/usecases/setup-page/components/setup-callout
- what it is: Launch checklist (payments, email, live site, support) plus things to ask Starty to build.
- screens/states: groups "Get ready to launch" / "Ask Starty to build" / "Coming soon"; callouts (waiting, publish next, suspended); asked or in progress
- exact UI copy: "Everything {name} needs to run as a business."; "Get ready to launch"; "Starty keeps these up to date. Each one opens its section."; "Turn on test payments"; "Add email"; "One step left: publish {name}"; "Ask Starty to build"; "Sign-in"; "Legal pages"; "Translation"; "Coming soon"; "Domain"; "Referrals"
- user action → Starty action: "Ask Starty" on Sign-in → sends "Check that my app has sign-in with Google and an email link…" → "Starty is working on sign-in"
- result to land: row turns to "Your app has sign-in"
- icon: ListChecks; rows use CreditCard, Send, Rocket, Headphones, User, Scale, Languages, Globe, Gift
- data shapes: row: icon, name, line, state, action

### Capabilities (AI features)
- id: capabilities
- route(s): composer "Capabilities" dialog
- paths: modules/workspace/modules/capabilities/components/capabilities-dialog, modules/workspace/modules/capabilities/constants/capability-categories, modules/workspace/components/capability-card, modules/workspace/components/capability-settings-form
- what it is: AI features the app uses (image, video, agents…), added by Starty, each with Overview/Customize tabs.
- screens/states: in-your-app list; browse catalogue ("All capabilities") with search; adding; customize settings (model); remove; empty search
- exact UI copy: "AI features your users will use. Starty builds them into your app and runs them."; "What your app uses now. Open one to change how it works."; "Add a capability"; "All capabilities"; "Add to app"; "Adding…"; "Added"; "Remove from app"; "Overview"; "Customize"; "Want it to work differently? Ask Starty."; "Nothing called “{q}” yet"
- user action → Starty action: Add to app → Starty: "Picked Image upscaler" → "1 capability updated"
- result to land: capability card listed "In your app"
- icon: Layers; categories Bot / ImageIcon / Clapperboard / AudioLines / ScanEye / Type / FileText / Globe / Shapes
- data shapes: catalog entry: ref, name, kind, category, description; uses[{for}]

### Connected accounts (integrations)
- id: connected-accounts
- route(s): Capabilities dialog → "Connected accounts"
- paths: modules/workspace/modules/capabilities/components/capabilities-dialog, modules/workspace/utils/capability-connectors, modules/workspace/components/connector-logo
- what it is: Third-party accounts (e.g. Gmail) your app's capabilities use, org-wide or per user.
- screens/states: loading; list with filters; connected / expired / not connected; disconnect confirm
- exact UI copy: "Connected accounts"; "The accounts your app’s capabilities use: your organization’s and your users’."; "Your organization"; "Your users"; "Connector"; "Status"; "Last used"; "Connected"; "Expired"; "Not connected"; "Disconnect"; "All connectors"
- user action → Starty action: connect or disconnect a toolkit
- result to land: "Connected 2 minutes ago"
- icon: connector logos
- data shapes: account: account_id, user_id, end_user, toolkit, status, connected_at, last_used_at

### AI agents (agent view)
- id: ai-agents
- route(s): Capabilities dialog → agent
- paths: modules/workspace/modules/agents/components/agent-view, modules/workspace/modules/agents/components/agent-tab-layout, modules/workspace/constants/agent-tabs
- what it is: Configure an in-app AI agent: model, connectors, capabilities, memory, knowledge.
- screens/states: tabs Overview / Customize / Connectors / Capabilities / Memory / Knowledge; add-connector picker (tool budget); saving / saved
- exact UI copy: "AI agents"; "Model and settings"; "Add a connector"; "Let your users connect their own accounts"; "Add a capability"; "What it can use"; "Memory"; "Remembers each person across conversations"; "Starts fresh each conversation"; "Asks first"; "Save changes"; "Use published settings"
- user action → Starty action: adds Gmail connector, toggles memory → Save
- result to land: "Saved"
- icon: Bot
- data shapes: agent: name, model, connectors[toolkit, tools], capabilities[ref], memory

### Users: People
- id: users-people
- route(s): `/app/$projectId/users`
- paths: modules/workspace/modules/users/usecases/people-page, modules/workspace/modules/users/components/people-list, modules/workspace/modules/users/usecases/people-page/components/attention-block, modules/workspace/modules/users/components/users-tabs
- what it is: CRM list of everyone who signed up, with stage, plan and attention groups.
- screens/states: tabs People / Cohorts / Companies / Actions; Live/Preview switch; empty; syncing; attention block; filters and search; add person dialog
- exact UI copy: "Needs your attention"; "Failed payments"; "Went quiet"; "Trials ending"; "Asked to cancel"; columns "Person" "Stage" "Plan" "Paid" "Last active"; stages "Lead" "Free" "Paying" "Past due" "Churned"; "No people yet"; "People appear when someone signs up in your published app."; "Add person"
- user action → Starty action: "Who might churn?" → Analyze line; filter → "Save to cohort"
- result to land: list filled with Paying (green dot) rows
- icon: Users
- data shapes: person: id, name, email, company, country, band, stage, plan, source, signed_up_at, last_active_at, usage, total_paid, custom_fields, attention

### Person profile and actions
- id: users-person
- route(s): `/app/$projectId/users/$personId`
- paths: modules/workspace/modules/users/usecases/person-page, modules/workspace/modules/users/components/crm-action-host, modules/workspace/modules/users/constants/crm-action-kind-icons
- what it is: One person's details, billing, activity, and fixes like refund or free days.
- screens/states: header with menu; profile; billing; activity; action dialog (confirm → working → done / undo)
- exact UI copy: "Write an email"; "Send an update-card link"; "Refund a payment"; "Give free days"; "Retry the payment"; "Export their data"; "Erase this person"; "Confirm this action?"; "Nothing is sent until you confirm."; "Paid so far"; "Edit details"; "Back to Users"
- user action → Starty action: Starty proposes "Refund $45" → user confirms → "Refunding the payment"
- result to land: "It reaches their card in 5 to 10 days."
- icon: Mail, Link2, ReceiptText, CalendarPlus, RefreshCw, FileDown, Trash2, Zap
- data shapes: action: id, kind, state, proposed_by, person, params, preview, progress, result, undo, expires_at

### Users: Cohorts
- id: users-cohorts
- route(s): `/app/$projectId/users/cohorts`, `/users/cohorts/$cohortId`
- paths: modules/workspace/modules/users/usecases/cohorts-page, modules/workspace/modules/users/usecases/cohort-page
- what it is: Saved filters of people.
- screens/states: table; detail; rename / delete
- exact UI copy: "Cohort"; "People"; "Updated"; "Email this cohort"; "Edit filter"; "Rename cohort"; "Delete cohort"; "Made by Starty"; "Not in a cohort yet."
- user action → Starty action: "Save to cohort" from filter
- result to land: cohort row with count
- icon: Users
- data shapes: cohort: id, name, description, filter, created_by, people, updated_at

### Users: Companies
- id: users-companies
- route(s): `/app/$projectId/users/companies`, `/users/companies/$companyKey`
- paths: modules/workspace/modules/users/usecases/companies-page, modules/workspace/modules/users/usecases/company-page
- what it is: People grouped by company (B2B).
- screens/states: table; detail
- exact UI copy: "Company"; "Stage"; "Plans"; "Paid"; "Companies"
- user action → Starty action: opens company
- result to land: company detail with its people
- icon: none
- data shapes: company: key, name, people, paying, stage, plans, total_paid, last_active_at

### Users: Actions
- id: users-actions
- route(s): `/app/$projectId/users/actions`
- paths: modules/workspace/modules/users/usecases/actions-page
- what it is: Log of fixes and Starty proposals waiting for approval.
- screens/states: waiting / done / failed / canceled filters; empty
- exact UI copy: "Actions"; "Waiting for you"; "No actions yet"; "Fixes that Starty or you propose wait here until you confirm them."; "Nothing is waiting for you"; "Propose again"
- user action → Starty action: approves a Starty proposal
- result to land: action moves to done
- icon: per kind (see Person profile and actions)
- data shapes: see CRM action above

### Revenue overview
- id: revenue-overview
- route(s): `/app/$projectId/revenue`
- paths: modules/workspace/modules/revenue/usecases/overview-page, modules/workspace/modules/revenue/layouts/revenue-section, modules/workspace/modules/revenue/components/not-connected-block, modules/workspace/modules/revenue/components/no-payments-block
- what it is: KPIs and charts of money taken through Starty Payments.
- screens/states: tabs Overview / Payments / Packages / Payouts; not connected; test mode; backfilling; period 7/30/90 days or All time; currency sheet
- exact UI copy: "Monthly recurring revenue"; "Paying customers"; "New this period"; "Monthly churn"; "Recovered payments"; "Revenue per paying user"; "Payment fees"; "Gross margin"; "Revenue by package"; "Revenue by country band"; "Last 30 days"; "Turn on Starty Payments to see revenue"
- user action → Starty action: "Ask Starty to add a checkout" → "Starty is adding a checkout"
- result to land: MRR chart climbing
- icon: CircleDollarSign
- data shapes: report: kpis{mrr, revenue, paying_customers, new_customers, monthly_churn, recovered}, unit_economics{revenue_per_paying_user, payment_fees, gross_margin}, by_package[key, name, revenue, customers, payments, share], by_country_band[band, revenue]

### Revenue: Payments
- id: revenue-payments
- route(s): `/app/$projectId/revenue/payments`, `/revenue/payments/$paymentId`
- paths: modules/workspace/modules/revenue/usecases/payments-page, modules/workspace/modules/revenue/components/payments-table, modules/workspace/modules/revenue/usecases/payment-page
- what it is: Every payment with status filter and search.
- screens/states: table; status filters Paid / Failed / Refunded / Disputed / Pending; detail (dispute, failed, recovered)
- exact UI copy: "Person"; "Package"; "Amount"; "Date"; "Search people or payment ids"; "Paid"; "Refunded"; "Part refunded"; "Refund in Users"; "Back to payments"; "Open in your payments dashboard"
- user action → Starty action: filters Failed → opens payment
- result to land: payment detail
- icon: none
- data shapes: payment: id, status, kind, amount, amount_refunded, fee, net, package, customer{email, name, company, country}, recovered, attempts, paid_at

### Revenue: Packages
- id: revenue-packages
- route(s): `/app/$projectId/revenue/packages`
- paths: modules/workspace/modules/revenue/usecases/packages-page
- what it is: Revenue per product package.
- screens/states: table; empty
- exact UI copy: "Package"; "Revenue"; "Share"; "Payments"; "A package shows up here once someone pays for it."
- user action → Starty action: n/a
- result to land: share bars
- icon: none
- data shapes: key, name, revenue, customers, payments, share

### Revenue: Payouts
- id: revenue-payouts
- route(s): `/app/$projectId/revenue/payouts`
- paths: modules/workspace/modules/revenue/usecases/payouts-page
- what it is: Money sent to the bank.
- screens/states: balance; schedule; history; paused / needs info
- exact UI copy: "Money Starty Payments sends to your bank, in its own currencies."; "Arrives"; "Amount"; "Status"; "How"; "In transit"; "Payouts are paused"
- user action → Starty action: n/a
- result to land: payout history rows
- icon: none
- data shapes: payout: id, status, amount, arrival_date, method; balance{available, pending}; schedule{interval}

### Emails: Your emails (automations and campaigns)
- id: emails-home
- route(s): `/app/$projectId/emails`
- paths: modules/workspace/modules/emails/modules/journeys/usecases/your-emails-page, modules/workspace/modules/emails/components/setup-ladder, modules/workspace/modules/emails/components/automation-list-row, modules/workspace/modules/emails/components/one-off-row, modules/workspace/modules/emails/constants/emails-tabs
- what it is: Marketing email automations and one-off campaigns.
- screens/states: tabs Your emails / Email drafts / Email layout / Sender settings; setup ladder; marketing on / off / paused; empty
- exact UI copy: "Your emails"; "Automations"; "Send by themselves when people do something."; "Campaigns"; "Sent once to a segment, now or later."; "Email marketing is on"; "Turn on marketing"; "When someone signs up"; "When someone goes quiet"; "Live"; "Draft"; "Paused"
- user action → Starty action: "Write a welcome email for people who sign up to my app." → draft appears needing approval
- result to land: automation row "Live"
- icon: Mail; kinds Zap (event) / Moon (inactivity) / Users (cohort) / Megaphone (broadcast)
- data shapes: journey: id, name, kind, status, paused_reason, draft, live_version, broadcast, published_at

### Email automation builder
- id: emails-automation
- route(s): `/app/$projectId/emails/automatic/$journeyId`
- paths: modules/workspace/modules/emails/modules/journeys/usecases/journey-page, modules/workspace/modules/emails/components/new-automation-trigger
- what it is: Trigger → wait → send email steps.
- screens/states: trigger pick; steps; problems; ready to turn on
- exact UI copy: "Pick what starts it"; "Someone signs up"; "Someone goes quiet"; "Someone joins a segment"; "Something else they do"; "Starts when"; "Wait for"; "Wait for event"; "Add a Send an email step."; "Exits when"; "Ready to turn on"; "Nothing sends until you turn it on."
- user action → Starty action: picks the sign-up trigger → picks an approved email → turn on
- result to land: "Welcome · 1 email, an hour after they sign up"
- icon: Zap, Moon
- data shapes: step: id (d1/e1/x1), kind, delay, message

### Email campaign (one-off)
- id: emails-campaign
- route(s): `/app/$projectId/emails/one-off/$journeyId`
- paths: modules/workspace/modules/emails/modules/journeys/usecases/one-off-detail-page, modules/workspace/modules/emails/components/send-one-off-button
- what it is: Send one email once to a segment.
- screens/states: Draft / Scheduled / Paused / Sending / Sent / Canceled
- exact UI copy: "Untitled campaign"; "Pick a segment"; "Pick a time"; "Calculating the people in this segment…"; "Sent 12 Nov · Regulars"; "You can cancel it until it starts."
- user action → Starty action: picks segment and email → send
- result to land: "Sent" pill
- icon: Megaphone
- data shapes: broadcast: segment, send_at, recipients

### Email drafts and layout
- id: emails-library
- route(s): `/app/$projectId/emails/messages`, `/emails/messages/$messageId`, `/emails/layout`
- paths: modules/workspace/modules/emails/modules/library/usecases/messages-page, modules/workspace/modules/emails/modules/library/usecases/message-page, modules/workspace/modules/emails/modules/library/usecases/layout-page, modules/workspace/components/email-preview-frame
- what it is: Email drafts Starty writes plus the header/footer layout, all needing approval.
- screens/states: list; preview (device switch); needs approval; approved; archived; import from app
- exact UI copy: "Email drafts"; "New email"; "Write it with Starty"; "Needs approval"; "Looks good"; "All approved"; "Starty wrote this. Approving it is up to you."; "Send test"; "Test sent to you"; "Email layout"; "Approve your email layout"; "Make my email layout match my app’s look"
- user action → Starty action: "Change it with Starty" → "What should change? Like “Make it shorter”"
- result to land: "Email layout approved"
- icon: Mail
- data shapes: message: id, name, subject, status, approved, kind

### Sender settings and domains
- id: emails-sending
- route(s): `/app/$projectId/emails/sending`, `/emails/sending/log`, `/emails/sending/domains/$domainId`
- paths: modules/workspace/modules/emails/modules/sending/usecases/sending-page, modules/workspace/modules/emails/modules/sending/usecases/domain-page, modules/workspace/modules/emails/modules/sending/usecases/send-log-page
- what it is: Sender address, custom sending domain with DNS records, send log.
- screens/states: domain Setting up / Waiting for DNS / Verified / Not verified; send log
- exact UI copy: "Sender settings"; "Custom domain"; "Add domain"; "Your DNS records"; "Add these at your domain provider"; "Waiting for DNS"; "Verified"; "Send log"; "Recent transactional emails"; "Hard bounces (7 days)"; "Spam complaints (7 days)"; "Starty’s shared address, always works"
- user action → Starty action: adds acme.com → copies records → verified
- result to land: "Verified" pill
- icon: Send
- data shapes: domain: id, domain, status, records, dmarc, verified_at; sent message: id, status, recipients, delivered, bounced, complained, kind, created_at

### Support inbox
- id: support-inbox
- route(s): `/app/$projectId/support`
- paths: modules/workspace/modules/support/usecases/inbox-page, modules/workspace/modules/support/usecases/inbox-page/components/inbox-list, modules/workspace/modules/support/usecases/inbox-page/components/ticket-pane, modules/workspace/modules/support/constants/support-tabs
- what it is: An AI support agent answers customers and hands the rest to you.
- screens/states: tabs Needs you / Open / Resolved / Knowledge; Live/Preview switch; not set up; empty per tab
- exact UI copy: "Needs you"; "Open"; "Resolved"; "Knowledge"; "Agent replied"; "Waiting on customer"; "Needs approval"; "Resolved by agent"; "Nothing needs you"; "When the agent hands a ticket to you, it shows up here."; "Customer support isn’t set up for this app yet"; "Add customer support to my app."
- user action → Starty action: "Add customer support to my app." → "Starty is adding customer support"
- result to land: ticket "Refund for a missed class" in Needs you
- icon: Headset; tabs Inbox / MessageCircle / CircleCheck / BookOpen
- data shapes: ticket row: id, status, view, channel, subject, reason, name, email, verified, last_message, updated_at

### Support ticket view
- id: support-ticket
- route(s): `/app/$projectId/support?ticket=…`
- paths: modules/workspace/modules/support/usecases/inbox-page/components/ticket-pane, modules/workspace/modules/support/components/ticket-moves, modules/workspace/modules/support/components/draft-card-frame
- what it is: Conversation with the agent's suggested reply for approval.
- screens/states: escalated; suggested reply (Improve / Send / Discard); internal note; resolved
- exact UI copy: "Escalated to you · needs your approval"; "Suggested reply"; "Improve"; "Send"; "Send edited"; "Discard"; "Write your own reply…"; "Add an internal note…"; "Hand back to agent"; "Resolve"; "Reopen"; "Refund in Users"
- user action → Starty action: reviews draft "Sorry you missed it, Tom…" → Send
- result to land: "You sent the draft" → "The ticket moved to Resolved."
- icon: Undo2, CircleCheck, RotateCcw
- data shapes: message: id, sender, text, attachments, sources, created_at

### Support knowledge
- id: support-knowledge
- route(s): `/app/$projectId/support/knowledge`
- paths: modules/workspace/modules/support/usecases/knowledge-page, modules/workspace/modules/support/usecases/knowledge-page/components/gaps-section, modules/workspace/modules/support/usecases/knowledge-page/components/article-sheet
- what it is: Facts, help articles, documents and unanswered questions the agent learns from.
- screens/states: Needs you (gaps); Help articles; Documents (upload); facts
- exact UI copy: "Teach one and the agent answers it from now on. Most asked first."; "Teach"; "Dismiss"; "Asked {n} times"; "Help articles"; "New article"; "Documents"; "Upload"; "Saved as a help article. The agent answers it from now on."
- user action → Starty action: Teach "Is the sushi class nut-free?"
- result to land: "Taught" toast
- icon: BookOpen
- data shapes: gap: id, question, asked, status, last_asked_at; article: id, title, body, source, updated_at; document: id, name, content_type, bytes

### Analytics: App overview
- id: analytics-overview
- route(s): `/app/$projectId/analytics`
- paths: modules/workspace/modules/analytics/usecases/overview-page, modules/workspace/modules/analytics/layouts/analytics-section, modules/workspace/components/analytics-turn-on-dialog, modules/workspace/modules/analytics/components/analytics-locked-preview
- what it is: Visits, sign-ups and what people do, as a dashboard.
- screens/states: tabs Overview / Insights / People / Activity / Cohorts; Live site / Preview environment; not set up; no visits; over limit
- exact UI copy: "Visits, sign-ups and what people do in your app."; "Set up analytics"; "Visitors (last 7 days)"; "Sign-ups (last 7 days)"; "Sessions (last 7 days)"; "Page views (last 7 days)"; "Top pages"; "Referrers"; "Countries"; "Devices"; "Returning visitors"; "No visits yet"
- user action → Starty action: "Show me visit to booking" → query_analytics → save_analytics "Saved insight “Visit to booking” to App overview"
- result to land: new tile on App overview
- icon: ChartLine
- data shapes: tile: name, kind, series

### Analytics: Insights
- id: analytics-insights
- route(s): `/analytics/insights`, `/insights/new`, `/insights/$insightId`
- paths: modules/workspace/modules/analytics/usecases/insights-page, modules/workspace/modules/analytics/usecases/insight-editor-page
- what it is: Charts: Trends, Funnel, Retention, Stickiness, Paths.
- screens/states: list; editor; saved; shared link
- exact UI copy: "New insight"; "Trends"; "Funnel"; "Retention"; "Stickiness"; "Paths"; "Pick what to count. The chart updates as you go."; "Add series"; "Add step"; "Save insight"; "Add to App overview"; "Compare with the period before"; "Copy link"
- user action → Starty action: builds a funnel (Viewed a class → Booked a class)
- result to land: "Insight saved"
- icon: ChartLine
- data shapes: insight: id, name, kind, query, isOnDashboard

### Analytics: People and Activity
- id: analytics-people
- route(s): `/analytics/people`, `/analytics/people/$personId`, `/analytics/activity`
- paths: modules/workspace/modules/analytics/usecases/people-page, modules/workspace/modules/analytics/usecases/person-page, modules/workspace/modules/analytics/usecases/activity-page, modules/workspace/modules/analytics/components/event-details-sheet
- what it is: Identified people and the raw event or session stream.
- screens/states: list; person detail; event details sheet; "No sessions match"
- exact UI copy: "First seen"; "Last seen"; "Page view"; "Signed up"; "Signed in"; "Bounced"; "A session starts when someone opens your app."; "Back to People"
- user action → Starty action: opens an event
- result to land: event properties sheet
- icon: none
- data shapes: person: id, properties, is_identified, first_seen, last_seen, event_count; event: uuid, event, timestamp, person_id, pathname, referrer_domain, browser, os, device_type, country_code; session: session_id, start, duration_s, entry_url, pageviews, is_bounce

### Analytics: Cohorts
- id: analytics-cohorts
- route(s): `/analytics/cohorts`, `/cohorts/new`, `/cohorts/$cohortId`, `/cohorts/$cohortId/edit`
- paths: modules/workspace/modules/analytics/usecases/cohorts-page, modules/workspace/modules/analytics/components/cohort-rule-builder, modules/workspace/modules/analytics/usecases/new-cohort-page
- what it is: Groups of people by rule or from a list (used as email segments).
- screens/states: counting; count; rule builder; from-list CSV
- exact UI copy: "New cohort"; "By rule"; "From a list"; "Add condition"; "Every day"; "Save cohort"; "Counting…"; "The count shows within a minute."; "Drop a CSV here, or choose a file"
- user action → Starty action: rule "People who Booked a class"
- result to land: member count appears
- icon: Users
- data shapes: cohort: id, name, kind, definition, is_calculating, member_count, refresh_interval_s, last_calculated_at

### Analytics: Events & properties, Deletion requests
- id: analytics-data
- route(s): `/analytics/data`, `/analytics/deletion-requests`
- paths: modules/workspace/modules/analytics/usecases/data-page, modules/workspace/modules/analytics/usecases/deletion-requests-page
- what it is: Tracked event/property definitions; GDPR deletions.
- screens/states: lists; empty
- exact UI copy: "Events and properties"; "No events yet"; "Deletion requests"; "Delete people by id"; "No deletion requests yet"
- user action → Starty action: n/a
- result to land: list
- icon: none
- data shapes: deletion: id, person_id, status, requested_at, completed_at

### Shared analytics dashboard
- id: shared-dashboard
- route(s): `/shared/$token`
- paths: modules/shared-dashboard, modules/shared-dashboard/components/shared-dashboard-header
- what it is: Public read-only view of an analytics dashboard.
- screens/states: loaded; dead link; rate limited
- exact UI copy: "Shared analytics"; "Made with Starty"; "This link doesn’t work anymore"; "Too many views right now"; "Anyone with the link can see it"
- user action → Starty action: n/a
- result to land: dashboard tiles
- icon: none
- data shapes: same as App overview tiles

### Settings: Account
- id: settings-account
- route(s): `/settings/account` (`/settings` redirects here)
- paths: modules/settings/usecases/account-page, modules/settings/layouts/settings-layout, modules/settings/layouts/settings-layout/components/settings-nav
- what it is: Profile, sessions, delete account.
- screens/states: nav Account / Billing / Credits / Appearance; deletion scheduled banner
- exact UI copy: "Settings"; "Your profile, and how you stay signed in."; "Change photo"; "Save changes"; "Sign out of all devices"; "Danger zone"; "Delete account"; "Your account is scheduled for deletion"
- user action → Starty action: edits name → "Profile saved"
- result to land: toast
- icon: UserRoundIcon, CreditCardIcon, CreditsIcon, PaletteIcon
- data shapes: n/a

### Settings: Billing
- id: settings-billing
- route(s): `/settings/billing`
- paths: modules/settings/usecases/billing-page/components/plan-section, modules/settings/usecases/billing-page/components/payment-methods-section, modules/settings/usecases/billing-page/components/invoices-section
- what it is: Plan, cards, invoices.
- screens/states: plan; payment methods; invoices; read-only (impersonating); cancel flow with reasons
- exact UI copy: "Your plan, your payments and every receipt."; "Change plan"; "Renews on"; "Payment methods"; "Add card"; "Invoices"; "No invoices yet"; "Cancel plan"; "Cancel your plan?"; "Too expensive"; "Manage billing"
- user action → Starty action: Change plan → pricing
- result to land: plan card
- icon: CreditCardIcon
- data shapes: invoice: date, amount, status, receipt

### Settings: Credits
- id: settings-credits
- route(s): `/settings/credits`
- paths: modules/settings/usecases/credits-page/components/balance-section, modules/settings/usecases/credits-page/components/usage-section, modules/settings/usecases/credits-page/components/auto-top-up-section, modules/settings/usecases/credits-page/components/history-section
- what it is: Credit balance, daily usage chart, buy packs, auto top-up.
- screens/states: Balance / Usage / Buy credits / Auto top-up / History
- exact UI copy: "What you have, what you used and where it went."; "Credits you can spend right now."; "Credits used each day over the last 30 days."; "Buy credits"; "Buy this pack"; "Top up automatically"; "When credits drop below"; "Credit history"; "Free credits"; "Plan credits added"
- user action → Starty action: buys a pack
- result to land: balance increases
- icon: CreditsIcon
- data shapes: history: type, amount, date

### Settings: Appearance
- id: settings-appearance
- route(s): `/settings/appearance`
- paths: modules/settings/usecases/appearance-page/components/theme-options
- what it is: Theme choice.
- screens/states: Light / Dark / System
- exact UI copy: "Appearance"; "Choose how Starty looks to you."; "Theme"; "Light"; "Dark"; "System"; "Your other devices follow this choice."
- user action → Starty action: picks Dark
- result to land: UI flips theme
- icon: PaletteIcon
- data shapes: n/a

### Pricing / plans
- id: pricing
- route(s): `/pricing`
- paths: modules/pricing/components/plan-chooser, modules/pricing/components/buy-credits-band, modules/pricing/components/pricing-faq, modules/pricing/constants/pricing-copy
- what it is: Free / Pro / Business plans with credit sizes.
- screens/states: loading; plan cards (Pro "Best value", Business "The whole platform"); credits band; FAQ
- exact UI copy: "Free to start."; "Starty takes no fee on your revenue. Paid plans are credit-based, with no limit on the number of products."; "Free"; "Pro"; "Business"; "No card needed"; "/ month"; "Upgrade to"; "Your plan"; "Need more credits?"; "What’s the difference between Pro and Business?"; "Pro opens Build, Setup, Users and Revenue. Business opens every tab, adding Emails, Support and Analytics."
- user action → Starty action: Upgrade to Business → Stripe checkout
- result to land: checkout success
- icon: CrownIcon (upgrade)
- data shapes: plan: tier, price, credits a month (100 / 200 / 500 / 1,000)

### Checkout success
- id: checkout-success
- route(s): `/checkout/success`
- paths: modules/checkout-success, modules/checkout-success/components/activating-body, modules/checkout-success/components/active-body
- what it is: Confirmation while the plan activates.
- screens/states: pending → activating → active
- exact UI copy: "Payment received"; "Setting up your plan"; "Your payment went through. This takes a few seconds."; "You’re on"; "Now open in every business"; "Back to your business"; "Go to Home"
- user action → Starty action: n/a
- result to land: "You’re on Business"
- icon: CheckIcon
- data shapes: n/a

### Connect an app (MCP OAuth consent)
- id: mcp-consent
- route(s): `/oauth/consent`
- paths: modules/mcp-consent, modules/mcp-consent/components/consent-view
- what it is: Approve an external app or agent connecting to your Starty account.
- screens/states: sign-in needed; request with scopes; allowing / denying; expired; denied
- exact UI copy: "An app wants to connect to your Starty account"; "See your email address"; "See your name and profile picture"; "Use read-only tools on your behalf"; "Use tools on your behalf, including ones that create or change things"; "Stay connected without asking you again"; "Allow"; "Expires in {time}"; "This app runs on your computer"; "You didn’t allow {client}"
- user action → Starty action: Allow
- result to land: "You can close this tab and go back to {client}."
- icon: none
- data shapes: request: clientName, scopes, expiresAt

### Workspace pending / not found / errors
- id: workspace-misc
- route(s): `/app/$projectId/*`
- paths: modules/workspace/layouts/workspace-layout/components/workspace-pending-page, modules/workspace/layouts/workspace-layout/components/workspace-not-found-page, modules/not-found, modules/route-error
- what it is: New business being created, missing business, and 404 or error pages.
- screens/states: pending; not found; error
- exact UI copy: "Page not found"; "Something went wrong"; "An unexpected error occurred. Try again in a moment."; "This business couldn’t be found."; "Starty is still copying this business. Send your message once it’s ready."
- user action → Starty action: n/a
- result to land: n/a
- icon: none
- data shapes: n/a
