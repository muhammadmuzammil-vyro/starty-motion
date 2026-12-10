#!/usr/bin/env bash
# Create or refresh a Starty film workspace.  Usage: init-workspace.sh [dir]   (default ./starty-films)
# The workspace holds your films and finals; engine, kits and references are linked from the installed plugin,
# so re-running this after a plugin update re-points the links. Safe to run any time.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
E="$ROOT/engine"
W="${1:-$PWD/starty-films}"
QUIET="${QUIET:-}"
say() { [ -n "$QUIET" ] || echo "$@"; }

mkdir -p "$W/films" "$W/finals"
for l in assets kits lib references templates; do ln -sfn "$E/$l" "$W/$l"; done
for f in "$E"/finals/*/; do n="$(basename "$f")"; [ -e "$W/finals/$n" ] && [ ! -L "$W/finals/$n" ] || ln -sfn "${f%/}" "$W/finals/$n"; done
[ -f "$W/LEARNINGS.md" ] || cat > "$W/LEARNINGS.md" <<EOF
# Local learnings

Decisions made in this workspace, newest last. Team learnings ship with the plugin (see .starty-motion).
Add rows with bin/learn "<decision>" "<why>" "<film>".

| Decision | Why |
| --- | --- |
EOF
echo "$ROOT" > "$W/.starty-motion"

# dependencies
miss=()
command -v node >/dev/null || miss+=("node (v20+)")
command -v ffmpeg >/dev/null || miss+=("ffmpeg (run install.sh from the repo)")
[ -d "/Applications/Google Chrome.app" ] || [ -d "$HOME/Applications/Google Chrome.app" ] || command -v google-chrome >/dev/null || command -v google-chrome-stable >/dev/null || [ -f "${PROGRAMFILES:-/c/Program Files}/Google/Chrome/Application/chrome.exe" ] || miss+=("Google Chrome")
[ -d "/Applications/Claude.app/Contents/Resources/fonts" ] || say "note: Claude desktop app not found; Claude UI scenes fall back to system fonts."
if [ ${#miss[@]} -gt 0 ]; then echo "missing: ${miss[*]}" >&2; exit 1; fi
if [ ! -d "$ROOT/node_modules/playwright" ]; then say "installing playwright (uses your system Chrome, no browser download)…"; (cd "$ROOT" && npm install --no-audit --no-fund --silent); fi
say "workspace ready: $W"
say "render:  $ROOT/bin/render films/<name>/scene.html --seconds N [--draft] --out films/<name>/out/x.mp4"
