# Source economics — latest (SP-02)

- **As of:** 2026-12-10T17:11:15.547Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 2168 | 626 | 89.43 | 2155 | 71.83 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 13215 | 13215 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 2168 | 626 | 1248 | 2155 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 80.4% ⚠️ >40%; top-3 91.0% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 80.0% ⚠️ >40%; top-3 90.5% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 1734 | 1733 | 518 | we-work-remotely |
| workable | 131 | 131 | 29 | workable:hunt-st, workable:crewbloom, workable:coconutva, workable:pearltalent, workable:hello-rache, workable:pineapple-staffing, workable:rocketams |
| real-work-from-anywhere | 97 | 97 | 23 | real-work-from-anywhere |
| breezy | 80 | 75 | 15 | breezy:20four7va, breezy:sourcefit, breezy:yokly, breezy:remote-craft, breezy:time-etc, breezy:value-virtual-assistants |
| remote-ok | 67 | 67 | 28 | remote-ok |
| ashby | 29 | 27 | 9 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 23 | 19 | 4 | jobicy-supporting-apac, jobicy-admin-support-apac |
| greenhouse | 5 | 5 | 0 | greenhouse:gitlab, greenhouse:canonical, greenhouse:ghost, greenhouse:grafanalabs, greenhouse:janes, greenhouse:nearform, greenhouse:remotecom, greenhouse:solarwinds, greenhouse:trainingthestreet, greenhouse:trinityparktalent |
| remotive | 2 | 1 | 0 | remotive |
| authentic-jobs | 0 | 0 | 0 | authentic-jobs |
| dribbble | 0 | 0 | 0 | dribbble |
| hammerjack | 0 | 0 | 0 | hammerjack |
| himalayas | 0 | 0 | 0 | himalayas:remote-jobs |
| lever | 0 | 0 | 0 | lever:90seconds, lever:alltrails, lever:applydigital, lever:audinate, lever:beaverprocess, lever:brafton, lever:brevo, lever:decilegroup, lever:deliverect, lever:gushwork, lever:hso, lever:jetsupport, lever:levelup, lever:lwolf, lever:nibiru, lever:outsourcedstaff, lever:parcelvision, lever:piccollage, lever:repurposeglobal, lever:snappr, lever:tenna, lever:truezerotech, lever:trustarc, lever:vacancies, lever:willowinc |

## Supply by exact source_id

| source_id | platform | active | net-new 7d | net-new 30d | inactive |
| --- | --- | ---: | ---: | ---: | ---: |
| we-work-remotely | WeWorkRemotely | 1734 | 518 | 1733 | 3483 |
| real-work-from-anywhere | RealWorkFromAnywhere | 97 | 23 | 97 | 806 |
| workable:hunt-st | Hunt St | 91 | 19 | 91 | 295 |
| remote-ok | RemoteOK | 67 | 28 | 67 | 1879 |
| breezy:20four7va | 20Four7VA | 43 | 8 | 41 | 328 |
| breezy:sourcefit | Breezy/sourcefit | 32 | 6 | 29 | 326 |
| ashby:multiplymii | Ashby/multiplymii | 29 | 9 | 27 | 89 |
| jobicy-supporting-apac | Jobicy | 21 | 3 | 17 | 240 |
| workable:crewbloom | CrewBloom | 15 | 3 | 15 | 116 |
| workable:coconutva | Coconut VA | 14 | 4 | 14 | 82 |
| workable:pearltalent | Pearl Talent | 11 | 3 | 11 | 109 |
| breezy:yokly | Yokly | 5 | 1 | 5 | 17 |
| greenhouse:gitlab | GitLab | 3 | 0 | 3 | 765 |
| greenhouse:canonical | Canonical | 2 | 0 | 2 | 327 |
| jobicy-admin-support-apac | Jobicy | 2 | 1 | 2 | 16 |
| remotive | Remotive | 2 | 0 | 1 | 116 |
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
| greenhouse:grafanalabs | Grafana Labs | 0 | 0 | 0 | 501 |
| greenhouse:janes | Greenhouse/janes | 0 | 0 | 0 | 2 |
| greenhouse:nearform | Nearform | 0 | 0 | 0 | 70 |
| greenhouse:remotecom | Remote.com | 0 | 0 | 0 | 622 |
| greenhouse:solarwinds | Greenhouse/solarwinds | 0 | 0 | 0 | 16 |
| greenhouse:trainingthestreet | Greenhouse/trainingthestreet | 0 | 0 | 0 | 1 |
| greenhouse:trinityparktalent | Greenhouse/trinityparktalent | 0 | 0 | 0 | 1 |
| hammerjack | Hammerjack | 0 | 0 | 0 | 63 |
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
| workable:rocketams | RocketAMS | 0 | 0 | 0 | 12 |

