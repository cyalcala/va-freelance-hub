# Source economics — latest (SP-02)

- **As of:** 2026-12-19T08:25:13.797Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 2148 | 122 | 17.43 | 2117 | 70.57 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 13794 | 13794 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 2148 | 122 | 596 | 2117 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 80.8% ⚠️ >40%; top-3 90.5% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 80.9% ⚠️ >40%; top-3 90.5% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 1738 | 1710 | 50 | we-work-remotely |
| workable | 113 | 113 | 16 | workable:hunt-st, workable:pearltalent, workable:coconutva, workable:crewbloom, workable:rocketams, workable:hello-rache, workable:pineapple-staffing |
| real-work-from-anywhere | 92 | 92 | 20 | real-work-from-anywhere |
| breezy | 81 | 78 | 11 | breezy:20four7va, breezy:sourcefit, breezy:yokly, breezy:remote-craft, breezy:time-etc, breezy:value-virtual-assistants |
| remote-ok | 80 | 80 | 17 | remote-ok |
| ashby | 21 | 21 | 3 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 16 | 16 | 1 | jobicy-supporting-apac, jobicy-admin-support-apac |
| greenhouse | 6 | 6 | 3 | greenhouse:gitlab, greenhouse:canonical, greenhouse:ghost, greenhouse:grafanalabs, greenhouse:janes, greenhouse:nearform, greenhouse:remotecom, greenhouse:solarwinds, greenhouse:trainingthestreet, greenhouse:trinityparktalent |
| remotive | 1 | 1 | 1 | remotive |
| authentic-jobs | 0 | 0 | 0 | authentic-jobs |
| dribbble | 0 | 0 | 0 | dribbble |
| hammerjack | 0 | 0 | 0 | hammerjack |
| himalayas | 0 | 0 | 0 | himalayas:remote-jobs |
| lever | 0 | 0 | 0 | lever:90seconds, lever:alltrails, lever:applydigital, lever:audinate, lever:beaverprocess, lever:brafton, lever:brevo, lever:decilegroup, lever:deliverect, lever:gushwork, lever:hso, lever:jetsupport, lever:levelup, lever:lwolf, lever:nibiru, lever:outsourcedstaff, lever:parcelvision, lever:piccollage, lever:repurposeglobal, lever:snappr, lever:tenna, lever:truezerotech, lever:trustarc, lever:vacancies, lever:willowinc |

## Supply by exact source_id

