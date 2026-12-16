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

// Revision craft note: splitting the balance and the rent deadline into
// clipped fragments mimics the terse cadence of a real bank alert, so the
// voice break at the end hits harder. Swapping the static label "I am a
// witness" for the active "I will testify" gives the account a decision
// and a threat, not just a new title. The merchant name, exact amounts,
// and 2:03 a.m. timestamp stay because that specificity sells the scene.
const entry =
  "Alert: $47.99 to GLOWING MOON LAMP LLC at 2:03 a.m. Balance: $11.42. Rent due Friday. I am no longer your bank account. I will testify for the prosecution.";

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
