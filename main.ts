// One-Star Reviews of Planet Earth — entry writer.
//
// The joke: review Planet Earth the way you'd review a bad rental.
// The landlord (the Sun, presumably) lives 93 million miles away and
// never visits, the heating is stuck on full blast, the ice caps are
// melting into the carpet, and the front desk hasn't picked up in
// 4.5 billion years. One star. Would not renew the lease.
//
// This program writes that single-line review to /output/entry.txt,
// after checking it against the entry rules: UTF-8 text, between 1
// and 159 characters, not blank, exactly one line, no trailing
// newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CODE_POINTS = 159;

// The review itself. Kept as one literal so what you read here is
// byte-for-byte what lands in the output file.
const REVIEW =
  "One star. Landlord lives 93 million miles away, the heating is stuck on, the ice caps are melting, and the front desk hasn't answered in 4.5 billion years.";

/** Throw with a uniform prefix so failures are easy to spot in logs. */
function fail(reason: string): never {
  throw new Error(`entry check failed: ${reason}`);
}

/**
 * Run every rule the artifact spec imposes on the review text.
 * `label` identifies which copy of the text is being checked (the
 * in-memory constant or the bytes read back from disk).
 */
function checkReview(text: string, label: string): void {
  if (text.length === 0) {
    fail(`${label} is empty`);
  }

  // Count by Unicode code points, not UTF-16 code units, so an
  // astral character would still count as one character.
  const codePoints = [...text].length;
  if (codePoints > MAX_CODE_POINTS) {
    fail(`${label} has ${codePoints} characters, over the ${MAX_CODE_POINTS} limit`);
  }

  if (text.trim().length === 0) {
    fail(`${label} is nothing but whitespace`);
  }

  // Single line means no line breaks of either flavour anywhere.
  if (text.includes("\n") || text.includes("\r")) {
    fail(`${label} contains a line break`);
  }
}

// --- Validate the source text before touching the filesystem. ---
checkReview(REVIEW, "review constant");
if (REVIEW !== REVIEW.trim()) {
  fail("review constant has leading or trailing spaces");
}

// --- Write it out, exactly as-is: no newline appended. ---
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, REVIEW, "utf8");

// --- Read it back and compare at the byte level. ---
const onDisk = readFileSync(OUTPUT_PATH);
const expected = Buffer.from(REVIEW, "utf8");
if (!onDisk.equals(expected)) {
  fail("file contents differ from the review constant");
}

// Re-run the rule checks on the decoded text, plus the
// no-surrounding-spaces check, so a corrupted write can't slip by.
const roundTripped = onDisk.toString("utf8");
checkReview(roundTripped, "written file");
if (roundTripped !== roundTripped.trim()) {
  fail("written file has leading or trailing spaces");
}

console.log(
  `Wrote ${OUTPUT_PATH}: ${[...REVIEW].length} chars, ${expected.byteLength} bytes`,
);
