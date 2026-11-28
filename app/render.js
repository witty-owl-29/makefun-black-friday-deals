// render.js — one job: turn deals into the HTML the shopper sees.
// Every figure on a card comes from score.js, so the numbers on screen
// always agree with the prices in deals.js. Cross-store lines come from
// filters.js, computed from the data — never typed.

import { rateDeal, money, topPicks, pageTotals, VERDICT_INFO } from './score.js';
import { crossStoreMap } from './filters.js';
import { CHECKED_LABEL } from './deals.js';

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const STORE_CLASS = {
  Amazon: 'st-amazon',
  'Best Buy': 'st-bestbuy',
  Target: 'st-target',
  Walmart: 'st-walmart',
  Newegg: 'st-newegg',
  'B&H': 'st-bh',
  Dell: 'st-dell',
  Lenovo: 'st-lenovo',
};

function storeClass(store) {
  return STORE_CLASS[store] || 'st-other';
}

function cardHtml(deal, others) {
  const r = rateDeal(deal);
  const info = VERDICT_INFO[r.verdict];
  const compare =
    others && others.length
      ? `<p class="xref">Also at ${others
          .map((o) => `${esc(o.store)} <b>${money(o.sale)}</b>`)
          .join(' &middot; ')}</p>`
      : '';
  const low = deal.allTimeLow
    ? '<p class="atl">&#9733; ALL-TIME LOW &mdash; lowest price the source has tracked</p>'
    : '';
  const ending = deal.endsToday
    ? '<span class="ends">Ends today</span>'
    : '';
  // Price bar: the filled part is what you pay, the rest is what you save.
  const payPct = Math.max(4, Math.round((deal.sale / deal.usual) * 100));
  return `<article class="deal" data-id="${esc(deal.id)}">
    <div class="deal-head">
      <span class="store ${storeClass(deal.store)}">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
      ${ending}
    </div>
    <h3>${esc(deal.product)}</h3>
    <p class="prices">
      <span class="now">${money(deal.sale)}</span>
      <span class="was">${money(deal.usual)}</span>
      <span class="off">&minus;${r.pct}%</span>
    </p>
    <p class="pricebar" aria-hidden="true"><span style="width:${payPct}%"></span></p>
    <p class="save">You save <b>${money(r.saved)}</b> &middot; Deal score <b>${r.score}/100</b></p>
    <p class="verdict v-${r.verdict}">${info.label}</p>
    ${low}
    <p class="note">${esc(deal.note)}</p>
    ${compare}
    <p class="proof">Checked ${esc(deal.checked || CHECKED_LABEL)}<br>Source: ${esc(deal.source)}</p>
    <a class="go" href="${esc(deal.url)}" target="_blank" rel="noopener">View deal at ${esc(deal.store)} &rarr;</a>
  </article>`;
}

export function renderDeck(deck, deals, allDeals) {
  const others = crossStoreMap(allDeals);
  if (!deals.length) {
    deck.innerHTML =
      '<p class="empty">No deals match that search. Try a different word, store or discount.</p>';
    return;
  }
  deck.innerHTML = deals.map((d) => cardHtml(d, others.get(d.id))).join('');
}

// The podium: the three highest-rated deals, big, before any scrolling.
export function renderPodium(podium, allDeals) {
  const picks = topPicks(allDeals, 3);
  podium.innerHTML =
    '<h2>Top 3 deals on the page</h2>' +
    '<div class="podium-row">' +
    picks
      .map((d, i) => {
        const r = rateDeal(d);
        return `<div class="pick">
          <span class="rank">#${i + 1}</span>
          <span class="pick-name">${esc(d.product)}</span>
          <span class="pick-store">${esc(d.store)}</span>
          <span class="pick-price">${money(d.sale)} <s>${money(d.usual)}</s> <b>&minus;${r.pct}%</b></span>
          <span class="pick-save">Save ${money(r.saved)} &middot; score ${r.score}/100</span>
        </div>`;
      })
      .join('') +
    '</div>';
}

// Hero numbers: deals, stores, total savings, average discount.
export function renderHero(hero, allDeals) {
  const t = pageTotals(allDeals);
  hero.innerHTML =
    `<div class="stat"><b>${t.count}</b><span>verified deals</span></div>` +
    `<div class="stat"><b>${t.stores}</b><span>stores</span></div>` +
    `<div class="stat"><b>${money(t.saved)}</b><span>total savings</span></div>` +
    `<div class="stat"><b>${t.avgPct}%</b><span>average discount</span></div>` +
    `<div class="stat"><b>${t.bestCount}</b><span>best deals</span></div>`;
}

// Store chips: one button per store with its deal count; clicking one
// filters the deck to that store.
export function renderChips(chipsEl, allDeals, activeStore, onPick) {
  const counts = new Map();
  for (const d of allDeals) counts.set(d.store, (counts.get(d.store) || 0) + 1);
  const stores = [...counts.keys()].sort();
  chipsEl.innerHTML =
    `<button type="button" class="chip${activeStore === 'All' ? ' on' : ''}" data-store="All">All stores (${allDeals.length})</button>` +
    stores
      .map(
        (s) =>
          `<button type="button" class="chip${activeStore === s ? ' on' : ''}" data-store="${esc(s)}">${esc(s)} (${counts.get(s)})</button>`,
      )
      .join('');
  chipsEl.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => onPick(btn.dataset.store));
  });
}

export function renderCount(countEl, shown, total) {
  countEl.textContent =
    shown === total ? `${shown} deals` : `${shown} of ${total} deals`;
}
