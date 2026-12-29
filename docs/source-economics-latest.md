# Source economics — latest (SP-02)

- **As of:** 2026-12-29T09:55:16.855Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 1271 | 55 | 7.86 | 1268 | 42.27 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 14279 | 14279 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 1271 | 55 | 158 | 1268 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 73.5% ⚠️ >40%; top-3 86.5% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 73.3% ⚠️ >40%; top-3 86.3% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 932 | 932 | 17 | we-work-remotely |
| workable | 87 | 87 | 3 | workable:hunt-st, workable:coconutva, workable:pearltalent, workable:crewbloom, workable:rocketams, workable:hello-rache, workable:pineapple-staffing |
| real-work-from-anywhere | 78 | 78 | 5 | real-work-from-anywhere |
| remote-ok | 75 | 75 | 13 | remote-ok |
| breezy | 54 | 51 | 5 | breezy:sourcefit, breezy:20four7va, breezy:yokly, breezy:remote-craft, breezy:time-etc, breezy:value-virtual-assistants |
| ashby | 22 | 22 | 1 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 17 | 17 | 10 | jobicy-supporting-apac, jobicy-admin-support-apac |
| greenhouse | 5 | 5 | 1 | greenhouse:gitlab, greenhouse:canonical, greenhouse:ghost, greenhouse:grafanalabs, greenhouse:janes, greenhouse:nearform, greenhouse:remotecom, greenhouse:solarwinds, greenhouse:trainingthestreet, greenhouse:trinityparktalent |
| remotive | 1 | 1 | 0 | remotive |
| authentic-jobs | 0 | 0 | 0 | authentic-jobs |
| dribbble | 0 | 0 | 0 | dribbble |
| hammerjack | 0 | 0 | 0 | hammerjack |
| himalayas | 0 | 0 | 0 | himalayas:remote-jobs |
| lever | 0 | 0 | 0 | lever:90seconds, lever:alltrails, lever:applydigital, lever:audinate, lever:beaverprocess, lever:brafton, lever:brevo, lever:decilegroup, lever:deliverect, lever:gushwork, lever:hso, lever:jetsupport, lever:levelup, lever:lwolf, lever:nibiru, lever:outsourcedstaff, lever:parcelvision, lever:piccollage, lever:repurposeglobal, lever:snappr, lever:tenna, lever:truezerotech, lever:trustarc, lever:vacancies, lever:willowinc |

## Supply by exact source_id

