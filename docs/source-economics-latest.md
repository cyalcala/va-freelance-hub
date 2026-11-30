# Source economics — latest (SP-02)

- **As of:** 2026-11-30T12:08:11.460Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 2209 | 604 | 86.29 | 1455 | 48.50 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 11234 | 11234 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 2209 | 604 | 1132 | 1455 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 72.3% ⚠️ >40%; top-3 87.2% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 51.9% ⚠️ >40%; top-3 78.1% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 1147 | 1052 | 531 | we-work-remotely |
| breezy | 339 | 88 | 18 | breezy:20four7va, breezy:sourcefit, breezy:remote-craft, breezy:yokly, breezy:value-virtual-assistants, breezy:time-etc |
| workable | 239 | 117 | 20 | workable:hunt-st, workable:crewbloom, workable:coconutva, workable:pearltalent, workable:rocketams, workable:hello-rache, workable:pineapple-staffing |
| real-work-from-anywhere | 141 | 100 | 20 | real-work-from-anywhere |
| greenhouse | 131 | 3 | 1 | greenhouse:canonical, greenhouse:gitlab, greenhouse:ghost, greenhouse:grafanalabs, greenhouse:janes, greenhouse:nearform, greenhouse:remotecom, greenhouse:solarwinds, greenhouse:trainingthestreet, greenhouse:trinityparktalent |
| remote-ok | 74 | 52 | 7 | remote-ok |
| ashby | 64 | 17 | 2 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 62 | 24 | 5 | jobicy-supporting-apac, jobicy-admin-support-apac |
| remotive | 12 | 2 | 0 | remotive |
| authentic-jobs | 0 | 0 | 0 | authentic-jobs |
| dribbble | 0 | 0 | 0 | dribbble |
| himalayas | 0 | 0 | 0 | himalayas:remote-jobs |
| lever | 0 | 0 | 0 | lever:90seconds, lever:alltrails, lever:applydigital, lever:audinate, lever:beaverprocess, lever:brafton, lever:brevo, lever:decilegroup, lever:deliverect, lever:gushwork, lever:hso, lever:jetsupport, lever:levelup, lever:lwolf, lever:nibiru, lever:outsourcedstaff, lever:parcelvision, lever:piccollage, lever:repurposeglobal, lever:snappr, lever:tenna, lever:truezerotech, lever:trustarc, lever:vacancies, lever:willowinc |

## Supply by exact source_id

| source_id | platform | active | net-new 7d | net-new 30d | inactive |
| --- | --- | ---: | ---: | ---: | ---: |
| we-work-remotely | WeWorkRemotely | 1147 | 531 | 1052 | 2754 |
| breezy:20four7va | 20Four7VA | 178 | 10 | 54 | 178 |
| workable:hunt-st | Hunt St | 163 | 11 | 73 | 185 |
| real-work-from-anywhere | RealWorkFromAnywhere | 141 | 20 | 100 | 709 |
| breezy:sourcefit | Breezy/sourcefit | 128 | 6 | 30 | 209 |
| greenhouse:canonical | Canonical | 123 | 1 | 2 | 205 |
| remote-ok | RemoteOK | 74 | 7 | 52 | 1566 |
| ashby:multiplymii | Ashby/multiplymii | 64 | 2 | 17 | 38 |
| jobicy-supporting-apac | Jobicy | 56 | 4 | 22 | 190 |
| workable:crewbloom | CrewBloom | 29 | 4 | 18 | 86 |
| workable:coconutva | Coconut VA | 27 | 0 | 14 | 59 |
| workable:pearltalent | Pearl Talent | 19 | 5 | 12 | 82 |
| breezy:remote-craft | Remote Craft | 14 | 0 | 0 | 1 |
| remotive | Remotive | 12 | 0 | 2 | 106 |
| breezy:yokly | Yokly | 10 | 2 | 4 | 11 |
| breezy:value-virtual-assistants | VALUE Virtual Assistants | 9 | 0 | 0 | 2 |
| greenhouse:gitlab | GitLab | 7 | 0 | 1 | 714 |
| jobicy-admin-support-apac | Jobicy | 6 | 1 | 2 | 11 |
| greenhouse:ghost | Ghost | 1 | 0 | 0 | 11 |
| workable:rocketams | RocketAMS | 1 | 0 | 0 | 10 |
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
| breezy:time-etc | Time Etc | 0 | 0 | 0 | 2 |
| dribbble | Dribbble | 0 | 0 | 0 | 113 |
| greenhouse:grafanalabs | Grafana Labs | 0 | 0 | 0 | 469 |
| greenhouse:janes | Greenhouse/janes | 0 | 0 | 0 | 2 |
| greenhouse:nearform | Nearform | 0 | 0 | 0 | 66 |
| greenhouse:remotecom | Remote.com | 0 | 0 | 0 | 622 |
| greenhouse:solarwinds | Greenhouse/solarwinds | 0 | 0 | 0 | 16 |
| greenhouse:trainingthestreet | Greenhouse/trainingthestreet | 0 | 0 | 0 | 1 |
| greenhouse:trinityparktalent | Greenhouse/trinityparktalent | 0 | 0 | 0 | 1 |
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
| workable:hello-rache | Hello Rache | 0 | 0 | 0 | 4 |
| workable:pineapple-staffing | Pineapple Staffing | 0 | 0 | 0 | 3 |

