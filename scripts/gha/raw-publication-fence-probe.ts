/**
 * Reports whether raw lake publication is fenced, without running the writer.
 *
 * `scripts/lake/sync-to-d1.ts` rejects every real sync with
 * RAW_LAKE_PUBLICATION_BLOCKED (SEV-2 fence). The GHA fallback used to wait up
 * to ~95 minutes in the GCP gate, decide on a takeover (GCP also syncs nothing
 * while fenced, so the backlog straddle always reads as "GCP missed"), then
 * fail in `lake:sync`: 14 of 15 runs red through 2026-12-04. With the fence
 * closed this writes `fenced=true` and the workflow skips the gate and writes.
 */
import { appendFileSync } from "node:fs";
import { RAW_LAKE_PUBLICATION_FENCED } from "../lake/sync-to-d1";

const fenced = RAW_LAKE_PUBLICATION_FENCED === true;
const output = process.env.GITHUB_OUTPUT;
if (output) appendFileSync(output, `fenced=${fenced}\n`);
console.log(
  fenced
    ? "RAW_LAKE_PUBLICATION_BLOCKED: raw lake publication is fenced in scripts/lake/sync-to-d1.ts; the fallback publish/enroll steps are skipped."
    : "Raw lake publication fence is open; the GCP-primary gate decides.",
);
