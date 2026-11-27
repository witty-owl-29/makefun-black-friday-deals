// render.js — one job: turn deals into the HTML the shopper sees.
// Every figure on a card comes from score.js, so the numbers on screen
// always agree with the prices in deals.js.

import { discountPct, savings, dealScore, money, verdictLabel, topDeals } from './score.js';
import { crossStoreMatches } from './filters.js';
import { CHECKED_LABEL } from './deals.js';

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function cardHtml(deal, allDeals) {
  const pct = discountPct(deal);
  const save = savings(deal);
  const score = dealScore(deal);
  const others = crossStoreMatches(deal, allDeals);
  const compare = others.length
    ? `<p class="compare">Also at ${others
        .map((o) => `${esc(o.store)} — <strong>${money(o.sale)}</strong>`)
        .join(' · ')}</p>`
    : '';
  const low = deal.allTimeLow
    ? '<p class="alltime">★ ALL-TIME LOW — lowest price tracked for this product</p>'
    : '';
  return `<article class="card" data-id="${esc(deal.id)}">
    <div class="card-top"><span class="store">${esc(deal.store)}</span><span class="cat">${esc(
    deal.category,
  )}</span></div>
    <h3>${esc(deal.product)}</h3>
    <p class="price"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(
    deal.usual,
  )}</span><span class="pct">−${pct}%</span></p>
    <p class="save">You save ${money(save)}</p>
    <p class="verdict verdict-${esc(deal.verdict)}">${verdictLabel(deal.verdict)}</p>
    ${low}
    <p class="note">${esc(deal.note)}</p>
    <p class="score"><span>Deal score ${score}/100</span><span class="meter"><span style="width:${score}%"></span></span></p>
    ${compare}
    <p class="checked">Checked ${esc(deal.checked || CHECKED_LABEL)}<br>Source: ${esc(deal.source)}</p>
    <a class="deal-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View deal at ${esc(
    deal.store,
  )} →</a>
  </article>`;
}

export function renderGrid(grid, deals, allDeals) {
  if (!deals.length) {
    grid.innerHTML =
      '<p class="empty">No deals match that search. Try a different word, store or discount.</p>';
    return;
  }
  grid.innerHTML = deals.map((d) => cardHtml(d, allDeals)).join('');
}

// The top-3 strip: the three highest-scoring deals, so the best bargains
// are visible before any scrolling or filtering.
export function renderTop(topEl, allDeals) {
  const top = topDeals(allDeals, 3);
  topEl.innerHTML =
    '<h2>Best deals on the page</h2>' +
    top
      .map(
        (d, i) =>
          `<div class="top-deal"><span class="top-rank">#${i + 1}</span><span class="top-name">${esc(
            d.product,
          )}</span><span class="top-store">${esc(d.store)}</span><span class="top-price">${money(
            d.sale,
          )} <s>${money(d.usual)}</s> <b>−${discountPct(d)}%</b></span><span class="top-save">Save ${money(
            savings(d),
          )}</span></div>`,
      )
      .join('');
}

export function renderStats(statsEl, deals, allDeals) {
  const totalSave = allDeals.reduce((sum, d) => sum + savings(d), 0);
  const stores = new Set(allDeals.map((d) => d.store)).size;
  const cats = new Set(allDeals.map((d) => d.category)).size;
  const best = topDeals(allDeals, 1)[0];
  statsEl.innerHTML =
    `<strong>${allDeals.length} verified deals</strong>` +
    ` · <strong>${stores} stores</strong>` +
    ` · <strong>${cats} categories</strong>` +
    ` · <strong>${money(totalSave)} total savings</strong>` +
    ` · Best cut: <strong>${esc(best.product)} −${discountPct(best)}%</strong>` +
    ` · Showing <strong>${deals.length}</strong>` +
    ` · Prices checked ${esc(CHECKED_LABEL)}`;
}
