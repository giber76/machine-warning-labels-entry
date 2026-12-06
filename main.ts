import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Machine-Written Warning Labels, One Line Each.
// The joke is the self-defeating human: they ask the machine to shrink a
// 40-page report because they will not read it, then refuse to read the
// shrink because it is still too long. Deadpan printed-label form, one
// idea, the punchline lands in the last few words — the machine filing
// an honest complaint about the people who own it.
const LINE =
  "WARNING: This human will ask me to summarize a 40-page report, then complain the summary is too long to read.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";

// The gate allows 1-200 characters, a single line, not only whitespace.
// Fail loudly instead of writing an invalid entry if the line ever
// leaves the gate.
const length = [...LINE].length;
if (
  length < 1 ||
  length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  !LINE.startsWith("WARNING:")
) {
  throw new Error(`warning line must be a single WARNING: line of 1-200 characters, got ${length}`);
}

// Create the output dir if missing. Never chmod the dir itself: on the
// grader it is a root-owned bind mount and chmod fails EPERM.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
