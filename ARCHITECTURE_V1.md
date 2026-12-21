# CICAN KNOW YOUR LAW — Technical Architecture V1

**Status:** Stage 3 design specification  
**Jurisdiction:** Republic of Ireland  
**Principle:** Evidence-first, source-traceable, version-aware legal education.

## 1. Architecture decision

Keep GitHub Pages as the hosting platform and use a static, browser-delivered application. Separate the user interface from the legal content dataset. Legal content must not be embedded in rendering logic.

Initial structure proposed:

```text
/
  index.html
  README.md
  DESIGN_BASELINE_V2.md
  STAGE2_BASELINE.md
  ARCHITECTURE_V1.md
  /data
    /constitution
      articles.json
    /legislation
      acts.json
      instruments.json
  /assets
```

The existing single-file prototype remains the presentation layer during this stage. A later implementation can load validated JSON datasets without changing the locked visual baseline.

## 2. Legal provision record

Every learning item must have a stable archive identifier and explicit provenance. Proposed record:

```json
{
  "id": "IE-CONST-1937-ART-040-001",
  "jurisdiction": "IE",
  "document_type": "constitution",
  "title": "Equality before the law",
  "citation": {
    "short": "Constitution of Ireland, Article 40.1",
    "official_url": "https://www.irishstatutebook.ie/eli/cons/en/html"
  },
  "text": {
    "verbatim": "Exact text copied from the cited official source.",
    "language": "en"
  },
  "legal_status": {
    "status": "needs_verification",
    "commencement_date": null,
    "effective_from": null,
    "effective_to": null
  },
  "version": {
    "source_version_date": null,
    "checked_at": null,
    "amendment_notes": [],
    "supersedes": null
  },
  "learning": {
    "plain_english": "",
    "everyday_relevance": "",
    "examples": [],
    "limitations": [],
    "quiz_ids": []
  },
  "review": {
    "editorial_status": "draft",
    "legal_professional_review": "not_reviewed",
    "reviewer": null,
    "reviewed_at": null
  },
  "provenance": {
    "source_name": "Irish Statute Book",
    "source_type": "official_primary",
    "source_url": "https://www.irishstatutebook.ie/eli/cons/en/html",
    "retrieved_at": null,
    "verification_notes": ""
  }
}
```

This is a schema example only. Placeholder text is not publishable legal content.

## 3. Required data rules

- Stable IDs must not depend on display titles.
- Verbatim text must be stored separately from summaries and examples.
- Every legal statement must identify its jurisdiction and source.
- Never silently overwrite a previous text version; preserve version history.
- Record commencement and effective dates only when supported by official evidence.
- Distinguish enacted, commenced, amended, repealed, expired, prospective and unverified status where evidence supports those labels.
- Do not infer that an amendment is in force merely because an amending Act exists.
- Record unknown values as null or an explicit unknown status, never invent a date.
- Every record must carry a last-checked timestamp and a review status.
- Legal-professional review must be separately recorded and never implied by editorial checking.
- Explanations must be labelled educational and must not be presented as the official text.

## 4. Quiz record

Quizzes should reference provision IDs rather than duplicate legal text. Each question needs a stable ID, question, answer options, correct option identifier, explanation, difficulty and linked provision IDs. Questions must be checked against the exact legal version they teach.

## 5. Search and indexing

Search should index approved display title, short citation, topic tags, plain-English explanation and verified legal text. Search results must resolve to a stable provision ID. Future full-corpus search should support exact citation, title, phrase, topic and common-language queries. Search must not return draft or withdrawn content as current law without an explicit status label.

## 6. Publication gates

A record cannot be marked publishable until:
1. An official source is recorded.
2. The exact quotation is checked against that source.
3. Citation and provision identity are checked.
4. Amendment and commencement status are checked or clearly marked unresolved.
5. The explanatory text is reviewed for fidelity and clearly separated from law.
6. The review state is honestly displayed.

A professionally reviewed label requires documented review by a qualified Irish legal professional.

## 7. Next implementation sequence

1. Validate this record model against the Constitution and an Act.
2. Define machine-checkable JSON validation rules.
3. Extract the current six constitutional cards into data records without changing their wording.
4. Connect the existing card renderer and search to the dataset.
5. Add automated checks for unique IDs, required provenance and valid references.

No bulk ingestion should begin until the schema and validation gates are tested.


## 8. Stage 3 implementation update

The first implementation slice is now committed:

- `data/constitution/articles.json` contains the six existing prototype records. Their existing quotations and explanatory text were transferred without deliberate rewriting.
- `index.html` fetches this file at `./data/constitution/articles.json`; card rendering, search, and the legal detail modal read the structured fields.
- A load-failure state is displayed if the dataset cannot be fetched.
- `data/schema/legal-provision.schema.json` defines required fields, allowed document types, legal-status states, and review states.
- Each prototype record is marked `needs_verification`; retrieval/check dates and commencement/effective dates remain null until supported by source-level checks.
- Each record links to the official eISB Constitution page. Provision-specific verification, amendments, commencement, and complete context remain outstanding.

The dataset is a prototype migration, not a completed legal corpus. The next implementation slice is to add repeatable validation (including schema conformance, unique IDs, official-source URLs, and quiz/provision references), then validate the record model against an Act before bulk ingestion.


## Legal event history extension

Each provision's `version.legal_events` array records traceable legal events without overwriting the text record. Supported event types are commencement, amendment, repeal, expiry, court order and correction. Each event identifies the affected provision, effective date (or null where unknown), instrument citation, official source URL and a concise effect note.

Events are provision-specific. A commencement event for one section must never be treated as commencement of the entire Act. The Data Protection Act 2018 Section 1 test record demonstrates this with S.I. No. 174/2018, article 2. The record remains marked `needs_verification`; this event-history example does not certify the current revised text of the Act.

The schema validates event shape. It does not independently establish legal effect: source review and legal verification remain separate publication gates.


## Legal text snapshot and comparison layer

The architecture now distinguishes legal event history from immutable text snapshots. Event history records legal effects such as commencement or amendment; snapshots preserve a specific source text as enacted, revised, consolidated or historical. Each snapshot carries a stable snapshot ID, provision ID, language, source URL, source kind, source-version date where known, capture timestamp and explicit verification status. See `data/schema/legal-text-snapshot.schema.json` and `LEGAL_VERSIONING.md`.

A deterministic line-diff utility compares only two verified snapshots of the same provision and language. It reports textual additions, removals and unchanged lines while retaining both source references. It does not infer legal effect or replace the event register. Synthetic examples are used only for unit testing; no unverified historic/current wording is presented as an actual snapshot.
