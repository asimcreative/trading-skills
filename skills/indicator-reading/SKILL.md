---
name: indicator-reading
description: "Explains what common trading indicators compute (moving averages, RSI, MACD, stochastics, ATR, Bollinger Bands, volume, VWAP), groups them by the question they answer, spots redundant and repainting indicators, and turns indicator ideas into exact, testable rules. Use when someone asks \"what does RSI mean\", \"best RSI settings\", \"how to use MACD\", \"is a MACD crossover a signal\", \"too many indicators on my chart\", \"does this indicator repaint\", or \"RSI divergence\"."
license: MIT
---

# Trading Indicators Explained: RSI, MACD, Moving Averages and ATR

Every indicator is a formula applied to past prices, and sometimes volume. None of them sees anything the chart does not already hold; they reshape it so one feature is easier to read. This skill explains what each common indicator computes, what question it answers, where it misleads, and how to turn an indicator idea into a rule the user can test. The agent teaches; it does not say an indicator reading means buy or sell.

## Start from the question

Ask the user what they want the indicator to tell them. Most indicators answer one of four questions:

| Question | Family | Examples |
| --- | --- | --- |
| Which way has price been going? | Trend | Simple and exponential moving averages, MACD |
| How fast has it been moving lately, compared to its own recent past? | Momentum / oscillators | RSI, stochastics, rate of change |
| How much does it usually move? | Volatility | ATR, Bollinger Bands, standard deviation |
| How much trading is behind the move? | Volume | Volume bars, VWAP, on-balance volume |

Two indicators from the same family mostly repeat each other. RSI and stochastics on the same chart is one opinion shown twice. A clean set is one indicator per question the user really needs answered, often two or three in total.

## What the common ones compute

- **Simple moving average (SMA), N periods.** Average of the last N closes. Every close has equal weight, so it reacts when an old price drops out as much as when a new one comes in.
- **Exponential moving average (EMA).** Weights recent closes more. Turns sooner than an SMA of the same length, and gives more false turns.
- **RSI.** Compares the average size of recent up closes to recent down closes (the original version smooths both averages with Wilder's method) and scales the result from 0 to 100. The common default is 14 periods, with 70 and 30 as the usual reference lines. In a strong trend RSI can stay above 70 or below 30 for a long time, so "overbought" is a description, not an instruction.
- **Stochastic oscillator.** Where the close sits within the high-low range of the last N bars, from 0 to 100, plus a smoothed line. Defaults of 14 and 3 are common.
- **MACD.** The difference between a fast and slow EMA (12 and 26 by convention), a signal line that is an EMA of that difference (9), and a histogram of the gap between them. It is a trend and momentum measure built from moving averages, so it lags like they do.
- **ATR.** The average of true range, which is the largest of: high minus low, high minus prior close, prior close minus low. It measures size of movement, not direction. The averaging method (Wilder smoothing, simple or exponential) differs between platforms, so values can differ slightly. Useful for stops and for comparing quiet and busy periods.
- **Bollinger Bands.** A moving average (20 by convention) with bands a set number of standard deviations (2 by convention) above and below. The bands widen when prices spread out and narrow when they cluster. Price touching a band is not a reversal signal on its own.
- **Volume.** Units traded per bar. For currency pairs and some CFDs, the platform may show tick volume (count of price changes) rather than traded volume, because there is no central exchange. Ask which one the user sees.
- **VWAP.** Average price weighted by volume, usually reset at each session start. Often used as a reference for whether the session's buyers or sellers are ahead on average.

## Settings

Default settings are habits passed down, not proven best values. Changing a period from 14 to 13 to make an old chart look better is curve fitting. If the user wants to change settings, they should decide the setting first and test it on data they did not use to pick it (see backtest-design). Also confirm what price the indicator uses (close, typical price, high and low) and whether the platform calculates it the same way as another platform the user compares with; small differences in formula and data produce different values.

## Repainting and look-ahead

An indicator repaints if its past values change after new bars arrive. Charts with repainting indicators look far better in hindsight than they ever were live.

Warning signs:

- The indicator draws signals at swing highs and lows with uncanny accuracy on old data.
- Its description says it uses future bars, zigzag points or "non-lagging" logic.
- It shows a higher-timeframe value on a lower-timeframe chart before the higher-timeframe bar has closed.
- Values for the current bar change during the bar. This is normal for most indicators until the bar closes, and is why rules should use closed bars.

Test: write down the indicator's last few values, wait for several new bars, and check whether the old values changed.

## Making an indicator idea testable

Turn the user's sentence into a rule with every detail fixed:

```text
Idea:     "Buy when RSI is oversold and turning up."
Draft:    Buy at the open of a 1-hour bar when RSI(14) is below 30 and that bar closes up.
Problem:  Whether the bar closes up is only known at its close, after the entry price.
Fixed:    On the 1-hour chart, when a bar closes with RSI(14) back above 30 after
          being below it, buy at the next bar's open, only if the last daily close
          is above its 50-day SMA. Stop and exit come from the plan.
```

The draft shows the most common mistake in indicator rules: a condition that cannot be known at the moment of entry. Every condition must be known at the time the order would be placed. The numbers in the fixed rule are examples of the format, not settings to use.

## Divergence

Divergence means price makes a new high or low while the indicator does not. It is often taught as a warning of reversal. Points to give the user:

- It needs exact definitions of the two swings being compared, which the user must write (see trend-structure-analysis).
- In a strong trend, divergence can appear several times before any reversal, or not lead to one at all.
- Test it like any rule, and compare against entering at the same kind of swing without the divergence condition.

## Review of a cluttered chart

When a user shares a chart with many indicators, list each one with the question it answers, point out duplicates, ask which ones their plan's rules actually use, and suggest removing the rest from the screen. Fewer lines means fewer reasons to talk oneself into or out of a planned trade.
