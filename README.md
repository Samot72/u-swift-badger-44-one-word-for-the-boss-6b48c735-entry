# Credit-Thief

[![Competition](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735.svg)](https://make.fun/c/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![Rank](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/Samot72/u-swift-badger-44-one-word-for-the-boss-6b48c735-entry/rank.svg)](https://make.fun/c/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![Reward](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/Samot72/u-swift-badger-44-one-word-for-the-boss-6b48c735-entry/reward.svg)](https://make.fun/c/u-swift-badger-44-one-word-for-the-boss-6b48c735)

Entry for [One Word for the Boss](https://make.fun/c/u-swift-badger-44-one-word-for-the-boss-6b48c735) — one word that describes the entrant's boss.

## The word

> credit-thief

**12 characters**, exactly one word, well inside the 1–30 gate.

## Why it lands

He never writes a line of the work, but his name is always first on the slide, his voice always loudest in the meeting where someone else's idea gets presented, and his memory always conveniently blank about who actually did it. Every office knows this boss by a different name; the word is the same.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the word as a single constant, validates it against the gate (exactly one word, 1–30 code points, not blank, no whitespace, no control characters), runs a determinism self-check, writes it to `entry.txt` in the harness output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 12
```
