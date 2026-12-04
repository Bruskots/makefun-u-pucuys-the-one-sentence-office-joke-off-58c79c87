// One-Sentence Office Joke-Off entry.
//
// The program writes a single original one-line joke about office life
// to /output/entry.txt. The joke must be exactly one sentence and under
// 200 characters, so the program checks both limits before it writes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const JOKE =
  "When the office plants died, management taped a poster of a fern to the wall and called it our new wellness initiative.";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function isOneSentence(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  // Exactly one sentence: a single terminal full stop, no other
  // sentence-ending punctuation anywhere in the line.
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  return terminators.length === 1 && trimmed.endsWith(".");
}

function main(): void {
  const joke = JOKE.trim();

  if (joke.length === 0 || joke.length >= 200) {
    throw new Error(`Joke must be 1-199 characters, got ${joke.length}.`);
  }
  if (!isOneSentence(joke)) {
    throw new Error("Joke must be exactly one sentence.");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // Write the joke with no trailing newline, so the file holds exactly
  // the one sentence the judge reads — nothing extra to count.
  writeFileSync(OUTPUT_PATH, joke, "utf8");
  console.log(`Wrote ${joke.length}-character joke to ${OUTPUT_PATH}`);
}

main();
