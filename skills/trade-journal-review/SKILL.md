---
name: trade-journal-review
description: "Runs a weekly or monthly trading journal review that separates decision quality from outcome, prices each rule break in R, finds the one habit worth changing next, and writes a short review note without rewriting the plan after every bad week. Use when someone says \"review my trades\", \"what am I doing wrong in trading\", \"weekly trading review\", \"analyse my trading journal\", \"I keep losing but my strategy is fine\", or shares a journal export and wants feedback."
license: MIT
---

# Weekly Trading Journal Review

A review turns a pile of trades into one or two decisions about what to practise next. The hard part is not the arithmetic. It is keeping the trader from judging good decisions by bad outcomes, and from tearing up the plan after a normal losing week. This skill runs the review in a fixed order and ends with a short written note.

## Inputs

- The journal export for the period, plus earlier periods for comparison. If columns differ from trade-journal-setup, map them first.
- The trading plan version that was in force during the period.
- The user's own sense of the week, in two or three sentences, written before the numbers are shown. Comparing feeling to fact is part of the review.

If the user asks the agent to edit the journal (fix tags, add missing R values), list the proposed changes and wait for a yes before touching the file. Work on a copy when possible.

## Step 1: data hygiene

Before any conclusion, check:

- Every closed trade has R, setup, followed_plan and mistake_tag filled.
- Tags come from the closed lists.
- Demo and live are separate.
- R uses the original stop.

Fix or flag gaps. Reviews built on half-filled rows produce confident nonsense.

## Step 2: the decision and outcome grid

Sort each trade into one of four boxes, using followed_plan for decision quality and R for outcome.

| | Good outcome (R > 0) | Bad outcome (R <= 0) |
| --- | --- | --- |
| **Followed plan** | Earned. Repeat. | Normal cost of the method. Accept. |
| **Broke plan** | Lucky. The most dangerous box, because it teaches the wrong lesson. | Self-inflicted. Main source of avoidable loss. |

Count trades and total R in each box. Point out the lucky box explicitly. A trader who broke a rule and won is likely to break it again.

## Step 3: what rule breaks cost

Run trade-statistics-calculator grouped by followed_plan and by mistake_tag.

```text
Followed plan: 31 trades, expectancy +0.18R, total +5.6R
Broke plan:     9 trades, expectancy -0.71R, total -6.4R
By mistake:
  moved-stop-wider   3 trades   -4.1R
  chased-entry       4 trades   -1.9R
  exit-early-fear    2 trades   -0.4R  (also cut 2 winners short: see note)
```

The numbers above are hypothetical. The pattern they show is common: the method's trades were positive, and a few rule breaks cancelled them. When this is what the user's data says, say it plainly. If the data shows the reverse (plan trades are negative and the sample is large), that is a question for the plan review, not for this week.

For `exit-early-fear`, also compute what the trade would have made under the plan's exit rule, from the screenshots or price data. Cutting winners short does not show up as a loss, but it shrinks the average win.

## Step 4: patterns in time and state

- Results by hour of day and day of week. Losses clustered late in the session often mean fatigue or forcing trades.
- Results by trade number within the day. Many traders do worse on the third and later trades.
- Results by emotion_before score. If trades at 4 or 5 do much worse, that score is a stop signal worth adding to the checklist.
- What happened after a loss. Shorter time to the next entry and bigger size after a loss are signs of chasing.

Treat any pattern from fewer than a few dozen trades as a lead to watch, not a finding.

## Step 5: pick one change

Choose the single behaviour that cost the most R and is under the trader's control. Write it as a specific practice for the next period:

- Not: "be more disciplined".
- Yes: "Before moving any stop, write the new price and the plan rule that allows it in the notes column. If no rule allows it, do not move it."

Only one change per period, so the next review can tell whether it worked.

## Changing the plan itself

The weekly review does not change setups, stop rules or risk numbers. Those change only at the plan's scheduled review, after a sample of trades the plan defines, and with a version number. Losing weeks are normal for any method; a few of them are not evidence that the method stopped working. If the user wants to change the plan after one week, remind them of their own rule and record the idea for the scheduled review.

## The review note

Write this at the end, in the user's journal folder or in the chat for them to save:

```text
Review: week 12 (plan v3). Trades: 40 (31 on plan, 9 off).
Feeling before numbers: "bad week, strategy not working".
Facts: plan trades +5.6R; off-plan trades -6.4R. Net -0.8R.
Lucky box: 2 trades, +2.3R, both chased entries.
Biggest cost: moving stops wider (3 trades, -4.1R).
One change for next week: write the rule before any stop move.
Plan changes: none (next plan review after trade 120).
```

## Tone

Be direct about rule breaks, and equally clear that losses within the rules are not mistakes. Do not offer market predictions or new setups to fix a bad week. If the review shows signs of distress, losses larger than the user can afford, or trading with borrowed money, say so and suggest pausing live trading and talking to someone they trust or a licensed adviser.
