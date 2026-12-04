------------------------------ MODULE LakePublish ------------------------------
(***************************************************************************)
(* MATH-12: two independent clocks publish the lake snapshot.              *)
(*   primary  = Cloudflare Worker cron (may crash and recover at any time) *)
(*   fallback = GitHub Actions schedule, fenced by health::decide_failover *)
(* Both go through the shared run lock (acquireRunLock in scrape.ts), so a *)
(* run is placed only when the lock is free. Each run start writes the     *)
(* heartbeat (last_attempt_at); each run end publishes the lake.           *)
(* Time is in abstract ticks.                                              *)
(*   Stale  = DEFAULT_STALE_AFTER_MINUTES in ticks                         *)
(*   Period = maximum gap between fallback schedule checks                 *)
(*   RunMax = maximum run duration (lease TTL bounds it)                   *)
(***************************************************************************)
EXTENDS Naturals, FiniteSets

CONSTANTS MaxTime, Stale, Period, RunMax

Writers == {"primary", "fallback"}

\* health::decide_failover (heartbeat always present after Init here)
Decide(now, last) ==
  IF last > now THEN "unknown"
  ELSE IF now - last >= Stale THEN "takeover" ELSE "standby"

VARIABLES now, primaryUp, lastAttempt, running, runStart, fbLastCheck, lakeAt, badTakeover

vars == <<now, primaryUp, lastAttempt, running, runStart, fbLastCheck, lakeAt, badTakeover>>

Init ==
  /\ now = 0
  /\ primaryUp \in BOOLEAN
  /\ lastAttempt = 0
  /\ running = {}
  /\ runStart = 0
  /\ fbLastCheck = 0
  /\ lakeAt = 0
  /\ badTakeover = FALSE

\* Time advances only within the scheduling assumptions: the fallback schedule
\* fires at least every Period ticks, and a run finishes within RunMax ticks.
Tick ==
  /\ now < MaxTime
  /\ now + 1 - fbLastCheck <= Period
  /\ running # {} => now + 1 - runStart <= RunMax
  /\ now' = now + 1
  /\ UNCHANGED <<primaryUp, lastAttempt, running, runStart, fbLastCheck, lakeAt, badTakeover>>

Crash ==
  /\ primaryUp /\ primaryUp' = FALSE
  /\ UNCHANGED <<now, lastAttempt, running, runStart, fbLastCheck, lakeAt, badTakeover>>

Recover ==
  /\ ~primaryUp /\ primaryUp' = TRUE
  /\ UNCHANGED <<now, lastAttempt, running, runStart, fbLastCheck, lakeAt, badTakeover>>

\* Acquire the run lock atomically (test-and-set) and write the heartbeat.
Start(w) ==
  /\ running = {}
  /\ running' = {w}
  /\ runStart' = now
  /\ lastAttempt' = now

PrimaryFire ==
  /\ primaryUp
  /\ Start("primary")
  /\ UNCHANGED <<now, primaryUp, fbLastCheck, lakeAt, badTakeover>>

\* Fallback schedule check: places one bounded call only on "takeover".
FallbackCheck ==
  /\ fbLastCheck' = now
  /\ IF Decide(now, lastAttempt) = "takeover" /\ running = {}
       THEN /\ Start("fallback")
            /\ badTakeover' = (badTakeover \/ now - lastAttempt < Stale)
       ELSE UNCHANGED <<running, runStart, lastAttempt, badTakeover>>
  /\ UNCHANGED <<now, primaryUp, lakeAt>>

Finish(w) ==
  /\ w \in running
  /\ running' = {}
  /\ lakeAt' = now
  /\ UNCHANGED <<now, primaryUp, lastAttempt, runStart, fbLastCheck, badTakeover>>

Next == Tick \/ Crash \/ Recover \/ PrimaryFire \/ FallbackCheck \/ \E w \in Writers : Finish(w)

Spec == Init /\ [][Next]_vars

-----------------------------------------------------------------------------
TypeOK ==
  /\ now \in 0..MaxTime
  /\ running \subseteq Writers
  /\ lastAttempt <= now /\ lakeAt <= now

\* Exclusivity: the primary and the fallback never run (publish) at the same time.
Exclusive == Cardinality(running) <= 1

\* Fencing: the fallback never doubles a healthy primary.
FallbackFenced == ~badTakeover

\* Freshness: the heartbeat gap and the lake age stay bounded even if the primary
\* is down forever.
HeartbeatBounded == now - lastAttempt <= Stale + Period
LakeFresh == now - lakeAt <= Stale + Period + RunMax
==============================================================================
