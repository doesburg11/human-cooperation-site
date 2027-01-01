# Asset Provenance

This repo should not vendor scholarly papers as static PDFs. Use canonical paper URLs instead: DOI pages, arXiv abstract pages, publisher pages, official proceedings pages, or author/institution pages.

## 2026-08-28 PDF Audit

- Removed `static/pdfs/` from the site source: 38 local PDFs, about 69 MB.
- Replaced every site link to `/pdfs/...` with a canonical external paper page in `docs/learning-selection-interaction/interaction-evolved-learned-cooperation/research-log/mindmap.md`.
- No local scholarly PDFs remain after this audit.

This audit covered bundled scholarly PDFs, which were the dominant unclear third-party assets in `static/`. It does not assert that every image, video, or replay-data file is original; those should be reviewed separately when changed.

## 2026-12-31 Text Font (IBM Plex Sans)

- Asset: `static/fonts/ibm-plex-sans/`: 20 font files, about 300 kB (five styles: 400, 400 italic, 500, 600 and 700; four groups of characters each: Latin1, Latin2, Pi and Greek), with `LICENSE.txt`. The font rules are in `static/fonts/fonts.css`.
- Source: IBM's package `@ibm/plex-sans` 2.0.0 on npm (https://www.npmjs.com/package/@ibm/plex-sans; project https://github.com/IBM/plex), folder `fonts/split/woff2`. The font files are unchanged. The rules in `static/fonts/fonts.css` are made from IBM's style sheets in that folder: the same character ranges, with `local()` left out and `font-display: swap` added.
- License: SIL Open Font License 1.1 (Copyright 2017 IBM Corp. with Reserved Font Name "Plex"). The license text is served next to the files.
- Why linking externally is not enough: a font fetched from another server adds a request to a third party on every page view, and the page then depends on that server. With no font served at all, each reader got their own system's font, so line breaks and page breaks differed per machine.
- Where used: the text font of every page (`--ifm-font-family-base` in `src/css/custom.css`), loaded through `stylesheets` and `headTags` in `docusaurus.config.js`. Also the title in the front page's banner (`static/img/the-nature-and-nurture-of-cooperation-and-competition/display-0.svg`): it is drawn as outlines of the Bold style, made by `scripts/svg_text_to_outlines.mjs` from the complete Bold file of the same package (`fonts/complete/woff/IBMPlexSans-Bold.woff`), because a figure shown as an image cannot use the served font.

## 2026-12-31 Monospace Font (IBM Plex Mono)

- Asset: `static/fonts/ibm-plex-mono/`: 12 font files, about 180 kB (four weights: 400, 500, 600 and 700, no italics; three groups of characters each: Latin1, Latin2 and Pi), with `LICENSE.txt`. The font rules are in `static/fonts/fonts.css`, together with those of the text font.
- Source: IBM's package `@ibm/plex-mono` 2.5.0 on npm (https://www.npmjs.com/package/@ibm/plex-mono; project https://github.com/IBM/plex), folder `fonts/split/woff2`. The font files are unchanged. The rules are made from IBM's style sheets in that folder: the same character ranges, with `local()` left out and `font-display: swap` added.
- License: SIL Open Font License 1.1 (Copyright 2017 IBM Corp. with Reserved Font Name "Plex"). The license text is served next to the files.
- Why linking externally is not enough: the same reasons as for the text font. Eight interactive figures named this font first without the site serving it, so each reader saw their own system's monospace font instead (on the machine it was checked on: DejaVu Sans Mono or Liberation Mono).
- Where used: labels, numbers and buttons of the interactive figures whose styles name it: `BaldwinNeedleHaystack`, `CooperativeHuntingReplay`, `FounderEffectReplay`, `KinSelectionComparison`, `KinSelectionLiveGrid`, `RetainedBenefitReplay`, `SpatialAltruismReplay` and `SpatialPrisonersDilemmaReplay` in `src/components/`, on seven pages. Five of them also write chart labels on a canvas in this font; `src/components/useCanvasFont.js` has those drawn again once the font has arrived. Code blocks do not use it.

## 2027-01-01 Early Civilizations Globe

- Asset: `src/components/EarlyCivilizations/land.json`, land geometry extracted from the original globe HTML created for the project (`Vroege_beschavingen_wereldkaart.html`), converting its quantized TopoJSON arcs to GeoJSON.
- Source: Natural Earth 1:110m land, via the world-atlas topology in that HTML (https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/).
- Reuse basis: Natural Earth map data is public domain (https://www.naturalearthdata.com/about/terms-of-use/).
- Why bundled: both map projections use identical local geometry and do not depend on map tiles, third-party requests, or API keys. The interactive projection uses the site's existing D3 dependency.
- Where used: `/early-civilizations`, Display 1, modern coastlines for geographic orientation.

## Policy

Keep `static/` for assets the site actually renders: site diagrams, generated figures, replay data, videos, favicon/logo files, and `CNAME`.

Before adding a third-party asset directly to `static/`, document:

- source URL
- license or reuse basis
- why linking externally is not enough
- where the asset is used on the site

## Archaeological evidence photographs

Used on the Archaeological Evidence of Complex Cooperation page; unaltered Wikimedia thumbnail files, with attribution on the page.

- `static/img/early-civilizations/evidence/uruk.jpg`: [Osama Shukir Muhammed Amin](https://commons.wikimedia.org/wiki/File:Clay_tablet%2C_late_Uruk_period%2C_3300-3100_BCE._Proto-cuneiform_signs%2C_food_issue_list_%22_rations%22_written_by_combining_a_human_head_and_a_bowl._Purchased_via_Christie%27s_in_1989%2C_with_contribution_from_the_British_Museum_Friends.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); illustrates the comparative archaeological case.
- `static/img/early-civilizations/evidence/liangzhu.jpg`: [Vassil](https://commons.wikimedia.org/wiki/File:British_Museum_Chinese_jade_Neolithic_period_Liangzhu_culture_Cong_11022019_1433.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/); illustrates the comparative archaeological case.
- `static/img/early-civilizations/evidence/egypt.jpg`: [CaptMondo](https://commons.wikimedia.org/wiki/File:IvoryLabelOfDen-BritishMuseum-August19-08.jpg), [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/); illustrates the comparative archaeological case.
- `static/img/early-civilizations/evidence/caral.jpg`: [Javier Fernandez](https://commons.wikimedia.org/wiki/File:Piramide_de_Caral.jpg), [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/); illustrates the comparative archaeological case.
- `static/img/early-civilizations/evidence/harappa.jpg`: [Geni](https://commons.wikimedia.org/wiki/File:AHOTW_Indus_stamp-seal.JPG), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); illustrates the comparative archaeological case.
- `static/img/early-civilizations/evidence/olmec.jpg`: [Akubra~commonswiki (attributed)](https://commons.wikimedia.org/wiki/File:Olmecfigurine.JPG), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); illustrates the comparative archaeological case.
