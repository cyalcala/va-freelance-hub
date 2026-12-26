# Source economics — latest (SP-02)

- **As of:** 2026-12-26T08:57:03.696Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 1527 | 67 | 9.57 | 1491 | 49.70 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 14214 | 14214 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 1527 | 67 | 187 | 1491 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 77.1% ⚠️ >40%; top-3 88.5% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 77.5% ⚠️ >40%; top-3 88.5% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 1183 | 1150 | 17 | we-work-remotely |
| workable | 88 | 88 | 4 | workable:hunt-st, workable:coconutva, workable:pearltalent, workable:crewbloom, workable:rocketams, workable:hello-rache, workable:pineapple-staffing |
| real-work-from-anywhere | 81 | 81 | 15 | real-work-from-anywhere |
| remote-ok | 75 | 75 | 16 | remote-ok |
| breezy | 53 | 50 | 5 | breezy:sourcefit, breezy:20four7va, breezy:yokly, breezy:remote-craft, breezy:time-etc, breezy:value-virtual-assistants |
| ashby | 22 | 22 | 3 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 18 | 18 | 6 | jobicy-supporting-apac, jobicy-admin-support-apac |
| greenhouse | 6 | 6 | 1 | greenhouse:gitlab, greenhouse:canonical, greenhouse:ghost, greenhouse:grafanalabs, greenhouse:janes, greenhouse:nearform, greenhouse:remotecom, greenhouse:solarwinds, greenhouse:trainingthestreet, greenhouse:trinityparktalent |
| remotive | 1 | 1 | 0 | remotive |
| authentic-jobs | 0 | 0 | 0 | authentic-jobs |
| dribbble | 0 | 0 | 0 | dribbble |
| hammerjack | 0 | 0 | 0 | hammerjack |
| himalayas | 0 | 0 | 0 | himalayas:remote-jobs |
| lever | 0 | 0 | 0 | lever:90seconds, lever:alltrails, lever:applydigital, lever:audinate, lever:beaverprocess, lever:brafton, lever:brevo, lever:decilegroup, lever:deliverect, lever:gushwork, lever:hso, lever:jetsupport, lever:levelup, lever:lwolf, lever:nibiru, lever:outsourcedstaff, lever:parcelvision, lever:piccollage, lever:repurposeglobal, lever:snappr, lever:tenna, lever:truezerotech, lever:trustarc, lever:vacancies, lever:willowinc |

## Supply by exact source_id

