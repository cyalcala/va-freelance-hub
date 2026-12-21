# Directory Enrichment — Latest

Date: 2026-12-21
Workflow run: https://github.com/cyalcala/va-freelance-hub/actions/runs/50917195831

| Metric | Value |
| --- | ---: |
| Companies processed | 0 |
| Websites set | 0 |
| Hiring pages set | 0 |
| Auto-verified | 0 |
| Budget | 40 |

## Enrichment details

- #1101 Rackspace: error: Failed query: 
          SELECT
            COUNT(CASE WHEN ph_eligibility = 'eligible_verified' THEN 1 END) AS verified_jobs,
            COUNT(*) AS total_ph_jobs
          FROM opportunities
          WHERE LOWER(company) = LOWER(?)
            AND is_active = 1
            AND ph_eligibility IN ('eligible_verified', 'eligible_likely')
        
params: Rackspace
