[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zeinrefo-code/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zeinrefo-code/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHound — Black Friday 2026 deal finder

An entry for make.fun's **black-friday-deal-finder-01** bounty ($250, 20 places).
A static, no-network deal finder: 19 real Black Friday deals across Amazon,
Walmart, Best Buy and Target, each with its product, store, store link, sale
price, usual price, discount and the time its price was checked — plus an
honest verdict on whether the cut is really a deal.

## The deals

Every price was read on **28 Nov 2026** (Black Friday week) in a deals source
that names the store, or in the store's own Black Friday announcement — CNN
Underscored, The Shortcut, TradingView/Benzinga, PEOPLE, and Best Buy's own
Black Friday ad. Nothing here is invented: product, store, price and link all
come from a source that showed them when they were checked.

Highlights:

- **Apple AirPods Pro 3 — $149 at Amazon** (was $249): a NEW LOW, the first
  time ever below $169.
- **Dyson 360 Vis Nav — $280 at Amazon** (was $1,000): $720 off, the biggest
  dollar saving on the board.
- **LG 65-inch C6 OLED — $1,399.99 at Best Buy** (was $2,699.99): $1,300 off.
- **Nintendo Switch 2 + Mario Kart World bundle — $499 at Walmart**: only 9%
  off, but Switch 2 bundles almost never go on sale — the verdict says so
  instead of dressing it up.

Each deal carries a verdict — **NEW LOW**, **STRONG**, **SOLID** or
**ROUTINE** — with the evidence behind it, so a shopper can tell a real cut
from a routine sale at a glance.

## The site

`app/` is plain static files — no build step, no network request at runtime,
the deals baked into `app/data.js`:

- `app/index.html` — the page shell, stats bar and filter controls
- `app/data.js` — the 19 checked deals, with store, price, link, check time,
  source and verdict
- `app/main.js` — routing (`#/` board, `#/deal/<id>` detail) and filters
- `app/render.js` — the board, deal cards and detail page
- `app/style.css` — the look: navy + gold, three columns on desktop, one on
  a phone

Search, category chips, store and minimum-discount filters, and sorting by
biggest discount, most dollars saved, or price all work live in the browser.
The detail page for each deal shows the full price picture, the verdict with
its evidence, when and where the price was read, and the store link.

## How it is delivered

`main.ts` is a small Node.js program that hands the site to the grader: it
copies `app/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the vendored make.fun library. Serve it locally
with any static server rooted at `app/` — for example
`python3 -m http.server -d app` — then open http://localhost:8000.

## License

MIT — see `LICENSE`.
