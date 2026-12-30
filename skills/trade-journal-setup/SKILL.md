---
name: trade-journal-setup
description: "Sets up a trading journal that can be analysed later: a spreadsheet or CSV template with fixed columns, results in R, closed lists of setup and mistake tags, plan-compliance and emotion fields, screenshot naming and when to fill each field. Use when someone asks \"how to keep a trading journal\", \"trading journal template\", \"trading journal spreadsheet\", \"what to write in a trading journal\", \"trade log columns\", or has months of trades and no usable record."
license: MIT
---

# Trading Journal Template and Setup

A trade journal is only useful if it can be counted. Free-text diaries feel productive but cannot answer "which setup makes money" or "what do my rule breaks cost". This skill sets up a journal with fixed columns and fixed tag lists, so the trade-journal-review and trade-statistics-calculator skills can work on it later. It starts with [journal-template.csv](journal-template.csv).

## Ask before building

- Where will it live: a spreadsheet, a CSV file, a notes app? A spreadsheet is the easiest place to start and exports to CSV.
- Does their platform export trade history? If so, the journal can import fills and the user adds the judgement fields. Ask them to export it themselves and share a sample with account numbers removed.
- Which setups are in their plan? These become the setup tag list.
- Demo, live or both? Keep an `account` column so they are never mixed by accident.
- If the user wants the agent to create or change a journal file, confirm the file name and location first, and never overwrite an existing journal. Make a new file or a copy.

## The columns

| Column | Filled | Notes |
| --- | --- | --- |
| id | entry | Running number; never reused |
| date_open, time_open, date_close, time_close | entry / exit | One time zone for everything; write it in the file name or a header note |
| account | entry | demo, live, or an account nickname (never the account number) |
| instrument, timeframe | entry | Same spelling every time |
| setup | entry | From the closed list only |
| direction | entry | long or short |
| entry, stop, target | entry | The planned values at entry; the stop is the original one, even if it moves later |
| exit, exit_reason | exit | From the closed exit list below; `skipped` for a valid setup that was not taken |
| size, point_value, fees | entry / exit | point_value is 1 for shares and coins; the contract value per point for futures and CFDs |
| result_money | exit | Net of all costs |
| r_multiple | exit | result_money divided by the planned money risk |
| checklist_score | entry | From pre-trade-checklist, for example 10/12 |
| followed_plan | exit | yes or no, for the whole trade |
| mistake_tag | exit | From the closed list; "none" if none |
| emotion_before, emotion_after | entry / exit | 1 to 5 scale, defined below |
| screenshot_entry, screenshot_exit | entry / exit | File names |
| notes | any time | Short. One fact and one thought |

Keep the original stop even if the trade was managed differently. R must be measured against the risk that was planned, or it loses its meaning.

## Closed tag lists

Tags only work if the same thing is always called the same name. Agree on the lists with the user and put them on a second sheet.

```text
SETUPS (from the plan)
  pullback-trend, range-edge-fade, breakout-retest     (examples; use the plan's names)

EXIT REASONS
  stop, target, trail, time, manual-plan, manual-off-plan, error, skipped

MISTAKES
  none, early-entry, chased-entry, no-setup, moved-stop-wider, oversized,
  exit-early-fear, held-past-exit, revenge-trade, ignored-news-rule, order-error

EMOTION (1 to 5)
  1 calm and focused  2 slightly tense  3 noticeably anxious or excited
  4 strong urge to act  5 acting on impulse
```

New tags are added only at the plan review, not on the day.

## Example row

Hypothetical values that show the format:

```text
id=37, date_open=2026-03-04, time_open=10:15, date_close=2026-03-04, time_close=13:40,
account=demo, instrument=XYZ, timeframe=15m, setup=pullback-trend, direction=long,
entry=52.40, stop=51.60, target=54.00, exit=51.60, size=60, point_value=1, fees=2.00,
result_money=-50.00, r_multiple=-1.04, exit_reason=stop, checklist_score=12/12,
followed_plan=yes, mistake_tag=none, emotion_before=1, emotion_after=2,
screenshot_entry=037-entry.png, screenshot_exit=037-exit.png,
notes=Clean setup, lost to a sector-wide drop. Would take again.
```

Note: planned risk = (52.40 - 51.60) x 60 = 48. Result -48 - 2 fees = -50. R = -50 / 48 = -1.04.

## When to fill each field

- **At entry:** everything up to emotion_before, and the entry screenshot. Do this before the trade can move far, so the entry thinking is not rewritten by the outcome.
- **At exit:** exit fields, result, followed_plan, mistake_tag, emotion_after, exit screenshot.
- **Skipped trades:** add a row with `exit_reason=skipped` and the reason in notes. Valid setups that were skipped matter for review. The statistics script leaves these rows out of the main result.
- **End of day:** check no row is half empty.

## Screenshots

Name them with the id, for example `037-entry.png`. Show the entry timeframe with the plan's levels drawn, and one higher-timeframe view. Do not crop out the time axis. Keep them in one folder next to the journal.

## Checks on a new journal

- Paste three real or practice trades and compute R by hand. Compare with the sheet's formula.
- Filter by setup and by mistake tag. If any value appears that is not in the lists, fix the list or the row.
- Confirm no personal or account identifiers are in the file, especially if the user plans to share it for feedback.

The journal is the user's record. The agent can design it, check formulas and read exports the user provides; it does not log in to broker accounts to fetch data.