| source_id | platform | active | net-new 7d | net-new 30d | inactive |
| --- | --- | ---: | ---: | ---: | ---: |
| we-work-remotely | WeWorkRemotely | 1183 | 17 | 1150 | 4418 |
| real-work-from-anywhere | RealWorkFromAnywhere | 81 | 15 | 81 | 879 |
| remote-ok | RemoteOK | 75 | 16 | 75 | 2223 |
| workable:hunt-st | Hunt St | 55 | 2 | 55 | 348 |
| breezy:sourcefit | Breezy/sourcefit | 28 | 3 | 25 | 345 |
| breezy:20four7va | 20Four7VA | 24 | 2 | 24 | 356 |
| ashby:multiplymii | Ashby/multiplymii | 22 | 3 | 22 | 102 |
| jobicy-supporting-apac | Jobicy | 14 | 4 | 14 | 270 |
| workable:coconutva | Coconut VA | 13 | 0 | 13 | 87 |
| workable:pearltalent | Pearl Talent | 12 | 2 | 12 | 118 |
| workable:crewbloom | CrewBloom | 7 | 0 | 7 | 128 |
| greenhouse:gitlab | GitLab | 4 | 1 | 4 | 839 |
| jobicy-admin-support-apac | Jobicy | 4 | 2 | 4 | 16 |
| greenhouse:canonical | Canonical | 2 | 0 | 2 | 329 |
| breezy:yokly | Yokly | 1 | 0 | 1 | 21 |
| remotive | Remotive | 1 | 0 | 1 | 120 |
| workable:rocketams | RocketAMS | 1 | 0 | 1 | 12 |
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
| greenhouse:grafanalabs | Grafana Labs | 0 | 0 | 0 | 527 |
| greenhouse:janes | Greenhouse/janes | 0 | 0 | 0 | 2 |
| greenhouse:nearform | Nearform | 0 | 0 | 0 | 71 |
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
| we-work-remotely | 169 | 651 | 0 | 0 | 0 | 16900 |
| remotive | 143 | 677 | 0 | 0 | 0 | 1808 |
| ashby:multiplymii | 129 | 0 | 0 | 0 | 0 | 5390 |
| breezy:20four7va | 129 | 0 | 7 | 0 | 0 | 13150 |
| breezy:remote-craft | 129 | 0 | 0 | 0 | 95 | 510 |
| breezy:sourcefit | 129 | 0 | 0 | 0 | 0 | 13459 |
| breezy:time-etc | 129 | 0 | 0 | 0 | 0 | 129 |
| breezy:yokly | 129 | 0 | 0 | 0 | 129 | 0 |
| greenhouse:canonical | 129 | 0 | 0 | 0 | 0 | 41042 |
| greenhouse:ghost | 129 | 0 | 0 | 0 | 0 | 516 |
| greenhouse:gitlab | 129 | 0 | 0 | 0 | 0 | 30323 |
| greenhouse:grafanalabs | 129 | 0 | 0 | 0 | 0 | 13063 |
| greenhouse:nearform | 129 | 0 | 0 | 0 | 0 | 2523 |
| greenhouse:remotecom | 129 | 0 | 0 | 0 | 129 | 0 |
| breezy:value-virtual-assistants | 128 | 0 | 0 | 1 | 0 | 1280 |
| remote-ok | 104 | 25 | 691 | 0 | 0 | 4899 |
| workable:coconutva | 85 | 0 | 5 | 40 | 0 | 2723 |
| workable:hunt-st | 85 | 0 | 5 | 39 | 0 | 7460 |
| workable:crewbloom | 81 | 0 | 4 | 45 | 0 | 8928 |
| workable:pearltalent | 81 | 0 | 4 | 43 | 0 | 22365 |
| workable:hello-rache | 80 | 0 | 5 | 45 | 0 | 240 |
| workable:pineapple-staffing | 75 | 0 | 6 | 48 | 0 | 225 |
| workable:rocketams | 67 | 0 | 6 | 57 | 0 | 349 |
| jobicy-supporting-apac | 24 | 103 | 693 | 0 | 0 | 960 |
| real-work-from-anywhere | 12 | 117 | 691 | 0 | 0 | 600 |
| jobicy-admin-support-apac | 3 | 124 | 693 | 0 | 0 | 12 |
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
| hammerjack | 0 | 129 | 691 | 0 | 0 | 0 |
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
| remote-ok | 16 | 4 | 155 | 159 | 175 | 9.1% |
| we-work-remotely | 19 | 0 | 137 | 137 | 156 | 12.2% |
| greenhouse:gitlab | 1 | 0 | 33 | 33 | 34 | 2.9% |
| real-work-from-anywhere | 15 | 4 | 1 | 5 | 20 | 75.0% |
| jobicy-supporting-apac | 4 | 0 | 10 | 10 | 14 | 28.6% |
| ashby:multiplymii | 3 | 0 | 0 | 0 | 3 | 100.0% |
| breezy:sourcefit | 3 | 0 | 0 | 0 | 3 | 100.0% |
| workable:pearltalent | 2 | 0 | 1 | 1 | 3 | 66.7% |
| breezy:20four7va | 2 | 0 | 0 | 0 | 2 | 100.0% |
| jobicy-admin-support-apac | 2 | 0 | 0 | 0 | 2 | 100.0% |
| workable:hunt-st | 2 | 0 | 0 | 0 | 2 | 100.0% |
| greenhouse:grafanalabs | 0 | 0 | 1 | 1 | 1 | 0.0% |
| greenhouse:nearform | 0 | 0 | 1 | 1 | 1 | 0.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 169 | 16900 | 19 | 0.11 | 0.11 |
| remotive | 143 | 1808 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:multiplymii | 129 | 5390 | 3 | 0.02 | 0.06 |
| breezy:20four7va | 129 | 13150 | 2 | 0.02 | 0.02 |
| breezy:remote-craft | 129 | 510 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 129 | 13459 | 3 | 0.02 | 0.02 |
| breezy:time-etc | 129 | 129 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 129 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:canonical | 129 | 41042 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:ghost | 129 | 516 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:gitlab | 129 | 30323 | 1 | 0.01 | 0.00 |
| greenhouse:grafanalabs | 129 | 13063 | 0 | 0.00 | 0.00 |
| greenhouse:nearform | 129 | 2523 | 0 | 0.00 | 0.00 |
| greenhouse:remotecom | 129 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 128 | 1280 | UNKNOWN | UNKNOWN | UNKNOWN |
| remote-ok | 104 | 4899 | 16 | 0.15 | 0.33 |
| workable:coconutva | 85 | 2723 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:hunt-st | 85 | 7460 | 2 | 0.02 | 0.03 |
| workable:crewbloom | 81 | 8928 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:pearltalent | 81 | 22365 | 2 | 0.02 | 0.01 |
| workable:hello-rache | 80 | 240 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:pineapple-staffing | 75 | 225 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:rocketams | 67 | 349 | UNKNOWN | UNKNOWN | UNKNOWN |
| jobicy-supporting-apac | 24 | 960 | 4 | 0.17 | 0.42 |
| real-work-from-anywhere | 12 | 600 | 15 | 1.25 | 2.50 |
| jobicy-admin-support-apac | 3 | 12 | 2 | 0.67 | 16.67 |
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
| hammerjack | 0 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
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
