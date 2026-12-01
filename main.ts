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

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CODE_POINTS = 159;

// The review itself. Kept as one literal so what you read here is
// byte-for-byte what lands in the output file.
const REVIEW =
  "One star. Landlord lives 93 million miles away, the heating is stuck on, the ice caps are melting, and the front desk hasn't answered in 4.5 billion years.";

// ---------------------------------------------------------------------------
// Validation helpers
// ---------------------------------------------------------------------------

/** Throw with a uniform prefix so failures are easy to spot in logs. */
function fail(reason: string): never {
  throw new Error(`entry check failed: ${reason}`);
}

/**
 * Count Unicode code points rather than UTF-16 code units, so an
 * astral character still counts as one character.
 */
function countCharacters(text: string): number {
  return [...text].length;
}

/** The text must be non-empty and within the character limit. */
function checkLength(text: string, label: string): void {
  if (text.length === 0) {
    fail(`${label} is empty`);
  }
  const characterCount = countCharacters(text);
  if (characterCount > MAX_CODE_POINTS) {
    fail(`${label} has ${characterCount} characters, over the ${MAX_CODE_POINTS} limit`);
  }
}

/** The text must carry real content, with no padding around it. */
function checkContent(text: string, label: string): void {
  if (text.trim().length === 0) {
    fail(`${label} is nothing but whitespace`);
  }
  if (text !== text.trim()) {
    fail(`${label} has leading or trailing spaces`);
  }
}

/** Single line means no line breaks of either flavour anywhere. */
function checkSingleLine(text: string, label: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    fail(`${label} contains a line break`);
  }
}

/**
 * Run every rule the artifact spec imposes on the review text.
 * `label` identifies which copy of the text is being checked (the
 * in-memory constant or the bytes read back from disk).
 */
function checkReview(text: string, label: string): void {
  checkLength(text, label);
  checkContent(text, label);
  checkSingleLine(text, label);
}

// ---------------------------------------------------------------------------
// Write, then verify
// ---------------------------------------------------------------------------

// Validate the source text before touching the filesystem.
checkReview(REVIEW, "review constant");

// Write it out, exactly as-is: no newline appended.
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, REVIEW, "utf8");

// Read it back and compare at the byte level.
const writtenBytes = readFileSync(OUTPUT_PATH);
const expectedBytes = Buffer.from(REVIEW, "utf8");
if (!writtenBytes.equals(expectedBytes)) {
  fail("file contents differ from the review constant");
}

// Re-run the rule checks on the decoded text so a corrupted write
// can't slip by, and confirm the decoded text re-encodes to exactly
// the bytes on disk (guards against lossy UTF-8 decoding).
const decodedText = writtenBytes.toString("utf8");
checkReview(decodedText, "written file");
if (!Buffer.from(decodedText, "utf8").equals(writtenBytes)) {
  fail("written file does not round-trip through UTF-8 decoding");
}

console.log(
  `Wrote ${OUTPUT_PATH}: ${countCharacters(REVIEW)} chars, ${expectedBytes.byteLength} bytes`,
);
