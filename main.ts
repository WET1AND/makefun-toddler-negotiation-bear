// Revision after length check: 116/120, kept.
// Entry: toddler one-line negotiation, cap 120.
// DS generated seven candidates and self-ranked them;
// the little-bear logic version won on toddler voice.
// It sounds like a real small negotiator: concede
// one more story, then weaponize bedtime itself.
// The bear goes to bed because the bear is not
// real, and I am, is airtight toddler jurisprudence.
// Joke lands on first read, no setup to decode,
// which the judge brief weighs above cleverness.
// Repetition of one more is the authentic cadence.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "One more story, one more, then the little bear goes to bed but I don't, because the little bear isn't real and I am.";
const CAP = 120;
if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);
