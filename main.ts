// BTC Tomorrow: The Sharpest One-Line Call
// Entry for make.fun bounty u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.
// Writes exactly one text (at most 160 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "BTC closes tomorrow at $91,400 as ETF inflows outpace miner selling after the Fed holds rates steady.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
