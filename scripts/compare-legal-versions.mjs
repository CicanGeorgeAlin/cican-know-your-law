/**
 * Deterministic, line-oriented comparison of two source-backed legal text snapshots.
 * No legal effect is inferred. Inputs must be verified snapshots of the same provision
 * and language; output describes textual differences only.
 */
export function compareLegalSnapshots(before, after) {
  for (const [label, snapshot] of [["before", before], ["after", after]]) {
    if (!snapshot || snapshot.verification_status !== "verified") {
      throw new Error(label + " snapshot is not marked verified");
    }
    for (const key of ["snapshot_id", "provision_id", "language", "verbatim", "source_url"]) {
      if (typeof snapshot[key] !== "string" || !snapshot[key].trim()) {
        throw new Error(label + " snapshot is missing " + key);
      }
    }
  }
  if (before.provision_id !== after.provision_id) throw new Error("Snapshots refer to different provisions");
  if (before.language !== after.language) throw new Error("Snapshots use different languages");
  if (before.snapshot_id === after.snapshot_id) throw new Error("Snapshots must have different IDs");

  const lines = value => value.replace(/\r\n?/g, "\n").split("\n");
  const a = lines(before.verbatim);
  const b = lines(after.verbatim);
  const dp = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const changes = [];
  let i = 0, j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      changes.push({ type: "unchanged", text: a[i++] });
      j++;
    } else if (j < b.length && (i === a.length || dp[i][j + 1] > dp[i + 1][j])) {
      changes.push({ type: "added", text: b[j++] });
    } else {
      changes.push({ type: "removed", text: a[i++] });
    }
  }
  return {
    provision_id: before.provision_id,
    language: before.language,
    before: { snapshot_id: before.snapshot_id, source_url: before.source_url, version_label: before.version_label },
    after: { snapshot_id: after.snapshot_id, source_url: after.source_url, version_label: after.version_label },
    textual_change_only: true,
    changes,
    summary: {
      added_lines: changes.filter(x => x.type === "added").length,
      removed_lines: changes.filter(x => x.type === "removed").length,
      unchanged_lines: changes.filter(x => x.type === "unchanged").length
    },
    disclaimer: "This is a mechanical text comparison, not a determination of legal effect, commencement, interpretation or current status."
  };
}
