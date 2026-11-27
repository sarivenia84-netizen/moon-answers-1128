// The Moon Finally Answers Back — make.fun bounty entry
// Core idea: The Moon watches humanity make the same resolution every new moon (53,000+ phases observed).
// The twist: The Moon actually reinvents itself every month (waxing/waning), while humans just swear they'll change.
// This contrast — one of us manages it every month, and it isn't you — lands the persona + irony in one line.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_LINE = "You swear every new moon you'll finally change. I've watched you try through 53,000 of my phases — one of us manages it every month, and it isn't you.";

// The gate scorer reads /output/entry.txt (absolute path) inside the sandbox.
const OUTPUT_DIR = '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });

// Validate line length is in the valid range (1..240 chars) before writing.
const len = ENTRY_LINE.length;
if (len < 1 || len > 240) {
  console.error(`ERROR: Entry line length ${len} is out of range (1..240)`);
  process.exit(1);
}

const outputPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outputPath, ENTRY_LINE, { encoding: 'utf8' });

console.log(`Entry written to ${outputPath}`);
console.log(`Character count: ${ENTRY_LINE.length}`);