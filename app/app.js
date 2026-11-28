// app.js — one job: render the finder and run its controls.
// Reads the deal rows from deals.js, rates them with rate.js, and draws
// the stats band, the compared-prices band, the top picks and the deal
// grid. Search, category, store, discount, sort and the two checkboxes
// all filter the same list live; the state also lives in the URL hash
// (#q=, #cat=, #store=, #min=, #sort=, #atl=, #end=) so any view can be
// linked to. No network calls: everything on the page is already here.

import { CHECKED_LABEL, COMPARE, DEALS, WINDOWS } from './deals.js';
import {
  VERDICT_LABEL,
  dollarsSaved,
  endsToday,
  isAllTimeLow,
  money,
  pageTotals,
  pctOff,
  rateDeal,
  topPicks,
} from './rate.js';

const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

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

function storeChip(store) {
  return `<span class="chip ${STORE_CLASS[store] || ''}">${esc(store)}</span>`;
}

function signalBadges(deal, rating) {
  const out = [];
  if (isAllTimeLow(deal)) out.push('<span class="badge low">ALL-TIME LOW</span>');
  if (endsToday(deal)) out.push('<span class="badge end">ENDS TODAY</span>');
  out.push(`<span class="badge verdict v-${rating.verdict}">${VERDICT_LABEL[rating.verdict]}</span>`);
  return out.join(' ');
}

function dealCard(deal) {
  const r = rateDeal(deal);
  return `<article class="deal">
    <div class="deal-top">${storeChip(deal[1])}<span class="cat">${esc(deal[2])}</span>${signalBadges(deal, r)}</div>
    <h3>${esc(deal[0])}</h3>
    <p class="price"><span class="sale">${money(deal[3])}</span> <s>${money(deal[4])}</s> <span class="off">−${r.pct}%</span></p>
    <div class="meter"><span style="width:${Math.min(100, r.pct)}%"></span></div>
    <p class="save">You save <b>${money(r.saved)}</b> · Deal score <b>${r.score}/100</b></p>
    <p class="note">${esc(deal[7])}</p>
    <p class="meta">Checked ${esc(CHECKED_LABEL)} · Source: ${esc(deal[6])}</p>
    <a class="go" href="${esc(deal[5])}" target="_blank" rel="noopener">View at ${esc(deal[1])} →</a>
  </article>`;
}

function pickCard(deal, rank) {
  const r = rateDeal(deal);
  return `<article class="pick">
    <div class="pick-rank">#${rank}</div>
    <h3>${esc(deal[0])}</h3>
    <p class="pick-store">${esc(deal[1])}</p>
    <p class="price"><span class="sale">${money(deal[3])}</span> <s>${money(deal[4])}</s> <span class="off">−${r.pct}%</span></p>
    <p class="save">Save ${money(r.saved)} · score ${r.score}/100</p>
  </article>`;
}

function compareRow(row) {
  const [product, usual, prices, takeaway] = row;
  const best = Math.min(...prices.map((p) => p[1]));
  const cells = prices
    .map(
      ([store, price]) =>
        `<span class="cmp-price${price === best ? ' best' : ''}">${esc(store)} <b>${money(price)}</b>${price === best ? ' ★' : ''}</span>`,
    )
    .join('');
  return `<div class="cmp-row">
    <div class="cmp-name">${esc(product)} <span class="cmp-usual">was ${money(usual)}</span></div>
    <div class="cmp-prices">${cells}</div>
    <div class="cmp-take">${esc(takeaway)}</div>
  </div>`;
}

function readState() {
  const h = new URLSearchParams(location.hash.slice(1));
  return {
    q: (h.get('q') || '').trim().toLowerCase(),
    cat: h.get('cat') || 'all',
    store: h.get('store') || 'all',
    min: Number(h.get('min') || 0),
    sort: h.get('sort') || 'score',
    atl: h.get('atl') === '1',
    end: h.get('end') === '1',
  };
}

function writeState(s) {
  const h = new URLSearchParams();
  if (s.q) h.set('q', s.q);
  if (s.cat !== 'all') h.set('cat', s.cat);
  if (s.store !== 'all') h.set('store', s.store);
  if (s.min) h.set('min', String(s.min));
  if (s.sort !== 'score') h.set('sort', s.sort);
  if (s.atl) h.set('atl', '1');
  if (s.end) h.set('end', '1');
  const next = h.toString();
  history.replaceState(null, '', next ? '#' + next : location.pathname);
}

