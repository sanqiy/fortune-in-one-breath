// Fortune in One Breath — make.fun bounty entry.
//
// The entry is one line of fortune-cookie wisdom for a human living in
// 2026: a single sentence of advice, short enough to fit a paper slip.
// This program writes that line to /output/entry.txt, where a sealed
// scorer checks it is 1-80 characters of UTF-8 text and an AI judge
// compares it pairwise against the other entries, asking whether the
// line is a real fortune, whether it is wise, whether it is memorable,
// and whether it speaks to a life of screens, speed and uncertainty.
//
// The line itself: a fortune that names the 2026 condition directly —
// the feed's endless refresh against a life that waits offline — and
// turns it into one actionable sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The fortune. One sentence, no trailing newline in the file.
const FORTUNE =
  "Log off: the life you meant to live is still waiting, and it never refreshes.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 80 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: a fortune is one sentence on one slip, so it must hold
// no newline — a line that wraps would read as two fortunes, not one.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 80) {
    throw new Error(`Fortune must be 1-80 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Fortune must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Fortune must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(FORTUNE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, FORTUNE, "utf8");
  console.log(`Wrote ${[...FORTUNE].length} characters to ${OUTPUT_PATH}`);
}

main();
