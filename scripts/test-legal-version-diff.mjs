import { strict as assert } from "node:assert";
import { compareLegalSnapshots } from "./compare-legal-versions.mjs";

const base = {
  provision_id: "IE-TEST-ACT-S1", language: "English",
  verification_status: "verified", source_url: "https://www.irishstatutebook.ie/example"
};
const before = { ...base, snapshot_id: "snapshot-old", version_label: "Earlier text", verbatim: "A person may apply.\nThe court shall decide." };
const after = { ...base, snapshot_id: "snapshot-new", version_label: "Later text", verbatim: "A person may apply.\nThe court may decide." };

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
console.log("PASS: legal snapshot comparison unit tests (8 assertions)");