| source_id | platform | active | net-new 7d | net-new 30d | inactive |
| --- | --- | ---: | ---: | ---: | ---: |
| we-work-remotely | WeWorkRemotely | 1738 | 50 | 1710 | 3706 |
| real-work-from-anywhere | RealWorkFromAnywhere | 92 | 20 | 92 | 848 |
| remote-ok | RemoteOK | 80 | 17 | 80 | 2040 |
| workable:hunt-st | Hunt St | 72 | 10 | 72 | 329 |
| breezy:20four7va | 20Four7VA | 39 | 7 | 39 | 339 |
| breezy:sourcefit | Breezy/sourcefit | 37 | 4 | 34 | 333 |
| ashby:multiplymii | Ashby/multiplymii | 21 | 3 | 21 | 100 |
| workable:pearltalent | Pearl Talent | 15 | 4 | 15 | 112 |
| jobicy-supporting-apac | Jobicy | 14 | 1 | 14 | 256 |
| workable:coconutva | Coconut VA | 13 | 0 | 13 | 87 |
| workable:crewbloom | CrewBloom | 12 | 1 | 12 | 123 |
| breezy:yokly | Yokly | 5 | 0 | 5 | 17 |
| greenhouse:gitlab | GitLab | 4 | 2 | 4 | 805 |
| greenhouse:canonical | Canonical | 2 | 1 | 2 | 329 |
| jobicy-admin-support-apac | Jobicy | 2 | 0 | 2 | 16 |
| remotive | Remotive | 1 | 1 | 1 | 120 |
| workable:rocketams | RocketAMS | 1 | 1 | 1 | 12 |
| ashby:amplify | Amplify | 0 | 0 | 0 | 87 |
| ashby:ashby | Ashby | 0 | 0 | 0 | 92 |
| ashby:camunda | Camunda | 0 | 0 | 0 | 67 |
| ashby:circulareconomysystems | Ashby/circulareconomysystems | 0 | 0 | 0 | 3 |
| ashby:cubic3 | Ashby/cubic3 | 0 | 0 | 0 | 2 |
| ashby:finch | Ashby/finch | 0 | 0 | 0 | 1 |
| ashby:flipper | Ashby/flipper | 0 | 0 | 0 | 2 |
| ashby:flutterflow | Ashby/flutterflow | 0 | 0 | 0 | 1 |
| ashby:foundry-for-good | Ashby/foundry-for-good | 0 | 0 | 0 | 27 |
| ashby:getground | Ashby/getground | 0 | 0 | 0 | 2 |
| ashby:gradient | Ashby/gradient | 0 | 0 | 0 | 5 |
| ashby:homera-health | Ashby/homera-health | 0 | 0 | 0 | 1 |
| ashby:luxor | Ashby/luxor | 0 | 0 | 0 | 2 |
| ashby:molecule | Ashby/molecule | 0 | 0 | 0 | 3 |
| ashby:payscale | Ashby/payscale | 0 | 0 | 0 | 4 |
| ashby:railway | Ashby/railway | 0 | 0 | 0 | 6 |
| ashby:scalemath | Ashby/scalemath | 0 | 0 | 0 | 3 |
| ashby:supabase | Supabase | 0 | 0 | 0 | 84 |
| ashby:the-studio | Ashby/the-studio | 0 | 0 | 0 | 3 |
| ashby:tremendous | Tremendous | 0 | 0 | 0 | 31 |
| ashby:trust-wallet | Ashby/trust-wallet | 0 | 0 | 0 | 13 |
| ashby:whippy | Ashby/whippy | 0 | 0 | 0 | 3 |
| authentic-jobs | AuthenticJobs | 0 | 0 | 0 | 10 |
| breezy:remote-craft | Remote Craft | 0 | 0 | 0 | 15 |
| breezy:time-etc | Time Etc | 0 | 0 | 0 | 2 |
| breezy:value-virtual-assistants | VALUE Virtual Assistants | 0 | 0 | 0 | 11 |
| dribbble | Dribbble | 0 | 0 | 0 | 113 |
| greenhouse:ghost | Ghost | 0 | 0 | 0 | 13 |
| greenhouse:grafanalabs | Grafana Labs | 0 | 0 | 0 | 526 |
| greenhouse:janes | Greenhouse/janes | 0 | 0 | 0 | 2 |
| greenhouse:nearform | Nearform | 0 | 0 | 0 | 70 |
| greenhouse:remotecom | Remote.com | 0 | 0 | 0 | 622 |
| greenhouse:solarwinds | Greenhouse/solarwinds | 0 | 0 | 0 | 16 |
| greenhouse:trainingthestreet | Greenhouse/trainingthestreet | 0 | 0 | 0 | 1 |
| greenhouse:trinityparktalent | Greenhouse/trinityparktalent | 0 | 0 | 0 | 1 |
| hammerjack | Hammerjack | 0 | 0 | 0 | 71 |
| himalayas:remote-jobs | Himalayas | 0 | 0 | 0 | 2 |
| lever:90seconds | Lever/90seconds | 0 | 0 | 0 | 1 |
| lever:alltrails | Lever/alltrails | 0 | 0 | 0 | 1 |
| lever:applydigital | Lever/applydigital | 0 | 0 | 0 | 6 |
| lever:audinate | Lever/audinate | 0 | 0 | 0 | 2 |
| lever:beaverprocess | Lever/beaverprocess | 0 | 0 | 0 | 2 |
| lever:brafton | Lever/brafton | 0 | 0 | 0 | 5 |
| lever:brevo | Lever/brevo | 0 | 0 | 0 | 5 |
| lever:decilegroup | Lever/decilegroup | 0 | 0 | 0 | 5 |
| lever:deliverect | Lever/deliverect | 0 | 0 | 0 | 9 |
| lever:gushwork | Lever/gushwork | 0 | 0 | 0 | 3 |
| lever:hso | Lever/hso | 0 | 0 | 0 | 1 |
| lever:jetsupport | Lever/jetsupport | 0 | 0 | 0 | 4 |
| lever:levelup | Lever/levelup | 0 | 0 | 0 | 9 |
| lever:lwolf | Lever/lwolf | 0 | 0 | 0 | 4 |
| lever:nibiru | Lever/nibiru | 0 | 0 | 0 | 8 |
| lever:outsourcedstaff | Lever/outsourcedstaff | 0 | 0 | 0 | 5 |
| lever:parcelvision | Lever/parcelvision | 0 | 0 | 0 | 3 |
| lever:piccollage | Lever/piccollage | 0 | 0 | 0 | 3 |
| lever:repurposeglobal | Lever/repurposeglobal | 0 | 0 | 0 | 3 |
| lever:snappr | Lever/snappr | 0 | 0 | 0 | 13 |
| lever:tenna | Lever/tenna | 0 | 0 | 0 | 11 |
| lever:truezerotech | Lever/truezerotech | 0 | 0 | 0 | 17 |
| lever:trustarc | Lever/trustarc | 0 | 0 | 0 | 1 |
| lever:vacancies | Lever/vacancies | 0 | 0 | 0 | 20 |
| lever:willowinc | Lever/willowinc | 0 | 0 | 0 | 4 |
| workable:hello-rache | Hello Rache | 0 | 0 | 0 | 6 |
| workable:pineapple-staffing | Pineapple Staffing | 0 | 0 | 0 | 6 |

