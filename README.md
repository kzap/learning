# learning

Presentations and interactive apps for [kzap.github.io/learning](https://kzap.github.io/learning/).

This repository is a small static learning library. The landing page lists every item from `catalog.json`. Presentations live under `decks/` and use the shared engine in `engine/`. Interactive apps live under `apps/` and are self-contained HTML/CSS/JS.

## View locally

From the repository root:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080/](http://localhost:8080/). GitHub Pages serves the same files under `/learning/`, so keep links relative (`engine/...`, `decks/...`, `apps/...`, `../../engine/...`, `../../`) and never assume the site lives at `/`.

To preview the GitHub Pages subpath:

```bash
mkdir -p /tmp/pages-preview
ln -sfn "$PWD" /tmp/pages-preview/learning
python3 -m http.server 8080 --directory /tmp/pages-preview
```

Open [http://localhost:8080/learning/](http://localhost:8080/learning/).

## Catalog

`catalog.json` is the library index. Each item needs an `id`, `type`, `title`, `href`, and `summary`.

| `type` | Folder | Landing label |
| --- | --- | --- |
| `presentation` | `decks/<id>/` | Presentation |
| `app` | `apps/<id>/` | Interactive App |

The landing page reads `catalog.json` at runtime, so a new registry entry is enough for an item to appear. Filter controls on the index show All, Presentations, or Interactive Apps.

## Add a new presentation

1. Copy `decks/satellite-supply-chain-2026/` to `decks/<your-deck-id>/`.
2. Edit `index.html` slides. Keep the shared engine tags:

   ```html
   <link rel="stylesheet" href="../../engine/presentation.css" />
   ...
   <main class="deck" id="deck">
     <section class="slide" data-title="Slide title">...</section>
   </main>
   <script src="../../engine/presentation.js"></script>
   ```

3. Register the presentation in `catalog.json`:

   ```json
   {
     "id": "your-deck-id",
     "type": "presentation",
     "title": "Deck title",
     "subtitle": "Optional subtitle",
     "date": "2026-12-28",
     "topic": "Topic label",
     "slides": 12,
     "href": "decks/your-deck-id/",
     "summary": "One or two sentences for the landing page."
   }
   ```

4. Commit and push to `main`. GitHub Pages republishes automatically.

## Add a new interactive app

1. Create `apps/<your-app-id>/` with at least an `index.html`. Keep every asset path relative to that folder (`style.css`, `app.js`, `data.json`, images).
2. If the app should send people back to the library, link to `../../`.
3. Register the app in `catalog.json`:

   ```json
   {
     "id": "your-app-id",
     "type": "app",
     "title": "App title",
     "subtitle": "Optional subtitle",
     "date": "2026-12-28",
     "topic": "Topic label",
     "href": "apps/your-app-id/",
     "summary": "One or two sentences for the landing page."
   }
   ```

4. Commit and push to `main`. Static apps need no extra Pages configuration. If a future app needs a build step (Vite, npm, and so on), add that build to `.github/workflows/pages.yml` and upload the built files together with the rest of the site.

## Authoring slides

Each `<section class="slide">` is one screen. Give it a `data-title` for the overview grid.

Reusable pieces already styled by the engine:

- `.metrics` / `.metric` for KPI cards
- `.bars` with `data-bars` for score charts
- `.columns` with `data-columns` for unit charts
- `.seg` with `data-seg` and `[data-seg-panel]` for tabbed views
- `.table-wrap` + `<table>` for dense comparisons
- `.callout`, `.quote`, `.card`, `.stage`

Deck-specific interaction can live in a local `deck.js`, as the satellite deck does for its filterable bottleneck matrix and source list.

### Presenter controls

- Arrow keys, Space, Page Up/Down, Home/End
- Click the chrome arrows
- Swipe on a phone
- URL hash per slide, for example `#slide-4`
- `G` or the grid button for Slide Overview
- `P` or the print button for a print/PDF view
- Theme toggle, stored in `localStorage`

## GitHub Pages

`.github/workflows/pages.yml` deploys on every push to `main` with the official Pages actions:

- `actions/configure-pages`
- `actions/upload-pages-artifact`
- `actions/deploy-pages`

The published site is [https://kzap.github.io/learning/](https://kzap.github.io/learning/). After the first merge to `main`, confirm **Settings → Pages** is set to **GitHub Actions** if the workflow has not already enabled it.

`.nojekyll` keeps GitHub from rewriting the static files.

## Current library

- `decks/satellite-supply-chain-2026/` — Commercial Satellite Construction Supply Chain (2026–2036), prepared 28 December 2026, with an investable-companies slide added 29 December 2026. Figures and sources come from that verified briefing and StockAnalysis. It is research, not investment advice.
- `decks/photonics-computing-2026/` — Photonics & Computing (2026–2036), prepared 29 December 2026. Optical interconnects versus all-optical computing, the AI copper wall, CPO milestones, and a public-company map. It is research, not investment advice.
- `apps/tesla-spacex-map/` — US & Canada Space, Data Center & Hard-Tech Map covering space launch and satellite companies, US and Canadian data-center campuses (existing, under construction and planned), plus Tesla, SpaceX, Saronic, Anduril, Rocket Lab and Wallops / MARS. Industry, status and country filters can isolate a sector; every site has a detail dossier. Nationwide research current as of 29 December 2026. Austin / Bastrop parcel scripts remain in `apps/giga-texas/`.
- `apps/giga-texas/` — Redirects to `apps/tesla-spacex-map/` so older links keep working. The Python scripts and JSON dumps in that folder still rebuild the original OSM footprints and parcel overlays.

## License

Apache License 2.0. See `LICENSE`.
