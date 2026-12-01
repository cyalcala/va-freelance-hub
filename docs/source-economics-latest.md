# Source economics — latest (SP-02)

- **As of:** 2026-12-01T19:49:01.286Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 2311 | 581 | 83.00 | 1565 | 52.17 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 11443 | 11443 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 2311 | 581 | 1215 | 1565 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 73.4% ⚠️ >40%; top-3 87.7% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 53.7% ⚠️ >40%; top-3 79.0% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 1240 | 1148 | 521 | we-work-remotely |
| breezy | 345 | 94 | 13 | breezy:20four7va, breezy:sourcefit, breezy:remote-craft, breezy:yokly, breezy:value-virtual-assistants, breezy:time-etc |
| workable | 241 | 122 | 18 | workable:hunt-st, workable:crewbloom, workable:coconutva, workable:pearltalent, workable:rocketams, workable:hello-rache, workable:pineapple-staffing |
| real-work-from-anywhere | 140 | 103 | 15 | real-work-from-anywhere |
| greenhouse | 131 | 3 | 1 | greenhouse:canonical, greenhouse:gitlab, greenhouse:ghost, greenhouse:grafanalabs, greenhouse:janes, greenhouse:nearform, greenhouse:remotecom, greenhouse:solarwinds, greenhouse:trainingthestreet, greenhouse:trinityparktalent |
| remote-ok | 74 | 51 | 6 | remote-ok |
| ashby | 65 | 18 | 1 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 63 | 24 | 6 | jobicy-supporting-apac, jobicy-admin-support-apac |
| remotive | 12 | 2 | 0 | remotive |
| authentic-jobs | 0 | 0 | 0 | authentic-jobs |
| dribbble | 0 | 0 | 0 | dribbble |
| himalayas | 0 | 0 | 0 | himalayas:remote-jobs |
| lever | 0 | 0 | 0 | lever:90seconds, lever:alltrails, lever:applydigital, lever:audinate, lever:beaverprocess, lever:brafton, lever:brevo, lever:decilegroup, lever:deliverect, lever:gushwork, lever:hso, lever:jetsupport, lever:levelup, lever:lwolf, lever:nibiru, lever:outsourcedstaff, lever:parcelvision, lever:piccollage, lever:repurposeglobal, lever:snappr, lever:tenna, lever:truezerotech, lever:trustarc, lever:vacancies, lever:willowinc |

## Supply by exact source_id

