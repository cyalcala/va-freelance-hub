#!/usr/bin/env bash
# Full math verification for vfh-math-core (Wave 1 + Wave 2, MATH-00..MATH-13).
# Every prover must actually run and exit 0. Run from any cwd.
#   SKIP_KANI=1  skip the (slowest) Kani step, e.g. on a laptop without CBMC.
set -euo pipefail
source /workspace/vfh-toolchain/env.sh >/dev/null
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CRATE="$ROOT/crates/vfh-math-core"
LEAN="$ROOT/proofs/vfh-math-lean"
TLA_JAR="/workspace/vfh-toolchain/tla/tla2tools.jar"
SCRATCH="$(mktemp -d)"; trap 'rm -rf "$SCRATCH"' EXIT

step() { echo; echo "== $* =="; }

step "cargo test (Rust kernels + TypeScript parity tests)"
(cd "$CRATE" && cargo test -p vfh-math-core)

step "charon cargo --preset=aeneas"
(cd "$CRATE" && charon cargo --preset=aeneas)

step "aeneas -backend lean (into scratch; never in place)"
aeneas -backend lean -dest "$SCRATCH/lean" -namespace VfhMathCore \
  -use-lean-modules false -split-files "$CRATE/vfh_math_core.llbc"
for f in Types.lean Funs.lean; do
  if ! diff -q "$SCRATCH/lean/VfhMathCore/$f" "$LEAN/VfhMathCore/$f" >/dev/null 2>&1 \
     && ! diff -q "$SCRATCH/lean/$f" "$LEAN/VfhMathCore/$f" >/dev/null 2>&1; then
    echo "Aeneas output for $f differs from the committed translation; regenerate and re-prove." >&2
    exit 1
  fi
done
echo "committed Types.lean / Funs.lean match a fresh Aeneas translation"

step "lake build (Wave 1 + Wave 2 + Wilson reals)"
(cd "$LEAN" && lake build)

step "sorry / axiom scan of hand-written Lean"
if rg -n '^\s*(sorry|axiom|admit)\b|\bsorry\b' \
    "$LEAN/VfhMathTheorems.lean" "$LEAN/VfhMathWave2.lean" "$LEAN/VfhMathWilson.lean" \
    "$LEAN/VfhMathCore/FunsExternal.lean" | rg -v -- '-- .*sorry|sorry-free|sorry/axiom'; then
  echo "FOUND sorry/axiom in hand-written Lean" >&2; exit 1
fi
echo "hand-written Lean is sorry/axiom free"

step "#print axioms (standard axioms only)"
bash "$ROOT/scripts/lean-print-axioms.sh"

if [ "${SKIP_KANI:-0}" != "1" ]; then
  step "cargo kani -p vfh-math-core"
  (cd "$CRATE" && cargo kani -p vfh-math-core)
fi

step "verus proofs/vfh-verus/vfh_math_verus.rs"
verus "$ROOT/proofs/vfh-verus/vfh_math_verus.rs"

for spec in FreshnessAndPrune LakePublish; do
  step "tlc specs/tla/$spec.tla"
  out="$SCRATCH/$spec.out"
  (cd "$ROOT/specs/tla" && java -Xmx1500m -XX:+UseParallelGC -cp "$TLA_JAR" tlc2.TLC \
     -workers 2 -metadir "$SCRATCH/tlc-$spec" -config "$spec.cfg" "$spec.tla") | tee "$out"
  grep -q "No error has been found" "$out" || { echo "TLC found an error in $spec" >&2; exit 1; }
done

echo
echo "MATH VERIFY ALL OK"
