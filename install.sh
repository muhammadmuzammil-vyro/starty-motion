#!/usr/bin/env bash
# Starty Motion: one-command install for macOS, Linux and Windows (Git Bash).
#   curl -fsSL https://raw.githubusercontent.com/muhammadmuzammil-vyro/starty-motion/main/install.sh | bash
# Installs what is missing (Node 20+, ffmpeg, Python 3, Google Chrome, Claude Code), adds the marketplace,
# installs or updates the plugin, installs its npm dependencies and runs the doctor. Safe to re-run.
#   --deps-only   system tools only (no Claude Code, no plugin); in a clone it also runs npm install there
set -euo pipefail
REPO="muhammadmuzammil-vyro/starty-motion"; MP="starty"; PLUGIN="starty-motion@starty"
DEPS_ONLY=""; [ "${1:-}" = "--deps-only" ] && DEPS_ONLY=1
say() { printf '\033[1m==> %s\033[0m\n' "$*"; }
die() { printf 'error: %s\n' "$*" >&2; exit 1; }
has() { command -v "$1" >/dev/null 2>&1; }

case "$(uname -s)" in Darwin) OS=mac ;; Linux) OS=linux ;; MINGW*|MSYS*|CYGWIN*) OS=win ;; *) die "unsupported OS $(uname -s)" ;; esac
SUDO=""; [ "$OS" = linux ] && [ "$(id -u)" != 0 ] && SUDO=sudo

pkg() { # pkg <mac brew> <apt> <dnf> <winget id>
  case "$OS" in
    mac) brew install "$1" ;;
    linux) if has apt-get; then $SUDO apt-get install -y "$2"; elif has dnf; then $SUDO dnf install -y "$3"; else die "install $2 with your package manager, then re-run"; fi ;;
    win) has winget || die "winget not found: install $4 by hand, then re-run"; winget install -e --id "$4" --accept-source-agreements --accept-package-agreements ;;
  esac
}

# 1. package manager
if [ "$OS" = mac ] && ! has brew; then
  say "installing Homebrew"
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  eval "$(/opt/homebrew/bin/brew shellenv 2>/dev/null || /usr/local/bin/brew shellenv)"
fi
[ "$OS" = linux ] && has apt-get && $SUDO apt-get update -qq

# 2. system tools
node_ok() { has node && [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 20 ]; }
if ! node_ok; then
  say "installing Node.js 22"
  if [ "$OS" = linux ]; then # distro packages are often older than 20
    if has apt-get; then curl -fsSL https://deb.nodesource.com/setup_22.x | $SUDO -E bash - && $SUDO apt-get install -y nodejs
    elif has dnf; then curl -fsSL https://rpm.nodesource.com/setup_22.x | $SUDO bash - && $SUDO dnf install -y nodejs
    else die "install Node 20+ (nodejs.org), then re-run"; fi
  else pkg node nodejs nodejs OpenJS.NodeJS.LTS; fi
  node_ok || die "Node 20+ still not on PATH; open a new terminal and re-run"
fi
has ffmpeg && has ffprobe || { say "installing ffmpeg"; pkg ffmpeg ffmpeg ffmpeg Gyan.FFmpeg; }
has python3 || { say "installing Python 3"; pkg python python3 python3 Python.Python.3.12; }
chrome_ok() { [ -d "/Applications/Google Chrome.app" ] || [ -d "$HOME/Applications/Google Chrome.app" ] || has google-chrome || has google-chrome-stable || [ -f "${PROGRAMFILES:-/c/Program Files}/Google/Chrome/Application/chrome.exe" ]; }
if ! chrome_ok; then
  say "installing Google Chrome"
  case "$OS" in mac) brew install --cask google-chrome ;; win) pkg - - - Google.Chrome ;; linux) npx -y playwright install --with-deps chrome ;; esac
fi

# 3. Claude Code + the plugin
if [ -n "$DEPS_ONLY" ]; then
  D="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" 2>/dev/null && pwd)/plugins/starty-motion"
  [ -f "$D/package.json" ] && (cd "$D" && npm install --no-audit --no-fund)
  say "system tools ready"; exit 0
fi
if ! has claude; then
  say "installing Claude Code"
  if [ "$OS" = win ]; then npm install -g @anthropic-ai/claude-code; else curl -fsSL https://claude.ai/install.sh | bash; fi
  export PATH="$HOME/.local/bin:$PATH"
  has claude || die "Claude Code installed but not on PATH; open a new terminal and re-run"
fi
say "adding the $MP marketplace"
claude plugin marketplace add "$REPO" >/dev/null 2>&1 || claude plugin marketplace update "$MP"
say "installing $PLUGIN"
if claude plugin list 2>/dev/null | grep -q "$PLUGIN"; then claude plugin update "$PLUGIN"; else claude plugin install "$PLUGIN"; fi

# 4. the plugin's own npm dependencies (playwright, driving the system Chrome), then the doctor
DIR="$(node -e '
  const f = require("path").join(require("os").homedir(), ".claude/plugins/installed_plugins.json");
  const p = JSON.parse(require("fs").readFileSync(f, "utf8")).plugins?.[process.argv[1]] || [];
  console.log((p.find(x => x.scope === "user") || p[0] || {}).installPath || "");' "$PLUGIN" 2>/dev/null || true)"
[ -n "$DIR" ] && [ -d "$DIR" ] || die "could not find the installed plugin; run: claude plugin list"
say "installing plugin dependencies in $DIR"
(cd "$DIR" && npm install --no-audit --no-fund)
say "checking this machine"
"$DIR/bin/doctor" || true
cat <<EOF

Starty Motion is installed. Restart Claude Code, open any folder and ask:
  "Make a Starty film for <feature>"
Voice-over needs an ElevenLabs key:  export ELEVENLABS_API_KEY=...   (other ✗ lines above show their fix)
EOF