| source_id | platform | active | net-new 7d | net-new 30d | inactive |
| --- | --- | ---: | ---: | ---: | ---: |
| we-work-remotely | WeWorkRemotely | 1240 | 521 | 1148 | 2823 |
| breezy:20four7va | 20Four7VA | 183 | 9 | 59 | 178 |
| workable:hunt-st | Hunt St | 166 | 12 | 78 | 187 |
| real-work-from-anywhere | RealWorkFromAnywhere | 140 | 15 | 103 | 714 |
| breezy:sourcefit | Breezy/sourcefit | 129 | 3 | 31 | 210 |
| greenhouse:canonical | Canonical | 123 | 1 | 2 | 205 |
| remote-ok | RemoteOK | 74 | 6 | 51 | 1584 |
| ashby:multiplymii | Ashby/multiplymii | 65 | 1 | 18 | 38 |
| jobicy-supporting-apac | Jobicy | 57 | 5 | 22 | 191 |
| workable:crewbloom | CrewBloom | 28 | 1 | 18 | 87 |
| workable:coconutva | Coconut VA | 27 | 1 | 14 | 60 |
| workable:pearltalent | Pearl Talent | 19 | 4 | 12 | 82 |
| breezy:remote-craft | Remote Craft | 14 | 0 | 0 | 1 |
| remotive | Remotive | 12 | 0 | 2 | 106 |
| breezy:yokly | Yokly | 10 | 1 | 4 | 11 |
| breezy:value-virtual-assistants | VALUE Virtual Assistants | 9 | 0 | 0 | 2 |
| greenhouse:gitlab | GitLab | 7 | 0 | 1 | 722 |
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
| greenhouse:grafanalabs | Grafana Labs | 0 | 0 | 0 | 470 |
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
| we-work-remotely | 390 | 375 | 0 | 34 | 0 | 39000 |
| remotive | 141 | 658 | 0 | 0 | 0 | 2295 |
| ashby:multiplymii | 125 | 0 | 674 | 0 | 0 | 5189 |
| breezy:20four7va | 125 | 0 | 1473 | 0 | 0 | 14839 |
| breezy:remote-craft | 125 | 0 | 674 | 0 | 0 | 1875 |
| breezy:sourcefit | 125 | 0 | 674 | 0 | 0 | 12350 |
| breezy:time-etc | 125 | 0 | 674 | 0 | 0 | 125 |
| breezy:value-virtual-assistants | 125 | 0 | 674 | 0 | 0 | 1250 |
| breezy:yokly | 125 | 0 | 674 | 0 | 0 | 393 |
| greenhouse:canonical | 125 | 0 | 674 | 0 | 0 | 39829 |
| greenhouse:ghost | 125 | 0 | 674 | 0 | 0 | 606 |
| greenhouse:gitlab | 125 | 0 | 674 | 0 | 0 | 30483 |
| greenhouse:grafanalabs | 125 | 0 | 674 | 0 | 0 | 17037 |
| greenhouse:nearform | 125 | 0 | 674 | 0 | 0 | 2875 |
| greenhouse:remotecom | 125 | 0 | 674 | 0 | 125 | 0 |
| real-work-from-anywhere | 125 | 0 | 674 | 0 | 0 | 6250 |
| workable:hello-rache | 95 | 0 | 677 | 27 | 0 | 285 |
| workable:coconutva | 93 | 0 | 677 | 29 | 0 | 2841 |
| workable:hunt-st | 93 | 0 | 677 | 29 | 0 | 9028 |
| workable:rocketams | 92 | 0 | 677 | 30 | 0 | 573 |
| remote-ok | 91 | 33 | 674 | 1 | 0 | 3931 |
| workable:pearltalent | 91 | 0 | 677 | 31 | 0 | 30631 |
| workable:crewbloom | 89 | 0 | 677 | 33 | 0 | 7336 |
| jobicy-supporting-apac | 26 | 96 | 676 | 1 | 0 | 1040 |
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
| we-work-remotely | 521 | 0 | 312 | 312 | 833 | 62.5% |
| remote-ok | 6 | 0 | 164 | 164 | 170 | 3.5% |
| real-work-from-anywhere | 15 | 1 | 0 | 1 | 16 | 93.8% |
| jobicy-supporting-apac | 5 | 0 | 7 | 7 | 12 | 41.7% |
| workable:hunt-st | 12 | 0 | 0 | 0 | 12 | 100.0% |
| greenhouse:gitlab | 0 | 0 | 11 | 11 | 11 | 0.0% |
| breezy:20four7va | 9 | 0 | 0 | 0 | 9 | 100.0% |
| workable:pearltalent | 4 | 0 | 3 | 3 | 7 | 57.1% |
| breezy:sourcefit | 3 | 0 | 3 | 3 | 6 | 50.0% |
| greenhouse:canonical | 1 | 0 | 1 | 1 | 2 | 50.0% |
| greenhouse:grafanalabs | 0 | 0 | 2 | 2 | 2 | 0.0% |
| ashby:multiplymii | 1 | 0 | 0 | 0 | 1 | 100.0% |
| breezy:yokly | 1 | 0 | 0 | 0 | 1 | 100.0% |
| jobicy-admin-support-apac | 1 | 0 | 0 | 0 | 1 | 100.0% |
| remotive | 0 | 0 | 1 | 1 | 1 | 0.0% |
| workable:coconutva | 1 | 0 | 0 | 0 | 1 | 100.0% |
| workable:crewbloom | 1 | 0 | 0 | 0 | 1 | 100.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 390 | 39000 | 521 | 1.34 | 1.34 |
| remotive | 141 | 2295 | 0 | 0.00 | 0.00 |
| ashby:multiplymii | 125 | 5189 | 1 | 0.01 | 0.02 |
| breezy:20four7va | 125 | 14839 | 9 | 0.07 | 0.06 |
| breezy:remote-craft | 125 | 1875 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 125 | 12350 | 3 | 0.02 | 0.02 |
| breezy:time-etc | 125 | 125 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 125 | 1250 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 125 | 393 | 1 | 0.01 | 0.25 |
| greenhouse:canonical | 125 | 39829 | 1 | 0.01 | 0.00 |
| greenhouse:ghost | 125 | 606 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:gitlab | 125 | 30483 | 0 | 0.00 | 0.00 |
| greenhouse:grafanalabs | 125 | 17037 | 0 | 0.00 | 0.00 |
| greenhouse:nearform | 125 | 2875 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:remotecom | 125 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| real-work-from-anywhere | 125 | 6250 | 15 | 0.12 | 0.24 |
| workable:hello-rache | 95 | 285 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:coconutva | 93 | 2841 | 1 | 0.01 | 0.04 |
| workable:hunt-st | 93 | 9028 | 12 | 0.13 | 0.13 |
| workable:rocketams | 92 | 573 | UNKNOWN | UNKNOWN | UNKNOWN |
| remote-ok | 91 | 3931 | 6 | 0.07 | 0.15 |
| workable:pearltalent | 91 | 30631 | 4 | 0.04 | 0.01 |
| workable:crewbloom | 89 | 7336 | 1 | 0.01 | 0.01 |
| jobicy-supporting-apac | 26 | 1040 | 5 | 0.19 | 0.48 |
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
