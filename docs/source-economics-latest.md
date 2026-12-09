# Source economics — latest (SP-02)

- **As of:** 2026-12-09T15:21:51.647Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 2163 | 692 | 98.86 | 2155 | 71.83 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 13076 | 13076 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 2163 | 692 | 1290 | 2155 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 79.4% ⚠️ >40%; top-3 90.5% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 79.2% ⚠️ >40%; top-3 90.2% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 1713 | 1711 | 576 | we-work-remotely |
| workable | 136 | 136 | 31 | workable:hunt-st, workable:crewbloom, workable:coconutva, workable:pearltalent, workable:hello-rache, workable:pineapple-staffing, workable:rocketams |
| real-work-from-anywhere | 103 | 103 | 23 | real-work-from-anywhere |
| breezy | 85 | 79 | 15 | breezy:20four7va, breezy:sourcefit, breezy:yokly, breezy:remote-craft, breezy:time-etc, breezy:value-virtual-assistants |
| remote-ok | 66 | 66 | 31 | remote-ok |
| ashby | 28 | 28 | 11 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 25 | 25 | 3 | jobicy-supporting-apac, jobicy-admin-support-apac |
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
| we-work-remotely | WeWorkRemotely | 1713 | 576 | 1711 | 3426 |
| real-work-from-anywhere | RealWorkFromAnywhere | 103 | 23 | 103 | 792 |
| workable:hunt-st | Hunt St | 90 | 17 | 90 | 288 |
| remote-ok | RemoteOK | 66 | 31 | 66 | 1852 |
| breezy:20four7va | 20Four7VA | 48 | 8 | 46 | 321 |
| breezy:sourcefit | Breezy/sourcefit | 32 | 6 | 28 | 325 |
| ashby:multiplymii | Ashby/multiplymii | 28 | 11 | 28 | 89 |
| jobicy-supporting-apac | Jobicy | 22 | 2 | 22 | 238 |
| workable:crewbloom | CrewBloom | 18 | 5 | 18 | 112 |
| workable:coconutva | Coconut VA | 16 | 6 | 16 | 80 |
| workable:pearltalent | Pearl Talent | 12 | 3 | 12 | 107 |
| breezy:yokly | Yokly | 5 | 1 | 5 | 17 |
| greenhouse:gitlab | GitLab | 3 | 2 | 3 | 756 |
| jobicy-admin-support-apac | Jobicy | 3 | 1 | 3 | 15 |
| greenhouse:canonical | Canonical | 2 | 0 | 2 | 327 |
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
| greenhouse:grafanalabs | Grafana Labs | 0 | 0 | 0 | 501 |
| greenhouse:janes | Greenhouse/janes | 0 | 0 | 0 | 2 |
| greenhouse:nearform | Nearform | 0 | 0 | 0 | 69 |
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
| we-work-remotely | 325 | 461 | 0 | 26 | 0 | 32500 |
| remotive | 146 | 666 | 0 | 0 | 0 | 2247 |
| real-work-from-anywhere | 131 | 0 | 681 | 0 | 0 | 6550 |
| ashby:multiplymii | 127 | 0 | 145 | 0 | 0 | 5827 |
| breezy:20four7va | 127 | 0 | 323 | 0 | 0 | 14266 |
| breezy:remote-craft | 127 | 0 | 145 | 0 | 0 | 1905 |
| breezy:sourcefit | 127 | 0 | 145 | 0 | 0 | 12946 |
| breezy:time-etc | 127 | 0 | 145 | 0 | 0 | 127 |
| breezy:value-virtual-assistants | 127 | 0 | 145 | 0 | 0 | 1270 |
| breezy:yokly | 127 | 0 | 145 | 0 | 0 | 262 |
| greenhouse:canonical | 127 | 0 | 145 | 0 | 0 | 40327 |
| greenhouse:ghost | 127 | 0 | 145 | 0 | 0 | 630 |
| greenhouse:gitlab | 127 | 0 | 145 | 0 | 0 | 29589 |
| greenhouse:grafanalabs | 127 | 0 | 145 | 0 | 0 | 17264 |
| greenhouse:nearform | 127 | 0 | 145 | 0 | 0 | 2997 |
| greenhouse:remotecom | 127 | 0 | 145 | 0 | 127 | 0 |
| remote-ok | 126 | 5 | 681 | 0 | 0 | 5684 |
| workable:hunt-st | 109 | 0 | 150 | 14 | 0 | 11005 |
| workable:pearltalent | 108 | 0 | 149 | 15 | 0 | 34240 |
| workable:coconutva | 104 | 0 | 151 | 20 | 0 | 3818 |
| workable:hello-rache | 104 | 0 | 150 | 20 | 0 | 312 |
| workable:rocketams | 103 | 0 | 151 | 20 | 0 | 557 |
| workable:crewbloom | 99 | 0 | 150 | 25 | 0 | 7893 |
| workable:pineapple-staffing | 73 | 0 | 177 | 24 | 0 | 219 |
| jobicy-supporting-apac | 29 | 91 | 688 | 4 | 0 | 1160 |
| hammerjack | 11 | 91 | 537 | 0 | 0 | 690 |
| jobicy-admin-support-apac | 4 | 123 | 683 | 2 | 0 | 18 |
| ashby:amplify | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:ashby | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:camunda | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:circulareconomysystems | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:cubic3 | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:flipper | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:foundry-for-good | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:getground | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:gradient | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:luxor | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:molecule | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:payscale | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:railway | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:scalemath | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:supabase | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:the-studio | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:tremendous | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:trust-wallet | 0 | 0 | 178 | 0 | 0 | 0 |
| ashby:whippy | 0 | 0 | 178 | 0 | 0 | 0 |
| authentic-jobs | 0 | 0 | 178 | 0 | 0 | 0 |
| breezy:vaaphilippines-recruitment | 0 | 0 | 178 | 0 | 0 | 0 |
| dribbble | 0 | 0 | 178 | 0 | 0 | 0 |
| jobspresso | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:applydigital | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:audinate | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:beaverprocess | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:brafton | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:brevo | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:decilegroup | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:deliverect | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:gushwork | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:jetsupport | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:lwolf | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:nibiru | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:outsourcedstaff | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:parcelvision | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:piccollage | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:repurposeglobal | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:snappr | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:tenna | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:truezerotech | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:vacancies | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:vaultoutsourcing | 0 | 0 | 178 | 0 | 0 | 0 |
| lever:willowinc | 0 | 0 | 178 | 0 | 0 | 0 |
| onlinejobs-ph | 0 | 0 | 178 | 0 | 0 | 0 |
| problogger | 0 | 0 | 178 | 0 | 0 | 0 |
| remote-co | 0 | 0 | 178 | 0 | 0 | 0 |
| workable:connectos | 0 | 0 | 178 | 0 | 0 | 0 |
| workable:global-strategic | 0 | 0 | 178 | 0 | 0 | 0 |
| workable:myoutdesk | 0 | 0 | 178 | 0 | 0 | 0 |
| workable:outsource-access | 0 | 0 | 178 | 0 | 0 | 0 |
| workable:staff-domain-inc | 0 | 0 | 178 | 0 | 0 | 0 |
| workable:superstaff | 0 | 0 | 178 | 0 | 0 | 0 |
| workable:virtualstaff365 | 0 | 0 | 178 | 0 | 0 | 0 |

