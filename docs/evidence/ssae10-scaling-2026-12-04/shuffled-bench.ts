import { allocate, canonicalOrder, type Candidate } from "../../../packages/scraper/ssae10-allocator";
let s = 0x9e3779b9 >>> 0; const rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
for (const n of [1000, 10000, 100000, 1000000]) {
  const c: Candidate[] = Array.from({ length: n }, (_, i) => ({ id: i, score: Math.floor(rnd() * 50), host: rnd() < 0.9 ? 0 : 1 + Math.floor(rnd() * 99), feasible: rnd() > 0.1, cost: { requests: 1, rowsRead: 1 + Math.floor(rnd() * 200), rowsWritten: Math.floor(rnd() * 3), aiUnits: rnd() < 0.05 ? 1 : 0 } }));
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
  const t0 = performance.now(); const o = canonicalOrder(c); const t1 = performance.now();
  const r = allocate(o, { requests: 5000000, rowsRead: 5000000, rowsWritten: 100000, aiUnits: 500 }, 2000, 400, 100); const t2 = performance.now();
  console.log(JSON.stringify({ n, shuffled: true, sortMs: +(t1 - t0).toFixed(3), allocateMs: +(t2 - t1).toFixed(3), selected: r?.count }));
}
