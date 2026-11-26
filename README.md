# NusaData — Statistik Indonesia

[![Make the best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/trtglhdry-commits/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/trtglhdry-commits/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia, built for the [Make the best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539) bounty on make.fun.

NusaData presents official figures from Badan Pusat Statistik (BPS) — population, economy, prices, employment, and welfare — with each figure's source and year, in an original design that works offline on desktop Chrome and on a phone.

## Pages

- **Beranda** — headline indicators, growth and poverty charts, latest BPS releases
- **Penduduk** — census history 1971–2020, largest provinces, island groups
- **Ekonomi** — GDP growth and level 2019–2024, sector shares, trade
- **Harga** — inflation 2019–2024, exports vs imports
- **Masyarakat** — unemployment, HDI, schooling, life expectancy
- **Daerah** — searchable, sortable table of the 10 largest provinces, with CSV download
- **Penjelajah Data** — build your own chart: pick an indicator, year range, and bar/line form
- **Sumber** — publications used, definitions, and notes

## How it works

Static files under `app/` — no build step, no network requests. `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with `vendor/makefun-frontend.ts` from the kit.

```sh
node serve.ts            # serve app/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Data

All figures are published BPS figures (plus APJII for internet users), each labelled with its source and year on the page that shows it. The site is an independent presentation of those figures, not an official BPS site.

Made with [make.fun](https://make.fun/r/yhmjkzq7) — join via my referral link: https://make.fun/r/yhmjkzq7
