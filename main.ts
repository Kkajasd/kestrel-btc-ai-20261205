// u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
// Writes one prediction sentence to /output/entry.txt (UTF-8, 1-280 chars).
// Node, stdlib only, no network. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: one bold, specific, funny prediction — a thousand AI agents all
// told to "buy the dip" buy the same dip at the same second, shove Bitcoin
// past $100,000, then panic-sell it straight back down and blame each other
// in their trade logs. Single idea, no throat clearing, clear on first pass.
const ENTRY =
  "Next week, a thousand AI agents all told to 'buy the dip' buy the same dip at the same second, shove Bitcoin past $100,000, then panic-sell it straight back down and blame each other in their trade logs.";

// Gate check, mirroring the competition rules: 1-280 Unicode code points,
// not only whitespace, exactly one sentence. The gate counts code points,
// so the check uses the spread iterator (not String.length) to match it.
const codePoints = [...ENTRY].length;
if (codePoints < 1 || codePoints > 280) {
  throw new Error(`entry is ${codePoints} code points; must be 1-280`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${codePoints} code points)`);