| source_id | platform | active | net-new 7d | net-new 30d | inactive |
| --- | --- | ---: | ---: | ---: | ---: |
| we-work-remotely | WeWorkRemotely | 932 | 17 | 932 | 4705 |
| real-work-from-anywhere | RealWorkFromAnywhere | 78 | 5 | 78 | 884 |
| remote-ok | RemoteOK | 75 | 13 | 75 | 2231 |
| workable:hunt-st | Hunt St | 54 | 1 | 54 | 350 |
| breezy:sourcefit | Breezy/sourcefit | 28 | 2 | 25 | 346 |
| breezy:20four7va | 20Four7VA | 25 | 3 | 25 | 356 |
| ashby:multiplymii | Ashby/multiplymii | 22 | 1 | 22 | 102 |
| jobicy-supporting-apac | Jobicy | 14 | 8 | 14 | 283 |
| workable:coconutva | Coconut VA | 13 | 0 | 13 | 87 |
| workable:pearltalent | Pearl Talent | 11 | 1 | 11 | 119 |
| workable:crewbloom | CrewBloom | 8 | 1 | 8 | 129 |
| greenhouse:gitlab | GitLab | 4 | 1 | 4 | 839 |
| jobicy-admin-support-apac | Jobicy | 3 | 2 | 3 | 17 |
| breezy:yokly | Yokly | 1 | 0 | 1 | 21 |
| greenhouse:canonical | Canonical | 1 | 0 | 1 | 330 |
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
| hammerjack | Hammerjack | 0 | 0 | 0 | 72 |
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
| we-work-remotely | 147 | 666 | 0 | 1 | 0 | 14700 |
| remotive | 144 | 670 | 0 | 0 | 0 | 1638 |
| ashby:multiplymii | 128 | 0 | 0 | 0 | 0 | 5043 |
| breezy:20four7va | 128 | 0 | 7 | 0 | 0 | 12455 |
| breezy:remote-craft | 128 | 0 | 0 | 0 | 128 | 0 |
| breezy:sourcefit | 128 | 0 | 0 | 0 | 0 | 13267 |
| breezy:time-etc | 128 | 0 | 0 | 0 | 0 | 128 |
| breezy:yokly | 128 | 0 | 0 | 0 | 128 | 0 |
| greenhouse:canonical | 128 | 0 | 0 | 0 | 0 | 40704 |
| greenhouse:ghost | 128 | 0 | 0 | 0 | 0 | 512 |
| greenhouse:gitlab | 128 | 0 | 0 | 0 | 0 | 31009 |
| greenhouse:grafanalabs | 128 | 0 | 0 | 0 | 0 | 12453 |
| greenhouse:nearform | 128 | 0 | 0 | 0 | 0 | 2559 |
| greenhouse:remotecom | 128 | 0 | 0 | 0 | 128 | 0 |
| breezy:value-virtual-assistants | 127 | 0 | 0 | 1 | 0 | 1270 |
| workable:coconutva | 95 | 0 | 6 | 30 | 0 | 2969 |
| workable:hello-rache | 92 | 0 | 6 | 32 | 0 | 276 |
| workable:hunt-st | 91 | 0 | 4 | 32 | 0 | 7981 |
| workable:crewbloom | 86 | 0 | 2 | 39 | 0 | 9488 |
| workable:pearltalent | 86 | 0 | 4 | 37 | 0 | 21936 |
| workable:pineapple-staffing | 85 | 0 | 7 | 38 | 0 | 255 |
| workable:rocketams | 83 | 0 | 6 | 40 | 0 | 415 |
| remote-ok | 72 | 55 | 686 | 1 | 0 | 3318 |
| jobicy-supporting-apac | 28 | 99 | 687 | 0 | 0 | 1120 |
| real-work-from-anywhere | 9 | 119 | 686 | 0 | 0 | 450 |
| jobicy-admin-support-apac | 3 | 123 | 688 | 0 | 0 | 12 |
| hammerjack | 2 | 126 | 686 | 0 | 0 | 129 |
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
| we-work-remotely | 19 | 0 | 105 | 105 | 124 | 15.3% |
| remote-ok | 13 | 2 | 96 | 98 | 111 | 11.7% |
| jobicy-supporting-apac | 8 | 0 | 19 | 19 | 27 | 29.6% |
| greenhouse:gitlab | 1 | 0 | 24 | 24 | 25 | 4.0% |
| real-work-from-anywhere | 5 | 1 | 1 | 2 | 7 | 71.4% |
| breezy:20four7va | 3 | 0 | 0 | 0 | 3 | 100.0% |
| breezy:sourcefit | 2 | 0 | 0 | 0 | 2 | 100.0% |
| jobicy-admin-support-apac | 2 | 0 | 0 | 0 | 2 | 100.0% |
| workable:crewbloom | 1 | 0 | 1 | 1 | 2 | 50.0% |
| workable:pearltalent | 1 | 0 | 1 | 1 | 2 | 50.0% |
| ashby:multiplymii | 1 | 0 | 0 | 0 | 1 | 100.0% |
| greenhouse:nearform | 0 | 0 | 1 | 1 | 1 | 0.0% |
| hammerjack | 1 | 0 | 0 | 0 | 1 | 100.0% |
| workable:hunt-st | 1 | 0 | 0 | 0 | 1 | 100.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 147 | 14700 | 19 | 0.13 | 0.13 |
| remotive | 144 | 1638 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:multiplymii | 128 | 5043 | 1 | 0.01 | 0.02 |
| breezy:20four7va | 128 | 12455 | 3 | 0.02 | 0.02 |
| breezy:remote-craft | 128 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 128 | 13267 | 2 | 0.02 | 0.02 |
| breezy:time-etc | 128 | 128 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 128 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:canonical | 128 | 40704 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:ghost | 128 | 512 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:gitlab | 128 | 31009 | 1 | 0.01 | 0.00 |
| greenhouse:grafanalabs | 128 | 12453 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:nearform | 128 | 2559 | 0 | 0.00 | 0.00 |
| greenhouse:remotecom | 128 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 127 | 1270 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:coconutva | 95 | 2969 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:hello-rache | 92 | 276 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:hunt-st | 91 | 7981 | 1 | 0.01 | 0.01 |
| workable:crewbloom | 86 | 9488 | 1 | 0.01 | 0.01 |
| workable:pearltalent | 86 | 21936 | 1 | 0.01 | 0.00 |
| workable:pineapple-staffing | 85 | 255 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:rocketams | 83 | 415 | UNKNOWN | UNKNOWN | UNKNOWN |
| remote-ok | 72 | 3318 | 13 | 0.18 | 0.39 |
| jobicy-supporting-apac | 28 | 1120 | 8 | 0.29 | 0.71 |
| real-work-from-anywhere | 9 | 450 | 5 | 0.56 | 1.11 |
| jobicy-admin-support-apac | 3 | 12 | 2 | 0.67 | 16.67 |
| hammerjack | 2 | 129 | 1 | 0.50 | 0.78 |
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
