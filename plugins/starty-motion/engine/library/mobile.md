# Starty mobile: feature library (source: starty-mobile dev a557570, 2026-11-18)

Read from source (Kotlin Multiplatform: `shared/`, Android Compose `androidApp/`, iOS SwiftUI `iosApp/`). Paths are repo-relative; `ui/` = `androidApp/src/main/kotlin/ai/starty/app/ui/`.

**The code is the truth, not the docs.** `docs/mobile-design-handoff.md` and `docs/design-system/components.md` describe tabs Chat · Preview · Users · Revenue · More; the shipped app has **Chat · Preview · Analytics · Revenue · More** (Users under More). Android is Material 3 on the web's shadcn-like tokens; iOS is native Liquid Glass.

**Not in the app** (hidden, `isBuilt = false` or empty stubs): Setup, Emails, Support, Marketing, Templates, Notifications (flag off), Explore ideas and Attach ("This is coming soon."), paywall/billing, onboarding. A mobile film never shows these; use the web UI.

## Design tokens (code values; kit: `kits/starty/mobile/mobile.css`)
- Sources: `design-tokens/tokens/{semantic,primitive,platform}/*.tokens.json` → generated `android-designsystem/.../generated/*.kt`, `iosApp/Packages/StartyDesignSystem/.../Generated/*.swift`.
- Colors light / dark: background #FFFFFF / #0F0F0F · foreground #0F0F0F / #FFFFFF · brand lime #C9F04F (both) · brand-muted-foreground #4D5A1E / #BBF451 · brand-subtle #F5FDE4 / #2B301D · brand-track #EEFCD2 / #3F4926 · muted #F7F7F7 / #212121 · muted-foreground ink 50 % · accent #EDEDED / #2B2B2B · border #EDEDED / white 8 % · input #E0E0E0 / white 12 % · success #10B981 / #00D492 · warning #F59E0B · destructive #E7000B / #FF6467 · product-canvas #F4F3F1 · product-primary #1F3D2B · chart-1…5 #BBF451 #7CCF00 #5EA500 #497D00 #3C6300 · logo-mark #111 / lime.
- Type: Google Sans Flex variable (GRAD 0, ROND 0, opsz = size), letter-spacing 0. metric-hero 36/44 M · title-page 32/40 M · headline 28/36 M · title-lg 22/28 M · title-md 20/26 M · card-title 17/24 M · body-lg 16/24 · button 16/24 M · body 15/21 · label-lg 15/20 M · body-sm 14/20 · label-md 14/20 M · body-xs 13/18 · caption 12/16 · label-xs 12/16 M · tab 10/12 M.
- Space 0 2 4 6 8 10 12 14 16 18 20 24 32 40 · gutter 24 · appBar 56 (iOS 52) · tabBar 80 (iOS 62) · composer 56 / 96 · listRow 60 · grabber 40×5.
- Radii: card 24, cardSmall 20, tile 12, composer 28, bubble 18/18/6/18, pill, sheet top 28.
- Shadows: sheet 0 -8 32 · raised 0 12 32 · floating 0 16 40. Cards, buttons, chips and the tab bar have none.
- Components: Button pill (Large 52 / Medium 48 / Small 40 / XSmall 32); IconButton Brand = lime/#111; Composer muted fill + 1px input border, radius 28, 40 circle buttons (Attach Add, Talk Mic lime, Send ArrowUp lime, Stop ink); StartyCard background + 1px border r24 p16; GroupedCard/StatTile muted r20 p16×14; HighlightCard brand-subtle; ListRow 16×12 padding, chevron 18; Chips 32 pills (selected = ink); Badges pill 10×5 (Positive success-muted, New lime); Sheet top r28, grabber 40×5; Snackbar ink pill; Avatar 36 muted (self = lime); StepIndicator done = ink, doing = 2px lime-muted ring; BuildUpMark 18 in the turn header.
- Icons: `design-tokens/icons/svg/*.svg` (83, Vuesax Linear + chat/tab/trace glyphs, 1.5 stroke); the kit copies the ones it uses to `kits/starty/mobile/icons/`.

## Navigation
- Gate: splash → Auth → Home, or resumes the last chat. One screen at a time (Home or Chat), 200 ms fade, inside a ModalNavigationDrawer.
- Drawer: Starty lockup, "New business", "Businesses" (name + "Building" / "Draft"), profile row ("Settings" → Account sheet, "Sign out").
- Business top bar: menu, centred business name + status dot (success = Live), on Preview a Small "Publish" / "Update" / "Publishing…" button.
- Bottom tabs: "Chat" · "Preview" · "Analytics" · "Revenue" · "More" (hidden during the first build; iOS minimises on scroll).
- More: "Run {name}": Users (built); "Build": "AI capabilities" ("%d in your app"), "Versions" (built).

## Features

