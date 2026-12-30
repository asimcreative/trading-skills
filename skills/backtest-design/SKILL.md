---
name: backtest-design
description: "Designs a fair backtest before any results are seen: exact rules, clean adjusted data, next-bar fills, realistic costs, an out-of-sample split fixed in advance, and guards against look-ahead bias, survivorship bias and overfitting, with a small bar-loop example. Use when someone asks \"how do I backtest a trading strategy\", \"how to backtest in Python or JavaScript\", \"is my backtest realistic\", \"walk-forward testing\", \"look-ahead bias\", or wants to test a trading idea on historical data."
license: MIT
---

# How to Backtest a Trading Strategy Without Bias

A backtest asks: if these exact rules had been followed on past data, with realistic costs, what would have happened? Most backtests answer a different, easier question by accident, because they peek at the future, skip costs, or test hundreds of variants and keep the best. This skill sets up the test so that the answer means something. It covers design. Reading the results is the backtest-results-review skill, and testing by hand on a chart is manual-backtest-replay.

## Write the hypothesis and rules first

Before touching data, write down:

- **Hypothesis in one sentence.** "Pullbacks to the 20-day average in stocks above a rising 100-day average tend to resume upward within 10 days." It names a market behaviour the rules try to capture.
- **Universe.** Which instruments, chosen by a rule that would have been known at the time, not today's list of winners.
- **Entry.** Exact signal, the bar it is computed on, order type, and the price at which the fill is assumed.
- **Exit.** Stop, target, trailing rule, time exit, and end-of-data handling.
- **Sizing.** Fixed R per trade is easiest to analyse. Compounding can be added later.
- **Filters and limits.** Maximum positions, no trades around certain events, and so on.
- **What would count as failure.** Decide before running, for example "expectancy after costs below 0.1R out of sample, or fewer than 100 trades". The numbers are the user's choice; what matters is that they are written first.

## Data checklist

- **Source and quality.** Note where the data came from. Scan for missing bars, zero or negative prices, duplicated timestamps and wild spikes.
- **Adjustments.** Stock prices should be adjusted for splits; decide whether dividends are included. Use adjusted prices for signals, and be aware that adjusted prices are not the prices that traded, which matters for fills on old data.
- **Survivorship.** A list of companies that exist today leaves out the ones that were delisted or went bankrupt. A test on survivors only looks better than reality. Use a dataset that includes delisted names, or say clearly that this bias is present.
- **Futures.** Continuous contracts are built by joining expiries. The method used to join them changes past prices. Know which one the data uses.
- **Time zone and session.** Daily bars depend on the session definition. Intraday tests need the exchange time zone and the user's trading hours.
- **Enough history.** Cover different conditions: rising, falling and sideways markets, quiet and volatile periods. A test on one long rally says little about other conditions.

## Fills and costs

Fills are where most optimistic backtests come from.

- **Decide on the close, act on the next open.** A signal computed from a bar's close cannot be filled at that same close in most real setups. Use the next bar's open, plus slippage.
- **Stop and target in the same bar.** When a bar's range covers both, the data cannot say which came first. Assume the worse one, or check a lower timeframe.
- **Gaps.** If a bar opens beyond the stop, the fill is the open, not the stop price.
- **Limit orders.** A touch of the limit price does not prove a fill. A stricter rule needs price to trade through the limit.
- **Costs.** Include commission, spread and slippage per trade, and financing for positions held overnight in leveraged products (see trading-costs-check). Then run again with costs doubled.

## Split the data before looking

Choose the split once, write it down, and keep the out-of-sample part unseen until the rules are final.

- **In-sample.** Used to develop and adjust the rules.
- **Out-of-sample.** Run once, at the end. If the rules are changed after seeing it, it becomes in-sample, and a fresh period is needed.
- **Walk-forward.** For rules with parameters, fit on a window, test on the next window, roll forward, and join the test windows. This shows how the fitting process would have done in real time.

Keep a log of every variant tried, including failures. The number of variants matters: test enough of them and one will look good by chance. Report that number with the result.

## Bias checklist

- **Look-ahead.** Any value that uses data from after the decision time: the day's high used at the open, an indicator computed with the full series, a swing point that only confirms later, or a universe picked with today's knowledge.
- **Overfitting.** Many parameters, narrow optimal values, special rules that each fix one bad trade.
- **Selection.** Testing only on markets where the idea was noticed in the first place.
- **Time period.** Starting or ending the test at a convenient point.

## A minimal bar loop

This example shows the structure that avoids look-ahead in a long-only test. The signal function may read bars only up to the index it is given. It is a teaching sketch, not a finished framework.

```js
// bars: [{ time, open, high, low, close }], oldest first.
// signal(bars, i) and stopDistance(bars, i) may only read bars[0..i].
export function backtest(bars, signal, stopDistance, { targetR = 2, costR = 0.05 } = {}) {
  const trades = [];
  let pos = null;
  for (let i = 1; i < bars.length; i++) {
    const bar = bars[i];
    if (!pos && signal(bars, i - 1)) {
      const entry = bar.open;
      const dist = stopDistance(bars, i - 1);
      if (!(dist > 0)) continue; // no valid stop, no trade
      const stop = entry - dist;
      pos = { entry, stop, target: entry + targetR * (entry - stop), opened: bar.time };
    }
    if (!pos) continue;
    const risk = pos.entry - pos.stop;
    let exit = null;
    if (bar.low <= pos.stop) exit = Math.min(pos.stop, bar.open); // stop first if both touched
    else if (bar.high >= pos.target) exit = pos.target; // a gap above target would fill at the open; target is the cautious choice
    if (exit !== null) {
      trades.push({ opened: pos.opened, closed: bar.time, r: (exit - pos.entry) / risk - costR });
      pos = null;
    }
  }
  return { trades, open: pos }; // a position still open at the last bar is reported, not counted as a trade
}
```

`costR` is a flat cost per trade in R; replace it with real costs from trading-costs-check. The resulting `trades` list of R values goes straight into the trade-statistics-calculator skill.

## Before running

Confirm with the user that the rules, data, costs, split and failure criteria are written down. If they are writing code, review it for look-ahead line by line before the first run. If the user asks the agent to download data, check that the source permits it and that the user has the right to use it. The agent does not connect a backtest to a live account or place orders from it.
