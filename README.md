# learning

Interactive research decks for [kzap.github.io/learning](https://kzap.github.io/learning/).

This repository is a small static presentation framework. The landing page lists every deck from `decks.json`. Each deck is a folder of HTML that uses the shared engine in `engine/`.

## View locally

From the repository root:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080/](http://localhost:8080/). GitHub Pages serves the same files under `/learning/`, so keep links relative (`engine/...`, `decks/...`, `../../engine/...`) and never assume the site lives at `/`.

To preview the GitHub Pages subpath:

```bash
mkdir -p /tmp/pages-preview
ln -sfn "$PWD" /tmp/pages-preview/learning
python3 -m http.server 8080 --directory /tmp/pages-preview
```

Open [http://localhost:8080/learning/](http://localhost:8080/learning/).

## Add a new deck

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

3. Register the deck in `decks.json`:

   ```json
   {
     "id": "your-deck-id",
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

The landing page reads `decks.json` at runtime, so a new registry entry is enough for the deck to appear.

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

## First deck

`decks/satellite-supply-chain-2026/` is the Commercial Satellite Construction Supply Chain Report (2026–2036), prepared 28 December 2026. Figures and the 30 sources come from that verified briefing. It is research, not investment advice.

## License

Apache License 2.0. See `LICENSE`.
