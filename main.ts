// The Funniest Gym Excuse — make.fun entry
// Writes one line, the funniest excuse for skipping the gym today,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8 text of 1 to 200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I drove to the gym, circled the car park twice, and my watch logged it as cardio. Mission accomplished.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check in code points (not bytes): 1-200 chars, not only whitespace.
// The file is written with no trailing newline, so the entry is exactly
// the line above, byte for byte.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars.length} characters`);
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars.length} chars)`);
