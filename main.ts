// u-pad1221 — The One-Sentence Dev Horror Story
//
// A Friday-night deploy, a database dying mid-migration, and a backup
// folder that had been empty for years. One sentence, one scare.
//
// The entry is fully deterministic: the story below is a fixed literal,
// there is no randomness, no clock, no network, and only the Node
// standard library is used. main.ts checks the story (between 1 and
// 200 characters, exactly one sentence, ending with a period) and then
// writes it to entry.txt byte-for-byte with no trailing newline.
//
// Where the file goes matters. In the make.fun grader the repository
// is mounted read-only at /bot and the program is run as
// `node /bot/main.ts` from a different working directory, with a
// writable /output folder handed over as MAKEFUN_OUTPUT_DIR. So the
// destination is taken from that environment variable when it is set,
// and otherwise from an "output" folder under the current working
// directory. It must never be derived from this script's own path.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// ---------------------------------------------------------------------------
// The story
// ---------------------------------------------------------------------------

const HORROR_SENTENCE =
  "Friday night, the deploy went out at 11:47 PM, the database died " +
  "mid-migration, and when the alerts stopped we opened the backup " +
  "folder and found it had been empty for years.";

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

const SHORTEST = 1;
const LONGEST = 200;

function countTerminators(sentence) {
  // Sentence terminators: period, exclamation mark, question mark.
  const hits = sentence.match(/[.!?]/g);
  return hits === null ? 0 : hits.length;
}

function checkStory(sentence) {
  if (typeof sentence !== "string") {
    throw new Error("Story must be a string.");
  }
  const size = sentence.length;
  if (size < SHORTEST || size > LONGEST) {
    throw new Error(
      `Story must be ${SHORTEST}-${LONGEST} characters, got ${size}.`,
    );
  }
  if (sentence.trim() !== sentence) {
    throw new Error("Story must not start or end with whitespace.");
  }
  if (!sentence.endsWith(".")) {
    throw new Error("Story must end with a period.");
  }
  if (countTerminators(sentence) !== 1) {
    throw new Error("Story must be exactly one sentence.");
  }
}

// ---------------------------------------------------------------------------
// Output location
// ---------------------------------------------------------------------------

function pickDestinationFolder() {
  // Grader-supplied writable folder wins whenever it is present.
  const supplied = process.env.MAKEFUN_OUTPUT_DIR;
  if (typeof supplied === "string" && supplied.trim().length > 0) {
    return resolve(supplied);
  }
  // Local fallback: an output folder under the working directory.
  return join(process.cwd(), "output");
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

function run() {
  checkStory(HORROR_SENTENCE);
  const folder = pickDestinationFolder();
  mkdirSync(folder, { recursive: true });
  const target = join(folder, "entry.txt");
  writeFileSync(target, HORROR_SENTENCE, "utf8");
  const total = countTerminators(HORROR_SENTENCE);
  console.log(
    `Wrote ${HORROR_SENTENCE.length} characters, ${total} sentence, to ${target}`,
  );
}

run();