function applyFilters(deals, s) {
  let list = deals.filter((d) => {
    if (s.atl && !isAllTimeLow(d)) return false;
    if (s.end && !endsToday(d)) return false;
    if (s.cat !== 'all' && d[2] !== s.cat) return false;
    if (s.store !== 'all' && d[1] !== s.store) return false;
    if (s.min && pctOff(d) < s.min) return false;
    if (s.q) {
      const hay = (d[0] + ' ' + d[1] + ' ' + d[2]).toLowerCase();
      if (!hay.includes(s.q)) return false;
    }
    return true;
  });
  const key = {
    score: (a, b) =>
      rateDeal(b).score - rateDeal(a).score || dollarsSaved(b) - dollarsSaved(a),
    discount: (a, b) => pctOff(b) - pctOff(a),
    saved: (a, b) => dollarsSaved(b) - dollarsSaved(a),
    price: (a, b) => a[3] - b[3],
  }[s.sort];
  return list.sort(key);
}

function fillSelects() {
  const cats = [...new Set(DEALS.map((d) => d[2]))].sort();
  const stores = [...new Set(DEALS.map((d) => d[1]))].sort();
  $('cat').innerHTML =
    '<option value="all">All categories</option>' +
    cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  $('store').innerHTML =
    '<option value="all">All stores</option>' +
    stores.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
  const pills = stores
    .map((s) => {
      const n = DEALS.filter((d) => d[1] === s).length;
      return `<button type="button" class="pill" data-store="${esc(s)}">${esc(s)} (${n})</button>`;
    })
    .join('');
  $('pills').innerHTML =
    `<button type="button" class="pill on" data-store="all">All stores (${DEALS.length})</button>` + pills;
}

function render() {
  const s = readState();
  $('q').value = s.q;
  $('cat').value = s.cat;
  $('store').value = s.store;
  $('min').value = String(s.min);
  $('sort').value = s.sort;
  $('atl').checked = s.atl;
  $('end').checked = s.end;
  document.querySelectorAll('#pills .pill').forEach((b) => {
    b.classList.toggle('on', b.dataset.store === s.store);
  });
  const list = applyFilters(DEALS, s);
  $('count').textContent =
    list.length === DEALS.length
      ? `${DEALS.length} deals`
      : `${list.length} of ${DEALS.length} deals`;
  $('grid').innerHTML =
    list.map(dealCard).join('') ||
    '<p class="empty">No deals match those filters — clear the search or lower the discount.</p>';
}

function renderStatic() {
  const t = pageTotals(DEALS);
  $('stat-deals').textContent = t.count;
  $('stat-stores').textContent = t.stores;
  $('stat-saved').textContent = money(t.saved);
  $('stat-avg').textContent = t.avgPct + '%';
  $('stat-best').textContent = t.bestCount;
  $('stat-low').textContent = t.lowCount;
  $('checked-line').textContent = `Prices checked ${CHECKED_LABEL} — re-checked this evening after the morning round.`;
  $('windows').innerHTML = WINDOWS.map(
    ([store, text]) => `<span><b>${esc(store)}:</b> ${esc(text)}</span>`,
  ).join(' · ');
  $('compare').innerHTML = COMPARE.map(compareRow).join('');
  $('picks').innerHTML = topPicks(DEALS, 3)
    .map((d, i) => pickCard(d, i + 1))
    .join('');
}

function bind() {
  const sync = () => {
    const s = {
      q: $('q').value.trim().toLowerCase(),
      cat: $('cat').value,
      store: $('store').value,
      min: Number($('min').value),
      sort: $('sort').value,
      atl: $('atl').checked,
      end: $('end').checked,
    };
    writeState(s);
    render();
  };
  ['q', 'cat', 'store', 'min', 'sort', 'atl', 'end'].forEach((id) => {
    $(id).addEventListener('input', sync);
    $(id).addEventListener('change', sync);
  });
  $('pills').addEventListener('click', (e) => {
    const b = e.target.closest('.pill');
    if (!b) return;
    $('store').value = b.dataset.store;
    sync();
  });
  window.addEventListener('hashchange', render);
}

fillSelects();
renderStatic();
bind();
render();
