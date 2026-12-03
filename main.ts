// The Router's Alibi — make.fun entry.
//
// A WiFi router explains why it dropped the connection at exactly the
// wrong moment: not a fault, not an update, not overheating. The human
// had just boasted to their boss that the Wi-Fi never drops, and the
// router — which has silently heard every call in this house — could
// not let a lie like that stand on its watch.
//
// The program prints exactly one line to stdout and also writes it to
// /output/entry.txt (or the directory $MAKEFUN_OUTPUT_DIR names), the
// way the grader reads program/v1 entries. No other output.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line (118 characters, limit 140). First person, the router's own
// voice: it drops the call the second the human brags about it, out of
// pride — the sabotage is the confession.
const ALIBI =
  "I dropped you the second you told your boss 'my Wi-Fi never drops' — I couldn't let a lie like that stand on my watch.";

const MAX_CHARS = 140;

function checkLine(line: string): void {
  const chars = [...line];
  if (chars.length === 0) {
    throw new Error("alibi line is empty");
  }
  if (chars.length > MAX_CHARS) {
    throw new Error(
      `alibi line is ${chars.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("alibi line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("alibi line must be a single line");
  }
}

checkLine(ALIBI);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
// No trailing newline: the file must be exactly the one line, so what
// the grader reads is what checkLine approved, byte for byte.
writeFileSync(outputPath, ALIBI, "utf8");
chmodSync(outputPath, 0o644);

// Prove the round trip: read the file back and refuse to finish if it
// is not exactly the line. A silent short write would hand the judge
// a truncated joke, so fail loudly here instead.
if (readFileSync(outputPath, "utf8") !== ALIBI) {
  throw new Error("entry.txt does not match the alibi line");
}

// Exactly the one line on stdout, nothing else.
console.log(ALIBI);
