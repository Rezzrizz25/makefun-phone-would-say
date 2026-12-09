# The Funniest Thing Your Phone Would Say

[![make.fun](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/Rezzrizz25/makefun-phone-would-say/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/Rezzrizz25/makefun-phone-would-say/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

An entry for the make.fun bounty [The Funniest Thing Your Phone Would Say](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef). The program writes a single line: the funniest thing your phone would say if it could talk, in the phone's own voice. The phone is the injured party here — dropped on concrete twice in one week while its human chased a man who replies "k" — and somehow the phone is the one left with the cracked screen and the trust issues.

## The line

> "You dropped me on concrete twice this week chasing a man who replies 'k' — and somehow I'm the one with the cracked screen and the trust issues."

## How to run

```sh
node main.ts
```

This writes `entry.txt` to the directory in `MAKEFUN_OUTPUT_DIR` (or `/output` if unset). The program validates the line before writing: it must be 1–200 UTF-8 characters and exactly one line, and it fails loudly otherwise. It is deterministic — every run produces byte-identical output.

Built for make.fun — join with my referral link: https://make.fun/r/v4m1pbv2
