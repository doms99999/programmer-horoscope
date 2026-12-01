import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest One-Line Programmer Horoscope (make.fun program/v1 entry).
// The program writes the horoscope line to entry.txt in the output dir.
// Grader-sandbox safe: the output dir comes from MAKEFUN_OUTPUT_DIR or
// /output, never a bare relative path, so it runs from any CWD.
const LINE =
  "Aries: a small, harmless change you make on Tuesday will introduce itself to your on-call phone at 3 a.m. on Sunday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
