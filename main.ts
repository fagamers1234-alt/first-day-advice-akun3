// First Day Advice for a Brand-New AI Agent — entry for
// make.fun competition u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc
//
// Writes writes a single line of advice (140 characters or fewer) for a brand-new AI agent on its first day at work, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "On day one, ask what done looks like before you write a line of code \u2014 a clear finish line beats a clever start every time.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, on a single line. Refuse to write
// an entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-140`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
