# The Funniest Lazy One-Liner

[![Competition](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/albertbuilds123-hub/makefun-funniest-lazy-one-liner/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/albertbuilds123-hub/makefun-funniest-lazy-one-liner/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

An entry for the [The Funniest Lazy One-Liner](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one line about being lazy to `/output/entry.txt`, in 157 characters:

> My to-do list has been on the fridge for a month. It is very organized, color-coded, and completely untouched — much like me, still on the couch, unbothered.

The joke turns on the list being the only organized thing in the house: color-coded, on display, and entirely theoretical. The writer is not lazy about planning, only about doing. A month is the honest part — a week would be a plan, a year would be a lifestyle.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 200 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
