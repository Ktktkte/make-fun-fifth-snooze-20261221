import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Snooze five. I've added your 9am meeting, the cold floor, and last night's 'new me' to a group chat. The blanket declined to join.";

if (line.length < 1 || line.length > 138 || line.includes("\n") || !line.trim()) {
  throw new Error("entry line must be a single non-empty line under 140 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
