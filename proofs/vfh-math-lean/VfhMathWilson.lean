import VfhMathWave2
import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Tactic

/-!
# MATH-05: the integer Wilson kernel decides the real Wilson bound exactly

Kept in its own module so the real-analysis imports stay out of `VfhMathWave2`.
-/

set_option linter.unusedVariables false
set_option linter.unusedTactic false

open Aeneas Aeneas.Std Result ControlFlow Error
open VfhMathCore

namespace VfhWave2Real

open VfhWave2


/-! ## MATH-05 — exact Wilson publish floor (Mathlib reals) -/

/-- The Wilson score lower bound used by `wilsonLowerBound` in
    `scripts/lake/auto-publish-policy.ts`, over the reals. -/
noncomputable def wilsonLower (n p z : ℝ) : ℝ :=
  (p + z^2 / (2*n) - z * Real.sqrt (p * (1 - p) / n + z^2 / (4 * n^2))) / (1 + z^2 / n)

/-- MATH-05 (Mathlib, reals): the Wilson lower bound clears a floor `f` exactly when
    `f ≤ p` and `z² f (1 - f) ≤ n (p - f)²`. This is the identity that lets the Rust kernel
    decide the publish floor with integers only. -/
theorem wilson_lower_ge_iff (n p z f : ℝ) (hn : 0 < n) (hp0 : 0 ≤ p) (hp1 : p ≤ 1)
    (hz : 0 < z) (hf0 : 0 ≤ f) (hf1 : f < 1) :
    f ≤ wilsonLower n p z ↔ (f ≤ p ∧ z^2 * f * (1 - f) ≤ n * (p - f)^2) := by
  set A := 1 + z^2 / n with hA
  have hApos : 0 < A := by positivity
  set Q := p * (1 - p) / n + z^2 / (4 * n^2) with hQ
  have hQ0 : 0 ≤ Q := by
    have : 0 ≤ p * (1 - p) := mul_nonneg hp0 (by linarith)
    positivity
  set B := p + z^2 / (2*n) - A * f with hB
  have key : B^2 - z^2 * Q = A * ((p - f)^2 - z^2 / n * (f * (1 - f))) := by
    simp only [hA, hB, hQ]; field_simp; ring
  have hsq := Real.sq_sqrt hQ0
  have hs0 := Real.sqrt_nonneg Q
  unfold wilsonLower
  rw [← hA, ← hQ, le_div_iff₀ hApos]
  have hfA : f * A = A * f := mul_comm _ _
  rw [hfA]
  have hBform : B = (p - f) + z^2 * (1 - 2*f) / (2*n) := by
    simp only [hB, hA]; field_simp; ring
  have hGiff : (0 ≤ (p - f)^2 - z^2 / n * (f * (1 - f))) ↔ z^2 * f * (1 - f) ≤ n * (p - f)^2 := by
    constructor
    · intro h
      have := mul_nonneg hn.le h
      have e : n * ((p - f)^2 - z^2 / n * (f * (1 - f))) = n * (p - f)^2 - z^2 * f * (1 - f) := by
        field_simp
      linarith
    · intro h
      have e : (p - f)^2 - z^2 / n * (f * (1 - f)) = (n * (p - f)^2 - z^2 * f * (1 - f)) / n := by
        field_simp
      rw [e]; exact div_nonneg (by linarith) hn.le
  constructor
  · intro h
    have hB0 : z * Real.sqrt Q ≤ B := by simp only [hB]; linarith
    have hBnn : 0 ≤ B := le_trans (by positivity) hB0
    have hsq2 : (z * Real.sqrt Q)^2 ≤ B^2 := pow_le_pow_left₀ (by positivity) hB0 2
    have hg : z^2 * Q ≤ B^2 := by nlinarith
    have hg2 : 0 ≤ (p - f)^2 - z^2 / n * (f * (1 - f)) := by
      have : 0 ≤ A * ((p - f)^2 - z^2 / n * (f * (1 - f))) := by linarith
      exact (mul_nonneg_iff_of_pos_left hApos).mp this
    have hG := hGiff.mp hg2
    refine ⟨?_, hG⟩
    by_contra hfp
    push Not at hfp
    have hd : 0 < f - p := by linarith
    have hB' : 0 ≤ (p - f) + z^2 * (1 - 2*f) / (2*n) := hBform ▸ hBnn
    have h12 : 0 ≤ 2 * n * (p - f) + z^2 * (1 - 2*f) := by
      have := mul_nonneg (by linarith : (0:ℝ) ≤ 2 * n) hB'
      have e : 2 * n * ((p - f) + z^2 * (1 - 2*f) / (2*n)) = 2 * n * (p - f) + z^2 * (1 - 2*f) := by
        field_simp
      linarith
    have hfpos : 0 < f := by linarith
    have hz2 : 0 < z^2 := by positivity
    have e1 : (f-p)*(2*n*(p-f) + z^2*(1-2*f)) = (f-p)*(z^2*(1-2*f)) - 2*n*(f-p)^2 := by ring
    have s1 : 2 * n * (f - p)^2 ≤ (f - p) * (z^2 * (1 - 2*f)) := by
      linarith [mul_nonneg hd.le h12, e1]
    have h12f : 0 ≤ 1 - 2*f := by
      by_contra hc; push Not at hc
      have : z^2 * (1 - 2*f) < 0 := mul_neg_of_pos_of_neg hz2 hc
      have : 2 * n * (p - f) < 0 := mul_neg_of_pos_of_neg (by linarith) (by linarith)
      linarith
    have m1 : (f - p) * (1 - 2*f) ≤ f * (1 - 2*f) := mul_le_mul_of_nonneg_right (by linarith) h12f
    have m2 : z^2 * ((f - p) * (1 - 2*f)) ≤ z^2 * (f * (1 - 2*f)) := mul_le_mul_of_nonneg_left m1 hz2.le
    have m3 : z^2 * (f * (1 - 2*f)) < z^2 * (2 * (f * (1 - f))) := by
      apply mul_lt_mul_of_pos_left _ hz2
      have e : 2 * (f * (1 - f)) = f * (1 - 2*f) + f := by ring
      linarith
    have e2 : (f - p) * (z^2 * (1 - 2*f)) = z^2 * ((f - p) * (1 - 2*f)) := by ring
    have e3 : z^2 * (2 * (f * (1 - f))) = 2 * (z^2 * f * (1 - f)) := by ring
    have e4 : (p - f)^2 = (f - p)^2 := by ring
    have hGn : z^2 * f * (1 - f) ≤ n * (f - p)^2 := by rw [← e4]; exact hG
    have e5 : 2 * n * (f - p)^2 = 2 * (n * (f - p)^2) := by ring
    linarith
  · rintro ⟨hfp, hG⟩
    have hg2 := hGiff.mpr hG
    have hBsq : z^2 * Q ≤ B^2 := by
      have : 0 ≤ A * ((p - f)^2 - z^2 / n * (f * (1 - f))) := mul_nonneg hApos.le hg2
      linarith
    have hBnn : 0 ≤ B := by
      rw [hBform]
      by_cases hhalf : f ≤ 1/2
      · have : 0 ≤ z^2 * (1 - 2*f) / (2*n) := by
          apply div_nonneg _ (by linarith); exact mul_nonneg (by positivity) (by linarith)
        linarith
      · push Not at hhalf
        -- n (p-f)(1-f) ≥ n (p-f)^2 ≥ z^2 f (1-f), so n (p-f) ≥ z^2 f
        have h1f : 0 < 1 - f := by linarith
        have hpf0 : 0 ≤ p - f := by linarith
        have m1 : n * (p - f) * (p - f) ≤ n * (p - f) * (1 - f) :=
          mul_le_mul_of_nonneg_left (by linarith) (mul_nonneg hn.le hpf0)
        have e1 : n * (p - f)^2 = n * (p - f) * (p - f) := by ring
        have hA1 : z^2 * f * (1 - f) ≤ n * (p - f) * (1 - f) := by linarith
        have hA2 : z^2 * f ≤ n * (p - f) := le_of_mul_le_mul_right (by linarith [hA1]) h1f
        have e : (p - f) + z^2 * (1 - 2*f) / (2*n) = (2 * n * (p - f) + z^2 * (1 - 2*f)) / (2*n) := by
          field_simp
        rw [e]; apply div_nonneg _ (by linarith)
        have e2 : z^2 * (1 - 2*f) = z^2 - 2 * (z^2 * f) := by ring
        have e3 : 2 * n * (p - f) = 2 * (n * (p - f)) := by ring
        have : 0 ≤ z^2 := by positivity
        linarith
    have : z * Real.sqrt Q ≤ B := by
      have h1 : Real.sqrt (z^2 * Q) ≤ Real.sqrt (B^2) := Real.sqrt_le_sqrt hBsq
      rw [Real.sqrt_sq hBnn, Real.sqrt_mul (by positivity), Real.sqrt_sq hz.le] at h1
      exact h1
    simp only [hB] at this; linarith

