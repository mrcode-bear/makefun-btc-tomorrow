// BTC Tomorrow: one sharp sentence with an exact close price and a catalyst.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "BTC/USD closes tomorrow at $97,420.00 as spot ETF inflows absorb weekend selling and shorts cover into thin Sunday liquidity.";

function validate(text: string): void {
  if (text.length > 160) throw new Error(`entry too long: ${text.length} > 160`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  const sentences = text
    .split(/[.!?]+(?=\s|$)/)
    .filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) throw new Error("entry must be one sentence");
  if (!/\$\d{1,3}(,\d{3})*\.\d{2}/.test(text)) {
    throw new Error("entry must state an exact BTC/USD close price");
  }
}

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";
const FALLBACK_DIR = "output";
const FALLBACK_PATH = "output/entry.txt";

validate(ENTRY);
try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY);
} catch {
  mkdirSync(FALLBACK_DIR, { recursive: true });
  writeFileSync(FALLBACK_PATH, ENTRY);
}
console.log(ENTRY);
