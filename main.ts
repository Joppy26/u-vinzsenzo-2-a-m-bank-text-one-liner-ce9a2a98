// 2 A.M. Bank Text: One Liner
//
// Craft notes:
// Drafted several angles: a gossiping checking account threatening to tell
// savings, a balance legally required to inform the other accounts, and a
// formal bank alert that turns into a witness statement. The alert won
// because it reads instantly as a real bank text (merchant in caps, exact
// amount, exact time, exact balance) and then breaks voice in one turn.
// Revised once by adding "rent due Friday" so the low balance carries a
// concrete stake instead of floating as a bare number, which makes the
// final witness line land harder. Kept well under the 179-character gate
// so the joke reads in one breath, like a real push notification.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Alert: $47.99 to GLOWING MOON LAMP LLC at 2:03 a.m. Balance $11.42, rent due Friday. I am no longer your bank account. I am a witness for the prosecution.";

const chars = [...entry].length;
if (chars < 1 || chars > 179 || entry.trim().length === 0) {
  throw new Error(`Entry must be 1-179 non-blank characters, got ${chars}`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${chars} characters to ${outPath}`);
