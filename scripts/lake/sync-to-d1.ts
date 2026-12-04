import { getLakeClient } from "./client";
import { toContentHash } from "../../packages/scraper/contentHash";
import { decideAutoPublish, parseJevRaw, type InventorySnapshot } from "./auto-publish-policy";
import { parseMath05WilsonMode } from "../../packages/scraper/math05-wilson";
import { execSync } from "child_process";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";

interface CandidateRow {
  id: number;
  source_id: string;
  source_platform: string;
  source_url: string;
  title: string;
  company: string | null;
  category: string;
  location_raw: string | null;
  description: string | null;
  application_url: string | null;
  posted_at: string | null;
  geo_scope: string;
  ph_eligibility: string;
  fingerprint_hash: string;
}

/**
 * Temporary SEV-2 fence until the raw writer has governed publication controls.
 * Read (never executed) by scripts/gha/raw-publication-fence-probe.ts so the
 * GHA fallback can skip cleanly instead of waiting ~1h and then failing.
 */
export const RAW_LAKE_PUBLICATION_FENCED = true as const;

/** Temporary SEV-2 fence until the raw writer has governed publication controls. */
export class RawLakePublicationBlockedError extends Error {
  readonly code = "RAW_LAKE_PUBLICATION_BLOCKED";

  constructor() {
    super("RAW_LAKE_PUBLICATION_BLOCKED: raw lake publication is disabled pending authority and receipt repair; only read-only dry-run planning is available.");
    this.name = "RawLakePublicationBlockedError";
  }
}

// Legacy raw writer's source set, retained as read-only planning inputs.
// These hard-coded IDs do not prove current publication authority.
const BASE_AUTHORIZED_SOURCE_IDS = new Set([
  "we-work-remotely",
  "remotive",
  "real-work-from-anywhere",
  "jobicy-admin-support-apac",
  "jobicy-supporting-apac",
  "remote-ok",
  "himalayas:remote-jobs",
  "breezy:20four7va",
  "breezy:sourcefit",
  "breezy:yokly",
  "breezy:remote-craft",
  "breezy:value-virtual-assistants",
]);

/**
 * Legacy read-only planning uses `decideAutoPublish` for auto-approved tenants.
 * `--hold-auto-approved` excludes those planning grants; the old
 * `--allow-auto-approved` alias remains a no-op. Neither bypasses the central
 * real-publication fence.
 */
export function parseSyncArgs(argv: string[]): {
  limit: number;
  dryRun: boolean;
  holdAutoApproved: boolean;
} {
  const DEFAULT_LIMIT = 200;
  const MAX_LIMIT = 500;
  let limit = DEFAULT_LIMIT;
  for (const arg of argv) {
    const n = Number.parseInt(arg, 10);
    if (Number.isSafeInteger(n) && n > 0) {
      limit = Math.min(n, MAX_LIMIT);
      break;
    }
  }
  return {
    limit,
    dryRun: argv.includes("--dry-run"),
    holdAutoApproved: argv.includes("--hold-auto-approved"),
  };
}

export interface HeldSourceRow {
  source_id: string;
  held_count: number;
}

/**
 * The line a publisher tick prints about its own result. `warn` whenever the tick
 * published nothing while qualified supply was held, because a success exit that reads as
 * "healthy" is exactly what let a day of held supply pass unremarked.
 */
export interface PublishOutcomeNotice {
  level: "warn" | "log";
  line: string;
}

/**
 * INCIDENT-0410(v) — publisher honesty for a run that publishes nothing.
 *
 * A publisher tick that returns success while qualified supply sits held by the source
 * gate is indistinguishable, in the exit status and in the durable record, from a run with
 * nothing to publish. That is how 60 held rows stayed invisible for a day. These two pure
 * functions turn the run's own outcome and the held cohort into what the operator actually
 * reads: which source_ids the gate refused, how many rows each holds, the total, and
 * whether this tick published anything at all.
 *
 * They report. They authorize nothing, publish nothing, and add no threshold: the rows stay
 * held exactly as before and the sync decision is untouched.
 */
