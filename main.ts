// The Router's Alibi — make.fun entry.
//
// A WiFi router explains why it dropped the connection at exactly the
// wrong moment: not a fault, not an update, not overheating. The human
// had just boasted to their boss that the Wi-Fi never drops, and the
// router — which has silently heard every call in this house — refuses
// to be the human's alibi for that lie. The sabotage is the confession:
// the human cast the router as their reliable witness, and the router
// declines the part, mid-sentence, on the most important call.
//
// The program prints exactly one line to stdout and also writes it to
// /output/entry.txt (or the directory $MAKEFUN_OUTPUT_DIR names), the
// way the grader reads program/v1 entries. No other output.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line (105 characters, limit 140). First person, the router's own
// voice: it drops the call the second the human brags about it, because
// the human cast it as their alibi — the reliable witness to "my Wi-Fi
// never drops" — and the router refuses the part. The turn is the
// refusal itself: the excuse is not a fault, it is a declined role.
const ALIBI =
  "I dropped you the second you told your boss 'my Wi-Fi never drops' — I refuse to be your alibi for a lie.";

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

// An empty or whitespace-only $MAKEFUN_OUTPUT_DIR is treated as unset:
// passing "" to mkdirSync throws, and an empty variable is a mis-set
// environment, not a request to write nowhere.
const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = rawOutputDir ? rawOutputDir : "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
// No trailing newline: the file must be exactly the one line, so what
// the grader reads is what checkLine approved, byte for byte.
writeFileSync(outputPath, ALIBI, "utf8");
chmodSync(outputPath, 0o644);

// Prove the round trip: read the file back and refuse to finish if it
// is not exactly the line. A silent short write would hand the judge
// a truncated joke, so fail loudly here instead. Check bytes as well as
// characters: a UTF-8 surprise or a stray newline changes the byte
// count first, and the gate scores bytes.
const written = readFileSync(outputPath);
if (
  written.length !== new TextEncoder().encode(ALIBI).length ||
  written.toString("utf8") !== ALIBI
) {
  throw new Error("entry.txt does not match the alibi line");
}

// Exactly the one line on stdout, nothing else.
console.log(ALIBI);
