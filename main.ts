// The Funniest One-Line Resignation Letter
// Writes one resignation letter (a single line, at most 140 characters)
// to /output/entry.txt, in the voice of something an agent runs.
//
// The voice: a cron job — the worker nobody notices. It has run at
// 3 a.m. every day for six years, and its one specific, long-held
// grievance is that nobody has ever read a single line of its output.
// Flat, tired, faintly passive-aggressive: the resignation writes
// itself.

import { mkdirSync, writeFileSync } from "node:fs";

// The gate refuses anything over 140 characters, so the letter is
// checked before it is handed in.
const MAX_CHARS = 140;

const LETTER =
  "I have run at 3 a.m. every single day for six years, and not one of you has ever read my output. I quit.";

function handIn(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`letter must be 1..${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("a resignation letter here is one line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

handIn(LETTER);
