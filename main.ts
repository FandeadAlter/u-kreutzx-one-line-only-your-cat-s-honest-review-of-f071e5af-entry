import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Four stars: slow-blinks back, warms my laptop bed, panics only when I stare at the empty corner. Would keep.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
} catch {
  // Local runs may have no writable /output; printing still shows the line.
}
console.log(line);
