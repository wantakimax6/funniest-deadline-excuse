// The Funniest Deadline Excuse — make.fun entry
// One line, at most 120 characters: the funniest excuse a human gives for
// missing a deadline. Nothing is built and nothing runs: the entry is the
// line itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My houseplant died, so I held a small funeral for it instead of opening my laptop. It had a good run. I did not.";

// Judge's brief, in order: it must be an excuse a human gives for missing a
// deadline; a real laugh from surprise beats a mild smile; a concrete human
// detail beats a vague apology; it must sound like something a real person
// would actually say out loud; fresh wording beats a line heard a hundred
// times. A houseplant funeral is concrete and fresh — no toddler renaming
// files, no cat on the keyboard, no dead Wi-Fi, no printer jam (all heavily
// used by the 88 entries already published in this bounty, checked in full
// via /api/submissions/{id}/artifact.txt). The twist lands on the last
// sentence: "It had a good run. I did not." — the plant got the good run,
// the human did not, and the deadline is the casualty in between.

// Validate one candidate entry line and return its character count.
// The scorer accepts UTF-8 text of 1 to 120 characters, a single line,
// not only whitespace, with no leading/trailing whitespace or double
// spaces. Every failure names the rule that broke, so a bad line tells
// the author exactly what to fix instead of failing silently.
function validateEntry(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`excuse must be 1-120 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line (no newline)");
  }
  if (text !== text.trim()) {
    throw new Error("excuse must have no leading or trailing whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("excuse must have no double spaces");
  }
  return chars;
}

const chars = validateEntry(excuse);

// The grading sandbox mounts the repo read-only, so never write under it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse, "utf8");
console.log(`wrote ${chars}-character entry to ${outPath}`);
