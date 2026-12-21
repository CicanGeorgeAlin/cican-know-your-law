# CICAN KNOW YOUR LAW — Stage 2 Baseline

**Status:** LOCKED — founder approved  
**Date:** 21 December 2026  
**Scope:** User experience and navigation

## Approval and deployment

The founder reviewed the updated experience and explicitly approved it. Stage 2 is closed. The approved visual direction from Stage 1 remains unchanged.

- **Implementation commit:** `bb19c34ef477162064a984841d02ed6ae41eb6bc`
- **Index blob at baseline review:** `3d04bbd084ae8b331753b412a8fb77d4d27f4785`
- **Pages deployment:** https://github.com/CicanGeorgeAlin/cican-know-your-law/actions/runs/50793799647
- **Deployment result:** successful

## Locked experience decisions

- Search across card titles, summaries, citations, quotations and topics.
- Live result count and clear-search action.
- Topic filters for All, Constitution, Rights, Justice and Everyday Life.
- Filter controls expose their selected state.
- Empty search state provides a direct way to restore all cards.
- Mobile navigation communicates expanded/collapsed state and closes after navigation.
- Legal-reading modal has labelled dialog semantics.
- Opening a card moves focus into the modal and prevents background scrolling.
- Escape closes the modal and restores focus to the invoking control.
- Keyboard focus is kept within the open modal.
- Quiz question counter reflects the three-question round.

## Verification performed

- Latest index file retrieved from GitHub after commit.
- JavaScript syntax check: PASS.
- Search, clear, filter, empty-state and reset code paths inspected.
- Modal Escape, focus restoration, focus containment and scroll locking inspected.
- Mobile menu state and positioning inspected.
- GitHub Pages deployment workflow completed successfully.

## Scope and limitations

These are source-code and deployment checks, not a complete automated browser test suite. Real-device visual testing and exhaustive interaction testing across browsers remain part of the later QA stage. The current content library is still a small prototype, not a complete legal database.

## Change control

Stage 2 is closed. Later work must preserve the locked navigation and interaction decisions. Fix defects where necessary, but do not materially redesign the approved experience without explicitly reopening the relevant stage.
