---
name: paper-trading-practice
description: "Sets up demo or paper trading as deliberate practice: a demo balance that matches the planned real account, realistic costs and fills, a staged programme with goals about rule-following rather than profit, drills, and written conditions the trader sets before moving to a small live account. Use when someone says \"should I paper trade first\", \"how long to demo trade\", \"demo account practice plan\", \"when can I go live\", or \"my demo results are good but live is bad\"."
license: MIT
---

# Paper Trading Practice

A demo account removes money from the picture, which makes it a good place to learn mechanics and rules and a poor place to learn how fear and greed feel. This skill makes demo time count: it sets the demo up to resemble the real account, gives each stage a goal the trader can control, and helps the trader write down in advance what would justify a small live step. The decision to trade real money stays with the user.

## Make the demo resemble reality

Demo accounts tend to be kinder than live ones. Close the gaps where possible.

- **Balance.** Set the demo balance to the amount the user would really trade, not the large default many platforms offer. Risk per trade on a large balance teaches the wrong sizes.
- **Costs.** Check that the demo charges the same commission, spread and financing as the live account type. If it does not, subtract real costs in the journal (trading-costs-check).
- **Fills.** Demo fills are often instant and at the quoted price. Add a slippage allowance to market and stop orders in the journal, and treat limit orders as filled only when price trades through the limit.
- **Hours.** Practise at the times the user will trade live, with the same other demands on their attention.
- **Same platform.** Practise on the platform they will use live, so order entry habits carry over.

Paper trading by writing trades on paper or in a spreadsheet without any platform is also valid, especially for longer timeframes. The same rules apply: write the order before the price reaches it, not after.

## Stages with controllable goals

Profit is a poor goal on demo because a small sample of trades is mostly luck. Set goals the trader controls. The trade counts below are examples; the user picks their own and writes them in the plan.

| Stage | Goal | Done when |
| --- | --- | --- |
| 1. Mechanics | Place, modify and cancel every order type the plan uses without error | 20 practice orders with no order errors |
| 2. Rules | Every trade passes the pre-trade checklist and is journaled at entry and exit | 30 trades with followed_plan = yes on at least 90% |
| 3. Sample | Build a sample for the setup | Enough trades that trade-statistics-calculator gives a range the user can judge |
| 4. Review | Run a full journal review and plan review | Written review note and plan version updated or confirmed |

Stage 3 has no profit target. If the sample's expectancy range sits around or below zero after costs, the setup needs work before any live step, and the honest conclusion is "not yet".

## Drills

- **Order drills.** Place a bracket order with stop and target, change the stop, close half, cancel the rest. Repeat until it takes no thought.
- **Checklist speed.** Run the checklist on five chart snapshots in a row and log the time and answers.
- **Stop-out practice.** Take a full -1R loss and log emotion_before and emotion_after. Learners often avoid placing real stops on demo because demo losses feel pointless; practise it anyway.
- **Do-nothing session.** Watch a full session where the plan says stand aside, and log the urges to trade.

## Why live is usually worse

Tell the user to expect it, and help them plan for it:

- Real money makes people hesitate on entries, cut winners early, and hold losers.
- Real fills are worse in fast markets.
- A run of real losses feels different from demo losses, and size discipline slips.

A common way to handle this is to start live with risk per trade well below the planned normal level and to raise it only after a set number of trades on plan. The levels and counts are for the user to set; the agent should not suggest that any amount is safe.

## Writing the live-step conditions

Before the demo starts, help the user write what would have to be true to move to a small live account. Example format:

```text
I will consider a small live account only if ALL of these are true:
- Stages 1 to 4 are complete and logged.
- At least ___ demo trades on the current plan version.
- Followed-plan rate of at least ___% over the last ___ trades.
- Expectancy after realistic costs has a rough range I am comfortable with.
- The money in the live account is money I can lose in full.
- I have checked that my broker is authorised by the regulator where I live.
If I move to live, risk per trade starts at ___ (well below my plan's normal risk)
and stays there for at least ___ trades.
```

The blanks are the user's. If they want guidance on whether to trade with real money at all, especially with savings or borrowed funds, suggest a licensed financial adviser where they live.

## What the agent does and does not do

The agent helps set up the practice programme, journal and drills, and reviews the results. It does not open accounts, fund them, move money or place trades on either demo or live accounts for the user. It does not tell the user they are ready to trade real money; it checks the conditions they wrote against the evidence they have.
