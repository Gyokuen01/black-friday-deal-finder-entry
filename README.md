# DealBeacon — Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Gyokuen01/black-friday-deal-finder-entry/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Gyokuen01/black-friday-deal-finder-entry/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

DealBeacon is a static Black Friday 2026 deal finder: **111 real deals** from Amazon, Best Buy, Walmart, Dell, Woot, Target, B&H, and Newegg, each checked on 27 Nov 2026 at its store or in a deals source that names the store.

Every deal shows its product, store, link to the product at that store, sale price, usual price, discount (computed from the two prices, so it always adds up), when the price was checked, where it was read, and an honest verdict — **NEW LOW**, **STRONG DEAL**, **ROUTINE**, or **INFLATED** — with the evidence behind it. The same product sold at more than one store is compared side by side.

## Use it

Search, filter by category / store / minimum discount / verdict, and sort by best verdict first, biggest discount, biggest dollar saving, lowest or highest price. Click a product name for its detail view. A filtered view can be shared as a link, for example `?category=Audio&minDiscount=50&sort=discount`.

Serve `app/` with any static server — no build step, no network requests, system fonts only:

```sh
npx serve app
# or
python3 -m http.server --directory app 8080
```

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` into the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `main.ts` — entry program (copies the site, writes the dossier)
- `app/index.html` — page structure
- `app/style.css` — all styling
- `app/data.js` — the 111 checked deals + cross-store comparisons
- `app/filters.js` — filter rules + discount math
- `app/sort.js` — sort orders
- `app/render.js` — deal cards, stats, compare strip, detail view
- `app/boot.js` — wires the controls and renders the page
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — renders of this site in a browser
