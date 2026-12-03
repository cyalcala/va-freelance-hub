# Source economics — latest (SP-02)

- **As of:** 2026-12-03T00:58:15.431Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 2423 | 627 | 89.57 | 1679 | 55.97 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 11699 | 11699 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 2423 | 627 | 1327 | 1679 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 74.0% ⚠️ >40%; top-3 88.1% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 54.9% ⚠️ >40%; top-3 79.5% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 1330 | 1243 | 553 | we-work-remotely |
| breezy | 347 | 93 | 11 | breezy:20four7va, breezy:sourcefit, breezy:remote-craft, breezy:yokly, breezy:value-virtual-assistants, breezy:time-etc |
| workable | 249 | 134 | 25 | workable:hunt-st, workable:coconutva, workable:crewbloom, workable:pearltalent, workable:rocketams, workable:hello-rache, workable:pineapple-staffing |
| real-work-from-anywhere | 143 | 102 | 15 | real-work-from-anywhere |
| greenhouse | 133 | 5 | 3 | greenhouse:canonical, greenhouse:gitlab, greenhouse:ghost, greenhouse:grafanalabs, greenhouse:janes, greenhouse:nearform, greenhouse:remotecom, greenhouse:solarwinds, greenhouse:trainingthestreet, greenhouse:trinityparktalent |
| remote-ok | 79 | 55 | 8 | remote-ok |
| ashby | 68 | 21 | 5 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 62 | 24 | 7 | jobicy-supporting-apac, jobicy-admin-support-apac |
| remotive | 12 | 2 | 0 | remotive |
| authentic-jobs | 0 | 0 | 0 | authentic-jobs |
| dribbble | 0 | 0 | 0 | dribbble |
| himalayas | 0 | 0 | 0 | himalayas:remote-jobs |
| lever | 0 | 0 | 0 | lever:90seconds, lever:alltrails, lever:applydigital, lever:audinate, lever:beaverprocess, lever:brafton, lever:brevo, lever:decilegroup, lever:deliverect, lever:gushwork, lever:hso, lever:jetsupport, lever:levelup, lever:lwolf, lever:nibiru, lever:outsourcedstaff, lever:parcelvision, lever:piccollage, lever:repurposeglobal, lever:snappr, lever:tenna, lever:truezerotech, lever:trustarc, lever:vacancies, lever:willowinc |

## Supply by exact source_id

