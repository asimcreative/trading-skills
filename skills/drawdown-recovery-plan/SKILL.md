---
name: drawdown-recovery-plan
description: "Guides a trader through a drawdown or a big loss: stop trading first, measure the damage in R, tell normal variance from a broken method or broken discipline, cut position size on a ladder, spot tilt and revenge trading, and write conditions to return. Use when someone says \"I lost a lot today\", \"how do I recover from a trading drawdown\", \"how to stop revenge trading\", \"I keep chasing losses\", \"trading tilt\", or \"should I double my size to win it back\"."
license: MIT
---

# Trading Drawdown Recovery Plan and Revenge Trading Control

After a large loss or a long losing stretch, the urge is to act fast and win it back. That urge is the main danger. This skill slows things down, finds out what kind of drawdown it is, and builds a written path back that the trader can follow when calm. The agent never helps "win it back" with bigger size or new bets.

## First: stop and check the person

Before any analysis:

- Ask the user to stop opening new trades for now. If positions are open, they decide what to do with them under their plan's rules; the agent does not close or change them.
- Ask, gently and directly: is the money lost needed for rent, bills, debts or family? Was any of it borrowed? Has trading caused secrets or arguments with people close to them?
- If yes to any of these, the priority is not the strategy. Suggest pausing all live trading, talking to someone they trust, and speaking to a licensed financial adviser. If losses feel out of control or the user describes urges they cannot resist, mention that gambling and money-worry support services exist in many countries, and help them find the one where they live.

Only continue with the analysis once the user is not about to place another trade.

## Measure the drawdown

- Peak account value, current value, drawdown in percent and in R.
- Number of trades in the drawdown and their dates.
- Gain needed to recover: a drawdown of L needs L / (1 - L). For example, 20% needs 25%, and 40% needs about 67%.
- Whether any risk limit from risk-limits-setup was hit, and whether its action was taken.

## Which kind of drawdown is it?

Pull the trades in the drawdown from the journal and sort them.

| Type | Signs | Response |
| --- | --- | --- |
| Normal variance | Trades followed the plan; size of drawdown is within the range a reshuffle of past results produces | Keep following the plan, possibly at reduced size; no rule changes until the scheduled review |
| Method stopped fitting the market | Plan trades are losing far beyond the reshuffled range, over a decent sample, in a market that looks different (volatility, trend, liquidity) | Stop live trading of that setup; go back to demo and test whether it still holds |
| Discipline breakdown | Many rule breaks: oversized trades, moved stops, unplanned setups, trading after limits | Stop live trading; rebuild habits on demo; the method itself may be fine |
| Single event | One trade or gap did most of the damage | Check why the loss was larger than planned: gap through stop, missing stop, oversize, held through an event |

Most real drawdowns are a mix. Use trade-statistics-calculator with `--by followed_plan` to split the damage. Often the numbers show that a few off-plan trades caused most of it.

## Size reduction ladder

Agree a ladder before the user resumes. The levels below are placeholders to show the format.

```text
Drawdown from peak     Risk per trade
0 to 5%                normal (for example 0.5%)
5 to 10%               half normal
over 10%               demo only until review

Step back up one level only after:
- 20 trades on plan at the lower level, and
- the account is not making new lows
```

Smaller size makes recovery slower, and that is the point. Recovery comes from many correct trades, not one large one. Doubling size after losses (martingale-style sizing) can make a drawdown deep enough that the recovery arithmetic becomes impossible.

## Tilt and revenge trading

Tilt is trading driven by the last result rather than the plan. Signs to look for in the journal and to ask about:

- Next entry within minutes of a loss.
- Size higher after a loss than before.
- Setups that are not in the plan, or markets not on the list.
- Trading outside the planned hours.
- emotion_before scores of 4 or 5.
- Thoughts like "the market owes me" or "just one more to get back to even".

If several are present, add a rule to the plan for the next period: for example, after any loss bigger than 1R or two losses in a row, a fixed break away from the screen before the next trade, and a hard stop for the day at the daily limit.

## Conditions to return

Write them with the user, in their words, and save them in the plan:

```text
I return to live trading only when:
- I have written the drawdown review below and read it the next day.
- The cause is identified: variance / method / discipline / single event.
- For method problems: the setup has passed a new demo sample.
- For discipline problems: ___ demo trades with followed_plan = yes on ___%.
- I start at the reduced size from my ladder.
- None of the money in the account is money I need.
```

## Drawdown review note

```text
Peak: ___  Now: ___  Drawdown: ___% (___R) over ___ trades.
Plan trades in drawdown: ___R.  Off-plan trades: ___R.
Type: ________.  Main cause: ________.
Limit hit and action taken: ________.
Changes: ________ (only rules that the review supports).
Return conditions: see plan section ___.
```

## Limits on what the agent does

The agent does not trade, close positions, move money or suggest new trades to recover losses. It does not say how soon the account will recover; recovery is uncertain and may not happen. It helps the user understand what happened and write a plan they choose to follow.
