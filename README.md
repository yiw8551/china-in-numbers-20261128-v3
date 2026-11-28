# China in Numbers — a statistical atlas of China

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/yiw8551/china-in-numbers-20261128-v3/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/yiw8551/china-in-numbers-20261128-v3/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

An entry for the make.fun bounty [Make the best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539).

**China in Numbers** is an almanac-style atlas of China's official statistics, rebuilt from
scratch for this entry. Five linked views — Overview, People, Economy, Provinces, and Data &
sources — carry the headline indicators of 2024, seventy-five years of population and
urbanisation series, births and deaths for a decade, the age structure, incomes, trade, and a
provinces explorer with a tile map of all 31 regions, a sortable table and a per-region detail
panel. Every figure names the office that published it and the year it describes: the National
Bureau of Statistics' 2024 Statistical Communiqué, the 2020 census, Customs, CNNIC and the 31
provincial bureaus.

## Run the site

The site is plain static files under `app/` — no build step, no network requests, it works
offline. Serve `app/` at the root of any static server, or use the bundled preview server:

```
node serve.ts            # then open http://localhost:8080
```

## Hand it in

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`
with the vendored make.fun library:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — the page shell, header and navigation
- `app/css/base.css` — frame, palette and type
- `app/css/components.css` — cards, panels, tables, the tile map and the detail panel
- `app/js/data-national.js` — headline indicators, national time series, the figure index
- `app/js/data-provinces.js` — the 31 regions: population, GDP, GDP per person, map cells
- `app/js/charts.js` — the hand-built SVG chart builders
- `app/js/views.js` — the overview, people, economy and sources views
- `app/js/views-provinces.js` — the provinces explorer (loaded only when opened)
- `app/js/app.js` — the hash router and boot code
- `screenshots/` — renders of the site itself, desktop and phone
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## License

MIT — see `LICENSE`.
