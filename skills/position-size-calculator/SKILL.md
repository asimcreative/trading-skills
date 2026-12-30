---
name: position-size-calculator
description: "Calculates position size from the stop so that a loss at the stop equals a fixed share of the account, for shares, forex lots, futures contracts and crypto, with fees, rounding, currency conversion, gap risk and margin checked. Use when someone asks \"how many shares should I buy\", \"what lot size for 1% risk\", \"position size calculator\", \"forex lot size calculator\", \"how big should my position be\", or gives an entry and stop and wants a size."
license: MIT
---

# Position Size Calculator for Stocks, Forex, Futures and Crypto

Position size is the one number in trading the trader fully controls. This skill sizes a trade from the stop, not from a feeling about how good the trade looks. The method is fixed-fractional sizing: decide the money you accept losing if the stop is hit, then divide by the loss per unit. The agent calculates and explains. It never sends the order.

## Inputs to collect

Ask for every one of these. A missing input is the usual cause of a size that is ten or a hundred times wrong.

- Account balance (or equity) and its currency.
- Risk per trade, as a percent or a money amount. If the user has no rule, explain the idea and let them choose; do not pick for them.
- Instrument and what one unit is: one share, one coin, one contract, one lot.
- For futures and CFDs: the value of a one-point move for one contract, from the exchange or broker contract specification.
- For currency pairs: which currency the pair is quoted in, and the lot size steps the broker allows.
- Entry price and stop price.
- Costs: commission per side, typical spread, and any per-unit fee. Ask the user to read these from their broker's fee page.
- Smallest order step the broker or exchange accepts (whole shares, 0.01 lots, 0.001 coins).

## The formula

```text
risk_money      = balance x risk_percent
loss_per_unit   = |entry - stop| x point_value + costs_per_unit
size            = risk_money / loss_per_unit
size            = round DOWN to the allowed step
check           = size x loss_per_unit   (must be <= risk_money)
```

Always round down. Rounding up breaks the rule the user set. If the size rounds down to zero, the trade cannot be taken at this risk level with this stop. Say that clearly; do not suggest tightening the stop to make the size fit, because the stop was meant to mark where the idea is wrong.

## Worked examples

All numbers are hypothetical and only show the method.

**Shares.** Balance 10,000. Risk 1% = 100. Entry 50.00, stop 48.50, so 1.50 per share. Say costs are about 2.00 for the round trip. Budget for price loss = 100 - 2 = 98. Size = 98 / 1.50 = 65.3, so 65 shares. Check: 65 x 1.50 + 2 = 99.50. Position value = 65 x 50 = 3,250, about a third of the account. Note that for the user, because a gap can skip the stop.

**Currency pair quoted in the account currency.** Account in USD, balance 5,000, risk 0.5% = 25. Long EUR/USD at 1.0850, stop 1.0820. Distance 0.0030 (30 pips) per unit of euro. Size = 25 / 0.0030 = 8,333 units. If the broker trades in steps of 0.01 lot and one lot is 100,000 units, that is 0.083 lots, rounded down to 0.08 lots (8,000 units). Check: 8,000 x 0.0030 = 24. Mind the spread: a long fills at the ask but its stop triggers on the bid. If 1.0850 was read off a bid chart, the real fill is 1.0850 plus the spread, so add the spread to the 30 pips before sizing.

**Currency pair not quoted in the account currency.** Account in USD, risk 25. USD/JPY at 150.00, stop 149.40, distance 0.60 yen per unit. Convert the budget: 25 USD x 150 = 3,750 yen. Size = 3,750 / 0.60 = 6,250, rounded to 6,000 units (0.06 lots). Check: 6,000 x 0.60 = 3,600 yen, about 24 USD. For a cross pair such as EUR/GBP in a USD account, convert the quote currency (GBP) to USD with the current GBP/USD rate.

**Futures contract.** Say the contract specification gives a point value of 50 per contract. Stop distance 8 points = 400 per contract plus costs. With a risk budget of 300, the size is 0. The answer is "this trade does not fit your risk rule". A smaller contract version, if the exchange lists one, may fit; the user should check its specification.

**Coins with percentage fees.** Balance 2,000 USDT, risk 1% = 20. Entry 2,000, stop 1,940. Say the fee is 0.1% per side. Fee per coin is about 2.00 at entry plus 1.94 at exit. Loss per coin = 60 + 3.94 = 63.94. Size = 20 / 63.94 = 0.3128, rounded down to the exchange step, for example 0.312. Check: 0.312 x 63.94 = 19.95.

## Things that make a correct size wrong

- **Gaps.** A stop is an instruction, not a guaranteed price. Over a weekend, an earnings release or a market halt, price can open far beyond it. For positions held through such events, also compute the loss if price opens at a plausible gap level the user chooses, and ask if that loss is acceptable.
- **Slippage on fast markets.** Stop-market orders fill at the next available price. On thin instruments, add an allowance to the stop distance before sizing.
- **Wrong balance.** Use the balance after open losses, or the user's plan rule. If several trades are open, also check total open risk against their limit.
- **Stale conversion rate.** For non-account-currency instruments, recompute when the rate has moved.
- **Lot size confusion.** Brokers name lot sizes differently. Confirm units per lot from the broker, not from memory.
- **Scaling in.** If the user adds to a position, the total risk of all parts to the current stop must stay within the budget.

## Margin is not risk

Margin is the deposit the broker holds to keep a leveraged position open. Risk is what the user loses if the stop is hit. A trade can use little margin and still risk a lot, or the reverse.

- Compute the exposure multiple: position value divided by account equity. A value of 3 means a 10% move against the position is a 30% loss of equity if no stop works.
- For margin accounts and derivatives, find the broker's margin call and forced close rules. The forced close price must sit well beyond the stop. If it does not, the broker may close the trade before the stop.
- Rules on maximum exposure for retail clients differ by country and product. Tell the user to check their regulator and broker, and do not quote limits from memory.

## Present the answer

Give the size, the money lost at the stop including costs, the position value, the exposure multiple and any warning, in that order. Show the arithmetic so the user can check it. End by reminding them that the order is theirs to place and to recheck the numbers in the order ticket, since the platform may show the size in different units.
