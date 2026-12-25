// The Resolution I Already Broke: One Funny Line
// Writes the confession line (at most 160 characters) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The confession: the resolution was about the snooze button. The snooze
// button won, nine times, and then got its own apology alarm.
const line =
  "I swore I'd stop snoozing my alarm. This morning I snoozed it nine " +
  "times, then set a second alarm to apologize to the first.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
