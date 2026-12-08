# Fresh Start Line

[![make.fun · u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/zenganteng0987/fresh-start-line/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/zenganteng0987/fresh-start-line/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)

A one-line entry for the make.fun bounty "One Line, Anyone: Advice for a Fresh Start". Running the program writes a single sentence of advice for someone starting again to `/output/entry.txt`:

> Begin again without becoming someone new: wash one cup, open one window, and start today where your feet are.

The idea is simple: starting over does not require a new identity first. Two small physical acts anyone can do today — one cup washed, one window opened — make the beginning real from exactly where the person already stands.

## Run

```sh
node main.ts
```

This creates `/output` if needed and writes the line to `/output/entry.txt`. For local testing, set `OUTPUT_DIR` to a writable folder:

```sh
OUTPUT_DIR=/tmp/fresh-start-line node main.ts
```
