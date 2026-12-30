---
name: risk-limits-setup
description: "Sets a trader's written risk management rules: risk per trade, total open risk, daily and weekly loss limits and a max drawdown limit, each with the action it forces, using losing-streak and recovery arithmetic. Use when someone asks \"how much should I risk per trade\", \"what is a good daily loss limit\", \"max drawdown rule\", \"1% risk rule\", \"how prop firm drawdown limits work\", \"I blew my account\", or wants rules that stop a bad day from becoming a bad month."
license: MIT
---

# Trading Risk Management: Risk per Trade and Daily Loss Limits

Limits exist for the days when judgement is worst. This skill helps a trader choose loss limits in advance, connect each limit to a forced action, and see with plain arithmetic what those limits mean over a losing streak. The agent explains the trade-offs and shows the math; the user picks the numbers.

## Ask about the person, not the strategy

- What amount, if lost in full, would change their life? Trading money should be well below that.
- Is the account demo, a small live account, or money they rely on? Anything they rely on is a reason to stop and suggest a licensed adviser.
- How many trades a day and a week do they usually take?
- What is their worst day so far, and what did they do after it?
- Do they trade for an evaluation or funded account with its own rules? If so, those rules come first; the user should paste them in exactly, since the agent must not assume them.

## The layers

Each layer catches a failure the one before it misses.

| Layer | What it caps | Typical form |
| --- | --- | --- |
| Per trade | One wrong idea | Fixed percent of the account per trade |
| Open risk | Several wrong ideas at once | Sum of all open trades' risk to their stops, in R |
| Correlation | One idea placed several times | Positions that move together count as one trade |
| Daily | A bad session | Loss in R or money; also a count of losing trades |
| Weekly | A bad stretch | Loss in R or money for the week |
| Peak drawdown | A broken method or a broken trader | Percent below the highest account value |

R means the money risked on one trade. If risk per trade is 50, then 1R = 50 and a loss of 150 is -3R. Writing limits in R keeps them steady when the account size changes.

## Losing-streak arithmetic

Show the user what a streak costs at different risk levels. With fixed-fractional risk, each loss takes the percent from a smaller balance, so the cost of n losses in a row is `1 - (1 - risk)^n`.

| Risk per trade | 5 losses in a row | 10 losses in a row | 20 losses in a row |
| --- | --- | --- | --- |
| 0.5% | 2.5% | 4.9% | 9.5% |
| 1% | 4.9% | 9.6% | 18.2% |
| 2% | 9.6% | 18.3% | 33.2% |
| 5% | 22.6% | 40.1% | 64.2% |

Streaks are normal, not rare. A method that wins 40% of the time loses the other 60%, and over hundreds of trades long runs of losses will appear by chance alone. The chance of a given 10 trades all losing at a 60% loss rate is 0.6^10, about 0.6%, but the chance of such a run somewhere in a long series is much higher. If the user wants a number for their own method, run a simple simulation from their journal results (see backtest-results-review).

## Recovery arithmetic

A loss of L needs a gain of L / (1 - L) to get back to even.

| Drawdown | Gain needed to recover |
| --- | --- |
| 10% | 11.1% |
| 20% | 25% |
| 30% | 42.9% |
| 50% | 100% |
| 75% | 300% |

This is why the peak drawdown limit matters most. Small drawdowns are repaired by normal trading; deep ones often are not.

## Pick numbers and write the action

Help the user fill in a table like this. The numbers below are placeholders for the format.

```text
LIMIT                       VALUE         ACTION WHEN HIT
Risk per trade              0.5% (25)     Size every trade from this
Max open risk               2R            No new trades until risk falls
Correlated positions        1 per theme   Second idea in same theme is skipped
Daily loss                  -2R or 3 losses  Close platform for the day
Weekly loss                 -5R           No live trades until weekly review
From account peak           -10%          Halve size; review before resuming
From account peak           -15%          Stop live trading; demo only until review
```

Rules that make the table work:

- **Each limit has one action, decided now.** "Think about it" is not an action.
- **Limits only tighten during a session.** The user may lower a limit at any time but may raise it only at the scheduled review.
- **Check the limit before the trade, not after.** A trade whose full loss would break the daily limit is not allowed, even if the limit has not been hit yet.
- **Count fees in.** A day of small losses plus commissions can hit the limit sooner than expected.
- **Size down after drawdowns, size up slowly.** Going back to full size should need a written condition, such as a new account peak or a set number of trades on plan.

## Formulas people ask about

The Kelly formula, `f = W - (1 - W) / B` where W is the win rate and B is the average win divided by the average loss, gives the fraction of the account that maximises long-run growth when W and B are known exactly. They are never known exactly; they are estimates from a small, noisy sample. Full Kelly also produces very deep drawdowns. If the user asks about it, explain the formula and these limits, and note that many people who use it take only a small fraction of the result. Do not present it as a target.

## Check the result

- Compute the worst single day the limits allow, including open risk at the moment the daily limit is hit.
- Compute how many full-size losses in a row reach each drawdown limit.
- Ask the user to read each action aloud and say whether they will really do it. A limit they will ignore is worse than a looser one they will keep.

## Boundaries

The agent does not set the limits on the broker platform, close positions or move money between accounts. If the user wants to use platform tools such as a daily loss lock, explain where to look in general terms and let them set it themselves. Rules for evaluation accounts and margin accounts vary by firm and country; the user should read the current rules from the source.
