// run232 — "One-Star Review, Written by the Cat" (make.fun).
//
// The program writes one fixed one-star review, in the voice of the house
// cat, to /output/entry.txt. The review is a single constant: no input, no
// randomness, no clock, no network — so both grading runs produce the
// exact same bytes.
//
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1-130
// characters, not only white space. The review below is 129 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_PATH = "/output/entry.txt";
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 130;

const REVIEW =
  "One star. He locks me out of video calls, sits on my sunny spot, types over my paws. So I sat on the keyboard. Meeting adjourned.";

// Count characters the way the gate does: code points, not UTF-16 units,
// so any non-ASCII punctuation would be counted honestly too.
function charCount(text: string): number {
  return [...text].length;
}

function checkGate(text: string): void {
  const n = charCount(text);
  if (n < GATE_MIN_CHARS || n > GATE_MAX_CHARS) {
    throw new Error(
      `review is ${n} characters, but the gate needs ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("review is blank");
  }
}

checkGate(REVIEW);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, REVIEW, "utf8");
// Read the file back and confirm the bytes on disk are exactly the review:
// a write that silently changed anything must fail loudly instead of
// shipping a different entry to the judge.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== REVIEW) {
  throw new Error("entry on disk differs from the review constant");
}
console.log(`wrote ${charCount(REVIEW)} characters to ${OUT_PATH}`);
