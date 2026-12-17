# Source economics — latest (SP-02)

- **As of:** 2026-12-17T08:46:44.887Z
- **Windows:** 7d/14d/30d net-new by `scraped_at`
- **Reconciliation:** OK (every partition delta is zero)
- Read-only report; regenerate with `scripts/diagnostics/source-economics.ts`.

## Qualified supply (strict eligibility; first-stored proxy)

Excludes unclear/ineligible rows. Historical publication and later deactivation are not fully reconstructed.

| qualified active | qualified new 7d | per day (7d) | qualified new 30d | per day (30d) |
| ---: | ---: | ---: | ---: | ---: |
| 2172 | 166 | 23.71 | 2169 | 72.30 |

## Identity coverage (SP-01)

| total | with source_id | null source_id | coverage | active null-id |
| ---: | ---: | ---: | ---: | ---: |
| 13670 | 13670 | 0 | 100.0% | 0 |

## Net-new accepted supply

| active | net-new 7d | net-new 14d | net-new 30d |
| ---: | ---: | ---: | ---: |
| 2172 | 166 | 792 | 2169 |

## Provider-family concentration (ADR-006 §7)

- **Net-new 30d:** top family `we-work-remotely` 81.0% ⚠️ >40%; top-3 90.8% ⚠️ >70%.
- **Active:** top family `we-work-remotely` 80.8% ⚠️ >40%; top-3 90.7% ⚠️ >70%.
- `(unknown)` legacy rows are excluded from these shares.

| provider family | active | net-new 30d | net-new 7d | source ids |
| --- | ---: | ---: | ---: | --- |
| we-work-remotely | 1756 | 1756 | 85 | we-work-remotely |
| workable | 123 | 123 | 25 | workable:hunt-st, workable:coconutva, workable:pearltalent, workable:crewbloom, workable:rocketams, workable:hello-rache, workable:pineapple-staffing |
| real-work-from-anywhere | 91 | 91 | 20 | real-work-from-anywhere |
| breezy | 82 | 79 | 18 | breezy:20four7va, breezy:sourcefit, breezy:yokly, breezy:remote-craft, breezy:time-etc, breezy:value-virtual-assistants |
| remote-ok | 78 | 78 | 16 | remote-ok |
| ashby | 20 | 20 | 1 | ashby:multiplymii, ashby:amplify, ashby:ashby, ashby:camunda, ashby:circulareconomysystems, ashby:cubic3, ashby:finch, ashby:flipper, ashby:flutterflow, ashby:foundry-for-good, ashby:getground, ashby:gradient, ashby:homera-health, ashby:luxor, ashby:molecule, ashby:payscale, ashby:railway, ashby:scalemath, ashby:supabase, ashby:the-studio, ashby:tremendous, ashby:trust-wallet, ashby:whippy |
| jobicy | 18 | 18 | 1 | jobicy-supporting-apac, jobicy-admin-support-apac |
| greenhouse | 4 | 4 | 0 | greenhouse:gitlab, greenhouse:canonical, greenhouse:ghost, greenhouse:grafanalabs, greenhouse:janes, greenhouse:nearform, greenhouse:remotecom, greenhouse:solarwinds, greenhouse:trainingthestreet, greenhouse:trinityparktalent |
| authentic-jobs | 0 | 0 | 0 | authentic-jobs |
| dribbble | 0 | 0 | 0 | dribbble |
| hammerjack | 0 | 0 | 0 | hammerjack |
| himalayas | 0 | 0 | 0 | himalayas:remote-jobs |
| lever | 0 | 0 | 0 | lever:90seconds, lever:alltrails, lever:applydigital, lever:audinate, lever:beaverprocess, lever:brafton, lever:brevo, lever:decilegroup, lever:deliverect, lever:gushwork, lever:hso, lever:jetsupport, lever:levelup, lever:lwolf, lever:nibiru, lever:outsourcedstaff, lever:parcelvision, lever:piccollage, lever:repurposeglobal, lever:snappr, lever:tenna, lever:truezerotech, lever:trustarc, lever:vacancies, lever:willowinc |
| remotive | 0 | 0 | 0 | remotive |

## Supply by exact source_id

