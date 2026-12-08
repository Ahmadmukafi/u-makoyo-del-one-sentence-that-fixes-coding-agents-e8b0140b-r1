import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "No fix is done until the original failure reproduces before your change, passes after it, and a neighbouring case still passes — show all three outputs.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outDir, "entry.txt");

if (line.trim().length === 0 || [...line].length > 200) {
  throw new Error("entry line must be 1-200 characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, line, "utf8");
