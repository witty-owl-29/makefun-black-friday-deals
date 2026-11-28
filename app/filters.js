// filters.js — one job: narrow the deal list to what the shopper asked
// for, and order it. Search, category, store, minimum discount, the two
// quick toggles (best deals only, ending today) and the sort all live
// here, so the page never filters in two places at once.
//
// State shape (also read from and written to the URL hash, so a filtered
// view can be shared):
//   { q, category, store, minPct, sort, bestOnly, endingSoon }
// sort keys: 'score' | 'discount' | 'saving' | 'priceLow' | 'priceHigh'
//   | 'ending' (ending-today deals first, then by score)

import { pctOff, dollarsSaved, rateDeal, verdictOf } from './score.js';

export const SORTS = {
  score: 'Best deal score',
  discount: 'Biggest discount',
  saving: 'Biggest saving',
  priceLow: 'Lowest price',
  priceHigh: 'Highest price',
  ending: 'Ending soonest',
};

export function defaultState() {
  return {
    q: '',
    category: 'All',
    store: 'All',
    minPct: 0,
    sort: 'score',
    bestOnly: false,
    endingSoon: false,
  };
}

function textMatches(deal, q) {
  if (!q) return true;
  const hay = [
    deal.product,
    deal.store,
    deal.category,
    deal.tags || '',
    deal.note || '',
  ]
    .join(' ')
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

export function applyFilters(deals, state) {
  return deals.filter((deal) => {
    if (!textMatches(deal, state.q)) return false;
    if (state.category !== 'All' && deal.category !== state.category)
      return false;
    if (state.store !== 'All' && deal.store !== state.store) return false;
    if (pctOff(deal) < state.minPct) return false;
    if (state.bestOnly && verdictOf(pctOff(deal)) !== 'best') return false;
    if (state.endingSoon && !deal.endsToday) return false;
    return true;
  });
}

const SORTERS = {
  score: (a, b) => rateDeal(b).score - rateDeal(a).score,
  discount: (a, b) => pctOff(b) - pctOff(a),
  saving: (a, b) => dollarsSaved(b) - dollarsSaved(a),
  priceLow: (a, b) => a.sale - b.sale,
  priceHigh: (a, b) => b.sale - a.sale,
  ending: (a, b) =>
    (b.endsToday ? 1 : 0) - (a.endsToday ? 1 : 0) ||
    rateDeal(b).score - rateDeal(a).score,
};

export function sortDeals(deals, sortKey) {
  const sort = SORTERS[sortKey] || SORTERS.score;
  return deals
    .slice()
    .sort((a, b) => sort(a, b) || a.product.localeCompare(b.product));
}

// Cross-store comparison: for each product name, the other stores that
// carry it and their prices — computed from the data, never typed. Used
// to print "Also at Target $149.99" on a card.
export function crossStoreMap(deals) {
  const byProduct = new Map();
  for (const deal of deals) {
    const key = deal.product.toLowerCase();
    if (!byProduct.has(key)) byProduct.set(key, []);
    byProduct.get(key).push(deal);
  }
  const out = new Map();
  for (const [key, list] of byProduct) {
    if (list.length < 2) continue;
    for (const deal of list) {
      out.set(
        deal.id,
        list
          .filter((other) => other.id !== deal.id)
          .sort((a, b) => a.sale - b.sale),
      );
    }
  }
  return out;
}

// Read the filter state back out of location.hash, e.g.
// #q=tv&store=Best+Buy&min=50&sort=discount&best=1&ending=1
export function stateFromHash(hash) {
  const state = defaultState();
  const params = new URLSearchParams((hash || '').replace(/^#/, ''));
  if (params.has('q')) state.q = params.get('q');
  if (params.has('cat')) state.category = params.get('cat');
  if (params.has('store')) state.store = params.get('store');
  if (params.has('min')) state.minPct = Number(params.get('min')) || 0;
  if (params.has('sort') && SORTS[params.get('sort')])
    state.sort = params.get('sort');
  if (params.get('best') === '1') state.bestOnly = true;
  if (params.get('ending') === '1') state.endingSoon = true;
  return state;
}

export function stateToHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.category !== 'All') params.set('cat', state.category);
  if (state.store !== 'All') params.set('store', state.store);
  if (state.minPct > 0) params.set('min', String(state.minPct));
  if (state.sort !== 'score') params.set('sort', state.sort);
  if (state.bestOnly) params.set('best', '1');
  if (state.endingSoon) params.set('ending', '1');
  return params.toString();
}