| source_id | platform | active | net-new 7d | net-new 30d | inactive |
| --- | --- | ---: | ---: | ---: | ---: |
| we-work-remotely | WeWorkRemotely | 1330 | 553 | 1243 | 2907 |
| breezy:20four7va | 20Four7VA | 182 | 5 | 55 | 179 |
| workable:hunt-st | Hunt St | 170 | 17 | 85 | 190 |
| real-work-from-anywhere | RealWorkFromAnywhere | 143 | 15 | 102 | 714 |
| breezy:sourcefit | Breezy/sourcefit | 132 | 6 | 34 | 211 |
| greenhouse:canonical | Canonical | 123 | 1 | 2 | 205 |
| remote-ok | RemoteOK | 79 | 8 | 55 | 1606 |
| ashby:multiplymii | Ashby/multiplymii | 68 | 5 | 21 | 39 |
| jobicy-supporting-apac | Jobicy | 56 | 6 | 22 | 193 |
| workable:coconutva | Coconut VA | 30 | 5 | 18 | 61 |
| workable:crewbloom | CrewBloom | 29 | 1 | 19 | 95 |
| workable:pearltalent | Pearl Talent | 19 | 2 | 12 | 83 |
| breezy:remote-craft | Remote Craft | 14 | 0 | 0 | 1 |
| remotive | Remotive | 12 | 0 | 2 | 106 |
| breezy:yokly | Yokly | 10 | 0 | 4 | 11 |
| breezy:value-virtual-assistants | VALUE Virtual Assistants | 9 | 0 | 0 | 2 |
| greenhouse:gitlab | GitLab | 9 | 2 | 3 | 725 |
| jobicy-admin-support-apac | Jobicy | 6 | 1 | 2 | 11 |
| greenhouse:ghost | Ghost | 1 | 0 | 0 | 12 |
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
| greenhouse:grafanalabs | Grafana Labs | 0 | 0 | 0 | 486 |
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
| we-work-remotely | 439 | 336 | 0 | 32 | 0 | 43900 |
| remotive | 144 | 663 | 0 | 0 | 0 | 2336 |
| ashby:multiplymii | 126 | 0 | 680 | 0 | 0 | 5211 |
| breezy:20four7va | 126 | 0 | 1486 | 0 | 0 | 14876 |
| breezy:remote-craft | 126 | 0 | 680 | 0 | 0 | 1890 |
| breezy:sourcefit | 126 | 0 | 680 | 0 | 0 | 12394 |
| breezy:time-etc | 126 | 0 | 680 | 0 | 0 | 126 |
| breezy:value-virtual-assistants | 126 | 0 | 680 | 0 | 0 | 1260 |
| breezy:yokly | 126 | 0 | 680 | 0 | 0 | 286 |
| greenhouse:canonical | 126 | 0 | 680 | 0 | 0 | 40157 |
| greenhouse:ghost | 126 | 0 | 680 | 0 | 0 | 592 |
| greenhouse:gitlab | 126 | 0 | 680 | 0 | 0 | 30607 |
| greenhouse:grafanalabs | 126 | 0 | 680 | 0 | 0 | 17095 |
| greenhouse:nearform | 126 | 0 | 680 | 0 | 0 | 2898 |
| greenhouse:remotecom | 126 | 0 | 680 | 0 | 126 | 0 |
| real-work-from-anywhere | 125 | 0 | 681 | 1 | 0 | 6250 |
| workable:hello-rache | 103 | 0 | 683 | 20 | 0 | 309 |
| remote-ok | 99 | 26 | 681 | 1 | 0 | 4213 |
| workable:hunt-st | 99 | 0 | 683 | 24 | 0 | 9589 |
| workable:coconutva | 98 | 0 | 683 | 25 | 0 | 3015 |
| workable:pearltalent | 98 | 0 | 683 | 25 | 0 | 32861 |
| workable:rocketams | 96 | 0 | 683 | 27 | 0 | 560 |
| workable:crewbloom | 93 | 0 | 683 | 30 | 0 | 7532 |
| jobicy-supporting-apac | 26 | 98 | 683 | 0 | 0 | 1040 |
| jobicy-admin-support-apac | 3 | 120 | 683 | 1 | 0 | 16 |
| ashby:amplify | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:ashby | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:camunda | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:circulareconomysystems | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:cubic3 | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:flipper | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:foundry-for-good | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:getground | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:gradient | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:luxor | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:molecule | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:payscale | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:railway | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:scalemath | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:supabase | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:the-studio | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:tremendous | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:trust-wallet | 0 | 0 | 807 | 0 | 0 | 0 |
| ashby:whippy | 0 | 0 | 806 | 0 | 0 | 0 |
| authentic-jobs | 0 | 0 | 807 | 0 | 0 | 0 |
| breezy:vaaphilippines-recruitment | 0 | 0 | 806 | 0 | 0 | 0 |
| dribbble | 0 | 0 | 807 | 0 | 0 | 0 |
| jobspresso | 0 | 0 | 807 | 0 | 0 | 0 |
| lever:applydigital | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:audinate | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:beaverprocess | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:brafton | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:brevo | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:decilegroup | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:deliverect | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:gushwork | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:jetsupport | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:lwolf | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:nibiru | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:outsourcedstaff | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:parcelvision | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:piccollage | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:repurposeglobal | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:snappr | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:tenna | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:truezerotech | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:vacancies | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:vaultoutsourcing | 0 | 0 | 806 | 0 | 0 | 0 |
| lever:willowinc | 0 | 0 | 806 | 0 | 0 | 0 |
| onlinejobs-ph | 0 | 0 | 807 | 0 | 0 | 0 |
| problogger | 0 | 0 | 807 | 0 | 0 | 0 |
| remote-co | 0 | 0 | 807 | 0 | 0 | 0 |
| workable:connectos | 0 | 0 | 806 | 0 | 0 | 0 |
| workable:global-strategic | 0 | 0 | 806 | 0 | 0 | 0 |
| workable:myoutdesk | 0 | 0 | 806 | 0 | 0 | 0 |
| workable:outsource-access | 0 | 0 | 806 | 0 | 0 | 0 |
| workable:pineapple-staffing | 0 | 0 | 806 | 0 | 0 | 0 |
| workable:staff-domain-inc | 0 | 0 | 806 | 0 | 0 | 0 |
| workable:superstaff | 0 | 0 | 806 | 0 | 0 | 0 |
| workable:virtualstaff365 | 0 | 0 | 806 | 0 | 0 | 0 |

