// score.js — one job: turn a deal's two prices and verdict into numbers
// the site shows. Nothing here is typed by hand per deal: every figure is
// computed from sale and usual, so the discount can never disagree with
// the prices.
//
// Verdict tiers, from the discount alone (so a typed verdict can be
// checked against them):
//   best    — 60% off or more
//   strong  — 30–59% off
//   good    — 15–29% off
//   routine — under 15% off
// An all-time-low flag is separate: it comes from the source saying so,
// not from the size of the cut.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= deal.sale) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function savings(deal) {
  return Math.max(0, round2(deal.usual - deal.sale));
}

export function round2(n) {
  return Math.round(n * 100) / 100;
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

// The tier a discount earns, computed — used to check the typed verdict.
export function verdictFor(pct) {
  if (pct >= 60) return 'best';
  if (pct >= 30) return 'strong';
  if (pct >= 15) return 'good';
  return 'routine';
}

// Deal score, 0–100: how good the deal is, from the discount, the dollars
// saved and the verdict. A best deal or a new low earns a bonus; a routine
// sale earns none.
export function dealScore(deal) {
  const pct = discountPct(deal);
  const save = savings(deal);
  let bonus = 0;
  if (deal.verdict === 'best') bonus = 15;
  else if (deal.verdict === 'strong') bonus = 5;
  else if (deal.verdict === 'good') bonus = 2;
  if (deal.allTimeLow) bonus += 10;
  return Math.max(0, Math.min(100, Math.round(pct + Math.min(save, 400) / 10 + bonus)));
}

export const VERDICTS = {
  best: { label: 'BEST DEAL', hint: 'The deepest cut on the page — 60% off or more.' },
  strong: { label: 'STRONG PRICE', hint: 'A genuinely deep cut, not a token discount.' },
  good: { label: 'GOOD PRICE', hint: 'A real discount, worth it if you wanted it anyway.' },
  routine: { label: 'MODEST CUT', hint: 'A real discount, but a small one — nothing special.' },
};

export function verdictLabel(verdict) {
  return (VERDICTS[verdict] || VERDICTS.routine).label;
}

// The three best deals on the page, by deal score, for the top strip.
export function topDeals(deals, n = 3) {
  return deals
    .slice()
    .sort((a, b) => dealScore(b) - dealScore(a) || discountPct(b) - discountPct(a))
    .slice(0, n);
}