## Fetch outcomes (last 7 days)

Separates real (changed) fetches from unchanged 304 polls, intentional skips, failures, and true zero-yield. `items` counts only changed fetches, so carried-forward unchanged counts never read as new supply.

| source_id | real fetches | unchanged | skips | failures | zero-yield | items |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 278 | 503 | 0 | 21 | 0 | 27800 |
| remotive | 145 | 657 | 0 | 0 | 0 | 2187 |
| real-work-from-anywhere | 130 | 0 | 672 | 0 | 0 | 6500 |
| ashby:multiplymii | 125 | 0 | 33 | 0 | 0 | 5869 |
| breezy:20four7va | 125 | 0 | 79 | 0 | 0 | 13966 |
| breezy:remote-craft | 125 | 0 | 33 | 0 | 0 | 1875 |
| breezy:sourcefit | 125 | 0 | 33 | 0 | 0 | 12784 |
| breezy:time-etc | 125 | 0 | 33 | 0 | 0 | 125 |
| breezy:value-virtual-assistants | 125 | 0 | 33 | 0 | 0 | 1250 |
| breezy:yokly | 125 | 0 | 33 | 0 | 0 | 357 |
| greenhouse:canonical | 125 | 0 | 33 | 0 | 0 | 39691 |
| greenhouse:ghost | 125 | 0 | 33 | 0 | 0 | 609 |
| greenhouse:gitlab | 125 | 0 | 33 | 0 | 0 | 28949 |
| greenhouse:grafanalabs | 125 | 0 | 33 | 0 | 0 | 16675 |
| greenhouse:nearform | 125 | 0 | 33 | 0 | 0 | 2950 |
| greenhouse:remotecom | 125 | 0 | 33 | 0 | 125 | 0 |
| remote-ok | 122 | 8 | 672 | 0 | 0 | 5508 |
| workable:hunt-st | 109 | 0 | 37 | 13 | 0 | 10998 |
| workable:pearltalent | 106 | 0 | 37 | 16 | 0 | 33179 |
| workable:coconutva | 105 | 0 | 39 | 18 | 0 | 3861 |
| workable:rocketams | 105 | 0 | 39 | 16 | 0 | 585 |
| workable:hello-rache | 102 | 0 | 37 | 21 | 0 | 306 |
| workable:crewbloom | 97 | 0 | 38 | 25 | 0 | 7791 |
| workable:pineapple-staffing | 85 | 0 | 45 | 30 | 0 | 255 |
| jobicy-supporting-apac | 31 | 92 | 677 | 2 | 0 | 1240 |
| hammerjack | 11 | 111 | 640 | 0 | 0 | 690 |
| jobicy-admin-support-apac | 4 | 122 | 675 | 1 | 0 | 18 |
| ashby:amplify | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:ashby | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:camunda | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:circulareconomysystems | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:cubic3 | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:flipper | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:foundry-for-good | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:getground | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:gradient | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:luxor | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:molecule | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:payscale | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:railway | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:scalemath | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:supabase | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:the-studio | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:tremendous | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:trust-wallet | 0 | 0 | 46 | 0 | 0 | 0 |
| ashby:whippy | 0 | 0 | 46 | 0 | 0 | 0 |
| authentic-jobs | 0 | 0 | 46 | 0 | 0 | 0 |
| breezy:vaaphilippines-recruitment | 0 | 0 | 46 | 0 | 0 | 0 |
| dribbble | 0 | 0 | 46 | 0 | 0 | 0 |
| jobspresso | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:applydigital | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:audinate | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:beaverprocess | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:brafton | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:brevo | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:decilegroup | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:deliverect | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:gushwork | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:jetsupport | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:lwolf | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:nibiru | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:outsourcedstaff | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:parcelvision | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:piccollage | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:repurposeglobal | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:snappr | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:tenna | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:truezerotech | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:vacancies | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:vaultoutsourcing | 0 | 0 | 46 | 0 | 0 | 0 |
| lever:willowinc | 0 | 0 | 46 | 0 | 0 | 0 |
| onlinejobs-ph | 0 | 0 | 46 | 0 | 0 | 0 |
| problogger | 0 | 0 | 46 | 0 | 0 | 0 |
| remote-co | 0 | 0 | 46 | 0 | 0 | 0 |
| workable:connectos | 0 | 0 | 46 | 0 | 0 | 0 |
| workable:global-strategic | 0 | 0 | 46 | 0 | 0 | 0 |
| workable:myoutdesk | 0 | 0 | 46 | 0 | 0 | 0 |
| workable:outsource-access | 0 | 0 | 46 | 0 | 0 | 0 |
| workable:staff-domain-inc | 0 | 0 | 46 | 0 | 0 | 0 |
| workable:superstaff | 0 | 0 | 46 | 0 | 0 | 0 |
| workable:virtualstaff365 | 0 | 0 | 46 | 0 | 0 | 0 |

