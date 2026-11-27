// main.js — one job: wire the page together. Reads the controls, keeps
// the state (also reflected in the URL hash, so a filtered view is a link),
// and re-renders the grid through render.js whenever anything changes.

import { DEALS, CATEGORIES, STORES } from './deals.js';
import { applyFilters, sortDeals } from './filters.js';
import { renderGrid, renderStats, renderTop } from './render.js';

const grid = document.getElementById('grid');
const topEl = document.getElementById('top');
const statsEl = document.getElementById('stats');
const countEl = document.getElementById('count');
const searchEl = document.getElementById('search');
const categoryEl = document.getElementById('category');
const storeEl = document.getElementById('store');
const discountEl = document.getElementById('discount');
const sortEl = document.getElementById('sort');

function fillSelect(el, values, allLabel) {
  el.innerHTML =
    `<option value="all">${allLabel}</option>` +
    values.map((v) => `<option value="${v}">${v}</option>`).join('');
}

fillSelect(categoryEl, CATEGORIES, 'All categories');
fillSelect(storeEl, STORES, 'All stores');

// State lives in the URL hash (#q=airpods&cat=Audio&store=Amazon&min=40&sort=discount)
// so any filtered view can be linked to — and screenshots can show a filter working.
function readState() {
  const params = new URLSearchParams(location.hash.slice(1));
  return {
    q: params.get('q') || '',
    category: params.get('cat') || 'all',
    store: params.get('store') || 'all',
    minPct: params.get('min') || '0',
    sort: params.get('sort') || 'discount',
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.category !== 'all') params.set('cat', state.category);
  if (state.store !== 'all') params.set('store', state.store);
  if (state.minPct !== '0') params.set('min', state.minPct);
  if (state.sort !== 'discount') params.set('sort', state.sort);
  const hash = params.toString();
  history.replaceState(null, '', hash ? '#' + hash : location.pathname + location.search);
}

let state = readState();

function render() {
  const filtered = applyFilters(DEALS, state);
  const sorted = sortDeals(filtered, state.sort);
  renderGrid(grid, sorted, DEALS);
  renderStats(statsEl, sorted, DEALS);
  renderTop(topEl, DEALS);
  countEl.textContent =
    sorted.length === DEALS.length
      ? `${sorted.length} deals`
      : `${sorted.length} of ${DEALS.length} deals`;
}

function syncControls() {
  searchEl.value = state.q;
  categoryEl.value = state.category;
  storeEl.value = state.store;
  discountEl.value = state.minPct;
  sortEl.value = state.sort;
}

function update(patch) {
  state = { ...state, ...patch };
  writeState(state);
  render();
}

searchEl.addEventListener('input', () => update({ q: searchEl.value }));
categoryEl.addEventListener('change', () => update({ category: categoryEl.value }));
storeEl.addEventListener('change', () => update({ store: storeEl.value }));
discountEl.addEventListener('change', () => update({ minPct: discountEl.value }));
sortEl.addEventListener('change', () => update({ sort: sortEl.value }));
window.addEventListener('hashchange', () => {
  state = readState();
  syncControls();
  render();
});

syncControls();
render();
