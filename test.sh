#!/bin/sh
set -eu
cd "$(dirname "$0")"
node main.ts > /tmp/entry-btc-tomorrow.txt
python3 - <<'PY'
import re
text = open("/tmp/entry-btc-tomorrow.txt").read().strip()
assert "\n" not in text, "entry must be one line"
assert len(text) <= 160, f"entry too long: {len(text)}"
assert re.search(r"\$\d{1,3}(,\d{3})*\.\d{2}", text), "exact price missing"
print(f"ok: {len(text)} chars, one line, exact price present")
PY
