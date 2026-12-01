#!/usr/bin/env bash
# Compatibility entry point; this is the same native script-free build.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="${1:?Usage: build-enhanced.sh OUTPUT [APP]}"
APP="${2:-$ROOT/examples/advanced/main.noqeri}"
exec bash "$ROOT/scripts/native.sh" build "$DEST" "$APP"
