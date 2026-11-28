import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Moon finally answers back: four billion years of wishes, howls and
// 2 a.m. promises, and nobody has ever wished the Moon anything in return.
const LINE =
  "Four and a half billion years of your wishes, howls, and 2 a.m. promises — and not one of you has ever wished ME anything. I glow for free and still get ghosted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