/-- MATH-05: the integer criterion used by the Rust kernel is exactly the real Wilson
    comparison `a/b ≤ wilsonLower n (s/n) (√(c/d))`. -/
theorem wilson_integer_criterion (s n a b c d : Nat) (hn : 0 < n) (hsn : s ≤ n) (hab : a < b)
    (hc : 0 < c) (hd : 0 < d) :
    (n * a ≤ s * b ∧ c * n * a * (b - a) ≤ d * ((s * b - n * a) * (s * b - n * a))) ↔
      ((a : ℝ) / b ≤ wilsonLower n ((s : ℝ) / n) (Real.sqrt ((c : ℝ) / d))) := by
  have hb : 0 < b := by omega
  have hnR : (0 : ℝ) < n := by exact_mod_cast hn
  have hbR : (0 : ℝ) < b := by exact_mod_cast hb
  have hcR : (0 : ℝ) < c := by exact_mod_cast hc
  have hdR : (0 : ℝ) < d := by exact_mod_cast hd
  have hz : 0 < Real.sqrt ((c : ℝ) / d) := Real.sqrt_pos.mpr (by positivity)
  have hz2 : Real.sqrt ((c : ℝ) / d) ^ 2 = (c : ℝ) / d := Real.sq_sqrt (by positivity)
  have hp0 : (0 : ℝ) ≤ (s : ℝ) / n := by positivity
  have hp1 : (s : ℝ) / n ≤ 1 := by rw [div_le_one hnR]; exact_mod_cast hsn
  have hf0 : (0 : ℝ) ≤ (a : ℝ) / b := by positivity
  have hf1 : (a : ℝ) / b < 1 := by rw [div_lt_one hbR]; exact_mod_cast hab
  rw [wilson_lower_ge_iff _ _ _ _ hnR hp0 hp1 hz hf0 hf1, hz2]
  have hfp : ((a : ℝ) / b ≤ (s : ℝ) / n) ↔ n * a ≤ s * b := by
    rw [div_le_div_iff₀ hbR hnR]; constructor <;> intro h
    · have : (a : ℝ) * n ≤ s * b := h
      have h' : ((n * a : ℕ) : ℝ) ≤ ((s * b : ℕ) : ℝ) := by push_cast; linarith
      exact_mod_cast h'
    · have : ((n * a : ℕ) : ℝ) ≤ ((s * b : ℕ) : ℝ) := by exact_mod_cast h
      push_cast at this; linarith
  constructor
  · rintro ⟨h1, h2⟩
    refine ⟨hfp.mpr h1, ?_⟩
    have h2R : ((c * n * a * (b - a) : ℕ) : ℝ) ≤ ((d * ((s * b - n * a) * (s * b - n * a)) : ℕ) : ℝ) := by
      exact_mod_cast h2
    push_cast [Nat.cast_sub h1, Nat.cast_sub hab.le] at h2R
    have lhs : (c : ℝ) / d * (a / b) * (1 - a / b) = (c * n * a * (b - a)) / (d * n * b^2) := by
      field_simp
    have rhs : (n : ℝ) * (s / n - a / b)^2 = (d * ((s * b - n * a) * (s * b - n * a))) / (d * n * b^2) := by
      field_simp
    rw [lhs, rhs]
    exact div_le_div_of_nonneg_right h2R (by positivity)
  · rintro ⟨h1, h2⟩
    have h1N := hfp.mp h1
    refine ⟨h1N, ?_⟩
    have lhs : (c : ℝ) / d * (a / b) * (1 - a / b) = (c * n * a * (b - a)) / (d * n * b^2) := by
      field_simp
    have rhs : (n : ℝ) * (s / n - a / b)^2 = (d * ((s * b - n * a) * (s * b - n * a))) / (d * n * b^2) := by
      field_simp
    rw [lhs, rhs, div_le_div_iff_of_pos_right (by positivity)] at h2
    have : ((c * n * a * (b - a) : ℕ) : ℝ) ≤ ((d * ((s * b - n * a) * (s * b - n * a)) : ℕ) : ℝ) := by
      push_cast [Nat.cast_sub h1N, Nat.cast_sub hab.le]; exact h2
    exact_mod_cast this


