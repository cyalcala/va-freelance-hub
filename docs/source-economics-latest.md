# Source economics — latest (SP-02)

- **As of:** 2026-12-06T10:46:04.274Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 1922 | 691 | 98.71 | 1917 | 63.90 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 12520 | 12520 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 1922 | 691 | 1309 | 1917 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 78.0% ⚠️ >40%; top-3 89.7% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 77.9% ⚠️ >40%; top-3 89.5% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 1497 | 1496 | 586 | we-work-remotely |
| workable | 125 | 125 | 30 | workable:hunt-st, workable:crewbloom, workable:coconutva, workable:pearltalent, workable:hello-rache, workable:pineapple-staffing, workable:rocketams |
| real-work-from-anywhere | 98 | 98 | 20 | real-work-from-anywhere |
| breezy | 86 | 82 | 16 | breezy:20four7va, breezy:sourcefit, breezy:yokly, breezy:remote-craft, breezy:time-etc, breezy:value-virtual-assistants |
| remote-ok | 61 | 61 | 22 | remote-ok |
| ashby | 24 | 24 | 11 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 24 | 24 | 4 | jobicy-supporting-apac, jobicy-admin-support-apac |
| greenhouse | 5 | 5 | 2 | greenhouse:gitlab, greenhouse:canonical, greenhouse:ghost, greenhouse:grafanalabs, greenhouse:janes, greenhouse:nearform, greenhouse:remotecom, greenhouse:solarwinds, greenhouse:trainingthestreet, greenhouse:trinityparktalent |
| remotive | 2 | 2 | 0 | remotive |
| authentic-jobs | 0 | 0 | 0 | authentic-jobs |
| dribbble | 0 | 0 | 0 | dribbble |
| hammerjack | 0 | 0 | 0 | hammerjack |
| himalayas | 0 | 0 | 0 | himalayas:remote-jobs |
| lever | 0 | 0 | 0 | lever:90seconds, lever:alltrails, lever:applydigital, lever:audinate, lever:beaverprocess, lever:brafton, lever:brevo, lever:decilegroup, lever:deliverect, lever:gushwork, lever:hso, lever:jetsupport, lever:levelup, lever:lwolf, lever:nibiru, lever:outsourcedstaff, lever:parcelvision, lever:piccollage, lever:repurposeglobal, lever:snappr, lever:tenna, lever:truezerotech, lever:trustarc, lever:vacancies, lever:willowinc |

## Supply by exact source_id

| source_id | platform | active | net-new 7d | net-new 30d | inactive |
| --- | --- | ---: | ---: | ---: | ---: |
| we-work-remotely | WeWorkRemotely | 1497 | 586 | 1496 | 3279 |
| real-work-from-anywhere | RealWorkFromAnywhere | 98 | 20 | 98 | 783 |
| workable:hunt-st | Hunt St | 82 | 19 | 82 | 286 |
| remote-ok | RemoteOK | 61 | 22 | 61 | 1754 |
| breezy:20four7va | 20Four7VA | 50 | 8 | 49 | 314 |
| breezy:sourcefit | Breezy/sourcefit | 32 | 8 | 29 | 316 |
| ashby:multiplymii | Ashby/multiplymii | 24 | 11 | 24 | 89 |
| jobicy-supporting-apac | Jobicy | 22 | 4 | 22 | 232 |
| workable:crewbloom | CrewBloom | 17 | 3 | 17 | 110 |
| workable:coconutva | Coconut VA | 15 | 7 | 15 | 79 |
| workable:pearltalent | Pearl Talent | 11 | 1 | 11 | 106 |
| breezy:yokly | Yokly | 4 | 0 | 4 | 17 |
| greenhouse:gitlab | GitLab | 3 | 2 | 3 | 741 |
| greenhouse:canonical | Canonical | 2 | 0 | 2 | 326 |
| jobicy-admin-support-apac | Jobicy | 2 | 0 | 2 | 15 |
| remotive | Remotive | 2 | 0 | 2 | 116 |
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
| greenhouse:grafanalabs | Grafana Labs | 0 | 0 | 0 | 491 |
| greenhouse:janes | Greenhouse/janes | 0 | 0 | 0 | 2 |
| greenhouse:nearform | Nearform | 0 | 0 | 0 | 67 |
| greenhouse:remotecom | Remote.com | 0 | 0 | 0 | 622 |
| greenhouse:solarwinds | Greenhouse/solarwinds | 0 | 0 | 0 | 16 |
| greenhouse:trainingthestreet | Greenhouse/trainingthestreet | 0 | 0 | 0 | 1 |
| greenhouse:trinityparktalent | Greenhouse/trinityparktalent | 0 | 0 | 0 | 1 |
| hammerjack | Hammerjack | 0 | 0 | 0 | 59 |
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
| workable:rocketams | RocketAMS | 0 | 0 | 0 | 11 |

