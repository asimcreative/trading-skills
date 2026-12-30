---
name: pre-trade-checklist
description: "Builds a short yes-or-no pre-trade checklist from the trader's own plan and walks a trade idea through it before any order goes in: setup match, stop, size, loss limits, news events and state of mind. Use when someone asks \"should I take this trade\", \"check my trade idea\", \"pre-trade checklist template\", \"I keep entering on impulse\", \"how to stop FOMO trades\", or wants a gate between seeing a chart and clicking buy."
license: MIT
---

# Pre-Trade Checklist Before Every Trade

A pre-trade checklist is a gate. It does not find trades; it stops the ones that break the trader's own rules. The agent's role is to hold the trader to what they already wrote, not to give an opinion on direction. If the user asks "should I take this trade", the honest answer is "here is how it scores against your plan", never "yes" or "no" on the market.

## Gather before building

- The user's written plan. If there is none, start with the trading-plan-writer skill. A checklist with no plan behind it turns into a list of feelings.
- Their risk per trade, daily limit and current day's result.
- The instrument, the setup name they think this is, the intended entry, stop and target.
- Any event on the calendar for that instrument before the trade would likely close.

## How to write the items

Each item must be answerable with yes or no by looking at the chart, the account or the calendar. Keep it to 8 to 12 items so it gets used every time. Order matters: the cheapest checks that kill the most trades go first, so the trader does not spend ten minutes analysing a trade that a limit already forbids.

A good order:

1. Account gates (limits, open risk)
2. Calendar gates (events, session hours)
3. Setup match
4. Stop and size
5. Exit plan
6. Trader state

## An example checklist

Adapt the wording to the user's plan. The numbers here are placeholders the user replaces with their own.

```text
ACCOUNT
[ ] I have not hit today's loss limit, and this trade's full loss would not push me past it
[ ] Total open risk including this trade stays at or under my maximum
[ ] I have no open position that moves with this one (same sector, same currency, same coin family)

CALENDAR
[ ] No high-impact release or company result for this instrument before my planned exit
[ ] It is inside the hours my plan allows

SETUP
[ ] This matches a named setup in my plan, and I can point to each condition on the chart
[ ] I found this setup before price moved, not after a big candle I am chasing

STOP AND SIZE
[ ] The stop is where my idea is proven wrong, not where the loss feels small
[ ] Size comes from the stop distance and my risk amount, and I have the number written down
[ ] Costs (spread, commission) are included, and the trade still makes sense after them

EXIT
[ ] I know my target or trailing rule, and what I do if nothing hits by session close

STATE
[ ] I am not trying to win back a loss, and I would take this same trade if my last three had been winners
```

## Walking an idea through it

When the user brings a trade idea, go item by item and answer from the evidence they give. Ask for the missing facts instead of assuming them.

- If they cannot name the setup, the answer to the setup item is no. Do not invent a setup that fits.
- If they give a stop but no reason for it, ask what price would show the idea is wrong. Compare their answer to the stop.
- Recompute the size yourself from the account, risk percent and stop distance. Mismatches are common, usually from forgetting the contract or lot multiplier.
- For the state item, ask directly: "What were your last two trades, and how do you feel about them?" A quick reply such as "I need this one" is a no.

Then report in this shape:

```text
Checklist result: 10 of 12 yes.
No: (1) open risk would be 3.5R against a 3R maximum, (2) earnings report is due before the planned exit.
Per your plan, both items are blocking. The plan says skip or wait.
```

## When an item fails

- **Blocking items** (limits, size, stop) mean no trade. The plan already decided this. The agent says so plainly and does not help find a workaround such as a smaller stop to fit the size.
- **Judgement items** (setup quality) can be marked "unclear". Two unclear marks count as a no, unless the user's plan says otherwise.
- **Never edit the checklist mid-trade-idea.** If the user wants to change an item, note it for their next plan review and run today's idea against today's list.

## Keeping it honest over time

- Log the checklist score in the journal with each trade, including skipped trades. Later the user can compare results for full-yes trades against trades taken with a no.
- If an item is ticked yes every single time, it may be too loose. If it blocks every trade, it may be wrong for the setup. Raise both at the plan review, not in the moment.
- Watch for items being ticked faster and faster. Suggest the user say each item out loud or type the answer, not just tick a box.

## Limits

The agent does not place, change or cancel orders, and does not tell the user which way a market will move. It checks the idea against the user's own rules and reports what it found. The decision and the click stay with the user.
