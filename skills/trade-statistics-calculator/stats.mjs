#!/usr/bin/env node
// Trade statistics from a journal CSV. Read only: it never changes the file.
// Usage: node stats.mjs journal.csv [--by setup] [--account demo] [--skipped]
// Uses the r_multiple column when present, otherwise computes R from
// direction, entry, stop, exit, size, point_value and fees.
// Rows with exit_reason=skipped or taken=no are signals that were not traded.
// They are left out, unless --skipped is given: then only they are counted,
// so the result of the skipped signals can be priced on its own.
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
let file, groupBy, account, onlySkipped = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--by') groupBy = args[++i];
  else if (args[i] === '--account') account = args[++i];
  else if (args[i] === '--skipped') onlySkipped = true;
  else file ??= args[i];
}
if (!file) {
  console.error('Usage: node stats.mjs journal.csv [--by setup] [--account demo] [--skipped]');
  process.exit(1);
}

function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim() !== ''));
}

const num = (v) => (v === undefined || v.trim() === '' ? NaN : Number(v));

function rOf(t) {
  const given = num(t.r_multiple);
  if (Number.isFinite(given)) return given;
  const entry = num(t.entry), stop = num(t.stop), exit = num(t.exit), size = num(t.size);
  const pv = Number.isFinite(num(t.point_value)) ? num(t.point_value) : 1;
  const fees = Number.isFinite(num(t.fees)) ? num(t.fees) : 0;
  const dir = (t.direction ?? '').trim().toLowerCase() === 'short' ? -1 : 1;
  const risk = Math.abs(entry - stop) * size * pv;
  if (![entry, stop, exit, size].every(Number.isFinite) || risk === 0) return NaN;
  return ((exit - entry) * dir * size * pv - fees) / risk;
}

function summarise(rs) {
  const n = rs.length;
  if (!n) return null;
  const wins = rs.filter((r) => r > 0), losses = rs.filter((r) => r < 0);
  const sum = (a) => a.reduce((s, x) => s + x, 0);
  const mean = sum(rs) / n;
  const sd = n > 1 ? Math.sqrt(sum(rs.map((r) => (r - mean) ** 2)) / (n - 1)) : NaN;
  const se = sd / Math.sqrt(n);
  let equity = 0, peak = 0, maxDd = 0, streak = 0, worstStreak = 0;
  for (const r of rs) {
    equity += r;
    peak = Math.max(peak, equity);
    maxDd = Math.max(maxDd, peak - equity);
    streak = r < 0 ? streak + 1 : 0;
    worstStreak = Math.max(worstStreak, streak);
  }
  return {
    trades: n,
    winRate: wins.length / n,
    avgWin: wins.length ? sum(wins) / wins.length : 0,
    avgLoss: losses.length ? sum(losses) / losses.length : 0,
    expectancy: mean,
    range: [mean - 2 * se, mean + 2 * se],
    profitFactor: losses.length ? sum(wins) / -sum(losses) : Infinity,
    totalR: equity,
    maxDrawdownR: maxDd,
    longestLosingStreak: worstStreak,
  };
}

const f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : 'n/a');
function print(label, s) {
  if (!s) return;
  console.log(`\n${label}`);
  console.log(`  trades               ${s.trades}`);
  console.log(`  win rate             ${f(s.winRate * 100, 1)}%`);
  console.log(`  average win          ${f(s.avgWin)}R`);
  console.log(`  average loss         ${f(s.avgLoss)}R`);
  console.log(`  expectancy           ${f(s.expectancy)}R per trade`);
  console.log(`  rough range (2 SE)   ${s.trades > 1 ? `${f(s.range[0])}R to ${f(s.range[1])}R` : 'n/a (needs 2 or more trades)'}`);
  console.log(`  profit factor        ${Number.isFinite(s.profitFactor) ? f(s.profitFactor) : 'n/a (no losing trades)'}`);
  console.log(`  total                ${f(s.totalR)}R`);
  console.log(`  max drawdown         ${f(s.maxDrawdownR)}R`);
  console.log(`  longest losing run   ${s.longestLosingStreak}`);
  if (s.trades < 30) console.log('  note: small sample, the range above is wide for a reason');
}

const [header, ...lines] = parseCsv(readFileSync(file, 'utf8'));
const cols = header.map((h) => h.trim().toLowerCase());
let skipped = 0;
const trades = [];
const accounts = new Set();
for (const line of lines) {
  const t = Object.fromEntries(cols.map((c, i) => [c, line[i] ?? '']));
  const notTaken = (t.exit_reason ?? '').trim().toLowerCase() === 'skipped'
    || (t.taken ?? '').trim().toLowerCase() === 'no';
  if (notTaken !== onlySkipped) continue;
  if (account && (t.account ?? '').trim() !== account) continue;
  accounts.add((t.account ?? '').trim());
  const r = rOf(t);
  if (!Number.isFinite(r)) { skipped++; continue; }
  trades.push({ ...t, r });
}

const label = onlySkipped ? 'Skipped signals (not traded)' : 'All trades';
print(`${label}${account ? ` (account: ${account})` : ''}`, summarise(trades.map((t) => t.r)));
if (!account && accounts.size > 1) {
  console.log(`\nwarning: ${accounts.size} accounts are mixed (${[...accounts].map((a) => a || '(blank)').join(', ')}); use --account to keep one`);
}
if (groupBy) {
  const groups = new Map();
  for (const t of trades) {
    const key = (t[groupBy] ?? '').trim() || '(blank)';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(t.r);
  }
  for (const [key, rs] of [...groups].sort((a, b) => a[0].localeCompare(b[0]))) print(`${groupBy} = ${key}`, summarise(rs));
}
if (skipped) console.log(`\n${skipped} row(s) left out: missing prices, size or R`);