## Fetch outcomes (last 7 days)

Separates real (changed) fetches from unchanged 304 polls, intentional skips, failures, and true zero-yield. `items` counts only changed fetches, so carried-forward unchanged counts never read as new supply.

| source_id | real fetches | unchanged | skips | failures | zero-yield | items |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 400 | 372 | 0 | 35 | 0 | 40000 |
| remotive | 149 | 658 | 0 | 0 | 0 | 2367 |
| real-work-from-anywhere | 130 | 0 | 676 | 1 | 0 | 6500 |
| ashby:multiplymii | 128 | 0 | 458 | 0 | 0 | 5514 |
| breezy:20four7va | 128 | 0 | 1004 | 0 | 0 | 14770 |
| breezy:remote-craft | 128 | 0 | 458 | 0 | 0 | 1920 |
| breezy:sourcefit | 128 | 0 | 458 | 0 | 0 | 12689 |
| breezy:time-etc | 128 | 0 | 458 | 0 | 0 | 128 |
| breezy:value-virtual-assistants | 128 | 0 | 458 | 0 | 0 | 1280 |
| breezy:yokly | 128 | 0 | 458 | 0 | 0 | 256 |
| greenhouse:canonical | 128 | 0 | 458 | 0 | 0 | 40701 |
| greenhouse:ghost | 128 | 0 | 458 | 0 | 0 | 602 |
| greenhouse:gitlab | 128 | 0 | 458 | 0 | 0 | 30548 |
| greenhouse:grafanalabs | 128 | 0 | 458 | 0 | 0 | 17617 |
| greenhouse:nearform | 128 | 0 | 458 | 0 | 0 | 2999 |
| greenhouse:remotecom | 128 | 0 | 458 | 0 | 128 | 0 |
| remote-ok | 111 | 19 | 676 | 1 | 0 | 4779 |
| workable:pearltalent | 103 | 0 | 462 | 20 | 0 | 33473 |
| workable:hunt-st | 102 | 0 | 462 | 22 | 0 | 10196 |
| workable:hello-rache | 100 | 0 | 463 | 23 | 0 | 300 |
| workable:coconutva | 98 | 0 | 463 | 26 | 0 | 3317 |
| workable:crewbloom | 94 | 0 | 462 | 30 | 0 | 7408 |
| workable:rocketams | 94 | 0 | 463 | 29 | 0 | 498 |
| workable:pineapple-staffing | 28 | 0 | 545 | 13 | 0 | 84 |
| jobicy-supporting-apac | 27 | 96 | 682 | 2 | 0 | 1080 |
| hammerjack | 5 | 39 | 218 | 0 | 0 | 306 |
| jobicy-admin-support-apac | 3 | 123 | 679 | 2 | 0 | 13 |
| ashby:amplify | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:ashby | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:camunda | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:circulareconomysystems | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:cubic3 | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:flipper | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:foundry-for-good | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:getground | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:gradient | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:luxor | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:molecule | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:payscale | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:railway | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:scalemath | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:supabase | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:the-studio | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:tremendous | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:trust-wallet | 0 | 0 | 547 | 0 | 0 | 0 |
| ashby:whippy | 0 | 0 | 546 | 0 | 0 | 0 |
| authentic-jobs | 0 | 0 | 547 | 0 | 0 | 0 |
| breezy:vaaphilippines-recruitment | 0 | 0 | 546 | 0 | 0 | 0 |
| dribbble | 0 | 0 | 547 | 0 | 0 | 0 |
| jobspresso | 0 | 0 | 547 | 0 | 0 | 0 |
| lever:applydigital | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:audinate | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:beaverprocess | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:brafton | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:brevo | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:decilegroup | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:deliverect | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:gushwork | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:jetsupport | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:lwolf | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:nibiru | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:outsourcedstaff | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:parcelvision | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:piccollage | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:repurposeglobal | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:snappr | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:tenna | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:truezerotech | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:vacancies | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:vaultoutsourcing | 0 | 0 | 546 | 0 | 0 | 0 |
| lever:willowinc | 0 | 0 | 546 | 0 | 0 | 0 |
| onlinejobs-ph | 0 | 0 | 547 | 0 | 0 | 0 |
| problogger | 0 | 0 | 547 | 0 | 0 | 0 |
| remote-co | 0 | 0 | 547 | 0 | 0 | 0 |
| workable:connectos | 0 | 0 | 546 | 0 | 0 | 0 |
| workable:global-strategic | 0 | 0 | 546 | 0 | 0 | 0 |
| workable:myoutdesk | 0 | 0 | 546 | 0 | 0 | 0 |
| workable:outsource-access | 0 | 0 | 546 | 0 | 0 | 0 |
| workable:staff-domain-inc | 0 | 0 | 546 | 0 | 0 | 0 |
| workable:superstaff | 0 | 0 | 546 | 0 | 0 | 0 |
| workable:virtualstaff365 | 0 | 0 | 546 | 0 | 0 | 0 |

