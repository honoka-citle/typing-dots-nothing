import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Typing dots, then nothing: the one-liner.
// The dots promised a novel; the silence chose the ending.
// Under 140 characters.
const line =
  "Those three dots were me writing you a novel, deleting the honest ending, and choosing mystery instead.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
