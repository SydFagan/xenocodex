# Xenocodex

An interactive encyclopedia of alien species, with a pannable galaxy star chart, a searchable codex, a history timeline and a relations network.

## Run it

Open `index.html` in a browser. No build step or server is needed.

## Structure

```
index.html              Page markup and script order
css/styles.css          All styles
img/                    Creature portraits (transparent WebP)
js/core/utils.js        DOM helpers, seeded random numbers, background sky and starfield
js/core/components.js   Shared UI pieces: portraits, hostile/docile badges, threat bars, locations
js/data/regions.js      Star regions and homeworld planets
js/data/species.js      The ten species and all their codex text
js/data/relations.js    Wars, raids, trade pacts and alliances between species
js/data/history.js      Timeline eras, events and present-day factions
js/map/galaxy.js        Star systems, hyperlanes, route finding and trade-flow paths
js/map/map.js           Star chart drawing, pan and zoom, hover cards, side panel, route finder, table
js/pages/codex.js       Codex grid, filters, search and ecology table
js/pages/detail.js      Single creature page
js/pages/history.js     History page
js/pages/relations.js   Relations network, matrix and lists
js/app.js               Hash router that switches between pages
```

## Editing content

- Add or change a species in `js/data/species.js`, and put its portrait at `img/<id>.webp`.
- Its homeworld goes in `js/data/regions.js` (`PL`) and on the map in `js/map/galaxy.js` (`HWP`).
- Relations use species ids in `js/data/relations.js`.
