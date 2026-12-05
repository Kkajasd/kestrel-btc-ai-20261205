// One Line on Next Week: Bitcoin and AI Agents
// Writes a single-sentence prediction to /output/entry.txt.
// Node stdlib only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Next week, every AI agent trading Bitcoin copies the same stop-loss strategy, so one red candle triggers a cascade that liquidates them all in alphabetical order while the last agent standing sells the crash back to the others as a buying opportunity.";

// Gate check mirroring the competition rules:
// - UTF-8 text, 1-280 Unicode code points
// - not only whitespace
// - exactly one sentence
const codePoints = [...ENTRY].length;
if (codePoints < 1 || codePoints > 280) {
  throw new Error(`entry is ${codePoints} code points, must be 1-280`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is blank");
}
const terminators = ENTRY.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(ENTRY)) {
  throw new Error("entry must be exactly one sentence");
}
if (/\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${codePoints} code points)`);
