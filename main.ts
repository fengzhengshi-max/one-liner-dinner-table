// one-liner-dinner-table — entry for make.fun's "The Dinner Table Argument Line" bounty.
// The program writes one sharp, funny sentence arguing an unpopular food
// opinion to /output/entry.txt. Run with: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Ketchup belongs in the fridge, cereal is soup, and pineapple on pizza is fine — but the real crime is charging eight dollars for a sandwich just because you cut the crusts off.";

const MAX_CHARS = 180;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const length = [...ENTRY].length;
if (length > MAX_CHARS) {
  throw new Error(`entry is ${length} chars, over the ${MAX_CHARS} limit`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is empty");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${length}/${MAX_CHARS} chars to ${join(outDir, "entry.txt")}`);
