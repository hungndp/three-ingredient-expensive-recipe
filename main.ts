// Three-ingredient recipe that tastes expensive, in one line.
// Gnocchi, mushrooms and butter; the tricks are patience (gnocchi crisped
// untouched) and butter browned to hazelnut, added last so it glosses
// the pan instead of burning. Quantities and times are the receipt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Gnocchi, mushrooms, butter: sear 200g mushrooms 3 min, crisp 500g gnocchi 4 min untouched, brown 50g butter to hazelnut, toss — golden, nutty gloss.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
