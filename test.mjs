import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateX402Price,
  calculateNewsletterSponsor,
  calculateSlaBond,
} from './pricing_engine.mjs';

test('calculateX402Price computes positive margin and break-even', () => {
  const res = calculateX402Price({
    costPerCallUsd: 0.0005,
    targetMarginPct: 75,
    callsPerMonth: 10000,
    proMonthlyUsd: 19,
  });
  assert.equal(res.x402PriceUsd, 0.002);
  assert.equal(res.grossMonthlyUsd, 20);
  assert.equal(res.totalCostUsd, 5);
  assert.equal(res.netMonthlyUsd, 15);
  assert.equal(res.stripeBreakEvenCalls, 9500);
});

test('calculateNewsletterSponsor computes slot price and monthly revenue', () => {
  const res = calculateNewsletterSponsor({
    subscribers: 2000,
    openRatePct: 50,
    cpmUsd: 40,
    slotsPerIssue: 2,
    issuesPerMonth: 4,
  });
  assert.equal(res.opensPerIssue, 1000);
  assert.equal(res.slotPriceUsd, 40);
  assert.equal(res.monthlySponsorRevenueUsd, 320);
  assert.equal(res.suggestedProTierUsd, 9);
});

test('calculateSlaBond computes bond yield and downtime budget', () => {
  const res = calculateSlaBond({
    monthlyRevenueUsd: 250,
    bondStakeUsd: 25,
    uptimeTargetPct: 99.5,
  });
  assert.equal(res.monthlyYieldOnBondPct, 1000);
  assert.equal(res.maxAllowedDowntimeMins, 216);
});
