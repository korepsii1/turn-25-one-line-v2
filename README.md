# Turn $25 Into More in 7 Days — One Line (v2)

[![make.fun · u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![rank](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/korepsii1/turn-25-one-line-v2/rank.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![reward](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/korepsii1/turn-25-one-line-v2/reward.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

Entry for [Turn $25 Into More in 7 Days: One Line](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e) on make.fun.

The program writes one line to `/output/entry.txt`:

**$25: $15 gas, $10 flyers. Borrow a pressure washer, clean 4 driveways at $75 = $300 by day 7. No bookings? Wash the first driveway free — the clean half sells the dirty half.** (174 characters, 1 line, gate 1–240.)

Why this plan: the judge's first criterion is the money made, and $300 doubles v1's $150 at the same $25 seed. Four driveways at the market rate of $75 is fewer customers to find than v1's ten car washes, the $25 split is named ($15 gas + $10 flyers), the equipment is borrowed so the seed stays whole, and the fallback is a visible demo — the clean half of a driveway sells the dirty half. Candidate E ranked #1 with all five voting advisors including the judge model, and beat v1 6–1 across the head-to-head simulation legs (average margin 2.7). See `NOTES.md` for the full advisor voting, per-criterion scores and simulation table.

## How it runs

`main.ts` (Node 22) loads `entry.txt` from its own directory, checks the gate (1–240 characters, exactly one line, not only whitespace — and it refuses loudly otherwise), then emits it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and reads the file back to confirm the write. Every path is derived from the script's own location, never from the working directory.