export function formatPublishOutcomeNotice(
  published: number,
  held: readonly HeldSourceRow[],
): PublishOutcomeNotice {
  const heldTotal = held.reduce((sum, row) => sum + (Number.isFinite(row.held_count) ? row.held_count : 0), 0);
  const heldSources = held.filter((row) => Number.isFinite(row.held_count) && row.held_count > 0).length;
  if (published > 0) {
    return {
      level: "log",
      line: `Successfully synced ${published} qualified opportunities from Turso Lake into Production D1!`,
    };
  }
  if (published < 0) {
    return {
      level: "warn",
      line: `Reported a publication count of ${published}, which no run can produce. The receipt is untrustworthy; treat this tick as unobserved rather than healthy.`,
    };
  }
  if (heldTotal > 0) {
    return {
      level: "warn",
      line: `Published 0 opportunities while ${heldTotal} qualified row(s) across ${heldSources} source(s) remain held by the source gate. A success exit here means supply-starved, not healthy.`,
    };
  }
  return {
    level: "log",
    line: "Published 0 opportunities: no authorized QUALIFIED_READY candidate was visible to this tick.",
  };
}
/**
 * Which qualified rows the source gate is withholding, most-held first, so the reason a
 * tick published nothing is readable without opening a database. Silent for an empty or
 * all-zero cohort, so a healthy run is never warned about.
 */
export function formatHeldSupplyNotice(held: readonly HeldSourceRow[], topN = 5): string[] {
  const rows = held
    .filter((row) => row.held_count > 0)
    .sort((a, b) => b.held_count - a.held_count || a.source_id.localeCompare(b.source_id));
  if (rows.length === 0) return [];

  const total = rows.reduce((sum, row) => sum + row.held_count, 0);
  const shown = rows.slice(0, Math.max(0, topN));
  const lines = shown.map(
    (row) =>
      `  [Queue] HELD ${row.held_count} QUALIFIED_READY row(s) — source gate: "${row.source_id}" is not an authorized source_id.`,
  );
  if (rows.length > shown.length) {
    lines.push(
      `  [Queue] HELD ... and ${rows.length - shown.length} more source(s) withheld by the same gate.`,
    );
  }
  lines.push(
    `  [Queue] HELD TOTAL ${total} qualified row(s) cannot publish: the source gate refused their source_id.`,
  );
  return lines;
}

export interface DiscoveryTenantRow {
  source_id: string;
  job_count: number;
  qualified_ready: number;
  ph_rate: number;
  jev_raw: string | null;
}

export interface PlannedSource {
  sourceId: string;
  publishCount: number;
  reason: string;
}

export function planAutoPublishSources(
  tenants: DiscoveryTenantRow[],
  inventory: InventorySnapshot | null,
  holdAutoApproved: boolean,
): PlannedSource[] {
  if (holdAutoApproved) return [];
  const planned: PlannedSource[] = [];
  for (const tenant of tenants) {
    if (!tenant.source_id) continue;
    const jev = parseJevRaw(tenant.jev_raw);
    const qualifiedReady = Math.max(tenant.qualified_ready, 0);
    const totalJobs = Math.max(tenant.job_count, qualifiedReady);
    const decision = decideAutoPublish({
      sourceId: tenant.source_id,
      totalJobs,
      qualifiedReady,
      jevChoice: jev?.choice ?? null,
      jevConfidence: jev?.confidence ?? null,
      inventory,
      wilsonMode: parseMath05WilsonMode(process.env.MATH05_WILSON_MODE),
    });
    if (decision.wilsonExactCleared !== undefined) {
      const floatCleared = decision.wilsonLower !== null && decision.wilsonLower >= 0.2;
      if (decision.wilsonExactCleared !== floatCleared) {
        console.log(
          `  [math05-shadow] ${tenant.source_id}: qualifiedReady=${qualifiedReady} totalJobs=${totalJobs} float=${floatCleared} exact=${decision.wilsonExactCleared}`,
        );
      }
    }
    console.log(`  [AutoPublish] ${tenant.source_id}: ${decision.action} x${decision.publishCount} — ${decision.reason}`);
    if (decision.action === "PUBLISH" && decision.publishCount > 0) {
      planned.push({ sourceId: tenant.source_id, publishCount: decision.publishCount, reason: decision.reason });
    }
  }
  return planned;
}

