---
name: candlestick-chart-reading
description: "Teaches how to read candlestick charts from the raw data up: open, high, low, close, bodies, wicks, gaps, timeframe and chart settings, then how to describe price action in plain words before naming patterns, and how to test a pattern. Use when someone asks \"how to read candlestick charts\", \"what does a long wick mean\", \"is this a hammer candle\", \"which timeframe should I use\", \"Heikin Ashi vs normal candles\", or shares a chart and asks what it shows."
license: MIT
---

# How to Read Candlestick Charts

A candle is a summary of four prices over a period of time: open, high, low and close. Everything a candlestick chart shows comes from those four numbers. This skill teaches a learner to read what the candles say about the fight between buyers and sellers, in context, before reaching for pattern names. The agent describes and teaches. It does not forecast the next move or advise a trade.

## What one candle contains

- **Body.** From open to close. Usually filled or red when the close is below the open, hollow or green when above. Colours are a setting and can be changed, so confirm the user's scheme first.
- **Upper wick.** From the top of the body to the high. Price went there during the period and did not stay.
- **Lower wick.** From the bottom of the body to the low.
- **Range.** High minus low. Compare it to recent candles, not to a fixed number.
- **Close location.** Where the close sits within the range. A close in the top quarter of a wide range is different from a close in the middle.

What a candle does not show: the order in which the high and low happened, how much traded at each price, or what happened inside the period. A 1-hour candle with a long lower wick could be a sharp drop and recovery, or a slow slide and a late jump. Drop to a lower timeframe to see the path if it matters.

## Settings to confirm before reading anything

Two people can look at "the same chart" and see different candles.

- **Timeframe.** The same week looks calm on a daily chart and wild on a 5-minute chart.
- **Session and time zone.** Daily candles for markets that trade around the clock depend on when the platform starts the day. A different start time gives different daily highs, lows and closes.
- **Extended hours.** For stocks, including pre-market and after-hours trading changes highs, lows and gaps.
- **Price type.** Many currency and CFD charts plot bid prices. Ask what the user's platform plots.
- **Adjusted data.** Stock charts may be adjusted for splits and dividends. Old prices on an adjusted chart are not the prices that traded then.
- **Heikin Ashi and similar.** These candles are averages, not real prices. They smooth trends but hide the true open and close. Never use them to judge fills, stops or backtest entries.

## Reading a sequence

Single candles carry little information on their own. Read groups of them against their surroundings.

1. **Where is price?** Near a level that has mattered before, in the middle of a range, or far from any reference? Mark the context first (see support-resistance-mapping and trend-structure-analysis).
2. **How are the ranges changing?** Candles getting wider show expanding activity. Candles shrinking into a tight cluster show the market pausing. Neither tells the direction on its own.
3. **Where are the closes?** A run of closes near the highs shows buyers holding the gains into each period's end. Closes drifting to the middle show that grip loosening.
4. **What do the wicks say at levels?** Repeated long wicks rejecting the same area suggest orders sitting there. One wick is not a pattern.
5. **Is there a gap?** A gap between one close and the next open means news or orders arrived while the market was closed or thin. Note whether later candles fill it or leave it.

## Describe, then label

Ask the learner to describe a chart in plain words before naming any pattern. A good description has context, action and result:

```text
Price fell for six days into the area where it bounced twice last month.
Today's candle went lower first, then closed near its high, with a lower wick about twice the body.
The range was the widest in two weeks.
```

That description is more useful than "hammer at support" because it holds the facts. The learner can then test whether that kind of event has been followed by anything consistent on their market and timeframe.

## Pattern names, honestly

Named patterns (hammer, engulfing, doji, inside bar and many more) are labels for shapes. Their definitions vary between books and platforms, and a shape that matches a name is not a signal by itself. If the user wants to use a pattern:

- Write an exact rule for it. For example, "lower wick at least twice the body, close in the top third of the range, low below the prior three lows".
- Test it on their own market and timeframe with the backtest-design or manual-backtest-replay skill.
- Compare it to a baseline, such as entering on any candle at the same kind of level. If the pattern adds nothing over the baseline, the level was doing the work.

Do not tell a user that a pattern "means" a reversal or continuation. Say what it shows happened, and that what follows is uncertain.

## Practice drills

- **Cover the right side.** Hide the latest candles, describe what you see, then reveal one candle at a time and write what changed. Keep the notes.
- **Same chart, three timeframes.** Describe one day on the daily, hourly and 15-minute charts. Notice which details each one hides.
- **Ten-candle sketch.** Without looking, sketch the last ten candles of a chart you just studied. It trains attention to range and close.

## Checking a reading

When the user shares a reading, check it against the data: are the stated highs, lows and closes right, is the timeframe what they think, and does the description separate what happened from what they expect next? Correct facts plainly. Leave expectations as the user's own, and remind them that no reading of past candles makes the next one known.
