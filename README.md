# SmokED Stuff Sales Academy

Sales training course for new SmokED Stuff booth employees, plus cook guides for customers' most common questions.

Live site: https://edrose001.github.io/smoked-stuff-academy/

## How to update

This repository is the master copy. Edit the files here directly. The old `smoked-stuff-sales-academy.html` and `build-app.py` workflow is retired: don't rebuild from them, or the rebuild will overwrite changes made here.

Every merge into `main` republishes the site through GitHub Pages within a few minutes.

## What's in here

| File | What it is |
|---|---|
| `index.html` | The nine-hole course: lessons, quizzes, scorecard and certificate. Blend data (`PRODUCTS`) is near the top of the script. |
| `cook-guides.html` | Hub page: USDA safe temperatures and a card for every protein. |
| `prime-rib.html`, `brisket.html`, `pork-butt.html`, `pork-ribs.html`, `chicken.html` | Full cook guides, linked from the hub and the course header. |
| `guides.css` | Shared styles for the cook guide pages. |
| `sw.js` | Offline support for the installed app. |
| `manifest.webmanifest`, `icons/` | App name and icons for installing on a phone. |

## Checklist for changes

- **Any change:** in `sw.js`, change the `CACHE` value (for example, to the current date and time) so installed phones pick up the update.
- **New page:** add it to the `SHELL` list in `sw.js` so it works offline, and link it from `index.html` (the "Cook guides" line in the header) and, for a cook guide, from its card in `cook-guides.html`.
- **New cook guide:** copy an existing guide as a starting point and link `guides.css`.