export async function loadAutoApprovedTenants(
  client: ReturnType<typeof getLakeClient>,
): Promise<DiscoveryTenantRow[]> {
  try {
    const res = await client.execute(`
      SELECT source_id, job_count, qualified_ready, ph_rate, jev_raw
      FROM lake_ats_discovery
      WHERE review_status = 'auto_approved';
    `);
    return res.rows.map((row) => ({
      source_id: String(row.source_id ?? ""),
      job_count: Number(row.job_count ?? 0),
      qualified_ready: Number(row.qualified_ready ?? 0),
      ph_rate: Number(row.ph_rate ?? 0),
      jev_raw: row.jev_raw == null ? null : String(row.jev_raw),
    }));
  } catch (err: any) {
    if (!err.message?.includes("no such table")) {
      console.warn(`  [AuthSet] Could not query lake_ats_discovery: ${err.message}`);
    }
    return [];
  }
}

/**
 * SQLite string-literal escaping for the generated D1 batch file.
 * Single quotes are doubled (SQLite convention); NUL bytes are stripped
 * because SQLite text cannot contain them.
 */
export function escapeSql(str: string | null | undefined): string {
  if (str === null || str === undefined) return "NULL";
  return `'${str.replace(/\0/g, "").replace(/'/g, "''")}'`;
}

/** Minimum-field guard: rows without a title and canonical URL are never synced. */
export function isSyncableCandidate(job: Pick<CandidateRow, "title" | "source_url">): boolean {
  return Boolean(job.title?.trim()) && Boolean(job.source_url?.trim());
}

/** Builds one legacy raw upsert for offline gap characterization.
 * This statement can reactivate rows; it is not a governed publication path.
 *
 * HONESTY CONTRACT (§20 freshness, §2 anti-fabrication):
 * - Unknown `posted_at` stays SQL NULL (never `now()`). A sync event is not
 *   a posting event; downstream ordering already falls back via
 *   `coalesce(posted_at, scraped_at)`.
 * - `ph_eligibility` must already be `eligible_verified`/`eligible_likely`
 *   (the SELECT guarantees this); anything else throws instead of
 *   defaulting to `eligible_verified`.
 * - Unknown `geo_scope` stays `'unknown'` (the schema's honest value),
 *   never `'worldwide'`.
 */
