# Source economics — latest (SP-02)

- **As of:** 2026-12-04T03:30:14.429Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 2498 | 661 | 94.43 | 1770 | 59.00 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 11910 | 11910 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 2498 | 661 | 1324 | 1770 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 75.0% ⚠️ >40%; top-3 88.8% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 56.4% ⚠️ >40%; top-3 80.1% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 1410 | 1327 | 576 | we-work-remotely |
| breezy | 339 | 87 | 13 | breezy:20four7va, breezy:sourcefit, breezy:remote-craft, breezy:yokly, breezy:value-virtual-assistants, breezy:time-etc |
| workable | 253 | 139 | 29 | workable:hunt-st, workable:coconutva, workable:crewbloom, workable:pearltalent, workable:rocketams, workable:hello-rache, workable:pineapple-staffing |
| real-work-from-anywhere | 143 | 106 | 15 | real-work-from-anywhere |
| greenhouse | 131 | 5 | 2 | greenhouse:canonical, greenhouse:gitlab, greenhouse:ghost, greenhouse:grafanalabs, greenhouse:janes, greenhouse:nearform, greenhouse:remotecom, greenhouse:solarwinds, greenhouse:trainingthestreet, greenhouse:trinityparktalent |
| remote-ok | 78 | 56 | 11 | remote-ok |
| ashby | 71 | 25 | 10 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 62 | 23 | 5 | jobicy-supporting-apac, jobicy-admin-support-apac |
| remotive | 11 | 2 | 0 | remotive |
| authentic-jobs | 0 | 0 | 0 | authentic-jobs |
| dribbble | 0 | 0 | 0 | dribbble |
| himalayas | 0 | 0 | 0 | himalayas:remote-jobs |
| lever | 0 | 0 | 0 | lever:90seconds, lever:alltrails, lever:applydigital, lever:audinate, lever:beaverprocess, lever:brafton, lever:brevo, lever:decilegroup, lever:deliverect, lever:gushwork, lever:hso, lever:jetsupport, lever:levelup, lever:lwolf, lever:nibiru, lever:outsourcedstaff, lever:parcelvision, lever:piccollage, lever:repurposeglobal, lever:snappr, lever:tenna, lever:truezerotech, lever:trustarc, lever:vacancies, lever:willowinc |

## Supply by exact source_id

