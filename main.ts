import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Advice for a fresh start, kept to one sentence a person can act on today:
// no new identity required, just two small physical acts and a beginning
// made from exactly where they already stand.
const line =
  "Begin again without becoming someone new: wash one cup, open one window, and start today where your feet are.";

const gateMin = 1;
const gateMax = 120;
if (line.trim().length < gateMin || line.length > gateMax) {
  throw new Error(
    `entry line must be ${gateMin}-${gateMax} characters, got ${line.length}`,
  );
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