## Geo & eligibility triage outcomes (last 7 days)

Breakdown of stored opportunities by Philippines eligibility verdict.

| source_id | eligible | unclear | ineligible | policy_rejected | total | qualified_rate |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 665 | 0 | 338 | 338 | 1003 | 66.3% |
| remote-ok | 22 | 2 | 161 | 163 | 185 | 11.9% |
| hammerjack | 9 | 11 | 39 | 39 | 59 | 15.3% |
| real-work-from-anywhere | 24 | 5 | 2 | 7 | 31 | 77.4% |
| greenhouse:gitlab | 2 | 0 | 21 | 21 | 23 | 8.7% |
| greenhouse:grafanalabs | 0 | 0 | 22 | 22 | 22 | 0.0% |
| workable:hunt-st | 19 | 0 | 1 | 1 | 20 | 95.0% |
| workable:pearltalent | 1 | 0 | 15 | 15 | 16 | 6.3% |
| workable:crewbloom | 3 | 0 | 9 | 9 | 12 | 25.0% |
| ashby:multiplymii | 11 | 0 | 0 | 0 | 11 | 100.0% |
| breezy:sourcefit | 8 | 0 | 3 | 3 | 11 | 72.7% |
| jobicy-supporting-apac | 4 | 0 | 5 | 5 | 9 | 44.4% |
| breezy:20four7va | 8 | 0 | 0 | 0 | 8 | 100.0% |
| workable:coconutva | 7 | 0 | 1 | 1 | 8 | 87.5% |
| workable:pineapple-staffing | 0 | 0 | 3 | 3 | 3 | 0.0% |
| workable:hello-rache | 0 | 0 | 2 | 2 | 2 | 0.0% |
| greenhouse:ghost | 0 | 0 | 1 | 1 | 1 | 0.0% |
| greenhouse:nearform | 0 | 0 | 1 | 1 | 1 | 0.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 400 | 40000 | 665 | 1.66 | 1.66 |
| remotive | 149 | 2367 | UNKNOWN | UNKNOWN | UNKNOWN |
| real-work-from-anywhere | 130 | 6500 | 24 | 0.18 | 0.37 |
| ashby:multiplymii | 128 | 5514 | 11 | 0.09 | 0.20 |
| breezy:20four7va | 128 | 14770 | 8 | 0.06 | 0.05 |
| breezy:remote-craft | 128 | 1920 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 128 | 12689 | 8 | 0.06 | 0.06 |
| breezy:time-etc | 128 | 128 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 128 | 1280 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 128 | 256 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:canonical | 128 | 40701 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:ghost | 128 | 602 | 0 | 0.00 | 0.00 |
| greenhouse:gitlab | 128 | 30548 | 2 | 0.02 | 0.01 |
| greenhouse:grafanalabs | 128 | 17617 | 0 | 0.00 | 0.00 |
| greenhouse:nearform | 128 | 2999 | 0 | 0.00 | 0.00 |
| greenhouse:remotecom | 128 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| remote-ok | 111 | 4779 | 22 | 0.20 | 0.46 |
| workable:pearltalent | 103 | 33473 | 1 | 0.01 | 0.00 |
| workable:hunt-st | 102 | 10196 | 19 | 0.19 | 0.19 |
| workable:hello-rache | 100 | 300 | 0 | 0.00 | 0.00 |
| workable:coconutva | 98 | 3317 | 7 | 0.07 | 0.21 |
| workable:crewbloom | 94 | 7408 | 3 | 0.03 | 0.04 |
| workable:rocketams | 94 | 498 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:pineapple-staffing | 28 | 84 | 0 | 0.00 | 0.00 |
| jobicy-supporting-apac | 27 | 1080 | 4 | 0.15 | 0.37 |
| hammerjack | 5 | 306 | 9 | 1.80 | 2.94 |
| jobicy-admin-support-apac | 3 | 13 | UNKNOWN | UNKNOWN | UNKNOWN |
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
