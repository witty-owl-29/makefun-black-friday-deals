// rate.js — one job: turn two prices into every number a card shows.
// A deal is a row from deals.js:
//   [product, store, category, sale, usual, url, source, note, flags]
// The discount, the dollars saved, the verdict and the score are all
// derived here from sale and usual, so the numbers on a card can never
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
  const sale = deal[3];
  const usual = deal[4];
  if (!usual || usual <= sale) return 0;
  return Math.round(((usual - sale) / usual) * 100);
}

export function dollarsSaved(deal) {
  return Math.max(0, Math.round((deal[4] - deal[3]) * 100) / 100);
}

export function isAllTimeLow(deal) {
  return deal[8].includes('A');
}

export function endsToday(deal) {
  return deal[8].includes('E');
}

export function verdictOf(pct) {
  if (pct >= 60) return 'best';
  if (pct >= 30) return 'strong';
  if (pct >= 15) return 'good';
  return 'routine';
}

export const VERDICT_LABEL = {
  best: 'BEST DEAL',
  strong: 'STRONG PRICE',
  good: 'GOOD PRICE',
  routine: 'MODEST CUT',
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
  if (isAllTimeLow(deal)) bonus += 10;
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
        b.rating.saved - a.rating.saved ||
        b.rating.pct - a.rating.pct,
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
    stores: new Set(deals.map((d) => d[1])).size,
    saved: Math.round(saved * 100) / 100,
    avgPct: Math.round(avgPct * 10) / 10,
    bestCount: deals.filter((d) => verdictOf(pctOff(d)) === 'best').length,
    lowCount: deals.filter((d) => isAllTimeLow(d)).length,
    endsCount: deals.filter((d) => endsToday(d)).length,
  };
}
