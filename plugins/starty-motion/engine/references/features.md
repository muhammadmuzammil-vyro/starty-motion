# Starty features → film material

**Superseded by the feature library:** `engine/library/` (`bin/feature list | show <id> | match | film`). It covers every web screen (52) and mobile screen (13), with real paths, copy, states and the hero shot per platform. The table below is the original summary, kept for history.

The starting point for any feature film. For each feature: the real UI to rebuild (paths in `starty-web`, default `~/Desktop/Work/Vyro/hephaestus repos/starty-web`, `git pull` on `dev` first), the action Starty takes, and the one result to land. Icons are the Lucide ones in `assets/icons/` (from `workspace/constants/section-icons`).

A feature not in this table: add a row after intake (`starty-feature-intake` skill) and log it with `bin/learn --team "Features" ...`.

| Feature | Icon | Real UI (starty-web) | The ask (prompt typed with @Starty or in the composer) | Starty at work (rows that tick) | The one result |
| --- | --- | --- | --- | --- | --- |
| Build | hammer | `modules/workspace/modules/build`, `modules/workspace/modules/starty` | "Build me an agentic video editor" | plan rows, app arrival (350 ms, `cubic-bezier(.2,0,0,1)`) | the app live at `<name>.starty.app` |
| Setup | list-checks | `workspace/modules/setup` | "Get my app ready to launch" | toggles cascade to "Ready to launch" | all checks lime |
| Payments / Revenue | circle-dollar-sign | `workspace/modules/revenue` | "Add Stripe checkout" | create products → connect Stripe → checkout page | paying users count-up |
| Users | users | `workspace/modules/users` | "How many users do I have?" | `starty · get_users` tool row | user count-up + avatar stack |
| Support | headset | `workspace/modules/support` | "Answer my support tickets" | drafts → owner approves | tickets answered |
| Emails | mail | `workspace/modules/emails` | "Email everyone who hasn't paid" | audience → draft → approve → send | emails sent count-up + email card |
| Analytics | chart-line | `workspace/modules/analytics` | "How did launch week go?" | chart draws, morphs | one metric with a sparkline |
| Publish | (none) | `workspace/modules/build/modules/publish` | Publish button | lime progress line | "Published · yourapp.starty.app" toast |
| Starty MCP | starty mark | Claude / Codex / Hermes / OpenClaw desktop apps (`kits/starty/ai-brands/*/reference/`) | "... using @Starty" in the agent's composer | `starty · create_app`, `add_ai_video`, ... tool rows | the app built inside the agent + answers from Starty data |

Rules that always apply (from LEARNINGS): the app Starty builds is an agentic AI app with a rich UI (see `brand-rules/agentic-apps.md`, current name AgentCut); data is believable, never claimed as real metrics without `[confirm]`; copy follows `starty-web/.claude/skills/starty-copy`.
