//! MATH-13 — Amdahl's law as an exact rational.
//!
//! The plan: "Amdahl's P is the measured fraction affected ... P = 0.06,
//! speedup = 10 gives about 1.057x only for that assumed workload." This kernel
//! states the algebra exactly so no profile report can round its way to a
//! larger claim: `S = 1 / ((1 - P) + P / s)` with `P = p_num / p_den` and
//! `s = s_num / s_den`, i.e. `S = (p_den * s_num) / ((p_den - p_num) * s_num + p_num * s_den)`.

#[derive(Clone, Copy, PartialEq, Eq)]
#[cfg_attr(test, derive(Debug))]
pub struct Speedup {
    pub num: u128,
    pub den: u128,
}

/// `None` unless `0 <= P <= 1` and `s > 0` are well formed.
pub fn amdahl_speedup(p_num: u32, p_den: u32, s_num: u32, s_den: u32) -> Option<Speedup> {
    if p_den == 0 || p_num > p_den || s_num == 0 || s_den == 0 {
        return None;
    }
    let num: u128 = (p_den as u128) * (s_num as u128);
    let den: u128 = ((p_den - p_num) as u128) * (s_num as u128) + (p_num as u128) * (s_den as u128);
    Some(Speedup { num, den })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn plan_fixture_is_about_1_057() {
        let s = amdahl_speedup(6, 100, 10, 1).unwrap();
        assert_eq!((s.num, s.den), (1000, 946));
        let x = s.num as f64 / s.den as f64;
        assert!((x - 1.0571).abs() < 1e-3);
        assert_eq!(amdahl_speedup(0, 1, 10, 1).unwrap(), Speedup { num: 10, den: 10 });
        assert_eq!(amdahl_speedup(1, 1, 10, 1).unwrap(), Speedup { num: 10, den: 1 });
        assert_eq!(amdahl_speedup(2, 1, 10, 1), None);
        assert_eq!(amdahl_speedup(1, 2, 0, 1), None);
    }
}
