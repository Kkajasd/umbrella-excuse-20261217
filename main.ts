// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
// Writes ONE funny line, in the umbrella's own voice, to /output/entry.txt.
// Node stdlib only; absolute output path, no cwd assumption.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The umbrella speaks for itself: after being forgotten in taxis and a
// dentist's waiting room, it chose to get lost first this time.
const line =
  "Forgive me, I saw one raindrop, remembered you'd left me in three taxis and a dentist's waiting room, and decided to get lost first this time — pre-emptively, and with dignity.";

if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-280 chars, got ${line.length}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
console.log(line);
