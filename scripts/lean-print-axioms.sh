#!/usr/bin/env bash
# Print the axioms of every hand-written theorem (Wave 1 + Wave 2) and fail unless
# each public theorem depends only on Lean's standard axioms (propext, Classical.choice, Quot.sound).
set -euo pipefail
LEAN_DIR="$(cd "$(dirname "$0")/../proofs/vfh-math-lean" && pwd)"
cd "$LEAN_DIR"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
{
  echo "import VfhMathTheorems"
  echo "import VfhMathWilson"
  grep -oP "^theorem \K[A-Za-z_0-9']+" VfhMathTheorems.lean | sed 's/^/#print axioms /'
  grep -oP "^theorem \K[A-Za-z_0-9']+" VfhMathWave2.lean | sed 's/^/#print axioms VfhWave2./'
  grep -oP "^theorem \K[A-Za-z_0-9']+" VfhMathWilson.lean | sed 's/^/#print axioms VfhWave2Real./'
} > "$TMP/Axioms.lean"
lake env lean "$TMP/Axioms.lean" > "$TMP/out.txt" 2>&1 || true
total=$(grep -c "^#print axioms" "$TMP/Axioms.lean")
cat "$TMP/out.txt"
bad=$(grep -E "axioms|does not depend" "$TMP/out.txt" | grep -vE "depends on axioms: \[((propext|Classical\.choice|Quot\.sound)(, )?)+\]$|does not depend on any axioms" || true)
seen=$(grep -cE "depends on axioms|does not depend on any axioms" "$TMP/out.txt" || true)
if [ -n "$bad" ] || [ "$seen" -ne "$total" ] || grep -q "error" "$TMP/out.txt"; then
  echo "AXIOM CHECK FAILED ($seen/$total reported)" >&2; echo "$bad" >&2; exit 1
fi
echo "AXIOMS OK: $total theorems, standard axioms only (no sorryAx)"