## Geo & eligibility triage outcomes (last 7 days)

Breakdown of stored opportunities by Philippines eligibility verdict.

| source_id | eligible | unclear | ineligible | policy_rejected | total | qualified_rate |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 554 | 0 | 346 | 346 | 900 | 61.6% |
| remote-ok | 8 | 0 | 168 | 168 | 176 | 4.5% |
| greenhouse:grafanalabs | 0 | 0 | 17 | 17 | 17 | 0.0% |
| workable:hunt-st | 17 | 0 | 0 | 0 | 17 | 100.0% |
| real-work-from-anywhere | 15 | 1 | 0 | 1 | 16 | 93.8% |
| greenhouse:gitlab | 2 | 0 | 13 | 13 | 15 | 13.3% |
| jobicy-supporting-apac | 6 | 0 | 7 | 7 | 13 | 46.2% |
| workable:crewbloom | 1 | 0 | 8 | 8 | 9 | 11.1% |
| breezy:sourcefit | 6 | 0 | 2 | 2 | 8 | 75.0% |
| ashby:multiplymii | 5 | 0 | 0 | 0 | 5 | 100.0% |
| breezy:20four7va | 5 | 0 | 0 | 0 | 5 | 100.0% |
| workable:coconutva | 5 | 0 | 0 | 0 | 5 | 100.0% |
| workable:pearltalent | 2 | 0 | 2 | 2 | 4 | 50.0% |
| greenhouse:canonical | 1 | 0 | 0 | 0 | 1 | 100.0% |
| greenhouse:ghost | 0 | 0 | 1 | 1 | 1 | 0.0% |
| jobicy-admin-support-apac | 1 | 0 | 0 | 0 | 1 | 100.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 439 | 43900 | 554 | 1.26 | 1.26 |
| remotive | 144 | 2336 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:multiplymii | 126 | 5211 | 5 | 0.04 | 0.10 |
| breezy:20four7va | 126 | 14876 | 5 | 0.04 | 0.03 |
| breezy:remote-craft | 126 | 1890 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 126 | 12394 | 6 | 0.05 | 0.05 |
| breezy:time-etc | 126 | 126 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 126 | 1260 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 126 | 286 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:canonical | 126 | 40157 | 1 | 0.01 | 0.00 |
| greenhouse:ghost | 126 | 592 | 0 | 0.00 | 0.00 |
| greenhouse:gitlab | 126 | 30607 | 2 | 0.02 | 0.01 |
| greenhouse:grafanalabs | 126 | 17095 | 0 | 0.00 | 0.00 |
| greenhouse:nearform | 126 | 2898 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:remotecom | 126 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| real-work-from-anywhere | 125 | 6250 | 15 | 0.12 | 0.24 |
| workable:hello-rache | 103 | 309 | UNKNOWN | UNKNOWN | UNKNOWN |
| remote-ok | 99 | 4213 | 8 | 0.08 | 0.19 |
| workable:hunt-st | 99 | 9589 | 17 | 0.17 | 0.18 |
| workable:coconutva | 98 | 3015 | 5 | 0.05 | 0.17 |
| workable:pearltalent | 98 | 32861 | 2 | 0.02 | 0.01 |
| workable:rocketams | 96 | 560 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:crewbloom | 93 | 7532 | 1 | 0.01 | 0.01 |
| jobicy-supporting-apac | 26 | 1040 | 6 | 0.23 | 0.58 |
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
