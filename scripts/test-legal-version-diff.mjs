import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { compareLegalSnapshots } from "./compare-legal-versions.mjs";

const schema = JSON.parse(await readFile("data/schema/legal-text-snapshot.schema.json", "utf8"));
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validateSnapshot = ajv.compile(schema);
const base = {
  provision_id: "IE-TEST-ACT-S1", language: "English",
  verification_status: "verified", source_url: "https://www.irishstatutebook.ie/example",
  source_kind: "historical", source_version_date: null,
  captured_at: "2026-12-21T12:00:00Z"
};
const before = { ...base, snapshot_id: "snapshot-old", version_label: "Earlier text", verbatim: "A person may apply.\\nThe court shall decide." };
const after = { ...base, snapshot_id: "snapshot-new", version_label: "Later text", verbatim: "A person may apply.\\nThe court may decide." };

assert(validateSnapshot(before), "synthetic earlier snapshot conforms to schema");
assert(validateSnapshot(after), "synthetic later snapshot conforms to schema");
assert(!validateSnapshot({ ...after, source_kind: "guess" }), "invalid source kind is rejected");
assert(!validateSnapshot({ ...after, captured_at: "not-a-date" }), "invalid capture timestamp is rejected");
assert(!validateSnapshot({ ...after, unexpected_field: true }), "unknown snapshot field is rejected");

const result = compareLegalSnapshots(before, after);
assert.deepEqual(result.summary, { added_lines: 1, removed_lines: 1, unchanged_lines: 1 });
assert(result.changes.some(x => x.type === "removed" && x.text === "The court shall decide."));
assert(result.changes.some(x => x.type === "added" && x.text === "The court may decide."));
assert.equal(result.textual_change_only, true);
assert.throws(() => compareLegalSnapshots(before, { ...after, provision_id: "OTHER" }), /different provisions/);
assert.throws(() => compareLegalSnapshots(before, { ...after, language: "Irish" }), /different languages/);
assert.throws(() => compareLegalSnapshots(before, { ...after, verification_status: "unverified" }), /not marked verified/);
assert.throws(() => compareLegalSnapshots(before, { ...after, snapshot_id: "snapshot-old" }), /different IDs/);
assert.deepEqual(compareLegalSnapshots(before, { ...after, verbatim: before.verbatim }).summary,
  { added_lines: 0, removed_lines: 0, unchanged_lines: 2 });
console.log("PASS: snapshot schema and comparison tests (13 assertions)");
