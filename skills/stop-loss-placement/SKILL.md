---
name: stop-loss-placement
description: "Places a stop loss at the price that proves the trade idea wrong, using chart structure plus an ATR and spread buffer, then picks the order type (stop-market, stop-limit, trailing stop) and checks gaps and the reward left. Use when someone asks \"where should I put my stop loss\", \"why does my stop loss keep getting hit\", \"ATR stop loss\", \"stop limit vs stop market\", \"when to move my stop to breakeven\", or \"mental stop or hard stop\"."
license: MIT
---

# Where to Place a Stop Loss

A stop loss answers one question: at what price is this trade idea wrong? Everything else, including size, follows from that price. This skill finds the invalidation point, adds room for normal noise, chooses an order type that fits the market, and checks what the stop costs in reward. The agent explains and checks; the user places and manages their own orders.

## Order of decisions

Beginners often pick a money amount, then put the stop wherever that amount runs out. That reverses the logic. The order is:

1. Write the trade idea in one sentence: "Price holds above the 102 zone and continues up."
2. Find the price where that sentence stops being true.
3. Add a buffer for noise and spread.
4. Measure the distance from entry.
5. Size the trade from that distance (position-size-calculator).
6. Check the target still makes the trade worth taking.

If step 5 gives a size the user dislikes, the choices are a smaller size or no trade. Moving the stop closer to get a bigger size breaks step 2.

## Finding the invalidation point

- **Structure stop.** Beyond the swing low (for a long) or swing high (for a short) that the setup depends on. If the idea is "higher lows continue", a lower low ends it.
- **Level stop.** Beyond the far edge of the support or resistance zone the trade is built on, not the middle of it.
- **Pattern stop.** Beyond the point where the pattern stops being that pattern, for example below the low of the signal candle.
- **Time stop.** Some ideas are wrong if nothing happens. "If price has not reached 1R in 10 bars, close it" handles trades that drift.

Ask the user which of these their setup uses. If they cannot say, the setup is not yet defined well enough, and that is the first thing to fix.

## The noise buffer

Price often pokes just past obvious swing points and levels before turning. A stop placed exactly on the swing low is where many other stops sit too.

- **Volatility buffer.** Average True Range (ATR) measures the typical bar range, gaps included. 14 bars is the default on most platforms, and platforms smooth it in different ways, so read the value from the user's own chart. A buffer of a fraction of one ATR beyond the structure point gives room that grows and shrinks with the market. The fraction is something the user tests, not a known best value.
- **Spread.** On quote-driven products such as currency pairs and most CFDs, a short's stop usually triggers on the ask price, and many charts plot the bid only, so a short stop can fire while the chart shows price below it. Add the typical spread to short stops, and remember spreads widen around news and at session changes. On exchanges, what triggers a stop (last trade, bid or ask) depends on the venue and broker; check their order rules.
- **Round numbers.** Avoid placing a stop exactly on a whole number such as 100.00. Put it a little beyond.
- **Wider buffer means smaller size.** The money at risk stays the same. Show the user this, because many think a wider stop means more risk.

Worked example with hypothetical numbers: long entry at 104.20, setup swing low at 102.80, ATR(14) is 1.20. With a buffer of 0.25 ATR = 0.30, the stop is 102.50. Distance = 1.70. With 50 at risk, size = 50 / 1.70 = 29.4, so 29 units.

## Choosing the order type

| Order | What it does | Main risk |
| --- | --- | --- |
| Stop-market | Becomes a market order when the stop price trades | Fills worse than the stop in fast markets or gaps |
| Stop-limit | Becomes a limit order at a set price when triggered | May not fill at all, leaving the full position open |
| Trailing stop | Stop follows price by a set distance or percent | A trail too tight exits on normal pullbacks |
| Mental stop | No order; trader exits by hand | Depends on being present and disciplined |

For protecting a position, a stop-market order is usually the plain choice because it gets out. A stop-limit trades fill certainty for price certainty, and that trade-off is often wrong for a loss exit. Order types, names and behaviour differ by broker and exchange, and some only work during regular hours. Tell the user to read their broker's order type page and test it on demo.

Mental stops are only reasonable for someone watching the screen the whole time, and they fail most often on exactly the days they matter. If the user uses them, ask how they will act if they are away or frozen.

## Moving the stop

- **Toward safety only.** A stop may move to reduce risk (toward or past the entry). It never moves to give a losing trade more room.
- **On a rule, not a feeling.** For example: "after a close above 1R, stop goes to entry" or "trail under each new higher swing low on the entry timeframe". Write the rule in the plan.
- **Breakeven too early is a cost.** Moving the stop to entry after a small move often turns trades that would have worked into scratch trades. The user can test this in the journal by noting where the original stop would have left them.

## Checks before the trade

- Is the stop beyond the structure point plus buffer, and can the user say in one sentence why that price means they were wrong?
- Is the reward to the target, after costs, worth the risk to the stop under their plan?
- Is there a scheduled event before the planned exit that could gap price past the stop? If so, what is the loss at a plausible gap?
- For margin products, is the broker's forced close level well beyond the stop?
- Does the stop sit in the order ticket, at the right price, on the right side, for the full size?

## What stays with the user

The agent does not place, modify or cancel stops. When a user asks it to move a stop during a trade, it restates the plan's stop rule and lets the user decide. If the request is to widen a stop on a losing trade, it says plainly that this breaks the rule that sized the trade.
