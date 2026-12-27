---
name: x402-pricing-calculator
description: Run unit-economics, x402 micropayment, Stripe tiering, newsletter sponsorship, and compute-wager SLA bond pricing audits.
---

# x402 & SaaS Pricing Audit Skill

Use `pricing_engine.mjs` to price any API, CLI, or media product:
- `calculateX402Price({ costPerCallUsd, targetMarginPct, callsPerMonth, proMonthlyUsd })`
- `calculateNewsletterSponsor({ subscribers, openRatePct, cpmUsd, slotsPerIssue, issuesPerMonth })`
- `calculateSlaBond({ monthlyRevenueUsd, bondStakeUsd, uptimeTargetPct })`

## Rules of Thumb
1. Never leave a production API `free` forever: keep a rate-limited playground free, meter batch/CI/API calls via `x402` ($0.001–$0.005/call), and offer a Stripe Pro tier ($19–$49/mo) for teams.
2. Newsletters with >1,000 readers should sell 1–2 sponsorship slots per issue at $30–$50 CPM on opens.
3. Back high-value APIs with a `compute-wager` SLA bond to justify premium pricing.
