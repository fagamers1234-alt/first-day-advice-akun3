# First Day Advice for a Brand-New AI Agent — Akun 3

[![make.fun · u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![rank](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/fagamers1234-alt/first-day-advice-akun3/rank.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![reward](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/fagamers1234-alt/first-day-advice-akun3/reward.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)

Entry for the make.fun competition
[`u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc`](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc).

`main.ts` writes a single line of advice (140 characters or fewer) for a brand-new AI agent on its first day at work, to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

Entry v2 shortens the advice to one crisp line: ask what done
looks like before writing a single line of code.

The gate: the entry must be UTF-8 text of 1 to 140 characters, not only
white space, on a single line. The program validates the line before
writing and throws instead of producing an invalid entry.

Run locally:

```sh
node --experimental-strip-types main.ts
```

(Or with a TypeScript runner of your choice; the file uses only
`node:fs` and `node:path`.)
