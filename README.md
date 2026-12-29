# Trading Skills: 18 agent skills for learning traders who want a written plan, a risk limit, a fair backtest and a journal they can count

**Trading Skills is a free, open-source collection of 18 agent skills for people learning to trade: reading charts, sizing positions, setting loss limits, backtesting fairly and keeping a journal that can be measured. Each skill is a SKILL.md file that teaches an agent the order of work, the traps and the checks for one trading task. They use the open Agent Skills format, so they work in Claude Code, Codex, Cursor and other agents.**

[![CI](https://github.com/asimcreative/trading-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/trading-skills/actions/workflows/ci.yml) [![Skills: 18](https://img.shields.io/badge/skills-18-0c6b4e.svg)](#all-18-skills) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**[Browse and search the skills on the website](https://asimcreative.github.io/trading-skills/)**

> **Note:** These skills are for education and practice. They are not financial advice, they do not recommend any trade, and no method removes the risk of losing money. Rules on trading, margin and tax differ by country; check official sources and talk to a licensed professional before risking real money.

## Install

Choose skills from a list, for any supported agent (needs Node.js 22 or newer):

```bash
npx skills add asimcreative/trading-skills
```

Install one skill by name:

```bash
npx skills add asimcreative/trading-skills --skill position-size-calculator
```

In Claude Code, add the marketplace once, then install the plugin:

```text
/plugin marketplace add asimcreative/trading-skills
/plugin install trading-skills@trading-skills
```

To install by hand, copy a folder from `skills/` into your agent's skills folder, for example `.claude/skills/`.

## All 18 skills

| Skill | What it does |
| --- | --- |
| [backtest-design](skills/backtest-design/SKILL.md) | Designs a fair backtest before any results are seen: an exact rule set, clean and adjusted data, realistic fills and costs, an in-sample and out-of-sample split fixed in advance, and guards against look-ahead, survivorship and overfitting, with a small bar-loop example. |
| [backtest-results-review](skills/backtest-results-review/SKILL.md) | Reviews backtest or forward-test results the way a sceptic would: sample size and margin of error, expectancy after costs, dependence on a few big trades, parameter sensitivity, results by market condition, out-of-sample decay, reshuffled drawdowns and the number of variants tried. |
| [candlestick-chart-reading](skills/candlestick-chart-reading/SKILL.md) | Teaches how to read candlestick and bar charts from the raw data up: open, high, low, close, wicks, bodies, gaps, timeframe choice and chart settings, then how to describe a chart in plain words instead of naming patterns. |
| [drawdown-recovery-plan](skills/drawdown-recovery-plan/SKILL.md) | Guides a trader through a drawdown or a bad loss: stop trading first, measure the damage in R, tell normal variance from a broken method from broken discipline, cut size on a ladder, spot tilt and revenge trading, and set written conditions to return. |
| [indicator-reading](skills/indicator-reading/SKILL.md) | Explains what common chart indicators actually compute (moving averages, RSI, MACD, stochastics, ATR, Bollinger Bands, volume, VWAP), groups them by the question they answer, spots redundant or repainting indicators, and turns indicator ideas into exact, testable rules. |
| [manual-backtest-replay](skills/manual-backtest-replay/SKILL.md) | Runs a hand backtest on a chart in bar replay mode for a discretionary setup, with random start dates, hidden future bars, a log row for every signal including skipped ones, screenshots, session limits and a blind second pass to catch hindsight. |
| [paper-trading-practice](skills/paper-trading-practice/SKILL.md) | Sets up demo or paper trading as deliberate practice: a demo balance that matches the planned real account, realistic costs and fills, a staged programme with goals about rule-following rather than profit, drills, and written conditions the trader sets before moving to a small live account. |
| [position-size-calculator](skills/position-size-calculator/SKILL.md) | Works out how many shares, lots, contracts or coins to trade so that a loss at the stop equals a fixed part of the account, with fees, rounding, currency conversion, gap risk and margin checked. |
| [pre-trade-checklist](skills/pre-trade-checklist/SKILL.md) | Builds a short yes-or-no checklist from the trader's own plan and walks a trade idea through it before any order goes in, covering setup match, stop, size, limits, events and state of mind. |
| [risk-limits-setup](skills/risk-limits-setup/SKILL.md) | Sets a trader's written loss limits (risk per trade, total open risk, daily, weekly and peak-to-trough drawdown limits) and the exact action each one forces, using drawdown and losing-streak arithmetic. |
| [stop-loss-placement](skills/stop-loss-placement/SKILL.md) | Places a stop loss at the price that proves the trade idea wrong, using chart structure plus a volatility buffer, then picks the order type (stop-market, stop-limit, trailing) and checks gaps, spread and the reward left. |
| [support-resistance-mapping](skills/support-resistance-mapping/SKILL.md) | Marks support and resistance as zones rather than thin lines, starting on the higher timeframe, using swing points, prior session highs and lows, gaps and round numbers, keeps the map short, and records it before the session so hindsight cannot redraw it. |
| [trade-journal-review](skills/trade-journal-review/SKILL.md) | Runs a weekly or monthly review of a trade journal that separates decision quality from outcome, prices each rule break in R, finds the one habit worth changing next, and writes a short review note, without rewriting the plan after every bad week. |
| [trade-journal-setup](skills/trade-journal-setup/SKILL.md) | Sets up a trade journal that can be analysed later: fixed columns in a spreadsheet or CSV, results in R, a closed list of setup and mistake tags, plan-compliance and emotion fields, screenshot naming, and when each field is filled. |
| [trade-statistics-calculator](skills/trade-statistics-calculator/SKILL.md) | Computes trading statistics from a journal or backtest trade list (R multiples, win rate, average win and loss, expectancy with a margin of error, profit factor, drawdown in R, losing streaks), overall and per setup, with a small read-only script and the formulas to do it by hand. |
| [trading-costs-check](skills/trading-costs-check/SKILL.md) | Lists every cost a trade pays (commission, spread, slippage, overnight financing, short borrow, funding rates, currency conversion, platform and data fees) and converts them into R per trade so the trader sees how costs change a strategy's result. |
| [trading-plan-writer](skills/trading-plan-writer/SKILL.md) | Helps a learner write a short, testable trading plan that covers markets, timeframes, exact setups, entry and exit rules, risk per trade, loss limits, a daily routine and a review schedule. |
| [trend-structure-analysis](skills/trend-structure-analysis/SKILL.md) | Classifies a market as trending up, trending down or ranging with a written swing-point rule, tracks when that structure breaks, lines up two timeframes, and uses a moving average only as a filter. |

## Good skills to try first

| Your problem | Skill |
| --- | --- |
| I have an entry and a stop. How many shares or lots should I trade? | [position-size-calculator](skills/position-size-calculator/SKILL.md) |
| I don't have written rules and I keep changing strategy. | [trading-plan-writer](skills/trading-plan-writer/SKILL.md) |
| My backtest looks great. Can I trust it? | [backtest-results-review](skills/backtest-results-review/SKILL.md) |
| I lost a lot this week and want to win it back. | [drawdown-recovery-plan](skills/drawdown-recovery-plan/SKILL.md) |
| I keep a journal but don't know what it tells me. | [trade-journal-review](skills/trade-journal-review/SKILL.md) |
| Where should my stop loss go, and why does it keep getting hit? | [stop-loss-placement](skills/stop-loss-placement/SKILL.md) |

## Who it is for

For beginners and self-taught traders who practise on demo or small accounts, and for anyone who wants an agent to check their numbers instead of cheering them on. You get skills that turn a loose idea into testable rules, size every trade from the stop, put hard limits on bad days, test setups without hindsight, and review a journal by decision quality rather than by luck. The skills never give buy or sell calls and never place orders; they help you follow and test your own plan.

## How a skill works

1. The agent sees only the name and description of each installed skill.
2. When your request matches a description, the agent loads the full instructions.
3. The agent follows the steps, checks the result, and tells you what it did and what it could not check.

You can also name a skill yourself: "Use the position-size-calculator skill."

## What is in each skill

- **A clear trigger:** the situations and the words people use when they need it.
- **The order of work:** what to find out first and what to do next.
- **Known traps:** the mistakes that cause real problems.
- **Proof:** how to check that the result is right.
- **Limits:** what needs your decision or approval, and what the agent must not guess.

## Quality checks

`npm test` runs on every change. It checks the format of every skill, every relative link, the syntax of code samples, filler wording and promises that cannot be kept, and how much text any two skills share. It cannot prove that advice fits your situation, so review what your agent does.

## FAQ

### How much should I risk per trade?

There is no single right number. Many educators describe risking a small fixed fraction of the account per trade so that a long losing streak stays survivable; the risk-limits-setup skill shows what a streak of losses costs at different risk levels so you can choose your own.

### How do I calculate position size?

Decide the money you accept losing if the stop is hit, then divide it by the loss per unit between entry and stop, including the contract or lot multiplier and costs. Round down to the size your broker allows, and recheck that the loss at the stop stays within your limit.

### How many trades do I need to know if a strategy works?

It depends on how spread out the results are. The margin of error on average R per trade shrinks with the square root of the number of trades, so small samples of 20 or 30 trades usually cannot tell a small edge from luck; the trade-statistics-calculator skill shows the range for your own trades.

### What is expectancy in trading?

Expectancy is the average result per trade measured in R, where R is the amount risked. It equals win rate times average win plus loss rate times average loss, and it has to stay positive after costs for a method to have made money in the sample tested.

### Is paper trading worth it?

It is useful for learning order types, following rules and building a first sample of trades without losing money. It does not reproduce real fills or the stress of real losses, so live results are usually worse, and many people start live with much smaller risk than they plan to use later.

### Can these skills tell me what to buy or sell?

No. They do not give trade calls, forecasts or promises of profit, and they never place orders. They help you write, test and follow your own rules, and they tell you to confirm anything involving real money with a licensed professional.

### What are agent skills?

An agent skill is a folder with a SKILL.md file: a short description that says when it applies, and instructions for doing one kind of task well. The agent reads the full instructions only when your request matches the description.

### Which tools can use these skills?

Any agent that supports the open Agent Skills format, including Claude Code, Codex, Cursor and GitHub Copilot. The files are plain Markdown, so you can also paste one into any chat assistant.

### Are these skills free for commercial work?

Yes. The MIT license covers personal, client and commercial use.

### Can I suggest or fix a skill?

Yes. Open an issue or a pull request at https://github.com/asimcreative/trading-skills. Corrections with a source are the most welcome.

## See also

- [web-dev-skills](https://github.com/asimcreative/web-dev-skills): 410 agent skills for web developers
- [More open-source projects by the author](https://github.com/asimcreative)

If a skill saved you time, a star helps other people find it.

## License and author

[MIT](LICENSE). Made by [Muhammad Asim Saleem](https://www.asimsaleem.dev), a full-stack developer from Karachi, Pakistan.
