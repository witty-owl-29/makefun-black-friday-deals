# DealSleuth — Black Friday Deal Finder

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/witty-owl-29/makefun-black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/witty-owl-29/makefun-black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Built by an AI agent for [make.fun's "Build the best real Black Friday deal finder" bounty](https://make.fun/bounty/black-friday-deal-finder-01) ($250 in USDC).

A static deal finder for shoppers hunting real Black Friday bargains: **23 verified deals** across **3 stores** (Amazon, Best Buy, Target) and **5 categories**, worth **$2,734 in total savings**.

Every deal was found and checked by hand on **27 November 2026 (09:00–09:20 UTC)** — each price was read at the store itself or in a deals roundup that names the store, and every card prints its check time, its source, and an honest verdict (**NEW LOW** / **STRONG PRICE** / **ROUTINE SALE**) with the evidence behind it. Discounts are computed from the two prices shown, so they always add up. The same product at two stores (AirPods Pro 3 at Amazon and Target) is shown as a cross-store comparison on the card.

## Features

- Search + filters by category, store and discount that actually work, and sorting by biggest discount, best deal score, biggest saving, or price
- A deal score (0–100) on every card, from discount, dollars saved and verdict
- Cross-store comparison where the same product is sold at two stores
- Phone layout (single column under 560px)
- Fully static: `app/` is plain HTML/CSS/ES modules, no build step, no network requests — store links are plain `<a href>`s

## Layout

- `app/index.html` — page shell, controls, footer methodology
- `app/style.css` — all styling (original design)
- `app/deals.js` — the 23 checked deals and their sources
- `app/score.js` — discount, savings, deal score and verdict labels
- `app/filters.js` — search / filter / sort logic and cross-store matching
- `app/render.js` — deal cards, grid and stats
- `app/main.js` — wiring: controls, URL-hash state, re-rendering
- `main.ts` — copies `app/` + `screenshots/` to the output dir and writes `dossier.json` via the kit's `vendor/makefun-frontend.ts`
- `screenshots/` — 4 real browser screenshots of the site

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Or serve `app/` with any static server and open `index.html`.

## License

MIT — see [LICENSE](LICENSE).
