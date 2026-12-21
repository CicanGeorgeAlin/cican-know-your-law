# Stage 4 — Constitution corpus inventory and verification plan

**Project:** CICAN KNOW YOUR LAW  
**Jurisdiction:** Republic of Ireland  
**Status:** IN PROGRESS — inventory framework established  
**Started:** 21 December 2026

## Source baseline

Primary online source: [Constitution of Ireland — electronic Irish Statute Book](https://www.irishstatutebook.ie/eli/cons/en/html).

The eISB Constitution edition currently surfaced in the source search identifies itself as the January 2020 popular edition and says its text is a copy of the text enrolled on 13 November 2019 under Article 25.5.2°, with the Transitory Provisions (Articles 34A and 51–64) omitted as required by their terms. Therefore this edition is an important official reference, but it is not by itself evidence that every transitory provision is currently operative or that no later constitutional change needs checking.

The eISB explains that its Constitution page reflects the most recently printed popular edition. The printed Government Publications version remains the official version. Every record must preserve the source edition/date and must not silently call a 2020 edition a live consolidated version as at the date of this project.

## Inventory scope

The initial inventory must account for all of the following, rather than assuming a simple uninterrupted sequence:

- Preamble.
- Articles 1–50, including inserted lettered articles such as Article 28A and Article 42A.
- Article 34A, which is identified in the official edition's note about omitted Transitory Provisions.
- Transitory Articles 51–64, tracked separately from the popular-edition body text.
- Every numbered paragraph, subparagraph, clause and schedule/appendix, if any, identified in the enrolled/official source.
- Irish-language and English-language text as separate language versions, with the relevant constitutional language status clearly explained and not conflated.

This is a scope checklist, not a declaration that all listed provisions remain in force. Repealed, spent, transitional, omitted or otherwise non-operative material must be classified only after source verification.

## Preliminary article-heading index

The official eISB contents page groups the main body as follows. These are navigation headings, not legal-status conclusions:

| Article range | Heading |
|---|---|
| 1–3 | The Nation |
| 4–11 | The State |
| 12–14 | The President |
| 15–27 | The National Parliament |
| 15 | Constitution and Powers |
| 16–17 | Dáil Éireann |
| 18–19 | Seanad Éireann |
| 20–27 | Legislation |
| 28 | The Government |
| 28A | Local Government |
| 29 | International Relations |
| 30 | The Attorney General |
| 31–32 | The Council of State |
| 33 | The Comptroller and Auditor General |
| 34–37 | The Courts |
| 38–39 | Trial of Offences |
| 40–44 | Fundamental Rights |
| 40 | Personal Rights |
| 41 | The Family |
| 42 | Education |
| 42A | Children |
| 43 | Private Property |
| 44 | Religion |
| 45 | Directive Principles of Social Policy |
| 46 | Amendment of the Constitution |
| 47 | The Referendum |
| 48–50 | Repeal of Constitution of Saorstát Éireann and Continuance of Laws |

The contents index does not enumerate every subsection. A machine-readable provision-level inventory must be generated from the source text, not inferred from these headings.

## Verification workflow

1. Capture the official source edition and record its publication/enrolment note.
2. Enumerate every article identifier, including lettered and transitory articles.
3. Enumerate every nested provision identifier exactly as printed (paragraphs, numbered clauses, roman numerals and subparagraphs).
4. Record the exact English and Irish text as separate snapshots; preserve punctuation, numbering and typography where technically possible.
5. Check each article against the amending Acts list and relevant referendum/amendment records.
6. Determine whether each provision is operative, transitional/spent, repealed, amended, or unresolved. Do not infer legal status from omission in a popular edition.
7. For each provision, attach source URLs, edition/version date, capture date, amendment event references and verification notes.
8. Keep plain-English learning content in separate fields and mark it unpublished until legal source and status checks pass.
9. Run schema validation and a coverage report before moving to the next batch.

## Initial status vocabulary

- `inventory_pending`: the identifier is in scope but its complete text/structure has not yet been captured.
- `source_captured`: source edition and text have been captured, but legal status checks remain.
- `text_verified`: exact text has been checked against the identified source edition.
- `status_verified`: amendment/commencement/repeal/transitional status has been researched for the provision.
- `learning_draft`: explanation is being prepared and is not yet approved for publication.
- `ready_for_legal_review`: editorial/source checks are complete; qualified legal review is still outstanding.
- `professionally_reviewed`: only where a qualified Irish legal professional's identity, qualification, scope and review date are documented.

No provision is considered fully verified merely because its text was copied from a source.

## Important source distinction

The Citizens Information explanation of the Constitution is useful secondary context for structure (including its description of 50 articles), but it does not replace the primary constitutional text. The eISB popular edition's explicit note about omitted Articles 34A and 51–64 means our inventory must preserve a separate transitory-provisions track. If the enrolled source, later amendments or authoritative records cannot be inspected, the relevant status remains unresolved.

## Machine-readable identifier register — first milestone

Created `data/constitution/inventory.json` with **68 scoped identifiers**: the Preamble; Articles 1–50; inserted main-body Articles 28A and 42A; and transitory Articles 34A and 51–64. The register keeps Article 34A on the transitory track, not in the ordinary main-body sequence. All entries remain `inventory_pending`; this is an identifier scaffold, not a verified text inventory. The initial register is checked by `scripts/validate-data.mjs` for expected count, unique IDs, correct track assignment, source URL and non-premature verification status.

The official eISB PDF expressly identifies Articles 34A and 51–64 as the Transitory Provisions omitted from the January 2020 popular edition. This is the controlling basis for keeping these items in a separate register: [official eISB PDF](https://www.irishstatutebook.ie/pdf/en.cons.pdf).

## Provision hierarchy pilot — Articles 1–3

Created `data/constitution/provision-hierarchy.json` as a first structural pilot. It contains article-level nodes for Articles 1, 2 and 3, plus separate section nodes 3.1 and 3.2. The pilot deliberately does not copy legal text or mark any text/current status verified. Each node is labelled `structure_status: source_captured`, `text_status: not_captured` and `legal_status: unverified` until a reproducible full-source capture and independent comparison step is in place.

The eISB HTML source displays Article 3 as two numbered sections. This confirms why article-only records are insufficient: nested provisions need stable individual IDs and parent links. The official text also includes the bilingual/enrolled-text rules in Article 25.5; the source edition note says its Irish text has been standardised. We must therefore keep Irish and English snapshots distinct and record the precise source edition, rather than silently treating the popular edition's Irish text as an enrolled facsimile. [Official eISB Constitution](https://www.irishstatutebook.ie/eli/cons/en/html).

## Stage 4 first deliverables

- A complete article and nested-provision inventory with coverage counts.
- A separate transitory-provisions register.
- Source edition metadata and immutable source snapshots.
- Provision-level amendment/status research log.
- Automated checks for missing identifiers, duplicate IDs, missing text/source metadata and unsupported publication status.

## Sources consulted

- [eISB — Constitution of Ireland](https://www.irishstatutebook.ie/eli/cons/en/html)
- [eISB — Constitution landing page](https://www.irishstatutebook.ie/eli/cons.html)
- [eISB — Frequently Asked Questions](https://www.irishstatutebook.ie/eli/faq.html)
- [Citizens Information — The Irish Constitution](https://www.citizensinformation.ie/en/government-in-ireland/irish-constitution-1/constitution-introduction/)

**Caution:** This document records the source research and ingestion method. It is not itself a verified legal inventory or legal opinion.


## Correction and precision note

Article 34A is a transitory provision introduced by the Thirty-third Amendment; it is not an ordinary main-body article. It is included alongside Articles 51–64 in the transitory register. Article 64 also requires its own historical treatment: its terms provided for omission after the specified period, so the register does not assume it is operative today.


## Current pilot coverage

- Identifier register: 68 scoped entries (not yet a fully parsed text inventory).
- Provision hierarchy pilot: 5 nodes covering Articles 1–3 and sections 3.1–3.2.
- Full article/subsection hierarchy: not yet complete.
- Exact bilingual text capture: not yet complete.
- Current legal status and amendment verification: not yet complete.


## Expanded hierarchy register — article-level coverage

The hierarchy dataset has now been expanded from the five-node pilot to **70 nodes**:

- 68 article/Preamble identifiers corresponding to the scoped identifier register.
- Two nested section nodes for Article 3 (sections 1 and 2), directly visible in the official English eISB text.
- The 15 transitory-article identifiers remain in a separate track.
- All nodes remain explicitly unverified for current legal status; verbatim text capture is still pending.

This is an article-level register, not a complete subsection-level parse. The official eISB contents page provides the article navigation structure and its edition note identifies the transitory provisions omitted from the January 2020 popular edition. The English HTML displays Article 3 as two numbered sections. See [official eISB Constitution](https://www.irishstatutebook.ie/eli/cons/en/html).

**Current coverage:** 68 scoped top-level identifiers + 2 captured nested nodes = 70 hierarchy nodes. The next extraction batches must enumerate the nested structures for the remaining articles and capture Irish and English text as separate source records. No legal-status claim is made by this hierarchy file.


## Section-level extraction pilot — Articles 3, 6 and 8

The hierarchy now contains **75 nodes**: the 68 scoped Preamble/article identifiers plus seven separately identified numbered sections:

- Article 3: sections 1 and 2.
- Article 6: sections 1 and 2.
- Article 8: sections 1, 2 and 3.

These structures are visible in the official English eISB HTML text. Each section has its own stable ID and parent article. The records still have `text_status: not_captured` and `legal_status: unverified`; this milestone captures hierarchy only, not the verbatim provision text or its legal effect. The Irish-language text must be captured separately in a subsequent bilingual source-capture stage.

The validator now checks the exact seven section identifiers by parent and numbering, as well as total counts, uniqueness, parent existence and transitory separation. [Official eISB Constitution text](https://www.irishstatutebook.ie/eli/cons/en/html).


## Section-level extraction pilot — Articles 9 and 10

The hierarchy has been extended to **82 nodes**: 68 scoped Preamble/article identifiers and 14 nested section nodes. The new source-captured structural nodes are:

- Article 9: sections 1, 2 and 3.
- Article 10: sections 1, 2, 3 and 4.

The section numbering is visible in the official English eISB Constitution text. The new nodes are linked to their parent articles and source page. As with the earlier pilot, this is a structural capture only: exact text remains `not_captured`, current legal status remains `unverified`, and the Irish-language text has not yet been separately ingested. Article 9 contains further numbered subparagraphs within sections 1 and 2; those deeper levels are deliberately not represented as section nodes in this batch. The next pass must model each numbering level distinctly rather than flattening it.

The automated validator now checks the expected Article 9 and Article 10 section numbering and the updated 82-node total. [Official eISB Constitution text](https://www.irishstatutebook.ie/eli/cons/en/html).


## Section-level extraction pilot — Article 12

The hierarchy now contains **93 nodes**: 68 scoped Preamble/article identifiers and 25 nested section nodes. This batch adds the eleven numbered sections of Article 12 as separate, parent-linked records (sections 1–11), based on their numbering in the official English eISB Constitution text.

Article 12 also contains lower-level numbering within several sections (including numbered subparagraphs). Those levels are not flattened into this section register; they require separate child nodes in a later extraction pass. The new records remain structural only: `text_status: not_captured` and `legal_status: unverified`. This does not establish current legal effect or amendment status, and it does not capture the Irish-language text.

The validator now checks that Article 12 has exactly sections 1 through 11 and verifies the updated 93-node total. [Official eISB Constitution text](https://www.irishstatutebook.ie/eli/cons/en/html).


## Section-level extraction pilot — Article 13 (partial source capture)

The hierarchy now contains **98 nodes**: 68 scoped Preamble/article identifiers and 30 nested section nodes. This batch adds five Article 13 section identifiers (1, 2, 3, 10 and 11) that are visible in the returned official English eISB HTML extract. The extract available for this pass does not establish the status of numbering 4–9; those gaps are explicitly unresolved and are not treated as proof that the sections do not exist.

Article 13 contains lower-level degree-numbered subparagraphs within its first three sections. They are not represented as section nodes and must be captured separately. The five new nodes remain structural only: `text_status: not_captured` and `legal_status: unverified`. This batch does not capture verbatim text, establish current legal effect or amendment status, or ingest the Irish-language text. [Official eISB Constitution text](https://www.irishstatutebook.ie/eli/cons/en/html).

The automated validator now checks the five observed Article 13 section identifiers and the updated 98-node total. A follow-up source inspection must resolve the apparent numbering gaps before Article 13 can be considered structurally complete.


## Article 13 hierarchy completion — sections and visible subparagraphs

A fresh inspection of the official eISB English HTML resolves the earlier apparent gap: Article 13 contains sections **1–11**. The previous five-section capture was incomplete because the earlier extract was truncated, not because sections 4–9 were absent. The hierarchy has been corrected by adding sections 4–9.

This pass also adds the degree-numbered subparagraphs visibly nested under sections 1, 2, 3, 5, 7 and 8: fifteen child nodes in total. The resulting hierarchy contains **119 nodes**: 68 scoped top-level identifiers and 51 nested provisions (sections and subparagraphs). The validator checks the complete section sequence and the captured subparagraph numbering.

This remains a structural capture only. The new nodes retain `text_status: not_captured` and `legal_status: unverified`; exact text, amendment/current-status verification and Irish-language capture remain outstanding. The eISB text also shows sections 9–11 as distinct provisions, including sections 10 and 11 which were not in the earlier extract. [Official eISB Constitution text](https://www.irishstatutebook.ie/eli/cons/en/html).


## Article 14 hierarchy capture — sections and subparagraphs

The Article 14 structural pass adds sections **1–5** as five parent-linked nodes. It also adds the six degree-numbered subparagraphs visible under section 2 (1°–4°) and section 5 (1°–2°), using the official English eISB Constitution text. The hierarchy now contains **130 nodes**: 68 scoped top-level identifiers and 62 nested provisions.

The capture is structural only. Every new node remains `text_status: not_captured` and `legal_status: unverified`; this pass does not establish current legal effect, amendment history, or professional legal review. The separate Irish-language capture remains outstanding. [Official eISB Constitution text](https://www.irishstatutebook.ie/eli/cons/en/html).


## Article 15 hierarchy capture — sections and observed subparagraphs

The Article 15 pass adds all **15 section identifiers** as parent-linked nodes. It also captures degree-numbered subparagraphs that are visible in the official English eISB extracts: sections 1–6 (two or three children as shown), sections 8 and 9 (two each), and section 11(1°). Sections 7 and 10 are shown as unnumbered paragraphs in the extract; sections 12–15 are present as section identifiers in the official Constitution text. The subparagraph inventory is explicitly partial wherever the available extract does not show the complete nested text.

The hierarchy now contains **163 nodes**: 68 scoped top-level identifiers and 95 nested provisions. New nodes remain `text_status: not_captured` and `legal_status: unverified`. This is not a verbatim-text capture, current-law verification, amendment audit, or legal review. [Official eISB Constitution HTML](https://www.irishstatutebook.ie/eli/cons/en/html) and [official English Constitution PDF, Article 15](https://www.irishstatutebook.ie/pdf/en.cons.pdf).


## Article 16 hierarchy capture — Dáil Éireann

The Article 16 pass adds **sections 1–7**. It also adds the degree-numbered subparagraphs visible in the official English eISB text: section 1 (1°–4°), section 2 (1°–6°), section 3 (1°–2°), and section 4 (1°–2°). Within section 1(2°), the two roman-numbered clauses **i** and **ii** are represented as a further child level rather than flattened into the parent. Sections 5–7 remain section-level nodes because the official text presents them as unnumbered paragraphs.

The hierarchy now contains **186 nodes**: 68 scoped top-level identifiers and 118 nested provisions. The 23 new nodes remain `text_status: not_captured` and `legal_status: unverified`. This is a structural map only, not a verbatim-text capture, current-law verification, amendment audit, or legal review. [Official eISB Constitution HTML](https://www.irishstatutebook.ie/eli/cons/en/html) and [official English Constitution PDF](https://www.irishstatutebook.ie/pdf/en.cons.pdf).


## Article 17 hierarchy capture — Public Revenue and Financial Estimates

The Article 17 pass adds **sections 1–2**. Section 1 contains degree-numbered subparagraphs **1° and 2°**. Section 2 is a separate unnumbered paragraph and has not been subdivided artificially. The structure is grounded in the official English eISB Constitution HTML and PDF text.

The hierarchy now contains **190 nodes**: 68 scoped top-level identifiers and 122 nested provisions. The four Article 17 nodes remain `text_status: not_captured` and `legal_status: unverified`. This is a structural inventory only; no claim is made that the provisions have been independently verified against later amendments or reviewed by an Irish legal professional.

Sources: [Official eISB Constitution](https://www.irishstatutebook.ie/eli/cons/en/html); [official English Constitution PDF](https://www.irishstatutebook.ie/pdf/en.cons.pdf).


## Article 18 hierarchy capture — Seanad Éireann

The Article 18 pass adds **sections 1–10**. The official text shows nested numbering under section 4 (1°–3°; Roman clauses i–iii under 1° and i–ii under 2°), section 7 (1°–2°; Roman clauses i–v under 1°), and section 10 (1°). Sections 1–3, 5–6, 8–9 remain section-level paragraphs in this structural pass. The section 10 capture is limited to 1° because that is the numbered paragraph visible in the official excerpt reviewed; no additional child numbering is assumed.

The hierarchy now contains **216 nodes**: 68 scoped top-level identifiers and 148 nested provisions. The 26 new Article 18 nodes remain `text_status: not_captured` and `legal_status: unverified`. Structural inventory only; this does not assert current-law verification, full bilingual equivalence, or professional legal review.

Sources: [Official eISB Constitution HTML](https://www.irishstatutebook.ie/eli/cons/en/html); [official English Constitution PDF](https://www.irishstatutebook.ie/pdf/en.cons.pdf); [January 2020 official popular edition, pages 54–60](https://assets.gov.ie/static/documents/bunreacht-na-heireann-eanair-2020.pdf).


## Article 19 hierarchy capture — Seanad direct election

Article 19 is a **single unnumbered paragraph** in the official English eISB Constitution text. The hierarchy records that paragraph as one child node beneath Article 19. It contains no numbered sections or subparagraphs in the source presentation, so none have been fabricated.

The hierarchy now contains **217 nodes**: 68 scoped top-level identifiers and 149 nested provisions. The Article 19 paragraph remains `text_status: not_captured` and `legal_status: unverified`. Structural inventory only.

Source: [Official eISB Constitution](https://www.irishstatutebook.ie/eli/cons/en/html), Article 19.


## Article 20 hierarchy capture — Initiation and passage of Bills

The Article 20 pass adds **sections 1–3**. Section 2 contains two degree-numbered subparagraphs, **1° and 2°**. Sections 1 and 3 are single paragraphs and have no further numbered subdivisions in the official text reviewed.

The hierarchy now contains **222 nodes**: 68 scoped top-level identifiers and 154 nested provisions. The five Article 20 nodes remain `text_status: not_captured` and `legal_status: unverified`. Structural inventory only; this does not certify the current legal effect of the provisions.

Sources: [Official eISB Constitution HTML](https://www.irishstatutebook.ie/eli/cons/en/html), Article 20; [official English Constitution PDF](https://www.irishstatutebook.ie/pdf/en.cons.pdf), Article 20.


## Article 21 hierarchy capture — Money Bills

The Article 21 pass adds **sections 1–2**. Each section contains two degree-numbered subparagraphs, **1° and 2°**. The official text sets out the initiation and Seanad recommendation process in section 1, followed by the return period and deemed-passage rule in section 2. Those descriptions are orientation only; this structural pass does not interpret their legal operation.

The hierarchy now contains **226 nodes**: 68 scoped top-level identifiers and 158 nested provisions. The four Article 21 subparagraph nodes remain `text_status: not_captured` and `legal_status: unverified`.

Sources: [Official eISB Constitution HTML](https://www.irishstatutebook.ie/eli/cons/en/html), Article 21; [official English Constitution PDF, pages 64–65](https://www.irishstatutebook.ie/pdf/en.cons.pdf#page=82) and [continuation](https://www.irishstatutebook.ie/pdf/en.cons.pdf#page=84).


## Article 22 hierarchy capture — Money Bills definition and certification

The Article 22 pass adds **sections 1–2**. Section 1 contains degree-numbered subparagraphs **1°–2°**. Section 2 contains degree-numbered subparagraphs **1°–6°**. The official text does not show further Roman-numbered subdivisions within these paragraphs, so none have been added.

The hierarchy now contains **234 nodes**: 68 scoped top-level identifiers and 166 nested provisions. The eight Article 22 nodes remain `text_status: not_captured` and `legal_status: unverified`.

The source text covers the definition and exclusions for Money Bills, the Ceann Comhairle's certification, and the Seanad/President/Committee of Privileges process. Those topics are noted for navigation only; no legal interpretation or status conclusion is made in this structural capture.

Sources: [Official eISB Constitution HTML](https://www.irishstatutebook.ie/eli/cons/en/html), Article 22; [official English Constitution PDF, pages 66–68](https://www.irishstatutebook.ie/pdf/en.cons.pdf#page=84) and [continuation](https://www.irishstatutebook.ie/pdf/en.cons.pdf#page=86).


## Article 23 hierarchy capture — Time for Consideration of Bills

The Article 23 pass captures **sections 1–2**, with degree-numbered subparagraphs **1°–2° under each section**. Section 1 addresses the stated period for Seanad consideration and the subsequent Dáil resolution; section 2 addresses a Bill initiated in Seanad Éireann and amended by Dáil Éireann. The exact text and legal operation still require a separate verification pass.

The hierarchy now contains **240 total nodes**: 68 scoped top-level identifiers and 172 nested provisions. Article 23's six new nodes remain `text_status: not_captured` and `legal_status: unverified`.

Source: [Official eISB Constitution HTML](https://www.irishstatutebook.ie/eli/cons/en/html), Article 23; [official English Constitution PDF, Article 23](https://www.irishstatutebook.ie/pdf/en.cons.pdf#page=88).
