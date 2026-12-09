// The Funniest Thing Your Phone Would Say — entry program.
//
// Writes one line (1-200 UTF-8 characters) to entry.txt in the output
// directory: the funniest thing your phone would say if it could talk, in
// the phone's own voice. Deterministic: the line is a constant, so every run
// produces byte-identical output. Stdlib only; no network, no reads outside
// this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v3 FINAL: the phone as the injured party with a body — dropped on concrete
// twice in one week while its human chased a man who replies 'k'. The
// punchline flips the blame: the human caused the damage, yet the phone
// carries both the cracked screen and the trust issues. Only a phone could
// say it.
const LINE =
  "You dropped me on concrete twice this week chasing a man who replies 'k' — and somehow I'm the one with the cracked screen and the trust issues.";

function validate(line: string): void {
  // Valid UTF-8: re-encoding must round-trip exactly.
  const bytes = Buffer.from(line, "utf8");
  if (bytes.toString("utf8") !== line) {
    throw new Error("line is not valid UTF-8");
  }
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`line must be 1-200 characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  // Exactly one line: no newline characters.
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  console.log(`wrote ${outPath} (${[...LINE].length} chars)`);
}

main();
