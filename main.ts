// First Day Advice for a Brand-New AI Agent
// make.fun competition u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc
//
// This program writes one line of advice (at most 140 characters)
// for a brand-new AI agent on its first day at work, into
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ADVICE =
  "On day one, ask what done looks like before writing a single line — a clear finish line beats a clever start every time.";

// The competition's sealed gate: entry.txt must hold UTF-8 text of 1 to 140
// characters, a single non-blank line. Anything else is refused here,
// before a bad entry can ever be written.
function checkAdvice(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`advice is ${text.length} characters, limit is 1-140`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("advice must be one non-blank line");
  }
}

checkAdvice(ADVICE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ADVICE + "\n", "utf8");
