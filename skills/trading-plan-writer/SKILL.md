---
name: trading-plan-writer
description: "Helps a learner write a short, testable trading plan: markets, timeframes, exact setups, entry and exit rules, risk per trade, loss limits, a daily routine and a review schedule, with a fill-in template. Use when someone says \"help me make a trading plan\", \"trading plan template\", \"what should a trading plan include\", \"I have no trading rules\", \"I keep switching strategies\", or is about to open a demo account."
license: MIT
---

# How to Write a Trading Plan

A trading plan is a written set of rules that decides what the trader does before the market gives them a reason to feel anything. This skill turns a person's loose ideas into a plan of one or two pages where every rule can be checked as followed or broken. It is for learning and practice. The agent does not suggest what to buy or sell, and it does not say a plan will make money.

## Find out first

Ask these before drafting anything. The answers change the plan more than any setup does.

- **Money at risk.** How much could they lose in full without harm to rent, food, debt payments or savings? If the answer is "none", the plan is a demo-only plan, and say so.
- **Where they live and what account they use.** Rules on margin, short selling, frequent day trading, product bans and tax differ by country and by broker. Do not state those rules from memory. Tell the user to check their regulator and broker pages.
- **Time.** How many minutes a day can they watch a screen, and at what local time? Someone with 30 minutes after work cannot run a plan built on the 5-minute chart during the market open.
- **Instruments.** Stocks, index funds, futures, currency pairs, crypto. Each has different costs, hours and gap risk.
- **Experience.** Number of trades taken so far, demo or live, and whether they keep any records.
- **What they already believe works.** Get their idea in their words, then make it precise. Do not swap it for a setup the agent prefers.

## Parts of the plan

Draft the plan with [plan-template.md](plan-template.md). Each part has a job.

1. **Purpose and stage.** "Learning on demo for 3 months" is a valid purpose. It sets the bar for everything below.
2. **Markets and hours.** A short, fixed list of instruments and the hours the trader is allowed to act. Fewer is better while learning.
3. **Timeframes.** One timeframe for direction, one for entries. Write which is which.
4. **Setups.** One to three setups, each with a name, the market condition it needs, the trigger, and a chart example the trader saved themselves.
5. **Entry rule.** Order type and exact trigger. "Buy stop one tick above the high of the signal candle" is a rule. "Enter on strength" is not.
6. **Stop rule.** Where the idea is proven wrong, decided before entry. See the stop-loss-placement skill.
7. **Exit rules.** Target, trailing method or time exit. Say what happens if none of them trigger by the session close.
8. **Risk per trade.** A fixed fraction of the account, written as a percent and as a money amount for the current balance. See position-size-calculator.
9. **Loss limits.** Daily, weekly and from the account peak, with the action each one forces. See risk-limits-setup.
10. **News and events.** What they do around scheduled releases or earnings: stand aside, reduce size or hold. Pick one.
11. **Routine.** Before the session, during, after. Include the pre-trade checklist and filling in the journal.
12. **Review and change control.** When the plan is reviewed (for example every 20 trades or every month) and the rule that nothing changes in between.

## Making rules testable

Most first drafts are full of words that sound like rules but cannot be followed the same way twice. Rewrite them with the user.

| Vague | Testable |
| --- | --- |
| Trade with the trend | Only take longs when the daily close is above the 50-day moving average and that average is higher than 10 days ago |
| Wait for confirmation | Enter only after a candle closes beyond the level, not on the first touch |
| Use a tight stop | Stop goes 0.2 ATR beyond the swing low that the setup is built on |
| Don't overtrade | At most 3 entries per day, and none after 2 losses in a row |
| Take profits early | Close half at 1R, move the stop to entry, trail the rest under each higher low |
| Avoid news | No new positions from 15 minutes before to 15 minutes after a release marked high impact on the calendar I use |

The numbers in the right column are examples for the format, not recommendations. The user picks their own and tests them.

## Traps in first plans

- **Too many setups.** Five setups means five small samples and no way to tell which one works. Start with one.
- **Risk written only as a percent.** People ignore "1%" and respect "50 dollars". Write both, and update the money figure when the balance changes a lot.
- **No rule for doing nothing.** A plan needs conditions under which the trader stays flat all day. Without them, boredom becomes a setup.
- **Targets with no exit for the losers that never hit the stop.** Add a time stop or a session-close rule.
- **Plan changed after every loss.** A rule only gets judged after enough trades. Put the review date in the plan.
- **Copying someone else's numbers.** A stop distance that suits one market and timeframe is wrong on another. Each number needs a reason the trader can say out loud.
- **Profit goals as rules.** "Make 5% a month" is not a rule anyone can follow. Rules are about actions; results come from the market.

## Check the finished plan

Run these tests with the user before calling the plan done.

- **Stranger test.** Could another person, given only this plan and a chart, take the same trades? Mark every place they would have to guess.
- **Numbers test.** Every rule that involves size, distance, time or count has a number.
- **Worst-day test.** Walk through a day where every trade loses. Do the limits stop the trader, and what is the total loss? Is that loss acceptable?
- **Fit test.** Does the plan match the hours and money from the first section?
- **Record test.** Is there a journal field for every rule, so breaks can be counted later?

## What the agent must not do

- Do not recommend instruments, directions or entries. Help the user express their own idea.
- Do not promise or estimate returns. If the user asks what the plan will earn, explain that only a careful backtest and forward test on their own records can tell them what it did, and even that does not predict what it will do.
- Do not connect to a broker, place orders or change account settings. If the user wants to act on the plan, they do it themselves.
- When the user mentions borrowing to trade, money needed for bills, or chasing losses, pause the plan work and talk about that first. Suggest a licensed financial adviser where they live.