## Fetch outcomes (last 7 days)

Separates real (changed) fetches from unchanged 304 polls, intentional skips, failures, and true zero-yield. `items` counts only changed fetches, so carried-forward unchanged counts never read as new supply.

| source_id | real fetches | unchanged | skips | failures | zero-yield | items |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 157 | 652 | 0 | 1 | 0 | 15700 |
| remotive | 141 | 669 | 0 | 0 | 0 | 1756 |
| ashby:multiplymii | 126 | 0 | 0 | 0 | 0 | 5678 |
| breezy:20four7va | 126 | 0 | 7 | 0 | 0 | 13638 |
| breezy:remote-craft | 126 | 0 | 0 | 0 | 0 | 1890 |
| breezy:sourcefit | 126 | 0 | 0 | 0 | 0 | 13378 |
| breezy:time-etc | 126 | 0 | 0 | 0 | 0 | 126 |
| breezy:value-virtual-assistants | 126 | 0 | 0 | 0 | 0 | 1260 |
| breezy:yokly | 126 | 0 | 0 | 0 | 44 | 656 |
| greenhouse:canonical | 126 | 0 | 0 | 0 | 0 | 40194 |
| greenhouse:ghost | 126 | 0 | 0 | 0 | 0 | 504 |
| greenhouse:gitlab | 126 | 0 | 0 | 0 | 0 | 29216 |
| greenhouse:grafanalabs | 126 | 0 | 0 | 0 | 0 | 14915 |
| greenhouse:nearform | 126 | 0 | 0 | 0 | 0 | 2752 |
| greenhouse:remotecom | 126 | 0 | 0 | 0 | 126 | 0 |
| remote-ok | 104 | 19 | 684 | 3 | 0 | 4613 |
| workable:rocketams | 104 | 0 | 6 | 19 | 0 | 625 |
| workable:coconutva | 99 | 0 | 6 | 25 | 0 | 3635 |
| workable:crewbloom | 99 | 0 | 2 | 26 | 0 | 8665 |
| workable:hello-rache | 96 | 0 | 6 | 28 | 0 | 288 |
| workable:hunt-st | 94 | 0 | 7 | 29 | 0 | 9143 |
| workable:pineapple-staffing | 92 | 0 | 4 | 31 | 0 | 276 |
| workable:pearltalent | 91 | 0 | 4 | 32 | 0 | 27302 |
| real-work-from-anywhere | 64 | 62 | 684 | 0 | 0 | 3200 |
| jobicy-supporting-apac | 30 | 95 | 685 | 0 | 0 | 1200 |
| hammerjack | 14 | 112 | 684 | 0 | 0 | 901 |
| jobicy-admin-support-apac | 5 | 120 | 685 | 0 | 0 | 19 |
| ashby:amplify | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:ashby | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:camunda | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:circulareconomysystems | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:cubic3 | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:flipper | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:foundry-for-good | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:getground | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:gradient | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:luxor | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:molecule | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:payscale | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:railway | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:scalemath | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:supabase | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:the-studio | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:tremendous | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:trust-wallet | 0 | 0 | 7 | 0 | 0 | 0 |
| ashby:whippy | 0 | 0 | 7 | 0 | 0 | 0 |
| authentic-jobs | 0 | 0 | 7 | 0 | 0 | 0 |
| breezy:vaaphilippines-recruitment | 0 | 0 | 7 | 0 | 0 | 0 |
| dribbble | 0 | 0 | 7 | 0 | 0 | 0 |
| jobspresso | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:applydigital | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:audinate | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:beaverprocess | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:brafton | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:brevo | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:decilegroup | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:deliverect | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:gushwork | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:jetsupport | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:lwolf | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:nibiru | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:outsourcedstaff | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:parcelvision | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:piccollage | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:repurposeglobal | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:snappr | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:tenna | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:truezerotech | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:vacancies | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:vaultoutsourcing | 0 | 0 | 7 | 0 | 0 | 0 |
| lever:willowinc | 0 | 0 | 7 | 0 | 0 | 0 |
| onlinejobs-ph | 0 | 0 | 7 | 0 | 0 | 0 |
| problogger | 0 | 0 | 7 | 0 | 0 | 0 |
| remote-co | 0 | 0 | 7 | 0 | 0 | 0 |
| workable:connectos | 0 | 0 | 7 | 0 | 0 | 0 |
| workable:global-strategic | 0 | 0 | 7 | 0 | 0 | 0 |
| workable:myoutdesk | 0 | 0 | 7 | 0 | 0 | 0 |
| workable:outsource-access | 0 | 0 | 7 | 0 | 0 | 0 |
| workable:staff-domain-inc | 0 | 0 | 7 | 0 | 0 | 0 |
| workable:superstaff | 0 | 0 | 7 | 0 | 0 | 0 |
| workable:virtualstaff365 | 0 | 0 | 7 | 0 | 0 | 0 |

