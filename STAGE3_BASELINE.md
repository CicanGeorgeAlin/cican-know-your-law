# Stage 3 baseline — Technical architecture V1

**Project:** CICAN KNOW YOUR LAW  
**Jurisdiction:** Republic of Ireland  
**Status:** Technical architecture foundation complete; pending founder approval  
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
- Latest validation run: [PASS — 167 checks, 7 records](https://github.com/CicanGeorgeAlin/cican-know-your-law/actions/runs/50798469353).

### 3. Legal event history
- Each provision can record commencement, amendment, repeal, expiry, court-order and correction events.
- Events identify the affected provision, effective date where known, instrument citation, official source and explanatory effect note.
- The Act test record demonstrates that commencement must be recorded at provision level: the cited commencement order applies to sections 1 and 9, not automatically to the entire Act.

### 4. Legal text snapshots and comparison
- `data/schema/legal-text-snapshot.schema.json` defines immutable text snapshot metadata and source fields.
- `scripts/compare-legal-versions.mjs` compares two verified snapshots of the same provision and language.
- The comparison reports textual additions, removals and unchanged lines. It explicitly does not decide legal effect or provide legal analysis.
- `scripts/test-legal-version-diff.mjs` tests schema acceptance/rejection and comparison behaviour.
- Latest snapshot/comparison test run: included in the successful validation workflow above.

### 5. Deployment
- Latest GitHub Pages deployment completed successfully: [PASS](https://github.com/CicanGeorgeAlin/cican-know-your-law/actions/runs/50798466451).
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

The automated validation workflow and GitHub Pages deployment for commit `52f1896e5af74f830948315d514ea6b52aa0f5db` both completed successfully on 21 December 2026.

**Founder approval is still required to lock this baseline and begin Stage 4.**
