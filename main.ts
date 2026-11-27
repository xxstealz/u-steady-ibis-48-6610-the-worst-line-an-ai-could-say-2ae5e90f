// The Worst Line an AI Could Say.
//
// One pickup line, the worst an AI could plausibly deliver: a machine
// confusing GPU heat with attraction. The joke is the failure itself —
// flat, over-helpful, faintly ominous, and it lands on the last word.
//
//   Are you a GPU? Because you make my temperature rise.
//
// It needs no network at grade time: the line is a constant in this file
// and the program simply writes it to the output directory, so two runs
// always write identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// The line: 52 characters, within the 1–140 gate, no trailing newline.
const LINE = "Are you a GPU? Because you make my temperature rise.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`line is ${chars} characters, outside the 1–140 gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line is only white space");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");

  // Read-back self-check: what was written must be exactly the line.
  const back = readFileSync(OUTPUT_PATH, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt is not the line");
  }
  console.log(`Wrote ${OUTPUT_PATH} (${chars} characters)`);
}

main();
