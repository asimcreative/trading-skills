---
name: backtest-results-review
description: "Reviews backtest or forward-test results like a sceptic: sample size and margin of error, expectancy after costs, dependence on a few big winners, parameter sensitivity, out-of-sample decay, Monte Carlo reshuffled drawdowns and the number of variants tried, then gives a plain verdict. Use when someone says \"my backtest looks too good\", \"is my strategy overfitted\", \"how many trades do I need\", \"is this profit factor good\", \"Monte Carlo drawdown\", or shares a backtest report and asks if they can trust it."
license: MIT
---

# Backtest Results Review: Overfitting, Sample Size and Drawdown

A good-looking backtest is easy to make and easy to believe. This skill reviews results for the ways they mislead, then gives a plain verdict on how much the evidence supports the rules. It does not say whether to trade the strategy with real money; it says how strong the evidence is and what is still unknown.

## Ask for the right inputs

A summary page is not enough. Ask for:

- The list of trades with dates and results in R (or money plus the risk per trade, to convert).
- The rules, the data used, the cost and fill assumptions (see backtest-design).
- The in-sample and out-of-sample dates, and which results come from which.
- How many variants, parameter sets and markets were tried before this one. If the user does not know, the answer is "many", and the review should say so.

## Headline numbers and what they hide

| Metric | What it says | What it hides |
| --- | --- | --- |
| Net profit | Total result | Depends on size and period; says nothing about risk |
| Win rate | Share of trades that won | Nothing about size of wins and losses |
| Average win / average loss | Typical sizes | One huge trade can drive the average |
| Expectancy (mean R) | Average result per unit of risk | Its uncertainty, which depends on the spread of results and the count |
| Profit factor | Gross wins divided by gross losses | Same weakness as expectancy; unstable with few losses |
| Max drawdown | Worst fall from a peak in this one history | The order of trades was one of many possible orders |
| Trade count | Sample size | Whether the trades are independent or clustered |

A 90% win rate with small wins and rare large losses can have negative expectancy. A 30% win rate with large wins can be positive. Always look at expectancy and the distribution, not win rate alone.

## Is the sample big enough?

The margin of error on expectancy shrinks with the square root of the trade count.

```text
mean_R   = average R per trade
sd_R     = standard deviation of R
SE       = sd_R / sqrt(n)
rough range for the true mean: mean_R - 2*SE  to  mean_R + 2*SE
```

Hypothetical example: 60 trades, mean 0.20R, standard deviation 1.3R. SE = 1.3 / 7.75 = 0.17. The rough range is about -0.14R to +0.54R. The data cannot rule out a method with no edge at all. With the same mean and spread, the range would only clear zero at about 170 trades (2 x 1.3 / sqrt(n) < 0.20 means sqrt(n) > 13).

This range assumes trades are independent and the market behaves the same throughout. Neither is fully true, so treat the real uncertainty as wider.

## Stress tests to run

Run these on the trade list. Each one asks whether the result depends on something fragile.

1. **Remove the best trades.** Drop the top 5% of trades by R and recompute expectancy. If it falls to zero or below, the result rests on a few outliers that may not repeat.
2. **Double the costs.** Subtract a second helping of the cost in R from every trade. A thin edge often disappears.
3. **Split by period.** Compute expectancy per year or per half. One great year and several flat ones is a different story from steady results.
4. **Split by condition.** Trending versus ranging periods, high versus low volatility, long versus short. Know where the results come from.
5. **Neighbouring parameters.** If a 20-period setting works and 18 and 22 do not, the result is likely noise fitted to the data. Results that hold across a range of nearby settings are more believable.
6. **Out-of-sample comparison.** Compare expectancy in and out of sample. Some decay is normal. A collapse means the in-sample fit was mostly noise.
7. **Reshuffle the order.** Shuffle the trade list many times and record the max drawdown each time. This gives a range of drawdowns the same trades could have produced in a different order. Use the bad end of the range, not the one history, when setting limits.

A small reshuffle sketch, assuming `rs` is an array of R results:

```js
export function shuffledDrawdowns(rs, runs = 2000) {
  const out = [];
  for (let k = 0; k < runs; k++) {
    const a = [...rs];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    let equity = 0, peak = 0, worst = 0;
    for (const r of a) { equity += r; peak = Math.max(peak, equity); worst = Math.min(worst, equity - peak); }
    out.push(-worst);
  }
  return out.sort((x, y) => x - y); // drawdowns in R, smallest to largest
}
```

Read off, for example, the value 95% of the way up the sorted list as a plausible bad-case drawdown in R. Reshuffling assumes each trade is independent of the ones before it. If losses cluster in real markets, real drawdowns can be worse.

## Red flags

- An equity curve that is almost a straight line, especially with intraday data and no costs.
- Very high win rate with a small average win and a large worst loss.
- Many rules, each added to fix one bad period.
- Results that change a lot when the start date moves by a few months.
- Out-of-sample period much shorter than the in-sample period, or "out-of-sample" that was looked at during development.
- No record of how many variants were tried.

## Write the verdict

Use this shape and keep it plain:

```text
Sample: 214 trades, 2016 to 2024 (in-sample 2016 to 2021, out-of-sample 2022 to 2024).
Expectancy after costs: 0.14R (rough range 0.01R to 0.27R). Out-of-sample: 0.06R on 61 trades.
Fragile points: removing the top 5% of trades gives 0.02R; doubling costs gives 0.05R.
Reshuffled drawdown: median 9R, 95th percentile 16R. Historical: 11R.
Variants tried: about 40.
Verdict: weak evidence of a small edge that depends on a few large winners. Not ready to rely on.
Next step: forward test on demo with the same rules for at least the sample size above.
```

The numbers in this example are made up to show the format. Never describe any result as proof that a method will work. A backtest shows what the rules did on one past path, under the assumptions used. The user decides what to do with it; if they are weighing real money, suggest they also talk to a licensed adviser.
