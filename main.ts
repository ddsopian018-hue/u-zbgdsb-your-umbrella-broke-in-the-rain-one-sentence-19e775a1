/* One sentence, 200 characters or fewer: the umbrella's shameless excuse. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Full disclosure: I'm a beach parasol who lied on the application, and that sideways gust at the bus stop just ran the first background check of my life.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
