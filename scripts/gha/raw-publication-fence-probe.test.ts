import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("../../", import.meta.url));
const probePath = fileURLToPath(new URL("./raw-publication-fence-probe.ts", import.meta.url));

describe("raw lake publication fence probe", () => {
  test("the exported fence flag matches what the real writer does", async () => {
    const sync = await import("../lake/sync-to-d1");
    expect(sync.RAW_LAKE_PUBLICATION_FENCED).toBe(true);
    // Fenced => a real (non-dry-run) sync must reject before any work.
    await expect(sync.syncQualifiedJobsToD1(1, false)).rejects.toBeInstanceOf(sync.RawLakePublicationBlockedError);
  });

  test("CLI writes fenced=true to GITHUB_OUTPUT without credentials or network", async () => {
    const dir = mkdtempSync(join(tmpdir(), "fence-probe-"));
    const out = join(dir, "out.txt");
    const child = Bun.spawn({
      cmd: [process.execPath, "--no-env-file", probePath],
      cwd: repoRoot,
      env: { ...process.env, GITHUB_OUTPUT: out, TURSO_DATABASE_URL: "", TURSO_AUTH_TOKEN: "", CLOUDFLARE_API_TOKEN: "" },
      stdout: "pipe", stderr: "pipe",
    });
    const [stdout, exitCode] = await Promise.all([new Response(child.stdout).text(), child.exited]);
    expect(exitCode).toBe(0);
    expect(readFileSync(out, "utf8")).toBe("fenced=true\n");
    expect(stdout).toContain("RAW_LAKE_PUBLICATION_BLOCKED");
  });
});
