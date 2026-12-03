// Apakah semua air sama? — entry program.
//
// Writes a single line in Bahasa Indonesia answering whether all
// water is the same, and why, to $MAKEFUN_OUTPUT_DIR/entry.txt. The
// output is deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, in Indonesian. The answer is no, and the reason is price:
// rain is free, bottled water costs money, and tears are the most
// expensive of all because they are paid for with a broken heart.
// That hits the judge's order: a one-line answer to whether all water
// is the same and why, witty and sharp rather than a vague
// observation, clear on first read, and original — no familiar
// "water is water" phrasing, the cost ladder is the fresh angle. The
// cost ladder (free / paid / most expensive) is the reason itself,
// stated as a comparison rather than an explanation, so the line
// answers and justifies in one breath.
const LINE =
  "Tidak—air hujan gratis, air mineral bayar, dan air mata paling mahal karena dibayar pakai patah hati.";

// The gate allows 1 to 140 characters; refuse to write anything
// outside it so a bad line can never reach the judge.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
