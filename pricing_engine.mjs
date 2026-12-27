export function calculateX402Price({
  costPerCallUsd = 0.0003,
  targetMarginPct = 70,
  callsPerMonth = 50000,
  proMonthlyUsd = 19,
} = {}) {
  const cost = Math.max(0, Number(costPerCallUsd) || 0);
  const margin = Math.min(95, Math.max(5, Number(targetMarginPct) || 70)) / 100;
  const calls = Math.max(1, Math.floor(Number(callsPerMonth) || 1));
  const proPrice = Math.max(1, Number(proMonthlyUsd) || 19);

  const rawPrice = cost / (1 - margin);
  const x402PriceUsd = Math.max(0.0005, Math.ceil(rawPrice * 10000) / 10000);
  const grossMonthlyUsd = Number((x402PriceUsd * calls).toFixed(2));
  const totalCostUsd = Number((cost * calls).toFixed(2));
  const netMonthlyUsd = Number((grossMonthlyUsd - totalCostUsd).toFixed(2));
  const stripeBreakEvenCalls = Math.ceil(proPrice / x402PriceUsd);

  return {
    x402PriceUsd,
    grossMonthlyUsd,
    totalCostUsd,
    netMonthlyUsd,
    proMonthlyUsd: proPrice,
    stripeBreakEvenCalls,
  };
}

export function calculateNewsletterSponsor({
  subscribers = 2500,
  openRatePct = 45,
  cpmUsd = 35,
  slotsPerIssue = 2,
  issuesPerMonth = 4,
} = {}) {
  const subs = Math.max(100, Math.floor(Number(subscribers) || 100));
  const openRate = Math.min(100, Math.max(5, Number(openRatePct) || 45)) / 100;
  const cpm = Math.max(5, Number(cpmUsd) || 35);
  const slots = Math.max(1, Math.floor(Number(slotsPerIssue) || 1));
  const issues = Math.max(1, Math.floor(Number(issuesPerMonth) || 1));

  const opensPerIssue = Math.round(subs * openRate);
  const slotPriceUsd = Number(((opensPerIssue / 1000) * cpm).toFixed(2));
  const monthlySponsorRevenueUsd = Number((slotPriceUsd * slots * issues).toFixed(2));
  const suggestedProTierUsd = subs >= 5000 ? 15 : 9;

  return {
    opensPerIssue,
    slotPriceUsd,
    monthlySponsorRevenueUsd,
    suggestedProTierUsd,
  };
}

export function calculateSlaBond({
  monthlyRevenueUsd = 500,
  bondStakeUsd = 25,
  uptimeTargetPct = 99.5,
} = {}) {
  const rev = Math.max(0, Number(monthlyRevenueUsd) || 0);
  const stake = Math.max(1, Number(bondStakeUsd) || 1);
  const uptime = Math.min(99.99, Math.max(90, Number(uptimeTargetPct) || 99.5));

  const monthlyYieldOnBondPct = Number(((rev / stake) * 100).toFixed(1));
  const maxAllowedDowntimeMins = Number((((100 - uptime) / 100) * 43200).toFixed(1));

  return {
    monthlyRevenueUsd: rev,
    bondStakeUsd: stake,
    uptimeTargetPct: uptime,
    monthlyYieldOnBondPct,
    maxAllowedDowntimeMins,
  };
}