export function buildSyncSql(job: CandidateRow): string {
  if (job.ph_eligibility !== "eligible_verified" && job.ph_eligibility !== "eligible_likely") {
    throw new Error(
      `Refusing to sync row id=${job.id} with ph_eligibility=${JSON.stringify(job.ph_eligibility)} (must be eligible_verified/eligible_likely).`
    );
  }
  const titleVal = escapeSql(job.title);
  const companyVal = escapeSql(job.company || "Unknown");
  const sourceUrlVal = escapeSql(job.source_url);
  const sourcePlatformVal = escapeSql(job.source_platform);
  const sourceIdVal = escapeSql(job.source_id);
  const categoryVal = escapeSql(job.category || "other");
  const locationRawVal = escapeSql(job.location_raw || "Remote");
  const descriptionVal = escapeSql(job.description?.slice(0, 1000) || "");
  const applicationUrlVal = escapeSql(job.application_url || job.source_url);
  const postedAtVal = job.posted_at?.trim() ? escapeSql(job.posted_at) : "NULL";
  const canonicalHash = toContentHash(job.title, job.source_url);
  const contentHashVal = escapeSql(canonicalHash);
  const geoScopeVal = escapeSql(job.geo_scope?.trim() ? job.geo_scope : "unknown");
  const phEligibilityVal = escapeSql(job.ph_eligibility);

  return `
      INSERT INTO opportunities (
        title, company, type, source_url, source_platform, source_id,
        category, location_type, location_raw, description,
        application_url, posted_at, is_active, content_hash,
        geo_scope, ph_eligibility, scraped_at, last_seen_in_feed_at
      ) VALUES (
        ${titleVal}, ${companyVal}, 'freelance', ${sourceUrlVal}, ${sourcePlatformVal}, ${sourceIdVal},
        ${categoryVal}, 'remote', ${locationRawVal}, ${descriptionVal},
        ${applicationUrlVal}, ${postedAtVal}, 1, ${contentHashVal},
        ${geoScopeVal}, ${phEligibilityVal}, datetime('now'), datetime('now')
      )
      ON CONFLICT(source_url) DO UPDATE SET
        last_seen_in_feed_at = datetime('now'),
        is_active = 1,
        ph_eligibility = excluded.ph_eligibility,
        geo_scope = excluded.geo_scope;
    `.trim();
}

/** Legacy empty-ID unlimited receipt for offline gap characterization only. */
export function buildPublicationReceiptSql(
  sourceId: string,
  count: number,
  now: string = new Date().toISOString()
): string {
  const tickKey = escapeSql(`lake-sync:${now}`);
  const retryKey = escapeSql(`lake-sync:${now}:${sourceId}:${count}`);
  const sourceIdEsc = escapeSql(sourceId);
  const nowEsc = escapeSql(now);
  return `
      INSERT INTO source_publication_ledger (
        source_id, tick_key, retry_key, mode, proposed_count, published_count, published_ids_json, decided_at
      ) VALUES (
        ${sourceIdEsc}, ${tickKey}, ${retryKey}, 'unlimited', ${count}, ${count}, '[]', ${nowEsc}
      );
    `.trim();
}

/** Fetches current production serving inventory snapshot from Cloudflare D1 (F2 repair). */
export function fetchD1InventorySnapshot(cwd = process.cwd()): InventorySnapshot | null {
  try {
    const sql = "SELECT source_id as sourceId, count(*) as count FROM opportunities WHERE is_active = 1 GROUP BY source_id;";
    const cmd = `bun run --cwd apps/web wrangler d1 execute DB --remote --env production --command "${sql}"`;
    const output = execSync(cmd, { cwd, encoding: "utf-8", maxBuffer: 50 * 1024 * 1024 });
    const startIdx = output.indexOf("[");
    if (startIdx === -1) return null;
    const parsed = JSON.parse(output.slice(startIdx));
    const rows = (parsed[0]?.results ?? []) as Array<{ sourceId: string | null; count: number }>;
    const bySource = rows.map((r) => ({
      sourceId: r.sourceId || "unattributed",
      count: Number(r.count || 0),
    }));
    const activeTotal = bySource.reduce((sum, r) => sum + r.count, 0);
    return { activeTotal, bySource };
  } catch (err: any) {
    console.warn("  [Inventory] Could not fetch D1 inventory snapshot:", err.message);
    return null;
  }
}

/** Remote D1 rejects SQL BEGIN/COMMIT, so the batch is a sequence of idempotent statements. */
export function buildBatchSql(statements: string[]): string {
  return statements.join("\n\n");
}