| source_id | platform | active | net-new 7d | net-new 30d | inactive |
| --- | --- | ---: | ---: | ---: | ---: |
| we-work-remotely | WeWorkRemotely | 1410 | 576 | 1327 | 2959 |
| breezy:20four7va | 20Four7VA | 177 | 7 | 52 | 186 |
| workable:hunt-st | Hunt St | 172 | 19 | 88 | 195 |
| real-work-from-anywhere | RealWorkFromAnywhere | 143 | 15 | 106 | 720 |
| breezy:sourcefit | Breezy/sourcefit | 129 | 6 | 31 | 216 |
| greenhouse:canonical | Canonical | 123 | 0 | 2 | 205 |
| remote-ok | RemoteOK | 78 | 11 | 56 | 1654 |
| ashby:multiplymii | Ashby/multiplymii | 71 | 10 | 25 | 41 |
| jobicy-supporting-apac | Jobicy | 56 | 5 | 21 | 193 |
| workable:coconutva | Coconut VA | 31 | 7 | 20 | 62 |
| workable:crewbloom | CrewBloom | 30 | 2 | 19 | 95 |
| workable:pearltalent | Pearl Talent | 19 | 1 | 12 | 84 |
| breezy:remote-craft | Remote Craft | 14 | 0 | 0 | 1 |
| remotive | Remotive | 11 | 0 | 2 | 107 |
| breezy:yokly | Yokly | 10 | 0 | 4 | 11 |
| breezy:value-virtual-assistants | VALUE Virtual Assistants | 9 | 0 | 0 | 2 |
| greenhouse:gitlab | GitLab | 7 | 2 | 3 | 732 |
| jobicy-admin-support-apac | Jobicy | 6 | 0 | 2 | 11 |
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
| greenhouse:nearform | Nearform | 0 | 0 | 0 | 67 |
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
| we-work-remotely | 444 | 342 | 0 | 36 | 0 | 44400 |
| remotive | 146 | 676 | 0 | 0 | 0 | 2347 |
| ashby:multiplymii | 129 | 0 | 692 | 0 | 0 | 5386 |
| breezy:20four7va | 129 | 0 | 1513 | 0 | 0 | 15099 |
| breezy:remote-craft | 129 | 0 | 692 | 0 | 0 | 1935 |
| breezy:sourcefit | 129 | 0 | 692 | 0 | 0 | 12705 |
| breezy:time-etc | 129 | 0 | 692 | 0 | 0 | 129 |
| breezy:value-virtual-assistants | 129 | 0 | 692 | 0 | 0 | 1290 |
| breezy:yokly | 129 | 0 | 692 | 0 | 0 | 273 |
| greenhouse:canonical | 129 | 0 | 692 | 0 | 0 | 41104 |
| greenhouse:ghost | 129 | 0 | 692 | 0 | 0 | 607 |
| greenhouse:gitlab | 129 | 0 | 692 | 0 | 0 | 31282 |
| greenhouse:grafanalabs | 129 | 0 | 692 | 0 | 0 | 17689 |
| greenhouse:nearform | 129 | 0 | 692 | 0 | 0 | 2980 |
| greenhouse:remotecom | 129 | 0 | 692 | 0 | 129 | 0 |
| real-work-from-anywhere | 128 | 0 | 693 | 1 | 0 | 6400 |
| workable:hello-rache | 104 | 0 | 696 | 21 | 0 | 312 |
| remote-ok | 102 | 26 | 693 | 1 | 0 | 4361 |
| workable:hunt-st | 100 | 0 | 696 | 25 | 0 | 9793 |
| workable:pearltalent | 98 | 0 | 696 | 27 | 0 | 32667 |
| workable:coconutva | 96 | 0 | 695 | 30 | 0 | 3026 |
| workable:rocketams | 96 | 0 | 696 | 29 | 0 | 541 |
| workable:crewbloom | 91 | 0 | 695 | 35 | 0 | 7284 |
| jobicy-supporting-apac | 27 | 96 | 697 | 2 | 0 | 1080 |
| jobicy-admin-support-apac | 4 | 121 | 695 | 2 | 0 | 19 |
| ashby:amplify | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:ashby | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:camunda | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:circulareconomysystems | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:cubic3 | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:flipper | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:foundry-for-good | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:getground | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:gradient | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:luxor | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:molecule | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:payscale | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:railway | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:scalemath | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:supabase | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:the-studio | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:tremendous | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:trust-wallet | 0 | 0 | 822 | 0 | 0 | 0 |
| ashby:whippy | 0 | 0 | 821 | 0 | 0 | 0 |
| authentic-jobs | 0 | 0 | 822 | 0 | 0 | 0 |
| breezy:vaaphilippines-recruitment | 0 | 0 | 821 | 0 | 0 | 0 |
| dribbble | 0 | 0 | 822 | 0 | 0 | 0 |
| jobspresso | 0 | 0 | 822 | 0 | 0 | 0 |
| lever:applydigital | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:audinate | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:beaverprocess | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:brafton | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:brevo | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:decilegroup | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:deliverect | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:gushwork | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:jetsupport | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:lwolf | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:nibiru | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:outsourcedstaff | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:parcelvision | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:piccollage | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:repurposeglobal | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:snappr | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:tenna | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:truezerotech | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:vacancies | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:vaultoutsourcing | 0 | 0 | 821 | 0 | 0 | 0 |
| lever:willowinc | 0 | 0 | 821 | 0 | 0 | 0 |
| onlinejobs-ph | 0 | 0 | 822 | 0 | 0 | 0 |
| problogger | 0 | 0 | 822 | 0 | 0 | 0 |
| remote-co | 0 | 0 | 822 | 0 | 0 | 0 |
| workable:connectos | 0 | 0 | 821 | 0 | 0 | 0 |
| workable:global-strategic | 0 | 0 | 821 | 0 | 0 | 0 |
| workable:myoutdesk | 0 | 0 | 821 | 0 | 0 | 0 |
| workable:outsource-access | 0 | 0 | 821 | 0 | 0 | 0 |
| workable:pineapple-staffing | 0 | 0 | 821 | 0 | 0 | 0 |
| workable:staff-domain-inc | 0 | 0 | 821 | 0 | 0 | 0 |
| workable:superstaff | 0 | 0 | 821 | 0 | 0 | 0 |
| workable:virtualstaff365 | 0 | 0 | 821 | 0 | 0 | 0 |