## Geo & eligibility triage outcomes (last 7 days)

Breakdown of stored opportunities by Philippines eligibility verdict.

| source_id | eligible | unclear | ineligible | policy_rejected | total | qualified_rate |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 53 | 0 | 106 | 106 | 159 | 33.3% |
| remote-ok | 17 | 1 | 127 | 128 | 145 | 11.7% |
| greenhouse:gitlab | 3 | 2 | 31 | 33 | 36 | 8.3% |
| real-work-from-anywhere | 20 | 4 | 1 | 5 | 25 | 80.0% |
| greenhouse:grafanalabs | 0 | 0 | 24 | 24 | 24 | 0.0% |
| workable:hunt-st | 10 | 0 | 1 | 1 | 11 | 90.9% |
| jobicy-supporting-apac | 1 | 0 | 8 | 8 | 9 | 11.1% |
| hammerjack | 0 | 0 | 8 | 8 | 8 | 0.0% |
| breezy:20four7va | 7 | 0 | 0 | 0 | 7 | 100.0% |
| breezy:sourcefit | 4 | 0 | 2 | 2 | 6 | 66.7% |
| workable:pearltalent | 4 | 0 | 1 | 1 | 5 | 80.0% |
| ashby:multiplymii | 3 | 0 | 0 | 0 | 3 | 100.0% |
| remotive | 1 | 0 | 2 | 2 | 3 | 33.3% |
| workable:crewbloom | 1 | 0 | 2 | 2 | 3 | 33.3% |
| greenhouse:canonical | 1 | 0 | 0 | 0 | 1 | 100.0% |
| workable:rocketams | 1 | 0 | 0 | 0 | 1 | 100.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 157 | 15700 | 53 | 0.34 | 0.34 |
| remotive | 141 | 1756 | 1 | 0.01 | 0.06 |
| ashby:multiplymii | 126 | 5678 | 3 | 0.02 | 0.05 |
| breezy:20four7va | 126 | 13638 | 7 | 0.06 | 0.05 |
| breezy:remote-craft | 126 | 1890 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 126 | 13378 | 4 | 0.03 | 0.03 |
| breezy:time-etc | 126 | 126 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 126 | 1260 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 126 | 656 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:canonical | 126 | 40194 | 1 | 0.01 | 0.00 |
| greenhouse:ghost | 126 | 504 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:gitlab | 126 | 29216 | 3 | 0.02 | 0.01 |
| greenhouse:grafanalabs | 126 | 14915 | 0 | 0.00 | 0.00 |
| greenhouse:nearform | 126 | 2752 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:remotecom | 126 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| remote-ok | 104 | 4613 | 17 | 0.16 | 0.37 |
| workable:rocketams | 104 | 625 | 1 | 0.01 | 0.16 |
| workable:coconutva | 99 | 3635 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:crewbloom | 99 | 8665 | 1 | 0.01 | 0.01 |
| workable:hello-rache | 96 | 288 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:hunt-st | 94 | 9143 | 10 | 0.11 | 0.11 |
| workable:pineapple-staffing | 92 | 276 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:pearltalent | 91 | 27302 | 4 | 0.04 | 0.01 |
| real-work-from-anywhere | 64 | 3200 | 20 | 0.31 | 0.63 |
| jobicy-supporting-apac | 30 | 1200 | 1 | 0.03 | 0.08 |
| hammerjack | 14 | 901 | 0 | 0.00 | 0.00 |
| jobicy-admin-support-apac | 5 | 19 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:amplify | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:ashby | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:camunda | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:circulareconomysystems | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:cubic3 | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:flipper | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:foundry-for-good | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:getground | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:gradient | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:luxor | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:molecule | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:payscale | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:railway | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:scalemath | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:supabase | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:the-studio | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:tremendous | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:trust-wallet | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:whippy | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| authentic-jobs | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:vaaphilippines-recruitment | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| dribbble | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| jobspresso | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:applydigital | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:audinate | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:beaverprocess | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:brafton | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:brevo | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:decilegroup | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:deliverect | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:gushwork | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:jetsupport | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:lwolf | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:nibiru | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:outsourcedstaff | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:parcelvision | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:piccollage | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:repurposeglobal | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:snappr | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:tenna | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:truezerotech | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:vacancies | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:vaultoutsourcing | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| lever:willowinc | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| onlinejobs-ph | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| problogger | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| remote-co | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:connectos | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:global-strategic | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:myoutdesk | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:outsource-access | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:staff-domain-inc | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:superstaff | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:virtualstaff365 | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