open qualification in
/-- MATH-05: the Rust `wilson_lower_at_least` returns `true` exactly when its inputs are
    well formed and the real Wilson lower bound (with `z = √(c/d)`) is at least `a/b`.
    Zero float drift: the decision is the exact real-number decision. -/
theorem wilson_kernel_matches_real (s n : Std.U32) (a b c d : Std.U16) (hc : c.val ≠ 0) :
    wilson_lower_at_least s n a b c d = ok true ↔
      (n.val ≠ 0 ∧ s.val ≤ n.val ∧ a.val < b.val ∧ d.val ≠ 0 ∧
       ((a.val : ℝ) / b.val ≤ wilsonLower n.val ((s.val : ℝ) / n.val) (Real.sqrt ((c.val : ℝ) / d.val)))) := by
  obtain ⟨r, hr, hiff⟩ := wp_ok (wilson_wp s n a b c d)
  rw [hr]
  simp only [ok.injEq]
  rw [hiff]
  constructor
  · rintro ⟨h1, h2, h3, h4, h5, h6, h7⟩
    refine ⟨h1, h2, h4, h5, ?_⟩
    exact (wilson_integer_criterion _ _ _ _ _ _ (Nat.pos_of_ne_zero h1) h2 h4
      (Nat.pos_of_ne_zero hc) (Nat.pos_of_ne_zero h5)).mp ⟨h6, by simpa [mul_assoc] using h7⟩
  · rintro ⟨h1, h2, h4, h5, h6⟩
    have := (wilson_integer_criterion _ _ _ _ _ _ (Nat.pos_of_ne_zero h1) h2 h4
      (Nat.pos_of_ne_zero hc) (Nat.pos_of_ne_zero h5)).mpr h6
    exact ⟨h1, h2, by omega, h4, h5, this.1, by simpa [mul_assoc] using this.2⟩

