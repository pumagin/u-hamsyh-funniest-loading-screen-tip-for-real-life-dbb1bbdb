import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const tip =
  "Tip: Buy toilet paper before the last square; at 2 a.m. your future self sits there, betrayed, with nobody to text.";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const configured = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = !configured
  ? join(repoRoot, "out")
  : isAbsolute(configured)
    ? configured
    : resolve(repoRoot, configured);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), tip, "utf8");
console.log(tip);
