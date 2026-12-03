// SPDX-License-Identifier: MIT
// The Worst Excuse for Replying k to a Three-Paragraph Message.
// Writes exactly one line — the excuse — to /output/entry.txt.
// The grader's gate requires UTF-8 text of 1 to 280 characters, not
// only whitespace, on a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: read it twice, drafted something tender, lost it all to a
// dying phone — and the only word that survived the crash was "k".
const ENTRY =
  "I read all three paragraphs twice, drafted a reply so tender it made me tear up, then my phone died at 1% and the only word that survived the crash was k.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate is strict: one line, 1-280 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  fail(`entry is ${ENTRY.length} characters, must be 1-280`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  fail("entry must be a single non-blank line");
}

// The grader runs in a sandbox that provides /output. Locally /output
// may not exist or be writable, so fall back to ./output instead.
const candidates = ["/output/entry.txt", "./output/entry.txt"];
let written = false;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, ENTRY, "utf8");
    console.log(`wrote ${ENTRY.length} characters to ${target}`);
    written = true;
    break;
  } catch {
    // Try the next location.
  }
}
if (!written) {
  fail("could not write entry.txt to any output location");
}
