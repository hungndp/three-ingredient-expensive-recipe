// SPDX-License-Identifier: MIT
// Three-ingredient recipe that tastes expensive, in one line.
// Leeks, cream and Parmesan: the trick is patience — leeks melted slowly
// in cream until silky, then Parmesan grilled golden on top. Quantities
// and times are the receipt; Mark scraping the dish clean is the verdict.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "Leeks, cream, Parmesan: slice 3 leeks, melt in 200ml cream 18 min, grill 50g Parmesan 3 min — silky golden gratin; ";
const PAYOFF = "Mark scrapes the dish clean.";
const line = SETUP + PAYOFF;

function gateCheck(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 160 || text.trim().length === 0) {
    throw new Error(`gate check failed: ${count} characters (gate is 1-160)`);
  }
  return count;
}

const charCount = gateCheck(line);

function writeAndVerify(text: string): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, text + "\n", "utf8");
  if (readFileSync(outputPath, "utf8") !== text + "\n") {
    throw new Error("read-back verification failed");
  }
  return outputPath;
}

const outputPath = writeAndVerify(line);
console.log(`wrote ${charCount} characters to ${outputPath}`);
