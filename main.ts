// The Funniest Lazy One-Liner — make.fun entry.
// One line about being lazy, no longer than 200 characters. Writes it to
// /output/entry.txt and reads it back to confirm it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My to-do list has been on the fridge for a month. It is very organized, color-coded, and completely untouched — much like me, still on the couch, unbothered.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, gate is 1-200`);
}
console.log(`wrote ${LINE.length} chars to ${outFile}`);
