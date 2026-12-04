import { providerFamily } from "@va-hub/scraper/portfolio-concentration";
import {
  concentrationAllowance,
  type Math08ConcentrationMode,
} from "@va-hub/scraper/math08-concentration";

const UNATTRIBUTED = "unattributed";

function normalizeSourceId(raw: unknown): string {
  return typeof raw === "string" && raw.trim() ? raw : UNATTRIBUTED;
}

export interface NetNewConcentrationReportRow {
  sourceId: string;
  family: string;
  ready: number;
  allowed: number;
  status: "UNKNOWN" | "ALLOWED" | "BLOCKED";
}

/**
 * Apply MATH-08 ceilings to the net-new intake selection.
 *
 * `off` does no work and returns the incoming arrays untouched. `shadow` only
 * reports. `enforce` admits the first `allowed` items per source (selection
 * order preserved) and prepends the rest to the deferred list.
 */
export function applyNetNewConcentration<T extends { sourceId?: string | null }>(
  intake: { selected: T[]; deferred: T[] },
  inventory: { activeTotal: number; bySource: Array<{ sourceId: string; count: number }> },
  mode: Math08ConcentrationMode,
): { selected: T[]; deferred: T[]; report: NetNewConcentrationReportRow[] } {
  if (mode === "off") {
    return { selected: intake.selected, deferred: intake.deferred, report: [] };
  }

  const perSource = new Map<string, number>();
  const perFamily = new Map<string, number>();
  for (const row of inventory.bySource) {
    const sourceId = normalizeSourceId(row.sourceId);
    perSource.set(sourceId, (perSource.get(sourceId) ?? 0) + row.count);
    const family = providerFamily(sourceId);
    perFamily.set(family, (perFamily.get(family) ?? 0) + row.count);
  }

  const readyBySource = new Map<string, number>();
  for (const item of intake.selected) {
    const sourceId = normalizeSourceId(item.sourceId);
    readyBySource.set(sourceId, (readyBySource.get(sourceId) ?? 0) + 1);
  }

  let total = inventory.activeTotal;
  const report: NetNewConcentrationReportRow[] = [];
  for (const [sourceId, ready] of readyBySource) {
    const family = providerFamily(sourceId);
    const allowance = concentrationAllowance(
      perSource.get(sourceId) ?? 0,
      perFamily.get(family) ?? 0,
      total,
      ready,
    );
    report.push({ sourceId, family, ready, allowed: allowance.allowed, status: allowance.status });
    perSource.set(sourceId, (perSource.get(sourceId) ?? 0) + allowance.allowed);
    perFamily.set(family, (perFamily.get(family) ?? 0) + allowance.allowed);
    total += allowance.allowed;
  }

  if (mode === "shadow") {
    return { selected: intake.selected, deferred: intake.deferred, report };
  }

  const allowedBySource = new Map(report.map((row) => [row.sourceId, row.allowed]));
  const admittedBySource = new Map<string, number>();
  const selected: T[] = [];
  const nonAdmitted: T[] = [];
  for (const item of intake.selected) {
    const sourceId = normalizeSourceId(item.sourceId);
    const admitted = admittedBySource.get(sourceId) ?? 0;
    if (admitted < (allowedBySource.get(sourceId) ?? 0)) {
      selected.push(item);
      admittedBySource.set(sourceId, admitted + 1);
    } else {
      nonAdmitted.push(item);
    }
  }

  return { selected, deferred: [...nonAdmitted, ...intake.deferred], report };
}