/** Repo-pinned wrangler invocation (matches the savepoint's MODULE_NOT_FOUND lesson). */
function wranglerD1Command(tempSqlFile: string): string {
  const repoRoot = path.resolve(import.meta.dir, "..", "..");
  const pinned = path.join(repoRoot, "node_modules", "wrangler", "bin", "wrangler.js");
  const config = path.join(repoRoot, "apps", "web", "wrangler.jsonc");
  if (fs.existsSync(pinned)) {
    return `bun "${pinned}" d1 execute DB --remote --env production --config "${config}" --file="${tempSqlFile}"`;
  }
  return `bunx wrangler@4.143.0 d1 execute DB --remote --env production --config "${config}" --file="${tempSqlFile}"`;
}

const CANDIDATE_SELECT = `
  SELECT id, source_id, source_platform, source_url, title, company,
         category, location_raw, description, application_url,
         posted_at, geo_scope, ph_eligibility, fingerprint_hash
  FROM lake_candidate_jobs
  WHERE status = 'QUALIFIED_READY'
    AND ph_eligibility IN ('eligible_verified', 'eligible_likely')
    AND source_id IN (`;

export async function syncQualifiedJobsToD1(
  limit = 200,
  dryRun = false,
  opts: { holdAutoApproved?: boolean; inventory?: InventorySnapshot | null } = {}
): Promise<{ syncedCount: number; generatedStatementCount?: number; sample?: string }> {
  if (RAW_LAKE_PUBLICATION_FENCED && dryRun !== true) throw new RawLakePublicationBlockedError();
  console.log(`\n=== Starting automatic lake sync to Cloudflare D1 (Limit: ${limit}, DryRun: ${dryRun}) ===`);
  const client = getLakeClient();
  const holdAutoApproved = opts.holdAutoApproved === true;
  const inventory = opts.inventory !== undefined ? opts.inventory : (dryRun ? null : fetchD1InventorySnapshot());
  if (inventory) {
    console.log(`  [Inventory] Loaded serving snapshot: ${inventory.activeTotal} active opportunities across ${inventory.bySource.length} sources.`);
  }
  const tenants = await loadAutoApprovedTenants(client);
  const planned = planAutoPublishSources(tenants, inventory, holdAutoApproved);
  if (holdAutoApproved && tenants.length > 0) {
    console.warn(`  [AutoPublish] Kill switch held ${tenants.length} auto-approved tenant(s).`);
  }
  const baseIds = [...BASE_AUTHORIZED_SOURCE_IDS];
  console.log(`  [AuthSet] Base sources ${baseIds.length}; auto-publish sources ${planned.length}.`);

  const candidates: CandidateRow[] = [];
  const seen = new Set<number>();
  let remaining = limit;

  for (const source of planned) {
    if (remaining <= 0) break;
    const take = Math.min(source.publishCount, remaining);
    const res = await client.execute({
      sql: `${CANDIDATE_SELECT}?) ORDER BY id ASC LIMIT ?;`,
      args: [source.sourceId, take],
    });
    for (const row of res.rows as unknown as CandidateRow[]) {
      if (seen.has(row.id)) continue;
      seen.add(row.id);
      candidates.push(row);
      remaining -= 1;
    }
  }

  if (remaining > 0 && baseIds.length > 0) {
    const placeholders = baseIds.map(() => "?").join(",");
    const res = await client.execute({
      sql: `${CANDIDATE_SELECT}${placeholders}) ORDER BY id ASC LIMIT ?;`,
      args: [...baseIds, remaining],
    });
    for (const row of res.rows as unknown as CandidateRow[]) {
      if (seen.has(row.id)) continue;
      seen.add(row.id);
      candidates.push(row);
    }
  }

  const authorizedList = [...baseIds, ...planned.map((source) => source.sourceId)];
  const heldPlaceholders = authorizedList.map(() => "?").join(",");
  let heldRows: HeldSourceRow[] = [];
  try {
    const held = await client.execute({
      sql: `
        SELECT source_id, COUNT(*) AS held_count FROM lake_candidate_jobs
        WHERE status = 'QUALIFIED_READY'
          AND ph_eligibility IN ('eligible_verified', 'eligible_likely')
          AND source_id NOT IN (${heldPlaceholders})
        GROUP BY source_id
        ORDER BY held_count DESC, source_id ASC;`,
      args: [...authorizedList],
    });
    heldRows = held.rows as unknown as HeldSourceRow[];
    for (const line of formatHeldSupplyNotice(heldRows)) console.warn(line);
  } catch {
    // Observability only; never blocks the sync.
  }

  if (candidates.length === 0) {
    const notice = formatPublishOutcomeNotice(0, heldRows);
    if (notice.level === "warn") console.warn(notice.line);
    else console.log(notice.line);
    return { syncedCount: 0 };
  }

  console.log(`Found ${candidates.length} authorized qualified jobs in Turso Lake ready for D1 sync.`);

  // 2. Generate idempotent D1 SQL statements with canonical content hash
  const sqlStatements: string[] = [];
  const syncedIds: number[] = [];
  const countsBySource = new Map<string, number>();

  for (const job of candidates) {
    if (!isSyncableCandidate(job)) {
      console.warn(`  [Sync] Skipping unsyncable row id=${job.id} (missing title or source_url).`);
      continue;
    }
    try {
      sqlStatements.push(buildSyncSql(job));
      countsBySource.set(job.source_id, (countsBySource.get(job.source_id) || 0) + 1);
    } catch (err: any) {
      console.warn(`  [Sync] Skipping row id=${job.id}: ${err.message}`);
      continue;
    }
    syncedIds.push(job.id);
  }

  // Record publication receipts for all synced sources (F1 repair)
  const receiptNow = new Date().toISOString();
  for (const [sourceId, count] of countsBySource.entries()) {
    sqlStatements.push(buildPublicationReceiptSql(sourceId, count, receiptNow));
  }

  if (dryRun) {
    console.log(`[DRY RUN] Generated ${sqlStatements.length} SQL statements. Sample:`);
    console.log(sqlStatements[0]);
    return { syncedCount: 0, generatedStatementCount: sqlStatements.length, sample: sqlStatements[0] };
  }

  // Historical raw execution below is unreachable while the central fence is active.
  // Sequential statements do not establish atomic receipts or safe retry semantics.
  const tempSqlFile = path.join(os.tmpdir(), `va-hub-lake-sync-${Date.now()}.sql`);
  const batchSql = buildBatchSql(sqlStatements);
  fs.writeFileSync(tempSqlFile, batchSql, "utf-8");

  try {
    console.log(`Executing batch sync of ${sqlStatements.length} opportunities into Cloudflare D1...`);
    const cmd = wranglerD1Command(tempSqlFile);
    const output = execSync(cmd, { encoding: "utf-8" });
    console.log("Wrangler D1 execution output:", output);

    // 4. Mark candidate rows as SYNCED_TO_D1 in Turso Lake
    console.log("Marking candidate rows as SYNCED_TO_D1 in Turso Lake...");
    for (const id of syncedIds) {
      await client.execute({
        sql: `UPDATE lake_candidate_jobs SET status = 'SYNCED_TO_D1', synced_to_d1_at = datetime('now') WHERE id = ?;`,
        args: [id],
      });
    }

    const notice = formatPublishOutcomeNotice(syncedIds.length, heldRows);
    if (notice.level === "warn") console.warn(notice.line);
    else console.log(notice.line);
    return { syncedCount: syncedIds.length };
  } finally {
    if (fs.existsSync(tempSqlFile)) {
      fs.unlinkSync(tempSqlFile);
    }
  }
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const { limit, dryRun, holdAutoApproved } = parseSyncArgs(args);

  syncQualifiedJobsToD1(limit, dryRun, { holdAutoApproved }).catch((err) => {
    console.error("Sync to D1 failed:", err);
    process.exit(1);
  });
}