| source_id | platform | active | net-new 7d | net-new 30d | inactive |
| --- | --- | ---: | ---: | ---: | ---: |
| we-work-remotely | WeWorkRemotely | 1756 | 85 | 1756 | 3653 |
| real-work-from-anywhere | RealWorkFromAnywhere | 91 | 20 | 91 | 839 |
| workable:hunt-st | Hunt St | 79 | 14 | 79 | 320 |
| remote-ok | RemoteOK | 78 | 16 | 78 | 2000 |
| breezy:20four7va | 20Four7VA | 39 | 7 | 39 | 338 |
| breezy:sourcefit | Breezy/sourcefit | 38 | 11 | 35 | 332 |
| ashby:multiplymii | Ashby/multiplymii | 20 | 1 | 20 | 99 |
| workable:coconutva | Coconut VA | 17 | 4 | 17 | 83 |
| jobicy-supporting-apac | Jobicy | 16 | 1 | 16 | 252 |
| workable:pearltalent | Pearl Talent | 14 | 4 | 14 | 111 |
| workable:crewbloom | CrewBloom | 12 | 2 | 12 | 122 |
| breezy:yokly | Yokly | 5 | 0 | 5 | 17 |
| greenhouse:gitlab | GitLab | 3 | 0 | 3 | 790 |
| jobicy-admin-support-apac | Jobicy | 2 | 0 | 2 | 16 |
| greenhouse:canonical | Canonical | 1 | 0 | 1 | 329 |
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
| greenhouse:grafanalabs | Grafana Labs | 0 | 0 | 0 | 520 |
| greenhouse:janes | Greenhouse/janes | 0 | 0 | 0 | 2 |
| greenhouse:nearform | Nearform | 0 | 0 | 0 | 70 |
| greenhouse:remotecom | Remote.com | 0 | 0 | 0 | 622 |
| greenhouse:solarwinds | Greenhouse/solarwinds | 0 | 0 | 0 | 16 |
| greenhouse:trainingthestreet | Greenhouse/trainingthestreet | 0 | 0 | 0 | 1 |
| greenhouse:trinityparktalent | Greenhouse/trinityparktalent | 0 | 0 | 0 | 1 |
| hammerjack | Hammerjack | 0 | 0 | 0 | 69 |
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
| remotive | Remotive | 0 | 0 | 0 | 119 |
| workable:hello-rache | Hello Rache | 0 | 0 | 0 | 6 |
| workable:pineapple-staffing | Pineapple Staffing | 0 | 0 | 0 | 6 |

## Fetch outcomes (last 7 days)

Separates real (changed) fetches from unchanged 304 polls, intentional skips, failures, and true zero-yield. `items` counts only changed fetches, so carried-forward unchanged counts never read as new supply.

| source_id | real fetches | unchanged | skips | failures | zero-yield | items |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 143 | 664 | 0 | 0 | 0 | 14300 |
| remotive | 140 | 667 | 0 | 0 | 0 | 1761 |
| ashby:multiplymii | 126 | 0 | 0 | 0 | 0 | 5787 |
| breezy:20four7va | 126 | 0 | 7 | 0 | 0 | 13635 |
| breezy:remote-craft | 126 | 0 | 0 | 0 | 0 | 1890 |
| breezy:sourcefit | 126 | 0 | 0 | 0 | 0 | 13287 |
| breezy:time-etc | 126 | 0 | 0 | 0 | 0 | 126 |
| breezy:value-virtual-assistants | 126 | 0 | 0 | 0 | 0 | 1260 |
| breezy:yokly | 126 | 0 | 0 | 0 | 9 | 936 |
| greenhouse:canonical | 126 | 0 | 0 | 0 | 0 | 40171 |
| greenhouse:ghost | 126 | 0 | 0 | 0 | 0 | 504 |
| greenhouse:gitlab | 126 | 0 | 0 | 0 | 0 | 29171 |
| greenhouse:grafanalabs | 126 | 0 | 0 | 0 | 0 | 15170 |
| greenhouse:nearform | 126 | 0 | 0 | 0 | 0 | 2934 |
| greenhouse:remotecom | 126 | 0 | 0 | 0 | 126 | 0 |
| workable:rocketams | 101 | 0 | 6 | 21 | 0 | 607 |
| remote-ok | 99 | 24 | 681 | 3 | 0 | 4302 |
| workable:crewbloom | 98 | 0 | 2 | 26 | 0 | 7897 |
| workable:hello-rache | 97 | 0 | 6 | 27 | 0 | 291 |
| real-work-from-anywhere | 95 | 31 | 681 | 0 | 0 | 4750 |
| workable:coconutva | 94 | 0 | 6 | 30 | 0 | 3471 |
| workable:pearltalent | 91 | 0 | 5 | 32 | 0 | 27360 |
| workable:hunt-st | 90 | 0 | 6 | 33 | 0 | 8938 |
| workable:pineapple-staffing | 89 | 0 | 4 | 33 | 0 | 267 |
| jobicy-supporting-apac | 29 | 96 | 682 | 0 | 0 | 1160 |
| hammerjack | 12 | 114 | 681 | 0 | 0 | 766 |
| jobicy-admin-support-apac | 2 | 123 | 682 | 0 | 0 | 8 |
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
| we-work-remotely | 89 | 0 | 108 | 108 | 197 | 45.2% |
| remote-ok | 16 | 2 | 118 | 120 | 136 | 11.8% |
| greenhouse:gitlab | 0 | 2 | 27 | 29 | 29 | 0.0% |
| real-work-from-anywhere | 20 | 4 | 3 | 7 | 27 | 74.1% |
| greenhouse:grafanalabs | 0 | 0 | 19 | 19 | 19 | 0.0% |
| workable:hunt-st | 14 | 0 | 1 | 1 | 15 | 93.3% |
| breezy:sourcefit | 11 | 0 | 2 | 2 | 13 | 84.6% |
| jobicy-supporting-apac | 1 | 0 | 7 | 7 | 8 | 12.5% |
| breezy:20four7va | 7 | 0 | 0 | 0 | 7 | 100.0% |
| hammerjack | 0 | 0 | 6 | 6 | 6 | 0.0% |
| workable:pearltalent | 4 | 0 | 2 | 2 | 6 | 66.7% |
| workable:coconutva | 4 | 0 | 0 | 0 | 4 | 100.0% |
| workable:crewbloom | 2 | 0 | 1 | 1 | 3 | 66.7% |
| ashby:multiplymii | 1 | 0 | 0 | 0 | 1 | 100.0% |
| greenhouse:canonical | 0 | 0 | 1 | 1 | 1 | 0.0% |
| greenhouse:nearform | 0 | 0 | 1 | 1 | 1 | 0.0% |
| remotive | 0 | 0 | 1 | 1 | 1 | 0.0% |
| workable:rocketams | 1 | 0 | 0 | 0 | 1 | 100.0% |

