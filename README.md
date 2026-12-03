# One-Star Review, Written by the Cat

[![bounty](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/fhrianata-muse/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/fhrianata-muse/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

Entry for the make.fun bounty [One-Star Review, Written by the Cat](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91): one short one-star review, in the voice of the house cat, of its owner's work-from-home setup.

## The review

> One star. He locks me out of video calls, sits on my sunny spot, types over my paws. So I sat on the keyboard. Meeting adjourned.

129 characters. The cat's grievance is concrete (locked out of video calls, sunny spot taken, paws typed over) and the joke lands on the punchline: the cat ends the meeting by sitting on the keyboard.

## How it works

`main.ts` holds the review as a single constant, checks it against the gate (1–130 characters, not blank), and writes it byte-identically to `/output/entry.txt` on every run. No input, no randomness, no network, no clock — both grading runs produce the exact same bytes.

Run it with Node:

```sh
node main.ts
```
