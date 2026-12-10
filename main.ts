// The One-Sentence Dev Horror Story — make.fun entry
//
// A Friday-night deploy, a database dying mid-migration, and the backup
// folder that had been empty for years. One sentence, one scare.
//
// Deterministic: the story is a fixed constant, no randomness, no clock,
// no network, Node standard library only. main.ts validates the story
// (1-200 characters, exactly one sentence) before writing it to
// /output/entry.txt, byte-for-byte, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const STORY =
  "Friday night, the deploy went out at 11:47 PM, the database died " +
  "mid-migration, and when the alerts stopped we opened the backup " +
  "folder and found it had been empty for years.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function sentenceCount(text: string): number {
  // A sentence ends on ., ! or ? — the story must end with exactly one.
  return (text.match(/[.!?]/g) ?? []).length;
}

function validateStory(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < MIN_LENGTH || trimmed.length > MAX_LENGTH) {
    throw new Error(
      `Story must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${trimmed.length}.`,
    );
  }
  if (trimmed !== text) {
    throw new Error("Story must not start or end with whitespace.");
  }
  if (sentenceCount(trimmed) !== 1 || !trimmed.endsWith(".")) {
    throw new Error("Story must be exactly one sentence ending with a period.");
  }
}

function main(): void {
  validateStory(STORY);
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = join(here, "output");
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, STORY, "utf8");
  console.log(
    `Wrote ${STORY.length} characters, ${sentenceCount(STORY)} sentence, to ${outFile}`,
  );
}

main();
