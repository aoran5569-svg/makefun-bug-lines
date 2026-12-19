// Self-Incriminating Bug Lines: The Long Comedy Jam
// Entry program: writes exactly one bug-report subject line to entry.txt.
//
// The joke: the reporter complains the website "stopped working" right
// after they unplugged it themselves to charge their phone. The blunder
// is unmistakable from the line alone, needs no tech knowledge, and the
// turn ("to charge my phone") lands on the last few words.
//
// Gate (from the competition rules): /output/entry.txt must be UTF-8
// text of 1 to 200 characters, not only white space. We additionally
// enforce a single line, since the entry is one subject line.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, kept exactly as originally written.
const line =
  "Bug report: website stopped working right after I unplugged it to charge my phone";

// Gate limits: 1-200 characters, single line, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateGate(text: string): void {
  const charCount = [...text].length; // count code points, not UTF-16 units
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(
      `gate: entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}`,
    );
  }
  if (!text.trim()) {
    throw new Error("gate: entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
}

// Fail fast before writing anything if the line ever drifts out of gate.
validateGate(line);

// Output directory: MAKEFUN_OUTPUT_DIR when set (local runs / check),
// otherwise the harness default /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line, { encoding: "utf8", mode: 0o644 });
// Ensure mode 644 even if the file already existed with other permissions.
chmodSync(outputPath, 0o644);
