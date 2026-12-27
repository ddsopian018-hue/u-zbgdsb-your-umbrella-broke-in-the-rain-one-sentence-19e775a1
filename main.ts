/* v2: revenge-counting hinge — secretly tallied neglect, repaid down the neck. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "You left me dripping in the hallway closet for 214 days, so I snapped today and returned every drop at once, straight down your neck.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
