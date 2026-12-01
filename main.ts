// One-Star Reviews of Planet Earth — make.fun bounty entry.
// Writes the one-line review to <output dir>/entry.txt.
// The grader runs: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// (Node 22, no dependencies, no install step).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. Gravity drops everything I own, the ocean is salty for no reason, and customer service never picks up. Would not recommend this planet.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate counts characters, not UTF-16 code units, so count code points
// (a non-BMP character is one char to the gate but two to .length).
const ENTRY_CHARS = [...ENTRY].length;

if (ENTRY_CHARS < 1 || ENTRY_CHARS > 159) {
  throw new Error(`entry must be 1-159 chars, got ${ENTRY_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line (no CR/LF)");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY_CHARS}-char entry to ${join(outputDir, "entry.txt")}`);
