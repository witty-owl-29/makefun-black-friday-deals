// filters.js — one job: decide which deals match the shopper's search,
// filters and sort. Pure functions, no DOM: the same logic drives the
// page and can be reasoned about on its own.

import { discountPct, savings, dealScore } from './score.js';

export function applyFilters(deals, state) {
  const q = (state.q || '').trim().toLowerCase();
  const minPct = Number(state.minPct || 0);
  return deals.filter((deal) => {
    if (q) {
      const hay = (
        deal.product +
        ' ' +
        deal.store +
        ' ' +
        deal.category +
        ' ' +
        (deal.tags || '')
      ).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (state.category && state.category !== 'all' && deal.category !== state.category) return false;
    if (state.store && state.store !== 'all' && deal.store !== state.store) return false;
    if (discountPct(deal) < minPct) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = deals.slice();
  switch (sort) {
    case 'discount':
      return list.sort((a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a));
    case 'saving':
      return list.sort((a, b) => savings(b) - savings(a) || discountPct(b) - discountPct(a));
    case 'price-low':
      return list.sort((a, b) => a.sale - b.sale);
    case 'price-high':
      return list.sort((a, b) => b.sale - a.sale);
    case 'score':
    default:
      return list.sort((a, b) => dealScore(b) - dealScore(a) || discountPct(b) - discountPct(a));
  }
}

// Same product at another store? Returns the other listings so a card can
// show the cross-store comparison.
export function crossStoreMatches(deal, deals) {
  const key = deal.product.trim().toLowerCase();
  return deals.filter((d) => d.id !== deal.id && d.product.trim().toLowerCase() === key);
}
