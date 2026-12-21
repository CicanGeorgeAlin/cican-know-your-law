# CICAN — Know Your Law 🇮🇪

**Learn the law. Know your rights. Enjoy the ride.**

A free, independent, mobile-first legal education experience for the Republic of Ireland, founded by CICAN GEORGE ALIN.

## Current prototype

The first GitHub Pages interface is a vibrant, responsive learning app featuring:
- Colourful legal topic cards and searchable categories
- Expandable cards with statutory/constitutional quotations and plain-language learning notes
- Quick-fire multiple-choice quizzes
- XP, lesson counters and local progress persistence
- Links to the official electronic Irish Statute Book (eISB)

## Important legal-content status

The current cards are a small interface demonstration, not a complete or legally reviewed database. The Constitution quotations are linked to the official eISB source. Explanations are educational summaries, not legal advice. Before expanding the catalogue, each provision must be checked for current text, amendments, commencement, relevant qualifications and source provenance. Qualified Irish legal review is required before material is represented as professionally reviewed.

## Data architecture (Stage 3 baseline prepared)

- The six prototype Constitution cards are stored in `data/constitution/articles.json`.
- `index.html` loads the dataset at runtime and uses its structured fields for search and card details.
- JSON Schemas define legal-provision and legal-text-snapshot records.
- Automated validation checks data structure, provenance, legal status and review flags.
- Provision-level legal event history and verified text snapshot comparison are defined.
- The Act test record and Constitution examples remain unverified; this is not a complete legal corpus.
- See [Stage 3 technical architecture baseline](STAGE3_BASELINE.md) and [Architecture V1](ARCHITECTURE_V1.md).

## Official primary source

- [Constitution of Ireland — electronic Irish Statute Book](https://www.irishstatutebook.ie/eli/cons/en/html)
- [eISB information and coverage](https://www.irishstatutebook.ie/eli/faq.html)

## Deploy with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then Save.
4. Wait for the Pages deployment workflow to complete.
5. The expected site address is https://cicangeorgealin.github.io/cican-know-your-law/

The app is a static website and does not require an API key, server, account or external JavaScript framework.

## Project principles

- Republic of Ireland jurisdiction only.
- Official primary sources first.
- Keep verbatim legal text separate from plain-language explanations.
- Never imply an educational card is individual legal advice.
- Show source, citation, legal status and review date for every published provision.
- Make the learning experience fun without making the law itself imprecise.

© CICAN GEORGE ALIN · Independent educational project.