## Geo & eligibility triage outcomes (last 7 days)

Breakdown of stored opportunities by Philippines eligibility verdict.

| source_id | eligible | unclear | ineligible | policy_rejected | total | qualified_rate |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 598 | 0 | 307 | 307 | 905 | 66.1% |
| remote-ok | 28 | 5 | 201 | 206 | 234 | 12.0% |
| hammerjack | 9 | 11 | 43 | 43 | 63 | 14.3% |
| real-work-from-anywhere | 27 | 10 | 3 | 13 | 40 | 67.5% |
| greenhouse:gitlab | 0 | 0 | 34 | 34 | 34 | 0.0% |
| workable:hunt-st | 19 | 0 | 0 | 0 | 19 | 100.0% |
| workable:pearltalent | 3 | 0 | 15 | 15 | 18 | 16.7% |
| greenhouse:grafanalabs | 0 | 0 | 15 | 15 | 15 | 0.0% |
| breezy:sourcefit | 6 | 0 | 7 | 7 | 13 | 46.2% |
| jobicy-supporting-apac | 3 | 0 | 9 | 9 | 12 | 25.0% |
| ashby:multiplymii | 9 | 0 | 0 | 0 | 9 | 100.0% |
| breezy:20four7va | 8 | 0 | 0 | 0 | 8 | 100.0% |
| workable:crewbloom | 3 | 0 | 3 | 3 | 6 | 50.0% |
| workable:coconutva | 4 | 0 | 1 | 1 | 5 | 80.0% |
| greenhouse:nearform | 0 | 0 | 3 | 3 | 3 | 0.0% |
| workable:pineapple-staffing | 0 | 0 | 3 | 3 | 3 | 0.0% |
| workable:hello-rache | 0 | 0 | 2 | 2 | 2 | 0.0% |
| breezy:yokly | 1 | 0 | 0 | 0 | 1 | 100.0% |
| greenhouse:canonical | 0 | 0 | 1 | 1 | 1 | 0.0% |
| jobicy-admin-support-apac | 1 | 0 | 0 | 0 | 1 | 100.0% |
| workable:rocketams | 0 | 0 | 1 | 1 | 1 | 0.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 278 | 27800 | 598 | 2.15 | 2.15 |
| remotive | 145 | 2187 | UNKNOWN | UNKNOWN | UNKNOWN |
| real-work-from-anywhere | 130 | 6500 | 27 | 0.21 | 0.42 |
| ashby:multiplymii | 125 | 5869 | 9 | 0.07 | 0.15 |
| breezy:20four7va | 125 | 13966 | 8 | 0.06 | 0.06 |
| breezy:remote-craft | 125 | 1875 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 125 | 12784 | 6 | 0.05 | 0.05 |
| breezy:time-etc | 125 | 125 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 125 | 1250 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 125 | 357 | 1 | 0.01 | 0.28 |
| greenhouse:canonical | 125 | 39691 | 0 | 0.00 | 0.00 |
| greenhouse:ghost | 125 | 609 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:gitlab | 125 | 28949 | 0 | 0.00 | 0.00 |
| greenhouse:grafanalabs | 125 | 16675 | 0 | 0.00 | 0.00 |
| greenhouse:nearform | 125 | 2950 | 0 | 0.00 | 0.00 |
| greenhouse:remotecom | 125 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| remote-ok | 122 | 5508 | 28 | 0.23 | 0.51 |
| workable:hunt-st | 109 | 10998 | 19 | 0.17 | 0.17 |
| workable:pearltalent | 106 | 33179 | 3 | 0.03 | 0.01 |
| workable:coconutva | 105 | 3861 | 4 | 0.04 | 0.10 |
| workable:rocketams | 105 | 585 | 0 | 0.00 | 0.00 |
| workable:hello-rache | 102 | 306 | 0 | 0.00 | 0.00 |
| workable:crewbloom | 97 | 7791 | 3 | 0.03 | 0.04 |
| workable:pineapple-staffing | 85 | 255 | 0 | 0.00 | 0.00 |
| jobicy-supporting-apac | 31 | 1240 | 3 | 0.10 | 0.24 |
| hammerjack | 11 | 690 | 9 | 0.82 | 1.30 |
| jobicy-admin-support-apac | 4 | 18 | 1 | 0.25 | 5.56 |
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
