import { expect, test } from "bun:test";
import { readFileSync } from "fs";
import { resolve } from "path";

const yaml = readFileSync(
  resolve(import.meta.dir, "../../.github/workflows/gha-lake-publish.yml"),
  "utf8",
);

function step(name: string): string {
  const start = yaml.indexOf(`- name: ${name}`);
  expect(start).toBeGreaterThan(-1);
  const next = yaml.indexOf("\n      - name:", start + 1);
  return yaml.slice(start, next === -1 ? undefined : next);
}

test("lake publish is a fenced GCP fallback", () => {
  expect(yaml).toMatch(/name:\s*Automatic Lake Publish \(Fenced GCP Fallback\)/);
  expect(yaml).toMatch(/cron:\s*'7 4,16 \* \* \*'/);
  expect(yaml).toMatch(/gcp-fallback-gate\.ts --job lake-publish-job/);
  expect(yaml).toMatch(/concurrency:\s*\n\s+group: gha-lake-publish\s*\n\s+cancel-in-progress: false/);
  expect(yaml).not.toMatch(/secrets\.GCP_SA_KEY/);
});

test("every GCP-duplicating write step runs only on a fence takeover while raw publication is open", () => {
  for (const name of ["Publish qualified rows", "Enroll published sources"]) {
    expect(step(name)).toMatch(/if: \$\{\{ steps\.gate\.outputs\.proceed == 'true' && steps\.fence\.outputs\.fenced != 'true' \}\}/);
  }
  expect(step("Publish qualified rows")).toMatch(/bun run lake:sync\b/);
  expect(yaml.indexOf("gcp-fallback-gate.ts")).toBeLessThan(yaml.indexOf("bun run lake:sync"));
});

test("GHA-only discovery is manual and still time-fenced", () => {
  const discover = step("Discover a bounded cohort");
  expect(discover).toMatch(/if: \$\{\{ inputs\.discover == true && steps\.gate\.outputs\.window_ok == 'true' \}\}/);
  expect(discover).not.toMatch(/github\.event\.schedule/);
});

test("manual force skips only the health check", () => {
  expect(yaml).toMatch(/force:\s*\n\s+description: "EMERGENCY: skip the GCP health check \(time fence still applies\)"/);
  expect(yaml).toMatch(/FORCE: \$\{\{ github\.event_name == 'workflow_dispatch' && inputs\.force == true \}\}/);
});

test("a closed raw-publication fence skips the GCP wait instead of failing after it", () => {
  const probe = step("Raw lake publication fence");
  expect(probe).toMatch(/id: fence/);
  expect(probe).toMatch(/bun scripts\/gha\/raw-publication-fence-probe\.ts/);
  // The probe runs before the (up to 95-minute) gate, and the gate is skipped
  // while fenced unless a manual discovery run needs its time window.
  expect(yaml.indexOf("bun scripts/gha/raw-publication-fence-probe.ts")).toBeLessThan(yaml.indexOf("bun scripts/gha/gcp-fallback-gate.ts"));
  expect(step("GCP-primary fence")).toMatch(/if: \$\{\{ steps\.fence\.outputs\.fenced != 'true' \|\| inputs\.discover == true \}\}/);
});