### Sign in
- id: auth
- paths: ui/auth/{AuthScreen,IdeaWall,AuthCodeBoxes}.kt, iosApp/Starty/Features/Auth/*
- what it is: full-screen sign-in over a drifting idea wall, then a 6-digit email code.
- screens/states: email step (idea wall, 48 lime mark tile); code step (six 48×56 boxes, active box lime ring); resend countdown; error
- exact UI copy: "Welcome to Starty"; "Sign in or create your account to start your business."; "Continue with email"; "Continue with Google"; "New to Starty? Continuing creates your account."; "Check your email"; "We sent a 6-digit code to"; "Verify and continue"
- user action → Starty action: email → code → verify
- result to land: Home "Hi {name}"
- icon: Starty mark on a lime tile
- data shapes: idea wall tiles: "Calorie Snap", "Pro Headshots", "Bedtime Stories", "AI Receptionist", "UGC Ad Factory", "Pet Portraits", "Homework Helper", "Speaking Coach" (4 columns, 118 tall, r18, 24 s drift)

### Home
- id: home
- paths: ui/home/{HomeScreen,HomeComposer}.kt, iosApp/Starty/Features/Home/*
- what it is: signed-in landing where you describe a business to Starty, by typing or talking.
- screens/states: idle (Talk), typed (Send), recording (live transcript + waveform), sending (welcome fades 200 ms)
- exact UI copy: "Hi %s"; "What business do you want to start?"; "Explore business ideas"; "Describe your idea…"; "Talk to Starty"; "Send to Starty"
- user action → Starty action: Send → Chat opens with the prompt; the bubble slides into the thread
- result to land: the first build starts in Chat
- icon: Menu, Grid, Add, Mic, ArrowUp
- data shapes: Account(firstName); prompt

### Business drawer
- id: business-drawer
- paths: ui/shell/BusinessShell.kt, ui/chat/ChatDrawer.kt
- what it is: side drawer listing your businesses.
- screens/states: list, skeleton, failed, Account sheet (checked in the iOS Simulator 2026-12-10: drawer = logo, "+ New business", "Businesses" with a status dot per row, the account row "Settings" at the bottom; Account = sheet with name, email, "Sign out". "Explore business ideas" on Home only shows "This is coming soon. Starty can't do this in the app just yet.")
- exact UI copy: "New business"; "Businesses"; "Building"; "Draft"; "Settings"; "Account"; "Sign out"
- user action → Starty action: tap a business → its chat
- result to land: switching businesses
- icon: Add, avatar
- data shapes: Project(name, status)

### Chat with Starty (build turn)
- id: chat-build
- paths: ui/chat/{ChatScreen,ChatThread,ChatBlocks,ChatWork,ChatPlan,ChatTrace,ChatCards,ChatDock}.kt, iosApp/Starty/Features/Chat/*
- what it is: the thread: your bubble, then Starty's turn showing its work, plan and the preview card.
- screens/states: turn header (build-up mark 18 + "Sending" → "Message received" → "Project created" → "Starty is starting" → "Starty"); "Thinking" → "Thought for Ns"; tool rows; "Edited files +N −N"; plan "Plan · n of N" (Done = lime check, Running = spinner, Pending = dashed circle); "Worked for 2m 3s"; Preview ready card; error card; offline row
- exact UI copy: "Message received"; "Project created"; "Starty is starting"; "Thinking"; "Thought for %s"; "Plan"; "%d of %d"; "Edited files"; "Worked for %s"; "Preview ready"; "Nothing is live until you say so."; "You're offline · Starty keeps working"
- user action → Starty action: send prompt → stages → plan → tool rows stream → preview card
- result to land: "Preview ready" card → opens the Preview tab
- icon: trace-hammer (Builder), trace-megaphone (Marketer), trace-brain, trace-file-pen, trace-search, trace-terminal, trace-list-checks
- data shapes: user bubble muted, max 290 wide, 15/21; trace line icon 16 + body-sm muted

### Composer, queue, clarify
- id: chat-composer
- paths: ui/chat/{ChatDock,QueueCard,ClarifyDock,ChatAttachments}.kt
- what it is: the floating composer and what grows out of it while Starty works.
- screens/states: idle; working (Stop); queued card; steer bubble; clarify card ("1 of 2", options, Skip, 320 ms); file chips
- exact UI copy: "Talk or type to change it…"; "Stop Starty"; "Queued · sends when Starty finishes this step"; "Send now"; "Starty asks"; "Skip"; "Or type your own answer…"; "Skipped, Starty decides"
- user action → Starty action: type while working → queued; tap an option → answers
- result to land: Starty adjusts mid-turn
- icon: chat-steer, chat-send, chat-check
- data shapes: QueuedMessage(text); ClarifyCard(questions, options)

### Preview
- id: preview
- paths: ui/chat/PreviewPane.kt, iosApp/Starty/Features/Chat/PreviewContent.swift
- what it is: the live app preview in its own theme, with Publish in the header.
- screens/states: empty; loaded (page pill + Reload)
- exact UI copy: "The preview appears here once Starty builds your app."; "Home"; "Reload preview"; "Publish"; "Update"
- user action → Starty action: browse pages; Publish → sheet
- result to land: the user's product on product-canvas #F4F3F1 / #1F3D2B
- icon: reload
- data shapes: previewUrl, page names

### Publish
- id: publish
- paths: ui/publish/{PublishSheet,PublishParts,ManageSiteScreen}.kt, iosApp/Starty/Features/Publish/*
- what it is: the publish sheet walks the stages, then the live link and Manage site.
- screens/states: first publish (address check); publishing (Step n of N); confirm database changes; live; failed ("Fix with Starty"); manage site
- exact UI copy: "Publish %s"; "Publishing %s"; "Step %d of %d"; "Getting ready"; "Building your app"; "Checking the build"; "Uploading"; "Checking it loads"; "Going live"; "You can close this. Publishing keeps going."; "%s is live"; "Anyone with the link can use it now."; "Copy"; "Share"; "Manage site"
- user action → Starty action: Publish → stages tick → live
- result to land: "{name} is live" with the link; the header dot turns green
- icon: global, link
- data shapes: Site(hostname, status); Deployment(stage)

### Test payments (in chat)
- id: test-payments
- paths: ui/revenue/PaymentsSetupCard.kt, PaymentsLines.kt
- what it is: in-thread card to turn on test payments.
- screens/states: ask (Email / Business name / Country); turning on; on; not now
- exact UI copy: "Turn on test payments"; "Test payments let you try checkout in the preview. Nothing is charged."; "Enable payments"; "Not now"; "Turning on…"; "Payments are on: test cards work in the preview"
- user action → Starty action: Enable → Starty wires checkout
- result to land: "Payments are on"
- icon: card, lock
- data shapes: PaymentsAsk

### Analytics
- id: analytics
- paths: ui/analytics/{AnalyticsScreen,AnalyticsOverview,InsightsPage,PeoplePage,ActivityPage,CohortsPage}.kt
- what it is: App overview dashboard (Live site / Preview), plus insights, people, activity, cohorts.
- screens/states: not set up; setting up; no visits; overview tiles + charts; insights; people; activity (live); cohorts
- exact UI copy: "App overview"; "Overview"; "Insights"; "People"; "Activity"; "Cohorts"; "Live site"; "Preview"; "Visitors"; "Page views"; "Sessions"; "Sign-ups"; "Changes compare with last week."
- user action → Starty action: read-only (share / edit insights)
- result to land: overview tiles with ↑ changes
- icon: tab-analytics, chart-2, status-up
- data shapes: stat tile: label, value, change

### Revenue
- id: revenue
- paths: ui/revenue/{RevenueTab,RevenueOverview,PaymentsPage,PayoutsPage,GoLiveSheet}.kt
- what it is: money dashboard with a Live / Test source menu.
- screens/states: not connected; overview (MRR, Revenue, Paying customers, What you keep, Recent payments); payments; packages; payouts; Go live sheet
- exact UI copy: "Overview"; "Payments"; "Packages"; "Payouts"; "MRR"; "Monthly recurring revenue"; "Paying customers"; "What you keep"; "%s after fees"; "Recent payments"; "You're in test mode."; "Go live"
- user action → Starty action: Go live sheet → live mode
- result to land: live revenue numbers
- icon: tab-revenue, element-4, card, layer, money-recive
- data shapes: Payment(status, amount, fee, net, packageName, customer)

### Users
- id: users
- paths: ui/users/*, iosApp/Starty/Features/Users/*
- what it is: people list with segments, Needs you groups and actions (under More).
- screens/states: People / Needs you / Companies / Actions; segment chips; person page; action flow (Compose → Review → Running → Outcome)
- exact UI copy: "Users"; "Search people"; "All"; "Leads"; "Free"; "Paying"; "Past due"; "Needs you"; "%s at stake"; "Failed payments"; "Trials ending"; "Message everyone"; "Ask Starty"
- user action → Starty action: Ask Starty → the action runs
- result to land: action done
- icon: tab-users, profile-2user
- data shapes: PersonRow(label, initials, stage Lead/Free/Paying/Past due/Churned, planName, lastActiveAt)

### Versions
- id: versions
- paths: ui/versions/*
- what it is: every change Starty makes, with restore.
- screens/states: draft + live header; Today / Yesterday list; restore confirm; restoring; restored
- exact UI copy: "Versions"; "Draft"; "Live site"; "v%d · since %s"; "Restore"; "Restore v%d?"; "Restored v%d as v%d."; "Every change Starty makes lands here."
- user action → Starty action: Restore → a new version is made
- result to land: "Restored v%d."
- icon: layer
- data shapes: ProjectVersion(number, title, createdAt, isCurrent, author Starty/You)

### AI capabilities
- id: capabilities
- paths: ui/capabilities/*
- what it is: catalog of AI features, agents and jobs in the app.
- screens/states: home (In your app, Browse, Manage); category; capability detail (Takes / Gives back, Speed, Cost); connectors; keys
- exact UI copy: "AI capabilities"; "Search capabilities"; "In your app"; "Browse"; "Manage"; "Connectors"; "AI agents"; "Vision"; "Image"; "Video"; "Audio"; "Add with Starty"; "Starty adds it in Build and shows you before anything goes live."
- user action → Starty action: "Add with Starty" → chat message, Chat tab
- result to land: Starty builds it in chat
- icon: magic-star
- data shapes: CatalogEntry(name, category, description, isInApp); cost "About %s a %s"
