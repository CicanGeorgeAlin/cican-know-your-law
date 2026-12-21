# Legal text snapshots and comparison

A legal provision can have multiple source-backed text snapshots over time. A snapshot is immutable once registered and records its own source URL, source kind (enacted, revised, consolidated or historical), source-version date where known, capture time, language and verification state. The snapshot schema is `data/schema/legal-text-snapshot.schema.json`.

The comparison utility in `scripts/compare-legal-versions.mjs` performs a deterministic line-oriented diff. It accepts only two snapshots marked verified, for the same stable provision ID and language, with distinct snapshot IDs. It reports added, removed and unchanged lines and retains both source URLs in its result.

**Critical limitation:** a textual diff is not a legal analysis. It cannot determine whether an amendment was commenced, whether text is legally operative on a particular date, whether transitional provisions apply, or what a court would decide. Those questions remain linked to the provision-specific legal event register and source verification. No historic or current snapshot has been fabricated for the test suite; unit tests use clearly synthetic text solely to test comparison behaviour.

## Source hierarchy

The eISB provides enacted Acts and amendment/commencement information. Where available, it links to Revised Acts maintained by the Law Reform Commission. The Commission describes Revised Acts as consolidated texts showing amendments and information about previous versions and commencement. These source types must remain distinguishable in CICAN records. See the [eISB FAQ](https://www.irishstatutebook.ie/eli/faq.html) and the [Law Reform Commission's 2025 Access to Legislation report](https://www.lawreform.ie/wp-content/uploads/2026/11/Law-Reform-C-Annual-Report-2025-FINAL-PDF-ENG.pdf#page=19).
