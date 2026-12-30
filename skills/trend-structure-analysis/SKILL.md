---
name: trend-structure-analysis
description: "Classifies a market as uptrend, downtrend or range with a written swing-point rule (higher highs and higher lows), tracks market structure breaks, lines up two timeframes, and uses a moving average only as a filter. Use when someone asks \"is this an uptrend\", \"how to identify a trend\", \"higher highs and higher lows\", \"market structure break\", \"trend or range\", \"which timeframe decides the trend\", or argues with themselves about whether the trend has changed."
license: MIT
---

# How to Identify a Trend with Market Structure

Trend is easy to see on an old chart and hard to name on the right edge of a live one. The fix is a written rule that labels swings the same way every time. This skill helps a learner define swings, classify the market from them, and notice when that label changes, so that "the trend" is something they measure rather than feel. The agent labels and explains. It does not forecast how long a trend lasts.

## Define a swing first

Without a definition, two people mark different swing points on the same chart, and the same person marks different ones on different days. Pick one rule and write it in the plan.

- **N-bar swing.** A swing high is a bar whose high is higher than the highs of the N bars on each side. Swing lows are the mirror. With N = 2 the swings are small and frequent; larger N gives fewer, bigger swings. A swing is only confirmed N bars after it forms, which is a real delay to note.
- **Percent or ATR reversal.** A new swing starts only after price moves against the last one by a set percent or a set multiple of ATR. This ignores small wiggles.
- **Close-based.** Use closing prices instead of highs and lows to reduce the effect of single spikes.

Whatever rule the user picks, the agent applies it exactly and shows the swings it found.

## Classify from the swings

| Label | Swing pattern |
| --- | --- |
| Uptrend | Each swing high above the last, and each swing low above the last |
| Downtrend | Each swing high below the last, and each swing low below the last |
| Range | Highs and lows roughly level, or mixed with no sequence |
| Transition | One side has changed (for example a lower high in an uptrend) but not the other |

The transition label matters. Many losses come from treating a market in transition as if it were still in its old trend, or calling a new trend after one swing.

## Structure breaks

Write down what changes the label. Common definitions:

- In an uptrend, a close below the most recent confirmed swing low ends the uptrend label.
- In a downtrend, a close above the most recent confirmed swing high ends it.
- A range ends when price closes beyond the range edge and the next swing forms outside it.

A break means the old label no longer fits. It does not mean the opposite trend has started. Usually the next label is range or transition until new swings confirm something.

## Two timeframes, two jobs

Use the higher timeframe for direction and the lower one for timing. For example, daily for the trend label and hourly for entries.

- When both agree, the user's plan may allow trades in that direction.
- When they disagree, the lower timeframe is usually a pullback within the higher trend, or the start of a change. The plan should say which trades, if any, are allowed then.
- Pick a fixed pair of timeframes and do not shop for one that agrees with the trade the user already wants. If they flip through timeframes until one shows what they hoped, point it out.

A ratio of roughly four to six between the two timeframes (for example daily and 4-hour, or hourly and 15-minute) is a common habit. It is a convention for readability, not a tested rule.

## Moving averages as a filter

A moving average is a lagging summary of past prices. It is useful as a simple, testable filter, not as a trigger.

- Slope: is the average higher or lower than it was K bars ago?
- Position: is price above or below it?
- A filter such as "longs only when the close is above the 50-period simple average and the average is rising over 10 bars" is exact and can be tested. The periods are examples; the user should test their own.
- In a range, price crosses the average back and forth and the filter flips often. That is a sign of a range, not a failure of the average.

## Traps

- **Calling the top.** Shorting an uptrend because it "has gone too far" is a bet against the label the user's own rule gives. If they want to do that, it is a separate setup and needs its own rules and tests.
- **Drawing trendlines to fit.** A line through two points can be drawn on any chart. If the user uses trendlines, they need a rule for which points the line connects.
- **Changing N after the fact.** If the swing rule is changed whenever the label is inconvenient, it is not a rule.
- **Ignoring the confirmation delay.** Swing rules confirm late. Backtests must use the swing as it was known at each bar, not as it looks with the full chart visible.

## Output format

When the user asks for a reading, give it in this shape, using their swing rule:

```text
Timeframe: Daily. Swing rule: 3-bar swings on highs and lows.
Last swings: H 118.4 (15 bars ago), L 111.2 (10), H 120.1 (6), L 114.0 (3, confirmed today).
Label: Uptrend. Higher high 120.1 > 118.4; higher low 114.0 > 111.2.
Label changes if: a daily close below 114.0.
Lower timeframe (1h): Transition, lower high formed since 120.1.
```

Finish by noting that the label describes the past swings only. It is an input to the user's plan, not a call on what price does next.
