// Your Cat's Name and Why It's Called That. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Dave, because the shelter swore he was a boy; two years later the vet said otherwise, so now she is Dave, short for Davina, and answers to neither of them.";

// The gate: UTF-8 text of 1 to 280 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 280 || line.trim() === "") {
  throw new Error(`entry must be 1-280 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