## Geo & eligibility triage outcomes (last 7 days)

Breakdown of stored opportunities by Philippines eligibility verdict.

| source_id | eligible | unclear | ineligible | policy_rejected | total | qualified_rate |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 577 | 0 | 335 | 335 | 912 | 63.3% |
| remote-ok | 11 | 0 | 170 | 170 | 181 | 6.1% |
| workable:hunt-st | 19 | 0 | 1 | 1 | 20 | 95.0% |
| greenhouse:gitlab | 2 | 0 | 17 | 17 | 19 | 10.5% |
| real-work-from-anywhere | 15 | 3 | 0 | 3 | 18 | 83.3% |
| greenhouse:grafanalabs | 0 | 0 | 17 | 17 | 17 | 0.0% |
| ashby:multiplymii | 10 | 0 | 0 | 0 | 10 | 100.0% |
| jobicy-supporting-apac | 5 | 0 | 5 | 5 | 10 | 50.0% |
| workable:crewbloom | 2 | 0 | 8 | 8 | 10 | 20.0% |
| breezy:sourcefit | 6 | 0 | 3 | 3 | 9 | 66.7% |
| breezy:20four7va | 7 | 0 | 0 | 0 | 7 | 100.0% |
| workable:coconutva | 7 | 0 | 0 | 0 | 7 | 100.0% |
| workable:pearltalent | 1 | 0 | 3 | 3 | 4 | 25.0% |
| greenhouse:ghost | 0 | 0 | 1 | 1 | 1 | 0.0% |
| greenhouse:nearform | 0 | 0 | 1 | 1 | 1 | 0.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 444 | 44400 | 577 | 1.30 | 1.30 |
| remotive | 146 | 2347 | UNKNOWN | UNKNOWN | UNKNOWN |
| ashby:multiplymii | 129 | 5386 | 10 | 0.08 | 0.19 |
| breezy:20four7va | 129 | 15099 | 7 | 0.05 | 0.05 |
| breezy:remote-craft | 129 | 1935 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 129 | 12705 | 6 | 0.05 | 0.05 |
| breezy:time-etc | 129 | 129 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 129 | 1290 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 129 | 273 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:canonical | 129 | 41104 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:ghost | 129 | 607 | 0 | 0.00 | 0.00 |
| greenhouse:gitlab | 129 | 31282 | 2 | 0.02 | 0.01 |
| greenhouse:grafanalabs | 129 | 17689 | 0 | 0.00 | 0.00 |
| greenhouse:nearform | 129 | 2980 | 0 | 0.00 | 0.00 |
| greenhouse:remotecom | 129 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| real-work-from-anywhere | 128 | 6400 | 15 | 0.12 | 0.23 |
| workable:hello-rache | 104 | 312 | UNKNOWN | UNKNOWN | UNKNOWN |
| remote-ok | 102 | 4361 | 11 | 0.11 | 0.25 |
| workable:hunt-st | 100 | 9793 | 19 | 0.19 | 0.19 |
| workable:pearltalent | 98 | 32667 | 1 | 0.01 | 0.00 |
| workable:coconutva | 96 | 3026 | 7 | 0.07 | 0.23 |
| workable:rocketams | 96 | 541 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:crewbloom | 91 | 7284 | 2 | 0.02 | 0.03 |
| jobicy-supporting-apac | 27 | 1080 | 5 | 0.19 | 0.46 |
| jobicy-admin-support-apac | 4 | 19 | UNKNOWN | UNKNOWN | UNKNOWN |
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