## Yield efficiency (last 7 days)

Stored eligibility per real (changed) fetch and per 100 items seen; not marginal verified first-publication yield.
UNKNOWN means a count is missing/invalid or its denominator is zero. Fetch and stored cohorts may differ across intake paths; these descriptive ratios do not establish source productivity or causal yield.

| source_id | real fetches | items seen | eligible stored | yield / fetch | yield / 100 items |
| --- | ---: | ---: | ---: | ---: | ---: |
| we-work-remotely | 143 | 14300 | 89 | 0.62 | 0.62 |
| remotive | 140 | 1761 | 0 | 0.00 | 0.00 |
| ashby:multiplymii | 126 | 5787 | 1 | 0.01 | 0.02 |
| breezy:20four7va | 126 | 13635 | 7 | 0.06 | 0.05 |
| breezy:remote-craft | 126 | 1890 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:sourcefit | 126 | 13287 | 11 | 0.09 | 0.08 |
| breezy:time-etc | 126 | 126 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:value-virtual-assistants | 126 | 1260 | UNKNOWN | UNKNOWN | UNKNOWN |
| breezy:yokly | 126 | 936 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:canonical | 126 | 40171 | 0 | 0.00 | 0.00 |
| greenhouse:ghost | 126 | 504 | UNKNOWN | UNKNOWN | UNKNOWN |
| greenhouse:gitlab | 126 | 29171 | 0 | 0.00 | 0.00 |
| greenhouse:grafanalabs | 126 | 15170 | 0 | 0.00 | 0.00 |
| greenhouse:nearform | 126 | 2934 | 0 | 0.00 | 0.00 |
| greenhouse:remotecom | 126 | 0 | UNKNOWN | UNKNOWN | UNKNOWN |
| workable:rocketams | 101 | 607 | 1 | 0.01 | 0.16 |
| remote-ok | 99 | 4302 | 16 | 0.16 | 0.37 |
| workable:crewbloom | 98 | 7897 | 2 | 0.02 | 0.03 |
| workable:hello-rache | 97 | 291 | UNKNOWN | UNKNOWN | UNKNOWN |
| real-work-from-anywhere | 95 | 4750 | 20 | 0.21 | 0.42 |
| workable:coconutva | 94 | 3471 | 4 | 0.04 | 0.12 |
| workable:pearltalent | 91 | 27360 | 4 | 0.04 | 0.01 |
| workable:hunt-st | 90 | 8938 | 14 | 0.16 | 0.16 |
| workable:pineapple-staffing | 89 | 267 | UNKNOWN | UNKNOWN | UNKNOWN |
| jobicy-supporting-apac | 29 | 1160 | 1 | 0.03 | 0.09 |
| hammerjack | 12 | 766 | 0 | 0.00 | 0.00 |
| jobicy-admin-support-apac | 2 | 8 | UNKNOWN | UNKNOWN | UNKNOWN |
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
