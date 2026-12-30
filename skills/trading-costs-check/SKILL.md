---
name: trading-costs-check
description: "Lists every cost a trade pays (commission, spread, slippage, overnight swap, short borrow fee, crypto funding rates, currency conversion, platform fees) and converts them into R per trade, so the trader sees how fees change a strategy's result. Use when someone asks \"how much do trading fees cost me\", \"is the spread too high for scalping\", \"why is my backtest profitable but my account is not\", \"forex swap fees\", \"funding rate cost\", or is comparing brokers by cost."
license: MIT
---

# Trading Costs Check: Fees, Spread, Slippage and Swap in R

Costs are the one part of trading that is certain. Every trade pays them, win or lose. A method that looks fine before costs can lose money after them, especially on short timeframes with small stops. This skill finds every cost the user pays, from their own broker's documents, and expresses it as a fraction of the risk on one trade.

## Never guess a fee

Fees, spreads and financing rates differ by broker, account type, country, instrument and time of day, and they change. The agent must not state a figure from memory. Ask the user to open their broker's or exchange's fee page and contract specifications and paste the relevant lines, or to read the costs from a few recent trade confirmations. Confirmations show what was really paid, including slippage.

## The cost list

Go through each one and mark it as applies, does not apply, or unknown.

| Cost | When it is paid | Where to find it |
| --- | --- | --- |
| Commission | Per order or per side, fixed or per unit | Fee schedule |
| Spread | Every round trip; the gap between bid and ask | Platform quotes at the hours the user trades |
| Slippage | Market and stop orders in fast or thin markets | Compare order price to fill price on past confirmations |
| Overnight financing (swap) | Each night a leveraged position is held | Broker's financing page or the platform's instrument info |
| Short borrow fee | Holding a short stock position | Broker's borrow rate display; can change daily |
| Funding rate | Perpetual futures, at set intervals | Exchange contract page; can be positive or negative |
| Currency conversion | Trading an instrument in another currency | Account currency settings and fee schedule |
| Exchange and regulatory fees | Some stock and futures trades | Fee schedule, often listed separately |
| Platform and data fees | Monthly, not per trade | Account subscription page |
| Inactivity fees | When the account is not used | Fee schedule |

Taxes are a cost too, but tax rules depend on the country and the person. Point the user to a qualified tax professional or their tax authority; do not estimate tax.

## Convert to R

Money amounts do not tell the user whether a cost matters. Cost as a fraction of the risk on the trade does.

```text
cost_per_round_trip = commission (both sides) + spread x size + expected slippage x size
cost_in_R           = cost_per_round_trip / risk_money
```

Worked example, hypothetical numbers. A trader risks 20 per trade on a currency pair with a 10 pip stop, so 1 pip is worth 2 at that size. Spread is 1.2 pips, commission is the equivalent of 0.6 pips for the round trip, and slippage on the stop averages 0.3 pips. Total 2.1 pips = 4.20 = 0.21R per trade.

Now the same costs with a 40 pip stop: size is a quarter, so 1 pip is worth 0.50, and the cost is 2.1 x 0.50 = 1.05 = about 0.05R per trade.

Same market, same broker, same costs in pips. The tight-stop trader pays four times as much of their risk on every trade. This is the main reason short-timeframe methods are harder after costs.

## Effect on expectancy

If a method's expectancy before costs is E (in R per trade), the expectancy after costs is roughly E minus the average cost in R.

```text
before costs: 0.25R per trade
costs:        0.21R per trade
after costs:  0.04R per trade
```

A small edge that survives costs on paper may not survive a slightly worse fill or a widened spread. Ask the user to rerun their backtest or journal stats with costs doubled. If the result turns negative, the method depends on perfect execution.

## Traps

- **Spread at the wrong hour.** A spread quoted in the busiest hours can be several times wider at the open, around news or overnight. Measure it at the times the user really trades.
- **Zero-commission accounts.** No commission does not mean no cost. The cost may be in the spread or in how orders are routed and filled. Compare fills, not headlines.
- **Financing on long holds.** Swing trades held for weeks in leveraged products can pay more in financing than in spread. Add up nights held, from the journal.
- **Funding rates flip.** On perpetual futures, the rate can change sign and size quickly. Use a range from the exchange's history, not today's figure alone.
- **Backtests at mid price.** Many backtests fill at the bar close or open with no spread. Add the spread and slippage before trusting any result.
- **Partial fills and minimum fees.** A minimum commission per order makes small orders expensive. Scaling in and out in many small orders multiplies it.

## Output for the user

Give a short table of each cost with its source, the total cost in money and in R for a typical trade, the effect on the expectancy they measured, and a note of any cost still unknown. Do not recommend switching to a particular broker. If the user wants to compare brokers, give them the list above as the questions to ask each one, and remind them that regulation and the safety of client money matter as much as price; they should check the broker is authorised by the regulator where they live.