## Fetch outcomes (last 7 days)

Separates real (changed) fetches from unchanged 304 polls, intentional skips, failures, and true zero-yield. `items` counts only changed fetches, so carried-forward unchanged counts never read as new supply.

| source_id | real fetches | unchanged | skips | failures | zero-yield | items |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 363 | 410 | 0 | 26 | 0 | 36300 |
| remotive | 139 | 660 | 0 | 0 | 0 | 2242 |
| ashby:multiplymii | 124 | 0 | 675 | 0 | 0 | 5170 |
| breezy:20four7va | 124 | 0 | 1474 | 0 | 0 | 14755 |
| breezy:remote-craft | 124 | 0 | 675 | 0 | 0 | 1860 |
| breezy:sourcefit | 124 | 0 | 675 | 0 | 0 | 12412 |
| breezy:time-etc | 124 | 0 | 675 | 0 | 0 | 124 |
| breezy:value-virtual-assistants | 124 | 0 | 675 | 0 | 0 | 1240 |
| breezy:yokly | 124 | 0 | 675 | 0 | 0 | 531 |
| greenhouse:canonical | 124 | 0 | 675 | 0 | 0 | 39474 |
| greenhouse:ghost | 124 | 0 | 675 | 0 | 0 | 620 |
| greenhouse:gitlab | 124 | 0 | 675 | 0 | 0 | 30433 |
| greenhouse:grafanalabs | 124 | 0 | 675 | 0 | 0 | 17026 |
| greenhouse:nearform | 124 | 0 | 675 | 0 | 0 | 2852 |
| greenhouse:remotecom | 124 | 0 | 675 | 0 | 124 | 0 |
| real-work-from-anywhere | 124 | 0 | 675 | 0 | 0 | 6200 |
| workable:hello-rache | 97 | 0 | 677 | 25 | 0 | 291 |
| workable:coconutva | 94 | 0 | 678 | 27 | 0 | 2919 |
| workable:hunt-st | 94 | 0 | 677 | 28 | 0 | 9658 |
| workable:pearltalent | 94 | 0 | 677 | 28 | 0 | 31530 |
| workable:rocketams | 93 | 0 | 677 | 29 | 0 | 620 |
| workable:crewbloom | 92 | 0 | 678 | 29 | 0 | 7691 |
| remote-ok | 80 | 44 | 675 | 0 | 0 | 3474 |
| jobicy-supporting-apac | 24 | 97 | 677 | 1 | 0 | 960 |
| jobicy-admin-support-apac | 3 | 119 | 676 | 1 | 0 | 16 |
| ashby:amplify | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:ashby | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:camunda | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:circulareconomysystems | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:cubic3 | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:flipper | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:foundry-for-good | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:getground | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:gradient | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:luxor | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:molecule | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:payscale | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:railway | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:scalemath | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:supabase | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:the-studio | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:tremendous | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:trust-wallet | 0 | 0 | 799 | 0 | 0 | 0 |
| ashby:whippy | 0 | 0 | 799 | 0 | 0 | 0 |
| authentic-jobs | 0 | 0 | 799 | 0 | 0 | 0 |
| breezy:vaaphilippines-recruitment | 0 | 0 | 799 | 0 | 0 | 0 |
| dribbble | 0 | 0 | 799 | 0 | 0 | 0 |
| jobspresso | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:applydigital | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:audinate | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:beaverprocess | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:brafton | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:brevo | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:decilegroup | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:deliverect | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:gushwork | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:jetsupport | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:lwolf | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:nibiru | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:outsourcedstaff | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:parcelvision | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:piccollage | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:repurposeglobal | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:snappr | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:tenna | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:truezerotech | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:vacancies | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:vaultoutsourcing | 0 | 0 | 799 | 0 | 0 | 0 |
| lever:willowinc | 0 | 0 | 799 | 0 | 0 | 0 |
| onlinejobs-ph | 0 | 0 | 799 | 0 | 0 | 0 |
| problogger | 0 | 0 | 799 | 0 | 0 | 0 |
| remote-co | 0 | 0 | 799 | 0 | 0 | 0 |
| workable:connectos | 0 | 0 | 799 | 0 | 0 | 0 |
| workable:global-strategic | 0 | 0 | 799 | 0 | 0 | 0 |
| workable:myoutdesk | 0 | 0 | 799 | 0 | 0 | 0 |
| workable:outsource-access | 0 | 0 | 799 | 0 | 0 | 0 |
| workable:pineapple-staffing | 0 | 0 | 799 | 0 | 0 | 0 |
| workable:staff-domain-inc | 0 | 0 | 799 | 0 | 0 | 0 |
| workable:superstaff | 0 | 0 | 799 | 0 | 0 | 0 |
| workable:virtualstaff365 | 0 | 0 | 799 | 0 | 0 | 0 |

