// main.js — one job: wire the page together. Reads the controls, keeps
// the state (also reflected in the URL hash, so a filtered view is a
// link), and re-renders the deck through render.js whenever anything
// changes. No deal logic lives here — that is filters.js and score.js.

import { DEALS, CATEGORIES, STORES } from './deals.js';
import {
  applyFilters,
  sortDeals,
  SORTS,
  defaultState,
  stateFromHash,
  stateToHash,
} from './filters.js';
import {
  renderDeck,
  renderPodium,
  renderHero,
  renderChips,
  renderCount,
} from './render.js';

const deck = document.getElementById('deck');
const podiumEl = document.getElementById('podium');
const heroEl = document.getElementById('hero');
const chipsEl = document.getElementById('chips');
const countEl = document.getElementById('count');
const searchEl = document.getElementById('search');
const categoryEl = document.getElementById('category');
const storeEl = document.getElementById('store');
const discountEl = document.getElementById('discount');
const sortEl = document.getElementById('sort');
const bestEl = document.getElementById('bestOnly');
const endingEl = document.getElementById('endingSoon');

function fillSelect(el, values, allLabel) {
  el.innerHTML =
    `<option value="All">${allLabel}</option>` +
    values.map((v) => `<option value="${v}">${v}</option>`).join('');
}

fillSelect(categoryEl, CATEGORIES, 'All categories');
fillSelect(storeEl, STORES, 'All stores');
sortEl.innerHTML = Object.entries(SORTS)
  .map(([key, label]) => `<option value="${key}">${label}</option>`)
  .join('');

let state = stateFromHash(location.hash);

function render() {
  const shown = sortDeals(applyFilters(DEALS, state), state.sort);
  renderDeck(deck, shown, DEALS);
  renderCount(countEl, shown.length, DEALS.length);
  renderChips(chipsEl, DEALS, state.store, (store) =>
    update({ store }),
  );
}

function writeHash() {
  const hash = stateToHash(state);
  history.replaceState(
    null,
    '',
    hash ? '#' + hash : location.pathname + location.search,
  );
}

function syncControls() {
  searchEl.value = state.q;
  categoryEl.value = state.category;
  storeEl.value = state.store;
  discountEl.value = String(state.minPct);
  sortEl.value = state.sort;
  bestEl.checked = state.bestOnly;
  endingEl.checked = state.endingSoon;
}

function update(patch) {
  state = { ...state, ...patch };
  writeHash();
  syncControls();
  render();
}

searchEl.addEventListener('input', () => update({ q: searchEl.value }));
categoryEl.addEventListener('change', () =>
  update({ category: categoryEl.value }),
);
storeEl.addEventListener('change', () => update({ store: storeEl.value }));
discountEl.addEventListener('change', () =>
  update({ minPct: Number(discountEl.value) }),
);
sortEl.addEventListener('change', () => update({ sort: sortEl.value }));
bestEl.addEventListener('change', () => update({ bestOnly: bestEl.checked }));
endingEl.addEventListener('change', () =>
  update({ endingSoon: endingEl.checked }),
);
window.addEventListener('hashchange', () => {
  state = stateFromHash(location.hash);
  syncControls();
  render();
});

renderHero(heroEl, DEALS);
renderPodium(podiumEl, DEALS);
syncControls();
render();
