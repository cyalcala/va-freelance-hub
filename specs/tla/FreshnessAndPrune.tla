------------------------------ MODULE FreshnessAndPrune ------------------------------
(***************************************************************************)
(* MATH-04 / MATH-06 / MATH-07: polling authority, host backoff, event     *)
(* retention and snapshot fallback for the freshness loop.                 *)
(*                                                                         *)
(* Time is in abstract ticks (one tick = one cron epoch). The guards are   *)
(* the Rust kernels in crates/vfh-math-core:                               *)
(*   MayCollect      = lifecycle::may_collect                              *)
(*   Edges           = lifecycle::is_valid_operational_transition          *)
(*   NextEligible    = polling::next_eligible_ms                           *)
(*   Prunable        = freshness::is_prunable                              *)
(***************************************************************************)
EXTENDS Naturals, FiniteSets

CONSTANTS Sources, MaxTime, Retention, Cooldown, MinInterval, RetryCap

Compliance == {"needs_review", "allowed", "conditional", "awaiting_permission", "blocked", "deprecated"}
Ops == {"candidate", "shadow", "canary", "active", "review_due", "degraded", "quarantined", "paused", "retired"}

\* lifecycle::is_valid_operational_transition (non-self edges; 31 edges, = OPERATIONAL_EDGES)
Edges ==
  {<<"candidate", t>> : t \in {"shadow", "paused", "retired"}} \cup
  {<<"shadow", t>> : t \in {"canary", "review_due", "paused", "quarantined", "retired"}} \cup
  {<<"canary", t>> : t \in {"shadow", "active", "paused", "quarantined", "degraded", "retired"}} \cup
  {<<"active", t>> : t \in {"review_due", "degraded", "quarantined", "paused", "retired"}} \cup
  {<<"review_due", t>> : t \in {"active", "paused", "retired"}} \cup
  {<<"degraded", t>> : t \in {"quarantined", "paused", "active", "retired"}} \cup
  {<<"quarantined", t>> : t \in {"paused", "retired", "active"}} \cup
  {<<"paused", t>> : t \in {"candidate", "retired"}}

MayCollect(c, o, opt) == ~opt /\ c \in {"allowed", "conditional"} /\ o \in {"shadow", "canary", "active"}

\* polling::next_eligible_ms
NextEligible(t, retry) == IF retry # 0 /\ retry > t THEN retry ELSE t + Cooldown

\* freshness::is_prunable (days * 1 day collapsed to Retention ticks)
Prunable(e, now) == e + Retention < now

\* States that must never be polled, stated independently of MayCollect:
\* the 2026 poll storm hit needs_review and paused sources.
VARIABLES now, comp, op, optOut, nextEligible, events, pollsThisTick,
          forbiddenPoll, board, hadGood

Forbidden(s) ==
  \/ optOut[s]
  \/ comp[s] \in {"needs_review", "awaiting_permission", "blocked", "deprecated"}
  \/ op[s] \in {"candidate", "review_due", "degraded", "quarantined", "paused", "retired"}

vars == <<now, comp, op, optOut, nextEligible, events, pollsThisTick, forbiddenPoll, board, hadGood>>

Init ==
  /\ now = 0
  \* every source enters as an unreviewed candidate (ADR-006); Review / Transition
  \* / OptOut then reach every compliance x operational x opt-out combination.
  /\ comp = [s \in Sources |-> "needs_review"]
  /\ op = [s \in Sources |-> "candidate"]
  /\ optOut = [s \in Sources |-> FALSE]
  /\ nextEligible = [s \in Sources |-> 0]
  /\ events = {}
  /\ pollsThisTick = [s \in Sources |-> 0]
  /\ forbiddenPoll = FALSE
  /\ board = {}
  /\ hadGood = FALSE

\* One cron epoch passes; prune runs in the same epoch (prune.ts).
Tick ==
  /\ now < MaxTime
  /\ now' = now + 1
  /\ events' = {e \in events : ~Prunable(e[2], now + 1)}
  /\ pollsThisTick' = [s \in Sources |-> 0]
  /\ UNCHANGED <<comp, op, optOut, nextEligible, forbiddenPoll, board, hadGood>>

\* A poll is placed only through the MayCollect guard and the host backoff.
Poll(s) ==
  /\ MayCollect(comp[s], op[s], optOut[s])
  /\ now >= nextEligible[s]
  /\ pollsThisTick' = [pollsThisTick EXCEPT ![s] = @ + 1]
  /\ forbiddenPoll' = (forbiddenPoll \/ Forbidden(s))
  /\ \/ /\ events' = events \cup {<<s, now>>}           \* 2xx (results or empty)
        /\ nextEligible' = [nextEligible EXCEPT ![s] = now + MinInterval]
     \/ \E r \in 0..(now + RetryCap) :                     \* 429, Retry-After r (0 = none)
        /\ events' = events \cup {<<s, now>>}
        /\ nextEligible' = [nextEligible EXCEPT ![s] = NextEligible(now, r)]
  /\ UNCHANGED <<now, comp, op, optOut, board, hadGood>>

\* Operator moves a source along an ADR-006 edge, or changes compliance / opt-out.
Transition(s) ==
  /\ \E t \in Ops : <<op[s], t>> \in Edges /\ op' = [op EXCEPT ![s] = t]
  /\ UNCHANGED <<now, comp, optOut, nextEligible, events, pollsThisTick, forbiddenPoll, board, hadGood>>

Review(s) ==
  /\ \E c \in Compliance : comp' = [comp EXCEPT ![s] = c]
  /\ UNCHANGED <<now, op, optOut, nextEligible, events, pollsThisTick, forbiddenPoll, board, hadGood>>

OptOut(s) ==
  /\ ~optOut[s]
  /\ optOut' = [optOut EXCEPT ![s] = TRUE]
  /\ UNCHANGED <<now, comp, op, nextEligible, events, pollsThisTick, forbiddenPoll, board, hadGood>>

\* Board build: a failed or empty build keeps the last good snapshot.
Build ==
  \/ /\ \E b \in SUBSET Sources : b # {} /\ board' = b
     /\ hadGood' = TRUE
  \/ UNCHANGED <<board, hadGood>>

BuildStep ==
  /\ Build
  /\ UNCHANGED <<now, comp, op, optOut, nextEligible, events, pollsThisTick, forbiddenPoll>>

Next == Tick \/ BuildStep \/ \E s \in Sources : Poll(s) \/ Transition(s) \/ Review(s) \/ OptOut(s)

Spec == Init /\ [][Next]_vars

-----------------------------------------------------------------------------
TypeOK ==
  /\ now \in 0..MaxTime
  /\ events \subseteq (Sources \X (0..MaxTime))
  /\ board \subseteq Sources

\* needs_review, paused, candidate, retired, quarantined and opted-out sources are never polled.
NoForbiddenPoll == ~forbiddenPoll

\* No hot loop: every poll pushes the source's next eligible instant past now.
NoPollStorm == \A s \in Sources : pollsThisTick[s] <= 1

\* Backoff always moves forward from the last poll.
BackoffProgress == \A s \in Sources : pollsThisTick[s] = 1 => nextEligible[s] > now

\* source_fetch_events retention: nothing older than the window survives the epoch prune,
\* so the table is bounded by |Sources| * (Retention + 2).
RetentionBounded ==
  /\ \A e \in events : now <= e[2] + Retention + 1
  /\ Cardinality(events) <= Cardinality(Sources) * (Retention + 2)

\* Snapshot fallback: once a good board exists, readers never see an empty board.
SnapshotSafe == hadGood => board # {}
==============================================================================
