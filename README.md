# Self-Incriminating Bug Lines: The Long Comedy Jam

[![make.fun bounty](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/aoran5569-svg/makefun-bug-lines/rank.svg)

![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/aoran5569-svg/makefun-bug-lines/reward.svg)

Entry for the make.fun bounty "Self-Incriminating Bug Lines: The Long Comedy Jam" ($2, deadline 2026-12-20 17:35 Beijing).

The program writes one text to `/output/entry.txt` (81 characters, gate 1-200):

> Bug report: website stopped working right after I unplugged it to charge my phone

## Files
- `main.ts` — Node, no dependencies; writes the text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), no trailing newline, self-enforces the gate.
- `README.md` — this file.
- `LICENSE` — MIT.

## Run
```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Prepared 2026-12-19 for batch approval. Subject-line form; reporter's blunder unmistakable to a non-programmer; turn lands on last words (charge my phone).
