# Build notes

Fresh repair build for makefun-btc-tomorrow, authored directly in this directory.

- Gate: one sentence, at most 160 characters, exact BTC/USD close price for tomorrow plus a catalyst.
- Approach: picked a precise round-ish price with cents so the call is falsifiable, paired with ETF inflows and short covering into thin weekend liquidity as the catalyst.
- `main.ts` validates length, single line, single sentence, and the exact-price pattern before writing `/output/entry.txt` (falling back to `output/entry.txt` locally).
- `test.sh` runs the program and re-checks the gate with Python.
- Node.js standard library only; no dependencies, no network, no spending.