/-- `z = 1.96` exactly: `√(2401/625) = 49/25`. -/
theorem sqrt_z_sq : Real.sqrt ((2401 : ℝ) / 625) = 49 / 25 := by
  rw [show (2401 : ℝ) / 625 = (49 / 25)^2 by norm_num]
  exact Real.sqrt_sq (by norm_num)

open qualification in
/-- MATH-05: `math_cleared` is exactly the TypeScript rule
    `wilsonLowerBound(min(qualified, total), total, 1.96) >= 0.2`, decided over the reals. -/
theorem math_cleared_iff_wilson (q t : Std.U32) :
    math_cleared q t = ok true ↔
      (t.val ≠ 0 ∧ ((1 : ℝ) / 5 ≤ wilsonLower t.val ((Nat.min q.val t.val : ℝ) / t.val) (49 / 25))) := by
  have hpn : PUBLISH_FLOOR_NUM.val = 1 := by simp [PUBLISH_FLOOR_NUM]
  have hpd : PUBLISH_FLOOR_DEN.val = 5 := by simp [PUBLISH_FLOOR_DEN]
  have hzn : WILSON_Z_SQ_NUM.val = 2401 := by simp [WILSON_Z_SQ_NUM]
  have hzd : WILSON_Z_SQ_DEN.val = 625 := by simp [WILSON_Z_SQ_DEN]
  unfold math_cleared
  split_ifs with hle
  · simp only [bind_ok]
    rw [wilson_kernel_matches_real _ _ _ _ _ _ (by rw [hzn]; norm_num)]
    rw [hpn, hpd, hzn, hzd]
    have hmin : Nat.min q.val t.val = q.val := Nat.min_eq_left (by scalar_tac)
    rw [hmin]
    push_cast
    rw [sqrt_z_sq]
    constructor
    · rintro ⟨h1, _, _, _, h5⟩; exact ⟨h1, h5⟩
    · rintro ⟨h1, h5⟩; exact ⟨h1, by scalar_tac, by norm_num, by norm_num, h5⟩
  · simp only [bind_ok]
    rw [wilson_kernel_matches_real _ _ _ _ _ _ (by rw [hzn]; norm_num)]
    rw [hpn, hpd, hzn, hzd]
    have hmin : Nat.min q.val t.val = t.val := Nat.min_eq_right (by scalar_tac)
    rw [hmin]
    push_cast
    rw [sqrt_z_sq]
    constructor
    · rintro ⟨h1, _, _, _, h5⟩; exact ⟨h1, h5⟩
    · rintro ⟨h1, h5⟩; exact ⟨h1, le_refl _, by norm_num, by norm_num, h5⟩

end VfhWave2Real
