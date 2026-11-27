// score.js — one job: turn a deal's two prices and verdict into numbers
// the site shows. Nothing here is typed by hand per deal: every figure is
// computed from sale and usual, so the discount can never disagree with
// the prices.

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

// Deal score, 0–100: how good the deal is, from the discount, the dollars
// saved and the verdict. A new low earns a bonus; a routine sale earns none.
export function dealScore(deal) {
  const pct = discountPct(deal);
  const save = savings(deal);
  const bonus = deal.verdict === 'new-low' ? 10 : deal.verdict === 'strong' ? 5 : 0;
  return Math.max(0, Math.min(100, Math.round(pct + Math.min(save, 400) / 10 + bonus)));
}

export const VERDICTS = {
  'new-low': { label: 'NEW LOW', hint: 'Lowest price tracked for this product.' },
  strong: { label: 'STRONG PRICE', hint: 'A genuinely deep cut, not a token discount.' },
  routine: { label: 'ROUTINE SALE', hint: 'A real discount, but a small one — nothing special.' },
};

export function verdictLabel(verdict) {
  return (VERDICTS[verdict] || VERDICTS.routine).label;
}
