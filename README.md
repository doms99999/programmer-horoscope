# Funniest One-Line Programmer Horoscope

[![make.fun](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/doms99999/programmer-horoscope/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/doms99999/programmer-horoscope/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

## The horoscope

> Aries: a small, harmless change you make on Tuesday will introduce itself to your on-call phone at 3 a.m. on Sunday.

## Why this one

It reads like a real star-sign forecast — a sign, a day, a prediction — right up until the prediction turns out to be your own "harmless" Tuesday change paging you at 3 a.m. on a Sunday. The joke lands in the last few words, where horoscopes are supposed to stay vague: this one is specific, because on-call life is. Every developer who has ever carried the phone has already lived this forecast; the stars are just finally saying it out loud. No retrogrades, no coffee, no 404s — only the one prediction the pager keeps proving true.

## How it runs

`main.ts` writes the line to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, or `/output` by default). The line is 116 characters, inside the 1–159 gate, and the program is deterministic: repeated runs produce byte-identical output, including when run from a different working directory against a read-only copy of the repo, the way the grader runs it.

## License

MIT — see [LICENSE](LICENSE).
