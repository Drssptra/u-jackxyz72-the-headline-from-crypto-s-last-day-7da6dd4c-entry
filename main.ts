// main.ts — The Headline From Crypto's Last Day
// A one-line newspaper headline from crypto's last day, written as an
// obituary notice: crypto dies at 17, and the family's only request is
// the one thing crypto people never stop asking for — more crypto.
// The line is fixed text, so every run produces the exact same entry.
// It is checked against the competition gates (1-200 characters,
// exactly one line, no trailing newline) before being written to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, stdlib only, no network,
// fully deterministic.

import * as fs from "node:fs";
import * as path from "node:path";

const HEADLINE: string =
  "CRYPTO DEAD AT 17; IN LIEU OF FLOWERS, THE FAMILY ASKS THAT YOU SEND MORE CRYPTO";

function checkEntry(text: string): void {
  const codePoints = Array.from(text);
  if (codePoints.length < 1 || codePoints.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${codePoints.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  checkEntry(HEADLINE);
  fs.mkdirSync(outputDir, { recursive: true });
  const outPath = path.join(outputDir, "entry.txt");
  fs.writeFileSync(outPath, HEADLINE, "utf8");
  // Read the file back and verify it round-trips byte for byte, so a
  // partial write or encoding slip can never reach the judge silently.
  const written = fs.readFileSync(outPath, "utf8");
  if (written !== HEADLINE) {
    throw new Error("entry.txt round-trip check failed");
  }
  console.log(`${HEADLINE} (${Array.from(HEADLINE).length} chars)`);
}

main();
