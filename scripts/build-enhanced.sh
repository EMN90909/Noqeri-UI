#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="${1:?Usage: build-enhanced.sh OUTPUT [APP]}"
APP="${2:-$ROOT/examples/advanced/main.noqeri}"
bash "$ROOT/scripts/native.sh" build "$DEST" "$APP"
python3 "$ROOT/scripts/enhance.py" "$DEST" "$ROOT/browser/noqeri-ui.mjs"
