# Asset Provenance

This repo should not vendor scholarly papers as static PDFs. Use canonical paper URLs instead: DOI pages, arXiv abstract pages, publisher pages, official proceedings pages, or author/institution pages.

## 2026-08-28 PDF Audit

- Removed `static/pdfs/` from the site source: 38 local PDFs, about 69 MB.
- Replaced every site link to `/pdfs/...` with a canonical external paper page in `docs/learning-selection-interaction/interaction-evolved-learned-cooperation/research-log/mindmap.md`.
- No local scholarly PDFs remain after this audit.

This audit covered bundled scholarly PDFs, which were the dominant unclear third-party assets in `static/`. It does not assert that every image, video, or replay-data file is original; those should be reviewed separately when changed.

## 2026-12-31 Text Font (IBM Plex Sans)

- Asset: `static/fonts/ibm-plex-sans/`: 20 font files, about 300 kB (five styles: 400, 400 italic, 500, 600 and 700; four groups of characters each: Latin1, Latin2, Pi and Greek), with `ibm-plex-sans.css` (the font rules) and `LICENSE.txt`.
- Source: IBM's package `@ibm/plex-sans` 2.0.0 on npm (https://www.npmjs.com/package/@ibm/plex-sans; project https://github.com/IBM/plex), folder `fonts/split/woff2`. The font files are unchanged. `ibm-plex-sans.css` is made from IBM's style sheets in that folder: the same character ranges, with `local()` left out and `font-display: swap` added.
- License: SIL Open Font License 1.1 (Copyright 2017 IBM Corp. with Reserved Font Name "Plex"). The license text is served next to the files.
- Why linking externally is not enough: a font fetched from another server adds a request to a third party on every page view, and the page then depends on that server. With no font served at all, each reader got their own system's font, so line breaks and page breaks differed per machine.
- Where used: the text font of every page (`--ifm-font-family-base` in `src/css/custom.css`), loaded through `stylesheets` and `headTags` in `docusaurus.config.js`.

## Policy

Keep `static/` for assets the site actually renders: site diagrams, generated figures, replay data, videos, favicon/logo files, and `CNAME`.

Before adding a third-party asset directly to `static/`, document:

- source URL
- license or reuse basis
- why linking externally is not enough
- where the asset is used on the site