## Geo & eligibility triage outcomes (last 7 days)

Breakdown of stored opportunities by Philippines eligibility verdict.

| source_id | eligible | unclear | ineligible | policy_rejected | total | qualified_rate |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 531 | 0 | 310 | 310 | 841 | 63.1% |
| remote-ok | 7 | 0 | 151 | 151 | 158 | 4.4% |
| real-work-from-anywhere | 20 | 1 | 0 | 1 | 21 | 95.2% |
| greenhouse:gitlab | 0 | 1 | 14 | 15 | 15 | 0.0% |
| jobicy-supporting-apac | 4 | 0 | 8 | 8 | 12 | 33.3% |
| workable:pearltalent | 5 | 0 | 7 | 7 | 12 | 41.7% |
| breezy:20four7va | 10 | 0 | 1 | 1 | 11 | 90.9% |
| workable:hunt-st | 11 | 0 | 0 | 0 | 11 | 100.0% |
| breezy:sourcefit | 6 | 0 | 4 | 4 | 10 | 60.0% |
| workable:crewbloom | 4 | 0 | 2 | 2 | 6 | 66.7% |
| remotive | 0 | 0 | 3 | 3 | 3 | 0.0% |
| ashby:multiplymii | 2 | 0 | 0 | 0 | 2 | 100.0% |
| breezy:yokly | 2 | 0 | 0 | 0 | 2 | 100.0% |
| greenhouse:canonical | 1 | 0 | 1 | 1 | 2 | 50.0% |
| greenhouse:grafanalabs | 0 | 0 | 1 | 1 | 1 | 0.0% |
| jobicy-admin-support-apac | 1 | 0 | 0 | 0 | 1 | 100.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 363 | 36300 | 531 | 1.46 | 1.46 |
| remotive | 139 | 2242 | 0 | 0.00 | 0.00 |
| ashby:multiplymii | 124 | 5170 | 2 | 0.02 | 0.04 |
| breezy:20four7va | 124 | 14755 | 10 | 0.08 | 0.07 |
| breezy:remote-craft | 124 | 1860 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 124 | 12412 | 6 | 0.05 | 0.05 |
| breezy:time-etc | 124 | 124 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 124 | 1240 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 124 | 531 | 2 | 0.02 | 0.38 |
| greenhouse:canonical | 124 | 39474 | 1 | 0.01 | 0.00 |
| greenhouse:ghost | 124 | 620 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:gitlab | 124 | 30433 | 0 | 0.00 | 0.00 |
| greenhouse:grafanalabs | 124 | 17026 | 0 | 0.00 | 0.00 |
| greenhouse:nearform | 124 | 2852 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:remotecom | 124 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| real-work-from-anywhere | 124 | 6200 | 20 | 0.16 | 0.32 |
| workable:hello-rache | 97 | 291 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:coconutva | 94 | 2919 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:hunt-st | 94 | 9658 | 11 | 0.12 | 0.11 |
| workable:pearltalent | 94 | 31530 | 5 | 0.05 | 0.02 |
| workable:rocketams | 93 | 620 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:crewbloom | 92 | 7691 | 4 | 0.04 | 0.05 |
| remote-ok | 80 | 3474 | 7 | 0.09 | 0.20 |
| jobicy-supporting-apac | 24 | 960 | 4 | 0.17 | 0.42 |
| jobicy-admin-support-apac | 3 | 16 | 1 | 0.33 | 6.25 |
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
| workable:pineapple-staffing | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:staff-domain-inc | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:superstaff | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:virtualstaff365 | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
