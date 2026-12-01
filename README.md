# One-Star Reviews of Planet Earth

[![make.fun · u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/tongsang199712-cyber/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b-entry/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/tongsang199712-cyber/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b-entry/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

## About this entry

Every planet gets reviewed eventually, and Earth — reviewed honestly,
as if it were a rental property — does not score well. The landlord
lives 93 million miles away and never shows up, the heating is stuck
on, the ice caps are melting, and the front desk hasn't answered in
4.5 billion years. This entry writes that one-star review, a single
155-character line, to `/output/entry.txt`.

The program is deliberately strict about its own output: before
writing, it checks the review is non-empty, at most 159 characters
(counted by Unicode code point), not blank, and free of line breaks.
After writing, it reads the file back, compares it byte-for-byte with
the intended text, and re-checks the rules plus a no-leading-or-
trailing-spaces condition. Anything off spec throws an error instead
of quietly producing a bad artifact.

## Running it

```sh
node main.ts
```

This creates `/output/` if needed and writes the review to
`/output/entry.txt` with no trailing newline, then prints the
character and byte counts.