## Geo & eligibility triage outcomes (last 7 days)

Breakdown of stored opportunities by Philippines eligibility verdict.

| source_id | eligible | unclear | ineligible | policy_rejected | total | qualified_rate |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 643 | 0 | 324 | 324 | 967 | 66.5% |
| remote-ok | 31 | 4 | 216 | 220 | 251 | 12.4% |
| hammerjack | 9 | 11 | 43 | 43 | 63 | 14.3% |
| real-work-from-anywhere | 27 | 9 | 2 | 11 | 38 | 71.1% |
| greenhouse:gitlab | 2 | 0 | 27 | 27 | 29 | 6.9% |
| greenhouse:grafanalabs | 0 | 0 | 26 | 26 | 26 | 0.0% |
| workable:hunt-st | 17 | 0 | 1 | 1 | 18 | 94.4% |
| workable:pearltalent | 3 | 0 | 14 | 14 | 17 | 17.6% |
| workable:crewbloom | 5 | 0 | 10 | 10 | 15 | 33.3% |
| breezy:sourcefit | 6 | 0 | 8 | 8 | 14 | 42.9% |
| ashby:multiplymii | 11 | 0 | 0 | 0 | 11 | 100.0% |
| jobicy-supporting-apac | 2 | 0 | 9 | 9 | 11 | 18.2% |
| breezy:20four7va | 8 | 0 | 0 | 0 | 8 | 100.0% |
| workable:coconutva | 6 | 0 | 1 | 1 | 7 | 85.7% |
| greenhouse:nearform | 0 | 0 | 3 | 3 | 3 | 0.0% |
| workable:pineapple-staffing | 0 | 0 | 3 | 3 | 3 | 0.0% |
| workable:hello-rache | 0 | 0 | 2 | 2 | 2 | 0.0% |
| breezy:yokly | 1 | 0 | 0 | 0 | 1 | 100.0% |
| greenhouse:canonical | 0 | 0 | 1 | 1 | 1 | 0.0% |
| greenhouse:ghost | 0 | 0 | 1 | 1 | 1 | 0.0% |
| jobicy-admin-support-apac | 1 | 0 | 0 | 0 | 1 | 100.0% |
| workable:rocketams | 0 | 0 | 1 | 1 | 1 | 0.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 325 | 32500 | 643 | 1.98 | 1.98 |
| remotive | 146 | 2247 | UNKNOWN | UNKNOWN | UNKNOWN |
| real-work-from-anywhere | 131 | 6550 | 27 | 0.21 | 0.41 |
| ashby:multiplymii | 127 | 5827 | 11 | 0.09 | 0.19 |
| breezy:20four7va | 127 | 14266 | 8 | 0.06 | 0.06 |
| breezy:remote-craft | 127 | 1905 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 127 | 12946 | 6 | 0.05 | 0.05 |
| breezy:time-etc | 127 | 127 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 127 | 1270 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 127 | 262 | 1 | 0.01 | 0.38 |
| greenhouse:canonical | 127 | 40327 | 0 | 0.00 | 0.00 |
| greenhouse:ghost | 127 | 630 | 0 | 0.00 | 0.00 |
| greenhouse:gitlab | 127 | 29589 | 2 | 0.02 | 0.01 |
| greenhouse:grafanalabs | 127 | 17264 | 0 | 0.00 | 0.00 |
| greenhouse:nearform | 127 | 2997 | 0 | 0.00 | 0.00 |
| greenhouse:remotecom | 127 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| remote-ok | 126 | 5684 | 31 | 0.25 | 0.55 |
| workable:hunt-st | 109 | 11005 | 17 | 0.16 | 0.15 |
| workable:pearltalent | 108 | 34240 | 3 | 0.03 | 0.01 |
| workable:coconutva | 104 | 3818 | 6 | 0.06 | 0.16 |
| workable:hello-rache | 104 | 312 | 0 | 0.00 | 0.00 |
| workable:rocketams | 103 | 557 | 0 | 0.00 | 0.00 |
| workable:crewbloom | 99 | 7893 | 5 | 0.05 | 0.06 |
| workable:pineapple-staffing | 73 | 219 | 0 | 0.00 | 0.00 |
| jobicy-supporting-apac | 29 | 1160 | 2 | 0.07 | 0.17 |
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
