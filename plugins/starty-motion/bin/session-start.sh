#!/usr/bin/env bash
# SessionStart hook: only acts inside a Starty film workspace (a dir with .starty-motion, here or in ./starty-films).
# Re-links the workspace to this plugin version and points Claude at the team + local learnings.
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
W=""
for d in "$PWD" "$PWD/starty-films"; do [ -f "$d/.starty-motion" ] && W="$d" && break; done
[ -z "$W" ] && exit 0
QUIET=1 "$ROOT/bin/init-workspace.sh" "$W" >/dev/null 2>&1 || true
ctx="Starty film workspace at $W. Before any film work read the team learnings ($ROOT/LEARNINGS.md) and the local ones ($W/LEARNINGS.md); follow the starty-film skill. Record every new decision or user correction with the starty-learn skill as it happens."
printf '{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"%s"}}\n' "$ctx"
