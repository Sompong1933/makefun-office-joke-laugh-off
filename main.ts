// make.fun bounty: One-Line Office Joke Laugh-Off
// Writes a single-line office joke (under 200 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Someone's lunchbox has lived in the office fridge since March, and HR now counts it as staff because it has more seniority than the interns.";

// The sealed scorer only accepts 1–200 characters of non-whitespace text
// on a single line; anything longer, blank, or multi-line is invalid.
if (
  LINE.trim().length === 0 ||
  LINE.length > 200 ||
  LINE.includes("\n")
) {
  throw new Error(
    `Line must be 1-200 characters on a single line, got ${LINE.length}: ${JSON.stringify(LINE)}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to /output/entry.txt`);
console.log(LINE);
