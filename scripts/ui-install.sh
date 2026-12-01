#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP="${1:?Usage: ui-install.sh APP_DIRECTORY}"
mkdir -p "$APP/vendor"
TARGET="$APP/vendor/noqeri-ui"
if [[ -e "$TARGET" || -L "$TARGET" ]]; then echo "Refusing to overwrite $TARGET" >&2; exit 1; fi
mkdir "$TARGET"
for f in src styles.css browser scripts docs examples tests vendor package.noqeri project.nqon nodules.toml LICENSE README.md; do cp -R "$ROOT/$f" "$TARGET/"; done
printf 'Installed Noqeri UI source at %s\n' "$TARGET"
