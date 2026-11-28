// score.js — one job: rate a deal from its two prices.
// Everything shown on a card is derived here from sale and usual, so the
// discount, the dollars saved, the verdict and the score can never
// disagree with the prices printed next to them.
//
// Verdict rubric (discount alone, so any card can be checked by hand):
//   BEST DEAL    — 60% off or more
//   STRONG PRICE — 30–59% off
//   GOOD PRICE   — 15–29% off
//   MODEST CUT   — under 15% off
// An all-time-low flag is separate: it comes from the source saying so,
// never from the size of the cut.

export function pctOff(deal) {
  if (!deal.usual || deal.usual <= deal.sale) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function dollarsSaved(deal) {
  return Math.max(0, Math.round((deal.usual - deal.sale) * 100) / 100);
}

export function verdictOf(pct) {
  if (pct >= 60) return 'best';
  if (pct >= 30) return 'strong';
  if (pct >= 15) return 'good';
  return 'routine';
}

export const VERDICT_INFO = {
  best: {
    label: 'BEST DEAL',
    blurb: 'The deepest cut on the page \u2014 60% off or more.',
  },
  strong: {
    label: 'STRONG PRICE',
    blurb: 'A genuinely deep cut, not a token discount.',
  },
  good: {
    label: 'GOOD PRICE',
    blurb: 'A real discount, worth it if you wanted it anyway.',
  },
  routine: {
    label: 'MODEST CUT',
    blurb: 'A real discount, but a small one \u2014 nothing special.',
  },
};

// Full rating for one deal: every number the card shows, in one place.
export function rateDeal(deal) {
  const pct = pctOff(deal);
  const saved = dollarsSaved(deal);
  const verdict = verdictOf(pct);
  let bonus = 0;
  if (verdict === 'best') bonus = 15;
  else if (verdict === 'strong') bonus = 5;
  else if (verdict === 'good') bonus = 2;
  if (deal.allTimeLow) bonus += 10;
  const score = Math.max(
    0,
    Math.min(100, Math.round(pct + Math.min(saved, 400) / 10 + bonus)),
  );
  return { pct, saved, verdict, score };
}

export function money(n) {
  return (
    '$' +
    n.toLocaleString('en-US', {
      minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
      maximumFractionDigits: 2,
    })
  );
}

// The podium: the highest-rated deals on the page.
export function topPicks(deals, n = 3) {
  return deals
    .slice()
    .map((d) => ({ deal: d, rating: rateDeal(d) }))
    .sort(
      (a, b) =>
        b.rating.score - a.rating.score ||
        b.rating.pct - a.rating.pct ||
        b.rating.saved - a.rating.saved,
    )
    .slice(0, n)
    .map((x) => x.deal);
}

// Page totals for the hero band.
export function pageTotals(deals) {
  const saved = deals.reduce((sum, d) => sum + dollarsSaved(d), 0);
  const avgPct =
    deals.length === 0
      ? 0
      : deals.reduce((sum, d) => sum + pctOff(d), 0) / deals.length;
  return {
    count: deals.length,
    stores: new Set(deals.map((d) => d.store)).size,
    categories: new Set(deals.map((d) => d.category)).size,
    saved: Math.round(saved * 100) / 100,
    avgPct: Math.round(avgPct * 10) / 10,
    bestCount: deals.filter((d) => verdictOf(pctOff(d)) === 'best').length,
  };
}
