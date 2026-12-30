---
name: manual-backtest-replay
description: "Runs a manual backtest in bar replay mode for a discretionary setup: random start dates, hidden future bars, a log row for every signal including skipped ones, screenshots, short sessions and a blind second pass that catches hindsight. Use when someone asks \"how to backtest manually\", \"how to use bar replay\", \"chart replay practice\", \"backtest a strategy without coding\", or wants a sample of trades for one setup before risking money."
license: MIT
---

# Manual Backtesting with Bar Replay

Many setups use judgement that is hard to code. Testing them by hand, one bar at a time, gives a sample of decisions made without knowing what comes next, which is the closest a learner can get to live trading without risking money. The danger is that the eye cannot unsee the future. This skill sets up the session so the results reflect the rules, not hindsight.

## Prepare before the first bar

- **Freeze the rules.** Use the setup as written in the trading plan. If the setup is not written precisely, stop and write it first (trading-plan-writer). Changing rules midway splits the sample into two smaller ones.
- **One setup, one instrument group, one timeframe per run.** Mixing them makes the results impossible to read.
- **Choose periods at random.** Pick start dates from different years and conditions, for example by numbering months and drawing numbers. Avoid starting just before a move the user remembers.
- **Check the replay tool.** Confirm it hides future bars, including on indicators and other timeframes. Some tools show higher-timeframe bars that are not complete yet, which leaks the future. Do a test: note a level, step forward, and see if anything earlier changes.
- **Decide fills.** The same fill rules as in backtest-design: next bar open after a close-based signal, stop fills at the open on a gap, worse outcome if stop and target are both inside one bar.
- **Set the costs.** Use the user's real spread and commission, expressed in R (trading-costs-check).

## The log

Every signal gets a row, including the ones the user sees and decides not to take. Skipped signals are where hindsight hides: if the user "would not have taken" every loser, the sample is fiction.

```text
id, date, time, instrument, timeframe, setup, direction, signal_seen, taken, skip_reason,
entry, stop, target, exit, exit_reason, r_multiple, bars_held, confidence_1_to_5,
screenshot_entry, screenshot_exit, notes
```

- `confidence_1_to_5` is filled before stepping forward. It allows a later check of whether confidence predicts outcome.
- `skip_reason` must come from the plan's rules ("news filter", "trend label is range"), not "did not like it".
- For a signal not taken, set `taken` to `no` and still fill `r_multiple` with what the plan's exit rules would have returned. The statistics script leaves these rows out of the main result and can price them on their own.
- Save a screenshot at entry and at exit, named with the id.

The shared columns (id, instrument, timeframe, setup, direction, entry, stop, target, exit, exit_reason, r_multiple, screenshots, notes) use the same names as the trade-journal-setup template, so practice and live trades can be analysed the same way.

## Running a session

1. Load the chart at the start date with bars hidden after it.
2. Step forward one bar at a time on the entry timeframe. No fast-forwarding through bars, because fast-forwarding shows outcomes before decisions.
3. When the setup appears, fill in the row up to `confidence` before the next bar.
4. Manage the trade only with the rules written for exits.
5. After the exit, fill in the rest of the row and move on.
6. Stop after a fixed time, such as 45 to 60 minutes. Attention fades, and tired replay sessions drift into guessing.

Aim for a set number of signals per setup before drawing any conclusion. A sample of 20 trades has a wide margin of error; the trade-statistics-calculator skill shows how wide.

## The blind second pass

To test whether the user can spot the setup without hindsight:

- After a week, have someone else (or a random date picker) choose 20 chart snapshots from the same instrument, some with signals logged and some without.
- The user marks which ones show a valid setup, without stepping forward.
- Compare with the log. Low agreement means the setup definition depends on judgement that is not stable. Tighten the definition before trusting the results.

## Traps

- **Remembered markets.** Big, famous moves are easy to recognise. Skip periods the user remembers well, or note them in the log.
- **Editing rows.** Never edit an old row after seeing more bars. If a row was wrong, add a note and keep the original.
- **Learning while testing.** If the user improves the setup during a run, end the run, write the new version, and start a fresh sample. Do not merge them.
- **Ignoring dull trades.** Small wins and scratches are part of the result. Log them all.
- **Better execution than live.** In replay, the trader never misses a fill, never hesitates and never steps away. Expect live results to be worse, and judge replay results with that in mind.

## After the run

Run the log through trade-statistics-calculator (`node stats.mjs replay-log.csv`), which leaves out rows with `taken` set to `no`. Then price the skipped signals on their own with `node stats.mjs replay-log.csv --skipped`. If the skipped trades did better than the taken ones, the skip rules are hurting. Share the summary with the user, point out the sample size, and remind them that a replay sample is evidence about how they apply the rules, not a forecast of live results. The agent can help keep the log and do the arithmetic; the user does all the chart decisions.
