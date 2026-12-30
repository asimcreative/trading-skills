---
name: trade-statistics-calculator
description: "Calculates trading statistics from a journal or backtest trade list: R multiples, win rate, average win and loss, expectancy with a margin of error, profit factor, max drawdown in R and losing streaks, overall and per setup, with a small read-only script and the formulas. Use when someone asks \"what is my expectancy\", \"calculate my win rate\", \"profit factor from my trades\", \"how to calculate R multiple\", \"analyse my trade journal CSV\", or \"is my trading edge real or luck\"."
license: MIT
---

# Trade Statistics Calculator: Win Rate, Expectancy and Profit Factor

This skill turns a list of closed trades into the handful of numbers that describe them, with an honest margin of error. It works on the CSV from trade-journal-setup, on a backtest trade list, or on numbers typed into the chat. The included script [stats.mjs](stats.mjs) only reads the file; it never edits it.

## What R is and why it comes first

R is the result of a trade divided by the money planned to be risked on it. A trade that risked 40 and made 100 is +2.5R. A trade stopped out as planned is about -1R, a little more after fees.

R makes trades of different sizes and markets comparable, and it keeps the statistics valid when the account grows or shrinks. Compute everything in R, then convert to money at the end if the user wants.

```text
risk_money = |entry - stop| x size x point_value      (planned stop, not a moved one)
result     = (exit - entry) x direction x size x point_value - fees
R          = result / risk_money                       (direction: +1 long, -1 short)
```

## Run the script

Needs Node.js. Ask the user for the file, or for permission to read the path they give.

```bash
node stats.mjs journal.csv
node stats.mjs journal.csv --by setup
node stats.mjs journal.csv --by mistake_tag --account live
node stats.mjs replay-log.csv --skipped
```

- It uses the `r_multiple` column if filled, otherwise computes R from the price columns.
- Rows with `exit_reason` set to `skipped`, or with a `taken` column set to `no` (as in a replay log), are signals that were not traded and are left out. Open trades with no exit are left out too. It reports how many rows it could not use.
- `--skipped` does the reverse: it counts only the signals that were not traded, so the user can see what the skip decisions cost or saved. This needs a result filled in for each skipped signal.
- `--by` groups by any column, such as setup, followed_plan, mistake_tag or instrument.
- `--account` keeps one account only, so demo and live are never mixed. If the file holds more than one account and `--account` is not given, the script prints a warning; rerun with it before reading the numbers.

If Node.js is not available, do the same arithmetic in a spreadsheet with the formulas below.

## The numbers and how to read them

| Number | Formula | Reading |
| --- | --- | --- |
| Win rate | wins / trades | Means little alone |
| Average win, average loss | mean R of winners, of losers | The ratio of the two, with win rate, makes expectancy |
| Expectancy | mean R over all trades | Average result per unit of risk; the main figure |
| Rough range | expectancy +/- 2 x sd / sqrt(n) | Where the true value plausibly sits; if it includes 0, an edge is not shown |
| Profit factor | sum of winning R / sum of losing R (as positive) | Above 1 means more won than lost; unstable with few losses |
| Max drawdown | largest fall in cumulative R from a peak | One path only; reshuffling (backtest-results-review) gives a range |
| Longest losing run | most losses in a row | Compare with what the user's risk limits allow |

Breakeven trades (R exactly 0) count in the trade total but as neither win nor loss, so win rate and loss rate need not add to 100%. Expectancy can also be written as `win_rate x avg_win + (1 - win_rate) x avg_loss`, with avg_loss negative. This shows the trade-off: a lower win rate needs larger wins. The two forms agree only when there are no breakeven trades; with breakevens, use the mean of all R values.

Worked example with hypothetical numbers: 50 trades, 20 wins averaging +1.8R, 30 losses averaging -1.0R. Expectancy = 0.4 x 1.8 + 0.6 x (-1.0) = 0.72 - 0.60 = 0.12R per trade. If the standard deviation of R is 1.4, SE = 1.4 / sqrt(50) = 0.20, and the rough range is -0.28R to +0.52R. Fifty trades cannot tell this apart from zero.

## Comparisons that help

- **By setup.** Which setups carry the results and which drag. Small groups will have wide ranges; say so.
- **Followed plan yes versus no.** The difference in expectancy is a measure of what rule breaks cost. This is often the most useful single comparison in a learner's journal.
- **By mistake tag.** Total R lost per mistake type ranks which habit to work on first.
- **Demo versus live.** If live is much worse with the same rules, execution and emotion are the likely cause.
- **First half versus second half.** A rough check for change over time.

## Mistakes in the numbers themselves

- **R from a moved stop.** If the stop was moved, R must still use the original planned risk. Otherwise trades that were managed badly look small.
- **Fees left out.** Small per trade, large over hundreds.
- **Mixed accounts or currencies.** Separate them, or convert before combining.
- **Duplicates from imports.** Check for repeated ids or identical rows.
- **Partial exits.** A trade closed in parts needs one row with a size-weighted exit price, or one row per part with the risk split between them. Pick one way and keep it.
- **Win rate quoted with no sample size.** Always report n with every figure.

## Reporting back

Give the overall table, then the most useful comparison, then a plain sentence on uncertainty. For example: "Expectancy is 0.12R over 50 trades, but the range includes zero, so the journal does not yet show an edge. Rule-following trades averaged 0.31R; rule breaks averaged -0.62R." Do not extrapolate into future profits or monthly income. The numbers describe past trades only.
