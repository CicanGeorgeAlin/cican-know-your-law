# Stage 3 baseline — Technical architecture V1

**Project:** CICAN KNOW YOUR LAW  
**Jurisdiction:** Republic of Ireland  
**Status:** LOCKED — founder approved  
**Baseline date:** 21 December 2026

## What is implemented

### 1. Separation of content and interface
- The six original Constitution demonstration records are stored in `data/constitution/articles.json`.
- The website loads this structured dataset at runtime.
- Search, cards and the legal-reading modal consume structured record fields.
- A visible error state is provided when the dataset cannot be loaded.

### 2. Legal-provision schema and validation
- `data/schema/legal-provision.schema.json` defines required provision fields and allowed values.
- `scripts/validate-data.mjs` validates the Constitution and Act test records, including IDs, citations, provenance, text, legal status, review status, event history and application data-loader integration.
- GitHub Actions runs validation on repository changes and pull requests.
- Latest validation run for the baseline documentation commit: [PASS](https://github.com/CicanGeorgeAlin/cican-know-your-law/actions/runs/50799569836). The preceding code validation passed 167 checks across 7 records.

### 3. Legal event history
- Each provision can record commencement, amendment, repeal, expiry, court-order and correction events.
- Events identify the affected provision, effective date where known, instrument citation, official source and explanatory effect note.
- The Act test record demonstrates that commencement must be recorded at provision level: the cited commencement order applies to sections 1 and 9, not automatically to the entire Act.

### 4. Legal text snapshots and comparison
- `data/schema/legal-text-snapshot.schema.json` defines immutable text snapshot metadata and source fields.
- `scripts/compare-legal-versions.mjs` compares two verified snapshots of the same provision and language.
- The comparison reports textual additions, removals and unchanged lines. It explicitly does not decide legal effect or provide legal analysis.
- `scripts/test-legal-version-diff.mjs` tests schema acceptance/rejection and comparison behaviour.

### 5. Deployment
- The application deployment for the last code baseline completed successfully: [PASS](https://github.com/CicanGeorgeAlin/cican-know-your-law/actions/runs/50798466451).
- The deployment workflow triggered by the later Stage 3 documentation-only commit was cancelled; no application code changed in that documentation commit.
- The site remains a static GitHub Pages application.

## Current data boundary

The current datasets contain six Constitution demonstration records and one Data Protection Act test record. They are architecture fixtures, not a complete legal corpus. The Constitution examples remain marked `needs_verification`; the Act record is also not represented as a verified current consolidated text. The snapshot comparison tests use synthetic fixtures and do not yet establish a history of real legislative versions.

## Explicitly not claimed

- Complete coverage of the Constitution, Acts or Statutory Instruments.
- Current-law verification of every sample provision.
- Exhaustive amendment, commencement or repeal research.
- Solicitor or barrister review.
- Automated end-to-end browser testing or exhaustive device/accessibility testing.
- Automated legal interpretation of textual changes.

## Rules carried into Stage 4

1. Preserve enacted, revised/consolidated and historical texts as distinct source kinds.
2. Prefer official eISB primary-source records; use Law Reform Commission resources as clearly labelled consolidation and legislative-history support.
3. Check commencement and amendments at the affected provision level; never infer that an entire Act commenced because one section did.
4. Preserve source URL, source type, version date, retrieval/capture date and verification status.
5. Keep exact text separate from plain-English explanation and label educational interpretation.
6. Do not mark a record current/verified or professionally reviewed without evidence supporting that exact claim.
7. Keep unresolved legal status visible rather than filling gaps with assumptions.

## Stage 3 acceptance

The Stage 3 architecture and validation foundation is complete. Founder approval was given on 21 December 2026. The validation workflow for the Stage 3 baseline documentation commit completed successfully.

**Stage 3 is LOCKED. Stage 4 is authorised to begin.**
